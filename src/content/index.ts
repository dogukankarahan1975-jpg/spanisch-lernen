// Inhalts-Registry: sammelt alle Stufen, Kapitel, Lektionen, Wörter, Fähigkeiten und Übungen
// und stellt schnelle Nachschlage-Funktionen bereit.
//
// Die Stufen liegen in eigenen Paketen (siehe ./levels/index.ts). main.tsx ruft beim Start
// einmal `loadContent()` auf und zeigt die App erst danach – deshalb können alle Seiten und
// die Lern-Engine die Nachschlage-Funktionen weiterhin ganz normal (synchron) benutzen.
import type { ChapterDef, Exercise, Lesson, LessonEntry, LevelDef, Skill, TopicDef, Word } from './types';
import { isReady } from './types';
import { LEVEL_LOADERS } from './levels';

/** Alle Stufen in Kursreihenfolge (wird von loadContent gefüllt). */
export const levels: LevelDef[] = [];

export interface LessonLoc {
  level: LevelDef;
  chapter: ChapterDef;
  topic: TopicDef;
  entry: LessonEntry;
  /** Position im gesamten Kurs (alle Einträge, auch geplante). */
  order: number;
  levelIndex: number;
  chapterIndex: number;
  topicIndex: number;
  /** Laufende Nummer der Lektion im Kapitel (1, 2, 3 …). */
  numberInChapter: number;
}

export const allEntries: LessonLoc[] = [];
export const readyLessons: Lesson[] = [];
export const entryById = new Map<string, LessonLoc>();
export const lessonById = new Map<string, Lesson>();
export const wordById = new Map<string, Word>();
export const skillById = new Map<string, Skill>();
export const exerciseById = new Map<string, Exercise>();
export const chapterById = new Map<string, { level: LevelDef; chapter: ChapterDef; levelIndex: number; chapterIndex: number }>();
export const topicById = new Map<string, { level: LevelDef; chapter: ChapterDef; topic: TopicDef }>();
export const levelById = new Map<string, LevelDef>();
/** Index jeder fertigen Lektion in `readyLessons`. */
export const readyIndex = new Map<string, number>();

/** Zwischenspeicher für wordsUpTo (wird beim Neuaufbau geleert). */
const prefixCache = new Map<string, Word[]>();

/** Baut alle Nachschlage-Tabellen aus den geladenen Stufen neu auf. */
export function registerLevels(list: LevelDef[]): void {
  levels.length = 0;
  allEntries.length = 0;
  readyLessons.length = 0;
  for (const m of [entryById, lessonById, wordById, skillById, exerciseById, chapterById, topicById, levelById, readyIndex]) m.clear();
  prefixCache.clear();
  levels.push(...list);

  let order = 0;
  levels.forEach((level, levelIndex) => {
    levelById.set(level.id, level);
    level.chapters.forEach((chapter, chapterIndex) => {
      chapterById.set(chapter.id, { level, chapter, levelIndex, chapterIndex });
      let numberInChapter = 0;
      chapter.topics.forEach((topic, topicIndex) => {
        topicById.set(topic.id, { level, chapter, topic });
        topic.lessons.forEach((entry) => {
          numberInChapter += 1;
          const loc: LessonLoc = { level, chapter, topic, entry, order: order++, levelIndex, chapterIndex, topicIndex, numberInChapter };
          allEntries.push(loc);
          entryById.set(entry.id, loc);
          if (isReady(entry)) {
            readyIndex.set(entry.id, readyLessons.length);
            readyLessons.push(entry);
            lessonById.set(entry.id, entry);
            entry.words.forEach((w) => wordById.set(w.id, w));
            entry.skills.forEach((s) => skillById.set(s.id, s));
            [...entry.practice, ...entry.review, ...entry.test].forEach((e) => exerciseById.set(e.id, e));
          }
        });
      });
    });
  });
}

let loading: Promise<void> | undefined;

/**
 * Lädt alle Stufen-Pakete gleichzeitig und baut die Registry auf (nur einmal).
 * Schlägt das Laden fehl (z. B. ohne Internet und ohne Zwischenspeicher), ist ein neuer Versuch möglich.
 */
export function loadContent(): Promise<void> {
  if (!loading) {
    loading = Promise.all(LEVEL_LOADERS.map((load) => load())).then(registerLevels);
    loading.catch(() => {
      loading = undefined;
    });
  }
  return loading;
}

/** Alle Wörter, die bis einschließlich dieser Lektion eingeführt wurden (Kursreihenfolge). */
export function wordsUpTo(lessonId: string): Word[] {
  const cached = prefixCache.get(lessonId);
  if (cached) return cached;
  const idx = readyIndex.get(lessonId) ?? readyLessons.length - 1;
  const out: Word[] = [];
  for (let i = 0; i <= idx; i++) out.push(...readyLessons[i].words);
  prefixCache.set(lessonId, out);
  return out;
}

export function lessonsOfChapter(chapterId: string): LessonEntry[] {
  const c = chapterById.get(chapterId);
  return c ? c.chapter.topics.flatMap((t) => t.lessons) : [];
}

export function lessonsOfLevel(levelId: string): LessonEntry[] {
  const l = levelById.get(levelId);
  return l ? l.chapters.flatMap((c) => c.topics.flatMap((t) => t.lessons)) : [];
}

export function lessonsOfTopic(topicId: string): LessonEntry[] {
  return topicById.get(topicId)?.topic.lessons ?? [];
}

export function optionCountFor(lessonId: string): number {
  return entryById.get(lessonId)?.level.optionCount ?? 4;
}

/** Nächste fertige Lektion nach der angegebenen (oder undefined). */
export function nextReadyLesson(lessonId: string): Lesson | undefined {
  const i = readyIndex.get(lessonId);
  return i === undefined ? undefined : readyLessons[i + 1];
}

export function prevReadyLesson(lessonId: string): Lesson | undefined {
  const i = readyIndex.get(lessonId);
  return i === undefined || i === 0 ? undefined : readyLessons[i - 1];
}

/** Lesbare Bezeichnung: „Einstieg · Kapitel 2 · Lektion 3“. */
export function lessonLabel(lessonId: string): string {
  const loc = entryById.get(lessonId);
  if (!loc) return '';
  // Geschützte Leerzeichen: „Lektion 1“ bricht nie zwischen Wort und Zahl um.
  return `${loc.level.code} · Kapitel\u00a0${loc.chapterIndex + 1} · Lektion\u00a0${loc.numberInChapter}`;
}

export function displayWord(w: Word): string {
  return w.art ? `${w.art} ${w.es}` : w.es;
}
