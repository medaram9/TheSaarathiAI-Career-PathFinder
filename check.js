// Run with: node check.js
// Checks the writing rules and makes sure every hour count agrees. No installs needed.

const fs = require('fs');
const problems = [];
const report = (file, message) => problems.push(`${file}: ${message}`);

const pages = fs.readdirSync('.').filter(name => name.endsWith('.html'));
const tracks = pages.filter(name => name.endsWith('-Preview.html'));
const read = name => fs.readFileSync(name, 'utf8');
const all = (text, pattern) => [...text.matchAll(pattern)].map(match => match[1]);
const sum = numbers => Math.round(numbers.reduce((total, n) => total + Number(n), 0) * 10) / 10;

// --- Writing ---------------------------------------------------------------

const banned = ['unlock', 'unleash', 'elevate', 'empower', 'seamless', 'robust', 'cutting edge', 'cutting-edge',
  'game changing', 'game-changing', 'supercharge', 'journey', 'dive in', 'ultimate', 'revolutionize',
  'world class', 'world-class', 'industry leading', 'verified', 'trusted', 'research-backed'];

function checkWriting(file) {
  const text = read(file)
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/<\/(p|li|h\d|span|a|label|button|b|small|strong|summary)>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/Linux Journey/g, '');          // the name of a course

  const marks = text.match(/[\u2013\u2014\u00b7\u2192]|\p{Extended_Pictographic}/gu);
  if (marks) report(file, `long dash, dot, arrow or emoji: ${[...new Set(marks)].join(' ')}`);
  banned.forEach(word => {
    if (new RegExp(`\\b${word}`, 'i').test(text)) report(file, `banned word: ${word}`);
  });
  text.split(/[.?!:]\s|\n|\|/).forEach(sentence => {
    const words = sentence.trim().split(/\s+/).length;
    if (words > 25) report(file, `${words} word sentence: ${sentence.trim().slice(0, 70)}...`);
  });
}
[...pages, 'README.md', 'llms.txt'].forEach(checkWriting);

// --- Links and ids ---------------------------------------------------------

pages.forEach(file => {
  const html = read(file);
  const ids = all(html, /\sid="([^"]+)"/g);
  ids.filter((id, index) => ids.indexOf(id) !== index).forEach(id => report(file, `id used twice: ${id}`));
  [...all(html, /href="#([^"]+)"/g), ...all(html, /data-module="([^"]+)"/g)]
    .filter(id => !ids.includes(id)).forEach(id => report(file, `points to a missing id: ${id}`));
  all(html, /href="([^"#:]+\.(?:html|css|svg|woff2))(?:#[^"]*)?"/g)
    .filter(target => !fs.existsSync(target)).forEach(target => report(file, `missing file: ${target}`));
});

// --- Hours -----------------------------------------------------------------

const home = read('index.html');
const planner = JSON.parse(home.match(/id="tracks-data">([\s\S]*?)<\/script>/)[1]);
const hoursFrom = label => /minutes/.test(label) ? parseFloat(label) / 60 : parseFloat(label);

tracks.forEach(file => {
  const html = read(file);
  const key = html.match(/<body class="(\w+)"/)[1];
  const strip = all(html, /--h: ([\d.]+)" data-module/g);
  const modules = all(html, /<span class="hours[^"]*">([^<]+)</g).map(hoursFrom);
  const total = Math.round(sum(strip));
  const same = (where, found, wanted) => {
    if (String(found) !== String(wanted)) report(file, `${where} says ${found}, should be ${wanted}`);
  };

  same('module hours total', sum(modules), sum(strip));
  same('header hours', html.match(/class="plan" data-hours="(\d+)"/)[1], total);
  same('page title hours', html.match(/<title>.*?(\d+) hour/)[1], total);
  const phases = all(html, /class="soft small">([\d.]+) hours/g);
  same('phase hours total', sum(phases), sum(strip));

  const entry = planner.find(item => item.key === key);
  same('planner hours in index.html', entry.hours, total);
  same('planner modules in index.html', entry.modules.map(m => m.hours).join(), strip.map(Number).join());
  same('planner phases in index.html', entry.phases.map(p => p.hours).join(), phases.join());

  const card = home.match(new RegExp(`<article class="card ${key}"[\\s\\S]*?</article>`))[0];
  const skills = (html.match(/class="check"/g) || []).length;
  same('card strip in index.html', all(card, /--h: ([\d.]+)/g).join(), strip.join());
  same('card hours in index.html', card.match(/<b>(\d+) hours/)[1], total);
  same('card skill count in index.html', card.match(/data-skills="(\d+)"/)[1], skills);
  tracks.forEach(other => {
    const link = read(other).match(new RegExp(`class="panel next ${key}"[\\s\\S]*?track, (\\d+) hours`));
    if (link) same(`next track link in ${other}`, link[1], total);
  });
  const row = read('README.md').split('\n').find(line => line.startsWith('| [') && line.includes(file));
  same('README hours', row.split('|')[2].trim(), total);
  const llms = read('llms.txt').split('\n').find(line => line.includes(`/${file})`));
  same('llms.txt hours', llms?.match(/: (\d+) hours/)?.[1], total);
  same('llms.txt modules', llms?.match(/hours, (\d+) modules/)?.[1], new Set(all(html, /data-module="(m\d+)/g)).size);   // m1a, m1b and m1c count as module 1
});

// --- Style -----------------------------------------------------------------

for (const file of fs.readdirSync('css').filter(name => name.endsWith('.css')).map(name => 'css/' + name)) {
  const css = read(file);
  if (/font-size:\s*(\d|1[0-3])px/.test(css)) report(file, 'text smaller than 14px');
  if (/animation:[^;]*infinite/.test(css)) report(file, 'an animation that loops');
  // A url() resolves from css/, so a site file needs "../". The font once loaded from css/fonts/ and failed.
  for (const [, url] of css.matchAll(/url\("?([^")]+)/g)) if (!/^(\.\.\/|data:|https:)/.test(url)) report(file, `url ${url} does not start with ../`);
}

// --- Files -----------------------------------------------------------------
// Every page loads the same stylesheets and scripts in the same order: the order is the cascade,
// and the scripts share one scope, so a page with a missing or moved file breaks quietly.

const assets = (name, pattern) => all(read(name), pattern).join(' ');
const sheets = assets('index.html', /<link rel="stylesheet" href="([^"]+)"/g);
const scripts = assets('index.html', /<script src="([^"]+)"/g);
pages.forEach(name => {
  if (assets(name, /<link rel="stylesheet" href="([^"]+)"/g) !== sheets) report(name, 'stylesheets differ from index.html');
  if (name !== '404.html' && assets(name, /<script src="([^"]+)"/g) !== scripts) report(name, 'scripts differ from index.html');
});
[...sheets.split(' '), ...scripts.split(' ')].forEach(file => { if (!fs.existsSync(file)) report('index.html', 'missing file ' + file); });
fs.readdirSync('css').filter(name => name.endsWith('.css')).forEach(name => { if (!sheets.includes('css/' + name)) report('css/' + name, 'not loaded by the pages'); });
fs.readdirSync('js').filter(name => name.endsWith('.js')).forEach(name => { if (!scripts.includes('js/' + name)) report('js/' + name, 'not loaded by the pages'); });

if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} to fix.`);
  process.exit(1);
}
console.log(`All good. ${pages.length} pages checked.`);
