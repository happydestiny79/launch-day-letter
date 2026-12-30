// Accessibility smoke for The Launch Day Letter.
// Drives the full loop and checks accessible names/labels, one h1 per screen,
// no duplicate IDs, a main landmark, and keyboard focus at both viewports.
// Usage: node scripts/a11y.mjs --base-url <url>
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

const letter = `Dear Eli,

You will not believe what is happening in Titusville. The Saturn V rocket lifted off and headed to the moon.

Your friend,
Nia`;

const label = `This letter tells us how children watched the Apollo 11 launch in 1969. It shows that space travel was a big event that brought families together.`;

async function clickButton(page, name, timeout = 10000) {
  await page.getByRole('button', { name }).first().click({ timeout });
}

async function waitText(page, text, timeout = 10000) {
  await page.getByText(text, { exact: false }).first().waitFor({ state: 'visible', timeout });
}

async function audit(page, screen) {
  return page.evaluate((screenName) => {
    const issues = [];
    const textOf = (el) => (el.textContent || '').replace(/\s+/g, ' ').trim();
    const labelledByIds = (el) => {
      const ids = (el.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
      return ids
        .map((id) => document.getElementById(id)?.textContent || '')
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
    };
    const nameOf = (el) => {
      const aria = el.getAttribute('aria-label')?.trim();
      if (aria) return aria;
      const labelled = labelledByIds(el);
      if (labelled) return labelled;
      if (el.tagName.toLowerCase() === 'svg') {
        const title = el.querySelector('title')?.textContent?.trim();
        if (title) return title;
      }
      return textOf(el);
    };

    for (const el of document.querySelectorAll('button, a[href]')) {
      if (!nameOf(el)) issues.push(`${el.tagName.toLowerCase()} without accessible name`);
    }

    for (const el of document.querySelectorAll('svg[role="img"], img')) {
      if (el.tagName.toLowerCase() === 'img') {
        if (el.hasAttribute('alt')) continue;
        issues.push('img without alt');
        continue;
      }
      if (!nameOf(el)) issues.push(`${el.tagName.toLowerCase()} without accessible name`);
    }

    for (const el of document.querySelectorAll('textarea, input')) {
      const id = el.id;
      const labelled = el.getAttribute('aria-label')?.trim() || labelledByIds(el);
      const hasLabel =
        labelled ||
        (id && document.querySelector(`label[for="${CSS.escape(id)}"]`)) ||
        el.closest('label');
      if (!hasLabel) issues.push(`${el.tagName.toLowerCase()}#${id || '(no id)'} without label`);
    }

    const h1s = [...document.querySelectorAll('h1')];
    if (h1s.length !== 1) issues.push(`expected 1 h1, found ${h1s.length}`);
    else if (!textOf(h1s[0])) issues.push('h1 is empty');

    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    if (duplicates.length) issues.push(`duplicate IDs: ${[...new Set(duplicates)].join(', ')}`);

    if (!document.documentElement.lang) issues.push('missing html lang');
    if (!document.querySelector('main')) issues.push('missing main landmark');

    return { screen: screenName, issues };
  }, screen);
}

async function checkFocus(page, screen) {
  return page.evaluate((screenName) => {
    const el = document.activeElement;
    if (!el || el === document.body) {
      return { screen: screenName, issue: 'no keyboard focus after Tab' };
    }
    if (el.matches('h1[tabindex="-1"]')) {
      return { screen: screenName, issue: 'keyboard focus stayed on the programmatic h1' };
    }
    const name =
      el.getAttribute('aria-label')?.trim() ||
      (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    return { screen: screenName, tag: el.tagName.toLowerCase(), name };
  }, screen);
}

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

    const screens = [];
    async function check(screen) {
      const auditResult = await audit(page, screen);
      await page.keyboard.press('Tab');
      const focus = await checkFocus(page, screen);
      if (focus.issue) auditResult.issues.push(focus.issue);
      if (auditResult.issues.length) {
        throw new Error(`${vp.name} / ${screen}: ${auditResult.issues.join('; ')}`);
      }
      screens.push({ screen, focus: { tag: focus.tag, name: focus.name } });
    }

    await check('title');
    await clickButton(page, /Start the job/);
    await check('briefing');
    await clickButton(page, /Read Nia/);
    await check('letter');
    await clickButton(page, /Investigate 3 sources/);

    for (let i = 0; i < 3; i += 1) {
      await check(`source ${i + 1}`);
      if (i === 0) {
        await page.locator('.option').nth(1).click();
        await waitText(page, /Try again\./);
        await page.locator('.option').first().click();
      } else {
        await page.locator('.option').first().click();
      }
      await waitText(page, /That.s right\./);
      if (i < 2) {
        await clickButton(page, /Next source/);
      } else {
        await clickButton(page, /Write Nia/);
      }
    }

    await page.locator('#letter').waitFor({ state: 'visible', timeout: 10000 });
    await check('write');
    await page.locator('#letter').fill(letter);
    await clickButton(page, /Check my letter/);
    await waitText(page, /Your letter is ready\./);
    await clickButton(page, /Deliver the letter/);
    await page.getByRole('heading', { name: /The letter is on its way/ }).first().waitFor({ state: 'visible', timeout: 10000 });
    await check('deliver');

    await clickButton(page, /Add the letter to the museum/);
    await page.locator('#label').waitFor({ state: 'visible', timeout: 10000 });
    await check('museum');
    await page.locator('#label').fill(label);
    await clickButton(page, /Check my label/);
    await waitText(page, /Your label is ready\./);
    await clickButton(page, /Seal the exhibit/);
    await page.getByRole('heading', { name: /The Launch Day Letter is ready/ }).first().waitFor({ state: 'visible', timeout: 10000 });
    await check('complete');

    if (errors.length) throw new Error(`${vp.name} console/page errors:\n${errors.join('\n')}`);

    results.push({ viewport: vp.name, screens, consoleErrors: errors.length });
    await context.close();
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify({ baseUrl, results }, null, 2));