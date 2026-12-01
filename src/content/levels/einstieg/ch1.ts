// Einstieg – Kapitel 1: Hallo, Spanisch! (Platzhalter-Inhalt für das Grundgerüst)
// Wird mit der Etappe „Einstieg“ durch den vollständigen Einstiegskurs ersetzt.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { ex, meaning, order, other, phrase, read, situation, tf } from '../../helpers';

// ---------------------------------------------------------------------------
const hola = lesson({
  id: 'e-hola',
  title: 'Hallo und danke – erste Wörter',
  goal: 'Du lernst deine ersten 10 spanischen Wörter: grüßen, danken, ja und nein sagen.',
  intro: [
    'Willkommen! In dieser ersten Lektion fangen wir ganz einfach an.',
    'Jede Sprache hat Wörter. Auf Deutsch sagst du **Hallo**, auf Spanisch `hola`. Beide Wörter bedeuten dasselbe.',
    'Vielleicht kennst du einige dieser Wörter schon aus dem Urlaub.',
  ],
  words: [
    other('hola', 'hola', 'hallo', {
      aus: 'O-la',
      em: '👋',
      cat: 'gruss',
      note: 'Das **h** spricht man im Spanischen nie. `hola` klingt also wie [O-la].',
    }),
    other('adios', 'adiós', 'tschüss / auf Wiedersehen', { aus: 'a-DJOS', cat: 'gruss' }),
    phrase('buenos-dias', 'buenos días', 'guten Morgen / guten Tag (vormittags)', { aus: 'BWE-nos DI-as', em: '🌅', cat: 'gruss' }),
    phrase('buenas-tardes', 'buenas tardes', 'guten Tag (nachmittags)', {
      aus: 'BWE-nas TAR-des',
      em: '☀️',
      cat: 'gruss',
      note: 'In Spanien isst man spät zu Mittag. `buenas tardes` sagt man nach dem Mittagessen (etwa ab 14 Uhr), bis es dunkel wird.',
    }),
    phrase('buenas-noches', 'buenas noches', 'guten Abend / gute Nacht', { aus: 'BWE-nas NO-tsches', em: '🌙', cat: 'gruss' }),
    other('si', 'sí', 'ja', { aus: 'SI', em: '✅', cat: 'antwort' }),
    other('no', 'no', 'nein', { aus: 'NO', em: '❌', cat: 'antwort' }),
    other('gracias', 'gracias', 'danke', { aus: 'GRA-thjas', em: '🙏', cat: 'hoeflich' }),
    phrase('por-favor', 'por favor', 'bitte (wenn du um etwas bittest)', { aus: 'por fa-BOR', cat: 'hoeflich' }),
    phrase('de-nada', 'de nada', 'gern geschehen / bitte (als Antwort auf danke)', {
      aus: 'de NA-da',
      cat: 'hoeflich',
      note: 'Das deutsche **bitte** hat zwei Bedeutungen. Wenn du um etwas bittest: `por favor`. Als Antwort auf `gracias`: `de nada`.',
    }),
  ],
  skills: [{ id: 'e-gruessen', title: 'Grüßen, danken, ja und nein sagen', type: 'vocab' }],
  explain: [
    {
      title: 'Was ist ein Wort?',
      text: [
        'Wenn wir sprechen und schreiben, benutzen wir Wörter. Jedes Wort hat eine **Bedeutung**.',
        'Zum Beispiel ist **Hallo** ein Wort. Wir sagen es, wenn wir jemanden treffen.',
        'Auch das Spanische hat Wörter. Das deutsche **Hallo** heißt auf Spanisch `hola`.',
      ],
      pairs: [
        { de: 'Hallo', es: 'hola' },
        { de: 'ja', es: 'sí' },
        { de: 'nein', es: 'no' },
      ],
    },
    {
      title: 'Grüßen zu jeder Tageszeit',
      text: ['Im Spanischen gibt es drei Grüße für die Tageszeiten. Achte darauf, wann man sie sagt:'],
      table: {
        head: ['Spanisch', 'Deutsch', 'Wann?'],
        rows: [
          ['buenos días', 'guten Morgen / guten Tag', 'bis zum Mittagessen'],
          ['buenas tardes', 'guten Tag', 'nach dem Mittagessen (etwa ab 14 Uhr)'],
          ['buenas noches', 'guten Abend / gute Nacht', 'wenn es dunkel ist'],
        ],
        esCols: [0],
      },
      tip: 'In Spanien isst man spät: zu Mittag oft um 14 Uhr, zu Abend oft erst um 21 Uhr. Danach richten sich auch die Grüße.',
    },
    {
      title: 'Die Schrift in eckigen Klammern',
      text: [
        'Unter den Wörtern siehst du eine Schrift in eckigen Klammern, zum Beispiel: `gracias` [GRA-thjas].',
        'Das ist die **ungefähre Aussprache** in deutschen Buchstaben. Die **betonte Silbe** steht in Großbuchstaben.',
        '**th** sprichst du wie im Englischen: Die Zunge berührt kurz die oberen Zähne.',
      ],
      tip: 'Die Aussprachehilfe musst du nicht auswendig lernen. Sie hilft dir nur beim Lesen.',
    },
    {
      title: '**bitte** heißt auf Spanisch zweimal anders',
      text: ['Wenn du um etwas bittest, sagst du `por favor`.', 'Wenn jemand `gracias` sagt, antwortest du `de nada` (gern geschehen).'],
      examples: [
        { es: 'Sí, por favor.', de: 'Ja, bitte.' },
        { es: 'Gracias. – De nada.', de: 'Danke. – Gern geschehen.' },
      ],
      warn: 'Viele Deutschsprachige antworten auf `gracias` mit `por favor`. Das ist falsch. Richtig ist `de nada`.',
    },
  ],
  practice: ex(
    situation('Du triffst eine Freundin. Was sagst du?', ['Hola.', 'Adiós.', 'No.'], 0),
    situation('Deine Freundin geht nach Hause. Was sagst du?', ['Adiós.', 'Hola.', 'De nada.'], 0),
    situation('Es ist 9 Uhr morgens. Du kommst zur Arbeit. Was sagst du?', ['Buenos días.', 'Buenas noches.', 'De nada.'], 0),
    situation('Es ist 17 Uhr. Du triffst deinen Nachbarn. Was sagst du?', ['Buenas tardes.', 'Buenos días.', 'Por favor.'], 0, {
      why: 'Nach dem Mittagessen sagt man in Spanien `buenas tardes`.',
    }),
    situation('Jemand gibt dir ein Glas Wasser. Du möchtest dich bedanken.', ['Gracias.', 'Por favor.', 'No.'], 0),
    situation('Jemand sagt zu dir „Gracias“. Was antwortest du?', ['De nada.', 'Adiós.', 'Por favor.'], 0, {
      why: 'Auf `gracias` antwortest du mit `de nada` (gern geschehen).',
    }),
    meaning('Sí, gracias.', ['Ja, danke.', 'Nein, danke.', 'Ja, bitte.'], 0),
    meaning('No, gracias.', ['Nein, danke.', 'Ja, danke.', 'Tschüss.'], 0),
    meaning('Sí, por favor.', ['Ja, bitte.', 'Nein, bitte.', 'Ja, danke.'], 0),
    order('Sí, gracias.', 'Ja, danke.'),
    order('Hola, buenas tardes.', 'Hallo, guten Tag.'),
    tf('Gracias.', true, { de: 'Danke.' }),
    tf('Adiós.', false, { de: 'Hallo.' }, { why: '`adiós` = tschüss. **Hallo** = `hola`.' }),
  ),
  review: ex(
    read({ dialog: [{ who: 'Anna', es: 'Hola.' }, { who: 'Carmen', es: 'Hola, buenos días.' }] }, [
      { q: 'Was sagen Anna und Carmen?', opts: ['Hallo.', 'Tschüss.', 'Danke.'], a: 0 },
    ]),
    read({ dialog: [{ who: 'Anna', es: 'Gracias.' }, { who: 'Carmen', es: 'De nada.' }] }, [
      { q: 'Was sagt Carmen?', opts: ['Gern geschehen.', 'Danke.', 'Nein.'], a: 0 },
    ]),
    situation('Ein Nachbar hält dir die Tür auf. Bedanke dich.', ['Gracias.', 'Adiós.', 'Sí.'], 0),
  ),
  test: ex(
    situation('Du hast im Laden bezahlt. Die Verkäuferin sagt „Gracias“. Was sagst du?', ['De nada.', 'Hola.', 'Sí.'], 0),
    situation('Jemand möchte dir helfen, aber du brauchst keine Hilfe. Was sagst du höflich?', ['No, gracias.', 'Sí, por favor.', 'Adiós.'], 0),
    situation('Jemand möchte dir helfen, und du freust dich darüber. Was sagst du?', ['Sí, por favor.', 'No, gracias.', 'Hola.'], 0),
    situation('Es ist 22 Uhr. Du gehst schlafen. Was sagst du zu deiner Familie?', ['Buenas noches.', 'Buenos días.', 'Buenas tardes.'], 0),
    meaning('Adiós.', ['Tschüss.', 'Hallo.', 'Bitte.'], 0),
    tf('Hola.', true, { de: 'Hallo.' }),
    tf('De nada.', false, { de: 'Danke.' }, { why: '**Danke** = `gracias`. `de nada` = gern geschehen.' }),
  ),
  summary: [
    'Jedes Wort hat eine Bedeutung: `hola` = hallo, `adiós` = tschüss.',
    '`sí` = ja, `no` = nein',
    'Grüße: `buenos días`, `buenas tardes`, `buenas noches`',
    '`gracias` = danke, `por favor` = bitte, `de nada` = gern geschehen',
  ],
});

export const CH1: ChapterDef = {
  id: 'e1',
  title: 'Hallo, Spanisch!',
  description: 'Grüßen, danken, ja und nein sagen – deine ersten spanischen Wörter.',
  topics: [{ id: 'e1-1', title: 'Erste Wörter', lessons: [hola] }],
};
