// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every field, theme and paper;
//   2. a seeded property test with random hostile text (replay with the seed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderBinder, renderPreview } from '../skills/household-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/household-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/household-md/scripts/lib/papers.mjs';
import { KINDS } from '../skills/household-md/scripts/lib/kinds.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '- <b onmouseover=alert(1)>list item</b>',
  '&lt;script&gt; already escaped &amp; stays text',
];

/** The only <script> in a page is the fit script; no tag carries an on* handler. */
function assertSafe(html, label) {
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  // Look at attribute names only: drop quoted values, which hold escaped text.
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /\son[a-z]+\s*=/i, `${label}: event handler attribute in ${tag.slice(0, 80)}`);
  }
  // The cover art is the only inline SVG; no <img>, <iframe> or <b onmouseover> comes from user text.
  assert.doesNotMatch(html, /<(img|iframe|b onmouseover)\b/i, `${label}: injected tag`);
  assert.equal((html.match(/<svg\b/gi) || []).length, (html.match(/class="cover-art"|viewBox="0 0 52 44"/g) || []).length, `${label}: injected svg`);
  assert.doesNotMatch(html, /<[^>]*javascript:/i, `${label}: javascript: URL in a tag`);
}

/** A document with the attack in every text field of every section kind. */
function hostile(text) {
  const sections = Object.entries(KINDS).map(([kind, def]) => {
    if (kind === 'wifi') return { kind, title: text, network: text, password: text, notes: text };
    if (kind === 'sitter') return { kind, title: text, notes: text };
    const row = Object.fromEntries(def.cols.map(([k]) => [k, text]));
    return { kind, title: text, items: [row], notes: text };
  });
  return { title: text, subtitle: text, address: text, sections };
}

test('attack strings in every field, theme and paper are escaped', () => {
  for (const attack of ATTACKS) {
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) assertSafe(renderBinder(hostile(attack), { theme, paper }), `${theme}/${paper}: ${attack}`);
    }
  }
});

test('the lang attribute cannot break out of its quotes', () => {
  const html = renderBinder({ title: 'T', sections: [{ kind: 'bins', items: [{ name: 'A' }] }], lang: 'en" onload="alert(1)' });
  assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
  assertSafe(html, 'lang');
});

test('preview escapes too', () => {
  assertSafe(renderPreview(hostile(ATTACKS[0])), 'preview');
});

// mulberry32: small, fast, deterministic.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIECES = ['<', '>', '"', "'", '&', '/', '=', 'script', 'onerror', ' ', '\n', '\n\n', '- ', 'مرحبا', 'שלום', '種', '🌱', 'é', 'x', String.fromCharCode(0x202e), String.fromCharCode(0)];

test('property: random hostile text never injects markup', () => {
  const SEED = 20261214;
  const CASES = 150;
  const r = rng(SEED);
  const text = (max) => Array.from({ length: 1 + Math.floor(r() * max) }, () => PIECES[Math.floor(r() * PIECES.length)]).join('');
  for (let i = 0; i < CASES; i++) {
    const doc = hostile(text(30));
    const theme = THEME_IDS[i % THEME_IDS.length];
    try {
      assertSafe(renderBinder(doc, { theme }), `case ${i}`);
    } catch (e) {
      e.message += `\n(seed ${SEED}, case ${i})`;
      throw e;
    }
  }
});
