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
 * window.__noGerman = true simuliert ein Gerät ohne deutsche Stimme.
 */
function fakeSpeech() {
  window.__spoken = [];
  const voices = [
    { name: 'Samantha', lang: 'en-US', localService: true, default: true, voiceURI: 'Samantha' },
    { name: 'Eddy (Deutsch (Deutschland))', lang: 'de-DE', localService: true, default: false, voiceURI: 'Eddy' },
    { name: 'Anna', lang: 'de-DE', localService: true, default: false, voiceURI: 'Anna' },
  ];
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
    getVoices: () => (window.__noGerman ? voices.filter((v) => !v.lang.startsWith('de')) : voices),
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
  await go(page, '/ayarlar');
  await page.click('[data-testid=reset-open]');
  await page.click('[data-testid=dialog-confirm]');
}

async function noHorizontalScroll(page) {
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  assert.ok(sw <= iw + 1, `horizontaler Scroll: ${sw} > ${iw}`);
}

describe('Ich lerne Spanisch – Browser-Tests', () => {
  test('Startseite: Türkçe, Hauptmenü, keine Fehler', async () => {
    const { page, errors } = ctx;
    await go(page, '/');
    assert.equal(await page.getAttribute('html', 'lang'), 'de');
    await page.waitForSelector('[data-testid=continue-card]');
    assert.match(await page.textContent('[data-testid=continue-card]'), /Merhaba! Almanca öğrenmeye devam edelim\./);
    assert.match(await page.textContent('[data-testid=continue-btn]'), /İlk derse başla/);
    for (const id of ['menu-course', 'menu-review', 'menu-test', 'menu-theory', 'menu-learned']) assert.equal(await page.locator(`[data-testid=${id}]`).count(), 1);
    await noHorizontalScroll(page);
    assert.deepEqual(errors, []);
  });

  test('Navigation: Menüs, Zurück und Ana sayfa führen nie ins Leere', async () => {
    const { page } = ctx;
    await go(page, '/');
    await page.click('[data-testid=menu-course]');
    await page.waitForSelector('[data-testid=level-einstieg]');
    await noHorizontalScroll(page);
    await page.click('[data-testid=level-einstieg]');
    await page.waitForSelector('[data-testid=chapter-e1]');
    await page.click('[data-testid=chapter-e1]');
    await page.waitForSelector('[data-testid=lesson-e-hola]');
    await noHorizontalScroll(page);
    await page.click('[data-testid=lesson-e-hola]');
    await page.waitForSelector('[data-testid=intro]');
    await page.click('[data-testid=nav-back]');
    await page.waitForSelector('[data-testid=lesson-e-hola]');
    await page.click('[data-testid=nav-home]');
    await page.waitForSelector('[data-testid=continue-card]');
    // Alle Hauptbereiche und ihr Zurück-Knopf
    for (const [menu, marker] of [
      ['menu-review', 'h1:has-text("Tekrar et")'],
      ['menu-test', 'h1:has-text("Test yap")'],
      ['menu-theory', 'h1:has-text("Konu anlatımı")'],
      ['menu-learned', 'h1:has-text("Öğrendiklerim")'],
      ['home-settings', 'h1:has-text("Ayarlar")'],
      ['home-help', 'h1:has-text("Yardım")'],
    ]) {
      await go(page, '/');
      await page.click(`[data-testid=${menu}]`);
      await page.waitForSelector(marker);
      await noHorizontalScroll(page);
      await page.click('[data-testid=nav-back]');
      await page.waitForSelector('[data-testid=continue-card]');
    }
    // Stufen, die noch geschrieben werden, zeigen eine geplante Lektion mit Hinweis statt Übungen
    await go(page, '/ders/a1-plan');
    await page.waitForSelector('text=A1 wird gerade geschrieben');
    assert.equal(await page.locator('text=Bu ders hazırlanıyor').count(), 1);
    assert.equal(await page.locator('[data-testid=intro]').count(), 0);
    // Unbekannte Adresse
    await go(page, '/bu-sayfa-yok');
    await page.waitForSelector('text=Bu sayfa bulunamadı');
    await page.click('text=Ana sayfaya dön');
    await page.waitForSelector('[data-testid=continue-card]');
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
    assert.match(await page.textContent('[data-testid=summary]'), /Ders tamamlandı!/);
    assert.match(await page.textContent('[data-testid=summary]'), /Zorlandığın yerler/);
    // Status im Kapitel
    await go(page, '/bolum/e1');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-hola]', 'data-state'), 'completed');
    // Startseite zeigt die nächste Lektion
    await go(page, '/');
    assert.match(await page.textContent('[data-testid=continue-title]'), /Ich bin … – Soy …/);
    assert.match(await page.textContent('[data-testid=continue-btn]'), /Dersime devam et/);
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
    assert.match(await page.textContent('[data-testid=continue-card]'), /Kaldığın ders/);
    await page.click('[data-testid=continue-btn]');
    await page.waitForSelector('[data-testid=lesson]');
    assert.equal(await page.getAttribute('[data-testid=lesson]', 'data-step'), step);
  });

  test('Abschlusskontrolle nicht bestanden → neuer Versuch möglich, Lektion nicht abgeschlossen', async () => {
    const { page } = ctx;
    await go(page, '/ders/e-soy');
    await page.waitForSelector('[data-testid=lesson]');
    const r = await playLesson(page, { failFinal: true });
    assert.ok(r.failed, 'Kontrolle hätte nicht bestanden werden dürfen');
    assert.match(await page.textContent('[data-testid=final-failed]'), /Henüz tamam değil/);
    await go(page, '/bolum/e2');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-soy]', 'data-state'), 'started');
    await go(page, '/ders/e-soy');
    await page.click('[data-testid=final-retry]');
    const r2 = await playLesson(page, {});
    assert.ok(r2.done);
    await go(page, '/bolum/e2');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-soy]', 'data-state'), 'completed');
  });

  test('Tekrar et: Tageswiederholung bis zum Ende', async () => {
    const { page } = ctx;
    await go(page, '/tekrar');
    await page.click('[data-testid=review-due]');
    await page.waitForSelector('[data-testid=session-review]');
    for (let i = 0; i < 40 && !(await page.locator('[data-testid=review-done]').count()); i++) {
      await answer(page, i % 4 !== 0);
    }
    await page.waitForSelector('[data-testid=review-done]');
    assert.match(await page.textContent('[data-testid=review-done]'), /Tekrar bitti!/);
    await page.click('[data-testid=review-finish]');
    await page.waitForSelector('h1:has-text("Tekrar et")');
    // Bereichs-Auswahl (Kapitel)
    await page.click('[data-testid=review-pick-chapter]');
    await page.click('[data-testid=pick-chapter-e1]');
    await page.waitForSelector('[data-testid=session-review]');
    await page.click('[data-testid=session-end]');
    await page.click('[data-testid=dialog-confirm]');
    await page.waitForSelector('h1:has-text("Tekrar et")');
  });

  test('Test yap: Genel test, Ergebnis, Vergleich und Wiederholung', async () => {
    const { page } = ctx;
    await go(page, '/test');
    await page.click('[data-testid=size-10]');
    await page.click('[data-testid=test-all]');
    await page.waitForSelector('[data-testid=session-test]');
    for (let i = 0; i < 10; i++) await answer(page, i % 3 !== 0);
    await page.waitForSelector('[data-testid=test-result]');
    const pct = await page.textContent('[data-testid=result-percent]');
    assert.match(pct, /%\d+/);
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

  test('Öğrendiklerim und Kelime listem zeigen den Lernstand', async () => {
    const { page } = ctx;
    await go(page, '/ogrendiklerim');
    await page.waitForSelector('[data-testid=learned-words]');
    assert.match(await page.textContent('[data-testid=learned-lessons]'), /Tamamlanan dersler/);
    await page.click('[data-testid=learned-wordlist]');
    await page.waitForSelector('[data-testid=word-list]');
    assert.ok((await page.locator('[data-testid=word-list] > div').count()) >= 10);
    await page.fill('[data-testid=word-search]', 'gracias');
    assert.equal(await page.locator('[data-testid=word-list] > div').count(), 1);
  });

  test('Ayarlar: Schriftgröße, Okunuş, Sicherung und Wiederherstellung', async () => {
    const { page } = ctx;
    await go(page, '/ayarlar');
    await page.click('[data-testid=font-xlarge]');
    assert.equal(await page.getAttribute('html', 'data-font'), 'xlarge');
    await noHorizontalScroll(page);
    await page.click('[data-testid=font-normal]');
    // Okunuş ausschalten → auf Wortliste nicht mehr sichtbar
    await page.click('[data-testid=toggle-okunus]');
    await go(page, '/ogrendiklerim/kelimeler');
    assert.equal(await page.locator('text=okunuşu').count(), 0);
    await go(page, '/ayarlar');
    await page.click('[data-testid=toggle-okunus]');
    // Sicherung als Text, alles löschen, wiederherstellen
    await page.click('[data-testid=backup-show-code]');
    const code = await page.inputValue('[data-testid=backup-code]');
    assert.ok(code.includes('ich-lerne-spanisch'));
    await page.click('[data-testid=reset-open]');
    await page.click('[data-testid=dialog-confirm]');
    await go(page, '/bolum/e1');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-hola]', 'data-state'), 'new');
    await go(page, '/ayarlar');
    await page.click('[data-testid=backup-paste-open]');
    await page.fill('[data-testid=backup-paste]', code);
    await page.click('[data-testid=backup-paste-apply]');
    await page.click('[data-testid=dialog-confirm]');
    await go(page, '/bolum/e1');
    assert.equal(await page.getAttribute('[data-testid=lesson-e-hola]', 'data-state'), 'completed');
    // Fehlerhafte Sicherung
    await go(page, '/ayarlar');
    await page.click('[data-testid=backup-paste-open]');
    await page.fill('[data-testid=backup-paste]', '{"app":"x"}');
    await page.click('[data-testid=backup-paste-apply]');
    await page.waitForSelector('[data-testid=backup-error]');
  });

  test('Sehr große Schrift: ganze Lektion ohne Überbreite, breite Tabellen als Karten', async () => {
    const { page, errors } = ctx;
    // Frischer Lernstand, damit die Lektion von vorn beginnt (mit dem Hinweis auf die vorherige Lektion).
    await resetProgress(page);
    await go(page, '/ayarlar');
    await page.click('[data-testid=font-xlarge]');
    await go(page, '/ders/e-soy');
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
    // Alle Wortkarten der ersten Lektion passen ebenfalls (längste Wendung: „buenas noches“)
    await go(page, '/ders/e-hola');
    await page.waitForSelector('[data-testid=lesson], [data-testid=gate-continue]');
    if (await page.locator('[data-testid=gate-continue]').count()) await page.click('[data-testid=gate-continue]');
    await page.waitForSelector('[data-testid=lesson]');
    let longWordSeen = false;
    for (let i = 0; i < 30 && !(await page.locator('[data-testid=exercise]').count()); i++) {
      await noHorizontalScroll(page);
      if ((await page.locator('[data-testid=word-card]').count()) && (await page.textContent('[data-testid=word-card]')).includes('buenas noches')) longWordSeen = true;
      await page.click('[data-testid=step-next]');
    }
    assert.ok(longWordSeen, 'Wortkarte „buenas noches“ nicht gesehen');
    await go(page, '/ayarlar');
    await page.click('[data-testid=font-normal]');
    assert.deepEqual(errors, []);
  });

  test('Konu anlatımı: Liste, Suche, ausführliche Themenseite mit Farben, Verweisen und Lektionen', async () => {
    const { page, errors } = ctx;
    await go(page, '/');
    await page.click('[data-testid=menu-theory]');
    await page.waitForSelector('[data-testid=theory-topic]');
    await noHorizontalScroll(page);
    const all = await page.locator('[data-testid=theory-topic]').count();
    assert.ok(all >= 2, `nur ${all} Themen`);
    const ids = () => page.$$eval('[data-testid=theory-topic]', (as) => as.map((a) => decodeURIComponent(a.getAttribute('href').split('/konular/')[1])));
    // Sıralama: empfohlene Reihenfolge ist Standard – nummeriert, beginnt mit den Leseregeln
    assert.equal(await page.getAttribute('[data-testid=theory-sort-onerilen]', 'aria-checked'), 'true');
    const path = await ids();
    assert.equal(path[0], 'aussprache');
    assert.equal((await page.textContent('[data-testid=theory-topic-no] >> nth=0')).trim(), '1');
    // nach Schwierigkeit: ein Abschnitt je Stufe mit Themen, andere Reihenfolge als der Lernweg
    await page.click('[data-testid=theory-sort-zorluk]');
    await page.waitForSelector('[data-testid=theory-level]');
    assert.deepEqual(await page.$$eval('[data-testid=theory-level]', (ss) => ss.map((x) => x.getAttribute('data-level'))), ['Einstieg']);
    assert.notDeepEqual(await ids(), path);
    await noHorizontalScroll(page);
    // nach Gruppen
    await page.click('[data-testid=theory-sort-grup]');
    await page.waitForSelector('[data-testid=theory-cat]');
    assert.ok((await page.locator('[data-testid=theory-cat]').count()) >= 2);
    // Die Wahl bleibt nach dem Neuladen erhalten
    await page.reload();
    await page.waitForSelector('[data-testid=theory-cat]');
    assert.equal(await page.getAttribute('[data-testid=theory-sort-grup]', 'aria-checked'), 'true');
    await page.click('[data-testid=theory-sort-onerilen]');
    await page.waitForSelector('[data-testid=theory-path]');
    // Suche: Groß/klein egal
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
    // Position im Lernweg und „Önceki / Sonraki konu“ in der gewählten Reihenfolge
    const i = path.indexOf('soy-eres');
    assert.ok(i > 0, 'soy-eres ist nicht das erste Thema');
    assert.match(await page.textContent('[data-testid=theory-position]'), new RegExp(`Önerilen sıra · ${i + 1} / ${path.length}`));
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
    await go(page, '/konular/soy-eres');
    await page.waitForSelector('[data-topic=soy-eres]');
    await page.click('[data-testid=theory-lesson-link] >> nth=0');
    // Vorherige Lektion noch nicht gemacht: Hinweis, dann trotzdem starten
    await page.click('[data-testid=gate-continue]');
    await page.waitForSelector('[data-testid=intro]');
    // Aus der Lektion zur Themenseite und mit „Derse dön“ zurück in die Lektion
    await page.click('[data-testid=lesson-theory-link] >> nth=0');
    await page.waitForSelector('[data-testid=theory-page]');
    assert.match(await page.textContent('[data-testid=nav-back]'), /Derse dön/);
    await page.click('[data-testid=nav-back]');
    await page.waitForSelector('[data-testid=intro]');
    assert.deepEqual(errors, []);
  });

  test('Konu anlatımı: jede Themenseite ohne Rohmarkierungen und ohne Überbreite, auch bei sehr großer Schrift', async () => {
    const { page, errors } = ctx;
    await go(page, '/ayarlar');
    await page.click('[data-testid=font-xlarge]');
    try {
      await go(page, '/konular');
      await page.waitForSelector('[data-testid=theory-topic]');
      const ids = await page.$$eval('[data-testid=theory-topic]', (as) => as.map((a) => decodeURIComponent(a.getAttribute('href').split('/konular/')[1])));
      for (const id of ids) {
        await go(page, `/konular/${id}`);
        await page.waitForSelector(`[data-topic="${id}"]`);
        const text = await page.textContent('[data-testid=theory-page]');
        assert.doesNotMatch(text, /\[[vsadgtkn]:|\*\*|`|[{}]/, `Rohmarkierung in ${id}`);
        await noHorizontalScroll(page);
      }
    } finally {
      await go(page, '/ayarlar');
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

  test('Aussprache: Lautsprecher-Knopf liest mit deutscher Stimme vor, Tempo und Ausschalten in den Ayarlar', async () => {
    const context = await ctx.browser.newContext({ ...devices['iPhone 13'] });
    await context.addInitScript(fakeSpeech);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const spoken = () => page.evaluate(() => window.__spoken);
    try {
      // Erste Wortkarte der ersten Lektion
      await go(page, '/');
      await page.click('[data-testid=continue-btn]');
      await page.waitForSelector('[data-testid=intro]');
      await page.click('[data-testid=step-next]');
      await page.waitForSelector('[data-testid=word-card]');
      const btn = page.locator('[data-testid=word-card] [data-testid=speak]');
      assert.equal(await btn.count(), 1);
      const text = await btn.getAttribute('data-speak');
      await btn.click();
      let s = await spoken();
      assert.equal(s.length, 1);
      assert.equal(s[0].text, text);
      assert.equal(s[0].lang, 'de-DE');
      assert.equal(s[0].voice, 'Anna', 'deutsche Standardstimme statt Spaß- oder englischer Stimme');
      assert.ok(Math.abs(s[0].rate - 0.9) < 0.001);
      // Sehr große Schrift: Knopf passt auf die Wortkarte
      await go(page, '/ayarlar');
      await page.click('[data-testid=font-xlarge]');
      // Tempo „Yavaş“ und „Sesi dene“
      await page.click('[data-testid=speed-yavas]');
      await page.click('[data-testid=speech-test]');
      s = await spoken();
      assert.equal(s[1].text, 'Guten Tag! Ich lerne Deutsch.');
      assert.ok(Math.abs(s[1].rate - 0.6) < 0.001);
      await page.waitForFunction(() => /Ses çalışıyor/.test(document.querySelector('[data-testid=speech-info]')?.textContent || ''));
      assert.match(await page.textContent('[data-testid=speech-info]'), /Ses çalışıyor ✓ \(Anna, de-DE\)/);
      assert.match(await page.textContent('[data-testid=speech-voices]'), /Anna/);
      await noHorizontalScroll(page);
      await go(page, '/');
      await page.click('[data-testid=continue-btn]');
      await page.waitForSelector('[data-testid=word-card]');
      await noHorizontalScroll(page);
      // Gerät ohne deutsche Stimme: nichts vorlesen (keine falsche Aussprache), verständlicher Hinweis
      await page.evaluate(() => {
        window.__noGerman = true;
      });
      await page.click('[data-testid=word-card] [data-testid=speak]');
      assert.match(await page.textContent('[data-testid=speech-notice]'), /Almanca ses bulunamadı/);
      assert.equal((await spoken()).length, 2);
      await noHorizontalScroll(page);
      // Ausschalten: kein Lautsprecher-Knopf mehr
      await go(page, '/ayarlar');
      await page.click('[data-testid=toggle-ses]');
      await go(page, '/');
      await page.click('[data-testid=continue-btn]');
      await page.waitForSelector('[data-testid=word-card]');
      assert.equal(await page.locator('[data-testid=speak]').count(), 0);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  });

  test('Ladefehler: verständliche Meldung, „Tekrar dene“ lädt die App', async () => {
    // Eigener Browser-Kontext ohne Service Worker, damit das Stufen-Paket wirklich fehlen kann.
    const context = await ctx.browser.newContext({ ...devices['iPhone 13'], serviceWorkers: 'block' });
    const page = await context.newPage();
    try {
      let block = true;
      await context.route(/\/assets\/a2-[^/]*\.js$/, (route) => (block ? route.abort() : route.continue()));
      await page.goto(BASE);
      await page.getByText('Dersler yüklenemedi.').waitFor({ timeout: 10000 });
      await noHorizontalScroll(page);
      block = false;
      await page.getByRole('button', { name: 'Tekrar dene' }).click();
      await page.waitForSelector('[data-testid=continue-card]', { timeout: 10000 });
    } finally {
      await context.close();
    }
  });
});
