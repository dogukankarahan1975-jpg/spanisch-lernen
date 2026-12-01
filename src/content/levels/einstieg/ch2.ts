// Einstieg – Kapitel „Erste Wörter“: Grüßen, Menschen, Familie, Zuhause, Essen, Farben, Zahlen bis 100.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adj, adv, compare, ex, gap, match, meaning, noun, num, order, other, phrase, pick, pron, read, situation, spell, tf } from '../../helpers';

/** Antwortoptionen auf Deutsch (Aussprachehilfen, Ziffern oder Erklärungen). */
const DE = { lang: 'de' as const };

// ---------------------------------------------------------------------------
const gruesse = lesson({
  id: 'e-gruesse',
  title: 'Buenos días – grüßen zu jeder Tageszeit',
  goal: 'Du lernst, wie man am Morgen, am Nachmittag und am Abend grüßt und wie man sich verabschiedet.',
  intro: [
    'Mit `hola` kannst du immer grüßen. Höflicher sind die Grüße für die Tageszeit.',
    'Spanien hat dabei eine Besonderheit: Der Nachmittag beginnt erst nach dem Mittagessen – und das ist spät!',
  ],
  words: [
    phrase('buenos-dias', 'buenos días', 'guten Morgen / guten Tag (vormittags)', { aus: 'BWE-nos DI-as', em: '🌅', cat: 'gruss' }),
    phrase('buenas-tardes', 'buenas tardes', 'guten Tag (nachmittags)', {
      aus: 'BWE-nas TAR-des',
      em: '🌇',
      cat: 'gruss',
      note: 'In Spanien isst man spät zu Mittag. `buenas tardes` sagt man nach dem Mittagessen (etwa ab 14 Uhr), bis es dunkel wird.',
    }),
    phrase('buenas-noches', 'buenas noches', 'guten Abend / gute Nacht', { aus: 'BWE-nas NO-tsches', em: '🌃', cat: 'gruss' }),
    phrase('hasta-luego', 'hasta luego', 'bis später / bis dann', {
      aus: 'AS-ta LWE-go',
      cat: 'abschied',
      note: '`hasta luego` hört man in Spanien sehr oft – auch, wenn man sich erst viel später wiedersieht.',
    }),
    phrase('hasta-manana', 'hasta mañana', 'bis morgen', { aus: 'AS-ta ma-NJA-na', cat: 'abschied' }),
  ],
  reuse: ['hola', 'adios', 'gracias'],
  skills: [{ id: 'e-gruesse', title: 'Zu jeder Tageszeit grüßen', type: 'communication' }],
  explain: [
    {
      title: 'Grüßen zu jeder Tageszeit',
      text: ['Im Spanischen gibt es drei Grüße für die Tageszeiten. Achte darauf, wann man sie sagt:'],
      table: {
        head: ['Spanisch', 'Deutsch', 'Wann?'],
        rows: [
          ['buenos días', 'guten Morgen / guten Tag', 'bis zum Mittagessen'],
          ['buenas tardes', 'guten Tag', 'nach dem Mittagessen, bis es dunkel wird'],
          ['buenas noches', 'guten Abend / gute Nacht', 'wenn es dunkel ist'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'Kommen und gehen',
      text: [
        '`buenas noches` sagt man beim Kommen **und** beim Gehen – es heißt **guten Abend** und **gute Nacht**.',
        'Wenn du gehst, sagst du außerdem:',
      ],
      pairs: [
        { de: 'tschüss / auf Wiedersehen', es: 'adiós' },
        { de: 'bis später', es: 'hasta luego' },
        { de: 'bis morgen', es: 'hasta mañana' },
      ],
    },
    {
      title: 'Locker oder höflich?',
      text: [
        '`hola` ist locker – wie **hallo**. Mit `buenos días` bist du immer höflich, auch beim Arzt oder im Amt.',
        'Viele Spanier sagen beides zusammen:',
      ],
      examples: [
        { es: '¡Hola, buenos días!', de: 'Hallo, guten Morgen!' },
        { es: '¡Buenas noches, Carmen!', de: 'Guten Abend, Carmen!' },
        { es: '¡Adiós, hasta mañana!', de: 'Tschüss, bis morgen!' },
      ],
    },
    {
      title: '`buenos` und `buenas`',
      text: ['Achte auf das Ende: `buenos días`, aber `buenas tardes` und `buenas noches`. Warum, lernst du später.'],
      warn: '`buenos noches` ist falsch. Richtig: `buenas noches`.',
    },
  ],
  practice: ex(
    situation('Es ist 9 Uhr morgens. Du kommst ins Büro. Was sagst du?', ['¡Buenos días!', '¡Buenas noches!', '¡Hasta mañana!'], 0),
    situation('Es ist 17 Uhr. Du gehst in einen Laden. Was sagst du?', ['¡Buenas tardes!', '¡Buenos días!', '¡Buenas noches!'], 0),
    situation('Es ist 22 Uhr. Du gehst ins Bett. Was sagst du deiner Familie?', ['¡Buenas noches!', '¡Buenas tardes!', '¡Hola!'], 0),
    situation('Du gehst nach Hause und siehst deine Kollegin morgen wieder. Was sagst du?', ['¡Hasta mañana!', '¡Buenos días!', '¡Hola!'], 0),
    situation('Du gehst kurz weg und kommst bald wieder. Was sagst du?', ['¡Hasta luego!', '¡Buenas noches!', '¡Gracias!'], 0),
    meaning('¡Hasta mañana!', ['Bis morgen!', 'Guten Morgen!', 'Bis später!'], 0),
    meaning('¡Hola, buenos días!', ['Hallo, guten Morgen!', 'Hallo, gute Nacht!', 'Tschüss, bis morgen!'], 0),
    gap('Buenas ___.', ['noches', 'días', 'luego'], 0, 'Guten Abend.'),
    gap('Buenos ___.', ['días', 'noches', 'tardes'], 0, 'Guten Morgen.'),
    gap('Hasta ___.', ['luego', 'días', 'tardes'], 0, 'Bis später.'),
    order('Hola, buenos días.', 'Hallo, guten Morgen.'),
    compare(['Buenas noches.', 'Buenos noches.'], 0, { why: 'Es heißt `buenas noches` – mit **-as**.' }),
  ),
  review: ex(
    read({ dialog: [{ who: 'Javier', es: '¡Buenos días, Carmen!' }, { who: 'Carmen', es: '¡Hola, Javier! Buenos días.' }] }, [
      { q: 'Wann treffen sich Javier und Carmen?', opts: ['am Vormittag', 'am Abend', 'in der Nacht'], a: 0 },
    ]),
    situation('Du verabschiedest dich am Abend von Freunden.', ['¡Buenas noches!', '¡Buenos días!', '¡Hola!'], 0),
    pick('Welches Wort bedeutet „tschüss“?', ['adiós', 'hola', 'gracias'], 0),
  ),
  test: ex(
    situation('Es ist 15 Uhr. Du rufst im Hotel an. Was sagst du zuerst?', ['¡Buenas tardes!', '¡Buenas noches!', '¡Hasta luego!'], 0),
    meaning('¡Hasta luego!', ['Bis später!', 'Bis morgen!', 'Gute Nacht!'], 0),
    compare(['Buenas tardes.', 'Buenos tardes.'], 0),
    tf('¡Buenas noches!', true, { de: 'Gute Nacht!' }),
    read({ dialog: [{ who: 'Lucía', es: 'Buenas noches, mamá.' }, { who: 'Mamá', es: 'Buenas noches, Lucía. ¡Hasta mañana!' }] }, [
      { q: 'Was macht Lucía jetzt wohl?', opts: ['Sie geht schlafen.', 'Sie frühstückt.', 'Sie geht zur Arbeit.'], a: 0 },
    ]),
  ),
  summary: [
    '`buenos días` = guten Morgen / guten Tag (bis zum Mittagessen)',
    '`buenas tardes` = guten Tag (nachmittags)',
    '`buenas noches` = guten Abend / gute Nacht',
    '`hasta luego` = bis später, `hasta mañana` = bis morgen',
  ],
});

// ---------------------------------------------------------------------------
const queTal = lesson({
  id: 'e-que-tal',
  title: '¿Qué tal? – Wie geht’s?',
  goal: 'Du fragst, wie es jemandem geht, antwortest und fragst zurück – locker mit `tú` oder höflich mit `usted`.',
  intro: [
    'Nach dem Grüßen fragt man in Spanien fast immer: **Wie geht’s?**',
    'In dieser Lektion lernst du die Frage, die Antworten und den Unterschied zwischen **du** und **Sie**.',
  ],
  words: [
    phrase('que-tal', '¿qué tal?', 'wie geht’s?', {
      aus: 'ke TAL',
      cat: 'frage',
      note: '`¿qué tal?` ist eine feste Wendung. Man hört sie ständig – oft gleich nach `hola`.',
    }),
    adv('bien', 'bien', 'gut (mir geht es gut)', { aus: 'BJEN', em: '👍', cat: 'befinden' }),
    adv('muy', 'muy', 'sehr', { aus: 'MUI', cat: 'grad' }),
    adv('mal', 'mal', 'schlecht', { aus: 'MAL', em: '👎', cat: 'befinden' }),
    other('y', 'y', 'und', { aus: 'I', cat: 'konj', note: '`y` allein spricht man wie ein kurzes **i**.' }),
    pron('tu', 'tú', 'du', { aus: 'TU', cat: 'person', note: '`tú` mit Akzent heißt **du**.' }),
    pron('usted', 'usted', 'Sie (höflich, eine Person)', {
      aus: 'us-TED',
      cat: 'person',
      note: '`usted` ist die höfliche Form – wie **Sie** im Deutschen.',
    }),
  ],
  reuse: ['hola', 'gracias', 'buenos-dias'],
  skills: [{ id: 'e-que-tal', title: 'Fragen und sagen, wie es geht', type: 'communication' }],
  explain: [
    {
      title: '¿Qué tal? – Wie geht’s?',
      text: ['So fragst du, wie es jemandem geht: `¿Qué tal?`', 'Die Antworten:'],
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['Muy bien.', 'Sehr gut.'],
          ['Bien.', 'Gut.'],
          ['Mal.', 'Schlecht.'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'Fragen mit ¿ … ?',
      text: [
        'Spanische Fragen haben **zwei** Fragezeichen: eins auf dem Kopf am Anfang und eins am Ende: `¿Qué tal?`',
        'So weißt du schon beim Lesen: Jetzt kommt eine Frage.',
      ],
      examples: [
        { es: '¿Qué tal?', de: 'Wie geht’s?' },
        { es: '¿Y tú?', de: 'Und du?' },
      ],
    },
    {
      title: 'Zurückfragen: ¿Y tú? ¿Y usted?',
      text: [
        'Höflich ist es, zurückzufragen. Zu Freunden sagst du `¿Y tú?` (und du?), zu Fremden oder älteren Menschen `¿Y usted?` (und Sie?).',
      ],
      examples: [
        { es: 'Muy bien, gracias. ¿Y tú?', de: 'Sehr gut, danke. Und du?' },
        { es: 'Bien, gracias. ¿Y usted?', de: 'Gut, danke. Und Sie?' },
      ],
      tip: 'In Spanien duzt man schnell – oft auch Kollegen und Nachbarn. `usted` sagt man zu älteren Menschen und auf Ämtern.',
    },
    {
      title: '`tú` mit Akzent',
      text: ['**du** heißt `tú` – mit Akzent. Ohne Akzent ist es ein anderes Wort (**dein**). Schreib den Akzent also mit.'],
    },
  ],
  practice: ex(
    situation('Du triffst einen Freund. Du möchtest fragen, wie es ihm geht.', ['¿Qué tal?', '¡Adiós!', '¡Gracias!'], 0),
    situation('Dir geht es sehr gut. Was antwortest du?', ['Muy bien, gracias.', 'Mal, gracias.', 'Hasta luego.'], 0),
    situation('Dir geht es nicht gut. Was antwortest du?', ['Mal.', 'Muy bien.', 'Bien, gracias.'], 0),
    situation('Du sprichst mit deiner Freundin Lucía. Du möchtest zurückfragen.', ['¿Y tú?', '¿Y usted?', '¡Hasta luego!'], 0),
    situation('Du sprichst mit einem älteren Herrn, den du nicht kennst. Du möchtest höflich zurückfragen.', ['¿Y usted?', '¿Y tú?', '¡Hola!'], 0),
    meaning('¿Qué tal?', ['Wie geht’s?', 'Wie heißt du?', 'Woher kommst du?'], 0),
    meaning('Muy bien, gracias. ¿Y tú?', ['Sehr gut, danke. Und du?', 'Gut, danke. Und Sie?', 'Schlecht, danke. Und du?'], 0),
    gap('Muy ___, gracias.', ['bien', 'mal', 'tú'], 0, 'Sehr gut, danke.'),
    gap('Bien, gracias. ¿Y ___?', ['tú', 'muy', 'mal'], 0, 'Gut, danke. Und du?'),
    order('Muy bien, gracias.', 'Sehr gut, danke.'),
    order('¿Y tú?', 'Und du?'),
    tf('Mal.', false, { de: 'Gut.' }, { why: '`mal` = schlecht. **Gut** heißt `bien`.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: '¡Hola, Lucía! ¿Qué tal?' },
          { who: 'Lucía', es: 'Muy bien, gracias. ¿Y tú?' },
          { who: 'Pablo', es: 'Bien, gracias.' },
        ],
      },
      [
        { q: 'Wie geht es Lucía?', opts: ['sehr gut', 'schlecht', 'gut'], a: 0 },
        { q: 'Wie geht es Pablo?', opts: ['gut', 'sehr gut', 'schlecht'], a: 0 },
      ],
    ),
    situation('Es ist Abend. Du verabschiedest dich.', ['¡Buenas noches!', '¡Buenos días!', '¿Qué tal?'], 0),
  ),
  test: ex(
    situation('Eine ältere Nachbarin fragt dich, wie es dir geht. Dir geht es gut. Du fragst höflich zurück.', ['Bien, gracias. ¿Y usted?', 'Bien, gracias. ¿Y tú?', 'Mal. ¡Adiós!'], 0),
    meaning('¿Y usted?', ['Und Sie?', 'Und du?', 'Wie geht es?'], 0),
    compare(['¿Qué tal?', 'Qué tal?'], 0, { why: 'Eine spanische Frage beginnt mit `¿`.' }),
    tf('Muy bien.', true, { de: 'Sehr gut.' }),
    gap('¿Qué ___?', ['tal', 'bien', 'muy'], 0, 'Wie geht’s?'),
  ),
  summary: [
    '`¿Qué tal?` = Wie geht’s?',
    '`muy bien` = sehr gut, `bien` = gut, `mal` = schlecht',
    '`¿Y tú?` = Und du? (locker) – `¿Y usted?` = Und Sie? (höflich)',
    'Fragen beginnen mit `¿` und enden mit `?`.',
  ],
});

// ---------------------------------------------------------------------------
const perdon = lesson({
  id: 'e-perdon',
  title: 'Perdón, no entiendo',
  goal: 'Du entschuldigst dich, sagst, dass du etwas nicht verstehst, und bittest, langsamer zu sprechen.',
  intro: [
    'Am Anfang verstehst du nicht alles. Das ist ganz normal!',
    'Mit ein paar kurzen Sätzen kommst du trotzdem gut durch jedes Gespräch.',
  ],
  words: [
    other('perdon', 'perdón', 'Entschuldigung', { aus: 'per-DON', em: '🙇', cat: 'hoeflich' }),
    phrase('lo-siento', 'lo siento', 'es tut mir leid', { aus: 'lo SJEN-to', em: '😔', cat: 'hoeflich' }),
    phrase('no-entiendo', 'no entiendo', 'ich verstehe nicht', { aus: 'no en-TJEN-do', em: '🤷', cat: 'verstehen' }),
    other('como', '¿cómo?', 'wie bitte?', {
      aus: 'KO-mo',
      cat: 'verstehen',
      note: 'Wenn du etwas nicht verstanden hast, fragst du kurz: `¿Cómo?`',
    }),
    phrase('mas-despacio', 'más despacio', 'langsamer', { aus: 'mas des-PA-thjo', em: '🐢', cat: 'verstehen' }),
    phrase('de-nada', 'de nada', 'gern geschehen / bitte (als Antwort auf danke)', {
      aus: 'de NA-da',
      cat: 'hoeflich',
      note: 'Das deutsche **bitte** hat zwei Bedeutungen. Wenn du um etwas bittest: `por favor`. Als Antwort auf `gracias`: `de nada`.',
    }),
    phrase('muchas-gracias', 'muchas gracias', 'vielen Dank', { aus: 'MU-tschas GRA-thjas', cat: 'hoeflich' }),
  ],
  reuse: ['gracias', 'por-favor', 'que-tal'],
  skills: [{ id: 'e-perdon', title: 'Sich entschuldigen und sagen, dass man etwas nicht versteht', type: 'communication' }],
  explain: [
    {
      title: 'Entschuldigung!',
      text: [
        '`perdón` sagst du, wenn du jemanden anrempelst oder ansprechen möchtest – wie **Entschuldigung**.',
        '`lo siento` ist stärker: **Es tut mir leid.**',
      ],
      examples: [
        { es: '¡Perdón!', de: 'Entschuldigung!' },
        { es: 'Lo siento, no.', de: 'Es tut mir leid, nein.' },
      ],
    },
    {
      title: 'Wenn du etwas nicht verstehst',
      text: ['Diese Sätze helfen dir, wenn du etwas nicht verstehst:'],
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['Perdón, no entiendo.', 'Entschuldigung, ich verstehe nicht.'],
          ['¿Cómo?', 'Wie bitte?'],
          ['Más despacio, por favor.', 'Langsamer, bitte.'],
        ],
        esCols: [0],
      },
      tip: 'Mit `más despacio, por favor` bittest du jemanden, langsamer zu sprechen. Die meisten Menschen helfen dir dann gern.',
    },
    {
      title: 'Danke und bitte',
      text: ['Auf `gracias` antwortest du mit `de nada` – **gern geschehen**.', 'Noch freundlicher als `gracias` ist `muchas gracias` – **vielen Dank**.'],
      examples: [{ es: '– Muchas gracias. – De nada.', de: '– Vielen Dank. – Gern geschehen.' }],
      warn: 'Auf `gracias` antwortet man nicht mit `por favor`. Richtig ist `de nada`.',
    },
  ],
  practice: ex(
    situation('Du stößt im Bus aus Versehen jemanden an. Was sagst du?', ['¡Perdón!', '¡De nada!', '¡Hasta luego!'], 0),
    situation('Jemand spricht sehr schnell. Was sagst du?', ['Más despacio, por favor.', 'Muchas gracias.', 'Buenas noches.'], 0),
    situation('Du hast etwas nicht verstanden. Was sagst du?', ['No entiendo.', 'Lo siento.', 'De nada.'], 0),
    situation('Jemand bedankt sich bei dir. Was antwortest du?', ['De nada.', 'Por favor.', 'Perdón.'], 0, { why: 'Auf `gracias` antwortet man mit `de nada` (gern geschehen).' }),
    situation('Du kommst zu spät zu einem Termin. Was sagst du?', ['Lo siento.', 'De nada.', 'Muy bien.'], 0),
    situation('Du hast nur ein Wort nicht verstanden und fragst kurz nach.', ['¿Cómo?', '¿Qué tal?', '¿Y tú?'], 0),
    meaning('Perdón, no entiendo.', ['Entschuldigung, ich verstehe nicht.', 'Es tut mir leid, ich weiß es nicht.', 'Entschuldigung, wie geht es?'], 0),
    meaning('Más despacio, por favor.', ['Langsamer, bitte.', 'Noch einmal, bitte.', 'Lauter, bitte.'], 0),
    gap('Muchas ___.', ['gracias', 'nada', 'perdón'], 0, 'Vielen Dank.'),
    gap('No ___.', ['entiendo', 'gracias', 'tal'], 0, 'Ich verstehe nicht.'),
    order('Más despacio, por favor.', 'Langsamer, bitte.'),
    tf('De nada.', true, { de: 'Gern geschehen.' }),
  ),
  review: ex(
    read({ dialog: [{ who: 'Anna', es: '¡Muchas gracias!' }, { who: 'Javier', es: 'De nada, Anna.' }] }, [
      { q: 'Was antwortet Javier?', opts: ['Gern geschehen.', 'Es tut mir leid.', 'Bis morgen.'], a: 0 },
    ]),
    situation('Du möchtest wissen, wie es deinem Freund geht.', ['¿Qué tal?', '¿Cómo?', 'Lo siento.'], 0),
    tf('Lo siento.', true, { de: 'Es tut mir leid.' }),
  ),
  test: ex(
    situation('Im Laden: Die Verkäuferin spricht zu schnell. Du bittest höflich:', ['Perdón, más despacio, por favor.', 'Muchas gracias, adiós.', 'De nada, ¿y usted?'], 0),
    meaning('No entiendo.', ['Ich verstehe nicht.', 'Ich weiß nicht.', 'Ich kann nicht.'], 0),
    compare(['– Gracias. – De nada.', '– Gracias. – Por favor.'], 0, { why: 'Auf `gracias` antwortet man mit `de nada`.' }),
    tf('¡Perdón!', true, { de: 'Entschuldigung!' }),
    tf('Muchas gracias.', false, { de: 'Gern geschehen.' }, { why: '`muchas gracias` = vielen Dank. **Gern geschehen** heißt `de nada`.' }),
    read({ dialog: [{ who: 'Pablo', es: '¿Qué tal?' }, { who: 'Anna', es: '¿Cómo? Más despacio, por favor.' }] }, [
      { q: 'Was möchte Anna?', opts: ['Pablo soll langsamer sprechen.', 'Pablo soll gehen.', 'Pablo soll danke sagen.'], a: 0 },
    ]),
  ),
  summary: [
    '`perdón` = Entschuldigung, `lo siento` = es tut mir leid',
    '`no entiendo` = ich verstehe nicht, `¿cómo?` = wie bitte?',
    '`más despacio, por favor` = langsamer, bitte',
    '`muchas gracias` = vielen Dank – `de nada` = gern geschehen',
  ],
});

// ---------------------------------------------------------------------------
const menschen = lesson({
  id: 'e-menschen',
  title: 'Menschen',
  goal: 'Du lernst Wörter für Menschen und siehst, wie aus der Form für Männer die Form für Frauen wird.',
  intro: [
    'Mann, Frau, Freund, Lehrerin: Diese Wörter brauchst du jeden Tag.',
    'Dabei lernst du eine wichtige Regel: Viele Wörter für Frauen enden auf **-a**.',
  ],
  words: [
    noun('hombre', 'el', 'hombre', 'Mann', { aus: 'OM-bre', em: '👨', cat: 'mensch' }),
    noun('mujer', 'la', 'mujer', 'Frau', { aus: 'mu-CHER', em: '👩', cat: 'mensch' }),
    noun('senor', 'el', 'señor', 'Herr', { aus: 'se-NJOR', em: '🤵', cat: 'anrede' }),
    noun('senora', 'la', 'señora', 'Frau (Anrede) / Dame', { aus: 'se-NJO-ra', cat: 'anrede' }),
    noun('amigo', 'el', 'amigo', 'Freund', { aus: 'a-MI-go', cat: 'mensch' }),
    noun('amiga', 'la', 'amiga', 'Freundin', { aus: 'a-MI-ga', cat: 'mensch' }),
    noun('profesor', 'el', 'profesor', 'Lehrer', { aus: 'pro-fe-SOR', em: '👨‍🏫', cat: 'beruf' }),
    noun('profesora', 'la', 'profesora', 'Lehrerin', { aus: 'pro-fe-SO-ra', em: '👩‍🏫', cat: 'beruf' }),
  ],
  reuse: ['nino', 'nina'],
  skills: [{ id: 'e-menschen', title: 'Menschen benennen', type: 'vocab' }],
  explain: [
    {
      title: 'Menschen',
      text: ['So nennst du Menschen auf Spanisch:'],
      pairs: [
        { de: 'der Mann', es: 'el hombre' },
        { de: 'die Frau', es: 'la mujer' },
        { de: 'der Freund', es: 'el amigo' },
        { de: 'die Freundin', es: 'la amiga' },
      ],
      tip: 'In `hombre` spricht man das **h** nicht: [OM-bre]. In `mujer` klingt das **j** wie **ch** in „Bach“: [mu-CHER].',
    },
    {
      title: 'Für Frauen: -a',
      text: ['Bei vielen Wörtern für Menschen gibt es eine Form für Männer und eine für Frauen. Die Form für Frauen endet meist auf **-a**:'],
      table: {
        head: ['Mann', 'Frau', 'Deutsch'],
        rows: [
          ['el amigo', 'la amiga', 'Freund / Freundin'],
          ['el profesor', 'la profesora', 'Lehrer / Lehrerin'],
          ['el señor', 'la señora', 'Herr / Frau'],
          ['el niño', 'la niña', 'Junge / Mädchen'],
        ],
        esCols: [0, 1],
      },
      tip: 'Im Deutschen hängst du **-in** an: Lehrer → Lehrer**in**. Im Spanischen wird aus **-o** ein **-a**, und an **-or** hängst du ein **-a** an.',
    },
    {
      title: '`señor` und `señora`: Herr und Frau',
      text: ['Mit `señor` und `señora` sprichst du Menschen höflich an – wie **Herr** und **Frau**:'],
      examples: [
        { es: 'Buenos días, señor García.', de: 'Guten Morgen, Herr García.' },
        { es: 'Buenas tardes, señora López.', de: 'Guten Tag, Frau López.' },
      ],
      warn: 'Vor dem Namen schreibt man `señor` und `señora` klein – anders als **Herr** und **Frau** im Deutschen.',
    },
  ],
  practice: ex(
    pick('Wie heißt **die Lehrerin** auf Spanisch?', ['la profesora', 'el profesor', 'la amiga'], 0),
    pick('Wie heißt **der Freund** auf Spanisch?', ['el amigo', 'la amiga', 'el hombre'], 0),
    pick('Wie liest man `mujer`?', ['[mu-CHER]', '[mu-JER]', '[MU-jer]'], 0, DE),
    pick('Wie liest man `hombre`?', ['[OM-bre]', '[HOM-bre]', '[om-BRE]'], 0, DE),
    situation('Du begrüßt am Vormittag Herrn García.', ['Buenos días, señor García.', 'Buenos días, señora García.', 'Hola, amigo García.'], 0),
    situation('Du begrüßt am Nachmittag Frau López.', ['Buenas tardes, señora López.', 'Buenas tardes, señor López.', 'Buenas noches, señora López.'], 0),
    gap('el profesor – la ___', ['profesora', 'profesor', 'amiga'], 0, 'der Lehrer – die Lehrerin'),
    gap('el amigo – la ___', ['amiga', 'amigo', 'mujer'], 0, 'der Freund – die Freundin'),
    match('Ordne zu.', [
      ['el hombre', 'Mann'],
      ['la mujer', 'Frau'],
      ['el amigo', 'Freund'],
      ['la profesora', 'Lehrerin'],
    ]),
    tf('la mujer', true, { em: '👩' }),
    tf('el hombre', false, { em: '👩' }, { why: '👩 = `la mujer`. `el hombre` = 👨.' }),
  ),
  review: ex(
    situation('Es ist 21 Uhr. Du triffst deine Freundin Carmen.', ['¡Hola, Carmen! ¿Qué tal?', '¡Buenos días, señora Carmen!', '¡Adiós, Carmen!'], 0),
    pick('Was ist ein Mädchen?', ['la niña', 'el niño', 'el hombre'], 0),
    tf('la amiga', true, { de: 'die Freundin' }),
  ),
  test: ex(
    pick('Wie heißt **der Lehrer** auf Spanisch?', ['el profesor', 'la profesora', 'el señor'], 0),
    situation('Du sprichst einen fremden älteren Mann höflich an.', ['Perdón, señor.', 'Hola, amigo.', '¿Y tú?'], 0),
    gap('el niño – la ___', ['niña', 'niño', 'mujer'], 0, 'der Junge – das Mädchen'),
    tf('el profesor', true, { em: '👨‍🏫' }),
    pick('Wie liest man `señora`?', ['[se-NJO-ra]', '[se-NO-ra]', '[SE-njo-ra]'], 0, DE),
  ),
  summary: [
    '`el hombre` = Mann, `la mujer` = Frau',
    '`el amigo` / `la amiga` = Freund / Freundin',
    '`el profesor` / `la profesora` = Lehrer / Lehrerin',
    '`señor` / `señora` = Herr / Frau (vor dem Namen klein geschrieben)',
  ],
});

// ---------------------------------------------------------------------------
const familie = lesson({
  id: 'e-familie',
  title: 'Die Familie',
  goal: 'Du lernst die wichtigsten Wörter für die Familie – und was `los padres` bedeutet.',
  intro: ['Die Familie ist in Spanien sehr wichtig. Am Sonntag isst man oft mit der ganzen Familie.', 'In dieser Lektion lernst du 9 Wörter für Familienmitglieder.'],
  words: [
    noun('familia', 'la', 'familia', 'Familie', { aus: 'fa-MI-lja', em: '👨‍👩‍👧', cat: 'familie' }),
    noun('madre', 'la', 'madre', 'Mutter', { aus: 'MA-dre', cat: 'familie', syn: 'mutter' }),
    noun('padre', 'el', 'padre', 'Vater', { aus: 'PA-dre', cat: 'familie', syn: 'vater' }),
    noun('hermano', 'el', 'hermano', 'Bruder', { aus: 'er-MA-no', cat: 'familie' }),
    noun('hermana', 'la', 'hermana', 'Schwester', { aus: 'er-MA-na', cat: 'familie' }),
    noun('hijo', 'el', 'hijo', 'Sohn', { aus: 'I-cho', cat: 'familie' }),
    noun('hija', 'la', 'hija', 'Tochter', { aus: 'I-cha', cat: 'familie' }),
    noun('abuelo', 'el', 'abuelo', 'Großvater / Opa', { aus: 'a-BWE-lo', em: '👴', cat: 'familie' }),
    noun('abuela', 'la', 'abuela', 'Großmutter / Oma', { aus: 'a-BWE-la', em: '👵', cat: 'familie' }),
  ],
  reuse: ['mama', 'papa'],
  known: ['los', 'padres', 'hermanos', 'hijos'],
  skills: [{ id: 'e-familie', title: 'Die Familie benennen', type: 'vocab' }],
  explain: [
    {
      title: 'Meine Familie',
      text: ['Das sind die wichtigsten Wörter für die Familie:'],
      pairs: [
        { de: 'die Mutter', es: 'la madre' },
        { de: 'der Vater', es: 'el padre' },
        { de: 'der Bruder', es: 'el hermano' },
        { de: 'die Schwester', es: 'la hermana' },
      ],
    },
    {
      title: 'Wieder: -o und -a',
      text: ['Auch hier hilft dir die Endung: **-o** für Männer, **-a** für Frauen.'],
      table: {
        head: ['männlich', 'weiblich', 'Deutsch'],
        rows: [
          ['el hermano', 'la hermana', 'Bruder / Schwester'],
          ['el hijo', 'la hija', 'Sohn / Tochter'],
          ['el abuelo', 'la abuela', 'Opa / Oma'],
        ],
        esCols: [0, 1],
      },
      tip: 'Lies genau: `hijo` [I-cho] – das **h** ist stumm, und **j** klingt wie **ch** in „Bach“.',
    },
    {
      title: '`mamá` oder `madre`?',
      text: [
        '`mamá` und `papá` sagen Kinder und die Familie – wie **Mama** und **Papa**.',
        '`madre` und `padre` sind die neutralen Wörter – wie **Mutter** und **Vater**.',
      ],
    },
    {
      title: 'Die Eltern: `los padres`',
      text: [
        'Die Eltern heißen `los padres` – wörtlich „die Väter“. `los` ist der Artikel für mehrere.',
        'Genauso: `los hermanos` = die Geschwister (Brüder und Schwestern), `los hijos` = die Kinder (Söhne und Töchter).',
      ],
      warn: '`los padres` heißt fast immer **die Eltern**, nicht „die Väter“.',
    },
  ],
  practice: ex(
    pick('Wie heißt **die Schwester** auf Spanisch?', ['la hermana', 'el hermano', 'la hija'], 0),
    pick('Wie heißt **der Sohn** auf Spanisch?', ['el hijo', 'la hija', 'el padre'], 0),
    pick('Wie liest man `hijo`?', ['[I-cho]', '[HI-jo]', '[I-jo]'], 0, { ...DE, why: 'Das **h** ist stumm, und **j** klingt wie **ch** in „Bach“.' }),
    pick('Wie liest man `abuela`?', ['[a-BWE-la]', '[a-bu-E-la]', '[A-bu-la]'], 0, DE),
    pick('Wer ist die Mutter deiner Mutter?', ['la abuela', 'la hermana', 'la hija'], 0),
    pick('Was bedeutet `los padres`?', ['die Eltern', 'die Väter', 'die Brüder'], 0, DE),
    gap('el abuelo – la ___', ['abuela', 'abuelo', 'madre'], 0, 'der Opa – die Oma'),
    gap('el hijo – la ___', ['hija', 'hijo', 'hermana'], 0, 'der Sohn – die Tochter'),
    match('Ordne zu.', [
      ['la madre', 'Mutter'],
      ['el padre', 'Vater'],
      ['el hermano', 'Bruder'],
      ['la hija', 'Tochter'],
    ]),
    tf('el abuelo', true, { em: '👴' }),
    tf('la abuela', false, { em: '👴' }, { why: '👴 = `el abuelo` (Opa). `la abuela` = 👵.' }),
  ),
  review: ex(
    pick('Wie heißt **die Lehrerin** auf Spanisch?', ['la profesora', 'la amiga', 'la mujer'], 0),
    read({ title: 'Familia García', text: ['La madre: Carmen.', 'El padre: Javier.', 'La hija: Lucía.', 'El hijo: Pablo.'] }, [
      { q: 'Wer ist Pablo?', opts: ['der Sohn', 'der Vater', 'der Opa'], a: 0 },
      { q: 'Wie heißt die Mutter?', opts: ['Carmen', 'Lucía', 'Pablo'], a: 0 },
    ]),
    tf('la familia', true, { em: '👨‍👩‍👧' }),
  ),
  test: ex(
    pick('Wie heißt **der Bruder** auf Spanisch?', ['el hermano', 'la hermana', 'el hijo'], 0),
    pick('Wer ist der Vater deines Vaters?', ['el abuelo', 'el hermano', 'el hijo'], 0),
    gap('el hermano – la ___', ['hermana', 'hermano', 'hija'], 0, 'der Bruder – die Schwester'),
    tf('la madre', true, { de: 'die Mutter' }),
    pick('Wie sagen Kinder zu ihrer Mutter?', ['mamá', 'señora', 'hermana'], 0),
  ),
  summary: [
    '`la madre` / `el padre` = Mutter / Vater – `mamá` / `papá` = Mama / Papa',
    '`el hermano` / `la hermana` = Bruder / Schwester',
    '`el hijo` / `la hija` = Sohn / Tochter',
    '`el abuelo` / `la abuela` = Opa / Oma',
    '`los padres` = die Eltern',
  ],
});

// ---------------------------------------------------------------------------
const zuhause = lesson({
  id: 'e-zuhause',
  title: 'Zuhause',
  goal: 'Du lernst Wörter für die Wohnung und ihre Möbel – und dass viele davon ein anderes Geschlecht haben als im Deutschen.',
  intro: ['Tür, Fenster, Bett, Stuhl: Diese Wörter siehst du jeden Tag.', 'Achte beim Lernen auf den Artikel – er ist oft anders als im Deutschen.'],
  words: [
    noun('piso', 'el', 'piso', 'Wohnung', {
      aus: 'PI-so',
      em: '🏢',
      cat: 'wohnen',
      note: 'In Spanien sagt man `el piso` für die Wohnung. Die meisten Menschen in Spanien wohnen in einem Wohnblock.',
    }),
    noun('puerta', 'la', 'puerta', 'Tür', { aus: 'PWER-ta', em: '🚪', cat: 'wohnen' }),
    noun('ventana', 'la', 'ventana', 'Fenster', { aus: 'ben-TA-na', em: '🪟', cat: 'wohnen' }),
    noun('silla', 'la', 'silla', 'Stuhl', { aus: 'SI-ja', em: '🪑', cat: 'moebel' }),
    noun('cama', 'la', 'cama', 'Bett', { aus: 'KA-ma', em: '🛏️', cat: 'moebel' }),
    noun('bano', 'el', 'baño', 'Bad / Toilette', { aus: 'BA-njo', em: '🛁', cat: 'wohnen' }),
    noun('sofa', 'el', 'sofá', 'Sofa', { aus: 'so-FA', em: '🛋️', cat: 'moebel' }),
  ],
  reuse: ['casa', 'mesa', 'cocina'],
  skills: [{ id: 'e-zuhause', title: 'Dinge in der Wohnung benennen', type: 'vocab' }],
  explain: [
    {
      title: 'In der Wohnung',
      text: ['Diese Wörter brauchst du jeden Tag:'],
      pairs: [
        { de: 'die Wohnung', es: 'el piso' },
        { de: 'die Tür', es: 'la puerta' },
        { de: 'das Fenster', es: 'la ventana' },
        { de: 'das Bett', es: 'la cama' },
      ],
    },
    {
      title: 'Beim Lesen aufpassen',
      text: [
        '`silla` [SI-ja]: **ll** klingt wie **j**.',
        '`baño` [BA-njo]: **ñ** klingt wie **nj**.',
        '`ventana` [ben-TA-na]: **v** klingt wie **b**.',
        '`puerta` [PWER-ta]: **ue** spricht man wie **we** – mehr dazu in den Leseregeln (2).',
      ],
    },
    {
      title: 'Ein anderes Geschlecht als im Deutschen',
      text: ['Viele Wörter haben im Spanischen ein anderes Geschlecht als im Deutschen:'],
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['la silla', 'der Stuhl'],
          ['la cama', 'das Bett'],
          ['la ventana', 'das Fenster'],
          ['el sofá', 'das Sofa'],
        ],
        esCols: [0],
      },
      tip: 'Lerne jedes Wort mit seinem Artikel: `la silla`, nicht nur `silla`.',
    },
  ],
  practice: ex(
    pick('Wo schläfst du?', ['la cama', 'la silla', 'la ventana'], 0),
    pick('Worauf sitzt du am Tisch?', ['la silla', 'la cama', 'el baño'], 0),
    pick('Wo duschst du?', ['el baño', 'la cocina', 'el jardín'], 0),
    pick('Wie liest man `silla`?', ['[SI-ja]', '[SIL-la]', '[si-JA]'], 0, DE),
    pick('Wie liest man `puerta`?', ['[PWER-ta]', '[pu-ER-ta]', '[PUR-ta]'], 0, DE),
    pick('Wie heißt **das Fenster** auf Spanisch?', ['la ventana', 'el ventana', 'la puerta'], 0, { why: 'Im Spanischen ist `ventana` weiblich: `la ventana`.' }),
    match('Ordne zu.', [
      ['la puerta', 'Tür'],
      ['la cama', 'Bett'],
      ['el sofá', 'Sofa'],
      ['el piso', 'Wohnung'],
    ]),
    tf('la silla', true, { em: '🪑' }),
    tf('la cama', false, { em: '🛋️' }, { why: '🛋️ = `el sofá`. `la cama` = 🛏️.' }),
    tf('el piso', true, { de: 'die Wohnung' }),
    spell('cama', 'Bett', '🛏️'),
  ),
  review: ex(
    pick('Wo kochst du?', ['la cocina', 'el baño', 'la playa'], 0),
    pick('Wie heißt **die Tochter** auf Spanisch?', ['la hija', 'el hijo', 'la hermana'], 0),
    tf('la puerta', true, { em: '🚪' }),
  ),
  test: ex(
    pick('Wie heißt **der Stuhl** auf Spanisch?', ['la silla', 'el silla', 'la mesa'], 0),
    pick('Wie liest man `baño`?', ['[BA-njo]', '[BA-no]', '[ba-NJO]'], 0, DE),
    pick('Was öffnest du, wenn frische Luft ins Zimmer soll?', ['la ventana', 'la cama', 'el sofá'], 0),
    tf('la ventana', true, { em: '🪟' }),
    pick('Wie sagt man in Spanien zur Wohnung?', ['el piso', 'la casa', 'el hotel'], 0),
  ),
  summary: [
    '`el piso` = Wohnung, `la casa` = Haus',
    '`la puerta` = Tür, `la ventana` = Fenster',
    '`la silla` = Stuhl, `la mesa` = Tisch, `la cama` = Bett, `el sofá` = Sofa',
    '`el baño` = Bad / Toilette',
  ],
});

// ---------------------------------------------------------------------------
const essen = lesson({
  id: 'e-essen',
  title: 'Essen und Trinken',
  goal: 'Du lernst Wörter für Essen und Getränke und bestellst mit `por favor`.',
  intro: ['Essen ist in Spanien ein großes Thema: Brot gibt es zu jeder Mahlzeit, und die Kartoffel steckt in der berühmten Tortilla.', 'In dieser Lektion lernst du 8 neue Wörter – und wie du einfach bestellst.'],
  words: [
    noun('pan', 'el', 'pan', 'Brot', { aus: 'PAN', em: '🍞', cat: 'essen' }),
    noun('agua', 'el', 'agua', 'Wasser', {
      aus: 'A-gwa',
      em: '💧',
      cat: 'trinken',
      fem: true,
      note: '`agua` ist weiblich, aber in der Einzahl sagt man `el agua`. Warum, lernst du später.',
    }),
    noun('leche', 'la', 'leche', 'Milch', { aus: 'LE-tsche', em: '🥛', cat: 'trinken' }),
    noun('manzana', 'la', 'manzana', 'Apfel', { aus: 'man-THA-na', em: '🍎', cat: 'obst' }),
    noun('huevo', 'el', 'huevo', 'Ei', { aus: 'WE-bo', em: '🥚', cat: 'essen' }),
    noun('patata', 'la', 'patata', 'Kartoffel', { aus: 'pa-TA-ta', em: '🥔', cat: 'essen', note: 'In Spanien sagt man `patata`.' }),
    noun('arroz', 'el', 'arroz', 'Reis', { aus: 'a-RROTH', em: '🍚', cat: 'essen', note: 'Aus Reis macht man die Paella aus Valencia.' }),
    noun('pescado', 'el', 'pescado', 'Fisch (zum Essen)', { aus: 'pes-KA-do', em: '🐟', cat: 'essen' }),
  ],
  reuse: ['queso', 'jamon', 'zumo', 'cafe'],
  skills: [{ id: 'e-essen', title: 'Essen und Getränke benennen', type: 'vocab' }],
  explain: [
    {
      title: 'Essen und Trinken',
      text: ['Das isst und trinkt man jeden Tag:'],
      pairs: [
        { de: 'das Brot', es: 'el pan' },
        { de: 'das Wasser', es: 'el agua' },
        { de: 'die Milch', es: 'la leche' },
        { de: 'der Apfel', es: 'la manzana' },
      ],
    },
    {
      title: 'Lesen: ch, h, z und rr',
      text: [
        '`leche` [LE-tsche]: **ch** = tsch.',
        '`huevo` [WE-bo]: Das **h** ist stumm, **ue** klingt wie **we**.',
        '`manzana` [man-THA-na]: **z** = th.',
        '`arroz` [a-RROTH]: **rr** kräftig gerollt, **z** = th.',
      ],
    },
    {
      title: 'Bestellen',
      text: ['Mit `por favor` bestellst du alles, was du möchtest:'],
      examples: [
        { es: 'Agua, por favor.', de: 'Wasser, bitte.' },
        { es: 'Pan y queso, por favor.', de: 'Brot und Käse, bitte.' },
        { es: 'Leche, por favor.', de: 'Milch, bitte.' },
      ],
      tip: 'Spanier sagen beim Bestellen oft einfach das Wort und `por favor`. Das ist ganz normal.',
    },
    {
      title: '`el agua`',
      text: ['`agua` ist ein besonderes Wort: Es ist weiblich, aber in der Einzahl sagt man `el agua`. Der Grund: Das Wort beginnt mit einem betonten **a**.'],
      warn: 'Merke dir einfach: `el agua` – das Wasser. Mehr dazu lernst du später.',
    },
  ],
  practice: ex(
    situation('Im Restaurant: Du hast Durst und möchtest Wasser.', ['Agua, por favor.', 'Pan, por favor.', 'Arroz, por favor.'], 0),
    situation('Beim Frühstück möchtest du Brot und Käse.', ['Pan y queso, por favor.', 'Agua y vino, por favor.', 'Leche y huevo, por favor.'], 0),
    pick('Was ist weiß und kommt von der Kuh?', ['la leche', 'el agua', 'el arroz'], 0),
    pick('Was legt ein Huhn?', ['el huevo', 'la patata', 'el pan'], 0),
    pick('Wie liest man `leche`?', ['[LE-tsche]', '[LE-che]', '[LE-ke]'], 0, DE),
    pick('Wie liest man `huevo`?', ['[WE-bo]', '[HU-e-wo]', '[HWE-fo]'], 0, DE),
    pick('Wie heißt **das Wasser** auf Spanisch?', ['el agua', 'la leche', 'el vino'], 0),
    meaning('Pan y queso, por favor.', ['Brot und Käse, bitte.', 'Brot und Wein, bitte.', 'Käse und Milch, bitte.'], 0),
    match('Ordne zu.', [
      ['el pan', 'Brot'],
      ['la leche', 'Milch'],
      ['la manzana', 'Apfel'],
      ['el pescado', 'Fisch (zum Essen)'],
    ]),
    tf('la patata', true, { em: '🥔' }),
    tf('el arroz', false, { em: '🥚' }, { why: '🥚 = `el huevo`. `el arroz` = 🍚.' }),
  ),
  review: ex(
    pick('Was trinkst du aus Orangen?', ['el zumo', 'el vino', 'la leche'], 0),
    situation('Du bist fertig mit dem Essen und gehst. Was sagst du dem Kellner?', ['Muchas gracias. ¡Adiós!', 'Más despacio, por favor.', 'Lo siento.'], 0),
    tf('el agua', true, { em: '💧' }),
  ),
  test: ex(
    pick('Was ist rot oder grün und wächst am Baum?', ['la manzana', 'la patata', 'el huevo'], 0),
    situation('Du möchtest Fisch und Reis bestellen.', ['Pescado y arroz, por favor.', 'Pan y agua, por favor.', 'Jamón y queso, por favor.'], 0),
    pick('Welchen Artikel hat `agua` in der Einzahl?', ['el', 'la'], 0, { why: '`agua` ist weiblich, aber in der Einzahl sagt man `el agua`.' }),
    tf('el pan', true, { de: 'das Brot' }),
    pick('Wie liest man `manzana`?', ['[man-THA-na]', '[man-TSA-na]', '[MAN-sa-na]'], 0, DE),
  ),
  summary: [
    '`el pan` = Brot, `el agua` = Wasser, `la leche` = Milch',
    '`la manzana` = Apfel, `el huevo` = Ei, `la patata` = Kartoffel',
    '`el arroz` = Reis, `el pescado` = Fisch (zum Essen)',
    'Bestellen: `Agua, por favor.`',
  ],
});

// ---------------------------------------------------------------------------
const farben = lesson({
  id: 'e-farben',
  title: 'Farben',
  goal: 'Du lernst 7 Farben und siehst: Im Spanischen steht die Farbe hinter dem Nomen.',
  intro: ['Farben sind überall: in der Kleidung, beim Essen, in der Natur.', 'In dieser Lektion lernst du 7 Farben – und siehst deine ersten kleinen Sätze!'],
  words: [
    adj('rojo', 'rojo', 'rot', { aus: 'RRO-cho', sw: '#D32F2F', cat: 'farbe', forms: ['roja'] }),
    adj('azul', 'azul', 'blau', { aus: 'a-THUL', sw: '#1E63C4', cat: 'farbe' }),
    adj('verde', 'verde', 'grün', { aus: 'BER-de', sw: '#2E9D4F', cat: 'farbe' }),
    adj('amarillo', 'amarillo', 'gelb', { aus: 'a-ma-RI-jo', sw: '#F2C21B', cat: 'farbe', forms: ['amarilla'] }),
    adj('blanco', 'blanco', 'weiß', { aus: 'BLAN-ko', sw: '#FFFFFF', cat: 'farbe', forms: ['blanca'] }),
    adj('negro', 'negro', 'schwarz', { aus: 'NE-gro', sw: '#151515', cat: 'farbe', forms: ['negra'] }),
    adj('gris', 'gris', 'grau', { aus: 'GRIS', sw: '#8A8F94', cat: 'farbe' }),
  ],
  known: ['es'],
  gen: { spell: true },
  reuse: ['limon', 'leche', 'rosa', 'perro'],
  skills: [{ id: 'e-farben', title: 'Farben benennen', type: 'vocab' }],
  explain: [
    {
      title: 'Farben',
      text: ['Das sind die wichtigsten Farben:'],
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['rojo', 'rot'],
          ['azul', 'blau'],
          ['verde', 'grün'],
          ['amarillo', 'gelb'],
          ['blanco', 'weiß'],
          ['negro', 'schwarz'],
          ['gris', 'grau'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'Beim Lesen',
      text: [
        '`rojo` [RRO-cho]: **r** am Anfang kräftig, **j** wie in „Bach“.',
        '`azul` [a-THUL]: **z** = th.',
        '`amarillo` [a-ma-RI-jo]: **ll** = j.',
        '`verde` [BER-de]: **v** = b.',
      ],
    },
    {
      title: 'Die Farbe steht hinter dem Wort',
      text: ['Im Spanischen steht die Farbe meistens **hinter** dem Nomen – im Deutschen davor:'],
      examples: [
        { es: 'el perro negro', de: 'der schwarze Hund' },
        { es: 'el vino blanco', de: 'der Weißwein' },
        { es: 'la rosa roja', de: 'die rote Rose' },
      ],
      tip: 'Bei manchen Farben ändert sich das Ende: `el vino blanco`, aber `la casa blanca`. Mehr dazu bei den Adjektiven.',
    },
    {
      title: 'Was für eine Farbe hat es?',
      text: ['Mit `es` sagst du, welche Farbe etwas hat. `es` heißt **ist**:'],
      examples: [
        { es: 'El limón es amarillo.', de: 'Die Zitrone ist gelb.', em: '🍋' },
        { es: 'La leche es blanca.', de: 'Die Milch ist weiß.', em: '🥛' },
        { es: 'El sol es amarillo.', de: 'Die Sonne ist gelb.', em: '☀️' },
      ],
      tip: 'Solche Sätze lernst du später genauer. Jetzt reicht es, wenn du sie verstehst.',
    },
  ],
  practice: ex(
    pick('Welche Farbe hat die Zitrone?', ['amarillo', 'azul', 'negro'], 0),
    pick('Welche Farbe hat der Himmel bei schönem Wetter?', ['azul', 'rojo', 'verde'], 0),
    pick('Welche Farbe hat Gras?', ['verde', 'gris', 'blanco'], 0),
    pick('Wie liest man `rojo`?', ['[RRO-cho]', '[RO-jo]', '[RRO-jo]'], 0, DE),
    pick('Wie liest man `azul`?', ['[a-THUL]', '[A-tsul]', '[a-SUL]'], 0, DE),
    meaning('la rosa roja', ['die rote Rose', 'die weiße Rose', 'die Rose ist rot'], 0),
    meaning('El limón es amarillo.', ['Die Zitrone ist gelb.', 'Die Zitrone ist grün.', 'Der Apfel ist gelb.'], 0),
    gap('La leche es ___.', ['blanca', 'negra', 'roja'], 0, 'Die Milch ist weiß.'),
    match('Ordne die Farben zu.', [
      ['rojo', { sw: '#D32F2F' }],
      ['azul', { sw: '#1E63C4' }],
      ['verde', { sw: '#2E9D4F' }],
      ['amarillo', { sw: '#F2C21B' }],
    ]),
    tf('azul', true, { sw: '#1E63C4' }),
    tf('verde', false, { sw: '#D32F2F' }, { why: 'Das ist `rojo` (rot). `verde` = grün.' }),
  ),
  review: ex(
    meaning('el perro negro', ['der schwarze Hund', 'der graue Hund', 'die schwarze Katze'], 0),
    gap('El sol es ___.', ['amarillo', 'negro', 'azul'], 0, 'Die Sonne ist gelb.'),
    tf('gris', true, { sw: '#8A8F94' }),
  ),
  test: ex(
    pick('Welche Farbe hat die Nacht?', ['negro', 'blanco', 'amarillo'], 0),
    pick('Wie liest man `amarillo`?', ['[a-ma-RI-jo]', '[a-ma-RIL-lo]', '[A-ma-ri-lo]'], 0, DE),
    pick('Wie heißt **der Weißwein** auf Spanisch?', ['el vino blanco', 'el blanco vino', 'el vino negro'], 0, { why: 'Die Farbe steht hinter dem Nomen: `el vino blanco`.' }),
    tf('negro', true, { sw: '#151515' }),
    compare(['la rosa roja', 'la roja rosa'], 0, { why: 'Die Farbe steht hinter dem Nomen: `la rosa roja`.' }),
  ),
  summary: [
    '`rojo` rot · `azul` blau · `verde` grün · `amarillo` gelb',
    '`blanco` weiß · `negro` schwarz · `gris` grau',
    'Die Farbe steht hinter dem Nomen: `la rosa roja`, `el vino blanco`.',
    '`El limón es amarillo.` = Die Zitrone ist gelb.',
  ],
});

// ---------------------------------------------------------------------------
const zahlen05 = lesson({
  id: 'e-zahlen-0-5',
  title: 'Zahlen von 0 bis 5',
  goal: 'Du lernst die Zahlen von 0 bis 5.',
  intro: ['Zahlen brauchst du überall: bei Preisen, Uhrzeiten, Telefon- und Hausnummern.', 'In dieser Lektion lernst du die Zahlen von 0 bis 5.'],
  words: [
    num('cero', 'cero', 'null (0)', { aus: 'THE-ro', em: '0️⃣', cat: 'zahl' }),
    num('uno', 'uno', 'eins (1)', { aus: 'U-no', em: '1️⃣', cat: 'zahl' }),
    num('dos', 'dos', 'zwei (2)', { aus: 'DOS', em: '2️⃣', cat: 'zahl' }),
    num('tres', 'tres', 'drei (3)', { aus: 'TRES', em: '3️⃣', cat: 'zahl' }),
    num('cuatro', 'cuatro', 'vier (4)', { aus: 'KWA-tro', em: '4️⃣', cat: 'zahl' }),
    num('cinco', 'cinco', 'fünf (5)', { aus: 'THIN-ko', em: '5️⃣', cat: 'zahl' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'e-zahlen-0-5', title: 'Von 0 bis 5 zählen', type: 'vocab' }],
  explain: [
    {
      title: 'Die Zahlen von 0 bis 5',
      table: {
        head: ['Ziffer', 'Spanisch', 'Aussprache'],
        rows: [
          ['0', 'cero', 'THE-ro'],
          ['1', 'uno', 'U-no'],
          ['2', 'dos', 'DOS'],
          ['3', 'tres', 'TRES'],
          ['4', 'cuatro', 'KWA-tro'],
          ['5', 'cinco', 'THIN-ko'],
        ],
        esCols: [1],
      },
    },
    {
      title: 'Beim Lesen',
      text: [
        '`cero` [THE-ro] und `cinco` [THIN-ko]: **c** vor e und i = th.',
        '`cuatro` [KWA-tro]: **cu** vor einem Vokal klingt wie **kw**.',
      ],
      tip: 'Das **s** in `dos` und `tres` ist scharf wie in „Bus“ – nie summend wie in „Sonne“.',
    },
  ],
  practice: ex(
    pick('Wie viele? 🍎🍎🍎', ['tres', 'dos', 'cuatro'], 0),
    pick('Wie viele? 🐕🐕', ['dos', 'tres', 'uno'], 0),
    pick('Wie viele? 🥚🥚🥚🥚', ['cuatro', 'cinco', 'tres'], 0),
    pick('Wie viele? ⭐⭐⭐⭐⭐', ['cinco', 'cuatro', 'dos'], 0),
    pick('Welche Zahl ist „null“?', ['cero', 'uno', 'cuatro'], 0),
    pick('Wie liest man `cinco`?', ['[THIN-ko]', '[TSIN-ko]', '[KIN-ko]'], 0, DE),
    pick('Wie liest man `cuatro`?', ['[KWA-tro]', '[ku-A-tro]', '[TSWA-tro]'], 0, DE),
    pick('2 + 1 = ?', ['tres', 'dos', 'cuatro'], 0),
    pick('5 − 1 = ?', ['cuatro', 'cinco', 'tres'], 0),
  ),
  review: ex(
    pick('Telefonnummer: 0 3 5. Wie liest man sie auf Spanisch?', ['cero – tres – cinco', 'cero – dos – cinco', 'uno – tres – cinco'], 0),
    pick('Wie viele? 👶', ['uno', 'dos', 'cero'], 0),
  ),
  test: ex(
    pick('Wie viele Personen? 👨 👩 👧', ['tres', 'dos', 'cuatro'], 0),
    pick('4 − 4 = ?', ['cero', 'uno', 'cuatro'], 0),
    pick('Welche Zahl liest man [U-no]?', ['uno', 'dos', 'tres'], 0),
    pick('1 + 1 = ?', ['dos', 'uno', 'tres'], 0),
    pick('Hausnummer 5. Auf Spanisch:', ['cinco', 'cuatro', 'tres'], 0),
  ),
  summary: ['0 `cero` · 1 `uno` · 2 `dos` · 3 `tres` · 4 `cuatro` · 5 `cinco`'],
});

// ---------------------------------------------------------------------------
const zahlen610 = lesson({
  id: 'e-zahlen-6-10',
  title: 'Zahlen von 6 bis 10',
  goal: 'Du lernst die Zahlen von 6 bis 10. Danach kannst du von 0 bis 10 zählen.',
  intro: ['In der letzten Lektion hast du bis 5 gezählt. Jetzt geht es weiter bis 10.'],
  words: [
    num('seis', 'seis', 'sechs (6)', { aus: 'SEJS', em: '6️⃣', cat: 'zahl' }),
    num('siete', 'siete', 'sieben (7)', { aus: 'SJE-te', em: '7️⃣', cat: 'zahl' }),
    num('ocho', 'ocho', 'acht (8)', { aus: 'O-tscho', em: '8️⃣', cat: 'zahl' }),
    num('nueve', 'nueve', 'neun (9)', { aus: 'NWE-be', em: '9️⃣', cat: 'zahl' }),
    num('diez', 'diez', 'zehn (10)', { aus: 'DJETH', em: '🔟', cat: 'zahl' }),
  ],
  gen: { spell: true },
  reuse: ['cinco', 'cuatro', 'tres'],
  skills: [{ id: 'e-zahlen-6-10', title: 'Von 6 bis 10 zählen', type: 'vocab' }],
  explain: [
    {
      title: 'Die Zahlen von 6 bis 10',
      table: {
        head: ['Ziffer', 'Spanisch', 'Aussprache'],
        rows: [
          ['6', 'seis', 'SEJS'],
          ['7', 'siete', 'SJE-te'],
          ['8', 'ocho', 'O-tscho'],
          ['9', 'nueve', 'NWE-be'],
          ['10', 'diez', 'DJETH'],
        ],
        esCols: [1],
      },
    },
    {
      title: 'Beim Lesen',
      text: [
        '`seis` [SEJS]: **e** und **i** spricht man beide – nicht wie das deutsche „ei“ in „Eis“.',
        '`siete` [SJE-te] und `nueve` [NWE-be]: **ie** = je, **ue** = we.',
        '`ocho` [O-tscho]: **ch** = tsch.',
        '`diez` [DJETH]: **z** = th.',
      ],
      warn: '`seis` klingt nicht wie „Sais“. Sag e und i: [SEJS].',
    },
    {
      title: 'Von 0 bis 10',
      text: ['Jetzt kannst du bis 10 zählen:', '`cero` · `uno` · `dos` · `tres` · `cuatro` · `cinco` · `seis` · `siete` · `ocho` · `nueve` · `diez`'],
    },
  ],
  practice: ex(
    pick('Wie viele? 🍎🍎🍎🍎🍎🍎', ['seis', 'siete', 'cinco'], 0),
    pick('Wie viele Finger hast du an zwei Händen?', ['diez', 'ocho', 'nueve'], 0),
    pick('Wie liest man `seis`?', ['[SEJS]', '[SAIS]', '[SE-is]'], 0, DE),
    pick('Wie liest man `ocho`?', ['[O-tscho]', '[O-cho]', '[O-ko]'], 0, DE),
    pick('Wie liest man `diez`?', ['[DJETH]', '[DITS]', '[DIES]'], 0, DE),
    pick('5 + 2 = ?', ['siete', 'seis', 'ocho'], 0),
    pick('10 − 1 = ?', ['nueve', 'diez', 'ocho'], 0),
    pick('4 + 4 = ?', ['ocho', 'cuatro', 'seis'], 0),
    pick('Welche Zahl kommt nach `siete`?', ['ocho', 'seis', 'nueve'], 0),
  ),
  review: ex(pick('3 + 2 = ?', ['cinco', 'cuatro', 'seis'], 0), pick('Wie viele Tage hat eine Woche?', ['siete', 'seis', 'diez'], 0)),
  test: ex(
    pick('Telefonnummer: 6 9 8. Auf Spanisch:', ['seis – nueve – ocho', 'siete – nueve – ocho', 'seis – diez – ocho'], 0),
    pick('2 × 5 = ?', ['diez', 'nueve', 'siete'], 0),
    pick('Welche Zahl liest man [NWE-be]?', ['nueve', 'diez', 'seis'], 0),
    pick('8 − 2 = ?', ['seis', 'siete', 'cinco'], 0),
    pick('Wie viele? 🌹🌹🌹🌹🌹🌹🌹', ['siete', 'seis', 'ocho'], 0),
  ),
  summary: ['6 `seis` · 7 `siete` · 8 `ocho` · 9 `nueve` · 10 `diez`', '`seis` [SEJS]: e und i spricht man beide.'],
});

// ---------------------------------------------------------------------------
const zahlen1120 = lesson({
  id: 'e-zahlen-11-20',
  title: 'Zahlen von 11 bis 20',
  goal: 'Du lernst die Zahlen von 11 bis 20 – und eine einfache Regel für 16 bis 19.',
  intro: ['Weiter geht’s: Jetzt zählst du bis 20.', 'Die Zahlen bis 15 lernst du einzeln. Ab 16 hilft dir eine Regel.'],
  words: [
    num('once', 'once', 'elf (11)', { aus: 'ON-the', cat: 'zahl' }),
    num('doce', 'doce', 'zwölf (12)', { aus: 'DO-the', cat: 'zahl' }),
    num('trece', 'trece', 'dreizehn (13)', { aus: 'TRE-the', cat: 'zahl' }),
    num('catorce', 'catorce', 'vierzehn (14)', { aus: 'ka-TOR-the', cat: 'zahl' }),
    num('quince', 'quince', 'fünfzehn (15)', { aus: 'KIN-the', cat: 'zahl' }),
    num('dieciseis', 'dieciséis', 'sechzehn (16)', { aus: 'dje-thi-SEJS', cat: 'zahl' }),
    num('diecisiete', 'diecisiete', 'siebzehn (17)', { aus: 'dje-thi-SJE-te', cat: 'zahl' }),
    num('dieciocho', 'dieciocho', 'achtzehn (18)', { aus: 'dje-THJO-tscho', cat: 'zahl' }),
    num('diecinueve', 'diecinueve', 'neunzehn (19)', { aus: 'dje-thi-NWE-be', cat: 'zahl' }),
    num('veinte', 'veinte', 'zwanzig (20)', { aus: 'BEJN-te', cat: 'zahl' }),
  ],
  reuse: ['diez', 'seis', 'ocho'],
  skills: [{ id: 'e-zahlen-11-20', title: 'Von 11 bis 20 zählen', type: 'vocab' }],
  explain: [
    {
      title: '11 bis 15: eigene Wörter',
      text: ['Die Zahlen von 11 bis 15 lernst du einzeln. Sie enden alle auf **-ce** [the]:'],
      table: {
        head: ['Ziffer', 'Spanisch'],
        rows: [
          ['11', 'once'],
          ['12', 'doce'],
          ['13', 'trece'],
          ['14', 'catorce'],
          ['15', 'quince'],
        ],
        esCols: [1],
      },
    },
    {
      title: '16 bis 19: zehn und …',
      text: ['Ab 16 ist es einfach: **dieci-** + Zahl. Wörtlich heißt das „zehn und sechs“:'],
      table: {
        head: ['Ziffer', 'Spanisch', 'wörtlich'],
        rows: [
          ['16', 'dieciséis', 'diez y seis'],
          ['17', 'diecisiete', 'diez y siete'],
          ['18', 'dieciocho', 'diez y ocho'],
          ['19', 'diecinueve', 'diez y nueve'],
        ],
        esCols: [1, 2],
      },
      tip: 'Anders als im Deutschen kommt die Zehn zuerst: dieci-**seis** = „zehn und sechs“. Im Deutschen ist es umgekehrt: **sech**zehn.',
    },
    {
      title: '20: `veinte`',
      text: ['`veinte` [BEJN-te]: **v** = b, **ei** = e und i.'],
      warn: '`dieciséis` hat einen Akzent auf dem letzten **e**. Er zeigt die Betonung: [dje-thi-SEJS].',
    },
  ],
  practice: ex(
    pick('Welche Zahl ist `doce`?', ['12', '2', '20'], 0, DE),
    pick('Welche Zahl ist `quince`?', ['15', '5', '50'], 0, DE),
    pick('Welche Zahl ist `dieciocho`?', ['18', '8', '80'], 0, DE),
    pick('10 + 3 = ?', ['trece', 'tres', 'once'], 0),
    pick('10 + 7 = ?', ['diecisiete', 'siete', 'dieciséis'], 0),
    pick('Wie liest man `once`?', ['[ON-the]', '[ON-se]', '[ONS]'], 0, DE),
    pick('Wie liest man `veinte`?', ['[BEJN-te]', '[WAIN-te]', '[BEN-te]'], 0, DE),
    pick('Wie heißt **14** auf Spanisch?', ['catorce', 'cuatro', 'trece'], 0),
    pick('Wie heißt **19** auf Spanisch?', ['diecinueve', 'nueve', 'dieciocho'], 0),
    pick('Wie heißt **20** auf Spanisch?', ['veinte', 'doce', 'diez'], 0),
  ),
  review: ex(pick('Wie liest man `diez`?', ['[DJETH]', '[DITS]', '[DI-es]'], 0, DE), pick('6 + 6 = ?', ['doce', 'seis', 'dieciséis'], 0)),
  test: ex(
    pick('Telefonnummer: 11 – 15 – 20. Auf Spanisch:', ['once – quince – veinte', 'once – cinco – veinte', 'doce – quince – diez'], 0),
    pick('10 + 6 = ?', ['dieciséis', 'seis', 'dieciocho'], 0),
    pick('Welche Zahl ist `trece`?', ['13', '3', '30'], 0, DE),
    pick('Wie heißt **11** auf Spanisch?', ['once', 'doce', 'uno'], 0),
    pick('20 − 1 = ?', ['diecinueve', 'nueve', 'dieciocho'], 0),
  ),
  summary: [
    '11 `once` · 12 `doce` · 13 `trece` · 14 `catorce` · 15 `quince`',
    '16 bis 19: **dieci-** + Zahl: `dieciséis`, `diecisiete`, `dieciocho`, `diecinueve`',
    '20 `veinte`',
  ],
});

// ---------------------------------------------------------------------------
const zahlen20100 = lesson({
  id: 'e-zahlen-20-100',
  title: 'Zahlen von 20 bis 100',
  goal: 'Du lernst die Zehner bis 100 und bildest jede Zahl bis 100.',
  intro: ['Jetzt kommt das Beste: Mit ein paar Wörtern kannst du jede Zahl bis 100 bilden.', 'Spanisch ist dabei einfacher als Deutsch: Die Zehner kommen zuerst.'],
  words: [
    num('veintiuno', 'veintiuno', 'einundzwanzig (21)', { aus: 'bejn-TJU-no', cat: 'zahl' }),
    num('treinta', 'treinta', 'dreißig (30)', { aus: 'TREJN-ta', cat: 'zahl' }),
    num('cuarenta', 'cuarenta', 'vierzig (40)', { aus: 'kwa-REN-ta', cat: 'zahl' }),
    num('cincuenta', 'cincuenta', 'fünfzig (50)', { aus: 'thin-KWEN-ta', cat: 'zahl' }),
    num('sesenta', 'sesenta', 'sechzig (60)', { aus: 'se-SEN-ta', cat: 'zahl' }),
    num('setenta', 'setenta', 'siebzig (70)', { aus: 'se-TEN-ta', cat: 'zahl' }),
    num('ochenta', 'ochenta', 'achtzig (80)', { aus: 'o-TSCHEN-ta', cat: 'zahl' }),
    num('noventa', 'noventa', 'neunzig (90)', { aus: 'no-BEN-ta', cat: 'zahl' }),
    num('cien', 'cien', 'hundert (100)', { aus: 'THJEN', em: '💯', cat: 'zahl' }),
  ],
  known: ['veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'],
  reuse: ['veinte', 'quince', 'once'],
  skills: [{ id: 'e-zahlen-20-100', title: 'Von 20 bis 100 zählen', type: 'vocab' }],
  explain: [
    {
      title: 'Die Zehner',
      text: ['Ab 30 enden die Zehner auf **-enta** oder **-inta**:'],
      table: {
        head: ['Ziffer', 'Spanisch'],
        rows: [
          ['20', 'veinte'],
          ['30', 'treinta'],
          ['40', 'cuarenta'],
          ['50', 'cincuenta'],
          ['60', 'sesenta'],
          ['70', 'setenta'],
          ['80', 'ochenta'],
          ['90', 'noventa'],
          ['100', 'cien'],
        ],
        esCols: [1],
      },
    },
    {
      title: '21 bis 29: ein Wort',
      text: ['Von 21 bis 29 schreibt man ein Wort: **veinti-** + Zahl.'],
      table: {
        head: ['Ziffer', 'Spanisch'],
        rows: [
          ['21', 'veintiuno'],
          ['22', 'veintidós'],
          ['23', 'veintitrés'],
          ['25', 'veinticinco'],
        ],
        esCols: [1],
      },
    },
    {
      title: 'Ab 31: mit `y`',
      text: ['Ab 31 sagt man: Zehner + `y` (und) + Zahl. Wie im Deutschen – nur in der anderen Reihenfolge:'],
      examples: [
        { es: 'treinta y uno', de: '31 (einunddreißig)' },
        { es: 'cuarenta y cinco', de: '45 (fünfundvierzig)' },
        { es: 'noventa y nueve', de: '99 (neunundneunzig)' },
      ],
      tip: 'Im Deutschen sagst du fünf**und**vierzig, im Spanischen cuarenta **y** cinco: Die Zehner kommen zuerst!',
    },
    {
      title: '`sesenta` oder `setenta`?',
      text: ['Diese zwei Zahlen verwechselt man leicht.'],
      warn: '`sesenta` (60) kommt von `seis` (6), `setenta` (70) von `siete` (7). Lies genau: **ses**- oder **set**-?',
    },
  ],
  practice: ex(
    pick('Welche Zahl ist `cuarenta`?', ['40', '14', '4'], 0, DE),
    pick('Welche Zahl ist `setenta`?', ['70', '60', '17'], 0, DE),
    pick('Welche Zahl ist `sesenta`?', ['60', '70', '16'], 0, DE),
    pick('Wie heißt **50** auf Spanisch?', ['cincuenta', 'quince', 'cinco'], 0),
    pick('Wie heißt **100** auf Spanisch?', ['cien', 'diez', 'noventa'], 0),
    pick('Wie heißt **35** auf Spanisch?', ['treinta y cinco', 'cinco y treinta', 'treinta cinco'], 0),
    pick('Wie heißt **22** auf Spanisch?', ['veintidós', 'veinte y dos', 'dos y veinte'], 0, { why: 'Von 21 bis 29 schreibt man ein Wort: `veintidós`.' }),
    pick('Wie liest man `cincuenta`?', ['[thin-KWEN-ta]', '[THIN-ku-en-ta]', '[sin-KWEN-ta]'], 0, DE),
    pick('Wie liest man `ochenta`?', ['[o-TSCHEN-ta]', '[o-CHEN-ta]', '[o-KEN-ta]'], 0, DE),
    gap('cuarenta y ___', ['ocho', 'ochenta', 'dieciocho'], 0, '48'),
    order('noventa y nueve', '99'),
  ),
  review: ex(pick('10 + 10 = ?', ['veinte', 'diez', 'doce'], 0), pick('Wie heißt **15** auf Spanisch?', ['quince', 'cinco', 'cincuenta'], 0)),
  test: ex(
    pick('Der Kaffee kostet 25 Cent. Wie sagt man 25?', ['veinticinco', 'veinte y cinco', 'cincuenta y dos'], 0),
    pick('Welche Zahl ist `noventa`?', ['90', '19', '9'], 0, DE),
    pick('Wie heißt **31** auf Spanisch?', ['treinta y uno', 'treinta uno', 'uno y treinta'], 0),
    pick('Wie heißt **80** auf Spanisch?', ['ochenta', 'ocho', 'dieciocho'], 0),
    pick('50 + 50 = ?', ['cien', 'cincuenta', 'noventa'], 0),
  ),
  summary: [
    '30 `treinta` · 40 `cuarenta` · 50 `cincuenta` · 60 `sesenta` · 70 `setenta` · 80 `ochenta` · 90 `noventa` · 100 `cien`',
    '21–29 in einem Wort: `veintiuno`, `veintidós` …',
    'Ab 31 mit `y`: `treinta y uno`, `cuarenta y cinco`',
  ],
});

export const CH2: ChapterDef = {
  id: 'e2',
  title: 'Erste Wörter',
  description: 'Grüßen und höflich sein, Menschen und Familie, Zuhause und Essen, Farben und Zahlen bis 100.',
  topics: [
    { id: 'e2-1', title: 'Grüßen und höflich sein', lessons: [gruesse, queTal, perdon] },
    { id: 'e2-2', title: 'Menschen und Familie', lessons: [menschen, familie] },
    { id: 'e2-3', title: 'Zuhause und Essen', lessons: [zuhause, essen] },
    { id: 'e2-4', title: 'Farben', lessons: [farben] },
    { id: 'e2-5', title: 'Zahlen', lessons: [zahlen05, zahlen610, zahlen1120, zahlen20100] },
  ],
};
