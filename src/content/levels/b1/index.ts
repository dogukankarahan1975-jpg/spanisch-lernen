// B1: noch in Arbeit. Bis die Lektionen geschrieben sind, zeigt die App eine geplante Lektion
// mit den Themen dieser Stufe (sie zählt nie als gelernt und erscheint in keinem Test).
import type { LevelDef } from '../../types';
import { planned } from '../../build';

export const B1: LevelDef = {
  id: 'b1',
  code: 'B1',
  title: 'B1 – Selbstständig',
  description: 'Meinungen begründen, E-Mails und Briefe schreiben, Nachrichten verstehen. Subjuntivo, Condicional und lange Sätze.',
  optionCount: 4,
  chapters: [
    {
      id: 'b1-1',
      title: 'In Arbeit',
      description: 'Die Lektionen dieser Stufe werden gerade geschrieben.',
      topics: [
        {
          id: 'b1-1-1',
          title: 'Was kommt?',
          lessons: [
            planned('b1-plan', 'B1 wird gerade geschrieben', 'Hier entstehen rund 86 Lektionen; danach kennst du rund 2 400 Wörter.', [
              'Indefinido oder imperfecto, pluscuamperfecto',
              'Subjuntivo presente mit klaren Auslösern, verneinter Imperativ',
              'Condicional, `si`-Sätze, Relativsätze, Passiv mit `se`, indirekte Rede',
              'Formelle E-Mails, Behördenbriefe, Arbeitsvertrag, Gehaltsabrechnung, Medien',
            ]),
          ],
        },
      ],
    },
  ],
};
