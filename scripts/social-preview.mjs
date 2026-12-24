import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { locales } from '../content/site.mjs';

// The 1200x630 card shown when the site is shared. No version number, so it stays true between releases.
const require = createRequire(process.env.DTC_NODE_MODULES ? process.env.DTC_NODE_MODULES + '/package.json' : import.meta.url);
const { chromium } = require('playwright');
const baseURL = process.env.DTC_PREVIEW_URL || 'http://127.0.0.1:8893';
const root = fileURLToPath(new URL('../', import.meta.url));
const place = { en: 'US App Store · July 2026', ko: '미국 App Store · 2026년 7월' };
const browser = await chromium.launch({ headless: true, channel: process.env.DTC_BROWSER_CHANNEL });
try {
  for (const [lang, t] of Object.entries(locales)) {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.goto(baseURL);
    await page.setContent(`<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><style>
      @font-face{font-family:G;font-weight:500;src:url(${baseURL}/assets/fonts/GmarketSansMedium.woff2)}@font-face{font-family:G;font-weight:700;src:url(${baseURL}/assets/fonts/GmarketSansBold.woff2)}
      *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#050607;color:#fff;font-family:G,sans-serif;position:relative;overflow:hidden}
      .earth{position:absolute;width:780px;right:-190px;top:-62px}
      main{position:absolute;left:66px;top:74px;width:620px}h1{font-size:${lang === 'ko' ? 72 : 60}px;line-height:1.1;font-weight:700;letter-spacing:-.04em;margin:0 0 26px}
      .lead{font-size:29px;line-height:1.42;font-weight:500;letter-spacing:-.03em;color:#cfe3ee;margin:0;word-break:keep-all;text-wrap:balance}
      .award{position:absolute;left:66px;bottom:62px;width:540px;height:178px;display:grid;place-content:center;text-align:center}
      .award i{position:absolute;top:0;width:86px;height:178px;overflow:hidden}.award i img{position:absolute;top:0;height:178px;filter:invert(1);opacity:.92}.award i:first-child{left:0}.award i:first-child img{left:0}.award i+i{right:0}.award i+i img{right:0}
      .award b{font-size:25px;letter-spacing:-.02em}.award span{font-size:17px;color:#bcd2de;margin-top:12px;letter-spacing:-.02em}
    </style></head><body><img class="earth" src="${baseURL}/assets/media/earth-first-frame-2048.webp" alt=""><main><h1>${t.heroTitle}</h1><p class="lead">${t.heroLead}<br>${lang === 'ko' ? 'iPhone과 iPad에서, 무료로 시작하세요.' : 'Free to start on iPhone and iPad.'}</p></main>
    <div class="award"><i><img src="${baseURL}/assets/laurel-0925.png" alt=""></i><i><img src="${baseURL}/assets/laurel-0925.png" alt=""></i><b>Best New Apps and Updates</b><span>${place[lang]}</span></div></body></html>`);
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(image => image.decode())]));
    await page.screenshot({ path: root + `assets/media/social-${lang}.jpg`, type: 'jpeg', quality: 90 });
    await page.close();
  }
} finally { await browser.close(); }
console.log('Generated two 1200x630 social cards.');

