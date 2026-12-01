import type { LevelDef } from '../../types';
import { CH1 } from './ch1';
import { CH2 } from './ch2';

export const EINSTIEG: LevelDef = {
  id: 'einstieg',
  code: 'Einstieg',
  title: 'Einstieg ins Spanische',
  description: 'Wir fangen bei null an: Buchstaben, erste Wörter, Leseregeln, Wortarten und erste Sätze. Du brauchst keine Vorkenntnisse.',
  optionCount: 3,
  chapters: [CH1, CH2],
};
