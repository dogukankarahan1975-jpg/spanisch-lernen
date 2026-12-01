// Erklärtabelle für Lektionen.
// Auf dem iPhone ist wenig Platz, und die Schrift kann in den Einstellungen sehr groß sein.
// Darum: Passt eine Tabelle nicht in die Breite, werden ihre Zeilen als Karten untereinander gezeigt
// (nie abgeschnitten, kein seitliches Wischen nötig). Satzbau-Tabellen (`layout: 'slots'`) erscheinen
// als Satz aus beschrifteten Bausteinen.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ExplainTable as TableData } from '../content/types';
import { splitRoles, type Role } from '../engine/text';
import { cx, Es } from '../ui/kit';

export function ExplainTable({ table }: { table: TableData }) {
  return table.layout === 'slots' ? <SlotTable table={table} /> : <FitTable table={table} />;
}

function Cell({ table, row, col }: { table: TableData; row: string[]; col: number }) {
  const text = row[col] ?? '';
  return table.esCols?.includes(col) ? <Es>{text}</Es> : <>{text}</>;
}

function FitTable({ table }: { table: TableData }) {
  const outer = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [stacked, setStacked] = useState(false);
  /** Breite, die die Tabelle zuletzt gebraucht hat. */
  const need = useRef(0);
  const wide = table.head.length >= 3;

  // Vor dem Zeichnen messen: läuft die Tabelle über, auf Karten umschalten.
  useLayoutEffect(() => {
    const el = box.current;
    if (stacked || !el) return;
    if (el.scrollWidth > el.clientWidth + 1) {
      need.current = el.scrollWidth;
      setStacked(true);
    }
  }, [stacked, table]);

  // Ändert sich die Breite (Drehen des Telefons), neu entscheiden.
  useEffect(() => {
    const el = outer.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (stacked) {
        if (el.clientWidth >= need.current) setStacked(false);
      } else {
        const b = box.current;
        if (b && b.scrollWidth > b.clientWidth + 1) {
          need.current = b.scrollWidth;
          setStacked(true);
        }
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [stacked]);

  return (
    <div ref={outer} data-testid="explain-table" data-layout={stacked ? 'cards' : 'table'}>
      {stacked ? (
        <div className="flex flex-col gap-2">
          {table.rows.map((r, i) => (
            <div key={i} className="rounded-2xl border border-line bg-surface px-4 py-3 shadow-card">
              <div className={cx('text-lg', table.esCols?.includes(0) ? 'font-semibold' : 'font-bold')}>
                <Cell table={table} row={r} col={0} />
              </div>
              <dl className="mt-1 flex flex-col gap-1">
                {r.slice(1).map((_, k) => {
                  const j = k + 1;
                  return (
                    <div key={j} className="flex flex-wrap items-baseline gap-x-2">
                      {table.head[j] && (
                        <dt className="text-sm text-muted">
                          {table.head[j]}
                          {/[?:]$/.test(table.head[j]) ? '' : ':'}
                        </dt>
                      )}
                      <dd className={cx('text-lg', table.esCols?.includes(j) && 'font-semibold')}>
                        <Cell table={table} row={r} col={j} />
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          ))}
        </div>
      ) : (
        <div ref={box} className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-card">
          <table className="fit-table w-full text-left text-lg">
            <thead className="bg-sand text-sm text-muted">
              <tr>
                {table.head.map((h, i) => (
                  <th key={i} className={cx('py-2 font-bold', wide ? 'px-2.5' : 'px-3')}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r, i) => (
                <tr key={i} className="border-t border-line">
                  {r.map((_, j) => (
                    <td key={j} className={cx('py-2', wide ? 'px-2.5' : 'px-3', table.esCols?.includes(j) && 'font-semibold')}>
                      <Cell table={table} row={r} col={j} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/** Farbrolle eines Bausteins, der ganz in einer Rolle steht („[s:Ich]“, auch mit Satzzeichen danach). */
function slotRole(c: string): { role: Role; text: string } | undefined {
  const parts = splitRoles(c);
  const marked = parts.filter((p) => p.role);
  if (marked.length !== 1) return undefined;
  const rest = parts.filter((p) => !p.role).map((p) => p.text).join('');
  return /^[\s.,!?;:…]*$/.test(rest) ? { role: marked[0].role!, text: parts.map((p) => p.text).join('') } : undefined;
}

/**
 * Jede Zeile ist ein Satz; jede Spalte ein beschrifteter Baustein. `hl` hebt Spalten hervor (z. B. die Verben).
 * Hat ein Baustein eine Farbrolle (Grammatik erklärt), bekommt der ganze Baustein diese Farbe.
 */
function SlotTable({ table }: { table: TableData }) {
  return (
    <div className="flex flex-col gap-2" data-testid="explain-table" data-layout="slots">
      {table.rows.map((r, i) => (
        <div key={i} className="rounded-2xl border border-line bg-surface px-3 py-3 shadow-card">
          <div className="flex flex-wrap items-start gap-x-1.5 gap-y-2">
            {r.map((c, j) => {
              const de = table.esCols?.includes(j);
              const hl = table.hl?.includes(j);
              const rr = de ? slotRole(c) : undefined;
              return (
                <div key={j} className="flex flex-col items-center">
                  <span
                    className={cx(
                      'rounded-xl px-2.5 py-1 text-lg font-semibold',
                      rr ? `role-${rr.role} font-bold` : hl ? 'bg-petrol text-white' : 'bg-sand text-ink',
                      rr && hl && 'ring-2 ring-current',
                    )}
                  >
                    {de ? <Es>{rr ? rr.text : c}</Es> : c}
                  </span>
                  <span className="mt-1 text-xs font-semibold text-muted">{table.head[j]}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
