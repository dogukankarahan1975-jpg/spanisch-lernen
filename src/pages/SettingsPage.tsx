// Ayarlar: Schriftgröße, Okunuş, Sesli okunuş (Aussprache anhören), Sichern/Wiederherstellen, Zurücksetzen.
import { useRef, useState, useSyncExternalStore } from 'react';
import { backupFileName, describeBackup, makeBackup, parseBackup } from '../store/backup';
import { isStorageOk, onStorageStatus, snapshot, useProgress } from '../store/progress';
import type { FontSize, PersistedData, SpeechSpeed } from '../store/types';
import { paths } from '../router';
import { Button, Card, Dialog, InfoBox, Page, TopBar, cx } from '../ui/kit';
import { Icon } from '../ui/Icon';
import { SPEECH_RATE, germanVoice, germanVoices, speak, speechSupported } from '../ui/speech';

const SPEEDS: { id: SpeechSpeed; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'yavas', label: 'Yavaş' },
];

/** „Sesi dene“: liest einen kurzen Satz vor und zeigt genau, was das Gerät meldet – oder was fehlt. */
function SpeechTest({ speed }: { speed: SpeechSpeed }) {
  const [info, setInfo] = useState<{ tone: 'good' | 'bad' | 'sky'; lines: string[] } | null>(null);
  const voices = germanVoices();
  const NOTHING_HEARD = [
    'Ses başlamadı. Şunları dene:',
    '1. iPhone’un yanındaki sessiz mod düğmesini kapat (turuncu görünmesin).',
    '2. Uygulama açıkken sesi yükselt.',
    '3. Bluetooth kulaklık bağlıysa ses oradan gelir.',
    '4. Uygulamayı tamamen kapatıp yeniden aç.',
    '5. iPhone Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Sesler → Almanca: Bir ses (ör. Anna) indir.',
  ];
  return (
    <div>
      <p className="mb-2 text-sm text-ink-soft" data-testid="speech-voices">
        {voices.length ? `Bu cihazdaki Almanca sesler: ${voices.map((v) => v.name).join(', ')}` : 'Cihaz henüz Almanca ses bildirmedi (deneme düğmesine dokun).'}
      </p>
      <Button
        variant="secondary"
        icon="speaker"
        onClick={() => {
          const v = germanVoice();
          const r = speak('Guten Tag! Ich lerne Deutsch.', {
            rate: SPEECH_RATE[speed],
            onStart: () => setInfo({ tone: 'good', lines: [v ? `Ses çalışıyor ✓ (${v.name}, ${v.lang})` : 'Ses çalışıyor ✓'] }),
            onError: () => setInfo({ tone: 'bad', lines: NOTHING_HEARD }),
            onNoStart: () => setInfo({ tone: 'bad', lines: NOTHING_HEARD }),
          });
          if (r === 'ok') setInfo({ tone: 'sky', lines: [v ? `Okunuyor… (${v.name}, ${v.lang})` : 'Okunuyor… (cihazın Almanca sesi)'] });
          else if (r === 'no-german-voice') {
            setInfo({
              tone: 'bad',
              lines: [
                'Bu cihazda Almanca ses bulunamadı.',
                'iPhone: Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Sesler → Almanca → bir ses (ör. Anna) indir.',
                'Android: “Metin okuma” ayarlarından Almanca ses indirilebilir.',
              ],
            });
          } else setInfo({ tone: 'bad', lines: ['Bu tarayıcı sesli okumayı desteklemiyor. iPhone’da uygulamayı Safari ile aç.'] });
        }}
        testId="speech-test"
      >
        Sesi dene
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
  { id: 'large', label: 'Büyük', px: 'text-xl' },
  { id: 'xlarge', label: 'Çok büyük', px: 'text-2xl' },
];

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
      <TopBar title="Ayarlar" back={paths.home()} backLabel="Ana sayfa" home={false} />
      <Page>
        <h1 className="mb-5 text-2xl font-bold">Ayarlar</h1>

        <Card className="mb-4">
          <h2 className="mb-1 text-lg font-bold">Yazı boyutu</h2>
          <p className="mb-3 text-ink-soft">Yazılar sana göre büyük olsun.</p>
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Yazı boyutu">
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
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">Okunuşu göster</h2>
              <p className="text-ink-soft">
                Almanca kelimelerin yanında Türkçe harflerle yaklaşık okunuşu gösterir. Örnek: Wasser <span className="font-semibold">[vasır]</span>
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.okunus}
              onClick={() => setSettings({ okunus: !settings.okunus })}
              className={cx('relative h-9 w-16 shrink-0 rounded-full transition-colors', settings.okunus ? 'bg-petrol' : 'bg-line')}
              data-testid="toggle-okunus"
            >
              <span className={cx('absolute top-1 h-7 w-7 rounded-full bg-white shadow transition-[left]', settings.okunus ? 'left-8' : 'left-1')} />
              <span className="sr-only">{settings.okunus ? 'Açık' : 'Kapalı'}</span>
            </button>
          </div>
        </Card>

        <Card className="mb-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">Sesli okunuş</h2>
              <p className="text-ink-soft">
                Yeni kelimelerin yanında <Icon name="speaker" size={18} className="inline align-text-bottom text-petrol" /> <strong>Dinle</strong> düğmesi çıkar. Dokununca kelimenin Almanca okunuşunu duyarsın.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.ses}
              onClick={() => setSettings({ ses: !settings.ses })}
              className={cx('relative h-9 w-16 shrink-0 rounded-full transition-colors', settings.ses ? 'bg-petrol' : 'bg-line')}
              data-testid="toggle-ses"
            >
              <span className={cx('absolute top-1 h-7 w-7 rounded-full bg-white shadow transition-[left]', settings.ses ? 'left-8' : 'left-1')} />
              <span className="sr-only">{settings.ses ? 'Açık' : 'Kapalı'}</span>
            </button>
          </div>
          {settings.ses && speechSupported() && (
            <div className="mt-4 flex flex-col gap-3">
              <div>
                <div className="mb-2 font-semibold">Konuşma hızı</div>
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Konuşma hızı">
                  {SPEEDS.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      role="radio"
                      aria-checked={settings.sesHizi === sp.id}
                      onClick={() => setSettings({ sesHizi: sp.id })}
                      className={cx('min-h-12 rounded-2xl border-2 font-semibold', settings.sesHizi === sp.id ? 'border-petrol bg-petrol-soft text-petrol-dark' : 'border-line bg-surface')}
                      data-testid={`speed-${sp.id}`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              </div>
              <SpeechTest speed={settings.sesHizi} />
              <p className="text-sm text-ink-soft">
                Kelimeler telefonun kendi Almanca sesiyle okunur: ücretsizdir, iPhone’da internet gerekmez. Ses gelmiyorsa telefonun sesini aç ve sessiz modu kapat. Mikrofon kullanılmaz – uygulama seni dinlemez.
              </p>
            </div>
          )}
          {settings.ses && !speechSupported() && (
            <p className="mt-3 rounded-xl bg-bad-soft p-3 text-bad">Bu tarayıcı sesli okumayı desteklemiyor. iPhone’da uygulamayı Safari ile aç.</p>
          )}
        </Card>

        <Card className="mb-4">
          <h2 className="mb-1 text-lg font-bold">Yedekleme</h2>
          <p className="mb-4 text-ink-soft">
            İlerlemen sadece bu telefonda kayıtlı. Telefon değiştirirsen veya uygulamayı silersen kaybolmaması için ara sıra yedek al. Yedeği WhatsApp’ta kendine, e-postaya veya “Dosyalar”a kaydedebilirsin.
          </p>
          <div className="flex flex-col gap-3">
            <Button
              icon="download"
              onClick={async () => {
                const r = await exportBackup();
                if (r !== 'cancelled') setNote(r === 'shared' ? 'Yedek hazırlandı ve paylaşıldı.' : 'Yedek dosyası indirildi.');
              }}
              testId="backup-export"
            >
              Yedek al (dosya olarak kaydet)
            </Button>
            <Button
              variant="secondary"
              icon="upload"
              onClick={() => fileRef.current?.click()}
              testId="backup-import"
            >
              Yedeği geri yükle (dosyadan)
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
                Yedeği metin olarak göster
              </Button>
              <Button variant="ghost" size="sm" full={false} onClick={() => setPaste(true)} testId="backup-paste-open">
                Metinden geri yükle
              </Button>
            </div>
          </div>
          {note && <p className="mt-3 rounded-xl bg-good-soft p-3 text-good">{note}</p>}
          {error && <p className="mt-3 rounded-xl bg-bad-soft p-3 text-bad" data-testid="backup-error">{error}</p>}
          {showCode && (
            <div className="mt-4">
              <p className="mb-2 text-sm text-ink-soft">Bu metnin tamamını kopyalayıp güvenli bir yere (ör. kendine bir mesaj) kaydedebilirsin.</p>
              <textarea readOnly value={code} className="h-32 w-full rounded-xl border-2 border-line bg-bg p-2 font-mono text-xs" onFocus={(e) => e.target.select()} data-testid="backup-code" />
              <div className="mt-2 flex gap-2">
                <Button
                  size="sm"
                  full={false}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(code);
                      setNote('Metin kopyalandı.');
                    } catch {
                      setNote('Kopyalanamadı. Metne dokunup “Tümünü Seç” ve “Kopyala” ile kopyalayabilirsin.');
                    }
                  }}
                >
                  Kopyala
                </Button>
                <Button size="sm" variant="ghost" full={false} onClick={() => setShowCode(false)}>
                  Kapat
                </Button>
              </div>
            </div>
          )}
          {paste && (
            <div className="mt-4">
              <p className="mb-2 text-sm text-ink-soft">Daha önce kopyaladığın yedek metnini buraya yapıştır.</p>
              <textarea value={pasteText} onChange={(e) => setPasteText(e.target.value)} className="h-32 w-full rounded-xl border-2 border-line bg-surface p-2 font-mono text-xs" data-testid="backup-paste" />
              <div className="mt-2 flex gap-2">
                <Button size="sm" full={false} disabled={!pasteText.trim()} onClick={() => handleText(pasteText)} testId="backup-paste-apply">
                  Geri yükle
                </Button>
                <Button size="sm" variant="ghost" full={false} onClick={() => setPaste(false)}>
                  Kapat
                </Button>
              </div>
            </div>
          )}
        </Card>

        <Card className="mb-4">
          <h2 className="mb-1 text-lg font-bold">Baştan başla</h2>
          <p className="mb-3 text-ink-soft">Bütün ilerlemeyi siler. Bu geri alınamaz. Önce yedek almanı öneririm.</p>
          <Button variant="secondary" icon="trash" onClick={() => setConfirmReset(true)} className="text-bad" testId="reset-open">
            Tüm ilerlemeyi sil
          </Button>
        </Card>

        <Card>
          <h2 className="mb-2 text-lg font-bold">Uygulama hakkında</h2>
          <ul className="space-y-1 text-ink-soft">
            <li>Sürüm: {__APP_VERSION__}</li>
            <li>Kayıt: {storageOk ? 'Bu cihazda kaydediliyor ✓' : 'Şu an kaydedilemiyor!'}</li>
            <li>İnternetsiz kullanım: {offline ? 'Hazır ✓' : 'İlk açılıştan sonra hazır olur'}</li>
            <li>Reklam yok, hesap yok. Verilerin hiçbir sunucuya gönderilmez.</li>
          </ul>
        </Card>

        {!storageOk && (
          <div className="mt-4">
            <InfoBox tone="bad" icon="alert">
              Tarayıcı şu anda veri kaydetmeye izin vermiyor. “Gizli” mod kapalı olmalı.
            </InfoBox>
          </div>
        )}

        <Dialog
          open={pending !== null}
          title="Yedek geri yüklensin mi?"
          confirmLabel="Evet, geri yükle"
          onCancel={() => setPending(null)}
          onConfirm={() => {
            if (pending) importData(pending);
            setPending(null);
            setPaste(false);
            setPasteText('');
            setNote('Yedek geri yüklendi. İlerlemen hazır.');
          }}
        >
          {pendingInfo && (
            <>
              Bu yedekte {pendingInfo.lessonsStarted} ders başlanmış, {pendingInfo.lessonsDone} ders tamamlanmış ve {pendingInfo.tests} test var.
              <br />
              <strong>Dikkat:</strong> Bu cihazdaki şimdiki ilerleme bu yedekle değiştirilir.
            </>
          )}
        </Dialog>
        <Dialog
          open={confirmReset}
          danger
          title="Bütün ilerleme silinsin mi?"
          confirmLabel="Evet, her şeyi sil"
          onCancel={() => setConfirmReset(false)}
          onConfirm={() => {
            resetAll();
            setConfirmReset(false);
            setNote('Tüm ilerleme silindi. Baştan başlayabilirsin.');
          }}
        >
          Tamamladığın dersler, kelimelerin durumu ve test sonuçların silinir. Bu işlem geri alınamaz.
        </Dialog>
      </Page>
    </>
  );
}
