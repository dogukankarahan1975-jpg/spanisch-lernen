// Inhaltsprüfung für den Theoriebereich „Grammatik erklärt“.
import { describe, expect, it } from 'vitest';
import { entryById, readyLessons } from '../src/content';
import { sortTopics, THEORY_CATS, THEORY_LEVELS, THEORY_PATH } from '../src/content/theory';
import { TOPICS } from '../src/content/theory/topics';
import type { TheoryTopic } from '../src/content/theory/types';
import { stripMarks, wordTokens } from '../src/engine/text';
import { NAMES } from './names';

const LEVELS = ['Einstieg', 'A1', 'A2', 'B1', 'B1+', 'B2'];

/** Bekannte spanische Wörter am Ende einer Stufe (alles, was bis dahin eingeführt wurde). */
const knownAtEnd = new Map<string, Set<string>>();
{
  const known = new Set<string>(NAMES);
  let li = 0;
  for (const l of readyLessons) {
    const code = entryById.get(l.id)!.level.code;
    while (LEVELS[li] !== code) knownAtEnd.set(LEVELS[li], new Set(known)), li++;
    const lvl = entryById.get(l.id)!.levelIndex;
    for (const w of l.words) {
      wordTokens(w.de).forEach((t) => known.add(t));
      if (w.art) known.add(w.art);
      w.forms?.forEach((f) => wordTokens(f).forEach((t) => known.add(t)));
      if (lvl >= 1 && w.pl && w.pl !== '-') wordTokens(w.pl).forEach((t) => known.add(t));
    }
    l.known?.forEach((f) => wordTokens(f).forEach((t) => known.add(t)));
  }
  for (; li < LEVELS.length; li++) knownAtEnd.set(LEVELS[li], new Set(known));
}

/** Erklärtexte einer Seite (Deutsch, mit Ort). */
function explainTexts(t: TheoryTopic): { where: string; text: string }[] {
  const out = [
    { where: 'short', text: t.short },
    ...t.key.map((k, i) => ({ where: `key${i}`, text: k })),
    ...(t.confuse ?? []).map((c, i) => ({ where: `confuse${i}`, text: c.why })),
  ];
  t.sections.forEach((s, si) => {
    out.push({ where: `s${si}.title`, text: s.title });
    s.blocks.forEach((b, bi) => {
      const w = `s${si}.b${bi}`;
      if (b.t === 'p' || b.t === 'box') out.push({ where: w, text: b.text });
      if (b.t === 'box' && b.title) out.push({ where: `${w}.title`, text: b.title });
      if (b.t === 'steps' || b.t === 'list') b.items.forEach((x, i) => out.push({ where: `${w}.${i}`, text: x }));
      if (b.t === 'ex') b.items.forEach((x, i) => x.note && out.push({ where: `${w}.${i}.note`, text: x.note }));
      if (b.t === 'cmp')
        b.cols.forEach((c, i) => {
          out.push({ where: `${w}.${i}.title`, text: c.title });
          if (c.text) out.push({ where: `${w}.${i}.text`, text: c.text });
          c.ex?.forEach((x, j) => x.note && out.push({ where: `${w}.${i}.${j}.note`, text: x.note }));
        });
      if (b.t === 'wrong') b.items.forEach((x, i) => out.push({ where: `${w}.${i}.why`, text: x.why }));
      if (b.t === 'table') b.table.head.forEach((h, i) => out.push({ where: `${w}.head${i}`, text: h }));
    });
  });
  return out;
}

/** Spanische Texte einer Seite (Beispiele, spanische Tabellenspalten, `…` in Erklärtexten). `check`: Wörter prüfen. */
function spanishTexts(t: TheoryTopic): { where: string; text: string; check: boolean; inline?: boolean }[] {
  const out: { where: string; text: string; check: boolean; inline?: boolean }[] = [];
  // Spanische Wörter in Erklärtexten (`…`) sind oft Verweise auf andere Themen: Sie müssen im Kurs vorkommen,
  // dürfen aber aus einer späteren Stufe stammen.
  // Wortteile wie `-ar`, `-mente` oder `ha·bla·mos` sind keine Wörter und werden nicht geprüft.
  const words = (s: string) =>
    s
      .split(/[\s,]+/)
      .filter((x) => !/^-|-$|·/.test(x))
      .join(' ');
  for (const { where, text } of explainTexts(t)) for (const m of text.matchAll(/`([^`]+)`/g)) out.push({ where, text: words(m[1]), check: true, inline: true });
  t.sections.forEach((s, si) =>
    s.blocks.forEach((b, bi) => {
      const w = `s${si}.b${bi}`;
      if (b.t === 'ex') b.items.forEach((x, i) => out.push({ where: `${w}.${i}`, text: x.de, check: true }));
      if (b.t === 'cmp') b.cols.forEach((c, i) => c.ex?.forEach((x, j) => out.push({ where: `${w}.${i}.${j}`, text: x.de, check: true })));
      if (b.t === 'wrong')
        b.items.forEach((x, i) => {
          out.push({ where: `${w}.${i}.good`, text: x.good, check: true });
          // Absichtlich falsche Sätze: nur Markierungen prüfen, nicht die Wörter.
          out.push({ where: `${w}.${i}.bad`, text: x.bad, check: false });
        });
      if (b.t === 'table')
        b.table.rows.forEach((r, ri) => r.forEach((c, ci) => b.table.deCols?.includes(ci) && out.push({ where: `${w}.r${ri}c${ci}`, text: c, check: true })));
    }),
  );
  return out;
}

const exampleCount = (t: TheoryTopic) =>
  t.sections.flatMap((s) => s.blocks).reduce((n, b) => n + (b.t === 'ex' ? b.items.length : b.t === 'cmp' ? b.cols.reduce((m, c) => m + (c.ex?.length ?? 0), 0) : b.t === 'wrong' ? b.items.length : 0), 0);

describe('Grammatik erklärt: Aufbau', () => {
  it('hat Themen in jeder Gruppe', () => {
    expect(TOPICS.length).toBeGreaterThan(0);
    for (const c of THEORY_CATS) expect(TOPICS.some((t) => t.cat === c.id), c.id).toBe(true);
  });

  it('hat eindeutige IDs und gültige Gruppen, Stufen, Verweise und Lektionen', () => {
    const ids = TOPICS.map((t) => t.id);
    expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
    const bad: string[] = [];
    for (const t of TOPICS) {
      if (!THEORY_CATS.some((c) => c.id === t.cat)) bad.push(`${t.id}: Gruppe ${t.cat}`);
      if (!LEVELS.includes(t.level)) bad.push(`${t.id}: Stufe ${t.level}`);
      for (const c of t.confuse ?? []) if (!ids.includes(c.id) || c.id === t.id) bad.push(`${t.id}: Verweis ${c.id}`);
      for (const l of t.lessons ?? []) if (!entryById.has(l)) bad.push(`${t.id}: Lektion ${l}`);
    }
    expect(bad).toEqual([]);
  });
});

describe('Grammatik erklärt: Reihenfolgen', () => {
  it('empfohlene Reihenfolge: jedes Thema genau einmal', () => {
    const ids = TOPICS.map((t) => t.id).sort();
    expect([...THEORY_PATH].sort()).toEqual(ids);
  });

  it('empfohlene Reihenfolge: die Stufen werden nie wieder leichter', () => {
    const level = (id: string) => THEORY_LEVELS.indexOf(TOPICS.find((t) => t.id === id)!.level);
    const back = THEORY_PATH.filter((id, i) => i > 0 && level(id) < level(THEORY_PATH[i - 1]));
    expect(back).toEqual([]);
  });

  it('empfohlene Reihenfolge: Grundlagen kommen vor dem, was auf ihnen aufbaut', () => {
    const before = (a: string, b: string) => expect(THEORY_PATH.indexOf(a), `${a} vor ${b}`).toBeLessThan(THEORY_PATH.indexOf(b));
    // Leseregeln zuerst (systematische Leseregeln früh: National Reading Panel 2000; Ehri u. a. 2001).
    before('aussprache', 'soy-eres');
  });

  it('sortiert nach Reihenfolge, Stufe und Gruppe', () => {
    expect(sortTopics(TOPICS, 'onerilen').map((t) => t.id)).toEqual(THEORY_PATH);
    const byLevel = sortTopics(TOPICS, 'zorluk').map((t) => THEORY_LEVELS.indexOf(t.level));
    expect(byLevel).toEqual([...byLevel].sort((a, b) => a - b));
    const byCat = sortTopics(TOPICS, 'grup').map((t) => THEORY_CATS.findIndex((c) => c.id === t.cat));
    expect(byCat).toEqual([...byCat].sort((a, b) => a - b));
    for (const s of ['onerilen', 'zorluk', 'grup'] as const) expect(sortTopics(TOPICS, s)).toHaveLength(TOPICS.length);
  });
});

describe.each(TOPICS.map((t) => [t.id, t] as const))('Grammatik erklärt: %s', (_id, t) => {
  it('ist ausführlich: Kurzfassung, mehrere Abschnitte, viele Beispiele', () => {
    expect(t.key.length).toBeGreaterThanOrEqual(2);
    expect(t.sections.length).toBeGreaterThanOrEqual(4);
    expect(exampleCount(t)).toBeGreaterThanOrEqual(8);
    for (const s of t.sections) expect(s.blocks.length, s.title).toBeGreaterThan(0);
  });

  it('hat saubere Markierungen', () => {
    const bad: string[] = [];
    for (const { where, text } of explainTexts(t)) {
      if ((text.match(/`/g) ?? []).length % 2) bad.push(`${where}: \` ungerade`);
      if ((text.match(/\*\*/g) ?? []).length % 2) bad.push(`${where}: ** ungerade`);
    }
    for (const { where, text } of spanishTexts(t)) {
      const rest = stripMarks(text);
      if (/[[\]{}]/.test(rest)) bad.push(`${where}: ${text}`);
    }
    expect(bad).toEqual([]);
  });

  it('benutzt in spanischen Beispielen nur Wörter, die bis zu dieser Stufe eingeführt sind', () => {
    const known = knownAtEnd.get(t.level)!;
    const all = knownAtEnd.get('B2')!;
    const extra = new Set((t.known ?? []).flatMap((k) => wordTokens(k)));
    const unknown = new Set<string>();
    for (const { where, text, check, inline } of spanishTexts(t)) {
      if (!check) continue;
      for (const tok of wordTokens(text)) if (!(inline ? all : known).has(tok) && !extra.has(tok)) unknown.add(`${tok} @${where}`);
    }
    expect([...unknown]).toEqual([]);
  });
});
