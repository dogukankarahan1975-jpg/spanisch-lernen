// A1 – Kapitel 7: Zeit (Uhrzeit, Wochentage, Datum und Jahreszeiten, Termine, Häufigkeit).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn } from '../../helpers';
import { A, N, O, P, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const hora = lesson({
  id: 'a1-hora',
  title: '¿Qué hora es? – Die Uhrzeit',
  goal: 'Du sagst die Uhrzeit und wann etwas stattfindet: `Son las dos y media. La clase es a las tres.`',
  intro: [
    'Wie spät ist es? Um wie viel Uhr beginnt der Kurs?',
    'Die spanische Uhrzeit ist einfach – mit einer kleinen Falle bei „halb“.',
  ],
  words: [
    noun('hora', 'la', 'hora', 'Stunde / Uhrzeit', { aus: 'O-ra', em: '🕐' }),
    noun('cuarto', 'el', 'cuarto', 'Viertel', { aus: 'KWAR-to' }),
    phrase('en-punto', 'en punto', 'genau (… Uhr)', { aus: 'en PUN-to' }),
    other('a', 'a', 'um (Uhrzeit) / nach / zu', { aus: 'A' }),
    noun('minuto', 'el', 'minuto', 'Minute', { aus: 'mi-NU-to' }),
    noun('manana-la', 'la', 'mañana', 'Morgen / Vormittag', { aus: 'ma-NJA-na', em: '🌄' }),
    noun('tarde', 'la', 'tarde', 'Nachmittag / früher Abend', { aus: 'TAR-de', em: '🌆' }),
    noun('noche', 'la', 'noche', 'Nacht / Abend', { aus: 'NO-tsche', em: '🌌' }),
  ],
  reuse: ['y', 'menos', 'medio'],
  skills: [{ id: 'a1-hora', title: 'Die Uhrzeit', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: '¿Qué hora es?',
      text: [
        'Bei 1 Uhr sagt man `Es la una` – Einzahl.',
        'Bei allen anderen Uhrzeiten `Son las …` – Mehrzahl, denn es sind mehrere Stunden.',
      ],
      table: {
        head: ['Uhr', 'Spanisch'],
        rows: [
          ['1:00', 'Es la una.'],
          ['2:00', 'Son las dos.'],
          ['5:00', 'Son las cinco.'],
          ['12:00', 'Son las doce.'],
        ],
        esCols: [1],
      },
    },
    {
      title: 'Viertel und halb',
      table: {
        head: ['Uhr', 'Spanisch', 'Deutsch'],
        rows: [
          ['2:15', 'Son las dos y cuarto.', 'Viertel nach zwei'],
          ['2:30', 'Son las dos y media.', 'halb drei'],
          ['2:45', 'Son las tres menos cuarto.', 'Viertel vor drei'],
          ['3:00', 'Son las tres en punto.', 'genau drei Uhr'],
        ],
        esCols: [1],
      },
      warn: 'Achtung: „halb drei“ (2:30) heißt auf Spanisch `las dos y media` – wörtlich „zwei und halb“. Man zählt von der vollen Stunde **davor** weiter.',
    },
    {
      title: 'Minuten',
      text: ['Bis halb: Stunde + `y` + Minuten. Nach halb: die nächste Stunde + `menos` + Minuten.'],
      examples: [
        { es: 'Son las cuatro y diez.', de: 'Es ist zehn nach vier. (4:10)' },
        { es: 'Son las cinco menos veinte.', de: 'Es ist zwanzig vor fünf. (4:40)' },
        { es: 'Es la una y cinco.', de: 'Es ist fünf nach eins. (1:05)' },
      ],
    },
    {
      title: '¿A qué hora …? – A las …',
      text: ['**Es ist …** = `Es la … / Son las …`. **Um …** = `a la … / a las …`.'],
      pairs: [
        { de: 'Um wie viel Uhr isst du?', es: '¿{A} qué hora comes?' },
        { de: 'Um zwei Uhr.', es: '{A} las dos.' },
        { de: 'Um ein Uhr.', es: '{A} la una.' },
      ],
    },
    {
      title: 'Morgens, nachmittags, abends',
      text: ['`de la mañana` = morgens, vormittags · `de la tarde` = nachmittags · `de la noche` = abends, nachts'],
      examples: [
        { es: 'Son las ocho de la mañana.', de: 'Es ist acht Uhr morgens.' },
        { es: 'Trabajo a las cinco de la tarde.', de: 'Ich arbeite um fünf Uhr nachmittags.' },
        { es: 'Son las once de la noche.', de: 'Es ist elf Uhr abends.' },
      ],
      tip: 'In Spanien dauert die `tarde` lange – bis etwa 20 oder 21 Uhr. Am Bahnhof und auf Ämtern benutzt man die 24-Stunden-Uhr: `a las 18:30`.',
    },
  ],
  practice: ex(
    gap('___ la una.', ['Es', 'Son', 'Está'], 0, 'Es ist ein Uhr.'),
    gap('___ las tres.', ['Son', 'Es', 'Hay'], 0, 'Es ist drei Uhr.'),
    gap('Son las dos y ___.', ['media', 'medio', 'cuarto'], 0, 'Es ist halb drei. (2:30)'),
    gap('Son las cuatro ___ cuarto.', ['menos', 'y', 'en'], 0, 'Es ist Viertel vor vier. (3:45)'),
    gap('¿___ qué hora comes?', ['A', 'En', 'De'], 0, 'Um wie viel Uhr isst du?'),
    gap('Trabajo a las tres de la ___.', ['tarde', 'mañana', 'noche'], 0, 'Ich arbeite um drei Uhr nachmittags.'),
    situation('Es ist 13:00 Uhr. Was sagst du?', ['Es la una.', 'Son las una.', 'Es las una.'], 0),
    pick('Wie spät ist es? 7:15', ['Son las siete y cuarto.', 'Son las siete menos cuarto.', 'Son las siete y media.'], 0),
    pick('Wie spät ist es? 9:30', ['Son las nueve y media.', 'Son las diez y media.', 'Son las nueve y cuarto.'], 0, {
      why: '9:30 = „halb zehn“ = `las nueve y media`.',
    }),
    translate('Um acht Uhr morgens.', ['A las ocho de la mañana.', 'Son las ocho de la mañana.', 'A la ocho de la mañana.'], 0),
    meaning('Son las cinco menos diez.', ['Es ist zehn vor fünf.', 'Es ist zehn nach fünf.', 'Es ist fünf nach zehn.'], 0),
    compare(['Es la una y media.', 'Son la una y media.'], 0, { why: 'Bei 1 Uhr: `Es la una`.' }),
    order('¿A qué hora trabajas?', 'Um wie viel Uhr arbeitest du?'),
    match('Wie spät ist es?', [
      ['Son las dos y cuarto.', '2:15'],
      ['Son las dos y media.', '2:30'],
      ['Son las tres menos cuarto.', '2:45'],
      ['Son las tres en punto.', '3:00'],
    ]),
    typeIn('Tippe das fehlende Wort.', ['media'], { es: 'Son las seis y ___.', de: 'Es ist halb sieben.' }),
    tf('Son las doce.', true, { em: '🕛' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Lucía', es: 'Perdón, ¿qué hora es?' },
          { who: 'Pablo', es: 'Son las cuatro y veinte.' },
          { who: 'Lucía', es: '¡Tengo clase a las cuatro y media!' },
          { who: 'Pablo', es: 'Entonces tienes diez minutos.' },
        ],
      },
      [
        { q: 'Wie spät ist es?', opts: ['4:20', '4:40', '3:20'], a: 0 },
        { q: 'Wann hat Lucía Unterricht?', opts: ['um halb fünf', 'um vier', 'um halb vier'], a: 0 },
      ],
    ),
    gap('El banco abre a las nueve de la ___.', ['mañana', 'noche', 'tarde'], 0, 'Die Bank öffnet um neun Uhr morgens.'),
  ),
  test: ex(
    meaning('¿Qué hora es?', ['Wie spät ist es?', 'Um wie viel Uhr?', 'Wie viele Stunden?'], 0),
    gap('La clase es ___ las diez.', ['a', 'en', 'de'], 0, 'Der Unterricht ist um zehn Uhr.'),
    translate('Es ist halb zwei.', ['Es la una y media.', 'Son las dos y media.', 'Es la una y cuarto.'], 0),
    compare(['Son las tres y cuarto.', 'Es las tres y cuarto.'], 0),
    tf('Son las once de la noche.', true, { de: 'Es ist elf Uhr abends.' }),
  ),
  summary: [
    '`Es la una.` – `Son las dos / tres …`',
    '`y cuarto` Viertel nach · `y media` halb (!) · `menos cuarto` Viertel vor · `en punto` genau',
    '`¿A qué hora …?` – `A las tres.` = um drei Uhr',
    '`de la mañana / de la tarde / de la noche`',
  ],
});

// ---------------------------------------------------------------------------
const dias = lesson({
  id: 'a1-dias',
  title: 'El lunes – die Wochentage',
  goal: 'Du kennst die Wochentage und sagst, an welchem Tag du etwas machst: `El sábado tengo una fiesta.`',
  intro: ['Montag, Dienstag, Mittwoch … In dieser Lektion lernst du die Wochentage.', 'Und du lernst, wie man **am Montag** und **montags** sagt – ganz ohne Präposition.'],
  words: [
    noun('lunes', 'el', 'lunes', 'Montag', { aus: 'LU-nes' }),
    noun('martes', 'el', 'martes', 'Dienstag', { aus: 'MAR-tes' }),
    noun('miercoles', 'el', 'miércoles', 'Mittwoch', { aus: 'MJER-ko-les' }),
    noun('jueves', 'el', 'jueves', 'Donnerstag', { aus: 'CHWE-bes' }),
    noun('viernes', 'el', 'viernes', 'Freitag', { aus: 'BJER-nes' }),
    noun('sabado', 'el', 'sábado', 'Samstag', { aus: 'SA-ba-do' }),
    noun('domingo', 'el', 'domingo', 'Sonntag', { aus: 'do-MIN-go' }),
    noun('semana', 'la', 'semana', 'Woche', { aus: 'se-MA-na' }),
  ],
  reuse: ['hoy', 'dia'],
  skills: [{ id: 'a1-dias', title: 'Wochentage: el lunes, los lunes', type: 'grammar' }],
  explain: [
    {
      title: 'Die Woche',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['el lunes', 'Montag'],
          ['el martes', 'Dienstag'],
          ['el miércoles', 'Mittwoch'],
          ['el jueves', 'Donnerstag'],
          ['el viernes', 'Freitag'],
          ['el sábado', 'Samstag'],
          ['el domingo', 'Sonntag'],
        ],
        esCols: [0],
      },
      text: ['Alle Wochentage sind männlich und werden **klein** geschrieben.'],
    },
    {
      title: 'Am Montag = el lunes',
      text: ['Für **am Montag** braucht man keine Präposition – nur den Artikel. Mit `los` heißt es **montags** (jeden Montag).'],
      pairs: [
        { de: 'am Montag', es: '{el} lunes' },
        { de: 'montags (jeden Montag)', es: '{los} lunes' },
      ],
      examples: [
        { es: 'El lunes trabajo en casa.', de: 'Am Montag arbeite ich zu Hause.' },
        { es: 'Los domingos como con mi familia.', de: 'Sonntags esse ich mit meiner Familie.' },
        { es: 'El sábado tengo una fiesta.', de: 'Am Samstag habe ich eine Party.' },
      ],
    },
    {
      title: '¿Qué día es hoy?',
      text: ['Nach `Hoy es …` steht der Tag **ohne** Artikel.'],
      examples: [{ es: '¿Qué día es hoy? – Hoy es martes.', de: 'Welcher Tag ist heute? – Heute ist Dienstag.' }],
    },
    {
      title: 'Die Mehrzahl',
      text: [
        '`lunes` bis `viernes` sind in der Mehrzahl gleich: `los lunes`, `los viernes`.',
        '`sábado` und `domingo` bekommen ein -s: `los sábados`, `los domingos`.',
      ],
      tip: '`de lunes a viernes` = von Montag bis Freitag.',
    },
  ],
  practice: ex(
    gap('Hoy es ___.', ['lunes', 'el lunes', 'los lunes'], 0, 'Heute ist Montag.'),
    gap('___ sábado tengo una fiesta.', ['El', 'Los', 'En'], 0, 'Am Samstag habe ich eine Party.'),
    gap('___ domingos como con mi familia.', ['Los', 'El', 'En'], 0, 'Sonntags esse ich mit meiner Familie.'),
    gap('El día después del lunes es el ___.', ['martes', 'domingo', 'jueves'], 0, 'Der Tag nach Montag ist der Dienstag.'),
    gap('La ___ tiene siete días.', ['semana', 'hora', 'tarde'], 0, 'Die Woche hat sieben Tage.'),
    situation('Du willst wissen, welcher Tag heute ist.', ['¿Qué día es hoy?', '¿Qué hora es?', '¿Cuántos días tiene?'], 0),
    translate('am Freitag', ['el viernes', 'en viernes', 'a viernes'], 0),
    translate('mittwochs', ['los miércoles', 'el miércoles', 'en miércoles'], 0),
    compare(['El jueves trabajo.', 'En jueves trabajo.'], 0, { why: '**am Donnerstag** = `el jueves`, ohne Präposition.' }),
    compare(['Hoy es viernes.', 'Hoy es Viernes.'], 0, { why: 'Wochentage schreibt man klein.' }),
    err('En lunes estudio español.', 0, 'El', 'Am Montag lerne ich Spanisch.', '**am** + Wochentag = `el`.'),
    order('Los sábados no trabajo.', 'Samstags arbeite ich nicht.'),
    match('Wochentage', [
      ['lunes', 'Montag'],
      ['miércoles', 'Mittwoch'],
      ['viernes', 'Freitag'],
      ['domingo', 'Sonntag'],
    ]),
    typeIn('Wie heißt der Tag auf Spanisch? Tippe das Wort.', ['miércoles'], { de: 'Mittwoch', why: '`miércoles` schreibt man mit Akzent auf dem **e**.' }),
    tf('El sábado y el domingo no trabajo.', true, { de: 'Am Samstag und am Sonntag arbeite ich nicht.' }),
  ),
  review: ex(
    read(
      { text: ['Pablo trabaja de lunes a viernes. Los martes y los jueves estudia inglés a las siete de la tarde. El sábado visita a sus padres y el domingo descansa.'] },
      [
        { q: 'Wann lernt Pablo Englisch?', opts: ['dienstags und donnerstags', 'montags und mittwochs', 'am Samstag'], a: 0 },
        { q: 'Was macht Pablo am Sonntag?', opts: ['Er ruht sich aus.', 'Er besucht seine Eltern.', 'Er arbeitet.'], a: 0 },
      ],
    ),
    gap('Hoy es ___. Mañana es jueves.', ['miércoles', 'martes', 'viernes'], 0, 'Heute ist Mittwoch. Morgen ist Donnerstag.'),
  ),
  test: ex(
    meaning('los domingos', ['sonntags', 'am Sonntag', 'der Sonntag'], 0),
    gap('___ martes tengo clase.', ['El', 'En', 'A'], 0, 'Am Dienstag habe ich Unterricht.'),
    translate('Heute ist Samstag.', ['Hoy es sábado.', 'Hoy es el sábado.', 'Hoy son sábado.'], 0),
    pick('Welcher Tag ist „jueves“?', ['Donnerstag', 'Dienstag', 'Mittwoch'], 0, { lang: 'de' }),
    tf('el lunes', true, { de: 'am Montag / der Montag' }),
  ),
  summary: [
    '`lunes, martes, miércoles, jueves, viernes, sábado, domingo` – klein geschrieben, männlich',
    '`el lunes` = am Montag · `los lunes` = montags',
    '`Hoy es martes.` – ohne Artikel',
    '`de lunes a viernes` = von Montag bis Freitag',
  ],
});

// ---------------------------------------------------------------------------
const fecha = lesson({
  id: 'a1-fecha',
  title: 'El 5 de mayo – Datum und Jahreszeiten',
  goal: 'Du sagst das Datum und sprichst über Jahreszeiten: `Mi cumpleaños es el 3 de junio. En verano hace calor.`',
  intro: [
    'Die Monate kennst du jetzt. In dieser Lektion sagst du damit das Datum.',
    'Dazu kommen die Jahreszeiten – und das Wetter mit `hace`.',
  ],
  words: [
    noun('mes', 'el', 'mes', 'Monat', { aus: 'MES' }),
    noun('primavera', 'la', 'primavera', 'Frühling', { aus: 'pri-ma-BE-ra', em: '🌷' }),
    noun('verano', 'el', 'verano', 'Sommer', { aus: 'be-RA-no', em: '🌻' }),
    noun('otono', 'el', 'otoño', 'Herbst', { aus: 'o-TO-njo', em: '🍂' }),
    noun('invierno', 'el', 'invierno', 'Winter', { aus: 'in-BJER-no', em: '⛄' }),
    other('hace', 'hace', 'es ist (beim Wetter)', { aus: 'A-the', note: 'Wörtlich: „es macht“: `Hace frío.` = Es ist kalt.' }),
  ],
  reuse: ['cumpleanos', 'frio', 'calor', 'anyo'],
  skills: [{ id: 'a1-fecha', title: 'Datum, Monate und Jahreszeiten', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'Das Datum',
      text: [
        'Datum: `el` + Zahl + `de` + Monat. Man sagt die normale Zahl: `el doce de octubre`.',
        'Für den Ersten sagt man meist `el uno`: `el uno de mayo`.',
      ],
      pairs: [
        { de: 'Heute ist der 5. Mai.', es: 'Hoy es {5 de mayo}.' },
        { de: 'am 12. Oktober', es: '{el} 12 {de} octubre' },
      ],
    },
    {
      title: '¿Cuándo es tu cumpleaños?',
      text: ['Mit Tag: `el 3 de junio`. Nur der Monat: `en julio`.'],
      examples: [
        { es: '¿Cuándo es tu cumpleaños? – Es el 3 de junio.', de: 'Wann hast du Geburtstag? – Am 3. Juni.' },
        { es: 'Mi cumpleaños es en julio.', de: 'Mein Geburtstag ist im Juli.' },
      ],
    },
    {
      title: 'Die Jahreszeiten',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['la primavera', 'der Frühling'],
          ['el verano', 'der Sommer'],
          ['el otoño', 'der Herbst'],
          ['el invierno', 'der Winter'],
        ],
        esCols: [0],
      },
      text: ['**im Sommer** = `en verano` – meist ohne Artikel.'],
    },
    {
      title: 'hace frío, hace calor',
      text: ['Beim Wetter sagt man `hace` – wörtlich „es macht“. Vergleiche mit `tener`:'],
      pairs: [
        { de: 'Es ist kalt.', es: '{Hace} frío.' },
        { de: 'Mir ist kalt.', es: '{Tengo} frío.' },
        { de: 'Im Sommer ist es sehr heiß.', es: 'En verano {hace} mucho calor.' },
      ],
    },
  ],
  practice: ex(
    gap('Hoy es el 3 ___ mayo.', ['de', 'en', 'a'], 0, 'Heute ist der 3. Mai.'),
    gap('Mi cumpleaños es ___ julio.', ['en', 'el', 'de'], 0, 'Mein Geburtstag ist im Juli.'),
    gap('Mi cumpleaños es ___ 9 de abril.', ['el', 'en', 'a'], 0, 'Mein Geburtstag ist am 9. April.'),
    gap('En ___ hace frío.', ['invierno', 'verano', 'primavera'], 0, 'Im Winter ist es kalt.'),
    gap('En verano ___ calor.', ['hace', 'tiene', 'es'], 0, 'Im Sommer ist es heiß.'),
    situation('Du fragst eine Freundin nach ihrem Geburtstag.', ['¿Cuándo es tu cumpleaños?', '¿Qué día es hoy?', '¿Cuántos años tienes?'], 0),
    translate('am 24. Dezember', ['el 24 de diciembre', 'en 24 de diciembre', 'el diciembre 24'], 0),
    translate('Es ist kalt.', ['Hace frío.', 'Es frío.', 'Tengo frío.'], 0, { why: 'Wetter: `hace`. `Tengo frío.` heißt „Mir ist kalt.“' }),
    compare(['En verano hace calor.', 'En verano es calor.'], 0),
    compare(['Mi cumpleaños es el 2 de mayo.', 'Mi cumpleaños es en 2 de mayo.'], 0),
    err('En invierno es mucho frío.', 2, 'hace', 'Im Winter ist es sehr kalt.', 'Wetter → `hace`.'),
    order('En invierno hace mucho frío.', 'Im Winter ist es sehr kalt.'),
    match('Jahreszeiten', [
      ['la primavera', 'der Frühling'],
      ['el verano', 'der Sommer'],
      ['el otoño', 'der Herbst'],
      ['el invierno', 'der Winter'],
    ]),
    tf('el invierno', true, { em: '⛄' }),
  ),
  review: ex(
    read(
      { text: ['Me llamo Lena. Vivo en Málaga desde mayo. En verano hace mucho calor, pero en invierno no hace frío. Mi cumpleaños es el 30 de octubre, en otoño.'] },
      [
        { q: 'Seit wann wohnt Lena in Málaga?', opts: ['seit Mai', 'seit Oktober', 'seit dem Winter'], a: 0 },
        { q: 'Wann hat Lena Geburtstag?', opts: ['am 30. Oktober', 'am 13. Oktober', 'am 30. Mai'], a: 0 },
      ],
    ),
    gap('Un año tiene doce ___.', ['meses', 'semanas', 'días'], 0, 'Ein Jahr hat zwölf Monate.'),
  ),
  test: ex(
    meaning('el 1 de enero', ['der 1. Januar', 'der 11. Januar', 'der 1. Juni'], 0),
    gap('En ___ hace calor.', ['verano', 'invierno', 'enero'], 0, 'Im Sommer ist es heiß.'),
    translate('Wann ist dein Geburtstag?', ['¿Cuándo es tu cumpleaños?', '¿Cuántos años tienes?', '¿Dónde es tu cumpleaños?'], 0),
    compare(['Hace calor.', 'Es calor.'], 0),
    tf('la primavera', true, { em: '🌷' }),
  ),
  summary: [
    'Datum: `el 5 de mayo` · nur Monat: `en mayo`',
    '`la primavera` · `el verano` · `el otoño` · `el invierno`',
    'Wetter mit `hace`: `Hace frío.` `Hace calor.` – aber `Tengo frío.` = Mir ist kalt.',
  ],
});

// ---------------------------------------------------------------------------
const citas = lesson({
  id: 'a1-citas',
  title: 'Una cita – Termine',
  goal: 'Du vereinbarst Termine und sagst, wann etwas ist: `a las diez`, `el lunes`, `en mayo`.',
  intro: [
    'In Spanien brauchst du für vieles einen Termin: beim Arzt, auf dem Amt, beim Friseur.',
    'Du lernst, wie du einen Termin vereinbarst – und alle Zeitangaben zusammen.',
  ],
  words: [
    noun('cita', 'la', 'cita', 'Termin / Verabredung', { aus: 'THI-ta', syn: 'cita' }),
    phrase('cita-previa', 'cita previa', 'vorher vereinbarter Termin', { aus: 'THI-ta PRE-bja', syn: 'cita' }),
    noun('fin-de-semana', 'el', 'fin de semana', 'Wochenende', { aus: 'FIN de se-MA-na' }),
    adj('proximo', 'próximo', 'nächster', { aus: 'PROK-si-mo' }),
    adv('temprano', 'temprano', 'früh', { aus: 'tem-PRA-no' }),
    adv('tarde-spaet', 'tarde', 'spät', { aus: 'TAR-de' }),
    adj('libre', 'libre', 'frei', { aus: 'LI-bre' }),
    phrase('antes-de', 'antes de', 'vor (zeitlich)', { aus: 'AN-tes de' }),
  ],
  reuse: ['a', 'hora', 'lunes', 'semana'],
  skills: [{ id: 'a1-citas', title: 'Termine und Zeitangaben', type: 'communication' }],
  explain: [
    {
      title: 'Wann? – alle Zeitangaben',
      table: {
        head: ['Wann?', 'Spanisch', 'Deutsch'],
        rows: [
          ['Uhrzeit', 'a las ocho', 'um acht Uhr'],
          ['Tag', 'el lunes', 'am Montag'],
          ['Datum', 'el 5 de mayo', 'am 5. Mai'],
          ['Monat', 'en mayo', 'im Mai'],
          ['Jahreszeit', 'en verano', 'im Sommer'],
          ['Wochenende', 'el fin de semana', 'am Wochenende'],
        ],
        esCols: [1],
      },
    },
    {
      title: 'Einen Termin vereinbaren',
      examples: [
        { es: '– Quería una cita, por favor.', de: '– Ich hätte gern einen Termin, bitte.' },
        { es: '– ¿El martes a las diez?', de: '– Am Dienstag um zehn?' },
        { es: '– Mejor el jueves. ¿Tiene algo libre?', de: '– Lieber am Donnerstag. Haben Sie etwas frei?' },
        { es: '– Sí, el jueves a las once.', de: '– Ja, am Donnerstag um elf.' },
      ],
    },
    {
      title: 'cita previa',
      text: [
        'Auf Ämtern, beim Arzt und bei vielen Banken braucht man in Spanien `cita previa`: einen Termin, den man vorher vereinbart – oft online oder per Telefon.',
        'Ohne `cita previa` wird man oft nicht bedient.',
      ],
    },
    {
      title: 'nächster, vor, früh, spät',
      examples: [
        { es: 'el próximo lunes', de: 'nächsten Montag' },
        { es: 'la próxima semana', de: 'nächste Woche' },
        { es: 'antes de las nueve', de: 'vor neun Uhr' },
        { es: 'Es temprano.', de: 'Es ist früh.' },
        { es: 'Es tarde.', de: 'Es ist spät.' },
      ],
      tip: '`tarde` heißt **spät** – und `la tarde` ist der Nachmittag.',
    },
  ],
  practice: ex(
    gap('La clase es ___ las nueve.', ['a', 'en', 'el'], 0, 'Der Unterricht ist um neun Uhr.'),
    gap('Trabajo ___ lunes.', ['el', 'en', 'a'], 0, 'Ich arbeite am Montag.'),
    gap('Mi cumpleaños es ___ marzo.', ['en', 'el', 'a'], 0, 'Mein Geburtstag ist im März.'),
    gap('Quería una ___ con el señor García.', ['cita', 'hora', 'semana'], 0, 'Ich hätte gern einen Termin bei Herrn García.'),
    gap('El ___ fin de semana visito a mis padres.', ['próximo', 'tarde', 'antes'], 0, 'Am nächsten Wochenende besuche ich meine Eltern.'),
    gap('¿Tienes tiempo el jueves? – Sí, estoy ___.', ['libre', 'ocupado', 'tarde'], 0, 'Hast du am Donnerstag Zeit? – Ja, ich habe frei.'),
    gap('Son las doce de la noche. ¡Es muy ___!', ['tarde', 'temprano', 'libre'], 0, 'Es ist zwölf Uhr nachts. Es ist sehr spät!'),
    situation('Du rufst an und möchtest einen Termin.', ['Quería una cita, por favor.', 'Quería una semana, por favor.', 'Quería un fin de semana, por favor.'], 0),
    translate('am Wochenende', ['el fin de semana', 'en fin de semana', 'a fin de semana'], 0),
    translate('vor zehn Uhr', ['antes de las diez', 'antes las diez', 'a las diez'], 0),
    compare(['Trabajo el sábado.', 'Trabajo en sábado.'], 0),
    compare(['En agosto no trabajo.', 'El agosto no trabajo.'], 0, { why: 'Monat: `en` + Monat.' }),
    err('La cita es en las once.', 3, 'a', 'Der Termin ist um elf Uhr.', 'Uhrzeit: `a las …`.'),
    order('¿Tienes tiempo el viernes?', 'Hast du am Freitag Zeit?'),
    match('Wann?', [
      ['a las ocho', 'um acht Uhr'],
      ['el lunes', 'am Montag'],
      ['en mayo', 'im Mai'],
      ['en verano', 'im Sommer'],
    ]),
    tf('Es muy temprano.', true, { de: 'Es ist sehr früh.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Señora García', es: 'Buenos días, quería una cita, por favor.' },
          { who: 'Pablo', es: '¿El lunes a las nueve?' },
          { who: 'Señora García', es: 'El lunes no estoy libre. ¿Y el martes?' },
          { who: 'Pablo', es: 'El martes a las once y media.' },
          { who: 'Señora García', es: 'Perfecto. Gracias.' },
        ],
      },
      [
        { q: 'Wann hat Frau García den Termin?', opts: ['am Dienstag um 11:30', 'am Montag um 9:00', 'am Dienstag um 9:30'], a: 0 },
        { q: 'Warum nicht am Montag?', opts: ['Sie hat am Montag keine Zeit.', 'Montags ist geschlossen.', 'Es ist zu früh.'], a: 0 },
      ],
    ),
    gap('Para el banco necesitas cita ___.', ['previa', 'próxima', 'libre'], 0, 'Für die Bank brauchst du einen vorher vereinbarten Termin.'),
  ),
  test: ex(
    meaning('el próximo martes', ['nächsten Dienstag', 'letzten Dienstag', 'jeden Dienstag'], 0),
    gap('Estudio español ___ fin de semana.', ['el', 'en', 'a'], 0, 'Am Wochenende lerne ich Spanisch.'),
    translate('Ich habe einen Termin um zehn.', ['Tengo una cita a las diez.', 'Tengo una cita en las diez.', 'Tengo una cita las diez.'], 0),
    compare(['¿Estás libre mañana?', '¿Eres libre mañana?'], 0, { why: 'Frei sein (Zeit haben) → `estar libre`.' }),
    tf('Es tarde.', true, { de: 'Es ist spät.' }),
  ),
  summary: [
    '`a las ocho` · `el lunes` · `el 5 de mayo` · `en mayo` · `en verano` · `el fin de semana`',
    '`Quería una cita.` = Ich hätte gern einen Termin. · `cita previa` = vorher vereinbarter Termin',
    '`próximo` nächster · `antes de` vor · `temprano` früh · `tarde` spät · `estar libre` frei sein',
  ],
});

// ---------------------------------------------------------------------------
const frecuencia = lesson({
  id: 'a1-frecuencia',
  title: 'Siempre, a veces, nunca – wie oft?',
  goal: 'Du sagst, wie oft du etwas machst: `Siempre como en casa. A veces trabajo los sábados.`',
  intro: ['Immer, oft, manchmal, nie: So sprichst du über Gewohnheiten.', 'Dazu kommen feste Ausdrücke wie **jeden Tag** und **einmal pro Woche**.'],
  words: [
    adv('siempre', 'siempre', 'immer', { aus: 'SJEM-pre' }),
    phrase('a-veces', 'a veces', 'manchmal', { aus: 'a BE-thes' }),
    adv('normalmente', 'normalmente', 'normalerweise', { aus: 'nor-mal-MEN-te' }),
    phrase('a-menudo', 'a menudo', 'oft', { aus: 'a me-NU-do' }),
    phrase('todos-los-dias', 'todos los días', 'jeden Tag', { aus: 'TO-dos los DI-as' }),
    phrase('de-vez-en-cuando', 'de vez en cuando', 'ab und zu', { aus: 'de BETH en KWAN-do' }),
  ],
  reuse: ['nunca', 'casi', 'vez'],
  skills: [{ id: 'a1-frecuencia', title: 'Häufigkeit: siempre, a veces, nunca', type: 'grammar' }],
  explain: [
    {
      title: 'Wie oft?',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['siempre', 'immer'],
          ['normalmente', 'normalerweise'],
          ['a menudo', 'oft'],
          ['a veces', 'manchmal'],
          ['de vez en cuando', 'ab und zu'],
          ['casi nunca', 'fast nie'],
          ['nunca', 'nie'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'Wo steht das Wort?',
      text: ['Häufigkeitswörter stehen meist am Satzanfang, vor dem Verb – oder am Satzende.'],
      examples: [
        { es: 'Siempre como en casa.', de: 'Ich esse immer zu Hause.' },
        { es: 'Cocino a menudo.', de: 'Ich koche oft.' },
        { es: 'A veces trabajo los sábados.', de: 'Manchmal arbeite ich samstags.' },
      ],
    },
    {
      title: 'nunca – denk an die doppelte Verneinung',
      examples: [
        { es: 'Nunca bebo café.', de: 'Ich trinke nie Kaffee.' },
        { es: 'No bebo café nunca.', de: 'Ich trinke nie Kaffee.' },
      ],
      tip: 'Steht `nunca` vor dem Verb, fällt `no` weg. Steht es dahinter, braucht man `no` vor dem Verb.',
    },
    {
      title: 'Jeden Tag, einmal pro Woche',
      examples: [
        { es: 'Estudio español todos los días.', de: 'Ich lerne jeden Tag Spanisch.' },
        { es: 'Llamo a mi madre una vez a la semana.', de: 'Ich rufe meine Mutter einmal pro Woche an.' },
        { es: 'Como paella dos veces al mes.', de: 'Ich esse zweimal im Monat Paella.' },
      ],
      tip: '`una vez a la semana` = einmal pro Woche · `dos veces al mes` = zweimal im Monat',
    },
  ],
  practice: ex(
    gap('___ como en casa. Nunca en un restaurante.', ['Siempre', 'Nunca', 'A veces'], 0, 'Ich esse immer zu Hause. Nie im Restaurant.'),
    gap('No bebo vino ___.', ['nunca', 'siempre', 'a menudo'], 0, 'Ich trinke nie Wein.'),
    gap('Estudio español todos los ___.', ['días', 'semanas', 'veces'], 0, 'Ich lerne jeden Tag Spanisch.'),
    gap('Llamo a mi madre dos ___ a la semana.', ['veces', 'vez', 'días'], 0, 'Ich rufe meine Mutter zweimal pro Woche an.'),
    gap('___ trabajo los sábados, pero no siempre.', ['A veces', 'Nunca', 'Siempre'], 0, 'Manchmal arbeite ich samstags, aber nicht immer.'),
    situation('Du sagst, dass du normalerweise um zwei Uhr zu Mittag isst.', ['Normalmente como a las dos.', 'Nunca como a las dos.', 'Normalmente como las dos.'], 0),
    translate('Ich koche oft.', ['Cocino a menudo.', 'Cocino de vez en cuando.', 'Nunca cocino.'], 0),
    translate('ab und zu', ['de vez en cuando', 'todos los días', 'siempre'], 0),
    compare(['Nunca como carne.', 'Nunca no como carne.'], 0),
    err('Estudio español todo los días.', 2, 'todos', 'Ich lerne jeden Tag Spanisch.', '`los días` → `todos`.'),
    order('A veces cocino en casa.', 'Manchmal koche ich zu Hause.'),
    match('Wie oft?', [
      ['siempre', 'immer'],
      ['a menudo', 'oft'],
      ['a veces', 'manchmal'],
      ['nunca', 'nie'],
    ]),
    tf('Leo todos los días.', true, { de: 'Ich lese jeden Tag.' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Marta es profesora. Normalmente trabaja de lunes a viernes. A veces trabaja los sábados por la mañana. Nunca trabaja los domingos: los domingos siempre come con su familia.',
        ],
      },
      [
        { q: 'Wann arbeitet Marta nie?', opts: ['sonntags', 'samstags', 'montags'], a: 0 },
        { q: 'Was macht Marta sonntags immer?', opts: ['Sie isst mit ihrer Familie.', 'Sie arbeitet.', 'Sie lernt.'], a: 0 },
      ],
    ),
    gap('¿Cocinas ___? – Sí, todos los días.', ['a menudo', 'nunca', 'tarde'], 0, 'Kochst du oft? – Ja, jeden Tag.'),
  ),
  test: ex(
    meaning('a veces', ['manchmal', 'immer', 'nie'], 0),
    gap('Nunca ___ café.', ['bebo', 'no bebo'], 0, 'Ich trinke nie Kaffee.', FIX),
    translate('einmal pro Woche', ['una vez a la semana', 'una vez la semana', 'un vez a la semana'], 0),
    compare(['Siempre estudio por la tarde.', 'Siempre estudio la por tarde.'], 0),
    tf('Como paella de vez en cuando.', true, { de: 'Ich esse ab und zu Paella.' }),
  ),
  summary: [
    '`siempre` immer · `normalmente` normalerweise · `a menudo` oft · `a veces` manchmal · `de vez en cuando` ab und zu · `nunca` nie',
    '`todos los días` jeden Tag · `una vez a la semana` einmal pro Woche',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const meses = vocab({
  id: 'a1-k-meses',
  after: 'a1-dias',
  title: 'Die Monate',
  about: 'die zwölf Monate',
  words: [
    O('enero', 'Januar', 'e-NE-ro', ['Mi cumpleaños es en {enero}.', 'Mein Geburtstag ist im Januar.']),
    O('febrero', 'Februar', 'fe-BRE-ro', ['{Febrero} tiene veintiocho días.', 'Der Februar hat 28 Tage.']),
    O('marzo', 'März', 'MAR-tho', ['El curso es en {marzo}.', 'Der Kurs ist im März.']),
    O('abril', 'April', 'a-BRIL', ['En {abril} viajamos a Sevilla.', 'Im April reisen wir nach Sevilla.']),
    O('mayo', 'Mai', 'MA-jo', ['Mi hermana vive en Madrid desde {mayo}.', 'Meine Schwester wohnt seit Mai in Madrid.']),
    O('junio', 'Juni', 'CHU-njo', ['En {junio} los niños no tienen clase.', 'Im Juni haben die Kinder keinen Unterricht.']),
    O('julio', 'Juli', 'CHU-ljo', ['En {julio} trabajo poco.', 'Im Juli arbeite ich wenig.']),
    O('agosto', 'August', 'a-GOS-to', ['En {agosto} muchas tiendas están cerradas.', 'Im August sind viele Läden geschlossen.']),
    O('septiembre', 'September', 'sep-TJEM-bre', ['Tengo un examen en {septiembre}.', 'Ich habe im September eine Prüfung.']),
    O('octubre', 'Oktober', 'ok-TU-bre', ['Mi cumpleaños es el 5 de {octubre}.', 'Mein Geburtstag ist am 5. Oktober.']),
    O('noviembre', 'November', 'no-BJEM-bre', ['{Noviembre} tiene treinta días.', 'Der November hat 30 Tage.']),
    O('diciembre', 'Dezember', 'di-THJEM-bre', ['En {diciembre} visitamos a la familia.', 'Im Dezember besuchen wir die Familie.']),
  ],
  notes: [
    {
      title: 'Monate: klein und ohne Artikel',
      text: [
        'Monate schreibt man auf Spanisch klein: `enero`, `mayo`.',
        '**im Mai** = `en mayo` – ohne Artikel.',
      ],
    },
  ],
});

const wetter = vocab({
  id: 'a1-k-wetter',
  after: 'a1-fecha',
  title: 'Das Wetter',
  about: 'Sonne, Regen, Wind und Temperatur',
  words: [
    P('hace sol', 'die Sonne scheint', 'A-the SOL', ['Hoy {hace sol}.', 'Heute scheint die Sonne.']),
    P('hace viento', 'es ist windig', 'A-the BJEN-to', ['En la playa {hace viento}.', 'Am Strand ist es windig.']),
    P('hace buen tiempo', 'das Wetter ist schön', 'A-the BWEN TJEM-po', ['En primavera {hace buen tiempo}.', 'Im Frühling ist das Wetter schön.']),
    P('llueve', 'es regnet', 'JWE-be', ['En Galicia {llueve} mucho.', 'In Galicien regnet es viel.']),
    P('nieva', 'es schneit', 'NJE-ba', ['En invierno {nieva} en Asturias.', 'Im Winter schneit es in Asturien.']),
    N('la', 'lluvia', 'Regen', 'JU-bja', ['La {lluvia} es buena para las plantas.', 'Der Regen ist gut für die Pflanzen.'], { em: '🌧️' }),
    N('la', 'nieve', 'Schnee', 'NJE-be', ['La {nieve} es blanca.', 'Der Schnee ist weiß.'], { em: '❄️' }),
    N('el', 'viento', 'Wind', 'BJEN-to', ['Hoy hay mucho {viento}.', 'Heute ist viel Wind.'], { em: '💨' }),
    N('la', 'nube', 'Wolke', 'NU-be', ['Hoy hay muchas {nubes}.', 'Heute gibt es viele Wolken.'], { em: '☁️' }),
    N('el', 'grado', 'Grad', 'GRA-do', ['Hoy estamos a 30 {grados}.', 'Heute haben wir 30 Grad.'], { em: '🌡️' }),
    A('nublado', 'bewölkt', 'nu-BLA-do', ['Hoy está {nublado}.', 'Heute ist es bewölkt.'], { em: '🌥️' }),
    N('la', 'temperatura', 'Temperatur', 'tem-pe-ra-TU-ra', ['La {temperatura} es de 20 grados.', 'Die Temperatur liegt bei 20 Grad.']),
  ],
  notes: [
    {
      title: '¿Qué tiempo hace?',
      text: [
        'So fragst du nach dem Wetter: `¿Qué tiempo hace?`',
        'Mit `hace`: `hace sol`, `hace viento`, `hace frío`, `hace calor`, `hace buen tiempo`. Für Regen und Schnee gibt es eigene Verben: `llueve`, `nieva`. Und für Wolken: `está nublado`.',
      ],
    },
  ],
});

export const A1_CH7: ChapterDef = {
  id: 'a1-7',
  title: 'Zeit',
  description: 'Uhrzeit, Wochentage, Monate, Datum, Termine, Wetter und wie oft man etwas macht.',
  topics: [
    { id: 'a1-7-1', title: 'Uhrzeit und Kalender', lessons: [hora, dias, fecha] },
    { id: 'a1-7-2', title: 'Termine und Gewohnheiten', lessons: [citas, frecuencia] },
  ],
};

export const A1_CH7_VOCAB: Lesson[] = [meses, wetter];
