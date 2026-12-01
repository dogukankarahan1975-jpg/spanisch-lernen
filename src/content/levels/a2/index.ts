// A2: noch in Arbeit. Bis die Lektionen geschrieben sind, zeigt die App eine geplante Lektion
// mit den Themen dieser Stufe (sie zählt nie als gelernt und erscheint in keinem Test).
import type { LevelDef } from '../../types';
import { planned } from '../../build';

export const A2: LevelDef = {
  id: 'a2',
  code: 'A2',
  title: 'A2 – Sicher im Alltag',
  description: 'Von früher erzählen, beim Arzt, auf dem Amt und bei der Bank, Arbeit und Wohnung in Spanien. Pretérito perfecto, indefinido und imperfecto.',
  optionCount: 4,
  chapters: [
    {
      id: 'a2-1',
      title: 'In Arbeit',
      description: 'Die Lektionen dieser Stufe werden gerade geschrieben.',
      topics: [
        {
          id: 'a2-1-1',
          title: 'Was kommt?',
          lessons: [
            planned('a2-plan', 'A2 wird gerade geschrieben', 'Hier entstehen rund 80 Lektionen; danach kennst du rund 1 600 Wörter.', [
              'Pretérito perfecto, indefinido und imperfecto – und wann man welche Zeit benutzt',
              'Direkte und indirekte Objektpronomen, Verlaufsform, bejahter Imperativ',
              'Vergleiche, Konnektoren, `que`-Sätze, Futuro simple',
              'Arzttermin, Behörden (`empadronamiento`, `NIE`), Bank, Verträge, Arbeit, Wohnungssuche, Reisen',
            ]),
          ],
        },
      ],
    },
  ],
};
