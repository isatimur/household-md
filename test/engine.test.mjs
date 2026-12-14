// Engine tests: validation, rendering, notes parsing, direction, privacy, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, REQUIRED } from '../skills/household-md/scripts/lib/validate.mjs';
import { renderBinder, renderPreview, pageCount } from '../skills/household-md/scripts/lib/render.mjs';
import { notesToHtml, textDir, langDir, esc } from '../skills/household-md/scripts/lib/text.mjs';
import { PAPERS, PAPER_IDS } from '../skills/household-md/scripts/lib/papers.mjs';
import { KIND_IDS } from '../skills/household-md/scripts/lib/kinds.mjs';
import { THEMES, THEME_IDS } from '../skills/household-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examples = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));
const base = {
  title: 'The Fox House',
  sections: [
    { kind: 'contacts', items: [{ name: 'Alex', phone: '07700 900101' }] },
    { kind: 'wifi', network: 'Fox-Guest', password: 'open-sesame' },
  ],
};

test('there are at least five examples, and every example is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f)).errors, [], f);
});

test('examples use invented data only', () => {
  for (const f of examples) {
    const text = fs.readFileSync(path.join(root, 'examples', f), 'utf8');
    assert.doesNotMatch(text, /https?:\/\/(?!raw\.githubusercontent\.com\/isatimur)/, `${f}: external link`);
    for (const [phone] of text.matchAll(/\b0?\d{3,5} ?\d{3} ?\d{3,4}\b/g)) {
      assert.match(phone, /^(07700 900\d{3}|020 7946 0\d{3})$/, `${f}: phone ${phone} is outside the fictional ranges`);
    }
  }
});

test('validate: required fields, unknown fields, limits, enums', () => {
  assert.deepEqual(validate(base), { errors: [], warnings: [] });
  assert.match(validate({ sections: base.sections }).errors.join(), /"title" is required/);
  assert.match(validate({ title: 'x' }).errors.join(), /"sections" is required/);
  assert.match(validate({ ...base, colour: 'red' }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, title: 'x'.repeat(81) }).errors.join(), /81 characters; the limit is 80/);
  assert.match(validate({ ...base, theme: 'neon' }).errors.join(), /"theme" is "neon"/);
  assert.match(validate({ ...base, paper: 'a6' }).errors.join(), /"paper" is "a6"/);
  assert.match(validate({ ...base, lang: 'english!' }).errors.join(), /"lang"/);
  assert.match(validate({ ...base, subtitle: 5 }).errors.join(), /"subtitle" must be text/);
  assert.match(validate([]).errors.join(), /one JSON object/);
  assert.match(validate(null).errors.join(), /one JSON object/);
});

test('validate: sections', () => {
  const bad = (sections) => validate({ title: 'T', sections }).errors.join('\n');
  assert.match(bad([{ kind: 'garden' }]), /"kind" is "garden"; use one of: contacts/);
  assert.match(bad([{ kind: 'contacts' }]), /needs a non-empty "items" list/);
  assert.match(bad([{ kind: 'contacts', items: [{ phone: '1' }] }]), /"name" is required/);
  assert.match(bad([{ kind: 'contacts', items: [{ name: 'A', colour: 'x' }] }]), /unknown field "colour"/);
  assert.match(bad([{ kind: 'bins', items: [{ name: 'A', day: 3 }] }]), /"day" must be text/);
  assert.match(bad([{ kind: 'wifi' }]), /needs a "network" name/);
  assert.match(bad([{ kind: 'sitter' }]), /needs "notes" text/);
  assert.match(bad([{ kind: 'bins', items: [{ name: 'A' }] }, { kind: 'bins', items: [{ name: 'B' }] }]), /appears twice/);
  assert.match(bad(Array.from({ length: 14 }, () => ({ kind: 'bins', items: [{ name: 'A' }] }))), /limit is 11/);
  assert.match(bad([{ kind: 'bins', items: Array.from({ length: 15 }, () => ({ name: 'A' })) }]), /15 items; the limit is 14/);
  assert.match(bad([{ kind: 'bins', items: [{ name: 'x'.repeat(161) }] }]), /161 characters; the limit is 160/);
});

test('privacy: only the wifi section may hold a password', () => {
  const errors = validate({ title: 'T', sections: [{ kind: 'contacts', items: [{ name: 'A' }], password: 'hunter2' }] }).errors.join();
  assert.match(errors, /"password" belongs on a "wifi" section only/);
  const warn = validate({ title: 'T', sections: [{ kind: 'utilities', items: [{ name: 'Router', notes: 'admin password: letmein' }] }] }).warnings.join();
  assert.match(warn, /mentions a password or PIN/);
  assert.match(validate({ title: 'T', sections: [{ kind: 'bins', items: [{ name: 'A' }] }, { kind: 'sitter', notes: 'The alarm PIN is on the fridge.' }] }).warnings.join(), /password or PIN/);
  assert.deepEqual(validate(base).warnings, []);
  const html = renderBinder(base);
  assert.equal((html.match(/open-sesame/g) || []).length, 1, 'the wifi password prints once');
  assert.equal((renderBinder({ title: 'T', sections: [{ kind: 'bins', items: [{ name: 'A' }] }] }).match(/Password/g) || []).length, 0);
});

test('a binder without contacts, bins, rota or dates warns and prints no fridge page', () => {
  const doc = { title: 'T', sections: [{ kind: 'wifi', network: 'N' }] };
  assert.match(validate(doc).warnings.join(), /fridge page is left out/);
  assert.equal(pageCount(doc), 2);
  assert.doesNotMatch(renderBinder(doc), /class="page [^"]*fridge/);
});

test('limits count characters, not UTF-16 units', () => {
  const doc = (n) => ({ title: 'T', subtitle: '🏠'.repeat(n), sections: base.sections });
  assert.deepEqual(validate(doc(120)).errors, []);
  assert.equal(validate(doc(121)).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/household-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/household-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/household-md.schema.json to skills/household-md/schema.json');
  const schema = JSON.parse(a);
  const section = schema.$defs.section;
  assert.deepEqual(schema.properties.theme.enum, THEME_IDS);
  assert.deepEqual(schema.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(section.properties.kind.enum, KIND_IDS);
  assert.deepEqual(schema.required, REQUIRED);
  for (const k of ['title', 'subtitle', 'address']) assert.equal(schema.properties[k].maxLength, LIMITS[k], k);
  assert.equal(schema.properties.sections.maxItems, LIMITS.sections);
  assert.equal(section.properties.items.maxItems, LIMITS.items);
  assert.equal(section.properties.items.items.additionalProperties.maxLength, LIMITS.field);
  for (const [k, l] of [['title', 'sectionTitle'], ['notes', 'notes'], ['network', 'network'], ['password', 'password']]) {
    assert.equal(section.properties[k].maxLength, LIMITS[l], k);
  }
});

test('notes: paragraphs, lists and line breaks', () => {
  const html = notesToHtml('First line\nsecond line\n\n- one\n- two\n\nLast.');
  assert.equal(html, '<p dir="auto">First line<br>second line</p>\n<ul><li dir="auto">one</li><li dir="auto">two</li></ul>\n<p dir="auto">Last.</p>');
  assert.equal(notesToHtml(''), '');
});

test('render: cover, one page per section, fridge page, right page size, theme CSS, fit script', () => {
  const doc = load('marlow-house.json');
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderBinder(doc, { theme, paper });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}mm ${p.h}mm;margin:0\\}`));
      assert.equal((html.match(/<article class="page /g) || []).length, pageCount(doc));
      assert.equal(pageCount(doc), doc.sections.length + 2);
      assert.equal((html.match(/class="page [^"]*cover/g) || []).length, 1);
      assert.equal((html.match(/class="page [^"]*fridge/g) || []).length, 1);
      assert.match(html, new RegExp(`theme-${theme}`));
      assert.match(html, /data-fit="pending"/);
      assert.match(html, /<title>The Marlow House<\/title>/);
      assert.match(html, /<meta name="robots" content="noindex">/);
    }
  }
});

test('render: options override the document; unknown theme throws', () => {
  assert.match(renderBinder({ ...base, theme: 'label' }), /class="page theme-label cover"/);
  assert.match(renderBinder({ ...base, theme: 'label' }, { theme: 'calm' }), /class="page theme-calm cover"/);
  assert.throws(() => renderBinder(base, { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderBinder(base, { paper: 'a3' }), /unknown paper/);
  assert.doesNotMatch(renderBinder(base, { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderBinder(base), /fonts\.googleapis/);
});

test('fridge page: shows contacts, bins, rota and dates, never the wifi password', () => {
  const html = renderBinder(load('marlow-house.json'));
  const fridge = html.slice(html.indexOf('class="page theme-calm fridge'));
  for (const text of ['Call first', 'Bin days', 'This week', 'Dates to know', '07700 900101']) assert.match(fridge, new RegExp(text));
  assert.doesNotMatch(fridge, /welcome-home-2026/);
});

test('preview: the cover and first page per theme, with labels', () => {
  const html = renderPreview(base);
  assert.equal((html.match(/<figure class="preview">/g) || []).length, THEME_IDS.length);
  assert.equal((html.match(/<article class="page /g) || []).length, THEME_IDS.length * 2);
  for (const id of THEME_IDS) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
  assert.equal((renderPreview(base, { themes: ['label'] }).match(/<figure/g) || []).length, 1);
});

test('right-to-left and non-Latin text', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(textDir('שלום'), 'rtl');
  assert.equal(textDir('123 hello'), 'ltr');
  assert.equal(textDir('123'), 'auto');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('fa-IR'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const doc = {
    title: 'بيت العائلة',
    lang: 'ar',
    sections: [
      { kind: 'contacts', items: [{ name: 'جدتي روزا', role: 'العائلة', phone: '07700 900103' }] },
      { kind: 'sitter', notes: 'شكرا لاعتنائك بالبيت.\n\n- أغلق البوابة ليلا' },
    ],
  };
  assert.deepEqual(validate(doc).errors, []);
  const html = renderBinder(doc);
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /<h1 class="cover-title" dir="auto">بيت العائلة<\/h1>/);
  assert.match(html, /<td dir="auto">جدتي روزا<\/td>/);
  const jp = renderBinder({ title: '我が家', sections: [{ kind: 'bins', items: [{ name: '燃えるごみ', day: '月曜日' }] }] });
  assert.match(jp, /燃えるごみ/);
  assert.match(jp, /<html lang="en" dir="ltr"/);
  const ru = renderBinder({ title: 'Наш дом', sections: [{ kind: 'bins', items: [{ name: 'Пластик', day: 'Среда' }] }] });
  assert.match(ru, /Пластик/);
});

test('every theme has an id, label, mood, fonts and scoped CSS', () => {
  assert.equal(THEME_IDS.length, 5);
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts) && t.fonts.length >= 2, `${id}: two font families`);
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}|^\\[dir=rtl\\] \\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});
