// Wiederverwendbare Bausteine der Oberfläche.
import { useEffect, useRef, type ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { href, navigate, paths } from '../router';
import { ROLES, splitMarks, splitRoles, type Role } from '../engine/text';
import type { Article } from '../content/types';
import type { ItemStatus } from '../engine/srs';
import { STATUS_LABEL } from '../engine/srs';
import { useProgress } from '../store/progress';

/** Artikel der Mehrzahl. */
export type PluralArticle = 'los' | 'las';

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

// ---------------- Buttons ----------------

type Variant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'light';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-petrol text-white shadow-card active:bg-petrol-dark disabled:bg-petrol/40',
  secondary: 'bg-surface text-petrol border-2 border-petrol/25 active:bg-petrol-soft disabled:opacity-50',
  soft: 'bg-petrol-soft text-petrol-dark active:bg-petrol/20 disabled:opacity-50',
  ghost: 'bg-transparent text-petrol active:bg-petrol-soft disabled:opacity-50',
  danger: 'bg-bad text-white active:brightness-90 disabled:opacity-50',
  light: 'bg-bg text-petrol-dark active:bg-white disabled:opacity-60',
};

interface BtnProps {
  children: ReactNode;
  variant?: Variant;
  size?: 'lg' | 'md' | 'sm';
  icon?: IconName;
  iconRight?: IconName;
  full?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  to?: string;
  className?: string;
  testId?: string;
  type?: 'button' | 'submit';
}

export function Button({ children, variant = 'primary', size = 'lg', icon, iconRight, full = true, disabled, onClick, to, className, testId, type = 'button' }: BtnProps) {
  const cls = cx(
    'inline-flex min-w-0 items-center justify-center gap-2 rounded-2xl font-semibold transition-colors select-none text-center',
    size === 'lg' && 'min-h-14 px-5 text-lg',
    size === 'md' && 'min-h-12 px-4 text-base',
    size === 'sm' && 'min-h-10 px-3 text-sm',
    full && 'w-full',
    VARIANTS[variant],
    className,
  );
  const content = (
    <>
      {icon && <Icon name={icon} size={size === 'sm' ? 18 : 22} />}
      <span className="btn-label min-w-0 [overflow-wrap:anywhere]">{children}</span>
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 18 : 22} />}
    </>
  );
  if (to && !disabled) {
    return (
      <a href={href(to)} className={cls} data-testid={testId}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls} disabled={disabled} onClick={onClick} data-testid={testId}>
      {content}
    </button>
  );
}

// ---------------- Karten ----------------

export function Card({ children, className, onClick, to, testId }: { children: ReactNode; className?: string; onClick?: () => void; to?: string; testId?: string }) {
  const cls = cx('block rounded-3xl bg-surface border border-line shadow-card p-5', (onClick || to) && 'active:bg-sand transition-colors text-left w-full', className);
  if (to)
    return (
      <a href={href(to)} className={cls} data-testid={testId}>
        {children}
      </a>
    );
  if (onClick)
    return (
      <button type="button" className={cls} onClick={onClick} data-testid={testId}>
        {children}
      </button>
    );
  return (
    <div className={cls} data-testid={testId}>
      {children}
    </div>
  );
}

export function ProgressBar({ value, className, tone = 'petrol', label }: { value: number; className?: string; tone?: 'petrol' | 'good' | 'light'; label?: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div
      className={cx('h-3 w-full overflow-hidden rounded-full', tone === 'light' ? 'bg-white/25' : 'bg-sand', className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      aria-label={label}
    >
      <div
        className={cx('h-full rounded-full transition-[width] duration-300', tone === 'good' ? 'bg-good' : tone === 'light' ? 'bg-gold' : 'bg-petrol')}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

const STATUS_STYLE: Record<ItemStatus, string> = {
  new: 'bg-sky-soft text-sky',
  learning: 'bg-petrol-soft text-petrol-dark',
  review: 'bg-warn-soft text-warn',
  learned: 'bg-good-soft text-good',
  mastered: 'bg-good text-white',
};

export function StatusPill({ status, className }: { status: ItemStatus; className?: string }) {
  return <span className={cx('inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap', STATUS_STYLE[status], className)}>{STATUS_LABEL[status]}</span>;
}

export function Pill({ children, tone = 'sand', className }: { children: ReactNode; tone?: 'sand' | 'petrol' | 'good' | 'warn' | 'sky' | 'bad'; className?: string }) {
  const tones = {
    sand: 'bg-sand text-ink-soft',
    petrol: 'bg-petrol-soft text-petrol-dark',
    good: 'bg-good-soft text-good',
    warn: 'bg-warn-soft text-warn',
    sky: 'bg-sky-soft text-sky',
    bad: 'bg-bad-soft text-bad',
  };
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap', tones[tone], className)}>{children}</span>;
}

// ---------------- Texte ----------------

/** Spanischer Text (Lernsprache) mit farbigen Markierungen {…}, Farbrollen [v:…] und Lücken ___. */
export function Es({ children, className }: { children: string; className?: string }) {
  const parts = splitRoles(children);
  return (
    <span lang="es" className={className}>
      {parts.map((r, i) =>
        r.role ? (
          <span key={i} className={`role role-${r.role}`}>
            <Marks text={r.text} />
          </span>
        ) : (
          <Marks key={i} text={r.text} />
        ),
      )}
    </span>
  );
}

function Marks({ text }: { text: string }) {
  const parts = splitMarks(text);
  return (
    <>
      {parts.map((p, i) =>
        p.mark ? (
          <span key={i} className="mark-es">
            {p.text}
          </span>
        ) : (
          <Gaps key={i} text={p.text} />
        ),
      )}
    </>
  );
}

/** Namen der Farbrollen (Grammatik erklärt). Spanisch hat keine Fälle – deshalb direktes und indirektes Objekt. */
export const ROLE_LABEL: Record<Role, string> = {
  v: 'Verb',
  s: 'Subjekt (wer? was?)',
  a: 'direktes Objekt (wen? was?)',
  d: 'indirektes Objekt (wem?)',
  t: 'Zeit, Ort, Art',
  k: 'Konjunktion, Fragewort',
  n: 'Verneinung',
};

/** Farbschlüssel: welche Farbe bedeutet was? */
export function RoleLegend({ roles, className }: { roles: Role[]; className?: string }) {
  if (!roles.length) return null;
  return (
    <div className={cx('rounded-2xl border border-line bg-surface p-3 shadow-card', className)} data-testid="role-legend">
      <div className="mb-2 text-sm font-bold text-muted">Was die Farben bedeuten</div>
      <div className="flex flex-wrap gap-2">
        {ROLES.filter((r) => roles.includes(r)).map((r) => (
          <span key={r} className={`role role-${r} text-sm`}>
            {ROLE_LABEL[r]}
          </span>
        ))}
      </div>
    </div>
  );
}

function Gaps({ text }: { text: string }) {
  if (!text.includes('___')) return <>{text}</>;
  const bits = text.split(/_{3,}/);
  return (
    <>
      {bits.map((b, i) => (
        <span key={i}>
          {b}
          {i < bits.length - 1 && (
            <span className="mx-1 inline-block min-w-[3.2em] border-b-[3px] border-petrol/60 align-baseline" aria-label="Lücke">
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </>
  );
}

/** Deutscher Erklärtext mit **fett** und `spanisch`. */
/** Aussprachehilfe im Fließtext, z. B. [KE-so] oder [BWE-nas NO-tsches]. */
const AUS_IN_TEXT = /^\[[A-Za-z][A-Za-z -]*\]$/;

export function De({ children, className }: { children: string; className?: string }) {
  const tokens = children.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[A-Za-z][A-Za-z -]*\])/g).filter(Boolean);
  return (
    <span className={className}>
      {tokens.map((t, i) => {
        // Eine Aussprachehilfe bricht nie am Bindestrich um: [KE-so] bleibt zusammen.
        if (AUS_IN_TEXT.test(t))
          return (
            <span key={i} className="whitespace-nowrap">
              {t}
            </span>
          );
        // Fett darf spanische Stellen enthalten: **`soy`** → fett und spanisch formatiert.
        if (t.startsWith('**') && t.endsWith('**'))
          return (
            <strong key={i}>
              <De>{t.slice(2, -2)}</De>
            </strong>
          );
        if (t.startsWith('`') && t.endsWith('`'))
          return (
            <span key={i} lang="es" className="rounded-md bg-petrol-soft px-1 font-semibold text-petrol-dark">
              <Es>{t.slice(1, -1)}</Es>
            </span>
          );
        return <span key={i}>{t}</span>;
      })}
    </span>
  );
}

/** Farben der Artikel: männlich blau (el, los), weiblich rot (la, las) – als Tokens in index.css. */
const ART_COLOR: Record<Article | PluralArticle, string> = { el: 'text-el', los: 'text-el', la: 'text-la', las: 'text-la' };

/** Wort mit farbigem Artikel (Einzahl el/la oder Mehrzahl los/las). */
export function WordEs({ es, art, className }: { es: string; art?: Article | PluralArticle; className?: string }) {
  return (
    <span lang="es" className={className}>
      {art && <span className={cx('font-semibold', ART_COLOR[art])}>{art} </span>}
      <Es>{es}</Es>
    </span>
  );
}

/** Aussprachehilfe (Lesehilfe in deutschen Buchstaben), nur wenn in den Einstellungen eingeschaltet. */
export function Aussprachehilfe({ text, className }: { text?: string; className?: string }) {
  const on = useProgress((s) => s.settings.aussprachehilfe);
  if (!on || !text) return null;
  // Jedes Wort bleibt zusammen ([tam-BJEN] bricht nicht am Bindestrich um); zwischen Wörtern darf umbrochen werden.
  const words = `[${text}]`.split(' ');
  return (
    <span className={cx('text-muted', className)}>
      Aussprache:{' '}
      <span className="font-semibold text-ink-soft">
        {words.map((w, i) => (
          <span key={i}>
            {i > 0 ? ' ' : null}
            <span className="whitespace-nowrap">{w}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

export function ColorSwatch({ color, size = 'lg' }: { color: string; size?: 'lg' | 'md' | 'sm' }) {
  const s = size === 'lg' ? 'h-20 w-20' : size === 'md' ? 'h-12 w-12' : 'h-8 w-8';
  return <span className={cx('inline-block rounded-2xl border-2 border-black/10 shadow-inner', s)} style={{ background: color }} aria-hidden="true" />;
}

// ---------------- Seitenrahmen ----------------

export function TopBar({ title, back, backLabel = 'Zurück', home = true, right }: { title?: string; back?: string; backLabel?: string; home?: boolean; right?: ReactNode }) {
  return (
    <header className="safe-top sticky top-0 z-20 border-b border-line/70 bg-bg/95 backdrop-blur">
      <div className="mx-auto flex min-h-14 max-w-xl items-center gap-2 px-3">
        {back ? (
          <a href={href(back)} className="flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl px-2 font-semibold text-petrol active:bg-petrol-soft" data-testid="nav-back">
            <Icon name="back" size={22} />
            <span>{backLabel}</span>
          </a>
        ) : (
          <span className="w-2" />
        )}
        <div className="min-w-0 flex-1 truncate text-center text-base font-bold text-ink">{title}</div>
        {right}
        {home ? (
          <a
            href={href(paths.home())}
            className="relative flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl px-2 font-semibold text-petrol active:bg-petrol-soft"
            data-testid="nav-home"
            aria-label="Startseite"
          >
            <Icon name="home" size={22} />
            <span className="compact-label text-sm">Startseite</span>
          </a>
        ) : (
          <span className="w-2" />
        )}
      </div>
    </header>
  );
}

export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return <main className={cx('mx-auto w-full max-w-xl px-4 pb-10 pt-4', className)}>{children}</main>;
}

export function BottomBar({ children }: { children: ReactNode }) {
  return (
    <div className="safe-bottom sticky bottom-0 z-20 border-t border-line/70 bg-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-xl gap-3 px-4 pt-3">{children}</div>
    </div>
  );
}

export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cx('mb-3 mt-7 text-lg font-bold text-ink', className)}>{children}</h2>;
}

export function InfoBox({ tone = 'sky', icon, title, children }: { tone?: 'sky' | 'warn' | 'good' | 'petrol' | 'bad'; icon?: IconName; title?: string; children: ReactNode }) {
  const tones = {
    sky: 'bg-sky-soft border-sky/20 text-ink',
    warn: 'bg-warn-soft border-warn/25 text-ink',
    good: 'bg-good-soft border-good/25 text-ink',
    petrol: 'bg-petrol-soft border-petrol/20 text-ink',
    bad: 'bg-bad-soft border-bad/25 text-ink',
  };
  const iconTone = { sky: 'text-sky', warn: 'text-warn', good: 'text-good', petrol: 'text-petrol', bad: 'text-bad' };
  return (
    <div className={cx('flex gap-3 rounded-2xl border p-4', tones[tone])}>
      {icon && <Icon name={icon} className={cx('mt-0.5 shrink-0', iconTone[tone])} />}
      <div className="min-w-0 flex-1">
        {title && <div className="mb-1 font-bold">{title}</div>}
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

// ---------------- Dialog ----------------

export function Dialog({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel = 'Abbrechen',
  onConfirm,
  onCancel,
  danger,
}: {
  open: boolean;
  title: string;
  children?: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-3 sm:items-center" role="dialog" aria-modal="true" aria-label={title}>
      <div ref={ref} tabIndex={-1} className="rise safe-bottom w-full max-w-md rounded-3xl bg-surface p-5 shadow-lift outline-none">
        <h2 className="mb-2 text-xl font-bold">{title}</h2>
        {children && <div className="mb-5 leading-relaxed text-ink-soft">{children}</div>}
        <div className="flex flex-col gap-3">
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} testId="dialog-confirm">
            {confirmLabel}
          </Button>
          <Button variant="secondary" onClick={onCancel} testId="dialog-cancel">
            {cancelLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function Sheet({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="rise safe-bottom max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-bg p-5 shadow-lift" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{title}</h2>
          <button type="button" onClick={onClose} className="flex min-h-11 items-center gap-1 rounded-xl px-3 font-semibold text-petrol active:bg-petrol-soft" data-testid="sheet-close">
            <Icon name="close" size={20} />
            Schließen
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function goHome() {
  navigate(paths.home());
}

export function formatDate(ts: number): string {
  try {
    return new Date(ts).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return new Date(ts).toISOString().slice(0, 10);
  }
}

export function percent(c: number, t: number): number {
  return t ? Math.round((c / t) * 100) : 0;
}
