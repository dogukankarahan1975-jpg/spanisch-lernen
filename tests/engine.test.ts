// Tests der Lern-Engine: Wiederholungssystem, Generatoren, Lektionsablauf, Wiederholungen/Tests, Speicher, Sicherung.
import { beforeEach, describe, expect, it } from 'vitest';
import { dayStartPlus, isWeak, recordResult, statusOf, type ItemStat } from '../src/engine/srs';
import { compareTyped, foldText, meaningsOverlap, normSentence, orderTiles, wordTokens } from '../src/engine/text';
import { articleWhy, distractors, genArticle, genDeToEs, genEsToDe, genMatch, type GenCtx } from '../src/engine/generate';
import { makeRng } from '../src/engine/rng';
import { buildLessonPlan, PASS_RATIO } from '../src/engine/lessonPlan';
import { buildReview, buildTest, studiedLessons, type ProgressView } from '../src/engine/sessions';
import { lessonById, readyIndex, readyLessons, wordById, wordsUpTo } from '../src/content';
import type { Exercise, Word } from '../src/content/types';
import { defaultData, readSettings, useProgress } from '../src/store/progress';
import { makeBackup, parseBackup } from '../src/store/backup';
import type { LessonProgress } from '../src/store/types';

const DAY = 86_400_000;
const T0 = new Date(2026, 0, 5, 10, 0, 0).getTime(); // Montag, 10 Uhr

describe('Wiederholungssystem (SRS)', () => {
  it('neues Element hat Status "Neu"', () => {
    expect(statusOf(undefined, T0)).toBe('new');
  });

  it('eine richtige Antwort macht ein Element NICHT zu "gelernt"', () => {
    const s = recordResult(undefined, true, T0);
    expect(s.box).toBe(1);
    expect(statusOf(s, T0)).toBe('learning');
    // mehrere richtige Antworten am selben Tag zählen nur einmal
    const s2 = recordResult(recordResult(s, true, T0 + 1000), true, T0 + 2000);
    expect(s2.box).toBe(1);
  });

  it('erst nach zeitlich getrennten richtigen Antworten: Gelernt und Gefestigt', () => {
    let s: ItemStat | undefined;
    s = recordResult(s, true, T0); // Kasten 1, fällig morgen
    expect(statusOf(s, T0 + DAY + 1)).toBe('review');
    s = recordResult(s, true, T0 + DAY); // Kasten 2
    expect(s.box).toBe(2);
    s = recordResult(s, true, T0 + 4 * DAY); // Kasten 3
    expect(s.box).toBe(3);
    expect(statusOf(s, T0 + 4 * DAY)).toBe('learned');
    s = recordResult(s, true, T0 + 11 * DAY); // Kasten 4
    s = recordResult(s, true, T0 + 25 * DAY); // Kasten 5
    expect(s.box).toBe(5);
    expect(statusOf(s, T0 + 25 * DAY)).toBe('mastered');
  });

  it('nicht fällige richtige Antworten befördern nicht', () => {
    let s = recordResult(undefined, true, T0);
    s = recordResult(s, true, T0 + DAY); // Kasten 2, fällig in 3 Tagen
    const before = s.box;
    s = recordResult(s, true, T0 + 2 * DAY); // zu früh
    expect(s.box).toBe(before);
  });

  it('Fehler: Kasten sinkt, sofort "Wiederholen", Korrektur am selben Tag befördert nicht', () => {
    let s: ItemStat | undefined;
    s = recordResult(s, true, T0);
    s = recordResult(s, true, T0 + DAY);
    s = recordResult(s, true, T0 + 4 * DAY);
    expect(s.box).toBe(3);
    s = recordResult(s, false, T0 + 11 * DAY);
    expect(s.box).toBe(1);
    expect(statusOf(s, T0 + 11 * DAY)).toBe('review');
    expect(isWeak(s)).toBe(true);
    s = recordResult(s, true, T0 + 11 * DAY + 60_000);
    expect(s.box).toBe(1);
    expect(s.due).toBe(dayStartPlus(T0 + 11 * DAY, 1));
    expect(statusOf(s, T0 + 11 * DAY + 120_000)).toBe('learning');
    s = recordResult(s, true, T0 + 12 * DAY);
    expect(s.box).toBe(2);
    expect(isWeak(s)).toBe(false);
  });
});

describe('Text-Hilfen', () => {
  it('zerlegt spanische Texte in Wörter – mit ¿ ¡ und ñ', () => {
    expect(wordTokens('Yo {no} soy de Madrid.')).toEqual(['yo', 'no', 'soy', 'de', 'madrid']);
    expect(wordTokens('¿Cómo estás? – ¡Muy bien, gracias!')).toEqual(['cómo', 'estás', 'muy', 'bien', 'gracias']);
    expect(wordTokens('Tengo ___ años.')).toEqual(['tengo', 'años']);
    expect(wordTokens('[s:Yo] [v:hablo] español.')).toEqual(['yo', 'hablo', 'español']);
  });

  it('Satzbausteine: ¿…? und ¡…! gehören außen an den Satz', () => {
    expect(orderTiles('Sí, gracias.')).toEqual({ tiles: ['Sí,', 'gracias'], start: '', end: '.' });
    expect(orderTiles('¿Cómo te llamas?')).toEqual({ tiles: ['Cómo', 'te', 'llamas'], start: '¿', end: '?' });
    expect(orderTiles('¡Hasta {mañana}!')).toEqual({ tiles: ['Hasta', 'mañana'], start: '¡', end: '!' });
    expect(normSentence('¿ Cómo  te llamas ?')).toBe('¿Cómo te llamas?');
    expect(normSentence('Soy  de Berlín .')).toBe('Soy de Berlín.');
  });

  it('getippte Antworten: Groß/Klein egal, fehlende Akzente richtig mit Hinweis, ñ ≠ n, ¿ ¡ freiwillig', () => {
    expect(compareTyped('está', 'está')).toBe('exact');
    expect(compareTyped('Está', 'está')).toBe('case');
    expect(compareTyped('esta', 'está')).toBe('accent');
    expect(compareTyped('Cancion', 'canción')).toBe('accent');
    expect(compareTyped('pinguino', 'pingüino')).toBe('accent');
    expect(compareTyped('ano', 'año')).toBe('wrong');
    expect(compareTyped('Espana', 'España')).toBe('wrong');
    expect(compareTyped('año', 'año')).toBe('exact');
    expect(compareTyped('an\u0303o', 'año')).toBe('exact'); // n + Tilde als zwei Zeichen
    expect(compareTyped('Cómo te llamas', '¿Cómo te llamas?')).toBe('exact');
    expect(compareTyped('¡Hola!', 'hola')).toBe('case');
    expect(compareTyped('  me   llamo  Ana ', 'Me llamo Ana.')).toBe('case');
    expect(compareTyped('perro', 'pero')).toBe('wrong');
  });

  it('Suche: Akzente, ñ, Umlaute und ß werden angeglichen', () => {
    expect(foldText('Canción')).toBe(foldText('cancion'));
    expect(foldText('AÑO')).toBe('ano');
    expect(foldText('Straße')).toBe('strasse');
    expect(foldText('Übung')).toBe('ubung');
    expect(foldText('`ser` oder **estar**')).toBe('ser oder estar');
  });

  it('erkennt sich überschneidende deutsche Bedeutungen', () => {
    expect(meaningsOverlap('danke / vielen Dank', 'danke schön')).toBe(true);
    expect(meaningsOverlap('Tag', 'Feiertag')).toBe(false);
    expect(meaningsOverlap('guten Morgen / guten Tag (vormittags)', 'guten Tag')).toBe(true);
    expect(meaningsOverlap('Tisch', 'Stuhl')).toBe(false);
    expect(meaningsOverlap('Mädchen (Kind)', 'Mädchen / junge Frau')).toBe(true);
  });
});

describe('Generatoren', () => {
  const ctxFor = (lessonId: string, seed = 1): GenCtx => ({ pool: wordsUpTo(lessonId), options: 3, rng: makeRng(seed), prefix: 't' });

  it('Ablenker: keine Synonyme, keine überschneidenden Bedeutungen', () => {
    // buenos días / buenas tardes teilen „guten Tag“, soy / yo teilen „ich“: nie Ablenker füreinander.
    const tardes = wordById.get('buenas-tardes')!;
    const soy = wordById.get('soy')!;
    for (let seed = 1; seed < 30; seed++) {
      expect(distractors(tardes, ctxFor('e-gruesse', seed), 2).map((x) => x.id)).not.toContain('buenos-dias');
      expect(distractors(soy, ctxFor('e-soy', seed), 5).map((x) => x.id)).not.toContain('yo');
    }
  });

  it('Ablenker stammen nur aus bereits bekannten Wörtern', () => {
    const w = wordById.get('hola')!;
    const ctx = ctxFor('e-wort');
    const allowed = new Set(wordsUpTo('e-wort').map((x) => x.id));
    expect(allowed.size).toBe(6);
    for (const x of distractors(w, ctx, 5)) expect(allowed.has(x.id)).toBe(true);
  });

  it('erzeugt gültige Auswahlaufgaben', () => {
    const w = wordById.get('gracias')!;
    const e = genEsToDe(w, ctxFor('e-wort'))!;
    expect(e.q).toBe('Was bedeutet dieses Wort?');
    expect(e.es).toBe('gracias');
    expect(e.opts[e.a].de).toBe('danke');
    expect(new Set(e.opts.map((o) => o.de)).size).toBe(e.opts.length);
    const back = genDeToEs(w, ctxFor('e-wort'))!;
    expect(back.q).toBe('Wie heißt das auf Spanisch?');
    expect(back.opts[back.a].es).toBe('gracias');
    const m = genMatch(['hola', 'adios', 'si', 'gracias'].map((id) => wordById.get(id)!), ctxFor('e-wort'));
    expect(m?.pairs.length).toBe(4);
    // Wörter mit überschneidender Bedeutung (buenos días / buenas tardes) kommen nie zusammen in eine Zuordnung.
    const m2 = genMatch(['hola', 'adios', 'buenos-dias', 'buenas-tardes'].map((id) => wordById.get(id)!), ctxFor('e-gruesse'));
    expect(m2?.pairs.length).toBe(3);
  });

  describe('Artikel-Übung: el oder la', () => {
    const word = (id: string): Word => wordById.get(id)!;

    it('hat genau zwei Optionen in fester Reihenfolge', () => {
      const a = genArticle(word('mesa'), ctxFor('e-nomen'))!;
      expect(a.opts).toEqual([{ es: 'el' }, { es: 'la' }]);
      expect(a.fixed).toBe(true);
      expect(a.opts[a.a].es).toBe('la');
      expect(a.es).toBe('___ mesa');
      expect(a.trans).toBe('la mesa = Tisch');
      expect(genArticle(word('libro'), ctxFor('e-nomen'))!.a).toBe(0);
      expect(genArticle(word('hablar'), ctxFor('e-verben'))).toBeNull();
    });

    it('erklärt Regel und Ausnahmen', () => {
      expect(articleWhy(word('mesa'))).toMatch(/-a sind meistens weiblich/);
      expect(articleWhy(word('libro'))).toMatch(/-o sind meistens männlich/);
      expect(articleWhy(word('dia'))).toMatch(/männlich, obwohl es auf -a endet/);
      expect(articleWhy(word('mano'))).toMatch(/weiblich, obwohl es auf -o endet/);
      const agua = articleWhy(word('agua'));
      expect(agua).toMatch(/weiblich/);
      expect(agua).toContain('`las aguas`');
    });

    it('wird nur geübt, wenn die Lektion Artikel übt – dann aber mit allen Ausnahmen', () => {
      const articles = (id: string) =>
        buildLessonPlan(lessonById.get(id)!, 5)
          .steps.flatMap((s) => (s.t === 'block' ? s.ex : []))
          .filter((e) => e.id.includes(':ar:'))
          .map((e) => e.tests[0]);
      // Vor der Artikel-Lektion: keine Artikel-Übung, auch nicht für die Ausnahme el agua.
      expect(articles('e-essen')).toEqual([]);
      expect(articles('e-bekannt')).toEqual([]);
      // In der Artikel-Lektion: die Nomen und die Ausnahmen el día und la mano.
      const nomen = articles('e-nomen');
      expect(nomen).toEqual(expect.arrayContaining(['w:coche', 'w:dia', 'w:mano']));
    });
  });
});

describe('Lektionsablauf', () => {
  it('ist für denselben Startwert identisch (Fortsetzen nach dem Schließen)', () => {
    const l = lessonById.get('e-soy')!;
    const a = buildLessonPlan(l, 1234);
    const b = buildLessonPlan(l, 1234);
    const ids = (p: typeof a) => p.steps.flatMap((s) => (s.t === 'block' ? s.ex.map((e) => e.id) : [s.t]));
    expect(ids(a)).toEqual(ids(b));
  });

  it('hat alle Abschnitte in der richtigen Reihenfolge', () => {
    const l = lessonById.get('e-soy')!;
    const p = buildLessonPlan(l, 7);
    expect(p.steps[0].t).toBe('intro');
    expect(p.steps[p.wordsStart].t).toBe('word');
    expect(p.steps[p.explainStart].t).toBe('explain');
    const review = p.steps[p.reviewStep];
    const final = p.steps[p.finalStep];
    expect(review.t === 'block' && review.phase).toBe('review');
    expect(final.t === 'block' && final.phase).toBe('final');
    expect(p.steps[p.summaryStep].t).toBe('summary');
    expect(p.summaryStep).toBe(p.steps.length - 1);
  });

  it('Bestehensgrenze ist angemessen (75 %)', () => {
    expect(PASS_RATIO).toBe(0.75);
  });

  // Ein Test pro Lektion: Alle Lektionen in einem einzigen Test überschritten auf dem
  // langsameren GitHub-Rechner das Zeitlimit von 5 s (seit B1 sind es über 140 Lektionen).
  describe('jede Lektion hat 15–60 Übungen', () => {
    for (const l of readyLessons) {
      it(l.id, () => {
        const p = buildLessonPlan(l, 99);
        const n = p.steps.reduce((sum, s) => sum + (s.t === 'block' ? s.ex.length : 0), 0);
        expect(n, l.id).toBeGreaterThanOrEqual(15);
        expect(n, l.id).toBeLessThanOrEqual(60);
      });
    }
  });
});

function progressWithStudied(ids: string[]): ProgressView {
  const lessons: Record<string, LessonProgress> = {};
  for (const id of ids) lessons[id] = { status: 'completed', run: null, reachedPractice: true, timesCompleted: 1, updatedAt: T0 };
  return { lessons, items: {}, mistakes: [] };
}

function lessonOf(e: Exercise): string {
  return e.lessonId ?? '?';
}

describe('Wiederholung und Tests: nur behandelte Inhalte', () => {
  // Nur die ersten zwei Lektionen sind bearbeitet; alle anderen dürfen nirgends auftauchen.
  const studiedIds = readyLessons.slice(0, 2).map((l) => l.id);
  const p = progressWithStudied(studiedIds);
  const allowedLessons = new Set(studiedIds);
  const allowedWords = new Set(readyLessons.slice(0, 2).flatMap((l) => l.words.map((w) => w.id)));

  it('ohne bearbeitete Lektion gibt es keine Wiederholung und keinen Test', () => {
    const empty = progressWithStudied([]);
    expect('empty' in buildReview('due', undefined, empty, T0, 1)).toBe(true);
    expect('empty' in buildTest('all', undefined, empty, T0, 1)).toBe(true);
  });

  for (const mode of ['due', 'words', 'random'] as const) {
    it(`Wiederholung "${mode}" nutzt nur bearbeitete Lektionen`, () => {
      for (let seed = 1; seed <= 5; seed++) {
        const r = buildReview(mode, undefined, p, T0, seed);
        expect('ex' in r).toBe(true);
        if (!('ex' in r)) continue;
        expect(r.ex.length).toBeGreaterThan(3);
        for (const e of r.ex) {
          expect(allowedLessons.has(lessonOf(e)), `${e.id}`).toBe(true);
          for (const t of e.tests) if (t.startsWith('w:')) expect(allowedWords.has(t.slice(2))).toBe(true);
          if (e.kind === 'choice' && e.gen) {
            // Auch Ablenker nur aus bearbeiteten Lektionen
            for (const o of e.opts) {
              if (!o.de) continue;
              const match = readyLessons.flatMap((l) => l.words).find((w) => w.de === o.de);
              if (match) expect(allowedWords.has(match.id), `Ablenker ${o.de}`).toBe(true);
            }
          }
        }
      }
    });
  }

  for (const type of ['all', 'vocab', 'random'] as const) {
    it(`Test "${type}" nutzt nur bearbeitete Lektionen und ist abwechslungsreich`, () => {
      const seen = new Set<string>();
      for (let seed = 1; seed <= 5; seed++) {
        const r = buildTest(type, undefined, p, T0, seed, 10);
        expect('ex' in r).toBe(true);
        if (!('ex' in r)) continue;
        expect(r.ex.length).toBe(10);
        expect(new Set(r.ex.map((e) => e.id)).size).toBe(10);
        for (const e of r.ex) {
          expect(allowedLessons.has(lessonOf(e))).toBe(true);
          seen.add(e.id);
        }
      }
      // verschiedene Durchläufe → nicht immer dieselben Fragen
      expect(seen.size).toBeGreaterThan(12);
    });
  }

  it('Kapiteltest für ein nicht bearbeitetes Kapitel ist leer', () => {
    expect('empty' in buildTest('chapter', 'e2', p, T0, 3)).toBe(true);
  });

  it('Grammatik-Test braucht bearbeitete Grammatik-Lektionen', () => {
    expect('empty' in buildTest('grammar', undefined, p, T0, 3)).toBe(true);
    const upTo = readyLessons.slice(0, (readyIndex.get('e-soy') ?? 0) + 1).map((l) => l.id);
    const r = buildTest('grammar', undefined, progressWithStudied(upTo), T0, 3, 10);
    expect('ex' in r).toBe(true);
  });

  it('studiedLessons erkennt begonnene Lektionen erst nach Erreichen der Übungen', () => {
    const lp: LessonProgress = { status: 'started', run: null, reachedPractice: false, timesCompleted: 0, updatedAt: T0 };
    expect(studiedLessons({ lessons: { 'e-wort': lp } }).length).toBe(0);
    expect(studiedLessons({ lessons: { 'e-wort': { ...lp, reachedPractice: true } } }).length).toBe(1);
  });
});

describe('Speicher (Store)', () => {
  beforeEach(() => {
    useProgress.getState().resetAll();
  });

  it('Lektion: falsche Antwort wird einmal wiederholt, Abschlusskontrolle wertet erste Versuche', () => {
    const s = useProgress.getState;
    const l = lessonById.get('e-wort')!;
    s().openLesson(l.id);
    const run = s().lessons[l.id].run!;
    const plan = buildLessonPlan(l, run.seed, run.finalAttempt);
    const block = plan.steps[plan.firstBlock];
    if (block.t !== 'block') throw new Error('kein Block');
    s().goToStep(l.id, plan.firstBlock);
    s().initBlock(l.id, plan.firstBlock, block.ex.map((e) => e.id));
    expect(s().lessons[l.id].reachedPractice).toBe(true);
    const first = block.ex[0];
    s().answerLesson(l.id, first, false, 'practice');
    let b = s().lessons[l.id].run!.block!;
    expect(b.queue[b.queue.length - 1]).toBe(first.id); // hinten wieder eingereiht
    s().answerLesson(l.id, first, false, 'practice');
    b = s().lessons[l.id].run!.block!;
    // Die Wiederholung wurde beantwortet (wieder falsch) – sie wird nicht ein drittes Mal eingereiht.
    expect(b.queue.filter((x) => x === first.id).length).toBe(0);
    expect(b.retried).toEqual([first.id]);
    expect(s().mistakes.length).toBe(1);

    // Abschlusskontrolle: 6 von 8 richtig → bestanden
    const final = plan.steps[plan.finalStep];
    if (final.t !== 'block') throw new Error('kein Block');
    s().goToStep(l.id, plan.finalStep);
    s().initBlock(l.id, plan.finalStep, final.ex.map((e) => e.id));
    final.ex.forEach((e, i) => s().answerLesson(l.id, e, i >= 2, 'final'));
    expect(s().lessons[l.id].run!.block!.queue.length).toBe(0); // in der Kontrolle keine Wiederholung
    const res = s().finishFinal(l.id)!;
    expect(res.total).toBe(final.ex.length);
    expect(res.passed).toBe(res.correct / res.total >= PASS_RATIO);
    expect(s().lessons[l.id].status).toBe(res.passed ? 'completed' : 'started');
  });

  it('Abschlusskontrolle nicht bestanden → Lektion bleibt offen, neuer Versuch möglich', () => {
    const s = useProgress.getState;
    const l = lessonById.get('e-soy')!;
    s().openLesson(l.id);
    const run = s().lessons[l.id].run!;
    const plan = buildLessonPlan(l, run.seed, run.finalAttempt);
    const final = plan.steps[plan.finalStep];
    if (final.t !== 'block') throw new Error('kein Block');
    s().goToStep(l.id, plan.finalStep);
    s().initBlock(l.id, plan.finalStep, final.ex.map((e) => e.id));
    final.ex.forEach((e) => s().answerLesson(l.id, e, false, 'final'));
    const res = s().finishFinal(l.id)!;
    expect(res.passed).toBe(false);
    expect(s().lessons[l.id].status).toBe('started');
    s().retryFinal(l.id, plan.finalStep);
    expect(s().lessons[l.id].run!.finalAttempt).toBe(1);
    expect(s().lessons[l.id].run!.block).toBeNull();
  });

  it('Test-Sitzung ergibt ein Ergebnis mit Auswertung je Lektion', () => {
    const s = useProgress.getState;
    const p = progressWithStudied(readyLessons.slice(0, 3).map((l) => l.id));
    const built = buildTest('all', undefined, p, T0, 5, 10);
    if (!('ex' in built)) throw new Error('leer');
    s().startSession({ id: 'x', kind: 'test', mode: 'all', title: built.title, ex: built.ex, queue: built.ex.map((_, i) => i), retried: [], answers: [], startedAt: T0 });
    built.ex.forEach((_, i) => s().answerSession(i % 2 === 0));
    expect(s().session!.queue.length).toBe(0); // im Test keine Wiederholung
    const id = s().finishSession()!;
    const r = s().tests.find((t) => t.id === id)!;
    expect(r.total).toBe(10);
    expect(r.correct).toBe(5);
    expect(Object.values(r.byLesson).reduce((n, v) => n + v.t, 0)).toBe(10);
    expect(s().session).toBeNull();
  });
});

describe('Sicherung (Export/Import)', () => {
  it('Export und Import ergeben denselben Lernstand', () => {
    const d = defaultData(T0);
    d.lessons['e-wort'] = { status: 'completed', run: null, reachedPractice: true, timesCompleted: 1, bestScore: 88, updatedAt: T0 };
    d.items['w:hola'] = recordResult(undefined, true, T0);
    const text = makeBackup(d);
    const r = parseBackup(text);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.lessons['e-wort'].bestScore).toBe(88);
      expect(r.data.items['w:hola'].box).toBe(1);
    }
  });

  it('übernimmt Einstellungen aus Version 1.0.0 (alte Namen) und verwirft Unbekanntes', () => {
    const old = { font: 'large', okunus: false, ses: false, sesHizi: 'yavas', konuSira: 'zorluk' };
    const want = { font: 'large', aussprachehilfe: false, anhoeren: false, tempo: 'langsam', themenSortierung: 'schwierigkeit' };
    expect(readSettings(old)).toEqual(want);
    // Die neuen Namen gehen vor; ungültige Werte bekommen den Standard.
    expect(readSettings({ aussprachehilfe: true, okunus: false, konuSira: 'grup', themenSortierung: 'empfohlen' })).toMatchObject({ aussprachehilfe: true, themenSortierung: 'empfohlen' });
    expect(readSettings({ font: 'riesig', tempo: 'schnell', konuSira: 'constructor', anhoeren: 'ja' })).toEqual(defaultData().settings);
    for (const bad of [null, undefined, 'x', 42, []]) expect(readSettings(bad)).toEqual(defaultData().settings);
    // Auch eine Sicherung aus Version 1.0.0 behält die Wahl.
    const d = { ...defaultData(T0), settings: old };
    const r = parseBackup(JSON.stringify({ app: 'ich-lerne-spanisch', format: 1, exportedAt: '', data: d }));
    expect(r.ok && r.data.settings).toEqual(want);
  });

  it('lehnt fremde oder kaputte Dateien mit deutscher Meldung ab', () => {
    const a = parseBackup('kein json');
    expect(a.ok).toBe(false);
    const b = parseBackup(JSON.stringify({ app: 'etwas-anderes', data: {} }));
    expect(b.ok).toBe(false);
    if (!b.ok) expect(b.error).toMatch(/keine Sicherung von „Ich lerne Spanisch“/);
  });
});
