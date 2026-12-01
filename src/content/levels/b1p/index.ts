// B1+: noch in Arbeit. Bis die Lektionen geschrieben sind, zeigt die App eine geplante Lektion
// mit den Themen dieser Stufe (sie zählt nie als gelernt und erscheint in keinem Test).
import type { LevelDef } from '../../types';
import { planned } from '../../build';

export const B1P: LevelDef = {
  id: 'b1p',
  code: 'B1+',
  title: 'B1+ – Festigen',
  description: 'Subjuntivo imperfecto, si-Sätze, ser und estar vertieft, lange Texte und typische Fehler Deutschsprachiger.',
  optionCount: 4,
  chapters: [
    {
      id: 'b1p-1',
      title: 'In Arbeit',
      description: 'Die Lektionen dieser Stufe werden gerade geschrieben.',
      topics: [
        {
          id: 'b1p-1-1',
          title: 'Was kommt?',
          lessons: [
            planned('b1p-plan', 'B1+ wird gerade geschrieben', 'Hier entstehen rund 36 Lektionen; danach kennst du rund 2 700 Wörter.', [
              'Subjuntivo imperfecto und `si`-Sätze',
              '`ser` und `estar` vertieft, zweiteilige Konnektoren',
              'Lesestrategien und lange Sätze',
              'Typische Fehler Deutschsprachiger, Mischaufgaben aus dem Alltag',
            ]),
          ],
        },
      ],
    },
  ],
};
