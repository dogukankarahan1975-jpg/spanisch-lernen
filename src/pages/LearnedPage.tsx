// Mein Lernstand: Was ist gelernt, was ist unsicher, was sollte wiederholt werden?
import { useMemo, useState, type ReactNode } from 'react';
import { lessonLabel, readyLessons } from '../content';
import { itemCounts, lastDays } from '../engine/progressInfo';
import { STATUS_LABEL, STATUS_ORDER, isWeak, statusOf, type ItemStatus } from '../engine/srs';
import { foldText } from '../engine/text';
import { useProgress } from '../store/progress';
import { navigate, paths } from '../router';
import { startReview } from '../components/sessionStart';
import { Aussprachehilfe, Button, Card, ColorSwatch, Dialog, InfoBox, Page, ProgressBar, StatusPill, TopBar, WordEs, cx } from '../ui/kit';
import { SpeakButton } from '../ui/Speak';
import { speechText } from '../ui/speech';

const STATUS_HELP: Record<ItemStatus, string> = {
  new: 'Gesehen, aber noch nicht geübt.',
  learning: 'Du hast angefangen. In ein paar Tagen kommt es wieder dran.',
  review: 'Zeit zum Wiederholen – oder beim letzten Mal war es falsch.',
  learned: 'An mindestens 3 verschiedenen Tagen richtig beantwortet.',
  mastered: 'Auch nach einer langen Pause noch richtig. Das sitzt!',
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
    const rows: { key: string; label: ReactNode; de: string; status: ItemStatus; weak: boolean }[] = [];
    for (const l of started) {
      for (const w of l.words) {
        const st = statusOf(items[`w:${w.id}`], now);
        const weak = isWeak(items[`w:${w.id}`]);
        if (st === 'review' || weak) rows.push({ key: w.id, label: <WordEs es={w.es} art={w.art} />, de: w.de, status: st, weak });
      }
      for (const s of l.skills) {
        const st = statusOf(items[`s:${s.id}`], now);
        const weak = isWeak(items[`s:${s.id}`]);
        if (st === 'review' || weak) rows.push({ key: s.id, label: s.title, de: l.title, status: st, weak });
      }
    }
    return rows.sort((a, b) => Number(b.weak) - Number(a.weak));
  }, [started, items, now]);

  return (
    <>
      <TopBar title="Mein Lernstand" back={paths.home()} backLabel="Startseite" home={false} />
      <Page>
        <h1 className="mb-1 text-2xl font-bold">Mein Lernstand</h1>
        <p className="mb-5 text-ink-soft">Hier siehst du, was du schon gelernt hast und was du wiederholen solltest.</p>

        {started.length === 0 ? (
          <InfoBox tone="sky" icon="bulb" title="Du hast noch keine Lektion bearbeitet">
            <p className="mb-3">Nach der ersten Lektion siehst du hier, was du gelernt hast.</p>
            <Button size="md" to={paths.course()}>
              Zum Kurs
            </Button>
          </InfoBox>
        ) : (
          <>
            <Card className="mb-4" testId="learned-lessons">
              <div className="mb-1 flex justify-between gap-3 font-bold">
                <span className="min-w-0">Abgeschlossene Lektionen</span>
                <span className="shrink-0 whitespace-nowrap">
                  {completed.length} / {readyLessons.length}
                </span>
              </div>
              <ProgressBar value={completed.length / readyLessons.length} tone="good" label="Abgeschlossene Lektionen" />
            </Card>
            <Card className="mb-4" testId="learned-words">
              <div className="mb-3 font-bold">Wörter</div>
              <CountRow counts={counts.words} />
              <div className="mt-3">
                <Button variant="soft" size="md" to={paths.words()} iconRight="next" testId="learned-wordlist">
                  Meine Wörter öffnen
                </Button>
              </div>
            </Card>
            <Card className="mb-4" testId="learned-skills">
              <div className="mb-3 font-bold">Themen (Grammatik, Lesen, Buchstaben)</div>
              <CountRow counts={counts.skills} />
            </Card>

            <h2 className="mb-2 mt-6 text-lg font-bold">Das solltest du wiederholen</h2>
            {toReview.length === 0 ? (
              <p className="rounded-2xl bg-good-soft p-4 text-good">Gerade wartet nichts auf eine Wiederholung. Super!</p>
            ) : (
              <>
                <div className="flex flex-col gap-2">
                  {toReview.slice(0, 12).map((r) => (
                    <div key={r.key} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3">
                      <div className="min-w-0">
                        <div className="text-lg font-semibold">{r.label}</div>
                        <div className="text-sm text-ink-soft">{r.de}</div>
                      </div>
                      <StatusPill status={r.status} />
                    </div>
                  ))}
                </div>
                {toReview.length > 12 && <p className="mt-2 text-sm text-muted">und {toReview.length - 12} weitere …</p>}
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
                    Jetzt wiederholen
                  </Button>
                </div>
              </>
            )}

            <h2 className="mb-2 mt-6 text-lg font-bold">Die letzten 7 Tage</h2>
            <Card className="p-4">
              <div className="flex h-28 items-end justify-between gap-2" aria-label="Beantwortete Fragen in den letzten 7 Tagen">
                {activity.map((d) => (
                  <div key={d.key} className="flex flex-1 flex-col items-center gap-1">
                    <span className="text-xs font-semibold text-ink-soft">{d.a || ''}</span>
                    <div className={cx('w-full rounded-t-lg', d.a ? 'bg-petrol' : 'bg-sand')} style={{ height: `${Math.max(6, (d.a / maxA) * 72)}px` }} />
                    <span className="text-xs text-muted">{d.label}</span>
                  </div>
                ))}
              </div>
            </Card>

            <h2 className="mb-2 mt-6 text-lg font-bold">Abgeschlossene Lektionen</h2>
            {completed.length === 0 ? (
              <p className="text-ink-soft">Noch keine Lektion abgeschlossen. Sobald du eine Abschlusskontrolle bestehst, erscheint die Lektion hier.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {completed.map((l) => (
                  <a key={l.id} href={`#${paths.lesson(l.id)}`} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3 active:bg-sand">
                    <span className="min-w-0">
                      <span className="block text-sm text-muted">{lessonLabel(l.id)}</span>
                      <span className="block font-semibold">{l.title}</span>
                    </span>
                    <span className="shrink-0 rounded-full bg-good-soft px-2.5 py-0.5 text-sm font-bold text-good">{lessons[l.id].bestScore ?? 0} %</span>
                  </a>
                ))}
              </div>
            )}
          </>
        )}

        <h2 className="mb-2 mt-8 text-lg font-bold">Was bedeuten die Stufen?</h2>
        <div className="flex flex-col gap-2">
          {(['new', 'learning', 'review', 'learned', 'mastered'] as ItemStatus[]).map((st) => (
            <div key={st} className="flex items-start gap-3 rounded-2xl bg-surface p-3">
              <StatusPill status={st} className="mt-0.5" />
              <span className="text-ink-soft">{STATUS_HELP[st]}</span>
            </div>
          ))}
        </div>
        <Dialog open={msg !== null} title="Hinweis" confirmLabel="OK" cancelLabel="Schließen" onConfirm={() => setMsg(null)} onCancel={() => setMsg(null)}>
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
  // Suche: Groß/Klein, Akzente, ñ und ä/ö/ü/ß werden angeglichen (foldText).
  const needle = foldText(q.trim());
  const shown = words.filter(({ w, st }) => (filter === 'all' || st === filter) && (!needle || foldText(w.es).includes(needle) || foldText(w.de).includes(needle)));

  return (
    <>
      <TopBar title="Meine Wörter" back={paths.learned()} backLabel="Lernstand" />
      <Page>
        <h1 className="mb-3 text-2xl font-bold">Meine Wörter</h1>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Suchen (Spanisch oder Deutsch) …"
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
              {f === 'all' ? `Alle (${words.length})` : `${STATUS_LABEL[f]} (${words.filter((x) => x.st === f).length})`}
            </button>
          ))}
        </div>
        {shown.length === 0 && <p className="text-ink-soft">{words.length === 0 ? 'Noch keine Wörter. Sobald du eine Lektion beginnst, erscheinen sie hier.' : 'Kein Wort passt zu dieser Suche.'}</p>}
        <div className="flex flex-col gap-2" data-testid="word-list">
          {shown.map(({ w, st }) => (
            <div key={w.id} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
              {(w.sw || w.em) && <span className="flex w-10 shrink-0 justify-center text-2xl">{w.sw ? <ColorSwatch color={w.sw} size="sm" /> : w.em}</span>}
              <div className="min-w-0 flex-1">
                <div className="text-lg font-semibold hyphens-auto">
                  <WordEs es={w.es} art={w.art} />
                </div>
                <div className="text-ink-soft">{w.de}</div>
                <Aussprachehilfe text={w.aus} className="text-xs" />
                <StatusPill status={st} className="mt-1" />
              </div>
              <SpeakButton text={speechText(w.es, w.art)} />
            </div>
          ))}
        </div>
      </Page>
    </>
  );
}
