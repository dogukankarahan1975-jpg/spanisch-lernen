// Einstieg – Kapitel „Wortarten“: Nomen mit el/la, Verben, Adjektive – ohne Fachwissen, mit deutschen Beispielen.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adj, compare, err, ex, gap, match, meaning, noun, order, pick, tf, verb } from '../../helpers';

/** Antwortoptionen auf Deutsch (Aussprachehilfen oder Erklärungen). */
const DE = { lang: 'de' as const };
/** Lücke für den Artikel: zwei feste Optionen el / la. */
const ART = { q: 'Welcher Artikel ist richtig?', fixed: true };

// ---------------------------------------------------------------------------
const nomen = lesson({
  id: 'e-nomen',
  title: 'Was ist ein Nomen? – el und la',
  goal: 'Du erkennst Nomen und lernst die Artikel `el` und `la` – mit einer Regel und ihren Ausnahmen.',
  intro: [
    'In diesem Kapitel lernst du die „Bausteine“ der Sprache kennen. Keine Sorge: Es gibt keine schweren Fachwörter.',
    'Der erste Baustein ist das **Nomen**.',
  ],
  words: [
    noun('coche', 'el', 'coche', 'Auto', { aus: 'KO-tsche', em: '🚗', cat: 'verkehr', note: 'In Spanien sagt man `el coche` für das Auto.' }),
    noun('ciudad', 'la', 'ciudad', 'Stadt', { aus: 'thju-DAD', em: '🏙️', cat: 'ort' }),
    noun('dia', 'el', 'día', 'Tag', { aus: 'DI-a', em: '🌞', cat: 'zeit', note: '`el día` endet auf **-a**, ist aber männlich – eine Ausnahme!' }),
    noun('mano', 'la', 'mano', 'Hand', { aus: 'MA-no', em: '✋', cat: 'koerper', note: '`la mano` endet auf **-o**, ist aber weiblich – eine Ausnahme!' }),
    noun('nombre', 'el', 'nombre', 'Name', { aus: 'NOM-bre', em: '🏷️', cat: 'ding' }),
    noun('calle', 'la', 'calle', 'Straße', { aus: 'KA-je', em: '🛣️', cat: 'ort' }),
  ],
  reuse: ['casa', 'libro', 'mesa', 'perro', 'leche'],
  gen: { spell: true, article: true },
  skills: [{ id: 'e-nomen', title: 'Nomen und Artikel erkennen', type: 'grammar' }],
  explain: [
    {
      title: 'Was ist ein Nomen?',
      text: [
        'Ein **Nomen** ist der Name für ein Ding, einen Menschen, ein Tier oder einen Ort.',
        'Deutsche Beispiele: **Tisch**, **Mutter**, **Katze**, **Stadt**.',
        'Spanische Beispiele:',
      ],
      examples: [
        { es: 'la mesa', de: 'der Tisch (ein Ding)' },
        { es: 'la madre', de: 'die Mutter (ein Mensch)' },
        { es: 'el gato', de: 'die Katze (ein Tier)' },
        { es: 'la ciudad', de: 'die Stadt (ein Ort)' },
      ],
    },
    {
      title: 'Nomen schreibt man klein',
      text: [
        'Im Deutschen schreibt man alle Nomen groß: **der Tisch**, **das Auto**.',
        'Im Spanischen schreibt man Nomen **klein**. Groß schreibt man nur Namen (Madrid, Carmen) und das erste Wort im Satz:',
      ],
      examples: [
        { es: 'El coche es rojo.', de: 'Das Auto ist rot.' },
        { es: 'La casa es blanca.', de: 'Das Haus ist weiß.' },
      ],
      tip: 'Ein Nomen erkennst du im Spanischen nicht an der Großschreibung, sondern am Artikel davor: `el` oder `la`.',
    },
    {
      title: 'Der Artikel: el oder la',
      text: [
        'Vor einem Nomen steht meistens ein Artikel: `el` oder `la`.',
        '`el` steht vor **männlichen** Nomen, `la` vor **weiblichen**. Ein drittes Geschlecht wie **das** gibt es nicht.',
      ],
      table: {
        head: ['Artikel', 'Beispiel', 'Farbe in der App'],
        rows: [
          ['el', 'el coche', 'blau'],
          ['la', 'la calle', 'rot'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Eine Regel – und Ausnahmen',
      text: [
        'Oft hilft dir das Ende des Wortes:',
        'Nomen auf **-o** sind meist männlich: `el libro`, `el perro`.',
        'Nomen auf **-a** sind meist weiblich: `la casa`, `la mesa`.',
      ],
      warn: 'Es gibt Ausnahmen: `el día` (der Tag) ist männlich, `la mano` (die Hand) ist weiblich. Andere Endungen verraten nichts: `el coche`, `la calle`, `la ciudad`.',
      tip: 'Am besten lernst du jedes Nomen mit seinem Artikel: nicht nur `coche`, sondern `el coche`.',
    },
    {
      title: 'Anders als im Deutschen',
      text: ['Das spanische Geschlecht passt oft nicht zum deutschen:'],
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['el coche', 'das Auto'],
          ['la mesa', 'der Tisch'],
          ['el sol', 'die Sonne'],
          ['la luna', 'der Mond'],
        ],
        esCols: [0],
      },
    },
  ],
  practice: ex(
    pick('Welches Wort ist ein Nomen?', ['coche', 'rojo', 'gracias'], 0, { why: '`coche` (Auto) ist der Name für ein Ding – ein Nomen.' }),
    pick('Welches Wort ist ein Nomen?', ['ciudad', 'azul', 'adiós'], 0),
    pick('Welcher Satz ist richtig geschrieben?', ['El coche es rojo.', 'El Coche es rojo.'], 0, { why: 'Im Spanischen schreibt man Nomen klein: `coche`.' }),
    gap('___ libro', ['el', 'la'], 0, 'el libro = das Buch', ART),
    gap('___ casa', ['el', 'la'], 1, 'la casa = das Haus', ART),
    gap('___ día', ['el', 'la'], 0, 'el día = der Tag', { ...ART, why: '`el día` – eine Ausnahme: Das Wort endet auf **-a**, ist aber männlich.' }),
    gap('___ mano', ['el', 'la'], 1, 'la mano = die Hand', { ...ART, why: '`la mano` – eine Ausnahme: Das Wort endet auf **-o**, ist aber weiblich.' }),
    pick('Nomen auf **-o** sind meistens …', ['männlich (el)', 'weiblich (la)'], 0, DE),
    err('La coche es rojo.', 0, 'El', 'Das Auto ist rot.', '`coche` ist männlich: `el coche`.'),
    tf('el coche', true, { em: '🚗' }),
  ),
  review: ex(
    gap('___ calle', ['el', 'la'], 1, 'la calle = die Straße', ART),
    gap('___ nombre', ['el', 'la'], 0, 'el nombre = der Name', ART),
    pick('Wie heißt **die Stadt** auf Spanisch?', ['la ciudad', 'el ciudad', 'la calle'], 0),
  ),
  test: ex(
    gap('___ perro', ['el', 'la'], 0, 'el perro = der Hund', ART),
    gap('___ mesa', ['el', 'la'], 1, 'la mesa = der Tisch', { ...ART, why: 'Im Deutschen **der** Tisch – im Spanischen **la** mesa.' }),
    pick('Welches Nomen ist eine Ausnahme?', ['el día', 'el libro', 'la casa'], 0, { why: '`el día` endet auf **-a**, ist aber männlich.' }),
    pick('Wie schreibt man Nomen im Spanischen?', ['klein (außer Namen und am Satzanfang)', 'immer groß', 'nur am Satzende groß'], 0, DE),
    tf('la mano', true, { em: '✋' }),
  ),
  summary: [
    '**Nomen**: der Name für ein Ding, einen Menschen, ein Tier oder einen Ort.',
    'Im Spanischen schreibt man Nomen **klein**: `el coche`, `la calle`.',
    'Artikel: `el` (männlich, blau) und `la` (weiblich, rot).',
    '**-o** meist männlich, **-a** meist weiblich – aber: `el día`, `la mano`.',
    'Lerne jedes Nomen mit seinem Artikel.',
  ],
});

// ---------------------------------------------------------------------------
const verben = lesson({
  id: 'e-verben',
  title: 'Was ist ein Verb?',
  goal: 'Du erkennst Verben an ihren Endungen **-ar**, **-er** und **-ir** und lernst 7 wichtige Verben.',
  intro: ['Der zweite Baustein ist das **Verb**. Ohne Verb gibt es keinen Satz.', 'Die gute Nachricht: Spanische Verben erkennst du sofort an ihrer Endung.'],
  words: [
    verb('hablar', 'hablar', 'sprechen', { aus: 'a-BLAR', em: '🗣️', cat: 'tun' }),
    verb('comer', 'comer', 'essen', { aus: 'ko-MER', em: '🍴', cat: 'tun' }),
    verb('beber', 'beber', 'trinken', { aus: 'be-BER', em: '🥤', cat: 'tun' }),
    verb('vivir', 'vivir', 'leben / wohnen', { aus: 'bi-BIR', em: '🏡', cat: 'tun' }),
    verb('trabajar', 'trabajar', 'arbeiten', { aus: 'tra-ba-CHAR', em: '💼', cat: 'tun' }),
    verb('leer', 'leer', 'lesen', { aus: 'le-ER', em: '📚', cat: 'tun', note: 'In `leer` spricht man beide **e**: [le-ER].' }),
    verb('escribir', 'escribir', 'schreiben', { aus: 'es-kri-BIR', em: '✍️', cat: 'tun' }),
    noun('espanol', 'el', 'español', 'Spanisch (die Sprache)', { aus: 'es-pa-NJOL', cat: 'sprache' }),
  ],
  reuse: ['agua', 'pan', 'libro'],
  skills: [{ id: 'e-verben', title: 'Verben erkennen', type: 'grammar' }],
  explain: [
    {
      title: 'Was ist ein Verb?',
      text: [
        'Ein **Verb** sagt, was jemand tut: sprechen, essen, trinken, lesen …',
        'Im Deutschen enden Verben in der Grundform meist auf **-en**: sprech**en**, ess**en**.',
      ],
      pairs: [
        { de: 'sprechen', es: 'hablar' },
        { de: 'essen', es: 'comer' },
        { de: 'trinken', es: 'beber' },
        { de: 'lesen', es: 'leer' },
      ],
    },
    {
      title: 'Drei Endungen: -ar, -er, -ir',
      text: ['Im Spanischen endet die Grundform (der **Infinitiv**) immer auf **-ar**, **-er** oder **-ir**:'],
      table: {
        head: ['-ar', '-er', '-ir'],
        rows: [
          ['hablar', 'comer', 'vivir'],
          ['trabajar', 'beber', 'escribir'],
        ],
        esCols: [0, 1, 2],
      },
      tip: 'An der Endung erkennst du: Das ist ein Verb in der Grundform. Auch `leer` (lesen) gehört zu den Verben auf **-er**.',
    },
    {
      title: 'Verb + Ding',
      text: ['Mit einem Verb und einem Nomen sagst du schon, was man tut:'],
      examples: [
        { es: 'comer pan', de: 'Brot essen' },
        { es: 'beber agua', de: 'Wasser trinken' },
        { es: 'hablar español', de: 'Spanisch sprechen' },
      ],
      tip: 'Achte auf die Reihenfolge: Im Spanischen steht das Verb vorn (`beber agua`), im Deutschen hinten (Wasser **trinken**).',
    },
    {
      title: 'Bald: ich spreche, du sprichst …',
      text: [
        'Das Verb ändert sich je nach Person – wie im Deutschen: ich spreche, du sprichst. Das lernst du in A1.',
        'Jetzt reicht es, wenn du Verben an **-ar**, **-er** und **-ir** erkennst.',
      ],
    },
  ],
  practice: ex(
    pick('Welches Wort ist ein Verb?', ['hablar', 'hombre', 'blanco'], 0, { why: '`hablar` endet auf **-ar** und sagt, was man tut: sprechen.' }),
    pick('Welches Wort ist ein Verb?', ['beber', 'perro', 'verde'], 0),
    pick('Welches Wort ist ein Verb?', ['vivir', 'ciudad', 'gris'], 0),
    pick('Auf welche Endungen enden spanische Verben in der Grundform?', ['-ar, -er, -ir', '-en, -ern, -eln', '-o, -a'], 0, DE),
    pick('Was machst du mit einem Buch?', ['leer', 'beber', 'comer'], 0),
    pick('Was machst du mit Wasser?', ['beber', 'leer', 'hablar'], 0),
    meaning('comer pan', ['Brot essen', 'Brot kaufen', 'Wasser trinken'], 0),
    meaning('hablar español', ['Spanisch sprechen', 'Spanisch lesen', 'in Spanien wohnen'], 0),
    gap('___ agua', ['beber', 'comer', 'leer'], 0, 'Wasser trinken'),
    match('Ordne zu.', [
      ['hablar', 'sprechen'],
      ['comer', 'essen'],
      ['trabajar', 'arbeiten'],
      ['escribir', 'schreiben'],
    ]),
    tf('leer', true, { em: '📚' }),
  ),
  review: ex(
    pick('Welches Wort ist ein Nomen?', ['calle', 'comer', 'azul'], 0),
    gap('___ pan', ['comer', 'beber', 'vivir'], 0, 'Brot essen'),
    tf('trabajar', true, { de: 'arbeiten' }),
  ),
  test: ex(
    pick('Welches Wort ist **kein** Verb?', ['coche', 'comer', 'escribir'], 0),
    pick('Wie heißt **leben / wohnen** auf Spanisch?', ['vivir', 'beber', 'leer'], 0),
    meaning('beber agua', ['Wasser trinken', 'Wasser kaufen', 'Milch trinken'], 0),
    pick('Wie liest man `trabajar`?', ['[tra-ba-CHAR]', '[tra-ba-JAR]', '[TRA-ba-char]'], 0, DE),
    tf('hablar', false, { de: 'essen' }, { why: '`hablar` = sprechen. **essen** heißt `comer`.' }),
  ),
  summary: [
    '**Verb**: sagt, was jemand tut.',
    'Spanische Verben enden in der Grundform auf **-ar**, **-er** oder **-ir**: `hablar`, `comer`, `vivir`.',
    'Das Verb steht vorn: `beber agua` = Wasser trinken.',
    'Neue Wörter: `hablar`, `comer`, `beber`, `vivir`, `trabajar`, `leer`, `escribir`, `el español`',
  ],
});

// ---------------------------------------------------------------------------
const adjektive = lesson({
  id: 'e-adjektive',
  title: 'Wie ist es? – Adjektive',
  goal: 'Du erkennst Adjektive, stellst sie hinter das Nomen und passt sie an: `el coche nuevo`, `la casa nueva`.',
  intro: ['Der dritte Baustein ist das **Adjektiv**: Es sagt, wie etwas ist.', 'Im Spanischen gibt es dabei zwei Besonderheiten. Du kennst sie schon von den Farben!'],
  words: [
    adj('grande', 'grande', 'groß', { aus: 'GRAN-de', cat: 'eigenschaft' }),
    adj('bonito', 'bonito', 'schön / hübsch', { aus: 'bo-NI-to', cat: 'eigenschaft', forms: ['bonita'] }),
    adj('nuevo', 'nuevo', 'neu', { aus: 'NWE-bo', em: '🆕', cat: 'eigenschaft', forms: ['nueva'] }),
    adj('caro', 'caro', 'teuer', { aus: 'KA-ro', em: '💰', cat: 'eigenschaft', forms: ['cara'] }),
    adj('facil', 'fácil', 'leicht / einfach', { aus: 'FA-thil', cat: 'eigenschaft' }),
    adj('bueno', 'bueno', 'gut', {
      aus: 'BWE-no',
      cat: 'eigenschaft',
      forms: ['buena'],
      note: '`bueno` beschreibt ein Ding oder einen Menschen. Für „mir geht es gut“ sagst du `bien`.',
    }),
  ],
  reuse: ['coche', 'casa', 'libro', 'rojo'],
  gen: { spell: true },
  skills: [{ id: 'e-adjektive', title: 'Adjektive erkennen und anpassen', type: 'grammar' }],
  explain: [
    {
      title: 'Was ist ein Adjektiv?',
      text: ['Ein **Adjektiv** sagt, **wie** etwas ist: groß, neu, schön, teuer …', 'Auch Farben sind Adjektive: `rojo`, `azul`.'],
      pairs: [
        { de: 'groß', es: 'grande' },
        { de: 'neu', es: 'nuevo' },
        { de: 'teuer', es: 'caro' },
        { de: 'leicht', es: 'fácil' },
      ],
    },
    {
      title: 'Das Adjektiv steht hinten',
      text: ['Im Spanischen steht das Adjektiv meistens **hinter** dem Nomen – wie bei den Farben:'],
      examples: [
        { es: 'el coche nuevo', de: 'das neue Auto' },
        { es: 'el libro fácil', de: 'das leichte Buch' },
        { es: 'la casa grande', de: 'das große Haus' },
      ],
    },
    {
      title: 'Das Adjektiv passt sich an',
      text: ['Das Adjektiv richtet sich nach dem Nomen. Bei einem weiblichen Nomen wird aus **-o** ein **-a**:'],
      table: {
        head: ['männlich', 'weiblich'],
        rows: [
          ['el coche nuevo', 'la casa nueva'],
          ['el libro caro', 'la mesa cara'],
          ['el vino bueno', 'la sopa buena'],
        ],
        esCols: [0, 1],
      },
      tip: 'Adjektive auf **-e** oder auf einen Konsonanten ändern sich nicht: `el coche grande`, `la casa grande`, `el libro fácil`, `la idea fácil`.',
    },
    {
      title: 'Mit `es`: Wie ist es?',
      text: ['Mit `es` (ist) sagst du, wie etwas ist:'],
      examples: [
        { es: 'El coche es nuevo.', de: 'Das Auto ist neu.' },
        { es: 'La casa es bonita.', de: 'Das Haus ist schön.' },
        { es: 'El vino es caro.', de: 'Der Wein ist teuer.' },
      ],
      warn: 'Auch hier passt sich das Adjektiv an: `La casa es bonita.` – mit **-a**, weil `casa` weiblich ist.',
    },
  ],
  practice: ex(
    pick('Welches Wort ist ein Adjektiv?', ['grande', 'calle', 'comer'], 0, { why: '`grande` (groß) sagt, wie etwas ist.' }),
    pick('Welches Wort ist ein Adjektiv?', ['caro', 'casa', 'vivir'], 0),
    pick('Wo steht das Adjektiv im Spanischen meistens?', ['hinter dem Nomen', 'vor dem Nomen', 'am Satzende'], 0, DE),
    pick('Wie heißt **das neue Auto** auf Spanisch?', ['el coche nuevo', 'el nuevo coche', 'la coche nueva'], 0),
    gap('la casa ___', ['nueva', 'nuevo'], 0, 'das neue Haus', { why: '`casa` ist weiblich – deshalb `nueva`.' }),
    gap('el libro ___', ['caro', 'cara'], 0, 'das teure Buch'),
    gap('La sopa es ___.', ['buena', 'bueno'], 0, 'Die Suppe ist gut.'),
    gap('La ciudad es ___.', ['bonita', 'bonito'], 0, 'Die Stadt ist schön.'),
    meaning('El coche es caro.', ['Das Auto ist teuer.', 'Das Auto ist neu.', 'Das Haus ist teuer.'], 0),
    order('La casa es grande.', 'Das Haus ist groß.'),
    tf('El libro es fácil.', true, { de: 'Das Buch ist leicht.' }),
  ),
  review: ex(
    pick('Welches Wort ist ein Verb?', ['comer', 'grande', 'calle'], 0),
    gap('la rosa ___', ['roja', 'rojo'], 0, 'die rote Rose'),
    meaning('la idea fácil', ['die einfache Idee', 'die gute Idee', 'die neue Idee'], 0),
  ),
  test: ex(
    gap('El coche es ___.', ['nuevo', 'nueva'], 0, 'Das Auto ist neu.'),
    gap('La mesa es ___.', ['cara', 'caro'], 0, 'Der Tisch ist teuer.', { why: '`mesa` ist weiblich: `cara`.' }),
    compare(['La casa es bonita.', 'La casa es bonito.'], 0, { why: '`casa` ist weiblich – das Adjektiv auch: `bonita`.' }),
    pick('Welches Adjektiv ändert sich **nicht**?', ['grande', 'nuevo', 'caro'], 0, { why: 'Adjektive auf **-e** sind für männlich und weiblich gleich.' }),
    tf('nuevo', true, { em: '🆕' }),
  ),
  summary: [
    '**Adjektiv**: sagt, wie etwas ist.',
    'Das Adjektiv steht meist hinter dem Nomen: `el coche nuevo`.',
    'Es passt sich an: `el coche nuevo` – `la casa nueva`.',
    'Auf **-e** oder Konsonant bleibt es gleich: `grande`, `fácil`.',
  ],
});

export const CH3: ChapterDef = {
  id: 'e3',
  title: 'Wortarten',
  description: 'Nomen mit el und la, Verben und Adjektive – mit deutschen Beispielen, ganz ohne Fachwissen.',
  topics: [
    { id: 'e3-1', title: 'Nomen und Artikel', lessons: [nomen] },
    { id: 'e3-2', title: 'Verben', lessons: [verben] },
    { id: 'e3-3', title: 'Adjektive', lessons: [adjektive] },
  ],
};
