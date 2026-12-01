// A1 – Kapitel 12: Pläne (poder, saber, querer + Infinitiv, me gustaría, tener que, hay que, ir a + Infinitiv).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, adv, compare, conj, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { A, V, vocab } from '../../vocab';

// ---------------------------------------------------------------------------
const poder = lesson({
  id: 'a1-poder',
  title: 'Puedo, sé – können und dürfen',
  goal: 'Du sagst, was du kannst und was man darf: `¿Puedo pagar con tarjeta? Sé nadar.`',
  intro: [
    'Können, dürfen, wissen: Für diese drei deutschen Wörter gibt es im Spanischen zwei Verben – `poder` und `saber`.',
    'Danach steht das zweite Verb im Infinitiv – wie im Deutschen.',
  ],
  words: [
    verb('poder', 'poder', 'können / dürfen', { aus: 'po-DER', forms: conj('poder', 'puedo', 'puede') }),
    verb('saber', 'saber', 'wissen / können (gelernt)', { aus: 'sa-BER', forms: conj('saber', 'sé', 'sabe'), note: 'yo-Form mit Akzent: `sé`.' }),
    verb('fumar', 'fumar', 'rauchen', { aus: 'fu-MAR', em: '🚬', forms: conj('fumar') }),
    adj('prohibido', 'prohibido', 'verboten', { aus: 'pro-i-BI-do', em: '🚫' }),
    verb('pasar', 'pasar', 'vorbeigehen / hereinkommen / verbringen', { aus: 'pa-SAR', forms: conj('pasar') }),
  ],
  reuse: ['abrir', 'ayudar', 'repetir', 'nadar'],
  skills: [{ id: 'a1-poder', title: 'poder und saber + Infinitiv', type: 'grammar' }],
  explain: [
    {
      title: 'poder + Infinitiv',
      text: ['`poder` heißt **können** und **dürfen**. Das zweite Verb steht im Infinitiv.'],
      pairs: [
        { de: 'Kann ich das Fenster öffnen?', es: '¿{Puedo} abrir la ventana?' },
        { de: 'Hier darf man nicht rauchen.', es: 'Aquí no se {puede} fumar.' },
      ],
    },
    {
      title: 'Die Formen: o → ue',
      table: {
        head: ['Person', 'poder', 'Deutsch'],
        rows: [
          ['yo', 'puedo', 'ich kann'],
          ['tú', 'puedes', 'du kannst'],
          ['él / ella / usted', 'puede', 'er / sie kann'],
          ['nosotros / nosotras', 'podemos', 'wir können'],
          ['vosotros / vosotras', 'podéis', 'ihr könnt'],
          ['ellos / ellas / ustedes', 'pueden', 'sie können'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Höflich bitten',
      examples: [
        { es: '¿Puedes repetir, por favor?', de: 'Kannst du das bitte wiederholen?' },
        { es: '¿Me puede ayudar?', de: 'Können Sie mir helfen?' },
        { es: '¿Puedo pasar?', de: 'Darf ich hereinkommen?' },
        { es: '¿Se puede?', de: 'Darf man? / Darf ich? (an der Tür)' },
      ],
    },
    {
      title: 'saber oder poder?',
      text: [
        '`saber` + Infinitiv: etwas **gelernt** haben – eine Fähigkeit.',
        '`poder` + Infinitiv: die **Möglichkeit** oder **Erlaubnis**.',
        '`saber` heißt außerdem **wissen**: `No sé.` (Ich weiß nicht.)',
      ],
      pairs: [
        { de: 'Ich kann schwimmen. (gelernt)', es: '{Sé} nadar.' },
        { de: 'Heute kann ich nicht schwimmen. (keine Zeit)', es: 'Hoy no {puedo} nadar.' },
      ],
    },
    {
      title: 'Verboten',
      examples: [
        { es: 'Prohibido fumar.', de: 'Rauchen verboten.' },
        { es: 'Prohibido aparcar.', de: 'Parken verboten.' },
        { es: 'Aquí no se puede pasar.', de: 'Hier darf man nicht durch.' },
      ],
    },
  ],
  practice: ex(
    gap('¿___ abrir la ventana? – Sí, claro.', ['Puedo', 'Puede', 'Podemos'], 0, 'Kann ich das Fenster öffnen? – Ja, klar.'),
    gap('¿Me ___ ayudar, por favor?', ['puedes', 'puedo', 'podemos'], 0, 'Kannst du mir bitte helfen?'),
    gap('Hoy no ___ salir: estoy enfermo.', ['puedo', 'puede', 'podemos'], 0, 'Heute kann ich nicht ausgehen: Ich bin krank.'),
    gap('¿___ nadar? – Sí, muy bien.', ['Sabes', 'Pasas', 'Fumas'], 0, 'Kannst du schwimmen? (Hast du es gelernt?) – Ja, sehr gut.'),
    gap('No ___. ¿Y tú?', ['sé', 'sabe', 'sabes'], 0, 'Ich weiß nicht. Und du?'),
    gap('Aquí está ___ aparcar.', ['prohibido', 'prohibida', 'prohibidos'], 0, 'Hier ist Parken verboten.'),
    situation('Du möchtest wissen, ob du hier parken darfst.', ['¿Puedo aparcar aquí?', '¿Sé aparcar aquí?', '¿Prohibido aparcar aquí?'], 0),
    situation('Du klopfst an eine Bürotür und fragst, ob du hereinkommen darfst.', ['¿Se puede?', '¿Se sabe?', '¿Se fuma?'], 0),
    translate('Wir können morgen nicht kommen.', ['No podemos venir mañana.', 'No sabemos venir mañana.', 'No podéis venir mañana.'], 0),
    compare(['¿Puedes repetir, por favor?', '¿Puedes repites, por favor?'], 0, { why: 'Nach `poder` steht der Infinitiv.' }),
    err('Podemos vamos al cine.', 1, 'ir', 'Wir können ins Kino gehen.', 'Nach `poder` steht der Infinitiv.'),
    order('¿Puedo pagar con tarjeta?', 'Kann ich mit Karte bezahlen?'),
    match('poder', [
      ['yo', { es: 'puedo' }],
      ['tú', { es: 'puedes' }],
      ['nosotros', { es: 'podemos' }],
      ['ellos', { es: 'pueden' }],
    ]),
    tf('Prohibido fumar.', true, { em: '🚭' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Thomas', es: 'Perdone, ¿puedo pagar con tarjeta?' },
          { who: 'Camarera', es: 'Sí, claro.' },
          { who: 'Thomas', es: '¿Y puedo fumar en la terraza?' },
          { who: 'Camarera', es: 'No, lo siento. Está prohibido.' },
        ],
      },
      [
        { q: 'Wie kann Thomas bezahlen?', opts: ['mit Karte', 'nur bar', 'gar nicht'], a: 0 },
        { q: 'Darf er auf der Terrasse rauchen?', opts: ['nein', 'ja', 'nur abends'], a: 0 },
      ],
    ),
    gap('¿___ hablar más despacio, por favor?', ['Puede', 'Sabe', 'Pasa'], 0, 'Können Sie bitte langsamer sprechen?'),
  ),
  test: ex(
    meaning('No sé.', ['Ich weiß nicht.', 'Ich kann nicht.', 'Ich will nicht.'], 0),
    gap('Nosotros no ___ venir.', ['podemos', 'pueden', 'puedo'], 0, 'Wir können nicht kommen.'),
    translate('Darf ich hereinkommen?', ['¿Puedo pasar?', '¿Sé pasar?', '¿Paso poder?'], 0),
    compare(['Mis hijos saben nadar.', 'Mis hijos sabe nadar.'], 0),
    tf('No puedo dormir.', true, { de: 'Ich kann nicht schlafen.' }),
  ),
  summary: [
    '`poder` (o → ue) + Infinitiv = können, dürfen: `¿Puedo pasar?`',
    '`saber` + Infinitiv = können (gelernt): `Sé nadar.` · `No sé.` = Ich weiß nicht.',
    '`Prohibido fumar.` · `Aquí no se puede aparcar.`',
  ],
});

// ---------------------------------------------------------------------------
const querer = lesson({
  id: 'a1-querer',
  title: 'Quiero viajar – Wünsche',
  goal: 'Du sprichst über Wünsche: `Quiero aprender español. Me gustaría conocer Granada.`',
  intro: [
    'Was möchtest du machen? Wovon träumst du?',
    'Mit `querer`, `me gustaría` und `tener ganas de` sprichst du über Wünsche – direkt oder höflich.',
  ],
  words: [
    phrase('me-gustaria', 'me gustaría', 'ich würde gern / ich möchte', { aus: 'me gus-ta-RI-a', forms: ['te gustaría', 'le gustaría', 'nos gustaría'] }),
    phrase('tener-ganas-de', 'tener ganas de', 'Lust haben auf / zu', { aus: 'te-NER GA-nas de' }),
    verb('conocer', 'conocer', 'kennen / kennenlernen', { aus: 'ko-no-THER', forms: conj('conocer', 'conozco', 'conoce'), note: 'yo-Form: `conozco`.' }),
    verb('ahorrar', 'ahorrar', 'sparen', { aus: 'a-o-RRAR', forms: conj('ahorrar') }),
    noun('mundo', 'el', 'mundo', 'Welt', { aus: 'MUN-do', em: '🌍' }),
    phrase('algun-dia', 'algún día', 'eines Tages', { aus: 'al-GUN DI-a' }),
  ],
  known: conj('querer', 'quiero', 'quiere'),
  reuse: ['querer', 'gustar', 'viajar'],
  skills: [{ id: 'a1-querer', title: 'Wünsche: querer, me gustaría, tener ganas de', type: 'grammar' }],
  explain: [
    {
      title: 'querer + Infinitiv',
      text: ['`querer` + Infinitiv = **wollen, möchten**.'],
      pairs: [
        { de: 'Ich will Spanisch lernen.', es: '{Quiero} aprender español.' },
        { de: 'Willst du mitkommen?', es: '¿{Quieres} venir?' },
      ],
    },
    {
      title: 'Höflicher: me gustaría',
      text: [
        '`me gustaría` heißt **ich würde gern** – höflicher als `quiero`.',
        'Es funktioniert wie `me gusta`: `te gustaría`, `le gustaría`, `nos gustaría`.',
      ],
      examples: [
        { es: 'Me gustaría conocer Granada.', de: 'Ich würde gern Granada kennenlernen.' },
        { es: '¿Te gustaría venir a la fiesta?', de: 'Möchtest du zur Party kommen?' },
      ],
    },
    {
      title: 'tener ganas de – Lust haben',
      examples: [
        { es: 'Tengo ganas de ir a la playa.', de: 'Ich habe Lust, an den Strand zu gehen.' },
        { es: 'No tengo ganas.', de: 'Ich habe keine Lust.' },
        { es: '¿Tienes ganas de bailar?', de: 'Hast du Lust zu tanzen?' },
      ],
    },
    {
      title: 'conocer – kennen, kennenlernen',
      text: [
        '`conocer` heißt **kennen** und **kennenlernen** – für Orte und Personen. yo-Form: `conozco`.',
        'Vor Personen steht wieder `a`: `Quiero conocer a tu hermana.`',
      ],
      examples: [
        { es: 'Conozco Madrid muy bien.', de: 'Ich kenne Madrid sehr gut.' },
        { es: 'No conozco a Pablo.', de: 'Ich kenne Pablo nicht.' },
      ],
    },
    {
      title: 'Träume',
      examples: [
        { es: 'Algún día quiero conocer el mundo.', de: 'Eines Tages will ich die Welt kennenlernen.' },
        { es: 'Ahorro dinero para un viaje.', de: 'Ich spare Geld für eine Reise.' },
        { es: 'Me gustaría vivir en el campo.', de: 'Ich würde gern auf dem Land leben.' },
      ],
    },
  ],
  practice: ex(
    gap('___ aprender español.', ['Quiero', 'Quiere', 'Quieren'], 0, 'Ich will Spanisch lernen.'),
    gap('Me ___ conocer Granada.', ['gustaría', 'gustan', 'gusto'], 0, 'Ich würde Granada gern kennenlernen.'),
    gap('¿Tienes ___ de bailar?', ['ganas', 'gusto', 'hambre'], 0, 'Hast du Lust zu tanzen?'),
    gap('No ___ a tu hermano.', ['conozco', 'conoce', 'conocemos'], 0, 'Ich kenne deinen Bruder nicht.'),
    gap('Quiero conocer ___ tus padres.', ['a', 'en', 'de'], 0, 'Ich möchte deine Eltern kennenlernen.', { why: 'Vor Personen steht `a`.' }),
    gap('Ahorro dinero para un ___.', ['viaje', 'mundo', 'día'], 0, 'Ich spare Geld für eine Reise.'),
    situation('Du lädst eine Kollegin höflich ein: „Möchtest du zum Essen kommen?“', ['¿Te gustaría venir a comer?', '¿Te gusta venir a comer?', '¿Quieres comes?'], 0),
    situation('Du hast keine Lust auszugehen.', ['No tengo ganas de salir.', 'No tengo ganas salir.', 'No me gustaría salir nunca.'], 0),
    translate('Ich würde gern in Spanien leben.', ['Me gustaría vivir en España.', 'Me gusta vivir en España.', 'Me gustaría vivo en España.'], 0),
    translate('Kennst du Sevilla?', ['¿Conoces Sevilla?', '¿Sabes Sevilla?', '¿Conozco Sevilla?'], 0),
    compare(['Quiero conocer a tu novia.', 'Quiero conocer tu novia.'], 0, { why: 'Vor Personen steht `a`.' }),
    err('Me gustaría viajo a Italia.', 2, 'viajar', 'Ich würde gern nach Italien reisen.', 'Nach `me gustaría` steht der Infinitiv.'),
    order('¿Te gustaría venir a la fiesta?', 'Möchtest du zur Party kommen?'),
    match('Wünsche', [
      ['quiero', 'ich will'],
      ['me gustaría', 'ich würde gern'],
      ['tengo ganas de', 'ich habe Lust auf'],
      ['algún día', 'eines Tages'],
    ]),
    tf('el mundo', true, { em: '🌍' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Me llamo Lena. Vivo en Hamburgo, pero algún día quiero vivir en España. Me gustaría conocer Andalucía y aprender bien español. Ahora ahorro dinero para el viaje.',
        ],
      },
      [
        { q: 'Was möchte Lena eines Tages?', opts: ['in Spanien leben', 'in Hamburg arbeiten', 'Deutsch lernen'], a: 0 },
        { q: 'Wofür spart Lena?', opts: ['für die Reise', 'für eine Wohnung', 'für ein Auto'], a: 0 },
      ],
    ),
    gap('¿Qué ___ hacer hoy? – Ir a la playa.', ['quieres', 'quiero', 'queréis'], 0, 'Was willst du heute machen? – An den Strand gehen.'),
  ),
  test: ex(
    meaning('No tengo ganas.', ['Ich habe keine Lust.', 'Ich habe keine Zeit.', 'Ich habe keinen Hunger.'], 0),
    gap('Me gustaría ___ el mundo.', ['conocer', 'conozco', 'conoce'], 0, 'Ich würde gern die Welt kennenlernen.'),
    translate('Möchtest du tanzen?', ['¿Quieres bailar?', '¿Quieres bailas?', '¿Quiero bailar?'], 0),
    compare(['No conozco a nadie.', 'No conozco nadie.'], 0, { why: 'Vor Personen steht `a` – auch vor `nadie`.' }),
    tf('Me gustaría viajar.', true, { de: 'Ich würde gern reisen.' }),
  ),
  summary: [
    '`querer` + Infinitiv = wollen: `Quiero viajar.`',
    '`me gustaría` + Infinitiv = ich würde gern (höflich)',
    '`tener ganas de` = Lust haben · `conocer` (conozco) = kennen, kennenlernen',
  ],
});

// ---------------------------------------------------------------------------
const tenerQue = lesson({
  id: 'a1-tener-que',
  title: 'Tengo que trabajar – müssen',
  goal: 'Du sagst, was du musst und was man muss: `Tengo que trabajar. Hay que tener cita previa.`',
  intro: [
    'Arbeiten, lernen, zum Amt gehen: Vieles **muss** man machen.',
    'Im Spanischen gibt es dafür zwei Ausdrücke – einen persönlichen und einen allgemeinen.',
  ],
  words: [
    phrase('tener-que', 'tener que', 'müssen', { aus: 'te-NER KE' }),
    phrase('hay-que', 'hay que', 'man muss', { aus: 'AI KE' }),
    noun('tarea', 'la', 'tarea', 'Aufgabe', { aus: 'ta-RE-a' }),
    adj('obligatorio', 'obligatorio', 'Pflicht / verpflichtend', { aus: 'o-bli-ga-TO-rjo' }),
    adj('necesario', 'necesario', 'nötig / notwendig', { aus: 'ne-the-SA-rjo' }),
    verb('empadronarse', 'empadronarse', 'sich (beim Rathaus) anmelden', {
      aus: 'em-pa-dro-NAR-se',
      forms: conj('empadronarse', 'me empadrono', 'se empadrona'),
    }),
  ],
  known: ['empadronamiento'],
  reuse: ['tener', 'hay', 'poder', 'ayuntamiento'],
  skills: [{ id: 'a1-tener-que', title: 'Pflicht: tener que und hay que', type: 'grammar' }],
  explain: [
    {
      title: 'tener que + Infinitiv = müssen',
      text: ['`tener que` + Infinitiv heißt **müssen** – für eine bestimmte Person.'],
      pairs: [
        { de: 'Ich muss arbeiten.', es: '{Tengo que} trabajar.' },
        { de: 'Musst du heute lernen?', es: '¿{Tienes que} estudiar hoy?' },
      ],
    },
    {
      title: 'hay que + Infinitiv = man muss',
      text: ['`hay que` ist allgemein – ohne Person: **man muss**.'],
      examples: [
        { es: 'Hay que tener cita previa.', de: 'Man muss einen Termin haben.' },
        { es: 'En España hay que empadronarse.', de: 'In Spanien muss man sich anmelden.' },
      ],
    },
    {
      title: 'tener que oder hay que?',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['Tengo que ir al médico.', 'Ich muss zum Arzt.'],
          ['Hay que llevar el pasaporte.', 'Man muss den Reisepass mitnehmen.'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'nicht müssen – nicht dürfen',
      pairs: [
        { de: 'Du musst nicht kommen.', es: 'No {tienes que} venir.' },
        { de: 'Du darfst nicht rauchen.', es: 'No {puedes} fumar.' },
      ],
      warn: 'Wie im Deutschen ein großer Unterschied: `no tener que` = nicht müssen, `no poder` = nicht dürfen.',
    },
    {
      title: 'Behörden in Spanien: empadronarse',
      text: [
        'Wer in Spanien wohnt, muss sich im Rathaus (`ayuntamiento`) anmelden: `empadronarse`.',
        'Die Bescheinigung darüber heißt `el empadronamiento`. Man braucht sie oft – zum Beispiel für die Gesundheitskarte.',
      ],
    },
  ],
  practice: ex(
    gap('Mañana ___ que trabajar.', ['tengo', 'hay', 'soy'], 0, 'Morgen muss ich arbeiten.'),
    gap('¿___ que estudiar hoy?', ['Tienes', 'Hay', 'Eres'], 0, 'Musst du heute lernen?'),
    gap('Para el médico ___ que tener cita previa.', ['hay', 'tiene', 'es'], 0, 'Für den Arzt muss man einen Termin haben.'),
    gap('Nosotros ___ que ir al ayuntamiento.', ['tenemos', 'tienen', 'hay'], 0, 'Wir müssen zum Rathaus.'),
    gap('No ___ que venir mañana.', ['tienes', 'puedes', 'sabes'], 0, 'Du musst morgen nicht kommen.'),
    gap('El curso es ___: tienes que venir.', ['obligatorio', 'libre', 'cerrado'], 0, 'Der Kurs ist Pflicht: Du musst kommen.'),
    situation('Du erklärst: Zum Arzt muss man die Gesundheitskarte mitnehmen.', ['Hay que llevar la tarjeta sanitaria.', 'Hay llevar la tarjeta sanitaria.', 'Tengo llevar la tarjeta sanitaria.'], 0),
    translate('Ich muss zum Arzt gehen.', ['Tengo que ir al médico.', 'Tengo ir al médico.', 'Hay que voy al médico.'], 0),
    translate('Man muss sich anmelden.', ['Hay que empadronarse.', 'Hay empadronarse.', 'Hay que me empadrono.'], 0),
    compare(['No tienes que pagar.', 'No tienes pagar.'], 0),
    pick('„Du darfst hier nicht parken.“ Welcher Satz passt?', ['No puedes aparcar aquí.', 'No tienes que aparcar aquí.'], 0, {
      why: '**nicht dürfen** = `no poder`. `no tener que` heißt „nicht müssen“.',
    }),
    err('Tengo de trabajar mañana.', 1, 'que', 'Ich muss morgen arbeiten.', '`tener que` + Infinitiv.'),
    order('¿Qué tenemos que hacer?', 'Was müssen wir machen?'),
    match('Müssen', [
      ['tengo que', 'ich muss'],
      ['hay que', 'man muss'],
      ['no tengo que', 'ich muss nicht'],
      ['no puedo', 'ich darf nicht'],
    ]),
    tf('Hay que tener cita previa.', true, { de: 'Man muss einen Termin haben.' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Thomas vive en Valencia desde marzo. Tiene que empadronarse en el ayuntamiento. Para eso hay que pedir cita previa y llevar el pasaporte.',
        ],
      },
      [
        { q: 'Wo muss sich Thomas anmelden?', opts: ['im Rathaus', 'bei der Bank', 'im Gesundheitszentrum'], a: 0 },
        { q: 'Was braucht er?', opts: ['einen Termin und den Reisepass', 'nur Geld', 'einen Arzt'], a: 0 },
      ],
    ),
    gap('Es ___ tener seguro médico.', ['necesario', 'tarea', 'libre'], 0, 'Es ist nötig, eine Krankenversicherung zu haben.'),
  ),
  test: ex(
    meaning('Tenemos que trabajar.', ['Wir müssen arbeiten.', 'Wir wollen arbeiten.', 'Wir können arbeiten.'], 0),
    gap('Aquí ___ que hablar español.', ['hay', 'tiene', 'es'], 0, 'Hier muss man Spanisch sprechen.'),
    translate('Du musst nicht bezahlen.', ['No tienes que pagar.', 'No puedes pagar.', 'No hay pagar.'], 0),
    compare(['Hay que esperar.', 'Hay esperar.'], 0),
    tf('Tengo mucha tarea.', true, { de: 'Ich habe viele Aufgaben.' }),
  ),
  summary: [
    '`tener que` + Infinitiv = müssen (Person): `Tengo que trabajar.`',
    '`hay que` + Infinitiv = man muss (allgemein): `Hay que tener cita previa.`',
    '`no tener que` = nicht müssen · `no poder` = nicht dürfen',
    '`empadronarse` = sich beim Rathaus anmelden',
  ],
});

// ---------------------------------------------------------------------------
const irAInf = lesson({
  id: 'a1-ir-a-inf',
  title: 'Voy a viajar – Pläne mit ir a',
  goal: 'Du sprichst über Pläne: `Mañana voy a trabajar. El año que viene vamos a mudarnos.`',
  intro: [
    'Was machst du morgen? Was planst du für nächstes Jahr?',
    'Für Pläne gibt es im Spanischen eine einfache Form: `ir a` + Infinitiv.',
  ],
  words: [
    adv('manana', 'mañana', 'morgen', { aus: 'ma-NJA-na' }),
    phrase('pasado-manana', 'pasado mañana', 'übermorgen', { aus: 'pa-SA-do ma-NJA-na' }),
    noun('plan', 'el', 'plan', 'Plan', { aus: 'PLAN' }),
    noun('futuro', 'el', 'futuro', 'Zukunft', { aus: 'fu-TU-ro' }),
    noun('boda', 'la', 'boda', 'Hochzeit', { aus: 'BO-da', em: '💒' }),
    verb('mudarse', 'mudarse', 'umziehen', { aus: 'mu-DAR-se', forms: [...conj('mudarse', 'me mudo', 'se muda'), 'mudar'] }),
    verb('casarse', 'casarse', 'heiraten', { aus: 'ka-SAR-se', forms: conj('casarse', 'me caso', 'se casa') }),
  ],
  reuse: ['ir', 'a', 'casado', 'fin-de-semana'],
  skills: [{ id: 'a1-ir-a-inf', title: 'Pläne: ir a + Infinitiv', type: 'grammar' }],
  explain: [
    {
      title: 'ir a + Infinitiv',
      text: [
        'So spricht man über Pläne: `ir` + `a` + Infinitiv.',
        'Im Deutschen sagt man oft einfach das Präsens: „Morgen arbeite ich.“ Oder: „Ich werde arbeiten.“',
      ],
      pairs: [
        { de: 'Morgen arbeite ich. / Ich werde morgen arbeiten.', es: 'Mañana {voy a} trabajar.' },
        { de: 'Was machst du am Wochenende?', es: '¿Qué {vas a} hacer el fin de semana?' },
      ],
    },
    {
      title: 'Alle Formen',
      table: {
        head: ['Person', 'ir a + Infinitiv', 'Deutsch'],
        rows: [
          ['yo', 'voy a comer', 'ich werde essen'],
          ['tú', 'vas a comer', 'du wirst essen'],
          ['él / ella / usted', 'va a comer', 'er / sie wird essen'],
          ['nosotros / nosotras', 'vamos a comer', 'wir werden essen'],
          ['vosotros / vosotras', 'vais a comer', 'ihr werdet essen'],
          ['ellos / ellas / ustedes', 'van a comer', 'sie werden essen'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Zeitangaben für die Zukunft',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['mañana', 'morgen'],
          ['pasado mañana', 'übermorgen'],
          ['esta noche', 'heute Abend'],
          ['el fin de semana', 'am Wochenende'],
          ['la semana que viene', 'nächste Woche'],
          ['el año que viene', 'nächstes Jahr'],
          ['en el futuro', 'in Zukunft'],
        ],
        esCols: [0],
      },
      tip: 'Achtung: `mañana` heißt **morgen** – und `la mañana` der Morgen, Vormittag.',
    },
    {
      title: '¡Vamos a …! – Lass uns …!',
      examples: [
        { es: '¡Vamos a comer!', de: 'Lass uns essen!' },
        { es: '¡Vamos!', de: 'Los geht’s!' },
      ],
    },
    {
      title: 'Große Pläne',
      examples: [
        { es: 'Pablo y Lucía van a casarse.', de: 'Pablo und Lucía werden heiraten.' },
        { es: 'La boda va a ser en mayo.', de: 'Die Hochzeit wird im Mai sein.' },
        { es: 'Nos vamos a mudar a Valencia.', de: 'Wir werden nach Valencia umziehen.' },
        { es: '¿Tienes planes para el verano?', de: 'Hast du Pläne für den Sommer?' },
      ],
    },
  ],
  practice: ex(
    gap('Mañana ___ a trabajar.', ['voy', 'vas', 'van'], 0, 'Morgen werde ich arbeiten.'),
    gap('¿Qué ___ a hacer el sábado?', ['vas', 'vais', 'voy'], 0, 'Was machst du am Samstag?'),
    gap('Nosotros vamos ___ comer en casa.', ['a', 'de', 'en'], 0, 'Wir werden zu Hause essen.'),
    gap('El año que ___ voy a estudiar en Madrid.', ['viene', 'va', 'es'], 0, 'Nächstes Jahr werde ich in Madrid studieren.'),
    gap('Lucía y Pablo van a ___ en mayo.', ['casarse', 'boda', 'plan'], 0, 'Lucía und Pablo werden im Mai heiraten.'),
    gap('Pasado ___ tengo un examen.', ['mañana', 'semana', 'día'], 0, 'Übermorgen habe ich eine Prüfung.'),
    situation('Du fragst eine Freundin nach ihren Plänen fürs Wochenende.', ['¿Qué vas a hacer el fin de semana?', '¿Qué vas hacer el fin de semana?', '¿Qué va a hacer el fin de semana?'], 0),
    translate('Wir werden nach Valencia umziehen.', ['Nos vamos a mudar a Valencia.', 'Vamos a mudar a Valencia.', 'Nos vamos mudar a Valencia.'], 0),
    translate('Lass uns essen!', ['¡Vamos a comer!', '¡Voy a comer!', '¡Vamos comer!'], 0),
    compare(['Voy a llamar a mi madre.', 'Voy llamar a mi madre.'], 0, { why: '`ir` + `a` + Infinitiv.' }),
    err('Mañana voy a trabajo en casa.', 3, 'trabajar', 'Morgen werde ich zu Hause arbeiten.', 'Nach `ir a` steht der Infinitiv.'),
    order('¿Qué vas a hacer mañana?', 'Was machst du morgen?'),
    match('Wann?', [
      ['mañana', 'morgen'],
      ['pasado mañana', 'übermorgen'],
      ['el año que viene', 'nächstes Jahr'],
      ['esta noche', 'heute Abend'],
    ]),
    typeIn('Tippe die richtige Form von ir.', ['vamos'], { es: 'Nosotros ___ a viajar en agosto.', de: 'Wir werden im August reisen.' }),
    tf('la boda', true, { em: '💒' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Pablo y Lucía tienen muchos planes. En mayo van a casarse: la boda va a ser en Sevilla. Después van a mudarse a Valencia. Y el año que viene Lucía va a empezar un curso de alemán.',
        ],
      },
      [
        { q: 'Wo wird die Hochzeit sein?', opts: ['in Sevilla', 'in Valencia', 'in Madrid'], a: 0 },
        { q: 'Was macht Lucía nächstes Jahr?', opts: ['Sie beginnt einen Deutschkurs.', 'Sie zieht nach Sevilla.', 'Sie heiratet.'], a: 0 },
      ],
    ),
    gap('Esta noche ___ a ver una película.', ['vamos', 'vais', 'van'], 0, 'Heute Abend werden wir einen Film sehen.'),
  ),
  test: ex(
    meaning('Voy a viajar a Italia.', ['Ich werde nach Italien reisen.', 'Ich reise oft nach Italien.', 'Ich komme aus Italien.'], 0),
    gap('¿Vais a ___ a la fiesta?', ['venir', 'vienes', 'venís'], 0, 'Kommt ihr zur Party?'),
    translate('übermorgen', ['pasado mañana', 'mañana pasado', 'después mañana'], 0),
    compare(['Van a casarse.', 'Van casarse.'], 0),
    tf('Voy a cocinar esta noche.', true, { de: 'Heute Abend werde ich kochen.' }),
  ),
  summary: [
    '`ir a` + Infinitiv = Pläne, Zukunft: `Voy a trabajar.`',
    '`mañana` morgen · `pasado mañana` übermorgen · `el año que viene` nächstes Jahr',
    '`¡Vamos a …!` = Lass uns …!',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const adjektive1 = vocab({
  id: 'a1-k-adjektive-1',
  after: 'a1-poder',
  title: 'Adjektive (1)',
  about: 'häufige Adjektive für Dinge, Essen und Orte',
  words: [
    A('importante', 'wichtig', 'im-por-TAN-te', ['La familia es muy {importante}.', 'Die Familie ist sehr wichtig.']),
    A('interesante', 'interessant', 'in-te-re-SAN-te', ['El museo es muy {interesante}.', 'Das Museum ist sehr interessant.']),
    A('lento', 'langsam', 'LEN-to', ['El autobús es muy {lento}.', 'Der Bus ist sehr langsam.']),
    A('largo', 'lang', 'LAR-go', ['La película es muy {larga}.', 'Der Film ist sehr lang.']),
    A('caliente', 'heiß (Essen, Wasser)', 'ka-LJEN-te', ['La sopa está muy {caliente}.', 'Die Suppe ist sehr heiß.']),
    A('fuerte', 'stark', 'FWER-te', ['El café es muy {fuerte}.', 'Der Kaffee ist sehr stark.']),
    A('lleno', 'voll', 'JE-no', ['El autobús está {lleno}.', 'Der Bus ist voll.']),
    A('rico', 'lecker / reich', 'RRI-ko', ['¡La paella está muy {rica}!', 'Die Paella ist sehr lecker!']),
    A('dulce', 'süß', 'DUL-the', ['Los churros son muy {dulces}.', 'Die Churros sind sehr süß.']),
    A('típico', 'typisch', 'TI-pi-ko', ['La tortilla es un plato {típico}.', 'Die Tortilla ist ein typisches Gericht.']),
    A('famoso', 'berühmt', 'fa-MO-so', ['Esta plaza es muy {famosa}.', 'Dieser Platz ist sehr berühmt.']),
    A('seguro', 'sicher', 'se-GU-ro', ['¿Estás {seguro}?', 'Bist du sicher?'], { id: 'seguro-adj' }),
  ],
  notes: [
    {
      title: 'Falsche Freunde und Doppeldeutiges',
      text: [
        '`largo` heißt **lang** – nicht groß.',
        '`rico` heißt beim Essen **lecker** (`está rico`) und bei Menschen **reich** (`es rico`).',
        '`caliente` sagt man über Dinge (heißer Kaffee). Für das Wetter sagt man `hace calor`.',
      ],
    },
  ],
});

const adjektive2 = vocab({
  id: 'a1-k-adjektive-2',
  after: 'a1-tener-que',
  title: 'Adjektive (2)',
  about: 'noch mehr häufige Adjektive',
  words: [
    A('corto', 'kurz', 'KOR-to', ['El viaje es muy {corto}.', 'Die Reise ist sehr kurz.']),
    A('frío', 'kalt', 'FRI-o', ['El agua está muy {fría}.', 'Das Wasser ist sehr kalt.'], { id: 'frio-adj' }),
    A('vacío', 'leer', 'ba-THI-o', ['La nevera está {vacía}.', 'Der Kühlschrank ist leer.']),
    A('débil', 'schwach', 'DE-bil', ['Estoy {débil}: tengo gripe.', 'Ich bin schwach: Ich habe Grippe.']),
    A('pobre', 'arm', 'PO-bre', ['Es una familia {pobre}.', 'Das ist eine arme Familie.']),
    A('especial', 'besonders', 'es-pe-THJAL', ['Hoy es un día {especial}.', 'Heute ist ein besonderer Tag.']),
    A('diferente', 'anders / verschieden', 'di-fe-REN-te', ['Mi hermano es muy {diferente}.', 'Mein Bruder ist ganz anders.']),
    A('grave', 'schlimm / ernst', 'GRA-be', ['No es {grave}.', 'Das ist nicht schlimm.']),
    A('peligroso', 'gefährlich', 'pe-li-GRO-so', ['Esta calle es {peligrosa}.', 'Diese Straße ist gefährlich.']),
    A('raro', 'seltsam / selten', 'RRA-ro', ['¡Qué {raro}!', 'Wie seltsam!']),
    A('posible', 'möglich', 'po-SI-ble', ['¿Es {posible} pagar con tarjeta?', 'Ist es möglich, mit Karte zu bezahlen?']),
    A('último', 'letzter', 'UL-ti-mo', ['Es el {último} autobús.', 'Das ist der letzte Bus.']),
  ],
});

const verben3 = vocab({
  id: 'a1-k-verben-3',
  after: 'a1-ir-a-inf',
  title: 'Nützliche Verben',
  about: 'Verben für Alltag, Arbeit und Feste',
  words: [
    V('olvidar', 'olvido', 'olvida', 'vergessen', 'ol-bi-DAR', ['Siempre {olvido} las llaves.', 'Ich vergesse immer die Schlüssel.']),
    V('terminar', 'termino', 'termina', 'beenden / enden', 'ter-mi-NAR', ['La clase {termina} a las dos.', 'Der Unterricht endet um zwei.']),
    V('cambiar', 'cambio', 'cambia', 'wechseln / ändern / umtauschen', 'kam-BJAR', ['Quería {cambiar} esta camisa.', 'Ich möchte dieses Hemd umtauschen.']),
    V('usar', 'uso', 'usa', 'benutzen', 'u-SAR', ['¿{Usas} mucho el ordenador?', 'Benutzt du den Computer viel?']),
    V('dejar', 'dejo', 'deja', 'lassen / hinterlassen', 'de-CHAR', ['{Dejo} la maleta en el hotel.', 'Ich lasse den Koffer im Hotel.']),
    V('ganar', 'gano', 'gana', 'verdienen / gewinnen', 'ga-NAR', ['Mi hermana {gana} mucho dinero.', 'Meine Schwester verdient viel Geld.']),
    V('enseñar', 'enseño', 'enseña', 'zeigen / unterrichten', 'en-se-NJAR', ['Te {enseño} mi piso.', 'Ich zeige dir meine Wohnung.']),
    V('explicar', 'explico', 'explica', 'erklären', 'eks-pli-KAR', ['La profesora {explica} la palabra.', 'Die Lehrerin erklärt das Wort.']),
    V('preguntar', 'pregunto', 'pregunta', 'fragen', 'pre-gun-TAR', ['¿Puedo {preguntar} algo?', 'Darf ich etwas fragen?']),
    V('invitar', 'invito', 'invita', 'einladen', 'in-bi-TAR', ['Te {invito} a un café.', 'Ich lade dich auf einen Kaffee ein.']),
    V('celebrar', 'celebro', 'celebra', 'feiern', 'the-le-BRAR', ['Vamos a {celebrar} mi cumpleaños.', 'Wir werden meinen Geburtstag feiern.'], { em: '🎊' }),
    V('decir', 'digo', 'dice', 'sagen', 'de-THIR', ['¿Qué {dice} Pablo?', 'Was sagt Pablo?']),
  ],
  notes: [
    {
      title: 'decir – unregelmäßig',
      text: ['`decir` hat eine besondere yo-Form und e → i: `digo`, `dices`, `dice`, `decimos`, `decís`, `dicen`.'],
      examples: [{ es: '¿Cómo se dice en español?', de: 'Wie sagt man das auf Spanisch?' }],
    },
  ],
});

export const A1_CH12: ChapterDef = {
  id: 'a1-12',
  title: 'Pläne und Wünsche',
  description: 'Können, dürfen, wollen und müssen – und Pläne mit `ir a` + Infinitiv.',
  topics: [
    { id: 'a1-12-1', title: 'Können und wollen', lessons: [poder, querer] },
    { id: 'a1-12-2', title: 'Müssen und Pläne', lessons: [tenerQue, irAInf] },
  ],
};

export const A1_CH12_VOCAB: Lesson[] = [adjektive1, adjektive2, verben3];
