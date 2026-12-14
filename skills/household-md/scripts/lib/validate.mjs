// Validate a binder document. Zero dependencies: this mirrors schema/household-md.schema.json,
// and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { KINDS, KIND_IDS } from './kinds.mjs';
import { charCount } from './text.mjs';

export const LIMITS = { title: 80, subtitle: 120, address: 120, sectionTitle: 60, field: 160, notes: 900, network: 60, password: 64, items: 14, sections: 11 };
export const REQUIRED = ['title', 'sections'];
const FIELDS = ['$schema', 'title', 'subtitle', 'address', 'sections', 'theme', 'paper', 'lang'];
const SECTION_FIELDS = ['kind', 'title', 'items', 'notes', 'network', 'password'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const SECRET = /pass(word|code)|\bpin\b|\bpuk\b|passwd/i;

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const tooLong = (errors, where, value, max) => {
  if (typeof value === 'string' && charCount(value) > max) errors.push(`${where} has ${charCount(value)} characters; the limit is ${max}`);
};

function checkSection(s, at, errors, warnings) {
  if (!isObj(s)) return errors.push(`${at} must be an object`);
  for (const key of Object.keys(s)) {
    if (!SECTION_FIELDS.includes(key)) errors.push(`${at}: unknown field "${key}" (allowed: ${SECTION_FIELDS.join(', ')})`);
  }
  if (!KIND_IDS.includes(s.kind)) return errors.push(`${at}: "kind" is ${JSON.stringify(s.kind)}; use one of: ${KIND_IDS.join(', ')}`);
  const kind = KINDS[s.kind];
  for (const key of ['title', 'notes', 'network', 'password']) {
    if (s[key] !== undefined && typeof s[key] !== 'string') errors.push(`${at}: "${key}" must be text`);
  }
  tooLong(errors, `${at}: "title"`, s.title, LIMITS.sectionTitle);
  tooLong(errors, `${at}: "notes"`, s.notes, LIMITS.notes);
  tooLong(errors, `${at}: "network"`, s.network, LIMITS.network);
  tooLong(errors, `${at}: "password"`, s.password, LIMITS.password);
  if (s.kind !== 'wifi') {
    for (const key of ['network', 'password']) {
      if (s[key] !== undefined) errors.push(`${at}: "${key}" belongs on a "wifi" section only. The binder prints no password anywhere else.`);
    }
  }
  if (s.kind === 'wifi') {
    if (typeof s.network !== 'string' || !s.network.trim()) errors.push(`${at}: a "wifi" section needs a "network" name`);
    if (s.items !== undefined) errors.push(`${at}: a "wifi" section takes "network", "password" and "notes", not "items"`);
  } else if (s.kind === 'sitter') {
    if (typeof s.notes !== 'string' || !s.notes.trim()) errors.push(`${at}: a "sitter" section needs "notes" text`);
    if (s.items !== undefined) errors.push(`${at}: a "sitter" section takes "notes", not "items"`);
  } else {
    if (!Array.isArray(s.items) || s.items.length === 0) return errors.push(`${at}: a "${s.kind}" section needs a non-empty "items" list`);
    if (s.items.length > LIMITS.items) errors.push(`${at}: ${s.items.length} items; the limit is ${LIMITS.items}. Split the list or drop rows.`);
    const keys = kind.cols.map(([k]) => k);
    s.items.forEach((row, j) => {
      const where = `${at}.items[${j}]`;
      if (!isObj(row)) return errors.push(`${where} must be an object`);
      for (const [k, v] of Object.entries(row)) {
        if (!keys.includes(k)) errors.push(`${where}: unknown field "${k}" (allowed: ${keys.join(', ')})`);
        else if (typeof v !== 'string') errors.push(`${where}: "${k}" must be text`);
        else {
          tooLong(errors, `${where}: "${k}"`, v, LIMITS.field);
          if (SECRET.test(v)) warnings.push(`${where}: "${k}" mentions a password or PIN. The binder is a printed page; keep secrets out of it.`);
        }
      }
      if (typeof row[keys[0]] !== 'string' || !row[keys[0]].trim()) errors.push(`${where}: "${keys[0]}" is required`);
    });
  }
  if (typeof s.notes === 'string' && SECRET.test(s.notes) && s.kind !== 'wifi') {
    warnings.push(`${at}: the notes mention a password or PIN. The binder is a printed page; keep secrets out of it.`);
  }
}

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  if (!isObj(doc)) return { errors: ['the file must hold one JSON object'], warnings };
  for (const key of Object.keys(doc)) {
    if (!FIELDS.includes(key)) errors.push(`unknown field "${key}" (allowed: ${FIELDS.slice(1).join(', ')})`);
  }
  if (typeof doc.title !== 'string' || doc.title.trim() === '') errors.push('"title" is required and must be non-empty text');
  for (const key of ['$schema', 'subtitle', 'address', 'theme', 'paper', 'lang']) {
    if (doc[key] !== undefined && typeof doc[key] !== 'string') errors.push(`"${key}" must be text`);
  }
  for (const key of ['title', 'subtitle', 'address']) tooLong(errors, `"${key}"`, doc[key], LIMITS[key]);
  if (typeof doc.theme === 'string' && !THEME_IDS.includes(doc.theme)) errors.push(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  if (typeof doc.paper === 'string' && !PAPER_IDS.includes(doc.paper)) errors.push(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  if (typeof doc.lang === 'string' && !LANG.test(doc.lang)) errors.push(`"lang" is "${doc.lang}"; use a language tag such as "en", "pt-BR" or "ar"`);
  if (!Array.isArray(doc.sections) || doc.sections.length === 0) {
    errors.push('"sections" is required: a non-empty list of sections');
  } else {
    if (doc.sections.length > LIMITS.sections) errors.push(`"sections" has ${doc.sections.length} entries; the limit is ${LIMITS.sections}`);
    const seen = new Set();
    doc.sections.forEach((s, i) => {
      checkSection(s, `sections[${i}]`, errors, warnings);
      if (isObj(s) && KIND_IDS.includes(s.kind)) {
        if (seen.has(s.kind)) errors.push(`sections[${i}]: kind "${s.kind}" appears twice; merge the two sections`);
        seen.add(s.kind);
      }
    });
    if (!['contacts', 'bins', 'rota', 'dates'].some((k) => seen.has(k))) {
      warnings.push('no contacts, bins, rota or dates section, so the fridge page is left out');
    }
  }
  return { errors, warnings };
}
