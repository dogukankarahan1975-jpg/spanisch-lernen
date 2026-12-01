// Lautsprecher-Knopf: liest ein deutsches Wort (oder einen Satz) mit der Stimme des Geräts vor.
// Rein freiwillig: Keine Aufgabe setzt das Hören voraus, und in den Einstellungen lässt es sich ausschalten.
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';
import { useProgress } from '../store/progress';
import { Icon } from './Icon';
import { cx } from './kit';
import { SPEECH_RATE, speak, speechSupported } from './speech';

// ---------------- kurze Hinweise (z. B. „keine deutsche Stimme“) ----------------

let notice: string | null = null;
const subscribers = new Set<() => void>();
let hideTimer: number | undefined;

export function showSpeechNotice(msg: string | null): void {
  notice = msg;
  subscribers.forEach((f) => f());
  window.clearTimeout(hideTimer);
  if (msg) hideTimer = window.setTimeout(() => showSpeechNotice(null), 7000);
}

function subscribe(f: () => void) {
  subscribers.add(f);
  return () => {
    subscribers.delete(f);
  };
}

export const NO_GERMAN_VOICE = 'Bu cihazda Almanca ses bulunamadı. Ayarlar’daki “Sesli okunuş” bölümünde ne yapabileceğini görebilirsin.';
export const NOT_SUPPORTED = 'Bu tarayıcı sesli okumayı desteklemiyor. iPhone’da uygulamayı Safari ile aç.';
export const SPEAK_FAILED = 'Ses çalınamadı. Telefonun sesi açık mı? Sessiz modu kapatıp tekrar dene.';
export const NO_START = 'Ses gelmiyor mu? Telefonun sessiz modunu kapat ve sesi aç, sonra tekrar dokun. Olmazsa: Ayarlar → Sesli okunuş → Sesi dene.';

/** Hinweisleiste unten auf dem Bildschirm (verschwindet von selbst oder beim Antippen). */
export function SpeechNotice() {
  const msg = useSyncExternalStore(subscribe, () => notice, () => null);
  if (!msg) return null;
  return (
    <div className="fixed inset-x-0 bottom-28 z-50 flex justify-center px-4" role="status" aria-live="polite">
      <button type="button" onClick={() => showSpeechNotice(null)} className="w-full max-w-md rounded-2xl bg-ink px-4 py-3 text-left font-semibold text-white shadow-lg" data-testid="speech-notice">
        {msg}
      </button>
    </div>
  );
}

// ---------------- Knopf ----------------

/**
 * `pill`: großer Knopf mit Text „Dinle“ (auf der Wortkarte).
 * `icon`: runder Knopf nur mit Lautsprecher-Symbol (in Listen).
 */
export function SpeakButton({ text, variant = 'icon', testId = 'speak', className }: { text: string; variant?: 'pill' | 'icon'; testId?: string; className?: string }) {
  const on = useProgress((s) => s.settings.ses);
  const speed = useProgress((s) => s.settings.sesHizi);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  if (!on || !text || !speechSupported()) return null;

  const stop = () => {
    window.clearTimeout(timer.current);
    setPlaying(false);
  };
  const onClick = (e: MouseEvent) => {
    e.stopPropagation();
    const r = speak(text, {
      rate: SPEECH_RATE[speed] ?? SPEECH_RATE.normal,
      onEnd: stop,
      onError: () => {
        stop();
        showSpeechNotice(SPEAK_FAILED);
      },
      onNoStart: () => {
        stop();
        showSpeechNotice(NO_START);
      },
    });
    if (r === 'ok') {
      showSpeechNotice(null);
      setPlaying(true);
      window.clearTimeout(timer.current);
      // Falls das Gerät das Ende nicht meldet: Anzeige trotzdem zurücksetzen.
      timer.current = window.setTimeout(stop, 2000 + text.length * 150);
    } else showSpeechNotice(r === 'no-german-voice' ? NO_GERMAN_VOICE : NOT_SUPPORTED);
  };

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Almanca okunuşunu dinle"
        data-testid={testId}
        data-speak={text}
        className={cx(
          'inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-petrol px-5 text-lg font-semibold',
          playing ? 'bg-petrol text-white' : 'bg-petrol-soft text-petrol-dark active:bg-petrol active:text-white',
          className,
        )}
      >
        <Icon name="speaker" size={24} className={cx(playing && 'animate-pulse')} />
        <span>Dinle</span>
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Almanca okunuşunu dinle"
      data-testid={testId}
      data-speak={text}
      className={cx(
        'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2',
        playing ? 'border-petrol bg-petrol text-white' : 'border-petrol-soft bg-petrol-soft text-petrol-dark active:bg-petrol active:text-white',
        className,
      )}
    >
      <Icon name="speaker" size={22} className={cx(playing && 'animate-pulse')} />
    </button>
  );
}
