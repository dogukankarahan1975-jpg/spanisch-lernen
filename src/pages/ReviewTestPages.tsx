// Tekrar et (Wiederholung), Test yap (Lernstandskontrolle), laufende Sitzung und Testergebnis.
import { useEffect, useMemo, useState } from 'react';
import { lessonById, levels } from '../content';
import { isReady } from '../content/types';
import { hasStudied, itemCounts, openMistakes } from '../engine/progressInfo';
import { isStudied } from '../engine/sessions';
import { deriveSeed } from '../engine/rng';
import { useProgress } from '../store/progress';
import type { ReviewMode, TestType } from '../store/types';
import { navigate, paths } from '../router';
import { ExerciseView } from '../components/exercises/ExerciseView';
import { startReview, startTest, type StartResult } from '../components/sessionStart';
import { Button, Card, Dialog, InfoBox, Page, ProgressBar, Sheet, TopBar, cx, formatDate, percent } from '../ui/kit';
import { Icon, type IconName } from '../ui/Icon';
import type { Exercise } from '../content/types';
import { NotFound } from './NotFound';

// ---------------- Auswahl von Kapiteln/Unterkapiteln ----------------

type ScopeKind = 'level' | 'chapter' | 'topic';

function useStudiedScopes() {
  const lessons = useProgress((s) => s.lessons);
  return useMemo(() => {
    const out: { level: (typeof levels)[number]; chapters: { id: string; title: string; index: number; topics: { id: string; title: string }[] }[] }[] = [];
    for (const lv of levels) {
      const chapters = lv.chapters
        .map((ch, index) => ({
          id: ch.id,
          title: ch.title,
          index,
          topics: ch.topics.filter((t) => t.lessons.some((l) => isReady(l) && isStudied(lessons[l.id]))).map((t) => ({ id: t.id, title: t.title })),
        }))
        .filter((c) => c.topics.length > 0);
      if (chapters.length) out.push({ level: lv, chapters });
    }
    return out;
  }, [lessons]);
}

function ScopeSheet({ open, kind, title, onClose, onPick }: { open: boolean; kind: ScopeKind; title: string; onClose: () => void; onPick: (kind: ScopeKind, id: string) => void }) {
  const scopes = useStudiedScopes();
  return (
    <Sheet open={open} title={title} onClose={onClose}>
      {scopes.length === 0 && <p className="text-ink-soft">Henüz bir ders yapmadın.</p>}
      <div className="flex flex-col gap-4">
        {scopes.map(({ level, chapters }) => (
          <div key={level.id}>
            {kind === 'level' ? (
              <button type="button" onClick={() => onPick('level', level.id)} className="flex min-h-14 w-full items-center justify-between rounded-2xl border-2 border-line bg-surface px-4 text-left text-lg font-semibold active:bg-petrol-soft" data-testid={`pick-level-${level.id}`}>
                <span>
                  {level.code} – {level.title}
                </span>
                <Icon name="next" />
              </button>
            ) : (
              <>
                <div className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">
                  {level.code} – {level.title}
                </div>
                <div className="flex flex-col gap-2">
                  {chapters.map((ch) =>
                    kind === 'chapter' ? (
                      <button key={ch.id} type="button" onClick={() => onPick('chapter', ch.id)} className="flex min-h-14 w-full items-center justify-between gap-2 rounded-2xl border-2 border-line bg-surface px-4 py-2 text-left font-semibold active:bg-petrol-soft" data-testid={`pick-chapter-${ch.id}`}>
                        <span>
                          Bölüm {ch.index + 1}: {ch.title}
                        </span>
                        <Icon name="next" className="shrink-0" />
                      </button>
                    ) : (
                      <div key={ch.id} className="rounded-2xl bg-sand p-2">
                        <div className="px-2 pb-1 text-sm font-semibold text-muted">
                          Bölüm {ch.index + 1}: {ch.title}
                        </div>
                        {ch.topics.map((t) => (
                          <button key={t.id} type="button" onClick={() => onPick('topic', t.id)} className="mt-1 flex min-h-12 w-full items-center justify-between gap-2 rounded-xl bg-surface px-3 text-left font-semibold active:bg-petrol-soft" data-testid={`pick-topic-${t.id}`}>
                            <span>{t.title}</span>
                            <Icon name="next" className="shrink-0" />
                          </button>
                        ))}
                      </div>
                    ),
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </Sheet>
  );
}

function OptionRow({ icon, title, text, onClick, badge, testId, disabled }: { icon: IconName; title: string; text: string; onClick: () => void; badge?: string; testId?: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-left shadow-card active:bg-sand disabled:opacity-50"
      data-testid={testId}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-petrol-soft text-petrol">
        <Icon name={icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-bold">{title}</span>
        <span className="block text-ink-soft">{text}</span>
      </span>
      {badge && <span className="rounded-full bg-warn px-2.5 py-1 text-sm font-bold text-white">{badge}</span>}
      <Icon name="next" className="shrink-0 text-muted" />
    </button>
  );
}

// ---------------- Tekrar et ----------------

export function ReviewPage() {
  const state = useProgress();
  const [msg, setMsg] = useState<string | null>(null);
  const [scope, setScope] = useState<ScopeKind | null>(null);
  const now = Date.now();
  const counts = itemCounts(state, now);
  const mistakes = openMistakes(state);
  const studied = hasStudied(state);
  const active = state.session?.kind === 'review' ? state.session : null;

  const go = (r: StartResult) => {
    if (r.ok) navigate(paths.reviewSession());
    else setMsg(r.message);
  };
  const start = (mode: ReviewMode, sc?: string) => go(startReview(mode, sc));

  return (
    <>
      <TopBar title="Tekrar et" back={paths.home()} backLabel="Ana sayfa" home={false} />
      <Page>
        <h1 className="mb-1 text-2xl font-bold">Tekrar et</h1>
        <p className="mb-5 text-ink-soft">Tekrar, öğrendiklerini kalıcı yapar. Yanlış cevapladığın sorular bir kez daha sorulur.</p>

        {active && active.queue.length > 0 && (
          <div className="mb-5">
            <InfoBox tone="petrol" icon="play" title="Yarım kalan bir tekrarın var">
              <p className="mb-3">“{active.title}” – {active.answers.length} soru cevaplandı.</p>
              <Button size="md" to={paths.reviewSession()} testId="review-resume">
                Kaldığın yerden devam et
              </Button>
            </InfoBox>
          </div>
        )}

        {!studied ? (
          <InfoBox tone="sky" icon="bulb" title="Henüz tekrar edilecek bir şey yok">
            <p className="mb-3">Önce ilk dersi yap. Sonra öğrendiğin kelimeler ve konular burada görünecek.</p>
            <Button size="md" to={paths.course()}>
              Derslerime git
            </Button>
          </InfoBox>
        ) : (
          <>
            <Card className="mb-4 bg-petrol text-white" testId="review-due-card">
              <div className="text-sm font-semibold uppercase tracking-wide text-white/75">Önerilen</div>
              <div className="text-2xl font-bold">Günün tekrarı</div>
              <p className="mt-1 text-white/85">
                {counts.due > 0 ? `${counts.due} kelime ve konu tekrar zamanı geldi.` : 'Şu an tekrar zamanı gelen bir şey yok. Yine de birkaç soru çözebilirsin.'}
              </p>
              <div className="mt-4">
                <Button variant="light" icon="play" onClick={() => start('due')} testId="review-due">
                  Tekrara başla
                </Button>
              </div>
            </Card>
            <div className="flex flex-col gap-3">
              <OptionRow icon="alert" title="Hatalarımı tekrar et" text={mistakes > 0 ? `${mistakes} soruda hata yaptın` : 'Şu an açık hatan yok'} badge={mistakes > 0 ? String(mistakes) : undefined} onClick={() => start('mistakes')} testId="review-mistakes" />
              <OptionRow icon="book" title="Sadece kelimeler" text="Öğrendiğin kelimeleri tekrar et" onClick={() => start('words')} testId="review-words" />
              <OptionRow icon="bulb" title="Sadece dilbilgisi" text="Cümle kurallarını tekrar et" onClick={() => start('grammar')} testId="review-grammar" />
              <OptionRow icon="repeat" title="Karışık sorular" text="Öğrendiklerinden rastgele sorular" onClick={() => start('random')} testId="review-random" />
            </div>
            <h2 className="mb-3 mt-7 text-lg font-bold">Belirli bir yeri tekrar et</h2>
            <div className="flex flex-col gap-3">
              <OptionRow icon="list" title="Bir bölüm seç" text="Bölümdeki tüm dersler" onClick={() => setScope('chapter')} testId="review-pick-chapter" />
              <OptionRow icon="list" title="Bir konu seç" text="Sadece bir alt konu" onClick={() => setScope('topic')} testId="review-pick-topic" />
              <OptionRow icon="list" title="Bir seviye seç" text="Bütün bir seviyeyi tekrar et" onClick={() => setScope('level')} testId="review-pick-level" />
            </div>
          </>
        )}
        <ScopeSheet
          open={scope !== null}
          kind={scope ?? 'chapter'}
          title={scope === 'level' ? 'Seviye seç' : scope === 'topic' ? 'Konu seç' : 'Bölüm seç'}
          onClose={() => setScope(null)}
          onPick={(k, id) => {
            setScope(null);
            start(k, id);
          }}
        />
        <Dialog open={msg !== null} title="Bilgi" confirmLabel="Tamam" cancelLabel="Kapat" onConfirm={() => setMsg(null)} onCancel={() => setMsg(null)}>
          {msg}
        </Dialog>
      </Page>
    </>
  );
}

// ---------------- Test yap ----------------

const SIZES = [10, 15, 20];

export function TestPage() {
  const state = useProgress();
  const [size, setSize] = useState(10);
  const [msg, setMsg] = useState<string | null>(null);
  const [scope, setScope] = useState<{ kind: ScopeKind; type: TestType } | null>(null);
  const studied = hasStudied(state);
  const active = state.session?.kind === 'test' ? state.session : null;
  const recent = [...state.tests].reverse().slice(0, 6);

  const start = (type: TestType, sc?: string) => {
    const r = startTest(type, sc, size);
    if (r.ok) navigate(paths.testSession());
    else setMsg(r.message);
  };

  return (
    <>
      <TopBar title="Test yap" back={paths.home()} backLabel="Ana sayfa" home={false} />
      <Page>
        <h1 className="mb-1 text-2xl font-bold">Test yap</h1>
        <p className="mb-4 text-ink-soft">Testte sadece öğrendiğin konulardan sorular gelir. Her soruya bir kez cevap verirsin. Sonunda sonucunu ve tekrar etmen gereken konuları görürsün.</p>

        {active && active.queue.length > 0 && (
          <div className="mb-5">
            <InfoBox tone="petrol" icon="play" title="Yarım kalan bir testin var">
              <p className="mb-3">“{active.title}” – {active.answers.length} / {active.ex.length} soru cevaplandı.</p>
              <Button size="md" to={paths.testSession()} testId="test-resume">
                Teste devam et
              </Button>
            </InfoBox>
          </div>
        )}

        {!studied ? (
          <InfoBox tone="sky" icon="bulb" title="Önce bir ders yap">
            <p className="mb-3">Test, öğrendiğin konulardan hazırlanır. Henüz bir ders yapmadın.</p>
            <Button size="md" to={paths.course()}>
              Derslerime git
            </Button>
          </InfoBox>
        ) : (
          <>
            <div className="mb-5">
              <div className="mb-2 font-semibold">Kaç soru olsun?</div>
              <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Soru sayısı">
                {SIZES.map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={size === n}
                    onClick={() => setSize(n)}
                    className={cx('min-h-12 rounded-2xl border-2 text-lg font-bold', size === n ? 'border-petrol bg-petrol text-white' : 'border-line bg-surface')}
                    data-testid={`size-${n}`}
                  >
                    {n} soru
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <OptionRow icon="test" title="Genel test" text="Şimdiye kadar öğrendiğin her şey" onClick={() => start('all')} testId="test-all" />
              <OptionRow icon="list" title="Bölüm testi" text="Bir bölüm seç" onClick={() => setScope({ kind: 'chapter', type: 'chapter' })} testId="test-chapter" />
              <OptionRow icon="list" title="Konu testi" text="Bir alt konu seç" onClick={() => setScope({ kind: 'topic', type: 'topic' })} testId="test-topic" />
              <OptionRow icon="flag" title="Seviye testi" text="Bir seviyenin tamamı" onClick={() => setScope({ kind: 'level', type: 'level' })} testId="test-level" />
              <OptionRow icon="book" title="Kelime testi" text="Sadece kelimeler" onClick={() => start('vocab')} testId="test-vocab" />
              <OptionRow icon="bulb" title="Dilbilgisi testi" text="Sadece cümle kuralları" onClick={() => start('grammar')} testId="test-grammar" />
              <OptionRow icon="alert" title="Hatalarımdan test" text="Daha önce yanlış yaptığın sorular" onClick={() => start('mistakes')} testId="test-mistakes" />
              <OptionRow icon="repeat" title="Karışık tekrar testi" text="Rastgele seçilmiş sorular" onClick={() => start('random')} testId="test-random" />
            </div>
          </>
        )}

        {recent.length > 0 && (
          <>
            <h2 className="mb-3 mt-7 text-lg font-bold">Son testlerin</h2>
            <div className="flex flex-col gap-2">
              {recent.map((t) => (
                <a key={t.id} href={`#${paths.testResult(t.id)}`} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3 active:bg-sand" data-testid="recent-test">
                  <span className="min-w-0">
                    <span className="block font-semibold">{t.title}</span>
                    <span className="block text-sm text-muted">{formatDate(t.at)}</span>
                  </span>
                  <span className={cx('rounded-full px-3 py-1 font-bold', scoreTone(percent(t.correct, t.total)))}>%{percent(t.correct, t.total)}</span>
                </a>
              ))}
            </div>
          </>
        )}
        <ScopeSheet
          open={scope !== null}
          kind={scope?.kind ?? 'chapter'}
          title={scope?.kind === 'level' ? 'Seviye seç' : scope?.kind === 'topic' ? 'Konu seç' : 'Bölüm seç'}
          onClose={() => setScope(null)}
          onPick={(_k, id) => {
            const t = scope!.type;
            setScope(null);
            start(t, id);
          }}
        />
        <Dialog open={msg !== null} title="Bilgi" confirmLabel="Tamam" cancelLabel="Kapat" onConfirm={() => setMsg(null)} onCancel={() => setMsg(null)}>
          {msg}
        </Dialog>
      </Page>
    </>
  );
}

function scoreTone(p: number) {
  return p >= 80 ? 'bg-good-soft text-good' : p >= 60 ? 'bg-sky-soft text-sky' : 'bg-warn-soft text-warn';
}

// ---------------- laufende Sitzung ----------------

export function SessionPage({ kind }: { kind: 'review' | 'test' }) {
  const session = useProgress((s) => s.session);
  const answerSession = useProgress((s) => s.answerSession);
  const finishSession = useProgress((s) => s.finishSession);
  const dropSession = useProgress((s) => s.dropSession);
  const [held, setHeld] = useState<{ ex: Exercise; willRetry: boolean } | null>(null);
  const [seq, setSeq] = useState(0);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const hub = kind === 'review' ? paths.review() : paths.test();
  const mine = session && session.kind === kind ? session : null;
  const testDone = kind === 'test' && mine !== null && !held && mine.queue.length === 0;

  useEffect(() => {
    if (testDone) {
      const id = finishSession();
      if (id) navigate(paths.testResult(id), { replace: true });
    }
  }, [testDone, finishSession]);

  if (!mine) {
    return (
      <>
        <TopBar title={kind === 'review' ? 'Tekrar' : 'Test'} back={hub} />
        <Page>
          <InfoBox tone="sky" icon="bulb" title={kind === 'review' ? 'Açık bir tekrar yok' : 'Açık bir test yok'}>
            <p className="mb-3">Yeni bir {kind === 'review' ? 'tekrar' : 'test'} başlatabilirsin.</p>
            <Button size="md" to={hub}>
              {kind === 'review' ? 'Tekrar et' : 'Test yap'}
            </Button>
          </InfoBox>
        </Page>
      </>
    );
  }

  const total = mine.ex.length + mine.retried.length;
  const done = mine.answers.length - (held ? 1 : 0);
  const currentIndex = held ? null : (mine.queue[0] ?? null);
  const ex = held?.ex ?? (currentIndex !== null ? mine.ex[currentIndex] : undefined);

  const end = () => {
    if (kind === 'test') {
      if (mine.answers.length === 0) {
        dropSession();
        navigate(hub);
        return;
      }
      const id = finishSession();
      if (id) navigate(paths.testResult(id), { replace: true });
    } else {
      finishSession();
      navigate(hub);
    }
  };

  if (!ex) {
    if (kind === 'test') return <Page><p className="text-muted">Sonuç hazırlanıyor…</p></Page>;
    return <ReviewDone />;
  }

  const willRetry = kind === 'review' && currentIndex !== null && !mine.retried.includes(currentIndex);

  return (
    <div className="flex min-h-dvh flex-col" data-testid={`session-${kind}`}>
      <TopBar
        title={mine.title}
        back={hub}
        backLabel={kind === 'review' ? 'Tekrar' : 'Test'}
        right={
          <button type="button" onClick={() => setConfirmEnd(true)} className="min-h-11 rounded-xl px-2 text-sm font-semibold text-bad active:bg-bad-soft" data-testid="session-end">
            Bitir
          </button>
        }
        home={false}
      />
      <div className="mx-auto w-full max-w-xl px-4 pt-3">
        <div className="mb-1.5 flex justify-between text-sm font-semibold text-ink-soft">
          <span data-testid="session-progress">
            Soru {Math.min(done + 1, total)} / {total}
          </span>
          <span>{kind === 'test' ? 'Test' : 'Tekrar'}</span>
        </div>
        <ProgressBar value={done / total} label="İlerleme" />
      </div>
      <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-8 pt-5">
        {mine.note && mine.answers.length === 0 && !held && (
          <div className="mb-4" data-testid="session-note">
            <InfoBox tone="sky" icon="bulb">
              {mine.note}
            </InfoBox>
          </div>
        )}
        <ExerciseView
          key={`${seq}`}
          ex={ex}
          mode={kind === 'test' ? 'test' : 'review'}
          willRetry={held ? held.willRetry : willRetry}
          seed={deriveSeed(mine.startedAt, seq)}
          onChecked={(ok, detail) => {
            answerSession(ok, detail);
            setHeld({ ex, willRetry });
          }}
          onContinue={() => {
            setHeld(null);
            setSeq((x) => x + 1);
            window.scrollTo(0, 0);
          }}
        />
      </main>
      <Dialog
        open={confirmEnd}
        title={kind === 'test' ? 'Testi bitirmek istiyor musun?' : 'Tekrarı bitirmek istiyor musun?'}
        confirmLabel={kind === 'test' ? 'Evet, testi bitir' : 'Evet, bitir'}
        cancelLabel="Devam et"
        onCancel={() => setConfirmEnd(false)}
        onConfirm={() => {
          setConfirmEnd(false);
          end();
        }}
      >
        {kind === 'test' ? 'Cevapladığın sorular değerlendirilir. Cevaplamadığın sorular sayılmaz.' : 'Cevapladığın sorular kaydedildi.'}
      </Dialog>
    </div>
  );
}

function ReviewDone() {
  const session = useProgress((s) => s.session)!;
  const finishSession = useProgress((s) => s.finishSession);
  const first = new Map<number, boolean>();
  for (const a of session.answers) if (!first.has(a.i)) first.set(a.i, a.ok);
  const correct = [...first.values()].filter(Boolean).length;
  const total = first.size;
  const again = () => {
    const { mode, scope } = session;
    finishSession();
    const r = startReview(mode as ReviewMode, scope);
    if (!r.ok) navigate(paths.review());
  };
  return (
    <>
      <TopBar title={session.title} back={paths.review()} backLabel="Tekrar" />
      <Page className="text-center" >
        <div data-testid="review-done">
          <div className="mb-3 mt-4 text-6xl">{correct === total ? '🌟' : '👏'}</div>
          <h1 className="mb-2 text-2xl font-bold">Tekrar bitti!</h1>
          <p className="mb-2 text-lg text-ink-soft">
            {total} sorudan {correct} tanesini ilk denemede doğru yaptın (%{percent(correct, total)}).
          </p>
          <p className="mb-6 text-ink-soft">{correct < total ? 'Yanlış yaptığın soruları bir kez daha çalıştın. Bunlar ileride yine karşına çıkacak.' : 'Çok güzel! Böyle devam et.'}</p>
          <div className="flex flex-col gap-3 text-left">
            <Button icon="repeat" onClick={again} testId="review-again">
              Yeni sorularla tekrar et
            </Button>
            <Button
              variant="secondary"
              icon="back"
              onClick={() => {
                finishSession();
                navigate(paths.review());
              }}
              testId="review-finish"
            >
              Tekrar menüsüne dön
            </Button>
            <Button
              variant="ghost"
              icon="home"
              onClick={() => {
                finishSession();
                navigate(paths.home());
              }}
            >
              Ana sayfa
            </Button>
          </div>
        </div>
      </Page>
    </>
  );
}

// ---------------- Testergebnis ----------------

export function TestResultPage({ id }: { id: string }) {
  const tests = useProgress((s) => s.tests);
  const [msg, setMsg] = useState<string | null>(null);
  const idx = tests.findIndex((t) => t.id === id);
  const t = tests[idx];
  if (!t) return <NotFound />;
  const pct = percent(t.correct, t.total);
  const prev = [...tests.slice(0, idx)].reverse().find((x) => x.type === t.type && x.scope === t.scope);
  const prevPct = prev ? percent(prev.correct, prev.total) : null;
  const lessonRows = Object.entries(t.byLesson)
    .map(([lid, v]) => ({ lid, lesson: lessonById.get(lid), ...v, p: percent(v.c, v.t) }))
    .filter((r) => r.lesson);
  const good = lessonRows.filter((r) => r.p >= 80);
  const weak = lessonRows.filter((r) => r.p < 60);
  const mid = lessonRows.filter((r) => r.p >= 60 && r.p < 80);

  const again = () => {
    const r = startTest(t.type, t.scope, Math.max(10, t.total));
    if (r.ok) navigate(paths.testSession());
    else setMsg(r.message);
  };

  return (
    <>
      <TopBar title="Test sonucu" back={paths.test()} backLabel="Test" />
      <Page>
        <div data-testid="test-result">
          <p className="text-sm font-semibold text-muted">{formatDate(t.at)}</p>
          <h1 className="mb-4 text-2xl font-bold">{t.title}</h1>
          <Card className="mb-4 text-center">
            <div className={cx('mx-auto mb-2 flex h-28 w-28 items-center justify-center rounded-full text-3xl font-bold', scoreTone(pct))} data-testid="result-percent">
              %{pct}
            </div>
            <div className="flex justify-center gap-6 text-lg">
              <span className="font-semibold text-good">✓ {t.correct} doğru</span>
              <span className="font-semibold text-bad">✗ {t.total - t.correct} yanlış</span>
            </div>
            <p className="mt-3 text-ink-soft">{pct >= 80 ? 'Çok iyi! Bu konuları iyi biliyorsun.' : pct >= 60 ? 'İyi gidiyorsun. Birkaç konuyu tekrar etmek faydalı olur.' : 'Bu konuları biraz daha tekrar edelim. Bu çok normal – tekrar ettikçe kolaylaşır.'}</p>
          </Card>

          {prevPct !== null && (
            <Card className="mb-4" testId="result-compare">
              <div className="mb-1 font-bold">Önceki testle karşılaştırma</div>
              <p className="text-lg">
                Önceki: %{prevPct} → Şimdi: %{pct}{' '}
                <span className={cx('font-bold', pct > prevPct ? 'text-good' : pct < prevPct ? 'text-warn' : 'text-ink-soft')}>
                  ({pct > prevPct ? `+${pct - prevPct} puan, daha iyi!` : pct < prevPct ? `${pct - prevPct} puan` : 'aynı'})
                </span>
              </p>
              <p className="text-sm text-muted">Önceki test: {formatDate(prev!.at)}</p>
            </Card>
          )}

          {Object.keys(t.byArea).length > 1 && (
            <>
              <h2 className="mb-2 mt-6 text-lg font-bold">Alanlara göre</h2>
              <div className="flex flex-col gap-3">
                {Object.entries(t.byArea).map(([area, v]) => (
                  <div key={area}>
                    <div className="mb-1 flex justify-between font-semibold">
                      <span>{area}</span>
                      <span>
                        {v.c} / {v.t}
                      </span>
                    </div>
                    <ProgressBar value={v.c / v.t} tone={v.c / v.t >= 0.8 ? 'good' : 'petrol'} label={area} />
                  </div>
                ))}
              </div>
            </>
          )}

          {good.length > 0 && <ResultGroup title="İyi bildiğin konular" rows={good} tone="good" />}
          {mid.length > 0 && <ResultGroup title="Fena değil, biraz tekrar iyi olur" rows={mid} tone="sky" />}
          {weak.length > 0 && <ResultGroup title="Zorlandığın konular – tekrar etmeni öneririm" rows={weak} tone="warn" withReview />}

          <div className="mt-7 flex flex-col gap-3">
            {t.correct < t.total && (
              <Button
                icon="alert"
                onClick={() => {
                  const r = startReview('mistakes', undefined);
                  if (r.ok) navigate(paths.reviewSession());
                  else setMsg(r.message);
                }}
                testId="result-review-mistakes"
              >
                Hatalarımı tekrar et
              </Button>
            )}
            <Button variant="secondary" icon="repeat" onClick={again} testId="result-again">
              Testi tekrar yap (yeni sorular)
            </Button>
            <Button variant="ghost" icon="home" to={paths.home()}>
              Ana sayfa
            </Button>
          </div>
        </div>
        <Dialog open={msg !== null} title="Bilgi" confirmLabel="Tamam" cancelLabel="Kapat" onConfirm={() => setMsg(null)} onCancel={() => setMsg(null)}>
          {msg}
        </Dialog>
      </Page>
    </>
  );
}

function ResultGroup({ title, rows, tone, withReview }: { title: string; rows: { lid: string; lesson: ReturnType<typeof lessonById.get>; c: number; t: number; p: number }[]; tone: 'good' | 'warn' | 'sky'; withReview?: boolean }) {
  return (
    <>
      <h2 className="mb-2 mt-6 text-lg font-bold">{title}</h2>
      <div className="flex flex-col gap-2">
        {rows.map((r) => (
          <div key={r.lid} className="rounded-2xl border border-line bg-surface p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold">{r.lesson!.title}</span>
              <span className={cx('rounded-full px-2.5 py-0.5 text-sm font-bold', tone === 'good' ? 'bg-good-soft text-good' : tone === 'warn' ? 'bg-warn-soft text-warn' : 'bg-sky-soft text-sky')}>
                {r.c}/{r.t}
              </span>
            </div>
            {withReview && (
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="soft" full={false} icon="repeat" onClick={() => { const res = startReview('lesson', r.lid); if (res.ok) navigate(paths.reviewSession()); }}>
                  Tekrar et
                </Button>
                <Button size="sm" variant="ghost" full={false} icon="book" to={paths.lesson(r.lid)}>
                  Derse git
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

