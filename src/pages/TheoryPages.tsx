// Theoriebereich „Grammatik erklärt“: Themenliste und ausführliche Themenseiten.
import { useEffect, useMemo, useState } from 'react';
import { paths } from '../router';
import { Button, Card, cx, Es, InfoBox, Page, Pill, RoleLegend, TopBar, De } from '../ui/kit';
import { Icon } from '../ui/Icon';
import { SpeakButton } from '../ui/Speak';
import { speechText } from '../ui/speech';
import { ExplainTable } from '../components/ExplainTable';
import { entryById } from '../content';
import { loadTheory, sortTopics, theoryCached, THEORY_CATS, THEORY_LEVELS, type TheoryBlock, type TheoryExample, type TheorySort, type TheoryTopic } from '../content/theory';
import { useProgress } from '../store/progress';
import { foldText, rolesIn } from '../engine/text';

/** Lädt die Themenseiten (eigenes Paket) und merkt sie sich. */
export function useTheory(): { topics: TheoryTopic[] | null; error: boolean } {
  const [topics, setTopics] = useState<TheoryTopic[] | null>(theoryCached());
  const [error, setError] = useState(false);
  useEffect(() => {
    if (topics) return;
    let alive = true;
    loadTheory().then(
      (t) => alive && setTopics(t),
      () => alive && setError(true),
    );
    return () => {
      alive = false;
    };
  }, [topics]);
  return { topics, error };
}

function Loading({ error }: { error: boolean }) {
  return (
    <p className="py-10 text-center text-lg text-muted" data-testid="theory-loading">
      {error ? 'Die Themen konnten nicht geladen werden. Prüfe deine Internetverbindung und öffne die Seite neu.' : 'Themen werden geladen …'}
    </p>
  );
}

/** Suche: Groß/Klein, Akzente, ñ und ä/ö/ü/ß werden angeglichen. */
const norm = foldText;

// ---------------- Themenliste ----------------

/** Die drei Reihenfolgen der Themenliste (Knöpfe oben auf der Liste). */
const SORTS: { id: TheorySort; label: string; long: string; hint: string }[] = [
  { id: 'empfohlen', label: 'Empfohlen', long: 'Empfohlene Reihenfolge', hint: 'Die Themen bauen aufeinander auf. Fang mit Thema 1 an und lies der Reihe nach. Die Reihenfolge passt zu den Lektionen.' },
  { id: 'schwierigkeit', label: 'Schwierigkeit', long: 'Nach Schwierigkeit', hint: 'Vom leichtesten zum schwersten Thema: Einstieg, A1, A2, B1, B1+, B2.' },
  { id: 'gruppen', label: 'Gruppen', long: 'Nach Gruppen', hint: 'Gleichartige Themen stehen zusammen: Satzbau, Zeiten, Verben …' },
];

/** Kurze Beschreibung jeder Stufe (Ansicht „Schwierigkeit“). */
const LEVEL_TEXT: Record<TheoryTopic['level'], string> = {
  Einstieg: 'Die leichtesten Themen: lesen, sprechen, zählen.',
  A1: 'Erste Sätze: Präsens, Fragen, Verneinung, ser und estar.',
  A2: 'Vergangenheit, Objektpronomen, Vergleiche und erste Nebensätze.',
  B1: 'Lange Sätze, Subjuntivo, Condicional und höfliche Sprache.',
  'B1+': 'B1 festigen: Subjuntivo imperfecto, si-Sätze, ser und estar vertieft.',
  B2: 'Die schwersten Themen: Amtssprache und Nachrichtensprache.',
};

/** Gewählte Reihenfolge (in den Einstellungen gespeichert, damit sie beim nächsten Öffnen gleich bleibt). */
function useTheorySort(): TheorySort {
  return useProgress((s) => s.settings.themenSortierung) ?? 'empfohlen';
}

function SortSwitch({ sort }: { sort: TheorySort }) {
  const setSettings = useProgress((s) => s.setSettings);
  return (
    <div className="mt-4">
      <div className="mb-2 text-sm font-bold text-muted" id="themen-sortierung">
        Sortieren
      </div>
      {/* Nebeneinander, solange es passt; bei großer Schrift untereinander (nie mitten im Wort umbrechen). */}
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="themen-sortierung">
        {SORTS.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={sort === o.id}
            onClick={() => setSettings({ themenSortierung: o.id })}
            className={cx(
              'flex min-h-14 grow items-center justify-center whitespace-nowrap rounded-2xl border-2 px-2 py-2 text-center text-base font-semibold leading-tight',
              sort === o.id ? 'border-petrol bg-petrol text-white' : 'border-line bg-surface text-petrol-dark active:bg-petrol-soft',
            )}
            data-testid={`theory-sort-${o.id}`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-ink-soft" data-testid="theory-sort-hint">
        {SORTS.find((o) => o.id === sort)?.hint}
      </p>
    </div>
  );
}

/** Karte eines Themas: oben Nummer (Lernweg), Stufe und Gruppe, darunter der Titel in voller Breite. */
function TopicCard({ t, n, showCat }: { t: TheoryTopic; n?: number; showCat?: boolean }) {
  return (
    <Card to={paths.theoryTopic(t.id)} className="block p-4" testId="theory-topic">
      <span className="flex items-center gap-2">
        {n != null && (
          <span
            className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-petrol px-2 text-base font-bold text-white"
            aria-label={`Thema ${n}`}
            data-testid="theory-topic-no"
          >
            {n}
          </span>
        )}
        <Pill tone="petrol" className="shrink-0">
          {t.level}
        </Pill>
        {showCat && <span className="min-w-0 text-sm font-semibold text-muted">{THEORY_CATS.find((c) => c.id === t.cat)?.title}</span>}
      </span>
      <span className="mt-2 block text-xl font-bold leading-snug text-ink">{t.title}</span>
      {t.es && (
        <span lang="es" className="block font-semibold text-petrol">
          {t.es}
        </span>
      )}
      <span className="mt-0.5 block text-ink-soft">
        <De>{t.short}</De>
      </span>
    </Card>
  );
}

export function TheoryListPage() {
  const { topics, error } = useTheory();
  const sort = useTheorySort();
  const [q, setQ] = useState('');
  const needle = norm(q.trim());
  const ordered = useMemo(() => sortTopics(topics ?? [], sort), [topics, sort]);
  // Nummer im empfohlenen Lernweg (bleibt auch beim Suchen gleich).
  const pathNo = useMemo(() => new Map(sortTopics(topics ?? [], 'empfohlen').map((t, i) => [t.id, i + 1])), [topics]);
  const shown = useMemo(
    () => ordered.filter((t) => !needle || [t.title, t.es ?? '', t.short, ...(t.keywords ?? [])].some((x) => norm(x).includes(needle))),
    [ordered, needle],
  );

  return (
    <>
      <TopBar title="Grammatik erklärt" back={paths.home()} backLabel="Startseite" home={false} />
      <Page>
        <h1 className="text-3xl font-bold">Grammatik erklärt</h1>
        <p className="mt-2 text-lg leading-relaxed text-ink-soft">
          Alle Grammatikthemen an einem Ort. Tippe auf ein Thema: ausführliche Erklärung, farbige Beispiele, leicht verwechselbare Themen und typische Fehler.
        </p>
        <label className="mt-4 block">
          <span className="sr-only">Thema suchen</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Thema suchen: ser, Fragen, Aussprache …"
            className="w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-lg outline-none focus:border-petrol"
            data-testid="theory-search"
          />
        </label>
        <SortSwitch sort={sort} />

        {!topics ? (
          <Loading error={error} />
        ) : shown.length === 0 ? (
          <p className="py-8 text-center text-lg text-muted" data-testid="theory-empty">
            Kein Thema passt zu dieser Suche.
          </p>
        ) : sort === 'empfohlen' ? (
          <ol className="mt-6 flex flex-col gap-3" data-testid="theory-path">
            {shown.map((t) => (
              <li key={t.id}>
                <TopicCard t={t} n={pathNo.get(t.id)} showCat />
              </li>
            ))}
          </ol>
        ) : sort === 'schwierigkeit' ? (
          THEORY_LEVELS.map((lv) => {
            const list = shown.filter((t) => t.level === lv);
            if (!list.length) return null;
            return (
              <section key={lv} className="mt-7" data-testid="theory-level" data-level={lv}>
                <h2 className="text-2xl font-bold">{lv}</h2>
                <p className="mb-3 text-ink-soft">{LEVEL_TEXT[lv]}</p>
                <div className="flex flex-col gap-3">
                  {list.map((t) => (
                    <TopicCard key={t.id} t={t} showCat />
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          THEORY_CATS.map((cat) => {
            const list = shown.filter((t) => t.cat === cat.id);
            if (!list.length) return null;
            return (
              <section key={cat.id} className="mt-7" data-testid="theory-cat">
                <h2 className="text-2xl font-bold">{cat.title}</h2>
                <p className="mb-3 text-ink-soft">{cat.text}</p>
                <div className="flex flex-col gap-3">
                  {list.map((t) => (
                    <TopicCard key={t.id} t={t} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </Page>
    </>
  );
}

// ---------------- Themenseite ----------------

export function TheoryTopicPage({ topicId, fromLesson }: { topicId: string; fromLesson?: string }) {
  const { topics, error } = useTheory();
  const topic = topics?.find((t) => t.id === topicId);
  // Kommt man aus einer Lektion, führt „Zurück“ wieder dorthin (auch nach dem Blättern zwischen Themen).
  const from = fromLesson && entryById.has(fromLesson) ? fromLesson : undefined;
  const back = from ? paths.lesson(from) : paths.theory();
  const backLabel = from ? 'Zurück zur Lektion' : 'Themen';
  const cat = THEORY_CATS.find((c) => c.id === topic?.cat);
  const roles = useMemo(() => (topic ? rolesIn(JSON.stringify(topic.sections)) : []), [topic]);
  // „Vorheriges / Nächstes Thema“ folgen der Reihenfolge, die in der Themenliste gewählt ist.
  const sort = useTheorySort();
  const ordered = useMemo(() => sortTopics(topics ?? [], sort), [topics, sort]);

  if (!topics || !topic) {
    return (
      <>
        <TopBar title="Grammatik erklärt" back={back} backLabel={backLabel} />
        <Page>{!topics ? <Loading error={error} /> : <p className="py-10 text-center text-lg text-muted">Dieses Thema gibt es nicht.</p>}</Page>
      </>
    );
  }

  const idx = ordered.indexOf(topic);
  const prev = ordered[idx - 1];
  const next = ordered[idx + 1];
  const lessons = (topic.lessons ?? []).map((id) => entryById.get(id)).filter((e) => e !== undefined);

  return (
    <>
      <TopBar title={cat?.title ?? 'Grammatik erklärt'} back={back} backLabel={backLabel} />
      <Page>
        <article data-testid="theory-page" data-topic={topic.id}>
          <p className="text-sm font-semibold text-muted">
            {cat?.title} · {topic.level}
          </p>
          <h1 className="text-3xl font-bold leading-tight">{topic.title}</h1>
          {topic.es && (
            <p lang="es" className="mt-1 text-xl font-semibold text-petrol">
              {topic.es}
            </p>
          )}

          <div className="mt-4">
            <InfoBox tone="petrol" icon="bulb" title="Kurz gesagt">
              <ul className="space-y-1.5" data-testid="theory-key">
                {topic.key.map((k, i) => (
                  <li key={i} className="flex gap-2 text-lg leading-snug">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-petrol" aria-hidden="true" />
                    <span>
                      <De>{k}</De>
                    </span>
                  </li>
                ))}
              </ul>
            </InfoBox>
          </div>

          <RoleLegend roles={roles} className="mt-4" />

          <nav className="mt-5 rounded-2xl bg-sand p-4" aria-label="Auf dieser Seite">
            <div className="mb-2 text-sm font-bold text-muted">Auf dieser Seite</div>
            <ol className="space-y-1">
              {topic.sections.map((s, i) => (
                <li key={i}>
                  <button
                    type="button"
                    className="min-h-10 text-left text-lg font-semibold text-petrol underline-offset-4 active:underline"
                    onClick={() => document.getElementById(`abschnitt-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  >
                    {i + 1}. {s.title}
                  </button>
                </li>
              ))}
              {!!topic.confuse?.length && (
                <li>
                  <button
                    type="button"
                    className="min-h-10 text-left text-lg font-semibold text-petrol underline-offset-4 active:underline"
                    onClick={() => document.getElementById('verwechslungen')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  >
                    {topic.sections.length + 1}. Leicht zu verwechseln
                  </button>
                </li>
              )}
            </ol>
          </nav>

          {topic.sections.map((s, i) => (
            <section key={i} id={`abschnitt-${i}`} className="mt-8 scroll-mt-20" data-testid="theory-section">
              <h2 className="mb-3 text-2xl font-bold leading-snug">
                <span className="text-petrol">{i + 1}.</span> <De>{s.title}</De>
              </h2>
              <div className="space-y-4">
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
              </div>
            </section>
          ))}

          {!!topic.confuse?.length && (
            <section id="verwechslungen" className="mt-8 scroll-mt-20" data-testid="theory-confuse">
              <h2 className="mb-3 text-2xl font-bold">
                <span className="text-petrol">{topic.sections.length + 1}.</span> Leicht zu verwechseln
              </h2>
              <div className="flex flex-col gap-3">
                {topic.confuse.map((c) => {
                  const t = topics.find((x) => x.id === c.id);
                  if (!t) return null;
                  return (
                    <Card key={c.id} to={paths.theoryTopic(t.id, from)} className="flex items-center gap-3 p-4" testId="theory-confuse-link">
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-bold">{t.title}</span>
                        <span className="block text-ink-soft">
                          <De>{c.why}</De>
                        </span>
                      </span>
                      <Icon name="next" className="shrink-0 text-muted" />
                    </Card>
                  );
                })}
              </div>
            </section>
          )}

          {lessons.length > 0 && (
            <section className="mt-8" data-testid="theory-lessons">
              <h2 className="mb-3 text-xl font-bold">Hier übst du das</h2>
              <div className="flex flex-col gap-2">
                {lessons.map((e) => (
                  <Card key={e.entry.id} to={paths.lesson(e.entry.id)} className="flex items-center gap-3 p-3" testId="theory-lesson-link">
                    <Icon name="book" className="shrink-0 text-petrol" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{e.entry.title}</span>
                      <span className="block text-sm text-muted">
                        {e.level.code} · Kapitel {e.chapterIndex + 1}
                      </span>
                    </span>
                    <Icon name="next" className="shrink-0 text-muted" />
                  </Card>
                ))}
              </div>
            </section>
          )}

          {from && (
            <div className="mt-8">
              <Button to={paths.lesson(from)} icon="back" testId="theory-back-lesson">
                Zurück zur Lektion
              </Button>
            </div>
          )}

          <p className="mt-10 text-sm font-semibold text-muted" data-testid="theory-position">
            {SORTS.find((o) => o.id === sort)?.long} · {idx + 1} / {ordered.length}
          </p>
          <nav className="mt-2 grid grid-cols-1 gap-3" aria-label="Weitere Themen">
            {prev && (
              <Card to={paths.theoryTopic(prev.id, from)} className="flex items-center gap-3 p-3" testId="theory-prev">
                <Icon name="back" className="shrink-0 text-muted" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">Vorheriges Thema</span>
                  <span className="block font-semibold">{prev.title}</span>
                </span>
              </Card>
            )}
            {next && (
              <Card to={paths.theoryTopic(next.id, from)} className="flex items-center gap-3 p-3" testId="theory-next">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">Nächstes Thema</span>
                  <span className="block font-semibold">{next.title}</span>
                </span>
                <Icon name="next" className="shrink-0 text-muted" />
              </Card>
            )}
          </nav>
        </article>
      </Page>
    </>
  );
}

/** Verweise aus einer Lektion auf die passenden Themenseiten (lädt das Theorie-Paket bei Bedarf). */
export function TheoryLinks({ lessonId, className }: { lessonId: string; className?: string }) {
  const { topics } = useTheory();
  // Hauptthema zuerst: Themen, in deren Liste die Lektion weiter vorne steht. Höchstens drei.
  const list = useMemo(
    () =>
      (topics ?? [])
        .map((t, i) => ({ t, i, rank: t.lessons?.indexOf(lessonId) ?? -1 }))
        .filter((x) => x.rank >= 0)
        .sort((x, y) => x.rank - y.rank || x.i - y.i)
        .slice(0, 3)
        .map((x) => x.t),
    [topics, lessonId],
  );
  if (!list.length) return null;
  return (
    <section className={className} data-testid="lesson-theory">
      <h2 className="mb-2 flex items-center gap-2 text-xl font-bold">
        <Icon name="bulb" className="text-petrol" />
        Grammatik erklärt
      </h2>
      <p className="mb-2 text-ink-soft">Das Thema dieser Lektion ausführlich und mit farbigen Beispielen nachlesen:</p>
      <div className="flex flex-col gap-2">
        {list.map((t) => (
          <Card key={t.id} to={paths.theoryTopic(t.id, lessonId)} className="flex items-center gap-3 p-3" testId="lesson-theory-link">
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-semibold">{t.title}</span>
              <span className="block text-sm text-muted">
                {THEORY_CATS.find((c) => c.id === t.cat)?.title} · {t.level}
              </span>
            </span>
            <Icon name="next" className="shrink-0 text-muted" />
          </Card>
        ))}
      </div>
    </section>
  );
}

function Examples({ items }: { items: TheoryExample[] }) {
  return (
    <div className="flex flex-col gap-2">
      {items.map((e, i) => (
        <div key={i} className="rounded-2xl border border-line bg-surface p-4 shadow-card" data-testid="theory-example">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="text-xl font-semibold leading-relaxed">
                <Es>{e.es}</Es>
              </div>
              <div className="text-ink-soft">{e.de}</div>
              {e.note && (
                <div className="mt-1 text-sm text-muted">
                  <De>{e.note}</De>
                </div>
              )}
            </div>
            <SpeakButton text={speechText(e.es)} testId="speak-example" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Block({ block: b }: { block: TheoryBlock }) {
  switch (b.t) {
    case 'p':
      return (
        <p className="text-lg leading-relaxed">
          <De>{b.text}</De>
        </p>
      );
    case 'ex':
      return <Examples items={b.items} />;
    case 'table':
      return <ExplainTable table={b.table} />;
    case 'steps':
      return (
        <ol className="space-y-2">
          {b.items.map((s, i) => (
            <li key={i} className="flex gap-3 text-lg leading-snug">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-petrol text-base font-bold text-white">{i + 1}</span>
              <span className="pt-0.5">
                <De>{s}</De>
              </span>
            </li>
          ))}
        </ol>
      );
    case 'list':
      return (
        <ul className="space-y-2">
          {b.items.map((s, i) => (
            <li key={i} className="flex gap-3 text-lg leading-snug">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-petrol" aria-hidden="true" />
              <span>
                <De>{s}</De>
              </span>
            </li>
          ))}
        </ul>
      );
    case 'cmp':
      return (
        <div className="flex flex-col gap-3" data-testid="theory-compare">
          {b.cols.map((c, i) => (
            <div key={i} className="rounded-2xl border-2 border-petrol/25 bg-petrol-soft/40 p-4">
              <div className="mb-1 text-xl font-bold text-petrol-dark">
                <De>{c.title}</De>
              </div>
              {c.text && (
                <p className="mb-2 text-lg leading-relaxed">
                  <De>{c.text}</De>
                </p>
              )}
              {c.ex && <Examples items={c.ex} />}
            </div>
          ))}
        </div>
      );
    case 'wrong':
      return (
        <div className="flex flex-col gap-3" data-testid="theory-wrong">
          {b.items.map((w, i) => (
            <div key={i} className="rounded-2xl border border-line bg-surface p-4 shadow-card">
              <div className="flex items-start gap-2 text-lg">
                <Icon name="x" className="mt-1 shrink-0 text-bad" />
                <span className="text-bad line-through decoration-2">
                  <Es>{w.bad}</Es>
                </span>
              </div>
              <div className="mt-1 flex items-start gap-2 text-lg font-semibold">
                <Icon name="check" className="mt-1 shrink-0 text-good" />
                <span className="min-w-0 flex-1 text-good">
                  <Es>{w.good}</Es>
                </span>
                <SpeakButton text={speechText(w.good)} testId="speak-example" />
              </div>
              <p className="mt-2 text-ink-soft">
                <De>{w.why}</De>
              </p>
            </div>
          ))}
        </div>
      );
    case 'box':
      return (
        <InfoBox
          tone={b.tone === 'rule' ? 'petrol' : b.tone === 'tip' ? 'sky' : 'warn'}
          icon={b.tone === 'rule' ? 'check' : b.tone === 'tip' ? 'bulb' : 'alert'}
          title={b.title ?? (b.tone === 'rule' ? 'Regel' : b.tone === 'tip' ? 'Tipp' : 'Achtung')}
        >
          <span className={cx('text-lg leading-relaxed')}>
            <De>{b.text}</De>
          </span>
        </InfoBox>
      );
  }
}
