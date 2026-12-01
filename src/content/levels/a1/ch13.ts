// A1 – Kapitel 13: Arbeit (Berufe männlich/weiblich, Arbeitsalltag) und A1-Gesamtwiederholung.
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { compare, conj, err, ex, gap, match, meaning, noun, order, read, situation, tf, translate, verb } from '../../helpers';
import { A, N, P, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const profesiones = lesson({
  id: 'a1-profesiones',
  title: '¿A qué te dedicas? – Berufe',
  goal: 'Du sagst, was du beruflich machst: `Soy ingeniera. Trabajo de cocinero.`',
  intro: [
    'Was machst du beruflich? Diese Frage hörst du beim Kennenlernen oft.',
    'Berufe haben im Spanischen meist eine männliche und eine weibliche Form.',
  ],
  words: [
    verb('dedicarse', 'dedicarse', 'beruflich tun / sich widmen', { aus: 'de-di-KAR-se', forms: conj('dedicarse', 'me dedico', 'se dedica') }),
    noun('abogado', 'el', 'abogado', 'Anwalt', { aus: 'a-bo-GA-do' }),
    noun('abogada', 'la', 'abogada', 'Anwältin', { aus: 'a-bo-GA-da' }),
    noun('ingeniero', 'el', 'ingeniero', 'Ingenieur', { aus: 'in-che-NJE-ro' }),
    noun('ingeniera', 'la', 'ingeniera', 'Ingenieurin', { aus: 'in-che-NJE-ra' }),
    noun('periodista', 'el', 'periodista', 'Journalist / Journalistin', { aus: 'pe-rjo-DIS-ta', note: 'Gleich für Männer und Frauen: `el periodista`, `la periodista`.' }),
    noun('cocinero', 'el', 'cocinero', 'Koch', { aus: 'ko-thi-NE-ro', em: '🧑‍🍳' }),
    noun('cocinera', 'la', 'cocinera', 'Köchin', { aus: 'ko-thi-NE-ra' }),
  ],
  reuse: ['profesor', 'profesora', 'medico', 'estudiante', 'camarero'],
  skills: [{ id: 'a1-profesiones', title: 'Berufe: männlich und weiblich', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'Nach dem Beruf fragen',
      examples: [
        { es: '¿A qué te dedicas?', de: 'Was machst du beruflich?' },
        { es: '¿A qué se dedica usted?', de: 'Was machen Sie beruflich?' },
        { es: '¿En qué trabajas?', de: 'Als was arbeitest du?' },
        { es: 'Soy abogada.', de: 'Ich bin Anwältin.' },
        { es: 'Trabajo de camarero.', de: 'Ich arbeite als Kellner.' },
      ],
    },
    {
      title: 'Ohne Artikel',
      text: ['Wie im Deutschen steht vor dem Beruf kein Artikel: `Soy profesora.` – nicht `Soy una profesora.`'],
    },
    {
      title: 'Männlich und weiblich',
      table: {
        head: ['Regel', 'männlich', 'weiblich'],
        rows: [
          ['-o → -a', 'el abogado', 'la abogada'],
          ['Konsonant + a', 'el profesor', 'la profesora'],
          ['-ista: gleich', 'el periodista', 'la periodista'],
          ['-e: gleich', 'el estudiante', 'la estudiante'],
        ],
        esCols: [1, 2],
      },
      tip: 'Auch `el médico` – `la médica`, `el camarero` – `la camarera`, `el cocinero` – `la cocinera`.',
    },
    {
      title: 'trabajar de, como, en',
      examples: [
        { es: 'Trabajo de cocinero en un restaurante.', de: 'Ich arbeite als Koch in einem Restaurant.' },
        { es: 'Trabajo como periodista.', de: 'Ich arbeite als Journalist.' },
        { es: 'Mi hermana trabaja en un hospital.', de: 'Meine Schwester arbeitet in einem Krankenhaus.' },
      ],
    },
  ],
  practice: ex(
    gap('¿A qué te ___?', ['dedicas', 'dedica', 'dedico'], 0, 'Was machst du beruflich?'),
    gap('Soy ___. Trabajo en un restaurante.', ['cocinero', 'abogado', 'periodista'], 0, 'Ich bin Koch. Ich arbeite in einem Restaurant.'),
    gap('Mi madre es ___.', ['abogada', 'abogado'], 0, 'Meine Mutter ist Anwältin.', FIX),
    gap('Lucía es ___.', ['periodista', 'periodistas'], 0, 'Lucía ist Journalistin.', FIX),
    gap('Trabajo ___ camarero.', ['de', 'en', 'a'], 0, 'Ich arbeite als Kellner.'),
    gap('Mi hermano es ___.', ['ingeniero', 'ingeniera'], 0, 'Mein Bruder ist Ingenieur.', FIX),
    situation('Du fragst eine ältere Dame höflich nach ihrem Beruf.', ['¿A qué se dedica usted?', '¿A qué te dedicas?', '¿Qué hace usted aquí?'], 0),
    translate('Ich bin Ingenieurin.', ['Soy ingeniera.', 'Soy una ingeniera.', 'Estoy ingeniera.'], 0),
    translate('Er arbeitet als Koch.', ['Trabaja de cocinero.', 'Trabaja de cocina.', 'Es de cocinero.'], 0),
    compare(['Soy profesor.', 'Soy un profesor.'], 0, { why: 'Vor dem Beruf steht kein Artikel.' }),
    err('Mi tía es abogado.', 3, 'abogada', 'Meine Tante ist Anwältin.', 'Eine Frau → `abogada`.'),
    order('¿A qué se dedica usted?', 'Was machen Sie beruflich?'),
    match('Berufe', [
      ['el abogado', 'der Anwalt'],
      ['la ingeniera', 'die Ingenieurin'],
      ['el periodista', 'der Journalist'],
      ['la cocinera', 'die Köchin'],
    ]),
    tf('el cocinero', true, { em: '🧑‍🍳' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: '¿A qué te dedicas, Julia?' },
          { who: 'Julia', es: 'Soy ingeniera. Trabajo en Bilbao. ¿Y tú?' },
          { who: 'Pablo', es: 'Yo trabajo de cocinero en un restaurante de Madrid.' },
        ],
      },
      [
        { q: 'Was ist Julia von Beruf?', opts: ['Ingenieurin', 'Köchin', 'Anwältin'], a: 0 },
        { q: 'Wo arbeitet Pablo?', opts: ['in einem Restaurant in Madrid', 'in Bilbao', 'in einem Hotel'], a: 0 },
      ],
    ),
    gap('Mis padres son ___.', ['abogados', 'abogado'], 0, 'Meine Eltern sind Anwälte.', FIX),
  ),
  test: ex(
    meaning('¿A qué te dedicas?', ['Was machst du beruflich?', 'Wem schenkst du das?', 'Wo wohnst du?'], 0),
    gap('Ella es ___.', ['cocinera', 'cocinero'], 0, 'Sie ist Köchin.', FIX),
    translate('Sie ist Journalistin.', ['Es periodista.', 'Es la periodista.', 'Está periodista.'], 0),
    compare(['Trabajo de camarera.', 'Trabajo de una camarera.'], 0),
    tf('Soy abogado.', true, { de: 'Ich bin Anwalt.' }),
  ),
  summary: [
    '`¿A qué te dedicas?` / `¿A qué se dedica usted?` = Was machst du / machen Sie beruflich?',
    '`Soy ingeniera.` – ohne Artikel · `Trabajo de cocinero.` = Ich arbeite als Koch.',
    'Männlich / weiblich: `abogado / abogada` · `-ista` und `-e` gleich: `el / la periodista`',
  ],
});

// ---------------------------------------------------------------------------
const trabajo = lesson({
  id: 'a1-trabajo',
  title: 'Mi trabajo – der Arbeitsalltag',
  goal: 'Du erzählst von deiner Arbeit: `Trabajo en una oficina. Mi jefa es muy simpática.`',
  intro: ['Wo arbeitest du? Wie sind deine Kollegen? Wann fängst du an?', 'In dieser Lektion sprichst du über deinen Arbeitsalltag – und über Arbeitszeiten in Spanien.'],
  words: [
    noun('oficina', 'la', 'oficina', 'Büro', { aus: 'o-fi-THI-na' }),
    noun('empresa', 'la', 'empresa', 'Firma / Unternehmen', { aus: 'em-PRE-sa' }),
    noun('jefe', 'el', 'jefe', 'Chef', { aus: 'CHE-fe' }),
    noun('jefa', 'la', 'jefa', 'Chefin', { aus: 'CHE-fa' }),
    noun('companero', 'el', 'compañero', 'Kollege', { aus: 'kom-pa-NJE-ro' }),
    noun('companera', 'la', 'compañera', 'Kollegin', { aus: 'kom-pa-NJE-ra' }),
    noun('sueldo', 'el', 'sueldo', 'Gehalt', { aus: 'SWEL-do' }),
    noun('reunion', 'la', 'reunión', 'Besprechung / Sitzung', { aus: 'rre-u-NJON' }),
  ],
  reuse: ['trabajo', 'empezar', 'terminar', 'ganar'],
  skills: [{ id: 'a1-trabajo', title: 'Über die Arbeit sprechen', type: 'communication' }],
  gen: { article: true },
  explain: [
    {
      title: 'Wo arbeitest du?',
      examples: [
        { es: 'Trabajo en una oficina.', de: 'Ich arbeite in einem Büro.' },
        { es: 'Trabajo en una empresa alemana.', de: 'Ich arbeite in einer deutschen Firma.' },
        { es: 'Hoy trabajo en casa.', de: 'Heute arbeite ich zu Hause.' },
      ],
      warn: 'Falscher Freund: eine Firma heißt `la empresa`. `la firma` ist die Unterschrift.',
    },
    {
      title: 'Menschen bei der Arbeit',
      table: {
        head: ['männlich', 'weiblich', 'Deutsch'],
        rows: [
          ['el jefe', 'la jefa', 'Chef / Chefin'],
          ['el compañero', 'la compañera', 'Kollege / Kollegin'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Mein Arbeitstag',
      examples: [
        { es: 'Empiezo a trabajar a las nueve.', de: 'Ich fange um neun an zu arbeiten.' },
        { es: 'Tengo una reunión con mi jefa a las once.', de: 'Ich habe um elf eine Besprechung mit meiner Chefin.' },
        { es: 'Como con mis compañeros.', de: 'Ich esse mit meinen Kollegen.' },
        { es: 'Termino a las seis.', de: 'Ich höre um sechs auf.' },
        { es: 'El sueldo es bueno.', de: 'Das Gehalt ist gut.' },
      ],
    },
    {
      title: 'Arbeitszeiten in Spanien',
      text: [
        'Viele Menschen in Spanien arbeiten von 9 bis 14 Uhr und dann noch einmal am Nachmittag – mit einer langen Mittagspause.',
        'Im Sommer arbeiten manche Firmen nur am Morgen. Das heißt „jornada intensiva“.',
      ],
      tip: 'Für Termine sagt man `ser`: `La reunión es a las once.` (Die Besprechung ist um elf.)',
    },
  ],
  practice: ex(
    gap('Trabajo en una ___ en el centro.', ['oficina', 'jefa', 'reunión'], 0, 'Ich arbeite in einem Büro in der Innenstadt.'),
    gap('Mi ___ es muy simpática.', ['jefa', 'jefe'], 0, 'Meine Chefin ist sehr nett.', FIX),
    gap('Tengo una ___ a las diez.', ['reunión', 'empresa', 'oficina'], 0, 'Ich habe um zehn eine Besprechung.'),
    gap('Como con mis ___.', ['compañeros', 'sueldos', 'oficinas'], 0, 'Ich esse mit meinen Kollegen.'),
    gap('El ___ es bueno, pero trabajo mucho.', ['sueldo', 'empresa', 'oficina'], 0, 'Das Gehalt ist gut, aber ich arbeite viel.'),
    gap('Trabajo en una ___ de coches.', ['empresa', 'reunión', 'jefa'], 0, 'Ich arbeite in einer Autofirma.'),
    situation('Du sagst, dass du mit deiner Kollegin zu Mittag isst.', ['Como con mi compañera.', 'Como con mi compañero.', 'Como con mi jefe.'], 0),
    translate('Mein Chef ist im Büro.', ['Mi jefe está en la oficina.', 'Mi jefe es en la oficina.', 'Mi jefa está en la oficina.'], 0),
    translate('Die Besprechung ist um elf.', ['La reunión es a las once.', 'La reunión hay a las once.', 'El reunión es a las once.'], 0),
    compare(['Tengo una reunión.', 'Tengo un reunión.'], 0),
    err('Mi compañero de trabajo se llama Lucía.', 1, 'compañera', 'Meine Kollegin heißt Lucía.', 'Eine Frau → `compañera`.'),
    order('¿A qué hora termina la reunión?', 'Um wie viel Uhr endet die Besprechung?'),
    match('Arbeit', [
      ['la oficina', 'das Büro'],
      ['la empresa', 'die Firma'],
      ['el sueldo', 'das Gehalt'],
      ['la reunión', 'die Besprechung'],
    ]),
    tf('Mi jefa es alemana.', true, { de: 'Meine Chefin ist Deutsche.' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Carmen trabaja en una empresa en Barcelona. Empieza a las nueve y termina a las seis. A las dos come con sus compañeros en un restaurante cerca de la oficina. Su jefe es muy amable, pero el sueldo no es muy bueno.',
        ],
      },
      [
        { q: 'Wann beginnt Carmen zu arbeiten?', opts: ['um neun', 'um zwei', 'um sechs'], a: 0 },
        { q: 'Was ist nicht so gut?', opts: ['das Gehalt', 'der Chef', 'das Restaurant'], a: 0 },
      ],
    ),
    gap('Hoy trabajo en casa, no en la ___.', ['oficina', 'reunión', 'jefa'], 0, 'Heute arbeite ich zu Hause, nicht im Büro.'),
  ),
  test: ex(
    meaning('mis compañeros de trabajo', ['meine Arbeitskollegen', 'meine Chefs', 'meine Schulfreunde'], 0),
    gap('La reunión ___ a las diez.', ['es', 'está', 'hay'], 0, 'Die Besprechung ist um zehn.'),
    translate('die Firma', ['la empresa', 'la firma', 'la oficina'], 0, { why: '`la firma` ist die Unterschrift – ein falscher Freund.' }),
    compare(['Mi jefa está en una reunión.', 'Mi jefa es en una reunión.'], 0),
    tf('el sueldo', true, { de: 'das Gehalt' }),
  ),
  summary: [
    '`la oficina` Büro · `la empresa` Firma · `el sueldo` Gehalt · `la reunión` Besprechung',
    '`el jefe / la jefa` · `el compañero / la compañera`',
    'Termine mit `ser`: `La reunión es a las once.`',
  ],
});

// ---------------------------------------------------------------------------
const repaso = lesson({
  id: 'a1-repaso',
  title: 'A1-Gesamtwiederholung',
  goal: 'Du wiederholst die wichtigsten Themen aus A1 in gemischten Übungen.',
  intro: [
    '¡Enhorabuena! Glückwunsch – du hast alle Kapitel von A1 geschafft.',
    'In dieser Lektion gibt es keine neuen Wörter. Du übst alles gemischt: Kennenlernen, Verben, `ser` und `estar`, Zeit, Weg, Gesundheit und Pläne.',
  ],
  words: [],
  reuse: ['llamarse', 'ser', 'estar', 'tener', 'hay', 'gustar', 'ir', 'poder', 'querer', 'tener-que'],
  skills: [{ id: 'a1-repaso', title: 'A1-Gesamtwiederholung', type: 'communication' }],
  explain: [
    {
      title: 'Was du in A1 gelernt hast',
      table: {
        head: ['Thema', 'Beispiel'],
        rows: [
          ['Sich vorstellen', 'Me llamo Anna. Soy alemana. Tengo 30 años.'],
          ['Verben im Präsens', 'hablo, comes, vivimos, quiero, puedo'],
          ['Fragen und Verneinung', '¿Dónde vives? No como nada.'],
          ['ser und estar', 'Es profesora. Está cansada. Está en Madrid.'],
          ['hay', 'Hay un banco en la plaza.'],
          ['gustar', 'Me gusta el cine. Me gustan los gatos.'],
          ['Zeit', 'Son las dos y media. El lunes a las ocho.'],
          ['Weg', 'Sigue todo recto y gira a la derecha.'],
          ['Pläne', 'Voy a viajar. Tengo que trabajar.'],
        ],
        esCols: [1],
      },
    },
    {
      title: 'Die wichtigsten Regeln',
      text: [
        '**Pronomen meist weglassen**: `Trabajo en Madrid.`',
        '**Doppelte Verneinung**: `No tengo nada.`',
        '**Ort und Befinden mit estar**: `Estoy en casa. Estoy bien.`',
        '**gustar**: `Me gusta …` (eine Sache) / `Me gustan …` (mehrere)',
        '**Pläne**: `voy a` + Infinitiv',
      ],
      tip: 'Wenn du ein Thema vergessen hast, öffne die Lektion einfach noch einmal.',
    },
    {
      title: 'Wie geht es weiter?',
      text: ['In A2 lernst du über die Vergangenheit zu sprechen, Dinge zu vergleichen und viele neue Themen aus dem Alltag in Spanien.'],
    },
  ],
  practice: ex(
    situation('Du stellst dich vor: Anna, aus Deutschland, 30 Jahre alt.', [
      'Me llamo Anna, soy de Alemania y tengo 30 años.',
      'Me llamo Anna, estoy de Alemania y soy 30 años.',
      'Llamo Anna, soy de Alemania y tengo 30 años.',
    ], 0),
    gap('Nosotros ___ en Valencia.', ['vivimos', 'vivís', 'viven'], 0, 'Wir wohnen in Valencia.'),
    gap('¿___ vives?', ['Dónde', 'Cuándo', 'Quién'], 0, 'Wo wohnst du?'),
    gap('No tengo ___.', ['nada', 'algo', 'alguien'], 0, 'Ich habe nichts.'),
    gap('Mi hermana ___ médica.', ['es', 'está', 'hay'], 0, 'Meine Schwester ist Ärztin.'),
    gap('Hoy ___ muy cansado.', ['estoy', 'soy', 'tengo'], 0, 'Heute bin ich sehr müde.'),
    gap('En mi calle ___ un supermercado.', ['hay', 'está', 'es'], 0, 'In meiner Straße gibt es einen Supermarkt.'),
    gap('Me ___ mucho los churros.', ['gustan', 'gusta'], 0, 'Ich mag Churros sehr.', FIX),
    gap('Son las tres y ___.', ['media', 'medio', 'cuarto'], 0, 'Es ist halb vier.'),
    gap('El lunes ___ que trabajar.', ['tengo', 'hay', 'soy'], 0, 'Am Montag muss ich arbeiten.'),
    gap('Mañana voy ___ visitar a mis padres.', ['a', 'de', 'en'], 0, 'Morgen werde ich meine Eltern besuchen.'),
    translate('Wohin gehst du?', ['¿Adónde vas?', '¿De dónde eres?', '¿Dónde estás?'], 0),
    translate('Kann ich mit Karte bezahlen?', ['¿Puedo pagar con tarjeta?', '¿Sé pagar con tarjeta?', '¿Puedo pago con tarjeta?'], 0),
    compare(['¿El queso? Lo compro.', '¿El queso? Compro lo.'], 0),
    compare(['Me duele la cabeza.', 'Me duelen la cabeza.'], 0),
    err('Yo se levanto a las siete.', 1, 'me', 'Ich stehe um sieben auf.', '`yo` → `me levanto`.'),
    order('¿Qué vas a hacer el fin de semana?', 'Was machst du am Wochenende?'),
    match('Frage und Antwort', [
      ['¿Cómo te llamas?', { es: 'Me llamo Pablo.' }],
      ['¿De dónde eres?', { es: 'Soy de Sevilla.' }],
      ['¿Qué hora es?', { es: 'Son las cinco.' }],
      ['¿Cuánto cuesta?', { es: 'Dos euros.' }],
    ]),
  ),
  review: ex(
    read(
      {
        text: [
          'Hola, me llamo Laura y soy de Bilbao. Tengo 28 años y vivo en Madrid con mi novio. Trabajo de enfermera en un hospital. Me gusta mucho mi trabajo, pero también tengo que trabajar los fines de semana. El año que viene nos vamos a mudar a Valencia, porque allí vive la familia de mi novio.',
        ],
      },
      [
        { q: 'Was ist Laura von Beruf?', opts: ['Krankenschwester', 'Ärztin', 'Lehrerin'], a: 0 },
        { q: 'Was gefällt Laura an ihrer Arbeit nicht so gut?', opts: ['Sie muss auch am Wochenende arbeiten.', 'Das Gehalt ist schlecht.', 'Der Chef ist unfreundlich.'], a: 0 },
        { q: 'Warum ziehen sie nach Valencia?', opts: ['Dort wohnt die Familie ihres Freundes.', 'Dort gibt es mehr Arbeit.', 'Laura mag Madrid nicht.'], a: 0 },
      ],
    ),
    gap('Los domingos ___ con mi familia.', ['como', 'come', 'comen'], 0, 'Sonntags esse ich mit meiner Familie.'),
    tf('Hay que tener cita previa.', true, { de: 'Man braucht einen vorher vereinbarten Termin.' }),
  ),
  test: ex(
    gap('¿Cómo ___ usted?', ['se llama', 'te llamas', 'me llamo'], 0, 'Wie heißen Sie?'),
    gap('La farmacia ___ al lado del banco.', ['está', 'es', 'hay'], 0, 'Die Apotheke ist neben der Bank.'),
    gap('A mis padres les ___ viajar.', ['gusta', 'gustan'], 0, 'Meine Eltern reisen gern.', FIX),
    gap('No conozco ___ nadie aquí.', ['a', 'de', 'en'], 0, 'Ich kenne hier niemanden.'),
    meaning('Siga todo recto y gire a la izquierda.', ['Gehen Sie geradeaus und biegen Sie links ab.', 'Gehen Sie zurück und biegen Sie rechts ab.', 'Nehmen Sie den Bus nach links.'], 0),
    meaning('Tengo dolor de estómago.', ['Ich habe Bauchschmerzen.', 'Ich habe Hunger.', 'Ich habe Halsschmerzen.'], 0),
    translate('Ich hätte gern ein Kilo Tomaten.', ['Quería un kilo de tomates.', 'Quería un kilo tomates.', 'Quiero un kilo de los tomates.'], 0),
    translate('Wir haben keine Zeit.', ['No tenemos tiempo.', 'Tenemos no tiempo.', 'No somos tiempo.'], 0),
    compare(['Estoy en casa.', 'Soy en casa.'], 0),
    tf('Voy a la playa en verano.', true, { de: 'Im Sommer fahre ich an den Strand.' }),
  ),
  summary: [
    'Du hast A1 geschafft – ¡enhorabuena!',
    'Die wichtigsten Regeln: Pronomen weglassen · doppelte Verneinung · `estar` für Ort und Befinden · `gustar` · `ir a` + Infinitiv',
    'Wiederhole schwierige Themen in den Lektionen und in der Tageswiederholung.',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const berufe = vocab({
  id: 'a1-k-berufe',
  after: 'a1-profesiones',
  title: 'Berufe',
  about: 'noch mehr Berufe',
  words: [
    N('el', 'dependiente', 'Verkäufer', 'de-pen-DJEN-te', ['El {dependiente} es muy amable.', 'Der Verkäufer ist sehr freundlich.']),
    N('la', 'dependienta', 'Verkäuferin', 'de-pen-DJEN-ta', ['La {dependienta} trabaja en una tienda de ropa.', 'Die Verkäuferin arbeitet in einem Kleidungsgeschäft.']),
    N('el', 'peluquero', 'Friseur', 'pe-lu-KE-ro', ['Mi {peluquero} es muy bueno.', 'Mein Friseur ist sehr gut.'], { em: '💇' }),
    N('la', 'peluquera', 'Friseurin', 'pe-lu-KE-ra', ['Mi hermana es {peluquera}.', 'Meine Schwester ist Friseurin.']),
    N('el', 'informático', 'IT-Fachmann', 'in-for-MA-ti-ko', ['Mi novio es {informático}.', 'Mein Freund arbeitet in der IT.']),
    N('la', 'informática', 'Informatik / IT-Fachfrau', 'in-for-MA-ti-ka', ['Estudio {informática}.', 'Ich studiere Informatik.']),
    N('el', 'funcionario', 'Beamter', 'fun-thjo-NA-rjo', ['Mi padre es {funcionario} en el ayuntamiento.', 'Mein Vater ist Beamter im Rathaus.']),
    N('el', 'recepcionista', 'Rezeptionist', 'rre-thep-thjo-NIS-ta', ['El {recepcionista} del hotel habla inglés.', 'Der Rezeptionist des Hotels spricht Englisch.']),
    N('el', 'taxista', 'Taxifahrer', 'tak-SIS-ta', ['El {taxista} conoce bien la ciudad.', 'Der Taxifahrer kennt die Stadt gut.']),
    N('el', 'fontanero', 'Klempner', 'fon-ta-NE-ro', ['Necesito un {fontanero} para el baño.', 'Ich brauche einen Klempner für das Bad.'], { em: '🔧' }),
    N('el', 'mecánico', 'Mechaniker', 'me-KA-ni-ko', ['El {mecánico} mira el coche.', 'Der Mechaniker schaut sich das Auto an.']),
    N('el', 'cartero', 'Briefträger', 'kar-TE-ro', ['El {cartero} trae las cartas.', 'Der Briefträger bringt die Briefe.'], { em: '📬' }),
  ],
  notes: [
    {
      title: 'Männlich und weiblich',
      text: [
        'Berufe auf -ista sind für Männer und Frauen gleich: `el taxista`, `la taxista`, `el recepcionista`, `la recepcionista`.',
        'Die meisten anderen haben zwei Formen: `el peluquero` – `la peluquera`, `el cartero` – `la cartera`.',
      ],
      tip: '`la cartera` heißt auch Geldbörse – der Zusammenhang zeigt, was gemeint ist.',
    },
  ],
});

const arbeit = vocab({
  id: 'a1-k-arbeit',
  after: 'a1-trabajo',
  title: 'Arbeit und Bewerbung',
  about: 'Vertrag, Bewerbung und Sozialversicherung',
  words: [
    N('el', 'contrato', 'Vertrag', 'kon-TRA-to', ['Tengo un {contrato} de un año.', 'Ich habe einen Vertrag für ein Jahr.']),
    N('la', 'nómina', 'Gehaltsabrechnung', 'NO-mi-na', ['Recibo la {nómina} cada mes.', 'Ich bekomme jeden Monat die Gehaltsabrechnung.']),
    P('la Seguridad Social', 'die Sozialversicherung', 'la se-gu-ri-DAD so-THJAL', ['Necesito el número de {la Seguridad Social}.', 'Ich brauche die Sozialversicherungsnummer.']),
    N('el', 'paro', 'Arbeitslosigkeit', 'PA-ro', ['Mi hermano está en el {paro}.', 'Mein Bruder ist arbeitslos.'], { pl: '-' }),
    N('el', 'puesto', 'Stelle / Posten', 'PWES-to', ['Busco un {puesto} de camarero.', 'Ich suche eine Stelle als Kellner.']),
    N('la', 'entrevista', 'Vorstellungsgespräch / Interview', 'en-tre-BIS-ta', ['Mañana tengo una {entrevista} de trabajo.', 'Morgen habe ich ein Vorstellungsgespräch.']),
    N('el', 'currículum', 'Lebenslauf', 'ku-RRI-ku-lum', ['Envío mi {currículum} a la empresa.', 'Ich schicke meinen Lebenslauf an die Firma.'], { pl: '-' }),
    A('jubilado', 'in Rente / pensioniert', 'chu-bi-LA-do', ['Mi abuelo está {jubilado}.', 'Mein Großvater ist in Rente.']),
    N('la', 'experiencia', 'Erfahrung', 'eks-pe-RJEN-thja', ['Tengo mucha {experiencia}.', 'Ich habe viel Erfahrung.']),
    N('el', 'turno', 'Schicht', 'TUR-no', ['Hoy tengo el {turno} de noche.', 'Heute habe ich Nachtschicht.']),
    N('el', 'autónomo', 'Selbstständiger', 'au-TO-no-mo', ['Mi padre es {autónomo}.', 'Mein Vater ist selbstständig.']),
    N('la', 'fábrica', 'Fabrik', 'FA-bri-ka', ['Trabajo en una {fábrica} de coches.', 'Ich arbeite in einer Autofabrik.'], { em: '🏭' }),
  ],
  notes: [
    {
      title: 'Arbeiten in Spanien',
      text: [
        'Mit einem Arbeitsvertrag (`contrato`) bekommst du jeden Monat deine Gehaltsabrechnung: `la nómina`.',
        'Für die Arbeit brauchst du eine Nummer der Sozialversicherung (`la Seguridad Social`).',
        '`estar en el paro` heißt arbeitslos sein.',
      ],
    },
  ],
});

export const A1_CH13: ChapterDef = {
  id: 'a1-13',
  title: 'Arbeit und Wiederholung',
  description: 'Berufe und Arbeitsalltag – und zum Schluss die A1-Gesamtwiederholung.',
  topics: [
    { id: 'a1-13-1', title: 'Beruf und Arbeit', lessons: [profesiones, trabajo] },
    { id: 'a1-13-2', title: 'A1-Gesamtwiederholung', lessons: [repaso] },
  ],
};

export const A1_CH13_VOCAB: Lesson[] = [berufe, arbeit];
