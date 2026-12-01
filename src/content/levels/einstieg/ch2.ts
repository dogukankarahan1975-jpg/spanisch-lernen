// Einstieg – Kapitel 2: Erste Sätze (Platzhalter-Inhalt für das Grundgerüst)
// Wird mit der Etappe „Einstieg“ durch den vollständigen Einstiegskurs ersetzt.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { compare, err, ex, gap, meaning, order, other, pron, read, situation, translate, typeIn } from '../../helpers';

// ---------------------------------------------------------------------------
const soy = lesson({
  id: 'e-soy',
  title: 'Ich bin … – Soy …',
  goal: 'Du bildest deine ersten Sätze über dich: Soy Anna. Soy de Berlín. (Ich bin Anna. Ich bin aus Berlin.)',
  intro: [
    'In dieser Lektion sprichst du über dich: **Ich bin Anna. Ich bin aus Berlin.**',
    'Dafür brauchst du auf Spanisch nur ein kleines Wort: `soy`.',
  ],
  words: [
    other('soy', 'soy', 'ich bin', {
      aus: 'SOI',
      cat: 'ser',
      note: '`soy` heißt „ich bin“. Das **ich** steckt schon in der Form – du musst `yo` nicht dazusagen.',
    }),
    pron('yo', 'yo', 'ich', { aus: 'JO', cat: 'person' }),
    other('eres', 'eres', 'du bist', { aus: 'E-res', cat: 'ser' }),
    pron('tu', 'tú', 'du', { aus: 'TU', cat: 'person', note: 'Achte auf den Akzent: `tú` mit Akzent heißt **du**.' }),
    other('de', 'de', 'aus / von', { aus: 'DE', cat: 'praep' }),
    other('y', 'y', 'und', { aus: 'I', cat: 'konj', note: '`y` allein spricht man wie ein kurzes **i**.' }),
  ],
  reuse: ['hola', 'si', 'no'],
  skills: [{ id: 'e-soy', title: 'Soy … (ich bin …)', type: 'grammar' }],
  explain: [
    {
      title: 'Was lernen wir?',
      text: [
        'Auf Deutsch sagst du über dich: **Ich bin Anna.** **Ich bin aus Berlin.**',
        'Auf Spanisch geht das noch kürzer: `Soy Anna.` Wörtlich heißt das: „Bin Anna.“',
      ],
    },
    {
      title: 'Ein Wort statt zwei',
      text: [
        'Im Deutschen brauchst du zwei Wörter: **ich** + **bin**.',
        'Im Spanischen reicht ein Wort: `soy`. An der Form `soy` sieht man schon, dass **ich** gemeint ist.',
      ],
      pairs: [
        { de: 'Ich bin Anna.', es: '{Soy} Anna.' },
        { de: 'Ich bin aus Madrid.', es: '{Soy} de Madrid.' },
        { de: 'Ich bin Carmen.', es: '{Soy} Carmen.' },
      ],
    },
    {
      title: 'Und yo?',
      text: [
        '`yo` heißt **ich**. Du kannst es dazusagen: `Yo soy Anna.`',
        'Meistens lässt man `yo` aber weg. Man sagt es nur, wenn man **ich** betonen möchte.',
      ],
      examples: [
        { es: 'Soy Anna.', de: 'Ich bin Anna.' },
        { es: 'Yo soy Anna.', de: 'ICH bin Anna. (betont)' },
      ],
      tip: 'Kurz gesagt: `soy` allein reicht. `yo` brauchst du nur, wenn du **ich** betonen willst.',
    },
    {
      title: 'Du bist …: eres',
      text: ['Für **du** gibt es eine eigene Form: `eres`. Und `tú` heißt **du**.', 'Auch `tú` lässt man meistens weg.'],
      table: {
        head: ['Deutsch', 'Spanisch', 'Beispiel', 'Bedeutung'],
        rows: [
          ['ich bin', 'soy', 'Soy Anna.', 'Ich bin Anna.'],
          ['du bist', 'eres', 'Eres Pablo.', 'Du bist Pablo.'],
        ],
        esCols: [1, 2],
      },
      warn: 'Achte auf die Form: Mit **ich** steht `soy`, mit **du** steht `eres`. „Tú soy …“ ist falsch. Richtig: `Tú eres Pablo.`',
    },
    {
      title: 'Woher kommst du? de = aus',
      text: ['Mit `de` sagst du, woher du kommst: `Soy de Madrid.` = Ich bin aus Madrid.', 'Mit `y` (und) verbindest du zwei Sätze.'],
      examples: [
        { es: 'Soy de Berlín.', de: 'Ich bin aus Berlin.' },
        { es: 'Soy Anna y soy de Berlín.', de: 'Ich bin Anna und ich bin aus Berlin.' },
      ],
    },
  ],
  practice: ex(
    gap('Yo ___ Anna.', ['soy', 'eres', 'de'], 0, 'Ich bin Anna.'),
    gap('Soy ___ Madrid.', ['de', 'y', 'no'], 0, 'Ich bin aus Madrid.'),
    gap('Tú ___ Pablo.', ['eres', 'soy', 'de'], 0, 'Du bist Pablo.'),
    translate('Ich bin Carmen.', ['Soy Carmen.', 'Eres Carmen.', 'De Carmen.'], 0),
    translate('Du bist aus Sevilla.', ['Eres de Sevilla.', 'Soy de Sevilla.', 'Eres y Sevilla.'], 0),
    meaning('Soy de Madrid.', ['Ich bin aus Madrid.', 'Du bist aus Madrid.', 'Ich bin in Madrid.'], 0),
    meaning('Eres Pablo.', ['Du bist Pablo.', 'Ich bin Pablo.', 'Hallo, Pablo.'], 0),
    order('Soy de Madrid.', 'Ich bin aus Madrid.'),
    order('Tú eres de Sevilla.', 'Du bist aus Sevilla.'),
    order('¿Eres de Madrid?', 'Bist du aus Madrid?', { why: 'Eine Frage steht im Spanischen zwischen `¿` und `?`.' }),
    typeIn('Wie heißt das auf Spanisch? Tippe das Wort.', ['tú'], { de: 'du', why: '`tú` mit Akzent heißt **du**.' }),
    err('Yo eres Anna.', 1, 'soy', 'Ich bin Anna.', 'Mit `yo` (ich) steht immer `soy`.'),
    err('Tú soy Pablo.', 1, 'eres', 'Du bist Pablo.', 'Mit `tú` (du) steht immer `eres`.'),
    situation('Du stellst dich vor. Du heißt Anna. Was sagst du?', ['Hola, soy Anna.', 'Hola, eres Anna.', 'Adiós, Anna.'], 0),
    situation('Du sprichst mit Pablo. Du willst sagen: „Du bist aus Madrid.“', ['Eres de Madrid.', 'Soy de Madrid.', 'Tú soy de Madrid.'], 0),
  ),
  review: ex(
    read({ dialog: [{ who: 'Anna', es: 'Hola. Soy Anna. Soy de Berlín.' }, { who: 'Carmen', es: 'Hola, Anna. Yo soy Carmen y soy de Sevilla.' }] }, [
      { q: 'Woher ist Anna?', opts: ['aus Berlin', 'aus Sevilla', 'aus Madrid'], a: 0 },
      { q: 'Wer ist aus Sevilla?', opts: ['Carmen', 'Anna', 'Pablo'], a: 0 },
    ]),
    situation('Eine Nachbarin grüßt dich. Du heißt Javier. Was sagst du?', ['Hola, soy Javier.', 'Adiós, Javier.', 'Eres Javier.'], 0),
  ),
  test: ex(
    gap('Yo ___ de Sevilla.', ['soy', 'eres', 'de'], 0, 'Ich bin aus Sevilla.'),
    translate('Ich bin Pablo.', ['Soy Pablo.', 'Eres Pablo.', 'Yo eres Pablo.'], 0),
    compare(['Tú eres Carmen.', 'Tú soy Carmen.'], 0),
    meaning('Yo soy de Madrid.', ['Ich bin aus Madrid.', 'Du bist aus Madrid.', 'Ich bin nicht aus Madrid.'], 0),
    situation('Eine Frau fragt nach deinem Namen. Du heißt Javier. Was sagst du?', ['Soy Javier.', 'Eres Javier.', 'De Javier.'], 0),
    order('Soy de Sevilla.', 'Ich bin aus Sevilla.'),
  ),
  summary: [
    '`Soy …` = Ich bin …: `Soy Anna.` `Soy de Madrid.`',
    '`yo` (ich) lässt man meistens weg – `soy` sagt schon, wer gemeint ist.',
    '`eres` = du bist, `tú` = du',
    '`de` = aus: `Soy de Berlín.` · `y` = und',
  ],
});

export const CH2: ChapterDef = {
  id: 'e2',
  title: 'Erste Sätze',
  description: 'Du sagst, wer du bist und woher du kommst: Soy Anna. Soy de Berlín.',
  topics: [{ id: 'e2-1', title: 'Ich bin …', lessons: [soy] }],
};
