// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<theme>.html  every example in every theme
//   site/shots/<theme>-cover.jpg, <theme>-contacts.jpg   the cover and the contacts page of the showcase binder, per theme
//   site/shots/calm-wifi.jpg, calm-fridge.jpg            the guest Wi-Fi card and the fridge page in the calm theme
//   site/sitemap.xml                       the home page
// Run: npm run site            (shots need Playwright and skill-kit; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderBinder } from '../skills/household-md/scripts/lib/render.mjs';
import { validate } from '../skills/household-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/household-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/household-md/';
const SHOWCASE = 'marlow-house';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
rmSync(shotDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const pages = [];
for (const file of examples) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const theme of THEME_IDS) {
    const out = path.join(exDir, `${name}-${theme}.html`);
    writeFileSync(out, renderBinder(doc, { theme }));
    pages.push({ out, name, theme, doc });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

// The example pages are noindex; only the home page goes into the sitemap.
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
);
console.log('wrote site/sitemap.xml: 1 URL');

if (!process.argv.includes('--no-shots')) {
  const { withBrowser } = await import('skill-kit');
  await withBrowser(async ({ page, open }) => {
    for (const p of pages.filter((x) => x.name === SHOWCASE)) {
      await open(p.out);
      const fit = await page.evaluate(() => document.documentElement.dataset.fit);
      if (fit !== 'ok') throw new Error(`${p.out}: the text does not fit the page`);
      const all = await page.$$('.page');
      const shoot = async (el, name) => {
        await el.screenshot({ path: path.join(shotDir, name), type: 'jpeg', quality: 84 });
        console.log(`shot site/shots/${name}`);
      };
      await shoot(all[0], `${p.theme}-cover.jpg`);
      await shoot(all[1], `${p.theme}-contacts.jpg`);
      if (p.theme === 'calm') {
        await shoot(await page.$('.wifi-card'), 'calm-wifi.jpg');
        await shoot(all[all.length - 1], 'calm-fridge.jpg');
      }
    }
  }, { viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 1.3 });
}
