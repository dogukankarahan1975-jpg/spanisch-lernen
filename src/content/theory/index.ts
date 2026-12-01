// Theoriebereich „Grammatik erklärt“: Gruppen und Lader.
// Die Themenseiten sind ein eigenes Paket und werden erst geladen, wenn man den Bereich öffnet
// (offline trotzdem verfügbar, weil die App alle Dateien vorab speichert).
import type { TheoryCatDef, TheorySort, TheoryTopic } from './types';

export type { TheoryBlock, TheoryCat, TheoryCatDef, TheoryExample, TheorySection, TheorySort, TheoryTopic } from './types';

export const THEORY_CATS: TheoryCatDef[] = [
  { id: 'verben', title: 'Verben', text: 'ser und estar, hay, regelmäßige und unregelmäßige Verben, gustar, Imperativ …' },
  { id: 'alltag', title: 'Alltag', text: 'Aussprache und Lesen, Zahlen, Anrede, Uhrzeit, Briefe und E-Mails.' },
];

/** Stufen von leicht nach schwer. */
export const THEORY_LEVELS: TheoryTopic['level'][] = ['Einstieg', 'A1', 'A2', 'B1', 'B1+', 'B2'];

/**
 * Empfohlene Lesereihenfolge („Empfohlen“): Jedes Thema baut auf den vorherigen auf.
 * Sie folgt dem Kurs – Stufe für Stufe, innerhalb einer Stufe in der Reihenfolge der Lektionen – und stellt
 * Grundlagen vor das, was auf ihnen aufbaut (zuerst Aussprache und Lesen). Ein Test sichert: jedes Thema
 * genau einmal, die Stufen werden nie wieder leichter.
 */
export const THEORY_PATH: string[] = [
  // Einstieg
  'aussprache',
  'soy-eres',
];

/**
 * Themen in der gewählten Reihenfolge:
 * `empfohlen` = empfohlene Lesereihenfolge, `schwierigkeit` = nach Stufe (leicht → schwer, innerhalb der Stufe nach Gruppe),
 * `gruppen` = nach Gruppen (wie in `THEORY_CATS`).
 */
export function sortTopics(topics: TheoryTopic[], sort: TheorySort): TheoryTopic[] {
  const orig = new Map(topics.map((t, i) => [t.id, i]));
  const cat = (t: TheoryTopic) => THEORY_CATS.findIndex((c) => c.id === t.cat);
  const level = (t: TheoryTopic) => THEORY_LEVELS.indexOf(t.level);
  const path = (t: TheoryTopic) => {
    const i = THEORY_PATH.indexOf(t.id);
    return i < 0 ? THEORY_PATH.length : i;
  };
  const key = (t: TheoryTopic): number[] =>
    sort === 'empfohlen' ? [path(t), orig.get(t.id)!] : sort === 'schwierigkeit' ? [level(t), cat(t), orig.get(t.id)!] : [cat(t), orig.get(t.id)!];
  return [...topics].sort((a, b) => {
    const x = key(a);
    const y = key(b);
    for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i];
    return 0;
  });
}

let cache: TheoryTopic[] | null = null;

/** Lädt alle Themenseiten (einmal; danach aus dem Speicher). */
export async function loadTheory(): Promise<TheoryTopic[]> {
  if (cache) return cache;
  const m = await import('./topics');
  cache = m.TOPICS;
  return cache;
}

/** Schon geladene Themenseiten (oder null). */
export function theoryCached(): TheoryTopic[] | null {
  return cache;
}
