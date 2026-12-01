// B2: noch in Arbeit. Bis die Lektionen geschrieben sind, zeigt die App eine geplante Lektion
// mit den Themen dieser Stufe (sie zählt nie als gelernt und erscheint in keinem Test).
import type { LevelDef } from '../../types';
import { planned } from '../../build';

export const B2: LevelDef = {
  id: 'b2',
  code: 'B2',
  title: 'B2 – Auf dem Weg zu B2',
  description: 'Komplexe Sätze, Amtssprache, Arbeitswelt, Gesellschaft und Nachrichten. Ziel ist eine B2-Orientierung, keine Prüfungsgarantie.',
  optionCount: 4,
  chapters: [
    {
      id: 'b2-1',
      title: 'In Arbeit',
      description: 'Die Lektionen dieser Stufe werden gerade geschrieben.',
      topics: [
        {
          id: 'b2-1-1',
          title: 'Was kommt?',
          lessons: [
            planned('b2-plan', 'B2 wird gerade geschrieben', 'Hier entstehen rund 128 Lektionen; danach kennst du rund 4 000 Wörter.', [
              'Subjuntivo nach Konjunktionen und im Relativsatz',
              '`si`-Sätze Typ 3, Vermutungen, indirekte Rede vollständig',
              'Amtssprache, Perífrasis, Gesprächswörter und Redewendungen',
              'Arbeitswelt, Bewerbung, Wirtschaft, Umwelt, Nachrichten, Argumentieren',
            ]),
          ],
        },
      ],
    },
  ],
};
