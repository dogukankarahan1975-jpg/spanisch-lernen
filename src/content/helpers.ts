// Kleine Helfer, damit Lektionen kompakt und gut lesbar geschrieben werden können.
// Alle Aufgabenstellungen (q) sind türkisch, alle `de`-Texte deutsch.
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

type WordExtra = Partial<Omit<WordInput, 'id' | 'de' | 'tr' | 'pos' | 'art'>>;

export const noun = (id: string, art: Article, de: string, tr: string, x: WordExtra = {}): WordInput => ({
  id,
  de,
  art,
  tr,
  pos: 'noun',
  ...x,
});
export const verb = (id: string, de: string, tr: string, x: WordExtra = {}): WordInput => ({ id, de, tr, pos: 'verb', ...x });
export const adj = (id: string, de: string, tr: string, x: WordExtra = {}): WordInput => ({ id, de, tr, pos: 'adj', ...x });
export const phrase = (id: string, de: string, tr: string, x: WordExtra = {}): WordInput => ({ id, de, tr, pos: 'phrase', ...x });
export const num = (id: string, de: string, tr: string, x: WordExtra = {}): WordInput => ({ id, de, tr, pos: 'num', ...x });
export const pron = (id: string, de: string, tr: string, x: WordExtra = {}): WordInput => ({ id, de, tr, pos: 'pron', ...x });
export const adv = (id: string, de: string, tr: string, x: WordExtra = {}): WordInput => ({ id, de, tr, pos: 'adv', ...x });
export const other = (id: string, de: string, tr: string, x: WordExtra = {}): WordInput => ({ id, de, tr, pos: 'other', ...x });

type More<T> = Partial<Omit<T, 'kind'>>;
type Draft<T> = Omit<T, 'id' | 'tests'> & { tests?: string[] };

const de = (s: string): Opt => ({ de: s });
const tr = (s: string): Opt => ({ tr: s });

/** Deutscher Satz/Wort → türkische Bedeutung wählen. */
export function meaning(deText: string, optsTr: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  const isWord = !/\s/.test(deText.trim()) || deText.length < 14;
  return { kind: 'choice', q: isWord ? 'Bu ne demek?' : 'Bu cümle ne demek?', de: deText, opts: optsTr.map(tr), a, tier: 2, ...more };
}

/** Türkischer Satz → richtigen deutschen Satz wählen. */
export function translate(trText: string, optsDe: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return { kind: 'choice', q: 'Almancası hangisi?', tr: trText, opts: optsDe.map(de), a, tier: 2, ...more };
}

/** Lückentext: fehlendes Wort wählen. `trans` = Übersetzung des ganzen Satzes. */
export function gap(deText: string, optsDe: string[], a = 0, trans?: string, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return { kind: 'choice', q: 'Boşluğa hangi kelime gelir?', de: deText, opts: optsDe.map(de), a, trans, tier: 2, ...more };
}

/** Situation (türkisch beschrieben) → passenden deutschen Satz wählen. */
export function situation(q: string, optsDe: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return { kind: 'choice', q, opts: optsDe.map(de), a, tier: 2, ...more };
}

/** Zwei (oder mehr) Sätze vergleichen: Welcher ist richtig? */
export function compare(optsDe: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return { kind: 'choice', q: 'Hangi cümle doğru?', opts: optsDe.map(de), a, tier: 2, ...more };
}

/** Satz korrigieren: falscher Satz wird gezeigt, richtige Version wählen. */
export function fix(wrongDe: string, optsDe: string[], a = 0, more: More<ChoiceEx> = {}): Draft<ChoiceEx> {
  return {
    kind: 'choice',
    q: 'Bu cümlede bir hata var. Doğrusu hangisi?',
    de: wrongDe,
    opts: optsDe.map(de),
    a,
    tier: 3,
    ...more,
  };
}

/** Freie Auswahlaufgabe. Strings in `opts` sind deutsch, außer `lang: 'tr'`. */
export function pick(
  q: string,
  opts: (string | Opt)[],
  a = 0,
  more: More<ChoiceEx> & { lang?: 'de' | 'tr' } = {},
): Draft<ChoiceEx> {
  const { lang = 'de', ...rest } = more;
  const conv = (o: string | Opt): Opt => (typeof o === 'string' ? (lang === 'tr' ? tr(o) : de(o)) : o);
  return { kind: 'choice', q, opts: opts.map(conv), a, tier: 2, ...rest };
}

/** Satzbausteine ordnen. */
export function order(deText: string, trText: string, more: More<OrderEx> = {}): Draft<OrderEx> {
  return { kind: 'order', q: 'Kelimeleri doğru sıraya koy.', de: deText, tr: trText, tier: 3, ...more };
}

/** Fehler erkennen: falsches Wort antippen. */
export function err(deText: string, wrong: number, fixWord: string, trText?: string, why?: string): Draft<ErrorEx> {
  return { kind: 'error', q: 'Bu cümlede bir kelime yanlış. Yanlış kelimeye dokun.', de: deText, wrong, fix: fixWord, tr: trText, why, tier: 3 };
}

/** Richtig oder falsch? */
export function tf(deText: string, a: boolean, ref: { em?: string; tr?: string; sw?: string; ctx?: Context }, more: More<TrueFalseEx> = {}): Draft<TrueFalseEx> {
  return { kind: 'tf', q: ref.tr ? 'Almanca cümle bu anlama mı geliyor?' : 'Doğru mu, yanlış mı?', de: deText, a, ...ref, tier: 1, ...more };
}

/** Paare zuordnen. Strings: links deutsch, rechts türkisch. */
export function match(q: string, pairs: [string | Opt, string | Opt][], more: More<MatchEx> = {}): Draft<MatchEx> {
  return {
    kind: 'match',
    q,
    pairs: pairs.map(([l, r]) => ({ l: typeof l === 'string' ? de(l) : l, r: typeof r === 'string' ? tr(r) : r })),
    tier: 2,
    ...more,
  };
}

/** Wort aus Buchstaben bauen. */
export function spell(word: string, trText: string, em?: string, more: More<SpellEx> = {}): Draft<SpellEx> {
  return { kind: 'spell', q: 'Harfleri sırayla seçerek kelimeyi yaz.', word, tr: trText, em, tier: 3, ...more };
}

/** Wort eintippen. */
export function typeIn(q: string, answers: string[], more: More<TypeEx> = {}): Draft<TypeEx> {
  return { kind: 'type', q, answers, tier: 3, ...more };
}

/** Lesetext/Dialog mit mehreren Fragen (jede Frage wird eine eigene Aufgabe mit demselben Text). */
export function read(
  ctx: Context,
  questions: { q: string; de?: string; opts: (string | Opt)[]; a: number; lang?: 'de' | 'tr'; why?: string }[],
  more: More<ChoiceEx> = {},
): Draft<ChoiceEx>[] {
  return questions.map((qq) => {
    const conv = (o: string | Opt): Opt => (typeof o === 'string' ? (qq.lang === 'de' ? de(o) : tr(o)) : o);
    return {
      kind: 'choice' as const,
      q: qq.q,
      de: qq.de,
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

/** Testet ein Wort-Element. */
export const w = (id: string) => `w:${id}`;
/** Testet eine Fähigkeit. */
export const s = (id: string) => `s:${id}`;
