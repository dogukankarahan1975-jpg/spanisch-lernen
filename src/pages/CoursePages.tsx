// Derslerim: Stufen → Kapitel → Unterkapitel (Konular) → Lektionen.
import { useState } from 'react';
import { chapterById, levelById, levels, lessonsOfLevel } from '../content';
import { isReady, type LessonEntry } from '../content/types';
import { chapterProgress, lessonDue, lessonState, levelProgress, topicProgress, type LessonState } from '../engine/progressInfo';
import { isStudied } from '../engine/sessions';
import { useProgress } from '../store/progress';
import { navigate, paths } from '../router';
import { startReview, startTest } from '../components/sessionStart';
import { Button, Card, Dialog, InfoBox, Page, Pill, ProgressBar, TopBar, cx } from '../ui/kit';
import { Icon } from '../ui/Icon';
import { NotFound } from './NotFound';

function readyLabel(ready: number, total: number) {
  if (ready === 0) return { text: 'Hazırlanıyor', tone: 'warn' as const };
  if (ready < total) return { text: `${ready} / ${total} ders hazır`, tone: 'sky' as const };
  return { text: 'Hazır', tone: 'good' as const };
}

export function CoursePage() {
  const lessons = useProgress((s) => s.lessons);
  return (
    <>
      <TopBar title="Derslerim" back={paths.home()} backLabel="Ana sayfa" home={false} />
      <Page>
        <h1 className="mb-1 text-2xl font-bold">Derslerim</h1>
        <p className="mb-5 text-ink-soft">Kurs, sıfırdan başlayıp adım adım ilerler. İstediğin seviyeyi açabilir, bitirdiğin dersleri istediğin zaman tekrar edebilirsin.</p>
        <div className="flex flex-col gap-3">
          {levels.map((lv, i) => {
            const p = levelProgress(lv.id, lessons);
            const rl = readyLabel(p.ready, p.total);
            return (
              <Card key={lv.id} to={paths.level(lv.id)} className="p-4" testId={`level-${lv.id}`}>
                <div className="flex items-start gap-3">
                  <span className="flex h-12 min-w-12 items-center justify-center rounded-2xl bg-petrol px-2 text-sm font-bold text-white">{i === 0 ? '0' : lv.code}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-muted">
                      Seviye {i} · {lv.code}
                    </div>
                    <div className="text-xl font-bold leading-snug">{lv.title}</div>
                    <p className="mt-1 text-ink-soft">{lv.description}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Pill tone={rl.tone}>{rl.text}</Pill>
                      {p.ready > 0 && (
                        <span className="text-sm font-semibold text-petrol">
                          {p.completed} / {p.ready} tamamlandı
                        </span>
                      )}
                    </div>
                    {p.ready > 0 && <ProgressBar value={p.completed / p.ready} className="mt-2" label={`${lv.title} ilerleme`} />}
                  </div>
                  <Icon name="next" className="mt-3 shrink-0 text-muted" />
                </div>
              </Card>
            );
          })}
        </div>
        <div className="mt-6">
          <InfoBox tone="sky" icon="bulb" title="Dürüst bir not">
            B1 ve B2 uzun bir yoldur. Her seviye için aylarca düzenli çalışmak gerekir. Uygulama sadece gerçekten hazır olan dersleri “hazır” olarak gösterir.
          </InfoBox>
        </div>
      </Page>
    </>
  );
}

export function LevelPage({ levelId }: { levelId: string }) {
  const lessons = useProgress((s) => s.lessons);
  const [msg, setMsg] = useState<string | null>(null);
  const level = levelById.get(levelId);
  if (!level) return <NotFound />;
  const idx = levels.indexOf(level);
  const studiedHere = lessonsOfLevel(level.id).some((l) => isReady(l) && isStudied(lessons[l.id]));
  return (
    <>
      <TopBar title={level.title} back={paths.course()} backLabel="Derslerim" />
      <Page>
        <p className="text-sm font-semibold text-muted">
          Seviye {idx} · {level.code}
        </p>
        <h1 className="mb-2 text-2xl font-bold">{level.title}</h1>
        <p className="mb-5 text-ink-soft">{level.description}</p>
        <div className="flex flex-col gap-3">
          {level.chapters.map((ch, i) => {
            const p = chapterProgress(ch.id, lessons);
            const rl = readyLabel(p.ready, p.total);
            return (
              <Card key={ch.id} to={paths.chapter(ch.id)} className="p-4" testId={`chapter-${ch.id}`}>
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-petrol-soft text-lg font-bold text-petrol">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-muted">Bölüm {i + 1}</div>
                    <div className="text-lg font-bold leading-snug">{ch.title}</div>
                    <p className="text-ink-soft">{ch.description}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Pill tone={rl.tone}>{rl.text}</Pill>
                      {p.ready > 0 && (
                        <span className="text-sm font-semibold text-petrol">
                          {p.completed} / {p.ready} tamamlandı
                        </span>
                      )}
                    </div>
                    {p.ready > 0 && <ProgressBar value={p.completed / p.ready} className="mt-2" label={`${ch.title} ilerleme`} />}
                  </div>
                  <Icon name="next" className="mt-3 shrink-0 text-muted" />
                </div>
              </Card>
            );
          })}
        </div>
        {studiedHere && (
          <div className="mt-6 flex flex-col gap-3">
            <Button
              variant="secondary"
              icon="repeat"
              onClick={() => {
                const r = startReview('level', level.id);
                if (r.ok) navigate(paths.reviewSession());
                else setMsg(r.message);
              }}
              testId="level-review"
            >
              Bu seviyeyi tekrar et
            </Button>
            <Button
              variant="secondary"
              icon="test"
              onClick={() => {
                const r = startTest('level', level.id, 15);
                if (r.ok) navigate(paths.testSession());
                else setMsg(r.message);
              }}
              testId="level-test"
            >
              Seviye testi yap
            </Button>
          </div>
        )}
        <Dialog open={msg !== null} title="Bilgi" confirmLabel="Tamam" cancelLabel="Kapat" onConfirm={() => setMsg(null)} onCancel={() => setMsg(null)}>
          {msg}
        </Dialog>
      </Page>
    </>
  );
}

const STATE_UI: Record<LessonState, { label: string; cls: string; icon?: 'check' | 'play' | 'clock' }> = {
  new: { label: 'Yeni', cls: 'bg-sky-soft text-sky' },
  started: { label: 'Devam ediyor', cls: 'bg-petrol-soft text-petrol-dark', icon: 'play' },
  completed: { label: 'Tamamlandı', cls: 'bg-good-soft text-good', icon: 'check' },
  planned: { label: 'Hazırlanıyor', cls: 'bg-sand text-muted', icon: 'clock' },
};

export function ChapterPage({ chapterId }: { chapterId: string }) {
  const lessons = useProgress((s) => s.lessons);
  const items = useProgress((s) => s.items);
  const [msg, setMsg] = useState<string | null>(null);
  const c = chapterById.get(chapterId);
  if (!c) return <NotFound />;
  const { level, chapter, chapterIndex } = c;
  const now = Date.now();
  const anyStudied = chapter.topics.some((t) => t.lessons.some((l) => isReady(l) && isStudied(lessons[l.id])));
  let n = 0;

  const run = (fn: () => { ok: true } | { ok: false; message: string }, to: string) => {
    const r = fn();
    if (r.ok) navigate(to);
    else setMsg(r.message);
  };

  return (
    <>
      <TopBar title={`Bölüm ${chapterIndex + 1}`} back={paths.level(level.id)} backLabel={level.code} />
      <Page>
        <p className="text-sm font-semibold text-muted">
          {level.code} · Bölüm {chapterIndex + 1}
        </p>
        <h1 className="mb-2 text-2xl font-bold">{chapter.title}</h1>
        <p className="mb-2 text-ink-soft">{chapter.description}</p>
        {chapter.topics.map((t, ti) => {
          const tp = topicProgress(t.id, lessons);
          const topicStudied = t.lessons.some((l) => isReady(l) && isStudied(lessons[l.id]));
          return (
            <section key={t.id} className="mt-6" data-testid={`topic-${t.id}`}>
              <div className="mb-2 flex items-end justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-muted">
                    Konu {chapterIndex + 1}.{ti + 1}
                  </div>
                  <h2 className="text-lg font-bold leading-snug">{t.title}</h2>
                </div>
                {tp.ready > 0 && (
                  <span className="shrink-0 text-sm font-semibold text-petrol">
                    {tp.completed}/{tp.ready}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-2">
                {t.lessons.map((l) => {
                  n += 1;
                  return <LessonRow key={l.id} entry={l} number={n} state={lessonState(l, lessons[l.id])} due={isReady(l) ? lessonDue(l, { items }, now) : 0} score={lessons[l.id]?.bestScore} />;
                })}
              </div>
              {topicStudied && (
                <button
                  type="button"
                  className="mt-2 flex min-h-11 items-center gap-1 rounded-xl px-2 font-semibold text-petrol active:bg-petrol-soft"
                  onClick={() => run(() => startReview('topic', t.id), paths.reviewSession())}
                  data-testid="topic-review"
                >
                  <Icon name="repeat" size={18} /> Bu konuyu tekrar et
                </button>
              )}
            </section>
          );
        })}
        {anyStudied && (
          <div className="mt-8 flex flex-col gap-3">
            <Button variant="secondary" icon="repeat" onClick={() => run(() => startReview('chapter', chapter.id), paths.reviewSession())} testId="chapter-review">
              Bu bölümü tekrar et
            </Button>
            <Button variant="secondary" icon="test" onClick={() => run(() => startTest('chapter', chapter.id, 12), paths.testSession())} testId="chapter-test">
              Bölüm testi yap
            </Button>
          </div>
        )}
        <div className="mt-6">
          <Button variant="ghost" icon="back" to={paths.level(level.id)}>
            {level.title} – tüm bölümler
          </Button>
        </div>
        <Dialog open={msg !== null} title="Bilgi" confirmLabel="Tamam" cancelLabel="Kapat" onConfirm={() => setMsg(null)} onCancel={() => setMsg(null)}>
          {msg}
        </Dialog>
      </Page>
    </>
  );
}

function LessonRow({ entry, number, state, due, score }: { entry: LessonEntry; number: number; state: LessonState; due: number; score?: number }) {
  const ui = STATE_UI[state];
  const planned = state === 'planned';
  return (
    <a
      href={`#${paths.lesson(entry.id)}`}
      className={cx('flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 shadow-card active:bg-sand', planned && 'opacity-70 shadow-none')}
      data-testid={`lesson-${entry.id}`}
      data-state={state}
    >
      <span
        className={cx(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold',
          state === 'completed' ? 'bg-good text-white' : state === 'started' ? 'bg-petrol text-white' : planned ? 'bg-sand text-muted' : 'bg-petrol-soft text-petrol',
        )}
      >
        {state === 'completed' ? <Icon name="check" size={22} /> : number}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-semibold leading-snug">{entry.title}</span>
        <span className="mt-0.5 flex flex-wrap items-center gap-1.5">
          <span className={cx('rounded-full px-2 py-0.5 text-xs font-bold', ui.cls)}>{ui.label}</span>
          {state === 'completed' && score !== undefined && <span className="text-xs font-semibold text-muted">en iyi %{score}</span>}
          {due > 0 && <span className="rounded-full bg-warn-soft px-2 py-0.5 text-xs font-bold text-warn">Tekrar zamanı</span>}
        </span>
      </span>
      <Icon name="next" className="shrink-0 text-muted" />
    </a>
  );
}
