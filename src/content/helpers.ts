// Kleine Helfer, damit Lektionen kompakt und gut lesbar geschrieben werden können.
// Alle Aufgabenstellungen (q) sind deutsch, alle `es`-Texte spanisch.
import type {
  Article,
  ChoiceEx,
  Context,
  ErrorEx,
  ExerciseDraft,
  MatchEx,
  Opt,
  OrderEx,
  SpellEx,
  TrueFalseEx,
  TypeEx,
  WordInput,
} from './types';
import { verbInfo } from './vocab';

type WordExtra = Partial<Omit<WordInput, 'id' | 'es' | 'de' | 'pos' | 'art'>>;

export const noun = (id: string, art: Article, es: string, de: string, x: WordExtra = {}): WordInput => ({
  id,
  es,
  art,
  de,
  pos: 'noun',
  ...x,
});
export const verb = (id: string, es: string, de: string, x: WordExtra = {}): WordInput => ({ id, es, de, pos: 'verb', ...x });
export const adj = (id: string, es: string, de: string, x: WordExtra = {}): WordInput => ({ id, es, de, pos: 'adj', ...x });
export const phrase = (id: string, es: string, de: string, x: WordExtra = {}): WordInput => ({ id, es, de, pos: 'phrase', ...x });
export const num = (id: string, es: string, de: string, x: WordExtra = {}): WordInput => ({ id, es, de, pos: 'num', ...x });
export const pron = (id: string, es: string, de: string, x: WordExtra = {}): WordInput => ({ id, es, de, pos: 'pron', ...x });
export const adv = (id: string, es: string, de: string, x: WordExtra = {}): WordInput => ({ id, es, de, pos: 'adv', ...x });
export const other = (id: string, es: string, de: string, x: WordExtra = {}): WordInput => ({ id, es, de, pos: 'other', ...x });

type More<T> = Partial<Omit<T, 'kind'>>;
type Draft<T> = Omit<T, 'id' | 'tests'> & { tests?: string[] };

const optEs = (s: string): Opt => ({ es: s });
const optDe = (s: string): Opt => ({ de: s });

/** Spanischer Satz/Wort → deutsche Bedeutung wählen. */
export function meaning(esText: string, optsDe: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  const isWord = !/\s/.test(esText.trim()) || esText.length < 14;
  return { kind: 'choice', q: isWord ? 'Was bedeutet das?' : 'Was bedeutet dieser Satz?', es: esText, opts: optsDe.map(optDe), a, tier: 2, ...more };
}

/** Deutscher Satz → richtigen spanischen Satz wählen. */
export function translate(deText: string, optsEs: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return { kind: 'choice', q: 'Wie heißt das auf Spanisch?', de: deText, opts: optsEs.map(optEs), a, tier: 2, ...more };
}

/** Lückentext: fehlendes Wort wählen. `trans` = Übersetzung des ganzen Satzes. */
export function gap(esText: string, optsEs: string[], a = 0, trans?: string, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return { kind: 'choice', q: 'Welches Wort passt in die Lücke?', es: esText, opts: optsEs.map(optEs), a, trans, tier: 2, ...more };
}

/** Situation (deutsch beschrieben) → passenden spanischen Satz wählen. */
export function situation(q: string, optsEs: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return { kind: 'choice', q, opts: optsEs.map(optEs), a, tier: 2, ...more };
}

/** Zwei (oder mehr) Sätze vergleichen: Welcher ist richtig? */
export function compare(optsEs: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return { kind: 'choice', q: 'Welcher Satz ist richtig?', opts: optsEs.map(optEs), a, tier: 2, ...more };
}

/** Satz korrigieren: falscher Satz wird gezeigt, richtige Version wählen. */
export function fix(wrongEs: string, optsEs: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return {
    kind: 'choice',
    q: 'In diesem Satz ist ein Fehler. Welcher Satz ist richtig?',
    es: wrongEs,
    opts: optsEs.map(optEs),
    a,
    tier: 3,
    ...more,
  };
}

/** Freie Auswahlaufgabe. Strings in `opts` sind spanisch, außer `lang: 'de'`. */
export function pick(
  q: string,
  opts: (string | Opt)[],
  a = 0,
  more: More<ChoiceEx> & { lang?: 'es' | 'de' } = {},
): Draft<ChoiceEx> {
  const { lang = 'es', ...rest } = more;
  const conv = (o: string | Opt): Opt => (typeof o === 'string' ? (lang === 'de' ? optDe(o) : optEs(o)) : o);
  return { kind: 'choice', q, opts: opts.map(conv), a, tier: 2, ...rest };
}

/** Satzbausteine ordnen. */
export function order(esText: string, deText: string, more: More<OrderEx> = {}): Draft<OrderEx> {
  return { kind: 'order', q: 'Bring die Wörter in die richtige Reihenfolge.', es: esText, de: deText, tier: 3, ...more };
}

/** Fehler erkennen: falsches Wort antippen. */
export function err(esText: string, wrong: number, fixWord: string, deText?: string, why?: string): Draft<ErrorEx> {
  return { kind: 'error', q: 'In diesem Satz ist ein Wort falsch. Tippe es an.', es: esText, wrong, fix: fixWord, de: deText, why, tier: 3 };
}

/** Richtig oder falsch? */
export function tf(esText: string, a: boolean, ref: { em?: string; de?: string; sw?: string; ctx?: Context }, more: More<TrueFalseEx> = {}): Draft<TrueFalseEx> {
  return { kind: 'tf', q: ref.de ? 'Bedeutet der spanische Satz das?' : 'Richtig oder falsch?', es: esText, a, ...ref, tier: 1, ...more };
}

/** Paare zuordnen. Strings: links spanisch, rechts deutsch. */
export function match(q: string, pairs: [string | Opt, string | Opt][], more: More<MatchEx> = {}): Draft<MatchEx> {
  return {
    kind: 'match',
    q,
    pairs: pairs.map(([l, r]) => ({ l: typeof l === 'string' ? optEs(l) : l, r: typeof r === 'string' ? optDe(r) : r })),
    tier: 2,
    ...more,
  };
}

/** Wort aus Buchstaben bauen. */
export function spell(word: string, deText: string, em?: string, more: More<SpellEx> = {}): Draft<SpellEx> {
  return { kind: 'spell', q: 'Tippe die Buchstaben in der richtigen Reihenfolge an.', word, de: deText, em, tier: 3, ...more };
}

/** Wort eintippen. */
export function typeIn(q: string, answers: string[], more: More<TypeEx> = {}): Draft<TypeEx> {
  return { kind: 'type', q, answers, tier: 3, ...more };
}

/** Lesetext/Dialog mit mehreren Fragen (jede Frage wird eine eigene Aufgabe mit demselben Text). Optionen sind deutsch, außer `lang: 'es'`. */
export function read(
  ctx: Context,
  questions: { q: string; es?: string; opts: (string | Opt)[]; a: number; lang?: 'es' | 'de'; why?: string }[],
  more: More<ChoiceEx> = {},
): Draft<ChoiceEx>[] {
  return questions.map((qq) => {
    const conv = (o: string | Opt): Opt => (typeof o === 'string' ? (qq.lang === 'es' ? optEs(o) : optDe(o)) : o);
    return {
      kind: 'choice' as const,
      q: qq.q,
      es: qq.es,
      ctx,
      opts: qq.opts.map(conv),
      a: qq.a,
      why: qq.why,
      tier: 3,
      ...more,
    };
  });
}

/** Typ-Hilfe: macht aus beliebigen Entwürfen eine Liste von ExerciseDraft. */
export function ex(...items: (Draft<ChoiceEx> | Draft<MatchEx> | Draft<OrderEx> | Draft<ErrorEx> | Draft<TrueFalseEx> | Draft<SpellEx> | Draft<TypeEx> | Draft<ChoiceEx>[])[]): ExerciseDraft[] {
  const out: ExerciseDraft[] = [];
  for (const it of items) {
    if (Array.isArray(it)) out.push(...(it as ExerciseDraft[]));
    else out.push(it as ExerciseDraft);
  }
  return out;
}

/**
 * Präsensformen eines Verbs für `forms` und `known`: conj('hablar') → hablo, hablas, habla, hablamos, habláis, hablan.
 * Unregelmäßiges steht in der yo- und él-Form: conj('tener', 'tengo', 'tiene'), conj('levantarse', 'me levanto', 'se levanta').
 * tú und ellos werden aus der él-Form gebildet, nosotros und vosotros nach der Regel (für ser, ir, ver: Formen von Hand angeben).
 */
export function conj(es: string, yo?: string, el?: string): string[] {
  return verbInfo({ es, yo, el }, 1).forms.filter((f) => f !== es);
}

/** Testet ein Wort-Element. */
export const w = (id: string) => `w:${id}`;
/** Testet eine Fähigkeit. */
export const s = (id: string) => `s:${id}`;
