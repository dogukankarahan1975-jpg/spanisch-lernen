// A1 – Kapitel 11: Kleidung (llevar, Angleichung der Farben, Größe und Anprobieren).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, compare, conj, err, ex, gap, match, meaning, noun, order, phrase, read, situation, tf, translate, verb } from '../../helpers';
import { A, N, P, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const ropa = lesson({
  id: 'a1-ropa',
  title: '¿Qué llevas? – Kleidung',
  goal: 'Du sagst, was du trägst: `Hoy llevo una camisa blanca y unos pantalones azules.`',
  intro: [
    'Hemd, Hose, Kleid, Jacke: In dieser Lektion lernst du die wichtigste Kleidung.',
    'Und du sagst mit `llevar`, was du anhast.',
  ],
  words: [
    noun('camisa', 'la', 'camisa', 'Hemd', { aus: 'ka-MI-sa', em: '👔' }),
    noun('camiseta', 'la', 'camiseta', 'T-Shirt', { aus: 'ka-mi-SE-ta', em: '👕' }),
    noun('pantalon', 'el', 'pantalón', 'Hose', { aus: 'pan-ta-LON', em: '👖', note: 'Auch in der Mehrzahl: `los pantalones` = die Hose.' }),
    noun('falda', 'la', 'falda', 'Rock', { aus: 'FAL-da' }),
    noun('vestido', 'el', 'vestido', 'Kleid', { aus: 'bes-TI-do', em: '👗' }),
    noun('chaqueta', 'la', 'chaqueta', 'Jacke', { aus: 'tscha-KE-ta', em: '🧥' }),
    noun('jersey', 'el', 'jersey', 'Pullover', { aus: 'cher-SEJ', pl: 'jerséis' }),
    noun('abrigo', 'el', 'abrigo', 'Mantel', { aus: 'a-BRI-go' }),
  ],
  reuse: ['llevar', 'ropa', 'zapato'],
  skills: [{ id: 'a1-ropa', title: 'Kleidung: llevar (tragen)', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'llevar = tragen',
      text: ['`llevar` kennst du schon als **mitnehmen**. Bei Kleidung heißt es **tragen, anhaben**.'],
      pairs: [
        { de: 'Ich trage ein weißes Hemd.', es: '{Llevo} una camisa blanca.' },
        { de: 'Was trägst du?', es: '¿Qué {llevas}?' },
      ],
    },
    {
      title: 'Kleidung',
      examples: [
        { es: 'la camisa', de: 'das Hemd', em: '👔' },
        { es: 'la camiseta', de: 'das T-Shirt', em: '👕' },
        { es: 'el pantalón', de: 'die Hose', em: '👖' },
        { es: 'el vestido', de: 'das Kleid', em: '👗' },
        { es: 'la chaqueta', de: 'die Jacke', em: '🧥' },
        { es: 'el jersey', de: 'der Pullover' },
      ],
    },
    {
      title: 'Die Hose – Einzahl oder Mehrzahl',
      text: [
        '**die Hose** heißt `el pantalón` oder `los pantalones` – beides ist richtig.',
        '`el jersey` (Pullover) hat eine besondere Mehrzahl: `los jerséis`.',
      ],
    },
    {
      title: 'Die Farbe steht hinter dem Kleidungsstück',
      examples: [
        { es: 'una camisa blanca', de: 'ein weißes Hemd' },
        { es: 'un vestido rojo', de: 'ein rotes Kleid' },
        { es: 'unos pantalones negros', de: 'eine schwarze Hose' },
      ],
    },
    {
      title: 'Wetter und Kleidung',
      examples: [
        { es: 'En invierno llevo abrigo.', de: 'Im Winter trage ich einen Mantel.' },
        { es: 'En verano llevo camiseta.', de: 'Im Sommer trage ich T-Shirts.' },
      ],
      tip: 'Oft steht die Kleidung nach `llevar` ohne Artikel: `Llevo abrigo.`',
    },
  ],
  practice: ex(
    gap('Hoy ___ una camisa blanca.', ['llevo', 'llevas', 'lleva'], 0, 'Heute trage ich ein weißes Hemd.'),
    gap('¿Qué ___ tú hoy?', ['llevas', 'llevo', 'llevan'], 0, 'Was trägst du heute?'),
    gap('En invierno llevo ___.', ['abrigo', 'camiseta', 'falda'], 0, 'Im Winter trage ich einen Mantel.'),
    gap('Lucía lleva un ___ rojo.', ['vestido', 'falda', 'camiseta'], 0, 'Lucía trägt ein rotes Kleid.'),
    gap('Pablo lleva unos ___ negros.', ['pantalones', 'pantalón', 'chaquetas'], 0, 'Pablo trägt eine schwarze Hose.'),
    gap('Tengo frío: necesito un ___.', ['jersey', 'camiseta', 'falda'], 0, 'Mir ist kalt: Ich brauche einen Pullover.'),
    situation('Es ist heiß. Was ziehst du an?', ['Una camiseta.', 'Un abrigo.', 'Un jersey.'], 0),
    translate('Sie trägt einen Rock.', ['Lleva una falda.', 'Lleva un falda.', 'Llevo una falda.'], 0),
    translate('zwei Pullover', ['dos jerséis', 'dos jersey', 'dos chaquetas'], 0),
    compare(['Llevo una chaqueta azul.', 'Llevo una azul chaqueta.'], 0, { why: 'Die Farbe steht hinter dem Nomen.' }),
    err('Lleva un camisa blanca.', 1, 'una', 'Er trägt ein weißes Hemd.', '`la camisa` → `una`.'),
    order('¿Qué llevas a la fiesta?', 'Was ziehst du zur Party an?'),
    match('Kleidung', [
      ['la camisa', { em: '👔' }],
      ['la camiseta', { em: '👕' }],
      ['el vestido', { em: '👗' }],
      ['la chaqueta', { em: '🧥' }],
    ]),
    tf('el pantalón', true, { em: '👖' }),
  ),
  review: ex(
    read(
      { text: ['Hoy hace frío. Ana lleva un abrigo negro, un jersey gris y unos pantalones azules. Su hermana Lucía lleva una falda y una chaqueta roja.'] },
      [
        { q: 'Was trägt Ana?', opts: ['einen schwarzen Mantel, einen grauen Pullover und eine blaue Hose', 'einen Rock und eine rote Jacke', 'ein T-Shirt'], a: 0 },
        { q: 'Welche Farbe hat Lucías Jacke?', opts: ['rot', 'schwarz', 'grau'], a: 0 },
      ],
    ),
    gap('¿Llevas ___ hoy? – No, hace calor.', ['chaqueta', 'camiseta', 'falda'], 0, 'Trägst du heute eine Jacke? – Nein, es ist warm.'),
  ),
  test: ex(
    meaning('Llevo un vestido.', ['Ich trage ein Kleid.', 'Ich kaufe ein Kleid.', 'Ich habe kein Kleid.'], 0),
    gap('En verano llevo ___.', ['camiseta', 'abrigo', 'jersey'], 0, 'Im Sommer trage ich T-Shirts.'),
    translate('der Mantel', ['el abrigo', 'la chaqueta', 'el jersey'], 0),
    compare(['una falda negra', 'una negra falda'], 0),
    tf('la camiseta', true, { em: '👕' }),
  ),
  summary: [
    '`llevar` = tragen: `Llevo una camisa blanca.`',
    '`la camisa` · `la camiseta` · `el pantalón` · `la falda` · `el vestido` · `la chaqueta` · `el jersey` · `el abrigo`',
    'Die Farbe steht hinter dem Nomen: `una falda negra`',
  ],
});

// ---------------------------------------------------------------------------
const concordancia = lesson({
  id: 'a1-concordancia',
  title: 'Una falda roja, unos zapatos negros – Farben passen sich an',
  goal: 'Du passt Farben an das Nomen an: `una falda roja`, `unos zapatos negros`, `una camiseta rosa`.',
  intro: [
    'Farben sind Adjektive. Sie passen sich an das Nomen an – wie `alto` und `alta`.',
    'Dazu lernst du neue Farben und **hell** und **dunkel**.',
  ],
  words: [
    adj('naranja-farbe', 'naranja', 'orange', { aus: 'na-RAN-cha', sw: '#F28C28' }),
    adj('rosa-farbe', 'rosa', 'rosa', { aus: 'RRO-sa', sw: '#F4A6C6' }),
    adj('marron', 'marrón', 'braun', { aus: 'ma-RRON', sw: '#8B5A2B' }),
    adj('morado', 'morado', 'lila / violett', { aus: 'mo-RA-do', sw: '#7E57C2' }),
    adj('claro-hell', 'claro', 'hell', { aus: 'KLA-ro' }),
    adj('oscuro', 'oscuro', 'dunkel', { aus: 'os-KU-ro' }),
  ],
  reuse: ['rojo', 'blanco', 'negro', 'verde', 'azul', 'gris'],
  skills: [{ id: 'a1-concordancia', title: 'Angleichung der Adjektive (Farben)', type: 'grammar' }],
  explain: [
    {
      title: 'Das Adjektiv passt sich an',
      text: ['Farben auf -o haben vier Formen – männlich oder weiblich, Einzahl oder Mehrzahl.'],
      table: {
        head: ['männlich', 'weiblich'],
        rows: [
          ['el vestido rojo', 'la falda roja'],
          ['los zapatos rojos', 'las faldas rojas'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Farben auf -e und auf Konsonant',
      text: ['Diese Farben haben keine weibliche Form – nur Einzahl und Mehrzahl.'],
      table: {
        head: ['Einzahl', 'Mehrzahl'],
        rows: [
          ['verde', 'verdes'],
          ['azul', 'azules'],
          ['gris', 'grises'],
          ['marrón', 'marrones'],
        ],
        esCols: [0, 1],
      },
      examples: [{ es: 'una falda verde, unos zapatos azules', de: 'ein grüner Rock, blaue Schuhe' }],
    },
    {
      title: 'naranja und rosa',
      text: ['`naranja` und `rosa` haben nur **eine** Form für männlich und weiblich: `un jersey naranja`, `una camiseta rosa`.'],
    },
    {
      title: 'hell und dunkel',
      text: [
        '**hellblau** = `azul claro`, **dunkelgrün** = `verde oscuro` – das Wort für hell oder dunkel steht hinter der Farbe.',
        'Dann bleibt die Farbe unverändert: `una camisa azul claro`.',
      ],
    },
    {
      title: 'Männlich und weiblich zusammen',
      text: ['Gehören männliche und weibliche Nomen zusammen, nimmt man die männliche Mehrzahl:'],
      examples: [{ es: 'La camisa y el pantalón son blancos.', de: 'Das Hemd und die Hose sind weiß.' }],
    },
  ],
  practice: ex(
    gap('Lleva una falda ___.', ['roja', 'rojo', 'rojos'], 0, 'Sie trägt einen roten Rock.'),
    gap('Tengo unos zapatos ___.', ['negros', 'negras', 'negro'], 0, 'Ich habe schwarze Schuhe.'),
    gap('Me gusta la camiseta ___.', ['verde', 'verdes'], 0, 'Mir gefällt das grüne T-Shirt.', FIX),
    gap('Las chaquetas ___ son caras.', ['marrones', 'marrón'], 0, 'Die braunen Jacken sind teuer.', FIX),
    gap('Busco un jersey ___.', ['naranja', 'naranjas'], 0, 'Ich suche einen orangefarbenen Pullover.', FIX),
    gap('La camisa y el pantalón son ___.', ['blancos', 'blancas', 'blanco'], 0, 'Das Hemd und die Hose sind weiß.'),
    situation('Du beschreibst das Kleid deiner Schwester: Es ist lila.', ['Lleva un vestido morado.', 'Lleva un vestido morada.', 'Lleva una vestido morado.'], 0),
    translate('hellblau', ['azul claro', 'claro azul', 'azul oscuro'], 0),
    translate('die grauen Hosen', ['los pantalones grises', 'los pantalones gris', 'las pantalones grises'], 0),
    compare(['una camiseta rosa', 'una camiseta rosas'], 0),
    err('Tengo dos camisas blancos.', 3, 'blancas', 'Ich habe zwei weiße Hemden.', '`camisas` ist weiblich → `blancas`.'),
    order('Llevo una chaqueta verde oscuro.', 'Ich trage eine dunkelgrüne Jacke.'),
    match('Farben', [
      ['naranja', { sw: '#F28C28' }],
      ['rosa', { sw: '#F4A6C6' }],
      ['marrón', { sw: '#8B5A2B' }],
      ['morado', { sw: '#7E57C2' }],
    ]),
    tf('morado', true, { sw: '#7E57C2' }),
  ),
  review: ex(
    read(
      {
        text: [
          'En la tienda hay muchas cosas bonitas: camisetas rosas, vestidos morados, jerséis naranjas y abrigos marrones. Lucía compra un vestido azul oscuro.',
        ],
      },
      [
        { q: 'Was kauft Lucía?', opts: ['ein dunkelblaues Kleid', 'ein rosa T-Shirt', 'einen braunen Mantel'], a: 0 },
        { q: 'Welche Farbe haben die Mäntel?', opts: ['braun', 'orange', 'lila'], a: 0 },
      ],
    ),
    gap('Los ojos de Ana son ___.', ['verdes', 'verde'], 0, 'Anas Augen sind grün.', FIX),
  ),
  test: ex(
    meaning('una falda marrón', ['ein brauner Rock', 'ein roter Rock', 'ein lila Rock'], 0),
    gap('Tengo dos camisetas ___.', ['azules', 'azul'], 0, 'Ich habe zwei blaue T-Shirts.', FIX),
    translate('ein rosa Hemd', ['una camisa rosa', 'un camisa rosa', 'una camisa rosas'], 0),
    compare(['unos pantalones negros', 'unos pantalones negras'], 0),
    tf('marrón', true, { sw: '#8B5A2B' }),
  ),
  summary: [
    'Farben auf -o: vier Formen – `rojo, roja, rojos, rojas`',
    'Farben auf -e / Konsonant: `verde, verdes` · `azul, azules` · `marrón, marrones`',
    '`naranja`, `rosa`: gleich für männlich und weiblich',
    '`azul claro` hellblau · `verde oscuro` dunkelgrün',
  ],
});

// ---------------------------------------------------------------------------
const talla = lesson({
  id: 'a1-talla',
  title: '¿Qué talla tiene? – Kleidung kaufen',
  goal: 'Du kaufst Kleidung: `¿Tiene una talla más grande? – Me queda bien. Me lo llevo.`',
  intro: [
    'Im Kleidungsgeschäft brauchst du die richtige Größe – und die Umkleidekabine.',
    'Und du sagst, ob dir etwas passt: Dafür gibt es wieder ein Verb, das wie `gustar` funktioniert.',
  ],
  words: [
    noun('talla', 'la', 'talla', 'Größe (Kleidung)', { aus: 'TA-ja' }),
    verb('probarse', 'probarse', 'anprobieren', { aus: 'pro-BAR-se', forms: conj('probarse', 'me pruebo', 'se prueba') }),
    noun('probador', 'el', 'probador', 'Umkleidekabine', { aus: 'pro-ba-DOR' }),
    verb('quedar', 'quedar', 'passen / stehen (Kleidung)', { aus: 'ke-DAR', forms: ['queda', 'quedan'], note: 'Wie `gustar`: `me queda bien`.' }),
    adj('estrecho', 'estrecho', 'eng', { aus: 'es-TRE-tscho' }),
    adj('ancho', 'ancho', 'weit / breit', { aus: 'AN-tscho' }),
    phrase('las-rebajas', 'las rebajas', 'der Schlussverkauf', { aus: 'las rre-BA-chas' }),
  ],
  reuse: ['numero', 'lo', 'llevar', 'grande', 'pequeno'],
  skills: [{ id: 'a1-talla', title: 'Kleidung kaufen: talla, probarse, quedar', type: 'communication' }],
  explain: [
    {
      title: '¿Qué talla tiene?',
      text: ['Bei Kleidung fragt man nach der `talla`, bei Schuhen nach dem `número`.'],
      examples: [
        { es: '– ¿Qué talla tiene? – La 40.', de: '– Welche Größe haben Sie? – 40.' },
        { es: '¿Tienen esta camisa en la talla 42?', de: 'Haben Sie dieses Hemd in Größe 42?' },
        { es: '¿Qué número tiene? – El 39.', de: 'Welche Schuhgröße haben Sie? – 39.' },
      ],
    },
    {
      title: 'probarse – anprobieren',
      text: ['`probarse` ist reflexiv und hat o → ue: `me pruebo`, `te pruebas`, `se prueba`.'],
      examples: [
        { es: '¿Dónde están los probadores?', de: 'Wo sind die Umkleidekabinen?' },
        { es: 'Me pruebo el vestido.', de: 'Ich probiere das Kleid an.' },
      ],
    },
    {
      title: 'quedar – passen (wie gustar)',
      text: ['`quedar` funktioniert wie `gustar` und `doler`: `me queda` (eine Sache), `me quedan` (mehrere).'],
      pairs: [
        { de: 'Der Rock ist mir zu groß.', es: 'La falda me {queda} grande.' },
        { de: 'Die Schuhe passen mir gut.', es: 'Los zapatos me {quedan} bien.' },
        { de: 'Das steht dir sehr gut.', es: 'Te {queda} muy bien.' },
      ],
    },
    {
      title: 'Zu eng, zu weit',
      examples: [
        { es: 'Me queda estrecho.', de: 'Es ist mir zu eng.' },
        { es: 'Es un poco ancho.', de: 'Es ist ein bisschen weit.' },
        { es: '¿Tiene una talla más grande?', de: 'Haben Sie eine Nummer größer?' },
        { es: 'Me queda bien. Me lo llevo.', de: 'Es passt mir gut. Ich nehme es.' },
      ],
    },
    {
      title: 'Schlussverkauf',
      text: ['Im Januar und im Juli gibt es in Spanien `las rebajas` – den Schlussverkauf. Dann ist vieles billiger.'],
    },
  ],
  practice: ex(
    gap('¿Qué ___ tiene? – La 38.', ['talla', 'número', 'probador'], 0, 'Welche Größe haben Sie? – 38.'),
    gap('¿Dónde están los ___?', ['probadores', 'tallas', 'rebajas'], 0, 'Wo sind die Umkleidekabinen?'),
    gap('Me ___ la chaqueta.', ['pruebo', 'prueba', 'probamos'], 0, 'Ich probiere die Jacke an.'),
    gap('La falda me ___ grande.', ['queda', 'quedan'], 0, 'Der Rock ist mir zu groß.', FIX),
    gap('Los zapatos me ___ bien.', ['quedan', 'queda'], 0, 'Die Schuhe passen mir gut.', FIX),
    gap('El pantalón es muy ___: necesito una talla más grande.', ['estrecho', 'ancho', 'barato'], 0, 'Die Hose ist sehr eng: Ich brauche eine Nummer größer.'),
    situation('Du möchtest die Jacke eine Nummer größer.', ['¿Tiene una talla más grande?', '¿Tiene una talla más pequeña?', '¿Dónde está la talla?'], 0),
    situation('Die Hose passt perfekt. Was sagst du der Verkäuferin?', ['Me queda bien. Me lo llevo.', 'Me queda estrecho.', 'No me gusta nada.'], 0),
    translate('Das steht dir sehr gut.', ['Te queda muy bien.', 'Me queda muy bien.', 'Te gusta muy bien.'], 0),
    translate('Welche Schuhgröße haben Sie?', ['¿Qué número tiene?', '¿Qué talla número?', '¿Cuánto número tiene?'], 0),
    compare(['Me quedan grandes.', 'Me queda grandes.'], 0),
    err('Los pantalones me queda bien.', 3, 'quedan', 'Die Hose passt mir gut.', '`los pantalones` → Mehrzahl → `quedan`.'),
    order('¿Me pruebo este vestido?', 'Soll ich dieses Kleid anprobieren?'),
    match('Was passt?', [
      ['la talla', 'die Größe'],
      ['el probador', 'die Umkleidekabine'],
      ['estrecho', 'eng'],
      ['ancho', 'weit'],
    ]),
    tf('Me queda pequeño.', true, { de: 'Es ist mir zu klein.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Señora', es: 'Hola, ¿qué desea?' },
          { who: 'Anna', es: 'Busco una chaqueta negra.' },
          { who: 'Señora', es: '¿Qué talla tiene?' },
          { who: 'Anna', es: 'La 40.' },
          { who: 'Señora', es: 'Aquí tiene. Los probadores están allí.' },
          { who: 'Anna', es: 'Me queda un poco estrecha. ¿Tiene la 42?' },
        ],
      },
      [
        { q: 'Was sucht Anna?', opts: ['eine schwarze Jacke', 'einen schwarzen Rock', 'eine Hose'], a: 0 },
        { q: 'Warum möchte sie Größe 42?', opts: ['Die Jacke ist ein bisschen eng.', 'Die Jacke ist zu weit.', 'Die Farbe gefällt ihr nicht.'], a: 0 },
      ],
    ),
    gap('En enero hay ___.', ['rebajas', 'tallas', 'probadores'], 0, 'Im Januar ist Schlussverkauf.'),
  ),
  test: ex(
    meaning('Me queda grande.', ['Es ist mir zu groß.', 'Es gefällt mir sehr.', 'Ich nehme es.'], 0),
    gap('¿Te ___ los zapatos?', ['quedan', 'queda'], 0, 'Passen dir die Schuhe?', FIX),
    translate('die Umkleidekabine', ['el probador', 'la talla', 'el número'], 0),
    compare(['Me pruebo la falda.', 'Me prueba la falda.'], 0),
    tf('Te queda muy bien.', true, { de: 'Das steht dir sehr gut.' }),
  ),
  summary: [
    '`¿Qué talla tiene?` (Kleidung) · `¿Qué número tiene?` (Schuhe)',
    '`probarse` anprobieren · `el probador` Umkleidekabine',
    '`me queda bien / grande / estrecho` – wie `gustar`',
    '`¿Tiene una talla más grande?` · `Me lo llevo.`',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const kleidung2 = vocab({
  id: 'a1-k-kleidung',
  after: 'a1-ropa',
  title: 'Noch mehr Kleidung',
  about: 'Schuhe, Socken und Kleidung für jede Jahreszeit',
  words: [
    N('el', 'calcetín', 'Socke', 'kal-the-TIN', ['Llevo {calcetines} blancos.', 'Ich trage weiße Socken.'], { em: '🧦' }),
    N('la', 'bota', 'Stiefel', 'BO-ta', ['En invierno llevo {botas}.', 'Im Winter trage ich Stiefel.'], { em: '👢' }),
    N('la', 'zapatilla', 'Turnschuh / Hausschuh', 'tha-pa-TI-ja', ['Para el gimnasio necesito {zapatillas}.', 'Für das Fitnessstudio brauche ich Turnschuhe.'], { em: '👟' }),
    P('los vaqueros', 'die Jeans', 'los ba-KE-ros', ['Me gustan tus {vaqueros}.', 'Mir gefällt deine Jeans.']),
    N('la', 'bufanda', 'Schal', 'bu-FAN-da', ['Hace frío: llevo una {bufanda}.', 'Es ist kalt: Ich trage einen Schal.'], { em: '🧣' }),
    N('el', 'gorro', 'Mütze', 'GO-rro', ['El niño lleva un {gorro} rojo.', 'Das Kind trägt eine rote Mütze.']),
    N('el', 'bañador', 'Badeanzug / Badehose', 'ba-nja-DOR', ['Para la playa necesito un {bañador}.', 'Für den Strand brauche ich einen Badeanzug.'], { em: '🩱' }),
    N('el', 'pijama', 'Schlafanzug', 'pi-CHA-ma', ['Por la noche llevo {pijama}.', 'Nachts trage ich einen Schlafanzug.']),
    N('el', 'guante', 'Handschuh', 'GWAN-te', ['En invierno llevo {guantes}.', 'Im Winter trage ich Handschuhe.'], { em: '🧤' }),
    N('la', 'sandalia', 'Sandale', 'san-DA-lja', ['En verano llevo {sandalias}.', 'Im Sommer trage ich Sandalen.'], { em: '👡' }),
    N('el', 'traje', 'Anzug', 'TRA-che', ['Mi padre lleva {traje} para trabajar.', 'Mein Vater trägt zur Arbeit einen Anzug.']),
    N('la', 'blusa', 'Bluse', 'BLU-sa', ['Mi madre lleva una {blusa} blanca.', 'Meine Mutter trägt eine weiße Bluse.'], { em: '👚' }),
  ],
  notes: [
    {
      title: 'Achtung',
      text: [
        '`el pijama` ist männlich, obwohl es auf -a endet.',
        'Die Jeans heißen in Spanien `los vaqueros` – in der Mehrzahl.',
      ],
    },
  ],
});

const accesorios = vocab({
  id: 'a1-k-accesorios',
  after: 'a1-talla',
  title: 'Taschen und Schmuck',
  about: 'Taschen, Schmuck und Accessoires',
  words: [
    N('el', 'bolso', 'Handtasche', 'BOL-so', ['Mi {bolso} es negro.', 'Meine Handtasche ist schwarz.'], { em: '👜' }),
    N('el', 'anillo', 'Ring', 'a-NI-jo', ['Mi abuela lleva un {anillo} muy bonito.', 'Meine Großmutter trägt einen sehr schönen Ring.'], { em: '💍' }),
    N('el', 'cinturón', 'Gürtel', 'thin-tu-RON', ['Este {cinturón} me queda grande.', 'Dieser Gürtel ist mir zu groß.']),
    N('la', 'cartera', 'Geldbörse', 'kar-TE-ra', ['Mi dinero está en la {cartera}.', 'Mein Geld ist in der Geldbörse.'], { em: '👛' }),
    N('el', 'paraguas', 'Regenschirm', 'pa-RA-gwas', ['Llueve: necesito el {paraguas}.', 'Es regnet: Ich brauche den Regenschirm.'], { em: '☂️' }),
    N('la', 'mochila', 'Rucksack', 'mo-TSCHI-la', ['Los niños llevan una {mochila} al colegio.', 'Die Kinder tragen einen Rucksack zur Schule.'], { em: '🎒' }),
    N('el', 'collar', 'Halskette', 'ko-JAR', ['Este {collar} es muy caro.', 'Diese Halskette ist sehr teuer.'], { em: '📿' }),
    N('el', 'pendiente', 'Ohrring', 'pen-DJEN-te', ['Lucía lleva {pendientes} rojos.', 'Lucía trägt rote Ohrringe.']),
    N('la', 'moda', 'Mode', 'MO-da', ['Me gusta la {moda} española.', 'Mir gefällt die spanische Mode.']),
    A('elegante', 'elegant', 'e-le-GAN-te', ['Tu vestido es muy {elegante}.', 'Dein Kleid ist sehr elegant.']),
    N('el', 'sombrero', 'Hut', 'som-BRE-ro', ['En verano llevo {sombrero}.', 'Im Sommer trage ich einen Hut.'], { em: '👒' }),
    N('la', 'gorra', 'Kappe', 'GO-rra', ['El niño lleva una {gorra} azul.', 'Das Kind trägt eine blaue Kappe.'], { em: '🧢' }),
  ],
  notes: [
    {
      title: 'bolso oder bolsa?',
      text: [
        '`el bolso` ist die Handtasche, `la bolsa` die Tüte (zum Beispiel im Supermarkt).',
        '`el paraguas` (Regenschirm) hat in Einzahl und Mehrzahl dieselbe Form.',
      ],
    },
  ],
});

export const A1_CH11: ChapterDef = {
  id: 'a1-11',
  title: 'Kleidung',
  description: 'Kleidung mit `llevar`, Farben, die sich anpassen, und Kleidung kaufen.',
  topics: [{ id: 'a1-11-1', title: 'Kleidung', lessons: [ropa, concordancia, talla] }],
};

export const A1_CH11_VOCAB: Lesson[] = [kleidung2, accesorios];
