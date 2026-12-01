// Wortschatz-Lektionen („Kelime dersi“).
// Aus Wörtern mit Beispielsatz entsteht eine vollständige Lektion:
//  - Erklärkarten: Nomen mit Artikel und Mehrzahl, Verben mit ihren wichtigsten Formen,
//  - Lückensätze (mit türkischer Bedeutung, damit genau ein Wort passt),
//  - Satzbau (kurze Beispielsätze ordnen) und Satzverständnis.
// Die üblichen Wortübungen (Bedeutung, Bild, Zuordnen, Artikel …) erzeugt die Engine wie bei jeder Lektion.
//
// Im Beispielsatz markieren geschweifte Klammern das neue Wort: "Ich esse gern {Kartoffeln}."
import { lesson } from './build';
import type { Article, ChapterDef, ChoiceEx, ExerciseDraft, ExplainStep, Lesson, OrderEx, PartOfSpeech, WordInput } from './types';

export interface VWord extends WordInput {
  /** Verb: er/sie-Form im Präsens, z. B. "fährt", "ruft an", "freut sich". */
  er?: string;
  /** Verb: Perfekt mit Hilfsverb, z. B. "ist gefahren" (leer = in der Tabelle nicht zeigen). */
  perf?: string;
  /** Verb: ich-Form für die Tabelle, falls sie nicht regelmäßig ist oder keinen Sinn ergibt ("–" bei „es regnet“). */
  ich?: string;
}

type Ex = [de: string, tr: string];
type X = Partial<Omit<VWord, 'de' | 'tr' | 'pos' | 'art' | 'ex' | 'pl' | 'er' | 'perf'>>;

/** ID aus dem deutschen Wort: "Kühlschrank" → "kuehlschrank", "sich freuen" → "sich-freuen". */
export function autoId(de: string): string {
  return de
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mk(pos: PartOfSpeech, de: string, tr: string, ok: string, ex: Ex, x: X = {}): VWord {
  const { id, ...rest } = x;
  return { id: id ?? autoId(de), de, tr, pos, ok, ex: { de: ex[0], tr: ex[1] }, ...rest };
}

/** Nomen: N('die', 'Kartoffel', 'Kartoffeln', 'patates', 'kartofıl', ['Ich esse gern {Kartoffeln}.', 'Patatesi severek yerim.']) – Mehrzahl "-" = keine. */
export const N = (art: Article, de: string, pl: string, tr: string, ok: string, ex: Ex, x?: X): VWord => ({ ...mk('noun', de, tr, ok, ex, x), art, pl });
/** Verb: V('kochen', 'kocht', 'hat gekocht', 'yemek pişirmek', 'kohın', [...]). Perfekt leer lassen, wenn es noch nicht gezeigt werden soll. */
export const V = (de: string, er: string, perf: string, tr: string, ok: string, ex: Ex, x?: X): VWord => ({
  ...mk('verb', de, tr, ok, ex, x),
  er,
  perf: perf || undefined,
});
/** Adjektiv. */
export const A = (de: string, tr: string, ok: string, ex: Ex, x?: X): VWord => mk('adj', de, tr, ok, ex, x);
/** Adverb. */
export const D = (de: string, tr: string, ok: string, ex: Ex, x?: X): VWord => mk('adv', de, tr, ok, ex, x);
/** Wendung / feste Verbindung. */
export const P = (de: string, tr: string, ok: string, ex: Ex, x?: X): VWord => mk('phrase', de, tr, ok, ex, x);
/** Sonstiges (Präposition, Konjunktion, Pronomen …). */
export const O = (de: string, tr: string, ok: string, ex: Ex, x?: X): VWord => mk('other', de, tr, ok, ex, x);

// ---------------------------------------------------------------------------
// Wortformen (damit Beispielsätze und Tabellen nur „bekannte“ Wörter enthalten)

/** ich-Form eines Verbs im Präsens (Grundverb ohne Vorsilbe/„sich“). */
function ichOf(inf: string): string {
  if (inf.endsWith('eln')) return `${inf.slice(0, -3)}le`;
  if (inf.endsWith('ern')) return `${inf.slice(0, -1)}e`;
  if (inf.endsWith('en')) return `${inf.slice(0, -2)}e`;
  if (inf.endsWith('n')) return `${inf.slice(0, -1)}e`;
  return inf;
}

/** Zerlegt ein Verb: "sich anmelden" + "meldet sich an" → Grundverb "melden", Rest ["sich", "an"]. */
function verbParts(w: VWord): { base: string; rest: string[]; finite: string } {
  const erTokens = (w.er ?? '').split(' ').filter(Boolean);
  const finite = erTokens[0] ?? '';
  const rest = erTokens.slice(1);
  let base = w.de.replace(/^sich\s+/, '');
  const particle = rest.find((t) => t !== 'sich' && base.startsWith(t) && base.length > t.length + 2);
  if (particle) base = base.slice(particle.length);
  return { base, rest, finite };
}

/** ich-Form mit Vorsilbe und „mich“: "sich anmelden" → "melde mich an". */
export function ichForm(w: VWord): string {
  const { base, rest } = verbParts(w);
  return [ichOf(base), ...rest.map((t) => (t === 'sich' ? 'mich' : t))].join(' ');
}

function verbForms(w: VWord): string[] {
  if (!w.er) return [];
  const { base, rest, finite } = verbParts(w);
  const du = /(s|ß|z|x)t$/.test(finite) ? finite : finite.replace(/t$/, 'st');
  const ihr = base.endsWith('en') ? `${base.slice(0, -2)}t` : `${base.slice(0, -1)}t`;
  return [ichOf(base), du, finite, ihr, base, ...rest, 'mich', 'dich', 'uns', 'euch', ...(w.perf ? w.perf.split(' ') : [])];
}

function nounForms(w: VWord): string[] {
  const out: string[] = [];
  if (w.pl && w.pl !== '-') {
    out.push(w.pl);
    if (!/[ns]$/.test(w.pl)) out.push(`${w.pl}n`);
  }
  if (w.art === 'der' || w.art === 'das') out.push(`${w.de}s`, `${w.de}es`);
  if (w.art === 'der') out.push(`${w.de}n`, `${w.de}en`);
  return out;
}

function adjForms(w: VWord): string[] {
  if (/\s/.test(w.de)) return [];
  return ['e', 'en', 'er', 'es', 'em'].map((e) => w.de + e);
}

function withForms(w: VWord): WordInput {
  const extra = w.pos === 'verb' ? verbForms(w) : w.pos === 'noun' ? nounForms(w) : w.pos === 'adj' ? adjForms(w) : [];
  const { er: _er, perf: _perf, ich: _ich, ...word } = w;
  void _er;
  void _perf;
  void _ich;
  const forms = [...new Set([...(w.forms ?? []), ...extra])].filter((f) => f && f !== w.de);
  return forms.length ? { ...word, forms } : word;
}

// ---------------------------------------------------------------------------
// Aufgaben aus den Beispielsätzen

const MARK = /\{([^}]+)\}/;

/** Das markierte Wort im Beispielsatz. */
export function markedOf(w: WordInput): string | undefined {
  return w.ex?.de.match(MARK)?.[1];
}

const display = (w: WordInput) => (w.art ? `${w.art} ${w.de}` : w.de);

function trParts(s: string): string[] {
  return s
    .toLocaleLowerCase('tr')
    .replace(/\([^)]*\)/g, ' ')
    .split(/[/;,]/)
    .map((p) => p.replace(/[.!?]/g, '').trim())
    .filter(Boolean);
}

function trOverlap(a: string, b: string): boolean {
  const pa = trParts(a);
  const pb = trParts(b);
  return pa.some((x) => pb.some((y) => x === y || ` ${x} `.includes(` ${y} `) || ` ${y} `.includes(` ${x} `)));
}

/** Andere Wörter der Lektion als Ablenker: zuerst gleiche Wortart, feste Reihenfolge (rotierend). */
function others(w: VWord, all: VWord[], n: number, ok: (o: VWord) => boolean = () => true): VWord[] {
  const i = all.indexOf(w);
  const rotated = [...all.slice(i + 1), ...all.slice(0, i)];
  const fits = (o: VWord) => o !== w && ok(o) && !trOverlap(o.tr, w.tr) && !(w.syn && o.syn === w.syn);
  const out: VWord[] = [];
  for (const o of [...rotated.filter((o) => fits(o) && o.pos === w.pos), ...rotated.filter((o) => fits(o) && o.pos !== w.pos)]) {
    if (out.length >= n) break;
    if (out.some((p) => trOverlap(p.tr, o.tr) || (p.syn && p.syn === o.syn))) continue;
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
    q: 'Boşluğa hangi kelime gelir?',
    de: w.ex.de.replace(MARK, '___'),
    tr: w.ex.tr,
    opts: opts.map((de) => ({ de })),
    a: 0,
    tier: 2,
    why: `\`${display(w)}\` = ${w.tr}`,
    tests: [`w:${w.id}`],
  };
  return ex;
}

function senseEx(w: VWord, all: VWord[], n: number): ExerciseDraft | null {
  if (!w.ex) return null;
  const rest = others(w, all, n - 1, (o) => Boolean(o.ex) && o.ex!.tr !== w.ex!.tr);
  if (!rest.length) return null;
  const ex: Omit<ChoiceEx, 'id' | 'tests'> & { tests: string[] } = {
    kind: 'choice',
    q: 'Bu cümle ne demek?',
    de: w.ex.de,
    opts: [w.ex.tr, ...rest.map((o) => o.ex!.tr)].map((tr) => ({ tr })),
    a: 0,
    tier: 2,
    tests: [`w:${w.id}`],
  };
  return ex;
}

/** Wörter, deren Stellung im Satz frei ist – solche Sätze eignen sich nicht zum Ordnen. */
const MOVABLE = new Set(
  'heute morgen gestern gern gerne oft immer jetzt hier dort da auch sehr schon noch bald dann manchmal abends morgens mittags nachts nachmittags vormittags leider vielleicht natürlich wirklich zuerst später wieder nie selten meistens sofort gleich endlich zusammen allein schnell langsam montags sonntags am im um'.split(
    ' ',
  ),
);

function orderEx(w: VWord): ExerciseDraft | null {
  if (!w.ex) return null;
  const de = w.ex.de.replace(/[{}]/g, '');
  if (/[,;:"„“–]/.test(de) || !/[.!?]$/.test(de)) return null;
  const tiles = de.replace(/[.!?]+$/, '').split(/\s+/);
  if (tiles.length < 3 || tiles.length > 6) return null;
  if (new Set(tiles.map((t) => t.toLowerCase())).size !== tiles.length) return null;
  if (tiles.some((t) => MOVABLE.has(t.toLowerCase()))) return null;
  const ex: Omit<OrderEx, 'id' | 'tests'> & { tests: string[] } = {
    kind: 'order',
    q: 'Kelimeleri doğru sıraya koy.',
    de,
    tr: w.ex.tr,
    tier: 3,
    tests: [`w:${w.id}`],
  };
  return ex;
}

// ---------------------------------------------------------------------------
// Erklärkarten

function nounCard(nouns: VWord[]): ExplainStep {
  const none = nouns.some((w) => w.pl === '-');
  return {
    title: 'İsimler: artikel ve çoğul',
    text: ['Her ismi **artikeliyle** (der, die, das) birlikte öğren.', 'Çoğulda artikel her zaman **die** olur.'],
    table: {
      head: ['Tekil', 'Çoğul', 'Anlamı'],
      rows: nouns.map((w) => [`${w.art} ${w.de}`, w.pl && w.pl !== '-' ? `die ${w.pl}` : '–', w.tr]),
      deCols: [0, 1],
    },
    tip: none ? '“–” = Bu kelime genellikle çoğul kullanılmaz.' : undefined,
  };
}

function verbCard(verbs: VWord[]): ExplainStep {
  const perfMode = verbs.some((w) => w.perf);
  if (perfMode) {
    return {
      title: 'Fiiller',
      text: ['Her fiilin **er/sie** hâlini ve geçmiş zamanını (**Perfekt**) birlikte öğren.'],
      table: {
        head: ['Fiil', 'er / sie', 'Perfekt', 'Anlamı'],
        rows: verbs.map((w) => [w.de, w.er ?? '–', w.perf ? `er ${w.perf}` : '–', w.tr]),
        deCols: [0, 1, 2],
      },
    };
  }
  return {
    title: 'Fiiller',
    text: ['Fiil, kişiye göre değişir. **ich** ve **er/sie** hâllerine dikkat et.'],
    table: {
      head: ['Fiil', 'ich', 'er / sie', 'Anlamı'],
      rows: verbs.map((w) => [w.de, w.ich ?? ichForm(w), w.er ?? '–', w.tr]),
      deCols: [0, 1, 2],
    },
  };
}

function sentenceCard(words: VWord[]): ExplainStep {
  return {
    title: 'Cümlede',
    text: ['Yeni kelimeleri cümle içinde oku. 🔊 ile dinleyebilirsin.'],
    examples: words
      .filter((w) => w.ex)
      .slice(0, 4)
      .map((w) => ({ de: w.ex!.de, tr: w.ex!.tr })),
  };
}

// ---------------------------------------------------------------------------

export interface VocabInput {
  id: string;
  /** Kurzer Titel, z. B. "Mutfak" → Lektion „Kelimeler: Mutfak“. */
  title: string;
  /** Worum es geht (türkisch, klein geschrieben), z. B. "mutfakta kullandığımız eşyalar". */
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
  const words = v.words.map((w) => (v.cat && w.pos === 'noun' && !w.cat ? { ...w, cat: v.cat } : w));
  const n = words.length;
  const nouns = words.filter((w) => w.pos === 'noun');
  const verbs = words.filter((w) => w.pos === 'verb');

  const explain: ExplainStep[] = [];
  if (nouns.length >= 2) explain.push(nounCard(nouns));
  if (verbs.length >= 1) explain.push(verbCard(verbs));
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
    title: `Kelimeler: ${v.title}`,
    goal: `Bu derste ${n} yeni kelime öğreneceksin: ${v.about}.`,
    intro: [`Bu bir **kelime dersi**. Konu: ${v.about}.`, 'Her kelimeyi bir örnek cümleyle göreceksin. 🔊 düğmesine dokunarak okunuşunu dinleyebilirsin.'],
    words: words.map(withForms),
    reuse: v.reuse,
    skills: [{ id: `${v.id}-k`, title: `Kelimeler: ${v.title}`, type: 'vocab' }],
    explain,
    practice,
    review,
    test,
    summary: [`${n} yeni kelime: ${list}`, 'Bu kelimeler artık günlük tekrarda da karşına çıkacak.'],
    known: v.known,
    gen: { article: nouns.length >= 3 },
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
