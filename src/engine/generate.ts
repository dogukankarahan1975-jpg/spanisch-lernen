// Automatisch erzeugte Wortübungen.
// Sie entstehen nur aus geprüften Wortpaaren (Deutsch ↔ Türkisch) und nutzen als Ablenker
// ausschließlich Wörter, die die Lernerin schon kennt (bzw. in derselben Lektion lernt).
import type { ChoiceEx, MatchEx, Opt, SpellEx, TrueFalseEx, Word } from '../content/types';
import { meaningsOverlap, stripMarks } from './text';
import { shuffle, type Rng } from './rng';

export interface GenCtx {
  /** Wörter, die als Ablenker erlaubt sind (bekannt bis zu dieser Stelle). */
  pool: Word[];
  /** Anzahl Antwortoptionen (inkl. richtiger). */
  options: number;
  rng: Rng;
  /** Präfix für eindeutige IDs (z. B. Abschnitt). */
  prefix: string;
}

export function displayDe(w: Word): string {
  return w.art ? `${w.art} ${w.de}` : w.de;
}

/** Kurze Erklärung nach der Antwort: "der Tisch" = masa */
export function wordWhy(w: Word): string {
  return `\`${displayDe(w)}\` = ${w.tr}`;
}

function deOverlap(a: string, b: string): boolean {
  const x = ` ${stripMarks(a).toLowerCase().replace(/[.,!?]/g, '')} `;
  const y = ` ${stripMarks(b).toLowerCase().replace(/[.,!?]/g, '')} `;
  return x === y || x.includes(y) || y.includes(x);
}

/** Wählt bis zu n passende Ablenker: zuerst gleiche Kategorie, dann gleiche Wortart, dann Rest. */
export function distractors(target: Word, ctx: GenCtx, n: number, filter?: (w: Word) => boolean): Word[] {
  const ok = ctx.pool.filter(
    (w) =>
      w.id !== target.id &&
      !(target.syn && w.syn === target.syn) &&
      !meaningsOverlap(w.tr, target.tr) &&
      !deOverlap(w.de, target.de) &&
      (!filter || filter(w)),
  );
  const sameCat = shuffle(
    ok.filter((w) => target.cat && w.cat === target.cat),
    ctx.rng,
  );
  const samePos = shuffle(
    ok.filter((w) => !(target.cat && w.cat === target.cat) && w.pos === target.pos),
    ctx.rng,
  );
  const rest = shuffle(
    ok.filter((w) => !(target.cat && w.cat === target.cat) && w.pos !== target.pos),
    ctx.rng,
  );
  const out: Word[] = [];
  for (const w of [...sameCat, ...samePos, ...rest]) {
    if (out.length >= n) break;
    // Ablenker dürfen sich auch untereinander nicht überschneiden.
    if (out.some((o) => meaningsOverlap(o.tr, w.tr) || deOverlap(o.de, w.de) || (o.syn && o.syn === w.syn))) continue;
    out.push(w);
  }
  return out;
}

const hasPicture = (w: Word) => Boolean(w.em || w.sw);
const pic = (w: Word): Opt => (w.sw ? { sw: w.sw } : { em: w.em });

function choice(id: string, w: Word, base: Omit<ChoiceEx, 'id' | 'tests' | 'kind' | 'a' | 'opts'>, correct: Opt, wrong: Opt[]): ChoiceEx {
  return { kind: 'choice', id, tests: [`w:${w.id}`], gen: true, lessonId: w.lessonId, why: wordWhy(w), ...base, opts: [correct, ...wrong], a: 0 };
}

/** Deutsches Wort → türkische Bedeutung. */
export function genDeToTr(w: Word, ctx: GenCtx): ChoiceEx | null {
  const d = distractors(w, ctx, ctx.options - 1);
  if (!d.length) return null;
  return choice(
    `${ctx.prefix}:dt:${w.id}`,
    w,
    { q: 'Bu kelime ne demek?', de: displayDe(w), ok: w.ok, tier: 1 },
    { tr: w.tr },
    d.map((x) => ({ tr: x.tr })),
  );
}

/** Türkische Bedeutung → deutsches Wort. */
export function genTrToDe(w: Word, ctx: GenCtx): ChoiceEx | null {
  const d = distractors(w, ctx, ctx.options - 1);
  if (!d.length) return null;
  return choice(
    `${ctx.prefix}:td:${w.id}`,
    w,
    { q: 'Almancası hangisi?', tr: w.tr, tier: 2 },
    { de: displayDe(w) },
    d.map((x) => ({ de: displayDe(x) })),
  );
}

/** Bild → deutsches Wort. */
export function genPicToDe(w: Word, ctx: GenCtx): ChoiceEx | null {
  if (!hasPicture(w)) return null;
  const d = distractors(w, ctx, ctx.options - 1);
  if (!d.length) return null;
  return choice(
    `${ctx.prefix}:pd:${w.id}`,
    w,
    { q: w.sw ? 'Bu renk Almanca nedir?' : 'Resimde ne var? Almancası hangisi?', em: w.em, sw: w.sw, tier: 1 },
    { de: displayDe(w) },
    d.map((x) => ({ de: displayDe(x) })),
  );
}

/** Deutsches Wort → Bild wählen. */
export function genDeToPic(w: Word, ctx: GenCtx): ChoiceEx | null {
  if (!hasPicture(w)) return null;
  const d = distractors(w, ctx, ctx.options - 1, (x) => hasPicture(x) && (x.em ?? x.sw) !== (w.em ?? w.sw));
  if (d.length < 1) return null;
  return choice(`${ctx.prefix}:dp:${w.id}`, w, { q: 'Hangi resim bu kelimeye uyar?', de: displayDe(w), ok: w.ok, tier: 1 }, pic(w), d.map(pic));
}

/** Richtig oder falsch: Passen Wort und Bedeutung/Bild zusammen? */
export function genTrueFalse(w: Word, ctx: GenCtx, truth: boolean): TrueFalseEx | null {
  let shown = w;
  if (!truth) {
    const d = distractors(w, ctx, 1, hasPicture(w) ? hasPicture : undefined);
    if (!d.length) return null;
    shown = d[0];
  }
  const why = truth ? wordWhy(w) : `Burada \`${displayDe(shown)}\` yazıyor: ${shown.tr}. Doğrusu: ${wordWhy(w)}`;
  const base = { id: `${ctx.prefix}:tf:${w.id}`, tests: [`w:${w.id}`], gen: true, lessonId: w.lessonId, tier: 1, why };
  if (hasPicture(w)) {
    return { kind: 'tf', ...base, q: 'Resim ve kelime birbirine uyuyor mu?', em: w.em, sw: w.sw, de: displayDe(shown), a: truth };
  }
  return { kind: 'tf', ...base, q: `Bu kelime "${w.tr}" demek mi?`, de: displayDe(shown), a: truth };
}

/** 3–5 Wörter zuordnen (Deutsch ↔ Türkisch oder Deutsch ↔ Bild). */
export function genMatch(words: Word[], ctx: GenCtx, mode: 'tr' | 'pic' = 'tr'): MatchEx | null {
  const list: Word[] = [];
  for (const w of words) {
    if (list.some((o) => meaningsOverlap(o.tr, w.tr) || deOverlap(o.de, w.de) || (o.syn && o.syn === w.syn))) continue;
    if (mode === 'pic' && (!hasPicture(w) || list.some((o) => (o.em ?? o.sw) === (w.em ?? w.sw)))) continue;
    list.push(w);
  }
  if (list.length < 3) return null;
  const use = list.slice(0, 5);
  return {
    kind: 'match',
    id: `${ctx.prefix}:m${mode}:${use.map((x) => x.id).join('+')}`,
    tests: use.map((x) => `w:${x.id}`),
    gen: true,
    lessonId: use[0].lessonId,
    tier: 2,
    q: mode === 'pic' ? 'Kelimeyi doğru resimle eşleştir.' : 'Almanca kelimeyi Türkçe anlamıyla eşleştir.',
    pairs: use.map((x) => ({ l: { de: displayDe(x) }, r: mode === 'pic' ? pic(x) : { tr: x.tr }, item: `w:${x.id}` })),
  };
}

/** Wort aus Buchstaben bauen (nur kurze Einzelwörter). */
export function genSpell(w: Word, ctx: GenCtx): SpellEx | null {
  const word = w.de;
  if (/\s/.test(word) || word.length < 2 || word.length > 8) return null;
  const letters = 'aeinrstulmhgo';
  const extra = shuffle(
    letters.split('').filter((c) => !word.toLowerCase().includes(c)),
    ctx.rng,
  ).slice(0, 2);
  return {
    kind: 'spell',
    id: `${ctx.prefix}:sp:${w.id}`,
    tests: [`w:${w.id}`],
    gen: true,
    lessonId: w.lessonId,
    tier: 3,
    q: 'Harfleri sırayla seçerek Almanca kelimeyi yaz.',
    why: wordWhy(w),
    word,
    tr: w.tr,
    em: w.em,
    extra,
  };
}

/** Artikel wählen (der/die/das). */
export function genArticle(w: Word, ctx: GenCtx): ChoiceEx | null {
  if (w.pos !== 'noun' || !w.art) return null;
  const arts = ['der', 'die', 'das'] as const;
  return {
    kind: 'choice',
    id: `${ctx.prefix}:ar:${w.id}`,
    tests: [`w:${w.id}`],
    gen: true,
    lessonId: w.lessonId,
    tier: 2,
    q: 'Doğru artikel hangisi?',
    de: `___ ${w.de}`,
    em: w.em,
    trans: `${w.art} ${w.de} = ${w.tr}`,
    opts: arts.map((a) => ({ de: a })),
    a: arts.indexOf(w.art),
    fixed: true,
  };
}

export type VocabGen = 'dt' | 'td' | 'pd' | 'dp' | 'tf' | 'sp' | 'ar';

/** Erzeugt eine Übung einer bestimmten Art (falls möglich). */
export function genOne(kind: VocabGen, w: Word, ctx: GenCtx): ChoiceEx | TrueFalseEx | SpellEx | null {
  switch (kind) {
    case 'dt':
      return genDeToTr(w, ctx);
    case 'td':
      return genTrToDe(w, ctx);
    case 'pd':
      return genPicToDe(w, ctx);
    case 'dp':
      return genDeToPic(w, ctx);
    case 'tf':
      return genTrueFalse(w, ctx, ctx.rng() < 0.5);
    case 'sp':
      return genSpell(w, ctx);
    case 'ar':
      return genArticle(w, ctx);
  }
}

/** Eine zufällige, passende Wortübung (für Wiederholung und Tests). */
export function genAny(w: Word, ctx: GenCtx, allow: VocabGen[] = ['dt', 'td', 'pd', 'dp', 'tf']): ChoiceEx | TrueFalseEx | SpellEx | null {
  for (const k of shuffle(allow, ctx.rng)) {
    const e = genOne(k, w, ctx);
    if (e) return e;
  }
  return null;
}
