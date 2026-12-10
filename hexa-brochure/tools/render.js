// Xuất brochure ra PDF: node hexa-brochure/tools/render.js
// Cần Node và Playwright (npm i playwright && npx playwright install chromium)
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const dir = path.resolve(__dirname, '..');
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(dir, 'index.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.pdf({ path: path.join(dir, 'HEXA_Brochure_Spread.pdf'), printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log('Đã xuất HEXA_Brochure_Spread.pdf');
})();
