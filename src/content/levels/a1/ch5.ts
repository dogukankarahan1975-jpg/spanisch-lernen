// A1 – Kapitel 5: Wohnen (Zimmer, hay, estar für den Ort, hay oder estar, ser oder estar).
// Reihenfolge nach der Erwerbsforschung: estar für den Ort zuerst getrennt, die Abgrenzung zu ser danach (VanPatten 1987; Geeslin 2003).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate } from '../../helpers';
import { A, N, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const vivienda = lesson({
  id: 'a1-vivienda',
  title: 'Mi piso – Zimmer und Wohnung',
  goal: 'Du beschreibst deine Wohnung und ihre Zimmer: `Mi piso tiene dos habitaciones y una terraza.`',
  intro: [
    'In spanischen Städten wohnen die meisten Menschen in Wohnungen, oft mit Balkon oder Terrasse.',
    'In dieser Lektion lernst du die Zimmer und wie man eine Wohnung beschreibt.',
  ],
  words: [
    noun('habitacion', 'la', 'habitación', 'Zimmer / Schlafzimmer', { aus: 'a-bi-ta-THJON' }),
    noun('salon', 'el', 'salón', 'Wohnzimmer', { aus: 'sa-LON' }),
    noun('dormitorio', 'el', 'dormitorio', 'Schlafzimmer', { aus: 'dor-mi-TO-rjo' }),
    noun('terraza', 'la', 'terraza', 'Terrasse', { aus: 'te-RRA-tha' }),
    noun('balcon', 'el', 'balcón', 'Balkon', { aus: 'bal-KON' }),
    noun('ascensor', 'el', 'ascensor', 'Aufzug', { aus: 'as-then-SOR', em: '🛗' }),
  ],
  reuse: ['piso', 'casa', 'cocina', 'bano'],
  skills: [{ id: 'a1-vivienda', title: 'Die Wohnung beschreiben', type: 'communication' }],
  gen: { article: true },
  explain: [
    {
      title: 'piso oder casa?',
      text: [
        'Eine Wohnung heißt in Spanien `un piso`. `una casa` ist ein Haus.',
        '`casa` heißt aber auch **Zuhause**: `en casa` = zu Hause.',
      ],
      examples: [
        { es: 'Vivo en un piso en Madrid.', de: 'Ich wohne in einer Wohnung in Madrid.' },
        { es: 'Mis padres tienen una casa con jardín.', de: 'Meine Eltern haben ein Haus mit Garten.' },
        { es: 'Hoy estoy en casa.', de: 'Heute bin ich zu Hause.' },
      ],
    },
    {
      title: 'Die Zimmer',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['el salón', 'das Wohnzimmer'],
          ['el dormitorio', 'das Schlafzimmer'],
          ['la cocina', 'die Küche'],
          ['el baño', 'das Bad'],
          ['la terraza', 'die Terrasse'],
          ['el balcón', 'der Balkon'],
        ],
        esCols: [0],
      },
    },
    {
      title: '¿Cuántas habitaciones tiene?',
      text: [
        'In Wohnungsanzeigen zählt man die Schlafzimmer: `un piso de tres habitaciones` ist eine Wohnung mit drei Schlafzimmern – dazu kommen Wohnzimmer, Küche und Bad.',
        '`habitación` heißt Zimmer, oft Schlafzimmer – und im Hotel das Hotelzimmer. `dormitorio` ist immer das Schlafzimmer.',
      ],
      examples: [{ es: '¿Cuántas habitaciones tiene tu piso? – Tiene dos.', de: 'Wie viele Zimmer hat deine Wohnung? – Sie hat zwei.' }],
    },
    {
      title: 'Die Wohnung beschreiben',
      examples: [
        { es: 'El piso tiene ascensor.', de: 'Die Wohnung hat einen Aufzug.' },
        { es: 'Mi piso es grande y bonito.', de: 'Meine Wohnung ist groß und schön.' },
        { es: 'Tenemos un balcón y una terraza.', de: 'Wir haben einen Balkon und eine Terrasse.' },
      ],
    },
  ],
  practice: ex(
    gap('Vivo en un ___ en Madrid.', ['piso', 'salón', 'balcón'], 0, 'Ich wohne in einer Wohnung in Madrid.'),
    gap('Comemos en el ___.', ['salón', 'ascensor', 'balcón'], 0, 'Wir essen im Wohnzimmer.'),
    gap('El piso tiene tres ___.', ['habitaciones', 'habitación'], 0, 'Die Wohnung hat drei Zimmer.', FIX),
    gap('En el ___ tengo una cama y una silla.', ['dormitorio', 'balcón', 'ascensor'], 0, 'Im Schlafzimmer habe ich ein Bett und einen Stuhl.'),
    situation('Du suchst eine Wohnung mit zwei Schlafzimmern. Was sagst du?', ['Busco un piso de dos habitaciones.', 'Busco una casa de dos baños.', 'Busco un piso con dos balcones.'], 0),
    translate('Wir haben eine Terrasse.', ['Tenemos una terraza.', 'Tenemos un terraza.', 'Tienen una terraza.'], 0),
    translate('Ich bin zu Hause.', ['Estoy en casa.', 'Soy en casa.', 'Estoy de casa.'], 0),
    compare(['el salón', 'la salón'], 0),
    err('La balcón es muy bonito.', 0, 'El', 'Der Balkon ist sehr schön.', '`balcón` ist männlich: `el balcón`.'),
    order('Mi piso tiene dos habitaciones.', 'Meine Wohnung hat zwei Zimmer.'),
    match('Die Zimmer', [
      ['el salón', 'das Wohnzimmer'],
      ['el dormitorio', 'das Schlafzimmer'],
      ['la cocina', 'die Küche'],
      ['el baño', 'das Bad'],
    ]),
    tf('el ascensor', true, { em: '🛗' }),
  ),
  review: ex(
    read(
      { text: ['Busco piso en Valencia. Necesito dos habitaciones, un salón grande y una terraza. ¿Ascensor? Sí, por favor: mi madre es mayor.'] },
      [
        { q: 'Wie viele Schlafzimmer braucht die Person?', opts: ['zwei', 'drei', 'eins'], a: 0 },
        { q: 'Warum ist ein Aufzug wichtig?', opts: ['Die Mutter ist älter.', 'Die Wohnung ist groß.', 'Die Person hat ein Auto.'], a: 0 },
      ],
    ),
    gap('¿Cuántas ___ tiene tu piso?', ['habitaciones', 'salones', 'terrazas'], 0, 'Wie viele Zimmer hat deine Wohnung?'),
  ),
  test: ex(
    meaning('un piso de tres habitaciones', ['eine Wohnung mit drei Schlafzimmern', 'ein Haus mit drei Bädern', 'eine Wohnung im dritten Stock'], 0),
    translate('das Wohnzimmer', ['el salón', 'el dormitorio', 'el balcón'], 0),
    gap('Estoy en ___.', ['casa', 'piso', 'salón'], 0, 'Ich bin zu Hause.'),
    compare(['La terraza es bonita.', 'El terraza es bonita.'], 0),
    tf('el balcón', true, { de: 'der Balkon' }),
  ),
  summary: [
    '`el piso` Wohnung · `la casa` Haus · `en casa` zu Hause',
    '`el salón` Wohnzimmer · `el dormitorio` Schlafzimmer · `la habitación` Zimmer',
    '`un piso de dos habitaciones` = eine Wohnung mit zwei Schlafzimmern',
  ],
});

// ---------------------------------------------------------------------------
const hay = lesson({
  id: 'a1-hay',
  title: 'Hay … – es gibt',
  goal: 'Du sagst, was es gibt: `En el salón hay un sofá y dos sillas.`',
  intro: [
    'Ein kleines Wort, das du ständig brauchst: `hay` – **es gibt**.',
    'Es ist ganz einfach: `hay` ändert sich nie.',
  ],
  words: [
    other('hay', 'hay', 'es gibt', { aus: 'AI', note: 'Gesprochen wie „ai“. Das h ist stumm.' }),
    noun('problema', 'el', 'problema', 'Problem', { aus: 'pro-BLE-ma', em: '⚠️', note: 'Männlich, obwohl es auf -a endet.' }),
    noun('planta', 'la', 'planta', 'Pflanze', { aus: 'PLAN-ta', em: '🪴' }),
    noun('cuadro', 'el', 'cuadro', 'Bild / Gemälde', { aus: 'KWA-dro', em: '🖼️' }),
    noun('lampara', 'la', 'lámpara', 'Lampe', { aus: 'LAM-pa-ra' }),
    other('varios', 'varios', 'mehrere', { aus: 'BA-rjos', forms: ['varias'] }),
  ],
  reuse: ['sofa', 'silla', 'mesa', 'wifi'],
  skills: [{ id: 'a1-hay', title: 'hay – es gibt', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'hay = es gibt',
      text: ['`hay` (gesprochen wie „ai“) ändert sich nie – egal ob Einzahl oder Mehrzahl.'],
      pairs: [
        { de: 'Es gibt ein Sofa.', es: '{Hay} un sofá.' },
        { de: 'Es gibt zwei Bäder.', es: '{Hay} dos baños.' },
        { de: 'Gibt es WLAN?', es: '¿{Hay} wifi?' },
      ],
    },
    {
      title: 'Was steht nach hay?',
      text: [
        'Nach `hay` steht `un` / `una`, eine Zahl, `mucho`, `varios` – oder gar kein Artikel.',
        'Aber **nie** `el` oder `la`.',
      ],
      examples: [
        { es: 'Hay una planta.', de: 'Es gibt eine Pflanze.' },
        { es: 'Hay dos cuadros.', de: 'Es gibt zwei Bilder.' },
        { es: 'Hay varias lámparas.', de: 'Es gibt mehrere Lampen.' },
        { es: 'Hay leche.', de: 'Es gibt Milch.' },
      ],
    },
    {
      title: 'No hay … – es gibt kein',
      examples: [
        { es: 'No hay ascensor.', de: 'Es gibt keinen Aufzug.' },
        { es: 'No hay pan.', de: 'Es gibt kein Brot.' },
        { es: 'No hay problema.', de: 'Kein Problem.' },
      ],
    },
    {
      title: 'Fragen mit hay',
      examples: [
        { es: '¿Hay wifi en el hotel?', de: 'Gibt es im Hotel WLAN?' },
        { es: '¿Qué hay en el salón?', de: 'Was gibt es im Wohnzimmer?' },
        { es: '¿Cuántas habitaciones hay?', de: 'Wie viele Zimmer gibt es?' },
      ],
      warn: '`el problema` ist männlich, obwohl es auf -a endet – wie `el idioma` und `el día`.',
    },
  ],
  practice: ex(
    gap('En el salón ___ un sofá.', ['hay', 'es', 'tiene'], 0, 'Im Wohnzimmer gibt es ein Sofa.'),
    gap('¿___ wifi aquí?', ['Hay', 'Es', 'Son'], 0, 'Gibt es hier WLAN?'),
    gap('Hay ___ planta en la terraza.', ['una', 'la', 'un'], 0, 'Auf der Terrasse ist eine Pflanze.'),
    gap('– Perdón. – No hay ___.', ['problema', 'lámpara', 'planta'], 0, '– Entschuldigung. – Kein Problem.'),
    gap('Hay ___ cuadros en el salón.', ['varios', 'varias'], 0, 'Im Wohnzimmer gibt es mehrere Bilder.', FIX),
    situation('Im Hotel: Du fragst, ob es WLAN gibt.', ['¿Hay wifi?', '¿Es wifi?', '¿Dónde wifi?'], 0),
    translate('Es gibt zwei Bäder.', ['Hay dos baños.', 'Hay los dos baños.', 'Son dos baños.'], 0),
    translate('Es gibt keinen Aufzug.', ['No hay ascensor.', 'Hay no ascensor.', 'No es ascensor.'], 0),
    compare(['Hay una lámpara.', 'Hay la lámpara.'], 0, { why: 'Nach `hay` steht kein `el` oder `la`.' }),
    err('Hay el problema.', 1, 'un', 'Es gibt ein Problem.', 'Nach `hay` kein `el`: `Hay un problema.`'),
    order('¿Qué hay en la cocina?', 'Was gibt es in der Küche?'),
    match('Was ist das?', [
      ['la planta', 'die Pflanze'],
      ['el cuadro', 'das Bild'],
      ['la lámpara', 'die Lampe'],
      ['el problema', 'das Problem'],
    ]),
    tf('Hay un cuadro.', true, { em: '🖼️' }),
  ),
  review: ex(
    read(
      { text: ['En mi piso hay dos habitaciones, un salón, una cocina y un baño. No hay terraza, pero hay un balcón con muchas plantas.'] },
      [
        { q: 'Was gibt es in der Wohnung nicht?', opts: ['eine Terrasse', 'einen Balkon', 'ein Bad'], a: 0 },
        { q: 'Was ist auf dem Balkon?', opts: ['viele Pflanzen', 'eine Lampe', 'zwei Stühle'], a: 0 },
      ],
    ),
    gap('¿Cuántas habitaciones ___?', ['hay', 'son', 'es'], 0, 'Wie viele Zimmer gibt es?'),
  ),
  test: ex(
    meaning('No hay problema.', ['Kein Problem.', 'Es gibt ein Problem.', 'Das ist das Problem.'], 0),
    gap('En la mesa ___ un libro.', ['hay', 'es', 'son'], 0, 'Auf dem Tisch liegt ein Buch.'),
    translate('Gibt es Brot?', ['¿Hay pan?', '¿Es pan?', '¿Hay el pan?'], 0),
    compare(['el problema', 'la problema'], 0, { why: '`el problema` ist männlich.' }),
    tf('Hay varias plantas.', true, { de: 'Es gibt mehrere Pflanzen.' }),
  ),
  summary: [
    '`hay` = es gibt – immer gleich: `Hay un sofá. Hay dos baños.`',
    'Nach `hay` kein `el` / `la`: `Hay una lámpara.`',
    '`No hay …` = Es gibt kein … · `No hay problema.` = Kein Problem.',
  ],
});

// ---------------------------------------------------------------------------
const estarDonde = lesson({
  id: 'a1-estar-donde',
  title: '¿Dónde está? – estar für den Ort',
  goal: 'Du sagst, wo etwas ist: `La llave está encima de la mesa.`',
  intro: [
    'Wo ist der Schlüssel? Wo sind die Kinder? Für den **Ort** benutzt man `estar`.',
    'Dazu lernst du kleine Wörter wie **auf**, **unter**, **neben**, **vor** und **hinter**.',
  ],
  words: [
    other('alli', 'allí', 'dort', { aus: 'a-JI' }),
    phrase('encima-de', 'encima de', 'auf / über', { aus: 'en-THI-ma de' }),
    phrase('debajo-de', 'debajo de', 'unter', { aus: 'de-BA-cho de' }),
    phrase('al-lado-de', 'al lado de', 'neben', { aus: 'al LA-do de' }),
    phrase('delante-de', 'delante de', 'vor', { aus: 'de-LAN-te de' }),
    phrase('detras-de', 'detrás de', 'hinter', { aus: 'de-TRAS de' }),
    other('entre', 'entre', 'zwischen', { aus: 'EN-tre' }),
  ],
  known: ['del'],
  reuse: ['estar', 'donde', 'aqui', 'llave', 'mesa'],
  skills: [{ id: 'a1-estar-donde', title: 'estar für den Ort und Ortsangaben', type: 'grammar' }],
  explain: [
    {
      title: '¿Dónde está …? – estar',
      text: ['`estar` kennst du schon für das Befinden. Auch für den **Ort** – wo etwas oder jemand ist – benutzt man `estar`.'],
      pairs: [
        { de: 'Wo ist der Schlüssel?', es: '¿Dónde {está} la llave?' },
        { de: 'Der Schlüssel liegt auf dem Tisch.', es: 'La llave {está} encima de la mesa.' },
        { de: 'Wo sind die Kinder?', es: '¿Dónde {están} los niños?' },
      ],
    },
    {
      title: 'aquí und allí',
      examples: [
        { es: 'Aquí está el baño.', de: 'Hier ist das Bad.' },
        { es: 'La cocina está allí.', de: 'Die Küche ist dort.' },
        { es: '¿Dónde estás? – Estoy aquí.', de: 'Wo bist du? – Ich bin hier.' },
      ],
    },
    {
      title: 'Wo genau?',
      examples: [
        { es: 'El gato está encima de la cama.', de: 'Die Katze ist auf dem Bett.', em: '🐈' },
        { es: 'El perro está debajo de la mesa.', de: 'Der Hund ist unter dem Tisch.', em: '🐕' },
        { es: 'La lámpara está al lado del sofá.', de: 'Die Lampe steht neben dem Sofa.' },
        { es: 'La silla está delante de la ventana.', de: 'Der Stuhl steht vor dem Fenster.' },
        { es: 'El jardín está detrás de la casa.', de: 'Der Garten ist hinter dem Haus.' },
        { es: 'La cocina está entre el salón y el baño.', de: 'Die Küche ist zwischen dem Wohnzimmer und dem Bad.' },
      ],
      tip: 'Im Deutschen sagt man „liegt“, „steht“ oder „hängt“. Im Spanischen reicht für alles `está`.',
    },
    {
      title: 'de + el = del',
      text: [
        '`de` und `el` verschmelzen zu `del`: `al lado de` + `el sofá` → `al lado del sofá`.',
        'Mit `la`, `los` und `las` bleibt alles getrennt: `al lado de la cama`.',
      ],
    },
    {
      title: 'Ort immer mit estar',
      text: ['Auch für Städte und Länder: `Toledo está en España.`'],
      warn: 'Nicht: `La llave es encima de la mesa.` Für den Ort immer `estar`: `La llave está encima de la mesa.`',
    },
  ],
  practice: ex(
    gap('¿Dónde ___ la llave?', ['está', 'es', 'hay'], 0, 'Wo ist der Schlüssel?'),
    gap('Los niños ___ en el jardín.', ['están', 'son', 'hay'], 0, 'Die Kinder sind im Garten.'),
    gap('El gato está ___ la cama.', ['encima de', 'entre', 'allí'], 0, 'Die Katze ist auf dem Bett.'),
    gap('El perro está ___ la mesa.', ['debajo de', 'encima de', 'al lado de'], 0, 'Der Hund ist unter dem Tisch.'),
    gap('La lámpara está al lado ___ sofá.', ['del', 'de el', 'de la'], 0, 'Die Lampe steht neben dem Sofa.', { why: '`de` + `el` = `del`.' }),
    gap('La cocina está ___ el salón y el baño.', ['entre', 'debajo de', 'delante de'], 0, 'Die Küche ist zwischen dem Wohnzimmer und dem Bad.'),
    situation('Du suchst das Bad und fragst.', ['¿Dónde está el baño?', '¿Dónde es el baño?', '¿Qué es el baño?'], 0),
    translate('Das Buch liegt auf dem Tisch.', ['El libro está encima de la mesa.', 'El libro es encima de la mesa.', 'El libro está debajo de la mesa.'], 0),
    translate('Der Garten ist hinter dem Haus.', ['El jardín está detrás de la casa.', 'El jardín está delante de la casa.', 'El jardín es detrás de la casa.'], 0),
    compare(['al lado del sofá', 'al lado de el sofá'], 0, { why: '`de` + `el` wird zu `del`.' }),
    err('La llave es encima de la mesa.', 2, 'está', 'Der Schlüssel liegt auf dem Tisch.', 'Ort → `estar`.'),
    order('¿Dónde están mis llaves?', 'Wo sind meine Schlüssel?'),
    match('Wo?', [
      ['encima de', 'auf / über'],
      ['debajo de', 'unter'],
      ['al lado de', 'neben'],
      ['detrás de', 'hinter'],
    ]),
    tf('El gato está debajo de la mesa.', true, { de: 'Die Katze ist unter dem Tisch.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Pablo', es: 'Mamá, ¿dónde están mis gafas?' },
          { who: 'Mamá', es: 'Están encima de la televisión.' },
          { who: 'Pablo', es: '¿Y mi móvil?' },
          { who: 'Mamá', es: 'Está allí, al lado del sofá.' },
        ],
      },
      [
        { q: 'Wo ist Pablos Brille?', opts: ['auf dem Fernseher', 'neben dem Sofa', 'unter dem Tisch'], a: 0 },
        { q: 'Wo ist das Handy?', opts: ['neben dem Sofa', 'auf dem Fernseher', 'im Bad'], a: 0 },
      ],
    ),
    gap('Madrid ___ en España.', ['está', 'es', 'hay'], 0, 'Madrid liegt in Spanien.'),
  ),
  test: ex(
    meaning('La silla está delante de la ventana.', ['Der Stuhl steht vor dem Fenster.', 'Der Stuhl steht hinter dem Fenster.', 'Der Stuhl steht neben dem Fenster.'], 0),
    gap('¿Dónde ___ los niños?', ['están', 'son', 'hay'], 0, 'Wo sind die Kinder?'),
    translate('neben dem Bett', ['al lado de la cama', 'al lado del cama', 'encima de la cama'], 0),
    compare(['Toledo está en España.', 'Toledo es en España.'], 0, { why: 'Ort → `estar`.' }),
    tf('El jardín está detrás de la casa.', true, { de: 'Der Garten ist hinter dem Haus.' }),
  ),
  summary: [
    'Ort mit `estar`: `¿Dónde está la llave? – Está encima de la mesa.`',
    '`encima de` auf · `debajo de` unter · `al lado de` neben · `delante de` vor · `detrás de` hinter · `entre` zwischen',
    '`aquí` hier · `allí` dort · `de + el = del`',
  ],
});

// ---------------------------------------------------------------------------
const hayEstar = lesson({
  id: 'a1-hay-estar',
  title: '¿Hay un banco? – ¿Dónde está el banco?',
  goal: 'Du unterscheidest `hay` und `estar`: `Hay un banco en la plaza. – El banco está en la plaza.`',
  intro: [
    'Jetzt kennst du `hay` (es gibt) und `estar` (sein – für den Ort).',
    'Beide beantworten Fragen zum Ort – aber nicht dieselben. In dieser Lektion lernst du den Unterschied.',
  ],
  words: [
    noun('banco', 'el', 'banco', 'Bank (Geldinstitut, Sitzbank)', { aus: 'BAN-ko', em: '🏦' }),
    noun('barrio', 'el', 'barrio', 'Stadtviertel', { aus: 'BA-rrjo', em: '🏘️' }),
    noun('plaza', 'la', 'plaza', 'Platz', { aus: 'PLA-tha', em: '⛲' }),
    noun('parque', 'el', 'parque', 'Park', { aus: 'PAR-ke' }),
    adv('cerca', 'cerca', 'nah / in der Nähe', { aus: 'THER-ka', note: '`cerca de` = nah bei, in der Nähe von.' }),
    adv('lejos', 'lejos', 'weit weg', { aus: 'LE-chos', note: '`lejos de` = weit weg von.' }),
  ],
  reuse: ['hay', 'estar', 'calle', 'bar', 'tienda'],
  skills: [{ id: 'a1-hay-estar', title: 'hay oder estar?', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'Zwei Fragen',
      text: [
        '`hay` sagt, **ob** es etwas gibt – etwas Neues, noch Unbestimmtes.',
        '`estar` sagt, **wo** etwas Bestimmtes ist – etwas, das man schon kennt.',
      ],
      pairs: [
        { de: 'Gibt es hier eine Bank?', es: '¿{Hay} un banco aquí?' },
        { de: 'Wo ist die Bank?', es: '¿Dónde {está} el banco?' },
      ],
    },
    {
      title: 'Die Regel',
      table: {
        head: ['hay + un, una, Zahl …', 'el, la, mi … + está / están'],
        rows: [
          ['Hay un banco en la plaza.', 'El banco está en la plaza.'],
          ['Hay dos bares en mi calle.', 'Los bares están en mi calle.'],
          ['Hay un parque cerca.', 'El parque está cerca.'],
        ],
        esCols: [0, 1],
      },
      warn: 'Nicht: `Hay el banco.` – nach `hay` kein el / la. Und nicht: `Un banco está aquí.` – besser: `Hay un banco aquí.`',
    },
    {
      title: 'cerca und lejos',
      examples: [
        { es: '¿Hay un parque cerca? – Sí, el parque está muy cerca.', de: 'Gibt es einen Park in der Nähe? – Ja, der Park ist ganz nah.' },
        { es: 'Mi piso está lejos de la playa.', de: 'Meine Wohnung ist weit vom Strand entfernt.' },
        { es: 'El banco está cerca del parque.', de: 'Die Bank ist in der Nähe des Parks.' },
      ],
    },
    {
      title: 'Mein Viertel',
      examples: [
        { es: 'En mi barrio hay una plaza muy bonita.', de: 'In meinem Viertel gibt es einen sehr schönen Platz.' },
        { es: 'En la plaza hay un bar y un banco.', de: 'Auf dem Platz gibt es eine Bar und eine Bank.' },
        { es: 'El parque está detrás de la plaza.', de: 'Der Park ist hinter dem Platz.' },
      ],
      tip: '`el banco` ist die Bank für Geld – und auch die Sitzbank im Park.',
    },
  ],
  practice: ex(
    gap('¿___ un banco cerca?', ['Hay', 'Está', 'Es'], 0, 'Gibt es eine Bank in der Nähe?'),
    gap('¿Dónde ___ el banco?', ['está', 'hay', 'es'], 0, 'Wo ist die Bank?'),
    gap('En mi barrio ___ dos parques.', ['hay', 'están', 'son'], 0, 'In meinem Viertel gibt es zwei Parks.'),
    gap('Los parques ___ cerca de mi casa.', ['están', 'hay', 'son'], 0, 'Die Parks sind in der Nähe meines Hauses.'),
    gap('Madrid está ___ de la playa.', ['lejos', 'cerca'], 0, 'Madrid ist weit vom Strand entfernt.', FIX),
    situation('Du bist neu im Viertel und fragst, ob es hier einen Park gibt.', ['¿Hay un parque por aquí?', '¿Dónde hay el parque?', '¿Está un parque?'], 0),
    situation('Du weißt, dass es eine Plaza gibt, aber nicht, wo. Du fragst:', ['¿Dónde está la plaza?', '¿Hay la plaza?', '¿Dónde hay la plaza?'], 0),
    translate('In der Stadt gibt es viele Bars.', ['En la ciudad hay muchos bares.', 'En la ciudad están muchos bares.', 'En la ciudad hay los bares.'], 0),
    compare(['Hay un banco en la plaza.', 'Hay el banco en la plaza.'], 0),
    compare(['El parque está cerca.', 'Hay el parque cerca.'], 0),
    err('Hay el bar al lado de mi casa.', 1, 'un', 'Neben meinem Haus gibt es eine Bar.', 'Nach `hay` kein `el`.'),
    order('¿Dónde está la plaza?', 'Wo ist der Platz?'),
    match('Was passt?', [
      ['¿Hay un banco?', 'Gibt es eine Bank?'],
      ['¿Dónde está el banco?', 'Wo ist die Bank?'],
      ['cerca', 'nah'],
      ['lejos', 'weit weg'],
    ]),
    tf('el banco', true, { em: '🏦' }),
  ),
  review: ex(
    read(
      { text: ['Vivo en un barrio muy bonito. En mi calle hay un bar, una tienda y un banco. La plaza está al lado de mi casa y el parque está un poco lejos.'] },
      [
        { q: 'Was ist neben dem Haus?', opts: ['der Platz', 'der Park', 'die Bank'], a: 0 },
        { q: 'Wo ist der Park?', opts: ['etwas weiter weg', 'neben dem Haus', 'in derselben Straße'], a: 0 },
      ],
    ),
    gap('¿Hay un bar ___ aquí?', ['cerca de', 'lejos', 'encima de'], 0, 'Gibt es hier in der Nähe eine Bar?'),
  ),
  test: ex(
    meaning('¿Dónde está la plaza?', ['Wo ist der Platz?', 'Gibt es einen Platz?', 'Wie ist der Platz?'], 0),
    gap('En la plaza ___ un bar.', ['hay', 'está', 'es'], 0, 'Auf dem Platz gibt es eine Bar.'),
    gap('El bar ___ en la plaza.', ['está', 'hay', 'es'], 0, 'Die Bar ist auf dem Platz.'),
    translate('Der Park ist ganz nah.', ['El parque está muy cerca.', 'Hay el parque muy cerca.', 'El parque es muy cerca.'], 0),
    tf('Hay un parque en mi barrio.', true, { de: 'In meinem Viertel gibt es einen Park.' }),
  ),
  summary: [
    '`hay` + un / una / Zahl: ob es etwas gibt – `Hay un banco en la plaza.`',
    'el / la / mi … + `está(n)`: wo etwas Bestimmtes ist – `El banco está en la plaza.`',
    '`cerca (de)` nah (bei) · `lejos (de)` weit weg (von)',
  ],
});

// ---------------------------------------------------------------------------
const serEstar = lesson({
  id: 'a1-ser-estar',
  title: '¿Ser o estar? – die Grundlagen',
  goal: 'Du entscheidest zwischen `ser` und `estar`: `La tienda es grande. – La tienda está cerrada.`',
  intro: [
    'Du kennst jetzt beide Verben für **sein**: `ser` und `estar`.',
    'In dieser Lektion bringst du alles zusammen – mit einer einfachen Faustregel.',
  ],
  words: [
    adj('abierto', 'abierto', 'offen / geöffnet', { aus: 'a-BJER-to' }),
    adj('cerrado', 'cerrado', 'geschlossen / zu', { aus: 'the-RRA-do', em: '🔒' }),
    adj('limpio', 'limpio', 'sauber', { aus: 'LIM-pjo', em: '✨' }),
    adj('sucio', 'sucio', 'schmutzig', { aus: 'SU-thjo' }),
    adj('tranquilo', 'tranquilo', 'ruhig', { aus: 'tran-KI-lo', em: '😌' }),
    adj('triste', 'triste', 'traurig', { aus: 'TRIS-te', em: '😢' }),
  ],
  reuse: ['ser', 'estar', 'tienda', 'contento'],
  skills: [{ id: 'a1-ser-estar', title: 'ser oder estar (Grundlagen)', type: 'grammar' }],
  explain: [
    {
      title: 'Was du schon kennst',
      table: {
        head: ['Wofür?', 'ser', 'estar'],
        rows: [
          ['Name, Beruf', 'Soy Anna. Es profesora.', '–'],
          ['Herkunft', 'Soy de Berlín.', '–'],
          ['Eigenschaft', 'La casa es grande.', '–'],
          ['Befinden', '–', 'Estoy cansada.'],
          ['Ort', '–', 'Madrid está en España.'],
          ['Zustand jetzt', '–', 'La tienda está abierta.'],
        ],
        esCols: [1, 2],
      },
    },
    {
      title: 'ser: Wer oder was? Wie ist es?',
      text: ['Mit `ser` sagst du, **wer** oder **was** jemand oder etwas ist – und welche **Eigenschaften** es hat.'],
      examples: [
        { es: 'Es alemana.', de: 'Sie ist Deutsche.' },
        { es: 'La casa es grande.', de: 'Das Haus ist groß.' },
        { es: 'Mi hermano es tranquilo.', de: 'Mein Bruder ist ein ruhiger Mensch.' },
      ],
    },
    {
      title: 'estar: Wo? Wie geht es? Wie ist es gerade?',
      text: ['Mit `estar` sagst du, **wo** etwas ist, wie es jemandem **geht** und in welchem **Zustand** etwas gerade ist.'],
      examples: [
        { es: 'La tienda está abierta.', de: 'Der Laden ist geöffnet.' },
        { es: 'El baño está limpio.', de: 'Das Bad ist sauber.' },
        { es: 'Hoy Pablo está triste.', de: 'Heute ist Pablo traurig.' },
      ],
    },
    {
      title: 'Ein Adjektiv – zwei Bedeutungen',
      pairs: [
        { de: 'Pablo ist ein ruhiger Mensch.', es: 'Pablo {es} tranquilo.' },
        { de: 'Pablo ist (gerade) ruhig.', es: 'Pablo {está} tranquilo.' },
      ],
      tip: 'Faustregel: Eigenschaft → `ser`. Ort, Befinden, Zustand jetzt → `estar`.',
      warn: 'Deutschsprachige nehmen oft zu viel `ser`. Merke: Ort und Befinden immer mit `estar`: `Estoy en Madrid.` `Estoy bien.`',
    },
  ],
  practice: ex(
    gap('Mi madre ___ profesora.', ['es', 'está'], 0, 'Meine Mutter ist Lehrerin.', FIX),
    gap('La tienda ___ cerrada.', ['está', 'es'], 0, 'Der Laden ist geschlossen.', FIX),
    gap('Hoy ___ muy triste.', ['estoy', 'soy'], 0, 'Heute bin ich sehr traurig.', FIX),
    gap('Nosotros ___ de Austria.', ['somos', 'estamos'], 0, 'Wir kommen aus Österreich.', FIX),
    gap('El baño ___ limpio.', ['está', 'es'], 0, 'Das Bad ist (jetzt) sauber.', FIX),
    gap('Sevilla ___ en Andalucía.', ['está', 'es'], 0, 'Sevilla liegt in Andalusien.', FIX),
    gap('Mi piso ___ muy grande.', ['es', 'está'], 0, 'Meine Wohnung ist sehr groß.', FIX),
    situation('Du kommst in die Küche: Alles ist schmutzig!', ['¡La cocina está sucia!', '¡La cocina es sucia!', '¡La cocina hay sucia!'], 0),
    translate('Die Bank ist geöffnet.', ['El banco está abierto.', 'El banco es abierto.', 'El banco está abierta.'], 0),
    pick('Pablo ist ein ruhiger Mensch. Welcher Satz passt?', ['Pablo es tranquilo.', 'Pablo está tranquilo.'], 0, { why: 'Eigenschaft → `ser`.' }),
    pick('Die Kinder schlafen, es ist gerade ruhig. Welcher Satz passt?', ['Los niños están tranquilos.', 'Los niños son tranquilos.'], 0, { why: 'Zustand jetzt → `estar`.' }),
    err('Madrid es en España.', 1, 'está', 'Madrid liegt in Spanien.', 'Ort → `estar`.'),
    order('La tienda está abierta.', 'Der Laden ist geöffnet.'),
    match('Wofür steht der Satz?', [
      ['Soy Anna.', 'Name'],
      ['Estoy en casa.', 'Ort'],
      ['Estoy cansado.', 'Befinden'],
      ['Es alto.', 'Eigenschaft'],
    ]),
    tf('La puerta está cerrada.', true, { em: '🔒' }),
  ),
  review: ex(
    read(
      { text: ['Hola, soy Ana. Soy de Málaga, pero ahora estoy en Berlín. Mi piso es bonito y está cerca de un parque. Hoy estoy un poco triste: mi familia está lejos.'] },
      [
        { q: 'Wo ist Ana gerade?', opts: ['in Berlin', 'in Málaga', 'in Madrid'], a: 0 },
        { q: 'Warum ist Ana traurig?', opts: ['Ihre Familie ist weit weg.', 'Ihre Wohnung ist schmutzig.', 'Der Park ist geschlossen.'], a: 0 },
      ],
    ),
    gap('¿Dónde ___ tus padres?', ['están', 'son'], 0, 'Wo sind deine Eltern?', FIX),
  ),
  test: ex(
    gap('Lucía ___ española.', ['es', 'está'], 0, 'Lucía ist Spanierin.', FIX),
    gap('La ventana ___ abierta.', ['está', 'es'], 0, 'Das Fenster ist offen.', FIX),
    meaning('Mi abuelo está tranquilo.', ['Mein Großvater ist (gerade) ruhig.', 'Mein Großvater ist ein ruhiger Mensch.', 'Mein Großvater ist müde.'], 0),
    compare(['Estoy en Madrid.', 'Soy en Madrid.'], 0),
    tf('El bar está cerrado.', true, { de: 'Die Bar ist geschlossen.' }),
  ),
  summary: [
    '`ser`: wer, was, woher, Eigenschaften – `Es profesora. La casa es grande.`',
    '`estar`: Ort, Befinden, Zustand jetzt – `Está en casa. Está cansada. La tienda está abierta.`',
    'Faustregel: Eigenschaft → `ser`, Ort und Zustand → `estar`.',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const muebles = vocab({
  id: 'a1-k-muebles',
  after: 'a1-vivienda',
  title: 'Möbel',
  about: 'Möbel und Dinge in der Wohnung',
  words: [
    N('el', 'mueble', 'Möbelstück', 'MWE-ble', ['Los {muebles} son nuevos.', 'Die Möbel sind neu.']),
    N('el', 'armario', 'Schrank', 'ar-MA-rjo', ['El {armario} es muy grande.', 'Der Schrank ist sehr groß.']),
    N('la', 'estantería', 'Regal', 'es-tan-te-RI-a', ['Necesito una {estantería} para mis libros.', 'Ich brauche ein Regal für meine Bücher.']),
    N('el', 'sillón', 'Sessel', 'si-JON', ['Mi abuelo lee en el {sillón}.', 'Mein Großvater liest im Sessel.'], { em: '💺' }),
    N('la', 'alfombra', 'Teppich', 'al-FOM-bra', ['La {alfombra} es roja y azul.', 'Der Teppich ist rot und blau.']),
    N('el', 'espejo', 'Spiegel', 'es-PE-cho', ['El baño tiene un {espejo} grande.', 'Das Bad hat einen großen Spiegel.'], { em: '🪞' }),
    N('la', 'cortina', 'Vorhang', 'kor-TI-na', ['Las {cortinas} son blancas.', 'Die Vorhänge sind weiß.']),
    N('el', 'escritorio', 'Schreibtisch', 'es-kri-TO-rjo', ['Trabajo en mi {escritorio}.', 'Ich arbeite an meinem Schreibtisch.']),
    N('el', 'cojín', 'Kissen (Sofa)', 'ko-CHIN', ['El sofá tiene tres {cojines}.', 'Das Sofa hat drei Kissen.']),
    N('la', 'mesilla', 'Nachttisch', 'me-SI-ja', ['Compro una {mesilla} para el dormitorio.', 'Ich kaufe einen Nachttisch für das Schlafzimmer.']),
  ],
});

const badKueche = vocab({
  id: 'a1-k-bad-kueche',
  after: 'a1-estar-donde',
  title: 'Küche und Bad',
  about: 'Geräte und Dinge in Küche und Bad',
  words: [
    N('la', 'nevera', 'Kühlschrank', 'ne-BE-ra', ['La leche está en la {nevera}.', 'Die Milch ist im Kühlschrank.']),
    N('la', 'lavadora', 'Waschmaschine', 'la-ba-DO-ra', ['La {lavadora} está en la cocina.', 'Die Waschmaschine steht in der Küche.'], { em: '🧺' }),
    N('el', 'horno', 'Backofen', 'OR-no', ['El pescado está en el {horno}.', 'Der Fisch ist im Ofen.']),
    N('la', 'ducha', 'Dusche', 'DU-tscha', ['La {ducha} está al lado del lavabo.', 'Die Dusche ist neben dem Waschbecken.'], { em: '🚿' }),
    N('el', 'lavabo', 'Waschbecken', 'la-BA-bo', ['El jabón está encima del {lavabo}.', 'Die Seife liegt auf dem Waschbecken.']),
    N('el', 'váter', 'Toilette (WC)', 'BA-ter', ['El {váter} está detrás de la puerta.', 'Die Toilette ist hinter der Tür.'], { em: '🚽' }),
    N('la', 'toalla', 'Handtuch', 'to-A-ja', ['¿Dónde están las {toallas}?', 'Wo sind die Handtücher?']),
    N('el', 'grifo', 'Wasserhahn', 'GRI-fo', ['El agua del {grifo} es buena.', 'Das Leitungswasser ist gut.']),
    N('el', 'microondas', 'Mikrowelle', 'mi-kro-ON-das', ['El café está en el {microondas}.', 'Der Kaffee ist in der Mikrowelle.']),
    N('el', 'lavavajillas', 'Spülmaschine', 'la-ba-ba-CHI-jas', ['Los vasos están en el {lavavajillas}.', 'Die Gläser sind in der Spülmaschine.']),
    N('el', 'jabón', 'Seife', 'cha-BON', ['No hay {jabón} en el baño.', 'Im Bad gibt es keine Seife.'], { em: '🧼' }),
  ],
  notes: [
    {
      title: 'Typisch Spanien',
      text: [
        'In vielen spanischen Wohnungen steht die Waschmaschine in der Küche, nicht im Bad oder im Keller.',
        '`el microondas` und `el lavavajillas` sind männlich und haben in Einzahl und Mehrzahl dieselbe Form.',
      ],
    },
  ],
});

const wohnung = vocab({
  id: 'a1-k-wohnung',
  after: 'a1-ser-estar',
  title: 'Wohnung suchen',
  about: 'Miete, Nachbarn und wie eine Wohnung ist',
  words: [
    N('el', 'alquiler', 'Miete', 'al-ki-LER', ['El {alquiler} es muy caro.', 'Die Miete ist sehr teuer.']),
    N('el', 'vecino', 'Nachbar', 'be-THI-no', ['Mi {vecino} es muy amable.', 'Mein Nachbar ist sehr freundlich.']),
    N('la', 'vecina', 'Nachbarin', 'be-THI-na', ['La {vecina} tiene un perro.', 'Die Nachbarin hat einen Hund.']),
    N('el', 'anuncio', 'Anzeige', 'a-NUN-thjo', ['Leo los {anuncios} de pisos.', 'Ich lese die Wohnungsanzeigen.']),
    N('la', 'comunidad', 'Hausgemeinschaft', 'ko-mu-ni-DAD', ['En la {comunidad} hay veinte pisos.', 'In der Hausgemeinschaft gibt es zwanzig Wohnungen.']),
    A('pequeño', 'klein', 'pe-KE-njo', ['Mi piso es {pequeño}, pero bonito.', 'Meine Wohnung ist klein, aber schön.']),
    A('moderno', 'modern', 'mo-DER-no', ['La cocina es muy {moderna}.', 'Die Küche ist sehr modern.']),
    A('cómodo', 'bequem', 'KO-mo-do', ['El sofá es muy {cómodo}.', 'Das Sofa ist sehr bequem.']),
    A('luminoso', 'hell (mit viel Licht)', 'lu-mi-NO-so', ['El salón es muy {luminoso}.', 'Das Wohnzimmer ist sehr hell.']),
    A('céntrico', 'zentral', 'THEN-tri-ko', ['El piso es {céntrico}.', 'Die Wohnung liegt zentral.']),
    A('amueblado', 'möbliert', 'a-mwe-BLA-do', ['El piso está {amueblado}.', 'Die Wohnung ist möbliert.']),
  ],
  notes: [
    {
      title: 'Wohnung suchen in Spanien',
      text: [
        'In Anzeigen liest du oft: `piso amueblado` (möbliert), `céntrico` (zentral), `luminoso` (hell) – und den Preis für `alquiler` und `comunidad`.',
        '`la comunidad de vecinos` ist die Hausgemeinschaft. Sie kostet jeden Monat einen kleinen Betrag, zum Beispiel für Aufzug und Reinigung.',
      ],
    },
  ],
});

export const A1_CH5: ChapterDef = {
  id: 'a1-5',
  title: 'Wohnen',
  description: 'Zimmer und Möbel, `hay`, `estar` für den Ort und die Grundlagen von `ser` und `estar`.',
  topics: [
    { id: 'a1-5-1', title: 'Meine Wohnung', lessons: [vivienda, hay] },
    { id: 'a1-5-2', title: 'Wo ist …?', lessons: [estarDonde, hayEstar, serEstar] },
  ],
};

export const A1_CH5_VOCAB: Lesson[] = [muebles, badKueche, wohnung];
