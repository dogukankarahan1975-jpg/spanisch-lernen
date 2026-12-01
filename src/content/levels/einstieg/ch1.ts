// Einstieg – Kapitel 1: Spanisch kennenlernen (Was ist ein Wort? Bekannte Wörter, Alphabet)
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { ex, match, meaning, noun, order, other, phrase, pick, read, situation, tf } from '../../helpers';

/** Antwortoptionen auf Deutsch (z. B. Aussprachehilfen wie [O-la] oder Erklärungen). */
const DE = { lang: 'de' as const };

// ---------------------------------------------------------------------------
const wort = lesson({
  id: 'e-wort',
  title: 'Was ist ein Wort?',
  goal: 'Du siehst, dass jedes spanische Wort eine Bedeutung hat, und lernst deine ersten 6 Wörter.',
  intro: [
    'Willkommen! In dieser ersten Lektion fangen wir ganz einfach an.',
    'Jede Sprache hat Wörter. Auf Deutsch sagst du **Hallo**, auf Spanisch `hola`. Beide Wörter bedeuten dasselbe.',
    'Heute lernst du 6 kurze spanische Wörter. Vielleicht kennst du einige schon aus dem Urlaub.',
  ],
  words: [
    other('hola', 'hola', 'hallo', {
      aus: 'O-la',
      em: '👋',
      cat: 'gruss',
      note: 'Das **h** spricht man im Spanischen nie. `hola` klingt also wie [O-la].',
    }),
    other('si', 'sí', 'ja', { aus: 'SI', em: '✅', cat: 'antwort', note: '`sí` (ja) schreibt man mit Akzent auf dem **i**.' }),
    other('no', 'no', 'nein', { aus: 'NO', em: '❌', cat: 'antwort' }),
    other('gracias', 'gracias', 'danke', { aus: 'GRA-thjas', em: '🙏', cat: 'hoeflich' }),
    phrase('por-favor', 'por favor', 'bitte (wenn du um etwas bittest)', { aus: 'por fa-BOR', cat: 'hoeflich' }),
    other('adios', 'adiós', 'tschüss / auf Wiedersehen', { aus: 'a-DJOS', cat: 'gruss' }),
  ],
  skills: [{ id: 'e-wort', title: 'Die Bedeutung spanischer Wörter finden', type: 'vocab' }],
  explain: [
    {
      title: 'Was ist ein Wort?',
      text: [
        'Wenn wir sprechen und schreiben, benutzen wir Wörter. Jedes Wort hat eine **Bedeutung**.',
        'Zum Beispiel ist **Hallo** ein Wort. Wir sagen es, wenn wir jemanden treffen.',
        'Auch das Spanische hat Wörter. Das deutsche **Hallo** heißt auf Spanisch `hola`.',
      ],
      pairs: [
        { de: 'Hallo', es: 'hola' },
        { de: 'ja', es: 'sí' },
        { de: 'nein', es: 'no' },
        { de: 'danke', es: 'gracias' },
      ],
    },
    {
      title: 'Ein Wort, eine Bedeutung',
      text: [
        'Wenn du ein spanisches Wort siehst, frag dich: **Was bedeutet es auf Deutsch?**',
        'Wenn du die Wörter kennst, verstehst du schon kurze Sätze:',
      ],
      examples: [
        { es: 'Sí, gracias.', de: 'Ja, danke.' },
        { es: 'No, gracias.', de: 'Nein, danke.' },
        { es: 'Sí, por favor.', de: 'Ja, bitte.' },
      ],
    },
    {
      title: 'Die Schrift in eckigen Klammern',
      text: [
        'Bei den Wörtern siehst du in eckigen Klammern eine Schrift, zum Beispiel: `gracias` [GRA-thjas].',
        'Das ist die **Aussprachehilfe**: So spricht man das Wort ungefähr aus – mit deutschen Buchstaben. Die Bindestriche trennen die Silben. Die Silbe in **Großbuchstaben** wird betont.',
        'Mit dem Knopf **Anhören** kannst du dir das Wort vorlesen lassen. Das ist freiwillig.',
      ],
      tip: 'Du musst die Aussprachehilfe nicht auswendig lernen. Sie hilft dir nur beim Lesen. Alle Zeichen erklärt die Hilfe.',
    },
    {
      title: 'Ausrufe beginnen mit ¡',
      text: [
        'Im Spanischen steht ein Ausrufezeichen am Ende **und** am Anfang – am Anfang steht es auf dem Kopf: `¡Hola!`',
        'Bei Fragen ist es genauso: Am Anfang steht ein umgedrehtes Fragezeichen `¿`. Das lernst du bald.',
      ],
      examples: [
        { es: '¡Hola!', de: 'Hallo!' },
        { es: '¡Gracias!', de: 'Danke!' },
        { es: '¡Adiós!', de: 'Tschüss!' },
      ],
    },
    {
      title: '`por favor` heißt „bitte“',
      text: [
        'Wenn du um etwas bittest, sagst du `por favor`.',
        'Das deutsche **bitte** hat aber noch eine zweite Bedeutung: als Antwort auf **danke**. Dafür gibt es im Spanischen andere Wörter. Du lernst sie bald.',
      ],
      warn: '`gracias` und `por favor` werden leicht verwechselt: `gracias` = **danke**, `por favor` = **bitte** (wenn du um etwas bittest).',
    },
  ],
  practice: ex(
    situation('Du triffst eine Freundin. Was sagst du?', ['¡Hola!', '¡Adiós!', '¡No!'], 0),
    situation('Deine Freundin geht nach Hause. Was sagst du?', ['¡Adiós!', '¡Hola!', '¡Gracias!'], 0),
    situation('Jemand gibt dir ein Glas Wasser. Du möchtest danken.', ['¡Gracias!', '¡Por favor!', '¡No!'], 0),
    situation('Jemand fragt dich etwas. Du möchtest „ja“ sagen.', ['Sí.', 'No.', 'Adiós.'], 0),
    situation('Du möchtest „nein“ sagen. Was sagst du?', ['No.', 'Sí.', 'Hola.'], 0),
    situation('Du möchtest etwas haben und fragst höflich. Welches Wort brauchst du?', ['por favor', 'adiós', 'no'], 0),
    meaning('Sí, gracias.', ['Ja, danke.', 'Nein, danke.', 'Ja, bitte.'], 0),
    meaning('No, gracias.', ['Nein, danke.', 'Ja, danke.', 'Tschüss!'], 0),
    meaning('Sí, por favor.', ['Ja, bitte.', 'Nein, bitte.', 'Ja, danke.'], 0),
    order('Sí, gracias.', 'Ja, danke.'),
    order('No, gracias.', 'Nein, danke.'),
    tf('¡Gracias!', true, { de: 'Danke!' }),
    tf('¡Adiós!', false, { de: 'Hallo!' }, { why: '`adiós` = tschüss. **Hallo** heißt `hola`.' }),
  ),
  review: ex(
    read({ dialog: [{ who: 'Lucía', es: '¡Hola!' }, { who: 'Anna', es: '¡Hola, Lucía!' }] }, [{ q: 'Was sagen Lucía und Anna?', opts: ['Hallo!', 'Tschüss!', 'Danke!'], a: 0 }]),
    read({ dialog: [{ who: 'Anna', es: '¡Gracias!' }, { who: 'Pablo', es: '¡Adiós, Anna!' }] }, [
      { q: 'Was sagt Pablo?', opts: ['Tschüss, Anna!', 'Hallo, Anna!', 'Danke, Anna!'], a: 0 },
    ]),
    situation('Deine Nachbarin hält dir die Tür auf. Bedanke dich.', ['¡Gracias!', '¡Adiós!', '¡Sí!'], 0),
  ),
  test: ex(
    situation('Jemand will dir helfen, aber du brauchst keine Hilfe. Was sagst du höflich?', ['No, gracias.', 'Sí, por favor.', '¡Adiós!'], 0),
    situation('Jemand will dir helfen, und du möchtest Hilfe. Was sagst du?', ['Sí, por favor.', 'No, gracias.', '¡Hola!'], 0),
    meaning('¡Adiós!', ['Tschüss!', 'Hallo!', 'Bitte!'], 0),
    tf('¡Hola!', true, { de: 'Hallo!' }),
    tf('Por favor.', false, { de: 'Danke.' }, { why: '**Danke** heißt `gracias`. `por favor` = bitte.' }),
    pick('Welches Wort bedeutet „ja“?', ['sí', 'no', 'hola'], 0),
  ),
  summary: [
    'Jedes Wort hat eine Bedeutung.',
    '`hola` = hallo, `adiós` = tschüss',
    '`sí` = ja, `no` = nein',
    '`gracias` = danke, `por favor` = bitte',
    'Ausrufe beginnen mit `¡`: `¡Hola!`',
  ],
});

// ---------------------------------------------------------------------------
const bekannt = lesson({
  id: 'e-bekannt',
  title: 'Wörter, die du schon kennst',
  goal: 'Du entdeckst spanische Wörter, die du schon verstehst, und lernst das kleine Wort davor kennen.',
  intro: [
    'Gute Nachricht: Viele spanische Wörter kennst du schon! Sie klingen fast wie im Deutschen.',
    'In dieser Lektion lernst du 8 solche Wörter. Achte beim Lesen auf die kleinen Unterschiede.',
  ],
  words: [
    noun('hotel', 'el', 'hotel', 'Hotel', { aus: 'o-TEL', em: '🏨', cat: 'ort', note: 'Das **h** spricht man nicht: [o-TEL]. Betont wird die letzte Silbe.' }),
    noun('taxi', 'el', 'taxi', 'Taxi', { aus: 'TAK-si', em: '🚕', cat: 'verkehr' }),
    noun('chocolate', 'el', 'chocolate', 'Schokolade', {
      aus: 'tscho-ko-LA-te',
      em: '🍫',
      cat: 'essen',
      note: 'Im Spanischen ist das Wort männlich: `el chocolate`. Das **e** am Ende spricht man deutlich.',
    }),
    noun('musica', 'la', 'música', 'Musik', { aus: 'MU-si-ka', em: '🎵', cat: 'freizeit' }),
    noun('cafe', 'el', 'café', 'Kaffee', { aus: 'ka-FE', em: '☕', cat: 'trinken' }),
    noun('tomate', 'el', 'tomate', 'Tomate', { aus: 'to-MA-te', em: '🍅', cat: 'essen', note: '`el tomate` ist männlich – anders als im Deutschen (**die** Tomate).' }),
    noun('telefono', 'el', 'teléfono', 'Telefon', { aus: 'te-LE-fo-no', em: '☎️', cat: 'ding' }),
    noun('restaurante', 'el', 'restaurante', 'Restaurant', { aus: 'rres-tau-RAN-te', em: '🍽️', cat: 'ort' }),
  ],
  reuse: ['gracias', 'por-favor', 'hola'],
  skills: [{ id: 'e-bekannt', title: 'Bekannte Wörter erkennen', type: 'vocab' }],
  explain: [
    {
      title: 'Diese Wörter kennst du schon!',
      text: ['Viele spanische Wörter sind mit deutschen Wörtern verwandt. Du erkennst sie sofort:'],
      pairs: [
        { de: 'das Hotel', es: 'el hotel' },
        { de: 'das Taxi', es: 'el taxi' },
        { de: 'die Musik', es: 'la música' },
        { de: 'das Telefon', es: 'el teléfono' },
      ],
    },
    {
      title: 'Kleine Unterschiede beim Lesen',
      text: [
        'Manche Wörter schreibt oder spricht man etwas anders:',
        '`hotel` [o-TEL]: Das **h** spricht man nicht. Betont wird die letzte Silbe.',
        '`chocolate` [tscho-ko-LA-te]: **ch** klingt wie **tsch** in „Deutsch“.',
        '`restaurante` [rres-tau-RAN-te]: Das **r** am Wortanfang rollt man kräftig.',
      ],
    },
    {
      title: 'Der kleine Strich: der Akzent',
      text: [
        'In `café`, `música` und `teléfono` steht ein kleiner Strich auf einem Vokal. Das ist der **Akzent**.',
        'Er zeigt dir, welche Silbe du betonst: `café` [ka-FE], `música` [MU-si-ka], `teléfono` [te-LE-fo-no].',
      ],
      tip: 'Den Akzent schreibt man immer mit. Er gehört zum Wort.',
    },
    {
      title: 'Das kleine Wort davor: el und la',
      text: [
        'Vor den Wörtern steht ein kleines Wort: `el` oder `la`. Das ist der **Artikel** – so wie **der**, **die** oder **das** im Deutschen.',
        'Im Spanischen gibt es nur zwei: `el` und `la`. In der App ist `el` blau und `la` rot.',
      ],
      tip: 'Das Geschlecht ist oft anders als im Deutschen: `el tomate` – **die** Tomate. Genau lernst du das später.',
    },
  ],
  practice: ex(
    pick('Wie liest man `hotel`?', ['[o-TEL]', '[HO-tel]', '[o-tel-LE]'], 0, { ...DE, why: 'Das **h** spricht man im Spanischen nie. Betont wird die letzte Silbe: [o-TEL].' }),
    pick('Wie liest man `chocolate`?', ['[tscho-ko-LA-te]', '[scho-ko-LA-de]', '[cho-ko-LAT]'], 0, DE),
    pick('Welches Wort hat einen Akzent?', ['café', 'taxi', 'hotel'], 0),
    pick('Wie schreibt man das Wort richtig?', ['`música`', '`musica`', '`musíca`'], 0, { ...DE, why: 'Betont wird die erste Silbe [MU-si-ka]. Deshalb steht der Akzent auf dem **u**: `música`.' }),
    pick('Was ist `la` in `la música`?', ['der Artikel (wie „die“)', 'ein Ausrufezeichen', 'ein Name'], 0, DE),
    match('Ordne zu.', [
      ['el hotel', 'Hotel'],
      ['el taxi', 'Taxi'],
      ['la música', 'Musik'],
      ['el café', 'Kaffee'],
    ]),
    situation('Du bist müde und möchtest etwas Warmes trinken. Was bestellst du?', ['Café, por favor.', 'Taxi, por favor.', 'Hotel, por favor.'], 0),
    situation('Du stehst an der Straße und musst schnell weg. Was rufst du?', ['¡Taxi!', '¡Música!', '¡Café!'], 0),
    meaning('Café, por favor.', ['Einen Kaffee, bitte.', 'Ein Taxi, bitte.', 'Danke für den Kaffee.'], 0),
    order('Café, por favor.', 'Einen Kaffee, bitte.'),
    tf('el café', true, { em: '☕' }),
    tf('el taxi', false, { em: '🏨' }, { why: '🏨 = `el hotel`. `el taxi` = 🚕.' }),
  ),
  review: ex(
    pick('Welches Wort bedeutet „danke“?', ['gracias', 'hola', 'sí'], 0),
    situation('Im Restaurant: Du möchtest Schokolade bestellen.', ['Chocolate, por favor.', 'Tomate, por favor.', 'Teléfono, por favor.'], 0),
    tf('el tomate', true, { em: '🍅' }),
  ),
  test: ex(
    pick('Wie heißt **die Tomate** auf Spanisch?', ['el tomate', 'la tomate'], 0, { why: 'Im Spanischen ist `tomate` männlich: `el tomate`.' }),
    pick('Wie liest man `teléfono`?', ['[te-LE-fo-no]', '[te-le-FO-no]', '[TE-le-fon]'], 0, DE),
    meaning('¡Taxi, por favor!', ['Ein Taxi, bitte!', 'Danke, Taxi!', 'Tschüss, Taxi!'], 0),
    tf('el restaurante', true, { em: '🍽️' }),
    pick('Welche Artikel gibt es im Spanischen?', ['`el` und `la`', '**der**, **die** und **das**', '`el`, `la` und **das**'], 0, DE),
  ),
  summary: [
    'Viele spanische Wörter kennst du schon: `el hotel`, `el taxi`, `la música`, `el café` …',
    'Das **h** spricht man nie: `hotel` [o-TEL].',
    'Der Akzent zeigt die betonte Silbe: `café`, `música`, `teléfono`.',
    'Vor Nomen steht `el` oder `la` – der Artikel.',
  ],
});

// ---------------------------------------------------------------------------
const alphabet = lesson({
  id: 'e-alphabet',
  title: 'Das spanische Alphabet',
  goal: 'Du lernst das spanische Alphabet kennen und liest Wörter, die man fast wie im Deutschen ausspricht.',
  intro: [
    'Spanisch schreibt man mit denselben Buchstaben wie Deutsch – plus einem: dem **ñ**.',
    'In dieser Lektion schauen wir uns das Alphabet an und lesen Wörter, die du sofort richtig aussprichst.',
  ],
  words: [
    noun('mama', 'la', 'mamá', 'Mama', {
      aus: 'ma-MA',
      em: '👩‍👧',
      cat: 'familie',
      syn: 'mutter',
      note: 'Betont wird die letzte Silbe: [ma-MA]. Im Deutschen ist es umgekehrt.',
    }),
    noun('papa', 'el', 'papá', 'Papa', { aus: 'pa-PA', em: '👨‍👦', cat: 'familie', syn: 'vater' }),
    noun('luna', 'la', 'luna', 'Mond', { aus: 'LU-na', em: '🌙', cat: 'natur', note: '`la luna` ist weiblich – im Deutschen heißt es **der** Mond.' }),
    noun('sol', 'el', 'sol', 'Sonne', { aus: 'SOL', em: '☀️', cat: 'natur', note: '`el sol` ist männlich – im Deutschen heißt es **die** Sonne.' }),
    noun('sopa', 'la', 'sopa', 'Suppe', { aus: 'SO-pa', em: '🍲', cat: 'essen' }),
    noun('limon', 'el', 'limón', 'Zitrone', { aus: 'li-MON', em: '🍋', cat: 'essen' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'e-alphabet', title: 'Das spanische Alphabet und vertraute Buchstaben', type: 'letters' }],
  explain: [
    {
      title: 'Das spanische Alphabet',
      text: [
        'Das spanische Alphabet hat 27 Buchstaben:',
        '**A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z**',
        'Neu ist nur das **ñ** – ein n mit einer kleinen Welle. Es klingt wie **nj**. Dazu kommen die Akzente auf den Vokalen: **á é í ó ú**.',
      ],
      tip: 'Die deutschen Buchstaben **ä, ö** und **ß** gibt es im Spanischen nicht. Ein **ü** gibt es nur ganz selten.',
    },
    {
      title: 'Buchstaben wie im Deutschen',
      text: [
        'Diese Buchstaben liest du fast wie im Deutschen:',
        '**a, e, i, o, u, d, f, k, l, m, n, p, t**',
        'Mit ihnen liest du viele Wörter sofort richtig:',
      ],
      examples: [
        { es: 'la luna', de: 'der Mond', aus: 'la LU-na' },
        { es: 'la sopa', de: 'die Suppe', aus: 'la SO-pa' },
        { es: 'el limón', de: 'die Zitrone', aus: 'el li-MON' },
      ],
    },
    {
      title: 'Buchstabe für Buchstabe',
      text: [
        'Lies ein neues Wort langsam, Buchstabe für Buchstabe: **s – o – p – a** → `sopa`.',
        'Spanisch liest man fast immer so, wie man es schreibt. Ein paar Buchstaben klingen anders als im Deutschen – die lernst du in den nächsten Lektionen.',
      ],
    },
    {
      title: 'Der Akzent zeigt die Betonung',
      text: [
        '`mamá` und `papá` haben einen Akzent auf dem letzten **a**. Deshalb betont man die letzte Silbe: [ma-MA], [pa-PA].',
        'Im Deutschen sagt man **Ma**ma – im Spanischen ma**má**.',
      ],
      warn: 'Ein Akzent kann die Bedeutung ändern! Ohne Akzent ist **papa** ein anderes Wort: der Papst. Lass den Akzent beim Schreiben also nicht weg.',
    },
  ],
  practice: ex(
    pick('Welcher Buchstabe ist im spanischen Alphabet, aber nicht im deutschen?', ['ñ', 'ß', 'ä'], 0, DE),
    pick('Welchen Buchstaben gibt es im Spanischen nicht?', ['ß', 'ñ', 'z'], 0, DE),
    pick('Welchen Buchstaben gibt es im Spanischen nicht?', ['ö', 'k', 'w'], 0, DE),
    pick('Wie liest man `luna`?', ['[LU-na]', '[lu-NA]', '[LJU-na]'], 0, DE),
    pick('Wie liest man `mamá`?', ['[ma-MA]', '[MA-ma]', '[MA-mo]'], 0, { ...DE, why: 'Der Akzent auf dem letzten **a** zeigt: Die letzte Silbe wird betont.' }),
    pick('Aus wie vielen Buchstaben besteht `sopa`?', ['4', '3', '5'], 0, DE),
    pick('Mit welchem Buchstaben beginnt `limón`?', ['L', 'M', 'N'], 0, DE),
    pick('Was siehst du am Himmel, wenn es dunkel ist?', ['la luna', 'el sol', 'la sopa'], 0),
    pick('Was isst du heiß aus einem Teller?', ['la sopa', 'el limón', 'la luna'], 0),
    tf('el sol', true, { em: '☀️' }),
  ),
  review: ex(
    pick('Welches Wort hat einen Akzent?', ['papá', 'sopa', 'luna'], 0),
    tf('la luna', false, { em: '☀️' }, { why: '☀️ = `el sol`. `la luna` = 🌙.' }),
    pick('Welches Wort bedeutet „Musik“?', ['música', 'mamá', 'limón'], 0),
  ),
  test: ex(
    pick('Welcher Buchstabe ist neu im spanischen Alphabet?', ['ñ', 'a', 'm'], 0, DE),
    pick('Wie liest man `limón`?', ['[li-MON]', '[LI-mon]', '[lai-MON]'], 0, DE),
    pick('Wo betont man `papá`?', ['auf der letzten Silbe', 'auf der ersten Silbe'], 0, DE),
    tf('la sopa', true, { em: '🍲' }),
    pick('Was ist gelb und sauer?', ['el limón', 'el sol', 'la sopa'], 0),
  ),
  summary: [
    'Das spanische Alphabet hat 27 Buchstaben – neu ist das **ñ**.',
    '**a, e, i, o, u, d, f, k, l, m, n, p, t** liest du fast wie im Deutschen.',
    'Der Akzent zeigt die betonte Silbe: `mamá` [ma-MA], `limón` [li-MON].',
    'Neue Wörter: `mamá`, `papá`, `la luna`, `el sol`, `la sopa`, `el limón`',
  ],
});

export const CH1: ChapterDef = {
  id: 'e1',
  title: 'Spanisch kennenlernen',
  description: 'Was ist ein Wort? Wörter, die du schon kennst, und das spanische Alphabet.',
  topics: [
    { id: 'e1-1', title: 'Wörter und ihre Bedeutung', lessons: [wort, bekannt] },
    { id: 'e1-2', title: 'Das Alphabet', lessons: [alphabet] },
  ],
};
