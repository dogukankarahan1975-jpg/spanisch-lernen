// Alle Themenseiten in der Reihenfolge der Themenliste.
import type { TheoryTopic } from './types';
import { VERBEN } from './verben';
import { ALLTAG } from './alltag';

export const TOPICS: TheoryTopic[] = [...VERBEN, ...ALLTAG];
