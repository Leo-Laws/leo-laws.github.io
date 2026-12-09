// Regénère les images d'aperçu public/og-en.jpg et public/og-fr.jpg à partir de scripts/og/og.html,
// ainsi que l'icône public/apple-touch-icon.png (écran d'accueil iPhone) à partir de public/favicon.svg.
// Usage, depuis la racine du dépôt : node scripts/og/build-og.cjs
// Nécessite Playwright (npm i -D playwright && npx playwright install chromium).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

(async () => {
  const pub = path.join(__dirname, '..', '..', 'public');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const lang of ['en', 'fr']) {
    await page.goto('file://' + path.join(__dirname, 'og.html'), { waitUntil: 'networkidle' });
    await page.evaluate((l) => { document.documentElement.lang = l; return document.fonts.ready; }, lang);
    const out = path.join(pub, `og-${lang}.jpg`);
    await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
    console.log('Image écrite :', path.relative(process.cwd(), out));
  }
  // Icône 180 x 180 : le favicon sur fond plein (iOS n'affiche pas la transparence).
  const svg = fs.readFileSync(path.join(pub, 'favicon.svg'), 'utf8');
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 }, colorScheme: 'light' });
  await icon.setContent(`<style>html,body{margin:0}svg{display:block;width:180px;height:180px}</style>${svg}`);
  await icon.screenshot({ path: path.join(pub, 'apple-touch-icon.png') });
  console.log('Icône écrite : public/apple-touch-icon.png');
  await browser.close();
})();
