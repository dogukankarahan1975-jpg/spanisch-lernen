import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './index.css';
import App from './App';
import { loadContent } from './content';

const root = createRoot(document.getElementById('root')!);

// Bis die Stufen-Pakete geladen sind, bleibt die Anzeige „Wird geladen …“ aus index.html stehen.
loadContent().then(
  () => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  },
  (err: unknown) => {
    console.error('Inhalte konnten nicht geladen werden', err);
    root.render(<LoadError />);
  },
);

/** Wird nur gezeigt, wenn die Inhalte nicht geladen werden konnten (z. B. erster Start ohne Internet). */
function LoadError() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-bg px-6 text-center">
      <p className="text-2xl font-bold text-petrol">Ich lerne Spanisch</p>
      <p className="text-lg text-ink">Die Lektionen konnten nicht geladen werden.</p>
      <p className="text-base text-muted">Prüfe deine Internetverbindung und versuche es noch einmal. Dein Lernstand geht dabei nicht verloren.</p>
      <button
        type="button"
        className="min-h-14 rounded-2xl bg-petrol px-8 text-lg font-semibold text-white"
        onClick={() => window.location.reload()}
      >
        Erneut versuchen
      </button>
    </div>
  );
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // Neue Versionen werden im Hintergrund geladen; der Lernstand ist jederzeit gespeichert.
  registerSW({ immediate: true });
}

// Den Browser bitten, die Daten dauerhaft zu behalten (wird nicht überall unterstützt).
navigator.storage?.persist?.().catch(() => undefined);
