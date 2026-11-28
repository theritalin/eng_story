const { chromium } = require('playwright');
const fs = require('fs');
const G = process.argv[2]; // docs/play-store/graphics
const SS = G + '/screenshots';
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');

const C = { navy: '#2C384A', navyDark: '#1F2937', card: '#3A4256', orange: '#F57C00', amber: '#FFA000', yellow: '#FFCA28', grey: '#ECEFF1', muted: '#B0BEC5' };
const base = `*{margin:0;padding:0;box-sizing:border-box}body{font-family:Inter,sans-serif;overflow:hidden}`;

// Book + speech bubble mark (viewBox 0 0 512 512)
const mark = `
<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34435A"/><stop offset="1" stop-color="${C.navyDark}"/></linearGradient></defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <!-- open book -->
  <path d="M256 196 C210 168 150 160 96 168 L96 388 C150 380 210 388 256 414 Z" fill="${C.grey}"/>
  <path d="M256 196 C302 168 362 160 416 168 L416 388 C362 380 302 388 256 414 Z" fill="#FFFFFF"/>
  <path d="M256 196 L256 414" stroke="${C.navy}" stroke-width="6"/>
  <g stroke="${C.muted}" stroke-width="12" stroke-linecap="round" fill="none">
    <path d="M126 236 C165 230 200 234 230 246"/><path d="M126 276 C165 270 200 274 230 286"/><path d="M126 316 C165 310 200 314 230 326"/>
    <path d="M286 286 C316 274 350 270 386 276"/><path d="M286 326 C316 314 350 310 386 316"/>
  </g>
  <!-- highlighted word on right page -->
  <rect x="280" y="228" width="108" height="30" rx="10" fill="${C.yellow}"/>
  <!-- speech bubble -->
  <path d="M300 64 h120 a36 36 0 0 1 36 36 v52 a36 36 0 0 1 -36 36 h-58 l-34 34 v-34 h-28 a36 36 0 0 1 -36 -36 v-52 a36 36 0 0 1 36 -36 z" fill="${C.orange}"/>
  <text x="360" y="148" text-anchor="middle" font-family="Inter" font-weight="800" font-size="64" fill="#FFFFFF">Aa</text>
</svg>`;

const pages = {
  'icon-512.png': { w: 512, h: 512, html: `<style>${base}svg{width:512px;height:512px;display:block}</style>${mark}` },
  'feature-graphic-1024x500.png': {
    w: 1024, h: 500,
    html: `<style>${base}
      .bg{width:1024px;height:500px;background:linear-gradient(135deg,#34435A 0%,${C.navyDark} 100%);position:relative}
      .glow{position:absolute;right:-80px;top:-120px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(255,202,40,.16),rgba(255,202,40,0) 70%)}
      .left{position:absolute;left:72px;top:0;height:500px;width:560px;display:flex;flex-direction:column;justify-content:center}
      .logo{width:96px;height:96px;border-radius:22px;overflow:hidden;margin-bottom:26px;box-shadow:0 8px 24px rgba(0,0,0,.35)}
      .logo svg{width:96px;height:96px;display:block}
      h1{color:#fff;font-size:58px;font-weight:800;letter-spacing:-1px;line-height:1.05}
      h1 span{color:${C.yellow}}
      p{color:${C.grey};font-size:27px;font-weight:500;margin-top:16px;line-height:1.3}
      .pills{display:flex;gap:10px;margin-top:26px}
      .pill{background:${C.card};color:${C.grey};font-size:18px;font-weight:600;padding:8px 16px;border-radius:20px}
      .phone{position:absolute;right:100px;top:54px;width:220px;height:392px;border-radius:30px;background:#111827;padding:8px;box-shadow:0 18px 40px rgba(0,0,0,.45);transform:rotate(4deg)}
      .phone img{width:204px;height:376px;border-radius:22px;display:block;object-fit:cover;object-position:top}
    </style>
    <div class="bg"><div class="glow"></div>
      <div class="left">
        <div class="logo">${mark}</div>
        <h1>English Story <span>Pro</span></h1>
        <p>Read stories. Tap any word to translate.</p>
        <div class="pills"><div class="pill">50 stories</div><div class="pill">10 languages</div><div class="pill">No ads</div></div>
      </div>
      <div class="phone"><img src="${b64(SS + '/04-reader-translation.png')}"></div>
    </div>`,
  },
};

const captions = [
  ['01-home-levels', '50 stories', 'Beginner, Intermediate and Advanced'],
  ['02-language-picker', '10 languages', 'Word translations in your language'],
  ['03-reader', 'No ads', 'Clean, distraction-free reading'],
  ['04-reader-translation', 'Tap to translate', 'Tap any word to see its meaning'],
];
for (const [name, title, sub] of captions) {
  pages[`screenshots/captioned/${name}-caption.png`] = {
    w: 1080, h: 1920,
    html: `<style>${base}
      .bg{width:1080px;height:1920px;background:linear-gradient(180deg,${C.navyDark} 0%,#34435A 100%);display:flex;flex-direction:column;align-items:center}
      .cap{height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 80px}
      h1{color:${C.yellow};font-size:92px;font-weight:800;letter-spacing:-1px}
      p{color:${C.grey};font-size:44px;font-weight:500;margin-top:14px}
      .shot{width:903px;height:1590px;border-radius:44px 44px 0 0;overflow:hidden;box-shadow:0 -6px 40px rgba(0,0,0,.4);border:6px solid #111827;border-bottom:none}
      .shot img{width:891px;height:1584px;display:block}
    </style>
    <div class="bg"><div class="cap"><h1>${title}</h1><p>${sub}</p></div>
      <div class="shot"><img src="${b64(SS + '/' + name + '.png')}"></div></div>`,
  };
}

(async () => {
  const br = await chromium.launch();
  for (const [file, { w, h, html }] of Object.entries(pages)) {
    const p = await br.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.setContent(html);
    await p.evaluate(() => document.fonts.ready);
    const out = G + '/' + file;
    fs.mkdirSync(require('path').dirname(out), { recursive: true });
    await p.screenshot({ path: out });
    await p.close();
  }
  await br.close();
})().catch((e) => { console.error(e); process.exit(1); });
