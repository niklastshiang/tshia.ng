// Pictures for the project "website and server" (content/projekte/tshia-ng):
// the home page of this site, light and dark, and two terminals with real
// output: scripts/check of this repository (the static site) and the task
// list of the infra repo's playbook (the server).
//
// Usage (inside the puppeteer container, site served on localhost:8080, the
// raw outputs mounted at /in/check.txt and /in/ansible.txt, output
// directory /out):
//   node website_shots.js

const fs = require('node:fs');
const puppeteer = require('/work/node_modules/puppeteer');

const VIEWPORT = {width: 1200, height: 840, deviceScaleFactor: 1.25}; // 10:7
// The hero photo is at most 62.5 % of the width high but at least 620 px:
// at 880 px it fills the whole 10:7 picture.
const HOME = {width: 880, height: 616, deviceScaleFactor: 1.7};

const ANSI = /\x1b\[[0-9;]*m/g;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// scripts/check: its steps and its verdict, nothing else.
function checkLines(text) {
  const lines = text.replace(ANSI, '').split('\n');
  return lines.filter(l => l.startsWith('== ') || l === 'All checks passed.')
    .map(l => (l.startsWith('==') ? {cls: 'step', text: l} : {cls: 'good', text: l}));
}

// The playbook's task list: the play that sets the server up, a few tasks
// of its roles, and how many are left out.
const PICK = [
  /firewall drops everything/, /SELinux is enforcing/, /Updates are installed/,
  /Caddy is installed/, /Caddy runs in a sandbox/, /configuration lists every site/,
  /own upload account/, /may write its own folder with rsync/,
  /Every exception names its rule/, /Nothing can be executed from \/tmp/,
];
function ansibleLines(text) {
  const all = text.replace(ANSI, '').split('\n').map(l => l.replace(/\s*TAGS: \[\]\s*$/, ''));
  const out = [];
  let inSetup = false;
  let left = 0;
  for (const l of all) {
    if (l.startsWith('  play #')) {
      inSetup = /Set up the web servers/.test(l);
      if (inSetup) out.push({cls: 'step', text: l.trim()});
      continue;
    }
    if (!inSetup || !/ : /.test(l)) continue;
    if (PICK.some(p => p.test(l))) out.push({cls: 'task', text: '  ' + l.trim()});
    else left += 1;
  }
  out.push({cls: 'dim', text: `  … and ${left} more tasks`});
  return out;
}

function terminal(title, command, lines) {
  const body = lines.map(l => {
    const t = esc(l.text).replace(/^(\s*)(\w+) : /, '$1<span class="role">$2</span> : ');
    return `<div class="${l.cls}">${t}</div>`;
  }).join('');
  return `<!doctype html><meta charset="utf-8"><style>
    html, body { margin: 0; height: 100%; background: #141110; color: #f3ede6;
      font: 18px/1.6 "DejaVu Sans Mono", "Liberation Mono", monospace; }
    /* A light edge, so the window stands out on a dark page too. The radius
       matches the corners scripts/showcase-website cuts. */
    body { box-sizing: border-box; border: 2px solid #4a3e36; border-radius: 26px; overflow: hidden; }
    .bar { height: 44px; display: flex; align-items: center; justify-content: center;
      background: #211c19; color: #bdb2a6; font-size: 15px; border-bottom: 1px solid #3a302a; }
    pre { margin: 0; padding: 22px 28px; font: inherit; white-space: pre; overflow: hidden; }
    .prompt { color: #e8873a; } .step { color: #f3ede6; font-weight: bold; }
    .task { color: #bdb2a6; } .role { color: #e8873a; } .dim { color: #6f6359; }
    .good { color: #7bc47f; font-weight: bold; }
  </style><div class="bar">${esc(title)}</div><pre><div><span class="prompt">$</span> ${esc(command)}</div>${body}</pre>`;
}

(async () => {
  const browser = await puppeteer.launch({args: ['--no-sandbox']});
  const page = async (viewport, scheme) => {
    const p = await browser.newPage();
    await p.setViewport(viewport);
    await p.emulateMediaFeatures([{name: 'prefers-color-scheme', value: scheme}]);
    return p;
  };
  for (const [scheme, s] of [['light', ''], ['dark', '-dark']]) {
    const p = await page(HOME, scheme);
    await p.goto('http://localhost:8080/', {waitUntil: 'networkidle0'});
    await p.screenshot({path: `/out/home${s}.png`});
    await p.close();
  }
  const terms = [
    ['check.png', 'tshia.ng', 'scripts/check', checkLines(fs.readFileSync('/in/check.txt', 'utf8'))],
    ['ansible.png', 'infra', 'uv run ansible-playbook site.yml --list-tasks',
      ansibleLines(fs.readFileSync('/in/ansible.txt', 'utf8'))],
  ];
  for (const [file, title, command, lines] of terms) {
    const p = await page(VIEWPORT, 'dark');
    await p.setContent(terminal(title, command, lines));
    await p.screenshot({path: `/out/${file}`});
    await p.close();
  }
  await browser.close();
})();
