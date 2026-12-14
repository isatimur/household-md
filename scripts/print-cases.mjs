// What `npm run print-check` prints. The kit (skill-kit) does the rest:
// it opens each case in Chromium, prints it to PDF, and checks the page count and the text scale.
// Every example x theme x paper must print one sheet per page: a cover, one page per section,
// and the fridge page when the binder has a contacts, bins, rota or dates section.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderBinder, pageCount } from '../skills/household-md/scripts/lib/render.mjs';
import { validate } from '../skills/household-md/scripts/lib/validate.mjs';
import { PAPER_IDS } from '../skills/household-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/household-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function* cases() {
  const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
  for (const file of examples) {
    const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
    const { errors } = validate(doc);
    if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) {
        yield { name: `${path.basename(file, '.json')}-${theme}-${paper}`, html: renderBinder(doc, { theme, paper }), pages: pageCount(doc) };
      }
    }
  }
}

// Below this the fit script has shrunk the text too far to read.
export const minScale = 0.7;
