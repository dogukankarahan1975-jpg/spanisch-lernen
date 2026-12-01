import type { LevelDef } from '../../types';
import { CH1 } from './ch1';
import { CH_LR1 } from './lesen1';
import { CH2 } from './ch2';
import { CH3 } from './ch3';
import { CH4 } from './ch4';
import { CH_LR2 } from './lesen2';

export const EINSTIEG: LevelDef = {
  id: 'einstieg',
  code: 'Einstieg',
  title: 'Einstieg ins Spanische',
  description: 'Wir fangen bei null an: Buchstaben, erste Wörter, Leseregeln, Wortarten und erste Sätze. Du brauchst keine Vorkenntnisse.',
  optionCount: 3,
  // Leseregeln (1) gleich nach dem Alphabet, (2) am Ende – systematische Leseregeln früh und verteilt.
  chapters: [CH1, CH_LR1, CH2, CH3, CH4, CH_LR2],
};
