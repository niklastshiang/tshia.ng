// Stickler's preview picture: five app windows fanned out in perspective,
// macOS on the left, Linux in the middle, Windows on the right. Transparent
// background, so the windows float over the orange card and either page
// background. Light and dark from the light and dark screenshots.
//
// Usage (inside the puppeteer container, the screenshots mounted at /img,
// output directory /out):
//   node stickler_fan.js

const fs = require('node:fs');
const puppeteer = require('/work/node_modules/puppeteer');

const W = 2400, H = 1680; // 10:7, like .card__shot

// Left to right. x: offset of the centre, w: width, ry: turn, z: depth.
const FAN = [
  {src: 'mac-empty', x: -850, w: 920, ry: 34, z: -560},
  {src: 'mac-sheet', x: -520, w: 1000, ry: 24, z: -220},
  {src: 'sheet', x: 0, w: 1160, ry: 0, z: 0},
  {src: 'win-corrections', x: 520, w: 1000, ry: -24, z: -220},
  {src: 'win-analysing', x: 850, w: 920, ry: -34, z: -560},
];

function html(suffix) {
  const imgs = FAN.map((f, i) => {
    const depth = Math.abs(i - 2);
    return `<img src="file:///img/${f.src}${suffix}.png" style="
      width: ${f.w}px; z-index: ${10 - depth};
      transform: translate(-50%, -50%) translateX(${f.x}px) translateZ(${f.z}px) rotateY(${f.ry}deg);">`;
  }).join('');
  return `<!doctype html><meta charset="utf-8"><style>
    html, body { margin: 0; background: transparent; }
    .stage { position: relative; width: ${W}px; height: ${H}px; perspective: 2600px; }
    img { position: absolute; left: 50%; top: 50%;
      filter: drop-shadow(0 30px 40px rgb(0 0 0 / 0.35)); }
  </style><div class="stage">${imgs}</div>`;
}

(async () => {
  const browser = await puppeteer.launch({args: ['--no-sandbox']});
  for (const [s, out] of [['', 'showcase.png'], ['-dark', 'showcase-dark.png']]) {
    const page = await browser.newPage();
    await page.setViewport({width: W, height: H});
    // A file page, so it may load the screenshots from file:///img.
    fs.writeFileSync('/tmp/fan.html', html(s));
    await page.goto('file:///tmp/fan.html', {waitUntil: 'load'});
    await page.screenshot({path: `/out/${out}`, omitBackground: true});
    await page.close();
  }
  await browser.close();
})();
