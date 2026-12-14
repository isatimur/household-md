// Noticeboard: the busy family hall. Round Baloo headlines, DM Sans text, teal and
// plum, chunky chips and dotted frames. Warm, bouncy and kid-friendly.

export default {
  id: 'noticeboard',
  label: 'Family noticeboard',
  mood: 'Round Baloo headlines, teal and plum, chunky chips and a dotted frame. Busy and bright.',
  fonts: ['Baloo+2:wght@500..800', 'DM+Sans:opsz,wght@9..40,400..700'],
  css: `
.theme-noticeboard{--paper:#f7fbfa;--ink:#233a40;--head-ink:#0f6b6e;--accent:#7a3f8e;--muted:#5f787d;--rule:#a9d3d1;--chip:#d9f0ee;
  --head:"Baloo 2","Nunito","Trebuchet MS","Noto Sans Arabic","Noto Sans JP",sans-serif;--body:"DM Sans","Segoe UI",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;
  --t0:#14938f;--t1:#7a3f8e;--t2:#f0a31f;--t3:#e2557a;--t4:#3f7fd8;--t5:#5aa84f}
.theme-noticeboard::before{content:"";position:absolute;inset:calc(var(--u)*6) calc(var(--u)*11) calc(var(--u)*6) calc(var(--u)*6);border:calc(var(--u)*1) dotted #14938f;border-radius:calc(var(--u)*7);pointer-events:none}
.theme-noticeboard .page-kicker{display:inline-block;background:var(--accent);color:#fff;border-radius:2em;padding:.35em 1em .3em;letter-spacing:.1em}
.theme-noticeboard .page-title{font-weight:800;font-size:3.1em;line-height:.98;letter-spacing:-.005em}
.theme-noticeboard .grid{border-collapse:separate;border-spacing:0 calc(var(--u)*1.6)}
.theme-noticeboard .grid th{color:var(--accent);padding:0 .9em}
.theme-noticeboard .grid td{background:var(--chip);padding:.8em .9em}
.theme-noticeboard .grid td:first-child{border-radius:1em 0 0 1em;font-family:var(--head);font-size:1.15em;color:#0f6b6e}
.theme-noticeboard .grid td:last-child{border-radius:0 1em 1em 0}
.theme-noticeboard .grid tbody tr:nth-child(3n+2) td{background:#efe3f3}
.theme-noticeboard .grid tbody tr:nth-child(3n+3) td{background:#fdecc9}
.theme-noticeboard .tab{border-radius:calc(var(--u)*4) 0 0 calc(var(--u)*4);font-weight:700;text-transform:none;letter-spacing:.02em;font-size:.72em}
[dir=rtl] .theme-noticeboard .tab{border-radius:0 calc(var(--u)*4) calc(var(--u)*4) 0}
.theme-noticeboard .wifi-card{background:#fff;border:calc(var(--u)*.9) dashed #14938f;border-radius:calc(var(--u)*8);color:#e2557a}
.theme-noticeboard .wifi-label{color:#0f6b6e;font-weight:800}
.theme-noticeboard .wifi-card dd{background:#d9f0ee;border-radius:2em;padding:.3em 1em;color:#0f6b6e}
.theme-noticeboard .cover-art{width:calc(var(--u)*100)}
.theme-noticeboard .cover-title{font-weight:800;font-size:4.9em;line-height:.95;color:#0f6b6e}
.theme-noticeboard .cover-kicker{background:var(--accent);color:#fff;border-radius:2em;padding:.5em 1.4em .4em}
.theme-noticeboard .cover-index li{border:0;font-weight:700}
.theme-noticeboard .cover-index li:nth-child(4n+1){background:#d9f0ee}.theme-noticeboard .cover-index li:nth-child(4n+2){background:#efe3f3}
.theme-noticeboard .cover-index li:nth-child(4n+3){background:#fdecc9}.theme-noticeboard .cover-index li:nth-child(4n+4){background:#fbdde6}
.theme-noticeboard .a-ground{fill:#c9e7e4}.theme-noticeboard .a-trunk{fill:#8a5a3b}.theme-noticeboard .a-leaf{fill:#5aa84f}.theme-noticeboard .a-leaf2{fill:#7cc46e}
.theme-noticeboard .a-wall{fill:#fff6dc}.theme-noticeboard .a-roof{fill:#7a3f8e}.theme-noticeboard .a-roof-fill{fill:#7a3f8e}
.theme-noticeboard .a-chimney{fill:#e2557a}.theme-noticeboard .a-door{fill:#f0a31f}.theme-noticeboard .a-win{fill:#8fd3e8}
.theme-noticeboard .fblock{background:var(--chip);border-radius:calc(var(--u)*6);padding:calc(var(--u)*5)}
.theme-noticeboard .fblock:nth-child(2){background:#efe3f3}.theme-noticeboard .fblock:nth-child(3){background:#fdecc9}.theme-noticeboard .fblock:nth-child(4){background:#fbdde6}
.theme-noticeboard .fblock h3{font-weight:800;color:#0f6b6e;border-bottom:calc(var(--u)*.8) dotted #14938f}
.theme-noticeboard .fblock li{border-bottom:1.5px dotted rgba(35,58,64,.35)}
`,
};
