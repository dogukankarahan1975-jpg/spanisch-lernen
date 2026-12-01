// Öğrendiklerim: Was ist gelernt, was ist unsicher, was sollte wiederholt werden?
import { useMemo, useState, type ReactNode } from 'react';
import { lessonLabel, readyLessons } from '../content';
import { itemCounts, lastDays } from '../engine/progressInfo';
import { STATUS_LABEL, STATUS_ORDER, isWeak, statusOf, type ItemStatus } from '../engine/srs';
import { useProgress } from '../store/progress';
import { navigate, paths } from '../router';
import { startReview } from '../components/sessionStart';
import { Button, Card, ColorSwatch, Dialog, InfoBox, Okunus, Page, ProgressBar, StatusPill, TopBar, WordDe, cx } from '../ui/kit';
import { SpeakButton } from '../ui/Speak';
import { speechText } from '../ui/speech';

const STATUS_HELP: Record<ItemStatus, string> = {
  new: 'Gördün ama henüz alıştırma yapmadın.',
  learning: 'Çalışmaya başladın. Birkaç gün sonra tekrar sorulacak.',
  review: 'Tekrar zamanı geldi veya son seferde hata yaptın.',
  learned: 'En az 3 farklı günde doğru cevapladın.',
  mastered: 'Uzun aradan sonra da doğru cevapladın. Kalıcı!',
};

function CountRow({ counts }: { counts: Record<ItemStatus, number> }) {
  return (
    <div className="flex flex-col gap-1.5">
      {(['new', 'learning', 'review', 'learned', 'mastered'] as ItemStatus[]).map((st) => (
        <div key={st} className="flex items-center justify-between gap-3 rounded-xl bg-sand px-3 py-2">
          <StatusPill status={st} />
          <span className="text-xl font-bold tabular-nums">{counts[st]}</span>
        </div>
      ))}
    </div>
  );
}

export function LearnedPage() {
  const lessons = useProgress((s) => s.lessons);
  const items = useProgress((s) => s.items);
  const days = useProgress((s) => s.days);
  const [msg, setMsg] = useState<string | null>(null);
  const now = Date.now();
  const counts = useMemo(() => itemCounts({ lessons, items }, now), [lessons, items, now]);
  const started = readyLessons.filter((l) => lessons[l.id]);
  const completed = started.filter((l) => lessons[l.id].status === 'completed');
  const activity = lastDays({ days }, 7, now);
  const maxA = Math.max(1, ...activity.map((d) => d.a));

  const toReview = useMemo(() => {
    const rows: { key: string; label: ReactNode; tr: string; status: ItemStatus; weak: boolean }[] = [];
    for (const l of started) {
      for (const w of l.words) {
        const st = statusOf(items[`w:${w.id}`], now);
        const weak = isWeak(items[`w:${w.id}`]);
        if (st === 'review' || weak) rows.push({ key: w.id, label: <WordDe de={w.de} art={w.art} />, tr: w.tr, status: st, weak });
      }
      for (const s of l.skills) {
        const st = statusOf(items[`s:${s.id}`], now);
        const weak = isWeak(items[`s:${s.id}`]);
        if (st === 'review' || weak) rows.push({ key: s.id, label: s.title, tr: l.title, status: st, weak });
      }
    }
    return rows.sort((a, b) => Number(b.weak) - Number(a.weak));
  }, [started, items, now]);

  return (
    <>
      <TopBar title="Öğrendiklerim" back={paths.home()} backLabel="Ana sayfa" home={false} />
      <Page>
        <h1 className="mb-1 text-2xl font-bold">Öğrendiklerim</h1>
        <p className="mb-5 text-ink-soft">Burada neyi öğrendiğini ve neyi tekrar etmen gerektiğini görürsün.</p>

        {started.length === 0 ? (
          <InfoBox tone="sky" icon="bulb" title="Henüz bir ders yapmadın">
            <p className="mb-3">İlk dersi yaptıktan sonra öğrendiklerin burada görünecek.</p>
            <Button size="md" to={paths.course()}>
              Derslerime git
            </Button>
          </InfoBox>
        ) : (
          <>
            <Card className="mb-4" testId="learned-lessons">
              <div className="mb-1 flex justify-between font-bold">
                <span>Tamamlanan dersler</span>
                <span>
                  {completed.length} / {readyLessons.length}
                </span>
              </div>
              <ProgressBar value={completed.length / readyLessons.length} tone="good" label="Tamamlanan dersler" />
            </Card>
            <Card className="mb-4" testId="learned-words">
              <div className="mb-3 font-bold">Kelimeler</div>
              <CountRow counts={counts.words} />
              <div className="mt-3">
                <Button variant="soft" size="md" to={paths.words()} iconRight="next" testId="learned-wordlist">
                  Kelime listemi aç
                </Button>
              </div>
            </Card>
            <Card className="mb-4" testId="learned-skills">
              <div className="mb-3 font-bold">Konular (dilbilgisi, okuma, harfler)</div>
              <CountRow counts={counts.skills} />
            </Card>

            <h2 className="mb-2 mt-6 text-lg font-bold">Tekrar etmen gerekenler</h2>
            {toReview.length === 0 ? (
              <p className="rounded-2xl bg-good-soft p-4 text-good">Şu an tekrar bekleyen bir şey yok. Harika!</p>
            ) : (
              <>
                <div className="flex flex-col gap-2">
                  {toReview.slice(0, 12).map((r) => (
                    <div key={r.key} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3">
                      <div className="min-w-0">
                        <div className="text-lg font-semibold">{r.label}</div>
                        <div className="text-sm text-ink-soft">{r.tr}</div>
                      </div>
                      <StatusPill status={r.status} />
                    </div>
                  ))}
                </div>
                {toReview.length > 12 && <p className="mt-2 text-sm text-muted">ve {toReview.length - 12} tane daha…</p>}
                <div className="mt-3">
                  <Button
                    icon="repeat"
                    onClick={() => {
                      const r = startReview('due', undefined);
                      if (r.ok) navigate(paths.reviewSession());
                      else setMsg(r.message);
                    }}
                    testId="learned-review"
                  >
                    Şimdi tekrar et
                  </Button>
                </div>
              </>
            )}

            <h2 className="mb-2 mt-6 text-lg font-bold">Son 7 gün</h2>
            <Card className="p-4">
              <div className="flex h-28 items-end justify-between gap-2" aria-label="Son 7 günde cevaplanan sorular">
                {activity.map((d) => (
                  <div key={d.key} className="flex flex-1 flex-col items-center gap-1">
                    <span className="text-xs font-semibold text-ink-soft">{d.a || ''}</span>
                    <div className={cx('w-full rounded-t-lg', d.a ? 'bg-petrol' : 'bg-sand')} style={{ height: `${Math.max(6, (d.a / maxA) * 72)}px` }} />
                    <span className="text-xs text-muted">{d.label}</span>
                  </div>
                ))}
              </div>
            </Card>

            <h2 className="mb-2 mt-6 text-lg font-bold">Tamamlanan dersler</h2>
            {completed.length === 0 ? (
              <p className="text-ink-soft">Henüz tamamlanan ders yok. Bir dersin son kontrolünü geçince burada görünür.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {completed.map((l) => (
                  <a key={l.id} href={`#${paths.lesson(l.id)}`} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3 active:bg-sand">
                    <span className="min-w-0">
                      <span className="block text-sm text-muted">{lessonLabel(l.id)}</span>
                      <span className="block font-semibold">{l.title}</span>
                    </span>
                    <span className="rounded-full bg-good-soft px-2.5 py-0.5 text-sm font-bold text-good">%{lessons[l.id].bestScore ?? 0}</span>
                  </a>
                ))}
              </div>
            )}
          </>
        )}

        <h2 className="mb-2 mt-8 text-lg font-bold">Durumlar ne anlama geliyor?</h2>
        <div className="flex flex-col gap-2">
          {(['new', 'learning', 'review', 'learned', 'mastered'] as ItemStatus[]).map((st) => (
            <div key={st} className="flex items-start gap-3 rounded-2xl bg-surface p-3">
              <StatusPill status={st} className="mt-0.5" />
              <span className="text-ink-soft">{STATUS_HELP[st]}</span>
            </div>
          ))}
        </div>
        <Dialog open={msg !== null} title="Bilgi" confirmLabel="Tamam" cancelLabel="Kapat" onConfirm={() => setMsg(null)} onCancel={() => setMsg(null)}>
          {msg}
        </Dialog>
      </Page>
    </>
  );
}

export function WordsPage() {
  const lessons = useProgress((s) => s.lessons);
  const items = useProgress((s) => s.items);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<ItemStatus | 'all'>('all');
  const now = Date.now();
  const words = useMemo(
    () =>
      readyLessons
        .filter((l) => lessons[l.id])
        .flatMap((l) => l.words)
        .map((w) => ({ w, st: statusOf(items[`w:${w.id}`], now) })),
    [lessons, items, now],
  );
  const needle = q.trim().toLocaleLowerCase('tr');
  const shown = words.filter(({ w, st }) => (filter === 'all' || st === filter) && (!needle || w.de.toLowerCase().includes(needle) || w.tr.toLocaleLowerCase('tr').includes(needle)));

  return (
    <>
      <TopBar title="Kelime listem" back={paths.learned()} backLabel="Öğrendiklerim" />
      <Page>
        <h1 className="mb-3 text-2xl font-bold">Kelime listem</h1>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ara (Almanca veya Türkçe)…"
          className="mb-3 w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 outline-none focus:border-petrol"
          data-testid="word-search"
        />
        <div className="mb-4 flex flex-wrap gap-2">
          {(['all', ...STATUS_ORDER] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cx('min-h-10 rounded-full border-2 px-3 text-sm font-semibold', filter === f ? 'border-petrol bg-petrol text-white' : 'border-line bg-surface')}
            >
              {f === 'all' ? `Tümü (${words.length})` : `${STATUS_LABEL[f]} (${words.filter((x) => x.st === f).length})`}
            </button>
          ))}
        </div>
        {shown.length === 0 && <p className="text-ink-soft">{words.length === 0 ? 'Henüz kelime yok. Bir ders başlatınca kelimeler burada görünür.' : 'Bu aramaya uyan kelime yok.'}</p>}
        <div className="flex flex-col gap-2" data-testid="word-list">
          {shown.map(({ w, st }) => (
            <div key={w.id} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
              {(w.sw || w.em) && <span className="flex w-10 shrink-0 justify-center text-2xl">{w.sw ? <ColorSwatch color={w.sw} size="sm" /> : w.em}</span>}
              <div className="min-w-0 flex-1">
                <div className="text-lg font-semibold hyphens-auto">
                  <WordDe de={w.de} art={w.art} />
                </div>
                <div className="text-ink-soft">{w.tr}</div>
                <Okunus text={w.ok} className="text-xs" />
                <StatusPill status={st} className="mt-1" />
              </div>
              <SpeakButton text={speechText(w.de, w.art)} />
            </div>
          ))}
        </div>
      </Page>
    </>
  );
}
