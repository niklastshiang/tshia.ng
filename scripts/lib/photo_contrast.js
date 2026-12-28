// Measures the contrast of text that sits on a photo (the home page hero).
//
// axe cannot compute contrast over images and only flags such text for
// manual review, so pa11y skips these elements (scripts/lib/pa11y_config.py)
// and this script checks them instead, against the real pixels: for every
// element it hides the text, screenshots the box behind it and compares the
// text colour with the 95th percentile of the background's luminance (the
// bright end, so stray highlights do not count, but light patches do).
// WCAG 2.2 AA: 4.5:1, 3:1 for large text (24px, or 18.66px bold).
//
// Usage (inside the puppeteer container, site served on localhost:8080):
//   node photo_contrast.js <light|dark> <path>...

const puppeteer = require('/work/node_modules/puppeteer');

const SELECTOR = '.hero__text h1 span, .hero__text a, .has-banner .site-header a';
const HIDE = '.hero__text, .has-banner .site-header';
const VIEWPORTS = [
  {width: 1440, height: 900},
  {width: 1280, height: 1024},
  {width: 390, height: 844},
  {width: 360, height: 780},
];

const [scheme, ...paths] = process.argv.slice(2);

function luminance([r, g, b]) {
  const c = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

(async () => {
  const args = ['--no-sandbox', '--disable-dev-shm-usage'];
  // Blink's PreferredColorScheme: 0 = dark, 1 = light.
  args.push(`--blink-settings=preferredColorScheme=${scheme === 'dark' ? 0 : 1}`);
  const browser = await puppeteer.launch({args});
  const page = await browser.newPage();
  let failures = 0;

  for (const path of paths) {
    for (const viewport of VIEWPORTS) {
      await page.setViewport(viewport);
      await page.goto(`http://localhost:8080/${path}`, {waitUntil: 'networkidle0'});
      // params.banner = false in hugo.toml: no photo, nothing to measure.
      if (!await page.$('.has-banner')) {
        console.log(`ok   /${path} at ${viewport.width}px ${scheme}: no banner`);
        continue;
      }
      const items = await page.$$eval(SELECTOR, els => els.map(el => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        const size = parseFloat(s.fontSize);
        const bold = parseInt(s.fontWeight, 10) >= 700;
        return {
          text: el.textContent.trim(),
          box: {x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height},
          color: s.color.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number),
          large: size >= 24 || (bold && size >= 18.66),
        };
      }));
      if (!items.length) {
        console.error(`/${path} at ${viewport.width}px: no text on the photo found (${SELECTOR})`);
        failures++;
        continue;
      }
      await page.addStyleTag({content: `${HIDE} { visibility: hidden !important; }`});
      for (const item of items) {
        const png = await page.screenshot({clip: item.box, encoding: 'base64'});
        // Decode the screenshot in the page itself, so no PNG library is needed.
        const lums = await page.evaluate(async src => {
          const img = new Image();
          img.src = 'data:image/png;base64,' + src;
          await img.decode();
          const c = document.createElement('canvas');
          c.width = img.width;
          c.height = img.height;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0);
          const d = ctx.getImageData(0, 0, c.width, c.height).data;
          const out = [];
          for (let i = 0; i < d.length; i += 4) out.push([d[i], d[i + 1], d[i + 2]]);
          return out;
        }, png);
        const bg = lums.map(luminance).sort((a, b) => a - b);
        const fg = luminance(item.color);
        const pick = q => bg[Math.min(bg.length - 1, Math.floor(q * bg.length))];
        const contrast = l => (Math.max(fg, l) + 0.05) / (Math.min(fg, l) + 0.05);
        // The worse side: a light text fails on bright pixels, a dark one on dark pixels.
        const ratio = Math.min(contrast(pick(0.95)), contrast(pick(0.05)));
        const needed = item.large ? 3 : 4.5;
        const ok = ratio >= needed;
        if (!ok) failures++;
        console.log(`${ok ? 'ok  ' : 'FAIL'} /${path} ${viewport.width}px ${scheme}: ` +
          `"${item.text}" ${ratio.toFixed(1)}:1 (needs ${needed}:1)`);
      }
    }
  }
  await browser.close();
  if (failures) {
    console.error(`\n${failures} text element(s) on the photo below WCAG AA contrast.`);
    process.exit(1);
  }
})();
