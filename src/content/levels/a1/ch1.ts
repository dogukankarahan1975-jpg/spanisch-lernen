// A1 – Kapitel 1: Kennenlernen (Name, Herkunft, Nationalität, Sprachen, Alter, Formulare).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, compare, conj, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { A, D, N, O, P, vocab } from '../../vocab';

/** Zwei feste Optionen (männlich/weiblich), Reihenfolge bleibt. */
const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const meLlamo = lesson({
  id: 'a1-me-llamo',
  title: 'Me llamo … – Ich heiße …',
  goal: 'Du sagst deinen Namen und fragst andere nach ihrem Namen: `Me llamo Anna. ¿Cómo te llamas?`',
  intro: [
    'In Spanien fragt man beim Kennenlernen fast immer zuerst: **Wie heißt du?**',
    'In dieser Lektion lernst du, deinen Namen zu sagen und nach dem Namen zu fragen – mit **du** und mit **Sie**.',
  ],
  words: [
    verb('llamarse', 'llamarse', 'heißen', {
      aus: 'ja-MAR-se',
      em: '📛',
      forms: ['me llamo', 'te llamas', 'se llama'],
      ex: { es: 'Me llamo Lucía.', de: 'Ich heiße Lucía.' },
      note: 'Wörtlich: „Ich nenne mich Lucía.“ So sagt man auf Spanisch seinen Namen.',
    }),
    noun('apellido', 'el', 'apellido', 'Nachname', {
      aus: 'a-pe-JI-do',
      note: 'In Spanien hat man zwei Nachnamen: den ersten Nachnamen des Vaters und den ersten der Mutter.',
    }),
    adj('encantado', 'encantado', 'freut mich (sehr erfreut)', {
      aus: 'en-kan-TA-do',
      em: '🤝',
      syn: 'freut-mich',
      note: 'Ein Mann sagt `encantado`, eine Frau sagt `encantada`.',
    }),
    phrase('mucho-gusto', 'mucho gusto', 'freut mich (sehr angenehm)', { aus: 'MU-tscho GUS-to', syn: 'freut-mich' }),
    other('igualmente', 'igualmente', 'gleichfalls / ebenso', { aus: 'i-gwal-MEN-te' }),
  ],
  reuse: ['nombre', 'hola', 'usted', 'tu', 'como'],
  skills: [{ id: 'a1-me-llamo', title: 'Den Namen sagen und erfragen (llamarse)', type: 'grammar' }],
  explain: [
    {
      title: 'Den eigenen Namen sagen',
      text: [
        'Auf Spanisch sagst du deinen Namen meistens so: `Me llamo Lucía.`',
        'Wörtlich heißt das: „Ich nenne mich Lucía.“ Du kennst auch schon `Soy Lucía.` (Ich bin Lucía.) Beides ist richtig.',
      ],
      pairs: [
        { de: 'Ich heiße Lucía.', es: '{Me llamo} Lucía.' },
        { de: 'Ich bin Lucía.', es: '{Soy} Lucía.' },
      ],
    },
    {
      title: 'Nach dem Namen fragen: tú und usted',
      text: ['Auch hier gibt es **du** (`tú`) und **Sie** (`usted`):'],
      pairs: [
        { de: 'Wie heißt du?', es: '¿Cómo {te llamas}?' },
        { de: 'Wie heißen Sie?', es: '¿Cómo {se llama} usted?' },
      ],
      tip: '`usted` benutzt du auf Ämtern, beim Arzt und bei älteren Menschen. Unter jungen Leuten und unter Kollegen sagt man in Spanien schnell `tú`.',
    },
    {
      title: 'Die drei Formen',
      text: ['Das kleine Wort vor dem Verb ändert sich mit der Person: `me`, `te`, `se`. Es gehört immer dazu.'],
      table: {
        head: ['Person', 'llamarse', 'Deutsch'],
        rows: [
          ['yo', 'me llamo', 'ich heiße'],
          ['tú', 'te llamas', 'du heißt'],
          ['él / ella / usted', 'se llama', 'er / sie heißt, Sie heißen'],
        ],
        esCols: [0, 1],
      },
      warn: 'Typischer Fehler: `Llamo Lucía.` – Das `me` darf nicht fehlen: `Me llamo Lucía.`',
    },
    {
      title: 'Freut mich!',
      examples: [
        { es: '– Hola, me llamo Pablo. ¿Y tú?', de: '– Hallo, ich heiße Pablo. Und du?' },
        { es: '– Me llamo Anna. Encantada.', de: '– Ich heiße Anna. Freut mich.' },
        { es: '– Mucho gusto.', de: '– Freut mich auch.' },
      ],
      text: [
        'Eine Frau sagt `encantada`, ein Mann `encantado`. `Mucho gusto` sagen alle.',
        'Die Antwort kann auch `Igualmente.` sein: **Gleichfalls.**',
      ],
      tip: 'Beim Kennenlernen geben sich in Spanien viele zwei Küsschen auf die Wangen. Im Beruf gibt man meist die Hand.',
    },
    {
      title: 'Zwei Nachnamen',
      text: [
        'In Spanien hat jeder Mensch zwei Nachnamen (`apellidos`): zuerst den des Vaters, dann den der Mutter.',
        'Der Vater heißt Pedro **García** Sánchez, die Mutter Carmen **López** Martínez. Die Tochter heißt dann Lucía **García López**.',
      ],
      tip: 'Frauen behalten in Spanien bei der Heirat ihre eigenen Nachnamen.',
    },
  ],
  practice: ex(
    gap('Hola, me ___ Pablo.', ['llamo', 'llamas', 'llama'], 0, 'Hallo, ich heiße Pablo.'),
    gap('¿Cómo te ___?', ['llamas', 'llamo', 'llama'], 0, 'Wie heißt du?'),
    gap('¿Cómo se ___ usted?', ['llama', 'llamas', 'llamo'], 0, 'Wie heißen Sie?'),
    gap('___ llamo Anna.', ['Me', 'Te', 'Se'], 0, 'Ich heiße Anna.'),
    gap('¿Cómo ___ llamas?', ['te', 'me', 'se'], 0, 'Wie heißt du?'),
    situation('Beim Arzt fragt dich die Ärztin nach deinem Namen. Was fragt sie?', ['¿Cómo se llama usted?', '¿Cómo te llamas?', '¿Qué tal?'], 0, {
      why: 'Beim Arzt spricht man höflich: `usted` → `¿Cómo se llama usted?`',
    }),
    situation('Du lernst auf einer Party eine junge Frau kennen. Du fragst nach ihrem Namen.', ['¿Cómo te llamas?', '¿Cómo se llama usted?', '¿Qué es esto?'], 0),
    situation('Ein Mann stellt sich vor. Du bist eine Frau und sagst „Freut mich“.', ['Encantada.', 'Encantado.', 'Lo siento.'], 0, {
      why: 'Eine Frau sagt `encantada` – mit -a.',
    }),
    translate('Ich heiße Thomas.', ['Me llamo Thomas.', 'Me llama Thomas.', 'Te llamo Thomas.'], 0),
    order('¿Cómo se llama usted?', 'Wie heißen Sie?'),
    order('Me llamo Ana García.', 'Ich heiße Ana García.'),
    err('Me llamas Lucía.', 1, 'llamo', 'Ich heiße Lucía.', 'Mit `me` (ich) steht `llamo`.'),
    err('¿Cómo se llamas usted?', 2, 'llama', 'Wie heißen Sie?', 'Mit `usted` steht `se llama`.'),
    match('Ordne zu.', [
      ['me llamo', 'ich heiße'],
      ['te llamas', 'du heißt'],
      ['se llama', 'er / sie heißt'],
    ]),
    meaning('Mucho gusto.', ['Freut mich.', 'Vielen Dank.', 'Bis später.'], 0),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Señora Pérez', es: 'Buenos días. ¿Cómo se llama usted?' },
          { who: 'Thomas', es: 'Me llamo Thomas Weber.' },
          { who: 'Señora Pérez', es: 'Encantada, señor Weber.' },
        ],
      },
      [
        { q: 'Wie heißt der Mann mit Nachnamen?', opts: ['Weber', 'Thomas', 'Pérez'], a: 0 },
        { q: 'Wie sprechen die beiden miteinander?', opts: ['höflich (usted)', 'locker (tú)'], a: 0 },
      ],
    ),
    tf('Me llamo Elena.', true, { de: 'Ich heiße Elena.' }),
    gap('– Encantado. – ___.', ['Igualmente', 'Adiós', 'Perdón'], 0, '– Freut mich. – Gleichfalls.'),
  ),
  test: ex(
    situation('Im Kurs fragst du die Frau neben dir nach ihrem Namen. Ihr duzt euch.', ['¿Cómo te llamas?', '¿Cómo se llama usted?', '¿Qué tal?'], 0),
    gap('Hola, ¿cómo te ___?', ['llamas', 'llamo', 'llama'], 0, 'Hallo, wie heißt du?'),
    meaning('¿Cómo se llama usted?', ['Wie heißen Sie?', 'Wie heißt du?', 'Wie geht es Ihnen?'], 0),
    translate('Ich heiße Laura García.', ['Me llamo Laura García.', 'Me llamas Laura García.', 'Se llamo Laura García.'], 0),
    compare(['Me llamo Pedro.', 'Llamo Pedro.'], 0, { why: 'Das `me` gehört dazu: `Me llamo Pedro.`' }),
    tf('Encantada.', true, { de: 'Freut mich. (sagt eine Frau)' }),
  ),
  summary: [
    '`Me llamo …` = Ich heiße …',
    '`¿Cómo te llamas?` = Wie heißt du?',
    '`¿Cómo se llama usted?` = Wie heißen Sie?',
    '`Encantado / Encantada.` `Mucho gusto.` = Freut mich.',
    'In Spanien hat man zwei Nachnamen (`apellidos`).',
  ],
});

// ---------------------------------------------------------------------------
const deDonde = lesson({
  id: 'a1-de-donde',
  title: '¿De dónde eres? – Woher kommst du?',
  goal: 'Du sagst, woher du kommst und wo du wohnst: `Soy de Alemania. Vivo en Madrid.`',
  intro: [
    'Nach dem Namen kommt meist die nächste Frage: **Woher kommst du?**',
    'Du lernst die Frage, die Antwort und ein paar Länder. Und du sagst, wo du wohnst.',
  ],
  words: [
    other('donde', 'dónde', 'wo', { aus: 'DON-de', em: '📍', note: 'Als Fragewort immer mit Akzent: `¿dónde?`' }),
    other('en', 'en', 'in', { aus: 'EN' }),
    noun('pais', 'el', 'país', 'Land (Staat)', { aus: 'pa-IS', note: 'Mehrzahl: `los países`.' }),
    other('austria', 'Austria', 'Österreich', { aus: 'AUS-trja', em: '🇦🇹' }),
    other('suiza', 'Suiza', 'die Schweiz', { aus: 'SWI-tha', em: '🇨🇭' }),
    other('francia', 'Francia', 'Frankreich', { aus: 'FRAN-thja', em: '🇫🇷' }),
    other('italia', 'Italia', 'Italien', { aus: 'i-TA-lja', em: '🇮🇹' }),
  ],
  known: ['vivo', 'vives', 'vive'],
  reuse: ['alemania', 'espana', 'de', 'vivir'],
  skills: [{ id: 'a1-de-donde', title: 'Herkunft und Wohnort (ser de, vivir en)', type: 'grammar' }],
  explain: [
    {
      title: '¿De dónde eres? – Soy de …',
      text: ['Auf Spanisch fragt man wörtlich: „Von wo bist du?“ Die Antwort: `Soy de …` – „Ich bin von …“.'],
      pairs: [
        { de: 'Woher kommst du?', es: '¿{De dónde} eres?' },
        { de: 'Ich komme aus Deutschland.', es: 'Soy {de} Alemania.' },
        { de: 'Woher kommen Sie?', es: '¿{De dónde} es usted?' },
      ],
    },
    {
      title: 'Länder',
      examples: [
        { es: 'Soy de Austria.', de: 'Ich komme aus Österreich.', em: '🇦🇹' },
        { es: 'Pablo es de España.', de: 'Pablo kommt aus Spanien.', em: '🇪🇸' },
        { es: 'Ella es de Suiza.', de: 'Sie kommt aus der Schweiz.', em: '🇨🇭' },
        { es: '¿Eres de Italia?', de: 'Kommst du aus Italien?', em: '🇮🇹' },
      ],
      tip: 'Länder haben meist keinen Artikel: `Soy de Suiza.` – anders als im Deutschen (aus **der** Schweiz).',
    },
    {
      title: '¿Dónde vives? – Wo wohnst du?',
      text: ['`vivir` kennst du schon: **wohnen, leben**. Hier sind die ersten Formen:'],
      pairs: [
        { de: 'Wo wohnst du?', es: '¿Dónde {vives}?' },
        { de: 'Ich wohne in Madrid.', es: '{Vivo} en Madrid.' },
        { de: 'Wo wohnen Sie?', es: '¿Dónde {vive} usted?' },
      ],
    },
    {
      title: 'de oder en?',
      table: {
        head: ['Frage', 'Antwort', 'Deutsch'],
        rows: [
          ['¿De dónde eres?', 'Soy de Berlín.', 'Ich komme aus Berlin.'],
          ['¿Dónde vives?', 'Vivo en Sevilla.', 'Ich wohne in Sevilla.'],
        ],
        esCols: [0, 1],
      },
      text: ['`de` = aus, von (woher du kommst). `en` = in (wo du wohnst).'],
      examples: [{ es: 'Soy de Alemania, pero vivo en España.', de: 'Ich komme aus Deutschland, aber ich wohne in Spanien.' }],
    },
  ],
  practice: ex(
    gap('¿De ___ eres?', ['dónde', 'qué', 'cómo'], 0, 'Woher kommst du?'),
    gap('Soy ___ Alemania.', ['de', 'en', 'y'], 0, 'Ich komme aus Deutschland.'),
    gap('Vivo ___ Madrid.', ['en', 'de', 'y'], 0, 'Ich wohne in Madrid.'),
    gap('¿Dónde ___ usted?', ['vive', 'vives', 'vivo'], 0, 'Wo wohnen Sie?'),
    gap('¿Dónde ___? – En Valencia.', ['vives', 'vivo', 'vive'], 0, 'Wo wohnst du? – In Valencia.'),
    situation('Du willst wissen, woher eine neue Kollegin kommt. Ihr duzt euch.', ['¿De dónde eres?', '¿Dónde vives?', '¿Cómo te llamas?'], 0),
    translate('Ich wohne in Valencia.', ['Vivo en Valencia.', 'Vivo de Valencia.', 'Soy en Valencia.'], 0),
    translate('Sie kommt aus Österreich.', ['Es de Austria.', 'Es en Austria.', 'Eres de Austria.'], 0),
    order('¿De dónde es usted?', 'Woher kommen Sie?'),
    order('Vivo en Francia.', 'Ich wohne in Frankreich.'),
    match('Ordne die Länder zu.', [
      ['Alemania', 'Deutschland'],
      ['Austria', 'Österreich'],
      ['Suiza', 'die Schweiz'],
      ['Italia', 'Italien'],
    ]),
    err('Vivo de Madrid.', 1, 'en', 'Ich wohne in Madrid.', 'Wo man wohnt: `en`.'),
    tf('Soy de Francia.', true, { em: '🇫🇷' }),
    tf('Soy de Italia.', false, { em: '🇦🇹' }, { why: '🇦🇹 = Austria. Italia = 🇮🇹.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Lucía', es: 'Hola, ¿de dónde eres?' },
          { who: 'Max', es: 'Soy de Suiza, pero vivo en Barcelona.' },
          { who: 'Lucía', es: '¡Barcelona es muy bonita!' },
        ],
      },
      [
        { q: 'Woher kommt Max?', opts: ['aus der Schweiz', 'aus Barcelona', 'aus Österreich'], a: 0 },
        { q: 'Wo wohnt Max?', opts: ['in Barcelona', 'in der Schweiz', 'in Madrid'], a: 0 },
      ],
    ),
    gap('Ana es ___ España.', ['de', 'en'], 0, 'Ana kommt aus Spanien.', FIX),
  ),
  test: ex(
    meaning('¿De dónde eres?', ['Woher kommst du?', 'Wo wohnst du?', 'Wie heißt du?'], 0),
    gap('Pablo vive ___ Sevilla.', ['en', 'de', 'y'], 0, 'Pablo wohnt in Sevilla.'),
    translate('Woher kommen Sie?', ['¿De dónde es usted?', '¿Dónde vive usted?', '¿De dónde eres?'], 0),
    compare(['Soy de Suiza.', 'Soy de la Suiza.'], 0, { why: 'Länder stehen meist ohne Artikel: `Soy de Suiza.`' }),
    tf('Vivo en Italia.', true, { de: 'Ich wohne in Italien.' }),
  ),
  summary: [
    '`¿De dónde eres?` – `Soy de Alemania.` = Woher kommst du? – Ich komme aus Deutschland.',
    '`¿Dónde vives?` – `Vivo en Madrid.` = Wo wohnst du? – Ich wohne in Madrid.',
    '`de` = aus, von · `en` = in',
    'Länder meist ohne Artikel: `Soy de Suiza.`',
  ],
});

// ---------------------------------------------------------------------------
const nacionalidad = lesson({
  id: 'a1-nacionalidad',
  title: 'Soy alemán – soy alemana',
  goal: 'Du sagst deine Nationalität – als Mann und als Frau: `Soy alemán. Soy alemana.`',
  intro: [
    'Statt „Ich komme aus Deutschland“ kannst du auch sagen: **Ich bin Deutscher** oder **Ich bin Deutsche**.',
    'Auf Spanisch ändert sich dabei das Ende des Wortes – wie bei vielen Adjektiven.',
  ],
  words: [
    adj('aleman', 'alemán', 'deutsch', { aus: 'a-le-MAN', f: 'alemana', note: 'Ohne Akzent in der weiblichen Form: `alemana`.' }),
    adj('espanol-adj', 'español', 'spanisch', { aus: 'es-pa-NJOL', f: 'española' }),
    adj('austriaco', 'austriaco', 'österreichisch', { aus: 'aus-TRJA-ko' }),
    adj('suizo', 'suizo', 'schweizerisch', { aus: 'SWI-tho' }),
    adj('frances', 'francés', 'französisch', { aus: 'fran-THES', f: 'francesa' }),
    adj('italiano', 'italiano', 'italienisch', { aus: 'i-ta-LJA-no' }),
    adj('ingles', 'inglés', 'englisch', { aus: 'in-GLES', f: 'inglesa' }),
  ],
  reuse: ['alemania', 'austria', 'suiza', 'espana'],
  skills: [{ id: 'a1-nacionalidad', title: 'Nationalität: männlich und weiblich', type: 'grammar' }],
  explain: [
    {
      title: 'Ein Mann – eine Frau',
      text: ['Im Deutschen sagst du **Deutscher** oder **Deutsche**. Im Spanischen ändert sich das Ende:'],
      pairs: [
        { de: 'Ich bin Deutscher.', es: 'Soy {alemán}.' },
        { de: 'Ich bin Deutsche.', es: 'Soy {alemana}.' },
        { de: 'Pablo ist Spanier.', es: 'Pablo es {español}.' },
        { de: 'Lucía ist Spanierin.', es: 'Lucía es {española}.' },
      ],
    },
    {
      title: 'Die Regeln',
      table: {
        head: ['männlich', 'weiblich', 'Regel'],
        rows: [
          ['italiano', 'italiana', '-o → -a'],
          ['suizo', 'suiza', '-o → -a'],
          ['austriaco', 'austriaca', '-o → -a'],
          ['español', 'española', '+ a'],
          ['alemán', 'alemana', '+ a, ohne Akzent'],
          ['francés', 'francesa', '+ a, ohne Akzent'],
          ['inglés', 'inglesa', '+ a, ohne Akzent'],
        ],
        esCols: [0, 1],
      },
      tip: 'Warum fällt der Akzent weg? Die Betonung bleibt auf derselben Silbe: a-le-**MAN** → a-le-**MA**-na. Wörter auf Vokal werden ohnehin auf der vorletzten Silbe betont – da braucht man keinen Akzent.',
    },
    {
      title: 'Klein geschrieben',
      text: [
        'Nationalitäten schreibt man auf Spanisch **klein**: `alemán`, `española` – anders als „Deutscher“ im Deutschen.',
        'Das Land schreibt man groß: `Suiza` (die Schweiz) – aber `Ella es suiza.` (Sie ist Schweizerin.)',
      ],
    },
    {
      title: 'Beispiele',
      examples: [
        { es: 'Carmen es española.', de: 'Carmen ist Spanierin.' },
        { es: 'Thomas es austriaco.', de: 'Thomas ist Österreicher.' },
        { es: 'Soy suiza, de Zúrich.', de: 'Ich bin Schweizerin, aus Zürich.' },
        { es: '¿Eres francés?', de: 'Bist du Franzose?' },
      ],
    },
  ],
  practice: ex(
    gap('Lucía es ___.', ['española', 'español'], 0, 'Lucía ist Spanierin.', FIX),
    gap('Pablo es ___.', ['español', 'española'], 0, 'Pablo ist Spanier.', FIX),
    gap('Anna es de Berlín. Es ___.', ['alemana', 'alemán'], 0, 'Anna ist aus Berlin. Sie ist Deutsche.', FIX),
    gap('Thomas es de Viena. Es ___.', ['austriaco', 'austriaca'], 0, 'Thomas ist aus Wien. Er ist Österreicher.', FIX),
    situation('Ein Mann aus Wien stellt sich vor. Was sagt er?', ['Soy austriaco.', 'Soy austriaca.', 'Soy suizo.'], 0),
    situation('Eine Frau aus Paris stellt sich vor. Was sagt sie?', ['Soy francesa.', 'Soy francés.', 'Soy Francia.'], 0),
    translate('Sie ist Italienerin.', ['Es italiana.', 'Es italiano.', 'Es Italia.'], 0),
    translate('Ich bin Engländer.', ['Soy inglés.', 'Soy inglesa.', 'Soy de inglés.'], 0),
    compare(['Soy alemán.', 'Soy Alemán.'], 0, { why: 'Nationalitäten schreibt man klein: `alemán`.' }),
    err('Carmen es español.', 2, 'española', 'Carmen ist Spanierin.', 'Carmen ist eine Frau → `española`.'),
    match('Ordne die männliche und die weibliche Form zu.', [
      ['alemán', { es: 'alemana' }],
      ['francés', { es: 'francesa' }],
      ['suizo', { es: 'suiza' }],
      ['español', { es: 'española' }],
    ]),
    order('Ella es suiza.', 'Sie ist Schweizerin.'),
    tf('Soy inglesa.', true, { de: 'Ich bin Engländerin.' }),
    typeIn('Schreib die weibliche Form: alemán', ['alemana'], { why: '`alemán` → `alemana` (ohne Akzent).' }),
  ),
  review: ex(
    read(
      { text: ['Me llamo Sabine. Soy alemana, de Hamburgo. Vivo en Valencia. Max, un amigo, es austriaco.'] },
      [
        { q: 'Woher kommt Sabine?', opts: ['aus Deutschland', 'aus Österreich', 'aus Spanien'], a: 0 },
        { q: 'Was ist Max?', opts: ['Österreicher', 'Deutscher', 'Spanier'], a: 0 },
      ],
    ),
    gap('Carmen es de Sevilla. Es ___.', ['española', 'español', 'Sevilla'], 0, 'Carmen ist aus Sevilla. Sie ist Spanierin.'),
  ),
  test: ex(
    gap('Marta es ___.', ['italiana', 'italiano'], 0, 'Marta ist Italienerin.', FIX),
    translate('Ich bin Deutsche.', ['Soy alemana.', 'Soy alemán.', 'Soy Alemania.'], 0),
    pick('Welche Form ist weiblich?', ['francesa', 'francés'], 0),
    meaning('Soy suizo.', ['Ich bin Schweizer.', 'Ich bin Schwede.', 'Ich komme aus Österreich.'], 0),
    compare(['Pedro es español.', 'Pedro es Español.'], 0, { why: 'Klein geschrieben: `español`.' }),
    tf('Lucía es alemán.', false, { de: 'Lucía ist Deutsche.' }, { why: 'Für eine Frau: `alemana`.' }),
  ),
  summary: [
    'Nationalität: männlich und weiblich – `alemán / alemana`, `español / española`, `italiano / italiana`',
    'Bei `alemán`, `francés`, `inglés` fällt in der weiblichen Form der Akzent weg.',
    'Nationalitäten schreibt man klein.',
  ],
});

// ---------------------------------------------------------------------------
const idiomas = lesson({
  id: 'a1-idiomas',
  title: '¿Hablas inglés? – Sprachen',
  goal: 'Du sagst, welche Sprachen du sprichst und lernst: `Hablo alemán y un poco de español.`',
  intro: ['In Spanien wirst du oft gefragt: **Sprichst du Spanisch?** Oder: **Sprichst du Englisch?**', 'In dieser Lektion lernst du, über Sprachen zu sprechen.'],
  words: [
    noun('idioma', 'el', 'idioma', 'Sprache', {
      aus: 'i-DJO-ma',
      em: '🌐',
      note: 'Achtung: `el idioma` ist männlich, obwohl es auf -a endet.',
    }),
    phrase('un-poco', 'un poco', 'ein bisschen', { aus: 'un PO-ko', em: '🤏' }),
    verb('aprender', 'aprender', 'lernen', { aus: 'a-pren-DER', em: '🧠', forms: conj('aprender') }),
    adj('dificil', 'difícil', 'schwer / schwierig', { aus: 'di-FI-thil' }),
  ],
  known: ['hablo', 'hablas', 'habla'],
  reuse: ['hablar', 'espanol', 'facil'],
  skills: [{ id: 'a1-idiomas', title: 'Über Sprachen sprechen', type: 'grammar' }],
  explain: [
    {
      title: 'Sprachen sprechen: hablar',
      text: ['`hablar` (sprechen) kennst du schon. Hier sind die ersten Formen:'],
      pairs: [
        { de: 'Ich spreche Deutsch.', es: '{Hablo} alemán.' },
        { de: 'Sprichst du Englisch?', es: '¿{Hablas} inglés?' },
        { de: 'Sie spricht Französisch.', es: '{Habla} francés.' },
      ],
    },
    {
      title: 'Die Sprache heißt wie die Nationalität',
      text: [
        'Die Sprache hat denselben Namen wie die männliche Form der Nationalität: `alemán` (deutsch und Deutsch), `inglés`, `francés`, `italiano`, `español`.',
        'Nach `hablar` steht die Sprache **ohne Artikel**: `Hablo inglés.`',
        'Ist die Sprache das Subjekt, steht `el` davor: `El alemán es difícil.` (Deutsch ist schwer.)',
      ],
    },
    {
      title: 'Wie gut?',
      examples: [
        { es: 'Hablo alemán y un poco de español.', de: 'Ich spreche Deutsch und ein bisschen Spanisch.' },
        { es: 'Pablo habla muy bien inglés.', de: 'Pablo spricht sehr gut Englisch.' },
        { es: 'No hablo italiano.', de: 'Ich spreche kein Italienisch.' },
      ],
      tip: '`no` vor dem Verb heißt **nicht** oder **kein**. Mehr dazu lernst du bald.',
    },
    {
      title: 'Spanisch lernen',
      examples: [
        { es: 'Aprendo español.', de: 'Ich lerne Spanisch.' },
        { es: '¿Aprendes alemán?', de: 'Lernst du Deutsch?' },
        { es: 'El español es fácil, ¿no?', de: 'Spanisch ist leicht, oder?' },
      ],
      warn: '`el idioma` (die Sprache) ist männlich, obwohl es auf -a endet. Lerne es mit dem Artikel.',
    },
  ],
  practice: ex(
    gap('¿___ inglés?', ['Hablas', 'Hablo', 'Habla'], 0, 'Sprichst du Englisch?'),
    gap('___ alemán y un poco de español.', ['Hablo', 'Hablas', 'Habla'], 0, 'Ich spreche Deutsch und ein bisschen Spanisch.'),
    gap('Hablo español un ___.', ['poco', 'muy', 'bien'], 0, 'Ich spreche ein bisschen Spanisch.'),
    gap('¿Aprendes ___?', ['alemán', 'Alemania', 'alemana'], 0, 'Lernst du Deutsch?'),
    gap('___ idioma', ['el', 'la'], 0, 'die Sprache', { ...FIX, why: '`el idioma` ist eine Ausnahme: männlich, obwohl es auf -a endet.' }),
    situation('Jemand fragt: „¿Hablas español?“ Du sprichst nur ein bisschen.', ['Sí, un poco.', 'Sí, muy bien.', 'Me llamo Anna.'], 0),
    translate('Ich lerne Spanisch.', ['Aprendo español.', 'Aprendes español.', 'Aprende español.'], 0),
    translate('Deutsch ist schwer.', ['El alemán es difícil.', 'Alemán es difícil.', 'El alemán es fácil.'], 0),
    compare(['Hablo alemán.', 'Hablo el alemán.'], 0, { why: 'Nach `hablar` steht die Sprache ohne Artikel.' }),
    order('Hablo un poco de francés.', 'Ich spreche ein bisschen Französisch.'),
    match('Welche Sprache ist das?', [
      ['inglés', 'Englisch'],
      ['francés', 'Französisch'],
      ['italiano', 'Italienisch'],
      ['español', 'Spanisch'],
    ]),
    tf('El alemán es difícil.', true, { de: 'Deutsch ist schwer.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Carlos', es: '¿Hablas español?' },
          { who: 'Lena', es: 'Sí, un poco. Aprendo español en Madrid.' },
          { who: 'Carlos', es: '¡Muy bien! ¿Y hablas inglés?' },
          { who: 'Lena', es: 'Sí, hablo inglés muy bien.' },
        ],
      },
      [
        { q: 'Wie gut spricht Lena Spanisch?', opts: ['ein bisschen', 'sehr gut', 'gar nicht'], a: 0 },
        { q: 'Wo lernt Lena Spanisch?', opts: ['in Madrid', 'in Berlin', 'in Barcelona'], a: 0 },
      ],
    ),
    meaning('un poco', ['ein bisschen', 'sehr', 'gut'], 0),
  ),
  test: ex(
    gap('¿___ francés?', ['Hablas', 'Hablo'], 0, 'Sprichst du Französisch?', FIX),
    translate('Ich spreche ein bisschen Italienisch.', ['Hablo un poco de italiano.', 'Hablo un poco de Italia.', 'Habla un poco de italiano.'], 0),
    meaning('Aprendo español.', ['Ich lerne Spanisch.', 'Ich spreche Spanisch.', 'Ich bin Spanier.'], 0),
    compare(['El idioma es difícil.', 'La idioma es difícil.'], 0, { why: '`el idioma` ist männlich.' }),
    tf('Hablo inglés.', true, { de: 'Ich spreche Englisch.' }),
  ),
  summary: [
    '`Hablo alemán.` = Ich spreche Deutsch. (ohne Artikel)',
    'Die Sprache heißt wie die männliche Nationalität: `alemán`, `inglés`, `francés`',
    '`un poco (de)` = ein bisschen · `aprender` = lernen',
    '`el idioma` ist männlich.',
  ],
});

// ---------------------------------------------------------------------------
const edad = lesson({
  id: 'a1-edad',
  title: '¿Cuántos años tienes? – Alter und Telefon',
  goal: 'Du sagst, wie alt du bist, und fragst nach dem Alter: `Tengo 30 años. ¿Cuántos años tienes?`',
  intro: [
    'Im Deutschen **ist** man 30 Jahre alt. Im Spanischen **hat** man 30 Jahre.',
    'Du lernst dafür das wichtige Verb `tener` (haben) – und wie man über Geburtstag und Handynummer spricht.',
  ],
  words: [
    verb('tener', 'tener', 'haben', {
      aus: 'te-NER',
      forms: ['tengo', 'tienes', 'tiene'],
      note: 'Unregelmäßig: `tengo`, `tienes`, `tiene`. Alle Formen lernst du bald.',
    }),
    other('cuantos', 'cuántos', 'wie viele', { aus: 'KWAN-tos', forms: ['cuántas'] }),
    noun('edad', 'la', 'edad', 'Alter', { aus: 'e-DAD' }),
    noun('cumpleanos', 'el', 'cumpleaños', 'Geburtstag', { aus: 'kum-ple-A-njos', em: '🎂', note: 'Einzahl und Mehrzahl gleich: `los cumpleaños`.' }),
    adj('feliz', 'feliz', 'glücklich / froh', { aus: 'fe-LITH', em: '🥳' }),
    noun('movil', 'el', 'móvil', 'Handy', { aus: 'MO-bil', em: '📱' }),
  ],
  reuse: ['anyo', 'telefono', 'numero'],
  skills: [{ id: 'a1-edad', title: 'Alter (tener … años) und Telefonnummer', type: 'grammar' }],
  explain: [
    {
      title: 'Alter: „Jahre haben“',
      text: ['Im Deutschen **ist** man 30. Im Spanischen **hat** man 30 Jahre: `tener … años`.'],
      pairs: [
        { de: 'Ich bin 30 (Jahre alt).', es: '{Tengo} 30 años.' },
        { de: 'Wie alt bist du?', es: '¿Cuántos años {tienes}?' },
        { de: 'Wie alt sind Sie?', es: '¿Cuántos años {tiene} usted?' },
      ],
      warn: 'Nicht: `Soy 30 años.` Richtig ist: `Tengo 30 años.`',
    },
    {
      title: 'tener: die ersten Formen',
      table: {
        head: ['Person', 'tener', 'Deutsch'],
        rows: [
          ['yo', 'tengo', 'ich habe'],
          ['tú', 'tienes', 'du hast'],
          ['él / ella / usted', 'tiene', 'er / sie hat, Sie haben'],
        ],
        esCols: [0, 1],
      },
      tip: '`tener` ist unregelmäßig. Die anderen Formen lernst du im nächsten Kapitel.',
    },
    {
      title: 'Beispiele',
      examples: [
        { es: 'El niño tiene ocho años.', de: 'Das Kind ist acht Jahre alt.' },
        { es: 'La abuela tiene 85 años.', de: 'Die Großmutter ist 85 Jahre alt.' },
        { es: '¿Qué edad tiene usted?', de: 'Wie alt sind Sie? (förmlich)' },
      ],
      tip: '`cuántos` passt sich an: `¿Cuántos años?` (años ist männlich) – aber `¿Cuántas casas?`',
    },
    {
      title: '¡Feliz cumpleaños!',
      examples: [
        { es: '¡Feliz cumpleaños, Lucía!', de: 'Alles Gute zum Geburtstag, Lucía!', em: '🎂' },
        { es: 'Hoy es el cumpleaños de Lucía.', de: 'Heute hat Lucía Geburtstag.' },
      ],
    },
    {
      title: 'Die Handynummer',
      text: [
        'Spanische Handynummern haben neun Ziffern und beginnen meist mit 6. Man liest sie oft in Zweier- oder Dreiergruppen.',
        'Die Vorwahl von Spanien ist +34.',
      ],
      examples: [
        { es: '¿Tienes móvil? – Sí, es el 612 345 678.', de: 'Hast du ein Handy? – Ja, die Nummer ist 612 345 678.' },
        { es: '¿Qué número tienes?', de: 'Welche Nummer hast du?' },
      ],
    },
  ],
  practice: ex(
    gap('Tengo 25 ___.', ['años', 'días', 'casas'], 0, 'Ich bin 25 Jahre alt.'),
    gap('¿Cuántos años ___?', ['tienes', 'tengo', 'tiene'], 0, 'Wie alt bist du?'),
    gap('¿Cuántos años ___ usted?', ['tiene', 'tienes', 'tengo'], 0, 'Wie alt sind Sie?'),
    gap('___ 40 años.', ['Tengo', 'Soy', 'Es'], 0, 'Ich bin 40 Jahre alt.', { why: 'Alter mit `tener`: `Tengo 40 años.`' }),
    gap('¿___ años tienes?', ['Cuántos', 'Cuántas', 'Dónde'], 0, 'Wie alt bist du?'),
    translate('Ich bin 40 Jahre alt.', ['Tengo 40 años.', 'Soy 40 años.', 'Tienes 40 años.'], 0),
    translate('Hast du ein Handy?', ['¿Tienes móvil?', '¿Tengo móvil?', '¿Eres móvil?'], 0),
    situation('Deine Freundin hat heute Geburtstag.', ['¡Feliz cumpleaños!', '¡Buenas noches!', '¡Lo siento!'], 0),
    err('Soy 30 años.', 0, 'Tengo', 'Ich bin 30 Jahre alt.', 'Alter mit `tener`.'),
    err('Ana tienes 20 años.', 1, 'tiene', 'Ana ist 20 Jahre alt.', 'Ana = sie → `tiene`.'),
    order('¿Cuántos años tiene usted?', 'Wie alt sind Sie?'),
    match('Ordne zu.', [
      ['tengo', 'ich habe'],
      ['tienes', 'du hast'],
      ['tiene', 'er / sie hat'],
    ]),
    tf('El abuelo tiene 90 años.', true, { de: 'Der Großvater ist 90 Jahre alt.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: '¿Cuántos años tienes, Lena?' },
          { who: 'Lena', es: 'Tengo 26 años. ¿Y tú?' },
          { who: 'Pablo', es: 'Tengo 31. Y hoy es el cumpleaños de Ana: ¡tiene 40!' },
        ],
      },
      [
        { q: 'Wie alt ist Lena?', opts: ['26', '31', '40'], a: 0 },
        { q: 'Wer hat heute Geburtstag?', opts: ['Ana', 'Pablo', 'Lena'], a: 0 },
      ],
    ),
    tf('Tengo un móvil nuevo.', true, { de: 'Ich habe ein neues Handy.' }),
  ),
  test: ex(
    meaning('¿Cuántos años tienes?', ['Wie alt bist du?', 'Wie heißt du?', 'Woher kommst du?'], 0),
    gap('El hermano de Ana ___ 18 años.', ['tiene', 'tienes', 'es'], 0, 'Anas Bruder ist 18 Jahre alt.'),
    translate('Wie alt sind Sie?', ['¿Cuántos años tiene usted?', '¿Cuántos años tienes?', '¿Cómo se llama usted?'], 0),
    compare(['Tengo 50 años.', 'Soy 50 años.'], 0, { why: 'Alter mit `tener`.' }),
    tf('¡Feliz cumpleaños!', true, { em: '🎂' }),
  ),
  summary: [
    '`Tengo 30 años.` = Ich bin 30 Jahre alt. (Alter mit `tener`!)',
    '`¿Cuántos años tienes?` / `¿Cuántos años tiene usted?` = Wie alt bist du / sind Sie?',
    '`tener`: `tengo`, `tienes`, `tiene`',
    '`¡Feliz cumpleaños!` = Alles Gute zum Geburtstag!',
  ],
});

// ---------------------------------------------------------------------------
const formulario = lesson({
  id: 'a1-formulario',
  title: 'Ein Formular ausfüllen',
  goal: 'Du verstehst die wichtigsten Felder in einem spanischen Formular und füllst sie aus.',
  intro: [
    'Wer in Spanien lebt, füllt viele Formulare aus: beim Rathaus, bei der Bank, beim Arzt, im Sprachkurs.',
    'Die Felder sind fast immer dieselben. In dieser Lektion lernst du sie.',
  ],
  words: [
    noun('formulario', 'el', 'formulario', 'Formular', { aus: 'for-mu-LA-rjo', em: '📋' }),
    verb('rellenar', 'rellenar', 'ausfüllen', { aus: 'rre-je-NAR', forms: conj('rellenar') }),
    noun('direccion', 'la', 'dirección', 'Adresse', { aus: 'di-rek-THJON' }),
    noun('fecha', 'la', 'fecha', 'Datum', { aus: 'FE-tscha', em: '📆' }),
    noun('nacimiento', 'el', 'nacimiento', 'Geburt', { aus: 'na-thi-MJEN-to', em: '👶' }),
    noun('firma', 'la', 'firma', 'Unterschrift', { aus: 'FIR-ma', em: '✒️', note: 'Falscher Freund: `la firma` ist die **Unterschrift**, keine Firma.' }),
    noun('lugar', 'el', 'lugar', 'Ort', { aus: 'lu-GAR', em: '📌' }),
  ],
  reuse: ['nombre', 'apellido', 'nacionalidad', 'domicilio', 'codigo-postal'],
  skills: [{ id: 'a1-formulario', title: 'Ein Formular ausfüllen', type: 'communication' }],
  explain: [
    {
      title: 'Ein spanisches Formular',
      table: {
        head: ['Im Formular', 'Deutsch'],
        rows: [
          ['Nombre', 'Vorname'],
          ['Apellidos', 'Nachnamen'],
          ['Fecha de nacimiento', 'Geburtsdatum'],
          ['Lugar de nacimiento', 'Geburtsort'],
          ['Nacionalidad', 'Staatsangehörigkeit'],
          ['Domicilio / Dirección', 'Wohnsitz / Adresse'],
          ['Código postal', 'Postleitzahl'],
          ['Teléfono', 'Telefon'],
          ['Correo electrónico', 'E-Mail'],
          ['Firma', 'Unterschrift'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'Zwei Nachnamen',
      text: [
        'Im Feld `Apellidos` stehen in Spanien zwei Namen, z. B. `García López`.',
        'Hast du nur einen Nachnamen, schreibst du nur einen.',
      ],
    },
    {
      title: 'Das Datum',
      text: ['Wie in Deutschland: zuerst der Tag, dann der Monat, dann das Jahr. Man schreibt meist mit Schrägstrich: `12/05/1990` ist der 12. Mai 1990.'],
      examples: [{ es: 'Fecha de nacimiento: 12/05/1990', de: 'Geburtsdatum: 12.05.1990' }],
    },
    {
      title: 'Die Adresse',
      text: [
        'Bei spanischen Adressen kommt zuerst die Straße, dann die Hausnummer: `Calle Luna, 12`.',
        'Oft folgen Stockwerk und Tür: „3.º B“ heißt dritter Stock, Tür B. In Spanien wohnen die meisten Menschen in Wohnungen.',
      ],
    },
    {
      title: 'Ort, Datum, Unterschrift',
      text: ['Ganz unten im Formular stehen oft `Lugar y fecha` (Ort und Datum) und `Firma` (Unterschrift).'],
      examples: [
        { es: 'Relleno el formulario.', de: 'Ich fülle das Formular aus.' },
        { es: 'Lugar y fecha: Madrid, 05/03/2025', de: 'Ort und Datum: Madrid, 05.03.2025' },
      ],
      warn: 'Falscher Freund: `la firma` ist die **Unterschrift**. Ein Unternehmen heißt auf Spanisch anders.',
    },
  ],
  practice: ex(
    match('Was bedeutet das im Formular?', [
      ['fecha de nacimiento', 'Geburtsdatum'],
      ['lugar de nacimiento', 'Geburtsort'],
      ['firma', 'Unterschrift'],
      ['dirección', 'Adresse'],
    ]),
    gap('Fecha de ___: 12/05/1990', ['nacimiento', 'firma', 'dirección'], 0, 'Geburtsdatum: 12.05.1990'),
    gap('Ana ___ el formulario.', ['rellena', 'relleno', 'rellenas'], 0, 'Ana füllt das Formular aus.'),
    gap('Lugar y ___: Madrid, 05/03/2025', ['fecha', 'firma', 'nacimiento'], 0, 'Ort und Datum: Madrid, 05.03.2025'),
    pick('Im Formular steht „Firma“. Was machst du?', ['unterschreiben', 'den Namen der Firma eintragen', 'den Vornamen schreiben'], 0, {
      lang: 'de',
      why: '`firma` heißt **Unterschrift** – ein falscher Freund.',
    }),
    situation('Im Formular steht „Apellidos“. Was schreibt Lucía García López?', ['García López', 'Lucía', 'Lucía García'], 0),
    translate('Ich fülle das Formular aus.', ['Relleno el formulario.', 'Rellenas el formulario.', 'Relleno la formulario.'], 0),
    order('Relleno el formulario en casa.', 'Ich fülle das Formular zu Hause aus.'),
    err('El fecha es 05/03/2025.', 0, 'La', 'Das Datum ist der 05.03.2025.', '`fecha` ist weiblich: `la fecha`.'),
    typeIn('Wie heißt das auf Spanisch? Tippe das Wort.', ['dirección'], { de: 'Adresse', why: '`dirección` schreibt man mit **cc** und Akzent auf dem **o**.' }),
    meaning('lugar de nacimiento', ['Geburtsort', 'Geburtsdatum', 'Wohnsitz'], 0),
    tf('la firma', true, { em: '✒️' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Nombre: Thomas',
          'Apellidos: Weber',
          'Fecha de nacimiento: 14/02/1988',
          'Lugar de nacimiento: Hamburgo',
          'Nacionalidad: alemana',
          'Domicilio: calle Sol, 5, Sevilla',
        ],
      },
      [
        { q: 'Wann ist Thomas geboren?', opts: ['am 14.02.1988', 'am 02.14.1988', 'am 14.12.1988'], a: 0 },
        { q: 'Wo ist Thomas geboren?', opts: ['in Hamburg', 'in Sevilla', 'in Berlin'], a: 0 },
        { q: 'Wo wohnt Thomas?', opts: ['in Sevilla', 'in Hamburg', 'in Madrid'], a: 0 },
      ],
    ),
  ),
  test: ex(
    translate('das Geburtsdatum', ['la fecha de nacimiento', 'el lugar de nacimiento', 'la firma'], 0),
    meaning('Relleno el formulario.', ['Ich fülle das Formular aus.', 'Ich unterschreibe das Formular.', 'Ich lese das Formular.'], 0),
    pick('Was ist „la firma“?', ['die Unterschrift', 'das Unternehmen', 'das Datum'], 0, { lang: 'de' }),
    tf('la fecha', true, { em: '📆' }),
    gap('Nombre: Thomas. ___: calle Sol, 5.', ['Dirección', 'Fecha', 'Firma'], 0, 'Vorname: Thomas. Adresse: Calle Sol 5.'),
  ),
  summary: [
    '`el formulario` = Formular · `rellenar` = ausfüllen',
    '`la fecha de nacimiento` = Geburtsdatum · `el lugar de nacimiento` = Geburtsort',
    '`la dirección` = Adresse · `la firma` = Unterschrift (kein Unternehmen!)',
    'Datum: Tag / Monat / Jahr – wie im Deutschen.',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const gespraech = vocab({
  id: 'a1-k-gespraech',
  after: 'a1-de-donde',
  title: 'Kleine Wörter im Gespräch',
  about: 'kurze Antworten und Wörter, die man in Spanien ständig hört',
  words: [
    P('vale', 'okay / in Ordnung', 'BA-le', ['– Hasta mañana. – {Vale}, hasta mañana.', '– Bis morgen. – Okay, bis morgen.'], {
      note: '`vale` hörst du in Spanien in fast jedem Gespräch.',
    }),
    P('de acuerdo', 'einverstanden', 'de a-KWER-do', ['– ¿Un café? – {De acuerdo}.', '– Einen Kaffee? – Einverstanden.']),
    D('claro', 'klar / natürlich', 'KLA-ro', ['– ¿Eres de Alemania? – Sí, {claro}.', '– Bist du aus Deutschland? – Ja, klar.']),
    A('bienvenido', 'willkommen', 'bjen-be-NI-do', ['¡{Bienvenido}, Pablo!', 'Willkommen, Pablo!']),
    P('hasta pronto', 'bis bald', 'AS-ta PRON-to', ['Adiós, Lucía. ¡{Hasta pronto}!', 'Tschüss, Lucía. Bis bald!']),
    P('nos vemos', 'wir sehen uns', 'nos BE-mos', ['{Nos vemos} mañana.', 'Wir sehen uns morgen.']),
    A('perfecto', 'perfekt', 'per-FEK-to', ['– ¿Hoy en el cine? – ¡{Perfecto}!', '– Heute im Kino? – Perfekt!']),
    P('oye', 'hör mal / sag mal', 'O-je', ['{Oye}, ¿dónde vives?', 'Sag mal, wo wohnst du?']),
    P('venga', 'na los / okay, machen wir', 'BEN-ga', ['– ¿Un café? – ¡{Venga}!', '– Einen Kaffee? – Na los, gern!']),
    P('¡qué bien!', 'wie schön!', 'KE BJEN', ['– Vivo en Málaga. – ¡{Qué bien}!', '– Ich wohne in Málaga. – Wie schön!'], { id: 'que-bien' }),
    O('pues', 'also / na ja', 'PWES', ['– ¿Qué tal? – {Pues} bien.', '– Wie geht’s? – Na ja, gut.']),
  ],
  notes: [
    {
      title: 'Typisch Spanien: vale',
      text: [
        '`vale` heißt **okay, in Ordnung, einverstanden**. In Lateinamerika hört man es selten – in Spanien ständig.',
        'Auch `venga` ist typisch spanisch: Man sagt es, wenn man zustimmt („na los!“) oder sich verabschiedet.',
      ],
    },
  ],
});

const datos = vocab({
  id: 'a1-k-datos',
  after: 'a1-edad',
  title: 'Persönliche Angaben',
  about: 'Wörter für Formulare, Ausweise und Kontaktdaten',
  words: [
    N('la', 'nacionalidad', 'Staatsangehörigkeit', 'na-thjo-na-li-DAD', ['{Nacionalidad}: alemana.', 'Staatsangehörigkeit: deutsch.']),
    N('el', 'correo electrónico', 'E-Mail', 'ko-RRE-o e-lek-TRO-ni-ko', ['¿Tienes {correo electrónico}?', 'Hast du eine E-Mail-Adresse?'], {
      em: '📧',
      pl: 'correos electrónicos',
    }),
    N('el', 'código postal', 'Postleitzahl', 'KO-di-go pos-TAL', ['El {código postal} es el 28001.', 'Die Postleitzahl ist 28001.'], { em: '📮', pl: 'códigos postales' }),
    N('el', 'pasaporte', 'Reisepass', 'pa-sa-POR-te', ['¿Tiene usted {pasaporte}?', 'Haben Sie einen Reisepass?'], { em: '🛂' }),
    N('la', 'tarjeta', 'Karte (Ausweis-, Bankkarte)', 'tar-CHE-ta', ['Tengo una {tarjeta} nueva.', 'Ich habe eine neue Karte.'], { em: '💳' }),
    N('el', 'documento', 'Dokument / Ausweis', 'do-ku-MEN-to', ['¿Tiene un {documento}? – Sí, el pasaporte.', 'Haben Sie einen Ausweis? – Ja, den Reisepass.'], { em: '🪪' }),
    N('la', 'provincia', 'Provinz', 'pro-BIN-thja', ['Málaga es una {provincia} de España.', 'Málaga ist eine Provinz von Spanien.']),
    N('el', 'domicilio', 'Wohnsitz', 'do-mi-THI-ljo', ['{Domicilio}: calle Luna, 12, Madrid.', 'Wohnsitz: Calle Luna 12, Madrid.']),
    N('el', 'prefijo', 'Vorwahl', 'pre-FI-cho', ['El {prefijo} de España es el 34.', 'Die Vorwahl von Spanien ist die 34.']),
  ],
  notes: [
    {
      title: 'Ausweise in Spanien',
      text: [
        'Spanierinnen und Spanier haben einen Personalausweis mit Nummer. Wer aus dem Ausland kommt und in Spanien lebt, bekommt eine eigene Nummer für Ausländer (die NIE).',
        'Bei vielen Formularen fragt man nach dieser Nummer oder nach dem `pasaporte`.',
      ],
    },
  ],
});

export const A1_CH1: ChapterDef = {
  id: 'a1-1',
  title: 'Kennenlernen',
  description: 'Name, Herkunft, Nationalität, Sprachen, Alter und Formulare.',
  topics: [
    { id: 'a1-1-1', title: 'Sich vorstellen', lessons: [meLlamo, deDonde, nacionalidad] },
    { id: 'a1-1-2', title: 'Sprachen, Alter und Angaben', lessons: [idiomas, edad, formulario] },
  ],
};

export const A1_CH1_VOCAB: Lesson[] = [gespraech, datos];
