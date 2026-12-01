// Startseite: "Dersime devam et" + Hauptbereiche.
import { useMemo, useSyncExternalStore } from 'react';
import { lessonLabel } from '../content';
import { buildLessonPlan, sectionLabel } from '../engine/lessonPlan';
import { continueTarget, courseProgress, itemCounts } from '../engine/progressInfo';
import { dayKey } from '../engine/srs';
import { isStorageOk, onStorageStatus, useProgress } from '../store/progress';
import { paths } from '../router';
import { Button, Card, InfoBox, Page, ProgressBar, cx, formatDate, percent } from '../ui/kit';
import { Icon, type IconName } from '../ui/Icon';

export function HomePage() {
  const lessons = useProgress((s) => s.lessons);
  const items = useProgress((s) => s.items);
  const last = useProgress((s) => s.last);
  const days = useProgress((s) => s.days);
  const tests = useProgress((s) => s.tests);
  const storageOk = useSyncExternalStore(onStorageStatus, isStorageOk, () => true);
  const now = Date.now();
  const target = continueTarget({ last, lessons });
  const counts = useMemo(() => itemCounts({ lessons, items }, now), [lessons, items, now]);
  const cp = courseProgress(lessons);
  const today = days[dayKey(now)];
  const lastTest = tests[tests.length - 1];
  const anyProgress = Object.keys(lessons).length > 0;
  const learnedWords = counts.words.learned + counts.words.mastered;
  const practicedWords = counts.words.learning + counts.words.review + learnedWords;

  const position = useMemo(() => {
    if (!target) return null;
    const run = lessons[target.lesson.id]?.run;
    if (!run || run.step === 0) return null;
    const plan = buildLessonPlan(target.lesson, run.seed, run.finalAttempt);
    const step = plan.steps[Math.min(run.step, plan.steps.length - 1)];
    let label = sectionLabel(step);
    if (step.t === 'block' && step.phase === 'practice') label = `Alıştırma ${step.i + 1}/${step.n}`;
    return { label, value: (run.step + 1) / plan.steps.length };
  }, [target, lessons]);

  return (
    <>
      <header className="safe-top">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-2 px-4 pt-3">
          <div className="flex min-w-0 items-center gap-2">
            <img src={`${import.meta.env.BASE_URL}icons/favicon.svg`} alt="" className="h-9 w-9 shrink-0" />
            <span className="text-lg font-bold text-petrol-dark">Ich lerne Spanisch</span>
          </div>
          {/* Die Knöpfe schrumpfen nicht (sonst brechen ihre Beschriftungen mitten im Wort um); der App-Name darf umbrechen. */}
          <div className="flex shrink-0 items-center">
            <a href={`#${paths.help()}`} className="flex min-h-11 flex-col items-center justify-center whitespace-nowrap rounded-xl px-2 text-xs font-semibold text-petrol active:bg-petrol-soft" data-testid="home-help">
              <Icon name="help" size={22} />
              Yardım
            </a>
            <a href={`#${paths.settings()}`} className="flex min-h-11 flex-col items-center justify-center whitespace-nowrap rounded-xl px-2 text-xs font-semibold text-petrol active:bg-petrol-soft" data-testid="home-settings">
              <Icon name="settings" size={22} />
              Ayarlar
            </a>
          </div>
        </div>
      </header>
      <Page className="pt-3">
        {!storageOk && (
          <div className="mb-4">
            <InfoBox tone="bad" icon="alert" title="Dikkat: ilerleme kaydedilemiyor">
              Bu tarayıcı şu anda veri kaydetmeye izin vermiyor (örneğin “Gizli” modda). Uygulamayı normal Safari penceresinde veya ana ekrandan aç.
            </InfoBox>
          </div>
        )}

        <section className="rounded-3xl bg-petrol p-5 text-white shadow-lift" data-testid="continue-card">
          <h1 className="text-[1.45rem] font-bold leading-tight">Merhaba! Almanca öğrenmeye devam edelim.</h1>
          <p className="mt-2 text-lg text-white/85">Bugün yeni bir konu öğrenebilir veya önceki konuları tekrar edebilirsin.</p>
          {target ? (
            <>
              <div className="mt-4 rounded-2xl bg-white/12 p-4">
                <div className="text-sm font-semibold text-white/70">{target.mode === 'resume' ? 'Kaldığın ders' : 'Sıradaki ders'}</div>
                <div className="text-sm text-white/70">{lessonLabel(target.lesson.id)}</div>
                <div className="mt-0.5 text-xl font-bold" data-testid="continue-title">
                  {target.lesson.title}
                </div>
                {position && (
                  <div className="mt-3">
                    <div className="mb-1 text-sm text-white/80">Kaldığın yer: {position.label}</div>
                    <ProgressBar value={position.value} tone="light" label="Dersteki ilerleme" />
                  </div>
                )}
              </div>
              <div className="mt-4">
                <Button to={paths.lesson(target.lesson.id)} variant="light" iconRight="next" testId="continue-btn">
                  {anyProgress ? 'Dersime devam et' : 'İlk derse başla'}
                </Button>
              </div>
            </>
          ) : (
            <div className="mt-4">
              <p className="mb-3 rounded-2xl bg-white/12 p-4">Hazır olan tüm dersleri tamamladın. Harika! Şimdi tekrar ederek bilgini sağlamlaştırabilirsin.</p>
              <Button to={paths.review()} variant="light" icon="repeat" testId="continue-btn">
                Tekrar et
              </Button>
            </div>
          )}
        </section>

        {today && today.a > 0 && (
          <p className="mt-4 rounded-2xl bg-good-soft px-4 py-3 text-good" data-testid="today">
            Bugün {today.a} soru cevapladın, {today.c} tanesi doğru (%{percent(today.c, today.a)}).
            {today.l > 0 && ` ${today.l} ders tamamladın!`}
          </p>
        )}

        <nav className="mt-5 flex flex-col gap-3" aria-label="Ana menü">
          <MenuCard
            to={paths.course()}
            icon="book"
            title="Derslerim"
            text="Tüm seviyeler, bölümler ve dersler"
            meta={`${cp.completed} / ${cp.ready} ders tamamlandı`}
            testId="menu-course"
          />
          <MenuCard
            to={paths.review()}
            icon="repeat"
            title="Tekrar et"
            text={counts.due > 0 ? `${counts.due} konu ve kelime tekrar bekliyor` : 'Kelimeleri, konuları ve hatalarını tekrar et'}
            badge={counts.due > 0 ? String(counts.due) : undefined}
            testId="menu-review"
          />
          <MenuCard
            to={paths.test()}
            icon="test"
            title="Test yap"
            text="Bilgini kontrol et"
            meta={lastTest ? `Son test: %${percent(lastTest.correct, lastTest.total)} · ${formatDate(lastTest.at)}` : undefined}
            testId="menu-test"
          />
          <MenuCard
            to={paths.theory()}
            icon="bulb"
            title="Konu anlatımı"
            text="Bütün dilbilgisi konuları – ayrıntılı ve renkli"
            testId="menu-theory"
          />
          <MenuCard
            to={paths.learned()}
            icon="star"
            title="Öğrendiklerim"
            text="Ne öğrendin, neyi tekrar etmelisin?"
            meta={practicedWords > 0 ? `${practicedWords} kelime çalışıldı · ${learnedWords} kelime öğrenildi` : undefined}
            testId="menu-learned"
          />
        </nav>

        <p className="mt-8 text-center text-sm text-muted">Sürüm {__APP_VERSION__} · İlerlemen bu cihazda kayıtlı.</p>
      </Page>
    </>
  );
}

function MenuCard({ to, icon, title, text, meta, badge, testId }: { to: string; icon: IconName; title: string; text: string; meta?: string; badge?: string; testId?: string }) {
  return (
    <Card to={to} className="flex items-center gap-4 p-4" testId={testId}>
      <span className={cx('flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-petrol-soft text-petrol')}>
        <Icon name={icon} size={28} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-bold text-ink">{title}</span>
        <span className="block text-ink-soft">{text}</span>
        {meta && <span className="mt-0.5 block text-sm font-semibold text-petrol">{meta}</span>}
      </span>
      {badge && <span className="rounded-full bg-warn px-2.5 py-1 text-sm font-bold text-white">{badge}</span>}
      <Icon name="next" className="shrink-0 text-muted" />
    </Card>
  );
}
