import puppeteer from 'puppeteer-core';
import { writeFile } from 'node:fs/promises';

const BASE = 'https://rosie-builds.github.io/waha';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'] });
const report = { checks: [], consoleErrors: [], failed: [] };

async function open(route, w, h) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h });
  page.on('console', (m) => { if (m.type() === 'error') report.consoleErrors.push(`${route} :: ${m.text()}`); });
  page.on('pageerror', (e) => report.consoleErrors.push(`${route} :: pageerror ${e.message}`));
  page.on('requestfailed', (r) => report.failed.push(`${route} :: ${r.url()} :: ${r.failure()?.errorText}`));
  await page.goto(BASE + route, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 200)); }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 500));
    await Promise.race([
      Promise.all(Array.from(document.images).map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = r; i.onerror = r; })))),
      new Promise((r) => setTimeout(r, 8000)),
    ]);
  });
  await new Promise((r) => setTimeout(r, 500));
  const info = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    broken: Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
    title: document.title,
  }));
  report.checks.push({ route, w, ...info });
  return page;
}

// 1440 pass
let p = await open('/ar/', 1440, 900);
await p.screenshot({ path: 'screenshots/01-ar-home-desktop.png' });
await p.close();

p = await open('/en/', 1440, 900);
await p.screenshot({ path: 'screenshots/02-en-home-desktop.png' });
await p.close();

p = await open('/ar/developments/', 1440, 900);
await p.select('#f-city', 'sheikh-zayed');
await new Promise((r) => setTimeout(r, 600));
await p.screenshot({ path: 'screenshots/03-ar-developments-filtered.png' });
await p.close();

p = await open('/ar/developments/waha-gardens/', 1440, 900);
await p.evaluate(() => document.querySelector('table.data').scrollIntoView({ block: 'center' }));
await new Promise((r) => setTimeout(r, 700));
await p.screenshot({ path: 'screenshots/04-ar-payment-plans.png' });
await p.type('#ef-name', 'محمد سيد');
await p.type('#ef-phone', '01012345678');
await p.click('form.form-card button[type=submit]');
await p.waitForSelector('.form-done', { timeout: 15000 });
await new Promise((r) => setTimeout(r, 700));
await p.evaluate(() => document.querySelector('.form-done').scrollIntoView({ block: 'center' }));
await new Promise((r) => setTimeout(r, 400));
await p.screenshot({ path: 'screenshots/05-ar-enquiry-reference.png' });
report.reference = await p.evaluate(() => document.querySelector('.ref strong')?.textContent);
await p.close();

p = await open('/ar/units/', 1440, 900);
await p.evaluate(() => document.querySelector('table.data').scrollIntoView({ block: 'center' }));
await new Promise((r) => setTimeout(r, 500));
await p.screenshot({ path: 'screenshots/06-ar-units-comparison.png' });
await p.close();

p = await open('/en/developments/waha-heights/', 1440, 900);
await p.screenshot({ path: 'screenshots/07-en-development-desktop.png' });
await p.close();

p = await open('/ar/about/', 1440, 900);
await p.screenshot({ path: 'screenshots/08-ar-about.png' });
await p.close();

// 390 pass
p = await open('/ar/', 390, 844);
await p.screenshot({ path: 'screenshots/09-ar-home-mobile.png' });
await p.close();

p = await open('/en/', 390, 844);
await p.screenshot({ path: 'screenshots/10-en-home-mobile.png' });
await p.close();

p = await open('/ar/developments/saraya-waha/', 390, 844);
await p.evaluate(() => document.querySelector('table.data').scrollIntoView({ block: 'center' }));
await new Promise((r) => setTimeout(r, 500));
await p.screenshot({ path: 'screenshots/11-ar-development-mobile.png' });
await p.close();

// 404 + offline
p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900 });
const nf = await p.goto(BASE + '/not-a-real-page/', { waitUntil: 'domcontentloaded' });
await new Promise((r) => setTimeout(r, 800));
report.notFound = { status: nf?.status(), h1: await p.evaluate(() => document.querySelector('h1')?.textContent?.trim()) };
await p.screenshot({ path: 'screenshots/12-404.png' });
const off = await p.goto(BASE + '/offline.html', { waitUntil: 'networkidle2' });
report.offline = { status: off?.status() };
await p.close();

await browser.close();
await writeFile('/downloads/shots/live-report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify({ checks: report.checks, consoleErrors: report.consoleErrors, failed: report.failed, reference: report.reference, notFound: report.notFound, offline: report.offline }, null, 1));
