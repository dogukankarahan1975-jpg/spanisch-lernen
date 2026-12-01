// Wortschatz-Lektionen („Wörter: …“).
// Aus Wörtern mit Beispielsatz entsteht eine vollständige Lektion:
//  - Erklärkarten: Nomen mit Artikel und Mehrzahl, Verben mit ihren wichtigsten Formen, Adjektive mit ihren Formen,
//  - Lückensätze (mit deutscher Bedeutung, damit genau ein Wort passt),
//  - Satzbau (kurze Beispielsätze ordnen) und Satzverständnis.
// Die üblichen Wortübungen (Bedeutung, Bild, Zuordnen, Artikel …) erzeugt die Engine wie bei jeder Lektion.
//
// Im Beispielsatz markieren geschweifte Klammern das neue Wort: "Me gustan las {patatas}."
import { lesson } from './build';
import {
  adjectiveForms,
  genderHint,
  isGenderException,
  indefinidoFrom,
  markIrregular,
  participleOf,
  pluralArticle,
  pluralForm,
  regularIndefinido,
  regularPresent,
  verbBase,
} from './spanish';
import { orderTiles } from '../engine/text';
import type { Article, ChapterDef, ChoiceEx, ExerciseDraft, ExplainStep, Lesson, OrderEx, PartOfSpeech, WordInput } from './types';

export interface VWord extends WordInput {
  /** Verb: yo-Form im Präsens, z. B. "hablo", "me levanto", "quiero", "tengo". */
  yo?: string;
  /** Verb: él/ella-Form im Präsens, z. B. "habla", "se levanta", "quiere", "tiene". */
  el?: string;
  /** Verb: Partizip, wenn es weder der Regel (-ado/-ido) noch der Liste in spanish.ts folgt. */
  part?: string;
  /** Verb: Indefinido für yo und él/ella, wenn unregelmäßig (["tuve", "tuvo"]); sonst nach der Regel. */
  indef?: [yo: string, el: string];
}

type Ex = [es: string, de: string];
type X = Partial<Omit<VWord, 'es' | 'de' | 'pos' | 'art' | 'ex' | 'yo' | 'el'>>;

/** ID aus dem spanischen Wort: "buenos días" → "buenos-dias", "año" → "anyo", "levantarse" → "levantarse". */
export function autoId(es: string): string {
  return es
    .toLowerCase()
    .replace(/ñ/g, 'ny')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mk(pos: PartOfSpeech, es: string, de: string, aus: string, ex: Ex, x: X = {}): VWord {
  const { id, ...rest } = x;
  return { id: id ?? autoId(es), es, de, pos, aus, ex: { es: ex[0], de: ex[1] }, ...rest };
}

/** Nomen: N('la', 'mesa', 'Tisch', 'ME-sa', ['La {mesa} es nueva.', 'Der Tisch ist neu.']). Mehrzahl nach der Regel, sonst `x.pl` ("-" = keine). */
export const N = (art: Article, es: string, de: string, aus: string, ex: Ex, x?: X): VWord => ({ ...mk('noun', es, de, aus, ex, x), art });
/** Verb: V('hablar', 'hablo', 'habla', 'sprechen', 'a-BLAR', [...]). Unregelmäßiges steht in den Formen (quiero, tengo) und in `x`. */
export const V = (es: string, yo: string, el: string, de: string, aus: string, ex: Ex, x?: X): VWord => ({ ...mk('verb', es, de, aus, ex, x), yo, el });
/** Adjektiv: A('rojo', 'rot', 'RO-cho', [...]); weibliche Form nach der Regel, sonst `x.f` (española). */
export const A = (es: string, de: string, aus: string, ex: Ex, x?: X): VWord => mk('adj', es, de, aus, ex, x);
/** Adverb. */
export const D = (es: string, de: string, aus: string, ex: Ex, x?: X): VWord => mk('adv', es, de, aus, ex, x);
/** Wendung / feste Verbindung. */
export const P = (es: string, de: string, aus: string, ex: Ex, x?: X): VWord => mk('phrase', es, de, aus, ex, x);
/** Sonstiges (Präposition, Konjunktion, Pronomen …). */
export const O = (es: string, de: string, aus: string, ex: Ex, x?: X): VWord => mk('other', es, de, aus, ex, x);

// ---------------------------------------------------------------------------
// Stufe aus der Lektions-ID ("a2-k-…" → A2): ab A2 zeigt die Verbtabelle das Perfecto, ab B1 das Indefinido.

const LEVEL_RANK: Record<string, number> = { e: 0, a1: 1, a2: 2, b1: 3, b1p: 4, b2: 5 };
export function levelRank(lessonId: string): number {
  return LEVEL_RANK[lessonId.split('-')[0]] ?? 1;
}

// ---------------------------------------------------------------------------
// Verbformen

const REFLEXIVE_PRONOUNS = ['me', 'te', 'se', 'nos', 'os'];
const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
const plain = (s: string) => s.replace(/[{}]/g, '');

/** Zerlegt eine angegebene Form in Pronomen und Verb: "me levanto" → ["me", "levanto"]. */
function splitPronoun(form: string): [string, string] {
  const parts = form.trim().split(/\s+/);
  return parts.length > 1 && REFLEXIVE_PRONOUNS.includes(parts[0]) ? [parts[0], parts.slice(1).join(' ')] : ['', form.trim()];
}

export interface VerbInfo {
  /** yo- und él-Form mit Markierung {…} für alles, was von der Regel abweicht. */
  yo: string;
  el: string;
  /** Wurde etwas markiert (Stammwechsel oder unregelmäßige yo-Form)? */
  irregular: boolean;
  reflexive: boolean;
  participle: string;
  /** Indefinido yo, ellos/ellas usw. */
  indefinido: string[];
  /** Alle Formen, die mit dem Verb als bekannt gelten (für die Inhaltsprüfung). */
  forms: string[];
}

/** Formen eines Verbs aus Infinitiv, yo- und él-Form (und den Angaben für Unregelmäßiges). */
export function verbInfo(w: Pick<VWord, 'es' | 'yo' | 'el' | 'part' | 'indef'>, rank = 1): VerbInfo {
  const { reflexive } = verbBase(w.es);
  const reg = regularPresent(w.es);
  const [yoPron, yoVerb] = splitPronoun(w.yo ?? '');
  const [elPron, elVerb] = splitPronoun(w.el ?? '');
  const yoMarked = markIrregular(yoVerb || reg[0], reg[0]);
  const elMarked = markIrregular(elVerb || reg[2], reg[2]);
  const yo = [yoPron, yoMarked].filter(Boolean).join(' ');
  const el = [elPron, elMarked].filter(Boolean).join(' ');
  const yoPlain = plain(yoMarked);
  const elPlain = plain(elMarked);
  // tú und ellos aus der él-Form (habla → hablas, hablan; quiere → quieres, quieren); nosotros/vosotros nach der Regel.
  const present = [yoPlain, `${elPlain}s`, elPlain, reg[3], reg[4], `${elPlain}n`];
  const participle = w.part ?? participleOf(w.es);
  const indefinido = w.indef ? indefinidoFrom(w.indef[0], w.indef[1], w.es) : regularIndefinido(w.es);
  const forms = [...present, ...(reflexive ? REFLEXIVE_PRONOUNS : []), w.es];
  if (rank >= 2) forms.push(participle, ...HABER);
  if (rank >= 3) forms.push(...indefinido);
  return { yo, el, irregular: yoMarked !== yoPlain || elMarked !== elPlain, reflexive, participle, indefinido, forms: [...new Set(forms)] };
}

function nounForms(w: VWord): string[] {
  const pl = pluralForm(w);
  return pl ? [pl, pluralArticle(w)] : [];
}

function adjForms(w: VWord): string[] {
  if (/\s/.test(w.es)) return [];
  const f = adjectiveForms(w.es, w.f);
  return [f.f, f.mPl, f.fPl];
}

function withForms(w: VWord, rank: number): WordInput {
  const extra = w.pos === 'verb' ? verbInfo(w, rank).forms : w.pos === 'noun' ? nounForms(w) : w.pos === 'adj' ? adjForms(w) : [];
  const { yo: _yo, el: _el, part: _part, indef: _indef, ...word } = w;
  void _yo;
  void _el;
  void _part;
  void _indef;
  const forms = [...new Set([...(w.forms ?? []), ...extra])].filter((x) => x && x !== w.es);
  return forms.length ? { ...word, forms } : word;
}

// ---------------------------------------------------------------------------
// Aufgaben aus den Beispielsätzen

const MARK = /\{([^}]+)\}/;

/** Das markierte Wort im Beispielsatz. */
export function markedOf(w: WordInput): string | undefined {
  return w.ex?.es.match(MARK)?.[1];
}

const display = (w: WordInput) => (w.art ? `${w.art} ${w.es}` : w.es);

function deParts(s: string): string[] {
  return s
    .toLocaleLowerCase('de')
    .replace(/\([^)]*\)/g, ' ')
    .split(/[/;,]/)
    .map((p) => p.replace(/[.!?]/g, '').trim())
    .filter(Boolean);
}

function deOverlap(a: string, b: string): boolean {
  const pa = deParts(a);
  const pb = deParts(b);
  return pa.some((x) => pb.some((y) => x === y || ` ${x} `.includes(` ${y} `) || ` ${y} `.includes(` ${x} `)));
}

/** Andere Wörter der Lektion als Ablenker: zuerst gleiche Wortart, feste Reihenfolge (rotierend). */
function others(w: VWord, all: VWord[], n: number, ok: (o: VWord) => boolean = () => true): VWord[] {
  const i = all.indexOf(w);
  const rotated = [...all.slice(i + 1), ...all.slice(0, i)];
  const fits = (o: VWord) => o !== w && ok(o) && !deOverlap(o.de, w.de) && !(w.syn && o.syn === w.syn);
  const out: VWord[] = [];
  for (const o of [...rotated.filter((o) => fits(o) && o.pos === w.pos), ...rotated.filter((o) => fits(o) && o.pos !== w.pos)]) {
    if (out.length >= n) break;
    if (out.some((p) => deOverlap(p.de, o.de) || (p.syn && p.syn === o.syn))) continue;
    out.push(o);
  }
  return out;
}

function gapEx(w: VWord, all: VWord[], n: number): ExerciseDraft | null {
  const t = markedOf(w);
  if (!t || !w.ex) return null;
  const opts: string[] = [t];
  for (const o of others(w, all, all.length, (o) => Boolean(markedOf(o)))) {
    const m = markedOf(o)!;
    if (opts.length >= n) break;
    if (!opts.some((x) => x.toLowerCase() === m.toLowerCase())) opts.push(m);
  }
  if (opts.length < 2) return null;
  const ex: Omit<ChoiceEx, 'id' | 'tests'> & { tests: string[] } = {
    kind: 'choice',
    q: 'Welches Wort passt in die Lücke?',
    es: w.ex.es.replace(MARK, '___'),
    de: w.ex.de,
    opts: opts.map((es) => ({ es })),
    a: 0,
    tier: 2,
    why: `\`${display(w)}\` = ${w.de}`,
    tests: [`w:${w.id}`],
  };
  return ex;
}

function senseEx(w: VWord, all: VWord[], n: number): ExerciseDraft | null {
  if (!w.ex) return null;
  const rest = others(w, all, n - 1, (o) => Boolean(o.ex) && o.ex!.de !== w.ex!.de);
  if (!rest.length) return null;
  const ex: Omit<ChoiceEx, 'id' | 'tests'> & { tests: string[] } = {
    kind: 'choice',
    q: 'Was bedeutet dieser Satz?',
    es: w.ex.es,
    opts: [w.ex.de, ...rest.map((o) => o.ex!.de)].map((de) => ({ de })),
    a: 0,
    tier: 2,
    tests: [`w:${w.id}`],
  };
  return ex;
}

/** Wörter, deren Stellung im Satz frei ist – solche Sätze eignen sich nicht zum Ordnen. */
const MOVABLE = new Set(
  'hoy mañana ayer ahora siempre nunca también tampoco ya todavía aquí allí ahí luego después antes pronto tarde temprano normalmente quizás además entonces juntos solo sola muy bien mal mucho poco veces'.split(
    ' ',
  ),
);

function orderEx(w: VWord): ExerciseDraft | null {
  if (!w.ex) return null;
  const es = w.ex.es.replace(/[{}]/g, '');
  if (/[,;:"„“–]/.test(es) || !/[.!?]$/.test(es)) return null;
  const { tiles } = orderTiles(es);
  if (tiles.length < 3 || tiles.length > 6) return null;
  if (new Set(tiles.map((t) => t.toLowerCase())).size !== tiles.length) return null;
  if (tiles.some((t) => MOVABLE.has(t.toLowerCase()))) return null;
  const ex: Omit<OrderEx, 'id' | 'tests'> & { tests: string[] } = {
    kind: 'order',
    q: 'Bring die Wörter in die richtige Reihenfolge.',
    es,
    de: w.ex.de,
    tier: 3,
    tests: [`w:${w.id}`],
  };
  return ex;
}

// ---------------------------------------------------------------------------
// Erklärkarten

function nounCard(nouns: VWord[]): ExplainStep {
  const none = nouns.some((w) => w.pl === '-');
  const exceptions = nouns.filter((w) => ['masc-a', 'fem-o', 'fem-el'].includes(genderHint(w)));
  const femEl = exceptions.filter((w) => w.fem);
  const notes: string[] = [];
  if (exceptions.some((w) => !w.fem)) {
    notes.push(`Merke dir diese Ausnahmen: ${exceptions.filter((w) => !w.fem).map((w) => `\`${display(w)}\``).join(', ')} – das Wortende passt nicht zum Artikel.`);
  }
  for (const w of femEl) notes.push(`\`${display(w)}\` ist weiblich. Vor betontem a- steht in der Einzahl \`el\`, in der Mehrzahl \`las\`.`);
  return {
    title: 'Nomen: Artikel und Mehrzahl',
    text: ['Lerne jedes Nomen mit seinem **Artikel**: `el` (männlich) oder `la` (weiblich).', 'In der Mehrzahl heißt der Artikel `los` oder `las`.'],
    table: {
      head: ['Einzahl', 'Mehrzahl', 'Bedeutung'],
      rows: nouns.map((w) => {
        const pl = pluralForm(w);
        return [`${w.art} ${w.es}`, pl ? `${pluralArticle(w)} ${pl}` : '–', w.de];
      }),
      esCols: [0, 1],
    },
    tip: none ? '„–“ = Dieses Wort benutzt man meist nicht in der Mehrzahl.' : undefined,
    warn: notes.length ? notes.join(' ') : undefined,
  };
}

function verbCard(verbs: VWord[], rank: number): ExplainStep {
  const infos = verbs.map((w) => verbInfo(w, rank));
  const head = ['Verb', 'yo', 'él / ella'];
  if (rank >= 2) head.push('Perfecto');
  if (rank >= 3) head.push('Indefinido');
  head.push('Bedeutung');
  const rows = verbs.map((w, i) => {
    const info = infos[i];
    const row = [w.es, info.yo, info.el];
    if (rank >= 2) row.push(`${info.reflexive ? 'me ' : ''}he ${info.participle}`);
    if (rank >= 3) row.push(info.indefinido[0]);
    row.push(w.de);
    return row;
  });
  const esCols = head.map((_, i) => i).filter((i) => i < head.length - 1);
  const text = ['Das Verb ändert sich mit der Person. Achte auf die Formen für **yo** (ich) und **él/ella** (er/sie).'];
  const marked = infos.find((x) => x.irregular);
  if (marked) text.push(`Farbig markiert ist, was nicht nach der Regel geht: ein Stammwechsel (e → ie, o → ue, e → i) oder eine unregelmäßige yo-Form, z. B. \`${marked.yo}\`.`);
  const refl = verbs.findIndex((w) => verbBase(w.es).reflexive);
  if (refl >= 0) text.push(`Verben auf **-se** sind reflexiv: \`${verbs[refl].es}\` → \`${plain(infos[refl].yo)}\`, \`${plain(infos[refl].el)}\`.`);
  if (rank >= 2) {
    text.push('**Perfecto**: `he` + Partizip (ich habe … gemacht).');
    if (refl >= 0) text.push(`Bei Verben auf **-se** steht das Pronomen vor \`he\`: \`me he ${infos[refl].participle}\`.`);
  }
  return { title: 'Verben', text, table: { head, rows, esCols } };
}

function adjCard(adjs: VWord[]): ExplainStep {
  return {
    title: 'Adjektive passen sich an',
    text: ['Ein Adjektiv richtet sich nach dem Nomen: männlich oder weiblich, Einzahl oder Mehrzahl.'],
    table: {
      head: ['männlich', 'weiblich', 'Mehrzahl', 'Bedeutung'],
      rows: adjs.map((w) => {
        const f = adjectiveForms(w.es, w.f);
        return [f.m, f.f, f.mPl === f.fPl ? f.mPl : `${f.mPl} / ${f.fPl}`, w.de];
      }),
      esCols: [0, 1, 2],
    },
  };
}

function sentenceCard(words: VWord[]): ExplainStep {
  return {
    title: 'Im Satz',
    text: ['Lies die neuen Wörter im Satz. Mit dem Lautsprecher-Knopf kannst du sie anhören.'],
    examples: words
      .filter((w) => w.ex)
      .slice(0, 4)
      .map((w) => ({ es: w.ex!.es, de: w.ex!.de })),
  };
}

// ---------------------------------------------------------------------------

export interface VocabInput {
  id: string;
  /** Kurzer Titel, z. B. "Küche" → Lektion „Wörter: Küche“. */
  title: string;
  /** Worum es geht (deutsch, klein geschrieben), z. B. "Dinge in der Küche". */
  about: string;
  words: VWord[];
  /** Kategorie für Nomen ohne eigene Kategorie (für passende Ablenker). */
  cat?: string;
  known?: string[];
  reuse?: string[];
  /** Zusätzliche Erklärkarten nach den automatischen Karten. */
  notes?: ExplainStep[];
  practice?: ExerciseDraft[];
  review?: ExerciseDraft[];
  test?: ExerciseDraft[];
  /** Grammatiklektion desselben Kapitels, deren Wörter diese Lektion braucht: Sie wird frühestens danach eingeordnet. */
  after?: string;
}

/** Wortlektion → Grammatiklektion, nach der sie frühestens kommen darf (aus `VocabInput.after`). */
const AFTER = new Map<string, string>();

/** Anzahl Antwortoptionen in Lückensätzen. */
const GAP_OPTIONS = 4;

export function vocab(v: VocabInput): Lesson {
  if (v.after) AFTER.set(v.id, v.after);
  const rank = levelRank(v.id);
  const words = v.words.map((w) => (v.cat && w.pos === 'noun' && !w.cat ? { ...w, cat: v.cat } : w));
  const n = words.length;
  const nouns = words.filter((w) => w.pos === 'noun');
  const verbs = words.filter((w) => w.pos === 'verb');
  const adjs = words.filter((w) => w.pos === 'adj');

  const explain: ExplainStep[] = [];
  if (nouns.length >= 2) explain.push(nounCard(nouns));
  if (verbs.length >= 1) explain.push(verbCard(verbs, rank));
  if (adjs.length >= 2) explain.push(adjCard(adjs));
  if (!explain.length) explain.push(sentenceCard(words));
  explain.push(...(v.notes ?? []));

  const half = Math.ceil(n / 2);
  const first = words.slice(0, half);
  const second = words.slice(half);
  const compact = (arr: (ExerciseDraft | null)[]) => arr.filter((e): e is ExerciseDraft => e !== null);

  const orders = compact(words.map(orderEx)).slice(0, 2);
  const practice = [...compact(first.slice(0, 5).map((w) => gapEx(w, words, GAP_OPTIONS))), ...orders, ...(v.practice ?? [])];
  const review = [...compact(first.slice(0, 2).map((w) => senseEx(w, words, 3))), ...(v.review ?? [])];
  const test = [
    ...compact(second.slice(0, 6).map((w) => gapEx(w, words, GAP_OPTIONS))),
    ...compact(first.slice(2, 4).map((w) => senseEx(w, words, 3))),
    ...(v.test ?? []),
  ];
  // Kleine Lektionen: genug Aufgaben für Wiederholung und Abschluss.
  for (const w of words) {
    if (test.length >= 4) break;
    const e = senseEx(w, words, 3);
    if (e && !test.some((x) => x.tests?.[0] === e.tests?.[0] && x.kind === e.kind)) test.push(e);
  }

  const list = words.map((w) => `\`${display(w)}\``).join(', ');
  return lesson({
    id: v.id,
    title: `Wörter: ${v.title}`,
    goal: `In dieser Lektion lernst du ${n} neue Wörter: ${v.about}.`,
    intro: [`Das ist eine **Wortschatzlektion**. Thema: ${v.about}.`, 'Du siehst jedes Wort in einem Beispielsatz. Mit dem Lautsprecher-Knopf kannst du es anhören.'],
    words: words.map((w) => withForms(w, rank)),
    reuse: v.reuse,
    skills: [{ id: `${v.id}-k`, title: `Wörter: ${v.title}`, type: 'vocab' }],
    explain,
    practice,
    review,
    test,
    summary: [`${n} neue Wörter: ${list}`, 'Diese Wörter kommen ab jetzt auch in der Tageswiederholung.'],
    known: v.known,
    // Artikel üben ab drei Nomen – und immer, wenn eine Ausnahme dabei ist (el día, la mano …).
    gen: { article: nouns.length >= 3 || nouns.some((w) => isGenderException(w)) },
  });
}

/**
 * Verteilt die Wortschatz-Lektionen eines Kapitels gleichmäßig zwischen die Grammatiklektionen, statt sie als Block
 * ans Kapitelende zu hängen. Grund: verteiltes und abwechselndes Üben (Spacing, Interleaving) führt nachweislich zu
 * besserem Behalten als geblocktes Üben (Cepeda u. a. 2006; Nakata & Suzuki 2019; Pan u. a. 2019). Außerdem mischen
 * die Wiederholungsteile der folgenden Lektionen so Wörter und Grammatik.
 * Eine Wortlektion kommt in das Unterkapitel der Grammatiklektion davor. Bei `beforeLast` bleibt das letzte
 * Unterkapitel (z. B. eine Gesamtwiederholung) am Ende und ohne Wortlektionen.
 */
export function withVocab(ch: ChapterDef, byChapter: Record<string, Lesson[]>, beforeLast: string[] = []): ChapterDef {
  const vocabLessons = byChapter[ch.id];
  if (!vocabLessons?.length) return ch;
  const tail = beforeLast.includes(ch.id) ? ch.topics.slice(-1) : [];
  const main = tail.length ? ch.topics.slice(0, -1) : ch.topics;
  const grammar = main.flatMap((t) => t.lessons.map((l) => l.id));
  const nG = grammar.length;
  const nV = vocabLessons.length;
  // Wortlektion j folgt auf Grammatiklektion floor((j + 0.5) · nG / nV): gleichmäßig über das Kapitel verteilt –
  // aber nie vor der Grammatiklektion, deren Wörter sie braucht (`after`).
  const slot = vocabLessons.map((v, j) => {
    let at = Math.min(nG - 1, Math.floor(((j + 0.5) * nG) / nV));
    const need = AFTER.get(v.id);
    if (need) {
      const k = grammar.indexOf(need);
      if (k < 0) throw new Error(`${v.id}: after '${need}' ist keine Lektion in ${ch.id}`);
      at = Math.max(at, k);
    }
    return at;
  });
  let g = 0;
  const topics = main.map((t) => {
    const lessons: typeof t.lessons = [];
    for (const l of t.lessons) {
      lessons.push(l);
      vocabLessons.forEach((v, j) => slot[j] === g && lessons.push(v));
      g++;
    }
    return { ...t, lessons };
  });
  return { ...ch, topics: [...topics, ...tail] };
}
