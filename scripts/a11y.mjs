// Accessibility smoke for The Launch Day Letter.
// Usage: node scripts/a11y.mjs --base-url <url>
// Uses Playwright; checks accessible names, labels, headings, duplicate IDs and keyboard focus.
import { chromium } from 'playwright';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--')
    ? process.argv[i + 1]
    : fallback;
};

const baseUrl = arg('base-url', 'http://127.0.0.1:8000/');
const viewports = [
  { name: 'phone', width: 390, height: 844, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, hasTouch: false, isMobile: false },
];

const browser = await chromium.launch();
const results = [];

try {
  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.deviceScaleFactor,
      hasTouch: vp.hasTouch,
      isMobile: vp.isMobile,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(`pageerror: ${error}`));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });

    await page.goto(baseUrl, { waitUntil: 'load', timeout: 30000 });
    await page.getByRole('button', { name: /Start the job/ }).first().waitFor({ state: 'visible', timeout: 10000 });

    const issues = await page.evaluate(() => {
      const out = [];
      const unnamedControls = [...document.querySelectorAll('button, a[href]')]
        .filter((el) => !(el.getAttribute('aria-label')?.trim() || el.textContent?.trim()))
        .map((el) => `${el.tagName.toLowerCase()} without accessible name`);
      if (unnamedControls.length) out.push(...unnamedControls);

      const unnamedMedia = [...document.querySelectorAll('svg[role="img"], img')]
        .filter((el) => !el.getAttribute('aria-label') && !el.querySelector('title')?.textContent?.trim())
        .map((el) => `${el.tagName.toLowerCase()} without accessible name`);
      if (unnamedMedia.length) out.push(...unnamedMedia);

      const unlabeledFields = [...document.querySelectorAll('textarea, input')]
        .filter((el) => {
          if (el.getAttribute('aria-label')?.trim() || el.getAttribute('aria-labelledby')?.trim()) return false;
          const id = el.id;
          if (id && document.querySelector(`label[for="${CSS.escape(id)}"]`)) return false;
          return !el.closest('label');
        })
        .map((el) => `${el.tagName.toLowerCase()}#${el.id || '(no id)'} without label`);
      if (unlabeledFields.length) out.push(...unlabeledFields);

      const h1 = document.querySelectorAll('h1').length;
      if (h1 !== 1) out.push(`expected 1 h1, found ${h1}`);

      const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
      const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
      if (duplicates.length) out.push(`duplicate IDs: ${[...new Set(duplicates)].join(', ')}`);

      return out;
    });

    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el) return null;
      return {
        tag: el.tagName.toLowerCase(),
        text: (el.textContent || '').trim().slice(0, 60),
        label: el.getAttribute('aria-label'),
      };
    });

    if (issues.length) throw new Error(`${vp.name}: ${issues.join('; ')}`);
    if (errors.length) throw new Error(`${vp.name} console/page errors:\n${errors.join('\n')}`);
    if (!focused) throw new Error(`${vp.name}: no keyboard focus after Tab`);

    results.push({ viewport: vp.name, h1: await page.locator('h1').count(), focused, consoleErrors: 0 });
    await context.close();
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify({ baseUrl, results }, null, 2));