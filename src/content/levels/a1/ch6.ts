// A1 – Kapitel 6: Einkaufen und Essen (quería, Mengen, Preise, este/ese, lo/la/los/las).
import type { ChapterDef, Lesson } from '../../types';
import { lesson } from '../../build';
import { adj, compare, conj, err, ex, gap, match, meaning, noun, order, other, phrase, pick, pron, read, situation, tf, translate, verb } from '../../helpers';
import { A, N, P, V, vocab } from '../../vocab';

const FIX = { fixed: true };

// ---------------------------------------------------------------------------
const queria = lesson({
  id: 'a1-queria',
  title: 'Quería … – höflich bitten',
  goal: 'Du bittest im Geschäft höflich um etwas: `Quería un café, por favor.`',
  intro: [
    'Im Laden, in der Bar, am Markt: Du möchtest etwas haben.',
    'Mit ein paar festen Sätzen klingst du dabei höflich – und ganz spanisch.',
  ],
  words: [
    verb('querer', 'querer', 'wollen / mögen', {
      aus: 'ke-RER',
      forms: ['quiero', 'quieres', 'quiere'],
      note: 'Stammwechsel e → ie: `quiero`, `quieres`, `quiere`.',
    }),
    phrase('queria', 'quería', 'ich hätte gern (höflich)', { aus: 'ke-RI-a' }),
    phrase('que-desea', '¿qué desea?', 'was darf es sein?', { aus: 'KE de-SE-a' }),
    phrase('algo-mas', '¿algo más?', 'noch etwas?', { aus: 'AL-go MAS' }),
    phrase('aqui-tiene', 'aquí tiene', 'bitte schön (beim Geben)', { aus: 'a-KI TJE-ne', forms: ['aquí tienes'] }),
    phrase('pongame', 'póngame', 'geben Sie mir', { aus: 'PON-ga-me', forms: ['ponme'] }),
  ],
  reuse: ['por-favor', 'gracias', 'pan', 'cafe'],
  skills: [{ id: 'a1-queria', title: 'Höflich bitten: quería, póngame', type: 'communication' }],
  explain: [
    {
      title: 'Im Laden',
      examples: [
        { es: '– Buenos días. ¿Qué desea?', de: '– Guten Tag. Was darf es sein?' },
        { es: '– Quería pan, por favor.', de: '– Ich hätte gern Brot, bitte.' },
        { es: '– ¿Algo más?', de: '– Noch etwas?' },
        { es: '– No, nada más, gracias.', de: '– Nein, nichts weiter, danke.' },
      ],
    },
    {
      title: 'quiero oder quería?',
      text: [
        '`quiero` heißt **ich will**. Das klingt im Laden sehr direkt.',
        '`quería` klingt höflicher – wie **ich hätte gern**.',
      ],
      pairs: [
        { de: 'Ich hätte gern ein Brot.', es: '{Quería} un pan.' },
        { de: 'Ich will ein Brot.', es: '{Quiero} un pan.' },
      ],
      tip: 'Sehr üblich und immer höflich: einfach `… por favor`: `Un café, por favor.`',
    },
    {
      title: 'Póngame … – typisch Spanien',
      text: [
        'An der Theke oder am Markt hörst du oft `Póngame …` – **Geben Sie mir …** Unter Bekannten sagt man `Ponme …`.',
        'Das ist in Spanien nicht unhöflich, besonders mit `por favor`.',
      ],
      examples: [
        { es: 'Póngame un café, por favor.', de: 'Geben Sie mir bitte einen Kaffee.' },
        { es: 'Ponme un vaso de agua.', de: 'Gib mir ein Glas Wasser.' },
      ],
    },
    {
      title: 'Aquí tiene – Bitte schön',
      text: ['Wenn man jemandem etwas gibt, sagt man `Aquí tiene.` (zu usted) oder `Aquí tienes.` (zu tú) – wörtlich: „Hier haben Sie.“'],
    },
    {
      title: 'querer: die ersten Formen',
      table: {
        head: ['Person', 'querer', 'Deutsch'],
        rows: [
          ['yo', 'quiero', 'ich will / möchte'],
          ['tú', 'quieres', 'du willst / möchtest'],
          ['él / ella / usted', 'quiere', 'er / sie will, Sie wollen'],
        ],
        esCols: [0, 1],
      },
      tip: 'Wie bei `tener`: aus e wird ie. Alle Formen lernst du später.',
    },
  ],
  practice: ex(
    gap('– ¿Qué ___? – Quería pan.', ['desea', 'es', 'está'], 0, '– Was darf es sein? – Ich hätte gern Brot.'),
    gap('___ un café, por favor.', ['Quería', 'Quieres', 'Tiene'], 0, 'Ich hätte gern einen Kaffee, bitte.'),
    gap('– ¿Algo ___? – No, nada más.', ['más', 'menos', 'nada'], 0, '– Noch etwas? – Nein, nichts weiter.'),
    gap('– Un pan, por favor. – Aquí ___.', ['tiene', 'tengo', 'quiere'], 0, '– Ein Brot, bitte. – Bitte schön.'),
    gap('¿___ un café? – Sí, gracias.', ['Quieres', 'Quiero', 'Quería'], 0, 'Möchtest du einen Kaffee? – Ja, danke.'),
    situation('In der Bäckerei: Du möchtest höflich ein Brot.', ['Quería un pan, por favor.', 'Pan.', 'Tengo pan.'], 0),
    situation('Die Verkäuferin fragt: „¿Algo más?“ Du brauchst nichts mehr.', ['No, nada más, gracias.', 'Sí, nada.', 'No, algo.'], 0),
    situation('An der Theke einer Bar sagst du typisch spanisch: „Geben Sie mir einen Kaffee.“', ['Póngame un café, por favor.', 'Aquí tiene un café.', 'Quiere un café.'], 0),
    translate('Möchten Sie etwas?', ['¿Quiere algo?', '¿Quieres algo?', '¿Quiero algo?'], 0),
    meaning('¿Qué desea?', ['Was darf es sein?', 'Was ist das?', 'Wie geht es Ihnen?'], 0),
    order('Quería un café con leche.', 'Ich hätte gern einen Milchkaffee.'),
    err('¿Tú quiere un café?', 1, 'quieres', 'Willst du einen Kaffee?', '`tú` → `quieres`.'),
    match('Im Laden', [
      ['¿Qué desea?', 'Was darf es sein?'],
      ['¿Algo más?', 'Noch etwas?'],
      ['Aquí tiene.', 'Bitte schön.'],
      ['Nada más.', 'Nichts weiter.'],
    ]),
    tf('Quería agua, por favor.', true, { de: 'Ich hätte gern Wasser, bitte.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Señora', es: 'Buenos días. ¿Qué desea?' },
          { who: 'Thomas', es: 'Quería dos panes, por favor.' },
          { who: 'Señora', es: 'Aquí tiene. ¿Algo más?' },
          { who: 'Thomas', es: 'Sí, leche, por favor.' },
          { who: 'Señora', es: 'Muy bien.' },
        ],
      },
      [
        { q: 'Was kauft Thomas?', opts: ['zwei Brote und Milch', 'ein Brot und Käse', 'Kaffee'], a: 0 },
        { q: 'Mit welchem Satz fragt die Verkäuferin, ob er noch etwas möchte?', opts: ['¿Algo más?', '¿Qué desea?', 'Aquí tiene.'], a: 0, lang: 'es' },
      ],
    ),
    gap('Pablo ___ agua.', ['quiere', 'quiero', 'quieres'], 0, 'Pablo möchte Wasser.'),
  ),
  test: ex(
    meaning('Quería un café.', ['Ich hätte gern einen Kaffee.', 'Ich will keinen Kaffee.', 'Hier ist ein Kaffee.'], 0),
    translate('Noch etwas?', ['¿Algo más?', '¿Nada más?', '¿Algo menos?'], 0),
    gap('Aquí ___. – Gracias.', ['tiene', 'quería', 'desea'], 0, 'Bitte schön. – Danke.'),
    compare(['Quería un pan, por favor.', 'Quería un pan, de nada.'], 0),
    tf('Póngame un café, por favor.', true, { de: 'Geben Sie mir bitte einen Kaffee.' }),
  ),
  summary: [
    '`Quería …, por favor.` = Ich hätte gern …, bitte.',
    '`¿Qué desea?` Was darf es sein? · `¿Algo más?` Noch etwas? · `Nada más.` Nichts weiter.',
    '`Aquí tiene.` = Bitte schön. · `Póngame …` = Geben Sie mir …',
  ],
});

// ---------------------------------------------------------------------------
const cantidades = lesson({
  id: 'a1-cantidades',
  title: 'Un kilo de … – Mengen',
  goal: 'Du kaufst genaue Mengen: `un kilo de tomates`, `una botella de agua`, `medio kilo de queso`.',
  intro: [
    'Auf dem Markt und im Supermarkt brauchst du Mengen: ein Kilo, eine Flasche, eine Packung …',
    'Auf Spanisch steht zwischen Menge und Ware immer ein kleines Wort: `de`.',
  ],
  words: [
    adj('medio', 'medio', 'halb', { aus: 'ME-djo' }),
    noun('botella', 'la', 'botella', 'Flasche', { aus: 'bo-TE-ja', em: '🍾' }),
    noun('paquete', 'el', 'paquete', 'Packung / Paket', { aus: 'pa-KE-te', em: '📦' }),
    noun('lata', 'la', 'lata', 'Dose', { aus: 'LA-ta', em: '🥫' }),
    noun('docena', 'la', 'docena', 'Dutzend', { aus: 'do-THE-na' }),
    noun('litro', 'el', 'litro', 'Liter', { aus: 'LI-tro' }),
    noun('trozo', 'el', 'trozo', 'Stück', { aus: 'TRO-tho' }),
    noun('gramo', 'el', 'gramo', 'Gramm', { aus: 'GRA-mo' }),
  ],
  reuse: ['kilo', 'queso', 'tomate', 'huevo'],
  skills: [{ id: 'a1-cantidades', title: 'Mengen: un kilo de …', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'Menge + de + Ware',
      text: [
        'Im Deutschen steht die Ware direkt nach der Menge: ein Kilo Tomaten.',
        'Im Spanischen steht immer `de` dazwischen – und die Ware ohne Artikel.',
      ],
      pairs: [
        { de: 'ein Kilo Tomaten', es: 'un kilo {de} tomates' },
        { de: 'eine Flasche Wasser', es: 'una botella {de} agua' },
      ],
    },
    {
      title: 'Mengen',
      table: {
        head: ['Spanisch', 'Deutsch'],
        rows: [
          ['un kilo de patatas', 'ein Kilo Kartoffeln'],
          ['medio kilo de queso', 'ein halbes Kilo Käse'],
          ['un litro de leche', 'ein Liter Milch'],
          ['una botella de vino', 'eine Flasche Wein'],
          ['una lata de tomate', 'eine Dose Tomaten'],
          ['un paquete de arroz', 'eine Packung Reis'],
          ['una docena de huevos', 'ein Dutzend Eier'],
          ['un trozo de queso', 'ein Stück Käse'],
          ['cien gramos de jamón', '100 Gramm Schinken'],
        ],
        esCols: [0],
      },
    },
    {
      title: 'medio – ohne un',
      text: ['**halb** heißt `medio` – ohne `un` davor: `medio kilo` (ein halbes Kilo), `media docena` (ein halbes Dutzend).'],
      warn: 'Nicht: `un medio kilo`. Richtig: `medio kilo`.',
    },
    {
      title: 'Am Markt',
      examples: [
        { es: '– Quería un kilo de tomates.', de: '– Ich hätte gern ein Kilo Tomaten.' },
        { es: '– ¿Algo más?', de: '– Noch etwas?' },
        { es: '– Sí, medio kilo de queso y una docena de huevos.', de: '– Ja, ein halbes Kilo Käse und ein Dutzend Eier.' },
      ],
    },
  ],
  practice: ex(
    gap('Un kilo ___ tomates, por favor.', ['de', 'con', 'y'], 0, 'Ein Kilo Tomaten, bitte.'),
    gap('Una ___ de agua, por favor.', ['botella', 'docena', 'trozo'], 0, 'Eine Flasche Wasser, bitte.'),
    gap('Quería una ___ de huevos.', ['docena', 'lata', 'botella'], 0, 'Ich hätte gern ein Dutzend Eier.'),
    gap('___ kilo de queso, por favor.', ['Medio', 'Media', 'Un medio'], 0, 'Ein halbes Kilo Käse, bitte.'),
    gap('Un ___ de leche.', ['litro', 'gramo', 'trozo'], 0, 'Ein Liter Milch.'),
    gap('Cien ___ de jamón, por favor.', ['gramos', 'litros', 'botellas'], 0, '100 Gramm Schinken, bitte.'),
    situation('Du möchtest eine Dose Tomaten.', ['Una lata de tomate, por favor.', 'Una botella de tomate, por favor.', 'Un litro de tomate, por favor.'], 0),
    translate('eine Packung Reis', ['un paquete de arroz', 'un paquete arroz', 'un arroz de paquete'], 0),
    translate('ein Stück Käse', ['un trozo de queso', 'un queso de trozo', 'un trozo queso'], 0),
    compare(['medio kilo de patatas', 'un medio kilo de patatas'], 0, { why: '`medio` ohne `un`.' }),
    compare(['un kilo de tomates', 'un kilo de los tomates'], 0, { why: 'Nach `de` steht die Ware ohne Artikel.' }),
    err('Quería una botella con vino.', 3, 'de', 'Ich hätte gern eine Flasche Wein.', 'Menge + `de` + Ware.'),
    order('Quería medio kilo de queso.', 'Ich hätte gern ein halbes Kilo Käse.'),
    match('Mengen', [
      ['una botella', 'eine Flasche'],
      ['una lata', 'eine Dose'],
      ['un paquete', 'eine Packung'],
      ['una docena', 'ein Dutzend'],
    ]),
    tf('una lata', true, { em: '🥫' }),
  ),
  review: ex(
    read(
      { text: ['Para la cena necesito: un kilo de patatas, una docena de huevos, dos litros de leche, medio kilo de queso y una botella de vino.'] },
      [
        { q: 'Wie viele Eier braucht die Person?', opts: ['zwölf', 'sechs', 'zwei'], a: 0 },
        { q: 'Wie viel Milch?', opts: ['zwei Liter', 'einen Liter', 'eine Flasche'], a: 0 },
      ],
    ),
    gap('Media ___ de huevos.', ['docena', 'kilo', 'litro'], 0, 'Ein halbes Dutzend Eier.'),
  ),
  test: ex(
    meaning('un trozo de queso', ['ein Stück Käse', 'ein Kilo Käse', 'eine Packung Käse'], 0),
    translate('ein halbes Kilo Tomaten', ['medio kilo de tomates', 'un medio kilo de tomates', 'media kilo de tomates'], 0),
    gap('Dos ___ de agua, por favor.', ['botellas', 'botella'], 0, 'Zwei Flaschen Wasser, bitte.', FIX),
    compare(['una docena de huevos', 'una docena huevos'], 0),
    tf('un paquete', true, { em: '📦' }),
  ),
  summary: [
    'Menge + `de` + Ware ohne Artikel: `un kilo de tomates`',
    '`una botella` · `una lata` · `un paquete` · `una docena` · `un litro` · `un trozo` · `cien gramos`',
    '`medio kilo` – ohne `un`!',
  ],
});

// ---------------------------------------------------------------------------
const precios = lesson({
  id: 'a1-precios',
  title: '¿Cuánto cuesta? – Preise',
  goal: 'Du fragst nach dem Preis und verstehst die Antwort: `¿Cuánto cuestan? – Dos euros con cincuenta.`',
  intro: ['Wie viel kostet das? Ist das teuer oder billig?', 'In dieser Lektion lernst du, nach Preisen zu fragen und Preise zu verstehen.'],
  words: [
    verb('costar', 'costar', 'kosten', { aus: 'kos-TAR', forms: ['cuesta', 'cuestan'], note: 'Stammwechsel o → ue: `cuesta`, `cuestan`.' }),
    noun('euro', 'el', 'euro', 'Euro', { aus: 'E-u-ro', em: '💶' }),
    noun('centimo', 'el', 'céntimo', 'Cent', { aus: 'THEN-ti-mo' }),
    noun('precio', 'el', 'precio', 'Preis', { aus: 'PRE-thjo' }),
    adj('barato', 'barato', 'billig / günstig', { aus: 'ba-RA-to' }),
    noun('oferta', 'la', 'oferta', 'Angebot', { aus: 'o-FER-ta', note: '`estar de oferta` = im Angebot sein.' }),
  ],
  reuse: ['cuanto', 'caro'],
  skills: [{ id: 'a1-precios', title: 'Preise erfragen und verstehen', type: 'communication' }],
  gen: { article: true },
  explain: [
    {
      title: '¿Cuánto cuesta? ¿Cuánto cuestan?',
      text: ['`cuesta` für eine Sache, `cuestan` für mehrere. Das Verb heißt `costar` – mit dem Stammwechsel o → ue.'],
      pairs: [
        { de: 'Wie viel kostet das Brot?', es: '¿Cuánto {cuesta} el pan?' },
        { de: 'Wie viel kosten die Tomaten?', es: '¿Cuánto {cuestan} los tomates?' },
      ],
    },
    {
      title: '¿Cuánto es? – Was macht das?',
      text: ['Beim Bezahlen fragt man: `¿Cuánto es?` – Was macht das? Wie viel ist das zusammen?'],
      examples: [{ es: '¿Cuánto es? – Son doce euros.', de: 'Was macht das? – Das macht zwölf Euro.' }],
    },
    {
      title: 'Preise lesen',
      text: [
        'Wie im Deutschen schreibt man ein Komma: 2,50 €.',
        'Man sagt: `dos euros con cincuenta` oder kurz `dos cincuenta`.',
      ],
      table: {
        head: ['Preis', 'Spanisch'],
        rows: [
          ['1 €', 'un euro'],
          ['3,20 €', 'tres euros con veinte'],
          ['0,50 €', 'cincuenta céntimos'],
          ['15 €', 'quince euros'],
        ],
        esCols: [1],
      },
    },
    {
      title: 'Teuer oder billig?',
      examples: [
        { es: 'Es muy caro.', de: 'Das ist sehr teuer.' },
        { es: 'Es barato.', de: 'Das ist billig.' },
        { es: 'Los tomates están de oferta.', de: 'Die Tomaten sind im Angebot.' },
        { es: 'El precio es bueno.', de: 'Der Preis ist gut.' },
      ],
    },
  ],
  practice: ex(
    gap('¿Cuánto ___ el pan?', ['cuesta', 'cuestan'], 0, 'Wie viel kostet das Brot?', FIX),
    gap('¿Cuánto ___ los tomates?', ['cuestan', 'cuesta'], 0, 'Wie viel kosten die Tomaten?', FIX),
    gap('Son tres ___ con cincuenta.', ['euros', 'euro', 'céntimos'], 0, 'Das macht drei Euro fünfzig.'),
    gap('El agua es muy ___: 50 céntimos.', ['barata', 'barato', 'cara'], 0, 'Das Wasser ist sehr billig: 50 Cent.'),
    gap('Los tomates están de ___.', ['oferta', 'precio', 'euro'], 0, 'Die Tomaten sind im Angebot.'),
    situation('Du willst an der Kasse wissen, wie viel alles zusammen kostet.', ['¿Cuánto es?', '¿Cuánto cuestan?', '¿Qué es?'], 0),
    translate('Wie viel kostet der Käse?', ['¿Cuánto cuesta el queso?', '¿Cuánto cuestan el queso?', '¿Cuántos cuesta el queso?'], 0),
    meaning('dos euros con veinte', ['2,20 €', '2,02 €', '20,20 €'], 0),
    pick('Wie sagt man 0,80 €?', ['ochenta céntimos', 'ocho céntimos', 'ochenta euros'], 0),
    compare(['¿Cuánto cuestan las patatas?', '¿Cuánto cuesta las patatas?'], 0, { why: 'Mehrzahl → `cuestan`.' }),
    err('Las manzanas cuesta dos euros.', 2, 'cuestan', 'Die Äpfel kosten zwei Euro.', 'Mehrzahl → `cuestan`.'),
    order('¿Cuánto cuesta el vino?', 'Wie viel kostet der Wein?'),
    match('Wie viel?', [
      ['un euro', '1 €'],
      ['cincuenta céntimos', '0,50 €'],
      ['diez euros', '10 €'],
      ['dos cincuenta', '2,50 €'],
    ]),
    tf('Es muy barato.', true, { de: 'Das ist sehr billig.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Laura', es: '¿Cuánto cuestan los tomates?' },
          { who: 'Pedro', es: 'Dos euros el kilo.' },
          { who: 'Laura', es: '¿Y el queso?' },
          { who: 'Pedro', es: 'Doce euros el kilo. Pero hoy está de oferta: diez euros.' },
          { who: 'Laura', es: '¡Qué bien! Medio kilo, por favor.' },
        ],
      },
      [
        { q: 'Wie viel kostet ein Kilo Tomaten?', opts: ['2 €', '12 €', '10 €'], a: 0 },
        { q: 'Wie viel kostet der Käse heute?', opts: ['10 € das Kilo', '12 € das Kilo', '2 € das Kilo'], a: 0 },
      ],
    ),
    gap('¿Cuánto ___? – Son ocho euros.', ['es', 'son', 'cuestan'], 0, 'Was macht das? – Das macht acht Euro.'),
  ),
  test: ex(
    meaning('¿Cuánto cuesta?', ['Wie viel kostet das?', 'Wie viele sind das?', 'Was ist das?'], 0),
    translate('Das ist billig.', ['Es barato.', 'Es caro.', 'Es precio.'], 0),
    gap('El ___ es muy bueno.', ['precio', 'euro', 'céntimo'], 0, 'Der Preis ist sehr gut.'),
    compare(['Cuesta tres euros.', 'Cuesta tres euro.'], 0),
    tf('un euro', true, { em: '💶' }),
  ),
  summary: [
    '`¿Cuánto cuesta …?` (eine Sache) · `¿Cuánto cuestan …?` (mehrere)',
    '`¿Cuánto es?` = Was macht das?',
    '2,50 € = `dos euros con cincuenta` / `dos cincuenta`',
    '`caro` teuer · `barato` billig · `estar de oferta` im Angebot sein',
  ],
});

// ---------------------------------------------------------------------------
const este = lesson({
  id: 'a1-este',
  title: 'Este, ese – dieser, der da',
  goal: 'Du zeigst auf Dinge: `esta naranja`, `esos plátanos`, `¿Qué es eso?`',
  intro: [
    'Am Markt zeigst du oft auf etwas: **diese** Erdbeeren hier, **die** Bananen da.',
    'Dafür gibt es im Spanischen `este` und `ese`.',
  ],
  words: [
    other('este', 'este', 'dieser (hier)', { aus: 'ES-te', forms: ['esta', 'estos', 'estas'] }),
    other('ese', 'ese', 'der da / dieser (da)', { aus: 'E-se', forms: ['esa', 'esos', 'esas'] }),
    other('eso', 'eso', 'das (da)', { aus: 'E-so' }),
    noun('naranja', 'la', 'naranja', 'Orange', { aus: 'na-RAN-cha', em: '🍊' }),
    noun('platano', 'el', 'plátano', 'Banane', { aus: 'PLA-ta-no', em: '🍌', note: 'In Spanien heißt die Banane `plátano`.' }),
    noun('fresa', 'la', 'fresa', 'Erdbeere', { aus: 'FRE-sa', em: '🍓' }),
  ],
  reuse: ['esto', 'manzana', 'queso'],
  skills: [{ id: 'a1-este', title: 'este und ese', type: 'grammar' }],
  gen: { article: true },
  explain: [
    {
      title: 'este – hier, bei mir',
      text: ['`este` zeigt auf etwas, das **nah** ist – hier, bei mir. Es passt sich an das Nomen an.'],
      table: {
        head: ['männlich', 'weiblich'],
        rows: [
          ['este pan', 'esta manzana'],
          ['estos tomates', 'estas fresas'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'ese – da, bei dir',
      text: ['`ese` zeigt auf etwas, das **etwas weiter weg** ist – da, bei dir.'],
      table: {
        head: ['männlich', 'weiblich'],
        rows: [
          ['ese plátano', 'esa naranja'],
          ['esos plátanos', 'esas naranjas'],
        ],
        esCols: [0, 1],
      },
      tip: 'Im Deutschen sagt man oft einfach „der hier“ und „der da“.',
    },
    {
      title: 'esto und eso – ohne Nomen',
      text: ['`esto` und `eso` stehen allein, ohne Nomen – für Dinge, deren Namen man nicht kennt oder nicht nennt.'],
      examples: [
        { es: '¿Qué es esto?', de: 'Was ist das hier?' },
        { es: '¿Y eso?', de: 'Und das da?' },
        { es: 'Eso es caro.', de: 'Das ist teuer.' },
      ],
    },
    {
      title: 'Am Markt',
      examples: [
        { es: '¿Cuánto cuestan estas fresas?', de: 'Wie viel kosten diese Erdbeeren?' },
        { es: 'Quería esos plátanos, por favor.', de: 'Ich hätte gern die Bananen da, bitte.' },
        { es: 'Esta naranja es muy buena.', de: 'Diese Orange ist sehr gut.' },
      ],
    },
  ],
  practice: ex(
    gap('¿Cuánto cuesta ___ queso?', ['este', 'esta', 'estos'], 0, 'Wie viel kostet dieser Käse?'),
    gap('___ fresas son muy buenas.', ['Estas', 'Estos', 'Esta'], 0, 'Diese Erdbeeren sind sehr gut.'),
    gap('Quería ___ plátanos, por favor.', ['esos', 'esas', 'eso'], 0, 'Ich hätte gern die Bananen da, bitte.'),
    gap('¿Qué es ___? – Es una naranja.', ['eso', 'ese', 'esa'], 0, 'Was ist das da? – Das ist eine Orange.'),
    gap('___ naranja es muy grande.', ['Esa', 'Ese', 'Eso'], 0, 'Die Orange da ist sehr groß.'),
    situation('Du zeigst am Stand auf die Erdbeeren direkt vor dir.', ['Quería estas fresas.', 'Quería esos fresas.', 'Quería eso fresas.'], 0),
    translate('Diese Bananen sind billig.', ['Estos plátanos son baratos.', 'Estas plátanos son baratos.', 'Este plátanos son baratos.'], 0),
    compare(['esta manzana', 'este manzana'], 0, { why: '`la manzana` → `esta`.' }),
    err('Estos naranjas son caras.', 0, 'Estas', 'Diese Orangen sind teuer.', '`las naranjas` → `estas`.'),
    order('¿Cuánto cuestan esas fresas?', 'Wie viel kosten die Erdbeeren da?'),
    match('Was passt?', [
      ['este', { es: 'queso' }],
      ['esta', { es: 'fresa' }],
      ['estos', { es: 'plátanos' }],
      ['estas', { es: 'naranjas' }],
    ]),
    tf('Esta fresa es roja.', true, { em: '🍓' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Carmen', es: 'Buenos días. ¿Cuánto cuestan estas naranjas?' },
          { who: 'Pedro', es: 'Un euro el kilo.' },
          { who: 'Carmen', es: '¿Y esas fresas?' },
          { who: 'Pedro', es: 'Tres euros. Son muy buenas.' },
          { who: 'Carmen', es: 'Entonces, un kilo de naranjas y medio kilo de fresas.' },
        ],
      },
      [
        { q: 'Wie viel kosten die Orangen?', opts: ['1 € das Kilo', '3 € das Kilo', '1,50 € das Kilo'], a: 0 },
        { q: 'Wie viele Erdbeeren kauft Carmen?', opts: ['ein halbes Kilo', 'ein Kilo', 'keine'], a: 0 },
      ],
    ),
    gap('¿Y ___? ¿Qué es?', ['eso', 'ese', 'esa'], 0, 'Und das da? Was ist das?'),
  ),
  test: ex(
    meaning('estas fresas', ['diese Erdbeeren', 'eine Erdbeere', 'die Erdbeere'], 0),
    gap('___ casa es muy bonita.', ['Esta', 'Este', 'Esto'], 0, 'Dieses Haus ist sehr schön.'),
    translate('Was ist das hier?', ['¿Qué es esto?', '¿Qué es este?', '¿Qué es esta?'], 0),
    compare(['Esas fresas son caras.', 'Esos fresas son caras.'], 0),
    tf('un plátano', true, { em: '🍌' }),
  ),
  summary: [
    '`este, esta, estos, estas` = dieser … (hier)',
    '`ese, esa, esos, esas` = der … da',
    '`esto` / `eso` = das (ohne Nomen): `¿Qué es eso?`',
  ],
});

// ---------------------------------------------------------------------------
const loLa = lesson({
  id: 'a1-lo-la',
  title: '¿El queso? Lo compro. – lo, la, los, las',
  goal: 'Du ersetzt ein Nomen durch `lo`, `la`, `los` oder `las`: `¿La leche? La compro.`',
  intro: [
    'Im Gespräch wiederholt man das Nomen nicht immer: **Den Käse? Ich nehme ihn.**',
    'Im Spanischen gibt es dafür kleine Wörter – und sie stehen an einer überraschenden Stelle.',
  ],
  words: [
    pron('lo', 'lo', 'ihn / es (Objekt)', { aus: 'LO' }),
    pron('la-obj', 'la', 'sie (Objekt, Einzahl)', { aus: 'LA' }),
    pron('los-obj', 'los', 'sie (Objekt, Mehrzahl männlich)', { aus: 'LOS' }),
    pron('las-obj', 'las', 'sie (Objekt, Mehrzahl weiblich)', { aus: 'LAS' }),
    verb('llevar', 'llevar', 'mitnehmen / nehmen / tragen', { aus: 'je-BAR', em: '🛍️', forms: conj('llevar') }),
  ],
  reuse: ['queso', 'leche', 'tomate', 'fresa', 'comprar'],
  skills: [{ id: 'a1-lo-la', title: 'Objektpronomen lo, la, los, las', type: 'grammar' }],
  explain: [
    {
      title: 'Nicht immer das Nomen wiederholen',
      pairs: [
        { de: 'Den Käse? Ich kaufe ihn.', es: '¿El queso? {Lo} compro.' },
        { de: 'Die Milch? Ich kaufe sie.', es: '¿La leche? {La} compro.' },
        { de: 'Die Tomaten? Ich nehme sie.', es: '¿Los tomates? {Los} llevo.' },
        { de: 'Die Erdbeeren? Ich nehme sie.', es: '¿Las fresas? {Las} llevo.' },
      ],
    },
    {
      title: 'Das Pronomen steht vor dem Verb',
      text: [
        'Im Deutschen steht das Pronomen hinter dem Verb: Ich kaufe **ihn**.',
        'Im Spanischen steht es **vor** dem Verb: `Lo compro.`',
      ],
    },
    {
      title: 'Welches Pronomen?',
      text: ['Es richtet sich nach dem Nomen – männlich oder weiblich, Einzahl oder Mehrzahl. Fast wie der Artikel.'],
      table: {
        head: ['Nomen', 'Pronomen'],
        rows: [
          ['el queso', 'lo'],
          ['la leche', 'la'],
          ['los tomates', 'los'],
          ['las fresas', 'las'],
        ],
        esCols: [0, 1],
      },
    },
    {
      title: 'Mit no',
      text: ['Bei der Verneinung: `no` + Pronomen + Verb.'],
      examples: [
        { es: '¿El vino? No lo bebo.', de: 'Den Wein? Ich trinke ihn nicht.' },
        { es: '¿La carne? No la como.', de: 'Das Fleisch? Ich esse es nicht.' },
      ],
      tip: 'Achtung: `la carne` ist weiblich – deshalb `la`, auch wenn man im Deutschen „es“ sagt.',
    },
    {
      title: 'Me lo llevo – Ich nehme es',
      text: [
        'Im Geschäft sagt man, wenn man sich entschieden hat: `Me lo llevo.` – Ich nehme es.',
        'Bei weiblichen Dingen: `Me la llevo.` Merke dir diese Sätze einfach als feste Wendung.',
      ],
    },
  ],
  practice: ex(
    gap('¿El queso? ___ compro.', ['Lo', 'La', 'Los'], 0, 'Den Käse? Ich kaufe ihn.'),
    gap('¿La leche? ___ compro.', ['La', 'Lo', 'Las'], 0, 'Die Milch? Ich kaufe sie.'),
    gap('¿Los tomates? ___ llevo.', ['Los', 'Las', 'Lo'], 0, 'Die Tomaten? Ich nehme sie.'),
    gap('¿Las fresas? ___ llevo.', ['Las', 'Los', 'La'], 0, 'Die Erdbeeren? Ich nehme sie.'),
    gap('¿El vino? No ___ bebo.', ['lo', 'la', 'los'], 0, 'Den Wein? Ich trinke ihn nicht.'),
    gap('¿La carne? No la ___.', ['como', 'comes', 'come'], 0, 'Das Fleisch? Ich esse es nicht.'),
    situation('Der Verkäufer zeigt dir einen Käse. Du nimmst ihn.', ['Me lo llevo.', 'Me la llevo.', 'Lo me llevo.'], 0),
    translate('Den Kaffee? Ich trinke ihn ohne Zucker.', ['¿El café? Lo tomo sin azúcar.', '¿El café? La tomo sin azúcar.', '¿El café? Tomo lo sin azúcar.'], 0),
    translate('Die Äpfel? Ich kaufe sie.', ['¿Las manzanas? Las compro.', '¿Las manzanas? Los compro.', '¿Las manzanas? Compro las.'], 0),
    compare(['¿El pan? Lo compro.', '¿El pan? Compro lo.'], 0, { why: 'Das Pronomen steht vor dem Verb.' }),
    compare(['¿Las naranjas? Las llevo.', '¿Las naranjas? Los llevo.'], 0),
    err('¿La sopa? Lo como.', 2, 'La', 'Die Suppe? Ich esse sie.', '`la sopa` ist weiblich → `la`.'),
    order('No lo necesito.', 'Ich brauche es nicht.'),
    order('¿Lo llevas tú?', 'Nimmst du es mit?'),
    match('Welches Pronomen?', [
      ['el queso', { es: 'lo' }],
      ['la leche', { es: 'la' }],
      ['los huevos', { es: 'los' }],
      ['las patatas', { es: 'las' }],
    ]),
    tf('¿El libro? Lo leo.', true, { de: 'Das Buch? Ich lese es.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Lucía', es: '¿Qué desea?' },
          { who: 'Thomas', es: 'Este queso, ¿cuánto cuesta?' },
          { who: 'Lucía', es: 'Seis euros.' },
          { who: 'Thomas', es: 'Vale, lo llevo. ¿Y estas naranjas?' },
          { who: 'Lucía', es: 'Un euro el kilo.' },
          { who: 'Thomas', es: 'Bien, las llevo también.' },
        ],
      },
      [
        { q: 'Was kauft Thomas?', opts: ['den Käse und die Orangen', 'nur den Käse', 'nur die Orangen'], a: 0 },
        { q: 'Was bedeutet „lo llevo“ hier?', opts: ['ich nehme ihn', 'ich trage ihn', 'ich esse ihn'], a: 0 },
      ],
    ),
    gap('¿Los plátanos? No ___ como.', ['los', 'las', 'lo'], 0, 'Die Bananen? Ich esse sie nicht.'),
  ),
  test: ex(
    meaning('¿La cerveza? No la bebo.', ['Bier? Das trinke ich nicht.', 'Bier? Das trinke ich gern.', 'Wo ist das Bier?'], 0),
    gap('¿El café? ___ tomo con leche.', ['Lo', 'La', 'Los'], 0, 'Den Kaffee? Ich trinke ihn mit Milch.'),
    translate('Ich nehme es. (im Geschäft)', ['Me lo llevo.', 'Me llevo lo.', 'Lo me llevo.'], 0),
    compare(['¿Las fresas? Las compro.', '¿Las fresas? Compro las.'], 0),
    tf('¿La leche? La compro.', true, { de: 'Die Milch? Ich kaufe sie.' }),
  ),
  summary: [
    '`lo` (el …), `la` (la …), `los` (los …), `las` (las …)',
    'Das Pronomen steht vor dem Verb: `Lo compro.` `No la como.`',
    '`Me lo llevo.` = Ich nehme es. (im Geschäft)',
  ],
});

// ---------------------------------------------------------------------------
// Wortschatz

const desayuno = vocab({
  id: 'a1-k-desayuno',
  after: 'a1-queria',
  title: 'Frühstück',
  about: 'Frühstück in Spanien',
  words: [
    N('el', 'desayuno', 'Frühstück', 'de-sa-JU-no', ['Para el {desayuno} tomo café con leche.', 'Zum Frühstück trinke ich Milchkaffee.']),
    N('la', 'tostada', 'Toast (geröstetes Brot)', 'tos-TA-da', ['Quería una {tostada} con tomate, por favor.', 'Ich hätte gern einen Toast mit Tomate, bitte.']),
    N('el', 'aceite', 'Öl', 'a-THEJ-te', ['Tostada con tomate y {aceite}.', 'Toast mit Tomate und Öl.']),
    N('la', 'mantequilla', 'Butter', 'man-te-KI-ja', ['¿Tienes {mantequilla}?', 'Hast du Butter?'], { em: '🧈' }),
    N('la', 'mermelada', 'Marmelade', 'mer-me-LA-da', ['Pan con {mermelada}, por favor.', 'Brot mit Marmelade, bitte.']),
    N('el', 'azúcar', 'Zucker', 'a-THU-kar', ['Tomo el café sin {azúcar}.', 'Ich trinke den Kaffee ohne Zucker.']),
    N('el', 'yogur', 'Joghurt', 'jo-GUR', ['Los niños comen un {yogur}.', 'Die Kinder essen einen Joghurt.']),
    N('la', 'galleta', 'Keks', 'ga-JE-ta', ['Mi abuela tiene {galletas}.', 'Meine Großmutter hat Kekse.'], { em: '🍪' }),
    N('el', 'bocadillo', 'belegtes Brötchen', 'bo-ka-DI-jo', ['Un {bocadillo} de jamón, por favor.', 'Ein Schinkenbrötchen, bitte.'], { em: '🥖' }),
    N('el', 'churro', 'Churro (Spritzgebäck)', 'TSCHU-rro', ['Quería {churros} con chocolate.', 'Ich hätte gern Churros mit Schokolade.']),
    N('el', 'cruasán', 'Croissant', 'krwa-SAN', ['Un café y un {cruasán}, por favor.', 'Einen Kaffee und ein Croissant, bitte.'], { em: '🥐' }),
  ],
  notes: [
    {
      title: 'Frühstück in Spanien',
      text: [
        'In Spanien frühstückt man oft klein: einen Kaffee und eine `tostada` mit Tomate und Olivenöl – oder mit Butter und Marmelade.',
        'Am Wochenende gibt es manchmal `churros con chocolate`.',
      ],
    },
  ],
});

const obstGemuese = vocab({
  id: 'a1-k-obst-gemuese',
  after: 'a1-cantidades',
  title: 'Obst und Gemüse',
  about: 'Obst und Gemüse vom Markt',
  words: [
    N('la', 'fruta', 'Obst', 'FRU-ta', ['Como mucha {fruta}.', 'Ich esse viel Obst.']),
    N('la', 'verdura', 'Gemüse', 'ber-DU-ra', ['Necesito {verdura} para la cena.', 'Ich brauche Gemüse fürs Abendessen.'], { em: '🥦' }),
    N('la', 'pera', 'Birne', 'PE-ra', ['Quería un kilo de {peras}.', 'Ich hätte gern ein Kilo Birnen.'], { em: '🍐' }),
    N('la', 'uva', 'Weintraube', 'U-ba', ['Las {uvas} de España son muy buenas.', 'Die Trauben aus Spanien sind sehr gut.'], { em: '🍇' }),
    N('el', 'melocotón', 'Pfirsich', 'me-lo-ko-TON', ['Medio kilo de {melocotones}, por favor.', 'Ein halbes Kilo Pfirsiche, bitte.'], { em: '🍑' }),
    N('la', 'sandía', 'Wassermelone', 'san-DI-a', ['La {sandía} es muy grande.', 'Die Wassermelone ist sehr groß.'], { em: '🍉' }),
    N('la', 'piña', 'Ananas', 'PI-nja', ['Quería una {piña}, por favor.', 'Ich hätte gern eine Ananas, bitte.'], { em: '🍍' }),
    N('la', 'cebolla', 'Zwiebel', 'the-BO-ja', ['Necesito una {cebolla} para la sopa.', 'Ich brauche eine Zwiebel für die Suppe.'], { em: '🧅' }),
    N('la', 'lechuga', 'Kopfsalat', 'le-TSCHU-ga', ['Compro una {lechuga} y tomates.', 'Ich kaufe einen Kopfsalat und Tomaten.'], { em: '🥬' }),
    N('la', 'zanahoria', 'Karotte', 'tha-na-O-rja', ['Los niños comen {zanahorias}.', 'Die Kinder essen Karotten.'], { em: '🥕' }),
    N('el', 'pimiento', 'Paprika', 'pi-MJEN-to', ['Un kilo de {pimientos} rojos, por favor.', 'Ein Kilo rote Paprika, bitte.'], { em: '🫑' }),
    N('el', 'pepino', 'Gurke', 'pe-PI-no', ['El {pepino} es verde.', 'Die Gurke ist grün.'], { em: '🥒' }),
  ],
});

const comida = vocab({
  id: 'a1-k-comida',
  after: 'a1-precios',
  title: 'Essen',
  about: 'Gerichte und Lebensmittel',
  words: [
    N('la', 'comida', 'Essen / Mittagessen', 'ko-MI-da', ['La {comida} española es muy buena.', 'Das spanische Essen ist sehr gut.']),
    N('el', 'pollo', 'Hähnchen', 'PO-jo', ['¿Cuánto cuesta el {pollo}?', 'Wie viel kostet das Hähnchen?'], { em: '🍗' }),
    N('la', 'ternera', 'Rindfleisch / Kalbfleisch', 'ter-NE-ra', ['Medio kilo de {ternera}, por favor.', 'Ein halbes Kilo Rindfleisch, bitte.']),
    N('el', 'cerdo', 'Schwein / Schweinefleisch', 'THER-do', ['No como {cerdo}.', 'Ich esse kein Schweinefleisch.'], { em: '🐖' }),
    N('el', 'marisco', 'Meeresfrüchte', 'ma-RIS-ko', ['El {marisco} es bastante caro.', 'Meeresfrüchte sind ziemlich teuer.'], { em: '🦐' }),
    N('la', 'paella', 'Paella', 'pa-E-ja', ['Hoy comemos {paella}.', 'Heute essen wir Paella.'], { em: '🥘' }),
    N('la', 'tortilla', 'Tortilla (Kartoffel-Omelett)', 'tor-TI-ja', ['Quería un trozo de {tortilla}, por favor.', 'Ich hätte gern ein Stück Tortilla, bitte.']),
    N('la', 'ensalada', 'Salat (Gericht)', 'en-sa-LA-da', ['Una {ensalada} sin cebolla, por favor.', 'Einen Salat ohne Zwiebeln, bitte.'], { em: '🥗' }),
    N('la', 'sal', 'Salz', 'SAL', ['La sopa no tiene {sal}.', 'In der Suppe ist kein Salz.'], { em: '🧂', pl: '-' }),
    N('la', 'pasta', 'Nudeln', 'PAS-ta', ['¿Cocinas {pasta} hoy?', 'Kochst du heute Nudeln?'], { em: '🍝', pl: '-' }),
    N('el', 'chorizo', 'Chorizo (Paprikawurst)', 'tscho-RI-tho', ['Cien gramos de {chorizo}, por favor.', '100 Gramm Chorizo, bitte.']),
    N('la', 'hamburguesa', 'Hamburger', 'am-bur-GE-sa', ['Quería una {hamburguesa} sin queso.', 'Ich hätte gern einen Hamburger ohne Käse.'], { em: '🍔' }),
  ],
  notes: [
    {
      title: 'Achtung',
      text: [
        '`la tortilla` ist in Spanien ein dickes Omelett mit Kartoffeln – keine mexikanische Teigfladen.',
        '`la sal` (das Salz) ist im Spanischen weiblich.',
        '`la comida` heißt Essen – und auch Mittagessen, die wichtigste Mahlzeit des Tages.',
      ],
    },
  ],
});

const bebidas = vocab({
  id: 'a1-k-bebidas',
  after: 'a1-precios',
  title: 'Getränke',
  about: 'Getränke in Bar und Café',
  words: [
    N('la', 'cerveza', 'Bier', 'ther-BE-tha', ['Una {cerveza}, por favor.', 'Ein Bier, bitte.'], { em: '🍺' }),
    N('la', 'caña', 'kleines Bier vom Fass', 'KA-nja', ['Quería una {caña}, por favor.', 'Ich hätte gern ein kleines Bier, bitte.']),
    N('el', 'refresco', 'Erfrischungsgetränk / Limo', 'rre-FRES-ko', ['Los niños toman un {refresco}.', 'Die Kinder trinken eine Limo.']),
    N('el', 'té', 'Tee', 'TE', ['Un {té} con leche, por favor.', 'Einen Tee mit Milch, bitte.'], { em: '🍵', pl: 'tés' }),
    N('el', 'hielo', 'Eis (Eiswürfel)', 'JE-lo', ['¿Con {hielo}? – Sí, por favor.', 'Mit Eis? – Ja, bitte.'], { em: '🧊' }),
    A('tinto', 'rot (Wein)', 'TIN-to', ['Una copa de vino {tinto}.', 'Ein Glas Rotwein.']),
    N('el', 'cava', 'Cava (spanischer Sekt)', 'KA-ba', ['Una botella de {cava}, por favor.', 'Eine Flasche Cava, bitte.'], { em: '🥂' }),
    P('con gas', 'mit Kohlensäure', 'kon GAS', ['Agua {con gas}, por favor.', 'Wasser mit Kohlensäure, bitte.']),
    P('café solo', 'Espresso (schwarzer Kaffee)', 'ka-FE SO-lo', ['Un {café solo}, por favor.', 'Einen Espresso, bitte.']),
    N('el', 'cortado', 'Kaffee mit etwas Milch', 'kor-TA-do', ['Quería un {cortado}.', 'Ich hätte gern einen Cortado.']),
    N('la', 'copa', 'Glas (mit Stiel) / Drink', 'KO-pa', ['Una {copa} de cava, por favor.', 'Ein Glas Cava, bitte.'], { em: '🍸' }),
    N('el', 'batido', 'Milchshake', 'ba-TI-do', ['Los niños toman un {batido} de chocolate.', 'Die Kinder trinken einen Schokoladen-Milchshake.']),
  ],
  notes: [
    {
      title: 'Kaffee in Spanien',
      text: [
        '`café solo` ist ein Espresso, `cortado` ein Espresso mit etwas Milch, `café con leche` ein Milchkaffee.',
        'Ein Bier vom Fass bestellt man oft als `una caña` – ein kleines Glas.',
      ],
    },
  ],
});

const tiendas = vocab({
  id: 'a1-k-tiendas',
  after: 'a1-este',
  title: 'Geschäfte',
  about: 'Läden und Einkaufen',
  words: [
    N('el', 'supermercado', 'Supermarkt', 'su-per-mer-KA-do', ['Compro la leche en el {supermercado}.', 'Ich kaufe die Milch im Supermarkt.']),
    N('el', 'mercado', 'Markt', 'mer-KA-do', ['En el {mercado} la fruta es muy buena.', 'Auf dem Markt ist das Obst sehr gut.']),
    N('la', 'panadería', 'Bäckerei', 'pa-na-de-RI-a', ['Compramos pan en la {panadería}.', 'Wir kaufen Brot in der Bäckerei.']),
    N('la', 'carnicería', 'Metzgerei', 'kar-ni-the-RI-a', ['En la {carnicería} compro pollo.', 'In der Metzgerei kaufe ich Hähnchen.']),
    N('la', 'frutería', 'Obst- und Gemüseladen', 'fru-te-RI-a', ['Estas fresas son de la {frutería}.', 'Diese Erdbeeren sind aus dem Obstladen.']),
    N('la', 'pescadería', 'Fischgeschäft', 'pes-ka-de-RI-a', ['El pescado de esta {pescadería} es muy bueno.', 'Der Fisch aus diesem Fischgeschäft ist sehr gut.']),
    N('la', 'librería', 'Buchhandlung', 'li-bre-RI-a', ['Compro un libro en la {librería}.', 'Ich kaufe ein Buch in der Buchhandlung.']),
    N('la', 'caja', 'Kasse', 'KA-cha', ['Pago en la {caja}.', 'Ich bezahle an der Kasse.']),
    N('la', 'bolsa', 'Tüte / Tasche', 'BOL-sa', ['¿Necesita una {bolsa}? – No, gracias.', 'Brauchen Sie eine Tüte? – Nein, danke.']),
    N('el', 'cliente', 'Kunde', 'KLJEN-te', ['La tienda tiene muchos {clientes}.', 'Der Laden hat viele Kunden.']),
    N('el', 'centro comercial', 'Einkaufszentrum', 'THEN-tro ko-mer-THJAL', ['El {centro comercial} está lejos.', 'Das Einkaufszentrum ist weit weg.'], {
      em: '🏬',
      pl: 'centros comerciales',
    }),
    P('en efectivo', 'bar (mit Bargeld)', 'en e-fek-TI-bo', ['¿Con tarjeta o {en efectivo}?', 'Mit Karte oder bar?']),
  ],
  notes: [
    {
      title: 'Falscher Freund: librería',
      text: ['`la librería` ist die **Buchhandlung**. Eine Bibliothek heißt anders – das lernst du später.'],
    },
  ],
});

const restaurante = vocab({
  id: 'a1-k-restaurante',
  after: 'a1-lo-la',
  title: 'Im Restaurant',
  about: 'Bestellen, essen und bezahlen',
  words: [
    N('el', 'camarero', 'Kellner', 'ka-ma-RE-ro', ['El {camarero} es muy amable.', 'Der Kellner ist sehr freundlich.']),
    N('la', 'camarera', 'Kellnerin', 'ka-ma-RE-ra', ['¿Dónde está la {camarera}?', 'Wo ist die Kellnerin?']),
    N('la', 'carta', 'Speisekarte', 'KAR-ta', ['La {carta}, por favor.', 'Die Speisekarte, bitte.']),
    N('el', 'menú', 'Menü', 'me-NU', ['El {menú} del día cuesta doce euros.', 'Das Tagesmenü kostet zwölf Euro.']),
    N('el', 'plato', 'Teller / Gericht / Gang', 'PLA-to', ['¿Qué {plato} quieres?', 'Welches Gericht möchtest du?']),
    N('el', 'postre', 'Nachtisch', 'POS-tre', ['De {postre}, quería fruta.', 'Zum Nachtisch hätte ich gern Obst.'], { em: '🍮' }),
    N('la', 'cuenta', 'Rechnung', 'KWEN-ta', ['La {cuenta}, por favor.', 'Die Rechnung, bitte.'], { em: '🧾' }),
    N('la', 'propina', 'Trinkgeld', 'pro-PI-na', ['Aquí tiene: la cuenta y la {propina}.', 'Bitte schön: die Rechnung und das Trinkgeld.']),
    N('la', 'tapa', 'Tapa (kleine Portion)', 'TA-pa', ['Una caña y una {tapa}, por favor.', 'Ein kleines Bier und eine Tapa, bitte.']),
    N('la', 'ración', 'Portion (zum Teilen)', 'rra-THJON', ['Una {ración} de jamón, por favor.', 'Eine Portion Schinken, bitte.']),
    V('reservar', 'reservo', 'reserva', 'reservieren', 'rre-ser-BAR', ['Quería {reservar} una mesa.', 'Ich möchte einen Tisch reservieren.']),
    V('pedir', 'pido', 'pide', 'bestellen / bitten um', 'pe-DIR', ['Yo {pido} el menú del día.', 'Ich bestelle das Tagesmenü.']),
  ],
  notes: [
    {
      title: 'Essen gehen in Spanien',
      text: [
        'Mittagessen (`la comida`) gibt es meist zwischen 14 und 15 Uhr, Abendessen (`la cena`) oft erst ab 21 Uhr.',
        'Viele Restaurants haben mittags ein `menú del día`: erster Gang, zweiter Gang, Nachtisch und Getränk zu einem festen Preis.',
        'Trinkgeld (`la propina`) ist in Spanien freiwillig. Viele lassen ein paar Münzen liegen.',
      ],
    },
  ],
});

export const A1_CH6: ChapterDef = {
  id: 'a1-6',
  title: 'Einkaufen und Essen',
  description: 'Höflich bitten, Mengen, Preise, `este` und `ese`, `lo` und `la` – im Laden, am Markt und im Restaurant.',
  topics: [
    { id: 'a1-6-1', title: 'Im Laden und am Markt', lessons: [queria, cantidades, precios] },
    { id: 'a1-6-2', title: 'Auswählen und bestellen', lessons: [este, loLa] },
  ],
};

export const A1_CH6_VOCAB: Lesson[] = [desayuno, obstGemuese, comida, bebidas, tiendas, restaurante];
