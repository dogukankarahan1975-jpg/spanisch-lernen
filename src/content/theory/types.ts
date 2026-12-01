// Datentypen für den Theoriebereich „Konu anlatımı“.
// Jede Themenseite erklärt ein Grammatikthema ausführlich auf Türkisch: wozu, wie gebildet, wann benutzt,
// was man nicht verwechseln darf und welche Fehler häufig sind.
//
// Konventionen wie bei den Lektionen: türkische Texte mit **fett** und `deutsch`; deutsche Beispiele mit
// {Markierung} und Farbrollen [v:…] (Fiil), [s:…] (özne), [a:…] (Akkusativ), [d:…] (Dativ), [g:…] (Genitiv),
// [t:…] (zaman/yer/nasıl), [k:…] (bağlaç/soru kelimesi), [n:…] (olumsuzluk).
import type { ExplainTable } from '../types';

export type TheoryCat = 'verben' | 'alltag';

export interface TheoryCatDef {
  id: TheoryCat;
  /** Türkischer Name der Gruppe. */
  title: string;
  /** Kurze türkische Beschreibung. */
  text: string;
}

/** Deutsches Beispiel mit türkischer Bedeutung und optionalem Hinweis. */
export interface TheoryExample {
  de: string;
  tr: string;
  note?: string;
}

export type TheoryBlock =
  /** Absatz (türkisch). */
  | { t: 'p'; text: string }
  /** Beispielsätze (deutsch, mit Farbrollen) mit Lautsprecher-Knopf. */
  | { t: 'ex'; items: TheoryExample[] }
  /** Tabelle wie in den Lektionen (Spalten in `deCols` sind deutsch). */
  | { t: 'table'; table: ExplainTable }
  /** Nummerierte Schritte (türkisch). */
  | { t: 'steps'; items: string[] }
  /** Aufzählung (türkisch). */
  | { t: 'list'; items: string[] }
  /** Gegenüberstellung: zwei oder mehr Formen untereinander, jeweils mit Erklärung und Beispielen. */
  | { t: 'cmp'; cols: { title: string; text?: string; ex?: TheoryExample[] }[] }
  /** Typische Fehler: falsch → richtig, mit Begründung. */
  | { t: 'wrong'; items: { bad: string; good: string; why: string }[] }
  /** Hervorgehobener Kasten: Regel, Tipp oder Warnung. */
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
  /** Türkischer Titel. */
  title: string;
  /** Deutscher Fachbegriff, z. B. „Perfekt“. */
  de?: string;
  /** Eine Zeile für die Themenliste. */
  short: string;
  /** „Kısaca“: die wichtigsten Regeln in 2–5 Sätzen. */
  key: string[];
  sections: TheorySection[];
  /** Leicht zu verwechselnde Themen mit kurzer Begründung. */
  confuse?: { id: string; why: string }[];
  /** Lektionen, in denen das Thema geübt wird. */
  lessons?: string[];
  /** Zusätzliche deutsche Formen, die in den Beispielen vorkommen dürfen (z. B. Konjugationsformen). */
  known?: string[];
  /** Suchwörter (türkisch oder deutsch). */
  keywords?: string[];
}

/** Reihenfolge der Themenliste: empfohlene Lesereihenfolge, nach Schwierigkeit (Stufe) oder nach Gruppen. */
export type TheorySort = 'onerilen' | 'zorluk' | 'grup';
