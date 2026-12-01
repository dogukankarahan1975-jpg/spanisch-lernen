// Grammatik erklärt – Gruppe „Verben“ (Platzhalter-Inhalt für das Grundgerüst).
import type { TheoryTopic } from './types';
import { cmp, ex, p, sec, table, wrong } from './build';

export const VERBEN: TheoryTopic[] = [
  {
    id: 'soy-eres',
    cat: 'verben',
    level: 'Einstieg',
    title: 'Soy und eres: ich bin, du bist',
    es: 'ser',
    short: 'Sagen, wer du bist und woher du kommst – meistens ohne yo und tú.',
    key: [
      '`soy` = ich bin, `eres` = du bist.',
      '`yo` (ich) und `tú` (du) lässt man meistens weg: `Soy Anna.`',
      'Mit `de` sagst du, woher du kommst: `Soy de Madrid.`',
    ],
    sections: [
      sec(
        'Wozu?',
        p('Mit `soy` sagst du, wer du bist. Mit `eres` sprichst du über die Person, mit der du redest.'),
        ex(['[v:Soy] Anna.', 'Ich bin Anna.'], ['[v:Soy] [t:de Madrid].', 'Ich bin aus Madrid.'], ['[v:Eres] Pablo.', 'Du bist Pablo.']),
      ),
      sec(
        'Wie wird es gebildet?',
        table(
          ['Person', 'Form', 'Bedeutung'],
          [
            ['yo', 'soy', 'ich bin'],
            ['tú', 'eres', 'du bist'],
          ],
          { esCols: [0, 1] },
        ),
        p('Mit `yo` und `tú` sieht der Satz so aus:'),
        table(
          ['wer?', 'Verb', 'wer oder woher?'],
          [
            ['[s:Yo]', '[v:soy]', 'Carmen.'],
            ['[s:Tú]', '[v:eres]', '[t:de Sevilla].'],
          ],
          { esCols: [0, 1, 2], layout: 'slots', hl: [1] },
        ),
        p('Meistens lässt man `yo` und `tú` aber weg. Dann steht das Verb am Anfang:'),
        table(
          ['Verb', 'wer oder woher?'],
          [
            ['[v:Soy]', 'Carmen.'],
            ['[v:Eres]', '[t:de Sevilla].'],
          ],
          { esCols: [0, 1], layout: 'slots', hl: [0] },
        ),
      ),
      sec(
        'Deutsch und Spanisch',
        cmp(
          { title: 'Deutsch: zwei Wörter', text: 'Im Deutschen brauchst du immer **ich** und **bin**.', ex: [['[s:Yo] [v:soy] Carmen.', 'Ich bin Carmen.']] },
          {
            title: 'Spanisch: ein Wort reicht',
            text: 'An `soy` sieht man schon, dass **ich** gemeint ist. `yo` sagt man nur zur Betonung.',
            ex: [
              ['[v:Soy] Carmen.', 'Ich bin Carmen.'],
              ['[s:Yo] [v:soy] Carmen.', 'ICH bin Carmen. (betont)'],
            ],
          },
        ),
      ),
      sec(
        'Typische Fehler',
        wrong(
          ['Yo eres Anna.', '[s:Yo] [v:soy] Anna.', 'Mit **ich** steht immer `soy`.'],
          ['Tú soy Pablo.', '[s:Tú] [v:eres] Pablo.', 'Mit **du** steht immer `eres`.'],
          ['Soy aus Berlín.', '[v:Soy] [t:de Berlín].', '**aus** heißt auf Spanisch `de`.'],
        ),
      ),
    ],
    confuse: [{ id: 'aussprache', why: '`soy` (ich bin) und `sí` (ja) sehen ähnlich aus, klingen aber verschieden: [SOI] und [SI].' }],
    lessons: ['e-soy', 'e-eres'],
    keywords: ['ser', 'sein', 'ich bin', 'du bist', 'yo', 'tú'],
  },
];
