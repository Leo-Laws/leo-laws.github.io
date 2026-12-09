// Regénère public/cv/Leo_Coutif_CV.pdf à partir de scripts/cv/cv-en.html.
// Usage, depuis la racine du dépôt : node scripts/cv/build-pdf.cjs
// Nécessite Playwright (npm i -D playwright && npx playwright install chromium).
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const src = path.join(__dirname, 'cv-en.html');
  const out = path.join(__dirname, '..', '..', 'public', 'cv', 'Leo_Coutif_CV.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + src, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.$eval('.page', (el) => el.scrollHeight - el.clientHeight);
  if (overflow > 0) {
    console.error(`Le CV dépasse d'une page (${overflow}px de trop) : raccourcis un texte ou réduis un espacement.`);
    process.exitCode = 1;
  }
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await browser.close();
  console.log('PDF écrit :', path.relative(process.cwd(), out));
})();
