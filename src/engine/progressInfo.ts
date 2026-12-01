// Auswertungen des Lernstands für die Anzeige (Startseite, Kursübersicht, Öğrendiklerim).
import type { Lesson, LessonEntry } from '../content/types';
import { isReady } from '../content/types';
import { lessonById, lessonsOfChapter, lessonsOfLevel, lessonsOfTopic, readyIndex, readyLessons } from '../content';
import type { LessonProgress, PersistedData } from '../store/types';
import { isWeak, statusOf, type ItemStatus } from './srs';
import { studiedLessons } from './sessions';

export type LessonState = 'new' | 'started' | 'completed' | 'planned';

export function lessonState(entry: LessonEntry, lp?: LessonProgress): LessonState {
  if (!isReady(entry)) return 'planned';
  if (!lp) return 'new';
  return lp.status === 'completed' ? 'completed' : 'started';
}

export interface GroupProgress {
  total: number;
  ready: number;
  completed: number;
  started: number;
}

function groupProgress(entries: LessonEntry[], lessons: Record<string, LessonProgress>): GroupProgress {
  const ready = entries.filter(isReady);
  return {
    total: entries.length,
    ready: ready.length,
    completed: ready.filter((l) => lessons[l.id]?.status === 'completed').length,
    started: ready.filter((l) => lessons[l.id] && lessons[l.id].status !== 'completed').length,
  };
}

export const levelProgress = (id: string, lessons: Record<string, LessonProgress>) => groupProgress(lessonsOfLevel(id), lessons);
export const chapterProgress = (id: string, lessons: Record<string, LessonProgress>) => groupProgress(lessonsOfChapter(id), lessons);
export const topicProgress = (id: string, lessons: Record<string, LessonProgress>) => groupProgress(lessonsOfTopic(id), lessons);
export const courseProgress = (lessons: Record<string, LessonProgress>) => groupProgress(readyLessons, lessons);

/** Welche Lektion soll "Dersime devam et" öffnen? */
export function continueTarget(s: Pick<PersistedData, 'last' | 'lessons'>): { lesson: Lesson; mode: 'resume' | 'start' } | null {
  const lastId = s.last?.lessonId;
  const last = lastId ? lessonById.get(lastId) : undefined;
  if (last && s.lessons[last.id] && s.lessons[last.id].status !== 'completed') return { lesson: last, mode: 'resume' };
  const start = last ? (readyIndex.get(last.id) ?? -1) + 1 : 0;
  const order = [...readyLessons.slice(start), ...readyLessons.slice(0, start)];
  const next = order.find((l) => s.lessons[l.id]?.status !== 'completed');
  if (!next) return null;
  return { lesson: next, mode: s.lessons[next.id] ? 'resume' : 'start' };
}

export interface ItemCounts {
  words: Record<ItemStatus, number>;
  skills: Record<ItemStatus, number>;
  due: number;
  weak: number;
}

const zero = (): Record<ItemStatus, number> => ({ new: 0, learning: 0, review: 0, learned: 0, mastered: 0 });

/** Zählt Wörter und Fähigkeiten aller begonnenen Lektionen nach Status. */
export function itemCounts(s: Pick<PersistedData, 'lessons' | 'items'>, now: number): ItemCounts {
  const res: ItemCounts = { words: zero(), skills: zero(), due: 0, weak: 0 };
  const lessons = readyLessons.filter((l) => s.lessons[l.id]);
  for (const l of lessons) {
    for (const w of l.words) {
      const st = statusOf(s.items[`w:${w.id}`], now);
      res.words[st]++;
      if (st === 'review') res.due++;
      if (isWeak(s.items[`w:${w.id}`])) res.weak++;
    }
    for (const sk of l.skills) {
      const st = statusOf(s.items[`s:${sk.id}`], now);
      res.skills[st]++;
      if (st === 'review') res.due++;
      if (isWeak(s.items[`s:${sk.id}`])) res.weak++;
    }
  }
  return res;
}

/** Anzahl fälliger Elemente einer Lektion. */
export function lessonDue(lesson: Lesson, s: Pick<PersistedData, 'items'>, now: number): number {
  let n = 0;
  for (const w of lesson.words) if (statusOf(s.items[`w:${w.id}`], now) === 'review') n++;
  for (const sk of lesson.skills) if (statusOf(s.items[`s:${sk.id}`], now) === 'review') n++;
  return n;
}

/** Hat die Lernerin schon etwas, das sie wiederholen oder testen kann? */
export function hasStudied(s: Pick<PersistedData, 'lessons'>): boolean {
  return studiedLessons(s).length > 0;
}

export function openMistakes(s: Pick<PersistedData, 'mistakes'>): number {
  return s.mistakes.filter((m) => !m.resolved).length;
}

/** Aktivität der letzten n Tage (älteste zuerst). */
export function lastDays(s: Pick<PersistedData, 'days'>, n: number, now: number): { key: string; label: string; a: number; c: number }[] {
  const out: { key: string; label: string; a: number; c: number }[] = [];
  const names = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const v = s.days[key];
    out.push({ key, label: i === 0 ? 'Bugün' : names[d.getDay()], a: v?.a ?? 0, c: v?.c ?? 0 });
  }
  return out;
}
