// Startet eine Wiederholung oder einen Test und legt sie im Speicher ab (zum Fortsetzen).
import { buildReview, buildTest } from '../engine/sessions';
import { newSeed } from '../engine/rng';
import { useProgress, type ProgressState } from '../store/progress';
import type { ReviewMode, TestType } from '../store/types';

export type StartResult = { ok: true } | { ok: false; message: string };

export function startReview(mode: ReviewMode, scope: string | undefined, state: ProgressState = useProgress.getState(), size = 12): StartResult {
  const built = buildReview(mode, scope, state, Date.now(), newSeed(), size);
  if ('empty' in built) return { ok: false, message: built.empty };
  state.startSession({
    id: `s${Date.now().toString(36)}`,
    kind: 'review',
    mode,
    scope,
    title: built.title,
    note: built.note,
    ex: built.ex,
    queue: built.ex.map((_, i) => i),
    retried: [],
    answers: [],
    startedAt: Date.now(),
  });
  return { ok: true };
}

export function startTest(type: TestType, scope: string | undefined, size: number, state: ProgressState = useProgress.getState()): StartResult {
  const built = buildTest(type, scope, state, Date.now(), newSeed(), size);
  if ('empty' in built) return { ok: false, message: built.empty };
  if (built.ex.length < 3) return { ok: false, message: 'Für diesen Test gibt es noch nicht genug Fragen. Mach zuerst noch ein paar Lektionen.' };
  state.startSession({
    id: `s${Date.now().toString(36)}`,
    kind: 'test',
    mode: type,
    scope,
    title: built.title,
    ex: built.ex,
    queue: built.ex.map((_, i) => i),
    retried: [],
    answers: [],
    startedAt: Date.now(),
  });
  return { ok: true };
}
