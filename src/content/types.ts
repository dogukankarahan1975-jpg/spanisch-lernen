// Datentypen für alle Lerninhalte.
// Die Inhalte (Stufen, Kapitel, Lektionen, Wörter, Übungen) sind reine Daten
// und strikt von der Benutzeroberfläche getrennt.
//
// Konventionen:
//  - Alle Felder, die die Lernerin als Erklärung liest, sind TÜRKISCH (tr, q, text, why, …).
//  - Alle Felder mit dem Namen `de` sind DEUTSCH (Lernsprache).
//  - In deutschen Texten markieren geschweifte Klammern einen Teil farbig: "Ich arbeit{e}".
//  - In türkischen Texten markiert **…** fett, und `…` zeigt ein deutsches Wort.

export type Article = 'der' | 'die' | 'das';
export type PartOfSpeech = 'noun' | 'verb' | 'adj' | 'phrase' | 'num' | 'pron' | 'adv' | 'other';

export interface WordInput {
  /** Eindeutige ID, z. B. "tisch". */
  id: string;
  /** Deutsches Wort ohne Artikel, z. B. "Tisch". */
  de: string;
  /** Türkische Bedeutung. */
  tr: string;
  pos: PartOfSpeech;
  /** Artikel (nur bei Nomen). */
  art?: Article;
  /** Mehrzahl ohne Artikel (z. B. "Tische"); "-" = keine Mehrzahl üblich. */
  pl?: string;
  /** Okunuş: ungefähre Aussprache in türkischen Buchstaben (nur Lesehilfe, kein Audio). */
  ok?: string;
  /** Emoji als Bild. */
  em?: string;
  /** Farbmuster (Hex) – für Farben. */
  sw?: string;
  /** Beispielsatz. */
  ex?: { de: string; tr: string };
  /** Kurzer Hinweis auf Türkisch. */
  note?: string;
  /** Weitere Wortformen, die mit diesem Wort als bekannt gelten (z. B. "arbeite"). */
  forms?: string[];
  /** Kategorie für sinnvolle Ablenker (z. B. "farbe", "mobel"). */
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
  /** Türkischer Titel, z. B. "ich ve du ile fiil". */
  title: string;
  type: SkillType;
}

export interface Skill extends SkillInput {
  lessonId: string;
}

// ---------- Erklärungen ----------

export interface Example {
  de: string;
  tr: string;
  /** Okunuş für das Beispiel (optional). */
  ok?: string;
  em?: string;
}

export interface ExplainStep {
  /** Türkische Überschrift. */
  title: string;
  /** Türkische Absätze. */
  text?: string[];
  /** Deutsche Beispiele mit Übersetzung. */
  examples?: Example[];
  /** Gegenüberstellung Türkisch ↔ Deutsch. */
  pairs?: { tr: string; de: string }[];
  /** Buchstaben-/Lautkarten: deutsche Schreibung → türkische Lesung. */
  letters?: { de: string; tr: string; ex?: string; exOk?: string }[];
  /** Kleine Tabelle; Spalten in `deCols` sind deutsch. */
  table?: ExplainTable;
  /** Tipp (türkisch). */
  tip?: string;
  /** Typischer Fehler (türkisch). */
  warn?: string;
}

/** Tabelle in einer Erklärung. Passt sie auf dem Telefon nicht in die Breite, zeigt die App die Zeilen als Karten. */
export interface ExplainTable {
  head: string[];
  rows: string[][];
  /** Spalten mit deutschem Text. */
  deCols?: number[];
  /** `slots`: jede Zeile ist ein Satz, jede Spalte ein beschrifteter Baustein (für Satzbau-Tabellen). */
  layout?: 'slots';
  /** Hervorgehobene Spalten bei `slots` (z. B. die Verben). */
  hl?: number[];
}

// ---------- Übungen ----------

/** Antwortoption: deutscher Text, türkischer Text, Bild oder Farbe. */
export interface Opt {
  de?: string;
  tr?: string;
  em?: string;
  sw?: string;
}

/** Lesetext oder Dialog, der zu einer Frage gehört. */
export interface Context {
  title?: string;
  /** Deutsche Textzeilen. */
  text?: string[];
  /** Dialogzeilen. */
  dialog?: { who: string; de: string }[];
  /** Türkische Übersetzung (wird erst nach der Antwort gezeigt). */
  tr?: string[];
}

interface ExBase {
  id: string;
  /** Lern-Elemente, die diese Übung prüft: "w:<wortId>" oder "s:<skillId>". */
  tests: string[];
  /** Türkische Erklärung, warum die Lösung richtig ist. */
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
  /** Türkische Aufgabenstellung. */
  q: string;
  /** Deutscher Text zur Aufgabe; "___" = Lücke. */
  de?: string;
  /** Türkischer Text zur Aufgabe (z. B. Satz, der übersetzt werden soll). */
  tr?: string;
  /** Bild. */
  em?: string;
  /** Farbe. */
  sw?: string;
  /** Okunuş-Hinweis zum deutschen Text. */
  ok?: string;
  ctx?: Context;
  opts: Opt[];
  /** Index der richtigen Option (in der geschriebenen Reihenfolge). */
  a: number;
  /** Optionen nicht mischen (z. B. Doğru/Yanlış). */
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
  /** Türkische Bedeutung (Ziel). */
  tr: string;
  /** Richtiger deutscher Satz. */
  de: string;
  /** Weitere richtige Reihenfolgen. */
  alt?: string[];
  /** Zusätzliche falsche Bausteine. */
  extra?: string[];
}

/** Falsches Wort im Satz antippen. */
export interface ErrorEx extends ExBase {
  kind: 'error';
  q: string;
  /** Satz mit genau einem Fehler. */
  de: string;
  /** Index des falschen Wortes (Wörter durch Leerzeichen getrennt). */
  wrong: number;
  /** Richtiges Wort. */
  fix: string;
  /** Bedeutung des korrigierten Satzes. */
  tr?: string;
}

/** Doğru mu, yanlış mı? */
export interface TrueFalseEx extends ExBase {
  kind: 'tf';
  q: string;
  em?: string;
  sw?: string;
  /** Türkischer Bezug (z. B. "Ben yorgunum."). */
  tr?: string;
  ctx?: Context;
  de: string;
  a: boolean;
}

/** Wort aus Buchstaben zusammensetzen. */
export interface SpellEx extends ExBase {
  kind: 'spell';
  q: string;
  word: string;
  tr: string;
  em?: string;
  extra?: string[];
}

/** Wort eintippen (Schreiben). */
export interface TypeEx extends ExBase {
  kind: 'type';
  q: string;
  /** Deutscher Satz mit "___". */
  de?: string;
  tr?: string;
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
  /** Ein Satz: Was lernt sie heute? */
  goal: string;
  /** Einführung (türkisch). */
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
  /** Zusätzliche deutsche Wörter, die ab hier als bekannt gelten (Formen aus der Erklärung). */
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
  /** Geplante Inhalte (türkisch). */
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
  /** Kurzcode, z. B. "Başlangıç", "A1". */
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
