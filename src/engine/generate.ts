// Automatisch erzeugte Wortübungen.
// Sie entstehen nur aus geprüften Wortpaaren (Spanisch ↔ Deutsch) und nutzen als Ablenker
// ausschließlich Wörter, die der Lernende schon kennt (bzw. in derselben Lektion lernt).
import type { ChoiceEx, MatchEx, Opt, SpellEx, TrueFalseEx, Word } from '../content/types';
import { genderHint, pluralArticle, pluralForm } from '../content/spanish';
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

export function displayEs(w: Word): string {
  return w.art ? `${w.art} ${w.es}` : w.es;
}

/** Kurze Erklärung nach der Antwort: "la mesa" = Tisch */
export function wordWhy(w: Word): string {
  return `\`${displayEs(w)}\` = ${w.de}`;
}

function esOverlap(a: string, b: string): boolean {
  const x = ` ${stripMarks(a).toLowerCase().replace(/[.,!?¿¡]/g, '')} `;
  const y = ` ${stripMarks(b).toLowerCase().replace(/[.,!?¿¡]/g, '')} `;
  return x === y || x.includes(y) || y.includes(x);
}

/** Wählt bis zu n passende Ablenker: zuerst gleiche Kategorie, dann gleiche Wortart, dann Rest. */
export function distractors(target: Word, ctx: GenCtx, n: number, filter?: (w: Word) => boolean): Word[] {
  const ok = ctx.pool.filter(
    (w) =>
      w.id !== target.id &&
      !(target.syn && w.syn === target.syn) &&
      !meaningsOverlap(w.de, target.de) &&
      !esOverlap(w.es, target.es) &&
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
    if (out.some((o) => meaningsOverlap(o.de, w.de) || esOverlap(o.es, w.es) || (o.syn && o.syn === w.syn))) continue;
    out.push(w);
  }
  return out;
}

const hasPicture = (w: Word) => Boolean(w.em || w.sw);
const pic = (w: Word): Opt => (w.sw ? { sw: w.sw } : { em: w.em });

function choice(id: string, w: Word, base: Omit<ChoiceEx, 'id' | 'tests' | 'kind' | 'a' | 'opts'>, correct: Opt, wrong: Opt[]): ChoiceEx {
  return { kind: 'choice', id, tests: [`w:${w.id}`], gen: true, lessonId: w.lessonId, why: wordWhy(w), ...base, opts: [correct, ...wrong], a: 0 };
}

/** Spanisches Wort → deutsche Bedeutung. */
export function genEsToDe(w: Word, ctx: GenCtx): ChoiceEx | null {
  const d = distractors(w, ctx, ctx.options - 1);
  if (!d.length) return null;
  return choice(
    `${ctx.prefix}:dt:${w.id}`,
    w,
    { q: 'Was bedeutet dieses Wort?', es: displayEs(w), aus: w.aus, tier: 1 },
    { de: w.de },
    d.map((x) => ({ de: x.de })),
  );
}

/** Deutsche Bedeutung → spanisches Wort. */
export function genDeToEs(w: Word, ctx: GenCtx): ChoiceEx | null {
  const d = distractors(w, ctx, ctx.options - 1);
  if (!d.length) return null;
  return choice(
    `${ctx.prefix}:td:${w.id}`,
    w,
    { q: 'Wie heißt das auf Spanisch?', de: w.de, tier: 2 },
    { es: displayEs(w) },
    d.map((x) => ({ es: displayEs(x) })),
  );
}

/** Bild → spanisches Wort. */
export function genPicToEs(w: Word, ctx: GenCtx): ChoiceEx | null {
  if (!hasPicture(w)) return null;
  const d = distractors(w, ctx, ctx.options - 1);
  if (!d.length) return null;
  return choice(
    `${ctx.prefix}:pd:${w.id}`,
    w,
    { q: w.sw ? 'Wie heißt diese Farbe auf Spanisch?' : 'Was ist auf dem Bild? Wie heißt das auf Spanisch?', em: w.em, sw: w.sw, tier: 1 },
    { es: displayEs(w) },
    d.map((x) => ({ es: displayEs(x) })),
  );
}

/** Spanisches Wort → Bild wählen. */
export function genEsToPic(w: Word, ctx: GenCtx): ChoiceEx | null {
  if (!hasPicture(w)) return null;
  const d = distractors(w, ctx, ctx.options - 1, (x) => hasPicture(x) && (x.em ?? x.sw) !== (w.em ?? w.sw));
  if (d.length < 1) return null;
  return choice(`${ctx.prefix}:dp:${w.id}`, w, { q: 'Welches Bild passt zu diesem Wort?', es: displayEs(w), aus: w.aus, tier: 1 }, pic(w), d.map(pic));
}

/** Richtig oder falsch: Passen Wort und Bedeutung/Bild zusammen? */
export function genTrueFalse(w: Word, ctx: GenCtx, truth: boolean): TrueFalseEx | null {
  let shown = w;
  if (!truth) {
    const d = distractors(w, ctx, 1, hasPicture(w) ? hasPicture : undefined);
    if (!d.length) return null;
    shown = d[0];
  }
  const why = truth ? wordWhy(w) : `Hier steht \`${displayEs(shown)}\`: ${shown.de}. Richtig wäre: ${wordWhy(w)}`;
  const base = { id: `${ctx.prefix}:tf:${w.id}`, tests: [`w:${w.id}`], gen: true, lessonId: w.lessonId, tier: 1, why };
  if (hasPicture(w)) {
    return { kind: 'tf', ...base, q: 'Passen Bild und Wort zusammen?', em: w.em, sw: w.sw, es: displayEs(shown), a: truth };
  }
  return { kind: 'tf', ...base, q: `Bedeutet dieses Wort „${w.de}“?`, es: displayEs(shown), a: truth };
}

/** 3–5 Wörter zuordnen (Spanisch ↔ Deutsch oder Spanisch ↔ Bild). */
export function genMatch(words: Word[], ctx: GenCtx, mode: 'meaning' | 'pic' = 'meaning'): MatchEx | null {
  const list: Word[] = [];
  for (const w of words) {
    if (list.some((o) => meaningsOverlap(o.de, w.de) || esOverlap(o.es, w.es) || (o.syn && o.syn === w.syn))) continue;
    if (mode === 'pic' && (!hasPicture(w) || list.some((o) => (o.em ?? o.sw) === (w.em ?? w.sw)))) continue;
    list.push(w);
  }
  if (list.length < 3) return null;
  const use = list.slice(0, 5);
  return {
    kind: 'match',
    id: `${ctx.prefix}:m${mode === 'pic' ? 'pic' : 'de'}:${use.map((x) => x.id).join('+')}`,
    tests: use.map((x) => `w:${x.id}`),
    gen: true,
    lessonId: use[0].lessonId,
    tier: 2,
    q: mode === 'pic' ? 'Ordne jedem Wort das richtige Bild zu.' : 'Ordne jedem spanischen Wort die deutsche Bedeutung zu.',
    pairs: use.map((x) => ({ l: { es: displayEs(x) }, r: mode === 'pic' ? pic(x) : { de: x.de }, item: `w:${x.id}` })),
  };
}

/** Wort aus Buchstaben bauen (nur kurze Einzelwörter). */
export function genSpell(w: Word, ctx: GenCtx): SpellEx | null {
  const word = w.es;
  if (/\s/.test(word) || word.length < 2 || word.length > 8) return null;
  const letters = 'aeiosnrltcdmu';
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
    q: 'Tippe die Buchstaben an und schreib das spanische Wort.',
    why: wordWhy(w),
    word,
    de: w.de,
    em: w.em,
    extra,
  };
}

/** Erklärung zur Artikel-Übung: Regel oder Ausnahme (el día, la mano, el agua …). */
export function articleWhy(w: Word): string {
  const shown = `\`${displayEs(w)}\``;
  const pl = pluralForm(w);
  switch (genderHint(w)) {
    case 'masc-a':
      return `${shown} ist männlich, obwohl es auf -a endet. Diese Ausnahme musst du dir merken.`;
    case 'fem-o':
      return `${shown} ist weiblich, obwohl es auf -o endet. Diese Ausnahme musst du dir merken.`;
    case 'fem-el':
      return `${shown}: Das Wort ist weiblich, aber vor betontem a- steht in der Einzahl \`el\`.${pl ? ` In der Mehrzahl: \`${pluralArticle(w)} ${pl}\`.` : ''}`;
    case 'regular-o':
      return `${shown} – Nomen auf -o sind meistens männlich.`;
    case 'regular-a':
      return `${shown} – Nomen auf -a sind meistens weiblich.`;
    default:
      return `${shown} – lerne jedes Nomen zusammen mit seinem Artikel.`;
  }
}

/** Artikel wählen: el oder la. */
export function genArticle(w: Word, ctx: GenCtx): ChoiceEx | null {
  if (w.pos !== 'noun' || !w.art) return null;
  const arts = ['el', 'la'] as const;
  return {
    kind: 'choice',
    id: `${ctx.prefix}:ar:${w.id}`,
    tests: [`w:${w.id}`],
    gen: true,
    lessonId: w.lessonId,
    tier: 2,
    q: 'Welcher Artikel ist richtig?',
    es: `___ ${w.es}`,
    em: w.em,
    trans: `${w.art} ${w.es} = ${w.de}`,
    why: articleWhy(w),
    opts: arts.map((a) => ({ es: a })),
    a: arts.indexOf(w.art),
    fixed: true,
  };
}

export type VocabGen = 'dt' | 'td' | 'pd' | 'dp' | 'tf' | 'sp' | 'ar';

/** Erzeugt eine Übung einer bestimmten Art (falls möglich). */
export function genOne(kind: VocabGen, w: Word, ctx: GenCtx): ChoiceEx | TrueFalseEx | SpellEx | null {
  switch (kind) {
    case 'dt':
      return genEsToDe(w, ctx);
    case 'td':
      return genDeToEs(w, ctx);
    case 'pd':
      return genPicToEs(w, ctx);
    case 'dp':
      return genEsToPic(w, ctx);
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
