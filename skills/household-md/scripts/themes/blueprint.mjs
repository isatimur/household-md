// Blueprint: the house as a drawing. Condensed technical caps, monospace data,
// blue line work on a drafting grid, a title block on every page.

export default {
  id: 'blueprint',
  label: 'Blueprint plan',
  mood: 'Condensed capitals, monospace data, blue line on a drafting grid. The plan of the house.',
  fonts: ['Barlow+Condensed:wght@500;600;700', 'IBM+Plex+Mono:wght@400;500;600'],
  css: `
.theme-blueprint{--paper:#f4f8fd;--ink:#14366b;--accent:#1f5fc4;--muted:#5d79a6;--rule:#9db8e0;--chip:#e3edfb;--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  --head:"Barlow Condensed","Arial Narrow","Noto Sans Arabic","Noto Sans JP",sans-serif;--body:"IBM Plex Mono",ui-monospace,Menlo,"Noto Sans Arabic","Noto Sans JP",monospace;
  --t0:#1f5fc4;--t1:#0f8fa8;--t2:#2c4fa0;--t3:#3b7fd1;--t4:#14366b;--t5:#5a8fd8;
  background-image:linear-gradient(rgba(31,95,196,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(31,95,196,.14) 1px,transparent 1px),linear-gradient(rgba(31,95,196,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(31,95,196,.07) 1px,transparent 1px);
  background-size:calc(var(--u)*20) calc(var(--u)*20),calc(var(--u)*20) calc(var(--u)*20),calc(var(--u)*4) calc(var(--u)*4),calc(var(--u)*4) calc(var(--u)*4);
  font-size:calc(var(--k)*var(--scale,1)*11.6pt)}
.theme-blueprint::before{content:"";position:absolute;inset:calc(var(--u)*6) calc(var(--u)*6) calc(var(--u)*6) calc(var(--u)*6);border:calc(var(--u)*.6) solid var(--accent);pointer-events:none}
.theme-blueprint .page-kicker{font-family:var(--mono);font-weight:500;color:var(--accent)}
.theme-blueprint .page-title{font-weight:600;font-size:3.3em;text-transform:uppercase;letter-spacing:.015em;line-height:.95}
.theme-blueprint .page-head{padding-bottom:calc(var(--u)*3);border-bottom:calc(var(--u)*.5) solid var(--accent)}
.theme-blueprint .grid{background:rgba(244,248,253,.9)}
.theme-blueprint .grid th{font-family:var(--head);font-size:.95em;font-weight:600;letter-spacing:.12em;background:var(--ink);color:#fff}
.theme-blueprint .grid td{border:1px solid var(--rule);font-size:.95em}
.theme-blueprint .grid td:first-child{font-family:var(--head);font-size:1.25em;font-weight:600;letter-spacing:.03em;text-transform:uppercase;color:var(--ink)}
.theme-blueprint .notes,.theme-blueprint .sitter{background:rgba(244,248,253,.92);padding:calc(var(--u)*3);border:1px dashed var(--accent)}
.theme-blueprint .tab{border-radius:0;font-family:var(--head);font-weight:600;letter-spacing:.12em}
.theme-blueprint .page-foot{font-family:var(--mono);margin-top:calc(var(--u)*2);padding:calc(var(--u)*2) calc(var(--u)*3);border:calc(var(--u)*.4) solid var(--accent);background:var(--paper);color:var(--ink);letter-spacing:.06em;text-transform:uppercase}
.theme-blueprint .wifi-card{background:rgba(244,248,253,.95);border:calc(var(--u)*.5) solid var(--accent);color:var(--accent)}
.theme-blueprint .wifi-card dd{border:1px solid var(--accent);border-radius:0;background:#fff;color:var(--ink)}
.theme-blueprint .wifi-label{font-weight:600;text-transform:uppercase;letter-spacing:.03em;color:var(--ink)}
.theme-blueprint .cover-body{align-items:flex-start;text-align:start;justify-content:flex-start;gap:calc(var(--u)*5)}
.theme-blueprint .cover-art{width:calc(var(--u)*128);align-self:center;margin-top:calc(var(--u)*8)}
.theme-blueprint .cover-title{font-weight:700;text-transform:uppercase;font-size:5.4em;line-height:.9;letter-spacing:.01em;margin-top:calc(var(--u)*4)}
.theme-blueprint .cover-kicker,.theme-blueprint .cover-address{font-family:var(--mono)}
.theme-blueprint .cover-sub{font-family:var(--head);font-size:1.6em;max-width:90%}
.theme-blueprint .cover-index{justify-content:flex-start;max-width:100%;font-family:var(--mono)}
.theme-blueprint .cover-index li{border-radius:0;border-color:var(--accent);background:rgba(244,248,253,.9)}
.theme-blueprint .a-ground{fill:none;stroke:var(--accent);stroke-width:1.4;stroke-dasharray:5 4}
.theme-blueprint .a-trunk{fill:none;stroke:var(--accent);stroke-width:2}
.theme-blueprint .a-leaf,.theme-blueprint .a-leaf2,.theme-blueprint .a-wall,.theme-blueprint .a-door,.theme-blueprint .a-win,.theme-blueprint .a-chimney,.theme-blueprint .a-roof-fill{fill:rgba(244,248,253,.9);stroke:var(--accent);stroke-width:1.8}
.theme-blueprint .a-roof{fill:var(--accent);stroke:var(--accent)}.theme-blueprint .a-roof-fill{fill:rgba(31,95,196,.12)}
.theme-blueprint .fblock h3{font-weight:600;text-transform:uppercase;letter-spacing:.06em;background:var(--ink);color:#fff;padding:.25em .6em;border:0;margin-bottom:0}
.theme-blueprint .fblock ul{border:1px solid var(--rule);background:rgba(244,248,253,.92);padding:0 .6em}
.theme-blueprint .fblock li{border-bottom:1px solid var(--rule);font-size:.92em}
.theme-blueprint .fblock li b{font-family:var(--mono);color:var(--accent)}
`,
};
