// Spanische Wortformen nach Regeln: Betonung, Mehrzahl, Artikel der Mehrzahl, Angleichung der Adjektive und Verbformen.
// Wird vom Wortschatz-Baukasten (vocab.ts), von der Lern-Engine (Artikel-Übung) und von der Oberfläche benutzt.
// Unregelmäßiges geben die Lektionen selbst an (z. B. `pl`, Partizip, Indefinido); hier stehen nur die Regeln.
import type { Article, WordInput } from './types';

const STRONG = 'aeoáéó';
const WEAK = 'iuü';
const ACCENTED = 'áéíóú';
const PLAIN: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
const WITH_ACCENT: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };

const isVowel = (c: string) => STRONG.includes(c) || WEAK.includes(c) || c === 'í' || c === 'ú';

/**
 * Silbenkerne eines Wortes als Positionen der Vokalgruppen (Diphthonge zusammen, Hiatus getrennt).
 * „u“ nach q/g vor e/i ist stumm (queso, guerra) und zählt nicht.
 */
export function vowelGroups(word: string): { start: number; end: number }[] {
  const w = word.toLowerCase();
  const out: { start: number; end: number }[] = [];
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    if (!isVowel(c)) continue;
    if (c === 'u' && i > 0 && (w[i - 1] === 'q' || w[i - 1] === 'g') && 'eiéí'.includes(w[i + 1] ?? '')) continue;
    const last = out[out.length - 1];
    if (last && last.end === i - 1) {
      const prev = w[i - 1];
      // Diphthong, wenn mindestens einer der beiden Vokale ein unbetonter schwacher Vokal ist (i, u, ü).
      if (WEAK.includes(prev) || WEAK.includes(c)) {
        last.end = i;
        continue;
      }
    }
    out.push({ start: i, end: i });
  }
  return out;
}

/** Index der betonten Vokalgruppe (geschriebener Akzent, sonst die Regeln für Wörter auf Vokal, n, s). */
export function stressedGroup(word: string): number {
  const groups = vowelGroups(word);
  if (!groups.length) return -1;
  const w = word.toLowerCase();
  const accented = groups.findIndex((g) => [...w.slice(g.start, g.end + 1)].some((c) => ACCENTED.includes(c)));
  if (accented >= 0) return accented;
  const lastChar = w[w.length - 1];
  const penultimate = isVowel(lastChar) || lastChar === 'n' || lastChar === 's';
  return penultimate && groups.length > 1 ? groups.length - 2 : groups.length - 1;
}

/** Setzt einen Akzent auf den Hauptvokal einer Vokalgruppe (starker Vokal, sonst der zweite schwache). */
function accentGroup(word: string, g: { start: number; end: number }): string {
  const seg = word.slice(g.start, g.end + 1);
  let k = [...seg].findIndex((c) => 'aeo'.includes(c.toLowerCase()));
  if (k < 0) k = seg.length - 1;
  const i = g.start + k;
  const c = word[i];
  const acc = WITH_ACCENT[c.toLowerCase()];
  if (!acc) return word;
  return word.slice(0, i) + (c === c.toUpperCase() ? acc.toUpperCase() : acc) + word.slice(i + 1);
}

/** Entfernt den Akzent der letzten Silbe (canción → cancion), außer er trennt einen Hiatus (país, raíz). */
function dropFinalAccent(word: string): string {
  const groups = vowelGroups(word);
  const g = groups[groups.length - 1];
  if (!g) return word;
  for (let i = g.start; i <= g.end; i++) {
    const c = word[i];
    if (!PLAIN[c]) continue;
    const hiatus = (c === 'í' || c === 'ú') && i > 0 && 'aeo'.includes(word[i - 1]);
    if (hiatus) return word;
    return word.slice(0, i) + PLAIN[c] + word.slice(i + 1);
  }
  return word;
}

/** Mehrzahl eines einzelnen Wortes nach den Regeln. */
function pluralOfWord(word: string): string {
  const w = word;
  const last = w[w.length - 1].toLowerCase();
  const groups = vowelGroups(w);
  const stressed = stressedGroup(w);
  const lastStressed = stressed === groups.length - 1;
  // Vokal am Ende: -s (casa → casas, café → cafés, menú → menús)
  if (isVowel(last)) return `${w}s`;
  // z → ces (lápiz → lápices, luz → luces, raíz → raíces)
  if (last === 'z') return `${dropFinalAccent(w.slice(0, -1))}ces`;
  // -s/-x ohne Betonung auf der letzten Silbe bleiben gleich (el lunes → los lunes, la crisis → las crisis)
  if ((last === 's' || last === 'x') && groups.length > 1 && !lastStressed) return w;
  // Konsonant (auch y nach Vokal): -es. Akzent der letzten Silbe fällt weg (canción → canciones),
  // bei Wörtern auf -n mit Betonung auf der vorletzten Silbe kommt einer dazu (joven → jóvenes, examen → exámenes).
  const hasAccent = [...w].some((c) => ACCENTED.includes(c));
  if (hasAccent && lastStressed) return `${dropFinalAccent(w)}es`;
  if (!hasAccent && last === 'n' && groups.length > 1 && stressed === groups.length - 2) return `${accentGroup(w, groups[stressed])}es`;
  return `${w}es`;
}

/**
 * Mehrzahl eines Nomens oder Adjektivs nach den spanischen Regeln: -s nach Vokal, -es nach Konsonant,
 * z → ces, Akzentwechsel (canción → canciones, joven → jóvenes); bei Wendungen wird das erste Wort verändert
 * (fin de semana → fines de semana). Ausnahmen geben die Lektionen mit `pl` an.
 */
export function pluralOf(es: string): string {
  const parts = es.split(' ');
  parts[0] = pluralOfWord(parts[0]);
  return parts.join(' ');
}

/** Mehrzahl eines Wortes, wie die App sie zeigt (`pl` der Lektion, sonst die Regel; "-" = keine Mehrzahl). */
export function pluralForm(w: Pick<WordInput, 'es' | 'pl'>): string | undefined {
  if (w.pl === '-') return undefined;
  return w.pl ?? pluralOf(w.es);
}

/** Artikel der Mehrzahl: los oder las (el agua → las aguas). */
export function pluralArticle(w: { art?: Article; fem?: boolean }): 'los' | 'las' {
  return w.art === 'la' || w.fem ? 'las' : 'los';
}

/** Art eines Nomens für die Artikel-Übung: regelmäßig oder eine der typischen Ausnahmen. */
export function genderHint(w: { es: string; art?: Article; fem?: boolean }): 'masc-a' | 'fem-o' | 'fem-el' | 'regular-o' | 'regular-a' | 'other' {
  const end = w.es.split(' ')[0].toLowerCase();
  if (w.fem) return 'fem-el';
  if (w.art === 'el' && end.endsWith('a')) return 'masc-a';
  if (w.art === 'la' && end.endsWith('o')) return 'fem-o';
  if (w.art === 'el' && end.endsWith('o')) return 'regular-o';
  if (w.art === 'la' && end.endsWith('a')) return 'regular-a';
  return 'other';
}

/** Gehört das Nomen zu den Ausnahmen, die gesondert geübt werden (el día, la mano, el agua …)? */
export function isGenderException(w: { es: string; art?: Article; fem?: boolean; pos?: string }): boolean {
  if (w.pos !== undefined && w.pos !== 'noun') return false;
  const h = genderHint(w);
  return h === 'masc-a' || h === 'fem-o' || h === 'fem-el';
}

// ---------------------------------------------------------------------------
// Adjektive

/** Komparative und andere Adjektive auf -or, die keine weibliche Form haben. */
const OR_INVARIABLE = new Set(['mejor', 'peor', 'mayor', 'menor', 'superior', 'inferior', 'interior', 'exterior', 'anterior', 'posterior']);

/**
 * Formen eines Adjektivs: männlich und weiblich, Einzahl und Mehrzahl.
 * -o/-a/-os/-as (rojo), -e/-es (grande), Konsonant + -es (azul, joven, feliz), -or → -ora (trabajador).
 * Herkunftsadjektive wie español/española, alemán/alemana geben die weibliche Form an (`f` des Wortes).
 */
export function adjectiveForms(es: string, fem?: string): { m: string; f: string; mPl: string; fPl: string } {
  const m = es;
  let f = fem;
  if (!f) {
    if (m.endsWith('o')) f = `${m.slice(0, -1)}a`;
    else if (m.endsWith('or') && !OR_INVARIABLE.has(m)) f = `${m}a`;
    else f = m;
  }
  const mPl = pluralOf(m);
  const fPl = f === m ? mPl : `${f}s`;
  return { m, f, mPl, fPl };
}

/** Die verschiedenen Formen eines Adjektivs für die Anzeige: „alto · alta · altos · altas“, „azul · azules“. */
export function adjectiveFormList(es: string, fem?: string): string[] {
  const { m, f, mPl, fPl } = adjectiveForms(es, fem);
  return [...new Set([m, f, mPl, fPl])];
}

// ---------------------------------------------------------------------------
// Verben

export type VerbClass = 'ar' | 'er' | 'ir';

/** Infinitiv ohne -se und Endung: „levantarse“ → { base: 'levantar', stem: 'levant', cls: 'ar', reflexive: true }. */
export function verbBase(inf: string): { base: string; stem: string; cls: VerbClass; reflexive: boolean } {
  const reflexive = /se$/.test(inf) && /(ar|er|ir|ír)se$/.test(inf);
  const base = reflexive ? inf.slice(0, -2) : inf;
  const ending = base.slice(-2).replace('í', 'i') as VerbClass;
  return { base, stem: base.slice(0, -2), cls: ending, reflexive };
}

/** Regelmäßige Präsensformen (yo, tú, él, nosotros, vosotros, ellos) ohne Pronomen. */
export function regularPresent(inf: string): string[] {
  const { stem, cls } = verbBase(inf);
  const end = cls === 'ar' ? ['o', 'as', 'a', 'amos', 'áis', 'an'] : cls === 'er' ? ['o', 'es', 'e', 'emos', 'éis', 'en'] : ['o', 'es', 'e', 'imos', 'ís', 'en'];
  return end.map((e) => stem + e);
}

/** Regelmäßiges Partizip: -ado / -ido (nach a, e, o: -ído wie leído, oído). */
export function regularParticiple(inf: string): string {
  const { stem, cls } = verbBase(inf);
  if (cls === 'ar') return `${stem}ado`;
  return /[aeo]$/.test(stem) ? `${stem}ído` : `${stem}ido`;
}

/** Unregelmäßige Partizipien (mit den häufigen Zusammensetzungen). Bewusst eine feste Liste: „mover“ ist regelmäßig (movido), obwohl es auf -ver endet. */
export const IRREGULAR_PARTICIPLES: Readonly<Record<string, string>> = {
  abrir: 'abierto',
  cubrir: 'cubierto',
  descubrir: 'descubierto',
  decir: 'dicho',
  predecir: 'predicho',
  escribir: 'escrito',
  describir: 'descrito',
  inscribir: 'inscrito',
  hacer: 'hecho',
  deshacer: 'deshecho',
  rehacer: 'rehecho',
  satisfacer: 'satisfecho',
  morir: 'muerto',
  poner: 'puesto',
  componer: 'compuesto',
  disponer: 'dispuesto',
  exponer: 'expuesto',
  imponer: 'impuesto',
  oponer: 'opuesto',
  proponer: 'propuesto',
  suponer: 'supuesto',
  resolver: 'resuelto',
  disolver: 'disuelto',
  romper: 'roto',
  ver: 'visto',
  prever: 'previsto',
  volver: 'vuelto',
  devolver: 'devuelto',
  envolver: 'envuelto',
  revolver: 'revuelto',
  freír: 'frito',
  imprimir: 'impreso',
};

/** Partizip eines Verbs: unregelmäßig aus der Liste, sonst nach der Regel (levantarse → levantado). */
export function participleOf(inf: string): string {
  return IRREGULAR_PARTICIPLES[verbBase(inf).base] ?? regularParticiple(inf);
}

/** Regelmäßige Indefinido-Formen (yo … ellos), mit den Schreibänderungen -qué/-gué/-cé und -yó/-yeron. */
export function regularIndefinido(inf: string): string[] {
  const { stem, cls } = verbBase(inf);
  if (cls === 'ar') {
    const yo = stem.endsWith('c') ? `${stem.slice(0, -1)}qué` : stem.endsWith('g') ? `${stem}ué` : stem.endsWith('z') ? `${stem.slice(0, -1)}cé` : `${stem}é`;
    return [yo, `${stem}aste`, `${stem}ó`, `${stem}amos`, `${stem}asteis`, `${stem}aron`];
  }
  if (/[aeo]$/.test(stem)) return [`${stem}í`, `${stem}íste`, `${stem}yó`, `${stem}ímos`, `${stem}ísteis`, `${stem}yeron`];
  // -uir (construir, incluir): construí, construiste, construyó … construyeron; nicht -guir/-quir (seguir).
  if (/[^gq]u$/.test(stem)) return [`${stem}í`, `${stem}iste`, `${stem}yó`, `${stem}imos`, `${stem}isteis`, `${stem}yeron`];
  return [`${stem}í`, `${stem}iste`, `${stem}ió`, `${stem}imos`, `${stem}isteis`, `${stem}ieron`];
}

/** Indefinido aus den angegebenen Formen yo und él/ella ableiten (tuve/tuvo → tuviste, tuvimos …; dije → dijeron). */
export function indefinidoFrom(yo: string, el: string, inf: string): string[] {
  // ir und ser haben dieselben Formen: fui, fuiste, fue, fuimos, fuisteis, fueron.
  if (yo === 'fui') return ['fui', 'fuiste', el, 'fuimos', 'fuisteis', 'fueron'];
  const { cls } = verbBase(inf);
  if (yo.endsWith('é') || yo.endsWith('í')) {
    // schwache Formen mit Stammwechsel in der 3. Person (pedí/pidió, dormí/durmió)
    const reg = regularIndefinido(inf);
    const s3 = el.endsWith('yó') ? el.slice(0, -2) : el.slice(0, el.endsWith('ió') ? -2 : -1);
    const ellos = cls === 'ar' ? `${s3}aron` : el.endsWith('yó') ? `${s3}yeron` : `${s3}ieron`;
    return [yo, reg[1], el, reg[3], reg[4], ellos];
  }
  // starke Formen (tuve, estuve, pude, hice/hizo, dije …): Stamm + e, iste, o, imos, isteis, ieron (nach j: eron)
  const stem = yo.slice(0, -1);
  const ellos = stem.endsWith('j') ? `${stem}eron` : `${stem}ieron`;
  return [yo, `${stem}iste`, el, `${stem}imos`, `${stem}isteis`, ellos];
}

/**
 * Markiert in einer angegebenen Form, was von der regelmäßigen Form abweicht, mit {…}:
 * quiero → qu{ie}ro (e → ie), puedo → p{ue}do (o → ue), pido → p{i}do (e → i), tengo → ten{g}o, conozco → cono{z}co.
 * Schon markierte Formen bleiben, wie sie sind.
 */
export function markIrregular(given: string, regular: string): string {
  if (given.includes('{') || given === regular) return given;
  let p = 0;
  while (p < given.length && p < regular.length && given[p] === regular[p]) p++;
  let s = 0;
  while (s < given.length - p && s < regular.length - p && given[given.length - 1 - s] === regular[regular.length - 1 - s]) s++;
  let mid = given.slice(p, given.length - s);
  // e → ie: nur das eingeschobene i ist anders; markiert wird „ie“.
  if (regular.slice(p, regular.length - s) === '' && mid === 'i' && given[p + 1] === 'e') {
    mid = 'ie';
    s -= 1;
  }
  // u → ue (jugar: juego): das eingeschobene e steht hinter dem u; markiert wird „ue“.
  if (regular.slice(p, regular.length - s) === '' && mid === 'e' && given[p - 1] === 'u') {
    mid = 'ue';
    p -= 1;
  }
  if (!mid) return given;
  return `${given.slice(0, p)}{${mid}}${given.slice(given.length - s)}`;
}
