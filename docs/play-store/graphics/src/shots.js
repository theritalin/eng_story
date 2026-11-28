const { chromium } = require('playwright');
const OUT = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const mocked = [];
  await p.route('**/translate.googleapis.com/**', (r) => {
    mocked.push(r.request().url());
    r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([[['deniz feneri', 'lighthouse', null, null, 10]], null, 'en']) });
  });
  await p.goto('http://localhost:8765/');
  await p.getByText('Choose the language').waitFor();
  await p.waitForTimeout(500);
  await p.screenshot({ path: OUT + '/02-language-picker.png' });
  await p.getByText('Turkish', { exact: true }).click();
  await p.getByPlaceholder('Search by title').waitFor();
  await p.waitForTimeout(500);
  // react-navigation web header puts headerRight flush to the edge; native Android adds a 16dp inset. Mimic native.
  await p.getByText('Turkish', { exact: true }).evaluate((el) => { el.style.marginRight = '16px'; });
  await p.screenshot({ path: OUT + '/01-home-levels.png' });
  await p.getByText('The Keeper of Harrow Point').scrollIntoViewIfNeeded();
  await p.getByText('The Keeper of Harrow Point').click();
  await p.getByText('lighthouse', { exact: true }).first().waitFor();
  await p.waitForTimeout(500);
  await p.screenshot({ path: OUT + '/03-reader.png' });
  await p.getByText('lighthouse', { exact: true }).first().click();
  await p.getByText('deniz feneri').waitFor();
  await p.waitForTimeout(300);
  await p.screenshot({ path: OUT + '/04-reader-translation.png' });
  console.log('mocked:', mocked);
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
