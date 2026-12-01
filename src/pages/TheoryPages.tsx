// Theoriebereich „Konu anlatımı“: Themenliste und ausführliche Themenseiten.
import { useEffect, useMemo, useState } from 'react';
import { paths } from '../router';
import { Button, Card, cx, De, InfoBox, Page, Pill, RoleLegend, TopBar, Tr } from '../ui/kit';
import { Icon } from '../ui/Icon';
import { SpeakButton } from '../ui/Speak';
import { speechText } from '../ui/speech';
import { ExplainTable } from '../components/ExplainTable';
import { entryById } from '../content';
import { loadTheory, sortTopics, theoryCached, THEORY_CATS, THEORY_LEVELS, type TheoryBlock, type TheoryExample, type TheorySort, type TheoryTopic } from '../content/theory';
import { useProgress } from '../store/progress';
import { rolesIn } from '../engine/text';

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
      {error ? 'Konular yüklenemedi. İnternet bağlantını kontrol edip sayfayı yeniden aç.' : 'Konular yükleniyor …'}
    </p>
  );
}

const norm = (s: string) =>
  s
    .toLocaleLowerCase('tr')
    .replace(/[`*{}[\]]/g, '')
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 'ss')
    .replace(/[ıi̇]/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g');

// ---------------- Themenliste ----------------

/** Die drei Reihenfolgen der Themenliste (Knöpfe oben auf der Liste). */
const SORTS: { id: TheorySort; label: string; long: string; hint: string }[] = [
  { id: 'onerilen', label: 'Önerilen', long: 'Önerilen sıra', hint: 'Konular birbirinin üzerine kurulur. 1. konudan başla ve sırayla oku. Sıra, derslerin sırasına uyar.' },
  { id: 'zorluk', label: 'Zorluk', long: 'Zorluk sırası', hint: 'En kolaydan en zora: Başlangıç, A1, A2, B1, B1+, B2.' },
  { id: 'grup', label: 'Gruplar', long: 'Konu grupları', hint: 'Aynı türden konular bir arada: cümle yapısı, zamanlar, fiiller …' },
];

/** Kurze Beschreibung jeder Stufe (Ansicht „Zorluk“). */
const LEVEL_TEXT: Record<TheoryTopic['level'], string> = {
  Einstieg: 'En kolay konular: okumak ve saymak.',
  A1: 'İlk cümleler: şimdiki zaman, sorular, olumsuzluk, modal fiiller.',
  A2: 'Geçmiş zaman, hâller, edatlar ve ilk yan cümleler.',
  B1: 'Uzun cümleler, diğer zamanlar, kibar dil, edilgen çatı.',
  'B1+': 'B1\'i pekiştirmek: Genitiv, lassen, iki parçalı bağlaçlar.',
  B2: 'En zor konular: resmî dil ve haber dili.',
};

/** Gewählte Reihenfolge (in den Einstellungen gespeichert, damit sie beim nächsten Öffnen gleich bleibt). */
function useTheorySort(): TheorySort {
  return useProgress((s) => s.settings.konuSira) ?? 'onerilen';
}

function SortSwitch({ sort }: { sort: TheorySort }) {
  const setSettings = useProgress((s) => s.setSettings);
  return (
    <div className="mt-4">
      <div className="mb-2 text-sm font-bold text-muted" id="konu-sira">
        Sıralama
      </div>
      {/* Nebeneinander, solange es passt; bei großer Schrift untereinander (nie mitten im Wort umbrechen). */}
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="konu-sira">
        {SORTS.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={sort === o.id}
            onClick={() => setSettings({ konuSira: o.id })}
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
            aria-label={`${n}. konu`}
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
      {t.de && (
        <span lang="es" className="block font-semibold text-petrol">
          {t.de}
        </span>
      )}
      <span className="mt-0.5 block text-ink-soft">
        <Tr>{t.short}</Tr>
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
  const pathNo = useMemo(() => new Map(sortTopics(topics ?? [], 'onerilen').map((t, i) => [t.id, i + 1])), [topics]);
  const shown = useMemo(
    () => ordered.filter((t) => !needle || [t.title, t.de ?? '', t.short, ...(t.keywords ?? [])].some((x) => norm(x).includes(needle))),
    [ordered, needle],
  );

  return (
    <>
      <TopBar title="Konu anlatımı" back={paths.home()} backLabel="Ana sayfa" home={false} />
      <Page>
        <h1 className="text-3xl font-bold">Konu anlatımı</h1>
        <p className="mt-2 text-lg leading-relaxed text-ink-soft">
          Bütün dilbilgisi konuları burada. Bir konuya dokun: ayrıntılı açıklama, renkli örnekler, karıştırılan konular ve sık yapılan hatalar açılır.
        </p>
        <label className="mt-4 block">
          <span className="sr-only">Konu ara</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Konu ara: Perfekt, soru, nicht …"
            className="w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-lg outline-none focus:border-petrol"
            data-testid="theory-search"
          />
        </label>
        <SortSwitch sort={sort} />

        {!topics ? (
          <Loading error={error} />
        ) : shown.length === 0 ? (
          <p className="py-8 text-center text-lg text-muted" data-testid="theory-empty">
            Bu aramaya uygun konu yok.
          </p>
        ) : sort === 'onerilen' ? (
          <ol className="mt-6 flex flex-col gap-3" data-testid="theory-path">
            {shown.map((t) => (
              <li key={t.id}>
                <TopicCard t={t} n={pathNo.get(t.id)} showCat />
              </li>
            ))}
          </ol>
        ) : sort === 'zorluk' ? (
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
  const backLabel = from ? 'Derse dön' : 'Konular';
  const cat = THEORY_CATS.find((c) => c.id === topic?.cat);
  const roles = useMemo(() => (topic ? rolesIn(JSON.stringify(topic.sections)) : []), [topic]);
  // „Önceki / Sonraki konu“ folgen der Reihenfolge, die in der Themenliste gewählt ist.
  const sort = useTheorySort();
  const ordered = useMemo(() => sortTopics(topics ?? [], sort), [topics, sort]);

  if (!topics || !topic) {
    return (
      <>
        <TopBar title="Konu anlatımı" back={back} backLabel={backLabel} />
        <Page>{!topics ? <Loading error={error} /> : <p className="py-10 text-center text-lg text-muted">Bu konu bulunamadı.</p>}</Page>
      </>
    );
  }

  const idx = ordered.indexOf(topic);
  const prev = ordered[idx - 1];
  const next = ordered[idx + 1];
  const lessons = (topic.lessons ?? []).map((id) => entryById.get(id)).filter((e) => e !== undefined);

  return (
    <>
      <TopBar title={cat?.title ?? 'Konu anlatımı'} back={back} backLabel={backLabel} />
      <Page>
        <article data-testid="theory-page" data-topic={topic.id}>
          <p className="text-sm font-semibold text-muted">
            {cat?.title} · {topic.level}
          </p>
          <h1 className="text-3xl font-bold leading-tight">{topic.title}</h1>
          {topic.de && (
            <p lang="es" className="mt-1 text-xl font-semibold text-petrol">
              {topic.de}
            </p>
          )}

          <div className="mt-4">
            <InfoBox tone="petrol" icon="bulb" title="Kısaca">
              <ul className="space-y-1.5" data-testid="theory-key">
                {topic.key.map((k, i) => (
                  <li key={i} className="flex gap-2 text-lg leading-snug">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-petrol" aria-hidden="true" />
                    <span>
                      <Tr>{k}</Tr>
                    </span>
                  </li>
                ))}
              </ul>
            </InfoBox>
          </div>

          <RoleLegend roles={roles} className="mt-4" />

          <nav className="mt-5 rounded-2xl bg-sand p-4" aria-label="Bu sayfada">
            <div className="mb-2 text-sm font-bold text-muted">Bu sayfada</div>
            <ol className="space-y-1">
              {topic.sections.map((s, i) => (
                <li key={i}>
                  <button
                    type="button"
                    className="min-h-10 text-left text-lg font-semibold text-petrol underline-offset-4 active:underline"
                    onClick={() => document.getElementById(`bolum-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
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
                    onClick={() => document.getElementById('karistirma')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  >
                    {topic.sections.length + 1}. Karıştırılan konular
                  </button>
                </li>
              )}
            </ol>
          </nav>

          {topic.sections.map((s, i) => (
            <section key={i} id={`bolum-${i}`} className="mt-8 scroll-mt-20" data-testid="theory-section">
              <h2 className="mb-3 text-2xl font-bold leading-snug">
                <span className="text-petrol">{i + 1}.</span> <Tr>{s.title}</Tr>
              </h2>
              <div className="space-y-4">
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
              </div>
            </section>
          ))}

          {!!topic.confuse?.length && (
            <section id="karistirma" className="mt-8 scroll-mt-20" data-testid="theory-confuse">
              <h2 className="mb-3 text-2xl font-bold">
                <span className="text-petrol">{topic.sections.length + 1}.</span> Karıştırılan konular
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
                          <Tr>{c.why}</Tr>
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
              <h2 className="mb-3 text-xl font-bold">Bu konuyu şu derslerde çalışırsın</h2>
              <div className="flex flex-col gap-2">
                {lessons.map((e) => (
                  <Card key={e.entry.id} to={paths.lesson(e.entry.id)} className="flex items-center gap-3 p-3" testId="theory-lesson-link">
                    <Icon name="book" className="shrink-0 text-petrol" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{e.entry.title}</span>
                      <span className="block text-sm text-muted">
                        {e.level.code} · Bölüm {e.chapterIndex + 1}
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
                Derse dön
              </Button>
            </div>
          )}

          <p className="mt-10 text-sm font-semibold text-muted" data-testid="theory-position">
            {SORTS.find((o) => o.id === sort)?.long} · {idx + 1} / {ordered.length}
          </p>
          <nav className="mt-2 grid grid-cols-1 gap-3" aria-label="Diğer konular">
            {prev && (
              <Card to={paths.theoryTopic(prev.id, from)} className="flex items-center gap-3 p-3" testId="theory-prev">
                <Icon name="back" className="shrink-0 text-muted" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">Önceki konu</span>
                  <span className="block font-semibold">{prev.title}</span>
                </span>
              </Card>
            )}
            {next && (
              <Card to={paths.theoryTopic(next.id, from)} className="flex items-center gap-3 p-3" testId="theory-next">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">Sonraki konu</span>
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
        Konu anlatımı
      </h2>
      <p className="mb-2 text-ink-soft">Bu dersin konusunu ayrıntılı ve renkli örneklerle okumak istersen:</p>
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
                <De>{e.de}</De>
              </div>
              <div className="text-ink-soft">{e.tr}</div>
              {e.note && (
                <div className="mt-1 text-sm text-muted">
                  <Tr>{e.note}</Tr>
                </div>
              )}
            </div>
            <SpeakButton text={speechText(e.de)} testId="speak-example" />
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
          <Tr>{b.text}</Tr>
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
                <Tr>{s}</Tr>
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
                <Tr>{s}</Tr>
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
                <Tr>{c.title}</Tr>
              </div>
              {c.text && (
                <p className="mb-2 text-lg leading-relaxed">
                  <Tr>{c.text}</Tr>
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
                  <De>{w.bad}</De>
                </span>
              </div>
              <div className="mt-1 flex items-start gap-2 text-lg font-semibold">
                <Icon name="check" className="mt-1 shrink-0 text-good" />
                <span className="min-w-0 flex-1 text-good">
                  <De>{w.good}</De>
                </span>
                <SpeakButton text={speechText(w.good)} testId="speak-example" />
              </div>
              <p className="mt-2 text-ink-soft">
                <Tr>{w.why}</Tr>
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
          title={b.title ?? (b.tone === 'rule' ? 'Kural' : b.tone === 'tip' ? 'İpucu' : 'Dikkat')}
        >
          <span className={cx('text-lg leading-relaxed')}>
            <Tr>{b.text}</Tr>
          </span>
        </InfoBox>
      );
  }
}
