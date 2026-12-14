// Render a binder document to one self-contained HTML file.
// Pages: a cover, one page per section, and a fridge summary page. The output is
// print-ready: @page matches the paper, one .page per sheet, and a small inline
// script shrinks the text of each page until it fits (data-fit="ok" on <html>).

import { esc, langDir, notesToHtml } from './text.mjs';
import { PAPERS, DEFAULT_PAPER } from './papers.mjs';
import { KINDS } from './kinds.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#dcdad4;min-height:100vh;display:flex;flex-wrap:wrap;gap:36px;justify-content:center;align-items:flex-start;padding:36px 16px}
.page{--u:calc(var(--k)*1mm);position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;display:flex;flex-direction:column;
  padding:calc(var(--u)*17) calc(var(--u)*24) calc(var(--u)*11) calc(var(--u)*19);background:var(--paper);color:var(--ink);font-family:var(--body);
  font-size:calc(var(--k)*var(--scale,1)*13pt);line-height:1.4;box-shadow:0 1px 2px rgba(0,0,0,.1),0 16px 40px rgba(0,0,0,.16);overflow-wrap:anywhere}
.page-head{flex:none;margin-bottom:calc(var(--u)*7)}
.page-kicker{font-size:.66em;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);margin-bottom:.5em}
.page-title{font-family:var(--head);font-size:2.5em;line-height:1.04;color:var(--head-ink,var(--ink))}
.page-body{flex:1 1 auto;min-height:0;overflow:hidden}
.page-foot{flex:none;display:flex;justify-content:space-between;gap:1em;padding-top:calc(var(--u)*3);font-size:.62em;color:var(--muted)}
.tabs{position:absolute;top:calc(var(--u)*17);inset-inline-end:0;display:flex;flex-direction:column;align-items:flex-end;gap:calc(var(--u)*1.8)}
.tab{--tc:var(--t0);writing-mode:vertical-rl;display:flex;align-items:center;justify-content:center;width:calc(var(--u)*9);height:calc(var(--u)*17);
  font-family:var(--head);font-size:.6em;font-weight:700;line-height:1;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap;color:var(--tab-ink,#fff);
  background:var(--tc);border-radius:calc(var(--u)*2.4) 0 0 calc(var(--u)*2.4);opacity:.5;overflow:hidden}
.tab.on{width:calc(var(--u)*13);opacity:1}
[dir=rtl] .tab{border-radius:0 calc(var(--u)*2.4) calc(var(--u)*2.4) 0}
.t1{--tc:var(--t1)}.t2{--tc:var(--t2)}.t3{--tc:var(--t3)}.t4{--tc:var(--t4)}.t5{--tc:var(--t5)}
.grid{width:100%;border-collapse:collapse;table-layout:fixed}
.grid th{text-align:start;font-size:.7em;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:.6em .8em}
.grid td{padding:.85em .8em;vertical-align:top}
.grid td:first-child{font-weight:700}
.grid td.ph{white-space:nowrap;overflow-wrap:normal;font-variant-numeric:tabular-nums}
.notes{margin-top:calc(var(--u)*6);font-size:.95em}
.notes p+p,.notes p+ul,.notes ul+p,.notes ul+ul{margin-top:.7em}
.notes ul{list-style:none}
.notes li{position:relative;padding-inline-start:1.3em}
.notes li::before{content:"";position:absolute;inset-inline-start:.1em;top:.6em;width:.45em;height:.45em;border-radius:50%;background:var(--accent)}
.sitter{font-size:1.12em;line-height:1.55}
.wifi-card{position:relative;width:78%;margin:calc(var(--u)*6) auto calc(var(--u)*4);padding:calc(var(--u)*9) calc(var(--u)*10)}
.wifi-card svg{width:calc(var(--u)*13);height:calc(var(--u)*11);display:block;margin-bottom:calc(var(--u)*3)}
.wifi-label{font-family:var(--head);font-size:1.9em;line-height:1.05;margin-bottom:calc(var(--u)*5)}
.wifi-card dl{display:grid;grid-template-columns:max-content 1fr;gap:calc(var(--u)*3.2) calc(var(--u)*5);align-items:center}
.wifi-card dt{font-size:.72em;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.wifi-card dd{font-family:var(--mono,var(--body));font-size:1.35em;font-weight:700;padding:.3em .7em;background:var(--chip,rgba(0,0,0,.06));border-radius:.5em;width:fit-content;max-width:100%}
.cut{text-align:center;font-size:.72em;color:var(--muted);letter-spacing:.04em}
.cover-body{display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:center;gap:calc(var(--u)*5)}
.cover-art{width:calc(var(--u)*92);height:auto;display:block}
.cover-kicker{font-size:.78em;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--accent)}
.cover-title{font-family:var(--head);font-size:4.1em;line-height:1;color:var(--head-ink,var(--ink));max-width:100%}
.cover-sub{font-size:1.3em;max-width:80%;color:var(--muted)}
.cover-address{font-size:.9em;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.cover-index{list-style:none;display:flex;flex-wrap:wrap;justify-content:center;gap:.5em .6em;max-width:86%;font-size:.8em}
.cover-index li{padding:.3em .9em;border-radius:2em;border:1px solid var(--rule);color:var(--ink)}
.fridge-grid{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*7) calc(var(--u)*8);align-content:start}
.fblock h3{font-family:var(--head);font-size:1.45em;line-height:1.1;margin-bottom:.5em;padding-bottom:.3em;border-bottom:2px solid var(--accent)}
.fblock ul{list-style:none}
.fblock li{display:flex;justify-content:space-between;gap:.8em;align-items:baseline;padding:.42em 0;border-bottom:1px dotted var(--rule);font-size:1.02em}
.fblock li b{font-weight:800;text-align:end;white-space:nowrap}
.fblock li span{min-width:0}
.fblock li small{display:block;font-size:.76em;color:var(--muted)}
.preview{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
.preview .pair{display:flex;flex-wrap:wrap;gap:28px;justify-content:center}
.preview figcaption{font:600 15px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.preview figcaption span{color:#5f6368;font-weight:400}
@media print{
  html,body{width:var(--page-w)}
  body{background:none;padding:0;display:block;min-height:0}
  .page{box-shadow:none;break-after:page}
  .page:last-child{break-after:auto}
}`;

// Shrink the text of each page in small steps until the body fits. Runs again after
// web fonts load and before printing. Sets data-fit on <html> for the checks.
const FIT_SCRIPT = `(function(){function fit(){var bad=0;document.querySelectorAll('.page').forEach(function(c){var b=c.querySelector('.page-body');var s=1;c.style.setProperty('--scale','1');while(b&&b.scrollHeight>b.clientHeight+1&&s>0.56){s=Math.round((s-0.03)*100)/100;c.style.setProperty('--scale',String(s));}c.setAttribute('data-scale',String(s));if(b&&b.scrollHeight>b.clientHeight+1)bad++;});document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

const HOUSE = `<svg class="cover-art" viewBox="0 0 220 150" role="img" aria-label="A small house with a tree">
<ellipse class="a-ground" cx="110" cy="136" rx="100" ry="9"/>
<rect class="a-trunk" x="31" y="96" width="6" height="40"/>
<circle class="a-leaf" cx="34" cy="84" r="22"/><circle class="a-leaf2" cx="24" cy="98" r="14"/>
<rect class="a-chimney" x="136" y="40" width="12" height="26"/>
<rect class="a-wall" x="70" y="68" width="100" height="68"/>
<polygon class="a-roof" points="60,72 120,24 180,72 168,72 120,36 72,72"/>
<polygon class="a-roof a-roof-fill" points="60,74 120,26 180,74"/>
<rect class="a-door" x="108" y="100" width="22" height="36" rx="2"/>
<rect class="a-win" x="80" y="84" width="20" height="20" rx="2"/><rect class="a-win" x="140" y="84" width="20" height="20" rx="2"/>
<circle class="a-leaf" cx="188" cy="128" r="9"/><circle class="a-leaf2" cx="200" cy="130" r="7"/>
</svg>`;

const WIFI_ICON = `<svg viewBox="0 0 52 44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M4 16a31 31 0 0 1 44 0"/><path d="M12 25a19 19 0 0 1 28 0"/><path d="M20 34a8 8 0 0 1 12 0"/><circle cx="26" cy="41" r="1.5" fill="currentColor"/></svg>`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

const has = (doc, kind) => doc.sections.find((s) => s.kind === kind);
const cell = (v) => esc(v ?? '');

/** The fridge page lists what the household reads at a glance. Null when no source section exists. */
function fridgeBlocks(doc) {
  const blocks = [];
  const contacts = has(doc, 'contacts');
  if (contacts) blocks.push({ title: contacts.title || 'Call first', rows: contacts.items.slice(0, 6).map((r) => [r.name, r.phone || '', r.role]) });
  const bins = has(doc, 'bins');
  if (bins) blocks.push({ title: bins.title || 'Bin days', rows: bins.items.slice(0, 5).map((r) => [r.name, r.day || '', r.notes]) });
  const rota = has(doc, 'rota');
  if (rota) blocks.push({ title: rota.title || 'This week', rows: rota.items.slice(0, 6).map((r) => [r.task, r.who || '', r.when]) });
  const dates = has(doc, 'dates');
  if (dates) blocks.push({ title: dates.title || 'Dates to know', rows: dates.items.slice(0, 5).map((r) => [r.label, r.date || '', r.notes]) });
  return blocks;
}

/** How many sheets the binder prints: cover, one per section, and the fridge page if any. */
export function pageCount(doc) {
  return 1 + doc.sections.length + (fridgeBlocks(doc).length ? 1 : 0);
}

const tabs = (doc, active) =>
  `<nav class="tabs" aria-hidden="true">${doc.sections
    .map((s, i) => `<span class="tab t${i % 6}${i === active ? ' on' : ''}">${esc(KINDS[s.kind].tab)}</span>`)
    .join('')}</nav>`;

function frame(theme, paper, extra, inner) {
  const k = (paper.w / 210).toFixed(4);
  return `<article class="page theme-${theme.id} ${extra}" style="--w:${paper.w}mm;--h:${paper.h}mm;--k:${k}">${inner}</article>`;
}

function cover(doc, theme, paper) {
  const index = doc.sections.map((s) => `<li>${esc(s.title || KINDS[s.kind].label)}</li>`).join('');
  return frame(theme, paper, 'cover', `${tabs(doc, -1)}
<div class="page-body cover-body">${HOUSE}
<p class="cover-kicker">Home binder</p>
<h1 class="cover-title" dir="auto">${esc(doc.title)}</h1>
${doc.subtitle ? `<p class="cover-sub" dir="auto">${esc(doc.subtitle)}</p>` : ''}
${doc.address ? `<p class="cover-address" dir="auto">${esc(doc.address)}</p>` : ''}
<ol class="cover-index">${index}</ol></div>
<footer class="page-foot"><span>Private household information. Keep it at home.</span><span></span></footer>`);
}

function sectionBody(s) {
  const kind = KINDS[s.kind];
  let html = '';
  if (s.kind === 'wifi') {
    html = `<div class="wifi-card">${WIFI_ICON}<p class="wifi-label">Guest Wi-Fi</p><dl><dt>Network</dt><dd dir="auto">${esc(s.network)}</dd>${
      s.password ? `<dt>Password</dt><dd dir="auto">${esc(s.password)}</dd>` : ''
    }</dl></div><p class="cut">Cut along the card edge and leave it where guests can see it.</p>`;
  } else if (s.kind === 'sitter') {
    html = `<div class="sitter">${notesToHtml(s.notes)}</div>`;
  } else {
    const cols = kind.cols.filter(([key]) => s.items.some((r) => r[key]));
    html = `<table class="grid"><colgroup>${cols.map(([key]) => `<col${key === 'notes' ? ' style="width:34%"' : ''}>`).join('')}</colgroup><thead><tr>${cols
      .map(([, label]) => `<th>${esc(label)}</th>`)
      .join('')}</tr></thead><tbody>${s.items
      .map((r) => `<tr>${cols.map(([key]) => `<td dir="auto"${key === 'phone' ? ' class="ph"' : ''}>${cell(r[key])}</td>`).join('')}</tr>`)
      .join('')}</tbody></table>`;
  }
  if (s.notes && s.kind !== 'sitter') html += `<div class="notes">${notesToHtml(s.notes)}</div>`;
  return html;
}

function sectionPage(doc, i, theme, paper, total) {
  const s = doc.sections[i];
  return frame(theme, paper, `kind-${s.kind}`, `${tabs(doc, i)}
<header class="page-head"><p class="page-kicker">Section ${i + 1} of ${doc.sections.length}</p><h2 class="page-title" dir="auto">${esc(s.title || KINDS[s.kind].label)}</h2></header>
<div class="page-body">${sectionBody(s)}</div>
<footer class="page-foot"><span dir="auto">${esc(doc.title)}</span><span>${i + 2} / ${total}</span></footer>`);
}

function fridgePage(doc, theme, paper, total) {
  const blocks = fridgeBlocks(doc);
  const html = blocks
    .map((b) => `<section class="fblock"><h3 dir="auto">${esc(b.title)}</h3><ul>${b.rows
      .map(([a, b2, c]) => `<li><span dir="auto">${esc(a)}${c ? `<small>${esc(c)}</small>` : ''}</span><b dir="auto">${esc(b2)}</b></li>`)
      .join('')}</ul></section>`)
    .join('');
  return frame(theme, paper, 'fridge', `
<header class="page-head"><p class="page-kicker">Fridge page</p><h2 class="page-title" dir="auto">${esc(doc.title)}</h2></header>
<div class="page-body"><div class="fridge-grid">${html}</div></div>
<footer class="page-foot"><span>Pin this page where everyone can see it.</span><span>${total} / ${total}</span></footer>`);
}

/** All pages of one binder, in print order. */
function pages(doc, theme, paper) {
  const total = pageCount(doc);
  const out = [cover(doc, theme, paper)];
  doc.sections.forEach((_, i) => out.push(sectionPage(doc, i, theme, paper, total)));
  if (fridgeBlocks(doc).length) out.push(fridgePage(doc, theme, paper, total));
  return out;
}

function page({ doc, themes, paper, body, webfonts }) {
  const lang = doc.lang || 'en';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(doc.title)}</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--page-w:${paper.w}mm;--page-h:${paper.h}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body>
${body}
<script>${FIT_SCRIPT}</script>
</body>
</html>
`;
}

/** Render one print-ready binder. Options override the document's theme and paper. */
export function renderBinder(doc, { theme, paper, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  return page({ doc, themes: [t], paper: p, body: pages(doc, t, p).join('\n'), webfonts });
}

/** Render the cover and the first page of the binder in several themes, for the user to pick one. */
export function renderPreview(doc, { themes = THEME_IDS, paper, webfonts = true } = {}) {
  const list = themes.map(pickTheme);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const body = list
    .map((t) => {
      const all = pages(doc, t, p);
      return `<figure class="preview"><div class="pair">${all[0]}${all[1]}</div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`;
    })
    .join('\n');
  return page({ doc, themes: list, paper: p, body, webfonts });
}
