// Calm: a soft home binder. Heavy rounded serif headlines, friendly sans text,
// sage and forest green, colour-coded tabs, a small hill under the cover.

export default {
  id: 'calm',
  label: 'Calm binder',
  mood: 'Soft rounded serif, forest green and sage, colour-coded tabs. The family binder.',
  fonts: ['Fraunces:opsz,wght,SOFT@9..144,600..900,0..100', 'Nunito:wght@400..800'],
  css: `
.theme-calm{--paper:#fbfaf5;--ink:#2e3a2a;--head-ink:#2f4a22;--accent:#b8553c;--muted:#6d7765;--rule:#cfd6c2;--chip:#e9eedf;
  --head:"Fraunces","Iowan Old Style",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;--body:"Nunito","Avenir Next","Segoe UI","Noto Sans Arabic","Noto Sans JP",sans-serif;
  --t0:#d8543c;--t1:#e8908a;--t2:#e9a93a;--t3:#8fb07a;--t4:#6b9a62;--t5:#e0753f;
  background-image:radial-gradient(ellipse 90% 40% at 50% 112%,#dfe8d0 0,#dfe8d0 60%,transparent 61%)}
.theme-calm .page-title,.theme-calm .cover-title,.theme-calm .wifi-label,.theme-calm .fblock h3{font-weight:850;font-variation-settings:"SOFT" 100,"WONK" 0;letter-spacing:-.01em}
.theme-calm .page-head{padding-bottom:calc(var(--u)*4);border-bottom:calc(var(--u)*.6) solid var(--accent);border-image:linear-gradient(90deg,var(--accent) 0 14mm,var(--rule) 14mm) 1}
.theme-calm .grid th{background:#dfe8d0;color:#33502a;padding:.7em .9em}
.theme-calm .grid th:first-child{border-radius:.7em 0 0 .7em}
.theme-calm .grid th:last-child{border-radius:0 .7em .7em 0}
.theme-calm .grid td{border-bottom:1px solid var(--rule)}
.theme-calm .grid td:first-child{color:#2f4a22}
.theme-calm .wifi-card{background:#f3f0e4;border-radius:calc(var(--u)*6);box-shadow:0 calc(var(--u)*1.5) calc(var(--u)*5) rgba(60,70,40,.18);border:2px dashed #b9c4a6;color:var(--accent)}
.theme-calm .wifi-card dd,.theme-calm .wifi-card dt{color:var(--ink)}
.theme-calm .wifi-card dt{color:var(--muted)}
.theme-calm .cover-title{font-size:4.6em;font-style:normal}
.theme-calm .cover-kicker{color:var(--accent)}
.theme-calm .cover-index li{background:#fff;border-color:#d4dcc6}
.theme-calm .a-ground{fill:#dfe8d0}.theme-calm .a-trunk{fill:#8a6a4c}.theme-calm .a-leaf{fill:#6f9a5e}.theme-calm .a-leaf2{fill:#8fb578}
.theme-calm .a-wall{fill:#f2e6cf;stroke:#2f4a22;stroke-width:2}.theme-calm .a-roof{fill:#d8543c}.theme-calm .a-roof-fill{stroke:#2f4a22;stroke-width:2}
.theme-calm .a-chimney{fill:#c1432f}.theme-calm .a-door{fill:#9a6b4a}.theme-calm .a-win{fill:#cfe2e8;stroke:#2f4a22;stroke-width:2}
.theme-calm .fblock h3{color:#2f4a22;border-color:#8fb07a}
.theme-calm .fblock li{border-bottom:1.5px dotted #b9c4a6}
`,
};
