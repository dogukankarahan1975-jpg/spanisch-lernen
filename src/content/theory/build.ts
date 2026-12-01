// Kurze Schreibhilfen für Themenseiten.
import type { ExplainTable } from '../types';
import type { TheoryBlock, TheoryExample, TheorySection } from './types';

type Ex = [de: string, tr: string, note?: string];
const toEx = ([de, tr, note]: Ex): TheoryExample => (note ? { de, tr, note } : { de, tr });

/** Abschnitt mit Überschrift. */
export const sec = (title: string, ...blocks: TheoryBlock[]): TheorySection => ({ title, blocks });
/** Absatz. */
export const p = (text: string): TheoryBlock => ({ t: 'p', text });
/** Beispiele: ex(['Ich arbeite.', 'Çalışıyorum.'], …). */
export const ex = (...items: Ex[]): TheoryBlock => ({ t: 'ex', items: items.map(toEx) });
/** Tabelle. */
export const table = (head: string[], rows: string[][], opt: Omit<ExplainTable, 'head' | 'rows'> = {}): TheoryBlock => ({ t: 'table', table: { head, rows, ...opt } });
/** Nummerierte Schritte. */
export const steps = (...items: string[]): TheoryBlock => ({ t: 'steps', items });
/** Aufzählung. */
export const list = (...items: string[]): TheoryBlock => ({ t: 'list', items });
/** Gegenüberstellung. */
export const cmp = (...cols: { title: string; text?: string; ex?: Ex[] }[]): TheoryBlock => ({
  t: 'cmp',
  cols: cols.map((c) => ({ title: c.title, text: c.text, ex: c.ex?.map(toEx) })),
});
/** Typische Fehler: [falsch, richtig, warum]. */
export const wrong = (...items: [bad: string, good: string, why: string][]): TheoryBlock => ({ t: 'wrong', items: items.map(([bad, good, why]) => ({ bad, good, why })) });
/** Regel-Kasten. */
export const rule = (text: string, title?: string): TheoryBlock => ({ t: 'box', tone: 'rule', text, title });
/** Tipp-Kasten. */
export const tip = (text: string, title?: string): TheoryBlock => ({ t: 'box', tone: 'tip', text, title });
/** Warn-Kasten. */
export const warn = (text: string, title?: string): TheoryBlock => ({ t: 'box', tone: 'warn', text, title });
