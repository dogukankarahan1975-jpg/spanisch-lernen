// Gemeinsame Hilfen für die Browser-Tests (Playwright, iPhone-Viewport).
// Die Tests laufen gegen den E2E-Build (npm run build:e2e), in dem richtige Antworten
// als data-Attribute markiert sind, damit die Tests Lektionen automatisch lösen können.
const { chromium, devices } = require('playwright');

const BASE = process.env.E2E_URL || 'http://localhost:4174/spanisch-lernen/';

async function launch() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ ...devices['iPhone 13'] });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`console: ${m.text()}`);
  });
  return { browser, context, page, errors };
}

async function go(page, hash) {
  await page.goto(`${BASE}#${hash}`);
  await page.waitForLoadState('domcontentloaded');
}

/** Beantwortet die aktuelle Übung (richtig oder absichtlich falsch) und klickt „Weiter“. */
async function answer(page, correct = true) {
  const ex = page.locator('[data-testid=exercise]');
  await ex.waitFor();
  const kind = await ex.getAttribute('data-kind');
  if (kind === 'choice' || kind === 'tf') {
    const sel = kind === 'choice' ? '[data-testid=option]' : '[data-testid^=tf-]';
    if (correct) await page.click(`${sel}[data-correct="1"]`);
    else await page.locator(`${sel}:not([data-correct])`).first().click();
  } else if (kind === 'match') {
    const n = await page.locator('[data-testid=match-l]').count();
    if (!correct) {
      // erst ein falsches Paar
      const l0 = await page.locator('[data-testid=match-l]').first().getAttribute('data-pair');
      const other = page.locator(`[data-testid=match-r]:not([data-pair="${l0}"])`).first();
      await page.locator('[data-testid=match-l]').first().click();
      await other.click();
      await page.waitForTimeout(500);
    }
    for (let i = 0; i < n; i++) {
      const left = page.locator('[data-testid=match-l]:not([disabled])').first();
      const p = await left.getAttribute('data-pair');
      await left.click();
      await page.click(`[data-testid=match-r][data-pair="${p}"]`);
    }
  } else if (kind === 'order') {
    const sol = await page.getAttribute('[data-testid=order-answer]', 'data-solution');
    const tiles = sol.split('|');
    if (!correct) tiles.reverse();
    for (const t of tiles) {
      await page.locator('[data-testid=tile]:not([disabled])', { hasText: t }).filter({ hasText: new RegExp(`^${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).first().click();
    }
    await page.click('[data-testid=check]');
  } else if (kind === 'error') {
    if (correct) await page.click('[data-testid=token][data-correct="1"]');
    else await page.locator('[data-testid=token]:not([data-correct])').first().click();
  } else if (kind === 'spell') {
    const sol = await page.getAttribute('[data-testid=spell-answer]', 'data-solution');
    const chars = sol.split('');
    if (!correct) chars.reverse();
    for (const c of chars) {
      await page.locator('[data-testid=letter]:not([disabled])', { hasText: c }).filter({ hasText: new RegExp(`^${c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).first().click();
    }
    await page.click('[data-testid=check]');
  } else if (kind === 'type') {
    const sol = await page.getAttribute('[data-testid=type-input]', 'data-solution');
    await page.fill('[data-testid=type-input]', correct ? sol : 'xyz');
    await page.click('[data-testid=check]');
  } else {
    throw new Error(`Unbekannte Übungsart: ${kind}`);
  }
  await page.locator('[data-testid=feedback]').waitFor();
  const ok = (await page.getAttribute('[data-testid=feedback]', 'data-ok')) === '1';
  await page.click('[data-testid=continue]');
  return { kind, ok };
}

/**
 * Spielt eine Lektion durch. `wrongEvery`: jede n-te Übung absichtlich falsch (0 = nie).
 * Gibt Statistiken zurück. Stoppt bei der Zusammenfassung.
 */
async function playLesson(page, { wrongEvery = 0, maxSteps = 400, failFinal = false } = {}) {
  let answered = 0;
  let wrong = 0;
  const kinds = {};
  for (let i = 0; i < maxSteps; i++) {
    if (await page.locator('[data-testid=summary]').count()) return { answered, wrong, kinds, done: true };
    if (await page.locator('[data-testid=final-passed]').count()) {
      await page.click('[data-testid=to-summary]');
      continue;
    }
    if (await page.locator('[data-testid=final-failed]').count()) return { answered, wrong, kinds, failed: true };
    if (await page.locator('[data-testid=gate-continue]').count()) {
      await page.click('[data-testid=gate-continue]');
      continue;
    }
    if (await page.locator('[data-testid=block-done]').count()) {
      await page.click('[data-testid=block-next]');
      continue;
    }
    if (await page.locator('[data-testid=exercise]').count()) {
      const stepType = await page.getAttribute('[data-testid=lesson]', 'data-steptype');
      const isFinal = (await page.locator('[data-testid=block-progress]').textContent()).startsWith('Abschlusskontrolle');
      const makeWrong = (failFinal && isFinal) || (wrongEvery > 0 && !isFinal && (answered + 1) % wrongEvery === 0);
      const r = await answer(page, !makeWrong);
      kinds[r.kind] = (kinds[r.kind] || 0) + 1;
      answered++;
      if (!r.ok) wrong++;
      void stepType;
      continue;
    }
    if (await page.locator('[data-testid=step-next]').count()) {
      await page.click('[data-testid=step-next]');
      continue;
    }
    await page.waitForTimeout(100);
  }
  throw new Error('Lektion nicht beendet');
}

module.exports = { launch, go, answer, playLesson, BASE };
