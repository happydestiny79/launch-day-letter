// Full-loop playtest for The Launch Day Letter: three levels plus the series completion.
// Usage: node scripts/playtest.mjs --base-url <url> --out-dir <dir>
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { PNG } from 'pngjs';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--')
    ? process.argv[i + 1]
    : fallback;
};

const baseUrl = arg('base-url', 'http://127.0.0.1:8000/');
const outDir = arg('out-dir', 'shots');

const viewports = [
  { name: 'phone', width: 390, height: 844, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, hasTouch: false, isMobile: false },
];

const levels = [
  {
    key: 'launch',
    title: 'The Launch Day Letter is ready',
    continue: /Continue to The Moon Landing/,
    certificateName: 'The Launch Day Letter',
    letter: `Dear Eli,

You will not believe what is happening in Titusville. The Saturn V rocket lifted off and headed to the moon.

Your friend,
Nia`,
    label: `This letter tells us how children watched the Apollo 11 launch in 1969. It shows that space travel was a big event that brought families together.`,
  },
  {
    key: 'moon',
    title: 'The Moon Landing Letter is ready',
    continue: /Continue to The Return/,
    certificateName: 'The Moon Landing Letter',
    letter: `Dear Eli,

You will not believe what happened on the moon. The lunar module landed, and two astronauts walked on the surface. They landed in the Sea of Tranquility on July 20, 1969.

Your friend,
Nia`,
    label: `This letter tells us how children watched the moon landing in 1969. It shows the lunar module landing at the Sea of Tranquility and two astronauts walking on the moon.`,
  },
  {
    key: 'return',
    title: 'The Launch Day Letter series is complete',
    continue: null,
    certificateName: 'The Launch Day Letter series',
    letter: `Dear Eli,

You will not believe how the Apollo 11 crew came home. Their capsule splashed down in the Pacific, and a recovery ship waited nearby. They came home safely on July 24, 1969.

Your friend,
Nia`,
    label: `This letter tells us how children followed the Apollo 11 crew’s return in 1969. It shows the capsule splashing down in the Pacific and the recovery ship arriving.`,
  },
];

async function checkNonBlank(file, minColors = 12) {
  const png = PNG.sync.read(await fs.readFile(file));
  const colors = new Set();
  let nonWhite = 0;
  let total = 0;
  for (let i = 0; i < png.data.length; i += 4) {
    if (png.data[i + 3] === 0) continue;
    const r = png.data[i];
    const g = png.data[i + 1];
    const b = png.data[i + 2];
    colors.add(`${r},${g},${b}`);
    if (r < 245 || g < 245 || b < 245) nonWhite++;
    total++;
  }
  if (colors.size < minColors) {
    throw new Error(`${path.basename(file)} is too flat: only ${colors.size} colors`);
  }
  if (total === 0 || nonWhite / total < 0.02) {
    throw new Error(`${path.basename(file)} is mostly blank: ${((nonWhite / total) * 100).toFixed(1)}% non-white`);
  }
  return { colors: colors.size, nonWhiteRatio: Number((nonWhite / total).toFixed(3)) };
}

async function clickButton(page, name, timeout = 10000) {
  await page.getByRole('button', { name }).first().click({ timeout });
}

async function waitText(page, text, timeout = 10000) {
  await page.getByText(text, { exact: false }).first().waitFor({ state: 'visible', timeout });
}

const browser = await chromium.launch();
const results = [];
const summary = { baseUrl, levels: levels.map((level) => level.key), viewports: [] };

try {
  await fs.mkdir(outDir, { recursive: true });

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
    await page.getByRole('button', { name: /Start the series/ }).first().waitFor({ state: 'visible', timeout: 10000 });

    const titleFile = path.join(outDir, `title-${vp.name}.png`);
    await page.screenshot({ path: titleFile, fullPage: false });
    const titleMetrics = await checkNonBlank(titleFile);

    await clickButton(page, /Start the series/);

    for (let levelIndex = 0; levelIndex < levels.length; levelIndex += 1) {
      const level = levels[levelIndex];

      if (levelIndex > 0) {
        await clickButton(page, levels[levelIndex - 1].continue);
      }

      await clickButton(page, /Read Nia/);
      await clickButton(page, /Investigate 3 sources/);

      for (let source = 0; source < 3; source += 1) {
        if (source === 0) {
          // Deliberate wrong answer, then the correct retry.
          await page.locator('.option').nth(1).click();
          await waitText(page, /Try again\./);
          await page.locator('.option').first().click();
        } else {
          await page.locator('.option').first().click();
        }
        await waitText(page, /That.s right\./);
        if (source < 2) {
          await clickButton(page, /Next source/);
        } else {
          await clickButton(page, /Write Nia/);
        }
      }

      await page.locator('#letter').waitFor({ state: 'visible', timeout: 10000 });
      await page.locator('#letter').fill(level.letter);
      await clickButton(page, /Check my letter/);
      await waitText(page, /Your letter is ready\./);
      await clickButton(page, /Deliver the letter/);
      await page.getByRole('heading', { name: /The letter is on its way/ }).first().waitFor({ state: 'visible', timeout: 10000 });
      await clickButton(page, /Add the letter to the museum/);

      await page.locator('#label').waitFor({ state: 'visible', timeout: 10000 });
      await page.locator('#label').fill(level.label);
      await clickButton(page, /Check my label/);
      await waitText(page, /Your label is ready\./);
      await clickButton(page, /Seal the exhibit/);

      await page.getByRole('heading', { name: level.title }).first().waitFor({ state: 'visible', timeout: 10000 });
      await page.locator('.completion-seal').waitFor({ state: 'visible', timeout: 10000 });
      const badgeCount = await page.locator('.badge-row .badge').count();
      if (badgeCount !== 4) throw new Error(`expected 4 completion badges, found ${badgeCount}`);

      const certificate = page.locator('.certificate');
      await certificate.waitFor({ state: 'visible', timeout: 10000 });
      await certificate.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      const certificateFile = path.join(outDir, `certificate-${level.key}-${vp.name}.png`);
      await page.screenshot({ path: certificateFile, fullPage: false });
      const certificateMetrics = await checkNonBlank(certificateFile);
      const certificateText = (await certificate.innerText()).toLowerCase();
      if (!certificateText.includes('certificate of completion')) {
        throw new Error('certificate text missing');
      }
      if (!certificateText.includes(level.certificateName.toLowerCase())) {
        throw new Error(`certificate missing ${level.certificateName}`);
      }

      await page.evaluate(() => {
        window.print = () => { window.__certificatePrinted = true; };
      });
      await clickButton(page, /Print certificate/);
      const printed = await page.evaluate(() => window.__certificatePrinted === true);
      if (!printed) throw new Error('Print certificate did not call window.print');

      await page.locator('.complete-card').scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      const completionFile = path.join(outDir, `completion-${level.key}-${vp.name}.png`);
      await page.screenshot({ path: completionFile, fullPage: false });
      const completionMetrics = await checkNonBlank(completionFile);

      await page.emulateMedia({ media: 'print' });
      await certificate.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      const printFile = path.join(outDir, `certificate-print-${level.key}-${vp.name}.png`);
      await page.screenshot({ path: printFile, fullPage: true });
      const printMetrics = await checkNonBlank(printFile);
      await page.emulateMedia({ media: 'screen' });

      if (errors.length) throw new Error(`${vp.name} console/page errors:\n${errors.join('\n')}`);

      results.push({
        viewport: vp.name,
        level: level.key,
        title: titleMetrics,
        completion: completionMetrics,
        certificate: certificateMetrics,
        print: printMetrics,
        printed,
        badges: badgeCount,
        consoleErrors: errors.length,
      });
    }

    summary.viewports.push(results.slice(-levels.length));
    await context.close();
  }
} finally {
  await browser.close();
}

summary.results = results;
console.log(JSON.stringify(summary, null, 2));