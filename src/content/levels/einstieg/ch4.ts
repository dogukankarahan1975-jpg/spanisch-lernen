// Einstieg – Kapitel „Erste Sätze“: Es un/una …, Soy …, Eres / Es …, kurze Texte verstehen.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adv, compare, err, ex, gap, meaning, noun, order, other, pick, pron, read, situation, tf, translate, typeIn } from '../../helpers';

/** Lücke für un / una: zwei feste Optionen. */
const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const esUn = lesson({
  id: 'e-es-un',
  title: '¿Qué es? – Es un / una …',
  goal: 'Du fragst, was etwas ist, und antwortest: `Es un libro.` `Es una casa.`',
  intro: [
    'Jetzt bildest du deine ersten richtigen Sätze!',
    'Du lernst eine Frage, die du überall brauchst: **Was ist das?** – und die Antwort.',
  ],
  words: [
    other('que', 'qué', 'was', { aus: 'KE', em: '❓', cat: 'frage', note: 'Als Fragewort schreibt man `qué` mit Akzent.' }),
    other('es', 'es', 'ist (er, sie, es ist)', { aus: 'ES', cat: 'ser' }),
    other('un', 'un', 'ein (vor männlichen Nomen)', { aus: 'UN', cat: 'artikel' }),
    other('una', 'una', 'eine (vor weiblichen Nomen)', { aus: 'U-na', cat: 'artikel' }),
    other('esto', 'esto', 'das (hier)', { aus: 'ES-to', em: '👇', cat: 'zeigen' }),
  ],
  reuse: ['libro', 'casa', 'perro', 'llave'],
  skills: [{ id: 'e-es-un', title: 'Fragen und sagen, was etwas ist', type: 'grammar' }],
  explain: [
    {
      title: '¿Qué es esto? – Was ist das?',
      text: ['Mit dieser Frage fragst du nach einem Ding: `¿Qué es esto?`', 'Die Antwort beginnt mit `Es …` – **Das ist …**:'],
      examples: [
        { es: '¿Qué es esto?', de: 'Was ist das?' },
        { es: 'Es un libro.', de: 'Das ist ein Buch.' },
        { es: 'Es una casa.', de: 'Das ist ein Haus.' },
      ],
    },
    {
      title: '`un` oder `una`?',
      text: ['**ein / eine** heißt `un` oder `una`. Es passt zum Artikel des Nomens:', '`el` → `un`: `el libro` → `un libro`', '`la` → `una`: `la casa` → `una casa`'],
      table: {
        head: ['der / die / das', 'ein / eine', 'Deutsch'],
        rows: [
          ['el perro', 'un perro', 'ein Hund'],
          ['la llave', 'una llave', 'ein Schlüssel'],
          ['el día', 'un día', 'ein Tag'],
          ['la mano', 'una mano', 'eine Hand'],
        ],
        esCols: [0, 1],
      },
      tip: 'Auch bei den Ausnahmen gilt: `el día` → `un día`, `la mano` → `una mano`.',
    },
    {
      title: 'Kein „das“ vor `es`',
      text: ['Im Deutschen sagst du **Das** ist ein Buch. Im Spanischen reicht `Es un libro.` – ohne eigenes Wort für **das**.'],
      tip: '`Esto es un libro.` geht auch. Meistens sagt man aber einfach `Es un libro.`',
    },
  ],
  practice: ex(
    meaning('¿Qué es esto?', ['Was ist das?', 'Wer ist das?', 'Wie geht es?'], 0),
    meaning('Es un perro.', ['Das ist ein Hund.', 'Das ist eine Katze.', 'Der Hund ist hier.'], 0),
    gap('Es ___ libro.', ['un', 'una'], 0, 'Das ist ein Buch.', FIX),
    gap('Es ___ casa.', ['un', 'una'], 1, 'Das ist ein Haus.', FIX),
    gap('Es ___ llave.', ['un', 'una'], 1, 'Das ist ein Schlüssel.', { ...FIX, why: '`la llave` → `una llave`.' }),
    gap('Es ___ día bonito.', ['un', 'una'], 0, 'Das ist ein schöner Tag.', { ...FIX, why: '`el día` ist männlich → `un día`.' }),
    translate('Das ist ein Auto.', ['Es un coche.', 'Es una coche.', 'Es el coche.'], 0),
    translate('Das ist eine Stadt.', ['Es una ciudad.', 'Es un ciudad.', 'Esto ciudad.'], 0),
    order('Es un coche rojo.', 'Das ist ein rotes Auto.'),
    order('¿Qué es esto?', 'Was ist das?'),
    tf('Es un gato.', true, { em: '🐈' }),
    tf('Es una manzana.', false, { em: '🥔' }, { why: '🥔 = `una patata`. `una manzana` = 🍎.' }),
  ),
  review: ex(
    read({ dialog: [{ who: 'Lucía', es: '¿Qué es esto?' }, { who: 'Pablo', es: 'Es una guitarra.' }] }, [{ q: 'Was ist das?', opts: ['eine Gitarre', 'ein Auto', 'ein Buch'], a: 0 }]),
    pick('Welches Wort ist ein Adjektiv?', ['nuevo', 'mesa', 'beber'], 0),
    gap('Es ___ mano.', ['un', 'una'], 1, 'Das ist eine Hand.', { ...FIX, why: '`la mano` → `una mano`.' }),
  ),
  test: ex(
    gap('Es ___ perro negro.', ['un', 'una'], 0, 'Das ist ein schwarzer Hund.', FIX),
    translate('Was ist das?', ['¿Qué es esto?', '¿Qué tal?', '¿Y tú?'], 0),
    translate('Das ist ein Tag.', ['Es un día.', 'Es una día.'], 0, { why: '`el día` ist männlich → `un día`.' }),
    tf('Es un libro.', true, { em: '📖' }),
    compare(['Es una mesa.', 'Es un mesa.'], 0),
  ),
  summary: ['`¿Qué es esto?` = Was ist das?', '`Es un …` / `Es una …` = Das ist ein / eine …', '`el` → `un`, `la` → `una`'],
});

// ---------------------------------------------------------------------------
const soy = lesson({
  id: 'e-soy',
  title: 'Ich bin … – Soy …',
  goal: 'Du bildest deine ersten Sätze über dich: `Soy Anna. Soy de Alemania.` (Ich bin Anna. Ich bin aus Deutschland.)',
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
    other('de', 'de', 'aus / von', { aus: 'DE', cat: 'praep' }),
    other('alemania', 'Alemania', 'Deutschland', { aus: 'a-le-MA-nja', em: '🇩🇪', cat: 'land' }),
    noun('estudiante', 'el', 'estudiante', 'Student / Studentin', {
      aus: 'es-tu-DJAN-te',
      em: '🎓',
      cat: 'beruf',
      note: 'Für Männer und Frauen gleich: `el estudiante`, `la estudiante`.',
    }),
  ],
  reuse: ['hola', 'profesor', 'profesora'],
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
      text: ['Im Deutschen brauchst du zwei Wörter: **ich** + **bin**.', 'Im Spanischen reicht ein Wort: `soy`. An der Form sieht man schon, dass **ich** gemeint ist.'],
      pairs: [
        { de: 'Ich bin Anna.', es: '{Soy} Anna.' },
        { de: 'Ich bin aus Madrid.', es: '{Soy} de Madrid.' },
        { de: 'Ich bin Lehrer.', es: '{Soy} profesor.' },
      ],
    },
    {
      title: 'Und `yo`?',
      text: ['`yo` heißt **ich**. Du kannst es dazusagen: `Yo soy Anna.`', 'Meistens lässt man `yo` aber weg. Man sagt es nur, wenn man **ich** betonen möchte.'],
      examples: [
        { es: 'Soy Anna.', de: 'Ich bin Anna.' },
        { es: 'Yo soy Anna.', de: 'ICH bin Anna. (betont)' },
      ],
      tip: 'Kurz gesagt: `soy` allein reicht. `yo` brauchst du nur, wenn du **ich** betonen willst.',
    },
    {
      title: 'Woher kommst du? `de` = aus',
      text: ['Mit `de` sagst du, woher du kommst:'],
      examples: [
        { es: 'Soy de Alemania.', de: 'Ich bin aus Deutschland.' },
        { es: 'Soy de Berlín.', de: 'Ich bin aus Berlin.' },
        { es: 'Soy Anna y soy de Berlín.', de: 'Ich bin Anna und ich bin aus Berlin.' },
      ],
    },
    {
      title: 'Beim Beruf kein `un` / `una`',
      text: ['Beim Beruf steht kein **ein / eine** – genau wie im Deutschen:'],
      examples: [
        { es: 'Soy profesora.', de: 'Ich bin Lehrerin.' },
        { es: 'Soy estudiante.', de: 'Ich bin Student. / Ich bin Studentin.' },
      ],
      warn: 'Für den Beruf sagst du einfach `Soy profesora.` – ohne `una`.',
    },
  ],
  practice: ex(
    gap('Yo ___ Anna.', ['soy', 'es', 'de'], 0, 'Ich bin Anna.'),
    gap('Soy ___ Madrid.', ['de', 'y', 'un'], 0, 'Ich bin aus Madrid.'),
    gap('Soy ___ Alemania.', ['de', 'es', 'una'], 0, 'Ich bin aus Deutschland.'),
    translate('Ich bin Carmen.', ['Soy Carmen.', 'Es Carmen.', 'De Carmen.'], 0),
    translate('Ich bin Lehrer.', ['Soy profesor.', 'Es profesor.', 'Soy de profesor.'], 0, { why: 'Beim Beruf reicht `Soy profesor.`' }),
    meaning('Soy de Madrid.', ['Ich bin aus Madrid.', 'Ich bin in Madrid.', 'Das ist Madrid.'], 0),
    meaning('Yo soy Anna.', ['ICH bin Anna.', 'Du bist Anna.', 'Das ist Anna.'], 0),
    order('Soy de Madrid.', 'Ich bin aus Madrid.'),
    order('Soy profesora y soy de Berlín.', 'Ich bin Lehrerin und ich bin aus Berlin.'),
    err('Yo es Anna.', 1, 'soy', 'Ich bin Anna.', 'Mit `yo` (ich) steht `soy`.'),
    situation('Du stellst dich vor. Du heißt Anna. Was sagst du?', ['Hola, soy Anna.', 'Hola, es Anna.', 'Adiós, Anna.'], 0),
    situation('Jemand fragt, woher du kommst. Du kommst aus Deutschland.', ['Soy de Alemania.', 'Soy Alemania.', 'Es de Alemania.'], 0),
  ),
  review: ex(
    read({ dialog: [{ who: 'Anna', es: 'Hola. Soy Anna. Soy de Berlín.' }, { who: 'Carmen', es: 'Hola, Anna. Yo soy Carmen y soy de Sevilla.' }] }, [
      { q: 'Woher ist Anna?', opts: ['aus Berlin', 'aus Sevilla', 'aus Madrid'], a: 0 },
      { q: 'Wer ist aus Sevilla?', opts: ['Carmen', 'Anna', 'Pablo'], a: 0 },
    ]),
    gap('Es ___ coche.', ['un', 'una'], 0, 'Das ist ein Auto.', FIX),
  ),
  test: ex(
    gap('Yo ___ de Sevilla.', ['soy', 'es', 'de'], 0, 'Ich bin aus Sevilla.'),
    translate('Ich bin Student.', ['Soy estudiante.', 'Es estudiante.', 'Soy de estudiante.'], 0),
    compare(['Soy de Alemania.', 'Soy Alemania.'], 0, { why: 'Die Herkunft sagst du mit `de`: `Soy de Alemania.`' }),
    situation('Eine Frau fragt nach deinem Namen. Du heißt Javier. Was sagst du?', ['Soy Javier.', 'Es Javier.', 'De Javier.'], 0),
    order('Soy de Alemania.', 'Ich bin aus Deutschland.'),
  ),
  summary: [
    '`Soy …` = Ich bin …: `Soy Anna.` `Soy de Berlín.`',
    '`yo` (ich) lässt man meistens weg – `soy` sagt schon, wer gemeint ist.',
    '`de` = aus: `Soy de Alemania.`',
    'Beim Beruf kein `un` / `una`: `Soy profesora.`',
  ],
});

// ---------------------------------------------------------------------------
const eres = lesson({
  id: 'e-eres',
  title: 'Du bist, er ist, sie ist – eres, es',
  goal: 'Du sagst, wer jemand ist und woher er kommt: `Eres Pablo.` `Él es de Madrid.` `Ella es profesora.`',
  intro: ['Jetzt sprichst du nicht nur über dich, sondern auch über andere.', 'Dafür brauchst du zwei neue Formen: `eres` (du bist) und `es` (er / sie ist).'],
  words: [
    other('eres', 'eres', 'du bist', { aus: 'E-res', cat: 'ser' }),
    pron('el-er', 'él', 'er', { aus: 'EL', cat: 'person', note: '`él` (er) hat einen Akzent. Ohne Akzent ist `el` der Artikel: `el libro`.' }),
    pron('ella', 'ella', 'sie (eine Frau)', { aus: 'E-ja', cat: 'person' }),
    other('aqui', 'aquí', 'hier', { aus: 'a-KI', cat: 'ort' }),
  ],
  reuse: ['tu', 'usted', 'soy'],
  skills: [{ id: 'e-eres', title: 'Eres und es (du bist, er / sie ist)', type: 'grammar' }],
  explain: [
    {
      title: 'Du bist …: `eres`',
      text: ['Für **du** gibt es eine eigene Form: `eres`.', 'Auch `tú` (du) lässt man meistens weg.'],
      examples: [
        { es: 'Eres Pablo.', de: 'Du bist Pablo.' },
        { es: '¿Eres de Madrid?', de: 'Bist du aus Madrid?' },
      ],
    },
    {
      title: 'Er ist, sie ist: `es`',
      text: ['Für **er** und **sie** heißt es `es` – das kennst du schon aus `Es un libro.`'],
      examples: [
        { es: 'Él es Javier.', de: 'Er ist Javier.' },
        { es: 'Ella es Carmen.', de: 'Sie ist Carmen.' },
        { es: 'Ella es profesora.', de: 'Sie ist Lehrerin.' },
      ],
    },
    {
      title: 'Höflich: `usted es`',
      text: ['Auch für das höfliche **Sie** nimmt man `es`:'],
      examples: [{ es: 'Usted es la señora García.', de: 'Sie sind Frau García.' }],
      tip: 'Mit `usted` sprichst du eine Person an – das Verb ist aber dasselbe wie bei **er** und **sie**: `es`.',
    },
    {
      title: 'Alle Formen auf einen Blick',
      table: {
        head: ['Person', 'sein', 'Deutsch'],
        rows: [
          ['yo', 'soy', 'ich bin'],
          ['tú', 'eres', 'du bist'],
          ['él / ella / usted', 'es', 'er / sie ist, Sie sind'],
        ],
        esCols: [0, 1],
      },
      examples: [{ es: 'Soy de aquí.', de: 'Ich bin von hier.' }],
      warn: '`él` mit Akzent = **er**. `el` ohne Akzent = der Artikel: `el libro`.',
    },
  ],
  practice: ex(
    gap('Tú ___ Pablo.', ['eres', 'soy', 'es'], 0, 'Du bist Pablo.'),
    gap('Ella ___ Carmen.', ['es', 'eres', 'soy'], 0, 'Sie ist Carmen.'),
    gap('Él ___ de Madrid.', ['es', 'soy', 'eres'], 0, 'Er ist aus Madrid.'),
    gap('Usted ___ profesor.', ['es', 'eres', 'soy'], 0, 'Sie sind Lehrer.', { why: 'Bei `usted` (Sie) steht `es`.' }),
    translate('Du bist aus Sevilla.', ['Eres de Sevilla.', 'Soy de Sevilla.', 'Es de Sevilla.'], 0),
    translate('Sie ist Lehrerin.', ['Ella es profesora.', 'Él es profesora.', 'Ella eres profesora.'], 0),
    meaning('¿Eres de aquí?', ['Bist du von hier?', 'Bin ich von hier?', 'Ist sie von hier?'], 0),
    meaning('Él es Javier y ella es Lucía.', ['Er ist Javier und sie ist Lucía.', 'Ich bin Javier und du bist Lucía.', 'Er ist Lucía und sie ist Javier.'], 0),
    order('¿Eres de Madrid?', 'Bist du aus Madrid?'),
    err('Tú es Pablo.', 1, 'eres', 'Du bist Pablo.', 'Mit `tú` (du) steht `eres`.'),
    err('Ella eres Carmen.', 1, 'es', 'Sie ist Carmen.', 'Mit `ella` (sie) steht `es`.'),
    typeIn('Wie heißt das auf Spanisch? Tippe das Wort.', ['él'], { de: 'er', why: '**er** heißt `él` – mit Akzent. Ohne Akzent ist `el` der Artikel.' }),
    tf('Ella es profesora.', true, { em: '👩‍🏫' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Javier', es: 'Hola, ¿eres Lucía?' },
          { who: 'Lucía', es: 'Sí, soy Lucía. ¿Y tú?' },
          { who: 'Javier', es: 'Soy Javier. Soy de aquí, de Madrid.' },
        ],
      },
      [{ q: 'Woher ist Javier?', opts: ['aus Madrid', 'aus Sevilla', 'aus Berlin'], a: 0 }],
    ),
    gap('Yo ___ Anna.', ['soy', 'eres', 'es'], 0, 'Ich bin Anna.'),
    pick('Welches Wort bedeutet **er**?', ['él', 'el', 'ella'], 0, { why: '`él` mit Akzent = er. `el` ist der Artikel.' }),
  ),
  test: ex(
    gap('¿___ de Alemania?', ['Eres', 'Soy', 'Es'], 0, 'Bist du aus Deutschland?'),
    translate('Er ist Lehrer.', ['Él es profesor.', 'El es profesor.', 'Él eres profesor.'], 0, { why: '**er** = `él` mit Akzent.' }),
    compare(['Tú eres Carmen.', 'Tú es Carmen.'], 0),
    tf('Él es de aquí.', true, { de: 'Er ist von hier.' }),
    situation('Du sprichst eine fremde ältere Frau an und fragst höflich, ob sie Frau García ist.', ['¿Usted es la señora García?', '¿Eres la señora García?', '¿Ella es la señora García?'], 0),
  ),
  summary: [
    '`soy` = ich bin, `eres` = du bist, `es` = er / sie ist, Sie sind',
    '`él` = er, `ella` = sie, `usted` = Sie',
    '`él` mit Akzent = er – `el` ohne Akzent = der Artikel',
    '`aquí` = hier: `Soy de aquí.`',
  ],
});

// ---------------------------------------------------------------------------
const lesen = lesson({
  id: 'e-lesen',
  title: 'Kurze Texte verstehen',
  goal: 'Du liest kurze spanische Texte und verstehst sie – mit `y`, `pero`, `o`, `también` und `no`.',
  intro: [
    'Super! Du kennst schon viele Wörter und deine ersten Sätze.',
    'In dieser Lektion liest du kurze Texte. In jedem Text stehen nur Wörter, die du kennst. Lies langsam.',
  ],
  words: [
    adv('tambien', 'también', 'auch', { aus: 'tam-BJEN', cat: 'konj' }),
    other('pero', 'pero', 'aber', { aus: 'PE-ro', cat: 'konj', note: '`pero` (aber) hat ein **r**, `perro` (Hund) hat **rr**. Lies genau!' }),
    other('o', 'o', 'oder', { aus: 'O', cat: 'konj' }),
  ],
  reuse: ['y', 'muy', 'soy', 'eres'],
  skills: [{ id: 'e-lesen', title: 'Kurze Texte verstehen', type: 'reading' }],
  explain: [
    {
      title: 'Wörter, die Sätze verbinden',
      text: ['Mit kleinen Wörtern verbindest du Wörter und Sätze:'],
      pairs: [
        { de: 'und', es: 'y' },
        { de: 'aber', es: 'pero' },
        { de: 'oder', es: 'o' },
        { de: 'auch', es: 'también' },
      ],
      examples: [
        { es: 'La casa es grande y bonita.', de: 'Das Haus ist groß und schön.' },
        { es: 'El coche es nuevo, pero es caro.', de: 'Das Auto ist neu, aber es ist teuer.' },
        { es: '¿Café o leche?', de: 'Kaffee oder Milch?' },
        { es: 'Yo también soy de Madrid.', de: 'Ich bin auch aus Madrid.' },
      ],
    },
    {
      title: '`no` vor dem Verb: nicht',
      text: ['`no` heißt nicht nur **nein**. Vor dem Verb heißt es **nicht**:'],
      examples: [
        { es: 'No soy de Madrid.', de: 'Ich bin nicht aus Madrid.' },
        { es: 'El vino no es caro.', de: 'Der Wein ist nicht teuer.' },
      ],
      tip: 'Im Deutschen steht **nicht** hinter dem Verb. Im Spanischen steht `no` **vor** dem Verb.',
    },
    {
      title: 'So liest du einen Text',
      text: [
        '1. Lies den Text einmal ganz. Du musst nicht jedes Wort sofort verstehen.',
        '2. Such die Wörter, die du kennst: Menschen, Dinge, Farben …',
        '3. Lies dann die Frage und such die Antwort im Text.',
      ],
      tip: 'Spanisch liest man fast so, wie man es schreibt. Lies ruhig halblaut mit.',
    },
  ],
  practice: ex(
    read({ title: 'Anna', text: ['Hola, soy Anna.', 'Soy de Alemania, de Berlín.', 'Soy profesora.'] }, [
      { q: 'Woher kommt Anna?', opts: ['aus Berlin', 'aus Madrid', 'aus Sevilla'], a: 0 },
      { q: 'Was ist Anna von Beruf?', opts: ['Lehrerin', 'Studentin', 'Ärztin'], a: 0 },
    ]),
    read({ title: 'In der Küche', text: ['Es una cocina grande.', 'La mesa es blanca.', 'El pan es bueno y el café también.'] }, [
      { q: 'Wie ist die Küche?', opts: ['groß', 'klein', 'neu'], a: 0 },
      { q: 'Welche Farbe hat der Tisch?', opts: ['weiß', 'schwarz', 'rot'], a: 0 },
    ]),
    read(
      {
        title: 'Familie López',
        text: ['Es la familia López.', 'El padre es Javier. Es profesor.', 'La madre es Carmen. Ella también es profesora.', 'La hija es Lucía. Es estudiante.'],
      },
      [
        { q: 'Was ist Carmen von Beruf?', opts: ['Lehrerin', 'Studentin', 'Verkäuferin'], a: 0 },
        { q: 'Wer ist Lucía?', opts: ['die Tochter', 'die Mutter', 'die Oma'], a: 0 },
      ],
    ),
    meaning('Yo también soy de Madrid.', ['Ich bin auch aus Madrid.', 'Ich bin nicht aus Madrid.', 'Du bist auch aus Madrid.'], 0),
    meaning('¿Café o leche?', ['Kaffee oder Milch?', 'Kaffee und Milch?', 'Kaffee, aber keine Milch?'], 0),
    gap('El coche es nuevo, ___ es caro.', ['pero', 'o', 'también'], 0, 'Das Auto ist neu, aber es ist teuer.'),
    gap('¿Agua ___ vino?', ['o', 'pero', 'también'], 0, 'Wasser oder Wein?'),
    order('No soy de Madrid.', 'Ich bin nicht aus Madrid.'),
    tf('El vino no es caro.', true, { de: 'Der Wein ist nicht teuer.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: 'Hola, Anna. ¿Eres de Madrid?' },
          { who: 'Anna', es: 'No, no soy de Madrid. Soy de Alemania.' },
          { who: 'Pablo', es: '¡Yo también soy de Alemania!' },
        ],
      },
      [
        { q: 'Woher kommt Pablo?', opts: ['auch aus Deutschland', 'aus Madrid', 'aus Sevilla'], a: 0 },
        { q: 'Ist Anna aus Madrid?', opts: ['Nein, aus Deutschland.', 'Ja.', 'Nein, aus Sevilla.'], a: 0 },
      ],
    ),
    gap('Soy de Berlín y Carmen ___ es de Berlín.', ['también', 'pero', 'o'], 0, 'Ich bin aus Berlin und Carmen ist auch aus Berlin.'),
  ),
  test: ex(
    read({ title: 'Eine Nachricht', text: ['¡Hola, Javier!', 'El piso es bonito y grande, pero es caro.', 'Hasta mañana, Lucía'] }, [
      { q: 'Wie ist die Wohnung?', opts: ['schön und groß, aber teuer', 'klein und billig', 'neu, aber nicht schön'], a: 0 },
      { q: 'Wer hat die Nachricht geschrieben?', opts: ['Lucía', 'Javier', 'Carmen'], a: 0 },
    ]),
    meaning('La casa es grande, pero no es bonita.', ['Das Haus ist groß, aber nicht schön.', 'Das Haus ist groß und schön.', 'Das Haus ist nicht groß, aber schön.'], 0),
    compare(['No soy de Madrid.', 'Soy no de Madrid.'], 0, { why: '`no` steht vor dem Verb: `No soy …`' }),
    tf('Él también es estudiante.', true, { de: 'Er ist auch Student.' }),
  ),
  summary: ['`y` = und, `pero` = aber, `o` = oder, `también` = auch', '`no` vor dem Verb = nicht: `No soy de Madrid.`', 'Beim Lesen: Such zuerst die Wörter, die du kennst.'],
});

export const CH4: ChapterDef = {
  id: 'e4',
  title: 'Erste Sätze',
  description: 'Du bildest und verstehst erste Sätze: Was ist das? Wer bin ich? Wer bist du?',
  topics: [
    { id: 'e4-1', title: 'Was ist das?', lessons: [esUn] },
    { id: 'e4-2', title: 'Ich, du, er, sie', lessons: [soy, eres] },
    { id: 'e4-3', title: 'Kurze Texte verstehen', lessons: [lesen] },
  ],
};
