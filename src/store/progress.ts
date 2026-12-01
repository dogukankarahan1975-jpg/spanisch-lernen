// Zentraler Lernstand. Wird bei jeder Änderung sofort lokal gespeichert (localStorage).
import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import type { Exercise } from '../content/types';
import { dayKey, recordResult } from '../engine/srs';
import { newSeed } from '../engine/rng';
import { PASS_RATIO } from '../engine/lessonPlan';
import { areaOf } from '../engine/sessions';
import type { ActiveSession, LessonProgress, LessonRun, PersistedData, Settings, TestResult } from './types';
import type { TheorySort } from '../content/theory/types';

export const STORAGE_KEY = 'ich-lerne-spanisch';
const MAX_MISTAKES = 150;
const MAX_TESTS = 60;
const MAX_DAYS = 400;

export function defaultData(now = Date.now()): PersistedData {
  return {
    v: 1,
    createdAt: now,
    settings: { font: 'normal', aussprachehilfe: true, anhoeren: true, tempo: 'normal', themenSortierung: 'empfohlen' },
    last: null,
    lessons: {},
    items: {},
    mistakes: [],
    tests: [],
    days: {},
    session: null,
    lastResultId: null,
  };
}

/** Sortierwerte aus Version 1.0.0 (Namen der Vorlage) → neue Namen. */
const OLD_THEORY_SORT: Readonly<Record<string, TheorySort>> = { onerilen: 'empfohlen', zorluk: 'schwierigkeit', grup: 'gruppen' };

/**
 * Liest Einstellungen aus dem Speicher oder aus einer Sicherung. Übernimmt auch die Namen aus Version 1.0.0
 * (`okunus`, `ses`, `sesHizi`, `konuSira` – noch aus der Vorlage), damit beim Update keine Wahl verloren geht.
 * Unbekannte Felder und ungültige Werte werden verworfen; fehlende Werte bekommen den Standard.
 */
export function readSettings(raw: unknown): Settings {
  const d = defaultData().settings;
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return d;
  const o = raw as Record<string, unknown>;
  const oneOf = <T extends string>(allowed: readonly T[], ...xs: unknown[]): T | undefined => xs.find((x): x is T => allowed.includes(x as T));
  const bool = (...xs: unknown[]): boolean | undefined => xs.find((x): x is boolean => typeof x === 'boolean');
  const oldSort = typeof o.konuSira === 'string' && Object.prototype.hasOwnProperty.call(OLD_THEORY_SORT, o.konuSira) ? OLD_THEORY_SORT[o.konuSira] : undefined;
  return {
    font: oneOf(['normal', 'large', 'xlarge'] as const, o.font) ?? d.font,
    aussprachehilfe: bool(o.aussprachehilfe, o.okunus) ?? d.aussprachehilfe,
    anhoeren: bool(o.anhoeren, o.ses) ?? d.anhoeren,
    tempo: oneOf(['normal', 'langsam'] as const, o.tempo, o.sesHizi === 'yavas' ? 'langsam' : o.sesHizi) ?? d.tempo,
    themenSortierung: oneOf(['empfohlen', 'schwierigkeit', 'gruppen'] as const, o.themenSortierung, oldSort) ?? d.themenSortierung,
  };
}

// ---- sicherer Speicherzugriff (z. B. privater Modus) ----
let storageOk = true;
const listeners = new Set<() => void>();
function setStorageOk(v: boolean) {
  if (v !== storageOk) {
    storageOk = v;
    listeners.forEach((l) => l());
  }
}
export function isStorageOk() {
  return storageOk;
}
export function onStorageStatus(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const safeStorage: StateStorage = {
  getItem: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      setStorageOk(false);
      return null;
    }
  },
  setItem: (k, v) => {
    try {
      localStorage.setItem(k, v);
      setStorageOk(true);
    } catch {
      setStorageOk(false);
    }
  },
  removeItem: (k) => {
    try {
      localStorage.removeItem(k);
    } catch {
      /* nichts */
    }
  },
};

export interface AnswerDetail {
  /** Ergebnis je Element (z. B. bei Zuordnungsaufgaben); sonst gilt `ok` für alle Elemente der Aufgabe. */
  items?: Record<string, boolean>;
}

export type Phase = 'practice' | 'review' | 'final';

interface Actions {
  setSettings(p: Partial<Settings>): void;
  openLesson(lessonId: string): void;
  restartLesson(lessonId: string): void;
  goToStep(lessonId: string, step: number): void;
  initBlock(lessonId: string, step: number, ids: string[]): void;
  answerLesson(lessonId: string, ex: Exercise, ok: boolean, phase: Phase, detail?: AnswerDetail): void;
  finishFinal(lessonId: string): { correct: number; total: number; passed: boolean } | null;
  retryFinal(lessonId: string, finalStep: number): void;
  startSession(s: ActiveSession): void;
  answerSession(ok: boolean, detail?: AnswerDetail): void;
  finishSession(): string | null;
  dropSession(): void;
  importData(d: PersistedData): void;
  resetAll(): void;
}

export type ProgressState = PersistedData & Actions;

function newRun(): LessonRun {
  return { seed: newSeed(), step: 0, maxStep: 0, finalAttempt: 0, block: null, wrongItems: [], answered: 0, correct: 0, startedAt: Date.now() };
}

/** Wendet eine Antwort auf Wiederholungsdaten, Fehlerliste und Tagesstatistik an. */
function applyAnswer(s: PersistedData, ex: Exercise, ok: boolean, detail: AnswerDetail | undefined, now: number): Partial<PersistedData> {
  const items = { ...s.items };
  const results: Record<string, boolean> = {};
  for (const t of ex.tests) results[t] = ok;
  if (detail?.items) Object.assign(results, detail.items);
  for (const [id, r] of Object.entries(results)) items[id] = recordResult(items[id], r, now);

  let mistakes = s.mistakes;
  if (!ok) {
    const failed = Object.entries(results)
      .filter(([, r]) => !r)
      .map(([id]) => id);
    mistakes = [
      ...s.mistakes.filter((m) => m.exId !== ex.id),
      { exId: ex.id, ex: ex.gen ? ex : undefined, items: failed.length ? failed : ex.tests, lessonId: ex.lessonId, at: now, resolved: false },
    ].slice(-MAX_MISTAKES);
  } else if (s.mistakes.some((m) => m.exId === ex.id && !m.resolved)) {
    mistakes = s.mistakes.map((m) => (m.exId === ex.id ? { ...m, resolved: true } : m));
  }

  const dk = dayKey(now);
  const day = s.days[dk] ?? { a: 0, c: 0, l: 0 };
  let days = { ...s.days, [dk]: { ...day, a: day.a + 1, c: day.c + (ok ? 1 : 0) } };
  const keys = Object.keys(days);
  if (keys.length > MAX_DAYS) {
    keys.sort();
    days = Object.fromEntries(keys.slice(-MAX_DAYS).map((k) => [k, days[k]]));
  }
  return { items, mistakes, days };
}

function failedItems(ex: Exercise, ok: boolean, detail?: AnswerDetail): string[] {
  if (detail?.items) {
    return Object.entries(detail.items)
      .filter(([, r]) => !r)
      .map(([id]) => id);
  }
  return ok ? [] : ex.tests;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => {
      const updateLesson = (lessonId: string, fn: (lp: LessonProgress) => LessonProgress) => {
        const cur = get().lessons[lessonId];
        if (!cur) return;
        set({ lessons: { ...get().lessons, [lessonId]: { ...fn(cur), updatedAt: Date.now() } } });
      };
      const updateRun = (lessonId: string, fn: (run: LessonRun, lp: LessonProgress) => LessonRun) =>
        updateLesson(lessonId, (lp) => (lp.run ? { ...lp, run: fn(lp.run, lp) } : lp));

      return {
        ...defaultData(),

        setSettings: (p) => set({ settings: { ...get().settings, ...p } }),

        openLesson: (lessonId) => {
          const now = Date.now();
          const lp = get().lessons[lessonId];
          const lessons = { ...get().lessons };
          if (!lp) {
            lessons[lessonId] = { status: 'started', run: newRun(), reachedPractice: false, timesCompleted: 0, updatedAt: now };
          } else if (!lp.run) {
            lessons[lessonId] = { ...lp, run: newRun(), updatedAt: now };
          }
          set({ lessons, last: { lessonId, at: now } });
        },

        restartLesson: (lessonId) => {
          const now = Date.now();
          const lp = get().lessons[lessonId];
          const base: LessonProgress = lp ?? { status: 'started', run: null, reachedPractice: false, timesCompleted: 0, updatedAt: now };
          set({ lessons: { ...get().lessons, [lessonId]: { ...base, run: newRun(), updatedAt: now } }, last: { lessonId, at: now } });
        },

        goToStep: (lessonId, step) =>
          updateRun(lessonId, (run) => ({ ...run, step, maxStep: Math.max(run.maxStep, step) })),

        initBlock: (lessonId, step, ids) =>
          updateLesson(lessonId, (lp) =>
            lp.run
              ? {
                  ...lp,
                  reachedPractice: true,
                  run: { ...lp.run, block: { step, queue: ids.slice(), retried: [], answered: 0, correct: 0, firstTry: {} } },
                }
              : lp,
          ),

        answerLesson: (lessonId, ex, ok, phase, detail) => {
          const now = Date.now();
          const s = get();
          const lp = s.lessons[lessonId];
          if (!lp?.run?.block) return;
          const patch = applyAnswer(s, ex, ok, detail, now);
          const run = lp.run;
          const block = run.block!;
          const pos = block.queue.indexOf(ex.id);
          const queue = pos >= 0 ? [...block.queue.slice(0, pos), ...block.queue.slice(pos + 1)] : block.queue.slice();
          const retried = block.retried.slice();
          if (!ok && phase !== 'final' && !retried.includes(ex.id)) {
            queue.push(ex.id);
            retried.push(ex.id);
          }
          const firstTry = { ...block.firstTry };
          if (!(ex.id in firstTry)) firstTry[ex.id] = ok;
          const wrong = new Set(run.wrongItems);
          failedItems(ex, ok, detail).forEach((x) => wrong.add(x));
          const newRunState: LessonRun = {
            ...run,
            answered: run.answered + 1,
            correct: run.correct + (ok ? 1 : 0),
            wrongItems: [...wrong],
            block: { ...block, queue, retried, firstTry, answered: block.answered + 1, correct: block.correct + (ok ? 1 : 0) },
          };
          set({
            ...patch,
            lessons: { ...s.lessons, [lessonId]: { ...lp, run: newRunState, updatedAt: now } },
            last: { lessonId, at: now },
          });
        },

        finishFinal: (lessonId) => {
          const s = get();
          const lp = s.lessons[lessonId];
          const block = lp?.run?.block;
          if (!lp?.run || !block) return null;
          const vals = Object.values(block.firstTry);
          const total = vals.length;
          const correct = vals.filter(Boolean).length;
          const ratio = total ? correct / total : 0;
          const passed = total > 0 && ratio >= PASS_RATIO;
          const pct = Math.round(ratio * 100);
          const now = Date.now();
          const wasCompleted = lp.status === 'completed';
          const next: LessonProgress = {
            ...lp,
            lastScore: pct,
            bestScore: Math.max(lp.bestScore ?? 0, pct),
            status: passed ? 'completed' : lp.status,
            completedAt: passed ? now : lp.completedAt,
            timesCompleted: lp.timesCompleted + (passed ? 1 : 0),
            run: { ...lp.run, finalResult: { correct, total, passed } },
            updatedAt: now,
          };
          const patch: Partial<PersistedData> = { lessons: { ...s.lessons, [lessonId]: next } };
          if (passed) {
            const dk = dayKey(now);
            const day = s.days[dk] ?? { a: 0, c: 0, l: 0 };
            patch.days = { ...s.days, [dk]: { ...day, l: day.l + (wasCompleted ? 0 : 1) } };
          }
          set(patch);
          return { correct, total, passed };
        },

        retryFinal: (lessonId, finalStep) =>
          updateRun(lessonId, (run) => ({
            ...run,
            finalAttempt: run.finalAttempt + 1,
            finalResult: undefined,
            step: finalStep,
            block: null,
          })),

        startSession: (session) => set({ session }),

        answerSession: (ok, detail) => {
          const s = get();
          const sess = s.session;
          if (!sess || !sess.queue.length) return;
          const i = sess.queue[0];
          const ex = sess.ex[i];
          const patch = applyAnswer(s, ex, ok, detail, Date.now());
          const queue = sess.queue.slice(1);
          const retried = sess.retried.slice();
          if (!ok && sess.kind === 'review' && !retried.includes(i)) {
            queue.push(i);
            retried.push(i);
          }
          set({ ...patch, session: { ...sess, queue, retried, answers: [...sess.answers, { i, ok }] } });
        },

        finishSession: () => {
          const s = get();
          const sess = s.session;
          if (!sess) return null;
          if (sess.kind !== 'test') {
            set({ session: null });
            return null;
          }
          const first = new Map<number, boolean>();
          for (const a of sess.answers) if (!first.has(a.i)) first.set(a.i, a.ok);
          const byLesson: TestResult['byLesson'] = {};
          const byArea: TestResult['byArea'] = {};
          const wrongIds: string[] = [];
          sess.ex.forEach((ex, i) => {
            if (!first.has(i)) return;
            const ok = first.get(i)!;
            const lid = ex.lessonId ?? '?';
            byLesson[lid] = { c: (byLesson[lid]?.c ?? 0) + (ok ? 1 : 0), t: (byLesson[lid]?.t ?? 0) + 1 };
            const area = areaOf(ex);
            byArea[area] = { c: (byArea[area]?.c ?? 0) + (ok ? 1 : 0), t: (byArea[area]?.t ?? 0) + 1 };
            if (!ok) wrongIds.push(ex.id);
          });
          const total = first.size;
          const correct = [...first.values()].filter(Boolean).length;
          const result: TestResult = {
            id: `t${Date.now().toString(36)}`,
            at: Date.now(),
            type: sess.mode as TestResult['type'],
            scope: sess.scope,
            title: sess.title,
            total,
            correct,
            byLesson,
            byArea,
            wrongIds,
          };
          set({ tests: [...s.tests, result].slice(-MAX_TESTS), session: null, lastResultId: result.id });
          return result.id;
        },

        dropSession: () => set({ session: null }),

        importData: (d) => set({ ...defaultData(), ...d }),

        resetAll: () => set({ ...defaultData() }),
      };
    },
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      partialize: (s): PersistedData => ({
        v: s.v,
        createdAt: s.createdAt,
        settings: s.settings,
        last: s.last,
        lessons: s.lessons,
        items: s.items,
        mistakes: s.mistakes,
        tests: s.tests,
        days: s.days,
        session: s.session,
        lastResultId: s.lastResultId,
      }),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<PersistedData>;
        return { ...current, ...defaultData(current.createdAt), ...p, settings: readSettings(p.settings) };
      },
    },
  ),
);

/** Nur die gespeicherten Daten (ohne Funktionen). */
export function snapshot(): PersistedData {
  const s = useProgress.getState();
  return {
    v: s.v,
    createdAt: s.createdAt,
    settings: s.settings,
    last: s.last,
    lessons: s.lessons,
    items: s.items,
    mistakes: s.mistakes,
    tests: s.tests,
    days: s.days,
    session: s.session,
    lastResultId: s.lastResultId,
  };
}
