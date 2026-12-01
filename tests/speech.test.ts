// Anhören: Vorlesetexte aller Wörter, Wahl der spanischen Stimme (es-ES bevorzugt) und Verhalten von speak()
// mit nachgebildeten Stimmen.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readyLessons } from '../src/content';
import { isSpainVoice, pickSpanishVoice, speechText, voiceScore, type VoiceLike } from '../src/ui/speech';

describe('Anhören: Vorlesetext', () => {
  const cases: [string, string | undefined, string][] = [
    ['mesa', 'la', 'la mesa'],
    ['hola', undefined, 'hola'],
    ['Esto es …', undefined, 'Esto es'],
    ['¿Cuántos años …?', undefined, '¿Cuántos años?'],
    ['… al aparato', undefined, 'al aparato'],
    ['Querido … / Querida …', undefined, 'Querido, Querida'],
    ['buenos días / buenas tardes', undefined, 'buenos días, buenas tardes'],
    ['¿Sabe usted …?', undefined, '¿Sabe usted?'],
    ['¡Hola, …!', undefined, '¡Hola!'],
    ['por un lado …, por otro …', undefined, 'por un lado, por otro'],
    ['por ejemplo (p. ej.)', undefined, 'por ejemplo'],
    ['la inteligencia artificial (IA)', undefined, 'la inteligencia artificial'],
    ['Yo {quiero} un café.', undefined, 'Yo quiero un café.'],
    ['[s:Yo] [v:hablo] español.', undefined, 'Yo hablo español.'],
    ['Me llamo ___.', undefined, 'Me llamo.'],
  ];
  for (const [es, art, want] of cases) {
    it(`${art ? art + ' ' : ''}${es} → ${want}`, () => expect(speechText(es, art)).toBe(want));
  }

  it('jedes Wort und jeder Beispielsatz aller Lektionen ergibt einen sauberen Vorlesetext', () => {
    const bad: string[] = [];
    let n = 0;
    for (const l of readyLessons) {
      for (const w of l.words) {
        n++;
        const t = speechText(w.es, w.art);
        if (!t || /[…()/_{}[\]]|\.\.\.|\s{2}|^[,.;:!?]|[,;:]$/.test(t) || !/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(t)) bad.push(`${l.id}/${w.id}: "${t}"`);
        if (w.art && !t.startsWith(`${w.art} `)) bad.push(`${l.id}/${w.id}: Artikel fehlt in "${t}"`);
        if (w.ex) {
          const e = speechText(w.ex.es);
          if (!e || /[…()/_{}[\]]|\s{2}/.test(e)) bad.push(`${l.id}/${w.id} (Beispiel): "${e}"`);
        }
      }
    }
    expect(n).toBeGreaterThanOrEqual(10);
    expect(bad).toEqual([]);
  });
});

describe('Anhören: Wahl der Stimme', () => {
  it('nimmt nie eine nicht-spanische Stimme – auch keine katalanische, baskische oder galicische', () => {
    const others: VoiceLike[] = [
      { name: 'Samantha', lang: 'en-US' },
      { name: 'Anna', lang: 'de-DE' },
      { name: 'Montse', lang: 'ca-ES' },
      { name: 'Miren', lang: 'eu-ES' },
      { name: 'Carmela', lang: 'gl-ES' },
    ];
    expect(pickSpanishVoice(others)).toBeUndefined();
    for (const v of others) expect(voiceScore(v), v.lang).toBeNull();
    expect(pickSpanishVoice([])).toBeUndefined();
  });

  it('erkennt spanische Stimmen in allen Schreibweisen', () => {
    expect(voiceScore({ name: 'X', lang: 'es' })).not.toBeNull();
    expect(isSpainVoice({ name: 'Jorge', lang: 'es_ES' })).toBe(true);
    expect(isSpainVoice({ name: 'Jorge', lang: 'ES-es' })).toBe(true);
    expect(isSpainVoice({ name: 'Paulina', lang: 'es-MX' })).toBe(false);
  });

  it('bevorzugt Mónica (es-ES) vor Spaßstimmen und fremden Sprachen', () => {
    const v = pickSpanishVoice([
      { name: 'Samantha', lang: 'en-US', localService: true },
      { name: 'Eddy (Español (España))', lang: 'es-ES', localService: true },
      { name: 'Grandma (Español (España))', lang: 'es-ES', localService: true },
      { name: 'Mónica', lang: 'es-ES', localService: true },
    ]);
    expect(v?.name).toBe('Mónica');
  });

  it('eine Stimme aus Spanien hat immer Vorrang – auch vor einer besseren aus Mexiko', () => {
    expect(pickSpanishVoice([{ name: 'Paulina (Enhanced)', lang: 'es-MX', localService: true }, { name: 'Jorge', lang: 'es-ES' }])?.name).toBe('Jorge');
    expect(pickSpanishVoice([{ name: 'Paulina', lang: 'es-MX' }, { name: 'Eddy', lang: 'es-ES' }])?.name).toBe('Eddy');
  });

  it('unter den Stimmen aus Spanien: verbesserte Qualität vor einfacher', () => {
    expect(pickSpanishVoice([{ name: 'Mónica', lang: 'es-ES', localService: true }, { name: 'Mónica (Enhanced)', lang: 'es-ES', localService: true }])?.name).toBe('Mónica (Enhanced)');
  });

  it('ohne Stimme aus Spanien: eine andere spanische Stimme als Ersatz', () => {
    const v = pickSpanishVoice([{ name: 'Samantha', lang: 'en-US' }, { name: 'Paulina', lang: 'es-MX' }]);
    expect(v?.name).toBe('Paulina');
    expect(isSpainVoice(v!)).toBe(false);
  });

  it('nimmt eine Spaßstimme nur, wenn es keine andere spanische Stimme aus Spanien gibt', () => {
    expect(pickSpanishVoice([{ name: 'Eddy', lang: 'es-ES' }, { name: 'Samantha', lang: 'en-US' }])?.name).toBe('Eddy');
  });
});

// ---------------------------------------------------------------------------
// speak() mit nachgebildeter Sprachausgabe (wie im Browser, nur ohne Ton)

class FakeUtterance {
  text: string;
  lang = '';
  voice: VoiceLike | null = null;
  rate = 1;
  pitch = 1;
  volume = 1;
  onstart: (() => void) | null = null;
  onend: (() => void) | null = null;
  onerror: ((e: unknown) => void) | null = null;
  constructor(text: string) {
    this.text = text;
  }
}

function fakeSpeech(voices: VoiceLike[]) {
  const spoken: FakeUtterance[] = [];
  const synth = {
    speaking: false,
    pending: false,
    paused: false,
    getVoices: () => voices,
    speak: (u: FakeUtterance) => spoken.push(u),
    cancel: () => undefined,
    resume: () => undefined,
    addEventListener: () => undefined,
  };
  vi.stubGlobal('window', { speechSynthesis: synth, SpeechSynthesisUtterance: FakeUtterance, setTimeout: () => 0 });
  return spoken;
}

/** speech.ts merkt sich die Stimmen – für jeden Fall frisch laden. */
async function freshSpeech() {
  vi.resetModules();
  return import('../src/ui/speech');
}

describe('Anhören: speak()', () => {
  beforeEach(() => vi.unstubAllGlobals());
  afterEach(() => vi.unstubAllGlobals());

  it('liest mit der Stimme aus Spanien vor', async () => {
    const spoken = fakeSpeech([
      { name: 'Paulina', lang: 'es-MX', localService: true },
      { name: 'Mónica', lang: 'es-ES', localService: true },
      { name: 'Anna', lang: 'de-DE', localService: true },
    ]);
    const { speak, SPEECH_RATE } = await freshSpeech();
    expect(speak('la mesa', { rate: SPEECH_RATE.langsam })).toBe('ok');
    expect(spoken).toHaveLength(1);
    expect(spoken[0]).toMatchObject({ text: 'la mesa', lang: 'es-ES', rate: 0.6 });
    expect(spoken[0].voice?.name).toBe('Mónica');
  });

  it('ohne Stimme aus Spanien: Ersatzstimme mit Hinweis (ok-fallback)', async () => {
    const spoken = fakeSpeech([{ name: 'Paulina', lang: 'es-MX' }, { name: 'Samantha', lang: 'en-US' }]);
    const { speak } = await freshSpeech();
    expect(speak('hola')).toBe('ok-fallback');
    expect(spoken[0]).toMatchObject({ lang: 'es-MX' });
    expect(spoken[0].voice?.name).toBe('Paulina');
  });

  it('ohne spanische Stimme wird nichts vorgelesen – keine falsche Aussprache', async () => {
    const spoken = fakeSpeech([{ name: 'Anna', lang: 'de-DE' }, { name: 'Samantha', lang: 'en-US' }]);
    const { speak } = await freshSpeech();
    expect(speak('hola')).toBe('no-spanish-voice');
    expect(spoken).toHaveLength(0);
  });

  it('meldet das Gerät noch keine Stimmen, wird mit Sprache es-ES vorgelesen', async () => {
    const spoken = fakeSpeech([]);
    const { speak } = await freshSpeech();
    expect(speak('gracias')).toBe('ok');
    expect(spoken[0]).toMatchObject({ lang: 'es-ES', voice: null });
  });

  it('ohne Sprachausgabe im Browser: unsupported', async () => {
    vi.stubGlobal('window', {});
    const { speak, speechSupported } = await freshSpeech();
    expect(speechSupported()).toBe(false);
    expect(speak('hola')).toBe('unsupported');
  });
});
