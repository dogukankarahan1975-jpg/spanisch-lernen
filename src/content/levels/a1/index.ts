// A1: noch in Arbeit. Bis die Lektionen geschrieben sind, zeigt die App eine geplante Lektion
// mit den Themen dieser Stufe (sie zählt nie als gelernt und erscheint in keinem Test).
import type { LevelDef } from '../../types';
import { planned } from '../../build';

export const A1: LevelDef = {
  id: 'a1',
  code: 'A1',
  title: 'A1 – Die Grundlagen',
  description: 'Die wichtigsten Sätze für den Alltag in Spanien: sich vorstellen, Familie, Wohnung, Einkaufen, Uhrzeit und Tagesablauf. Grammatik Schritt für Schritt.',
  optionCount: 4,
  chapters: [
    {
      id: 'a1-1',
      title: 'In Arbeit',
      description: 'Die Lektionen dieser Stufe werden gerade geschrieben.',
      topics: [
        {
          id: 'a1-1-1',
          title: 'Was kommt?',
          lessons: [
            planned('a1-plan', 'A1 wird gerade geschrieben', 'Hier entstehen rund 85 Lektionen und 900 Wörter auf A1-Niveau.', [
              'Kennenlernen: `Me llamo …`, `ser`, Herkunft, Sprachen, Alter, Adresse, Formulare',
              'Subjektpronomen und ihr Weglassen, Präsens auf -ar, -er und -ir mit **vosotros**, `tener`',
              'Fragewörter mit Akzent, Ja/Nein-Fragen, Verneinung mit `no`',
              'Familie und Wohnung, Mehrzahl, `hay` oder `estar`, `ser` oder `estar`',
              'Einkaufen, Uhrzeit und Termine, Tagesablauf, `gustar`, Stadt und Weg, Gesundheit, Kleidung, Pläne, Berufe',
            ]),
          ],
        },
      ],
    },
  ],
};
