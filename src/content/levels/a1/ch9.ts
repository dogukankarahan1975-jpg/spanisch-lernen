// A1 – Kapitel 9: Stadt und Weg (ir a, en/a/de mit al/del, Verkehrsmittel, Imperativ für Wegbeschreibungen).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, compare, conj, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { A, N, O, P, V, vocab } from '../../vocab';

// ---------------------------------------------------------------------------
const ir = lesson({
  id: 'a1-ir',
  title: 'Voy al centro – ir',
  goal: 'Du sagst, wohin du gehst oder fährst: `Voy al trabajo. Vamos a Sevilla.`',
  intro: [
    'Gehen, fahren, fliegen – im Spanischen reicht dafür oft ein einziges Verb: `ir`.',
    'Es ist ganz unregelmäßig, aber du brauchst es jeden Tag.',
  ],
  words: [
    verb('ir', 'ir', 'gehen / fahren', { aus: 'IR', forms: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], note: 'Ganz unregelmäßig: voy, vas, va, vamos, vais, van.' }),
    other('adonde', 'adónde', 'wohin', { aus: 'a-DON-de' }),
    noun('centro', 'el', 'centro', 'Zentrum / Innenstadt', { aus: 'THEN-tro' }),
    noun('trabajo', 'el', 'trabajo', 'Arbeit / Job', { aus: 'tra-BA-cho' }),
    noun('estacion', 'la', 'estación', 'Bahnhof', { aus: 'es-ta-THJON', em: '🚉' }),
    noun('aeropuerto', 'el', 'aeropuerto', 'Flughafen', { aus: 'a-e-ro-PWER-to', em: '🛫' }),
  ],
  reuse: ['a', 'cine', 'playa', 'tren'],
  skills: [{ id: 'a1-ir', title: 'ir a + Ort (al)', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'ir: ganz unregelmäßig',
      table: {
        head: ['Person', 'ir', 'Deutsch'],
        rows: [
          ['yo', 'voy', 'ich gehe / fahre'],
          ['tú', 'vas', 'du gehst'],
          ['él / ella / usted', 'va', 'er / sie geht'],
          ['nosotros / nosotras', 'vamos', 'wir gehen'],
          ['vosotros / vosotras', 'vais', 'ihr geht'],
          ['ellos / ellas / ustedes', 'van', 'sie gehen'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'ir a + Ziel',
      text: ['Das Ziel steht nach `a`. Frage: **wohin?** = `¿adónde?`'],
      pairs: [
        { de: 'Ich gehe ins Kino.', es: '{Voy al} cine.' },
        { de: 'Wir fahren nach Sevilla.', es: '{Vamos a} Sevilla.' },
        { de: 'Wohin gehst du?', es: '¿{Adónde} vas?' },
      ],
    },
    {
      title: 'a + el = al',
      text: ['`a` und `el` verschmelzen zu `al` – wie `de + el = del`. Mit `la`, `los`, `las` bleibt alles getrennt.'],
      table: {
        head: ['a + …', 'wird zu'],
        rows: [
          ['a + el cine', 'al cine'],
          ['a + la playa', 'a la playa'],
          ['a + los bares', 'a los bares'],
          ['a + Madrid', 'a Madrid'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'gehen, fahren, fliegen = ir',
      text: [
        'Im Deutschen sagst du **gehen**, **fahren** oder **fliegen**. Im Spanischen reicht meist `ir`.',
        'Wie du reist, sagst du extra: `Voy a Madrid en tren.` (Ich fahre mit dem Zug nach Madrid.)',
      ],
      examples: [
        { es: '¿Adónde vas? – Voy al trabajo.', de: 'Wohin gehst du? – Ich gehe zur Arbeit.' },
        { es: 'Mis padres van al aeropuerto.', de: 'Meine Eltern fahren zum Flughafen.' },
        { es: 'Los domingos voy al centro.', de: 'Sonntags gehe ich in die Innenstadt.' },
      ],
    },
  ],
  practice: ex(
    gap('___ al cine esta noche.', ['Voy', 'Va', 'Vamos'], 0, 'Ich gehe heute Abend ins Kino.'),
    gap('¿Adónde ___ tú?', ['vas', 'va', 'voy'], 0, 'Wohin gehst du?'),
    gap('Nosotros ___ a la playa.', ['vamos', 'vais', 'van'], 0, 'Wir gehen an den Strand.'),
    gap('¿___ vosotros al concierto?', ['Vais', 'Vamos', 'Van'], 0, 'Geht ihr zum Konzert?'),
    gap('Voy ___ trabajo en autobús.', ['al', 'a el', 'a la'], 0, 'Ich fahre mit dem Bus zur Arbeit.', { why: '`a` + `el` = `al`.' }),
    gap('Mis padres van ___ estación.', ['a la', 'al', 'a el'], 0, 'Meine Eltern gehen zum Bahnhof.'),
    gap('¿___ vas? – Al centro.', ['Adónde', 'Dónde', 'Cuándo'], 0, 'Wohin gehst du? – In die Innenstadt.'),
    situation('Du sagst, dass du zum Flughafen fährst.', ['Voy al aeropuerto.', 'Voy a el aeropuerto.', 'Estoy en el aeropuerto.'], 0),
    translate('Wir fahren nach Valencia.', ['Vamos a Valencia.', 'Vamos en Valencia.', 'Vais a Valencia.'], 0),
    translate('Wohin gehen sie?', ['¿Adónde van?', '¿Dónde están?', '¿Adónde vamos?'], 0),
    compare(['Voy al museo.', 'Voy a el museo.'], 0),
    err('Vamos en Madrid el lunes.', 1, 'a', 'Wir fahren am Montag nach Madrid.', 'Wohin → `a`.'),
    order('¿Adónde vais el sábado?', 'Wohin geht ihr am Samstag?'),
    match('ir', [
      ['yo', { es: 'voy' }],
      ['tú', { es: 'vas' }],
      ['nosotros', { es: 'vamos' }],
      ['ellos', { es: 'van' }],
    ]),
    typeIn('Tippe die richtige Form von ir.', ['vamos'], { es: 'Nosotros ___ al mercado.', de: 'Wir gehen zum Markt.' }),
    tf('Voy a la estación.', true, { em: '🚉' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Ana', es: '¿Adónde vas?' },
          { who: 'Pablo', es: 'Voy al centro. ¿Y tú?' },
          { who: 'Ana', es: 'Voy al aeropuerto: hoy viajo a Berlín.' },
        ],
      },
      [
        { q: 'Wohin geht Pablo?', opts: ['in die Innenstadt', 'zum Flughafen', 'zum Bahnhof'], a: 0 },
        { q: 'Wohin reist Ana heute?', opts: ['nach Berlin', 'nach Bilbao', 'nach Madrid'], a: 0 },
      ],
    ),
    gap('Los niños ___ a la escuela.', ['van', 'vamos', 'va'], 0, 'Die Kinder gehen zur Schule.'),
  ),
  test: ex(
    meaning('¿Adónde vas?', ['Wohin gehst du?', 'Wo bist du?', 'Woher kommst du?'], 0),
    gap('Mañana ___ a Toledo.', ['voy', 'vas', 'van'], 0, 'Morgen fahre ich nach Toledo.'),
    translate('Ich gehe in den Park.', ['Voy al parque.', 'Voy a el parque.', 'Voy en el parque.'], 0),
    compare(['¿Vais a la fiesta?', '¿Vais al fiesta?'], 0, { why: '`la fiesta` → `a la`.' }),
    tf('Vamos al cine.', true, { de: 'Wir gehen ins Kino.' }),
  ),
  summary: [
    '`ir`: voy, vas, va, vamos, vais, van',
    '`ir a` + Ziel: `Voy a Sevilla.` · `a + el = al`: `Voy al cine.`',
    '`¿Adónde vas?` = Wohin gehst du?',
  ],
});

// ---------------------------------------------------------------------------
const enADe = lesson({
  id: 'a1-en-a-de',
  title: 'En, a, de – wo, wohin, woher',
  goal: 'Du unterscheidest `en` (wo), `a` (wohin) und `de` (woher): `Estoy en casa. Voy a casa. Vengo de casa.`',
  intro: [
    'Im Deutschen zeigt der Fall den Unterschied: **im** Kino – **ins** Kino.',
    'Im Spanischen gibt es dafür drei kleine Wörter: `en`, `a` und `de`.',
  ],
  words: [
    verb('venir', 'venir', 'kommen', { aus: 'be-NIR', forms: conj('venir', 'vengo', 'viene'), note: 'Wie `tener`: `vengo`, `vienes`, `viene` …' }),
    verb('llegar', 'llegar', 'ankommen', { aus: 'je-GAR', forms: conj('llegar') }),
    verb('entrar', 'entrar', 'hineingehen / eintreten', { aus: 'en-TRAR', forms: conj('entrar') }),
    other('hasta', 'hasta', 'bis', { aus: 'AS-ta' }),
  ],
  reuse: ['en', 'a', 'de', 'ir'],
  skills: [{ id: 'a1-en-a-de', title: 'en, a, de – wo, wohin, woher (al, del)', type: 'grammar' }],
  explain: [
    {
      title: 'Drei Fragen – drei kleine Wörter',
      table: {
        head: ['Frage', 'Wort', 'Beispiel', 'Deutsch'],
        rows: [
          ['¿Dónde?', 'en', 'Estoy en casa.', 'Ich bin zu Hause.'],
          ['¿Adónde?', 'a', 'Voy a casa.', 'Ich gehe nach Hause.'],
          ['¿De dónde?', 'de', 'Vengo de casa.', 'Ich komme von zu Hause.'],
        ],
        esCols: [0, 1, 2],
      },
    },
    {
      title: 'venir – kommen',
      table: {
        head: ['Person', 'venir', 'Deutsch'],
        rows: [
          ['yo', 'vengo', 'ich komme'],
          ['tú', 'vienes', 'du kommst'],
          ['él / ella / usted', 'viene', 'er / sie kommt'],
          ['nosotros / nosotras', 'venimos', 'wir kommen'],
          ['vosotros / vosotras', 'venís', 'ihr kommt'],
          ['ellos / ellas / ustedes', 'vienen', 'sie kommen'],
        ],
        esCols: [0, 1],
      },
      tip: 'Wie `tener`: unregelmäßige yo-Form (`vengo`) und e → ie (`vienes`, `viene`, `vienen`).',
    },
    {
      title: 'de + el = del',
      examples: [
        { es: 'Vengo del trabajo.', de: 'Ich komme von der Arbeit.' },
        { es: 'Salgo del cine a las diez.', de: 'Ich komme um zehn aus dem Kino.' },
        { es: 'El tren viene de Madrid.', de: 'Der Zug kommt aus Madrid.' },
      ],
    },
    {
      title: 'llegar a, entrar en, de … a / hasta',
      examples: [
        { es: 'Llego a Madrid a las diez.', de: 'Ich komme um zehn in Madrid an.' },
        { es: 'Entro en el banco.', de: 'Ich gehe in die Bank hinein.' },
        { es: 'Trabajo de nueve a cinco.', de: 'Ich arbeite von neun bis fünf.' },
        { es: 'Trabajo hasta las seis.', de: 'Ich arbeite bis sechs Uhr.' },
      ],
    },
    {
      title: 'im Kino – ins Kino',
      pairs: [
        { de: 'Ich bin im Kino.', es: 'Estoy {en} el cine.' },
        { de: 'Ich gehe ins Kino.', es: 'Voy {al} cine.' },
        { de: 'Ich komme aus dem Kino.', es: 'Vengo {del} cine.' },
      ],
    },
  ],
  practice: ex(
    gap('Estoy ___ casa.', ['en', 'a', 'de'], 0, 'Ich bin zu Hause.'),
    gap('Voy ___ casa.', ['a', 'en', 'de'], 0, 'Ich gehe nach Hause.'),
    gap('Vengo ___ trabajo.', ['del', 'de el', 'al'], 0, 'Ich komme von der Arbeit.'),
    gap('¿De dónde ___? – Del mercado.', ['vienes', 'vengo', 'viene'], 0, 'Woher kommst du? – Vom Markt.'),
    gap('El tren ___ a las tres.', ['llega', 'llegas', 'llegan'], 0, 'Der Zug kommt um drei an.'),
    gap('Trabajo ___ las seis.', ['hasta', 'desde', 'entre'], 0, 'Ich arbeite bis sechs Uhr.'),
    typeIn('Tippe die ich-Form von venir.', ['vengo'], { es: 'Yo ___ del trabajo.', de: 'Ich komme von der Arbeit.' }),
    situation('Du bist gerade im Supermarkt. Was sagst du am Telefon?', ['Estoy en el supermercado.', 'Voy al supermercado.', 'Vengo del supermercado.'], 0),
    situation('Du bist auf dem Weg zum Supermarkt.', ['Voy al supermercado.', 'Estoy en el supermercado.', 'Vengo del supermercado.'], 0),
    translate('Ich komme aus dem Kino.', ['Vengo del cine.', 'Vengo de el cine.', 'Voy al cine.'], 0),
    compare(['Estoy en Madrid.', 'Estoy a Madrid.'], 0),
    err('Llego en Madrid a las diez.', 1, 'a', 'Ich komme um zehn in Madrid an.', '`llegar a` + Ort.'),
    order('¿A qué hora llega el tren?', 'Um wie viel Uhr kommt der Zug an?'),
    match('Wo, wohin, woher?', [
      ['Estoy en casa.', 'Ich bin zu Hause.'],
      ['Voy a casa.', 'Ich gehe nach Hause.'],
      ['Vengo de casa.', 'Ich komme von zu Hause.'],
    ]),
    tf('Vengo del mercado.', true, { de: 'Ich komme vom Markt.' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Pablo vive en Toledo, pero trabaja en Madrid. Todos los días va a Madrid en tren. Sale de casa a las siete y llega al trabajo a las ocho y media. Vuelve a casa a las seis.',
        ],
      },
      [
        { q: 'Wo arbeitet Pablo?', opts: ['in Madrid', 'in Toledo', 'zu Hause'], a: 0 },
        { q: 'Wann kommt Pablo bei der Arbeit an?', opts: ['um 8:30', 'um 7:00', 'um 6:00'], a: 0 },
      ],
    ),
    gap('¿Vienes ___ la fiesta?', ['a', 'en', 'de'], 0, 'Kommst du zur Party?'),
  ),
  test: ex(
    meaning('Vengo del trabajo.', ['Ich komme von der Arbeit.', 'Ich gehe zur Arbeit.', 'Ich bin bei der Arbeit.'], 0),
    gap('¿Dónde estás? – ___ el parque.', ['En', 'A', 'De'], 0, 'Wo bist du? – Im Park.'),
    translate('Wir kommen um acht an.', ['Llegamos a las ocho.', 'Llegamos en las ocho.', 'Llegan a las ocho.'], 0),
    compare(['Vamos a la playa.', 'Vamos en la playa.'], 0),
    tf('Trabajo de nueve a cinco.', true, { de: 'Ich arbeite von neun bis fünf.' }),
  ),
  summary: [
    '`en` = wo · `a` = wohin · `de` = woher',
    '`a + el = al` · `de + el = del`',
    '`venir`: vengo, vienes, viene, venimos, venís, vienen',
    '`llegar a` ankommen in · `de … a` / `hasta` von … bis',
  ],
});

// ---------------------------------------------------------------------------
const transporte = lesson({
  id: 'a1-transporte',
  title: 'En metro, a pie – Verkehrsmittel',
  goal: 'Du sagst, womit du fährst, und kaufst eine Fahrkarte: `Voy en metro. Cojo el autobús.`',
  intro: [
    'Bus, Metro, Zug, Fahrrad: In spanischen Städten ist man viel mit öffentlichen Verkehrsmitteln unterwegs.',
    'Du lernst, womit man fährt – und ein typisch spanisches Verb dafür.',
  ],
  words: [
    noun('metro', 'el', 'metro', 'U-Bahn / Metro', { aus: 'ME-tro', em: '🚇' }),
    noun('avion', 'el', 'avión', 'Flugzeug', { aus: 'a-BJON', em: '✈️' }),
    noun('bicicleta', 'la', 'bicicleta', 'Fahrrad', { aus: 'bi-thi-KLE-ta', em: '🚲', forms: ['bici'] }),
    phrase('a-pie', 'a pie', 'zu Fuß', { aus: 'a PJE', em: '🚶' }),
    noun('billete', 'el', 'billete', 'Fahrkarte / Ticket', { aus: 'bi-JE-te', em: '🎫' }),
    noun('abono', 'el', 'abono', 'Monatskarte / Abo', { aus: 'a-BO-no' }),
    verb('coger', 'coger', 'nehmen (Bus, Zug …)', { aus: 'ko-CHER', forms: conj('coger', 'cojo', 'coge'), note: 'yo-Form mit j: `cojo`.' }),
    verb('conducir', 'conducir', '(Auto) fahren', { aus: 'kon-du-THIR', forms: conj('conducir', 'conduzco', 'conduce'), note: 'yo-Form: `conduzco`.' }),
  ],
  reuse: ['autobus', 'tren', 'coche', 'taxi'],
  skills: [{ id: 'a1-transporte', title: 'Verkehrsmittel: en metro, a pie, coger', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'Womit? – en',
      text: ['Im Deutschen: **mit dem** Bus. Im Spanischen: `en` + Verkehrsmittel – ohne Artikel.'],
      pairs: [
        { de: 'mit dem Bus', es: '{en} autobús' },
        { de: 'mit dem Zug', es: '{en} tren' },
        { de: 'mit dem Auto', es: '{en} coche' },
        { de: 'mit dem Flugzeug', es: '{en} avión' },
      ],
    },
    {
      title: 'a pie – zu Fuß',
      text: ['Ausnahme: **zu Fuß** = `a pie`. Das Fahrrad heißt `la bicicleta`, kurz `la bici`: `en bici`.'],
      examples: [
        { es: 'Voy al trabajo a pie.', de: 'Ich gehe zu Fuß zur Arbeit.' },
        { es: 'Los niños van al colegio en bici.', de: 'Die Kinder fahren mit dem Rad zur Schule.' },
      ],
    },
    {
      title: 'coger – typisch Spanien',
      text: [
        '**den Bus nehmen** heißt in Spanien `coger el autobús`. In Lateinamerika sagt man `tomar`.',
        'In der yo-Form wird g zu j: `cojo`.',
      ],
      examples: [
        { es: 'Cojo el metro todos los días.', de: 'Ich nehme jeden Tag die U-Bahn.' },
        { es: '¿Coges el autobús o vas a pie?', de: 'Nimmst du den Bus oder gehst du zu Fuß?' },
      ],
    },
    {
      title: 'conducir – selbst fahren',
      text: [
        '`ir en coche` = mit dem Auto fahren – egal, wer am Steuer sitzt.',
        '`conducir` = selbst fahren, am Steuer sitzen. yo-Form: `conduzco`.',
      ],
      examples: [{ es: 'Mi madre conduce muy bien.', de: 'Meine Mutter fährt sehr gut Auto.' }],
    },
    {
      title: 'Fahrkarten',
      text: [
        'Für Bus und Metro kauft man `un billete` (Einzelfahrschein) – oder eine Zeitkarte: `el abono`.',
        'Die spanische Eisenbahn heißt Renfe. In Madrid und Barcelona fährt man viel Metro.',
      ],
    },
  ],
  practice: ex(
    gap('Voy al trabajo ___ metro.', ['en', 'con', 'a'], 0, 'Ich fahre mit der U-Bahn zur Arbeit.'),
    gap('Voy al centro ___ pie.', ['a', 'en', 'con'], 0, 'Ich gehe zu Fuß in die Innenstadt.'),
    gap('___ el autobús a las ocho.', ['Cojo', 'Coge', 'Cogemos'], 0, 'Ich nehme den Bus um acht.'),
    gap('Quería un ___ de metro, por favor.', ['billete', 'abono', 'avión'], 0, 'Ich hätte gern eine Metro-Fahrkarte, bitte.'),
    gap('Mi madre ___ muy bien.', ['conduce', 'conduzco', 'conducen'], 0, 'Meine Mutter fährt sehr gut Auto.'),
    gap('Viajamos a Berlín en ___.', ['avión', 'pie', 'abono'], 0, 'Wir fliegen nach Berlin.'),
    situation('Du fragst eine Freundin, ob sie den Bus nimmt.', ['¿Coges el autobús?', '¿Conduces el autobús?', '¿Vas a pie el autobús?'], 0),
    translate('Ich fahre mit dem Fahrrad.', ['Voy en bicicleta.', 'Voy a bicicleta.', 'Voy de bicicleta.'], 0),
    translate('Ich fahre (selbst) Auto.', ['Conduzco.', 'Cojo.', 'Voy a pie.'], 0),
    compare(['Voy a pie.', 'Voy en pie.'], 0),
    err('Yo coges el metro.', 1, 'cojo', 'Ich nehme die U-Bahn.', '`yo` → `cojo` (mit j).'),
    order('¿Coges el metro o el autobús?', 'Nimmst du die U-Bahn oder den Bus?'),
    match('Womit?', [
      ['en metro', 'mit der U-Bahn'],
      ['en avión', 'mit dem Flugzeug'],
      ['en bicicleta', 'mit dem Fahrrad'],
      ['a pie', 'zu Fuß'],
    ]),
    typeIn('Tippe die ich-Form von conducir.', ['conduzco'], { es: 'Yo ___ todos los días.', de: 'Ich fahre jeden Tag Auto.' }),
    tf('Voy en bicicleta.', true, { em: '🚲' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Lucía', es: '¿Cómo vas al trabajo?' },
          { who: 'Thomas', es: 'En metro. Tengo un abono. ¿Y tú?' },
          { who: 'Lucía', es: 'Yo voy a pie. Vivo muy cerca.' },
        ],
      },
      [
        { q: 'Wie fährt Thomas zur Arbeit?', opts: ['mit der U-Bahn', 'mit dem Bus', 'zu Fuß'], a: 0 },
        { q: 'Warum geht Lucía zu Fuß?', opts: ['Sie wohnt ganz nah.', 'Sie hat kein Abo.', 'Sie mag die Metro nicht.'], a: 0 },
      ],
    ),
    gap('¿Tienes ___? – Sí, tengo abono.', ['billete', 'bicicleta', 'avión'], 0, 'Hast du eine Fahrkarte? – Ja, ich habe eine Monatskarte.'),
  ),
  test: ex(
    meaning('Cojo el tren.', ['Ich nehme den Zug.', 'Ich gehe zu Fuß.', 'Ich fahre Auto.'], 0),
    gap('Vamos ___ coche.', ['en', 'a', 'con'], 0, 'Wir fahren mit dem Auto.'),
    translate('zu Fuß', ['a pie', 'en pie', 'con pie'], 0),
    compare(['Yo conduzco.', 'Yo conduce.'], 0),
    tf('el avión', true, { em: '✈️' }),
  ),
  summary: [
    '`en` + Verkehrsmittel: `en metro`, `en tren`, `en coche`, `en avión`, `en bici` · aber: `a pie`',
    '`coger el autobús` = den Bus nehmen (Spanien) · yo: `cojo`',
    '`conducir` = selbst Auto fahren · yo: `conduzco`',
    '`el billete` Fahrkarte · `el abono` Monatskarte',
  ],
});

// ---------------------------------------------------------------------------
const imperativo = lesson({
  id: 'a1-imperativo',
  title: 'Gira a la derecha – den Weg beschreiben',
  goal: 'Du fragst nach dem Weg und beschreibst ihn: `Sigue todo recto y gira a la izquierda.`',
  intro: [
    'Wo ist der Bahnhof? Wie komme ich zum Museum?',
    'Für Wegbeschreibungen brauchst du den Imperativ – die Befehlsform. Für `tú` ist sie ganz leicht.',
  ],
  words: [
    noun('derecha', 'la', 'derecha', 'rechte Seite (a la derecha = rechts)', { aus: 'de-RE-tscha', em: '➡️' }),
    noun('izquierda', 'la', 'izquierda', 'linke Seite (a la izquierda = links)', { aus: 'ith-KJER-da', em: '⬅️' }),
    phrase('todo-recto', 'todo recto', 'geradeaus', { aus: 'TO-do RREK-to', em: '⬆️' }),
    verb('girar', 'girar', 'abbiegen', { aus: 'chi-RAR', forms: conj('girar') }),
    verb('seguir', 'seguir', 'weitergehen / folgen', { aus: 'se-GIR', forms: conj('seguir', 'sigo', 'sigue'), note: 'e → i: `sigo`, `sigues`, `sigue`.' }),
    verb('cruzar', 'cruzar', 'überqueren', { aus: 'kru-THAR', forms: conj('cruzar') }),
    noun('semaforo', 'el', 'semáforo', 'Ampel', { aus: 'se-MA-fo-ro', em: '🚦' }),
    adj('primero', 'primero', 'erster', { aus: 'pri-ME-ro', forms: ['primer'], note: 'Vor männlichen Nomen: `el primer piso`.' }),
  ],
  known: ['perdone', 'perdona', 'gire', 'siga', 'cruce', 'coja', 'tome', 'toma', 'vaya'],
  reuse: ['calle', 'plaza', 'coger', 'ir'],
  skills: [{ id: 'a1-imperativo', title: 'Imperativ für Wegbeschreibungen', type: 'grammar' }],
  explain: [
    {
      title: 'Nach dem Weg fragen',
      examples: [
        { es: 'Perdone, ¿dónde está la estación?', de: 'Entschuldigen Sie, wo ist der Bahnhof?' },
        { es: 'Perdona, ¿hay un banco por aquí?', de: 'Entschuldige, gibt es hier eine Bank?' },
        { es: '¿Cómo voy al centro?', de: 'Wie komme ich in die Innenstadt?' },
      ],
      tip: '`Perdone` (usted) und `Perdona` (tú) heißen „Entschuldigen Sie / Entschuldige“.',
    },
    {
      title: 'Imperativ mit tú = él-Form',
      text: ['Für `tú` sieht der Imperativ fast immer aus wie die él-Form: `gira`, `sigue`, `cruza`, `coge`, `toma`.'],
      pairs: [
        { de: 'Geh geradeaus!', es: '{Sigue} todo recto.' },
        { de: 'Bieg rechts ab!', es: '{Gira} a la derecha.' },
        { de: 'Überquer die Straße!', es: '{Cruza} la calle.' },
        { de: 'Nimm den Bus!', es: '{Coge} el autobús.' },
      ],
    },
    {
      title: 'Mit usted',
      text: ['Bei `usted` wechselt der Vokal am Ende: Aus **a** wird **e**, aus **e** wird **a**. Bei `ir` heißt es `vaya`.'],
      table: {
        head: ['tú', 'usted', 'Deutsch'],
        rows: [
          ['gira', 'gire', 'abbiegen'],
          ['sigue', 'siga', 'weitergehen'],
          ['cruza', 'cruce', 'überqueren'],
          ['coge', 'coja', 'nehmen'],
          ['toma', 'tome', 'nehmen'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Rechts, links, geradeaus',
      examples: [
        { es: 'a la derecha', de: 'rechts', em: '➡️' },
        { es: 'a la izquierda', de: 'links', em: '⬅️' },
        { es: 'todo recto', de: 'geradeaus', em: '⬆️' },
        { es: 'en el semáforo', de: 'an der Ampel', em: '🚦' },
        { es: 'la primera calle a la derecha', de: 'die erste Straße rechts' },
      ],
    },
    {
      title: 'Ein Weg',
      examples: [
        { es: '– Perdone, ¿dónde está el museo?', de: '– Entschuldigen Sie, wo ist das Museum?' },
        { es: '– Siga todo recto y gire a la izquierda en el semáforo.', de: '– Gehen Sie geradeaus und biegen Sie an der Ampel links ab.' },
        { es: '– El museo está al lado del banco.', de: '– Das Museum ist neben der Bank.' },
      ],
    },
  ],
  practice: ex(
    gap('___ todo recto.', ['Sigue', 'Sigo', 'Seguir'], 0, 'Geh geradeaus.'),
    gap('Gira a la ___ en el semáforo.', ['derecha', 'recto', 'calle'], 0, 'Bieg an der Ampel rechts ab.'),
    gap('___ la calle y gira a la izquierda.', ['Cruza', 'Cruzo', 'Cruzar'], 0, 'Überquer die Straße und bieg links ab.'),
    gap('Perdone, ¿___ está la estación?', ['dónde', 'adónde', 'qué'], 0, 'Entschuldigen Sie, wo ist der Bahnhof?'),
    gap('Tome la ___ calle a la derecha.', ['primera', 'primero', 'primer'], 0, 'Nehmen Sie die erste Straße rechts.'),
    gap('Señora, ___ todo recto.', ['siga', 'sigue', 'sigo'], 0, 'Gehen Sie geradeaus. (zu einer Dame)'),
    situation('Du fragst eine ältere Frau höflich nach dem Weg zum Museum.', ['Perdone, ¿dónde está el museo?', 'Oye, ¿dónde está el museo?', 'Perdone, ¿qué es el museo?'], 0),
    translate('Bieg links ab.', ['Gira a la izquierda.', 'Gira a la derecha.', 'Giras la izquierda.'], 0),
    translate('Gehen Sie bis zur Ampel.', ['Siga hasta el semáforo.', 'Sigue hasta el semáforo.', 'Siga en el semáforo.'], 0),
    pick('Du sprichst mit einem Freund. Welcher Satz passt?', ['Gira a la derecha.', 'Gire a la derecha.'], 0, { why: 'Mit `tú`: `gira`. Mit `usted`: `gire`.' }),
    pick('Du sprichst mit einem älteren Herrn. Welcher Satz passt?', ['Siga todo recto.', 'Sigue todo recto.'], 0, { why: 'Mit `usted`: `siga`.' }),
    err('Giras a la derecha en la plaza.', 0, 'Gira', 'Bieg am Platz rechts ab.', 'Imperativ mit tú: `gira`.'),
    order('Sigue todo recto y gira a la derecha.', 'Geh geradeaus und bieg rechts ab.'),
    match('Wohin?', [
      ['a la derecha', { em: '➡️' }],
      ['a la izquierda', { em: '⬅️' }],
      ['todo recto', { em: '⬆️' }],
    ]),
    tf('el semáforo', true, { em: '🚦' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Thomas', es: 'Perdone, ¿hay un banco por aquí?' },
          { who: 'Señora', es: 'Sí. Siga todo recto, cruce la plaza y tome la primera calle a la izquierda. El banco está al lado del bar.' },
          { who: 'Thomas', es: 'Muchas gracias.' },
        ],
      },
      [
        { q: 'Wo ist die Bank?', opts: ['neben der Bar', 'auf dem Platz', 'an der Ampel'], a: 0 },
        { q: 'Welche Straße soll Thomas nehmen?', opts: ['die erste links', 'die erste rechts', 'die zweite links'], a: 0 },
      ],
    ),
    gap('¿___ voy a la estación?', ['Cómo', 'Qué', 'Quién'], 0, 'Wie komme ich zum Bahnhof?'),
  ),
  test: ex(
    meaning('Gire a la derecha.', ['Biegen Sie rechts ab.', 'Biegen Sie links ab.', 'Gehen Sie geradeaus.'], 0),
    gap('Cruza la calle en el ___.', ['semáforo', 'derecha', 'recto'], 0, 'Überquer die Straße an der Ampel.'),
    translate('Nehmen Sie die erste Straße links.', ['Tome la primera calle a la izquierda.', 'Toma la primera calle a la derecha.', 'Tome el primero calle a la izquierda.'], 0),
    pick('Was heißt „todo recto“?', ['geradeaus', 'rechts', 'zurück'], 0, { lang: 'de' }),
    tf('Sigue todo recto.', true, { em: '⬆️' }),
  ),
  summary: [
    'Imperativ mit `tú` = él-Form: `gira`, `sigue`, `cruza`, `coge`, `toma`',
    'Mit `usted`: `gire`, `siga`, `cruce`, `coja`, `tome`',
    '`a la derecha` rechts · `a la izquierda` links · `todo recto` geradeaus · `el semáforo` Ampel',
    '`Perdone, ¿dónde está …?` = Entschuldigen Sie, wo ist …?',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const ciudad = vocab({
  id: 'a1-k-ciudad',
  after: 'a1-ir',
  title: 'In der Stadt',
  about: 'Gebäude und Orte in der Stadt',
  words: [
    N('el', 'ayuntamiento', 'Rathaus', 'a-jun-ta-MJEN-to', ['El {ayuntamiento} está en la plaza.', 'Das Rathaus ist am Platz.']),
    N('la', 'iglesia', 'Kirche', 'i-GLE-sja', ['La {iglesia} está al lado del parque.', 'Die Kirche ist neben dem Park.'], { em: '⛪' }),
    N('el', 'hospital', 'Krankenhaus', 'os-pi-TAL', ['Mi hermana trabaja en el {hospital}.', 'Meine Schwester arbeitet im Krankenhaus.'], { em: '🏥' }),
    N('la', 'policía', 'Polizei', 'po-li-THI-a', ['La {policía} está en la calle.', 'Die Polizei ist auf der Straße.'], { em: '🚓' }),
    P('correos', 'die Post (Postamt)', 'ko-RRE-os', ['Voy a {correos}.', 'Ich gehe zur Post.']),
    N('la', 'biblioteca', 'Bibliothek', 'bi-bljo-TE-ka', ['Estudio en la {biblioteca}.', 'Ich lerne in der Bibliothek.']),
    N('el', 'puente', 'Brücke', 'PWEN-te', ['El {puente} es muy grande.', 'Die Brücke ist sehr groß.'], { em: '🌉' }),
    N('la', 'esquina', 'Ecke', 'es-KI-na', ['El bar está en la {esquina}.', 'Die Bar ist an der Ecke.']),
    N('el', 'edificio', 'Gebäude', 'e-di-FI-thjo', ['Vivo en un {edificio} moderno.', 'Ich wohne in einem modernen Gebäude.']),
    N('el', 'colegio', 'Schule', 'ko-LE-chjo', ['Los niños van al {colegio} a las nueve.', 'Die Kinder gehen um neun zur Schule.']),
    N('la', 'gasolinera', 'Tankstelle', 'ga-so-li-NE-ra', ['¿Hay una {gasolinera} cerca?', 'Gibt es eine Tankstelle in der Nähe?'], { em: '⛽' }),
    N('el', 'cajero', 'Geldautomat', 'ka-CHE-ro', ['Necesito un {cajero}.', 'Ich brauche einen Geldautomaten.'], { em: '🏧' }),
  ],
  notes: [
    {
      title: 'Achtung',
      text: [
        '`el puente` (die Brücke) ist im Spanischen männlich.',
        'Zur Post geht man in Spanien zu `Correos` – so heißt die spanische Post.',
        'Eine Buchhandlung heißt `librería`, eine Bibliothek `biblioteca`.',
      ],
    },
  ],
});

const verkehr = vocab({
  id: 'a1-k-verkehr',
  after: 'a1-en-a-de',
  title: 'Unterwegs',
  about: 'Haltestellen, Verkehr und Parken',
  words: [
    N('la', 'parada', 'Haltestelle', 'pa-RA-da', ['La {parada} del autobús está aquí.', 'Die Bushaltestelle ist hier.'], { em: '🚏' }),
    N('el', 'andén', 'Bahnsteig', 'an-DEN', ['El tren sale del {andén} 3.', 'Der Zug fährt von Bahnsteig 3 ab.']),
    N('la', 'moto', 'Motorrad', 'MO-to', ['Mi hermano va al trabajo en {moto}.', 'Mein Bruder fährt mit dem Motorrad zur Arbeit.'], { em: '🏍️' }),
    N('el', 'tráfico', 'Verkehr', 'TRA-fi-ko', ['Hay mucho {tráfico} en el centro.', 'In der Innenstadt ist viel Verkehr.'], { pl: '-' }),
    N('el', 'atasco', 'Stau', 'a-TAS-ko', ['Hay un {atasco} en la calle.', 'In der Straße ist ein Stau.']),
    V('aparcar', 'aparco', 'aparca', 'parken', 'a-par-KAR', ['No encuentro dónde {aparcar}.', 'Ich finde keinen Parkplatz.'], { em: '🅿️' }),
    N('la', 'línea', 'Linie', 'LI-ne-a', ['La {línea} 2 va al centro.', 'Die Linie 2 fährt in die Innenstadt.']),
    N('el', 'horario', 'Fahrplan / Öffnungszeiten', 'o-RA-rjo', ['¿Tienes el {horario} de los trenes?', 'Hast du den Fahrplan der Züge?']),
    V('bajar', 'bajo', 'baja', 'aussteigen / hinuntergehen', 'ba-CHAR', ['{Bajo} en la próxima parada.', 'Ich steige an der nächsten Haltestelle aus.']),
    N('la', 'salida', 'Ausgang / Abfahrt', 'sa-LI-da', ['¿Dónde está la {salida}?', 'Wo ist der Ausgang?']),
    A('rápido', 'schnell', 'RRA-pi-do', ['El tren es muy {rápido}.', 'Der Zug ist sehr schnell.']),
    N('el', 'conductor', 'Fahrer', 'kon-duk-TOR', ['El {conductor} del autobús es muy amable.', 'Der Busfahrer ist sehr freundlich.']),
  ],
  notes: [
    {
      title: 'Achtung',
      text: [
        '`la moto` ist weiblich, obwohl es auf -o endet – es ist die Kurzform eines längeren weiblichen Wortes (Motorrad).',
        '`bajar` heißt aussteigen (aus Bus oder Zug) und hinuntergehen.',
      ],
    },
  ],
});

const reise = vocab({
  id: 'a1-k-reise',
  after: 'a1-transporte',
  title: 'Reisen',
  about: 'Urlaub, Gepäck und Sehenswürdigkeiten',
  words: [
    N('el', 'viaje', 'Reise', 'BJA-che', ['¡Buen {viaje}!', 'Gute Reise!']),
    N('la', 'maleta', 'Koffer', 'ma-LE-ta', ['Mi {maleta} es muy grande.', 'Mein Koffer ist sehr groß.'], { em: '🧳' }),
    P('las vacaciones', 'der Urlaub / die Ferien', 'las ba-ka-THJO-nes', ['En agosto tengo {vacaciones}.', 'Im August habe ich Urlaub.']),
    N('el', 'mapa', 'Landkarte / Stadtplan', 'MA-pa', ['¿Tienes un {mapa} de la ciudad?', 'Hast du einen Stadtplan?'], { em: '🗺️' }),
    N('la', 'reserva', 'Reservierung', 'rre-SER-ba', ['Tengo una {reserva} en el hotel.', 'Ich habe eine Reservierung im Hotel.']),
    N('el', 'turista', 'Tourist', 'tu-RIS-ta', ['En verano hay muchos {turistas}.', 'Im Sommer gibt es viele Touristen.']),
    N('el', 'pueblo', 'Dorf', 'PWE-blo', ['Mis abuelos viven en un {pueblo}.', 'Meine Großeltern wohnen in einem Dorf.']),
    N('el', 'equipaje', 'Gepäck', 'e-ki-PA-che', ['Mi {equipaje} está en el coche.', 'Mein Gepäck ist im Auto.'], { pl: '-' }),
    N('la', 'foto', 'Foto', 'FO-to', ['¿Hacemos una {foto}?', 'Machen wir ein Foto?'], { em: '📷' }),
    N('el', 'extranjero', 'Ausland / Ausländer', 'eks-tran-CHE-ro', ['Mi hermano vive en el {extranjero}.', 'Mein Bruder lebt im Ausland.']),
    N('la', 'costa', 'Küste', 'KOS-ta', ['En verano vamos a la {costa}.', 'Im Sommer fahren wir an die Küste.']),
  ],
  notes: [
    {
      title: 'Ausnahmen',
      text: [
        '`el mapa` und `el turista` sind männlich, obwohl sie auf -a enden. Eine Touristin ist `la turista`.',
        '`la foto` ist weiblich, obwohl es auf -o endet – es ist die Kurzform eines längeren weiblichen Wortes (Fotografie).',
      ],
    },
  ],
});

const kommunikation = vocab({
  id: 'a1-k-kommunikation',
  after: 'a1-imperativo',
  title: 'Telefon, Post und Internet',
  about: 'Computer, Handy, Nachrichten und Briefe',
  words: [
    N('el', 'ordenador', 'Computer', 'or-de-na-DOR', ['Trabajo con el {ordenador}.', 'Ich arbeite am Computer.'], { em: '💻' }),
    N('el', 'mensaje', 'Nachricht', 'men-SA-che', ['Te escribo un {mensaje}.', 'Ich schreibe dir eine Nachricht.'], { em: '💬' }),
    N('la', 'carta', 'Brief', 'KAR-ta', ['Recibo una {carta} de mi abuela.', 'Ich bekomme einen Brief von meiner Großmutter.'], { id: 'carta-brief', em: '✉️' }),
    N('el', 'sello', 'Briefmarke', 'SE-jo', ['Necesito un {sello} para la carta.', 'Ich brauche eine Briefmarke für den Brief.']),
    V('enviar', 'envío', 'envía', 'schicken / senden', 'en-BJAR', ['Te {envío} la dirección.', 'Ich schicke dir die Adresse.']),
    N('la', 'contraseña', 'Passwort', 'kon-tra-SE-nja', ['¿Cuál es la {contraseña} del wifi?', 'Wie ist das WLAN-Passwort?'], { em: '🔐' }),
    O('internet', 'Internet', 'in-ter-NET', ['Busco un piso en {internet}.', 'Ich suche eine Wohnung im Internet.']),
    N('la', 'llamada', 'Anruf', 'ja-MA-da', ['Tengo tres {llamadas} de Pablo.', 'Ich habe drei Anrufe von Pablo.'], { em: '📞' }),
    V('contestar', 'contesto', 'contesta', 'antworten / rangehen', 'kon-tes-TAR', ['Pablo no {contesta} el móvil.', 'Pablo geht nicht ans Handy.']),
    N('la', 'batería', 'Akku', 'ba-te-RI-a', ['Mi móvil no tiene {batería}.', 'Mein Handy hat keinen Akku mehr.'], { em: '🔋' }),
    N('el', 'cargador', 'Ladegerät', 'kar-ga-DOR', ['¿Tienes un {cargador}?', 'Hast du ein Ladegerät?'], { em: '🔌' }),
    N('la', 'pantalla', 'Bildschirm', 'pan-TA-ja', ['La {pantalla} es muy grande.', 'Der Bildschirm ist sehr groß.'], { em: '🖥️' }),
  ],
  notes: [
    {
      title: 'Achtung',
      text: [
        'In Spanien heißt der Computer `el ordenador`.',
        '`la carta` ist der Brief – und im Restaurant die Speisekarte.',
        '`enviar` hat einen Akzent auf dem i: `envío`, `envías`, `envía`.',
      ],
    },
  ],
});

export const A1_CH9: ChapterDef = {
  id: 'a1-9',
  title: 'Stadt und Weg',
  description: 'ir, en, a und de, Verkehrsmittel und Wegbeschreibungen mit dem Imperativ.',
  topics: [
    { id: 'a1-9-1', title: 'In der Stadt unterwegs', lessons: [ir, enADe] },
    { id: 'a1-9-2', title: 'Verkehr und Weg', lessons: [transporte, imperativo] },
  ],
};

export const A1_CH9_VOCAB: Lesson[] = [ciudad, verkehr, reise, kommunikation];
