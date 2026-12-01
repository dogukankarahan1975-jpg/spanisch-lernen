// Einstieg – Leseregeln (1): früh und systematisch (Vokale, c/z/qu, g/j/gu, h/ll/y/ñ, r/rr/b/v).
// Spanisch schreibt man sehr regelmäßig; wer diese Regeln kennt, kann fast jedes Wort lesen.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { ex, noun, other, pick, spell, tf } from '../../helpers';

/** Antwortoptionen auf Deutsch (Aussprachehilfen wie [KA-sa] oder Erklärungen). */
const DE = { lang: 'de' as const };

// ---------------------------------------------------------------------------
const vokale = lesson({
  id: 'e-vokale',
  title: 'Vokale: kurz und klar',
  goal: 'Du lernst, wie man die fünf spanischen Vokale liest: immer kurz und klar.',
  intro: [
    'Das Spanische hat nur fünf Vokale: **a, e, i, o, u**. Und sie klingen immer gleich!',
    'Das macht das Lesen leicht. In dieser Lektion lernst du die wichtigsten Regeln.',
  ],
  words: [
    noun('casa', 'la', 'casa', 'Haus', { aus: 'KA-sa', em: '🏠', cat: 'ort' }),
    noun('mesa', 'la', 'mesa', 'Tisch', { aus: 'ME-sa', cat: 'moebel', note: 'Im Deutschen **der** Tisch, im Spanischen **la** mesa.' }),
    noun('oso', 'el', 'oso', 'Bär', { aus: 'O-so', em: '🐻', cat: 'tier' }),
    noun('isla', 'la', 'isla', 'Insel', { aus: 'IS-la', em: '🏝️', cat: 'natur' }),
    noun('idea', 'la', 'idea', 'Idee', { aus: 'i-DE-a', em: '💡', cat: 'ding' }),
    noun('libro', 'el', 'libro', 'Buch', { aus: 'LI-bro', em: '📖', cat: 'ding' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'e-vokale', title: 'Spanische Vokale lesen', type: 'letters' }],
  explain: [
    {
      title: 'Fünf Vokale – immer gleich',
      text: ['Die spanischen Vokale klingen immer gleich, egal wo sie stehen:'],
      letters: [
        { es: 'a', de: 'wie in „Mann“', ex: 'casa', exAus: 'KA-sa' },
        { es: 'e', de: 'wie in „Bett“', ex: 'mesa', exAus: 'ME-sa' },
        { es: 'i', de: 'wie in „Kino“, aber kurz', ex: 'isla', exAus: 'IS-la' },
        { es: 'o', de: 'wie in „Post“, aber kurz', ex: 'oso', exAus: 'O-so' },
        { es: 'u', de: 'wie in „Mut“, aber kurz', ex: 'música', exAus: 'MU-si-ka' },
      ],
      tip: 'Spanische Vokale zieht man nie lang wie in „Saal“ oder „See“. Sprich sie kurz und klar.',
    },
    {
      title: 'Jeder Vokal wird gesprochen',
      text: [
        'Zwei Vokale nebeneinander spricht man beide: `idea` [i-DE-a] = i – de – a.',
        'Auch das **e** am Wortende spricht man deutlich – nicht leise wie in „Tasse“.',
      ],
      examples: [
        { es: 'la idea', de: 'die Idee', aus: 'la i-DE-a' },
        { es: 'el chocolate', de: 'die Schokolade', aus: 'el tscho-ko-LA-te' },
      ],
    },
    {
      title: 'Lesen üben',
      text: ['Lies diese Wörter langsam. Die Silbe in Großbuchstaben wird betont:'],
      examples: [
        { es: 'la casa', de: 'das Haus', aus: 'la KA-sa' },
        { es: 'el libro', de: 'das Buch', aus: 'el LI-bro' },
        { es: 'la isla', de: 'die Insel', aus: 'la IS-la' },
      ],
      tip: 'Achte auf den Artikel: **das** Buch heißt `el libro`, **der** Tisch heißt `la mesa`. Das Geschlecht ist oft anders als im Deutschen.',
    },
  ],
  practice: ex(
    pick('Wie liest man `mesa`?', ['[ME-sa]', '[MEE-sa]', '[me-SA]'], 0, { ...DE, why: 'Das **e** ist kurz und klar, betont wird die erste Silbe.' }),
    pick('Wie liest man `idea`?', ['[i-DE-a]', '[I-de]', '[ai-DI-a]'], 0, DE),
    pick('Wie liest man `oso`?', ['[O-so]', '[U-su]', '[o-SO]'], 0, DE),
    pick('Wie viele Vokale hat das Spanische?', ['5', '8', '3'], 0, DE),
    pick('Wie spricht man das **e** am Ende von `chocolate`?', ['deutlich, wie in „Bett“', 'gar nicht', 'ganz leise, wie in „Tasse“'], 0, DE),
    pick('In welchem Wort hörst du drei Silben?', ['idea', 'casa', 'mesa'], 0, { why: '`idea` = i – de – a. Jeder Vokal wird gesprochen.' }),
    pick('Was liest du?', ['el libro', 'la mesa', 'el oso'], 0),
    pick('Welches Tier ist groß und braun?', ['el oso', 'el libro', 'la idea'], 0),
    tf('el libro', true, { em: '📖' }),
    tf('la isla', false, { em: '🏠' }, { why: '🏠 = `la casa`. `la isla` = 🏝️.' }),
    spell('casa', 'Haus', '🏠'),
  ),
  review: ex(
    pick('Wie liest man `sopa`?', ['[SO-pa]', '[so-PA]', '[SU-pa]'], 0, DE),
    pick('Welches Wort bedeutet „Haus“?', ['casa', 'mesa', 'isla'], 0),
    tf('la mesa', true, { de: 'der Tisch' }),
  ),
  test: ex(
    pick('Wie liest man `isla`?', ['[IS-la]', '[AIS-la]', '[is-LA]'], 0, DE),
    pick('Wie liest man `libro`?', ['[LI-bro]', '[LAI-bro]', '[li-BRO]'], 0, DE),
    pick('Wie klingen spanische Vokale?', ['kurz und klar', 'lang gezogen', 'oft stumm'], 0, DE),
    tf('el oso', true, { em: '🐻' }),
    pick('Was hast du im Kopf, bevor du etwas Neues machst?', ['la idea', 'la mesa', 'el oso'], 0),
  ),
  summary: [
    'Spanisch hat 5 Vokale: **a, e, i, o, u** – immer kurz und klar.',
    'Jeder Vokal wird gesprochen: `idea` [i-DE-a].',
    'Das **e** am Ende spricht man deutlich: `chocolate` [tscho-ko-LA-te].',
    'Neue Wörter: `la casa`, `la mesa`, `el oso`, `la isla`, `la idea`, `el libro`',
  ],
});

// ---------------------------------------------------------------------------
const cz = lesson({
  id: 'e-c-z',
  title: 'c, z und qu',
  goal: 'Du lernst, wann man **c** wie **k** und wann wie das englische **th** liest – und wie man **z** und **qu** liest.',
  intro: [
    'Jetzt wird es spannend: Das **c** hat im Spanischen zwei Aussprachen.',
    'In Spanien spricht man **z** und **c** vor e und i wie das englische „th“ in „think“. Das ist typisch für das Spanisch aus Spanien.',
  ],
  words: [
    noun('cine', 'el', 'cine', 'Kino', { aus: 'THI-ne', em: '🎬', cat: 'ort' }),
    noun('cena', 'la', 'cena', 'Abendessen', { aus: 'THE-na', cat: 'essen', note: 'In Spanien isst man spät zu Abend, oft erst um 21 oder 22 Uhr.' }),
    noun('zapato', 'el', 'zapato', 'Schuh', { aus: 'tha-PA-to', em: '👞', cat: 'kleidung' }),
    noun('zumo', 'el', 'zumo', 'Saft', { aus: 'THU-mo', em: '🧃', cat: 'trinken', note: 'In Spanien sagt man `zumo`. In Lateinamerika hört man dafür ein anderes Wort.' }),
    noun('queso', 'el', 'queso', 'Käse', { aus: 'KE-so', em: '🧀', cat: 'essen' }),
    noun('cocina', 'la', 'cocina', 'Küche', { aus: 'ko-THI-na', em: '🍳', cat: 'zimmer' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'e-c-z', title: 'c, z und qu lesen', type: 'letters' }],
  explain: [
    {
      title: 'Zwei Aussprachen für c',
      text: ['Wie man **c** spricht, hängt vom Buchstaben danach ab:'],
      letters: [
        { es: 'ca, co, cu', de: 'k', ex: 'café', exAus: 'ka-FE' },
        { es: 'ce, ci', de: 'th (wie englisch „think“)', ex: 'cine', exAus: 'THI-ne' },
        { es: 'z', de: 'th (wie englisch „think“)', ex: 'zapato', exAus: 'tha-PA-to' },
        { es: 'que, qui', de: 'k – das u spricht man nicht', ex: 'queso', exAus: 'KE-so' },
      ],
      tip: 'Für das **th** legst du die Zungenspitze leicht zwischen die Zähne und lässt Luft heraus – wie im englischen „think“.',
    },
    {
      title: 'In einem Wort: k und th',
      text: ['In `cocina` (Küche) kommt beides vor: **co** = ko, **ci** = thi → [ko-THI-na].'],
      examples: [
        { es: 'la cocina', de: 'die Küche', aus: 'la ko-THI-na' },
        { es: 'la cena', de: 'das Abendessen', aus: 'la THE-na' },
        { es: 'el zumo', de: 'der Saft', aus: 'el THU-mo' },
      ],
    },
    {
      title: 'Das stumme u in que und qui',
      text: [
        'Nach **q** steht immer ein **u**. Man spricht es aber nicht: `queso` [KE-so].',
        'Ein **k** schreibt man im Spanischen fast nie. Den k-Laut schreibt man vor a, o, u als **c** und vor e, i als **qu**.',
      ],
      warn: 'In Lateinamerika und auf den Kanaren spricht man **z** und **ce/ci** wie **s**. In dieser App lernst du die Aussprache aus Spanien: **th**.',
    },
  ],
  practice: ex(
    pick('Wie liest man `cine`?', ['[THI-ne]', '[TSI-ne]', '[KI-ne]'], 0, DE),
    pick('Wie liest man `queso`?', ['[KE-so]', '[KWE-so]', '[KWE-tho]'], 0, { ...DE, why: 'Das **u** nach **q** spricht man nicht.' }),
    pick('Wie liest man `zapato`?', ['[tha-PA-to]', '[tsa-PA-to]', '[sa-pa-TO]'], 0, DE),
    pick('Wie liest man `cocina`?', ['[ko-THI-na]', '[ko-KI-na]', '[tho-THI-na]'], 0, DE),
    pick('Wie klingt **c** vor **a, o, u**?', ['wie k', 'wie th', 'wie s'], 0, DE),
    pick('Wie klingt **c** vor **e** und **i**?', ['wie englisch „th“', 'wie k', 'wie z in „Zug“'], 0, DE),
    pick('In welchem Wort hörst du ein **k**?', ['café', 'cine', 'cena'], 0),
    pick('In welchem Wort hörst du ein **th**?', ['zumo', 'queso', 'café'], 0),
    pick('Was trinkst du zum Frühstück aus Orangen?', ['el zumo', 'el queso', 'el zapato'], 0),
    tf('el queso', true, { em: '🧀' }),
    tf('el zapato', false, { em: '🎬' }, { why: '🎬 = `el cine`. `el zapato` = 👞.' }),
  ),
  review: ex(
    pick('Wie liest man `limón`?', ['[li-MON]', '[LI-mon]', '[li-MOHN]'], 0, DE),
    pick('Wo kochst du?', ['la cocina', 'el cine', 'la isla'], 0),
    tf('la cena', true, { de: 'das Abendessen' }),
  ),
  test: ex(
    pick('Welches Wort spricht man mit **k**?', ['queso', 'cena', 'zumo'], 0),
    pick('Wie liest man `cena`?', ['[THE-na]', '[KE-na]', '[TSE-na]'], 0, DE),
    pick('Wo siehst du einen Film?', ['el cine', 'la cocina', 'la cena'], 0),
    tf('la cocina', true, { em: '🍳' }),
    pick('Welcher Buchstabe steht vor dem stummen **u** in `queso`?', ['q', 'c', 'z'], 0, DE),
  ),
  summary: [
    '**ca, co, cu** = k: `café`, `cocina`',
    '**ce, ci** = th: `cine` [THI-ne], `cena` [THE-na]',
    '**z** = th: `zapato` [tha-PA-to], `zumo` [THU-mo]',
    '**que, qui** = k, das u ist stumm: `queso` [KE-so]',
  ],
});

// ---------------------------------------------------------------------------
const gj = lesson({
  id: 'e-g-j',
  title: 'g, j und gu',
  goal: 'Du lernst, wann **g** wie im Deutschen klingt und wann wie **ch** in „Bach“ – und wie man **j** liest.',
  intro: [
    'Auch das **g** hat zwei Aussprachen. Und das **j** klingt ganz anders als im Deutschen.',
    'Nach dieser Lektion liest du Wörter wie `jamón` richtig.',
  ],
  words: [
    noun('gato', 'el', 'gato', 'Katze', { aus: 'GA-to', em: '🐈', cat: 'tier', note: 'Im Deutschen **die** Katze, im Spanischen **el** gato.' }),
    noun('guitarra', 'la', 'guitarra', 'Gitarre', { aus: 'gi-TA-rra', em: '🎸', cat: 'freizeit' }),
    noun('jamon', 'el', 'jamón', 'Schinken', {
      aus: 'cha-MON',
      em: '🍖',
      cat: 'essen',
      note: 'Der luftgetrocknete `jamón` aus Spanien ist berühmt.',
    }),
    noun('ajo', 'el', 'ajo', 'Knoblauch', { aus: 'A-cho', em: '🧄', cat: 'essen' }),
    noun('gente', 'la', 'gente', 'Leute', { aus: 'CHEN-te', em: '👥', cat: 'mensch', note: '`la gente` steht in der Einzahl, bedeutet aber **Leute**.' }),
    noun('jardin', 'el', 'jardín', 'Garten', { aus: 'char-DIN', em: '🌳', cat: 'ort' }),
  ],
  skills: [{ id: 'e-g-j', title: 'g, j und gu lesen', type: 'letters' }],
  explain: [
    {
      title: 'Zwei Aussprachen für g',
      text: ['Auch beim **g** kommt es auf den Buchstaben danach an:'],
      letters: [
        { es: 'ga, go, gu', de: 'g wie in „Gast“', ex: 'gato', exAus: 'GA-to' },
        { es: 'ge, gi', de: 'ch wie in „Bach“', ex: 'gente', exAus: 'CHEN-te' },
        { es: 'j', de: 'ch wie in „Bach“', ex: 'jamón', exAus: 'cha-MON' },
        { es: 'gue, gui', de: 'g – das u spricht man nicht', ex: 'guitarra', exAus: 'gi-TA-rra' },
      ],
      tip: 'Das spanische **j** ist ein kräftiges **ch** wie in „Bach“ oder „lachen“ – nie wie das deutsche **j** in „ja“.',
    },
    {
      title: 'Das j ist nie ein deutsches j',
      text: ['Deutsche lesen **j** gern wie in „ja“. Im Spanischen ist es aber immer ein **ch** wie in „Bach“:'],
      examples: [
        { es: 'el jamón', de: 'der Schinken', aus: 'el cha-MON' },
        { es: 'el ajo', de: 'der Knoblauch', aus: 'el A-cho' },
        { es: 'el jardín', de: 'der Garten', aus: 'el char-DIN' },
      ],
      warn: '`jamón` klingt nicht wie [ja-MON], sondern wie [cha-MON].',
    },
    {
      title: 'Das stumme u in gue und gui',
      text: [
        'Wenn man vor **e** oder **i** ein hartes **g** braucht, schreibt man **gu**. Das **u** hört man nicht: `guitarra` [gi-TA-rra].',
        'Das ist wie bei **que** und **qui** aus der letzten Lektion.',
      ],
    },
  ],
  practice: ex(
    pick('Wie liest man `jamón`?', ['[cha-MON]', '[ja-MON]', '[scha-MON]'], 0, DE),
    pick('Wie liest man `gente`?', ['[CHEN-te]', '[GEN-te]', '[JEN-te]'], 0, DE),
    pick('Wie liest man `guitarra`?', ['[gi-TA-rra]', '[gwi-TA-ra]', '[chi-TA-rra]'], 0, DE),
    pick('Wie liest man `gato`?', ['[GA-to]', '[CHA-to]', '[ga-TO]'], 0, DE),
    pick('Wie klingt das spanische **j**?', ['wie ch in „Bach“', 'wie j in „ja“', 'wie sch in „Schule“'], 0, DE),
    pick('Wie klingt **g** vor **e** und **i**?', ['wie ch in „Bach“', 'wie g in „Gast“', 'wie j in „ja“'], 0, DE),
    pick('In welchem Wort hörst du ein **ch** wie in „Bach“?', ['ajo', 'gato', 'guitarra'], 0),
    pick('Was spielt man mit sechs Saiten?', ['la guitarra', 'el gato', 'el ajo'], 0),
    pick('Wo wachsen Blumen hinter dem Haus?', ['el jardín', 'el cine', 'la mesa'], 0),
    tf('el gato', true, { em: '🐈' }),
    tf('el ajo', false, { em: '🍖' }, { why: '🍖 = `el jamón`. `el ajo` = 🧄.' }),
  ),
  review: ex(
    pick('Wie liest man `zumo`?', ['[THU-mo]', '[TSU-mo]', '[SU-mo]'], 0, DE),
    pick('Was isst man in Spanien gern als Vorspeise?', ['el jamón', 'el zapato', 'la guitarra'], 0),
    tf('la gente', true, { de: 'die Leute' }),
  ),
  test: ex(
    pick('Welches Wort spricht man mit **ch** wie in „Bach“?', ['gente', 'gato', 'guitarra'], 0),
    pick('Wie liest man `ajo`?', ['[A-cho]', '[A-jo]', '[A-go]'], 0, DE),
    pick('In `guitarra` spricht man das **u** …', ['nicht', 'wie in „Mut“', 'wie w'], 0, DE),
    tf('el jardín', true, { em: '🌳' }),
    pick('Was riecht stark und ist gut in der Küche?', ['el ajo', 'el gato', 'la gente'], 0),
  ),
  summary: [
    '**ga, go, gu** = g: `gato` [GA-to]',
    '**ge, gi** = ch wie in „Bach“: `gente` [CHEN-te]',
    '**j** = ch wie in „Bach“: `jamón` [cha-MON], `ajo` [A-cho]',
    '**gue, gui** = g, das u ist stumm: `guitarra` [gi-TA-rra]',
  ],
});

// ---------------------------------------------------------------------------
const hlln = lesson({
  id: 'e-h-ll-n',
  title: 'h, ll, y und ñ',
  goal: 'Du lernst: **h** ist stumm, **ll** und **y** klingen wie **j**, und **ñ** klingt wie **nj**.',
  intro: [
    'In dieser Lektion geht es um vier Buchstaben, die Deutschsprachige oft falsch lesen.',
    'Danach liest du sogar `España` richtig.',
  ],
  words: [
    noun('helado', 'el', 'helado', 'Eis (zum Essen)', { aus: 'e-LA-do', em: '🍦', cat: 'essen' }),
    noun('llave', 'la', 'llave', 'Schlüssel', { aus: 'JA-be', em: '🔑', cat: 'ding', note: 'Im Deutschen **der** Schlüssel, im Spanischen **la** llave.' }),
    noun('playa', 'la', 'playa', 'Strand', { aus: 'PLA-ja', em: '🏖️', cat: 'natur' }),
    noun('nino', 'el', 'niño', 'Kind / Junge', { aus: 'NI-njo', em: '👦', cat: 'mensch' }),
    noun('nina', 'la', 'niña', 'Mädchen', {
      aus: 'NI-nja',
      em: '👧',
      cat: 'mensch',
      note: 'Bei Menschen zeigt das Ende oft das Geschlecht: `el niño` (Junge), `la niña` (Mädchen).',
    }),
    noun('anyo', 'el', 'año', 'Jahr', { aus: 'A-njo', em: '📅', cat: 'zeit' }),
    other('espana', 'España', 'Spanien', { aus: 'es-PA-nja', em: '🇪🇸', cat: 'ort' }),
  ],
  skills: [{ id: 'e-h-ll-n', title: 'h, ll, y und ñ lesen', type: 'letters' }],
  explain: [
    {
      title: 'Das h ist stumm',
      text: ['Das **h** spricht man im Spanischen **nie**. Du kennst das schon: `hola` [O-la], `hotel` [o-TEL].'],
      examples: [{ es: 'el helado', de: 'das Eis', aus: 'el e-LA-do' }],
      tip: 'Achtung beim Schreiben: Das **h** hört man nicht, aber man schreibt es.',
    },
    {
      title: 'll und y klingen wie j',
      text: ['Das doppelte **l** ist ein eigener Laut. Man spricht es wie das deutsche **j** in „ja“. Das **y** vor einem Vokal klingt genauso:'],
      letters: [
        { es: 'll', de: 'j wie in „ja“', ex: 'llave', exAus: 'JA-be' },
        { es: 'y', de: 'j wie in „ja“ (vor einem Vokal)', ex: 'playa', exAus: 'PLA-ja' },
      ],
    },
    {
      title: 'ñ klingt wie nj',
      text: ['Das **ñ** spricht man wie **nj** – so wie in „Lasagne“ oder „Champagner“:'],
      letters: [{ es: 'ñ', de: 'nj wie in „Lasagne“', ex: 'niño', exAus: 'NI-njo' }],
      examples: [
        { es: 'la niña', de: 'das Mädchen', aus: 'la NI-nja' },
        { es: 'el año', de: 'das Jahr', aus: 'el A-njo' },
        { es: 'España', de: 'Spanien', aus: 'es-PA-nja' },
      ],
      warn: 'Das **ñ** ist ein eigener Buchstabe. Ohne die Welle wird daraus ein anderes Wort – schreib sie also immer mit.',
    },
  ],
  practice: ex(
    pick('Wie liest man `helado`?', ['[e-LA-do]', '[he-LA-do]', '[HE-la-do]'], 0, { ...DE, why: 'Das **h** spricht man nie.' }),
    pick('Wie liest man `llave`?', ['[JA-be]', '[LA-be]', '[LLA-we]'], 0, DE),
    pick('Wie liest man `playa`?', ['[PLA-ja]', '[PLAI-a]', '[pla-JA]'], 0, DE),
    pick('Wie liest man `niño`?', ['[NI-njo]', '[NI-no]', '[nin-JO]'], 0, DE),
    pick('Wie liest man `España`?', ['[es-PA-nja]', '[es-PA-na]', '[ES-pa-na]'], 0, DE),
    pick('Welchen Buchstaben hört man im Spanischen nie?', ['h', 'l', 'n'], 0, DE),
    pick('Wie klingt **ll**?', ['wie j in „ja“', 'wie l in „Ball“', 'wie ch in „Bach“'], 0, DE),
    pick('Was brauchst du für die Tür?', ['la llave', 'la playa', 'el helado'], 0),
    pick('Wo badet man im Meer?', ['la playa', 'la llave', 'el año'], 0),
    tf('la niña', true, { em: '👧' }),
    tf('el niño', false, { em: '👧' }, { why: '👧 = `la niña` (Mädchen). `el niño` = 👦.' }),
  ),
  review: ex(
    pick('Wie liest man `hotel`?', ['[o-TEL]', '[HO-tel]', '[ho-TEL]'], 0, DE),
    pick('Was isst man im Sommer kalt?', ['el helado', 'el ajo', 'la sopa'], 0),
    tf('el año', true, { de: 'das Jahr' }),
  ),
  test: ex(
    pick('Welches Wort spricht man mit **nj**?', ['año', 'llave', 'helado'], 0),
    pick('Welches Wort spricht man mit **j** wie in „ja“?', ['llave', 'jamón', 'gente'], 0, {
      why: '`llave` [JA-be]: **ll** = j. In `jamón` und `gente` hörst du ein **ch** wie in „Bach“.',
    }),
    pick('Wie schreibt man **Spanien** auf Spanisch?', ['`España`', '`Espana`', '`Hespaña`'], 0, DE),
    tf('la playa', true, { em: '🏖️' }),
    pick('Wie liest man `año`?', ['[A-njo]', '[A-no]', '[AN-jo]'], 0, DE),
  ),
  summary: [
    '**h** ist stumm: `helado` [e-LA-do]',
    '**ll** und **y** = j: `llave` [JA-be], `playa` [PLA-ja]',
    '**ñ** = nj: `niño` [NI-njo], `año` [A-njo], `España` [es-PA-nja]',
  ],
});

// ---------------------------------------------------------------------------
const rv = lesson({
  id: 'e-r-v',
  title: 'r, rr, b und v',
  goal: 'Du lernst, wie man das spanische **r** rollt und dass **b** und **v** gleich klingen.',
  intro: [
    'Das spanische **r** klingt anders als im Deutschen: Man rollt es vorn mit der Zungenspitze.',
    'Und es gibt eine gute Nachricht: **b** und **v** klingen gleich.',
  ],
  words: [
    noun('perro', 'el', 'perro', 'Hund', { aus: 'PE-rro', em: '🐕', cat: 'tier' }),
    noun('rosa', 'la', 'rosa', 'Rose', { aus: 'RRO-sa', em: '🌹', cat: 'natur' }),
    noun('rio', 'el', 'río', 'Fluss', { aus: 'RRI-o', em: '🏞️', cat: 'natur' }),
    noun('vino', 'el', 'vino', 'Wein', { aus: 'BI-no', em: '🍷', cat: 'trinken' }),
    noun('vaso', 'el', 'vaso', 'Glas (zum Trinken)', { aus: 'BA-so', em: '🥃', cat: 'ding' }),
    noun('barco', 'el', 'barco', 'Schiff', { aus: 'BAR-ko', em: '🚢', cat: 'verkehr' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'e-r-v', title: 'r, rr, b und v lesen', type: 'letters' }],
  explain: [
    {
      title: 'r und rr',
      text: ['Das spanische **r** rollt man vorn mit der Zungenspitze:'],
      letters: [
        { es: 'r', de: 'kurz gerollt – die Zunge tippt einmal', ex: 'barco', exAus: 'BAR-ko' },
        { es: 'rr', de: 'kräftig gerollt', ex: 'perro', exAus: 'PE-rro' },
        { es: 'r am Wortanfang', de: 'kräftig gerollt wie rr', ex: 'rosa', exAus: 'RRO-sa' },
      ],
      tip: 'Keine Sorge, wenn das Rollen am Anfang nicht klappt: Man versteht dich trotzdem. In der Aussprachehilfe steht **rr** für das kräftige r.',
    },
    {
      title: 'b und v klingen gleich',
      text: ['Im Spanischen klingen **b** und **v** gleich – wie ein weiches **b**:'],
      examples: [
        { es: 'el vino', de: 'der Wein', aus: 'el BI-no' },
        { es: 'el vaso', de: 'das Glas', aus: 'el BA-so' },
        { es: 'el barco', de: 'das Schiff', aus: 'el BAR-ko' },
      ],
      warn: 'Das spanische **v** ist nie ein deutsches **f** oder **w**: `vino` klingt wie [BI-no].',
    },
  ],
  practice: ex(
    pick('Wie liest man `vino`?', ['[BI-no]', '[WI-no]', '[FI-no]'], 0, DE),
    pick('Wie liest man `perro`?', ['[PE-rro]', '[pe-RRO]', '[PE-ro]'], 0, DE),
    pick('Wie liest man `rosa`?', ['[RRO-sa]', '[ro-SA]', '[RO-tha]'], 0, { ...DE, why: 'Am Wortanfang rollt man das **r** kräftig, wie **rr**.' }),
    pick('Wie liest man `vaso`?', ['[BA-so]', '[WA-so]', '[FA-so]'], 0, DE),
    pick('Wie klingen **b** und **v** im Spanischen?', ['gleich – wie ein weiches b', 'v wie f, b wie b', 'v wie w, b wie b'], 0, DE),
    pick('In welchem Wort rollt man das **r** kräftig?', ['perro', 'barco', 'libro'], 0),
    pick('Was trinkt man zum Essen aus einem Glas?', ['el vino', 'el río', 'el barco'], 0),
    pick('Welches Tier bellt?', ['el perro', 'el gato', 'el oso'], 0),
    tf('el barco', true, { em: '🚢' }),
    tf('el río', false, { em: '🌹' }, { why: '🌹 = `la rosa`. `el río` = 🏞️.' }),
    spell('vino', 'Wein', '🍷'),
  ),
  review: ex(
    pick('Wie liest man `jardín`?', ['[char-DIN]', '[jar-DIN]', '[gar-DIN]'], 0, DE),
    pick('Was ist rot und duftet?', ['la rosa', 'el vaso', 'el perro'], 0),
    tf('el vaso', true, { de: 'das Glas' }),
  ),
  test: ex(
    pick('Wie liest man `río`?', ['[RRI-o]', '[RAI-o]', '[ri-O]'], 0, DE),
    pick('Welche zwei Buchstaben klingen im Spanischen gleich?', ['b und v', 'r und l', 'c und g'], 0, DE),
    pick('Was fährt auf dem Wasser?', ['el barco', 'el taxi', 'el perro'], 0),
    tf('el perro', true, { em: '🐕' }),
    pick('Wie liest man `barco`?', ['[BAR-ko]', '[WAR-ko]', '[BAR-tho]'], 0, DE),
  ),
  summary: [
    '**r** = kurz gerollt: `barco` [BAR-ko]',
    '**rr** und **r** am Wortanfang = kräftig gerollt: `perro` [PE-rro], `rosa` [RRO-sa]',
    '**b** und **v** klingen gleich: `vino` [BI-no], `vaso` [BA-so]',
  ],
});

/** Leseregeln (1): gleich nach dem Alphabet, vor den ersten Wortfeldern (systematische Leseregeln früh). */
export const CH_LR1: ChapterDef = {
  id: 'e-lr1',
  title: 'Leseregeln (1)',
  description: 'So liest du Spanisch: Vokale, c und z, g und j, h, ll, ñ, r und v – jedes Beispiel kannst du dir anhören.',
  topics: [{ id: 'e-lr1-1', title: 'Richtig lesen', lessons: [vokale, cz, gj, hlln, rv] }],
};
