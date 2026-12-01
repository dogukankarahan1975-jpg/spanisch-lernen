// A1 – Kapitel 2: Personen und Verben (alle Subjektpronomen, ser, Präsens auf -ar, -er, -ir, tener, estar).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, adv, compare, conj, err, ex, gap, match, meaning, noun, order, other, pick, pron, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { N, V, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const pronombres = lesson({
  id: 'a1-pronombres',
  title: 'Wir, ihr, sie – alle Personen und ser',
  goal: 'Du kennst alle Personen (ich, du, er … wir, ihr, sie) und alle Formen von `ser`: `Somos de Alemania.`',
  intro: [
    'Bisher hast du über dich, über **du** und über **er / sie** gesprochen.',
    'Jetzt kommen **wir**, **ihr** und **sie** (Mehrzahl) dazu – und alle Formen von `ser` (sein).',
  ],
  words: [
    verb('ser', 'ser', 'sein', {
      aus: 'SER',
      forms: ['somos', 'sois', 'son'],
      note: 'Ganz unregelmäßig: soy, eres, es, somos, sois, son.',
    }),
    pron('nosotros', 'nosotros', 'wir', { aus: 'no-SO-tros', em: '🧑‍🤝‍🧑', forms: ['nosotras'] }),
    pron('vosotros', 'vosotros', 'ihr', { aus: 'bo-SO-tros', forms: ['vosotras'], note: 'Typisch für Spanien. In Lateinamerika sagt man `ustedes`.' }),
    pron('ellos', 'ellos', 'sie (mehrere)', { aus: 'E-jos' }),
    pron('ellas', 'ellas', 'sie (nur Frauen)', { aus: 'E-jas' }),
    pron('ustedes', 'ustedes', 'Sie (mehrere Personen)', { aus: 'us-TE-des' }),
  ],
  reuse: ['yo', 'tu', 'el-er', 'ella', 'usted', 'soy', 'eres', 'es'],
  skills: [{ id: 'a1-pronombres', title: 'Alle Personen und ser', type: 'grammar' }],
  explain: [
    {
      title: 'Alle Personen',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['yo', 'ich'],
          ['tú', 'du'],
          ['él', 'er'],
          ['ella', 'sie (eine Frau)'],
          ['usted', 'Sie (eine Person, höflich)'],
          ['nosotros / nosotras', 'wir'],
          ['vosotros / vosotras', 'ihr'],
          ['ellos / ellas', 'sie (mehrere)'],
          ['ustedes', 'Sie (mehrere, höflich)'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'nosotras, vosotras, ellas',
      text: [
        'Bei **wir**, **ihr** und **sie** (Mehrzahl) gibt es eine weibliche Form, wenn nur Frauen gemeint sind: `nosotras`, `vosotras`, `ellas`.',
        'Ist auch nur ein Mann dabei, nimmt man die männliche Form: `nosotros`, `vosotros`, `ellos`.',
      ],
      examples: [
        { es: 'Lucía y Carmen: ellas', de: 'Lucía und Carmen: sie' },
        { es: 'Lucía y Pablo: ellos', de: 'Lucía und Pablo: sie' },
      ],
    },
    {
      title: 'vosotros – typisch für Spanien',
      text: [
        'In Spanien sagt man zu mehreren Freunden `vosotros` (ihr).',
        '`ustedes` ist die höfliche Form für mehrere Personen (Sie). In Lateinamerika sagt man in beiden Fällen `ustedes` – in dieser App lernst du das Spanisch aus Spanien.',
      ],
    },
    {
      title: 'ser: alle Formen',
      table: {
        head: ['Person', 'ser', 'Deutsch'],
        rows: [
          ['yo', 'soy', 'ich bin'],
          ['tú', 'eres', 'du bist'],
          ['él / ella / usted', 'es', 'er / sie ist, Sie sind'],
          ['nosotros / nosotras', 'somos', 'wir sind'],
          ['vosotros / vosotras', 'sois', 'ihr seid'],
          ['ellos / ellas / ustedes', 'son', 'sie sind, Sie sind'],
        ],
        esCols: [0, 1],
      },
      tip: '`usted` und `ustedes` haben dieselben Verbformen wie `él` und `ellos`: `usted es`, `ustedes son`.',
    },
    {
      title: 'Beispiele',
      examples: [
        { es: 'Somos de Alemania.', de: 'Wir kommen aus Deutschland.' },
        { es: '¿Sois españoles?', de: 'Seid ihr Spanier?' },
        { es: 'Ellas son profesoras.', de: 'Sie sind Lehrerinnen.' },
        { es: '¿Son ustedes de Austria?', de: 'Kommen Sie aus Österreich?' },
      ],
    },
  ],
  practice: ex(
    gap('Nosotros ___ de Alemania.', ['somos', 'sois', 'son'], 0, 'Wir kommen aus Deutschland.'),
    gap('¿Vosotros ___ españoles?', ['sois', 'somos', 'son'], 0, 'Seid ihr Spanier?'),
    gap('Ana y Pablo ___ de Sevilla.', ['son', 'somos', 'es'], 0, 'Ana und Pablo kommen aus Sevilla.'),
    gap('¿Ustedes ___ de Suiza?', ['son', 'sois', 'es'], 0, 'Kommen Sie aus der Schweiz?', { why: '`ustedes` hat dieselbe Form wie `ellos`: `son`.' }),
    gap('___ somos amigas.', ['Nosotras', 'Nosotros', 'Ellas'], 0, 'Wir sind Freundinnen.', { why: 'Nur Frauen → `nosotras`.' }),
    pick('Lucía und Carmen – welches Pronomen?', ['ellas', 'ellos', 'nosotras'], 0),
    pick('Pablo und Lucía – welches Pronomen?', ['ellos', 'ellas', 'vosotros'], 0, { why: 'Ein Mann ist dabei → `ellos`.' }),
    situation('Du sprichst mit zwei Freunden und fragst: „Seid ihr aus Madrid?“', ['¿Sois de Madrid?', '¿Somos de Madrid?', '¿Es de Madrid?'], 0),
    situation('Du sprichst höflich mit zwei älteren Herren: „Sind Sie aus Madrid?“', ['¿Son ustedes de Madrid?', '¿Sois de Madrid?', '¿Es usted de Madrid?'], 0),
    translate('Wir sind Studenten.', ['Somos estudiantes.', 'Sois estudiantes.', 'Son estudiantes.'], 0),
    err('Ellos sois amigos.', 1, 'son', 'Sie sind Freunde.', '`ellos` → `son`.'),
    err('Nosotros es de Austria.', 1, 'somos', 'Wir kommen aus Österreich.', '`nosotros` → `somos`.'),
    match('Welche Form von ser passt?', [
      ['yo', { es: 'soy' }],
      ['nosotros', { es: 'somos' }],
      ['vosotros', { es: 'sois' }],
      ['ellos', { es: 'son' }],
    ]),
    order('Somos de Alemania.', 'Wir kommen aus Deutschland.'),
    tf('Ellas son de Italia.', true, { de: 'Sie (die Frauen) kommen aus Italien.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: 'Hola, ¿sois de aquí?' },
          { who: 'Anna', es: 'No, somos de Alemania. Yo soy de Berlín y ella es de Múnich.' },
          { who: 'Pablo', es: '¡Bienvenidas!' },
        ],
      },
      [
        { q: 'Woher kommen Anna und ihre Freundin?', opts: ['aus Deutschland', 'aus Spanien', 'aus Österreich'], a: 0 },
        { q: 'Woher kommt Anna?', opts: ['aus Berlin', 'aus München', 'aus Madrid'], a: 0 },
      ],
    ),
    gap('Lucía y yo ___ amigas.', ['somos', 'son', 'sois'], 0, 'Lucía und ich sind Freundinnen.', { why: '„Lucía und ich“ = wir → `somos`.' }),
  ),
  test: ex(
    gap('¿De dónde ___ vosotros?', ['sois', 'somos', 'son'], 0, 'Woher kommt ihr?'),
    meaning('Somos profesores.', ['Wir sind Lehrer.', 'Sie sind Lehrer.', 'Ihr seid Lehrer.'], 0),
    translate('Pablo und Ana? Sie kommen aus Spanien.', ['Son de España.', 'Sois de España.', 'Somos de España.'], 0),
    pick('Welches Pronomen heißt „ihr“, wenn nur Frauen gemeint sind?', ['vosotras', 'vosotros', 'ellas'], 0),
    compare(['Ellos son de Madrid.', 'Ellos sois de Madrid.'], 0),
    tf('Nosotros somos de Suiza.', true, { de: 'Wir kommen aus der Schweiz.' }),
  ),
  summary: [
    'wir = `nosotros / nosotras`, ihr = `vosotros / vosotras`, sie = `ellos / ellas`, Sie (mehrere) = `ustedes`',
    '`ser`: soy, eres, es, somos, sois, son',
    'In Spanien: `vosotros` für Freunde, `ustedes` höflich.',
  ],
});

// ---------------------------------------------------------------------------
const ar = lesson({
  id: 'a1-ar',
  title: 'Trabajo, trabajas … – Verben auf -ar',
  goal: 'Du bildest alle Formen der Verben auf -ar und lässt `yo`, `tú` … meistens weg: `Trabajo en Madrid.`',
  intro: [
    'Die meisten spanischen Verben enden auf **-ar**: `hablar`, `trabajar`, `comprar` …',
    'Alle bilden ihre Formen nach demselben Muster. Wenn du eines kannst, kannst du Hunderte!',
  ],
  words: [
    verb('estudiar', 'estudiar', 'lernen / studieren', { aus: 'es-tu-DJAR', forms: conj('estudiar') }),
    verb('escuchar', 'escuchar', 'hören / zuhören', { aus: 'es-ku-TSCHAR', em: '🎧', forms: conj('escuchar') }),
    verb('cocinar', 'cocinar', 'kochen', { aus: 'ko-thi-NAR', forms: conj('cocinar') }),
    verb('comprar', 'comprar', 'kaufen', { aus: 'kom-PRAR', em: '🛒', forms: conj('comprar') }),
    verb('necesitar', 'necesitar', 'brauchen', { aus: 'ne-the-si-TAR', forms: conj('necesitar') }),
    verb('tomar', 'tomar', 'nehmen / trinken', { aus: 'to-MAR', forms: conj('tomar'), note: '`tomar un café` = einen Kaffee trinken.' }),
  ],
  known: [...conj('hablar'), ...conj('trabajar')],
  reuse: ['hablar', 'trabajar'],
  skills: [{ id: 'a1-ar', title: 'Präsens der Verben auf -ar (ohne Pronomen)', type: 'grammar' }],
  explain: [
    {
      title: 'Stamm und Endung',
      text: [
        'Ein spanisches Verb besteht aus **Stamm** und **Endung**: **trabaj-ar**, **habl-ar**.',
        'Die Endung **-ar** fällt weg, und für jede Person kommt eine neue Endung an den Stamm.',
      ],
    },
    {
      title: 'Alle Formen: trabajar',
      table: {
        head: ['Person', 'trabajar', 'Endung'],
        rows: [
          ['yo', 'trabajo', '-o'],
          ['tú', 'trabajas', '-as'],
          ['él / ella / usted', 'trabaja', '-a'],
          ['nosotros / nosotras', 'trabajamos', '-amos'],
          ['vosotros / vosotras', 'trabajáis', '-áis'],
          ['ellos / ellas / ustedes', 'trabajan', '-an'],
        ],
        esCols: [0, 1],
      },
      tip: 'Genauso: `hablo, hablas, habla, hablamos, habláis, hablan`.',
    },
    {
      title: 'Meist ohne yo, tú …',
      text: ['Die Endung zeigt schon, wer etwas tut. Deshalb lässt man `yo`, `tú`, `nosotros` … meistens weg.'],
      pairs: [
        { de: 'Ich arbeite in Madrid.', es: '{Trabajo} en Madrid.' },
        { de: 'Wir sprechen Deutsch.', es: '{Hablamos} alemán.' },
        { de: 'Kaufst du Brot?', es: '¿{Compras} pan?' },
      ],
      tip: 'Im Deutschen muss das Pronomen stehen: **ich** arbeite. Im Spanischen klingt `Yo trabajo en Madrid.` in einem normalen Satz zu stark – so, als würdest du sagen: **ICH** arbeite in Madrid.',
    },
    {
      title: 'Wann sagt man das Pronomen doch?',
      text: [
        'Wenn du einen Gegensatz betonst: `Yo trabajo y tú estudias.`',
        'Und wenn sonst nicht klar ist, wer gemeint ist: `habla` kann **er**, **sie** oder **Sie** heißen. Dann sagt man `él`, `ella` oder `usted` dazu.',
      ],
      examples: [
        { es: 'Yo trabajo y tú estudias.', de: 'ICH arbeite, und DU lernst.' },
        { es: '¿Habla usted inglés?', de: 'Sprechen Sie Englisch?' },
      ],
    },
    {
      title: 'Beispiele',
      examples: [
        { es: 'Escucho música.', de: 'Ich höre Musik.' },
        { es: '¿Cocináis hoy?', de: 'Kocht ihr heute?' },
        { es: 'Ellos toman un café.', de: 'Sie trinken einen Kaffee.' },
        { es: 'Necesito un taxi.', de: 'Ich brauche ein Taxi.' },
        { es: 'Estudiamos español en Valencia.', de: 'Wir lernen Spanisch in Valencia.' },
      ],
    },
  ],
  practice: ex(
    gap('___ en un hotel.', ['Trabajo', 'Trabajas', 'Trabajan'], 0, 'Ich arbeite in einem Hotel.'),
    gap('¿___ español?', ['Estudias', 'Estudio', 'Estudiamos'], 0, 'Lernst du Spanisch?'),
    gap('Nosotros ___ en casa.', ['cocinamos', 'cocináis', 'cocinan'], 0, 'Wir kochen zu Hause.'),
    gap('¿Vosotros ___ música?', ['escucháis', 'escuchamos', 'escuchan'], 0, 'Hört ihr Musik?'),
    gap('Ellas ___ un taxi.', ['necesitan', 'necesitamos', 'necesita'], 0, 'Sie brauchen ein Taxi.'),
    gap('Pablo ___ un café.', ['toma', 'tomo', 'toman'], 0, 'Pablo trinkt einen Kaffee.'),
    typeIn('Tippe die richtige Form von comprar.', ['compramos'], { es: 'Nosotros ___ pan.', de: 'Wir kaufen Brot.' }),
    typeIn('Tippe die richtige Form von hablar.', ['habláis'], { es: '¿Vosotros ___ alemán?', de: 'Sprecht ihr Deutsch?', why: '`vosotros` → `-áis`, mit Akzent: `habláis`.' }),
    translate('Wir kaufen Brot.', ['Compramos pan.', 'Compráis pan.', 'Compran pan.'], 0),
    pick('Welcher Satz klingt normal?', ['Hablo alemán y un poco de español.', 'Yo hablo alemán y yo hablo un poco de español.'], 0, {
      why: 'Das Pronomen lässt man meist weg – die Endung zeigt die Person.',
    }),
    order('Necesito un café.', 'Ich brauche einen Kaffee.'),
    order('¿Trabajáis en Madrid?', 'Arbeitet ihr in Madrid?'),
    err('Nosotros trabajan en Sevilla.', 1, 'trabajamos', 'Wir arbeiten in Sevilla.', '`nosotros` → `trabajamos`.'),
    match('Welche Form passt?', [
      ['yo', { es: 'escucho' }],
      ['tú', { es: 'escuchas' }],
      ['nosotros', { es: 'escuchamos' }],
      ['ellos', { es: 'escuchan' }],
    ]),
    tf('Tomo un café.', true, { em: '☕' }),
  ),
  review: ex(
    read(
      { text: ['Me llamo Laura. Soy de Bilbao, pero trabajo en Madrid. Hablo español y un poco de inglés. Hoy estudio alemán en casa.'] },
      [
        { q: 'Wo arbeitet Laura?', opts: ['in Madrid', 'in Bilbao', 'zu Hause'], a: 0 },
        { q: 'Was lernt Laura heute?', opts: ['Deutsch', 'Englisch', 'Spanisch'], a: 0 },
      ],
    ),
    gap('¿Qué ___ ustedes?', ['necesitan', 'necesitáis', 'necesitamos'], 0, 'Was brauchen Sie?'),
  ),
  test: ex(
    gap('Ana y Pablo ___ en un restaurante.', ['trabajan', 'trabajáis', 'trabaja'], 0, 'Ana und Pablo arbeiten in einem Restaurant.'),
    meaning('¿Escucháis música?', ['Hört ihr Musik?', 'Hörst du Musik?', 'Hören sie Musik?'], 0),
    translate('Ich kaufe einen Kaffee.', ['Compro un café.', 'Compras un café.', 'Compra un café.'], 0),
    compare(['¿Habláis inglés?', '¿Hablan inglés vosotros?'], 0, { why: '`vosotros` → `habláis`.' }),
    typeIn('Tippe die richtige Form von trabajar.', ['trabajamos'], { es: 'Nosotros ___ hoy.', de: 'Wir arbeiten heute.' }),
    tf('Necesito un taxi.', true, { de: 'Ich brauche ein Taxi.' }),
  ),
  summary: [
    '-ar-Verben: -o, -as, -a, -amos, -áis, -an (trabajo, trabajas, trabaja …)',
    'Das Pronomen (`yo`, `tú` …) lässt man meist weg: `Trabajo en Madrid.`',
    'Mit Pronomen nur zur Betonung oder wenn sonst unklar ist, wer gemeint ist.',
  ],
});

// ---------------------------------------------------------------------------
const erIr = lesson({
  id: 'a1-er-ir',
  title: 'Como, vivo – Verben auf -er und -ir',
  goal: 'Du bildest alle Formen der Verben auf -er und -ir: `comemos`, `vivimos`.',
  intro: [
    'Neben -ar gibt es Verben auf **-er** (`comer`, `beber`, `leer`) und auf **-ir** (`vivir`, `escribir`).',
    'Die gute Nachricht: Die beiden Gruppen sind fast gleich.',
  ],
  words: [
    verb('correr', 'correr', 'laufen / rennen', { aus: 'ko-RRER', em: '🏃', forms: conj('correr') }),
    verb('vender', 'vender', 'verkaufen', { aus: 'ben-DER', forms: conj('vender') }),
    verb('abrir', 'abrir', 'öffnen / aufmachen', { aus: 'a-BRIR', em: '🔓', forms: conj('abrir') }),
    verb('recibir', 'recibir', 'bekommen / erhalten', { aus: 'rre-thi-BIR', em: '📨', forms: conj('recibir') }),
    verb('compartir', 'compartir', 'teilen', { aus: 'kom-par-TIR', forms: conj('compartir') }),
    verb('creer', 'creer', 'glauben', { aus: 'kre-ER', forms: conj('creer') }),
    other('que-dass', 'que', 'dass', { aus: 'KE', note: 'Ohne Akzent. `qué` mit Akzent ist das Fragewort „was“.' }),
  ],
  known: [...conj('comer'), ...conj('beber'), ...conj('vivir'), ...conj('leer'), ...conj('escribir')],
  reuse: ['comer', 'beber', 'vivir', 'leer', 'escribir', 'aprender'],
  skills: [{ id: 'a1-er-ir', title: 'Präsens der Verben auf -er und -ir', type: 'grammar' }],
  explain: [
    {
      title: 'Verben auf -er: comer',
      table: {
        head: ['Person', 'comer', 'Endung'],
        rows: [
          ['yo', 'como', '-o'],
          ['tú', 'comes', '-es'],
          ['él / ella / usted', 'come', '-e'],
          ['nosotros / nosotras', 'comemos', '-emos'],
          ['vosotros / vosotras', 'coméis', '-éis'],
          ['ellos / ellas / ustedes', 'comen', '-en'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Verben auf -ir: vivir',
      table: {
        head: ['Person', 'vivir', 'Endung'],
        rows: [
          ['yo', 'vivo', '-o'],
          ['tú', 'vives', '-es'],
          ['él / ella / usted', 'vive', '-e'],
          ['nosotros / nosotras', 'vivimos', '-imos'],
          ['vosotros / vosotras', 'vivís', '-ís'],
          ['ellos / ellas / ustedes', 'viven', '-en'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Der Unterschied: nur bei wir und ihr',
      text: ['Bei -er und -ir sind fast alle Endungen gleich. Nur bei `nosotros` und `vosotros` hört man den Vokal der Endung:'],
      table: {
        head: ['', '-er', '-ir'],
        rows: [
          ['nosotros', 'comemos', 'vivimos'],
          ['vosotros', 'coméis', 'vivís'],
        ],
        esCols: [0, 1, 2],
      },
    },
    {
      title: 'Beispiele',
      examples: [
        { es: '¿Dónde vivís? – Vivimos en Toledo.', de: 'Wo wohnt ihr? – Wir wohnen in Toledo.' },
        { es: 'Leo un libro.', de: 'Ich lese ein Buch.' },
        { es: 'Ellos venden pan.', de: 'Sie verkaufen Brot.' },
        { es: '¿Abres la ventana?', de: 'Machst du das Fenster auf?' },
        { es: 'Recibo un correo electrónico.', de: 'Ich bekomme eine E-Mail.' },
      ],
    },
    {
      title: 'creer que … – glauben, dass …',
      examples: [
        { es: 'Creo que sí.', de: 'Ich glaube schon.' },
        { es: 'Creo que no.', de: 'Ich glaube nicht.' },
        { es: 'Creo que Pablo es de Sevilla.', de: 'Ich glaube, dass Pablo aus Sevilla kommt.' },
      ],
      tip: '`que` (dass) hat keinen Akzent. `qué` mit Akzent ist das Fragewort **was**.',
    },
  ],
  practice: ex(
    gap('¿Dónde ___ vosotros?', ['vivís', 'vivimos', 'viven'], 0, 'Wo wohnt ihr?'),
    gap('Nosotros ___ en Toledo.', ['vivimos', 'vivís', 'viven'], 0, 'Wir wohnen in Toledo.'),
    gap('¿Qué ___ tú? – Leo un libro.', ['lees', 'leo', 'lee'], 0, 'Was liest du? – Ich lese ein Buch.'),
    gap('Ellos ___ pan y queso.', ['venden', 'vendemos', 'vende'], 0, 'Sie verkaufen Brot und Käse.'),
    gap('¿___ la ventana, por favor?', ['Abres', 'Abro', 'Abrimos'], 0, 'Machst du bitte das Fenster auf?'),
    gap('Nosotros ___ el piso.', ['compartimos', 'compartís', 'comparten'], 0, 'Wir teilen uns die Wohnung.'),
    gap('Creo ___ sí.', ['que', 'qué', 'y'], 0, 'Ich glaube schon.', { why: '`que` (dass) ohne Akzent. `qué` mit Akzent ist das Fragewort.' }),
    typeIn('Tippe die richtige Form von comer.', ['coméis'], { es: '¿Vosotros ___ pescado?', de: 'Esst ihr Fisch?' }),
    typeIn('Tippe die richtige Form von escribir.', ['escribimos'], { es: 'Nosotros ___ en español.', de: 'Wir schreiben auf Spanisch.' }),
    translate('Wir trinken Wasser.', ['Bebemos agua.', 'Bebéis agua.', 'Beben agua.'], 0),
    translate('Ich bekomme eine E-Mail.', ['Recibo un correo electrónico.', 'Recibe un correo electrónico.', 'Recibimos un correo electrónico.'], 0),
    order('¿Dónde vivís vosotros?', 'Wo wohnt ihr?'),
    err('Nosotros vivemos en Madrid.', 1, 'vivimos', 'Wir wohnen in Madrid.', '-ir-Verben: `nosotros vivimos`.'),
    err('Ellos come pan.', 1, 'comen', 'Sie essen Brot.', '`ellos` → `comen`.'),
    match('Welche Form passt?', [
      ['yo', { es: 'vivo' }],
      ['nosotros', { es: 'vivimos' }],
      ['vosotros', { es: 'vivís' }],
      ['ellos', { es: 'viven' }],
    ]),
    tf('Pablo corre en la playa.', true, { em: '🏃' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Carmen', es: '¿Dónde vivís?' },
          { who: 'Julia', es: 'Vivimos en Sevilla. Compartimos un piso.' },
          { who: 'Carmen', es: '¿Y qué estudiáis?' },
          { who: 'Julia', es: 'Yo estudio español y Lena aprende inglés.' },
        ],
      },
      [
        { q: 'Wo wohnen Julia und Lena?', opts: ['in Sevilla', 'in Madrid', 'in Málaga'], a: 0 },
        { q: 'Was lernt Lena?', opts: ['Englisch', 'Spanisch', 'Deutsch'], a: 0 },
      ],
    ),
    gap('¿Qué ___ usted? – Agua, por favor.', ['bebe', 'bebes', 'bebo'], 0, 'Was trinken Sie? – Wasser, bitte.'),
  ),
  test: ex(
    gap('¿Vosotros ___ libros en español?', ['leéis', 'leemos', 'leen'], 0, 'Lest ihr Bücher auf Spanisch?'),
    meaning('Creo que no.', ['Ich glaube nicht.', 'Ich glaube schon.', 'Ich weiß nicht.'], 0),
    translate('Wir wohnen in Spanien.', ['Vivimos en España.', 'Vivís en España.', 'Viven en España.'], 0),
    compare(['Ellos venden pan.', 'Ellos vendéis pan.'], 0),
    tf('Abro la puerta.', true, { de: 'Ich öffne die Tür.' }),
  ),
  summary: [
    '-er: -o, -es, -e, -emos, -éis, -en (como, comes, come …)',
    '-ir: -o, -es, -e, -imos, -ís, -en (vivo, vives, vive …)',
    'Unterschied nur bei `nosotros` und `vosotros`: comemos / vivimos, coméis / vivís.',
    '`Creo que sí / no.` = Ich glaube schon / nicht.',
  ],
});

// ---------------------------------------------------------------------------
const tener = lesson({
  id: 'a1-tener',
  title: 'Tengo hambre – tener',
  goal: 'Du kennst alle Formen von `tener` und sagst, was du hast und brauchst: `Tenemos dos hijos. Tengo hambre.`',
  intro: [
    '`tener` (haben) gehört zu den wichtigsten Verben überhaupt.',
    'Mit `tener` sagst du nicht nur, was du besitzt, sondern auch, ob dir kalt ist oder ob du Hunger hast.',
  ],
  words: [
    noun('hambre', 'el', 'hambre', 'Hunger', { aus: 'AM-bre', em: '😋', fem: true, pl: '-', note: 'Weiblich, aber mit `el` – wie `el agua`.' }),
    noun('sed', 'la', 'sed', 'Durst', { aus: 'SED', pl: '-' }),
    noun('sueno', 'el', 'sueño', 'Müdigkeit / Schlaf / Traum', { aus: 'SWE-njo', em: '😴' }),
    noun('prisa', 'la', 'prisa', 'Eile', { aus: 'PRI-sa', em: '⏱️', pl: '-' }),
    noun('frio', 'el', 'frío', 'Kälte', { aus: 'FRI-o', em: '🥶', pl: '-' }),
    noun('calor', 'el', 'calor', 'Hitze / Wärme', { aus: 'ka-LOR', em: '🥵', pl: '-' }),
    adj('mucho', 'mucho', 'viel', { aus: 'MU-tscho' }),
  ],
  known: ['tenemos', 'tenéis', 'tienen'],
  reuse: ['tener', 'tiempo', 'hijo', 'perro', 'coche'],
  skills: [{ id: 'a1-tener', title: 'tener: alle Formen und Wendungen', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'tener: alle Formen',
      table: {
        head: ['Person', 'tener', 'Deutsch'],
        rows: [
          ['yo', 'tengo', 'ich habe'],
          ['tú', 'tienes', 'du hast'],
          ['él / ella / usted', 'tiene', 'er / sie hat, Sie haben'],
          ['nosotros / nosotras', 'tenemos', 'wir haben'],
          ['vosotros / vosotras', 'tenéis', 'ihr habt'],
          ['ellos / ellas / ustedes', 'tienen', 'sie haben, Sie haben'],
        ],
        esCols: [0, 1],
      },
      tip: 'In `tienes`, `tiene`, `tienen` wird aus **e** ein **ie**. `tengo` ist ganz unregelmäßig. `tenemos` und `tenéis` sind regelmäßig.',
    },
    {
      title: 'tener = haben',
      examples: [
        { es: 'Tenemos dos hijos.', de: 'Wir haben zwei Kinder.' },
        { es: '¿Tenéis perro?', de: 'Habt ihr einen Hund?' },
        { es: 'Ellos tienen una casa en la playa.', de: 'Sie haben ein Haus am Strand.' },
        { es: 'No tengo tiempo.', de: 'Ich habe keine Zeit.' },
      ],
    },
    {
      title: 'Wo das Deutsche „sein“ sagt',
      text: [
        'Hunger und Durst „hat“ man wie im Deutschen.',
        'Aber auch Kälte, Hitze, Müdigkeit und Eile „hat“ man auf Spanisch:',
      ],
      pairs: [
        { de: 'Ich habe Hunger.', es: '{Tengo hambre}.' },
        { de: 'Ich habe Durst.', es: '{Tengo sed}.' },
        { de: 'Mir ist kalt.', es: '{Tengo frío}.' },
        { de: 'Mir ist heiß.', es: '{Tengo calor}.' },
        { de: 'Ich bin müde. (schläfrig)', es: '{Tengo sueño}.' },
        { de: 'Ich habe es eilig.', es: '{Tengo prisa}.' },
      ],
    },
    {
      title: 'mucho – viel',
      text: ['`mucho` passt sich an wie ein Adjektiv: `mucho frío`, `mucha sed`, `muchos años`, `muchas casas`.'],
      examples: [
        { es: 'Tengo mucho calor.', de: 'Mir ist sehr heiß.' },
        { es: 'Tenemos mucha prisa.', de: 'Wir haben es sehr eilig.' },
      ],
      warn: '`el hambre` ist weiblich – wie `el agua`. Deshalb sagt man `mucha hambre`.',
    },
  ],
  practice: ex(
    gap('Nosotros ___ dos hijos.', ['tenemos', 'tenéis', 'tienen'], 0, 'Wir haben zwei Kinder.'),
    gap('¿Vosotros ___ perro?', ['tenéis', 'tenemos', 'tienen'], 0, 'Habt ihr einen Hund?'),
    gap('Ellos ___ una casa en la playa.', ['tienen', 'tenemos', 'tiene'], 0, 'Sie haben ein Haus am Strand.'),
    gap('Tengo ___. ¡Agua, por favor!', ['sed', 'hambre', 'frío'], 0, 'Ich habe Durst. Wasser, bitte!'),
    gap('Tengo ___. ¿Comemos?', ['hambre', 'sed', 'prisa'], 0, 'Ich habe Hunger. Essen wir?'),
    gap('Tengo mucha ___.', ['sed', 'frío', 'calor'], 0, 'Ich habe großen Durst.', { why: '`mucha` ist weiblich – nur `la sed` passt.' }),
    situation('Im Winter, draußen: Dir ist sehr kalt.', ['Tengo mucho frío.', 'Soy frío.', 'Tengo mucho calor.'], 0),
    situation('Du musst schnell weg und sagst: „Ich habe es eilig.“', ['Tengo prisa.', 'Tengo sueño.', 'Tengo hambre.'], 0),
    translate('Mir ist heiß.', ['Tengo calor.', 'Soy calor.', 'Tengo frío.'], 0),
    translate('Wir haben keine Zeit.', ['No tenemos tiempo.', 'No tenéis tiempo.', 'No tienen tiempo.'], 0),
    err('Nosotros tienen hambre.', 1, 'tenemos', 'Wir haben Hunger.', '`nosotros` → `tenemos`.'),
    compare(['Tengo sueño.', 'Soy sueño.'], 0, { why: 'Müdigkeit „hat“ man: `tengo sueño`.' }),
    order('¿Tenéis hambre?', 'Habt ihr Hunger?'),
    match('Was passt?', [
      ['tengo hambre', 'ich habe Hunger'],
      ['tengo sed', 'ich habe Durst'],
      ['tengo frío', 'mir ist kalt'],
      ['tengo prisa', 'ich habe es eilig'],
    ]),
    tf('Tengo calor.', true, { em: '🥵' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Mamá', es: '¿Tenéis hambre?' },
          { who: 'Lucas', es: '¡Sí, mucha!' },
          { who: 'Sofía', es: 'Yo no. Tengo sed.' },
        ],
      },
      [
        { q: 'Wer hat Hunger?', opts: ['Lucas', 'Sofía', 'Mama'], a: 0 },
        { q: 'Was hat Sofía?', opts: ['Durst', 'Hunger', 'es eilig'], a: 0 },
      ],
    ),
    gap('¿Usted ___ prisa?', ['tiene', 'tienes', 'tengo'], 0, 'Haben Sie es eilig?'),
  ),
  test: ex(
    gap('Los niños ___ sueño.', ['tienen', 'tenéis', 'tiene'], 0, 'Die Kinder sind müde.'),
    meaning('Tengo mucho frío.', ['Mir ist sehr kalt.', 'Mir ist sehr heiß.', 'Ich habe großen Hunger.'], 0),
    translate('Habt ihr Durst?', ['¿Tenéis sed?', '¿Tenemos sed?', '¿Tengo sed?'], 0),
    compare(['Tengo mucha hambre.', 'Tengo mucho hambre.'], 0, { why: '`el hambre` ist weiblich → `mucha hambre`.' }),
    tf('Tenemos prisa.', true, { de: 'Wir haben es eilig.' }),
  ),
  summary: [
    '`tener`: tengo, tienes, tiene, tenemos, tenéis, tienen',
    '`tener hambre / sed / frío / calor / sueño / prisa` = Hunger, Durst haben · kalt, heiß sein · müde sein · es eilig haben',
    '`mucho, mucha, muchos, muchas` = viel(e) – `mucha hambre`',
  ],
});

// ---------------------------------------------------------------------------
const estar = lesson({
  id: 'a1-estar',
  title: '¿Cómo estás? – estar für das Befinden',
  goal: 'Du fragst, wie es jemandem geht, und sagst, wie es dir geht: `¿Cómo estás? – Estoy cansada.`',
  intro: [
    'Spanisch hat zwei Verben für **sein**: `ser` kennst du schon. Jetzt kommt `estar`.',
    'Mit `estar` sagst du, wie es dir **gerade** geht: müde, zufrieden, nervös …',
  ],
  words: [
    verb('estar', 'estar', 'sein (Befinden, Ort)', {
      aus: 'es-TAR',
      forms: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
      note: 'Achte auf die Akzente: `estás`, `está`, `estáis`, `están`.',
    }),
    adj('cansado', 'cansado', 'müde', { aus: 'kan-SA-do', em: '🥱' }),
    adj('contento', 'contento', 'froh / zufrieden', { aus: 'kon-TEN-to', em: '😊' }),
    adj('nervioso', 'nervioso', 'nervös', { aus: 'ner-BJO-so', em: '😬' }),
    adj('ocupado', 'ocupado', 'beschäftigt', { aus: 'o-ku-PA-do' }),
    adv('regular', 'regular', 'so lala / mittelmäßig', { aus: 'rre-gu-LAR', em: '😐' }),
  ],
  reuse: ['que-tal', 'bien', 'mal', 'muy'],
  skills: [{ id: 'a1-estar', title: 'estar für das Befinden', type: 'grammar' }],
  explain: [
    {
      title: '¿Cómo estás?',
      text: ['Du kennst schon `¿Qué tal?`. Genauso häufig ist `¿Cómo estás?` – mit dem Verb `estar`.'],
      pairs: [
        { de: 'Wie geht es dir?', es: '¿Cómo {estás}?' },
        { de: 'Mir geht es gut.', es: '{Estoy} bien.' },
        { de: 'Wie geht es Ihnen?', es: '¿Cómo {está} usted?' },
      ],
    },
    {
      title: 'estar: alle Formen',
      table: {
        head: ['Person', 'estar', 'Deutsch'],
        rows: [
          ['yo', 'estoy', 'ich bin'],
          ['tú', 'estás', 'du bist'],
          ['él / ella / usted', 'está', 'er / sie ist, Sie sind'],
          ['nosotros / nosotras', 'estamos', 'wir sind'],
          ['vosotros / vosotras', 'estáis', 'ihr seid'],
          ['ellos / ellas / ustedes', 'están', 'sie sind, Sie sind'],
        ],
        esCols: [0, 1],
      },
      tip: 'Achte auf die Akzente: `estás`, `está`, `estáis`, `están`.',
    },
    {
      title: 'Wie fühlst du dich?',
      text: ['Das Adjektiv passt sich an die Person an: Ein Mann ist `cansado`, eine Frau ist `cansada`.'],
      examples: [
        { es: 'Estoy cansado.', de: 'Ich bin müde.', em: '🥱' },
        { es: 'Ana está contenta.', de: 'Ana ist zufrieden.', em: '😊' },
        { es: 'Estamos un poco nerviosos.', de: 'Wir sind ein bisschen nervös.', em: '😬' },
        { es: '¿Estáis ocupados?', de: 'Seid ihr beschäftigt?' },
      ],
    },
    {
      title: 'Zwei Verben für „sein“',
      text: [
        'Mit `ser` sagst du, **wer** oder **was** jemand ist: `Soy Anna. Soy alemana.`',
        'Für das **Befinden** – wie es jemandem gerade geht – nimmt man `estar`: `Estoy cansada.`',
      ],
      tip: 'Den genauen Unterschied zwischen `ser` und `estar` lernst du später. Für jetzt reicht: Befinden = `estar`.',
    },
    {
      title: 'Antworten',
      table: {
        head: ['Antwort', 'Deutsch'],
        rows: [
          ['Muy bien.', 'Sehr gut.'],
          ['Bien.', 'Gut.'],
          ['Regular.', 'So lala.'],
          ['Mal.', 'Schlecht.'],
        ],
        esCols: [0],
      },
    },
  ],
  practice: ex(
    gap('¿Cómo ___? – Bien, gracias.', ['estás', 'estoy', 'está'], 0, 'Wie geht es dir? – Gut, danke.'),
    gap('Hoy ___ muy cansada.', ['estoy', 'estás', 'están'], 0, 'Heute bin ich sehr müde.'),
    gap('¿Cómo ___ usted?', ['está', 'estás', 'estoy'], 0, 'Wie geht es Ihnen?'),
    gap('Nosotros ___ contentos.', ['estamos', 'estáis', 'están'], 0, 'Wir sind zufrieden.'),
    gap('¿Vosotros ___ ocupados?', ['estáis', 'estamos', 'están'], 0, 'Seid ihr beschäftigt?'),
    gap('Lucía está ___.', ['cansada', 'cansado'], 0, 'Lucía ist müde.', FIX),
    situation('Jemand fragt: „¿Qué tal?“ Dir geht es so lala.', ['Regular.', 'Muy bien.', 'Encantado.'], 0),
    situation('Du fragst eine ältere Dame, wie es ihr geht.', ['¿Cómo está usted?', '¿Cómo estás?', '¿Cómo se llama usted?'], 0),
    translate('Wir sind müde.', ['Estamos cansados.', 'Somos cansados.', 'Estáis cansados.'], 0),
    compare(['Estoy cansada.', 'Soy cansada.'], 0, { why: 'Befinden mit `estar`.' }),
    err('Pablo están contento.', 1, 'está', 'Pablo ist zufrieden.', 'Pablo (er) → `está`.'),
    order('¿Cómo estáis vosotros?', 'Wie geht es euch?'),
    match('Wie geht es ihnen?', [
      [{ es: 'Estoy contento.' }, { em: '😊' }],
      [{ es: 'Estoy cansado.' }, { em: '🥱' }],
      [{ es: 'Estoy nervioso.' }, { em: '😬' }],
    ]),
    tf('Estoy cansado.', true, { em: '🥱' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: 'Hola, Lucía, ¿cómo estás?' },
          { who: 'Lucía', es: 'Regular. Estoy muy cansada. ¿Y tú?' },
          { who: 'Pablo', es: 'Muy bien. Estoy muy contento: ¡tengo un piso nuevo!' },
        ],
      },
      [
        { q: 'Wie geht es Lucía?', opts: ['so lala – sie ist müde', 'sehr gut', 'schlecht – sie hat Hunger'], a: 0 },
        { q: 'Warum ist Pablo zufrieden?', opts: ['Er hat eine neue Wohnung.', 'Er hat ein neues Auto.', 'Er hat Geburtstag.'], a: 0 },
      ],
    ),
    gap('Los niños ___ nerviosos.', ['están', 'estáis', 'estamos'], 0, 'Die Kinder sind nervös.'),
  ),
  test: ex(
    meaning('¿Cómo está usted?', ['Wie geht es Ihnen?', 'Wie heißen Sie?', 'Woher kommen Sie?'], 0),
    gap('¿___ bien? – Sí, estamos bien.', ['Estáis', 'Estamos', 'Están'], 0, 'Geht es euch gut? – Ja, uns geht es gut.'),
    translate('Ana ist nervös.', ['Ana está nerviosa.', 'Ana estás nerviosa.', 'Ana está nervioso.'], 0),
    compare(['Estamos contentos.', 'Estamos contento.'], 0, { why: 'Mehrzahl: `contentos`.' }),
    tf('Estoy ocupada.', true, { de: 'Ich bin beschäftigt.' }),
  ),
  summary: [
    '`¿Cómo estás?` / `¿Cómo está usted?` = Wie geht es dir / Ihnen?',
    '`estar`: estoy, estás, está, estamos, estáis, están',
    'Befinden mit `estar`: `Estoy cansado / cansada.`',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const verbenAr = vocab({
  id: 'a1-k-verben-ar',
  after: 'a1-ar',
  title: 'Verben auf -ar',
  about: 'häufige Verben, die ihre Formen wie trabajar bilden',
  words: [
    V('buscar', 'busco', 'busca', 'suchen', 'bus-KAR', ['{Busco} un hotel en Madrid.', 'Ich suche ein Hotel in Madrid.'], { em: '🔍' }),
    V('esperar', 'espero', 'espera', 'warten', 'es-pe-RAR', ['{Espero} un taxi.', 'Ich warte auf ein Taxi.'], { em: '⌛' }),
    V('visitar', 'visito', 'visita', 'besuchen', 'bi-si-TAR', ['Hoy {visitamos} Toledo.', 'Heute besuchen wir Toledo.']),
    V('viajar', 'viajo', 'viaja', 'reisen', 'bja-CHAR', ['¿{Viajas} en coche o en autobús?', 'Reist du mit dem Auto oder mit dem Bus?']),
    V('bailar', 'bailo', 'baila', 'tanzen', 'bai-LAR', ['Lucía {baila} muy bien.', 'Lucía tanzt sehr gut.'], { em: '💃' }),
    V('cantar', 'canto', 'canta', 'singen', 'kan-TAR', ['Pablo {canta} una canción.', 'Pablo singt ein Lied.'], { em: '🎤' }),
    V('llamar', 'llamo', 'llama', 'anrufen / rufen', 'ja-MAR', ['Ana {llama} por teléfono.', 'Ana ruft an.']),
    V('ayudar', 'ayudo', 'ayuda', 'helfen', 'a-ju-DAR', ['¿Te {ayudo}?', 'Soll ich dir helfen?']),
    V('mirar', 'miro', 'mira', 'ansehen / schauen', 'mi-RAR', ['Los niños {miran} el libro.', 'Die Kinder schauen sich das Buch an.'], { em: '👀' }),
    V('pagar', 'pago', 'paga', 'bezahlen', 'pa-GAR', ['¿{Pagas} tú el café?', 'Bezahlst du den Kaffee?']),
    V('descansar', 'descanso', 'descansa', 'sich ausruhen', 'des-kan-SAR', ['Hoy {descanso} en casa.', 'Heute ruhe ich mich zu Hause aus.']),
    V('preparar', 'preparo', 'prepara', 'zubereiten / vorbereiten', 'pre-pa-RAR', ['Mamá {prepara} la cena.', 'Mama macht das Abendessen.']),
  ],
  notes: [
    {
      title: 'Alle regelmäßig',
      text: ['Alle diese Verben bilden ihre Formen wie `trabajar`: -o, -as, -a, -amos, -áis, -an.'],
      examples: [
        { es: 'Buscamos un piso.', de: 'Wir suchen eine Wohnung.' },
        { es: '¿Bailáis?', de: 'Tanzt ihr?' },
      ],
    },
  ],
});

const kurs = vocab({
  id: 'a1-k-kurs',
  after: 'a1-er-ir',
  title: 'Im Spanischkurs',
  about: 'Wörter für den Unterricht',
  words: [
    N('la', 'clase', 'Unterricht / Unterrichtsstunde', 'KLA-se', ['La {clase} de español es fácil.', 'Der Spanischunterricht ist leicht.']),
    N('el', 'curso', 'Kurs', 'KUR-so', ['El {curso} es en Madrid.', 'Der Kurs ist in Madrid.']),
    N('la', 'escuela', 'Schule', 'es-KWE-la', ['Los niños estudian en la {escuela}.', 'Die Kinder lernen in der Schule.'], { em: '🏫' }),
    N('la', 'pregunta', 'Frage', 'pre-GUN-ta', ['Tengo una {pregunta}.', 'Ich habe eine Frage.'], { em: '🙋' }),
    N('la', 'palabra', 'Wort', 'pa-LA-bra', ['¿Cómo se escribe la {palabra}?', 'Wie schreibt man das Wort?']),
    N('la', 'frase', 'Satz', 'FRA-se', ['Leo la {frase}.', 'Ich lese den Satz.']),
    N('la', 'página', 'Seite', 'PA-chi-na', ['Abrimos el libro en la {página} 20.', 'Wir schlagen das Buch auf Seite 20 auf.'], { em: '📄' }),
    N('el', 'ejemplo', 'Beispiel', 'e-CHEM-plo', ['Escribo un {ejemplo}.', 'Ich schreibe ein Beispiel.']),
    N('el', 'diccionario', 'Wörterbuch', 'dik-thjo-NA-rjo', ['Necesito un {diccionario}.', 'Ich brauche ein Wörterbuch.'], { em: '📕' }),
    N('el', 'bolígrafo', 'Kugelschreiber', 'bo-LI-gra-fo', ['¿Tienes un {bolígrafo}?', 'Hast du einen Kugelschreiber?'], { em: '🖊️' }),
    N('el', 'papel', 'Papier', 'pa-PEL', ['¿Tienes {papel}?', 'Hast du Papier?'], { em: '📃' }),
  ],
  notes: [
    {
      title: 'Wichtige Sätze im Kurs',
      examples: [
        { es: '¿Cómo se escribe?', de: 'Wie schreibt man das?' },
        { es: 'Más despacio, por favor.', de: 'Langsamer, bitte.' },
        { es: 'No entiendo la pregunta.', de: 'Ich verstehe die Frage nicht.' },
        { es: 'Tengo una pregunta.', de: 'Ich habe eine Frage.' },
      ],
    },
  ],
});

export const A1_CH2: ChapterDef = {
  id: 'a1-2',
  title: 'Personen und Verben',
  description: 'Alle Personen, `ser`, die Verben auf -ar, -er und -ir, `tener` und `estar`.',
  topics: [
    { id: 'a1-2-1', title: 'Alle Personen', lessons: [pronombres, ar] },
    { id: 'a1-2-2', title: 'Mehr Verben', lessons: [erIr, tener, estar] },
  ],
};

export const A1_CH2_VOCAB: Lesson[] = [verbenAr, kurs];
