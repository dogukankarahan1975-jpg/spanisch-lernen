// Startseite: „Weiterlernen“ + Hauptbereiche.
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
    if (step.t === 'block' && step.phase === 'practice') label = `Übung ${step.i + 1}/${step.n}`;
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
            <a
              href={`#${paths.help()}`}
              className="relative flex min-h-11 min-w-11 flex-col items-center justify-center whitespace-nowrap rounded-xl px-2 text-xs font-semibold text-petrol active:bg-petrol-soft"
              aria-label="Hilfe"
              data-testid="home-help"
            >
              <Icon name="help" size={22} />
              <span className="compact-label">Hilfe</span>
            </a>
            <a
              href={`#${paths.settings()}`}
              className="relative flex min-h-11 min-w-11 flex-col items-center justify-center whitespace-nowrap rounded-xl px-2 text-xs font-semibold text-petrol active:bg-petrol-soft"
              aria-label="Einstellungen"
              data-testid="home-settings"
            >
              <Icon name="settings" size={22} />
              <span className="compact-label">Einstellungen</span>
            </a>
          </div>
        </div>
      </header>
      <Page className="pt-3">
        {!storageOk && (
          <div className="mb-4">
            <InfoBox tone="bad" icon="alert" title="Achtung: Dein Lernstand kann nicht gespeichert werden">
              Dieser Browser erlaubt gerade keine Speicherung (zum Beispiel im privaten Modus). Öffne die App in einem normalen Safari-Fenster oder über den Home-Bildschirm.
            </InfoBox>
          </div>
        )}

        <section className="rounded-3xl bg-petrol p-5 text-white shadow-lift" data-testid="continue-card">
          <h1 className="text-[1.45rem] font-bold leading-tight">Hallo! Lass uns weiter Spanisch lernen.</h1>
          <p className="mt-2 text-lg text-white/85">Heute kannst du etwas Neues lernen oder Gelerntes wiederholen.</p>
          {target ? (
            <>
              <div className="mt-4 rounded-2xl bg-white/12 p-4">
                <div className="text-sm font-semibold text-white/70">{target.mode === 'resume' ? 'Hier warst du zuletzt' : 'Nächste Lektion'}</div>
                <div className="text-sm text-white/70">{lessonLabel(target.lesson.id)}</div>
                <div className="mt-0.5 text-xl font-bold" data-testid="continue-title">
                  {target.lesson.title}
                </div>
                {position && (
                  <div className="mt-3">
                    <div className="mb-1 text-sm text-white/80">Zuletzt bei: {position.label}</div>
                    <ProgressBar value={position.value} tone="light" label="Fortschritt in der Lektion" />
                  </div>
                )}
              </div>
              <div className="mt-4">
                <Button to={paths.lesson(target.lesson.id)} variant="light" iconRight="next" testId="continue-btn">
                  {anyProgress ? 'Weiterlernen' : 'Erste Lektion starten'}
                </Button>
              </div>
            </>
          ) : (
            <div className="mt-4">
              <p className="mb-3 rounded-2xl bg-white/12 p-4">Du hast alle fertigen Lektionen abgeschlossen. Super! Mit Wiederholungen festigst du jetzt dein Wissen.</p>
              <Button to={paths.review()} variant="light" icon="repeat" testId="continue-btn">
                Wiederholen
              </Button>
            </div>
          )}
        </section>

        {today && today.a > 0 && (
          <p className="mt-4 rounded-2xl bg-good-soft px-4 py-3 text-good" data-testid="today">
            Heute hast du {today.a} {today.a === 1 ? 'Frage' : 'Fragen'} beantwortet, davon {today.c} richtig ({percent(today.c, today.a)} %).
            {today.l > 0 && ` Du hast ${today.l === 1 ? 'eine Lektion' : `${today.l} Lektionen`} abgeschlossen!`}
          </p>
        )}

        <nav className="mt-5 flex flex-col gap-3" aria-label="Hauptmenü">
          <MenuCard
            to={paths.course()}
            icon="book"
            title="Kurs"
            text="Alle Stufen, Kapitel und Lektionen"
            meta={`${cp.completed} / ${cp.ready} Lektionen abgeschlossen`}
            testId="menu-course"
          />
          <MenuCard
            to={paths.review()}
            icon="repeat"
            title="Wiederholen"
            text={counts.due > 0 ? `${counts.due} Wörter und Themen warten auf dich` : 'Wörter, Themen und Fehler wiederholen'}
            badge={counts.due > 0 ? String(counts.due) : undefined}
            testId="menu-review"
          />
          <MenuCard
            to={paths.test()}
            icon="test"
            title="Test machen"
            text="Prüfe dein Wissen"
            meta={lastTest ? `Letzter Test: ${percent(lastTest.correct, lastTest.total)} % · ${formatDate(lastTest.at)}` : undefined}
            testId="menu-test"
          />
          <MenuCard
            to={paths.theory()}
            icon="bulb"
            title="Grammatik erklärt"
            text="Alle Grammatikthemen – ausführlich und farbig"
            testId="menu-theory"
          />
          <MenuCard
            to={paths.learned()}
            icon="star"
            title="Mein Lernstand"
            text="Was kannst du schon, was solltest du wiederholen?"
            meta={practicedWords > 0 ? `${practicedWords} Wörter geübt · ${learnedWords} Wörter gelernt` : undefined}
            testId="menu-learned"
          />
        </nav>

        <p className="mt-8 text-center text-sm text-muted">Version {__APP_VERSION__} · Dein Lernstand ist auf diesem Gerät gespeichert.</p>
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
