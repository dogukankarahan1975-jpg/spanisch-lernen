// Lektionsplayer: Einführung → Neue Wörter → Erklärung → Übungen → Wiederholung → Abschlusskontrolle → Zusammenfassung.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Exercise, ExplainStep, Lesson, PlannedLesson } from '../content/types';
import { isReady } from '../content/types';
import { allEntries, entryById, lessonLabel, nextReadyLesson, prevReadyLesson, skillById, wordById, type LessonLoc } from '../content';
import { buildLessonPlan, countExercises, FINAL_SIZE, PASS_RATIO, sectionLabel, type LessonPlan, type Step } from '../engine/lessonPlan';
import { deriveSeed } from '../engine/rng';
import { statusOf } from '../engine/srs';
import { useProgress } from '../store/progress';
import type { LessonRun } from '../store/types';
import { navigate, paths } from '../router';
import { ExerciseView } from '../components/exercises/ExerciseView';
import { ExplainTable } from '../components/ExplainTable';
import { startReview } from '../components/sessionStart';
import {
  BottomBar,
  Button,
  Card,
  ColorSwatch,
  Es,
  Dialog,
  InfoBox,
  Aussprachehilfe,
  Page,
  ProgressBar,
  Sheet,
  StatusPill,
  TopBar,
  De,
  WordEs,
  cx,
  percent,
} from '../ui/kit';
import { Icon } from '../ui/Icon';
import { SpeakButton } from '../ui/Speak';
import { speechText } from '../ui/speech';
import { NotFound } from './NotFound';
import { TheoryLinks } from './TheoryPages';
import { adjectiveFormList, pluralArticle, pluralForm } from '../content/spanish';

export function LessonPage({ lessonId }: { lessonId: string }) {
  const loc = entryById.get(lessonId);
  if (!loc) return <NotFound />;
  if (!isReady(loc.entry)) return <PlannedView entry={loc.entry} loc={loc} />;
  return <LessonRunner key={lessonId} lesson={loc.entry} loc={loc} />;
}

// ---------------- geplante Lektion ----------------

function PlannedView({ entry, loc }: { entry: PlannedLesson; loc: LessonLoc }) {
  return (
    <>
      <TopBar title={entry.title} back={paths.chapter(loc.chapter.id)} backLabel="Kapitel" />
      <Page>
        <p className="mb-1 text-sm font-semibold text-muted">{lessonLabel(entry.id)}</p>
        <h1 className="mb-4 text-2xl font-bold">{entry.title}</h1>
        <InfoBox tone="warn" icon="clock" title="Diese Lektion wird gerade geschrieben">
          Der Inhalt dieser Lektion ist noch nicht fertig. Du kannst mit den fertigen Lektionen weiterlernen. Sobald diese Lektion fertig ist, erscheint sie hier.
        </InfoBox>
        <Card className="mt-5">
          <div className="mb-2 font-bold">Das lernst du hier:</div>
          <p className="mb-2">{entry.goal}</p>
          {entry.points && (
            <ul className="list-disc space-y-1 pl-5 text-ink-soft">
              {entry.points.map((p, i) => (
                <li key={i}>
                  <De>{p}</De>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <div className="mt-6 flex flex-col gap-3">
          <Button to={paths.chapter(loc.chapter.id)} variant="secondary" icon="back">
            Zurück zum Kapitel
          </Button>
          <Button to={paths.home()} variant="ghost" icon="home">
            Startseite
          </Button>
        </div>
      </Page>
    </>
  );
}

// ---------------- Lektion ----------------

function LessonRunner({ lesson, loc }: { lesson: Lesson; loc: LessonLoc }) {
  const lp = useProgress((s) => s.lessons[lesson.id]);
  const openLesson = useProgress((s) => s.openLesson);
  const prev = prevReadyLesson(lesson.id);
  const prevDone = useProgress((s) => (prev ? s.lessons[prev.id]?.status === 'completed' : true));
  const [gateOk, setGateOk] = useState(false);
  const needsGate = !lp && !prevDone && !gateOk;

  useEffect(() => {
    if (!needsGate) openLesson(lesson.id);
  }, [needsGate, lesson.id, openLesson]);

  if (needsGate && prev) {
    return (
      <>
        <TopBar title={lesson.title} back={paths.chapter(loc.chapter.id)} backLabel="Kapitel" />
        <Page>
          <h1 className="mb-4 text-2xl font-bold">{lesson.title}</h1>
          <InfoBox tone="warn" icon="alert" title="Mach am besten zuerst die vorherige Lektion">
            Einige Wörter dieser Lektion lernst du in den Lektionen davor. Der Reihe nach geht es leichter.
          </InfoBox>
          <div className="mt-6 flex flex-col gap-3">
            <Button to={paths.lesson(prev.id)} icon="back">
              Zur vorherigen Lektion: {prev.title}
            </Button>
            <Button variant="secondary" onClick={() => setGateOk(true)} testId="gate-continue">
              Trotzdem starten
            </Button>
          </div>
        </Page>
      </>
    );
  }

  if (!lp?.run) {
    return (
      <>
        <TopBar title={lesson.title} back={paths.chapter(loc.chapter.id)} backLabel="Kapitel" />
        <Page>
          <p className="text-muted">Wird geladen …</p>
        </Page>
      </>
    );
  }
  return <LessonBody lesson={lesson} loc={loc} run={lp.run} />;
}

function LessonBody({ lesson, loc, run }: { lesson: Lesson; loc: LessonLoc; run: LessonRun }) {
  const plan = useMemo(() => buildLessonPlan(lesson, run.seed, run.finalAttempt), [lesson, run.seed, run.finalAttempt]);
  const goToStep = useProgress((s) => s.goToStep);
  const initBlock = useProgress((s) => s.initBlock);
  const stepIndex = Math.min(run.step, plan.steps.length - 1);
  const step = plan.steps[stepIndex];
  const [contents, setContents] = useState(false);
  const [explainSheet, setExplainSheet] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  // Übungsblock vorbereiten (oder fortsetzen).
  const blockReady = step.t !== 'block' || (run.block !== null && run.block.step === stepIndex);
  useEffect(() => {
    if (step.t === 'block' && !blockReady) initBlock(lesson.id, stepIndex, step.ex.map((e) => e.id));
  }, [step, blockReady, stepIndex, lesson.id, initBlock]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stepIndex]);

  const go = (i: number) => goToStep(lesson.id, Math.max(0, Math.min(plan.steps.length - 1, i)));
  const next = () => go(stepIndex + 1);
  const back = () => go(stepIndex - 1);

  let content: ReactNode = null;
  let nav: ReactNode = null;
  const navButtons = (nextLabel = 'Weiter') => (
    <BottomBar>
      {stepIndex > 0 && (
        <Button variant="secondary" full={false} className="nav-back relative" icon="back" onClick={back} testId="step-back">
          Zurück
        </Button>
      )}
      <Button full={false} className="flex-[2]" iconRight="next" onClick={next} testId="step-next">
        {nextLabel}
      </Button>
    </BottomBar>
  );

  switch (step.t) {
    case 'intro':
      content = <IntroStep lesson={lesson} plan={plan} run={run} />;
      nav = navButtons(run.maxStep > 0 ? 'Weiter' : 'Los geht’s');
      break;
    case 'word':
      content = <WordStep lesson={lesson} step={step} levelIndex={loc.levelIndex} />;
      nav = navButtons();
      break;
    case 'words':
      content = <WordsOverview lesson={lesson} onAgain={() => go(plan.wordsStart)} />;
      nav = navButtons('Zu den Übungen');
      break;
    case 'explain':
      content = <ExplainCard step={lesson.explain[step.i]} index={step.i} total={step.n} />;
      nav = navButtons(step.i === step.n - 1 ? 'Übungen starten' : 'Weiter');
      break;
    case 'block':
      content = blockReady ? (
        <BlockRunner
          key={`${stepIndex}-${run.finalAttempt}`}
          lesson={lesson}
          plan={plan}
          step={step}
          stepIndex={stepIndex}
          run={run}
          onNext={next}
          onShowExplain={() => setExplainSheet(true)}
        />
      ) : (
        <p className="text-muted">Wird vorbereitet …</p>
      );
      break;
    case 'summary':
      content = <SummaryStep lesson={lesson} loc={loc} plan={plan} run={run} go={go} />;
      break;
  }

  const sectionText = (() => {
    if (step.t === 'word') return `Neue Wörter · ${step.i + 1}/${step.n}`;
    if (step.t === 'explain') return `Erklärung · ${step.i + 1}/${step.n}`;
    if (step.t === 'block' && step.phase === 'practice') return `Übung ${step.i + 1}/${step.n}`;
    return sectionLabel(step);
  })();

  return (
    <div className="flex min-h-dvh flex-col" ref={topRef} data-testid="lesson" data-step={stepIndex} data-steptype={step.t}>
      <TopBar
        title={`Lektion ${loc.numberInChapter}`}
        back={paths.chapter(loc.chapter.id)}
        backLabel="Kapitel"
      />
      <div className="mx-auto w-full max-w-xl px-4 pt-3">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-petrol-dark" data-testid="section-label">
            {sectionText}
          </span>
          <button type="button" onClick={() => setContents(true)} className="flex min-h-10 items-center gap-1 rounded-xl px-2 text-sm font-semibold text-petrol active:bg-petrol-soft" data-testid="contents-open">
            <Icon name="list" size={18} />
            Abschnitte
          </button>
        </div>
        <ProgressBar value={(stepIndex + 1) / plan.steps.length} label="Fortschritt in der Lektion" />
        {stepIndex < run.maxStep && step.t !== 'block' && step.t !== 'summary' && (
          <button type="button" onClick={() => go(run.maxStep)} className="mt-3 w-full rounded-2xl bg-sky-soft px-4 py-2 text-left font-semibold text-sky" data-testid="resume-max">
            Zurück zu deiner Stelle: {sectionLabel(plan.steps[run.maxStep])} →
          </button>
        )}
      </div>
      <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-8 pt-5">{content}</main>
      {nav}
      <ContentsSheet open={contents} onClose={() => setContents(false)} plan={plan} run={run} stepIndex={stepIndex} lesson={lesson} go={(i) => { setContents(false); go(i); }} />
      <Sheet open={explainSheet} title="Erklärung" onClose={() => setExplainSheet(false)}>
        <div className="space-y-4">
          {lesson.explain.map((e, i) => (
            <ExplainCard key={i} step={e} index={i} total={lesson.explain.length} />
          ))}
        </div>
      </Sheet>
    </div>
  );
}

// ---------------- Schritte ----------------

function IntroStep({ lesson, plan, run }: { lesson: Lesson; plan: LessonPlan; run: LessonRun }) {
  const lp = useProgress((s) => s.lessons[lesson.id]);
  return (
    <div data-testid="intro">
      <p className="mb-1 text-sm font-semibold text-muted">{lessonLabel(lesson.id)}</p>
      <h1 className="mb-4 text-3xl font-bold leading-tight text-ink">{lesson.title}</h1>
      <div className="mb-5 rounded-3xl bg-petrol p-5 text-white shadow-card">
        <div className="mb-1 text-sm font-semibold uppercase tracking-wide text-white/75">In dieser Lektion</div>
        <p className="text-xl font-semibold leading-snug">{lesson.goal}</p>
      </div>
      <div className="space-y-3 text-lg leading-relaxed">
        {lesson.intro.map((p, i) => (
          <p key={i}>
            <De>{p}</De>
          </p>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-surface p-4 text-center shadow-card">
          <div className="text-3xl font-bold text-petrol">{lesson.words.length}</div>
          <div className="text-ink-soft">{lesson.words.length === 1 ? 'neues Wort' : 'neue Wörter'}</div>
        </div>
        <div className="rounded-2xl bg-surface p-4 text-center shadow-card">
          <div className="text-3xl font-bold text-petrol">{countExercises(plan)}</div>
          <div className="text-ink-soft">Übungen</div>
        </div>
      </div>
      <TheoryLinks lessonId={lesson.id} className="mt-6" />
      {lp?.status === 'completed' && (
        <div className="mt-5">
          <InfoBox tone="good" icon="check" title="Diese Lektion hast du schon abgeschlossen">
            Dein bestes Ergebnis: {lp.bestScore ?? 0} %. Jetzt wiederholst du die Lektion.
          </InfoBox>
        </div>
      )}
      <p className="mt-5 text-ink-soft">
        Du kannst jederzeit aufhören. Deine Stelle wird automatisch gespeichert.{run.maxStep > 0 ? '' : ' Wenn du bereit bist, legen wir los!'}
      </p>
    </div>
  );
}

/** Lange Wörter (z. B. „empadronamiento“) etwas kleiner, damit sie auch bei großer Schrift passen. */
function headSize(es: string): string {
  const longest = Math.max(...es.split(/\s+/).map((t) => t.length));
  return longest > 14 ? 'text-2xl' : longest > 10 ? 'text-3xl' : 'text-4xl';
}

function WordStep({ lesson, step, levelIndex }: { lesson: Lesson; step: Extract<Step, { t: 'word' }>; levelIndex: number }) {
  const w = step.word;
  return (
    <div data-testid="word-card">
      <p className="mb-3 text-center font-semibold text-muted">
        Neues Wort {step.i + 1} / {step.n}
      </p>
      <Card className="text-center [overflow-wrap:anywhere]">
        <div className="flex flex-col items-center gap-2 py-2">
          {w.em && (
            <span className="text-7xl leading-none" role="img" aria-label="Bild">
              {w.em}
            </span>
          )}
          {w.sw && <ColorSwatch color={w.sw} />}
          <div className={cx('mt-2 max-w-full font-bold leading-tight hyphens-auto', headSize(w.es))}>
            <WordEs es={w.es} art={w.art} />
          </div>
          <SpeakButton text={speechText(w.es, w.art)} variant="pill" className="mt-1" />
          <Aussprachehilfe text={w.aus} className="text-lg" />
          <div className="my-3 h-px w-24 bg-line" />
          <div className="text-sm font-semibold text-muted">Deutsch</div>
          <div className="text-3xl font-bold text-petrol-dark">{w.de}</div>
          {levelIndex >= 1 && w.pos === 'noun' && pluralForm(w) && (
            <div className="mt-2 text-ink-soft">
              Mehrzahl: <WordEs es={pluralForm(w)!} art={pluralArticle(w)} className="font-semibold" />
            </div>
          )}
          {levelIndex >= 1 && w.pos === 'adj' && !/\s/.test(w.es) && (
            <div className="mt-2 text-ink-soft" data-testid="adj-forms">
              Formen: <Es className="font-semibold">{adjectiveFormList(w.es, w.f).join(' · ')}</Es>
            </div>
          )}
        </div>
        {w.ex && (
          <div className="mt-4 rounded-2xl bg-sand p-4 text-left">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-muted">Beispiel</div>
                <div className="text-xl font-semibold">
                  <Es>{w.ex.es}</Es>
                </div>
                <div className="text-ink-soft">{w.ex.de}</div>
              </div>
              <SpeakButton text={speechText(w.ex.es)} testId="speak-example" />
            </div>
          </div>
        )}
      </Card>
      {w.note && (
        <div className="mt-4">
          <InfoBox tone="sky" icon="bulb">
            <De>{w.note}</De>
          </InfoBox>
        </div>
      )}
      {w.art && levelIndex === 0 && step.i === lesson.words.findIndex((x) => x.art) && (
        <p className="mt-4 text-center text-sm text-muted">
          Das farbige kleine Wort (<span className="font-semibold text-el">el</span> / <span className="font-semibold text-la">la</span>) ist der Artikel. Den lernst du später genauer kennen.
        </p>
      )}
    </div>
  );
}

function WordsOverview({ lesson, onAgain }: { lesson: Lesson; onAgain: () => void }) {
  return (
    <div data-testid="words-overview">
      <h2 className="mb-2 text-2xl font-bold">Die Wörter dieser Lektion</h2>
      <p className="mb-4 text-ink-soft">Schau sie dir noch einmal an. Danach üben wir.</p>
      <div className="flex flex-col gap-2">
        {lesson.words.map((w) => (
          <div key={w.id} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
            {(w.sw || w.em) && <span className="flex w-12 shrink-0 justify-center text-3xl">{w.sw ? <ColorSwatch color={w.sw} size="sm" /> : w.em}</span>}
            <div className="min-w-0 flex-1">
              <div className="text-xl font-bold hyphens-auto">
                <WordEs es={w.es} art={w.art} />
              </div>
              <Aussprachehilfe text={w.aus} className="text-sm" />
              <div className="text-lg font-semibold text-petrol-dark">{w.de}</div>
            </div>
            <SpeakButton text={speechText(w.es, w.art)} />
          </div>
        ))}
      </div>
      <div className="mt-4">
        <Button variant="ghost" size="md" icon="repeat" onClick={onAgain}>
          Wörter noch einmal einzeln ansehen
        </Button>
      </div>
    </div>
  );
}

export function ExplainCard({ step, index, total }: { step: ExplainStep; index: number; total: number }) {
  return (
    <div data-testid="explain-card">
      <p className="mb-1 text-sm font-semibold text-muted">
        Erklärung {index + 1} / {total}
      </p>
      <h2 className="mb-4 text-2xl font-bold leading-snug">
        <De>{step.title}</De>
      </h2>
      <div className="space-y-4">
        {step.text?.map((t, i) => (
          <p key={i} className="text-lg leading-relaxed">
            <De>{t}</De>
          </p>
        ))}
        {step.letters && (
          <div className="grid grid-cols-2 gap-3">
            {step.letters.map((l, i) => (
              <div key={i} className="rounded-2xl border border-line bg-surface p-3 text-center shadow-card">
                <div className="text-3xl font-bold text-petrol-dark" lang="es">
                  {l.es}
                </div>
                <div className="text-ink-soft">
                  Aussprache: <span className="font-bold text-ink">{l.de}</span>
                </div>
                {l.ex && (
                  <div className="mt-1 text-lg">
                    <Es>{l.ex}</Es>
                    {l.exAus && <span className="text-muted"> [{l.exAus}]</span>}
                  </div>
                )}
                {l.ex && <SpeakButton text={speechText(l.ex)} className="mt-2" testId="speak-letter" />}
              </div>
            ))}
          </div>
        )}
        {step.examples && (
          <div className="flex flex-col gap-2">
            {step.examples.map((e, i) => (
              <div key={i} className="rounded-2xl border border-line bg-surface p-4 shadow-card">
                <div className="flex items-start gap-3">
                  {e.em && <span className="text-3xl leading-none">{e.em}</span>}
                  <div className="min-w-0 flex-1">
                    <div className="text-xl font-semibold">
                      <Es>{e.es}</Es>
                    </div>
                    {e.aus && <Aussprachehilfe text={e.aus} className="text-sm" />}
                    <div className="text-ink-soft">{e.de}</div>
                  </div>
                  <SpeakButton text={speechText(e.es)} testId="speak-example" />
                </div>
              </div>
            ))}
          </div>
        )}
        {step.pairs && (
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
            <div className="grid grid-cols-2 bg-sand text-sm font-bold text-muted">
              <div className="px-4 py-2">Deutsch</div>
              <div className="px-4 py-2">Spanisch</div>
            </div>
            {step.pairs.map((p, i) => (
              <div key={i} className="grid grid-cols-2 border-t border-line text-lg">
                <div className="px-4 py-2.5">{p.de}</div>
                <div className="px-4 py-2.5 font-semibold">
                  <Es>{p.es}</Es>
                </div>
              </div>
            ))}
          </div>
        )}
        {step.table && <ExplainTable table={step.table} />}
        {step.tip && (
          <InfoBox tone="sky" icon="bulb" title="Tipp">
            <De>{step.tip}</De>
          </InfoBox>
        )}
        {step.warn && (
          <InfoBox tone="warn" icon="alert" title="Achtung: häufiger Fehler">
            <De>{step.warn}</De>
          </InfoBox>
        )}
      </div>
    </div>
  );
}

// ---------------- Übungsblock ----------------

function BlockRunner({
  lesson,
  plan,
  step,
  stepIndex,
  run,
  onNext,
  onShowExplain,
}: {
  lesson: Lesson;
  plan: LessonPlan;
  step: Extract<Step, { t: 'block' }>;
  stepIndex: number;
  run: LessonRun;
  onNext: () => void;
  onShowExplain: () => void;
}) {
  const answerLesson = useProgress((s) => s.answerLesson);
  const block = run.block!;
  const exMap = useMemo(() => new Map(step.ex.map((e) => [e.id, e])), [step]);
  const [held, setHeld] = useState<{ ex: Exercise; willRetry: boolean } | null>(null);
  const [seq, setSeq] = useState(0);

  const currentId = held?.ex.id ?? block.queue.find((id) => exMap.has(id));
  if (!currentId) {
    return <BlockDone lesson={lesson} plan={plan} step={step} stepIndex={stepIndex} run={run} onNext={onNext} />;
  }
  const ex = held?.ex ?? exMap.get(currentId)!;
  const total = step.ex.length + block.retried.length;
  const done = block.answered - (held ? 1 : 0);
  const retryAllowed = step.phase !== 'final' && !block.retried.includes(ex.id);
  const phaseTitle = step.phase === 'final' ? 'Abschlusskontrolle' : step.phase === 'review' ? 'Wiederholung' : `Übung ${step.i + 1}`;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="min-w-0 font-semibold text-ink-soft" data-testid="block-progress">
          {phaseTitle} · Frage {Math.min(done + 1, total)}&nbsp;/&nbsp;{total}
        </span>
        {step.phase !== 'final' && lesson.explain.length > 0 && (
          <button type="button" onClick={onShowExplain} className="flex min-h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl px-2 text-sm font-semibold text-sky active:bg-sky-soft">
            <Icon name="bulb" size={18} />
            Erklärung
          </button>
        )}
      </div>
      {step.phase === 'final' && done === 0 && !held && (
        <div className="mb-4">
          <InfoBox tone="petrol" icon="flag" title="Abschlusskontrolle">
            Jetzt prüfen wir, was du gelernt hast. Um die Lektion abzuschließen, brauchst du mindestens {Math.ceil(step.ex.length * PASS_RATIO)} von {step.ex.length} richtigen Antworten.
          </InfoBox>
        </div>
      )}
      <ExerciseView
        key={`${seq}-${ex.id}`}
        ex={ex}
        mode={step.phase === 'final' ? 'final' : 'practice'}
        willRetry={held ? held.willRetry : retryAllowed}
        seed={deriveSeed(run.seed, `${stepIndex}-${seq}`)}
        onChecked={(ok, detail) => {
          const wr = retryAllowed;
          answerLesson(lesson.id, ex, ok, step.phase, detail);
          setHeld({ ex, willRetry: wr });
        }}
        onContinue={() => {
          setHeld(null);
          setSeq((x) => x + 1);
          window.scrollTo(0, 0);
        }}
      />
    </div>
  );
}

function BlockDone({ lesson, plan, step, stepIndex, run, onNext }: { lesson: Lesson; plan: LessonPlan; step: Extract<Step, { t: 'block' }>; stepIndex: number; run: LessonRun; onNext: () => void }) {
  const finishFinal = useProgress((s) => s.finishFinal);
  const retryFinal = useProgress((s) => s.retryFinal);
  const restartLesson = useProgress((s) => s.restartLesson);
  const goToStep = useProgress((s) => s.goToStep);
  const block = run.block!;
  const firstOk = Object.values(block.firstTry).filter(Boolean).length;
  const firstTotal = Object.keys(block.firstTry).length;

  useEffect(() => {
    if (step.phase === 'final' && !run.finalResult) finishFinal(lesson.id);
  }, [step.phase, run.finalResult, finishFinal, lesson.id]);

  if (step.phase !== 'final') {
    const isReview = step.phase === 'review';
    return (
      <div className="text-center" data-testid="block-done">
        <div className="mb-3 text-6xl">{firstOk === firstTotal ? '🌟' : '👍'}</div>
        <h2 className="mb-2 text-2xl font-bold">{isReview ? 'Wiederholung geschafft!' : 'Übung geschafft!'}</h2>
        <p className="mb-6 text-lg text-ink-soft">
          Beim ersten Versuch hattest du {firstOk} von {firstTotal} Fragen richtig.
          {firstOk < firstTotal && ' Die falschen Fragen hast du noch einmal geübt – das ist sehr wichtig.'}
        </p>
        <Button onClick={onNext} iconRight="next" testId="block-next">
          {stepIndex + 1 === plan.finalStep ? 'Zur Abschlusskontrolle' : 'Weiter'}
        </Button>
      </div>
    );
  }

  const res = run.finalResult;
  if (!res) return <p className="text-muted">Ergebnis wird berechnet …</p>;
  const pct = percent(res.correct, res.total);
  if (res.passed) {
    return (
      <div className="text-center" data-testid="final-passed">
        <div className="mb-3 text-6xl">🎉</div>
        <h2 className="mb-2 text-2xl font-bold">Glückwunsch! Du hast die Lektion abgeschlossen.</h2>
        <p className="mb-2 text-lg text-ink-soft">
          In der Abschlusskontrolle hattest du {res.correct} von {res.total} Fragen richtig ({pct} %).
        </p>
        <p className="mb-6 text-ink-soft">Wenn du das Gelernte in ein paar Tagen wiederholst, bleibt es hängen.</p>
        <Button onClick={() => goToStep(lesson.id, plan.summaryStep)} iconRight="next" testId="to-summary">
          Zur Zusammenfassung
        </Button>
      </div>
    );
  }
  return (
    <div data-testid="final-failed">
      <div className="mb-3 text-center text-6xl">💪</div>
      <h2 className="mb-2 text-center text-2xl font-bold">Noch nicht ganz – aber du bist nah dran!</h2>
      <p className="mb-5 text-center text-lg text-ink-soft">
        Du hattest {res.correct} von {res.total} Fragen richtig. Zum Abschließen brauchst du mindestens {Math.ceil(res.total * PASS_RATIO)} richtige Antworten.
      </p>
      <div className="flex flex-col gap-3">
        <Button onClick={() => retryFinal(lesson.id, plan.finalStep)} icon="repeat" testId="final-retry">
          Abschlusskontrolle wiederholen
        </Button>
        <Button variant="secondary" icon="bulb" onClick={() => goToStep(lesson.id, lesson.explain.length ? plan.explainStart : plan.wordsStart)}>
          Erklärung noch einmal lesen
        </Button>
        <Button
          variant="secondary"
          icon="play"
          onClick={() => {
            restartLesson(lesson.id);
            goToStep(lesson.id, plan.firstBlock);
          }}
        >
          Übungen von vorn machen
        </Button>
      </div>
      <p className="mt-5 text-center text-sm text-muted">In der Abschlusskontrolle kommen jedes Mal etwas andere Fragen ({FINAL_SIZE} Fragen).</p>
    </div>
  );
}

// ---------------- Özet ----------------

function SummaryStep({ lesson, loc, plan, run, go }: { lesson: Lesson; loc: LessonLoc; plan: LessonPlan; run: LessonRun; go: (i: number) => void }) {
  const items = useProgress((s) => s.items);
  const lp = useProgress((s) => s.lessons[lesson.id]);
  const restartLesson = useProgress((s) => s.restartLesson);
  const progress = useProgress.getState;
  const [confirmRestart, setConfirmRestart] = useState(false);
  const now = Date.now();
  const nextLesson = nextReadyLesson(lesson.id);
  const wrongWords = run.wrongItems.filter((x) => x.startsWith('w:')).map((x) => wordById.get(x.slice(2))).filter((w) => w != null);
  const wrongSkills = run.wrongItems.filter((x) => x.startsWith('s:')).map((x) => skillById.get(x.slice(2))).filter((s) => s != null);
  const res = run.finalResult;

  return (
    <div data-testid="summary">
      <div className="mb-5 rounded-3xl bg-petrol p-5 text-white shadow-card">
        <div className="text-sm font-semibold uppercase tracking-wide text-white/75">{lessonLabel(lesson.id)}</div>
        <h1 className="text-2xl font-bold">{lp?.status === 'completed' ? 'Lektion abgeschlossen!' : 'Zusammenfassung'}</h1>
        <p className="mt-1 text-lg">{lesson.title}</p>
        {res && (
          <p className="mt-3 rounded-2xl bg-white/15 px-4 py-2 font-semibold">
            Abschlusskontrolle: {res.correct} von {res.total} richtig ({percent(res.correct, res.total)} %)
          </p>
        )}
      </div>

      <h2 className="mb-2 text-xl font-bold">Was hast du gelernt?</h2>
      <ul className="mb-6 space-y-2">
        {lesson.summary.map((s, i) => (
          <li key={i} className="flex gap-2 text-lg">
            <Icon name="check" className="mt-1 shrink-0 text-good" size={20} />
            <span>
              <De>{s}</De>
            </span>
          </li>
        ))}
      </ul>

      <TheoryLinks lessonId={lesson.id} className="mb-6" />

      {(wrongWords.length > 0 || wrongSkills.length > 0) && (
        <>
          <h2 className="mb-2 text-xl font-bold">Hier war es schwierig</h2>
          <div className="mb-6 flex flex-col gap-2">
            {wrongWords.map((w) => (
              <div key={w!.id} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-3">
                <span className="text-lg font-semibold">
                  <WordEs es={w!.es} art={w!.art} />
                </span>
                <span className="text-ink-soft">{w!.de}</span>
              </div>
            ))}
            {wrongSkills.map((s) => (
              <div key={s!.id} className="rounded-2xl border border-line bg-surface p-3 text-lg">
                {s!.title}
              </div>
            ))}
            <p className="text-ink-soft">Diese Stellen kommen beim Wiederholen wieder dran.</p>
          </div>
        </>
      )}

      {lesson.words.length > 0 && (
        <>
          <h2 className="mb-2 text-xl font-bold">So stehen deine Wörter</h2>
          <div className="mb-3 flex flex-col gap-2">
            {lesson.words.map((w) => (
              <div key={w.id} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-3 py-2">
                <div className="min-w-0 flex-1">
                  <div className="text-lg font-semibold hyphens-auto">
                    <WordEs es={w.es} art={w.art} />
                  </div>
                  <div className="text-sm text-ink-soft">{w.de}</div>
                  <StatusPill status={statusOf(items[`w:${w.id}`], now)} className="mt-1" />
                </div>
                <SpeakButton text={speechText(w.es, w.art)} />
              </div>
            ))}
          </div>
          <p className="mb-6 text-sm text-muted">„Gelernt“ ist ein Wort erst, wenn du es an mehreren verschiedenen Tagen richtig beantwortet hast. Mit jeder Wiederholung wird der Stand aktualisiert.</p>
        </>
      )}

      <div className="flex flex-col gap-3">
        {nextLesson ? (
          <Button to={paths.lesson(nextLesson.id)} iconRight="next" testId="next-lesson">
            Nächste Lektion: {nextLesson.title}
          </Button>
        ) : allEntries.some((e) => !isReady(e.entry)) ? (
          <InfoBox tone="petrol" icon="star" title="Du hast alle fertigen Lektionen geschafft!">
            Neue Lektionen werden gerade geschrieben. Bis dahin festigst du dein Wissen mit Wiederholungen und Tests.
          </InfoBox>
        ) : (
          <InfoBox tone="petrol" icon="star" title="Du hast die letzte Lektion des Kurses geschafft – Glückwunsch!">
            Offene Lektionen findest du jederzeit im „Kurs“. Damit nichts verloren geht: Wiederhole jeden Tag ein bisschen, mach ab und zu einen Test
            und lies weiter auf Spanisch.
          </InfoBox>
        )}
        <Button
          variant="secondary"
          icon="repeat"
          onClick={() => {
            const r = startReview('lesson', lesson.id, progress());
            if (r.ok) navigate(paths.reviewSession());
          }}
          testId="summary-review"
        >
          Diese Lektion kurz wiederholen
        </Button>
        <Button variant="secondary" icon="book" onClick={() => go(plan.wordsStart)}>
          Wörter noch einmal ansehen
        </Button>
        {lesson.explain.length > 0 && (
          <Button variant="secondary" icon="bulb" onClick={() => go(plan.explainStart)}>
            Erklärung noch einmal lesen
          </Button>
        )}
        <Button variant="ghost" icon="play" onClick={() => setConfirmRestart(true)} testId="restart-lesson">
          Lektion von vorn beginnen
        </Button>
        <Button variant="ghost" icon="back" to={paths.chapter(loc.chapter.id)}>
          Zurück zum Kapitel
        </Button>
      </div>
      <Dialog
        open={confirmRestart}
        title="Lektion von vorn beginnen?"
        confirmLabel="Ja, von vorn beginnen"
        onCancel={() => setConfirmRestart(false)}
        onConfirm={() => {
          setConfirmRestart(false);
          restartLesson(lesson.id);
        }}
      >
        Dein Lernstand und der Status „abgeschlossen“ bleiben erhalten. Die Lektion beginnt nur neu, mit neuen Fragen.
      </Dialog>
    </div>
  );
}

// ---------------- Inhaltsübersicht ----------------

function ContentsSheet({ open, onClose, plan, run, stepIndex, lesson, go }: { open: boolean; onClose: () => void; plan: LessonPlan; run: LessonRun; stepIndex: number; lesson: Lesson; go: (i: number) => void }) {
  const lp = useProgress((s) => s.lessons[lesson.id]);
  const rows: { label: string; step: number }[] = [{ label: 'Einführung', step: 0 }];
  if (lesson.words.length) rows.push({ label: 'Neue Wörter', step: plan.wordsStart });
  plan.steps.forEach((s, i) => {
    if (s.t === 'explain' && s.i === 0) rows.push({ label: 'Erklärung', step: i });
    if (s.t === 'block' && s.phase === 'practice') rows.push({ label: `Übung ${s.i + 1}`, step: i });
  });
  rows.push({ label: 'Wiederholung', step: plan.reviewStep });
  rows.push({ label: 'Abschlusskontrolle', step: plan.finalStep });
  if (lp?.status === 'completed' || run.maxStep >= plan.summaryStep) rows.push({ label: 'Zusammenfassung', step: plan.summaryStep });
  rows.sort((a, b) => a.step - b.step);

  return (
    <Sheet open={open} title="Abschnitte der Lektion" onClose={onClose}>
      <p className="mb-3 text-ink-soft">Du kannst zu Abschnitten zurückgehen, die du schon gesehen hast. Öffnest du eine fertige Übung, machst du sie noch einmal.</p>
      <div className="flex flex-col gap-2">
        {rows.map((r, i) => {
          const current = stepIndex >= r.step && (i === rows.length - 1 || stepIndex < rows[i + 1].step);
          const reachable = r.step <= run.maxStep || lp?.status === 'completed';
          return (
            <button
              key={r.label}
              type="button"
              disabled={!reachable}
              onClick={() => go(r.step)}
              className={cx(
                'flex min-h-14 items-center justify-between rounded-2xl border-2 px-4 text-left text-lg font-semibold',
                current ? 'border-petrol bg-petrol-soft' : 'border-line bg-surface',
                !reachable && 'opacity-45',
              )}
            >
              <span>{r.label}</span>
              <span className="text-sm text-muted">{current ? 'Du bist hier' : r.step <= run.maxStep ? 'Gesehen' : reachable ? 'Öffnen' : 'Noch nicht'}</span>
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}
