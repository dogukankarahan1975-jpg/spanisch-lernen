// Zeigt eine einzelne Übung, prüft die Antwort und gibt Rückmeldung auf Deutsch.
import { useMemo, useRef, useState, type ReactNode } from 'react';
import type { ChoiceEx, ErrorEx, Exercise, MatchEx, Opt, OrderEx, SpellEx, TrueFalseEx, TypeEx } from '../../content/types';
import { makeRng, shuffle, deriveSeed } from '../../engine/rng';
import { compareTyped, normSentence, orderTiles } from '../../engine/text';
import { Aussprachehilfe, Button, ColorSwatch, De, Es, cx } from '../../ui/kit';
import { Icon } from '../../ui/Icon';
import type { AnswerDetail } from '../../store/progress';

export type ExMode = 'practice' | 'final' | 'review' | 'test';

interface Props {
  ex: Exercise;
  mode: ExMode;
  /** Wird eine falsche Antwort später noch einmal gefragt? */
  willRetry: boolean;
  seed: number;
  onChecked: (ok: boolean, detail?: AnswerDetail) => void;
  onContinue: () => void;
}

interface Result {
  ok: boolean;
  note?: string;
}

const PRAISE = ['Sehr gut!', 'Richtig!', 'Super!', 'Toll!', 'Prima!', 'Genau!', 'Klasse!'];
const E2E = typeof __E2E__ !== 'undefined' && __E2E__;

export function ExerciseView({ ex, mode, willRetry, seed, onChecked, onContinue }: Props) {
  const [result, setResult] = useState<Result | null>(null);
  const done = useRef(false);

  const finish = (ok: boolean, detail?: AnswerDetail, note?: string) => {
    if (done.current) return;
    done.current = true;
    setResult({ ok, note });
    onChecked(ok, detail);
  };

  let body: ReactNode;
  switch (ex.kind) {
    case 'choice':
      body = <ChoiceView ex={ex} seed={seed} result={result} onAnswer={(ok) => finish(ok)} />;
      break;
    case 'tf':
      body = <TrueFalseView ex={ex} result={result} onAnswer={(ok) => finish(ok)} />;
      break;
    case 'match':
      body = <MatchView ex={ex} seed={seed} result={result} onDone={(ok, detail) => finish(ok, detail)} />;
      break;
    case 'order':
      body = <OrderView ex={ex} seed={seed} result={result} onAnswer={(ok) => finish(ok)} />;
      break;
    case 'error':
      body = <ErrorView ex={ex} result={result} onAnswer={(ok) => finish(ok)} />;
      break;
    case 'spell':
      body = <SpellView ex={ex} seed={seed} result={result} onAnswer={(ok) => finish(ok)} />;
      break;
    case 'type':
      body = <TypeView ex={ex} result={result} onAnswer={(ok, note) => finish(ok, undefined, note)} />;
      break;
  }

  return (
    <div className="flex flex-col" data-testid="exercise" data-kind={ex.kind} data-exid={ex.id}>
      {body}
      {result && <Feedback ex={ex} result={result} mode={mode} willRetry={willRetry} seed={seed} onContinue={onContinue} />}
      {result && <div className="h-72" aria-hidden="true" />}
    </div>
  );
}

// ---------------- gemeinsame Teile ----------------

function Question({ text }: { text: string }) {
  return (
    <h2 className="mb-4 text-xl font-bold leading-snug text-ink" data-testid="ex-question">
      <De>{text}</De>
    </h2>
  );
}

function ContextCard({ ctx, showDe }: { ctx: NonNullable<ChoiceEx['ctx']>; showDe: boolean }) {
  return (
    <div className="mb-4 rounded-2xl border border-line bg-surface p-4 shadow-card" data-testid="ex-context">
      {ctx.title && <div className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{ctx.title}</div>}
      {ctx.text && (
        <div className="space-y-2 text-lg leading-relaxed">
          {ctx.text.map((line, i) => (
            <p key={i}>
              <Es>{line}</Es>
            </p>
          ))}
        </div>
      )}
      {ctx.dialog && (
        <div className="space-y-2">
          {ctx.dialog.map((d, i) => (
            <div key={i} className={cx('flex flex-col', i % 2 ? 'items-end' : 'items-start')}>
              <span className="mb-0.5 text-sm font-semibold text-muted">{d.who}</span>
              <span className={cx('max-w-[90%] rounded-2xl px-4 py-2 text-lg', i % 2 ? 'bg-petrol-soft' : 'bg-sand')}>
                <Es>{d.es}</Es>
              </span>
            </div>
          ))}
        </div>
      )}
      {showDe && ctx.de && (
        <div className="mt-3 border-t border-line pt-3 text-ink-soft">
          <div className="mb-1 text-sm font-bold text-muted">Auf Deutsch:</div>
          {ctx.de.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </div>
      )}
    </div>
  );
}

function PromptCard({ es, de, em, sw, aus }: { es?: string; de?: string; em?: string; sw?: string; aus?: string }) {
  if (!es && !de && !em && !sw) return null;
  const long = (es ?? '').length > 22 || (es ?? '').split(/\s+/).some((t) => t.length > 12);
  return (
    <div className="mb-5 flex flex-col items-center gap-2 rounded-3xl border border-line bg-surface px-4 py-6 text-center shadow-card [overflow-wrap:anywhere]" data-testid="ex-prompt">
      {em && (
        <span className="text-6xl leading-none" role="img" aria-label="Bild">
          {em}
        </span>
      )}
      {sw && <ColorSwatch color={sw} />}
      {es && (
        <div className={cx('font-bold text-ink', long ? 'text-2xl leading-snug' : 'text-3xl')}>
          <Es>{es}</Es>
        </div>
      )}
      {es && aus && <Aussprachehilfe text={aus} className="text-base" />}
      {de && <div className="text-xl font-semibold text-ink-soft">„{de}“</div>}
    </div>
  );
}

function OptContent({ o, big }: { o: Opt; big?: boolean }) {
  return (
    <span className="flex flex-col items-center gap-1">
      {o.em && <span className={big ? 'text-5xl leading-none' : 'text-3xl leading-none'}>{o.em}</span>}
      {o.sw && <ColorSwatch color={o.sw} size={big ? 'md' : 'sm'} />}
      {o.es && (
        <span className="text-xl font-semibold">
          <Es>{o.es}</Es>
        </span>
      )}
      {o.de && <span className="text-lg">{o.de}</span>}
    </span>
  );
}

function optionClass(state: 'idle' | 'right' | 'wrong' | 'reveal' | 'dim') {
  return cx(
    'w-full rounded-2xl border-2 px-4 py-3 min-h-16 text-center transition-colors',
    state === 'idle' && 'border-line bg-surface active:border-petrol active:bg-petrol-soft',
    state === 'right' && 'border-good bg-good-soft text-good',
    state === 'wrong' && 'border-bad bg-bad-soft text-bad shake',
    state === 'reveal' && 'border-good bg-good-soft',
    state === 'dim' && 'border-line bg-surface opacity-55',
  );
}

// ---------------- Auswahl ----------------

function ChoiceView({ ex, seed, result, onAnswer }: { ex: ChoiceEx; seed: number; result: Result | null; onAnswer: (ok: boolean) => void }) {
  const order = useMemo(() => {
    const idx = ex.opts.map((_, i) => i);
    return ex.fixed ? idx : shuffle(idx, makeRng(deriveSeed(seed, ex.id)));
  }, [ex, seed]);
  const [picked, setPicked] = useState<number | null>(null);
  const visual = ex.opts.every((o) => (o.em || o.sw) && !o.es && !o.de);

  return (
    <div>
      <Question text={ex.q} />
      {ex.ctx && <ContextCard ctx={ex.ctx} showDe={Boolean(result)} />}
      <PromptCard es={ex.es} de={ex.de} em={ex.em} sw={ex.sw} aus={ex.aus} />
      <div className={cx(visual ? 'grid grid-cols-3 gap-3' : 'flex flex-col gap-3')} role="group" aria-label="Antworten">
        {order.map((i) => {
          const o = ex.opts[i];
          const isRight = i === ex.a;
          let state: 'idle' | 'right' | 'wrong' | 'reveal' | 'dim' = 'idle';
          if (result) {
            if (i === picked) state = isRight ? 'right' : 'wrong';
            else if (isRight) state = 'reveal';
            else state = 'dim';
          }
          return (
            <button
              key={i}
              type="button"
              disabled={Boolean(result)}
              className={optionClass(state)}
              onClick={() => {
                setPicked(i);
                onAnswer(isRight);
              }}
              data-testid="option"
              data-correct={E2E && isRight ? '1' : undefined}
            >
              <OptContent o={o} big={visual} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------------- Richtig / Falsch ----------------

function TrueFalseView({ ex, result, onAnswer }: { ex: TrueFalseEx; result: Result | null; onAnswer: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<boolean | null>(null);
  const btn = (val: boolean) => {
    const isRight = val === ex.a;
    let state: 'idle' | 'right' | 'wrong' | 'reveal' | 'dim' = 'idle';
    if (result) state = picked === val ? (isRight ? 'right' : 'wrong') : isRight ? 'reveal' : 'dim';
    return (
      <button
        type="button"
        disabled={Boolean(result)}
        className={cx(optionClass(state), 'flex items-center justify-center gap-2 text-xl font-bold')}
        onClick={() => {
          setPicked(val);
          onAnswer(isRight);
        }}
        data-testid={val ? 'tf-true' : 'tf-false'}
        data-correct={E2E && isRight ? '1' : undefined}
      >
        <Icon name={val ? 'check' : 'x'} />
        {val ? 'Richtig' : 'Falsch'}
      </button>
    );
  };
  return (
    <div>
      <Question text={ex.q} />
      {ex.ctx && <ContextCard ctx={ex.ctx} showDe={Boolean(result)} />}
      <div className="mb-5 flex flex-col items-center gap-3 rounded-3xl border border-line bg-surface px-4 py-6 text-center shadow-card" data-testid="ex-prompt">
        {ex.em && <span className="text-6xl leading-none">{ex.em}</span>}
        {ex.sw && <ColorSwatch color={ex.sw} />}
        {ex.de && <div className="text-lg text-ink-soft">„{ex.de}“</div>}
        <div className="text-3xl font-bold">
          <Es>{ex.es}</Es>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {btn(true)}
        {btn(false)}
      </div>
    </div>
  );
}

// ---------------- Zuordnen ----------------

function MatchView({ ex, seed, result, onDone }: { ex: MatchEx; seed: number; result: Result | null; onDone: (ok: boolean, detail?: AnswerDetail) => void }) {
  const rng = useMemo(() => makeRng(deriveSeed(seed, ex.id)), [ex, seed]);
  const left = useMemo(() => shuffle(ex.pairs.map((_, i) => i), rng), [ex, rng]);
  const right = useMemo(() => shuffle(ex.pairs.map((_, i) => i), rng), [ex, rng]);
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [errors, setErrors] = useState<number[]>([]);
  const [flash, setFlash] = useState<{ l: number; r: number } | null>(null);

  const tryPair = (l: number, r: number) => {
    setSelL(null);
    setSelR(null);
    if (l === r) {
      const m = [...matched, l];
      setMatched(m);
      if (m.length === ex.pairs.length) {
        const items: Record<string, boolean> = {};
        ex.pairs.forEach((p, k) => {
          if (p.item) items[p.item] = !errors.includes(k);
        });
        const ok = errors.length === 0;
        onDone(ok, Object.keys(items).length ? { items } : undefined);
      }
    } else {
      setErrors((e) => [...new Set([...e, l, r])]);
      setFlash({ l, r });
      window.setTimeout(() => setFlash(null), 450);
    }
  };

  const cell = (side: 'l' | 'r', i: number) => {
    const o = side === 'l' ? ex.pairs[i].l : ex.pairs[i].r;
    const isMatched = matched.includes(i);
    const selected = side === 'l' ? selL === i : selR === i;
    const bad = flash && (side === 'l' ? flash.l === i : flash.r === i);
    return (
      <button
        key={`${side}${i}`}
        type="button"
        disabled={isMatched || Boolean(result)}
        onClick={() => {
          if (side === 'l') {
            if (selR !== null) tryPair(i, selR);
            else setSelL(selL === i ? null : i);
          } else {
            if (selL !== null) tryPair(selL, i);
            else setSelR(selR === i ? null : i);
          }
        }}
        className={cx(
          'min-h-16 w-full rounded-2xl border-2 px-2 py-2 text-center transition-colors',
          isMatched && 'border-good/40 bg-good-soft text-good opacity-70',
          !isMatched && selected && 'border-petrol bg-petrol-soft',
          !isMatched && !selected && !bad && 'border-line bg-surface',
          bad && 'shake border-bad bg-bad-soft',
        )}
        data-testid={`match-${side}`}
        data-pair={E2E ? String(i) : undefined}
      >
        <OptContent o={o} />
      </button>
    );
  };

  return (
    <div>
      <Question text={ex.q} />
      <p className="mb-4 text-ink-soft">
        {ex.pairs.some((p) => p.r.em || p.r.sw) ? 'Tippe zuerst links auf ein Wort, dann rechts auf das passende Bild.' : 'Tippe zuerst links auf ein Wort, dann rechts auf das passende Gegenstück.'}
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-3">{left.map((i) => cell('l', i))}</div>
        <div className="flex flex-col gap-3">{right.map((i) => cell('r', i))}</div>
      </div>
      <p className="mt-4 text-center text-muted" aria-live="polite">
        {matched.length} / {ex.pairs.length} Paare gefunden
      </p>
    </div>
  );
}

// ---------------- Satzbausteine ----------------

function OrderView({ ex, seed, result, onAnswer }: { ex: OrderEx; seed: number; result: Result | null; onAnswer: (ok: boolean) => void }) {
  const { tiles, start, end } = useMemo(() => orderTiles(ex.es), [ex]);
  const all = useMemo(() => {
    const items = [...tiles.map((t, i) => ({ id: i, t })), ...(ex.extra ?? []).map((t, j) => ({ id: 100 + j, t }))];
    const rng = makeRng(deriveSeed(seed, ex.id));
    let sh = shuffle(items, rng);
    for (let k = 0; k < 5 && items.length > 1 && sh.map((x) => x.t).join(' ') === tiles.join(' '); k++) sh = shuffle(items, rng);
    return sh;
  }, [ex, tiles, seed]);
  const [picked, setPicked] = useState<number[]>([]);
  const text = (ids: number[]) => ids.map((id) => all.find((x) => x.id === id)!.t).join(' ');
  const canCheck = picked.length >= tiles.length;

  return (
    <div>
      <Question text={ex.q} />
      <div className="mb-4 rounded-2xl bg-sand px-4 py-3 text-lg">
        <span className="text-sm font-semibold text-muted">Bedeutung: </span>„{ex.de}“
      </div>
      <div
        className={cx(
          'mb-5 flex min-h-20 flex-wrap content-start items-center gap-2 rounded-2xl border-2 border-dashed p-3',
          result ? (result.ok ? 'border-good bg-good-soft' : 'border-bad bg-bad-soft') : 'border-petrol/35 bg-surface',
        )}
        data-testid="order-answer"
        data-solution={E2E ? `${tiles.join('|')}` : undefined}
      >
        {picked.length === 0 && <span className="text-muted">Tippe die Wörter der Reihe nach an …</span>}
        {/* ¿ und ¡ gehören außen an den Satz: Sie stehen fest am Anfang und sind kein Baustein. */}
        {picked.length > 0 && start && (
          <span className="text-lg font-bold" lang="es" data-testid="order-start">
            {start}
          </span>
        )}
        {picked.map((id) => (
          <button
            key={id}
            type="button"
            disabled={Boolean(result)}
            onClick={() => setPicked((p) => p.filter((x) => x !== id))}
            className="rounded-xl border-2 border-petrol/30 bg-petrol-soft px-3 py-2 text-lg font-semibold"
            lang="es"
          >
            {all.find((x) => x.id === id)!.t}
          </button>
        ))}
        {picked.length > 0 && end && <span className="text-lg font-bold">{end}</span>}
      </div>
      <div className="flex flex-wrap justify-center gap-2" data-testid="order-bank">
        {all.map((x) => {
          const used = picked.includes(x.id);
          return (
            <button
              key={x.id}
              type="button"
              disabled={used || Boolean(result)}
              onClick={() => setPicked((p) => [...p, x.id])}
              className={cx('min-h-12 rounded-xl border-2 px-4 py-2 text-lg font-semibold', used ? 'border-line bg-sand text-transparent' : 'border-line bg-surface active:bg-petrol-soft')}
              data-testid="tile"
              lang="es"
            >
              {x.t}
            </button>
          );
        })}
      </div>
      {!result && (
        <div className="mt-6 flex gap-3">
          <Button variant="secondary" size="md" full={false} className="flex-1" disabled={!picked.length} onClick={() => setPicked([])}>
            Leeren
          </Button>
          <Button
            size="md"
            full={false}
            className="flex-[2]"
            disabled={!canCheck}
            onClick={() => {
              const given = normSentence(`${start}${text(picked)}${end}`);
              const ok = [ex.es, ...(ex.alt ?? [])].some((s) => normSentence(s) === given);
              onAnswer(ok);
            }}
            testId="check"
          >
            Prüfen
          </Button>
        </div>
      )}
    </div>
  );
}

// ---------------- Fehler finden ----------------

export function correctedSentence(ex: ErrorEx): string {
  return ex.es
    .split(' ')
    .map((t, i) => (i === ex.wrong ? t.replace(/^[^.,!?]+/, `{${ex.fix}}`) : t))
    .join(' ');
}

function ErrorView({ ex, result, onAnswer }: { ex: ErrorEx; result: Result | null; onAnswer: (ok: boolean) => void }) {
  const tokens = ex.es.split(' ');
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div>
      <Question text={ex.q} />
      {ex.de && (
        <div className="mb-4 rounded-2xl bg-sand px-4 py-3 text-lg">
          <span className="text-sm font-semibold text-muted">Bedeutung: </span>„{ex.de}“
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-2 rounded-3xl border border-line bg-surface p-5 shadow-card">
        {tokens.map((t, i) => {
          const isWrong = i === ex.wrong;
          return (
            <button
              key={i}
              type="button"
              disabled={Boolean(result)}
              onClick={() => {
                setPicked(i);
                onAnswer(isWrong);
              }}
              className={cx(
                'min-h-12 rounded-xl border-2 px-3 py-2 text-xl font-semibold',
                !result && 'border-line bg-bg active:bg-petrol-soft',
                result && i === picked && (isWrong ? 'border-good bg-good-soft' : 'shake border-bad bg-bad-soft'),
                result && i !== picked && isWrong && 'border-good bg-good-soft',
                result && i !== picked && !isWrong && 'border-transparent',
              )}
              data-testid="token"
              data-correct={E2E && isWrong ? '1' : undefined}
              lang="es"
            >
              {t}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------------- Buchstaben ----------------

function SpellView({ ex, seed, result, onAnswer }: { ex: SpellEx; seed: number; result: Result | null; onAnswer: (ok: boolean) => void }) {
  const letters = useMemo(() => ex.word.split(''), [ex]);
  const bank = useMemo(() => {
    const items = [...letters.map((c, i) => ({ id: i, c })), ...(ex.extra ?? []).map((c, j) => ({ id: 100 + j, c }))];
    return shuffle(items, makeRng(deriveSeed(seed, ex.id)));
  }, [ex, letters, seed]);
  const [picked, setPicked] = useState<number[]>([]);
  const word = picked.map((id) => bank.find((b) => b.id === id)!.c).join('');
  return (
    <div>
      <Question text={ex.q} />
      <div className="mb-5 flex flex-col items-center gap-2 rounded-3xl border border-line bg-surface px-4 py-5 text-center shadow-card">
        {ex.em && <span className="text-6xl leading-none">{ex.em}</span>}
        <div className="text-xl font-semibold text-ink-soft">„{ex.de}“</div>
      </div>
      <div className="mb-5 flex min-h-16 flex-wrap items-center justify-center gap-1.5" data-testid="spell-answer" data-solution={E2E ? ex.word : undefined}>
        {letters.map((_, i) => {
          const id = picked[i];
          const ch = id !== undefined ? bank.find((b) => b.id === id)!.c : '';
          return (
            <button
              key={i}
              type="button"
              disabled={id === undefined || Boolean(result)}
              onClick={() => setPicked((p) => p.slice(0, i).concat(p.slice(i + 1)))}
              className={cx(
                'flex h-14 w-11 items-center justify-center rounded-xl border-2 text-2xl font-bold',
                ch ? 'border-petrol/40 bg-petrol-soft' : 'border-dashed border-line bg-surface',
                result && (result.ok ? 'border-good bg-good-soft' : 'border-bad bg-bad-soft'),
              )}
              lang="es"
            >
              {ch}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {bank.map((b) => {
          const used = picked.includes(b.id);
          return (
            <button
              key={b.id}
              type="button"
              disabled={used || Boolean(result) || picked.length >= letters.length}
              onClick={() => setPicked((p) => [...p, b.id])}
              className={cx('h-14 w-12 rounded-xl border-2 text-2xl font-bold', used ? 'border-line bg-sand text-transparent' : 'border-line bg-surface active:bg-petrol-soft disabled:opacity-60')}
              data-testid="letter"
              lang="es"
            >
              {b.c}
            </button>
          );
        })}
      </div>
      {!result && (
        <div className="mt-6 flex gap-3">
          <Button variant="secondary" size="md" full={false} className="flex-1" disabled={!picked.length} onClick={() => setPicked([])}>
            Leeren
          </Button>
          <Button size="md" full={false} className="flex-[2]" disabled={picked.length < letters.length} onClick={() => onAnswer(word === ex.word)} testId="check">
            Prüfen
          </Button>
        </div>
      )}
    </div>
  );
}

// ---------------- Tippen ----------------

/** Sondertasten für Spanisch; mit „⇧“ kommen die Großbuchstaben. */
const SPECIAL = ['ñ', 'á', 'é', 'í', 'ó', 'ú', 'ü', '¿', '¡'];
const UPPER: Record<string, string> = { ñ: 'Ñ', á: 'Á', é: 'É', í: 'Í', ó: 'Ó', ú: 'Ú', ü: 'Ü' };

function TypeView({ ex, result, onAnswer }: { ex: TypeEx; result: Result | null; onAnswer: (ok: boolean, note?: string) => void }) {
  const [val, setVal] = useState('');
  const [upper, setUpper] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const check = () => {
    let best: ReturnType<typeof compareTyped> = 'wrong';
    for (const a of ex.answers) {
      const r = compareTyped(val, a);
      if (r === 'exact') {
        best = r;
        break;
      }
      if (r !== 'wrong' && best === 'wrong') best = r;
    }
    if (best === 'exact') onAnswer(true);
    else if (best === 'case') onAnswer(true, `Kleiner Hinweis: Richtig geschrieben heißt es „${ex.answers[0]}“ (Groß- und Kleinschreibung).`);
    else if (best === 'accent') onAnswer(true, `Richtig! Achte auf den Akzent: „${ex.answers[0]}“.`);
    else onAnswer(false);
  };
  const insert = (c: string) => {
    const el = input.current;
    if (!el) return setVal((v) => v + c);
    const s = el.selectionStart ?? val.length;
    const e = el.selectionEnd ?? val.length;
    const next = val.slice(0, s) + c + val.slice(e);
    setVal(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + c.length, s + c.length);
    });
  };
  return (
    <div>
      <Question text={ex.q} />
      <PromptCard es={ex.es} de={ex.de} em={ex.em} />
      <input
        ref={input}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        disabled={Boolean(result)}
        lang="es"
        autoCapitalize="none"
        autoCorrect="off"
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="done"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && val.trim() && !result) check();
        }}
        className="w-full rounded-2xl border-2 border-petrol/30 bg-surface px-4 py-3 text-2xl font-semibold outline-none focus:border-petrol"
        placeholder="Hier schreiben …"
        data-testid="type-input"
        data-solution={E2E ? ex.answers[0] : undefined}
      />
      {!result && (
        <>
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Sonderzeichen" data-testid="special-keys">
            {SPECIAL.map((c) => {
              const ch = upper ? (UPPER[c] ?? c) : c;
              return (
                <button key={c} type="button" onClick={() => insert(ch)} className="h-12 min-w-12 rounded-xl border-2 border-line bg-surface px-3 text-xl font-bold active:bg-petrol-soft" lang="es" data-testid="special-key">
                  {ch}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setUpper((u) => !u)}
              aria-pressed={upper}
              aria-label="Großbuchstaben"
              className={cx('h-12 min-w-12 rounded-xl border-2 px-3 text-xl font-bold', upper ? 'border-petrol bg-petrol text-white' : 'border-line bg-surface active:bg-petrol-soft')}
              data-testid="special-shift"
            >
              ⇧
            </button>
          </div>
          <div className="mt-6">
            <Button disabled={!val.trim()} onClick={check} testId="check">
              Prüfen
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

// ---------------- Rückmeldung ----------------

function Feedback({ ex, result, mode, willRetry, seed, onContinue }: { ex: Exercise; result: Result; mode: ExMode; willRetry: boolean; seed: number; onContinue: () => void }) {
  const praise = PRAISE[seed % PRAISE.length];
  const ok = result.ok;
  let answer: ReactNode = null;
  let trans: string | undefined;
  switch (ex.kind) {
    case 'choice': {
      const o = ex.opts[ex.a];
      answer = <OptContent o={o} />;
      trans = ex.trans;
      break;
    }
    case 'tf':
      answer = <span className="font-bold">{ex.a ? 'Richtig' : 'Falsch'}</span>;
      break;
    case 'order':
      answer = (
        <span className="text-lg font-semibold">
          <Es>{ex.es}</Es>
        </span>
      );
      break;
    case 'error':
      answer = (
        <span className="text-lg font-semibold">
          <Es>{correctedSentence(ex)}</Es>
        </span>
      );
      trans = ex.de;
      break;
    case 'spell':
      answer = (
        <span className="text-xl font-bold">
          <Es>{ex.word}</Es>
        </span>
      );
      break;
    case 'type':
      answer = (
        <span className="text-xl font-bold">
          <Es>{ex.answers[0]}</Es>
        </span>
      );
      break;
    case 'match':
      answer = null;
      break;
  }

  const title =
    ex.kind === 'match'
      ? ok
        ? `${praise} Alles richtig zugeordnet.`
        : 'Alles zugeordnet. Bei einigen war es schwierig – die üben wir noch einmal.'
      : ok
        ? praise
        : mode === 'test'
          ? 'Diesmal leider nicht.'
          : 'Das üben wir noch einmal.';

  return (
    <div
      className={cx('rise safe-bottom fixed inset-x-0 bottom-0 z-30 border-t-4 shadow-lift', ok ? 'border-good bg-good-soft' : 'border-bad bg-bad-soft')}
      role="status"
      aria-live="assertive"
      data-testid="feedback"
      data-ok={ok ? '1' : '0'}
    >
      <div className="mx-auto max-w-xl px-4 pt-4">
        <div className={cx('mb-2 flex items-center gap-2 text-xl font-bold', ok ? 'text-good' : 'text-bad')}>
          <Icon name={ok ? 'check' : 'alert'} />
          <span>{title}</span>
        </div>
        <div className="max-h-[38dvh] space-y-2 overflow-y-auto pb-1 text-ink">
          {!ok && answer && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-ink-soft">Richtige Antwort:</span>
              {answer}
            </div>
          )}
          {result.note && <p className="text-ink-soft">{result.note}</p>}
          {ex.why && (
            <p className="leading-relaxed">
              <De>{ex.why}</De>
            </p>
          )}
          {trans && (
            <p className="text-ink-soft">
              <span className="font-semibold">Auf Deutsch:</span> {trans}
            </p>
          )}
          {!ok && willRetry && <p className="text-ink-soft">Diese Frage kommt gleich noch einmal.</p>}
        </div>
        <div className="pt-3">
          <Button onClick={onContinue} variant={ok ? 'primary' : 'primary'} iconRight="next" testId="continue">
            Weiter
          </Button>
        </div>
      </div>
    </div>
  );
}
