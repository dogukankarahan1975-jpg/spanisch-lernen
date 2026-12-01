// Stellt Wiederholungen und Tests zusammen – ausschließlich aus Inhalten,
// die die Lernerin bereits bearbeitet hat (keine Fragen aus zukünftigen Lektionen).
import type { Exercise, Lesson, Word } from '../content/types';
import { isReady } from '../content/types';
import {
  chapterById,
  entryById,
  exerciseById,
  lessonById,
  lessonsOfChapter,
  lessonsOfLevel,
  lessonsOfTopic,
  levelById,
  readyLessons,
  skillById,
  topicById,
  wordById,
} from '../content';
import type { LessonProgress, Mistake, ReviewMode, TestType } from '../store/types';
import { genAny, genMatch, type GenCtx, type VocabGen } from './generate';
import { makeRng, sample, shuffle, type Rng } from './rng';
import { isWeak, reviewPriority, statusOf, type ItemStat } from './srs';

export interface ProgressView {
  lessons: Record<string, LessonProgress>;
  items: Record<string, ItemStat>;
  mistakes: Mistake[];
}

export interface BuiltSession {
  title: string;
  ex: Exercise[];
  note?: string;
}
export type BuildResult = BuiltSession | { empty: string };

export function isStudied(lp?: LessonProgress): boolean {
  return Boolean(lp && (lp.status === 'completed' || lp.reachedPractice));
}

export function studiedLessons(p: Pick<ProgressView, 'lessons'>): Lesson[] {
  return readyLessons.filter((l) => isStudied(p.lessons[l.id]));
}

export function scopeLessons(kind: 'level' | 'chapter' | 'topic' | 'lesson', id: string | undefined): Lesson[] {
  if (!id) return [];
  switch (kind) {
    case 'level':
      return lessonsOfLevel(id).filter(isReady);
    case 'chapter':
      return lessonsOfChapter(id).filter(isReady);
    case 'topic':
      return lessonsOfTopic(id).filter(isReady);
    case 'lesson': {
      const l = lessonById.get(id);
      return l ? [l] : [];
    }
  }
}

/** Bereich einer Aufgabe für Auswertungen. */
export function areaOf(ex: Exercise): string {
  if (ex.gen) return 'Kelimeler';
  const skillId = ex.tests.find((t) => t.startsWith('s:'))?.slice(2);
  const sk = skillId ? skillById.get(skillId) : undefined;
  switch (sk?.type) {
    case 'grammar':
      return 'Dilbilgisi';
    case 'letters':
      return 'Harfler ve okuma';
    case 'reading':
      return 'Okuma ve anlama';
    case 'communication':
      return 'Günlük konuşma';
    default:
      return 'Kelimeler';
  }
}

function levelIndexOf(lessonId: string): number {
  return entryById.get(lessonId)?.levelIndex ?? 0;
}

function vocabKinds(w: Word): VocabGen[] {
  const l = lessonById.get(w.lessonId);
  const kinds: VocabGen[] = ['dt', 'td', 'pd', 'dp', 'tf'];
  if (l?.gen?.spell || levelIndexOf(w.lessonId) >= 1) kinds.push('sp');
  if (l?.gen?.article || levelIndexOf(w.lessonId) >= 1) kinds.push('ar');
  return kinds;
}

function makeCtx(lessons: Lesson[], studied: Lesson[], rng: Rng, prefix: string): GenCtx {
  let pool = studied.flatMap((l) => l.words);
  if (pool.length < 6) pool = [...new Set([...pool, ...lessons.flatMap((l) => l.words)])];
  const options = lessons.some((l) => levelIndexOf(l.id) >= 1) ? 4 : 3;
  return { pool, options, rng, prefix };
}

function skillExercises(skillId: string): Exercise[] {
  const sk = skillById.get(skillId);
  const l = sk ? lessonById.get(sk.lessonId) : undefined;
  if (!l) return [];
  return [...l.test, ...l.review, ...l.practice].filter((e) => e.tests.includes(`s:${skillId}`));
}

function resolveMistake(m: Mistake): Exercise | undefined {
  return exerciseById.get(m.exId) ?? m.ex;
}

function dedupe(list: Exercise[]): Exercise[] {
  const seen = new Set<string>();
  return list.filter((e) => (seen.has(e.id) ? false : (seen.add(e.id), true)));
}

/** Verhindert lange Folgen derselben Aufgabenart. */
function vary(list: Exercise[], rng: Rng): Exercise[] {
  const out = shuffle(list, rng);
  for (let i = 2; i < out.length; i++) {
    if (out[i].kind === out[i - 1].kind && out[i].kind === out[i - 2].kind) {
      const j = out.findIndex((e, k) => k > i && e.kind !== out[i].kind);
      if (j > 0) [out[i], out[j]] = [out[j], out[i]];
    }
  }
  return out;
}

const REVIEW_TITLES: Record<string, string> = {
  due: 'Günün tekrarı',
  mistakes: 'Hatalarımı tekrar et',
  words: 'Kelime tekrarı',
  grammar: 'Dilbilgisi tekrarı',
  random: 'Karışık sorular',
};

export function scopeTitle(kind: string, id?: string): string {
  if (!id) return '';
  if (kind === 'level') {
    const l = levelById.get(id);
    return l ? `${l.code} – ${l.title}` : '';
  }
  if (kind === 'chapter') return chapterById.get(id)?.chapter.title ?? '';
  if (kind === 'topic') return topicById.get(id)?.topic.title ?? '';
  if (kind === 'lesson') return lessonById.get(id)?.title ?? '';
  return '';
}

export function buildReview(mode: ReviewMode, scope: string | undefined, p: ProgressView, now: number, seed: number, size = 12): BuildResult {
  const rng = makeRng(seed);
  const studied = studiedLessons(p);
  let lessons = studied;
  const scoped = mode === 'level' || mode === 'chapter' || mode === 'topic' || mode === 'lesson';
  if (scoped) {
    const inScope = new Set(scopeLessons(mode, scope).map((l) => l.id));
    lessons = studied.filter((l) => inScope.has(l.id));
  }
  if (!lessons.length) {
    return { empty: scoped ? 'Bu bölümde henüz bir ders yapmadın. Önce bir ders yap, sonra burada tekrar edebilirsin.' : 'Henüz tekrar edilecek bir şey yok. Önce ilk dersi yap.' };
  }
  const title = scoped ? `Tekrar: ${scopeTitle(mode, scope)}` : (REVIEW_TITLES[mode] ?? 'Tekrar');
  const ctx = makeCtx(lessons, studied, rng, `rv${seed % 1000}`);
  const words = lessons.flatMap((l) => l.words);
  const skills = lessons.flatMap((l) => l.skills);
  const out: Exercise[] = [];
  let note: string | undefined;

  if (mode === 'mistakes') {
    const open = p.mistakes.filter((m) => !m.resolved).reverse();
    for (const m of open) {
      const e = resolveMistake(m);
      if (e && (!e.lessonId || lessons.some((l) => l.id === e.lessonId))) out.push(e);
      if (out.length >= Math.ceil(size * 0.7)) break;
    }
    const weak = [...words.map((w) => `w:${w.id}`), ...skills.map((s) => `s:${s.id}`)].filter((id) => isWeak(p.items[id]));
    out.push(...itemsToExercises(weak, ctx, rng, size - out.length));
    if (!out.length) return { empty: 'Harika! Şu anda düzeltilmesi gereken bir hatan yok.' };
    return { title, ex: vary(dedupe(out), rng).slice(0, size) };
  }

  let ids: string[];
  if (mode === 'words') ids = words.map((w) => `w:${w.id}`);
  else if (mode === 'grammar') {
    ids = skills.filter((s) => s.type === 'grammar').map((s) => `s:${s.id}`);
    if (!ids.length) return { empty: 'Henüz bir dilbilgisi dersi yapmadın. Dilbilgisi konuları "İlk cümleler" bölümünde başlıyor.' };
  } else ids = [...words.map((w) => `w:${w.id}`), ...skills.map((s) => `s:${s.id}`)];

  let ranked = ids
    .map((id) => ({ id, p: reviewPriority(p.items[id], now) + rng() * (mode === 'random' ? 400 : 8) }))
    .sort((a, b) => b.p - a.p)
    .map((x) => x.id);

  if (mode === 'due') {
    const due = ranked.filter((id) => statusOf(p.items[id], now) === 'review' || isWeak(p.items[id]));
    if (!due.length) note = 'Bugün tekrar zamanı gelen bir şey yok. Yine de öğrendiklerinden birkaç soru hazırladım.';
    else ranked = [...due, ...ranked.filter((id) => !due.includes(id))];
  }

  out.push(...itemsToExercises(ranked, ctx, rng, size));
  if (!out.length) return { empty: 'Bu seçim için soru hazırlanamadı.' };
  return { title, ex: vary(dedupe(out), rng).slice(0, size), note };
}

/** Wandelt Lern-Elemente in Aufgaben um (Wörter → erzeugte Aufgabe, Fähigkeiten → geschriebene Aufgabe). */
function itemsToExercises(ids: string[], ctx: GenCtx, rng: Rng, max: number): Exercise[] {
  const out: Exercise[] = [];
  const used = new Set<string>();
  for (const id of ids) {
    if (out.length >= max) break;
    if (id.startsWith('w:')) {
      const w = wordById.get(id.slice(2));
      if (!w) continue;
      const e = genAny(w, ctx, vocabKinds(w));
      if (e && !used.has(e.id)) {
        used.add(e.id);
        out.push(e);
      }
    } else {
      const cands = shuffle(skillExercises(id.slice(2)), rng).filter((e) => !used.has(e.id));
      // Fähigkeiten dürfen mehrmals vorkommen (verschiedene Aufgaben).
      const take = cands.slice(0, 2);
      for (const e of take) {
        if (out.length >= max) break;
        used.add(e.id);
        out.push(e);
      }
    }
  }
  return out;
}

const TEST_TITLES: Record<TestType, string> = {
  chapter: 'Bölüm testi',
  topic: 'Konu testi',
  grammar: 'Dilbilgisi testi',
  vocab: 'Kelime testi',
  mistakes: 'Hatalarımdan test',
  random: 'Karışık tekrar testi',
  all: 'Genel test',
  level: 'Seviye testi',
};

export function testTitle(type: TestType, scope?: string): string {
  const base = TEST_TITLES[type];
  const s = type === 'chapter' || type === 'topic' || type === 'level' ? scopeTitle(type, scope) : '';
  return s ? `${base}: ${s}` : base;
}

export function buildTest(type: TestType, scope: string | undefined, p: ProgressView, now: number, seed: number, size = 15): BuildResult {
  const rng = makeRng(seed);
  const studied = studiedLessons(p);
  let lessons = studied;
  if (type === 'chapter' || type === 'topic' || type === 'level') {
    const inScope = new Set(scopeLessons(type, scope).map((l) => l.id));
    lessons = studied.filter((l) => inScope.has(l.id));
  }
  if (!lessons.length) return { empty: 'Bu test için önce ilgili derslerden en az birini yapmalısın.' };
  const title = testTitle(type, scope);
  const ctx = makeCtx(lessons, studied, rng, `ts${seed % 1000}`);

  if (type === 'mistakes') {
    const r = buildReview('mistakes', undefined, p, now, seed, size);
    if ('empty' in r) return r;
    return { title, ex: r.ex };
  }

  const out: Exercise[] = [];
  const add = (e: Exercise | null | undefined) => {
    if (e && !out.some((x) => x.id === e.id)) out.push(e);
  };

  if (type === 'vocab') {
    const words = shuffle(
      lessons.flatMap((l) => l.words),
      rng,
    );
    // Wörter mit Fehlern bevorzugen.
    words.sort((a, b) => reviewPriority(p.items[`w:${b.id}`], now) - reviewPriority(p.items[`w:${a.id}`], now));
    const top = words.slice(0, Math.max(size, 8));
    const m = genMatch(shuffle(top, rng).slice(0, 4), { ...ctx, prefix: `${ctx.prefix}m` });
    if (m && size >= 10) add(m);
    for (const w of shuffle(top, rng)) {
      if (out.length >= size) break;
      add(genAny(w, ctx, vocabKinds(w)));
    }
    return { title, ex: vary(out, rng).slice(0, size) };
  }

  if (type === 'grammar') {
    const gl = lessons.filter((l) => l.skills.some((s) => s.type === 'grammar'));
    if (!gl.length) return { empty: 'Henüz bir dilbilgisi dersi yapmadın. Dilbilgisi konuları "İlk cümleler" bölümünde başlıyor.' };
    const pools = gl.map((l) => shuffle([...l.test, ...l.review], rng).concat(shuffle(l.practice, rng)));
    roundRobin(pools, size).forEach(add);
    return { title, ex: vary(out, rng).slice(0, size) };
  }

  // Gemischte Tests: pro Lektion gleichmäßig verteilt, je etwa zur Hälfte Wörter und geschriebene Aufgaben.
  const pools = lessons.map((l) => {
    const authored = shuffle(l.test, rng).concat(shuffle(l.review, rng), shuffle(l.practice, rng));
    const gens = shuffle(l.words, rng)
      .map((w) => genAny(w, ctx, vocabKinds(w)))
      .filter((e): e is NonNullable<typeof e> => e != null);
    const mixed: Exercise[] = [];
    while (authored.length || gens.length) {
      if (authored.length) mixed.push(authored.shift()!);
      if (gens.length) mixed.push(gens.shift()!);
    }
    return mixed;
  });
  const chosen = type === 'random' ? sample(pools.flat(), size * 2, rng) : roundRobin(shuffle(pools, rng), size * 2);
  chosen.forEach((e) => {
    if (out.length < size) add(e);
  });
  return { title, ex: vary(out, rng).slice(0, size) };
}

function roundRobin(pools: Exercise[][], max: number): Exercise[] {
  const out: Exercise[] = [];
  const idx = pools.map(() => 0);
  let progress = true;
  while (out.length < max && progress) {
    progress = false;
    for (let i = 0; i < pools.length && out.length < max; i++) {
      while (idx[i] < pools[i].length) {
        const e = pools[i][idx[i]++];
        if (!out.some((x) => x.id === e.id)) {
          out.push(e);
          progress = true;
          break;
        }
      }
    }
  }
  return out;
}
