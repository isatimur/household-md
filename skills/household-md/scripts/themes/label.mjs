// Label: the label-maker binder. Bebas capitals, Work Sans text, thick black rules
// and a yellow label block. Loud, quick to scan from across the kitchen.

export default {
  id: 'label',
  label: 'Label maker',
  mood: 'Tall capitals, thick black rules, a yellow label block. Quick to scan across the kitchen.',
  fonts: ['Bebas+Neue', 'Work+Sans:wght@400..800'],
  css: `
.theme-label{--paper:#ffffff;--ink:#121212;--accent:#121212;--muted:#555555;--rule:#121212;--chip:#ffe14a;
  --head:"Bebas Neue","Arial Narrow",Impact,"Noto Sans Arabic","Noto Sans JP",sans-serif;--body:"Work Sans","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --t0:#121212;--t1:#e0301e;--t2:#1b6fe0;--t3:#121212;--t4:#e0301e;--t5:#1b6fe0;--tab-ink:#fff;
  border-top:calc(var(--u)*5) solid #121212}
.theme-label .page-kicker{display:inline-block;background:#121212;color:#ffe14a;padding:.35em .7em .3em;letter-spacing:.14em}
.theme-label .page-title{font-size:4.6em;line-height:.88;font-weight:400;letter-spacing:.01em;text-transform:uppercase;margin-top:.1em}
.theme-label .page-head{padding-bottom:calc(var(--u)*4);border-bottom:calc(var(--u)*1.2) solid #121212}
.theme-label .grid th{background:#ffe14a;color:#121212;border-block:calc(var(--u)*.8) solid #121212;font-size:.74em;letter-spacing:.14em}
.theme-label .grid td{border-bottom:calc(var(--u)*.45) solid #121212;padding:.85em .8em}
.theme-label .grid td:first-child{font-family:var(--head);font-size:1.7em;font-weight:400;line-height:1;letter-spacing:.02em;text-transform:uppercase}
.theme-label .tab{border-radius:0;font-weight:400;font-size:.9em;letter-spacing:.1em;opacity:.45;border-block:calc(var(--u)*.5) solid var(--paper)}
.theme-label .tab.on{opacity:1}
.theme-label .page-foot{border-top:calc(var(--u)*.8) solid #121212;margin-top:calc(var(--u)*2);color:#121212;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.theme-label .notes{border-inline-start:calc(var(--u)*2) solid #ffe14a;padding-inline-start:calc(var(--u)*3)}
.theme-label .notes li::before{border-radius:0}
.theme-label .wifi-card{background:#ffe14a;border:calc(var(--u)*1.2) solid #121212;box-shadow:calc(var(--u)*2) calc(var(--u)*2) 0 #121212;color:#121212;transform:rotate(-1.2deg)}
.theme-label .wifi-label{font-family:var(--head);font-size:3.6em;font-weight:400;text-transform:uppercase;line-height:.9}
.theme-label .wifi-card dt{color:#121212}
.theme-label .wifi-card dd{background:#fff;border:calc(var(--u)*.7) solid #121212;border-radius:0;font-family:var(--body)}
.theme-label .cover-body{align-items:flex-start;text-align:start;justify-content:flex-end;gap:calc(var(--u)*4);padding-bottom:calc(var(--u)*6)}
.theme-label .cover-art{width:calc(var(--u)*100);margin-bottom:calc(var(--u)*4)}
.theme-label .cover-kicker{background:#121212;color:#ffe14a;padding:.5em 1em .4em;letter-spacing:.3em}
.theme-label .cover-title{font-family:var(--head);font-weight:400;font-size:9.4em;line-height:.82;text-transform:uppercase;letter-spacing:.005em}
.theme-label .cover-sub{font-size:1.25em;font-weight:600;color:var(--ink);max-width:90%}
.theme-label .cover-address{color:var(--ink);font-weight:600}
.theme-label .cover-index{justify-content:flex-start;max-width:100%;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.theme-label .cover-index li{border:calc(var(--u)*.7) solid #121212;border-radius:0;background:#ffe14a}
.theme-label .a-ground{fill:#121212}.theme-label .a-trunk{fill:#121212}.theme-label .a-leaf,.theme-label .a-leaf2{fill:#121212}
.theme-label .a-wall{fill:#fff;stroke:#121212;stroke-width:3}.theme-label .a-roof{fill:#e0301e;stroke:#121212;stroke-width:3}.theme-label .a-roof-fill{stroke:#121212}
.theme-label .a-chimney{fill:#121212}.theme-label .a-door{fill:#121212}.theme-label .a-win{fill:#ffe14a;stroke:#121212;stroke-width:3}
.theme-label .fblock h3{font-size:2.4em;font-weight:400;line-height:.95;text-transform:uppercase;background:#ffe14a;border:0;border-block:calc(var(--u)*.9) solid #121212;padding:.15em .3em .1em;margin-bottom:.2em}
.theme-label .fblock li{border-bottom:calc(var(--u)*.4) solid #121212;font-weight:600}
.theme-label .fblock li b{font-family:var(--head);font-weight:400;font-size:1.5em;letter-spacing:.03em}
`,
};
