// Grammatik erklärt – Gruppe „Alltag“ (Platzhalter-Inhalt für das Grundgerüst).
import type { TheoryTopic } from './types';
import { ex, p, rule, sec, table, tip, wrong } from './build';

export const ALLTAG: TheoryTopic[] = [
  {
    id: 'aussprache',
    cat: 'alltag',
    level: 'Einstieg',
    title: 'Aussprache und Lesen: Wie liest man Spanisch?',
    es: 'la pronunciación',
    short: 'Fünf klare Vokale, stummes h, Betonung – die ersten Leseregeln.',
    key: [
      'Spanisch liest man fast immer so, wie man es schreibt.',
      'Es gibt nur fünf Vokale: **a, e, i, o, u**. Sie klingen immer kurz und klar.',
      'Das **h** spricht man nie: `hola` klingt wie [O-la].',
      'Ein Akzent zeigt die betonte Silbe: `adiós` [a-DJOS].',
    ],
    sections: [
      sec(
        'Wozu Leseregeln?',
        p('Wenn du die Leseregeln kennst, kannst du jedes spanische Wort vorlesen – auch ein Wort, das du noch nie gesehen hast. Spanisch wird sehr regelmäßig geschrieben.'),
        ex(['hola', 'hallo', '[O-la]'], ['gracias', 'danke', '[GRA-thjas]'], ['buenas noches', 'guten Abend / gute Nacht', '[BWE-nas NO-tsches]']),
      ),
      sec(
        'Die fünf Vokale',
        p('Spanisch hat nur fünf Vokale. Sie klingen immer gleich, egal wo sie im Wort stehen. Lange Vokale wie im deutschen **Boot** gibt es nicht.'),
        table(
          ['Vokal', 'klingt wie im Deutschen', 'Beispiel'],
          [
            ['a', 'a in „Mann“', 'gracias'],
            ['e', 'e in „Bett“', 'de'],
            ['i', 'i in „Kind“', 'sí'],
            ['o', 'o in „Post“', 'no'],
            ['u', 'u in „Mutter“', 'tú'],
          ],
          { esCols: [2] },
        ),
        ex(['sí', 'ja', '[SI]'], ['no', 'nein', '[NO]']),
      ),
      sec('Das stumme h', p('Das **h** schreibt man, aber man spricht es nicht.'), ex(['hola', 'hallo', 'Sprich: [O-la]']), rule('Das **h** ist im Spanischen immer stumm.')),
      sec(
        'Die Betonung',
        p('In der Aussprachehilfe steht die betonte Silbe in Großbuchstaben. Ein Akzent auf einem Vokal zeigt dir die Betonung direkt im Wort.'),
        ex(['adiós', 'tschüss', '[a-DJOS] – betont auf „-diós“'], ['buenos días', 'guten Morgen', '[BWE-nos DI-as]']),
        tip('Der Akzent gehört zum Wort. `sí` (ja) schreibt man immer mit Akzent.'),
      ),
      sec(
        'Typische Fehler',
        wrong(
          ['gracia', 'gracias', 'Am Ende steht ein **s**: `gracias`.'],
          ['adios', 'adiós', 'Der Akzent gehört zum Wort: `adiós`.'],
          ['Buenos noches.', 'Buenas noches.', 'Es heißt `buenas noches` – mit **-as**.'],
        ),
      ),
    ],
    lessons: ['e-vokale', 'e-c-z', 'e-g-j', 'e-h-ll-n', 'e-r-v'],
    keywords: ['Aussprache', 'Lesen', 'Vokale', 'Akzent', 'Betonung', 'pronunciación'],
  },
];
