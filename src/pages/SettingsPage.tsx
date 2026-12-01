// Einstellungen: Schriftgröße, Aussprachehilfe, Anhören, Sichern/Wiederherstellen, Zurücksetzen.
import { useRef, useState, useSyncExternalStore } from 'react';
import { backupFileName, describeBackup, makeBackup, parseBackup } from '../store/backup';
import { isStorageOk, onStorageStatus, snapshot, useProgress } from '../store/progress';
import type { FontSize, PersistedData, SpeechSpeed } from '../store/types';
import { paths } from '../router';
import { Button, Card, Dialog, InfoBox, Page, TopBar, cx } from '../ui/kit';
import { Icon } from '../ui/Icon';
import { SPEECH_RATE, isSpainVoice, spanishVoice, spanishVoices, speak, speechSupported } from '../ui/speech';

const SPEEDS: { id: SpeechSpeed; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'langsam', label: 'Langsam' },
];

/** So lädt man eine spanische Stimme aus Spanien auf das iPhone. */
const IPHONE_VOICE = 'iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch (Spanien) → eine Stimme laden (z. B. Mónica).';

/** Hinweis, wenn nur eine spanische Stimme aus einem anderen Land da ist (z. B. Mexiko). */
const FALLBACK_LINES = [
  'Auf diesem Gerät gibt es keine Stimme aus Spanien. Deshalb liest eine andere spanische Stimme vor. Die Aussprache ist etwas anders: „z“ und „ce/ci“ klingen dann wie „s“.',
  IPHONE_VOICE,
];

const NOT_SUPPORTED = 'Dieser Browser kann nicht vorlesen. Öffne die App auf dem iPhone mit Safari.';

/** „Stimme testen“: liest einen kurzen Satz vor und zeigt genau, was das Gerät meldet – oder was fehlt. */
function SpeechTest({ speed }: { speed: SpeechSpeed }) {
  const [info, setInfo] = useState<{ tone: 'good' | 'bad' | 'sky'; lines: string[] } | null>(null);
  const voices = spanishVoices();
  const NOTHING_HEARD = [
    'Es ist nichts zu hören. Probier Folgendes:',
    '1. Schalte am iPhone den Stummschalter an der Seite aus (es darf kein Orange zu sehen sein).',
    '2. Mach den Ton lauter, während die App offen ist.',
    '3. Ist ein Bluetooth-Kopfhörer verbunden, kommt der Ton dort heraus.',
    '4. Schließe die App ganz und öffne sie neu.',
    `5. ${IPHONE_VOICE}`,
  ];
  return (
    <div>
      <p className="mb-2 text-sm text-ink-soft" data-testid="speech-voices">
        {voices.length
          ? `Spanische Stimmen auf diesem Gerät: ${voices.map((v) => `${v.name} (${isSpainVoice(v) ? 'Spanien' : v.lang})`).join(', ')}`
          : 'Das Gerät hat noch keine spanische Stimme gemeldet. Tippe auf „Stimme testen“.'}
      </p>
      <Button
        variant="secondary"
        icon="speaker"
        onClick={() => {
          const v = spanishVoice();
          const who = v ? ` (${v.name}, ${v.lang})` : '';
          const extra = v && !isSpainVoice(v) ? FALLBACK_LINES : [];
          const r = speak('¡Hola! Aprendo español.', {
            rate: SPEECH_RATE[speed],
            onStart: () => setInfo({ tone: 'good', lines: [`Die Stimme funktioniert ✓${who}`, ...extra] }),
            onError: () => setInfo({ tone: 'bad', lines: NOTHING_HEARD }),
            onNoStart: () => setInfo({ tone: 'bad', lines: NOTHING_HEARD }),
          });
          if (r === 'ok') setInfo({ tone: 'sky', lines: [v ? `Wird vorgelesen …${who}` : 'Wird vorgelesen … (spanische Stimme des Geräts)'] });
          else if (r === 'ok-fallback') setInfo({ tone: 'sky', lines: [`Wird vorgelesen …${who}`, ...FALLBACK_LINES] });
          else if (r === 'no-spanish-voice') {
            setInfo({
              tone: 'bad',
              lines: [
                'Auf diesem Gerät wurde keine spanische Stimme gefunden.',
                IPHONE_VOICE,
                'Android: In den Einstellungen unter „Text-in-Sprache“ eine spanische Stimme (Spanien) laden.',
              ],
            });
          } else setInfo({ tone: 'bad', lines: [NOT_SUPPORTED] });
        }}
        testId="speech-test"
      >
        Stimme testen
      </Button>
      {info && (
        <div
          className={cx('mt-3 space-y-1 rounded-xl p-3', info.tone === 'good' ? 'bg-good-soft text-good' : info.tone === 'bad' ? 'bg-bad-soft text-bad' : 'bg-sky-soft text-sky')}
          data-testid="speech-info"
          role="status"
        >
          {info.lines.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
      )}
    </div>
  );
}

const FONTS: { id: FontSize; label: string; px: string }[] = [
  { id: 'normal', label: 'Normal', px: 'text-lg' },
  { id: 'large', label: 'Groß', px: 'text-xl' },
  { id: 'xlarge', label: 'Sehr groß', px: 'text-2xl' },
];

/** „1 Lektion“, „2 Lektionen“ … */
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

async function exportBackup(): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const text = makeBackup(snapshot());
  const name = backupFileName();
  const file = new File([text], name, { type: 'application/json' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Ich lerne Spanisch – Sicherung' });
      return 'shared';
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'cancelled';
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  return 'downloaded';
}

/** Ein-/Aus-Schalter; `label` ist sein Name für Screenreader (der Zustand kommt über aria-checked). */
function Switch({ on, onChange, label, testId }: { on: boolean; onChange: (v: boolean) => void; label: string; testId: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cx('relative h-9 w-16 shrink-0 rounded-full transition-colors', on ? 'bg-petrol' : 'bg-line')}
      data-testid={testId}
    >
      <span className={cx('absolute top-1 h-7 w-7 rounded-full bg-white shadow transition-[left]', on ? 'left-8' : 'left-1')} />
    </button>
  );
}

export function SettingsPage() {
  const settings = useProgress((s) => s.settings);
  const setSettings = useProgress((s) => s.setSettings);
  const importData = useProgress((s) => s.importData);
  const resetAll = useProgress((s) => s.resetAll);
  const storageOk = useSyncExternalStore(onStorageStatus, isStorageOk, () => true);
  const [note, setNote] = useState<string | null>(null);
  const [showCode, setShowCode] = useState(false);
  const [code, setCode] = useState('');
  const [paste, setPaste] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [pending, setPending] = useState<PersistedData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const offline = typeof navigator !== 'undefined' && 'serviceWorker' in navigator && Boolean(navigator.serviceWorker.controller);

  const handleText = (text: string) => {
    const r = parseBackup(text);
    if (r.ok) {
      setError(null);
      setPending(r.data);
    } else setError(r.error);
  };

  const pendingInfo = pending ? describeBackup(pending) : null;

  return (
    <>
      <TopBar title="Einstellungen" back={paths.home()} backLabel="Startseite" home={false} />
      <Page>
        <h1 className="mb-5 text-2xl font-bold">Einstellungen</h1>

        <Card className="mb-4">
          <h2 className="mb-1 text-lg font-bold">Schriftgröße</h2>
          <p className="mb-3 text-ink-soft">Stell die Schrift so groß ein, wie es für dich angenehm ist.</p>
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Schriftgröße">
            {FONTS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={settings.font === f.id}
                onClick={() => setSettings({ font: f.id })}
                className={cx('flex min-h-20 flex-col items-center justify-center rounded-2xl border-2 font-semibold', settings.font === f.id ? 'border-petrol bg-petrol-soft text-petrol-dark' : 'border-line bg-surface')}
                data-testid={`font-${f.id}`}
              >
                <span className={cx('font-bold', f.px)}>Aa</span>
                <span className="text-sm">{f.label}</span>
              </button>
            ))}
          </div>
        </Card>

        <Card className="mb-4">
          {/* Passt die Überschrift nicht neben den Schalter (sehr große Schrift), rutscht der Schalter in die nächste Zeile. */}
          <div className="mb-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-lg font-bold">Aussprachehilfe</h2>
            <Switch on={settings.aussprachehilfe} onChange={(v) => setSettings({ aussprachehilfe: v })} label="Aussprachehilfe" testId="toggle-aussprachehilfe" />
          </div>
          <p className="text-ink-soft">
            Zeigt neben spanischen Wörtern, wie man sie ungefähr ausspricht – mit deutschen Buchstaben. Die betonte Silbe steht in Großbuchstaben. Beispiel: <span lang="es">gracias</span>{' '}
            <span className="font-semibold">[GRA-thjas]</span>
          </p>
        </Card>

        <Card className="mb-4">
          {/* Passt die Überschrift nicht neben den Schalter (sehr große Schrift), rutscht der Schalter in die nächste Zeile. */}
          <div className="mb-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h2 className="text-lg font-bold">Anhören</h2>
            <Switch on={settings.anhoeren} onChange={(v) => setSettings({ anhoeren: v })} label="Anhören" testId="toggle-anhoeren" />
          </div>
          <p className="text-ink-soft">
            Bei neuen Wörtern erscheint der Knopf <Icon name="speaker" size={18} className="inline align-text-bottom text-petrol" /> <strong>Anhören</strong>. Wenn du ihn antippst, hörst du das Wort auf
            Spanisch. Das ist freiwillig – keine Aufgabe setzt das Hören voraus.
          </p>
          {settings.anhoeren && speechSupported() && (
            <div className="mt-4 flex flex-col gap-3">
              <div>
                <div className="mb-2 font-semibold">Sprechtempo</div>
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Sprechtempo">
                  {SPEEDS.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      role="radio"
                      aria-checked={settings.tempo === sp.id}
                      onClick={() => setSettings({ tempo: sp.id })}
                      className={cx('min-h-12 rounded-2xl border-2 font-semibold', settings.tempo === sp.id ? 'border-petrol bg-petrol-soft text-petrol-dark' : 'border-line bg-surface')}
                      data-testid={`speed-${sp.id}`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              </div>
              <SpeechTest speed={settings.tempo} />
              <p className="text-sm text-ink-soft">
                Vorgelesen wird mit der spanischen Stimme deines Geräts: kostenlos, auf dem iPhone ohne Internet. Eine Stimme aus Spanien hat immer Vorrang. Hörst du nichts, mach den Ton lauter und
                schalte den Stummschalter aus. Das Mikrofon wird nie benutzt – die App hört dir nicht zu.
              </p>
            </div>
          )}
          {settings.anhoeren && !speechSupported() && <p className="mt-3 rounded-xl bg-bad-soft p-3 text-bad">{NOT_SUPPORTED}</p>}
        </Card>

        <Card className="mb-4">
          <h2 className="mb-1 text-lg font-bold">Sicherung</h2>
          <p className="mb-4 text-ink-soft">
            Dein Lernstand ist nur auf diesem Gerät gespeichert. Mach ab und zu eine Sicherung, damit nichts verloren geht, wenn du das Handy wechselst oder die App löschst. Du kannst die Sicherung
            zum Beispiel per WhatsApp an dich selbst schicken, per E-Mail senden oder in „Dateien“ speichern.
          </p>
          <div className="flex flex-col gap-3">
            <Button
              icon="download"
              onClick={async () => {
                const r = await exportBackup();
                if (r !== 'cancelled') setNote(r === 'shared' ? 'Die Sicherung wurde erstellt und geteilt.' : 'Die Sicherungsdatei wurde heruntergeladen.');
              }}
              testId="backup-export"
            >
              Sicherung erstellen (als Datei)
            </Button>
            <Button variant="secondary" icon="upload" onClick={() => fileRef.current?.click()} testId="backup-import">
              Sicherung laden (aus Datei)
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json,text/plain"
              className="hidden"
              data-testid="backup-file"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (f) handleText(await f.text());
              }}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                variant="ghost"
                size="sm"
                full={false}
                onClick={() => {
                  setCode(makeBackup(snapshot()));
                  setShowCode(true);
                }}
                testId="backup-show-code"
              >
                Sicherung als Text zeigen
              </Button>
              <Button variant="ghost" size="sm" full={false} onClick={() => setPaste(true)} testId="backup-paste-open">
                Aus Text laden
              </Button>
            </div>
          </div>
          {note && <p className="mt-3 rounded-xl bg-good-soft p-3 text-good">{note}</p>}
          {error && (
            <p className="mt-3 rounded-xl bg-bad-soft p-3 text-bad" data-testid="backup-error">
              {error}
            </p>
          )}
          {showCode && (
            <div className="mt-4">
              <p className="mb-2 text-sm text-ink-soft">Kopiere diesen ganzen Text und bewahre ihn sicher auf, zum Beispiel als Nachricht an dich selbst.</p>
              <textarea readOnly value={code} className="h-32 w-full rounded-xl border-2 border-line bg-bg p-2 font-mono text-xs" onFocus={(e) => e.target.select()} data-testid="backup-code" />
              <div className="mt-2 flex gap-2">
                <Button
                  size="sm"
                  full={false}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(code);
                      setNote('Der Text wurde kopiert.');
                    } catch {
                      setNote('Kopieren hat nicht geklappt. Tippe in den Text, wähle „Alles auswählen“ und dann „Kopieren“.');
                    }
                  }}
                >
                  Kopieren
                </Button>
                <Button size="sm" variant="ghost" full={false} onClick={() => setShowCode(false)}>
                  Schließen
                </Button>
              </div>
            </div>
          )}
          {paste && (
            <div className="mt-4">
              <p className="mb-2 text-sm text-ink-soft">Füge hier den Sicherungstext ein, den du früher kopiert hast.</p>
              <textarea value={pasteText} onChange={(e) => setPasteText(e.target.value)} className="h-32 w-full rounded-xl border-2 border-line bg-surface p-2 font-mono text-xs" data-testid="backup-paste" />
              <div className="mt-2 flex gap-2">
                <Button size="sm" full={false} disabled={!pasteText.trim()} onClick={() => handleText(pasteText)} testId="backup-paste-apply">
                  Laden
                </Button>
                <Button size="sm" variant="ghost" full={false} onClick={() => setPaste(false)}>
                  Schließen
                </Button>
              </div>
            </div>
          )}
        </Card>

        <Card className="mb-4">
          <h2 className="mb-1 text-lg font-bold">Von vorne anfangen</h2>
          <p className="mb-3 text-ink-soft">Löscht deinen ganzen Lernstand. Das kann man nicht rückgängig machen. Mach am besten vorher eine Sicherung.</p>
          <Button variant="secondary" icon="trash" onClick={() => setConfirmReset(true)} className="text-bad" testId="reset-open">
            Ganzen Lernstand löschen
          </Button>
        </Card>

        <Card>
          <h2 className="mb-2 text-lg font-bold">Über die App</h2>
          <ul className="space-y-1 text-ink-soft">
            <li>Version: {__APP_VERSION__}</li>
            <li>Speichern: {storageOk ? 'auf diesem Gerät ✓' : 'gerade nicht möglich!'}</li>
            <li>Ohne Internet: {offline ? 'bereit ✓' : 'nach dem ersten Öffnen bereit'}</li>
            <li>Keine Werbung, kein Konto. Deine Daten werden an keinen Server geschickt.</li>
          </ul>
        </Card>

        {!storageOk && (
          <div className="mt-4">
            <InfoBox tone="bad" icon="alert">
              Der Browser erlaubt gerade nicht, Daten zu speichern. Das „private Surfen“ muss ausgeschaltet sein.
            </InfoBox>
          </div>
        )}

        <Dialog
          open={pending !== null}
          title="Sicherung laden?"
          confirmLabel="Ja, laden"
          onCancel={() => setPending(null)}
          onConfirm={() => {
            if (pending) importData(pending);
            setPending(null);
            setPaste(false);
            setPasteText('');
            setNote('Die Sicherung wurde geladen. Dein Lernstand ist wieder da.');
          }}
        >
          {pendingInfo && (
            <>
              Diese Sicherung enthält {count(pendingInfo.lessonsStarted, 'begonnene Lektion', 'begonnene Lektionen')}, {count(pendingInfo.lessonsDone, 'abgeschlossene Lektion', 'abgeschlossene Lektionen')}{' '}
              und {count(pendingInfo.tests, 'Test', 'Tests')}.
              <br />
              <strong>Achtung:</strong> Der jetzige Lernstand auf diesem Gerät wird durch die Sicherung ersetzt.
            </>
          )}
        </Dialog>
        <Dialog
          open={confirmReset}
          danger
          title="Ganzen Lernstand löschen?"
          confirmLabel="Ja, alles löschen"
          onCancel={() => setConfirmReset(false)}
          onConfirm={() => {
            resetAll();
            setConfirmReset(false);
            setNote('Dein Lernstand wurde gelöscht. Du kannst von vorne anfangen.');
          }}
        >
          Abgeschlossene Lektionen, der Stand deiner Wörter und deine Testergebnisse werden gelöscht. Das kann man nicht rückgängig machen.
        </Dialog>
      </Page>
    </>
  );
}
