// Qualitätsprüfung aller Lerninhalte.
// Wichtigste Regel: Keine Aufgabe darf spanische Wörter verwenden, die bis dahin noch nicht eingeführt wurden.
import { describe, expect, it } from 'vitest';
import type { Exercise, Lesson, Opt } from '../src/content/types';
import { isReady } from '../src/content/types';
import { allEntries, chapterById, entryById, levels, readyIndex, readyLessons, skillById, topicById, wordById, wordsUpTo } from '../src/content';
import { meaningsOverlap, orderTiles, wordTokens, stripMarks } from '../src/engine/text';
import { buildLessonPlan, countExercises } from '../src/engine/lessonPlan';

/** Eigennamen, die überall vorkommen dürfen (Personen, Städte). */
import { NAMES } from './names';
import { knownForms } from './known';

/** Spanische Wörter, die in Aufgabenstellungen nicht vorkommen sollen (die Aufgabe muss man ohne Spanisch verstehen). */
const SPANISH_INSTRUCTIONS = /\b(elige|ordena|escribe|lee|correct[oa]|fals[oa]|respuesta|pregunta|ejercicio|toca|completa|traduce|marca)\b/i;
/** Reste aus der türkischen Vorlage. */
const TURKISH = /[ğşıİŞĞ]|\b(doğru|yanlış|kelime|cümle|seç)\b/i;

/**
 * Format der Aussprachehilfe: Silben mit Bindestrich, Wörter mit Leerzeichen, jede Silbe ganz groß (betont) oder ganz klein.
 * Nur Buchstaben, die Deutschsprachige richtig lesen: kein c (außer in ch/tsch), z, v, y, q, h (außer in ch/th), ñ,
 * keine Akzente; ie, ei, eu und ue gibt es nicht (sonst liest man langes i, „ai“, „oi“ oder ü).
 */
function ausProblems(aus: string): string[] {
  const out: string[] = [];
  if (!/^[A-Za-z]+(?:[- ][A-Za-z]+)*$/.test(aus)) out.push('nur Buchstaben, Bindestriche und Leerzeichen');
  const syllables = aus.split(/[- ]/);
  if (syllables.some((x) => x !== x.toLowerCase() && x !== x.toUpperCase())) out.push('Silbe gemischt groß/klein');
  if (!syllables.some((x) => x === x.toUpperCase())) out.push('keine betonte Silbe');
  for (const word of aus.split(' ')) if (word.includes('-') && word.split('-').filter((x) => x === x.toUpperCase()).length !== 1) out.push(`${word}: genau eine betonte Silbe`);
  for (const x of syllables) {
    const l = x.toLowerCase().replace(/tsch/g, '').replace(/ch/g, '').replace(/th/g, '');
    if (/[czvyqh]/.test(l)) out.push(`${x}: Buchstabe, den man im Deutschen anders liest`);
    if (/ie|ei|eu|ue/.test(x.toLowerCase())) out.push(`${x}: ie/ei/eu/ue`);
  }
  return out;
}

interface LearnText {
  where: string;
  text: string;
  /** `spanisch` im deutschen Erklärtext (einzelne Wörter, keine Sätze). */
  inline?: boolean;
}

function optTexts(opts: Opt[], where: string): LearnText[] {
  return opts.filter((o) => o.es).map((o, i) => ({ where: `${where}.opt${i}`, text: o.es! }));
}

/** Alle spanischen Texte einer Aufgabe. */
function exerciseSpanish(e: Exercise): LearnText[] {
  const out: LearnText[] = [];
  const w = e.id;
  switch (e.kind) {
    case 'choice':
      if (e.es) out.push({ where: `${w}.es`, text: e.es });
      out.push(...optTexts(e.opts, w));
      e.ctx?.text?.forEach((t, i) => out.push({ where: `${w}.ctx${i}`, text: t }));
      e.ctx?.dialog?.forEach((d, i) => out.push({ where: `${w}.dlg${i}`, text: d.es }));
      break;
    case 'tf':
      out.push({ where: `${w}.es`, text: e.es });
      e.ctx?.text?.forEach((t, i) => out.push({ where: `${w}.ctx${i}`, text: t }));
      e.ctx?.dialog?.forEach((d, i) => out.push({ where: `${w}.dlg${i}`, text: d.es }));
      break;
    case 'match':
      e.pairs.forEach((p, i) => {
        if (p.l.es) out.push({ where: `${w}.l${i}`, text: p.l.es });
        if (p.r.es) out.push({ where: `${w}.r${i}`, text: p.r.es });
      });
      break;
    case 'order':
      out.push({ where: `${w}.es`, text: e.es });
      e.alt?.forEach((a, i) => out.push({ where: `${w}.alt${i}`, text: a }));
      e.extra?.forEach((a, i) => out.push({ where: `${w}.extra${i}`, text: a }));
      break;
    case 'error':
      out.push({ where: `${w}.fix`, text: e.fix });
      // Der falsche Satz enthält absichtlich eine falsche Form – nur die übrigen Wörter prüfen.
      out.push({ where: `${w}.es`, text: e.es.split(' ').filter((_, i) => i !== e.wrong).join(' ') });
      break;
    case 'spell':
      out.push({ where: `${w}.word`, text: e.word });
      break;
    case 'type':
      if (e.es) out.push({ where: `${w}.es`, text: e.es });
      e.answers.forEach((a, i) => out.push({ where: `${w}.ans${i}`, text: a }));
      break;
  }
  return out;
}

function lessonSpanish(l: Lesson): LearnText[] {
  const out: LearnText[] = [];
  l.words.forEach((w) => {
    if (w.ex) out.push({ where: `word:${w.id}.ex`, text: w.ex.es });
  });
  l.explain.forEach((s, i) => {
    s.examples?.forEach((e, j) => out.push({ where: `explain${i}.ex${j}`, text: e.es }));
    s.pairs?.forEach((p, j) => out.push({ where: `explain${i}.pair${j}`, text: p.es }));
    s.letters?.forEach((p, j) => p.ex && out.push({ where: `explain${i}.letter${j}`, text: p.ex }));
    s.table?.rows.forEach((r, j) => s.table!.esCols?.forEach((c) => out.push({ where: `explain${i}.table${j}`, text: r[c] })));
    // `spanisch` im deutschen Erklärtext
    [...(s.text ?? []), s.tip ?? '', s.warn ?? '', s.title].forEach((t, j) => {
      for (const m of t.matchAll(/`([^`]+)`/g)) out.push({ where: `explain${i}.inline${j}`, text: m[1], inline: true });
    });
  });
  [...l.practice, ...l.review, ...l.test].forEach((e) => out.push(...exerciseSpanish(e)));
  return out;
}

/**
 * Spanische Sätze, deren Satzzeichen stimmen müssen. Absichtlich falsche Texte sind ausgenommen:
 * bei Auswahlaufgaben die falschen Optionen (z. B. „Qué tal?“ in „Welcher Satz ist richtig?“) und der falsche Satz
 * einer Korrekturaufgabe.
 */
function punctuationTexts(l: Lesson): LearnText[] {
  const out = lessonSpanish(l).filter((g) => !g.inline && !/\.(opt\d+|es)$/.test(g.where));
  for (const e of [...l.practice, ...l.review, ...l.test]) {
    if (e.kind !== 'choice') continue;
    const right = e.opts[e.a]?.es;
    if (right) out.push({ where: `${e.id}.richtig`, text: right });
    if (e.es && !/Fehler/.test(e.q)) out.push({ where: `${e.id}.es`, text: e.es });
  }
  for (const e of [...l.practice, ...l.review, ...l.test]) if (e.kind !== 'choice' && 'es' in e && typeof e.es === 'string') out.push({ where: `${e.id}.es`, text: e.es });
  return out;
}

/** Bekannte Wörter bis einschließlich Lektion i (mit Konjugation, Mehrzahl, Adjektivformen und Pronomen, siehe known.ts). */
function knownUpTo(i: number): Set<string> {
  const known = new Set<string>(NAMES);
  // Ab A1 gelten auch für die Wörter aus dem Einstieg Mehrzahl und Adjektivformen (A1 erklärt beides und zeigt es auf den Wortkarten).
  const here = entryById.get(readyLessons[i].id)!.levelIndex;
  for (let k = 0; k <= i; k++) {
    const l = readyLessons[k];
    const lvl = Math.max(entryById.get(l.id)!.levelIndex, here);
    for (const w of l.words) knownForms(w, lvl).forEach((t) => known.add(t));
    l.known?.forEach((f) => wordTokens(f).forEach((t) => known.add(t)));
  }
  return known;
}

describe('Kursstruktur', () => {
  it('hat 6 Stufen von Einstieg bis B2', () => {
    expect(levels.map((l) => l.code)).toEqual(['Einstieg', 'A1', 'A2', 'B1', 'B1+', 'B2']);
  });

  it('hat eindeutige IDs', () => {
    const ids = allEntries.map((e) => e.entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    const chapterIds = levels.flatMap((l) => l.chapters.map((c) => c.id));
    expect(new Set(chapterIds).size).toBe(chapterIds.length);
    expect(chapterById.size).toBe(chapterIds.length);
    const topicIds = levels.flatMap((l) => l.chapters.flatMap((c) => c.topics.map((t) => t.id)));
    expect(new Set(topicIds).size).toBe(topicIds.length);
    expect(topicById.size).toBe(topicIds.length);
    const wordIds = readyLessons.flatMap((l) => l.words.map((w) => w.id));
    const dupW = wordIds.filter((x, i) => wordIds.indexOf(x) !== i);
    expect(dupW).toEqual([]);
    const exIds = readyLessons.flatMap((l) => [...l.practice, ...l.review, ...l.test].map((e) => e.id));
    expect(new Set(exIds).size).toBe(exIds.length);
    const skillIds = readyLessons.flatMap((l) => l.skills.map((s) => s.id));
    expect(new Set(skillIds).size).toBe(skillIds.length);
  });

  it('jede Stufe hat Kapitel, jedes Kapitel Unterkapitel mit Lektionen', () => {
    for (const lv of levels) {
      expect(lv.chapters.length, lv.id).toBeGreaterThan(0);
      for (const ch of lv.chapters) {
        expect(ch.topics.length, ch.id).toBeGreaterThan(0);
        for (const t of ch.topics) expect(t.lessons.length, t.id).toBeGreaterThan(0);
      }
    }
  });

  it('Titel und Beschreibungen von Stufen, Kapiteln und Lektionen ohne Rohmarkierungen', () => {
    // Diese Texte zeigt die App ohne Formatierung – Backticks, Sternchen oder Klammern wären als Zeichen sichtbar.
    const bad: string[] = [];
    const check = (where: string, t: string | undefined) => t && /[`*{}]/.test(t) && bad.push(`${where}: ${t}`);
    for (const lv of levels) {
      check(lv.id, lv.title);
      check(lv.id, lv.description);
      for (const ch of lv.chapters) {
        check(ch.id, ch.title);
        check(ch.id, ch.description);
        for (const t of ch.topics) {
          check(t.id, t.title);
          for (const l of t.lessons) check(l.id, l.title);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('der Einstieg enthält nur fertige Lektionen', () => {
    const lv0 = allEntries.filter((e) => e.levelIndex === 0);
    expect(lv0.length).toBeGreaterThan(0);
    expect(lv0.every((e) => isReady(e.entry))).toBe(true);
  });
});

describe('Lektionen', () => {
  for (const l of readyLessons) {
    describe(l.id, () => {
      it('ist vollständig aufgebaut', () => {
        expect(l.title.trim()).not.toBe('');
        expect(l.goal.trim()).not.toBe('');
        expect(l.intro.length).toBeGreaterThan(0);
        expect(l.skills.length).toBeGreaterThan(0);
        expect(l.explain.length).toBeGreaterThan(0);
        expect(l.summary.length).toBeGreaterThan(0);
        expect(l.words.length).toBeLessThanOrEqual(12);
        expect(l.test.length, 'Testpool').toBeGreaterThanOrEqual(4);
        expect(l.review.length, 'Wiederholung').toBeGreaterThanOrEqual(2);
      });

      it('hat gültige Aufgaben', () => {
        const idx = readyIndex.get(l.id)!;
        const knownWords = new Set(wordsUpTo(l.id).map((w) => w.id));
        const knownSkills = new Set(readyLessons.slice(0, idx + 1).flatMap((x) => x.skills.map((s) => s.id)));
        for (const e of [...l.practice, ...l.review, ...l.test]) {
          const tag = `${l.id}/${e.id}`;
          expect(e.tests.length, tag).toBeGreaterThan(0);
          for (const t of e.tests) {
            if (t.startsWith('w:')) expect(knownWords.has(t.slice(2)), `${tag} testet unbekanntes Wort ${t}`).toBe(true);
            else if (t.startsWith('s:')) expect(knownSkills.has(t.slice(2)) && skillById.has(t.slice(2)), `${tag} testet unbekannte Fähigkeit ${t}`).toBe(true);
            else throw new Error(`${tag}: ungültiges Element ${t}`);
          }
          if ('q' in e) {
            expect(e.q.trim(), tag).not.toBe('');
            expect(SPANISH_INSTRUCTIONS.test(e.q), `${tag}: Aufgabenstellung darf nicht spanisch sein: ${e.q}`).toBe(false);
            expect(TURKISH.test(e.q), `${tag}: Aufgabenstellung ist nicht deutsch: ${e.q}`).toBe(false);
          }
          switch (e.kind) {
            case 'choice': {
              expect(e.opts.length, tag).toBeGreaterThanOrEqual(2);
              expect(e.a, tag).toBeGreaterThanOrEqual(0);
              expect(e.a, tag).toBeLessThan(e.opts.length);
              const keys = e.opts.map((o) => JSON.stringify(o));
              expect(new Set(keys).size, `${tag}: doppelte Optionen`).toBe(keys.length);
              e.opts.forEach((o) => expect(Boolean(o.es || o.de || o.em || o.sw), tag).toBe(true));
              if (e.es?.includes('___')) expect(e.opts[e.a].es ?? e.opts[e.a].de, tag).toBeTruthy();
              break;
            }
            case 'match': {
              expect(e.pairs.length, tag).toBeGreaterThanOrEqual(2);
              const ls = e.pairs.map((p) => JSON.stringify(p.l));
              const rs = e.pairs.map((p) => JSON.stringify(p.r));
              expect(new Set(ls).size, tag).toBe(ls.length);
              expect(new Set(rs).size, tag).toBe(rs.length);
              break;
            }
            case 'order': {
              const { tiles } = orderTiles(e.es);
              expect(tiles.length, tag).toBeGreaterThanOrEqual(2);
              for (const alt of e.alt ?? []) {
                expect([...orderTiles(alt).tiles].sort(), `${tag}: alt hat andere Bausteine`).toEqual([...tiles].sort());
              }
              break;
            }
            case 'error': {
              const toks = e.es.split(' ');
              expect(e.wrong, tag).toBeGreaterThanOrEqual(0);
              expect(e.wrong, tag).toBeLessThan(toks.length);
              expect(stripMarks(toks[e.wrong]).replace(/[.,!?]/g, ''), tag).not.toBe(e.fix);
              break;
            }
            case 'tf':
              expect(e.es.trim(), tag).not.toBe('');
              break;
            case 'spell':
              expect(e.word.length, tag).toBeGreaterThan(1);
              break;
            case 'type':
              expect(e.answers.length, tag).toBeGreaterThan(0);
              break;
          }
        }
      });

      it('verwendet nur bekannte spanische Wörter', () => {
        const idx = readyIndex.get(l.id)!;
        const known = knownUpTo(idx);
        const unknown: string[] = [];
        for (const g of lessonSpanish(l)) {
          for (const t of wordTokens(g.text)) {
            if (known.has(t)) continue;
            unknown.push(`${t}  (${g.where}: "${g.text}")`);
          }
        }
        expect(unknown, `Unbekannte Wörter in ${l.id}`).toEqual([]);
      });

      it('Wörter haben vollständige Angaben', () => {
        const lvl = entryById.get(l.id)!.levelIndex;
        for (const w of l.words) {
          expect(w.de.trim(), w.id).not.toBe('');
          expect(TURKISH.test(w.de), `${w.id}: Bedeutung ist nicht deutsch`).toBe(false);
          if (w.pos === 'noun') expect(['el', 'la'], `${w.id} braucht den Artikel el oder la`).toContain(w.art);
          else expect(w.art, `${w.id}: Artikel nur bei Nomen`).toBeUndefined();
          if (w.fem) expect(w.pos === 'noun' && w.art === 'el', `${w.id}: fem nur bei weiblichen Nomen mit el (el agua)`).toBe(true);
          if (w.f) expect(w.pos, `${w.id}: weibliche Form nur bei Adjektiven`).toBe('adj');
          // Aussprachehilfe in Einstieg und A1 für jedes Wort; wo es eine gibt, im richtigen Format.
          if (lvl <= 1) expect(w.aus, `${w.id} braucht eine Aussprachehilfe`).toBeTruthy();
          if (w.aus) expect(ausProblems(w.aus), `${w.id}: Aussprachehilfe [${w.aus}]`).toEqual([]);
        }
      });

      it('spanische Fragen und Ausrufe haben ¿…? und ¡…!', () => {
        const bad: string[] = [];
        for (const g of punctuationTexts(l)) {
          const t = stripMarks(g.text);
          const count = (c: string) => t.split(c).length - 1;
          if (count('?') !== count('¿') || count('!') !== count('¡')) bad.push(`${g.where}: ${t}`);
        }
        expect(bad).toEqual([]);
      });

      it('ergibt einen vollständigen Ablauf mit genug Übungen', () => {
        for (const seed of [1, 42, 99999]) {
          const plan = buildLessonPlan(l, seed);
          const n = countExercises(plan);
          expect(n, `${l.id}: Anzahl Übungen`).toBeGreaterThanOrEqual(15);
          expect(n, `${l.id}: höchstens 60 Übungen`).toBeLessThanOrEqual(60);
          const final = plan.steps[plan.finalStep];
          expect(final.t).toBe('block');
          if (final.t === 'block') expect(final.ex.length).toBeGreaterThanOrEqual(5);
          // Keine doppelten IDs in einem Block
          for (const s of plan.steps) {
            if (s.t !== 'block') continue;
            const ids = s.ex.map((e) => e.id);
            expect(new Set(ids).size, `${l.id}: doppelte Aufgabe im Block`).toBe(ids.length);
            for (const e of s.ex) {
              if (e.kind === 'choice') {
                const keys = e.opts.map((o) => JSON.stringify(o));
                expect(new Set(keys).size, `${l.id}/${e.id}: doppelte Optionen`).toBe(keys.length);
              }
            }
          }
          // Erzeugte Aufgaben verwenden nur Wörter bis zu dieser Lektion.
          const allowed = new Set(wordsUpTo(l.id).map((w) => w.id));
          for (const s of plan.steps) {
            if (s.t !== 'block') continue;
            for (const e of s.ex) for (const t of e.tests) if (t.startsWith('w:')) expect(allowed.has(t.slice(2)), `${l.id}: ${t}`).toBe(true);
          }
        }
      });
    });
  }
});

describe('Wörter', () => {
  it('Wort-IDs sind eindeutig über alle Lektionen', () => {
    expect(wordById.size).toBe(readyLessons.reduce((n, l) => n + l.words.length, 0));
  });

  it('kein Wort wird zweimal mit derselben Bedeutung eingeführt', () => {
    const byDe = new Map<string, { id: string; de: string }[]>();
    for (const l of readyLessons)
      for (const w of l.words) {
        const key = `${w.art ?? ''} ${w.es}`.toLowerCase();
        byDe.set(key, [...(byDe.get(key) ?? []), { id: w.id, de: w.de }]);
      }
    const dups: string[] = [];
    for (const [key, ws] of byDe)
      for (let i = 0; i < ws.length; i++)
        for (let j = i + 1; j < ws.length; j++) if (meaningsOverlap(ws[i].de, ws[j].de)) dups.push(`${key}: ${ws[i].id} / ${ws[j].id}`);
    expect(dups).toEqual([]);
  });

  it('jedes Bild (Emoji) gehört zu genau einem Wort', () => {
    const byEm = new Map<string, string[]>();
    for (const l of readyLessons) for (const w of l.words) if (w.em) byEm.set(w.em, [...(byEm.get(w.em) ?? []), w.id]);
    const dups = [...byEm.entries()].filter(([, ids]) => ids.length > 1).map(([em, ids]) => `${em} ${ids.join(', ')}`);
    expect(dups).toEqual([]);
  });
});

// Struktur nach Forschungsergebnissen (siehe docs/CURRICULUM.md, „Forschungsgrundlage“)
describe('Aufbau', () => {
  // Gegensätze und Fast-Synonyme ohne gemeinsame Wortbildung stören sich, wenn beide neu sind (Tinkham 1993; Waring 1997;
  // Nation 2000). In einer Wortschatzlektion soll höchstens eines davon neu sein. Wortfamilien, weibliche Formen und
  // durchsichtige Bildungen bleiben bewusst zusammen. Die Liste wächst mit dem Wortschatz.
  const PAIRS = `abrir cerrar|grande pequeño|bueno malo|alto bajo|nuevo viejo|caro barato|frío caliente|lleno vacío|fácil difícil|rápido lento|mucho poco|todo nada|algo nada|alguien nadie|siempre nunca|entrar salir|subir bajar|empezar terminar|empezar comenzar|terminar acabar|comprar vender|preguntar responder|ganar perder|dar recibir|limpio sucio|joven viejo|rico pobre|primero último|delante detrás|dentro fuera|encima debajo|cerca lejos|norte sur|este oeste|guapo feo|ancho estrecho|duro blando|claro oscuro|mojado seco|contento triste|encender apagar|meter sacar|aprobar suspender|aceptar rechazar|permitir prohibir|volver regresar|pelo cabello|cara rostro|coger tomar`
    .split('|')
    .map((p) => p.split(' '));

  it('keine Wortschatzlektion führt ein Gegensatzpaar oder Fast-Synonyme gleichzeitig ein', () => {
    const hits: string[] = [];
    for (const l of readyLessons.filter((x) => x.id.includes('-k-'))) {
      const ws = l.words.map((w) => w.es.toLowerCase());
      for (const [a, b] of PAIRS) if (ws.includes(a) && ws.includes(b)) hits.push(`${l.id}: ${a} / ${b}`);
    }
    expect(hits).toEqual([]);
  });

  it('Leseregeln (1) früh, gleich nach dem Alphabet; Leseregeln (2) am Ende des Einstiegs', () => {
    // Systematische Leseregeln wirken früh am besten (National Reading Panel 2000; Ehri u. a. 2001).
    const ids = levels[0].chapters.map((c) => c.id);
    expect(ids.indexOf('e-lr1'), 'Leseregeln (1) direkt nach „Spanisch kennenlernen“').toBe(1);
    expect(ids.indexOf('e-lr1'), 'Leseregeln (1) vor den ersten Wortfeldern').toBeLessThan(ids.indexOf('e2'));
    expect(ids[ids.length - 1], 'Leseregeln (2) am Ende des Einstiegs').toBe('e-lr2');
    // Jede Leseregel-Lektion übt Buchstaben (Fähigkeit vom Typ „letters“).
    for (const id of ['e-lr1', 'e-lr2'])
      for (const t of chapterById.get(id)!.chapter.topics) for (const l of t.lessons.filter(isReady)) expect(l.skills[0].type, l.id).toBe('letters');
  });

  it('Erwerbsreihenfolge: estar für Befinden und Ort vor der Abgrenzung von ser und estar', () => {
    // ser und estar werden in Stufen erworben; Lernende übergeneralisieren zuerst ser. Deshalb kommt estar für Befinden
    // und Ort früh und getrennt, die Abgrenzung danach (VanPatten 1987; Geeslin 2003). Ebenso hay vor „hay oder estar“.
    const pos = (id: string) => readyIndex.get(id) ?? -1;
    for (const [first, later] of [
      ['a1-estar', 'a1-ser-estar'],
      ['a1-estar-donde', 'a1-ser-estar'],
      ['a1-hay', 'a1-hay-estar'],
      ['a1-estar-donde', 'a1-hay-estar'],
    ]) {
      expect(pos(first), first).toBeGreaterThanOrEqual(0);
      expect(pos(later), `${later} nach ${first}`).toBeGreaterThan(pos(first));
    }
  });

  it('Objektpronomen erst als feste Wendung, dann systematisch', () => {
    // Klitika brauchen lange; deshalb früh als feste Wendungen (lo siento, me llamo), später systematisch.
    const pos = (id: string) => readyIndex.get(id) ?? -1;
    expect(pos('e-perdon'), 'lo siento').toBeLessThan(pos('a1-lo-la'));
    expect(pos('a1-me-llamo'), 'me llamo').toBeLessThan(pos('a1-reflexivos'));
    expect(pos('a1-gustar'), 'me gusta').toBeLessThan(pos('a1-me-duele'));
  });

  it('Grammatiklektionen ab A1 führen 4–8 neue Wörter ein (Gesamtwiederholungen keine)', () => {
    const bad: string[] = [];
    for (const lv of levels.slice(1))
      for (const ch of lv.chapters)
        for (const t of ch.topics)
          for (const l of t.lessons.filter(isReady)) {
            if (l.id.includes('-k-') || l.words.length === 0) continue;
            if (l.words.length < 4 || l.words.length > 8) bad.push(`${l.id}: ${l.words.length} Wörter`);
          }
    expect(bad).toEqual([]);
  });

  it('Wortschatz- und Grammatiklektionen wechseln sich ab (kein langer Wortblock)', () => {
    // Verteiltes, abwechselndes Lernen (Spacing, Interleaving). B2 hat pro Kapitel nur 2–3 Grammatiklektionen.
    const long: string[] = [];
    for (const lv of levels)
      for (const ch of lv.chapters) {
        const seq = ch.topics.flatMap((t) => t.lessons.filter(isReady).map((l) => (l.id.includes('-k-') ? 'K' : 'G'))).join('');
        const max = Math.max(0, ...(seq.match(/K+/g) ?? []).map((r) => r.length));
        if (max > (lv.code === 'B2' ? 7 : 4)) long.push(`${ch.id}: ${seq}`);
        if (seq.startsWith('K')) long.push(`${ch.id} beginnt mit einer Wortlektion`);
      }
    expect(long).toEqual([]);
  });
});
