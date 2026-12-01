// Browser-Tests (Playwright/Chromium, iPhone-13-Emulation).
// Start: npm run test:e2e  (baut die E2E-Variante und startet einen lokalen Server)
const { test, before, after, describe } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const { devices } = require('playwright');
const { launch, go, answer, playLesson, BASE } = require('./helpers.cjs');

let server;
let ctx;

async function waitForServer(url, ms = 20000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      /* noch nicht bereit */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Server nicht erreichbar: ' + url);
}

before(async () => {
  if (!process.env.E2E_URL) {
    const root = path.join(__dirname, '..');
    server = spawn(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--outDir', 'dist-e2e', '--port', '4174', '--strictPort'], {
      cwd: root,
      stdio: 'ignore',
    });
    await waitForServer(BASE);
  }
  ctx = await launch();
});

after(async () => {
  await ctx?.browser.close();
  server?.kill();
});

/**
 * Nachgebildete Sprachausgabe (im Test-Chromium gibt es keine Stimmen):
 * merkt sich jeden vorgelesenen Text samt Sprache, Stimme und Tempo in window.__spoken.
 * window.__voices = 'latam' simuliert ein Gerät ohne Stimme aus Spanien (nur Mexiko),
 * window.__voices = 'none' ein Gerät ganz ohne spanische Stimme.
 */
function fakeSpeech() {
  window.__spoken = [];
  const voices = [
    { name: 'Samantha', lang: 'en-US', localService: true, default: true, voiceURI: 'Samantha' },
    { name: 'Anna', lang: 'de-DE', localService: true, default: false, voiceURI: 'Anna' },
    { name: 'Eddy (Español (España))', lang: 'es-ES', localService: true, default: false, voiceURI: 'Eddy' },
    { name: 'Mónica', lang: 'es-ES', localService: true, default: false, voiceURI: 'Monica' },
    { name: 'Paulina', lang: 'es-MX', localService: true, default: false, voiceURI: 'Paulina' },
  ];
  const visible = () =>
    window.__voices === 'none' ? voices.filter((v) => !v.lang.startsWith('es')) : window.__voices === 'latam' ? voices.filter((v) => v.lang !== 'es-ES') : voices;
  class FakeUtterance {
    constructor(text) {
      this.text = text;
      this.lang = '';
      this.voice = null;
      this.rate = 1;
      this.pitch = 1;
    }
  }
  const synth = {
    speaking: false,
    pending: false,
    paused: false,
    getVoices: () => visible(),
    speak(u) {
      window.__spoken.push({ text: u.text, lang: u.lang, voice: u.voice ? u.voice.name : null, rate: u.rate });
      this.speaking = true;
      setTimeout(() => {
        if (u.onstart) u.onstart({});
        setTimeout(() => {
          this.speaking = false;
          if (u.onend) u.onend({});
        }, 30);
      }, 10);
    },
    cancel() {
      this.speaking = false;
    },
    resume() {},
    pause() {},
    addEventListener() {},
    removeEventListener() {},
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = FakeUtterance;
}

/** Setzt alles über „Zurücksetzen“ in den Einstellungen zurück (Lernstand und Einstellungen). */
async function resetProgress(page) {
  await go(page, '/einstellungen');
  await page.click('[data-testid=reset-open]');
  await page.click('[data-testid=dialog-confirm]');
}

async function noHorizontalScroll(page) {
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  assert.ok(sw <= iw + 1, `horizontaler Scroll: ${sw} > ${iw}`);
}

describe('Ich lerne Spanisch – Browser-Tests', () => {
  test('Startseite: Deutsch, Hauptmenü, keine Fehler', async () => {
    const { page, errors } = ctx;
    await go(page, '/');
    assert.equal(await page.getAttribute('html', 'lang'), 'de');
    await page.waitForSelector('[data-testid=continue-card]');
    assert.equal(await page.title(), 'Ich lerne Spanisch');
    assert.match(await page.textContent('[data-testid=continue-card]'), /Hallo! Lass uns weiter Spanisch lernen\./);
    assert.match(await page.textContent('[data-testid=continue-btn]'), /Erste Lektion starten/);
    for (const id of ['menu-course', 'menu-review', 'menu-test', 'menu-theory', 'menu-learned']) assert.equal(await page.locator(`[data-testid=${id}]`).count(), 1);
    await noHorizontalScroll(page);
    assert.deepEqual(errors, []);
  });

  test('Navigation: Menüs, Zurück und Startseite führen nie ins Leere', async () => {
    const { page } = ctx;
    await go(page, '/');
    await page.click('[data-testid=menu-course]');
    await page.waitForSelector('[data-testid=level-einstieg]');
    await noHorizontalScroll(page);
    await page.click('[data-testid=level-einstieg]');
    await page.waitForSelector('[data-testid=chapter-e1]');
    await page.click('[data-testid=chapter-e1]');
    await page.waitForSelector('[data-testid=lesson-e-wort]');
    await noHorizontalScroll(page);
    await page.click('[data-testid=lesson-e-wort]');
    await page.waitForSelector('[data-testid=intro]');
    await page.click('[data-testid=nav-back]');
    await page.waitForSelector('[data-testid=lesson-e-wort]');
    await page.click('[data-testid=nav-home]');
    await page.waitForSelector('[data-testid=continue-card]');
    // Alle Hauptbereiche und ihr Zurück-Knopf
    for (const [menu, marker] of [
      ['menu-review', 'h1:has-text("Wiederholen")'],
      ['menu-test', 'h1:has-text("Test machen")'],
      ['menu-theory', 'h1:has-text("Grammatik erklärt")'],
      ['menu-learned', 'h1:has-text("Mein Lernstand")'],
      ['home-settings', 'h1:has-text("Einstellungen")'],
      ['home-help', 'h1:has-text("Hilfe")'],
    ]) {
      await go(page, '/');
      await page.click(`[data-testid=${menu}]`);
      await page.waitForSelector(marker);
      await noHorizontalScroll(page);
      await page.click('[data-testid=nav-back]');
      await page.waitForSelector('[data-testid=continue-card]');
    }
    // Stufen, die noch geschrieben werden, zeigen eine geplante Lektion mit Hinweis statt Übungen
    await go(page, '/lektion/a2-plan');
    await page.waitForSelector('text=A2 wird gerade geschrieben');
    assert.equal(await page.locator('text=Diese Lektion wird gerade geschrieben').count(), 1);
    assert.equal(await page.locator('[data-testid=intro]').count(), 0);
    // Unbekannte Adresse
    await go(page, '/gibt-es-nicht');
    await page.waitForSelector('text=Seite nicht gefunden');
    await page.click('text=Zur Startseite');
    await page.waitForSelector('[data-testid=continue-card]');
    // Hilfe: Regeln der Aussprachehilfe und der Weg zur spanischen Stimme
    await go(page, '/hilfe');
    assert.ok((await page.locator('[data-testid=aus-rules] li').count()) >= 10);
    assert.match(await page.textContent('[data-testid=aus-rules]'), /gracias \[GRA-thjas\]/);
    assert.match(await page.textContent('main'), /Gesprochene Inhalte → Stimmen → Spanisch \(Spanien\)/);
    await noHorizontalScroll(page);
  });

  test('Lektion 1 vollständig: Übungen, Fehler, Wiederholung, Abschluss, Zusammenfassung', async () => {
    const { page, errors } = ctx;
    await go(page, '/');
    await page.click('[data-testid=continue-btn]');
    await page.waitForSelector('[data-testid=intro]');
    const r = await playLesson(page, { wrongEvery: 6 });
    assert.ok(r.done);
    assert.ok(r.answered >= 15, `nur ${r.answered} Übungen`);
    assert.ok(r.wrong > 0);
    assert.ok(Object.keys(r.kinds).length >= 3, 'zu wenige Übungsarten: ' + JSON.stringify(r.kinds));
    assert.match(await page.textContent('[data-testid=summary]'), /Lektion abgeschlossen!/);
    assert.match(await page.textContent('[data-testid=summary]'), /Was hast du gelernt\?/);
    // Status im Kapitel
    await go(page, '/kapitel/e1');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-wort]', 'data-state'), 'completed');
    // Startseite zeigt die nächste Lektion
    await go(page, '/');
    assert.match(await page.textContent('[data-testid=continue-title]'), /Wörter, die du schon kennst/);
    assert.match(await page.textContent('[data-testid=continue-btn]'), /Weiterlernen/);
    assert.equal(await page.locator('[data-testid=today]').count(), 1);
    assert.deepEqual(errors, []);
  });

  test('Fortschritt bleibt nach dem Neuladen erhalten (Fortsetzen an derselben Stelle)', async () => {
    const { page } = ctx;
    await go(page, '/');
    await page.click('[data-testid=continue-btn]');
    await page.waitForSelector('[data-testid=lesson]');
    // bis zur ersten Übung und zwei Antworten
    for (let i = 0; i < 30 && !(await page.locator('[data-testid=exercise]').count()); i++) await page.click('[data-testid=step-next]');
    await answer(page, true);
    await answer(page, true);
    const step = await page.getAttribute('[data-testid=lesson]', 'data-step');
    const progress = await page.textContent('[data-testid=block-progress]');
    await page.reload();
    await page.waitForSelector('[data-testid=lesson]');
    assert.equal(await page.getAttribute('[data-testid=lesson]', 'data-step'), step);
    assert.equal(await page.textContent('[data-testid=block-progress]'), progress);
    // Über die Startseite fortsetzen
    await go(page, '/');
    assert.match(await page.textContent('[data-testid=continue-card]'), /Hier warst du zuletzt/);
    await page.click('[data-testid=continue-btn]');
    await page.waitForSelector('[data-testid=lesson]');
    assert.equal(await page.getAttribute('[data-testid=lesson]', 'data-step'), step);
  });

  test('Abschlusskontrolle nicht bestanden → neuer Versuch möglich, Lektion nicht abgeschlossen', async () => {
    const { page } = ctx;
    await go(page, '/lektion/e-soy');
    // e-soy liegt mitten im Einstieg: Zuerst kommt der Hinweis auf die vorherige Lektion („Trotzdem starten“).
    await page.waitForSelector('[data-testid=lesson], [data-testid=gate-continue]');
    const r = await playLesson(page, { failFinal: true });
    assert.ok(r.failed, 'Kontrolle hätte nicht bestanden werden dürfen');
    assert.match(await page.textContent('[data-testid=final-failed]'), /Noch nicht ganz/);
    await go(page, '/kapitel/e4');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-soy]', 'data-state'), 'started');
    await go(page, '/lektion/e-soy');
    await page.click('[data-testid=final-retry]');
    const r2 = await playLesson(page, {});
    assert.ok(r2.done);
    await go(page, '/kapitel/e4');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-soy]', 'data-state'), 'completed');
  });

  test('Wiederholen: Tageswiederholung bis zum Ende', async () => {
    const { page } = ctx;
    await go(page, '/wiederholen');
    await page.click('[data-testid=review-due]');
    await page.waitForSelector('[data-testid=session-review]');
    for (let i = 0; i < 40 && !(await page.locator('[data-testid=review-done]').count()); i++) {
      await answer(page, i % 4 !== 0);
    }
    await page.waitForSelector('[data-testid=review-done]');
    assert.match(await page.textContent('[data-testid=review-done]'), /Wiederholung geschafft!/);
    await page.click('[data-testid=review-finish]');
    await page.waitForSelector('h1:has-text("Wiederholen")');
    // Bereichs-Auswahl (Kapitel)
    await page.click('[data-testid=review-pick-chapter]');
    await page.click('[data-testid=pick-chapter-e1]');
    await page.waitForSelector('[data-testid=session-review]');
    await page.click('[data-testid=session-end]');
    await page.click('[data-testid=dialog-confirm]');
    await page.waitForSelector('h1:has-text("Wiederholen")');
  });

  test('Test machen: allgemeiner Test, Ergebnis, Vergleich und Wiederholung', async () => {
    const { page } = ctx;
    await go(page, '/test');
    await page.click('[data-testid=size-10]');
    await page.click('[data-testid=test-all]');
    await page.waitForSelector('[data-testid=session-test]');
    for (let i = 0; i < 10; i++) await answer(page, i % 3 !== 0);
    await page.waitForSelector('[data-testid=test-result]');
    const pct = await page.textContent('[data-testid=result-percent]');
    assert.match(pct, /\d+ %/);
    // zweiter Test → Vergleich mit dem vorherigen
    await page.click('[data-testid=result-again]');
    await page.waitForSelector('[data-testid=session-test]');
    for (let i = 0; i < 10; i++) await answer(page, true);
    await page.waitForSelector('[data-testid=test-result]');
    assert.equal(await page.locator('[data-testid=result-compare]').count(), 1);
    await go(page, '/test');
    assert.ok((await page.locator('[data-testid=recent-test]').count()) >= 2);
    // Test vorzeitig beenden
    await page.click('[data-testid=test-vocab]');
    await page.waitForSelector('[data-testid=session-test]');
    await answer(page, true);
    await page.click('[data-testid=session-end]');
    await page.click('[data-testid=dialog-confirm]');
    await page.waitForSelector('[data-testid=test-result]');
  });

  test('Mein Lernstand und Meine Wörter zeigen den Lernstand', async () => {
    const { page } = ctx;
    await go(page, '/lernstand');
    await page.waitForSelector('[data-testid=learned-words]');
    assert.match(await page.textContent('[data-testid=learned-lessons]'), /Abgeschlossene Lektionen/);
    await page.click('[data-testid=learned-wordlist]');
    await page.waitForSelector('[data-testid=word-list]');
    assert.ok((await page.locator('[data-testid=word-list] > div').count()) >= 10);
    await page.fill('[data-testid=word-search]', 'gracias');
    assert.equal(await page.locator('[data-testid=word-list] > div').count(), 1);
    // Suche ohne Akzent findet „adiós“, und die deutsche Bedeutung wird auch durchsucht
    await page.fill('[data-testid=word-search]', 'ADIOS');
    assert.equal(await page.locator('[data-testid=word-list] > div').count(), 1);
    await page.fill('[data-testid=word-search]', 'tschüss');
    assert.equal(await page.locator('[data-testid=word-list] > div').count(), 1);
  });

  test('Einstellungen: Schriftgröße, Aussprachehilfe, Sicherung und Wiederherstellung', async () => {
    const { page } = ctx;
    await go(page, '/einstellungen');
    await page.click('[data-testid=font-xlarge]');
    assert.equal(await page.getAttribute('html', 'data-font'), 'xlarge');
    await noHorizontalScroll(page);
    await page.click('[data-testid=font-normal]');
    // Aussprachehilfe: in der Wortliste sichtbar, nach dem Ausschalten nicht mehr
    await go(page, '/lernstand/woerter');
    await page.waitForSelector('[data-testid=word-list]');
    assert.match(await page.textContent('[data-testid=word-list]'), /Aussprache: \[O-la\]/);
    await go(page, '/einstellungen');
    await page.click('[data-testid=toggle-aussprachehilfe]');
    await go(page, '/lernstand/woerter');
    await page.waitForSelector('[data-testid=word-list]');
    assert.equal(await page.locator('text=Aussprache:').count(), 0);
    await go(page, '/einstellungen');
    await page.click('[data-testid=toggle-aussprachehilfe]');
    // Sicherung als Text, alles löschen, wiederherstellen
    await page.click('[data-testid=backup-show-code]');
    const code = await page.inputValue('[data-testid=backup-code]');
    assert.ok(code.includes('ich-lerne-spanisch'));
    await page.click('[data-testid=reset-open]');
    await page.click('[data-testid=dialog-confirm]');
    await go(page, '/kapitel/e1');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-wort]', 'data-state'), 'new');
    await go(page, '/einstellungen');
    await page.click('[data-testid=backup-paste-open]');
    await page.fill('[data-testid=backup-paste]', code);
    await page.click('[data-testid=backup-paste-apply]');
    await page.click('[data-testid=dialog-confirm]');
    await go(page, '/kapitel/e1');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-wort]', 'data-state'), 'completed');
    // Fehlerhafte Sicherung
    await go(page, '/einstellungen');
    await page.click('[data-testid=backup-paste-open]');
    await page.fill('[data-testid=backup-paste]', '{"app":"x"}');
    await page.click('[data-testid=backup-paste-apply]');
    await page.waitForSelector('[data-testid=backup-error]');
    assert.match(await page.textContent('[data-testid=backup-error]'), /keine Sicherung von „Ich lerne Spanisch“/);
  });

  test('Sehr große Schrift: ganze Lektion ohne Überbreite, breite Tabellen als Karten', async () => {
    const { page, errors } = ctx;
    // Frischer Lernstand, damit die Lektion von vorn beginnt (mit dem Hinweis auf die vorherige Lektion).
    await resetProgress(page);
    await go(page, '/einstellungen');
    await page.click('[data-testid=font-xlarge]');
    await go(page, '/lektion/e-menschen');
    await page.waitForSelector('[data-testid=lesson], [data-testid=gate-continue]');
    if (await page.locator('[data-testid=gate-continue]').count()) await page.click('[data-testid=gate-continue]');
    await page.waitForSelector('[data-testid=lesson]');
    const layouts = new Set();
    let done = false;
    for (let i = 0; i < 400 && !done; i++) {
      await noHorizontalScroll(page);
      for (const l of await page.locator('[data-testid=explain-table]').evaluateAll((els) => els.map((e) => e.getAttribute('data-layout')))) layouts.add(l);
      if (await page.locator('[data-testid=summary]').count()) done = true;
      else if (await page.locator('[data-testid=final-passed]').count()) await page.click('[data-testid=to-summary]');
      else if (await page.locator('[data-testid=block-done]').count()) await page.click('[data-testid=block-next]');
      else if (await page.locator('[data-testid=exercise]').count()) await answer(page, true);
      else if (await page.locator('[data-testid=step-next]').count()) await page.click('[data-testid=step-next]');
      else await page.waitForTimeout(100);
    }
    assert.ok(done, 'Zusammenfassung nicht erreicht');
    assert.ok(layouts.has('cards'), 'breite Tabelle wurde nicht als Karten gezeigt: ' + [...layouts].join(','));
    // Alle Wortkarten der Lektion mit dem längsten Wort passen ebenfalls („restaurante“)
    await go(page, '/lektion/e-bekannt');
    await page.waitForSelector('[data-testid=lesson], [data-testid=gate-continue]');
    if (await page.locator('[data-testid=gate-continue]').count()) await page.click('[data-testid=gate-continue]');
    await page.waitForSelector('[data-testid=lesson]');
    let longWordSeen = false;
    for (let i = 0; i < 30 && !(await page.locator('[data-testid=exercise]').count()); i++) {
      await noHorizontalScroll(page);
      if ((await page.locator('[data-testid=word-card]').count()) && (await page.textContent('[data-testid=word-card]')).includes('restaurante')) longWordSeen = true;
      await page.click('[data-testid=step-next]');
    }
    assert.ok(longWordSeen, 'Wortkarte „restaurante“ nicht gesehen');
    // Eine A1-Wortlektion mit langen Wörtern („lavavajillas“) und Nomen-Tabelle komplett durchspielen
    await go(page, '/lektion/a1-k-bad-kueche');
    await page.waitForSelector('[data-testid=lesson], [data-testid=gate-continue]');
    if (await page.locator('[data-testid=gate-continue]').count()) await page.click('[data-testid=gate-continue]');
    await page.waitForSelector('[data-testid=lesson]');
    let a1Done = false;
    for (let i = 0; i < 400 && !a1Done; i++) {
      await noHorizontalScroll(page);
      if (await page.locator('[data-testid=summary]').count()) a1Done = true;
      else if (await page.locator('[data-testid=final-passed]').count()) await page.click('[data-testid=to-summary]');
      else if (await page.locator('[data-testid=block-done]').count()) await page.click('[data-testid=block-next]');
      else if (await page.locator('[data-testid=exercise]').count()) await answer(page, true);
      else if (await page.locator('[data-testid=step-next]').count()) await page.click('[data-testid=step-next]');
      else await page.waitForTimeout(100);
    }
    assert.ok(a1Done, 'A1-Lektion: Zusammenfassung nicht erreicht');
    await go(page, '/einstellungen');
    await page.click('[data-testid=font-normal]');
    assert.deepEqual(errors, []);
  });

  test('Grammatik erklärt: Liste, Suche, ausführliche Themenseite mit Farben, Verweisen und Lektionen', async () => {
    const { page, errors } = ctx;
    await go(page, '/');
    await page.click('[data-testid=menu-theory]');
    await page.waitForSelector('[data-testid=theory-topic]');
    await noHorizontalScroll(page);
    const all = await page.locator('[data-testid=theory-topic]').count();
    assert.ok(all >= 2, `nur ${all} Themen`);
    const ids = () => page.$$eval('[data-testid=theory-topic]', (as) => as.map((a) => decodeURIComponent(a.getAttribute('href').split('/grammatik/')[1])));
    // Sortieren: empfohlene Reihenfolge ist Standard – nummeriert, beginnt mit den Leseregeln
    assert.equal(await page.getAttribute('[data-testid=theory-sort-empfohlen]', 'aria-checked'), 'true');
    const path = await ids();
    assert.equal(path[0], 'aussprache');
    assert.equal((await page.textContent('[data-testid=theory-topic-no] >> nth=0')).trim(), '1');
    // nach Schwierigkeit: ein Abschnitt je Stufe mit Themen, andere Reihenfolge als der Lernweg
    await page.click('[data-testid=theory-sort-schwierigkeit]');
    await page.waitForSelector('[data-testid=theory-level]');
    assert.deepEqual(await page.$$eval('[data-testid=theory-level]', (ss) => ss.map((x) => x.getAttribute('data-level'))), ['Einstieg']);
    assert.notDeepEqual(await ids(), path);
    await noHorizontalScroll(page);
    // nach Gruppen
    await page.click('[data-testid=theory-sort-gruppen]');
    await page.waitForSelector('[data-testid=theory-cat]');
    assert.ok((await page.locator('[data-testid=theory-cat]').count()) >= 2);
    // Die Wahl bleibt nach dem Neuladen erhalten
    await page.reload();
    await page.waitForSelector('[data-testid=theory-cat]');
    assert.equal(await page.getAttribute('[data-testid=theory-sort-gruppen]', 'aria-checked'), 'true');
    await page.click('[data-testid=theory-sort-empfohlen]');
    await page.waitForSelector('[data-testid=theory-path]');
    // Suche: Groß/klein und Akzente egal
    await page.fill('[data-testid=theory-search]', 'AUSSPRACHE');
    await page.waitForFunction((n) => document.querySelectorAll('[data-testid=theory-topic]').length < n, all);
    assert.ok((await page.locator('[data-testid=theory-topic]', { hasText: 'Aussprache und Lesen' }).count()) >= 1);
    await page.fill('[data-testid=theory-search]', 'qqqq');
    await page.waitForSelector('[data-testid=theory-empty]');
    await page.fill('[data-testid=theory-search]', '');
    await page.waitForFunction((n) => document.querySelectorAll('[data-testid=theory-topic]').length === n, all);
    // Ausführliche Themenseite
    await page.click('[data-testid=theory-topic]:has-text("Soy und eres")');
    await page.waitForSelector('[data-topic=soy-eres]');
    await page.waitForSelector('[data-testid=role-legend]');
    assert.ok((await page.locator('[data-testid=theory-key] li').count()) >= 2);
    assert.ok((await page.locator('[data-testid=theory-section]').count()) >= 4);
    assert.ok((await page.locator('[data-testid=theory-example]').count()) >= 5);
    assert.ok((await page.locator('[data-layout=slots] .role-v').count()) >= 1, 'Satzbau-Tabelle mit Farbrollen');
    assert.ok((await page.locator('[data-testid=theory-wrong]').count()) >= 1);
    await noHorizontalScroll(page);
    // Position im Lernweg und „Vorheriges / Nächstes Thema“ in der gewählten Reihenfolge
    const i = path.indexOf('soy-eres');
    assert.ok(i > 0, 'soy-eres ist nicht das erste Thema');
    assert.match(await page.textContent('[data-testid=theory-position]'), new RegExp(`Empfohlene Reihenfolge · ${i + 1} / ${path.length}`));
    await page.click('[data-testid=theory-prev]');
    await page.waitForSelector(`[data-topic="${path[i - 1]}"]`);
    await page.click('[data-testid=theory-next]');
    await page.waitForSelector('[data-topic=soy-eres]');
    // Verweis auf ein leicht verwechselbares Thema
    await page.click('[data-testid=theory-confuse-link] >> nth=0');
    await page.waitForFunction(() => {
      const a = document.querySelector('[data-testid=theory-page]');
      return a && a.getAttribute('data-topic') !== 'soy-eres';
    });
    await page.click('[data-testid=nav-back]');
    await page.waitForSelector('[data-testid=theory-search]');
    // Von der Themenseite in die passende Lektion (frischer Lernstand: die vorherige Lektion ist noch nicht gemacht)
    await resetProgress(page);
    await go(page, '/grammatik/soy-eres');
    await page.waitForSelector('[data-topic=soy-eres]');
    await page.click('[data-testid=theory-lesson-link] >> nth=0');
    // Vorherige Lektion noch nicht gemacht: Hinweis, dann trotzdem starten
    await page.click('[data-testid=gate-continue]');
    await page.waitForSelector('[data-testid=intro]');
    // Aus der Lektion zur Themenseite und mit „Zurück zur Lektion“ zurück in die Lektion
    await page.click('[data-testid=lesson-theory-link] >> nth=0');
    await page.waitForSelector('[data-testid=theory-page]');
    assert.match(await page.textContent('[data-testid=nav-back]'), /Zurück zur Lektion/);
    await page.click('[data-testid=nav-back]');
    await page.waitForSelector('[data-testid=intro]');
    assert.deepEqual(errors, []);
  });

  test('Grammatik erklärt: jede Themenseite ohne Rohmarkierungen und ohne Überbreite, auch bei sehr großer Schrift', async () => {
    const { page, errors } = ctx;
    await go(page, '/einstellungen');
    await page.click('[data-testid=font-xlarge]');
    try {
      await go(page, '/grammatik');
      await page.waitForSelector('[data-testid=theory-topic]');
      const ids = await page.$$eval('[data-testid=theory-topic]', (as) => as.map((a) => decodeURIComponent(a.getAttribute('href').split('/grammatik/')[1])));
      for (const id of ids) {
        await go(page, `/grammatik/${id}`);
        await page.waitForSelector(`[data-topic="${id}"]`);
        const text = await page.textContent('[data-testid=theory-page]');
        assert.doesNotMatch(text, /\[[vsadtkn]:|\*\*|`|[{}]/, `Rohmarkierung in ${id}`);
        await noHorizontalScroll(page);
      }
    } finally {
      await go(page, '/einstellungen');
      await page.click('[data-testid=font-normal]');
    }
    assert.deepEqual(errors, []);
  });

  test('Offline: nach dem ersten Laden funktioniert die App ohne Internet', async () => {
    const { page, context } = ctx;
    await go(page, '/');
    await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller !== null, null, { timeout: 15000 }).catch(async () => {
      await page.reload();
      await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 15000 });
    });
    await context.setOffline(true);
    try {
      await page.reload();
      await page.waitForSelector('[data-testid=continue-card]', { timeout: 10000 });
      await page.click('[data-testid=menu-course]');
      await page.waitForSelector('[data-testid=level-einstieg]');
    } finally {
      await context.setOffline(false);
    }
  });

  test('Tippen: Sondertasten, fehlender Akzent zählt mit Hinweis, Satzbau mit ¿…?', async () => {
    const { page, errors } = ctx;
    await resetProgress(page);
    await go(page, '/lektion/e-eres');
    await page.waitForSelector('[data-testid=lesson], [data-testid=gate-continue]');
    if (await page.locator('[data-testid=gate-continue]').count()) await page.click('[data-testid=gate-continue]');
    await page.waitForSelector('[data-testid=lesson]');
    let typed = false;
    let question = false;
    for (let i = 0; i < 300 && !(typed && question); i++) {
      const ex = page.locator('[data-testid=exercise]');
      if (await page.locator('[data-testid=summary]').count()) break;
      if (await page.locator('[data-testid=final-passed]').count()) await page.click('[data-testid=to-summary]');
      else if (await page.locator('[data-testid=block-done]').count()) await page.click('[data-testid=block-next]');
      else if (await ex.count()) {
        const kind = await ex.getAttribute('data-kind');
        const sol = kind === 'order' ? await page.getAttribute('[data-testid=order-answer]', 'data-solution') : null;
        if (kind === 'type') {
          // Sondertasten: Ein „é“ wird an der Cursorstelle eingefügt; mit ⇧ gibt es Großbuchstaben.
          await page.fill('[data-testid=type-input]', 'x');
          await page.locator('[data-testid=special-key]', { hasText: /^é$/ }).click();
          assert.equal(await page.inputValue('[data-testid=type-input]'), 'xé');
          for (const c of ['ñ', 'á', 'é', 'í', 'ó', 'ú', 'ü', '¿', '¡']) assert.equal(await page.locator('[data-testid=special-key]', { hasText: new RegExp(`^${c}$`) }).count(), 1, c);
          await page.click('[data-testid=special-shift]');
          assert.equal(await page.locator('[data-testid=special-key]', { hasText: /^Ñ$/ }).count(), 1);
          await page.click('[data-testid=special-shift]');
          await noHorizontalScroll(page);
          // Ohne Akzent getippt: richtig, aber mit Hinweis
          await page.fill('[data-testid=type-input]', 'el');
          await page.click('[data-testid=check]');
          await page.locator('[data-testid=feedback]').waitFor();
          assert.equal(await page.getAttribute('[data-testid=feedback]', 'data-ok'), '1');
          assert.match(await page.textContent('[data-testid=feedback]'), /Achte auf den Akzent: „él“/);
          await page.click('[data-testid=continue]');
          typed = true;
        } else if (kind === 'order' && sol === 'Eres|de|Madrid') {
          // ¿ und ? sind keine Bausteine: Sie stehen fest außen am Satz.
          assert.equal(await page.locator('[data-testid=tile]').count(), 3);
          for (const t of sol.split('|')) {
            await page.locator('[data-testid=tile]:not([disabled])', { hasText: new RegExp(`^${t}$`) }).first().click();
            assert.equal(await page.textContent('[data-testid=order-start]'), '¿');
          }
          assert.match(await page.textContent('[data-testid=order-answer]'), /¿\s*Eres\s*de\s*Madrid\s*\?/);
          await page.click('[data-testid=check]');
          await page.locator('[data-testid=feedback]').waitFor();
          assert.equal(await page.getAttribute('[data-testid=feedback]', 'data-ok'), '1');
          await page.click('[data-testid=continue]');
          question = true;
        } else await answer(page, true);
      } else if (await page.locator('[data-testid=step-next]').count()) await page.click('[data-testid=step-next]');
      else await page.waitForTimeout(100);
    }
    assert.ok(typed, 'Tipp-Aufgabe nicht erreicht');
    assert.ok(question, 'Satzbau mit ¿…? nicht erreicht');
    assert.deepEqual(errors, []);
  });

  test('Anhören: liest mit spanischer Stimme (es-ES) vor, Ersatzstimme mit Hinweis, Tempo und Ausschalten in den Einstellungen', async () => {
    const context = await ctx.browser.newContext({ ...devices['iPhone 13'] });
    await context.addInitScript(fakeSpeech);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const spoken = () => page.evaluate(() => window.__spoken);
    try {
      // Erste Wortkarte der ersten Lektion: hola, mit Aussprachehilfe
      await go(page, '/');
      await page.click('[data-testid=continue-btn]');
      await page.waitForSelector('[data-testid=intro]');
      await page.click('[data-testid=step-next]');
      await page.waitForSelector('[data-testid=word-card]');
      assert.match(await page.textContent('[data-testid=word-card]'), /Aussprache: \[O-la\]/);
      const btn = page.locator('[data-testid=word-card] [data-testid=speak]');
      assert.equal(await btn.count(), 1);
      assert.equal(await btn.getAttribute('aria-label'), 'Spanische Aussprache anhören');
      const text = await btn.getAttribute('data-speak');
      await btn.click();
      let s = await spoken();
      assert.equal(s.length, 1);
      assert.equal(s[0].text, text);
      assert.equal(s[0].lang, 'es-ES');
      assert.equal(s[0].voice, 'Mónica', 'Stimme aus Spanien statt Spaß-, mexikanischer oder englischer Stimme');
      assert.ok(Math.abs(s[0].rate - 0.9) < 0.001);
      // Sehr große Schrift: Knopf passt auf die Wortkarte
      await go(page, '/einstellungen');
      await page.click('[data-testid=font-xlarge]');
      // Tempo „Langsam“ und „Stimme testen“
      await page.click('[data-testid=speed-langsam]');
      await page.click('[data-testid=speech-test]');
      s = await spoken();
      assert.equal(s[1].text, '¡Hola! Aprendo español.');
      assert.equal(s[1].lang, 'es-ES');
      assert.ok(Math.abs(s[1].rate - 0.6) < 0.001);
      await page.waitForFunction(() => /Die Stimme funktioniert/.test(document.querySelector('[data-testid=speech-info]')?.textContent || ''));
      assert.match(await page.textContent('[data-testid=speech-info]'), /Die Stimme funktioniert ✓ \(Mónica, es-ES\)/);
      const list = await page.textContent('[data-testid=speech-voices]');
      assert.match(list, /Mónica \(Spanien\)/);
      assert.match(list, /Paulina \(es-MX\)/);
      assert.doesNotMatch(list, /Anna|Samantha/);
      await noHorizontalScroll(page);
      await go(page, '/');
      await page.click('[data-testid=continue-btn]');
      await page.waitForSelector('[data-testid=word-card]');
      await noHorizontalScroll(page);
      // Gerät nur mit lateinamerikanischer Stimme: vorlesen mit Ersatzstimme und einmaligem Hinweis
      await page.evaluate(() => {
        window.__voices = 'latam';
      });
      await page.click('[data-testid=word-card] [data-testid=speak]');
      s = await spoken();
      assert.equal(s.length, 3);
      assert.equal(s[2].voice, 'Paulina');
      assert.equal(s[2].lang, 'es-MX');
      assert.match(await page.textContent('[data-testid=speech-notice]'), /keine Stimme aus Spanien/);
      await noHorizontalScroll(page);
      // Gerät ohne spanische Stimme: nichts vorlesen (keine falsche Aussprache), verständlicher Hinweis
      await page.evaluate(() => {
        window.__voices = 'none';
      });
      await page.click('[data-testid=word-card] [data-testid=speak]');
      assert.match(await page.textContent('[data-testid=speech-notice]'), /keine spanische Stimme/);
      assert.equal((await spoken()).length, 3);
      await noHorizontalScroll(page);
      // Ausschalten: kein Lautsprecher-Knopf mehr
      await go(page, '/einstellungen');
      await page.click('[data-testid=toggle-anhoeren]');
      await go(page, '/');
      await page.click('[data-testid=continue-btn]');
      await page.waitForSelector('[data-testid=word-card]');
      assert.equal(await page.locator('[data-testid=speak]').count(), 0);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  });

  test('Ladefehler: verständliche Meldung, „Erneut versuchen“ lädt die App', async () => {
    // Eigener Browser-Kontext ohne Service Worker, damit das Stufen-Paket wirklich fehlen kann.
    const context = await ctx.browser.newContext({ ...devices['iPhone 13'], serviceWorkers: 'block' });
    const page = await context.newPage();
    try {
      let block = true;
      await context.route(/\/assets\/a2-[^/]*\.js$/, (route) => (block ? route.abort() : route.continue()));
      await page.goto(BASE);
      await page.getByText('Die Lektionen konnten nicht geladen werden.').waitFor({ timeout: 10000 });
      await noHorizontalScroll(page);
      block = false;
      await page.getByRole('button', { name: 'Erneut versuchen' }).click();
      await page.waitForSelector('[data-testid=continue-card]', { timeout: 10000 });
    } finally {
      await context.close();
    }
  });
});
