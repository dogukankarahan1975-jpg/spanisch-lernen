// Anhören: nutzt die eingebaute Sprachausgabe des Geräts (Web Speech API).
// Kostenlos, ohne Konto, ohne Server, ohne Schlüssel. Auf dem iPhone spricht eine spanische iOS-Stimme
// (läuft auf dem Gerät, also auch ohne Internet). Kein Mikrofon, keine Aufnahme – nur Vorlesen.
//
// Gelernt wird europäisches Spanisch: Stimmen aus Spanien (es-ES) haben immer Vorrang. Andere spanische Stimmen
// (es-MX, es-US …) sind nur Ersatz, mit Hinweis. Eine nicht-spanische Stimme wird nie benutzt.

export type SpeakResult = 'ok' | 'ok-fallback' | 'unsupported' | 'no-spanish-voice';

/** Vorlesetempo: etwas langsamer als normal, damit man jedes Wort gut hört. */
export const SPEECH_RATE = { normal: 0.9, langsam: 0.6 } as const;

/**
 * Text, der vorgelesen wird: Artikel + Wort, ohne Platzhalter („…“, „___“), ohne Klammerzusätze;
 * „/“ wird zur Pause („buenos días / buenas tardes“ → „buenos días, buenas tardes“).
 */
export function speechText(es: string, art?: string): string {
  return (art ? `${art} ${es}` : es)
    .replace(/\[[vsadtkn]:([^\]]*)\]/g, '$1')
    .replace(/[{}*`]/g, '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/…|\.{3}/g, ' ')
    .replace(/_{2,}/g, ' ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s+([,.!?;:])/g, '$1')
    .replace(/[,;:]+(?=[,.!?;:])/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[,;:\s]+/, '')
    .replace(/[,;:\s]+$/, '');
}

export interface VoiceLike {
  name: string;
  lang: string;
  localService?: boolean;
}

const GOOD_QUALITY = /premium|enhanced|erweitert|verbessert|mejorad|neural|natural/i;
const KNOWN_GOOD = /\b(m[oó]nica|jorge|marisol|helena|laura|pablo|elvira|[aá]lvaro|luc[ií]a)\b|google español/i;
/** Spaß- und Roboterstimmen (iOS/macOS) nur, wenn es nichts anderes gibt. */
const NOVELTY = /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;

const langOf = (v: VoiceLike) => (v.lang || '').toLowerCase().replace('_', '-');

/** Stimme aus Spanien (es-ES)? */
export function isSpainVoice(v: VoiceLike): boolean {
  return langOf(v) === 'es-es';
}

/** Bewertung einer Stimme; `null` = keine spanische Stimme. Stimmen aus Spanien stehen immer vor allen anderen. */
export function voiceScore(v: VoiceLike): number | null {
  const lang = langOf(v);
  if (lang !== 'es' && !lang.startsWith('es-')) return null;
  let s = isSpainVoice(v) ? 100 : 0;
  if (GOOD_QUALITY.test(v.name)) s += 3;
  if (KNOWN_GOOD.test(v.name)) s += 2;
  if (v.localService) s += 1;
  if (NOVELTY.test(v.name)) s -= 6;
  return s;
}

/** Beste spanische Stimme (es-ES bevorzugt) – oder `undefined`, wenn keine spanische Stimme da ist. */
export function pickSpanishVoice<T extends VoiceLike>(voices: readonly T[]): T | undefined {
  let best: T | undefined;
  let bestScore = -Infinity;
  for (const v of voices) {
    const s = voiceScore(v);
    if (s !== null && s > bestScore) {
      best = v;
      bestScore = s;
    }
  }
  return best;
}

// ---------------- Browser ----------------

/** 0,1 Sekunden Stille (WAV). */
const SILENT_WAV = 'data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
let silentAudio: HTMLAudioElement | null = null;

/**
 * iPhone: Die Sprachausgabe ist sonst bei eingeschaltetem Stummschalter oft nicht zu hören.
 * Wir schalten die Audio-Sitzung der Seite auf „Wiedergabe“ (Safari ab iOS 16.4) und spielen
 * im selben Tipp kurz Stille ab – beides sorgt dafür, dass der Ton wie bei einem Video kommt.
 */
function prepareAudio(): void {
  try {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession && nav.audioSession.type !== 'playback') nav.audioSession.type = 'playback';
  } catch {
    /* nicht unterstützt */
  }
  try {
    if (!silentAudio) {
      silentAudio = new Audio(SILENT_WAV);
      silentAudio.setAttribute('playsinline', '');
    }
    silentAudio.currentTime = 0;
    const p = silentAudio.play();
    if (p && typeof p.catch === 'function') p.catch(() => undefined);
  } catch {
    /* ohne Audio-Element geht es auch */
  }
}

let cachedVoices: SpeechSynthesisVoice[] = [];
/** Laufende Äußerung festhalten (sonst bricht manchmal die Wiedergabe ab). */
let current: SpeechSynthesisUtterance | null = null;

function synth(): SpeechSynthesis | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') return null;
  return window.speechSynthesis;
}

export function speechSupported(): boolean {
  return synth() !== null;
}

function loadVoices(s: SpeechSynthesis): SpeechSynthesisVoice[] {
  try {
    const v = s.getVoices();
    if (v.length) cachedVoices = v;
  } catch {
    /* manche Browser werfen hier */
  }
  return cachedVoices;
}

/** Beim Start aufrufen: Manche Browser liefern die Stimmen erst nach einem Moment. */
export function initSpeech(): void {
  const s = synth();
  if (!s) return;
  loadVoices(s);
  try {
    s.addEventListener('voiceschanged', () => loadVoices(s));
  } catch {
    /* ältere Browser */
  }
}

/** Die Stimme, mit der vorgelesen wird (für die Anzeige in den Einstellungen). */
export function spanishVoice(): SpeechSynthesisVoice | undefined {
  const s = synth();
  return s ? pickSpanishVoice(loadVoices(s)) : undefined;
}

/** Alle spanischen Stimmen des Geräts (für die Anzeige in den Einstellungen). */
export function spanishVoices(): SpeechSynthesisVoice[] {
  const s = synth();
  return s ? loadVoices(s).filter((v) => voiceScore(v) !== null) : [];
}

export interface SpeakOptions {
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
  /** Die Ausgabe hat nach einigen Sekunden nicht begonnen (z. B. Stummschalter, keine Stimme geladen). */
  onNoStart?: () => void;
}

/** So lange warten wir, bis die Ausgabe beginnen muss. */
const START_TIMEOUT = 1800;

/**
 * Liest `text` auf Spanisch vor. Direkt im Tipp-Ereignis aufrufen (das iPhone spielt sonst nichts ab).
 * Gibt es auf dem Gerät Stimmen, aber keine spanische, wird nichts vorgelesen – eine falsche
 * Aussprache (z. B. mit deutscher oder englischer Stimme) wäre schlimmer als keine.
 * `ok-fallback`: vorgelesen mit einer spanischen Stimme, die nicht aus Spanien ist.
 */
export function speak(text: string, opts: SpeakOptions = {}): SpeakResult {
  const s = synth();
  if (!s || !text) return 'unsupported';
  const voices = loadVoices(s);
  const voice = pickSpanishVoice(voices);
  if (!voice && voices.length > 0) return 'no-spanish-voice';
  prepareAudio();
  let started = false;
  const attempt = (useVoice: boolean): SpeechSynthesisUtterance => {
    const u = new window.SpeechSynthesisUtterance(text);
    u.lang = (useVoice && voice?.lang) || 'es-ES';
    if (useVoice && voice) u.voice = voice;
    u.rate = opts.rate ?? SPEECH_RATE.normal;
    u.pitch = 1;
    u.volume = 1;
    u.onstart = () => {
      started = true;
      opts.onStart?.();
    };
    u.onend = () => {
      started = true;
      if (current === u) current = null;
      opts.onEnd?.();
    };
    u.onerror = (e) => {
      started = true;
      if (current === u) current = null;
      const err = (e as SpeechSynthesisErrorEvent).error;
      if (err === 'interrupted' || err === 'canceled') opts.onEnd?.();
      else opts.onError?.();
    };
    current = u;
    s.speak(u);
    if (s.paused) s.resume();
    return u;
  };
  try {
    if (s.speaking || s.pending) s.cancel();
    const first = attempt(Boolean(voice));
    // Beginnt die Ausgabe nicht: einmal mit der Standardstimme des Geräts versuchen, sonst Hinweis.
    window.setTimeout(() => {
      if (started || current !== first || s.speaking) return;
      if (voice) {
        s.cancel();
        const second = attempt(false);
        window.setTimeout(() => {
          if (!started && current === second && !s.speaking) opts.onNoStart?.();
        }, START_TIMEOUT);
      } else opts.onNoStart?.();
    }, START_TIMEOUT);
    return voice && !isSpainVoice(voice) ? 'ok-fallback' : 'ok';
  } catch {
    current = null;
    return 'unsupported';
  }
}
