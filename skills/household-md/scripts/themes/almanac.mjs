// Almanac: a bound household ledger. Didone display type, Baskerville text,
// ink navy with gold hairlines, centred headings and a double frame.

export default {
  id: 'almanac',
  label: 'Almanac ledger',
  mood: 'Didone headings, Baskerville text, navy ink and gold hairlines. The heirloom ledger.',
  fonts: ['Playfair+Display:ital,wght@0,500..800;1,500..700', 'Libre+Baskerville:ital,wght@0,400;0,700;1,400'],
  css: `
.theme-almanac{--paper:#fcfbf7;--ink:#1c2740;--accent:#a07a2c;--muted:#6a7186;--rule:#d6cdb4;--chip:#f3edda;
  --head:"Playfair Display","Bodoni 72",Didot,Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;--body:"Libre Baskerville",Baskerville,Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;
  --t0:#1c2740;--t1:#7b2d3b;--t2:#a07a2c;--t3:#2f5d50;--t4:#4a4f7a;--t5:#8a5a2b;
  font-size:calc(var(--k)*var(--scale,1)*12.2pt)}
.theme-almanac::before{content:"";position:absolute;inset:calc(var(--u)*7) calc(var(--u)*12) calc(var(--u)*7) calc(var(--u)*7);border:calc(var(--u)*.35) solid var(--ink);outline:calc(var(--u)*.3) solid var(--accent);outline-offset:calc(var(--u)*-1.6);pointer-events:none}
.theme-almanac .page-head{text-align:center;padding-bottom:calc(var(--u)*5)}
.theme-almanac .page-head::after{content:"\\2766";display:block;margin-top:.6em;color:var(--accent);font-size:1.2em}
.theme-almanac .page-kicker{font-family:var(--body);font-style:italic;text-transform:none;letter-spacing:.06em;font-size:.82em;font-weight:400;color:var(--accent)}
.theme-almanac .page-title{font-weight:700;font-size:2.7em;letter-spacing:.005em}
.theme-almanac .grid th{font-family:var(--head);font-size:.78em;letter-spacing:.14em;border-top:calc(var(--u)*.5) double var(--ink);border-bottom:calc(var(--u)*.35) solid var(--ink);text-align:start;color:var(--ink)}
.theme-almanac .grid td{border-bottom:1px solid var(--rule);line-height:1.38}
.theme-almanac .grid td:first-child{font-family:var(--head);font-weight:700;font-size:1.05em}
.theme-almanac .grid tbody tr:nth-child(even) td{background:#f7f3e6}
.theme-almanac .tab{font-family:var(--head);border-radius:0;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,.5em 50%)}
.theme-almanac .wifi-card{background:#fff;border:calc(var(--u)*.4) solid var(--ink);outline:calc(var(--u)*.35) solid var(--accent);outline-offset:calc(var(--u)*-2.2);text-align:center;color:var(--accent)}
.theme-almanac .wifi-card svg{margin-inline:auto}
.theme-almanac .wifi-card dl{grid-template-columns:1fr;justify-items:center;gap:calc(var(--u)*1.2)}
.theme-almanac .wifi-card dt{margin-top:calc(var(--u)*2)}
.theme-almanac .wifi-card dd{background:none;border-bottom:1px solid var(--ink);border-radius:0;font-family:var(--head);color:var(--ink)}
.theme-almanac .wifi-label{color:var(--ink);font-style:italic}
.theme-almanac.cover::before{inset:calc(var(--u)*9) calc(var(--u)*14) calc(var(--u)*9) calc(var(--u)*9)}
.theme-almanac .cover-title{font-weight:700;font-size:3.9em;letter-spacing:-.005em}
.theme-almanac .cover-kicker{font-family:var(--head);letter-spacing:.42em}
.theme-almanac .cover-sub{font-style:italic;font-size:1.15em}
.theme-almanac .cover-index li{border:0;border-radius:0;padding:.15em .3em;font-style:italic}
.theme-almanac .cover-index li+li::before{content:"\\00b7";margin-inline-end:.7em;color:var(--accent)}
.theme-almanac .a-ground{fill:none;stroke:var(--accent);stroke-width:1.2}.theme-almanac .a-trunk{fill:none;stroke:var(--ink);stroke-width:2}
.theme-almanac .a-leaf,.theme-almanac .a-leaf2,.theme-almanac .a-wall,.theme-almanac .a-door,.theme-almanac .a-win,.theme-almanac .a-chimney{fill:var(--paper);stroke:var(--ink);stroke-width:1.8}
.theme-almanac .a-roof{fill:var(--accent);stroke:var(--ink);stroke-width:1.4}.theme-almanac .a-roof-fill{fill:var(--paper)}
.theme-almanac .fblock h3{font-style:italic;border-bottom:calc(var(--u)*.35) double var(--ink)}
.theme-almanac .fblock li b{font-family:var(--head)}
.theme-almanac .fridge .page-head{text-align:start}
`,
};
