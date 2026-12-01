// Wandelt Autoren-Eingaben in vollständige Lektionen um (IDs, Standard-Tests, Lektionszuordnung).
import type { Exercise, ExerciseDraft, Lesson, LessonInput, PlannedLesson } from './types';

export function lesson(input: LessonInput): Lesson {
  const lessonId = input.id;
  const defaultTests = input.skills.length ? [`s:${input.skills[0].id}`] : [];
  const conv = (arr: ExerciseDraft[], prefix: string): Exercise[] =>
    arr.map(
      (d, i) =>
        ({
          ...d,
          id: d.id ?? `${lessonId}.${prefix}${i + 1}`,
          tests: d.tests ?? defaultTests,
          lessonId,
        }) as Exercise,
    );
  return {
    ...input,
    words: input.words.map((w) => ({ ...w, lessonId })),
    skills: input.skills.map((s) => ({ ...s, lessonId })),
    practice: conv(input.practice, 'p'),
    review: conv(input.review, 'r'),
    test: conv(input.test, 't'),
  };
}

export function planned(id: string, title: string, goal: string, points?: string[]): PlannedLesson {
  return { id, title, goal, planned: true, points };
}
