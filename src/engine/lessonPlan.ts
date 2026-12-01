// Baut aus einer Lektion den Ablauf (Schritte):
// Einführung → Neue Wörter → (kurze Wortübung) → Erklärung → Übungen (Blöcke à 5)
// → Wiederholung (neue Beispiele + frühere Inhalte) → Abschlusskontrolle → Zusammenfassung.
// Der Ablauf ist durch einen Startwert (seed) festgelegt, damit eine Lektion
// nach dem Schließen genau an derselben Stelle weitergeht.
import type { Exercise, Lesson, Word } from '../content/types';
import { optionCountFor, readyIndex, readyLessons, wordsUpTo, wordById } from '../content';
import {
  genAny,
  genArticle,
  genEsToPic,
  genEsToDe,
  genMatch,
  genPicToEs,
  genSpell,
  genDeToEs,
  genTrueFalse,
  type GenCtx,
} from './generate';
import { deriveSeed, makeRng, sample, shuffle, type Rng } from './rng';
import { isGenderException } from '../content/spanish';

export type Phase = 'practice' | 'review' | 'final';

export type Step =
  | { t: 'intro' }
  | { t: 'word'; word: Word; i: number; n: number }
  | { t: 'words' }
  | { t: 'explain'; i: number; n: number }
  | { t: 'block'; phase: Phase; i: number; n: number; ex: Exercise[] }
  | { t: 'summary' };

export interface LessonPlan {
  steps: Step[];
  wordsStart: number;
  explainStart: number;
  firstBlock: number;
  reviewStep: number;
  finalStep: number;
  summaryStep: number;
}

export const BLOCK_SIZE = 5;
export const FINAL_SIZE = 8;
/** Ab diesem Anteil richtiger Antworten in der Abschlusskontrolle gilt die Lektion als abgeschlossen. */
export const PASS_RATIO = 0.75;

const hasPic = (w: Word) => Boolean(w.em || w.sw);

function compact<T>(arr: (T | null | undefined)[]): T[] {
  return arr.filter((x): x is T => x != null);
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  // Zu kleiner Rest wird an den vorherigen Block angehängt.
  if (out.length > 1 && out[out.length - 1].length < 3) {
    const last = out.pop()!;
    out[out.length - 1].push(...last);
  }
  return out;
}

function ctxFor(lesson: Lesson, rng: Rng, prefix: string): GenCtx {
  return { pool: wordsUpTo(lesson.id), options: optionCountFor(lesson.id), rng, prefix };
}

/** Sortiert nach Schwierigkeit; innerhalb einer Stufe gemischt. Gleiche Wörter nicht direkt hintereinander. */
function rampOrder(items: Exercise[], rng: Rng): Exercise[] {
  const tiers = new Map<number, Exercise[]>();
  for (const e of items) {
    const t = e.tier ?? 2;
    tiers.set(t, [...(tiers.get(t) ?? []), e]);
  }
  const out: Exercise[] = [];
  for (const t of [...tiers.keys()].sort((a, b) => a - b)) out.push(...shuffle(tiers.get(t)!, rng));
  // Direkt aufeinanderfolgende Aufgaben zum selben Wort etwas auseinanderziehen.
  for (let i = 1; i < out.length; i++) {
    const same = out[i].tests.some((x) => out[i - 1].tests.includes(x) && x.startsWith('w:'));
    if (same && i + 1 < out.length) [out[i], out[i + 1]] = [out[i + 1], out[i]];
  }
  return out;
}

function vocabWarmup(lesson: Lesson, rng: Rng): Exercise[] {
  const ctx = ctxFor(lesson, rng, 'g:v');
  return compact(
    lesson.words.slice(0, BLOCK_SIZE).map((w, i) => (i % 2 === 0 && hasPic(w) ? genPicToEs(w, ctx) : genEsToDe(w, ctx))),
  );
}

function practiceItems(lesson: Lesson, rng: Rng, skipWarm: Set<string>): Exercise[] {
  const ctx = ctxFor(lesson, rng, 'g:p');
  const words = lesson.words;
  const gen: (Exercise | null)[] = [];
  if (!lesson.gen?.noVocab && words.length) {
    words.forEach((w, i) => {
      if (!skipWarm.has(w.id)) gen.push(i % 2 === 1 && hasPic(w) ? genPicToEs(w, ctx) : genEsToDe(w, ctx));
      else if (hasPic(w)) gen.push(genEsToPic(w, ctx));
      gen.push(genDeToEs(w, ctx));
    });
    const groups = chunk(shuffle(words, rng), 4);
    groups.forEach((g, k) => {
      const picMode = k === 0 && g.filter(hasPic).length >= 3;
      gen.push(genMatch(g, ctx, picMode ? 'pic' : 'meaning') ?? genMatch(g, ctx, 'meaning'));
    });
    sample(words, 2, rng).forEach((w, k) => gen.push(genTrueFalse(w, ctx, k === 0)));
    if (lesson.gen?.spell) {
      sample(
        words.filter((w) => !/\s/.test(w.es) && w.es.length <= 8),
        2,
        rng,
      ).forEach((w) => gen.push(genSpell(w, ctx)));
    }
    // Artikel üben (`gen.article`): die ersten Nomen und zusätzlich jede Ausnahme (el día, la mano, el agua …).
    // Ohne `gen.article` gibt es keine Artikel-Übung – so wird nichts abgefragt, bevor die Artikel erklärt sind.
    const nouns = words.filter((w) => w.pos === 'noun');
    const articleWords = new Set(lesson.gen?.article ? [...nouns.slice(0, 4), ...nouns.filter(isGenderException)] : []);
    articleWords.forEach((w) => gen.push(genArticle(w, ctx)));
  }
  return rampOrder([...compact(gen), ...lesson.practice], rng);
}

function reviewItems(lesson: Lesson, rng: Rng): Exercise[] {
  const ctx = ctxFor(lesson, rng, 'g:r');
  const items: Exercise[] = [...lesson.review];
  const reuse = compact((lesson.reuse ?? []).map((id) => wordById.get(id)));
  sample(reuse, 3, rng).forEach((w) => {
    const e = genAny(w, ctx, ['dt', 'td', 'pd', 'tf']);
    if (e) items.push(e);
  });
  // Frühere Lektionen einmischen ("mehrere gelernte Inhalte kombinieren").
  const idx = readyIndex.get(lesson.id) ?? 0;
  const earlier = readyLessons.slice(Math.max(0, idx - 4), idx);
  if (earlier.length) {
    const pool = earlier.flatMap((l) => l.test);
    items.push(...sample(pool, 2, rng));
    const oldWords = earlier.flatMap((l) => l.words);
    const ow = sample(oldWords, 1, rng)[0];
    if (ow) {
      const e = genAny(ow, ctx, ['dt', 'td', 'pd']);
      if (e) items.push(e);
    }
  }
  if (items.length < 5) {
    sample(lesson.words, 5 - items.length, rng).forEach((w) => {
      const e = genAny(w, { ...ctx, prefix: 'g:r2' }, ['dp', 'tf', 'td']);
      if (e) items.push(e);
    });
  }
  const seen = new Set<string>();
  return shuffle(items, rng)
    .filter((e) => (seen.has(e.id) ? false : (seen.add(e.id), true)))
    .slice(0, 8);
}

function finalItems(lesson: Lesson, rng: Rng): Exercise[] {
  const ctx = ctxFor(lesson, rng, 'g:f');
  const authoredCount = lesson.words.length && !lesson.gen?.noVocab ? 5 : FINAL_SIZE;
  const authored = sample(lesson.test, Math.min(authoredCount, lesson.test.length), rng);
  const items: Exercise[] = [...authored];
  const words = lesson.gen?.noVocab ? [] : shuffle(lesson.words, rng);
  for (const w of words) {
    if (items.length >= FINAL_SIZE) break;
    const e = genAny(w, ctx, ['dt', 'td', 'pd']);
    if (e) items.push(e);
  }
  if (items.length < FINAL_SIZE) {
    const rest = shuffle(
      [...lesson.test, ...lesson.review, ...lesson.practice].filter((e) => !items.some((x) => x.id === e.id)),
      rng,
    );
    items.push(...rest.slice(0, FINAL_SIZE - items.length));
  }
  return shuffle(items, rng);
}

export function buildLessonPlan(lesson: Lesson, seed: number, finalAttempt = 0): LessonPlan {
  const steps: Step[] = [{ t: 'intro' }];
  const n = lesson.words.length;
  const wordsStart = steps.length;
  lesson.words.forEach((word, i) => steps.push({ t: 'word', word, i, n }));
  if (n) steps.push({ t: 'words' });

  const rngP = makeRng(deriveSeed(seed, 'practice'));
  const blocks: Exercise[][] = [];
  const warm = n >= 3 && !lesson.gen?.noVocab ? vocabWarmup(lesson, makeRng(deriveSeed(seed, 'warm'))) : [];
  const warmIds = new Set(warm.flatMap((e) => e.tests.map((t) => t.slice(2))));
  if (warm.length) steps.push({ t: 'block', phase: 'practice', i: 0, n: 0, ex: warm });

  const explainStart = steps.length;
  lesson.explain.forEach((_, i) => steps.push({ t: 'explain', i, n: lesson.explain.length }));

  const practice = practiceItems(lesson, rngP, warmIds);
  blocks.push(...chunk(practice, BLOCK_SIZE));
  blocks.forEach((ex) => steps.push({ t: 'block', phase: 'practice', i: 0, n: 0, ex }));

  const reviewStep = steps.length;
  steps.push({ t: 'block', phase: 'review', i: 0, n: 1, ex: reviewItems(lesson, makeRng(deriveSeed(seed, 'review'))) });
  const finalStep = steps.length;
  steps.push({ t: 'block', phase: 'final', i: 0, n: 1, ex: finalItems(lesson, makeRng(deriveSeed(seed, `final${finalAttempt}`))) });
  const summaryStep = steps.length;
  steps.push({ t: 'summary' });

  // Übungsblöcke durchnummerieren.
  const practiceSteps = steps.filter((s): s is Extract<Step, { t: 'block' }> => s.t === 'block' && s.phase === 'practice');
  practiceSteps.forEach((s, i) => {
    s.i = i;
    s.n = practiceSteps.length;
  });
  const firstBlock = steps.findIndex((s) => s.t === 'block');

  return { steps, wordsStart, explainStart, firstBlock, reviewStep, finalStep, summaryStep };
}

/** Anzahl aller Aufgaben im Ablauf (für die Anzeige „x Übungen“). */
export function countExercises(plan: LessonPlan): number {
  return plan.steps.reduce((sum, s) => sum + (s.t === 'block' ? s.ex.length : 0), 0);
}

export function sectionLabel(step: Step): string {
  switch (step.t) {
    case 'intro':
      return 'Einführung';
    case 'word':
    case 'words':
      return 'Neue Wörter';
    case 'explain':
      return 'Erklärung';
    case 'block':
      return step.phase === 'practice' ? 'Übung' : step.phase === 'review' ? 'Wiederholung' : 'Abschlusskontrolle';
    case 'summary':
      return 'Zusammenfassung';
  }
}
