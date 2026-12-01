// A1 – Kapitel 4: Familie und Menschen (Possessivbegleiter, Mehrzahl, Familie, Personen beschreiben mit ser).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, pick, read, situation, tf, translate, typeIn } from '../../helpers';
import { A, N, P, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const posesivos = lesson({
  id: 'a1-posesivos',
  title: 'Mi, tu, su – mein, dein, sein',
  goal: 'Du sagst, wem etwas gehört: `mi madre`, `tus padres`, `nuestra casa`.',
  intro: [
    'Wenn du über deine Familie sprichst, brauchst du ständig **mein**, **dein**, **sein** …',
    'Im Spanischen ist das einfacher als im Deutschen: `mi` bleibt `mi` – egal ob männlich oder weiblich.',
  ],
  words: [
    other('mi', 'mi', 'mein / meine', { aus: 'MI', forms: ['mis'] }),
    other('tu-pos', 'tu', 'dein / deine', { aus: 'TU', forms: ['tus'], note: 'Ohne Akzent. `tú` mit Akzent heißt **du**.' }),
    other('su', 'su', 'sein / ihr / Ihr', { aus: 'SU', forms: ['sus'] }),
    other('nuestro', 'nuestro', 'unser', { aus: 'NWES-tro', forms: ['nuestra', 'nuestros', 'nuestras'] }),
    other('vuestro', 'vuestro', 'euer', { aus: 'BWES-tro', forms: ['vuestra', 'vuestros', 'vuestras'] }),
  ],
  reuse: ['madre', 'padre', 'hermano', 'hermana', 'familia'],
  skills: [{ id: 'a1-posesivos', title: 'Possessivbegleiter (mi, tu, su …)', type: 'grammar' }],
  explain: [
    {
      title: 'Wem gehört es?',
      text: [
        'Im Deutschen ändert sich **mein / meine** mit dem Geschlecht. Im Spanischen nicht: `mi libro`, `mi casa`.',
        'Nur in der Mehrzahl kommt ein -s dazu: `mis libros`, `mis casas`.',
      ],
      pairs: [
        { de: 'mein Buch', es: '{mi} libro' },
        { de: 'meine Wohnung', es: '{mi} piso' },
        { de: 'meine Bücher', es: '{mis} libros' },
      ],
    },
    {
      title: 'mi, tu, su',
      table: {
        head: ['Person', 'Einzahl', 'Mehrzahl', 'Deutsch'],
        rows: [
          ['yo', 'mi', 'mis', 'mein, meine'],
          ['tú', 'tu', 'tus', 'dein, deine'],
          ['él / ella / usted', 'su', 'sus', 'sein, ihr, Ihr'],
        ],
        esCols: [0, 1, 2],
      },
      tip: '`tu` (dein) ohne Akzent – `tú` (du) mit Akzent: `Tú y tu hermano.`',
    },
    {
      title: 'su – sein, ihr oder Ihr?',
      text: ['`su casa` kann heißen: **seine**, **ihre** oder **Ihre** Wohnung. Der Zusammenhang zeigt, wer gemeint ist.'],
      examples: [
        { es: 'Pablo vive con su madre.', de: 'Pablo wohnt mit seiner Mutter.' },
        { es: 'Ana y su hermano.', de: 'Ana und ihr Bruder.' },
        { es: '¿Es su coche, señor García?', de: 'Ist das Ihr Auto, Herr García?' },
      ],
    },
    {
      title: 'nuestro und vuestro',
      text: ['Bei **unser** und **euer** gibt es vier Formen – wie bei Adjektiven auf -o.'],
      table: {
        head: ['Person', 'Einzahl', 'Mehrzahl', 'Deutsch'],
        rows: [
          ['nosotros', 'nuestro, nuestra', 'nuestros, nuestras', 'unser, unsere'],
          ['vosotros', 'vuestro, vuestra', 'vuestros, vuestras', 'euer, eure'],
          ['ellos / ustedes', 'su', 'sus', 'ihr, ihre, Ihr, Ihre'],
        ],
        esCols: [0, 1, 2],
      },
    },
    {
      title: 'Beispiele',
      examples: [
        { es: 'Mi madre es de Sevilla.', de: 'Meine Mutter kommt aus Sevilla.' },
        { es: '¿Dónde viven tus padres?', de: 'Wo wohnen deine Eltern?' },
        { es: 'Nuestra casa es grande.', de: 'Unser Haus ist groß.' },
        { es: '¿Vuestros hijos hablan alemán?', de: 'Sprechen eure Kinder Deutsch?' },
      ],
    },
  ],
  practice: ex(
    gap('___ hermana vive en Valencia.', ['Mi', 'Mis', 'Me'], 0, 'Meine Schwester wohnt in Valencia.'),
    gap('¿Dónde viven ___ padres?', ['tus', 'tu', 'tú'], 0, 'Wo wohnen deine Eltern?'),
    gap('Ana vive con ___ hermano.', ['su', 'sus', 'tu'], 0, 'Ana wohnt mit ihrem Bruder.'),
    gap('___ casa es grande.', ['Nuestra', 'Nuestro', 'Nuestras'], 0, 'Unser Haus ist groß.'),
    gap('¿Es ___ coche?', ['vuestro', 'vuestra', 'vuestros'], 0, 'Ist das euer Auto?'),
    gap('___ libros son nuevos.', ['Mis', 'Mi', 'Me'], 0, 'Meine Bücher sind neu.'),
    situation('Du zeigst auf deine Großmutter: „Das ist meine Großmutter.“', ['Es mi abuela.', 'Es mis abuela.', 'Es me abuela.'], 0),
    translate('Wo wohnt dein Bruder?', ['¿Dónde vive tu hermano?', '¿Dónde vive tú hermano?', '¿Dónde vive su hermana?'], 0),
    translate('Herr García, ist das Ihr Schlüssel?', ['Señor García, ¿es su llave?', 'Señor García, ¿es tu llave?', 'Señor García, ¿es mi llave?'], 0),
    compare(['Nuestras hijas son estudiantes.', 'Nuestros hijas son estudiantes.'], 0, { why: '`hijas` ist weiblich und Mehrzahl → `nuestras`.' }),
    err('Mis hermano es profesor.', 0, 'Mi', 'Mein Bruder ist Lehrer.', 'Einzahl → `mi`.'),
    order('Mi padre es de Sevilla.', 'Mein Vater kommt aus Sevilla.'),
    match('Was passt zusammen?', [
      ['mi casa', 'mein Haus'],
      ['tus padres', 'deine Eltern'],
      ['nuestro coche', 'unser Auto'],
      ['vuestra madre', 'eure Mutter'],
    ]),
    typeIn('Tippe das richtige Wort.', ['mis'], { es: '___ hermanos viven en Bilbao.', de: 'Meine Geschwister wohnen in Bilbao.' }),
    tf('Es mi perro.', true, { em: '🐕' }),
  ),
  review: ex(
    read(
      { text: ['Me llamo Carmen. Mis padres viven en Sevilla. Mi hermano Pablo vive en Madrid con su perro. Nuestra familia es grande.'] },
      [
        { q: 'Wo wohnen Carmens Eltern?', opts: ['in Sevilla', 'in Madrid', 'in Bilbao'], a: 0 },
        { q: 'Mit wem wohnt Pablo?', opts: ['mit seinem Hund', 'mit seinen Eltern', 'mit Carmen'], a: 0 },
      ],
    ),
    gap('¿Tenéis ___ llaves?', ['vuestras', 'vuestros', 'vuestra'], 0, 'Habt ihr eure Schlüssel?'),
  ),
  test: ex(
    meaning('nuestros amigos', ['unsere Freunde', 'eure Freunde', 'meine Freunde'], 0),
    gap('¿Cómo se llama ___ madre?', ['tu', 'tus', 'tú'], 0, 'Wie heißt deine Mutter?'),
    translate('meine Eltern', ['mis padres', 'mi padres', 'mis padre'], 0),
    compare(['Tú y tu hermana.', 'Tu y tú hermana.'], 0, { why: '`tú` (du) mit Akzent, `tu` (dein) ohne.' }),
    tf('Es su casa.', true, { de: 'Das ist sein / ihr / Ihr Haus.' }),
  ),
  summary: [
    '`mi / mis` mein · `tu / tus` dein · `su / sus` sein, ihr, Ihr',
    '`nuestro, nuestra, nuestros, nuestras` unser · `vuestro …` euer',
    '`mi`, `tu`, `su` ändern sich nur in der Mehrzahl: `mis libros`.',
  ],
});

// ---------------------------------------------------------------------------
const plural = lesson({
  id: 'a1-plural',
  title: 'Los libros, las flores – die Mehrzahl',
  goal: 'Du bildest die Mehrzahl von Nomen und Adjektiven: `las flores rojas`.',
  intro: [
    'Die Mehrzahl ist im Spanischen sehr regelmäßig – viel einfacher als im Deutschen (Buch – Bücher, Frau – Frauen …).',
    'Du brauchst nur drei Regeln.',
  ],
  words: [
    noun('flor', 'la', 'flor', 'Blume', { aus: 'FLOR', em: '🌸' }),
    noun('luz', 'la', 'luz', 'Licht', { aus: 'LUTH', em: '🔦' }),
    noun('reloj', 'el', 'reloj', 'Uhr', { aus: 'rre-LOCH', em: '⌚' }),
    noun('bar', 'el', 'bar', 'Bar / Kneipe', { aus: 'BAR', em: '🍻' }),
    noun('tren', 'el', 'tren', 'Zug', { aus: 'TREN', em: '🚆' }),
    noun('television', 'la', 'televisión', 'Fernseher / Fernsehen', { aus: 'te-le-bi-SJON', em: '📺' }),
  ],
  known: ['unos', 'unas'],
  reuse: ['libro', 'casa', 'ciudad', 'cancion', 'lapiz', 'examen'],
  skills: [{ id: 'a1-plural', title: 'Mehrzahl von Nomen und Adjektiven', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'Vokal am Ende: + s',
      table: {
        head: ['Einzahl', 'Mehrzahl'],
        rows: [
          ['el libro', 'los libros'],
          ['la casa', 'las casas'],
          ['el café', 'los cafés'],
          ['la llave', 'las llaves'],
        ],
        esCols: [0, 1],
      },
      text: ['Die Artikel in der Mehrzahl: `el` → `los`, `la` → `las`.'],
    },
    {
      title: 'Konsonant am Ende: + es',
      table: {
        head: ['Einzahl', 'Mehrzahl'],
        rows: [
          ['el bar', 'los bares'],
          ['la flor', 'las flores'],
          ['el tren', 'los trenes'],
          ['la ciudad', 'las ciudades'],
          ['el reloj', 'los relojes'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'z wird zu c',
      text: ['Vor e schreibt man im Spanischen kein z. Deshalb: z → c.'],
      table: {
        head: ['Einzahl', 'Mehrzahl'],
        rows: [
          ['la luz', 'las luces'],
          ['el lápiz', 'los lápices'],
          ['la vez', 'las veces'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Der Akzent kommt und geht',
      text: [
        'Die Betonung bleibt auf derselben Silbe. Weil die Mehrzahl eine Silbe länger ist, fällt der Akzent manchmal weg – und manchmal kommt einer dazu.',
      ],
      table: {
        head: ['Einzahl', 'Mehrzahl'],
        rows: [
          ['la canción', 'las canciones'],
          ['la televisión', 'las televisiones'],
          ['el autobús', 'los autobuses'],
          ['el examen', 'los exámenes'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'unos, unas – und die Adjektive',
      text: [
        '`un` / `una` → `unos` / `unas`: **einige, ein paar**.',
        'Adjektive stehen auch in der Mehrzahl: `el coche rojo` → `los coches rojos`, `la casa blanca` → `las casas blancas`.',
      ],
      examples: [
        { es: 'unos libros', de: 'ein paar Bücher' },
        { es: 'unas flores rojas', de: 'einige rote Blumen' },
      ],
    },
  ],
  practice: ex(
    typeIn('Schreib die Mehrzahl.', ['las flores'], { es: 'la flor → ___' }),
    typeIn('Schreib die Mehrzahl.', ['los trenes'], { es: 'el tren → ___' }),
    pick('Was ist die Mehrzahl von „la luz“?', ['las luces', 'los luces', 'la luces'], 0),
    pick('Was ist die Mehrzahl von „la canción“?', ['las canciones', 'los canciones', 'la canciones'], 0),
    gap('Tengo dos ___.', ['relojes', 'reloj'], 0, 'Ich habe zwei Uhren.', FIX),
    gap('Los ___ de Madrid son muy bonitos.', ['bares', 'bar'], 0, 'Die Bars in Madrid sind sehr schön.', FIX),
    gap('Necesito ___ libros.', ['unos', 'unas', 'un'], 0, 'Ich brauche ein paar Bücher.'),
    gap('Compro ___ flores.', ['unas', 'unos', 'una'], 0, 'Ich kaufe ein paar Blumen.'),
    translate('die Fernseher', ['las televisiones', 'los televisiones', 'las televisión'], 0),
    translate('die roten Autos', ['los coches rojos', 'los coches rojo', 'las coches rojos'], 0),
    compare(['Los trenes son nuevos.', 'Los trenes son nuevo.'], 0, { why: 'Auch das Adjektiv steht in der Mehrzahl: `nuevos`.' }),
    err('Las flor son rojas.', 1, 'flores', 'Die Blumen sind rot.', 'Mehrzahl von `flor`: `flores`.'),
    match('Einzahl und Mehrzahl', [
      ['el bar', { es: 'los bares' }],
      ['la luz', { es: 'las luces' }],
      ['el reloj', { es: 'los relojes' }],
      ['la canción', { es: 'las canciones' }],
    ]),
    order('Las flores son muy bonitas.', 'Die Blumen sind sehr schön.'),
    tf('las flores', true, { em: '🌸' }),
  ),
  review: ex(
    read(
      { text: ['Lucía tiene dos televisiones, tres relojes y muchas flores. Su casa es muy bonita.'] },
      [
        { q: 'Wie viele Uhren hat Lucía?', opts: ['drei', 'zwei', 'viele'], a: 0 },
        { q: 'Wovon hat Lucía viele?', opts: ['Blumen', 'Fernseher', 'Uhren'], a: 0 },
      ],
    ),
    typeIn('Schreib die Mehrzahl.', ['las luces'], { es: 'la luz → ___' }),
  ),
  test: ex(
    pick('Was ist die Mehrzahl von „el examen“?', ['los exámenes', 'los examen', 'las exámenes'], 0),
    gap('Tengo unas ___ para mamá.', ['flores', 'flor'], 0, 'Ich habe ein paar Blumen für Mama.', FIX),
    translate('die Lichter', ['las luces', 'los luces', 'las luz'], 0),
    meaning('unos amigos', ['ein paar Freunde', 'ein Freund', 'die Freunde'], 0),
    tf('los relojes', true, { em: '⌚' }),
  ),
  summary: [
    'Vokal + s: `libros` · Konsonant + es: `flores` · z → ces: `luces`',
    'Die Betonung bleibt: `canción` → `canciones`, `examen` → `exámenes`',
    '`el` → `los`, `la` → `las`, `un` → `unos`, `una` → `unas`',
    'Adjektive auch in der Mehrzahl: `los coches rojos`',
  ],
});

// ---------------------------------------------------------------------------
const familia = lesson({
  id: 'a1-familia',
  title: 'Mi familia – über die Familie sprechen',
  goal: 'Du erzählst von deiner Familie: `Estoy casada y tengo dos hijos. Mi hermano mayor vive en Bilbao.`',
  intro: [
    'Familie ist in Spanien sehr wichtig – und ein beliebtes Gesprächsthema.',
    'Du lernst, wie du über Ehe, Partner, Geschwister und Kinder sprichst.',
  ],
  words: [
    noun('marido', 'el', 'marido', 'Ehemann', { aus: 'ma-RI-do' }),
    adj('casado', 'casado', 'verheiratet', { aus: 'ka-SA-do' }),
    adj('soltero', 'soltero', 'ledig', { aus: 'sol-TE-ro' }),
    adj('mayor', 'mayor', 'älter / alt (Person)', { aus: 'ma-JOR', note: 'Nur eine Form für männlich und weiblich. Mehrzahl: `mayores`.' }),
    adj('menor', 'menor', 'jünger', { aus: 'me-NOR' }),
    noun('bebe', 'el', 'bebé', 'Baby', { aus: 'be-BE', em: '🍼' }),
    noun('pareja', 'la', 'pareja', 'Partner(in) / Paar', { aus: 'pa-RE-cha', em: '💑' }),
  ],
  reuse: ['familia', 'mujer', 'hijo', 'hija', 'abuelo', 'abuela', 'mi'],
  skills: [{ id: 'a1-familia', title: 'Über die Familie sprechen', type: 'communication' }],
  explain: [
    {
      title: 'Meine Familie',
      examples: [
        { es: 'Tengo dos hermanos: Pablo y Lucía.', de: 'Ich habe zwei Geschwister: Pablo und Lucía.' },
        { es: 'Mis padres viven en Sevilla.', de: 'Meine Eltern wohnen in Sevilla.' },
        { es: 'Tenemos un bebé.', de: 'Wir haben ein Baby.' },
      ],
    },
    {
      title: 'mujer = Frau und Ehefrau',
      text: [
        'Im Deutschen sagt man „mein Mann“ und „meine Frau“. Im Spanischen heißt **Ehemann** `marido`.',
        '`mujer` heißt Frau und auch Ehefrau: `mi mujer`.',
      ],
      pairs: [
        { de: 'mein Mann', es: 'mi {marido}' },
        { de: 'meine Frau', es: 'mi {mujer}' },
      ],
      warn: '`mi hombre` sagt man nicht. Richtig: `mi marido`.',
    },
    {
      title: 'Familienstand',
      text: [
        'Für **verheiratet** sagt man in Spanien meist `estar casado / casada`, für **ledig** `ser soltero / soltera`.',
        '`mi pareja` heißt mein Partner oder meine Partnerin – auch ohne Hochzeit.',
      ],
      examples: [
        { es: 'Estoy casado.', de: 'Ich bin verheiratet. (Mann)' },
        { es: 'Soy soltera.', de: 'Ich bin ledig. (Frau)' },
        { es: 'Vivo con mi pareja.', de: 'Ich wohne mit meinem Partner / meiner Partnerin.' },
      ],
    },
    {
      title: 'mayor und menor',
      pairs: [
        { de: 'mein älterer Bruder', es: 'mi hermano {mayor}' },
        { de: 'meine jüngere Schwester', es: 'mi hermana {menor}' },
      ],
      text: ['`mayor` und `menor` haben nur eine Form für männlich und weiblich. Mehrzahl: `mayores`, `menores`.', '`mayor` heißt auch einfach **alt** bei Menschen – das klingt höflich: `una señora mayor`.'],
    },
    {
      title: 'Die männliche Mehrzahl für alle',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['los padres', 'die Eltern'],
          ['los hermanos', 'die Brüder / die Geschwister'],
          ['los hijos', 'die Söhne / die Kinder'],
          ['los abuelos', 'die Großeltern'],
        ],
        esCols: [0],
      },
      tip: 'Die männliche Mehrzahl steht auch für gemischte Gruppen: Bruder + Schwester = `hermanos`.',
    },
  ],
  practice: ex(
    gap('Mi ___ se llama Pablo.', ['marido', 'mujer', 'hermana'], 0, 'Mein Mann heißt Pablo.'),
    gap('Ana está ___.', ['casada', 'casado'], 0, 'Ana ist verheiratet.', FIX),
    gap('Mi hermana ___ tiene 20 años.', ['menor', 'menores', 'mayores'], 0, 'Meine jüngere Schwester ist 20 Jahre alt.'),
    gap('¿Tienes ___? – Sí, dos hermanas.', ['hermanos', 'padres', 'abuelos'], 0, 'Hast du Geschwister? – Ja, zwei Schwestern.'),
    gap('Lucía y Pablo tienen un ___.', ['bebé', 'marido', 'pareja'], 0, 'Lucía und Pablo haben ein Baby.'),
    situation('Jemand fragt: „¿Estás casado?“ Du bist ein Mann und ledig.', ['No, soy soltero.', 'No, soy soltera.', 'Sí, estoy casado.'], 0),
    translate('meine Großeltern', ['mis abuelos', 'mis abuelas', 'mi abuelos'], 0),
    translate('Ich wohne mit meinem Partner.', ['Vivo con mi pareja.', 'Vivo con mis pareja.', 'Vivo sin mi pareja.'], 0),
    compare(['Mi marido es alemán.', 'Mi hombre es alemán.'], 0, { why: 'Ehemann = `marido`.' }),
    err('Mi hermana mayora vive en Bilbao.', 2, 'mayor', 'Meine ältere Schwester wohnt in Bilbao.', '`mayor` hat keine weibliche Form auf -a.'),
    order('Mi hermano mayor vive en Bilbao.', 'Mein älterer Bruder wohnt in Bilbao.'),
    match('Familie', [
      ['los padres', 'die Eltern'],
      ['los hermanos', 'die Geschwister'],
      ['los abuelos', 'die Großeltern'],
      ['los hijos', 'die Kinder'],
    ]),
    tf('el bebé', true, { em: '🍼' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Me llamo Isabel. Estoy casada y tengo dos hijos. Mi marido, Juan, es de Málaga. Mi hija mayor tiene diez años y mi hijo menor tiene seis. Mis padres viven con nosotros.',
        ],
      },
      [
        { q: 'Wie alt ist die Tochter?', opts: ['zehn', 'sechs', 'zwei'], a: 0 },
        { q: 'Wer wohnt bei Isabels Familie?', opts: ['Isabels Eltern', 'Juans Bruder', 'niemand'], a: 0 },
      ],
    ),
    gap('¿Estás ___? – No, soy soltera.', ['casada', 'soltera', 'mayor'], 0, 'Bist du verheiratet? – Nein, ich bin ledig.'),
  ),
  test: ex(
    meaning('mi hermana menor', ['meine jüngere Schwester', 'meine ältere Schwester', 'meine kleine Tochter'], 0),
    translate('Ich bin verheiratet. (Frau)', ['Estoy casada.', 'Estoy casado.', 'Estoy soltera.'], 0),
    gap('Tengo dos ___: un hermano y una hermana.', ['hermanos', 'hermanas', 'padres'], 0, 'Ich habe zwei Geschwister: einen Bruder und eine Schwester.'),
    compare(['Mis padres son mayores.', 'Mis padres son mayor.'], 0),
    tf('Vivo con mi pareja.', true, { de: 'Ich wohne mit meinem Partner / meiner Partnerin.' }),
  ),
  summary: [
    '`mi marido` mein Mann · `mi mujer` meine Frau · `mi pareja` mein(e) Partner(in)',
    '`estar casado/a` verheiratet sein · `ser soltero/a` ledig sein',
    '`mayor` älter · `menor` jünger',
    '`los padres` Eltern · `los hermanos` Geschwister · `los hijos` Kinder',
  ],
});

// ---------------------------------------------------------------------------
const comoEs = lesson({
  id: 'a1-como-es',
  title: '¿Cómo es? – Menschen beschreiben',
  goal: 'Du beschreibst Menschen mit `ser` und Adjektiven: `Mi hermana es alta y simpática.`',
  intro: [
    'Wie sieht jemand aus? Wie ist er oder sie?',
    'Für solche Eigenschaften benutzt man `ser` – und Adjektive, die sich anpassen.',
  ],
  words: [
    adj('alto', 'alto', 'groß (Körper)', { aus: 'AL-to' }),
    adj('delgado', 'delgado', 'schlank', { aus: 'del-GA-do' }),
    adj('simpatico', 'simpático', 'sympathisch / nett', { aus: 'sim-PA-ti-ko', em: '😃' }),
    adj('joven', 'joven', 'jung', { aus: 'CHO-ben' }),
    adj('guapo', 'guapo', 'hübsch / gut aussehend', { aus: 'GWA-po', em: '😍' }),
    adj('rubio', 'rubio', 'blond', { aus: 'RRU-bjo', em: '👱' }),
    adj('moreno', 'moreno', 'dunkelhaarig / braun (gebrannt)', { aus: 'mo-RE-no' }),
    adj('inteligente', 'inteligente', 'intelligent / klug', { aus: 'in-te-li-CHEN-te', em: '🤓' }),
  ],
  reuse: ['grande', 'bonito', 'ser'],
  skills: [{ id: 'a1-como-es', title: 'Menschen beschreiben (ser + Adjektiv)', type: 'grammar' }],
  explain: [
    {
      title: '¿Cómo es? – Wie ist er / sie?',
      text: [
        'Für Eigenschaften – wie jemand **ist** – nimmt man `ser`.',
        'Vergleiche: `¿Cómo estás?` fragt, wie es dir **gerade geht**. `¿Cómo es?` fragt, wie jemand **ist**.',
      ],
      pairs: [
        { de: 'Wie ist dein Bruder?', es: '¿Cómo {es} tu hermano?' },
        { de: 'Er ist groß und sympathisch.', es: '{Es} alto y simpático.' },
      ],
    },
    {
      title: 'Das Adjektiv passt sich an',
      table: {
        head: ['männlich', 'weiblich', 'Mehrzahl'],
        rows: [
          ['alto', 'alta', 'altos / altas'],
          ['simpático', 'simpática', 'simpáticos / simpáticas'],
          ['joven', 'joven', 'jóvenes'],
          ['inteligente', 'inteligente', 'inteligentes'],
        ],
        esCols: [0, 1, 2],
      },
      text: ['Adjektive auf -o haben vier Formen. Adjektive auf -e oder auf Konsonant haben nur Einzahl und Mehrzahl.'],
    },
    {
      title: 'Das Adjektiv steht hinter dem Nomen',
      pairs: [
        { de: 'ein großer Mann', es: 'un hombre {alto}' },
        { de: 'eine nette Frau', es: 'una mujer {simpática}' },
        { de: 'junge Leute', es: 'gente {joven}' },
      ],
    },
    {
      title: 'alto oder grande? guapo oder bonito?',
      text: [
        'Für die Körpergröße sagt man `alto`: `Pablo es alto.` `grande` heißt groß im Sinne von groß und breit – vor allem bei Dingen: `una casa grande`.',
        '`guapo` sagt man über Menschen: gut aussehend, hübsch. `bonito` sagt man meist über Dinge: `una ciudad bonita`.',
      ],
    },
    {
      title: 'Beispiele',
      examples: [
        { es: 'Mi hermana es alta y rubia.', de: 'Meine Schwester ist groß und blond.' },
        { es: 'Mi padre es moreno.', de: 'Mein Vater ist dunkelhaarig.' },
        { es: 'Mis amigos son muy simpáticos.', de: 'Meine Freunde sind sehr nett.' },
      ],
    },
  ],
  practice: ex(
    gap('Pablo es muy ___.', ['alto', 'alta'], 0, 'Pablo ist sehr groß.', FIX),
    gap('Lucía es ___ y simpática.', ['rubia', 'rubio'], 0, 'Lucía ist blond und sympathisch.', FIX),
    gap('Mis abuelos ya no son ___.', ['jóvenes', 'joven'], 0, 'Meine Großeltern sind nicht mehr jung.', FIX),
    gap('¿Cómo ___ tu profesora? – Muy simpática.', ['es', 'está', 'son'], 0, 'Wie ist deine Lehrerin? – Sehr nett.'),
    situation('Du beschreibst deinen Freund: groß, dunkelhaarig und sehr nett.', ['Es alto, moreno y muy simpático.', 'Está alto, moreno y muy simpático.', 'Es alta, morena y muy simpática.'], 0),
    pick('Was sagt man über einen gut aussehenden Mann?', ['Es guapo.', 'Es bonita.', 'Es alta.'], 0),
    translate('eine nette Frau', ['una mujer simpática', 'un mujer simpática', 'una mujer simpático'], 0),
    translate('Sie sind jung und schlank. (zwei Frauen)', ['Son jóvenes y delgadas.', 'Son joven y delgada.', 'Están jóvenes y delgadas.'], 0),
    err('Mi hermana es alto.', 3, 'alta', 'Meine Schwester ist groß.', '`hermana` ist weiblich → `alta`.'),
    order('Mi madre es muy simpática.', 'Meine Mutter ist sehr sympathisch.'),
    match('Ordne zu.', [
      ['alto', 'groß'],
      ['delgado', 'schlank'],
      ['joven', 'jung'],
      ['rubio', 'blond'],
    ]),
    tf('Es rubio.', true, { em: '👱' }),
  ),
  review: ex(
    read(
      { text: ['Mi amiga Laura es alta, morena y muy inteligente. Su novio, Diego, es rubio y muy simpático. Los dos son jóvenes: tienen 25 años.'] },
      [
        { q: 'Wie ist Laura?', opts: ['groß, dunkelhaarig, intelligent', 'klein und blond', 'alt und nett'], a: 0 },
        { q: 'Wie alt sind Laura und Diego?', opts: ['25', '52', '35'], a: 0 },
      ],
    ),
    gap('Mis hermanos son ___.', ['inteligentes', 'inteligente'], 0, 'Meine Geschwister sind intelligent.', FIX),
  ),
  test: ex(
    meaning('Es muy simpática.', ['Sie ist sehr nett.', 'Sie ist sehr müde.', 'Er ist sehr nett.'], 0),
    gap('Mis padres son ___.', ['jóvenes', 'joven'], 0, 'Meine Eltern sind jung.', FIX),
    translate('Wie ist deine Schwester?', ['¿Cómo es tu hermana?', '¿Cómo está tu hermana?', '¿Quién es tu hermana?'], 0),
    compare(['Ana es delgada.', 'Ana es delgado.'], 0),
    tf('Pablo es alto y moreno.', true, { de: 'Pablo ist groß und dunkelhaarig.' }),
  ),
  summary: [
    'Eigenschaften mit `ser`: `Es alto y simpático.`',
    'Das Adjektiv passt sich an und steht hinter dem Nomen: `una mujer simpática`',
    '`alto` (Körpergröße) – `grande` (Dinge) · `guapo` (Menschen) – `bonito` (Dinge)',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const familiaK = vocab({
  id: 'a1-k-familia',
  after: 'a1-familia',
  title: 'Familie',
  about: 'Verwandte und Partner',
  words: [
    N('el', 'tío', 'Onkel', 'TI-o', ['Mi {tío} vive en Bilbao.', 'Mein Onkel wohnt in Bilbao.']),
    N('la', 'tía', 'Tante', 'TI-a', ['Mi {tía} es profesora.', 'Meine Tante ist Lehrerin.']),
    N('el', 'primo', 'Cousin', 'PRI-mo', ['Mi {primo} tiene veinte años.', 'Mein Cousin ist zwanzig Jahre alt.']),
    N('la', 'prima', 'Cousine', 'PRI-ma', ['Mi {prima} está casada.', 'Meine Cousine ist verheiratet.']),
    N('el', 'nieto', 'Enkel', 'NJE-to', ['El abuelo tiene tres {nietos}.', 'Der Großvater hat drei Enkel.']),
    N('la', 'nieta', 'Enkelin', 'NJE-ta', ['La abuela cocina con su {nieta}.', 'Die Großmutter kocht mit ihrer Enkelin.']),
    N('el', 'sobrino', 'Neffe', 'so-BRI-no', ['Mi {sobrino} es un bebé.', 'Mein Neffe ist ein Baby.']),
    N('la', 'sobrina', 'Nichte', 'so-BRI-na', ['Mi {sobrina} estudia en Granada.', 'Meine Nichte studiert in Granada.']),
    N('el', 'novio', 'fester Freund', 'NO-bjo', ['Lucía y su {novio} viven en Valencia.', 'Lucía und ihr Freund wohnen in Valencia.']),
    N('la', 'novia', 'feste Freundin', 'NO-bja', ['Mi hermano tiene {novia}.', 'Mein Bruder hat eine Freundin.']),
  ],
  notes: [
    {
      title: 'novio, novia',
      text: [
        '`novio` / `novia` ist der feste Freund oder die feste Freundin – und bei der Hochzeit Bräutigam und Braut.',
        'Eine Freundin, mit der man nur befreundet ist, heißt `una amiga`.',
      ],
    },
    {
      title: 'tío – auch „Typ“',
      text: ['Unter jungen Leuten in Spanien heißt `tío` / `tía` auch „Typ“ oder „Alter“: `¡Hola, tío!`'],
    },
  ],
});

const personas = vocab({
  id: 'a1-k-personas',
  after: 'a1-como-es',
  title: 'Menschen beschreiben',
  about: 'Aussehen und Charakter',
  words: [
    A('bajo', 'klein (Körper)', 'BA-cho', ['Mi abuela es {baja}.', 'Meine Großmutter ist klein.']),
    A('gordo', 'dick', 'GOR-do', ['El gato es muy {gordo}.', 'Die Katze ist sehr dick.']),
    A('viejo', 'alt', 'BJE-cho', ['El perro ya es {viejo}.', 'Der Hund ist schon alt.']),
    A('serio', 'ernst', 'SE-rjo', ['Mi profesor es muy {serio}.', 'Mein Lehrer ist sehr ernst.']),
    A('tímido', 'schüchtern', 'TI-mi-do', ['Mi hijo es un poco {tímido}.', 'Mein Sohn ist ein bisschen schüchtern.']),
    A('amable', 'freundlich', 'a-MA-ble', ['La señora es muy {amable}.', 'Die Dame ist sehr freundlich.']),
    A('divertido', 'lustig', 'di-ber-TI-do', ['Mi tío es muy {divertido}.', 'Mein Onkel ist sehr lustig.'], { em: '😂' }),
    A('trabajador', 'fleißig', 'tra-ba-cha-DOR', ['Ana es muy {trabajadora}.', 'Ana ist sehr fleißig.']),
    N('el', 'pelo', 'Haare', 'PE-lo', ['Tiene el {pelo} rubio.', 'Er hat blonde Haare.']),
    N('la', 'barba', 'Bart', 'BAR-ba', ['Mi padre tiene {barba}.', 'Mein Vater hat einen Bart.'], { em: '🧔' }),
    P('las gafas', 'die Brille', 'las GA-fas', ['¿Dónde están mis {gafas}?', 'Wo ist meine Brille?'], { em: '👓' }),
  ],
  notes: [
    {
      title: 'Höflich bleiben',
      text: [
        '`gordo` (dick) und `viejo` (alt) klingen über Menschen unhöflich. Höflicher ist `mayor` statt `viejo`.',
        '`el pelo` (die Haare) steht in der Einzahl: `Tiene el pelo rubio.` – Er hat blonde Haare.',
        '`las gafas` (die Brille) steht immer in der Mehrzahl.',
      ],
    },
  ],
});

export const A1_CH4: ChapterDef = {
  id: 'a1-4',
  title: 'Familie und Menschen',
  description: '`mi`, `tu`, `su`, die Mehrzahl, die Familie und Menschen beschreiben.',
  topics: [
    { id: 'a1-4-1', title: 'Mein, dein und die Mehrzahl', lessons: [posesivos, plural] },
    { id: 'a1-4-2', title: 'Familie und Menschen', lessons: [familia, comoEs] },
  ],
};

export const A1_CH4_VOCAB: Lesson[] = [familiaK, personas];
