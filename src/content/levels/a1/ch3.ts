// A1 – Kapitel 3: Fragen und Verneinung (Fragewörter, Ja/Nein-Fragen, no, doppelte Verneinung).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, pick, read, situation, tf, translate, typeIn, adv } from '../../helpers';
import { A, D, N, O, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const preguntas = lesson({
  id: 'a1-preguntas',
  title: '¿Qué, quién, dónde …? – Fragewörter',
  goal: 'Du stellst Fragen mit `qué`, `quién`, `dónde`, `cuándo`, `cómo`, `cuánto`, `cuál` und `por qué`.',
  intro: [
    'Ein paar Fragewörter kennst du schon: `qué`, `dónde`, `cómo`, `cuántos`.',
    'In dieser Lektion kommen die übrigen dazu – und du lernst, wie man damit Fragen baut.',
  ],
  words: [
    other('quien', 'quién', 'wer', { aus: 'KJEN', forms: ['quiénes'] }),
    other('cuando', 'cuándo', 'wann', { aus: 'KWAN-do' }),
    other('por-que', 'por qué', 'warum', { aus: 'por KE', em: '🤔' }),
    other('porque', 'porque', 'weil', { aus: 'POR-ke' }),
    other('cual', 'cuál', 'welcher / welche / welches', { aus: 'KWAL', forms: ['cuáles'] }),
    other('cuanto', 'cuánto', 'wie viel', { aus: 'KWAN-to', forms: ['cuánta', 'cuántas'] }),
  ],
  reuse: ['que', 'donde', 'como', 'cuantos'],
  skills: [{ id: 'a1-preguntas', title: 'Fragen mit Fragewörtern', type: 'grammar' }],
  explain: [
    {
      title: 'Die Fragewörter',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['qué', 'was'],
          ['quién / quiénes', 'wer'],
          ['dónde', 'wo'],
          ['cuándo', 'wann'],
          ['cómo', 'wie'],
          ['cuánto / cuánta', 'wie viel'],
          ['cuántos / cuántas', 'wie viele'],
          ['cuál / cuáles', 'welcher, welche, welches'],
          ['por qué', 'warum'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'Immer mit Akzent',
      text: ['Fragewörter tragen im Spanischen immer einen Akzent. Ohne Akzent sind es andere Wörter: `que` (dass), `porque` (weil).'],
      pairs: [
        { de: 'Warum lernst du Spanisch?', es: '¿{Por qué} estudias español?' },
        { de: 'Weil ich in Spanien wohne.', es: '{Porque} vivo en España.' },
      ],
      tip: '`por qué` = warum: zwei Wörter, mit Akzent. `porque` = weil: ein Wort, ohne Akzent.',
    },
    {
      title: 'Die Wortstellung',
      text: ['Zuerst das Fragewort, dann das Verb. Das Subjekt steht meist **hinter** dem Verb – wie im Deutschen.'],
      examples: [
        { es: '¿Dónde vive Ana?', de: 'Wo wohnt Ana?' },
        { es: '¿Qué estudias?', de: 'Was studierst du?' },
        { es: '¿Cuándo trabaja Pablo?', de: 'Wann arbeitet Pablo?' },
        { es: '¿Quiénes son?', de: 'Wer sind sie?' },
      ],
    },
    {
      title: 'cuánto passt sich an',
      text: ['`cuánto` richtet sich nach dem Nomen: männlich oder weiblich, Einzahl oder Mehrzahl.'],
      examples: [
        { es: '¿Cuánto pan?', de: 'Wie viel Brot?' },
        { es: '¿Cuánta leche?', de: 'Wie viel Milch?' },
        { es: '¿Cuántos libros?', de: 'Wie viele Bücher?' },
        { es: '¿Cuántas hermanas tienes?', de: 'Wie viele Schwestern hast du?' },
      ],
    },
    {
      title: '¿Qué? oder ¿Cuál?',
      text: [
        '`¿Qué es esto?` fragt nach einer Erklärung: **Was** ist das?',
        'Nach Namen, Nummern und Adressen fragt man mit `¿Cuál es …?` – auch wenn man im Deutschen „Wie ist …?“ sagt.',
      ],
      examples: [
        { es: '¿Cuál es el número de teléfono?', de: 'Wie ist die Telefonnummer?' },
        { es: '¿Cuál es la dirección?', de: 'Wie ist die Adresse?' },
      ],
    },
  ],
  practice: ex(
    gap('¿___ vives?', ['Dónde', 'Cuándo', 'Quién'], 0, 'Wo wohnst du?'),
    gap('¿___ es? – Es Pablo.', ['Quién', 'Dónde', 'Cuánto'], 0, 'Wer ist das? – Das ist Pablo.'),
    gap('¿___ trabajas? – Hoy.', ['Cuándo', 'Quién', 'Cuál'], 0, 'Wann arbeitest du? – Heute.'),
    gap('¿___ estudias español? – Porque vivo en Madrid.', ['Por qué', 'Porque', 'Qué'], 0, 'Warum lernst du Spanisch? – Weil ich in Madrid wohne.'),
    gap('Estudio español ___ vivo en España.', ['porque', 'por qué', 'qué'], 0, 'Ich lerne Spanisch, weil ich in Spanien wohne.'),
    gap('¿___ hermanas tienes?', ['Cuántas', 'Cuántos', 'Cuánto'], 0, 'Wie viele Schwestern hast du?'),
    gap('¿___ es la dirección?', ['Cuál', 'Qué', 'Quién'], 0, 'Wie ist die Adresse?'),
    situation('Du willst wissen, wer die Frau an der Tür ist.', ['¿Quién es?', '¿Dónde está?', '¿Cómo estás?'], 0),
    translate('Wann arbeitest du?', ['¿Cuándo trabajas?', '¿Dónde trabajas?', '¿Cuánto trabajas?'], 0),
    translate('Wie viel Brot brauchst du?', ['¿Cuánto pan necesitas?', '¿Cuántos pan necesitas?', '¿Cuánta pan necesitas?'], 0),
    compare(['¿Por qué estudias?', '¿Porque estudias?'], 0, { why: '**warum** = `por qué` (zwei Wörter, mit Akzent).' }),
    order('¿Dónde vive Ana?', 'Wo wohnt Ana?'),
    order('¿Qué estudias en Madrid?', 'Was studierst du in Madrid?'),
    match('Was ist die Antwort?', [
      ['¿Dónde vives?', { es: 'En Toledo.' }],
      ['¿Cuántos años tienes?', { es: 'Tengo 30 años.' }],
      ['¿Cómo te llamas?', { es: 'Me llamo Pablo.' }],
      ['¿Quién es?', { es: 'Es Lucía.' }],
    ]),
    err('¿Que estudias?', 0, 'Qué', 'Was lernst du?', 'Als Fragewort mit Akzent: `qué`.'),
    typeIn('Tippe das Fragewort – mit Akzent.', ['cuándo'], { es: '¿___ trabajas? – Hoy no, mañana.', de: 'Wann arbeitest du? – Heute nicht, morgen.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Ana', es: '¿Quién es?' },
          { who: 'Pablo', es: 'Es Julia, una amiga de Berlín.' },
          { who: 'Ana', es: '¿Y por qué está en Madrid?' },
          { who: 'Pablo', es: 'Porque estudia español aquí.' },
        ],
      },
      [
        { q: 'Woher kommt Julia?', opts: ['aus Berlin', 'aus Madrid', 'aus Wien'], a: 0 },
        { q: 'Warum ist Julia in Madrid?', opts: ['Sie lernt dort Spanisch.', 'Sie arbeitet dort.', 'Sie hat dort Familie.'], a: 0 },
      ],
    ),
    gap('¿___ libros tienes?', ['Cuántos', 'Cuántas', 'Cuánto'], 0, 'Wie viele Bücher hast du?'),
  ),
  test: ex(
    meaning('¿Por qué?', ['Warum?', 'Weil.', 'Wer?'], 0),
    gap('¿___ es el número de teléfono?', ['Cuál', 'Qué', 'Cuánto'], 0, 'Wie ist die Telefonnummer?'),
    translate('Wer ist das?', ['¿Quién es?', '¿Qué es?', '¿Cómo es?'], 0),
    compare(['¿Cuánta leche necesitas?', '¿Cuánto leche necesitas?'], 0, { why: '`la leche` ist weiblich → `cuánta`.' }),
    tf('Porque vivo en España.', true, { de: 'Weil ich in Spanien wohne.' }),
  ),
  summary: [
    '`qué` was · `quién` wer · `dónde` wo · `cuándo` wann · `cómo` wie · `cuánto` wie viel · `cuál` welcher · `por qué` warum',
    'Fragewörter immer mit Akzent. `porque` (weil) ohne.',
    'Wortstellung: Fragewort + Verb + Subjekt: `¿Dónde vive Ana?`',
  ],
});

// ---------------------------------------------------------------------------
const siNo = lesson({
  id: 'a1-si-no',
  title: '¿Hablas español? – Ja/Nein-Fragen',
  goal: 'Du stellst Ja/Nein-Fragen und antwortest darauf: `¿Hablas español? – Sí, claro.`',
  intro: [
    'Fragen ohne Fragewort sind im Spanischen ganz einfach: Oft ändert sich nur die Satzmelodie.',
    'Dazu lernst du typische kurze Antworten.',
  ],
  words: [
    noun('verdad', 'la', 'verdad', 'Wahrheit', { aus: 'ber-DAD', note: 'Am Satzende: `¿verdad?` = oder? / nicht wahr?' }),
    adv('quizas', 'quizás', 'vielleicht', { aus: 'ki-THAS' }),
    other('por-supuesto', 'por supuesto', 'selbstverständlich', { aus: 'por su-PWES-to' }),
    adj('exacto', 'exacto', 'genau / exakt', { aus: 'ek-SAK-to', em: '🎯' }),
    adv('entonces', 'entonces', 'dann / also', { aus: 'en-TON-thes' }),
  ],
  reuse: ['si', 'no', 'claro', 'vale'],
  skills: [{ id: 'a1-si-no', title: 'Ja/Nein-Fragen und kurze Antworten', type: 'grammar' }],
  explain: [
    {
      title: 'Gleiche Wörter – andere Satzmelodie',
      text: [
        'Im Deutschen stellst du für eine Frage das Verb nach vorne: Du sprichst … → **Sprichst du …?**',
        'Im Spanischen bleibt die Reihenfolge oft gleich. Nur die Stimme geht am Ende nach oben – und man schreibt ¿…?',
      ],
      pairs: [
        { de: 'Du sprichst Spanisch.', es: 'Hablas español.' },
        { de: 'Sprichst du Spanisch?', es: '¿Hablas español?' },
      ],
    },
    {
      title: 'Mit Subjekt: zwei Möglichkeiten',
      text: ['Wenn ein Name oder ein Nomen dabei ist, kann es vor oder hinter dem Verb stehen. Beides ist richtig.'],
      examples: [
        { es: '¿Ana es de Madrid?', de: 'Ist Ana aus Madrid?' },
        { es: '¿Es Ana de Madrid?', de: 'Ist Ana aus Madrid?' },
        { es: '¿Trabaja Pablo hoy?', de: 'Arbeitet Pablo heute?' },
      ],
    },
    {
      title: '¿ steht dort, wo die Frage beginnt',
      text: ['Das ¿ steht am Anfang der Frage – nicht immer am Anfang des Satzes.'],
      examples: [
        { es: 'Y tú, ¿de dónde eres?', de: 'Und du, woher kommst du?' },
        { es: 'Lucía, ¿tienes hambre?', de: 'Lucía, hast du Hunger?' },
      ],
    },
    {
      title: 'Kurze Antworten',
      examples: [
        { es: '¿Eres alemán? – Sí, soy alemán.', de: 'Bist du Deutscher? – Ja, ich bin Deutscher.' },
        { es: '¿Hablas inglés? – ¡Por supuesto!', de: 'Sprichst du Englisch? – Selbstverständlich!' },
        { es: '¿Tienes tiempo hoy? – Quizás.', de: 'Hast du heute Zeit? – Vielleicht.' },
        { es: 'Entonces eres de Austria. – ¡Exacto!', de: 'Dann bist du aus Österreich. – Genau!' },
      ],
    },
    {
      title: '¿verdad? und ¿no?',
      text: [
        'Am Satzende fragst du nach Bestätigung: `Eres de Berlín, ¿verdad?` (…, oder? / …, nicht wahr?)',
        'Auch `¿no?` ist sehr häufig: `Hablas inglés, ¿no?`',
      ],
    },
  ],
  practice: ex(
    gap('Eres de Berlín, ¿___?', ['verdad', 'qué', 'dónde'], 0, 'Du bist aus Berlin, oder?'),
    situation('Du willst wissen, ob Ana heute arbeitet.', ['¿Trabaja Ana hoy?', '¿Dónde trabaja Ana?', 'Ana trabaja hoy.'], 0),
    situation('Jemand fragt: „¿Hablas inglés?“ Du sagst: „Selbstverständlich!“', ['¡Por supuesto!', 'Quizás.', 'Regular.'], 0),
    pick('Welcher Satz ist eine Frage?', ['¿Vives en Madrid?', 'Vives en Madrid.'], 0),
    compare(['¿Hablas español?', 'Hablas español?'], 0, { why: 'Spanische Fragen haben am Anfang ein ¿.' }),
    translate('Wohnst du in Madrid?', ['¿Vives en Madrid?', '¿Dónde vives en Madrid?', 'Vives en Madrid.'], 0),
    translate('Du bist Deutscher, oder?', ['Eres alemán, ¿verdad?', 'Eres alemán, ¿dónde?', '¿Qué eres alemán?'], 0),
    meaning('Quizás.', ['Vielleicht.', 'Natürlich.', 'Genau.'], 0),
    meaning('¡Exacto!', ['Genau!', 'Vielleicht!', 'Schade!'], 0),
    order('¿Es Ana de Madrid?', 'Ist Ana aus Madrid?'),
    order('¿Habla usted inglés?', 'Sprechen Sie Englisch?'),
    match('Was passt?', [
      ['¿verdad?', 'oder? / nicht wahr?'],
      ['quizás', 'vielleicht'],
      ['por supuesto', 'selbstverständlich'],
      ['entonces', 'dann / also'],
    ]),
    tf('¿Eres de Madrid?', true, { de: 'Bist du aus Madrid?' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Lucía', es: 'Eres alemana, ¿verdad?' },
          { who: 'Julia', es: 'Sí, de Hamburgo.' },
          { who: 'Lucía', es: '¿Y hablas inglés?' },
          { who: 'Julia', es: '¡Por supuesto! Y un poco de francés.' },
          { who: 'Lucía', es: 'Entonces hablas cuatro idiomas: alemán, español, inglés y francés.' },
          { who: 'Julia', es: '¡Exacto!' },
        ],
      },
      [
        { q: 'Woher kommt Julia?', opts: ['aus Hamburg', 'aus Berlin', 'aus Madrid'], a: 0 },
        { q: 'Wie viele Sprachen spricht Julia?', opts: ['vier', 'zwei', 'drei'], a: 0 },
      ],
    ),
    gap('– ¿Tienes tiempo hoy? – ___.', ['Quizás', 'Exacto', 'Verdad'], 0, '– Hast du heute Zeit? – Vielleicht.'),
  ),
  test: ex(
    meaning('Hablas inglés, ¿no?', ['Du sprichst Englisch, oder?', 'Du sprichst kein Englisch.', 'Sprichst du kein Englisch?'], 0),
    translate('Bist du müde?', ['¿Estás cansado?', 'Estás cansado.', '¿Dónde estás?'], 0),
    pick('Welche Antwort heißt „Selbstverständlich!“?', ['¡Por supuesto!', '¡Quizás!', '¡Entonces!'], 0),
    compare(['¿Trabaja Pablo hoy?', 'Trabaja Pablo hoy?'], 0),
    tf('Entonces vivís en Madrid.', true, { de: 'Dann wohnt ihr in Madrid.' }),
  ),
  summary: [
    'Ja/Nein-Frage: gleiche Wörter, ¿…? und Stimme nach oben: `¿Hablas español?`',
    'Das Subjekt kann vor oder hinter dem Verb stehen: `¿Trabaja Pablo hoy?`',
    '`…, ¿verdad?` / `…, ¿no?` = …, oder?',
    '`quizás` vielleicht · `por supuesto` selbstverständlich · `exacto` genau · `entonces` dann, also',
  ],
});

// ---------------------------------------------------------------------------
const no = lesson({
  id: 'a1-no',
  title: 'No hablo francés – Verneinung',
  goal: 'Du verneinst Sätze mit `no` und sagst „kein“, „auch nicht“ und „noch nicht“.',
  intro: [
    'Verneinen ist im Spanischen leicht: Ein kleines `no` vor dem Verb reicht.',
    'Für **nicht** und **kein** benutzt man dasselbe Wort.',
  ],
  words: [
    adv('tampoco', 'tampoco', 'auch nicht', { aus: 'tam-PO-ko' }),
    adv('todavia', 'todavía', 'noch', { aus: 'to-da-BI-a' }),
    adv('ya', 'ya', 'schon / jetzt', { aus: 'JA' }),
    noun('dinero', 'el', 'dinero', 'Geld', { aus: 'di-NE-ro', pl: '-' }),
    noun('carne', 'la', 'carne', 'Fleisch', { aus: 'KAR-ne', em: '🥩' }),
    adj('vegetariano', 'vegetariano', 'vegetarisch / Vegetarier', { aus: 'be-che-ta-RJA-no', em: '🌱' }),
  ],
  reuse: ['no', 'tambien', 'coche', 'tiempo'],
  skills: [{ id: 'a1-no', title: 'Verneinung mit no', type: 'grammar' }],
  explain: [
    {
      title: 'no steht vor dem Verb',
      text: ['Im Deutschen steht **nicht** oft weit hinten im Satz. Im Spanischen steht `no` immer direkt **vor dem Verb**.'],
      pairs: [
        { de: 'Ich spreche kein Französisch.', es: '{No} hablo francés.' },
        { de: 'Ana arbeitet heute nicht.', es: 'Ana {no} trabaja hoy.' },
        { de: 'Wir sind nicht müde.', es: '{No} estamos cansados.' },
      ],
    },
    {
      title: 'No, no …',
      text: ['In der Antwort hörst du oft zweimal `no`. Das erste heißt **Nein**, das zweite **nicht**.'],
      examples: [{ es: '¿Eres española? – No, no soy española.', de: 'Bist du Spanierin? – Nein, ich bin keine Spanierin.' }],
    },
    {
      title: '„kein“ = no + Verb',
      text: ['Für **kein** gibt es kein eigenes Wort. Man sagt `no` vor dem Verb – meist ohne Artikel beim Nomen:'],
      examples: [
        { es: 'No tengo coche.', de: 'Ich habe kein Auto.' },
        { es: 'No tenemos dinero.', de: 'Wir haben kein Geld.' },
        { es: 'No como carne. Soy vegetariana.', de: 'Ich esse kein Fleisch. Ich bin Vegetarierin.' },
      ],
    },
    {
      title: 'también – tampoco',
      text: ['Auf einen bejahten Satz antwortest du mit `también` (auch), auf einen verneinten mit `tampoco` (auch nicht).'],
      examples: [
        { es: '– Tengo hambre. – Yo también.', de: '– Ich habe Hunger. – Ich auch.' },
        { es: '– No como carne. – Yo tampoco.', de: '– Ich esse kein Fleisch. – Ich auch nicht.' },
      ],
    },
    {
      title: 'ya und todavía',
      examples: [
        { es: '¿Ya trabajas? – No, todavía estudio.', de: 'Arbeitest du schon? – Nein, ich studiere noch.' },
        { es: 'Todavía no.', de: 'Noch nicht.' },
        { es: 'Ya no.', de: 'Nicht mehr.' },
      ],
    },
  ],
  practice: ex(
    gap('___ hablo francés.', ['No', 'Sí', 'Ya'], 0, 'Ich spreche kein Französisch.'),
    gap('Ana ___ trabaja hoy.', ['no', 'sí', 'tampoco'], 0, 'Ana arbeitet heute nicht.'),
    gap('– No como carne. – Yo ___.', ['tampoco', 'también', 'no'], 0, '– Ich esse kein Fleisch. – Ich auch nicht.'),
    gap('– Tengo hambre. – Yo ___.', ['también', 'tampoco', 'ya'], 0, '– Ich habe Hunger. – Ich auch.'),
    gap('¿Ya trabajas? – No, ___ estudio.', ['todavía', 'tampoco', 'ya'], 0, 'Arbeitest du schon? – Nein, ich studiere noch.'),
    gap('No tengo ___.', ['dinero', 'vegetariano', 'tampoco'], 0, 'Ich habe kein Geld.'),
    situation('Du bist Vegetarierin. Was sagst du?', ['No como carne.', 'Como carne.', 'No como pan.'], 0),
    translate('Ich habe kein Auto.', ['No tengo coche.', 'Tengo no coche.', 'Yo no coche.'], 0),
    translate('Wir sind nicht müde.', ['No estamos cansados.', 'Estamos no cansados.', 'No somos cansados.'], 0),
    compare(['No, no soy española.', 'No, soy no española.'], 0, { why: '`no` steht vor dem Verb.' }),
    order('No tenemos dinero.', 'Wir haben kein Geld.'),
    order('Ana no come carne.', 'Ana isst kein Fleisch.'),
    meaning('Todavía no.', ['Noch nicht.', 'Nicht mehr.', 'Auch nicht.'], 0),
    match('Was passt?', [
      ['también', 'auch'],
      ['tampoco', 'auch nicht'],
      ['todavía', 'noch'],
      ['ya', 'schon'],
    ]),
    tf('Soy vegetariano.', true, { de: 'Ich bin Vegetarier.' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Me llamo Marta. Soy vegetariana: no como carne y no como pescado. Pablo, un amigo, tampoco come carne. Todavía estudiamos y no tenemos mucho dinero.',
        ],
      },
      [
        { q: 'Was isst Marta nicht?', opts: ['Fleisch und Fisch', 'Brot und Käse', 'Obst'], a: 0 },
        { q: 'Was stimmt?', opts: ['Marta und Pablo studieren noch.', 'Marta und Pablo arbeiten schon.', 'Marta und Pablo haben viel Geld.'], a: 0 },
      ],
    ),
    gap('¿Tienes hijos? – No, no ___ hijos.', ['tengo', 'tienes', 'tiene'], 0, 'Hast du Kinder? – Nein, ich habe keine Kinder.'),
  ),
  test: ex(
    meaning('No hablo inglés.', ['Ich spreche kein Englisch.', 'Ich spreche Englisch.', 'Sprichst du Englisch?'], 0),
    translate('Ich auch nicht.', ['Yo tampoco.', 'Yo también.', 'Yo no también.'], 0),
    gap('¿Eres de Madrid? – No, ___ soy de Madrid.', ['no', 'sí', 'ya'], 0, 'Bist du aus Madrid? – Nein, ich bin nicht aus Madrid.'),
    compare(['No tenemos tiempo.', 'Tenemos no tiempo.'], 0),
    tf('Ya no trabajo.', true, { de: 'Ich arbeite nicht mehr.' }),
  ),
  summary: [
    '`no` steht direkt vor dem Verb: `No hablo francés.`',
    '**kein** = `no` + Verb: `No tengo coche.`',
    '`también` (auch) – `tampoco` (auch nicht)',
    '`ya` schon · `todavía` noch · `todavía no` noch nicht · `ya no` nicht mehr',
  ],
});

// ---------------------------------------------------------------------------
const nada = lesson({
  id: 'a1-nada',
  title: 'No … nada, nadie, nunca – doppelte Verneinung',
  goal: 'Du sagst „nichts“, „niemand“ und „nie“ – mit zwei Verneinungen: `No como nada.`',
  intro: [
    'Im Deutschen sagt man: **Ich esse nichts.** Eine Verneinung reicht.',
    'Im Spanischen braucht man hier oft zwei: `No como nada.` Wörtlich: „Ich esse nicht nichts.“ Das ist richtig – und ganz normal!',
  ],
  words: [
    other('nada', 'nada', 'nichts', { aus: 'NA-da' }),
    other('nadie', 'nadie', 'niemand', { aus: 'NA-dje' }),
    adv('nunca', 'nunca', 'nie', { aus: 'NUN-ka' }),
    other('algo', 'algo', 'etwas', { aus: 'AL-go' }),
    other('alguien', 'alguien', 'jemand', { aus: 'AL-gjen' }),
  ],
  reuse: ['no', 'de-nada', 'necesitar'],
  skills: [{ id: 'a1-nada', title: 'Doppelte Verneinung: no … nada / nadie / nunca', type: 'grammar' }],
  explain: [
    {
      title: 'Im Deutschen ein Nein – im Spanischen zwei',
      text: [
        'Mit `nada` (nichts), `nadie` (niemand) und `nunca` (nie) steht zusätzlich `no` vor dem Verb.',
        'Im Deutschen wäre das falsch – im Spanischen ist es die Regel.',
      ],
      pairs: [
        { de: 'Ich esse nichts.', es: '{No} como {nada}.' },
        { de: 'Ich trinke nie Kaffee.', es: '{No} bebo café {nunca}.' },
        { de: 'Hier arbeitet niemand.', es: 'Aquí {no} trabaja {nadie}.' },
      ],
    },
    {
      title: 'Oder: das Wort nach vorne',
      text: ['Steht `nunca` oder `nadie` **vor** dem Verb, fällt `no` weg:'],
      examples: [
        { es: 'Nunca bebo café.', de: 'Ich trinke nie Kaffee.' },
        { es: 'Nadie trabaja hoy.', de: 'Heute arbeitet niemand.' },
      ],
    },
    {
      title: 'algo – nada, alguien – nadie',
      table: {
        head: ['Frage / bejaht', 'verneint', 'Deutsch'],
        rows: [
          ['algo', 'nada', 'etwas – nichts'],
          ['alguien', 'nadie', 'jemand – niemand'],
        ],
        esCols: [0, 1],
      },
      examples: [
        { es: '¿Necesitas algo? – No, no necesito nada.', de: 'Brauchst du etwas? – Nein, ich brauche nichts.' },
        { es: '¿Trabaja alguien hoy? – No, hoy no trabaja nadie.', de: 'Arbeitet heute jemand? – Nein, heute arbeitet niemand.' },
      ],
      warn: 'Typischer Fehler: `No necesito algo.` – Richtig: `No necesito nada.`',
    },
    {
      title: 'Jetzt verstehst du „de nada“',
      text: ['`De nada.` (Gern geschehen.) heißt wörtlich „für nichts“ – also: Das war doch nichts.'],
    },
  ],
  practice: ex(
    gap('No como ___.', ['nada', 'algo', 'nadie'], 0, 'Ich esse nichts.'),
    gap('Aquí no trabaja ___.', ['nadie', 'nada', 'alguien'], 0, 'Hier arbeitet niemand.'),
    gap('___ bebo café.', ['Nunca', 'Nada', 'Nadie'], 0, 'Ich trinke nie Kaffee.'),
    gap('¿Necesitas ___? – No, gracias.', ['algo', 'nada', 'nadie'], 0, 'Brauchst du etwas? – Nein, danke.'),
    gap('¿Estudia ___ alemán?', ['alguien', 'algo', 'nunca'], 0, 'Lernt jemand Deutsch?'),
    gap('No necesito ___.', ['nada', 'algo'], 0, 'Ich brauche nichts.', { ...FIX, why: 'Nach `no` steht `nada`, nicht `algo`.' }),
    translate('Niemand spricht Deutsch.', ['Nadie habla alemán.', 'Nadie no habla alemán.', 'No nadie habla alemán.'], 0),
    translate('Ich habe nichts.', ['No tengo nada.', 'Tengo nada.', 'No tengo algo.'], 0),
    compare(['No necesito nada.', 'No necesito algo.'], 0),
    compare(['Nunca como carne.', 'Nunca no como carne.'], 0, { why: 'Steht `nunca` vor dem Verb, fällt `no` weg.' }),
    order('No bebo nada.', 'Ich trinke nichts.'),
    err('No tengo algo.', 2, 'nada', 'Ich habe nichts.', 'Nach `no` → `nada`.'),
    match('Ordne zu.', [
      ['algo', 'etwas'],
      ['nada', 'nichts'],
      ['alguien', 'jemand'],
      ['nadie', 'niemand'],
    ]),
    tf('Nunca bebo vino.', true, { de: 'Ich trinke nie Wein.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Lucía', es: '¿Comes algo?' },
          { who: 'Pablo', es: 'No, gracias. No tengo hambre.' },
          { who: 'Lucía', es: '¿Y bebes algo? ¿Un café?' },
          { who: 'Pablo', es: 'Agua, por favor. Nunca bebo café.' },
        ],
      },
      [
        { q: 'Was isst Pablo?', opts: ['nichts', 'ein Brot', 'Fisch'], a: 0 },
        { q: 'Was trinkt Pablo?', opts: ['Wasser', 'Kaffee', 'nichts'], a: 0 },
      ],
    ),
    gap('– ¿Escucha alguien música? – No, ___.', ['nadie', 'nada', 'nunca'], 0, '– Hört jemand Musik? – Nein, niemand.'),
  ),
  test: ex(
    meaning('No necesito nada.', ['Ich brauche nichts.', 'Ich brauche etwas.', 'Niemand braucht etwas.'], 0),
    translate('Ich trinke nie Wein.', ['Nunca bebo vino.', 'Nunca no bebo vino.', 'Bebo nunca vino.'], 0),
    gap('Aquí no vive ___.', ['nadie', 'alguien', 'algo'], 0, 'Hier wohnt niemand.'),
    compare(['Nadie trabaja hoy.', 'Nadie no trabaja hoy.'], 0),
    tf('De nada.', true, { de: 'Gern geschehen.' }),
  ),
  summary: [
    '`no` + Verb + `nada / nadie / nunca`: `No como nada.`',
    'Steht `nadie` / `nunca` vorne, fällt `no` weg: `Nunca bebo café.`',
    '`algo` etwas – `nada` nichts · `alguien` jemand – `nadie` niemand',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const klein1 = vocab({
  id: 'a1-k-klein-1',
  after: 'a1-si-no',
  title: 'Kleine Wörter (1)',
  about: 'kleine Wörter, die in fast jedem Satz vorkommen',
  words: [
    O('con', 'mit', 'KON', ['Café {con} leche, por favor.', 'Milchkaffee, bitte.']),
    O('para', 'für', 'PA-ra', ['Es un libro {para} Ana.', 'Das ist ein Buch für Ana.']),
    D('ahora', 'jetzt', 'a-O-ra', ['¿Dónde estás {ahora}?', 'Wo bist du jetzt?']),
    D('después', 'danach / später', 'des-PWES', ['Ahora trabajo y {después} como.', 'Jetzt arbeite ich, und danach esse ich.']),
    A('otro', 'anderer / noch ein', 'O-tro', ['¿{Otro} café?', 'Noch einen Kaffee?']),
    D('solo', 'nur', 'SO-lo', ['Hablo {solo} un poco de español.', 'Ich spreche nur ein bisschen Spanisch.']),
    D('bastante', 'ziemlich', 'bas-TAN-te', ['El curso es {bastante} fácil.', 'Der Kurs ist ziemlich leicht.']),
    D('casi', 'fast', 'KA-si', ['El niño tiene {casi} diez años.', 'Das Kind ist fast zehn Jahre alt.']),
    D('juntos', 'zusammen', 'CHUN-tos', ['Estudiamos {juntos}.', 'Wir lernen zusammen.'], { forms: ['juntas'] }),
    N('la', 'cosa', 'Sache / Ding', 'KO-sa', ['Es una {cosa} muy bonita.', 'Das ist eine sehr schöne Sache.']),
    N('la', 'persona', 'Person / Mensch', 'per-SO-na', ['Ana es una {persona} muy buena.', 'Ana ist ein sehr guter Mensch.']),
    N('la', 'vez', 'Mal', 'BETH', ['Otra {vez}, por favor.', 'Noch einmal, bitte.']),
  ],
  notes: [
    {
      title: 'otro – ohne un',
      text: ['**noch ein / ein anderer** heißt `otro` oder `otra` – ohne `un` davor.'],
      examples: [
        { es: 'Otro café, por favor.', de: 'Noch einen Kaffee, bitte.' },
        { es: 'Otra vez.', de: 'Noch einmal.' },
      ],
      warn: 'Nicht: `un otro café`. Richtig: `otro café`.',
    },
  ],
});

const klein2 = vocab({
  id: 'a1-k-klein-2',
  after: 'a1-nada',
  title: 'Kleine Wörter (2)',
  about: 'noch mehr kleine Wörter für Mengen und Zeit',
  words: [
    O('sin', 'ohne', 'SIN', ['Café {sin} leche, por favor.', 'Kaffee ohne Milch, bitte.']),
    D('menos', 'weniger', 'ME-nos', ['Ahora trabajo {menos}.', 'Jetzt arbeite ich weniger.']),
    A('poco', 'wenig', 'PO-ko', ['Tengo {poco} dinero.', 'Ich habe wenig Geld.']),
    A('todo', 'ganz / alles', 'TO-do', ['Trabajo {todo} el día.', 'Ich arbeite den ganzen Tag.']),
    O('cada', 'jeder / jede / jedes', 'KA-da', ['{Cada} niño tiene un libro.', 'Jedes Kind hat ein Buch.']),
    O('desde', 'seit', 'DES-de', ['Vivo en España {desde} 2020.', 'Ich wohne seit 2020 in Spanien.']),
    D('así', 'so', 'a-SI', ['¿Se escribe {así}?', 'Schreibt man das so?']),
    D('demasiado', 'zu (sehr) / zu viel', 'de-ma-SJA-do', ['El café es {demasiado} caro.', 'Der Kaffee ist zu teuer.']),
    D('además', 'außerdem', 'a-de-MAS', ['Hablo inglés y {además} un poco de francés.', 'Ich spreche Englisch und außerdem ein bisschen Französisch.']),
    D('mejor', 'besser', 'me-CHOR', ['Hoy estoy {mejor}.', 'Heute geht es mir besser.']),
  ],
  notes: [
    {
      title: 'un poco oder poco?',
      text: ['`un poco` heißt **ein bisschen** und klingt eher positiv. `poco` heißt **wenig** und klingt eher negativ.'],
      examples: [
        { es: 'Hablo un poco de inglés.', de: 'Ich spreche ein bisschen Englisch.' },
        { es: 'Tengo poco dinero.', de: 'Ich habe wenig Geld.' },
      ],
    },
  ],
});

export const A1_CH3: ChapterDef = {
  id: 'a1-3',
  title: 'Fragen und Verneinung',
  description: 'Fragewörter, Ja/Nein-Fragen, `no` und die doppelte Verneinung.',
  topics: [
    { id: 'a1-3-1', title: 'Fragen', lessons: [preguntas, siNo] },
    { id: 'a1-3-2', title: 'Verneinung', lessons: [no, nada] },
  ],
};

export const A1_CH3_VOCAB: Lesson[] = [klein1, klein2];
