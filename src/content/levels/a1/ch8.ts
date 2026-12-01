// A1 – Kapitel 8: Mein Tag und Freizeit (reflexive Verben, Stammwechsel, unregelmäßige yo-Form, gustar).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { compare, conj, err, ex, gap, match, meaning, noun, order, other, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { N, P, V, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const reflexivos = lesson({
  id: 'a1-reflexivos',
  title: 'Me levanto a las siete – reflexive Verben',
  goal: 'Du erzählst von deinem Morgen: `Me levanto a las siete, me ducho y desayuno.`',
  intro: [
    'Aufstehen, duschen, ins Bett gehen: Viele Verben für den Tagesablauf sind im Spanischen **reflexiv**.',
    'Du kennst das Muster schon von `me llamo`.',
  ],
  words: [
    verb('levantarse', 'levantarse', 'aufstehen', { aus: 'le-ban-TAR-se', forms: conj('levantarse', 'me levanto', 'se levanta') }),
    verb('ducharse', 'ducharse', 'duschen', { aus: 'du-TSCHAR-se', forms: conj('ducharse', 'me ducho', 'se ducha') }),
    verb('despertarse', 'despertarse', 'aufwachen', { aus: 'des-per-TAR-se', em: '⏰', forms: conj('despertarse', 'me despierto', 'se despierta') }),
    verb('acostarse', 'acostarse', 'ins Bett gehen', { aus: 'a-kos-TAR-se', em: '🛌', forms: conj('acostarse', 'me acuesto', 'se acuesta') }),
    verb('lavarse', 'lavarse', 'sich waschen', { aus: 'la-BAR-se', forms: conj('lavarse', 'me lavo', 'se lava') }),
    verb('desayunar', 'desayunar', 'frühstücken', { aus: 'de-sa-ju-NAR', forms: conj('desayunar') }),
  ],
  known: conj('llamarse', 'me llamo', 'se llama'),
  reuse: ['llamarse', 'manana-la', 'noche'],
  skills: [{ id: 'a1-reflexivos', title: 'Reflexive Verben (levantarse)', type: 'grammar' }],
  explain: [
    {
      title: 'Das Pronomen gehört dazu',
      text: [
        'Reflexive Verben enden im Infinitiv auf **-se**: `levantarse`.',
        'Beim Konjugieren steht das Pronomen vor dem Verb – wie bei `me llamo`.',
      ],
      pairs: [
        { de: 'Ich stehe um sieben auf.', es: '{Me levanto} a las siete.' },
        { de: 'Ich dusche.', es: '{Me ducho}.' },
        { de: 'Wäschst du dir die Hände?', es: '¿{Te lavas} las manos?' },
      ],
    },
    {
      title: 'Alle Formen: levantarse',
      table: {
        head: ['Person', 'levantarse', 'Deutsch'],
        rows: [
          ['yo', 'me levanto', 'ich stehe auf'],
          ['tú', 'te levantas', 'du stehst auf'],
          ['él / ella / usted', 'se levanta', 'er / sie steht auf'],
          ['nosotros / nosotras', 'nos levantamos', 'wir stehen auf'],
          ['vosotros / vosotras', 'os levantáis', 'ihr steht auf'],
          ['ellos / ellas / ustedes', 'se levantan', 'sie stehen auf'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Im Deutschen oft ohne „sich“',
      text: ['Viele Verben sind im Spanischen reflexiv, im Deutschen aber nicht:'],
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['levantarse', 'aufstehen'],
          ['despertarse', 'aufwachen'],
          ['acostarse', 'ins Bett gehen'],
          ['ducharse', 'duschen'],
          ['lavarse', 'sich waschen'],
        ],
        esCols: [0],
      },
      tip: '`me despierto` (e → ie) und `me acuesto` (o → ue) haben einen Stammwechsel. Mehr dazu in den nächsten Lektionen.',
    },
    {
      title: 'Mein Morgen',
      examples: [
        { es: 'Me despierto a las siete.', de: 'Ich wache um sieben auf.' },
        { es: 'Me levanto, me ducho y desayuno.', de: 'Ich stehe auf, dusche und frühstücke.' },
        { es: 'Por la noche me acuesto a las once.', de: 'Abends gehe ich um elf ins Bett.' },
      ],
      tip: '`desayunar` (frühstücken) ist nicht reflexiv.',
    },
  ],
  practice: ex(
    gap('___ levanto a las siete.', ['Me', 'Te', 'Se'], 0, 'Ich stehe um sieben auf.'),
    gap('¿A qué hora te ___?', ['levantas', 'levanto', 'levanta'], 0, 'Um wie viel Uhr stehst du auf?'),
    gap('Pablo ___ ducha por la mañana.', ['se', 'me', 'te'], 0, 'Pablo duscht morgens.'),
    gap('Nosotros ___ acostamos tarde.', ['nos', 'os', 'se'], 0, 'Wir gehen spät ins Bett.'),
    gap('¿Vosotros ___ levantáis temprano?', ['os', 'nos', 'se'], 0, 'Steht ihr früh auf?'),
    gap('Me ___ a las siete y media.', ['despierto', 'despiertas', 'despierta'], 0, 'Ich wache um halb acht auf.'),
    situation('Du sagst, dass du um elf Uhr ins Bett gehst.', ['Me acuesto a las once.', 'Me levanto a las once.', 'Acuesto a las once.'], 0),
    translate('Wir frühstücken um acht.', ['Desayunamos a las ocho.', 'Nos desayunamos a las ocho.', 'Desayunáis a las ocho.'], 0),
    translate('Die Kinder waschen sich die Hände.', ['Los niños se lavan las manos.', 'Los niños lavan las manos.', 'Los niños se lavan sus manos.'], 0),
    compare(['Me ducho por la mañana.', 'Ducho por la mañana.'], 0, { why: 'Das Pronomen `me` gehört dazu.' }),
    err('Yo se levanto a las seis.', 1, 'me', 'Ich stehe um sechs auf.', '`yo` → `me`.'),
    order('¿A qué hora te acuestas?', 'Um wie viel Uhr gehst du ins Bett?'),
    match('Ordne zu.', [
      ['levantarse', 'aufstehen'],
      ['despertarse', 'aufwachen'],
      ['acostarse', 'ins Bett gehen'],
      ['ducharse', 'duschen'],
    ]),
    typeIn('Tippe die richtige Form – mit Pronomen.', ['nos levantamos'], { es: 'Nosotros ___ a las ocho.', de: 'Wir stehen um acht auf.' }),
    tf('Me acuesto a las once.', true, { em: '🛌' }),
  ),
  review: ex(
    read(
      { text: ['Lucía se despierta a las seis y media. Se ducha y desayuna un café con una tostada. Trabaja de ocho a tres. Por la noche se acuesta a las once.'] },
      [
        { q: 'Was frühstückt Lucía?', opts: ['einen Kaffee und einen Toast', 'nichts', 'Churros'], a: 0 },
        { q: 'Wann geht Lucía ins Bett?', opts: ['um elf', 'um halb sieben', 'um drei'], a: 0 },
      ],
    ),
    gap('¿Cómo os ___?', ['llamáis', 'llamamos', 'llaman'], 0, 'Wie heißt ihr?'),
  ),
  test: ex(
    meaning('Me levanto temprano.', ['Ich stehe früh auf.', 'Ich gehe früh ins Bett.', 'Ich wache spät auf.'], 0),
    gap('Ellos ___ duchan por la noche.', ['se', 'nos', 'os'], 0, 'Sie duschen abends.'),
    translate('Um wie viel Uhr stehst du auf?', ['¿A qué hora te levantas?', '¿A qué hora se levantas?', '¿A qué hora levantas?'], 0),
    compare(['Nos acostamos a las doce.', 'Se acostamos a las doce.'], 0),
    tf('Desayuno a las ocho.', true, { de: 'Ich frühstücke um acht.' }),
  ),
  summary: [
    'Reflexive Verben: `me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan`',
    '`levantarse` aufstehen · `despertarse` aufwachen · `acostarse` ins Bett gehen · `ducharse` duschen · `lavarse` sich waschen',
  ],
});

// ---------------------------------------------------------------------------
const eIe = lesson({
  id: 'a1-e-ie',
  title: 'Quiero, empiezo – Stammwechsel e → ie',
  goal: 'Du konjugierst Verben mit Stammwechsel e → ie: `quiero`, `empiezo`, `prefiero`.',
  intro: [
    '`tener` und `querer` kennst du schon: tienes, quiero … Hier ändert sich ein Vokal im Stamm.',
    'Das passiert bei vielen wichtigen Verben – immer nach demselben Muster.',
  ],
  words: [
    verb('empezar', 'empezar', 'anfangen / beginnen', { aus: 'em-pe-THAR', forms: conj('empezar', 'empiezo', 'empieza') }),
    verb('cerrar', 'cerrar', 'schließen / zumachen', { aus: 'the-RRAR', forms: conj('cerrar', 'cierro', 'cierra') }),
    verb('preferir', 'preferir', 'lieber mögen / vorziehen', { aus: 'pre-fe-RIR', forms: conj('preferir', 'prefiero', 'prefiere') }),
    verb('entender', 'entender', 'verstehen', { aus: 'en-ten-DER', forms: conj('entender', 'entiendo', 'entiende') }),
    verb('pensar', 'pensar', 'denken', { aus: 'pen-SAR', forms: conj('pensar', 'pienso', 'piensa') }),
  ],
  known: conj('querer', 'quiero', 'quiere'),
  reuse: ['querer', 'tener', 'no-entiendo'],
  skills: [{ id: 'a1-e-ie', title: 'Stammwechsel e → ie', type: 'grammar' }],
  explain: [
    {
      title: 'Der Stamm ändert sich: e → ie',
      text: ['Bei manchen Verben wird das **e** im Stamm zu **ie** – aber nur, wenn die Betonung darauf liegt.'],
      table: {
        head: ['Person', 'querer', 'Deutsch'],
        rows: [
          ['yo', 'quiero', 'ich will'],
          ['tú', 'quieres', 'du willst'],
          ['él / ella / usted', 'quiere', 'er / sie will'],
          ['nosotros / nosotras', 'queremos', 'wir wollen'],
          ['vosotros / vosotras', 'queréis', 'ihr wollt'],
          ['ellos / ellas / ustedes', 'quieren', 'sie wollen'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Bei wir und ihr: kein Wechsel',
      text: [
        'Bei `nosotros` und `vosotros` liegt die Betonung auf der Endung. Deshalb bleibt das e: `queremos`, `queréis`.',
        'Merkhilfe: Die Formen mit Wechsel (yo, tú, él, ellos) bilden in der Tabelle die Form eines Schuhs.',
      ],
    },
    {
      title: 'Weitere Verben mit e → ie',
      table: {
        head: ['Verb', 'yo', 'Deutsch'],
        rows: [
          ['empezar', 'empiezo', 'anfangen'],
          ['cerrar', 'cierro', 'schließen'],
          ['preferir', 'prefiero', 'lieber mögen'],
          ['entender', 'entiendo', 'verstehen'],
          ['pensar', 'pienso', 'denken'],
        ],
        esCols: [0, 1],
      },
      tip: 'Auch `tener` hat e → ie: `tienes`, `tiene`, `tienen` – nur `tengo` ist anders.',
    },
    {
      title: 'Beispiele',
      examples: [
        { es: 'La clase empieza a las nueve.', de: 'Der Unterricht beginnt um neun.' },
        { es: '¿A qué hora cierra el supermercado?', de: 'Um wie viel Uhr schließt der Supermarkt?' },
        { es: 'Prefiero el té.', de: 'Ich trinke lieber Tee.' },
        { es: 'No entiendo la pregunta.', de: 'Ich verstehe die Frage nicht.' },
        { es: 'Queremos un piso con terraza.', de: 'Wir wollen eine Wohnung mit Terrasse.' },
      ],
    },
  ],
  practice: ex(
    gap('La clase ___ a las nueve.', ['empieza', 'empiezan', 'empezamos'], 0, 'Der Unterricht beginnt um neun.'),
    gap('¿A qué hora ___ el banco?', ['cierra', 'cierran', 'cerramos'], 0, 'Um wie viel Uhr schließt die Bank?'),
    gap('Nosotros ___ un piso grande.', ['queremos', 'quieren', 'quiero'], 0, 'Wir wollen eine große Wohnung.'),
    gap('No ___ la pregunta.', ['entiendo', 'entienden', 'entendemos'], 0, 'Ich verstehe die Frage nicht.'),
    gap('¿Café o té? – ___ té.', ['Prefiero', 'Prefieres', 'Preferimos'], 0, 'Kaffee oder Tee? – Lieber Tee.'),
    gap('¿Qué ___ vosotros?', ['pensáis', 'piensan', 'pienso'], 0, 'Was denkt ihr?'),
    typeIn('Tippe die richtige Form von cerrar.', ['cierro'], { es: 'Yo ___ la ventana.', de: 'Ich schließe das Fenster.' }),
    typeIn('Tippe die richtige Form von querer.', ['queremos'], { es: 'Nosotros ___ un café.', de: 'Wir möchten einen Kaffee.' }),
    translate('Verstehst du?', ['¿Entiendes?', '¿Entendéis?', '¿Entiende?'], 0),
    compare(['Ellos prefieren el vino.', 'Ellos prefiere el vino.'], 0),
    err('Yo quero un té.', 1, 'quiero', 'Ich möchte einen Tee.', 'e → ie: `quiero`.'),
    err('Nosotros empiezamos mañana.', 1, 'empezamos', 'Wir fangen morgen an.', 'Bei `nosotros` kein Stammwechsel: `empezamos`.'),
    order('¿A qué hora cierra la tienda?', 'Um wie viel Uhr schließt der Laden?'),
    match('e → ie', [
      ['querer', { es: 'quiero' }],
      ['empezar', { es: 'empiezo' }],
      ['cerrar', { es: 'cierro' }],
      ['pensar', { es: 'pienso' }],
    ]),
    tf('No entiendo.', true, { de: 'Ich verstehe nicht.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: '¿Comemos en un restaurante o en casa?' },
          { who: 'Lucía', es: 'Prefiero en casa. Hoy estoy cansada.' },
          { who: 'Pablo', es: 'Vale. ¿Qué quieres comer?' },
          { who: 'Lucía', es: 'Una tortilla, por favor.' },
        ],
      },
      [
        { q: 'Wo möchte Lucía essen?', opts: ['zu Hause', 'im Restaurant', 'bei Pablos Eltern'], a: 0 },
        { q: 'Warum?', opts: ['Sie ist müde.', 'Sie hat kein Geld.', 'Das Restaurant ist geschlossen.'], a: 0 },
      ],
    ),
    gap('¿Vosotros ___ mañana?', ['empezáis', 'empiezan', 'empiezo'], 0, 'Fangt ihr morgen an?'),
  ),
  test: ex(
    meaning('¿Qué piensas?', ['Was denkst du?', 'Was willst du?', 'Was verstehst du?'], 0),
    gap('El supermercado ___ a las diez.', ['cierra', 'cierran', 'cerramos'], 0, 'Der Supermarkt schließt um zehn.'),
    translate('Wir verstehen nicht.', ['No entendemos.', 'No entienden.', 'No entiendo.'], 0),
    compare(['Ella prefiere la playa.', 'Ella prefieres la playa.'], 0),
    tf('Prefiero el té.', true, { de: 'Ich trinke lieber Tee.' }),
  ),
  summary: [
    'e → ie, wenn die Betonung auf dem Stamm liegt: `quiero, quieres, quiere, quieren`',
    'Kein Wechsel bei `nosotros` / `vosotros`: `queremos, queréis`',
    '`empezar` · `cerrar` · `preferir` · `entender` · `pensar` · `querer` · `tener`',
  ],
});

// ---------------------------------------------------------------------------
const oUe = lesson({
  id: 'a1-o-ue',
  title: 'Duermo, juego, pido – o → ue, u → ue, e → i',
  goal: 'Du konjugierst Verben mit den Stammwechseln o → ue, u → ue und e → i: `duermo`, `juego`, `pido`.',
  intro: [
    'Es gibt noch zwei weitere Stammwechsel – nach demselben Muster wie e → ie.',
    'Auch hier bleiben `nosotros` und `vosotros` regelmäßig.',
  ],
  words: [
    verb('dormir', 'dormir', 'schlafen', { aus: 'dor-MIR', forms: conj('dormir', 'duermo', 'duerme') }),
    verb('volver', 'volver', 'zurückkommen', { aus: 'bol-BER', forms: conj('volver', 'vuelvo', 'vuelve') }),
    verb('encontrar', 'encontrar', 'finden', { aus: 'en-kon-TRAR', forms: conj('encontrar', 'encuentro', 'encuentra') }),
    verb('jugar', 'jugar', 'spielen', { aus: 'chu-GAR', em: '🎲', forms: conj('jugar', 'juego', 'juega') }),
    verb('repetir', 'repetir', 'wiederholen', { aus: 'rre-pe-TIR', forms: conj('repetir', 'repito', 'repite') }),
    verb('vestirse', 'vestirse', 'sich anziehen', { aus: 'bes-TIR-se', forms: conj('vestirse', 'me visto', 'se viste') }),
  ],
  reuse: ['costar', 'acostarse', 'pedir'],
  skills: [{ id: 'a1-o-ue', title: 'Stammwechsel o → ue, u → ue, e → i', type: 'grammar' }],
  explain: [
    {
      title: 'o → ue',
      table: {
        head: ['Person', 'dormir', 'Deutsch'],
        rows: [
          ['yo', 'duermo', 'ich schlafe'],
          ['tú', 'duermes', 'du schläfst'],
          ['él / ella / usted', 'duerme', 'er / sie schläft'],
          ['nosotros / nosotras', 'dormimos', 'wir schlafen'],
          ['vosotros / vosotras', 'dormís', 'ihr schlaft'],
          ['ellos / ellas / ustedes', 'duermen', 'sie schlafen'],
        ],
        esCols: [0, 1],
      },
      text: ['Wie bei e → ie: kein Wechsel bei `nosotros` und `vosotros`.'],
    },
    {
      title: 'Weitere Verben mit o → ue',
      table: {
        head: ['Verb', 'Form', 'Deutsch'],
        rows: [
          ['volver', 'vuelvo', 'zurückkommen'],
          ['encontrar', 'encuentro', 'finden'],
          ['costar', 'cuesta', 'kosten'],
          ['acostarse', 'me acuesto', 'ins Bett gehen'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'u → ue: nur jugar',
      text: ['Nur ein Verb hat u → ue: `jugar` (spielen): `juego, juegas, juega, jugamos, jugáis, juegan`.'],
      examples: [{ es: 'Los niños juegan en el parque.', de: 'Die Kinder spielen im Park.' }],
    },
    {
      title: 'e → i',
      text: ['Bei einigen Verben auf -ir wird das e zu **i**:'],
      table: {
        head: ['Verb', 'yo', 'Deutsch'],
        rows: [
          ['pedir', 'pido', 'bestellen / bitten um'],
          ['repetir', 'repito', 'wiederholen'],
          ['vestirse', 'me visto', 'sich anziehen'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Beispiele',
      examples: [
        { es: 'Duermo ocho horas.', de: 'Ich schlafe acht Stunden.' },
        { es: 'Vuelvo a casa a las seis.', de: 'Ich komme um sechs nach Hause.' },
        { es: 'No encuentro mis llaves.', de: 'Ich finde meine Schlüssel nicht.' },
        { es: 'Me visto y desayuno.', de: 'Ich ziehe mich an und frühstücke.' },
      ],
    },
  ],
  practice: ex(
    gap('___ ocho horas.', ['Duermo', 'Duermen', 'Dormimos'], 0, 'Ich schlafe acht Stunden.'),
    gap('¿A qué hora ___ a casa?', ['vuelves', 'volvemos', 'vuelvo'], 0, 'Um wie viel Uhr kommst du nach Hause?'),
    gap('No ___ mis llaves.', ['encuentro', 'encuentras', 'encontramos'], 0, 'Ich finde meine Schlüssel nicht.'),
    gap('Los niños ___ en el jardín.', ['juegan', 'jugamos', 'juega'], 0, 'Die Kinder spielen im Garten.'),
    gap('Nosotros ___ en un hotel.', ['dormimos', 'duermen', 'duermo'], 0, 'Wir schlafen in einem Hotel.'),
    gap('Perdón, ¿___ la pregunta?', ['repite', 'repito', 'repiten'], 0, 'Entschuldigung, wiederholen Sie die Frage?'),
    gap('Me ___ y desayuno.', ['visto', 'viste', 'vestimos'], 0, 'Ich ziehe mich an und frühstücke.'),
    typeIn('Tippe die richtige Form von jugar.', ['juego'], { es: 'Yo ___ con mi hijo.', de: 'Ich spiele mit meinem Sohn.' }),
    typeIn('Tippe die richtige Form von pedir.', ['pedimos'], { es: 'Nosotros ___ el menú del día.', de: 'Wir bestellen das Tagesmenü.' }),
    translate('Wann kommt ihr zurück?', ['¿Cuándo volvéis?', '¿Cuándo vuelven?', '¿Cuándo vuelvo?'], 0),
    compare(['Ellos duermen mucho.', 'Ellos duerme mucho.'], 0),
    err('Yo jugo con los niños.', 1, 'juego', 'Ich spiele mit den Kindern.', 'u → ue: `juego`.'),
    err('Nosotros pidimos una paella.', 1, 'pedimos', 'Wir bestellen eine Paella.', 'Bei `nosotros` kein Wechsel: `pedimos`.'),
    order('¿A qué hora vuelves a casa?', 'Um wie viel Uhr kommst du nach Hause?'),
    match('Stammwechsel', [
      ['dormir', { es: 'duermo' }],
      ['jugar', { es: 'juego' }],
      ['pedir', { es: 'pido' }],
      ['volver', { es: 'vuelvo' }],
    ]),
    tf('Los niños juegan.', true, { em: '🎲' }),
  ),
  review: ex(
    read(
      { text: ['Pablo trabaja en un restaurante. Vuelve a casa a las doce de la noche y duerme hasta las nueve. Los domingos juega con sus hijos en el parque.'] },
      [
        { q: 'Wann kommt Pablo nach Hause?', opts: ['um Mitternacht', 'um neun', 'um zwölf Uhr mittags'], a: 0 },
        { q: 'Was macht Pablo sonntags?', opts: ['Er spielt mit seinen Kindern.', 'Er arbeitet.', 'Er schläft den ganzen Tag.'], a: 0 },
      ],
    ),
    gap('¿Qué ___ tú? – Una ensalada.', ['pides', 'pido', 'piden'], 0, 'Was bestellst du? – Einen Salat.'),
  ),
  test: ex(
    meaning('No encuentro el móvil.', ['Ich finde das Handy nicht.', 'Ich habe kein Handy.', 'Ich brauche das Handy nicht.'], 0),
    gap('Mi hijo ___ mucho.', ['duerme', 'dormimos', 'duermo'], 0, 'Mein Sohn schläft viel.'),
    translate('Wir spielen.', ['Jugamos.', 'Juegan.', 'Juego.'], 0),
    compare(['Los niños juegan.', 'Los niños juega.'], 0),
    tf('Vuelvo a las seis.', true, { de: 'Ich komme um sechs zurück.' }),
  ),
  summary: [
    'o → ue: `dormir` → duermo · `volver` → vuelvo · `encontrar` → encuentro',
    'u → ue: nur `jugar` → juego',
    'e → i: `pedir` → pido · `repetir` → repito · `vestirse` → me visto',
    'Kein Wechsel bei `nosotros` / `vosotros`.',
  ],
});

// ---------------------------------------------------------------------------
const yoIrregular = lesson({
  id: 'a1-yo-irregular',
  title: 'Hago, salgo, veo – besondere ich-Formen',
  goal: 'Du kennst die unregelmäßigen ich-Formen `hago`, `salgo`, `pongo`, `traigo`, `veo` – und `a` vor Personen.',
  intro: [
    'Einige sehr häufige Verben sind nur in der **ich-Form** unregelmäßig.',
    'Alle anderen Formen gehen ganz normal nach der Regel.',
  ],
  words: [
    verb('hacer', 'hacer', 'machen / tun', { aus: 'a-THER', forms: conj('hacer', 'hago', 'hace') }),
    verb('salir', 'salir', 'ausgehen / weggehen', { aus: 'sa-LIR', forms: conj('salir', 'salgo', 'sale') }),
    verb('poner', 'poner', 'legen / stellen', { aus: 'po-NER', forms: conj('poner', 'pongo', 'pone') }),
    verb('ver', 'ver', 'sehen', { aus: 'BER', forms: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'] }),
    verb('traer', 'traer', 'bringen / mitbringen', { aus: 'tra-ER', forms: conj('traer', 'traigo', 'trae') }),
    noun('tele', 'la', 'tele', 'Fernsehen (kurz)', { aus: 'TE-le', note: 'Kurz für `la televisión`. `ver la tele` = fernsehen.' }),
  ],
  reuse: ['hace', 'pongame', 'television'],
  skills: [{ id: 'a1-yo-irregular', title: 'Unregelmäßige ich-Formen und a vor Personen', type: 'grammar' }],
  explain: [
    {
      title: 'Nur die ich-Form ist anders',
      table: {
        head: ['Verb', 'yo', 'tú, él …', 'Deutsch'],
        rows: [
          ['hacer', 'hago', 'haces, hace', 'machen'],
          ['salir', 'salgo', 'sales, sale', 'ausgehen'],
          ['poner', 'pongo', 'pones, pone', 'legen, stellen'],
          ['traer', 'traigo', 'traes, trae', 'bringen'],
          ['ver', 'veo', 'ves, ve', 'sehen'],
        ],
        esCols: [0, 1, 2],
      },
      warn: 'Typische Fehler: „haco“, „salo“. Richtig ist `hago`, `salgo`.',
    },
    {
      title: 'hacer – machen, tun',
      examples: [
        { es: '¿Qué haces? – Hago la cena.', de: 'Was machst du? – Ich mache das Abendessen.' },
        { es: '¿Qué hacéis el fin de semana?', de: 'Was macht ihr am Wochenende?' },
        { es: 'Hace frío.', de: 'Es ist kalt. (Das kennst du schon.)' },
      ],
    },
    {
      title: 'salir, poner, traer, ver',
      examples: [
        { es: 'Salgo de casa a las ocho.', de: 'Ich gehe um acht aus dem Haus.' },
        { es: 'Los viernes salgo con mis amigos.', de: 'Freitags gehe ich mit meinen Freunden aus.' },
        { es: 'Pongo la mesa.', de: 'Ich decke den Tisch.' },
        { es: '¿Traes el pan?', de: 'Bringst du das Brot mit?' },
        { es: 'Por la noche veo la tele.', de: 'Abends sehe ich fern.' },
      ],
    },
    {
      title: 'Personen mit a',
      text: [
        'Wenn eine **Person** das Objekt ist, steht davor ein kleines `a`. Das gibt es im Deutschen nicht.',
        'Bei Dingen steht kein `a`.',
      ],
      pairs: [
        { de: 'Ich sehe Pablo.', es: 'Veo {a} Pablo.' },
        { de: 'Ich besuche meine Großmutter.', es: 'Visito {a} mi abuela.' },
        { de: 'Ich sehe den Film.', es: 'Veo la película.' },
      ],
    },
  ],
  practice: ex(
    gap('¿Qué ___ hoy? – Nada.', ['haces', 'hago', 'hacen'], 0, 'Was machst du heute? – Nichts.'),
    gap('___ de casa a las ocho.', ['Salgo', 'Sale', 'Salimos'], 0, 'Ich gehe um acht aus dem Haus.'),
    gap('Por la noche ___ la tele.', ['veo', 've', 'vemos'], 0, 'Abends sehe ich fern.'),
    gap('Yo ___ la mesa.', ['pongo', 'pone', 'ponemos'], 0, 'Ich decke den Tisch.'),
    gap('¿Quién ___ el pan?', ['trae', 'traigo', 'traen'], 0, 'Wer bringt das Brot mit?'),
    gap('Los viernes ___ con mis amigos.', ['salgo', 'sale', 'salen'], 0, 'Freitags gehe ich mit meinen Freunden aus.'),
    gap('Visito ___ mis abuelos.', ['a', 'en', 'de'], 0, 'Ich besuche meine Großeltern.', { why: 'Vor Personen steht `a`.' }),
    typeIn('Tippe die ich-Form von hacer.', ['hago'], { es: 'Yo ___ la cena.', de: 'Ich mache das Abendessen.' }),
    typeIn('Tippe die ich-Form von traer.', ['traigo'], { es: 'Yo ___ el vino.', de: 'Ich bringe den Wein mit.' }),
    translate('Was macht ihr am Wochenende?', ['¿Qué hacéis el fin de semana?', '¿Qué hacen el fin de semana?', '¿Qué hago el fin de semana?'], 0),
    compare(['Veo la tele.', 'Veo a la tele.'], 0, { why: 'Bei Dingen kein `a`.' }),
    err('Yo hace la comida.', 1, 'hago', 'Ich mache das Mittagessen.', '`yo` → `hago`.'),
    err('Yo salo a las nueve.', 1, 'salgo', 'Ich gehe um neun weg.', '`yo` → `salgo`.'),
    order('¿Qué haces esta noche?', 'Was machst du heute Abend?'),
    match('Die ich-Form', [
      ['hacer', { es: 'hago' }],
      ['salir', { es: 'salgo' }],
      ['poner', { es: 'pongo' }],
      ['ver', { es: 'veo' }],
    ]),
    tf('Veo a mi abuela los domingos.', true, { de: 'Sonntags sehe ich meine Großmutter.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Lucía', es: '¿Qué haces esta noche?' },
          { who: 'Pablo', es: 'Salgo con unos amigos. ¿Y tú?' },
          { who: 'Lucía', es: 'Yo no salgo. Estoy cansada. Veo una serie en casa.' },
        ],
      },
      [
        { q: 'Was macht Pablo heute Abend?', opts: ['Er geht mit Freunden aus.', 'Er sieht fern.', 'Er arbeitet.'], a: 0 },
        { q: 'Warum bleibt Lucía zu Hause?', opts: ['Sie ist müde.', 'Sie hat keine Zeit.', 'Sie hat kein Geld.'], a: 0 },
      ],
    ),
    gap('Yo ___ el café en la mesa.', ['pongo', 'pone', 'pones'], 0, 'Ich stelle den Kaffee auf den Tisch.'),
  ),
  test: ex(
    meaning('Salgo de casa.', ['Ich gehe aus dem Haus.', 'Ich bin zu Hause.', 'Ich komme nach Hause.'], 0),
    gap('¿Qué ___ vosotros?', ['hacéis', 'hacemos', 'hago'], 0, 'Was macht ihr?'),
    translate('Ich sehe Pablo.', ['Veo a Pablo.', 'Veo Pablo.', 'Ve a Pablo.'], 0),
    compare(['Yo traigo el pan.', 'Yo trae el pan.'], 0),
    tf('Pongo la mesa.', true, { de: 'Ich decke den Tisch.' }),
  ),
  summary: [
    'Nur die ich-Form ist unregelmäßig: `hago`, `salgo`, `pongo`, `traigo`, `veo`',
    '`ver la tele` = fernsehen · `poner la mesa` = den Tisch decken · `salir con amigos` = mit Freunden ausgehen',
    'Vor Personen steht `a`: `Veo a Pablo.` – bei Dingen nicht: `Veo la tele.`',
  ],
});

// ---------------------------------------------------------------------------
const gustar = lesson({
  id: 'a1-gustar',
  title: 'Me gusta, me gustan – mögen',
  goal: 'Du sagst, was du magst und was nicht: `Me gusta el cine. Me gustan los gatos. No me gusta bailar.`',
  intro: [
    'Wie sagt man **Ich mag …** oder **Ich … gern**? Mit `gustar` – einem Verb, das anders funktioniert als im Deutschen.',
    'Wörtlich sagt man: „… gefällt mir.“',
  ],
  words: [
    verb('gustar', 'gustar', 'gefallen / mögen', { aus: 'gus-TAR', forms: ['gusta', 'gustan'] }),
    verb('encantar', 'encantar', 'sehr gefallen / lieben', { aus: 'en-kan-TAR', em: '🥰', forms: ['encanta', 'encantan'] }),
    other('le', 'le', 'ihm / ihr / Ihnen', { aus: 'LE' }),
    other('les', 'les', 'ihnen / Ihnen (Mehrzahl)', { aus: 'LES' }),
    other('mi-betont', 'mí', 'mir / mich (betont)', { aus: 'MI', note: 'Mit Akzent – anders als `mi` (mein).' }),
    other('ti', 'ti', 'dir / dich (betont)', { aus: 'TI' }),
  ],
  reuse: ['te', 'nos', 'os', 'mucho'],
  skills: [{ id: 'a1-gustar', title: 'gustar: me gusta / me gustan', type: 'grammar' }],
  explain: [
    {
      title: 'Anders als im Deutschen',
      text: [
        'Wörtlich heißt `Me gusta la música`: „Die Musik gefällt mir.“',
        'Das, was gefällt, ist das Subjekt. Deshalb: eine Sache → `gusta`, mehrere → `gustan`.',
      ],
      pairs: [
        { de: 'Ich mag Musik.', es: '{Me gusta} la música.' },
        { de: 'Ich mag Katzen.', es: '{Me gustan} los gatos.' },
      ],
    },
    {
      title: 'Wem gefällt es?',
      table: {
        head: ['(betont)', 'gustar', 'Deutsch'],
        rows: [
          ['a mí', 'me gusta', 'ich mag'],
          ['a ti', 'te gusta', 'du magst'],
          ['a él / a ella / a usted', 'le gusta', 'er / sie mag, Sie mögen'],
          ['a nosotros', 'nos gusta', 'wir mögen'],
          ['a vosotros', 'os gusta', 'ihr mögt'],
          ['a ellos / a ustedes', 'les gusta', 'sie / Sie mögen'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Mit Verben: gern tun',
      text: ['Mit einem Verb im Infinitiv steht immer `gusta` (Einzahl). So sagt man **etwas gern tun**.'],
      examples: [
        { es: 'Me gusta bailar.', de: 'Ich tanze gern.' },
        { es: 'Nos gusta cocinar.', de: 'Wir kochen gern.' },
        { es: '¿Te gusta viajar?', de: 'Reist du gern?' },
      ],
    },
    {
      title: 'a mí, a ti – zur Betonung',
      examples: [
        { es: '¿Te gusta el café? – Sí, ¿y a ti?', de: 'Magst du Kaffee? – Ja, und du?' },
        { es: 'A mí también.', de: 'Ich auch.' },
        { es: 'A mí no.', de: 'Ich nicht.' },
        { es: 'A Pablo le gusta el fútbol.', de: 'Pablo mag Fußball.' },
      ],
      tip: 'Auf `No me gusta …` antwortest du mit `A mí tampoco.` (Ich auch nicht.)',
    },
    {
      title: 'encantar – sehr mögen',
      examples: [
        { es: 'Me encanta la paella.', de: 'Ich liebe Paella.' },
        { es: 'Me encantan los churros.', de: 'Ich liebe Churros.' },
        { es: 'No me gusta nada.', de: 'Das mag ich überhaupt nicht.' },
      ],
      warn: 'Nicht: `Yo gusto la música.` Richtig: `Me gusta la música.`',
    },
  ],
  practice: ex(
    gap('Me ___ la música.', ['gusta', 'gustan', 'gusto'], 0, 'Ich mag Musik.'),
    gap('Me ___ los gatos.', ['gustan', 'gusta'], 0, 'Ich mag Katzen.', FIX),
    gap('¿___ gusta bailar?', ['Te', 'Tú', 'Ti'], 0, 'Tanzt du gern?'),
    gap('A Pablo ___ gusta el fútbol.', ['le', 'les', 'me'], 0, 'Pablo mag Fußball.'),
    gap('A mis padres ___ gusta viajar.', ['les', 'le', 'nos'], 0, 'Meine Eltern reisen gern.'),
    gap('¿Te gusta el café? – Sí, ¿y a ___?', ['ti', 'tú', 'te'], 0, 'Magst du Kaffee? – Ja, und du?'),
    gap('¡Me ___ los churros!', ['encantan', 'encanta'], 0, 'Ich liebe Churros!', FIX),
    situation('Jemand sagt: „Me gusta mucho el cine.“ Du auch.', ['A mí también.', 'A mí tampoco.', 'Yo también gusto.'], 0),
    situation('Jemand sagt: „No me gusta el café.“ Du auch nicht.', ['A mí tampoco.', 'A mí también.', 'A ti tampoco.'], 0),
    translate('Wir kochen gern.', ['Nos gusta cocinar.', 'Nos gustan cocinar.', 'Os gusta cocinar.'], 0),
    translate('Magst du Erdbeeren?', ['¿Te gustan las fresas?', '¿Te gusta las fresas?', '¿Le gustan las fresas?'], 0),
    compare(['Me gusta leer.', 'Me gustan leer.'], 0, { why: 'Mit einem Verb: `gusta`.' }),
    err('A mi hermana le gustan el chocolate.', 4, 'gusta', 'Meine Schwester mag Schokolade.', '`el chocolate` ist eine Sache → `gusta`.'),
    order('¿Te gusta el fútbol?', 'Magst du Fußball?'),
    match('Wem gefällt es?', [
      ['me gusta', 'ich mag'],
      ['te gusta', 'du magst'],
      ['nos gusta', 'wir mögen'],
      ['les gusta', 'sie mögen'],
    ]),
    tf('Me encanta la paella.', true, { em: '🥘' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: '¿Qué te gusta hacer el fin de semana?' },
          { who: 'Julia', es: 'Me gusta mucho bailar. Y me encantan los conciertos.' },
          { who: 'Pablo', es: '¿Te gusta el fútbol?' },
          { who: 'Julia', es: 'No, no me gusta nada.' },
        ],
      },
      [
        { q: 'Was macht Julia sehr gern?', opts: ['tanzen', 'Fußball spielen', 'kochen'], a: 0 },
        { q: 'Mag Julia Fußball?', opts: ['nein, gar nicht', 'ja, sehr', 'ein bisschen'], a: 0 },
      ],
    ),
    gap('¿Os ___ el pescado?', ['gusta', 'gustan'], 0, 'Mögt ihr Fisch?', FIX),
  ),
  test: ex(
    meaning('No me gusta nada.', ['Das mag ich überhaupt nicht.', 'Das mag ich sehr.', 'Ich mag nichts anderes.'], 0),
    gap('A ellos ___ gustan los perros.', ['les', 'le', 'los'], 0, 'Sie mögen Hunde.'),
    translate('Ich liebe Musik.', ['Me encanta la música.', 'Me encantan la música.', 'Le encanta la música.'], 0),
    compare(['¿Te gustan los gatos?', '¿Te gusta los gatos?'], 0),
    tf('Me gusta viajar.', true, { de: 'Ich reise gern.' }),
  ),
  summary: [
    '`me gusta` + eine Sache oder ein Verb · `me gustan` + mehrere Sachen',
    '`me, te, le, nos, os, les` gusta · betont: `a mí, a ti, a él …`',
    '`A mí también.` Ich auch. · `A mí tampoco.` Ich auch nicht.',
    '`me encanta(n)` = ich liebe …',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const alltag = vocab({
  id: 'a1-k-alltag',
  after: 'a1-reflexivos',
  title: 'Hausarbeit und Alltag',
  about: 'Putzen, waschen und andere Arbeiten zu Hause',
  words: [
    V('limpiar', 'limpio', 'limpia', 'putzen / sauber machen', 'lim-PJAR', ['Los sábados {limpio} la casa.', 'Samstags putze ich das Haus.'], { em: '🧽' }),
    V('lavar', 'lavo', 'lava', 'waschen', 'la-BAR', ['Hoy {lavo} la ropa.', 'Heute wasche ich die Wäsche.']),
    V('planchar', 'plancho', 'plancha', 'bügeln', 'plan-TSCHAR', ['¿Quién {plancha} en tu casa?', 'Wer bügelt bei euch zu Hause?']),
    V('fregar', 'friego', 'friega', 'spülen (Geschirr) / wischen', 'fre-GAR', ['Después de comer, {friego} los platos.', 'Nach dem Essen spüle ich das Geschirr.']),
    V('ordenar', 'ordeno', 'ordena', 'aufräumen', 'or-de-NAR', ['Los niños {ordenan} su habitación.', 'Die Kinder räumen ihr Zimmer auf.']),
    V('sacar', 'saco', 'saca', 'herausnehmen / rausbringen', 'sa-KAR', ['Pablo {saca} la basura.', 'Pablo bringt den Müll raus.']),
    N('la', 'basura', 'Müll', 'ba-SU-ra', ['¿Dónde está la {basura}?', 'Wo ist der Müll?'], { em: '🗑️', pl: '-' }),
    N('la', 'ropa', 'Kleidung / Wäsche', 'RRO-pa', ['La {ropa} está en la lavadora.', 'Die Wäsche ist in der Waschmaschine.'], { pl: '-' }),
    N('la', 'compra', 'Einkauf', 'KOM-pra', ['¿Quién hace la {compra}?', 'Wer macht den Einkauf?']),
    N('la', 'siesta', 'Mittagsschlaf / Siesta', 'SJES-ta', [
      'Después de comer, mi abuelo se acuesta: es la hora de la {siesta}.',
      'Nach dem Essen legt sich mein Großvater hin: Es ist Zeit für den Mittagsschlaf.',
    ]),
    P('los deberes', 'die Hausaufgaben', 'los de-BE-res', ['Mis hijos tienen muchos {deberes}.', 'Meine Kinder haben viele Hausaufgaben.']),
  ],
  notes: [
    {
      title: 'Feste Wendungen',
      examples: [
        { es: '¿Quién hace la compra?', de: 'Wer kauft ein? (Lebensmittel)' },
        { es: 'sacar la basura', de: 'den Müll rausbringen' },
        { es: 'fregar los platos', de: 'Geschirr spülen' },
      ],
      tip: '`fregar` hat den Stammwechsel e → ie: `friego`, `friegas`, `friega`.',
    },
  ],
});

const freizeit = vocab({
  id: 'a1-k-freizeit',
  after: 'a1-o-ue',
  title: 'Freizeit',
  about: 'Sport, Kultur und Ausgehen',
  words: [
    N('el', 'deporte', 'Sport', 'de-POR-te', ['Mi hermana estudia {deporte} en Madrid.', 'Meine Schwester studiert Sport in Madrid.'], { em: '🏅' }),
    N('el', 'fútbol', 'Fußball', 'FUT-bol', ['Los niños juegan al {fútbol}.', 'Die Kinder spielen Fußball.'], { em: '⚽', pl: '-' }),
    N('el', 'baloncesto', 'Basketball', 'ba-lon-THES-to', ['Juego al {baloncesto} los martes.', 'Ich spiele dienstags Basketball.'], { em: '🏀', pl: '-' }),
    V('nadar', 'nado', 'nada', 'schwimmen', 'na-DAR', ['Los niños {nadan} en la piscina.', 'Die Kinder schwimmen im Schwimmbad.'], { em: '🏊' }),
    N('la', 'piscina', 'Schwimmbad', 'pis-THI-na', ['La {piscina} abre a las diez.', 'Das Schwimmbad öffnet um zehn.']),
    N('el', 'gimnasio', 'Fitnessstudio', 'chim-NA-sjo', ['Por la tarde estoy en el {gimnasio}.', 'Nachmittags bin ich im Fitnessstudio.'], { em: '🏋️' }),
    N('la', 'película', 'Film', 'pe-LI-ku-la', ['La {película} empieza a las nueve.', 'Der Film beginnt um neun.'], { em: '🎞️' }),
    N('la', 'serie', 'Serie', 'SE-rje', ['Esta {serie} es muy buena.', 'Diese Serie ist sehr gut.']),
    N('el', 'concierto', 'Konzert', 'kon-THJER-to', ['El {concierto} es el sábado.', 'Das Konzert ist am Samstag.']),
    N('el', 'museo', 'Museum', 'mu-SE-o', ['El {museo} cierra los lunes.', 'Das Museum ist montags geschlossen.'], { em: '🏛️' }),
    N('el', 'teatro', 'Theater', 'te-A-tro', ['El {teatro} está en la plaza.', 'Das Theater ist am Platz.'], { em: '🎭' }),
    V('pasear', 'paseo', 'pasea', 'spazieren gehen', 'pa-se-AR', ['Los domingos {paseo} por el parque.', 'Sonntags gehe ich im Park spazieren.']),
  ],
  notes: [
    {
      title: 'Achtung',
      text: [
        'Falscher Freund: `el gimnasio` ist das **Fitnessstudio** (oder die Turnhalle) – kein Gymnasium.',
        'Ein Spiel spielen: `jugar al fútbol`, `jugar al baloncesto` – mit `al`.',
      ],
    },
  ],
});

const natur = vocab({
  id: 'a1-k-natur',
  after: 'a1-gustar',
  title: 'Natur und Tiere',
  about: 'Landschaft, Himmel und Tiere',
  words: [
    N('el', 'mar', 'Meer', 'MAR', ['Me gusta nadar en el {mar}.', 'Ich schwimme gern im Meer.'], { em: '🌊' }),
    N('la', 'montaña', 'Berg / Gebirge', 'mon-TA-nja', ['En invierno nieva en la {montaña}.', 'Im Winter schneit es in den Bergen.'], { em: '⛰️' }),
    N('el', 'campo', 'Land (nicht Stadt) / Feld', 'KAM-po', ['Mis abuelos viven en el {campo}.', 'Meine Großeltern wohnen auf dem Land.'], { em: '🌾' }),
    N('el', 'bosque', 'Wald', 'BOS-ke', ['Paseamos por el {bosque}.', 'Wir gehen im Wald spazieren.']),
    N('el', 'lago', 'See', 'LA-go', ['El {lago} es muy bonito.', 'Der See ist sehr schön.']),
    N('el', 'animal', 'Tier', 'a-ni-MAL', ['¿Te gustan los {animales}?', 'Magst du Tiere?']),
    N('el', 'pájaro', 'Vogel', 'PA-cha-ro', ['Hay un {pájaro} en el árbol.', 'Auf dem Baum sitzt ein Vogel.'], { em: '🐦' }),
    N('la', 'vaca', 'Kuh', 'BA-ka', ['En el campo hay muchas {vacas}.', 'Auf dem Land gibt es viele Kühe.'], { em: '🐄' }),
    N('el', 'caballo', 'Pferd', 'ka-BA-jo', ['A mi hija le encantan los {caballos}.', 'Meine Tochter liebt Pferde.'], { em: '🐎' }),
    N('el', 'cielo', 'Himmel', 'THJE-lo', ['Hoy el {cielo} está azul.', 'Heute ist der Himmel blau.']),
    N('la', 'estrella', 'Stern', 'es-TRE-ja', ['Por la noche veo las {estrellas}.', 'Nachts sehe ich die Sterne.'], { em: '⭐' }),
    N('el', 'pez', 'Fisch (lebend)', 'PETH', ['Hay muchos {peces} en el lago.', 'Im See gibt es viele Fische.'], { em: '🐠' }),
  ],
  notes: [
    {
      title: 'pez oder pescado?',
      text: ['`el pez` ist der lebende Fisch im Wasser. `el pescado` ist der Fisch auf dem Teller.'],
    },
  ],
});

export const A1_CH8: ChapterDef = {
  id: 'a1-8',
  title: 'Mein Tag und Freizeit',
  description: 'Tagesablauf mit reflexiven Verben, Stammwechsel, besondere ich-Formen und `gustar`.',
  topics: [
    { id: 'a1-8-1', title: 'Mein Tag', lessons: [reflexivos, eIe, oUe] },
    { id: 'a1-8-2', title: 'Freizeit und Vorlieben', lessons: [yoIrregular, gustar] },
  ],
};

export const A1_CH8_VOCAB: Lesson[] = [alltag, freizeit, natur];
