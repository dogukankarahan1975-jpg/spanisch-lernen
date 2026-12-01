// Datentypen für alle Lerninhalte.
// Die Inhalte (Stufen, Kapitel, Lektionen, Wörter, Übungen) sind reine Daten
// und strikt von der Benutzeroberfläche getrennt.
//
// Konventionen:
//  - Felder mit dem Namen `es` sind SPANISCH (Lernsprache).
//  - Felder mit dem Namen `de` sowie alle Erklärtexte (q, text, why, …) sind DEUTSCH.
//  - `aus` ist die Aussprachehilfe in deutschen Buchstaben, z. B. [GRA-thjas] für „gracias“.
//  - In spanischen Texten markieren geschweifte Klammern einen Teil farbig: "habl{o}".
//  - In deutschen Texten markiert **…** fett, und `…` zeigt ein spanisches Wort.

/** Artikel im Singular. Die Mehrzahl (los / las) ergibt sich daraus. */
export type Article = 'el' | 'la';
export type PartOfSpeech = 'noun' | 'verb' | 'adj' | 'phrase' | 'num' | 'pron' | 'adv' | 'other';

export interface WordInput {
  /** Eindeutige ID, z. B. "mesa". */
  id: string;
  /** Spanisches Wort ohne Artikel, z. B. "mesa". */
  es: string;
  /** Deutsche Bedeutung. */
  de: string;
  pos: PartOfSpeech;
  /** Artikel (nur bei Nomen). */
  art?: Article;
  /**
   * Weibliches Nomen mit `el` im Singular (betontes a- am Anfang: el agua, el aula).
   * In der Mehrzahl steht dann `las` (las aguas), und Adjektive sind weiblich (el agua fría).
   */
  fem?: boolean;
  /** Mehrzahl ohne Artikel (z. B. "mesas"); "-" = keine Mehrzahl üblich; fehlt sie, gelten die Regeln (`pluralOf`). */
  pl?: string;
  /** Adjektiv: weibliche Form, wenn sie nicht der Regel folgt (español → española, alemán → alemana). */
  f?: string;
  /** Aussprachehilfe in deutschen Buchstaben, betonte Silbe groß (nur Lesehilfe, kein Audio). */
  aus?: string;
  /** Emoji als Bild. */
  em?: string;
  /** Farbmuster (Hex) – für Farben. */
  sw?: string;
  /** Beispielsatz. */
  ex?: { es: string; de: string };
  /** Kurzer Hinweis auf Deutsch. */
  note?: string;
  /** Weitere Wortformen, die mit diesem Wort als bekannt gelten (z. B. "hablo"). */
  forms?: string[];
  /** Kategorie für sinnvolle Ablenker (z. B. "farbe", "moebel"). */
  cat?: string;
  /** Synonymgruppe: Wörter derselben Gruppe werden nie als Ablenker füreinander benutzt. */
  syn?: string;
}

export interface Word extends WordInput {
  /** Lektion, in der das Wort eingeführt wird (wird von der Registry gesetzt). */
  lessonId: string;
}

export type SkillType = 'grammar' | 'vocab' | 'letters' | 'reading' | 'communication';

export interface SkillInput {
  id: string;
  /** Deutscher Titel, z. B. "Soy … (ich bin …)". */
  title: string;
  type: SkillType;
}

export interface Skill extends SkillInput {
  lessonId: string;
}

// ---------- Erklärungen ----------

export interface Example {
  es: string;
  de: string;
  /** Aussprachehilfe für das Beispiel (optional). */
  aus?: string;
  em?: string;
}

export interface ExplainStep {
  /** Deutsche Überschrift. */
  title: string;
  /** Deutsche Absätze. */
  text?: string[];
  /** Spanische Beispiele mit Übersetzung. */
  examples?: Example[];
  /** Gegenüberstellung Deutsch ↔ Spanisch. */
  pairs?: { de: string; es: string }[];
  /** Buchstaben-/Lautkarten: spanische Schreibung → Aussprache in deutschen Buchstaben, mit Beispielwort. */
  letters?: { es: string; de: string; ex?: string; exAus?: string }[];
  /** Kleine Tabelle; Spalten in `esCols` sind spanisch. */
  table?: ExplainTable;
  /** Tipp (deutsch). */
  tip?: string;
  /** Typischer Fehler (deutsch). */
  warn?: string;
}

/** Tabelle in einer Erklärung. Passt sie auf dem Telefon nicht in die Breite, zeigt die App die Zeilen als Karten. */
export interface ExplainTable {
  head: string[];
  rows: string[][];
  /** Spalten mit spanischem Text. */
  esCols?: number[];
  /** `slots`: jede Zeile ist ein Satz, jede Spalte ein beschrifteter Baustein (für Satzbau-Tabellen). */
  layout?: 'slots';
  /** Hervorgehobene Spalten bei `slots` (z. B. die Verben). */
  hl?: number[];
}

// ---------- Übungen ----------

/** Antwortoption: spanischer Text, deutscher Text, Bild oder Farbe. */
export interface Opt {
  es?: string;
  de?: string;
  em?: string;
  sw?: string;
}

/** Lesetext oder Dialog, der zu einer Frage gehört. */
export interface Context {
  title?: string;
  /** Spanische Textzeilen. */
  text?: string[];
  /** Dialogzeilen. */
  dialog?: { who: string; es: string }[];
  /** Deutsche Übersetzung (wird erst nach der Antwort gezeigt). */
  de?: string[];
}

interface ExBase {
  id: string;
  /** Lern-Elemente, die diese Übung prüft: "w:<wortId>" oder "s:<skillId>". */
  tests: string[];
  /** Deutsche Erklärung, warum die Lösung richtig ist. */
  why?: string;
  /** Lektion, aus der die Übung stammt (wird gesetzt). */
  lessonId?: string;
  /** Automatisch erzeugt? */
  gen?: boolean;
  /** Schwierigkeit 1–3 (für die Reihenfolge). */
  tier?: number;
}

/** Auswahlaufgabe (Multiple Choice, Lückentext, Bedeutung, Situation, Dialog, Lesetext …). */
export interface ChoiceEx extends ExBase {
  kind: 'choice';
  /** Deutsche Aufgabenstellung. */
  q: string;
  /** Spanischer Text zur Aufgabe; "___" = Lücke. */
  es?: string;
  /** Deutscher Text zur Aufgabe (z. B. Satz, der übersetzt werden soll). */
  de?: string;
  /** Bild. */
  em?: string;
  /** Farbe. */
  sw?: string;
  /** Aussprachehilfe zum spanischen Text. */
  aus?: string;
  ctx?: Context;
  opts: Opt[];
  /** Index der richtigen Option (in der geschriebenen Reihenfolge). */
  a: number;
  /** Optionen nicht mischen (z. B. el / la). */
  fixed?: boolean;
  /** Übersetzung des vollständigen Satzes (wird nach der Antwort gezeigt). */
  trans?: string;
}

/** Paare zuordnen. */
export interface MatchEx extends ExBase {
  kind: 'match';
  q: string;
  pairs: { l: Opt; r: Opt; item?: string }[];
}

/** Satzbausteine in die richtige Reihenfolge bringen. */
export interface OrderEx extends ExBase {
  kind: 'order';
  q: string;
  /** Deutsche Bedeutung (Ziel). */
  de: string;
  /** Richtiger spanischer Satz. */
  es: string;
  /** Weitere richtige Reihenfolgen. */
  alt?: string[];
  /** Zusätzliche falsche Bausteine. */
  extra?: string[];
}

/** Falsches Wort im Satz antippen. */
export interface ErrorEx extends ExBase {
  kind: 'error';
  q: string;
  /** Spanischer Satz mit genau einem Fehler. */
  es: string;
  /** Index des falschen Wortes (Wörter durch Leerzeichen getrennt). */
  wrong: number;
  /** Richtiges Wort. */
  fix: string;
  /** Bedeutung des korrigierten Satzes. */
  de?: string;
}

/** Richtig oder falsch? */
export interface TrueFalseEx extends ExBase {
  kind: 'tf';
  q: string;
  em?: string;
  sw?: string;
  /** Deutscher Bezug (z. B. "Ich bin müde."). */
  de?: string;
  ctx?: Context;
  es: string;
  a: boolean;
}

/** Wort aus Buchstaben zusammensetzen. */
export interface SpellEx extends ExBase {
  kind: 'spell';
  q: string;
  word: string;
  de: string;
  em?: string;
  extra?: string[];
}

/** Wort eintippen (Schreiben). */
export interface TypeEx extends ExBase {
  kind: 'type';
  q: string;
  /** Spanischer Satz mit "___". */
  es?: string;
  de?: string;
  em?: string;
  answers: string[];
}

export type Exercise = ChoiceEx | MatchEx | OrderEx | ErrorEx | TrueFalseEx | SpellEx | TypeEx;
export type ExerciseKind = Exercise['kind'];

/** Übung ohne ID/Tests (für Autoren-Helfer). */
export type ExerciseDraft = DistributiveOmit<Exercise, 'id' | 'tests'> & { tests?: string[]; id?: string };
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

// ---------- Lektionen und Kursstruktur ----------

export interface LessonInput {
  id: string;
  title: string;
  /** Ein Satz: Was lernst du heute? */
  goal: string;
  /** Einführung (deutsch). */
  intro: string[];
  words: WordInput[];
  /** IDs früher gelernter Wörter, die in dieser Lektion wieder geübt werden. */
  reuse?: string[];
  skills: SkillInput[];
  explain: ExplainStep[];
  practice: ExerciseDraft[];
  review: ExerciseDraft[];
  test: ExerciseDraft[];
  /** Zusammenfassung: Was hast du gelernt? */
  summary: string[];
  /** Zusätzliche spanische Wörter, die ab hier als bekannt gelten (Formen aus der Erklärung). */
  known?: string[];
  /** Optionen für automatisch erzeugte Wortübungen. */
  gen?: { spell?: boolean; article?: boolean; noVocab?: boolean };
}

export interface Lesson extends Omit<LessonInput, 'words' | 'skills' | 'practice' | 'review' | 'test'> {
  words: Word[];
  skills: Skill[];
  practice: Exercise[];
  review: Exercise[];
  test: Exercise[];
  planned?: false;
}

export interface PlannedLesson {
  id: string;
  title: string;
  goal: string;
  planned: true;
  /** Geplante Inhalte (deutsch). */
  points?: string[];
}

export type LessonEntry = Lesson | PlannedLesson;

export interface TopicDef {
  id: string;
  title: string;
  lessons: LessonEntry[];
}

export interface ChapterDef {
  id: string;
  title: string;
  description: string;
  topics: TopicDef[];
}

export interface LevelDef {
  id: string;
  /** Kurzcode, z. B. "Einstieg", "A1". */
  code: string;
  title: string;
  description: string;
  /** Wie viele Antwortoptionen generierte Aufgaben haben. */
  optionCount: number;
  chapters: ChapterDef[];
}

export function isReady(l: LessonEntry): l is Lesson {
  return !('planned' in l && l.planned);
}
