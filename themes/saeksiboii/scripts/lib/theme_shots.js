// Pictures of the demo for themes.gohugo.io (scripts/shots): the start page
// at 1400x1000 and the projects at the width of a phone, both dark.
//
// Usage (inside the puppeteer container, demo served on localhost:8080 below
// /saeksiboii/, output directory /out):
//   node theme_shots.js

const puppeteer = require('/work/node_modules/puppeteer');

const SHOTS = [
  {name: 'home-dark', path: '/saeksiboii/', width: 1400, height: 1000, scheme: 'dark'},
  {name: 'projects-phone', path: '/saeksiboii/', width: 500, height: 1000, scheme: 'dark', anchor: '#projects'},
];

(async () => {
  const browser = await puppeteer.launch({args: ['--no-sandbox', '--disable-dev-shm-usage']});
  const page = await browser.newPage();
  for (const shot of SHOTS) {
    await page.setViewport({width: shot.width, height: shot.height, deviceScaleFactor: 2});
    await page.emulateMediaFeatures([{name: 'prefers-color-scheme', value: shot.scheme}]);
    await page.goto('http://localhost:8080' + shot.path, {waitUntil: 'networkidle0'});
    await page.evaluate(() => document.fonts.ready);
    if (shot.anchor) {
      await page.evaluate(sel => {
        const el = document.querySelector(sel);
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 24);
      }, shot.anchor);
    }
    await new Promise(r => setTimeout(r, 300));
    await page.screenshot({path: `/out/${shot.name}.png`});
  }
  await browser.close();
})();
