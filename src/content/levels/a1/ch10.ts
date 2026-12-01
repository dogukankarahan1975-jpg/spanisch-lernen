// A1 – Kapitel 10: Körper und Gesundheit (Körperteile, me duele, beim Arzt, in der Apotheke).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, compare, err, ex, gap, match, meaning, noun, order, phrase, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { A, N, P, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const cuerpo = lesson({
  id: 'a1-cuerpo',
  title: 'El cuerpo – der Körper',
  goal: 'Du kennst die wichtigsten Körperteile und beschreibst Menschen: `Tiene los ojos azules.`',
  intro: [
    'Kopf, Augen, Nase, Mund … Die Körperteile brauchst du beim Arzt – und wenn du Menschen beschreibst.',
    'Dabei gibt es einen kleinen Unterschied zum Deutschen: den Artikel statt **mein**.',
  ],
  words: [
    noun('cabeza', 'la', 'cabeza', 'Kopf', { aus: 'ka-BE-tha' }),
    noun('ojo', 'el', 'ojo', 'Auge', { aus: 'O-cho', em: '👁️' }),
    noun('nariz', 'la', 'nariz', 'Nase', { aus: 'na-RITH', em: '👃' }),
    noun('boca', 'la', 'boca', 'Mund', { aus: 'BO-ka', em: '👄' }),
    noun('oreja', 'la', 'oreja', 'Ohr', { aus: 'o-RE-cha', em: '👂' }),
    noun('brazo', 'el', 'brazo', 'Arm', { aus: 'BRA-tho', em: '💪' }),
    noun('pierna', 'la', 'pierna', 'Bein', { aus: 'PJER-na', em: '🦵' }),
    noun('pie', 'el', 'pie', 'Fuß', { aus: 'PJE', em: '🦶' }),
  ],
  reuse: ['mano', 'pelo', 'lavarse'],
  skills: [{ id: 'a1-cuerpo', title: 'Körperteile (mit Artikel statt mi)', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'Der Körper',
      examples: [
        { es: 'la cabeza', de: 'der Kopf' },
        { es: 'los ojos', de: 'die Augen', em: '👁️' },
        { es: 'la nariz', de: 'die Nase', em: '👃' },
        { es: 'la boca', de: 'der Mund', em: '👄' },
        { es: 'las orejas', de: 'die Ohren', em: '👂' },
        { es: 'los brazos', de: 'die Arme', em: '💪' },
        { es: 'las manos', de: 'die Hände', em: '✋' },
        { es: 'las piernas', de: 'die Beine', em: '🦵' },
        { es: 'los pies', de: 'die Füße', em: '🦶' },
      ],
    },
    {
      title: 'Artikel statt mein',
      text: [
        'Bei Körperteilen sagt man meist den Artikel, nicht `mi`. Wem der Körperteil gehört, zeigt schon das Pronomen oder das Verb.',
      ],
      pairs: [
        { de: 'Ich wasche mir die Hände.', es: 'Me lavo {las} manos.' },
        { de: 'Er hat blaue Augen.', es: 'Tiene {los} ojos azules.' },
      ],
    },
    {
      title: 'Aussehen beschreiben',
      text: ['`tener` + Artikel + Körperteil + Adjektiv:'],
      examples: [
        { es: 'Tiene los ojos azules.', de: 'Sie hat blaue Augen.' },
        { es: 'Tiene el pelo rubio.', de: 'Er hat blonde Haare.' },
        { es: 'Tiene la nariz pequeña.', de: 'Sie hat eine kleine Nase.' },
      ],
    },
    {
      title: 'Mehrzahl',
      text: ['`el pie` → `los pies`, `la nariz` → `las narices` (z → c).'],
      tip: 'Denk an die Ausnahme: `la mano` ist weiblich, obwohl es auf -o endet.',
    },
  ],
  practice: ex(
    gap('Tiene los ___ azules.', ['ojos', 'brazos', 'pies'], 0, 'Er hat blaue Augen.'),
    gap('Me lavo las ___.', ['manos', 'narices', 'piernas'], 0, 'Ich wasche mir die Hände.'),
    gap('El niño tiene la ___ pequeña.', ['nariz', 'pie', 'ojo'], 0, 'Das Kind hat eine kleine Nase.'),
    gap('Escuchamos con las ___.', ['orejas', 'manos', 'piernas'], 0, 'Wir hören mit den Ohren.'),
    gap('Corremos con las ___.', ['piernas', 'orejas', 'bocas'], 0, 'Wir laufen mit den Beinen.'),
    gap('Comemos con la ___.', ['boca', 'nariz', 'oreja'], 0, 'Wir essen mit dem Mund.'),
    situation('Du beschreibst Ana: Sie hat blaue Augen.', ['Tiene los ojos azules.', 'Tiene sus ojos azules.', 'Es los ojos azules.'], 0),
    translate('Ich wasche mir die Hände.', ['Me lavo las manos.', 'Lavo mis manos.', 'Me lavo mis manos.'], 0),
    compare(['la mano', 'el mano'], 0, { why: '`la mano` ist weiblich, obwohl es auf -o endet.' }),
    err('Me lavo mis manos.', 2, 'las', 'Ich wasche mir die Hände.', 'Bei Körperteilen: Artikel statt `mis`.'),
    order('Tiene los ojos azules.', 'Er hat blaue Augen.'),
    match('Der Körper', [
      ['la cabeza', 'der Kopf'],
      ['la nariz', 'die Nase'],
      ['la boca', 'der Mund'],
      ['el pie', 'der Fuß'],
    ]),
    typeIn('Schreib die Mehrzahl.', ['las narices'], { es: 'la nariz → ___' }),
    tf('la oreja', true, { em: '👂' }),
  ),
  review: ex(
    read(
      { text: ['Mi hermano Pablo es alto y delgado. Tiene el pelo moreno y los ojos verdes. Tiene las manos muy grandes y los pies también.'] },
      [
        { q: 'Welche Augenfarbe hat Pablo?', opts: ['grün', 'blau', 'braun'], a: 0 },
        { q: 'Was ist sehr groß?', opts: ['seine Hände und Füße', 'seine Nase', 'sein Kopf'], a: 0 },
      ],
    ),
    gap('Tengo dos brazos y dos ___.', ['piernas', 'cabezas', 'narices'], 0, 'Ich habe zwei Arme und zwei Beine.'),
  ),
  test: ex(
    meaning('la cabeza', ['der Kopf', 'der Hals', 'das Gesicht'], 0),
    gap('Vemos con los ___.', ['ojos', 'pies', 'brazos'], 0, 'Wir sehen mit den Augen.'),
    translate('die Füße', ['los pies', 'las pies', 'el pie'], 0),
    compare(['Tiene el pelo rubio.', 'Tiene su pelo rubio.'], 0),
    tf('el brazo', true, { em: '💪' }),
  ),
  summary: [
    '`la cabeza` · `el ojo` · `la nariz` · `la boca` · `la oreja` · `el brazo` · `la mano` · `la pierna` · `el pie`',
    'Bei Körperteilen Artikel statt `mi`: `Me lavo las manos.`',
    'Aussehen: `Tiene los ojos azules.`',
  ],
});

// ---------------------------------------------------------------------------
const meDuele = lesson({
  id: 'a1-me-duele',
  title: 'Me duele la cabeza – Schmerzen',
  goal: 'Du sagst, was dir wehtut: `Me duele la cabeza. Me duelen los pies.`',
  intro: [
    'Wenn dir etwas wehtut, brauchst du das Verb `doler`.',
    'Es funktioniert genau wie `gustar` – das kennst du schon!',
  ],
  words: [
    verb('doler', 'doler', 'wehtun', { aus: 'do-LER', forms: ['duele', 'duelen'], note: 'Wie `gustar`: `me duele`, `me duelen`.' }),
    noun('dolor', 'el', 'dolor', 'Schmerz', { aus: 'do-LOR', em: '🤕' }),
    noun('espalda', 'la', 'espalda', 'Rücken', { aus: 'es-PAL-da' }),
    noun('estomago', 'el', 'estómago', 'Magen / Bauch', { aus: 'es-TO-ma-go' }),
    noun('diente', 'el', 'diente', 'Zahn', { aus: 'DJEN-te', em: '🦷' }),
    noun('garganta', 'la', 'garganta', 'Hals (innen)', { aus: 'gar-GAN-ta' }),
  ],
  reuse: ['gustar', 'cabeza', 'pie'],
  skills: [{ id: 'a1-me-duele', title: 'Schmerzen: me duele(n), tener dolor de', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'Me duele … – wie gustar',
      text: [
        '`doler` funktioniert wie `gustar`: Das, was wehtut, ist das Subjekt.',
        'Ein Körperteil → `duele`, mehrere → `duelen`.',
      ],
      pairs: [
        { de: 'Mir tut der Kopf weh.', es: '{Me duele} la cabeza.' },
        { de: 'Mir tun die Füße weh.', es: '{Me duelen} los pies.' },
      ],
    },
    {
      title: 'Wem tut es weh?',
      table: {
        head: ['Person', 'doler', 'Deutsch'],
        rows: [
          ['a mí', 'me duele', 'mir tut … weh'],
          ['a ti', 'te duele', 'dir tut … weh'],
          ['a él / a ella / a usted', 'le duele', 'ihm / ihr / Ihnen tut … weh'],
          ['a nosotros', 'nos duele', 'uns tut … weh'],
          ['a vosotros', 'os duele', 'euch tut … weh'],
          ['a ellos / a ustedes', 'les duele', 'ihnen / Ihnen tut … weh'],
        ],
        esCols: [0, 1],
      },
      examples: [
        { es: '¿Te duele? – Sí, un poco.', de: 'Tut es dir weh? – Ja, ein bisschen.' },
        { es: 'A Pablo le duele la espalda.', de: 'Pablo tut der Rücken weh.' },
      ],
    },
    {
      title: 'tener dolor de …',
      text: ['Genauso häufig: `tener dolor de` + Körperteil. Es bedeutet dasselbe.'],
      examples: [
        { es: 'Tengo dolor de cabeza.', de: 'Ich habe Kopfschmerzen.' },
        { es: 'Tengo dolor de estómago.', de: 'Ich habe Bauchschmerzen.' },
        { es: 'Tengo dolor de garganta.', de: 'Ich habe Halsschmerzen.' },
      ],
    },
    {
      title: 'Artikel, nicht mi',
      warn: 'Nicht: `Me duele mi cabeza.` Richtig: `Me duele la cabeza.`',
      examples: [{ es: '¿Estás bien? – No, me duele mucho la espalda.', de: 'Geht es dir gut? – Nein, mir tut der Rücken sehr weh.' }],
    },
  ],
  practice: ex(
    gap('Me ___ la cabeza.', ['duele', 'duelen'], 0, 'Mir tut der Kopf weh.', FIX),
    gap('Me ___ los pies.', ['duelen', 'duele'], 0, 'Mir tun die Füße weh.', FIX),
    gap('A Pablo ___ duele la espalda.', ['le', 'les', 'me'], 0, 'Pablo tut der Rücken weh.'),
    gap('¿___ duele el estómago?', ['Te', 'Tú', 'Ti'], 0, 'Tut dir der Bauch weh?'),
    gap('Tengo dolor ___ garganta.', ['de', 'en', 'con'], 0, 'Ich habe Halsschmerzen.'),
    gap('Me duelen los ___.', ['dientes', 'espalda', 'garganta'], 0, 'Mir tun die Zähne weh.'),
    situation('Du hast Kopfschmerzen. Was sagst du?', ['Me duele la cabeza.', 'Me duelen la cabeza.', 'Me duele mi cabeza.'], 0),
    translate('Ich habe Bauchschmerzen.', ['Tengo dolor de estómago.', 'Tengo dolor en estómago.', 'Soy dolor de estómago.'], 0),
    translate('Tun dir die Beine weh?', ['¿Te duelen las piernas?', '¿Te duele las piernas?', '¿Tú duelen las piernas?'], 0),
    compare(['Me duele la espalda.', 'Me duele mi espalda.'], 0),
    err('Me duele los ojos.', 1, 'duelen', 'Mir tun die Augen weh.', 'Mehrere → `duelen`.'),
    order('¿Te duele la garganta?', 'Tut dir der Hals weh?'),
    match('Wo tut es weh?', [
      ['la espalda', 'der Rücken'],
      ['el estómago', 'der Bauch'],
      ['la garganta', 'der Hals'],
      ['los dientes', 'die Zähne'],
    ]),
    tf('Me duelen los dientes.', true, { em: '🦷' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Lucía', es: '¿Estás bien, Pablo?' },
          { who: 'Pablo', es: 'No mucho. Me duele la cabeza y tengo dolor de garganta.' },
          { who: 'Lucía', es: '¿Y la espalda?' },
          { who: 'Pablo', es: 'No, la espalda no me duele.' },
        ],
      },
      [
        { q: 'Was tut Pablo weh?', opts: ['Kopf und Hals', 'Rücken und Kopf', 'nur der Hals'], a: 0 },
        { q: 'Tut ihm der Rücken weh?', opts: ['nein', 'ja', 'ein bisschen'], a: 0 },
      ],
    ),
    gap('A mis hijos les ___ el estómago.', ['duele', 'duelen'], 0, 'Meinen Kindern tut der Bauch weh.', FIX),
  ),
  test: ex(
    meaning('Me duele la espalda.', ['Mir tut der Rücken weh.', 'Mir tut der Bauch weh.', 'Mir tut der Kopf weh.'], 0),
    gap('Me ___ las piernas.', ['duelen', 'duele'], 0, 'Mir tun die Beine weh.', FIX),
    translate('Ich habe Kopfschmerzen.', ['Tengo dolor de cabeza.', 'Tengo dolor en cabeza.', 'Me duelen la cabeza.'], 0),
    compare(['A Ana le duele la mano.', 'A Ana les duele la mano.'], 0),
    tf('el dolor', true, { em: '🤕' }),
  ),
  summary: [
    '`me duele` + ein Körperteil · `me duelen` + mehrere',
    '`me / te / le / nos / os / les duele`',
    '`tener dolor de cabeza / estómago / garganta` = Kopf- / Bauch- / Halsschmerzen haben',
  ],
});

// ---------------------------------------------------------------------------
const medico = lesson({
  id: 'a1-medico',
  title: 'En el centro de salud – beim Arzt',
  goal: 'Du sagst beim Arzt, was dir fehlt: `Estoy constipado. Tengo tos y fiebre.`',
  intro: [
    'In Spanien gehst du mit deiner Gesundheitskarte ins `centro de salud` – zu deinem Hausarzt.',
    'Du lernst, wie du sagst, was dir fehlt – und einen gefährlichen falschen Freund.',
  ],
  words: [
    noun('medico', 'el', 'médico', 'Arzt', { aus: 'ME-di-ko', em: '🩺' }),
    noun('medica', 'la', 'médica', 'Ärztin', { aus: 'ME-di-ka' }),
    adj('enfermo', 'enfermo', 'krank', { aus: 'en-FER-mo', em: '🤒' }),
    noun('fiebre', 'la', 'fiebre', 'Fieber', { aus: 'FJE-bre', pl: '-' }),
    noun('tos', 'la', 'tos', 'Husten', { aus: 'TOS', pl: '-' }),
    adj('constipado', 'constipado', 'erkältet', { aus: 'kons-ti-PA-do', em: '🤧', note: 'Falscher Freund: heißt **erkältet**!' }),
    noun('centro-de-salud', 'el', 'centro de salud', 'Gesundheitszentrum (Hausarztpraxis)', { aus: 'THEN-tro de sa-LUD', pl: 'centros de salud' }),
    noun('tarjeta-sanitaria', 'la', 'tarjeta sanitaria', 'Gesundheitskarte', { aus: 'tar-CHE-ta sa-ni-TA-rja', pl: 'tarjetas sanitarias' }),
  ],
  known: ['pasa', 'cabecera'],
  reuse: ['estar', 'cita-previa', 'doler'],
  skills: [{ id: 'a1-medico', title: 'Beim Arzt: estar enfermo, Symptome', type: 'communication' }],
  gen: { article: true },
  explain: [
    {
      title: 'estar enfermo',
      text: ['Krank sein ist ein Zustand → `estar`.'],
      pairs: [
        { de: 'Ich bin krank.', es: '{Estoy} enfermo.' },
        { de: 'Sie ist krank.', es: '{Está} enferma.' },
      ],
    },
    {
      title: '¿Qué te pasa? – Was hast du?',
      examples: [
        { es: '¿Qué te pasa?', de: 'Was hast du? / Was ist los?' },
        { es: '¿Qué le pasa?', de: 'Was fehlt Ihnen?' },
        { es: 'Tengo fiebre.', de: 'Ich habe Fieber.' },
        { es: 'Tengo tos.', de: 'Ich habe Husten.' },
        { es: 'Estoy constipada.', de: 'Ich bin erkältet.' },
      ],
    },
    {
      title: 'Falscher Freund: constipado',
      warn: '`estar constipado` heißt **erkältet sein** – nicht verstopft!',
    },
    {
      title: 'Zum Arzt in Spanien',
      text: [
        'Mit deiner `tarjeta sanitaria` (Gesundheitskarte) gehst du ins `centro de salud`. Dort arbeitet dein Hausarzt, der `médico de cabecera`.',
        'Einen Termin (`cita previa`) bekommst du per Telefon, App oder online. Im Notfall rufst du die 112 an.',
      ],
    },
    {
      title: 'Beim Arzt',
      examples: [
        { es: '– Buenos días. ¿Qué le pasa?', de: '– Guten Tag. Was fehlt Ihnen?' },
        { es: '– Me duele la garganta y tengo fiebre.', de: '– Ich habe Halsschmerzen und Fieber.' },
        { es: '– ¿Desde cuándo?', de: '– Seit wann?' },
        { es: '– Desde el lunes.', de: '– Seit Montag.' },
      ],
    },
  ],
  practice: ex(
    gap('Pablo no trabaja hoy: está ___.', ['enfermo', 'enferma'], 0, 'Pablo arbeitet heute nicht: Er ist krank.', FIX),
    gap('Tengo ___: 39 grados.', ['fiebre', 'tos', 'dolor'], 0, 'Ich habe Fieber: 39 Grad.'),
    gap('¿Qué te ___?', ['pasa', 'llamas', 'gusta'], 0, 'Was hast du?'),
    gap('Necesito una cita con el ___.', ['médico', 'enfermo', 'dolor'], 0, 'Ich brauche einen Termin beim Arzt.'),
    gap('Para el médico necesitas la tarjeta ___.', ['sanitaria', 'previa', 'nueva'], 0, 'Für den Arzt brauchst du die Gesundheitskarte.'),
    gap('Estoy ___: tengo tos y me duele la garganta.', ['constipado', 'cansado', 'contento'], 0, 'Ich bin erkältet: Ich habe Husten und Halsschmerzen.'),
    situation('Die Ärztin fragt dich, was dir fehlt. Was fragt sie?', ['¿Qué le pasa?', '¿Cómo se llama?', '¿Qué desea?'], 0),
    situation('Du bist erkältet. Was sagst du?', ['Estoy constipado.', 'Soy constipado.', 'Tengo constipado.'], 0),
    translate('Ich bin krank.', ['Estoy enfermo.', 'Soy enfermo.', 'Tengo enfermo.'], 0),
    translate('Seit wann haben Sie Fieber?', ['¿Desde cuándo tiene fiebre?', '¿Cuándo tiene fiebre?', '¿Desde cuándo tienes fiebre?'], 0),
    compare(['Estoy enferma.', 'Soy enferma.'], 0, { why: 'Kranksein ist ein Zustand → `estar`.' }),
    err('Soy constipado.', 0, 'Estoy', 'Ich bin erkältet.', 'Zustand → `estar`.'),
    order('¿Desde cuándo tiene usted tos?', 'Seit wann haben Sie Husten?'),
    match('Beim Arzt', [
      ['la fiebre', 'das Fieber'],
      ['la tos', 'der Husten'],
      ['enfermo', 'krank'],
      ['constipado', 'erkältet'],
    ]),
    tf('el médico', true, { em: '🩺' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Médica', es: 'Buenos días. ¿Qué le pasa?' },
          { who: 'Thomas', es: 'Estoy constipado. Tengo tos y fiebre.' },
          { who: 'Médica', es: '¿Desde cuándo?' },
          { who: 'Thomas', es: 'Desde el sábado.' },
          { who: 'Médica', es: '¿Tiene la tarjeta sanitaria?' },
        ],
      },
      [
        { q: 'Was hat Thomas?', opts: ['Husten und Fieber', 'Bauchschmerzen', 'Zahnschmerzen'], a: 0 },
        { q: 'Seit wann ist er krank?', opts: ['seit Samstag', 'seit Montag', 'seit Sonntag'], a: 0 },
      ],
    ),
    gap('Mi hijo está ___. Hoy no va al colegio.', ['enfermo', 'libre', 'contento'], 0, 'Mein Sohn ist krank. Heute geht er nicht zur Schule.'),
  ),
  test: ex(
    meaning('¿Qué te pasa?', ['Was hast du?', 'Wie heißt du?', 'Was machst du?'], 0),
    gap('Tengo ___ y me duele la garganta.', ['tos', 'pie', 'ojo'], 0, 'Ich habe Husten und Halsschmerzen.'),
    translate('die Ärztin', ['la médica', 'el médico', 'la enferma'], 0),
    compare(['Pablo está enfermo.', 'Pablo es enfermo.'], 0),
    tf('Estoy constipada.', true, { de: 'Ich bin erkältet.' }),
  ),
  summary: [
    '`estar enfermo / enferma` = krank sein',
    '`¿Qué te pasa? / ¿Qué le pasa?` = Was hast du? / Was fehlt Ihnen?',
    '`tener fiebre / tos` · `estar constipado` = erkältet sein (falscher Freund!)',
    '`el centro de salud` · `la tarjeta sanitaria` · `el médico de cabecera` (Hausarzt)',
  ],
});

// ---------------------------------------------------------------------------
const farmacia = lesson({
  id: 'a1-farmacia',
  title: 'En la farmacia – in der Apotheke',
  goal: 'Du kaufst in der Apotheke etwas gegen Beschwerden: `¿Tiene algo para la tos?`',
  intro: [
    'In der Apotheke bekommst du Medikamente – manche nur mit Rezept.',
    'Du lernst, wie du nach etwas fragst und wie man sagt, wie oft man es nimmt.',
  ],
  words: [
    noun('farmacia', 'la', 'farmacia', 'Apotheke', { aus: 'far-MA-thja', em: '⚕️' }),
    noun('pastilla', 'la', 'pastilla', 'Tablette', { aus: 'pas-TI-ja', em: '💊' }),
    noun('receta', 'la', 'receta', 'Rezept', { aus: 'rre-THE-ta' }),
    noun('jarabe', 'el', 'jarabe', 'Saft (z. B. Hustensaft)', { aus: 'cha-RA-be' }),
    noun('crema', 'la', 'crema', 'Creme / Salbe', { aus: 'KRE-ma', em: '🧴' }),
    noun('tirita', 'la', 'tirita', 'Pflaster', { aus: 'ti-RI-ta', em: '🩹' }),
    phrase('de-guardia', 'de guardia', 'im Notdienst', { aus: 'de GWAR-dja' }),
  ],
  reuse: ['para', 'cada', 'tos', 'fiebre'],
  skills: [{ id: 'a1-farmacia', title: 'In der Apotheke', type: 'communication' }],
  gen: { article: true },
  explain: [
    {
      title: 'In der Apotheke',
      examples: [
        { es: '– Buenos días. ¿Tiene algo para la tos?', de: '– Guten Tag. Haben Sie etwas gegen Husten?' },
        { es: '– Sí, este jarabe.', de: '– Ja, diesen Saft.' },
        { es: '– ¿Cuántas veces al día?', de: '– Wie oft am Tag?' },
        { es: '– Tres veces al día, después de comer.', de: '– Dreimal am Tag, nach dem Essen.' },
      ],
    },
    {
      title: 'algo para … – etwas gegen …',
      text: ['**gegen** heißt hier `para`: `algo para el dolor de cabeza` – etwas gegen Kopfschmerzen.'],
      examples: [{ es: 'Quería algo para la fiebre.', de: 'Ich hätte gern etwas gegen Fieber.' }],
    },
    {
      title: 'Mit Rezept',
      examples: [{ es: 'Para estas pastillas necesita receta.', de: 'Für diese Tabletten brauchen Sie ein Rezept.' }],
      text: ['Das Rezept (`la receta`) bekommst du vom Arzt im `centro de salud`.'],
    },
    {
      title: 'Wie oft?',
      examples: [
        { es: 'Una pastilla cada ocho horas.', de: 'Eine Tablette alle acht Stunden.' },
        { es: 'Dos veces al día.', de: 'Zweimal am Tag.' },
        { es: 'Antes de comer.', de: 'Vor dem Essen.' },
        { es: 'Después de comer.', de: 'Nach dem Essen.' },
      ],
    },
    {
      title: 'farmacia de guardia',
      text: [
        'Nachts und am Sonntag hat in jeder Stadt eine Apotheke Notdienst: die `farmacia de guardia`.',
        'Apotheken erkennt man in Spanien an einem grünen Kreuz. Notruf in ganz Europa: 112.',
      ],
    },
  ],
  practice: ex(
    gap('¿Tiene algo ___ la tos?', ['para', 'de', 'con'], 0, 'Haben Sie etwas gegen Husten?'),
    gap('Una ___ cada ocho horas.', ['pastilla', 'receta', 'farmacia'], 0, 'Eine Tablette alle acht Stunden.'),
    gap('Para este jarabe necesita ___.', ['receta', 'tirita', 'crema'], 0, 'Für diesen Saft brauchen Sie ein Rezept.'),
    gap('Es domingo. Buscamos una farmacia de ___.', ['guardia', 'salud', 'receta'], 0, 'Es ist Sonntag. Wir suchen eine Apotheke im Notdienst.'),
    gap('Necesito una ___ para la mano.', ['tirita', 'pastilla', 'farmacia'], 0, 'Ich brauche ein Pflaster für die Hand.'),
    gap('Tome el jarabe tres veces ___ día.', ['al', 'el', 'a'], 0, 'Nehmen Sie den Saft dreimal am Tag.'),
    situation('Du brauchst etwas gegen Kopfschmerzen.', ['Quería algo para el dolor de cabeza.', 'Quería algo de la cabeza.', 'Me duele algo para la cabeza.'], 0),
    translate('Haben Sie etwas gegen Fieber?', ['¿Tiene algo para la fiebre?', '¿Tiene algo de la fiebre?', '¿Tienes algo para la fiebre?'], 0),
    translate('alle acht Stunden', ['cada ocho horas', 'todas ocho horas', 'cada ocho hora'], 0),
    compare(['Necesito una receta.', 'Necesito un receta.'], 0),
    err('Tome dos pastillas a día.', 3, 'al', 'Nehmen Sie zwei Tabletten am Tag.', '**pro Tag** = `al día`.'),
    order('¿Tiene algo para la garganta?', 'Haben Sie etwas gegen Halsschmerzen?'),
    match('In der Apotheke', [
      ['la pastilla', 'die Tablette'],
      ['el jarabe', 'der Saft'],
      ['la crema', 'die Creme'],
      ['la tirita', 'das Pflaster'],
    ]),
    tf('la tirita', true, { em: '🩹' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Señora', es: 'Buenas tardes. ¿Qué desea?' },
          { who: 'Lena', es: 'Tengo mucha tos. ¿Tiene algo para la tos?' },
          { who: 'Señora', es: 'Sí, este jarabe. Tres veces al día, después de comer.' },
          { who: 'Lena', es: '¿Necesito receta?' },
          { who: 'Señora', es: 'No, no necesita receta.' },
        ],
      },
      [
        { q: 'Was kauft Lena?', opts: ['einen Hustensaft', 'Tabletten', 'ein Pflaster'], a: 0 },
        { q: 'Braucht sie ein Rezept?', opts: ['nein', 'ja', 'nur am Sonntag'], a: 0 },
      ],
    ),
    gap('Una pastilla ___ de comer.', ['antes', 'cada', 'para'], 0, 'Eine Tablette vor dem Essen.'),
  ),
  test: ex(
    meaning('farmacia de guardia', ['Apotheke im Notdienst', 'Krankenhaus', 'Apotheke im Zentrum'], 0),
    gap('Una pastilla ___ ocho horas.', ['cada', 'todas', 'de'], 0, 'Eine Tablette alle acht Stunden.'),
    translate('das Rezept', ['la receta', 'el jarabe', 'la crema'], 0),
    compare(['Dos veces al día.', 'Dos veces el día.'], 0),
    tf('la pastilla', true, { em: '💊' }),
  ),
  summary: [
    '`¿Tiene algo para la tos / la fiebre / el dolor de cabeza?` = Haben Sie etwas gegen …?',
    '`la pastilla` · `el jarabe` · `la crema` · `la tirita` · `la receta`',
    '`cada ocho horas` · `dos veces al día` · `antes / después de comer`',
    '`la farmacia de guardia` = Apotheke im Notdienst',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const salud = vocab({
  id: 'a1-k-salud',
  after: 'a1-medico',
  title: 'Gesundheit',
  about: 'Krankheiten, Notfälle und Menschen im Gesundheitswesen',
  words: [
    N('la', 'herida', 'Wunde', 'e-RI-da', ['La {herida} es pequeña.', 'Die Wunde ist klein.']),
    N('la', 'gripe', 'Grippe', 'GRI-pe', ['Tengo {gripe}: tengo fiebre y tos.', 'Ich habe Grippe: Ich habe Fieber und Husten.'], { pl: '-' }),
    N('la', 'alergia', 'Allergie', 'a-LER-chja', ['Tengo {alergia} a los gatos.', 'Ich bin allergisch gegen Katzen.']),
    N('el', 'termómetro', 'Fieberthermometer', 'ter-MO-me-tro', ['¿Dónde está el {termómetro}?', 'Wo ist das Fieberthermometer?']),
    N('la', 'ambulancia', 'Krankenwagen', 'am-bu-LAN-thja', ['La {ambulancia} va al hospital.', 'Der Krankenwagen fährt ins Krankenhaus.'], { em: '🚑' }),
    N('el', 'enfermero', 'Krankenpfleger', 'en-fer-ME-ro', ['El {enfermero} es muy amable.', 'Der Krankenpfleger ist sehr freundlich.']),
    N('la', 'enfermera', 'Krankenschwester / Pflegerin', 'en-fer-ME-ra', ['Mi hermana es {enfermera}.', 'Meine Schwester ist Krankenschwester.']),
    N('el', 'dentista', 'Zahnarzt', 'den-TIS-ta', ['Me duelen los dientes: necesito un {dentista}.', 'Mir tun die Zähne weh: Ich brauche einen Zahnarzt.'], { em: '🪥' }),
    N('la', 'salud', 'Gesundheit', 'sa-LUD', ['¡{Salud}!', 'Prost! / Gesundheit!'], { pl: '-' }),
    A('sano', 'gesund', 'SA-no', ['La fruta es muy {sana}.', 'Obst ist sehr gesund.']),
    N('el', 'seguro', 'Versicherung', 'se-GU-ro', ['¿Tiene usted {seguro} médico?', 'Haben Sie eine Krankenversicherung?']),
    P('las urgencias', 'die Notaufnahme', 'las ur-CHEN-thjas', ['Vamos a {urgencias}.', 'Wir fahren in die Notaufnahme.'], { em: '🆘' }),
  ],
  notes: [
    {
      title: 'Im Notfall',
      text: [
        'Notruf in Spanien und in ganz Europa: 112.',
        '`urgencias` ist die Notaufnahme im Krankenhaus.',
        '`el dentista` ist männlich, obwohl es auf -a endet. Eine Zahnärztin ist `la dentista`.',
      ],
    },
  ],
});

export const A1_CH10: ChapterDef = {
  id: 'a1-10',
  title: 'Körper und Gesundheit',
  description: 'Körperteile, `me duele`, beim Arzt und in der Apotheke.',
  topics: [
    { id: 'a1-10-1', title: 'Körper und Schmerzen', lessons: [cuerpo, meDuele] },
    { id: 'a1-10-2', title: 'Arzt und Apotheke', lessons: [medico, farmacia] },
  ],
};

export const A1_CH10_VOCAB: Lesson[] = [salud];
