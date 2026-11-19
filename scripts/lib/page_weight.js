// Measures what a browser transfers for a page and compares it with the
// size budget of the home page (SPEC-design-r3.md, "Success Criteria"):
//
//   - everything except the hero photo: under 200 KB
//   - on a phone, everything including the photo: at most 350 KB
//   - the largest step of the photo's srcset: at most 250 KB
//
// The page is loaded in a real browser and scrolled to the end, so lazy
// images count too. HTML, CSS, SVG and XML are counted gzip-compressed, as
// the web server will send them; fonts and images as they are.
//
// Usage (inside the puppeteer container, site served on localhost:8080):
//   node page_weight.js <light|dark> <path>...

const zlib = require('node:zlib');
const puppeteer = require('/work/node_modules/puppeteer');

const KB = 1000;
const MAX_WITHOUT_PHOTO = 200 * KB;
const MAX_PHONE_TOTAL = 350 * KB;
const MAX_PHOTO_STEP = 250 * KB;
const PHOTO = '.hero__photo';
const COMPRESSIBLE = /^(text\/|application\/(json|ld\+json|xml|rss\+xml|javascript)|image\/svg\+xml)/;
const VIEWPORTS = [
  {name: 'phone', width: 390, height: 844, deviceScaleFactor: 3, isMobile: true},
  {name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 2},
];

const [scheme, ...paths] = process.argv.slice(2);
const kb = bytes => `${Math.round(bytes / KB)} KB`;

function transferred(body, type) {
  return COMPRESSIBLE.test(type || '') ? zlib.gzipSync(body).length : body.length;
}

(async () => {
  const args = ['--no-sandbox', '--disable-dev-shm-usage'];
  // Blink's PreferredColorScheme: 0 = dark, 1 = light.
  args.push(`--blink-settings=preferredColorScheme=${scheme === 'dark' ? 0 : 1}`);
  const browser = await puppeteer.launch({args});
  let failed = false;
  const check = (ok, message) => {
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`);
    if (!ok) failed = true;
  };

  for (const path of paths) {
    for (const viewport of VIEWPORTS) {
      const page = await browser.newPage();
      await page.setCacheEnabled(false);
      await page.setViewport(viewport);
      const sizes = new Map();
      const pending = [];
      page.on('response', response => {
        if (!response.ok() || response.url().startsWith('data:')) return;
        pending.push(response.buffer().then(
          body => sizes.set(response.url(), transferred(body, response.headers()['content-type'])),
          () => {}));
      });
      await page.goto('http://localhost:8080/' + path, {waitUntil: 'networkidle0'});
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 300) {
          window.scrollTo(0, y);
          await new Promise(resolve => setTimeout(resolve, 30));
        }
        await Promise.all([...document.images].map(img => img.complete ? 0
          : new Promise(resolve => { img.onload = img.onerror = resolve; })));
        await document.fonts.ready;
      });
      await page.waitForNetworkIdle({idleTime: 300});
      await Promise.all(pending);

      const photo = await page.$eval(PHOTO, img => img.currentSrc).catch(() => null);
      const total = [...sizes.values()].reduce((sum, size) => sum + size, 0);
      const photoSize = sizes.get(photo) || 0;
      const where = `/${path} ${viewport.name} ${scheme}`;
      check(total - photoSize < MAX_WITHOUT_PHOTO,
        `${where}: ${kb(total - photoSize)} without the photo (must stay under ${kb(MAX_WITHOUT_PHOTO)}), `
        + `${sizes.size} requests`);
      if (viewport.name === 'phone') {
        check(total <= MAX_PHONE_TOTAL,
          `${where}: ${kb(total)} in total (at most ${kb(MAX_PHONE_TOTAL)}), photo ${kb(photoSize)}`);
      }

      // Every step of the photo, whatever this viewport picked.
      if (viewport === VIEWPORTS[0] && scheme === 'light') {
        const steps = await page.$eval(PHOTO, async img => {
          const sets = [img.srcset, ...[...img.parentElement.querySelectorAll('source')].map(s => s.srcset)];
          const urls = [...new Set(sets.join(',').split(',').map(part => part.trim().split(/\s+/)[0]).filter(Boolean))];
          return Promise.all(urls.map(async url => [url, (await (await fetch(url)).arrayBuffer()).byteLength]));
        }).catch(() => []);
        if (steps.length) {
          const [url, size] = steps.reduce((a, b) => (b[1] > a[1] ? b : a));
          check(size <= MAX_PHOTO_STEP,
            `/${path}: largest of ${steps.length} photo steps is ${kb(size)} (at most ${kb(MAX_PHOTO_STEP)}), ${url}`);
        }
      }
      await page.close();
    }
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
