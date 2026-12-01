// Datentypen für den Theoriebereich „Grammatik erklärt“.
// Jede Themenseite erklärt ein Grammatikthema ausführlich auf Deutsch: wozu, wie gebildet, wann benutzt,
// was man nicht verwechseln darf und welche Fehler häufig sind.
//
// Konventionen wie bei den Lektionen: deutsche Texte mit **fett** und `spanisch`; spanische Beispiele mit
// {Markierung} und Farbrollen [v:…] (Verb), [s:…] (Subjekt), [a:…] (direktes Objekt), [d:…] (indirektes Objekt),
// [t:…] (Zeit/Ort/Art), [k:…] (Konjunktion/Fragewort), [n:…] (Verneinung).
import type { ExplainTable } from '../types';

export type TheoryCat = 'verben' | 'alltag';

export interface TheoryCatDef {
  id: TheoryCat;
  /** Name der Gruppe. */
  title: string;
  /** Kurze Beschreibung. */
  text: string;
}

/** Spanisches Beispiel mit deutscher Bedeutung und optionalem Hinweis. */
export interface TheoryExample {
  es: string;
  de: string;
  note?: string;
}

export type TheoryBlock =
  /** Absatz (deutsch). */
  | { t: 'p'; text: string }
  /** Beispielsätze (spanisch, mit Farbrollen) mit Lautsprecher-Knopf. */
  | { t: 'ex'; items: TheoryExample[] }
  /** Tabelle wie in den Lektionen (Spalten in `esCols` sind spanisch). */
  | { t: 'table'; table: ExplainTable }
  /** Nummerierte Schritte (deutsch). */
  | { t: 'steps'; items: string[] }
  /** Aufzählung (deutsch). */
  | { t: 'list'; items: string[] }
  /** Gegenüberstellung: zwei oder mehr Formen untereinander, jeweils mit Erklärung und Beispielen. */
  | { t: 'cmp'; cols: { title: string; text?: string; ex?: TheoryExample[] }[] }
  /** Typische Fehler: falsch → richtig, mit Begründung. */
  | { t: 'wrong'; items: { bad: string; good: string; why: string }[] }
  /** Hervorgehobener Kasten: Regel, Tipp oder Achtung. */
  | { t: 'box'; tone: 'rule' | 'tip' | 'warn'; title?: string; text: string };

export interface TheorySection {
  title: string;
  blocks: TheoryBlock[];
}

export interface TheoryTopic {
  id: string;
  cat: TheoryCat;
  /** Stufe, auf der das Thema eingeführt wird (bestimmt auch, welche Wörter die Beispiele benutzen dürfen). */
  level: 'Einstieg' | 'A1' | 'A2' | 'B1' | 'B1+' | 'B2';
  /** Deutscher Titel. */
  title: string;
  /** Spanischer Fachbegriff, z. B. „pretérito indefinido“. */
  es?: string;
  /** Eine Zeile für die Themenliste. */
  short: string;
  /** „Kurz gesagt“: die wichtigsten Regeln in 2–5 Sätzen. */
  key: string[];
  sections: TheorySection[];
  /** Leicht zu verwechselnde Themen mit kurzer Begründung. */
  confuse?: { id: string; why: string }[];
  /** Lektionen, in denen das Thema geübt wird. */
  lessons?: string[];
  /** Zusätzliche spanische Formen, die in den Beispielen vorkommen dürfen (z. B. Konjugationsformen). */
  known?: string[];
  /** Suchwörter (deutsch oder spanisch). */
  keywords?: string[];
}

/** Reihenfolge der Themenliste: empfohlene Lesereihenfolge, nach Schwierigkeit (Stufe) oder nach Gruppen. */
export type TheorySort = 'empfohlen' | 'schwierigkeit' | 'gruppen';
