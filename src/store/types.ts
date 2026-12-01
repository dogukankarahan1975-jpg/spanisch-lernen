// Datenstruktur des gespeicherten Lernstands (lokal auf dem Gerät).
import type { Exercise } from '../content/types';
import type { ItemStat } from '../engine/srs';
import type { TheorySort } from '../content/theory/types';

export type FontSize = 'normal' | 'large' | 'xlarge';

export type SpeechSpeed = 'normal' | 'langsam';

export interface Settings {
  font: FontSize;
  /** Aussprachehilfe (Aussprache in deutschen Buchstaben) anzeigen. */
  aussprachehilfe: boolean;
  /** Lautsprecher-Knopf zum Anhören der spanischen Aussprache anzeigen. */
  anhoeren: boolean;
  /** Vorlesetempo. */
  tempo: SpeechSpeed;
  /** Reihenfolge der Themenliste „Grammatik erklärt“. */
  themenSortierung: TheorySort;
}

export interface BlockState {
  /** Schritt-Index des Blocks im Lektionsablauf. */
  step: number;
  /** Offene Aufgaben-IDs (vorne = aktuelle Aufgabe). */
  queue: string[];
  /** Bereits einmal wiederholte Aufgaben. */
  retried: string[];
  answered: number;
  correct: number;
  /** Nur erste Versuche (für die Abschlusskontrolle). */
  firstTry: Record<string, boolean>;
}

export interface LessonRun {
  seed: number;
  step: number;
  maxStep: number;
  finalAttempt: number;
  block: BlockState | null;
  /** Wörter/Fähigkeiten mit Fehlern in diesem Durchgang. */
  wrongItems: string[];
  answered: number;
  correct: number;
  finalResult?: { correct: number; total: number; passed: boolean };
  startedAt: number;
}

export interface LessonProgress {
  status: 'started' | 'completed';
  run: LessonRun | null;
  /** Hat die Übungen erreicht (Inhalte gelten als "behandelt"). */
  reachedPractice: boolean;
  timesCompleted: number;
  bestScore?: number;
  lastScore?: number;
  completedAt?: number;
  updatedAt: number;
}

export interface Mistake {
  exId: string;
  /** Kopie der Aufgabe (nur bei automatisch erzeugten Aufgaben nötig). */
  ex?: Exercise;
  items: string[];
  lessonId?: string;
  at: number;
  resolved: boolean;
}

export type ReviewMode = 'due' | 'mistakes' | 'words' | 'grammar' | 'random' | 'level' | 'chapter' | 'topic' | 'lesson';
export type TestType = 'chapter' | 'topic' | 'grammar' | 'vocab' | 'mistakes' | 'random' | 'all' | 'level';

export interface SessionAnswer {
  i: number;
  ok: boolean;
}

export interface ActiveSession {
  id: string;
  kind: 'review' | 'test';
  mode: ReviewMode | TestType;
  scope?: string;
  title: string;
  /** Hinweis zur Sitzung (z. B. "nichts fällig"). */
  note?: string;
  ex: Exercise[];
  /** Offene Aufgaben (Indizes in ex). */
  queue: number[];
  retried: number[];
  answers: SessionAnswer[];
  startedAt: number;
}

export interface TestResult {
  id: string;
  at: number;
  type: TestType;
  scope?: string;
  title: string;
  total: number;
  correct: number;
  /** Ergebnis je Lektion. */
  byLesson: Record<string, { c: number; t: number }>;
  /** Ergebnis je Bereich (Wörter / Grammatik / …). */
  byArea: Record<string, { c: number; t: number }>;
  wrongIds: string[];
}

export interface DayLog {
  /** Antworten */
  a: number;
  /** davon richtig */
  c: number;
  /** abgeschlossene Lektionen */
  l: number;
}

export interface PersistedData {
  v: 1;
  createdAt: number;
  settings: Settings;
  last: { lessonId: string; at: number } | null;
  lessons: Record<string, LessonProgress>;
  items: Record<string, ItemStat>;
  mistakes: Mistake[];
  tests: TestResult[];
  days: Record<string, DayLog>;
  session: ActiveSession | null;
  lastResultId: string | null;
}
