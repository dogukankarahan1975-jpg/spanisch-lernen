// Einstieg – Leseregeln (2) am Ende: Betonung und Akzentzeichen, Doppellaute, Fremdwörter.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adv, ex, gap, meaning, noun, pick, tf, typeIn } from '../../helpers';

/** Antwortoptionen auf Deutsch (Aussprachehilfen wie [LA-pith] oder Erklärungen). */
const DE = { lang: 'de' as const };

// ---------------------------------------------------------------------------
const betonung = lesson({
  id: 'e-betonung',
  title: 'Betonung und Akzentzeichen',
  goal: 'Du lernst zwei einfache Regeln, mit denen du die Betonung fast jedes Wortes erkennst – und was der Akzent zeigt.',
  intro: [
    'Im Spanischen kannst du an der Schreibung sehen, welche Silbe man betont. Dafür gibt es zwei Regeln.',
    'Wo die Regeln nicht passen, hilft dir der Akzent.',
  ],
  words: [
    noun('lapiz', 'el', 'lápiz', 'Bleistift', { aus: 'LA-pith', em: '✏️', cat: 'schule' }),
    noun('arbol', 'el', 'árbol', 'Baum', { aus: 'AR-bol', em: '🌲', cat: 'natur' }),
    noun('autobus', 'el', 'autobús', 'Bus', { aus: 'au-to-BUS', em: '🚌', cat: 'verkehr', note: 'In Spanien sagt man `el autobús`.' }),
    noun('cancion', 'la', 'canción', 'Lied', { aus: 'kan-THJON', em: '🎶', cat: 'freizeit' }),
    noun('numero', 'el', 'número', 'Zahl / Nummer', { aus: 'NU-me-ro', em: '🔢', cat: 'ding' }),
  ],
  gen: { article: true },
  skills: [{ id: 'e-betonung', title: 'Betonung und Akzentzeichen lesen', type: 'letters' }],
  explain: [
    {
      title: 'Zwei einfache Regeln',
      text: [
        '**Regel 1:** Endet ein Wort auf einen **Vokal**, auf **n** oder auf **s**, betont man die **vorletzte** Silbe: `casa` [KA-sa], `libro` [LI-bro], `noches` [NO-tsches].',
        '**Regel 2:** Endet ein Wort auf einen anderen Konsonanten, betont man die **letzte** Silbe: `hotel` [o-TEL], `español` [es-pa-NJOL], `ciudad` [thju-DAD].',
      ],
    },
    {
      title: 'Der Akzent zeigt die Ausnahmen',
      text: ['Passt die Betonung nicht zu den Regeln, steht ein Akzent auf der betonten Silbe:'],
      examples: [
        { es: 'el lápiz', de: 'der Bleistift', aus: 'el LA-pith' },
        { es: 'el árbol', de: 'der Baum', aus: 'el AR-bol' },
        { es: 'el autobús', de: 'der Bus', aus: 'el au-to-BUS' },
        { es: 'la canción', de: 'das Lied', aus: 'la kan-THJON' },
      ],
      tip: 'Der Akzent ist immer ein kleiner Strich von links unten nach rechts oben: **á é í ó ú**.',
    },
    {
      title: 'Der Akzent kann die Bedeutung ändern',
      text: ['Manche kurzen Wörter gibt es mit und ohne Akzent – mit verschiedener Bedeutung:'],
      table: {
        head: ['mit Akzent', 'ohne Akzent'],
        rows: [
          ['tú = du', 'tu = dein'],
          ['él = er', 'el = der (Artikel)'],
          ['sí = ja', 'si = wenn'],
        ],
      },
      warn: 'Lass den Akzent nie weg – sonst schreibst du vielleicht ein anderes Wort.',
    },
    {
      title: 'Fragewörter',
      text: ['Fragewörter haben immer einen Akzent: `¿Qué es esto?`, `¿Cómo?`'],
    },
  ],
  practice: ex(
    pick('Wo betont man `casa`?', ['auf der ersten Silbe: [KA-sa]', 'auf der letzten Silbe: [ka-SA]'], 0, DE),
    pick('Wo betont man `hotel`?', ['auf der letzten Silbe: [o-TEL]', 'auf der ersten Silbe: [O-tel]'], 0, { ...DE, why: '`hotel` endet auf **l** – also betont man die letzte Silbe.' }),
    pick('Wie liest man `lápiz`?', ['[LA-pith]', '[la-PITH]', '[LA-pits]'], 0, DE),
    pick('Wie liest man `autobús`?', ['[au-to-BUS]', '[AU-to-bus]', '[au-TO-bus]'], 0, DE),
    pick('Wie liest man `número`?', ['[NU-me-ro]', '[nu-ME-ro]', '[nu-me-RO]'], 0, DE),
    pick('Was zeigt der Akzent (á, é, í, ó, ú)?', ['die betonte Silbe', 'einen langen Vokal', 'einen stummen Buchstaben'], 0, DE),
    pick('Welches Wort bedeutet **er**?', ['él', 'el'], 0),
    pick('Welches Wort bedeutet **ja**?', ['`sí`', '`si`'], 0, { ...DE, why: '`sí` mit Akzent = ja.' }),
    pick('Was singt man?', ['la canción', 'el lápiz', 'el árbol'], 0),
    typeIn('Wie heißt das auf Spanisch? Tippe das Wort – mit Akzent.', ['lápiz'], { de: 'Bleistift', em: '✏️', why: '`lápiz` schreibt man mit Akzent auf dem **a**.' }),
    tf('el árbol', true, { em: '🌲' }),
    tf('el autobús', false, { em: '🚕' }, { why: '🚕 = `el taxi`. `el autobús` = 🚌.' }),
  ),
  review: ex(
    pick('Wie liest man `jamón`?', ['[cha-MON]', '[CHA-mon]', '[ja-MON]'], 0, DE),
    gap('___ canción', ['el', 'la'], 1, 'la canción = das Lied', { q: 'Welcher Artikel ist richtig?', fixed: true }),
    tf('el lápiz', true, { de: 'der Bleistift' }),
  ),
  test: ex(
    pick('Wo betont man `ciudad`?', ['auf der letzten Silbe', 'auf der ersten Silbe'], 0, { ...DE, why: '`ciudad` endet auf **d** – also betont man die letzte Silbe.' }),
    pick('Wie liest man `árbol`?', ['[AR-bol]', '[ar-BOL]', '[AR-bohl]'], 0, DE),
    pick('Warum hat `canción` einen Akzent?', ['Betont wird die letzte Silbe, obwohl das Wort auf n endet.', 'Weil es ein Lied ist.', 'Weil das Wort weiblich ist.'], 0, DE),
    pick('Welches Wort hat einen Akzent?', ['número', 'casa', 'libro'], 0),
    tf('la canción', true, { em: '🎶' }),
  ),
  summary: [
    'Endung auf Vokal, **n** oder **s**: vorletzte Silbe betont (`casa`).',
    'Andere Endung: letzte Silbe betont (`hotel`, `ciudad`).',
    'Sonst zeigt ein Akzent die Betonung: `lápiz`, `árbol`, `autobús`, `canción`.',
    'Der Akzent kann die Bedeutung ändern: `tú` = du, `él` = er, `sí` = ja.',
  ],
});

// ---------------------------------------------------------------------------
const doppellaute = lesson({
  id: 'e-doppellaute',
  title: 'Doppellaute: ue, ie, ua, ai, ei …',
  goal: 'Du liest Doppellaute richtig: **ue** = we, **ie** = je – und nie wie das deutsche „ie“ oder „ei“.',
  intro: [
    'Zwei Vokale in einer Silbe heißen **Doppellaut**. Du kennst schon viele: `bueno`, `siete`, `cuatro`.',
    'Für Deutschsprachige sind vor allem **ie** und **ei** knifflig. Hier lernst du, wie man sie liest.',
  ],
  words: [
    noun('tiempo', 'el', 'tiempo', 'Zeit / Wetter', { aus: 'TJEM-po', em: '⏳', cat: 'zeit' }),
    noun('tienda', 'la', 'tienda', 'Laden / Geschäft', { aus: 'TJEN-da', em: '🏪', cat: 'ort' }),
    noun('aire', 'el', 'aire', 'Luft', { aus: 'AI-re', em: '🌬️', cat: 'natur' }),
    noun('fiesta', 'la', 'fiesta', 'Fest / Party', { aus: 'FJES-ta', em: '🎉', cat: 'freizeit' }),
    noun('cuaderno', 'el', 'cuaderno', 'Heft', { aus: 'kwa-DER-no', em: '📓', cat: 'schule' }),
  ],
  gen: { article: true },
  skills: [{ id: 'e-doppellaute', title: 'Doppellaute lesen', type: 'letters' }],
  explain: [
    {
      title: 'Zwei Vokale in einer Silbe',
      text: ['Steht **i** oder **u** neben einem anderen Vokal, bilden beide oft **eine** Silbe:'],
      letters: [
        { es: 'ue', de: 'we (wie in „Wetter“)', ex: 'bueno', exAus: 'BWE-no' },
        { es: 'ie', de: 'je (wie in „jetzt“) – kein langes i!', ex: 'tiempo', exAus: 'TJEM-po' },
        { es: 'ua', de: 'wa', ex: 'cuaderno', exAus: 'kwa-DER-no' },
        { es: 'ai', de: 'ai (wie in „Mai“)', ex: 'aire', exAus: 'AI-re' },
        { es: 'ei', de: 'e und i – nicht wie das deutsche „ei“', ex: 'seis', exAus: 'SEJS' },
        { es: 'au', de: 'au (wie in „Haus“)', ex: 'autobús', exAus: 'au-to-BUS' },
      ],
    },
    {
      title: 'Vorsicht bei ie und ei',
      text: [
        'Im Deutschen ist **ie** ein langes i (wie in „Liebe“), und **ei** klingt wie „ai“ (wie in „Eis“).',
        'Im Spanischen hörst du beide Vokale: `fiesta` [FJES-ta], `seis` [SEJS].',
      ],
      warn: '`tienda` klingt nicht wie „Tinda“, sondern wie [TJEN-da].',
    },
    {
      title: 'Mit Akzent: zwei Silben',
      text: ['Steht ein Akzent auf **i** oder **u**, sind es zwei Silben:'],
      examples: [
        { es: 'el día', de: 'der Tag', aus: 'el DI-a' },
        { es: 'el río', de: 'der Fluss', aus: 'el RRI-o' },
      ],
    },
  ],
  practice: ex(
    pick('Wie liest man `tiempo`?', ['[TJEM-po]', '[TIIM-po]', '[ti-EM-po]'], 0, DE),
    pick('Wie liest man `fiesta`?', ['[FJES-ta]', '[FIIS-ta]', '[fi-ES-ta]'], 0, DE),
    pick('Wie liest man `cuaderno`?', ['[kwa-DER-no]', '[ku-a-DER-no]', '[KWA-der-no]'], 0, DE),
    pick('Wie liest man `aire`?', ['[AI-re]', '[A-i-re]', '[E-re]'], 0, DE),
    pick('Wie klingt **ue** in `bueno`?', ['wie we', 'wie ü', 'wie u'], 0, DE),
    pick('Wie klingt **ie** in `tienda`?', ['wie je', 'wie ein langes i', 'wie ai'], 0, DE),
    pick('Wo kaufst du Brot und Milch?', ['la tienda', 'la fiesta', 'el aire'], 0),
    pick('Worin schreibst du in der Schule?', ['el cuaderno', 'el tiempo', 'la fiesta'], 0),
    tf('la fiesta', true, { em: '🎉' }),
    tf('el tiempo', false, { em: '📓' }, { why: '📓 = `el cuaderno`. `el tiempo` = ⏳.' }),
  ),
  review: ex(
    pick('Wie liest man `nueve`?', ['[NWE-be]', '[NU-e-we]', '[NÜ-we]'], 0, DE),
    pick('Wo betont man `lápiz`?', ['auf der ersten Silbe', 'auf der letzten Silbe'], 0, DE),
    tf('la tienda', true, { de: 'der Laden' }),
  ),
  test: ex(
    pick('Wie liest man `bien`?', ['[BJEN]', '[BIIN]', '[BAIN]'], 0, DE),
    pick('In welchem Wort hörst du **we**?', ['bueno', 'tienda', 'aire'], 0),
    pick('Wie viele Silben hat `día`?', ['zwei: [DI-a]', 'eine: [DJA]'], 0, { ...DE, why: 'Der Akzent auf dem **í** trennt die Vokale: [DI-a].' }),
    tf('el aire', true, { em: '🌬️' }),
    pick('Wie liest man `cuatro`?', ['[KWA-tro]', '[ku-A-tro]', '[KU-tro]'], 0, DE),
  ),
  summary: [
    '**ue** = we: `bueno` [BWE-no]',
    '**ie** = je: `tiempo` [TJEM-po], `fiesta` [FJES-ta]',
    '**ua** = wa: `cuaderno` [kwa-DER-no]',
    '**ei** = e und i: `seis` [SEJS]',
    'Mit Akzent zwei Silben: `día` [DI-a], `río` [RRI-o]',
  ],
});

// ---------------------------------------------------------------------------
const fremdwoerter = lesson({
  id: 'e-fremdwoerter',
  title: 'Fremdwörter: x, k, w und y',
  goal: 'Du liest die seltenen Buchstaben **k** und **w**, das **x** und das **y** am Wortende richtig.',
  intro: ['Zum Schluss des Einstiegs schauen wir uns die letzten Buchstaben an: **x, k, w** und **y**.', 'Danach kannst du fast jedes spanische Wort richtig lesen. `¡Muy bien!`'],
  words: [
    noun('examen', 'el', 'examen', 'Prüfung', { aus: 'ek-SA-men', em: '📝', cat: 'schule' }),
    noun('kilo', 'el', 'kilo', 'Kilo', { aus: 'KI-lo', em: '⚖️', cat: 'mass' }),
    noun('wifi', 'el', 'wifi', 'WLAN', { aus: 'WI-fi', em: '📶', cat: 'technik' }),
    adv('hoy', 'hoy', 'heute', { aus: 'OI', em: '🗓️', cat: 'zeit' }),
    noun('rey', 'el', 'rey', 'König', { aus: 'RREJ', em: '👑', cat: 'mensch' }),
  ],
  gen: { article: true },
  skills: [{ id: 'e-fremdwoerter', title: 'x, k, w und y lesen', type: 'letters' }],
  explain: [
    {
      title: 'Seltene Buchstaben: k und w',
      text: ['**k** und **w** gibt es fast nur in Wörtern aus anderen Sprachen:'],
      letters: [
        { es: 'k', de: 'k wie im Deutschen', ex: 'kilo', exAus: 'KI-lo' },
        { es: 'w', de: 'meist wie das englische w', ex: 'wifi', exAus: 'WI-fi' },
      ],
    },
    {
      title: 'x klingt wie ks',
      text: ['Das **x** spricht man wie **ks** – du kennst es schon aus `taxi`:'],
      letters: [{ es: 'x', de: 'ks', ex: 'taxi', exAus: 'TAK-si' }],
      examples: [{ es: 'el examen', de: 'die Prüfung', aus: 'el ek-SA-men' }],
      tip: 'In ein paar Namen klingt **x** wie **ch** in „Bach“, zum Beispiel in México [ME-chi-ko].',
    },
    {
      title: 'y am Wortende klingt wie i',
      text: ['Steht **y** am Wortende, klingt es wie **i**:'],
      examples: [
        { es: 'hoy', de: 'heute', aus: 'OI' },
        { es: 'el rey', de: 'der König', aus: 'el RREJ' },
        { es: 'muy', de: 'sehr', aus: 'MUI' },
      ],
      tip: 'Auch `y` (und) allein klingt wie **i**. Vor einem Vokal klingt **y** dagegen wie **j**: `playa` [PLA-ja].',
    },
  ],
  practice: ex(
    pick('Wie liest man `examen`?', ['[ek-SA-men]', '[e-CHA-men]', '[EK-sa-men]'], 0, DE),
    pick('Wie liest man `hoy`?', ['[OI]', '[HOI]', '[O-ji]'], 0, DE),
    pick('Wie liest man `rey`?', ['[RREJ]', '[RAI]', '[RRE-ji]'], 0, DE),
    pick('Wie klingt **x** in `taxi`?', ['wie ks', 'wie ch', 'wie s'], 0, DE),
    pick('Wie klingt **y** am Wortende?', ['wie i', 'wie j', 'gar nicht'], 0, DE),
    pick('Wo findest du **k** und **w** meistens?', ['in Wörtern aus anderen Sprachen', 'in allen Wörtern', 'nur in Namen'], 0, DE),
    pick('Was brauchst du für das Internet?', ['el wifi', 'el rey', 'el kilo'], 0),
    pick('Wer trägt eine Krone?', ['el rey', 'el examen', 'el kilo'], 0),
    tf('el examen', true, { em: '📝' }),
    tf('el kilo', false, { em: '👑' }, { why: '👑 = `el rey`. `el kilo` = ⚖️.' }),
  ),
  review: ex(
    pick('Wie liest man `fiesta`?', ['[FJES-ta]', '[FIIS-ta]', '[fi-ES-ta]'], 0, DE),
    pick('Wie liest man `muy`?', ['[MUI]', '[MU-ji]', '[MÜ]'], 0, DE),
    tf('hoy', true, { de: 'heute' }),
  ),
  test: ex(
    pick('Welches Wort spricht man mit **ks**?', ['taxi', 'hoy', 'kilo'], 0),
    pick('Wie liest man `wifi`?', ['[WI-fi]', '[BI-fi]', '[FI-fi]'], 0, DE),
    pick('Was bedeutet `hoy`?', ['heute', 'morgen', 'hier'], 0, DE),
    tf('el rey', true, { em: '👑' }),
    meaning('Hoy es la fiesta.', ['Heute ist das Fest.', 'Morgen ist das Fest.', 'Heute ist die Prüfung.'], 0),
  ),
  summary: [
    '**k** und **w** fast nur in Fremdwörtern: `kilo`, `wifi`',
    '**x** = ks: `taxi`, `examen` [ek-SA-men]',
    '**y** am Wortende = i: `hoy` [OI], `rey` [RREJ], `muy` [MUI]',
  ],
});

/** Leseregeln (2): am Ende des Einstiegs – Betonung, Doppellaute, Fremdwörter. */
export const CH_LR2: ChapterDef = {
  id: 'e-lr2',
  title: 'Leseregeln (2)',
  description: 'Betonung und Akzentzeichen, Doppellaute und Fremdwörter – jedes Beispiel kannst du dir anhören.',
  topics: [{ id: 'e-lr2-1', title: 'Noch mehr Regeln', lessons: [betonung, doppellaute, fremdwoerter] }],
};
