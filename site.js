// Career Pathfinder: one script for every page.
// The pages work without it. This adds the planner, saved progress and small feedback.

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(Boolean)); return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const quiet = () => calm.matches || document.documentElement.classList.contains('motion-off');
// Features register here so the Settings dialog can reach them.
const app = {};
document.documentElement.classList.add('js');   // site.css hides script-only controls without this

const memory = {
  read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem('pathfinder.' + key)) ?? fallback;
      return typeof value === typeof fallback && Array.isArray(value) === Array.isArray(fallback) ? value : fallback;
    }
    catch { return fallback; }
  },
  write(key, value) {
    try { localStorage.setItem('pathfinder.' + key, JSON.stringify(value)); }
    catch { /* Private window or full storage. The page still works. */ }
  },
};

// --- Settings that apply at once ---------------------------------------------
// pathfinder.settings: { motion: "off", text: "large" | "larger", notes: false, steps: false, hours: true, timer: true }.
// A missing key means the default.

const settings = memory.read('settings', {});
function applySettings() {
  const root = document.documentElement;
  root.classList.toggle('motion-off', settings.motion === 'off');
  root.style.fontSize = { large: '112.5%', larger: '125%' }[settings.text] ?? '';
  root.classList.toggle('hide-notes', settings.notes === false);
  root.classList.toggle('hide-steps', settings.steps === false);
  root.classList.toggle('hours-off', settings.hours !== true);
  root.classList.toggle('timer-on', settings.timer === true);   // hour numbers show only when asked for (owner, 2026-12-21)
}
applySettings();
const saveSettings = () => { memory.write('settings', settings); applySettings(); dispatchEvent(new Event('resize')); document.dispatchEvent(new Event('settings')); };
const showHours = () => settings.hours === true;

// Hour numbers that share a line with other words get their own span, so site.css can hide just
// the number: "203 hours in 16 modules." and "youtube.com, 2.5 hours". Labels that are only hours
// (.hours, phase totals, card totals) are hidden whole in site.css.
function markHours() {
  const wrap = (node, pattern) => {
    const text = node.firstChild;
    const match = text?.nodeType === 3 && text.textContent.match(pattern);
    if (!match) return;
    const rest = text.splitText(match.index);
    rest.splitText(match[0].length);
    rest.replaceWith(el('span', { className: 'hrs', textContent: rest.textContent }));
  };
  $$('.plan').forEach(plan => wrap(plan, /^\d+(\.\d+)? hours? in /));
  $$('.resources small').forEach(small => wrap(small, /, [\d.]+ (hours?|minutes?)$/));
}
markHours();

// --- Page header -----------------------------------------------------------

const header = $('.top');
const markScrolled = () => header.classList.toggle('scrolled', scrollY > 4);
addEventListener('scroll', markScrolled, { passive: true });
markScrolled();

// --- Icons and info buttons --------------------------------------------------
// One icon map for the whole site, so a thing looks the same everywhere. Icons sit beside words,
// never instead of them. An info button holds one sentence about what a block is for; its popover
// lives in <body>, so the heading it explains keeps its own text.

const ICONS = {
  read: 'M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z',
  job: 'M10 6V4h4v2M3 7h18v13H3zM3 12h18',
  term: 'M12 3H3v9l9 9 9-9zM7.5 7.5h.01',
  tick: 'M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
  steps: 'M3 6l2 2 3-3M3 13l2 2 3-3M12 7h9M12 14h9M12 20h9',
  build: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z',
  video: 'M3 5h18v14H3zM10 9l5 3-5 3z',
  course: 'M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5',
  lab: 'M3 4h18v16H3zM7 9l3 3-3 3M12 15h5',
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6',
  home: 'M3 11l9-8 9 8M5 10v10h14V10',
  gauge: 'M12 14l4-4M3.3 19a10 10 0 1 1 17.4 0',
  talk: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  compass: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM16 8l-2 6-6 2 2-6z',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 11v6M12 7.5h.01',
  github: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.5-2.6-.5-5.4-.5-8 0C6 2 5 2 5 2c-.3 1.1-.3 2.3 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1-.9 1.6-.2.6-.2 1.3-.1 1.9v4M9 18c-4.5 2-5-2-7-2',
  flag: 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
  reset: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5',
  prev: 'M15 18l-6-6 6-6',
  next: 'M9 18l6-6-6-6',
  paneLeft: 'M3 4h18v16H3zM9 4v16',
  play: 'M7 4l13 8-13 8z',
  pause: 'M8 4v16M16 4v16',
  bars: 'M3 20h18M6 20v-5M11 20V9M16 20v-8M21 20V4',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  close: 'M18 6 6 18M6 6l12 12',
  calendar: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2',
  text: 'M4 7V4h16v3M9 20h6M12 4v16',
  motion: 'M5 12h14M13 6l6 6-6 6M5 6h4M5 18h4',
  paneRight: 'M3 4h18v16H3zM15 4v16',
  // one per track, drawn in the track's color: color means track, and the shape says which
  fde: 'M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1zM12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5',
  network: 'M16 16h6v6h-6zM2 16h6v6H2zM9 2h6v6H9zM5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8',
  devops: 'M12 12c-2-2.7-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.3 6-4zm0 0c2 2.7 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.3-6 4z',
  python: 'M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1',
  data: 'M12 2c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  ml: 'M3 3v18h18M7 15l3-4 3 2 5-7',
};

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'ico');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}

// When a module opens, its parts arrive in reading order: what it is, terms, skills, resources.
// Once per open, at most 8 steps of 40 ms. Reduced motion skips it.
function reveal(box) {
  if (!box || quiet()) return;
  [...box.children].forEach((el, i) => el.style.setProperty('--i', Math.min(i, 8)));
  box.classList.remove('reveal');
  void box.offsetWidth;   // restart the animation on a second open
  box.classList.add('reveal');
}

let infoCount = 0;
function infoButton(label, sentence) {
  const id = 'info-' + ++infoCount;
  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'info' });
  button.setAttribute('aria-label', label);
  button.setAttribute('popovertarget', id);
  button.append(icon('info'));
  const pop = Object.assign(document.createElement('div'), { id, className: 'info-pop', textContent: sentence });
  pop.setAttribute('popover', '');
  pop.setAttribute('role', 'note');
  document.body.append(pop);
  // Place it under its button. A native popover opens in the middle of the screen otherwise.
  pop.addEventListener('beforetoggle', event => {
    if (event.newState !== 'open') return;
    const box = button.getBoundingClientRect();
    pop.style.left = Math.max(16, Math.min(box.left - 12, innerWidth - 316)) + 'px';
    pop.style.top = box.bottom + 8 + 'px';
  });
  return button;
}

// Put an info button after a heading, not inside it, so the heading's name stays the heading.
function explain(heading, label, sentence) {
  if (!heading || heading.nextElementSibling?.matches('.info')) return;
  heading.classList.add('has-info');
  heading.after(infoButton(label, sentence));
}

// What kind of resource a link is, from its address.
function kindOf(url) {
  if (/youtube\.com|youtu\.be/.test(url)) return ['video', 'Video'];
  if (/skills\.github|killercoda|play-with-docker|labex|overthewire|sqlzoo|subnettingpractice|cloudskillsboost|skills\.google|clouddocs\.f5|developer\.cisco/.test(url)) return ['lab', 'Hands-on lab'];
  if (/github\.com/.test(url)) return ['code', 'Code repository'];
  if (/coursera|skillbuilder|academy\.|deeplearning\.ai|netacad|learn\.microsoft|freecodecamp\.org|skilljar|kaggle\.com\/learn|madewithml/.test(url)) return ['course', 'Course'];
  return ['doc', 'Reading'];
}

const HEADING_ICONS = {
  'What it is': 'read', 'Why the job needs it': 'job', 'Key terms': 'term', 'Tick what you can already do': 'tick',
  'Free resources': 'link', 'Your study checklist': 'steps',
};
const SECTION_ICONS = { overview: 'home', level: 'gauge', skills: 'job', interview: 'talk', projects: 'folder', 'getting-in': 'compass', 'your-progress': 'bars' };

function decorate() {
  $$('.inside h4').forEach(h => {
    const name = HEADING_ICONS[h.textContent.trim()] ?? (h.closest('.build') ? 'build' : null);
    if (name && !h.querySelector('.ico')) h.prepend(icon(name));
  });
  $$('.resources a').forEach(a => {
    if (a.querySelector('.kind')) return;
    const [name, label] = kindOf(a.href);
    const kind = document.createElement('span');
    kind.className = 'kind';
    kind.append(icon(name), Object.assign(document.createElement('span'), { className: 'sr', textContent: label + ': ' }));
    a.prepend(kind);
  });
  const lead = (el, name) => { if (el && !el.querySelector('.ico')) el.prepend(icon(name)); };
  // A screen reader hears that a link leaves the site in a new tab; sighted readers see the arrow.
  $$('a[target="_blank"]').forEach(link => {
    if (!link.querySelector('.new-tab')) link.append(Object.assign(document.createElement('span'), { className: 'sr new-tab', textContent: ' (opens in a new tab)' }));
  });
  const TRACKS = ['fde', 'network', 'devops', 'python', 'data', 'ml'];
  const trackOf = el => TRACKS.find(k => el.classList.contains(k));
  // Drawer track links show the track's icon in place of the plain swatch. The top bar keeps
  // words, and its swatch becomes the current track's marker (site.css "Top bar: words").
  $$('.side li.tracks a').forEach(a => {
    const key = trackOf(a);
    if (!key || a.querySelector('.ico')) return;
    a.querySelector('i')?.remove();
    a.prepend(icon(key));
  });
  $$('.card').forEach(card => lead($('h3', card), trackOf(card)));
  const here = $('.switch a[aria-current]');
  // Track names sit in a span; the drawer copies use the same markup.
  $$('.switch a').forEach(link => [...link.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).forEach(n => n.replaceWith(Object.assign(document.createElement('span'), { className: 'label', textContent: n.textContent }))));
  const centre = () => {   // the current track sits in the middle when the switch has to scroll
    if (!here) return;
    const sw = here.parentElement;
    sw.scrollLeft += here.getBoundingClientRect().left - sw.getBoundingClientRect().left - (sw.clientWidth - here.offsetWidth) / 2;
  };
  centre();
  document.fonts?.ready.then(centre);   // Mona Sans is wider than the fallback
  addEventListener('resize', centre);
  const page = TRACKS.find(k => document.body.classList.contains(k));
  if (page) lead($('.track-top h1'), page);
  $$('a[href*="template=dead-link"]').forEach(a => lead(a, 'flag'));
  $$('a[href*="template=better-course"]').forEach(a => lead(a, 'course'));
  $$('a[href$="CONTRIBUTING.md"]').forEach(a => lead(a, 'code'));
  $$('a[href="https://github.com/medaram9/TheSaarathiAI-Career-PathFinder"]').forEach(a => lead(a, 'github'));
  // The top bar's GitHub word sits in a span, so narrow screens can hide it and keep it for screen readers.
  const gh = $('.top .wrap > a[href^="https"]');
  if (gh) gh.title = 'GitHub';
  // Footer link words sit in spans, so a narrow column can show the icons alone.
  for (const link of document.querySelectorAll('.foot a')) {
    if (link.querySelector('.label')) continue;
    link.title = link.textContent.replace('(opens in a new tab)', '').trim();
    [...link.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).forEach(n => n.replaceWith(Object.assign(document.createElement('span'), { className: 'label', textContent: n.textContent })));
  }
  if (gh && !gh.querySelector('.label')) [...gh.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).forEach(n => n.replaceWith(Object.assign(document.createElement('span'), { className: 'label', textContent: n.textContent })));
  lead($('.actions a[href="#level"]'), 'gauge');
  lead($('.clear'), 'reset');
  $$('.side li:not(.tracks) > a').forEach(a => {
    const name = SECTION_ICONS[a.hash.slice(1)];
    if (name && !a.querySelector('.ico')) a.prepend(icon(name));
  });

  explain($('.rail h2'), 'About your progress', 'Your ticks and weekly hours stay in this browser only. Nothing is sent anywhere.');
  explain($('.rail .pace-row label') ?? $('.planner .pace-row label'), 'About the finish date', 'The finish date is the track hours divided by your weekly hours, counted from today.');
  explain($('#level h2'), 'About the skill check', 'Rate each skill. New and Some show where to start, and Solid means you can skip that module.');
  $$('.inside h4').forEach(h => {
    const text = h.textContent.trim();
    if (text === 'Tick what you can already do') explain(h, 'About skill ticks', 'Each tick fills this module\'s ring and counts toward your total skills.');
    if (text === 'Your study checklist') explain(h, 'About the study checklist', 'A suggested order for this module. These ticks are saved, but they are not skills.');
  });
  const plan = $('.track-top .plan');
  if (plan && !plan.querySelector('.info')) plan.append(' ', infoButton('About the hours', 'Hours are the time to finish each module\'s free resources, added up and rounded.'));
}

// --- Optional timeline -------------------------------------------------------
// Off by default: dates, the hours slider and the strip appear only when the learner asks.
// The first time it is turned on, it asks before saving today as a start date, with the
// browser's time zone. Nothing leaves the browser. Stored as pathfinder.timeline.

const timeline = memory.read('timeline', {});
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'your time zone';
const showTimeline = () => document.documentElement.classList.toggle('timeline-on', timeline.on === true);
showTimeline();

function timelineControls() {
  const box = Object.assign(document.createElement('div'), { className: 'timeline' });
  const toggle = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet timeline-toggle' });
  const ask = Object.assign(document.createElement('div'), { className: 'timeline-ask' });
  ask.setAttribute('role', 'group');
  ask.setAttribute('aria-label', 'Save a start date');
  const question = Object.assign(document.createElement('p'), { textContent: `Save today as your start date? It stays in this browser, with your time zone, ${zone}.` });
  const yes = Object.assign(document.createElement('button'), { type: 'button', className: 'button secondary', textContent: 'Save start date' });
  const no = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet', textContent: 'Not now' });
  ask.append(question, yes, no);
  const started = Object.assign(document.createElement('p'), { className: 'timeline-start' });
  const forget = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet', textContent: 'Forget my start date' });
  box.append(toggle, ask, started, forget);
  const save = () => { memory.write('timeline', timeline); render(); document.dispatchEvent(new Event('timeline')); };
  function render() {
    showTimeline();
    toggle.replaceChildren(timeline.on ? 'Hide my timeline' : 'Show my timeline');
    toggle.setAttribute('aria-expanded', String(timeline.on === true));
    ask.hidden = !(timeline.on && !timeline.consent);
    const has = timeline.on && timeline.consent === 'yes' && timeline.start;
    started.hidden = forget.hidden = !has;
    if (has) {
      const week = Math.floor((Date.now() - new Date(timeline.start + 'T00:00')) / (7 * 864e5)) + 1;
      const date = new Date(timeline.start + 'T00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      started.textContent = `Started ${date}, in ${timeline.zone}. This is week ${week}.`;
    }
  }
  toggle.addEventListener('click', () => { timeline.on = !timeline.on; save(); if (timeline.on && !timeline.consent) yes.focus(); });
  yes.addEventListener('click', () => { Object.assign(timeline, { consent: 'yes', start: new Date().toLocaleDateString('en-CA'), zone }); save(); toggle.focus(); });
  no.addEventListener('click', () => { timeline.consent = 'no'; save(); toggle.focus(); });
  forget.addEventListener('click', () => { delete timeline.start; delete timeline.zone; timeline.consent = 'no'; save(); toggle.focus(); });
  document.addEventListener('timeline', render);
  render();
  return box;
}

// --- Dates -----------------------------------------------------------------

const weeksFor = (hours, pace) => Math.ceil(hours / pace);

function finishDate(weeks) {
  const date = new Date();
  date.setDate(date.getDate() + weeks * 7);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// --- Label that follows the pointer along a strip --------------------------

function addTip(strip, onPick) {
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.setAttribute('aria-hidden', 'true');
  document.body.append(tip);
  let current = null;

  function show(piece) {
    if (piece === current) return;
    current?.classList.remove('on');
    const arriving = !current;
    current = piece;
    piece.classList.add('on');

    const hours = document.createElement('span');
    hours.textContent = piece.dataset.hours;
    tip.replaceChildren(piece.dataset.name, hours);

    const box = piece.getBoundingClientRect();
    const middle = box.left + box.width / 2 - tip.offsetWidth / 2;
    const left = Math.min(Math.max(middle, 16), document.documentElement.clientWidth - tip.offsetWidth - 16);
    if (arriving) tip.style.transition = 'opacity 120ms';   // appear in place, then glide
    tip.style.transform = `translate(${left + scrollX}px, ${box.bottom + scrollY + 10}px)`;
    if (arriving) requestAnimationFrame(() => { tip.style.transition = ''; });
    tip.classList.add('show');
  }

  function hide() {
    current?.classList.remove('on');
    current = null;
    tip.classList.remove('show');
  }

  strip.addEventListener('pointermove', event => {
    const piece = event.target.closest('i:not([data-gone])');
    if (piece) show(piece);
  });
  strip.addEventListener('pointerdown', event => {
    const piece = event.target.closest('i:not([data-gone])');
    if (piece) show(piece);
  });
  strip.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') hide(); });
  document.addEventListener('pointerdown', event => { if (!strip.contains(event.target)) hide(); });
  if (onPick) strip.addEventListener('click', event => {
    const piece = event.target.closest('i');
    if (piece) { hide(); onPick(piece); }
  });
  return hide;
}

// --- Home: planner ---------------------------------------------------------

const planner = $('.planner');
if (planner) {
  const tracks = JSON.parse($('#tracks-data').textContent);
  const strip = $('.strip', planner);
  const marker = $('.marker', planner);
  const slider = $('.pace', planner);
  const open = $('.open-track', planner);
  $$('.answer > div:first-child, .result .date, .result .weeks, .result > div > p:first-child', planner).forEach(el => el.classList.add('tl'));
  $('.answer', planner).before(timelineControls());
  const shownHours = $('.total', planner);
  const hideTip = addTip(strip);
  let track = tracks[0];
  let counting;

  function moveMarker() {
    const label = $('.tabs :checked', planner).parentElement;
    marker.style.width = label.offsetWidth + 'px';
    marker.style.transform = `translateX(${label.offsetLeft}px)`;
  }

  function countTo(target) {
    cancelAnimationFrame(counting);
    const from = Number(shownHours.textContent);
    if (quiet() || from === target) { shownHours.textContent = target; return; }
    const start = performance.now();
    const step = now => {
      const time = Math.min((now - start) / 420, 1);
      shownHours.textContent = Math.round(from + (target - from) * (1 - (1 - time) ** 3));
      if (time < 1) counting = requestAnimationFrame(step);
    };
    counting = requestAnimationFrame(step);
  }

  function showPace() {
    const pace = Number(slider.value);
    const weeks = weeksFor(track.hours, pace);
    slider.style.setProperty('--fill', (pace - slider.min) / (slider.max - slider.min) * 100 + '%');
    $('output', planner).textContent = pace;
    $('.date', planner).textContent = finishDate(weeks);
    $('.weeks', planner).textContent = weeks === 1 ? '1 week' : weeks + ' weeks';
  }

  function showTrack(key) {
    track = tracks.find(item => item.key === key);
    planner.className = 'planner panel ' + key;
    hideTip();

    [...strip.children].forEach((piece, index) => {
      const module = track.modules[index];
      piece.toggleAttribute('data-gone', !module);
      piece.style.setProperty('--h', module ? module.hours : 0);
      if (!module) return;
      piece.className = 'p' + module.phase + (module.first ? ' first' : '');
      piece.dataset.name = module.name;
      piece.dataset.hours = module.label;
    });

    $('.legend', planner).replaceChildren(...track.phases.map((phase, index) => {
      const item = document.createElement('li');
      const swatch = document.createElement('i');
      swatch.className = 'p' + (index + 1);
      item.append(swatch, el('span', {}, phase.name, el('span', { className: 'hrs', textContent: `, ${phase.hours} h` })));   // one span, so the row gap stays out of the comma
      return item;
    }));

    open.href = track.file;
    $('span', open).textContent = 'Open ' + track.name;
    countTo(track.hours);
    moveMarker();
    showPace();
  }

  $('.tabs', planner).addEventListener('change', event => {
    showTrack(event.target.value);
    memory.write('track', event.target.value);
    // Keep the chosen tab in view on a phone, without moving the page.
    const row = event.currentTarget, label = event.target.parentElement;
    row.scrollTo({ left: label.offsetLeft - (row.clientWidth - label.offsetWidth) / 2, behavior: quiet() ? 'auto' : 'smooth' });
  });
  slider.addEventListener('input', () => { memory.write('pace', Number(slider.value)); showPace(); });
  addEventListener('resize', moveMarker);
  document.fonts?.ready.then(moveMarker);

  slider.value = memory.read('pace', 6);
  const savedTab = $(`.tabs input[value="${memory.read('track', '')}"]`, planner);
  if (savedTab) savedTab.checked = true;
  showTrack($('.tabs :checked', planner).value);

  // Coming back with the Back button should show fresh progress.
  const showCardProgress = () => $$('.card').forEach(card => {
    const count = Object.keys(memory.read(card.dataset.track, {}).ticks ?? {}).length;
    const note = $('.note', card);
    note.dataset.rest ??= note.textContent;
    note.textContent = count ? `${count} of ${card.dataset.skills} skills ticked` : note.dataset.rest;
  });
  showCardProgress();
  addEventListener('pageshow', showCardProgress);
}

// --- Modules: ticks, rings and progress ------------------------------------

const modules = $$('.module');
const trackKey = $('[data-modules]')?.dataset.modules;

if (trackKey) {
  let saved = memory.read(trackKey, {});
  saved.ticks ??= {};
  saved.levels ??= {};
  const save = () => memory.write(trackKey, saved);
  // Skills count toward progress. Study steps (.step) are saved the same way but are not skills.
  const boxes = $$('.check:not(.step) input');
  const steps = $$('.step input');
  const strip = $('.track-top .strip');

  let hoursLeft = 0;
  // A module rated Solid in the skill check counts as known (FDE m1a to m1c share the m1 rating).
  let solid = new Set();
  const known = module => module.classList.contains('complete') || solid.has(module.id) || solid.has(module.id.replace(/[a-z]$/, ''));
  const hoursOf = module => { const t = $('.hours', module).textContent; return /minute/.test(t) ? parseFloat(t) / 60 : parseFloat(t); };
  function showProgress() {
    modules.forEach(module => {
      const all = $$('.check:not(.step) input', module);
      const done = all.filter(box => box.checked).length / all.length;
      module.style.setProperty('--done', done);
      module.classList.toggle('complete', done === 1);
      strip && $(`[data-module="${module.id}"]`, strip).style.setProperty('--done', done);
    });

    const tally = $('.tally-text');
    if (!tally) return;
    const count = boxes.filter(box => box.checked).length;
    tally.textContent = count === boxes.length ? 'Every skill ticked. Time to apply.' : `${count} of ${boxes.length} skills ticked`;
    $('.clear').hidden = count === 0 && !steps.some(box => box.checked);

    solid = new Set($$('.level fieldset').filter(f => saved.levels[$('input', f)?.name] === 'solid').map(f => f.dataset.module));
    hoursLeft = Math.round(modules.filter(module => !known(module)).reduce((sum, module) => sum + hoursOf(module), 0));
    if (showHours() && (count && count < boxes.length || solid.size)) tally.textContent += `. ${hoursLeft} hours left`;
    const next = modules.find(module => !known(module));
    const start = $('.start');
    start.href = next ? '#' + next.id : '#projects';
    $('span', start).textContent = next ? (count ? 'Continue with ' : 'Start with ') + $('.title', next).dataset.short : 'See the projects';
    document.dispatchEvent(new CustomEvent('progress', { detail: { count, total: boxes.length, left: hoursLeft } }));
  }

  document.addEventListener('settings', () => showProgress());   // "Show hours" changes the tally text
  function applySaved() {
    [...boxes, ...steps].forEach(box => { box.checked = Boolean(saved.ticks[box.id]); });
    showProgress();
  }

  [...boxes, ...steps].forEach(box => box.addEventListener('change', () => {
    if (box.checked) saved.ticks[box.id] = 1;
    else delete saved.ticks[box.id];
    save();
    showProgress();
  }));
  applySaved();

  // Progress lives in one browser. A link carries it to another device; loading one always asks first.
  const tallyBox = $('.tally');
  if (tallyBox) {
    const share = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet share-progress', textContent: 'Copy my progress link' });
    tallyBox.append(share);
    app.share = () => share.click();
    share.addEventListener('click', async () => {
      const data = btoa(JSON.stringify({ t: Object.keys(saved.ticks), l: saved.levels }));
      try {
        await navigator.clipboard.writeText(location.href.split('#')[0] + '#progress=' + encodeURIComponent(data));
        share.textContent = 'Link copied';
      } catch { share.textContent = 'Copy did not work in this browser'; }
      setTimeout(() => { share.textContent = 'Copy my progress link'; }, 3000);
    });
  }
  if (location.hash.startsWith('#progress=')) {
    let incoming = null;
    try { incoming = JSON.parse(atob(decodeURIComponent(location.hash.slice('#progress='.length)))); } catch { /* not a progress link */ }
    history.replaceState(null, '', location.pathname + location.search);
    // A link is untrusted: keep only tick ids that exist on this page and ratings the skill check knows.
    const ticks = Array.isArray(incoming?.t) ? incoming.t.filter(id => typeof id === 'string' && document.getElementById(id)?.matches('.check input')) : [];
    const levels = Object.fromEntries(Object.entries(incoming?.l && typeof incoming.l === 'object' ? incoming.l : {})
      .filter(([name, value]) => ['new', 'some', 'solid'].includes(value) && document.querySelector(`.level input[name="${CSS.escape(name)}"]`)));
    if (tallyBox && (ticks.length || Object.keys(levels).length)) {
      const ask = Object.assign(document.createElement('div'), { className: 'timeline-ask progress-ask' });
      ask.setAttribute('role', 'group');
      ask.setAttribute('aria-label', 'Load progress from a link');
      const load = Object.assign(document.createElement('button'), { type: 'button', className: 'button secondary', textContent: 'Load it' });
      const keep = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet', textContent: 'Keep mine' });
      ask.append(Object.assign(document.createElement('p'), { textContent: `Load the progress from this link? ${ticks.length} skills ticked. It replaces what this browser saved for this track.` }), load, keep);
      tallyBox.prepend(ask);
      load.addEventListener('click', () => {
        saved.ticks = Object.fromEntries(ticks.map(id => [id, 1]));
        saved.levels = levels;
        save();
        location.reload();   // every part reads the new progress on a fresh start
      });
      keep.addEventListener('click', () => ask.remove());
    }
  }

  // Clear now, offer Undo after. Faster and safer than asking first.
  const toast = $('.toast');
  let hiding;
  app.clear = () => $('.clear')?.click();
  $('.clear')?.addEventListener('click', () => {
    const before = saved.ticks;
    saved.ticks = {};
    save();
    applySaved();
    toast.classList.add('show');
    clearTimeout(hiding);
    hiding = setTimeout(() => toast.classList.remove('show'), 6000);
    $('button', toast).focus();
    $('button', toast).onclick = () => {
      saved.ticks = before;
      save();
      applySaved();
      toast.classList.remove('show');
      $('.clear').focus();
    };
  });

  // --- Track page: finding a module ----------------------------------------

  let showView = null;   // set by the one view layout below
  function openModule(id) {
    const module = document.getElementById(id);
    if (!module?.matches('.module')) return false;
    if (showView) {
      if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
      return showView(id, true);
    }
    module.open = true;
    module.scrollIntoView({ behavior: quiet() ? 'auto' : 'smooth' });
    return true;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && openModule(link.hash.slice(1))) {
      event.preventDefault();
      history.pushState(null, '', link.hash);
      $('summary', $(link.hash)).focus({ preventScroll: true });
    }
  });
  if (strip) {
    addTip(strip, piece => openModule(piece.dataset.module));
    openModule(location.hash.slice(1));
  }

  modules.forEach(module => module.addEventListener('toggle', () => { if (module.open) reveal($('.inside', module)); }));

  const toggleAll = $('.toggle-all');
  const nameToggle = () => { toggleAll.textContent = modules.every(module => module.open) ? 'Close all' : 'Open all'; };
  toggleAll?.addEventListener('click', () => {
    const open = !modules.every(module => module.open);
    modules.forEach(module => { module.open = open; });
    nameToggle();
  });
  if (toggleAll) modules.forEach(module => module.addEventListener('toggle', nameToggle));

  // --- Track page: skill check ---------------------------------------------

  const level = $('.level');
  if (level) {
    const advice = $('.advice');
    const empty = advice.innerHTML;

    function showAdvice() {
      const groups = [['new', 'Start here'], ['some', 'Then brush up'], ['solid', 'You can skip']];
      const parts = groups.flatMap(([value, heading]) => {
        const ids = [...new Set($$(`input[value="${value}"]:checked`, level).map(input => input.closest('fieldset').dataset.module))];
        if (!ids.length) return [];
        const title = document.createElement('h3');
        title.textContent = heading;
        const list = document.createElement('ul');
        list.append(...ids.map(id => {
          const item = document.createElement('li');
          const link = document.createElement('a');
          link.href = '#' + id;
          link.textContent = $(`#${id} .title`).textContent;
          item.append(link);
          return item;
        }));
        return [title, list];
      });
      if (parts.length) advice.replaceChildren(...parts);
      else advice.innerHTML = empty;
    }

    $$('input', level).forEach(input => {
      input.checked = saved.levels[input.name] === input.value;
      input.addEventListener('change', () => {
        saved.levels[input.name] = input.value;
        save();
        showAdvice();
        showProgress();   // a Solid rating changes what to continue with and the hours left
      });
    });
    showAdvice();
  }

  // --- Track page: optional project plans -----------------------------------
  // Off until the learner turns it on, because everyone goes at their own pace. When on, each
  // project shows how many weeks it takes at their weekly hours, and an optional finish date.

  const projects = $$('.project[data-hours]');
  if (projects.length) {
    if (typeof saved.plan !== 'object' || saved.plan === null) saved.plan = {};
    saved.plan.dates ??= {};
    const toggle = Object.assign(document.createElement('button'), { type: 'button', className: 'button secondary plan-toggle tl', textContent: 'Plan my projects' });
    $('#projects > p')?.after(toggle);
    const rows = projects.map((project, i) => {
      const row = Object.assign(document.createElement('div'), { className: 'plan-row tl' });
      const weeks = Object.assign(document.createElement('p'), { className: 'plan-weeks' });
      const label = Object.assign(document.createElement('label'), { textContent: 'Finish by' });
      const date = Object.assign(document.createElement('input'), { type: 'date', min: new Date().toISOString().slice(0, 10), value: saved.plan.dates[i + 1] ?? '' });
      label.append(date);
      const status = Object.assign(document.createElement('p'), { className: 'plan-status' });
      status.setAttribute('aria-live', 'polite');
      row.append(weeks, label, status);
      project.append(row);
      date.addEventListener('change', () => {
        if (date.value) saved.plan.dates[i + 1] = date.value; else delete saved.plan.dates[i + 1];
        save();
        showPlans();
      });
      return { project, row, weeks, date, status };
    });
    const plural = n => `${n} ${n === 1 ? 'week' : 'weeks'}`;
    function showPlans() {
      const on = saved.plan.on === true;
      toggle.setAttribute('aria-pressed', String(on));
      toggle.textContent = on ? 'Hide my project plan' : 'Plan my projects';
      const pace = memory.read('pace', 6);
      rows.forEach(({ project, row, weeks, date, status }) => {
        row.hidden = !on;
        const need = Math.ceil(Number(project.dataset.hours) / pace);
        weeks.textContent = `At ${pace} hours a week: about ${plural(need)}.`;
        if (!date.value) { status.textContent = ''; return; }
        const left = Math.floor((new Date(date.value + 'T23:59') - new Date()) / (7 * 864e5));
        status.textContent = left < 0 ? 'That date has passed. Pick a new one when you are ready.'
          : left >= need ? `On track: it needs ${plural(need)}, and you have ${plural(left)}.`
          : `Tight: it needs ${plural(need)}, and you have ${plural(left)}.`;
      });
    }
    toggle.addEventListener('click', () => { saved.plan.on = saved.plan.on !== true; save(); showPlans(); });
    app.plan = { get: () => saved.plan.on === true, set: on => { saved.plan.on = on; save(); showPlans(); } };
    document.addEventListener('input', event => { if (event.target.matches('.pace')) showPlans(); });
    showPlans();
  }

  // --- Track page: plan ------------------------------------------------------

  const plan = $('.plan');
  const planText = plan ? [...plan.childNodes] : [];   // nodes, not text, so the hour span from markHours() survives
  function showPlan() {
    if (!plan) return;
    const pace = memory.read('pace', 6);
    const date = Object.assign(document.createElement('span'), { className: 'plan-date tl', textContent: ` At ${pace} hours a week, you’d finish by ${finishDate(weeksFor(Number(plan.dataset.hours), pace))}.` });
    plan.replaceChildren(...planText, date, ...[...plan.querySelectorAll('.info')].flatMap(info => [' ', info]));   // keep its info button
  }
  showPlan();

  // --- Track page: one view at a time ----------------------------------------
  // Without this the track page is one long document. With it, the center shows one module or
  // one section, the left rail lists all of them and the right rail keeps progress in view.

  const columns = $('.columns');
  const top = $('.track-top');
  if (columns && top && strip) {
    document.body.classList.add('shell');
    const main = $('main');
    const side = $('.side');
    const moduleBlock = $('main > .block:not([id])');
    const sections = $$('main > .block[id]');
    top.id = 'overview';
    top.classList.remove('panel');
    main.prepend(top);

    // "Your progress" view, linked second in the left rail: each phase as a bar of the hours already
    // known, the modules rated Solid and, with the timeline on, one cell per week from the start
    // date to the projected finish. It reads the same ticks and ratings as the tally.
    const progressView = el('section', { className: 'block progress-view', id: 'your-progress' });
    main.append(progressView);
    const roundH = h => Math.round(h * 10) / 10;
    saved.time ??= { modules: {}, days: {} };   // seconds studied, by module id and by date
    const dayKey = date => date.toLocaleDateString('en-CA');
    const spent = secs => { const m = Math.floor(secs / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };
    function showProgressView() {
      const pace = memory.read('pace', 6);
      const total = modules.reduce((sum, module) => sum + hoursOf(module), 0);
      const ticked = boxes.filter(box => box.checked).length;
      const bars = el('ul', { className: 'phase-bars' }, ...$$('.phase', moduleBlock).map(phase => {
        const inPhase = $$('.module', phase);
        const all = inPhase.reduce((sum, module) => sum + hoursOf(module), 0);
        const done = inPhase.filter(known).reduce((sum, module) => sum + hoursOf(module), 0);
        const skills = $$('.check:not(.step) input', phase);
        return el('li', {}, el('b', { textContent: $('h3', phase).textContent }),
          el('span', { className: 'bar' }, el('i', { style: `width: ${all ? done / all * 100 : 0}%` })),
          el('small', { textContent: (showHours() ? `${roundH(done)} of ${roundH(all)} hours, ` : '') + `${skills.filter(box => box.checked).length} of ${skills.length} skills` }));
      }));
      const rated = modules.filter(module => !module.classList.contains('complete') && known(module)).map(module => $('.title', module).dataset.short);

      // Weeks: the ones behind you, this one, and the ones the hours left need at your pace.
      let weeks;
      if (timeline.on && timeline.consent === 'yes' && timeline.start) {
        const begun = new Date(timeline.start + 'T00:00');
        const now = Math.floor((Date.now() - begun) / (7 * 864e5)) + 1;
        const left = weeksFor(hoursLeft, pace);
        const last = Math.max(now, now - 1 + left);
        const since = begun.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        weeks = el('div', { className: 'weeks-box' },
          el('h3', { textContent: 'Your weeks' }),
          el('p', { textContent: hoursLeft ? `Week ${now} since ${since}. At ${pace} hours a week, you finish around ${finishDate(left)}.` : `Week ${now} since ${since}. Every module is done or known.` }),
          last <= 156 ? el('ol', { className: 'weeks', ariaLabel: `${now} weeks behind you, ${last - now} to go` },
            ...Array.from({ length: last }, (_, i) => el('li', { className: i + 1 < now ? 'past' : i + 1 === now ? 'now' : '', title: `Week ${i + 1}` }))) : null,
          el('p', { className: 'small soft', textContent: 'Filled: weeks behind you. Outlined: this week. Empty: weeks still to go.' }));
      } else {
        weeks = el('div', { className: 'weeks-box' },
          el('h3', { textContent: 'Your weeks' }),
          el('p', { className: 'soft', textContent: 'Turn on your timeline and save a start date in Settings to see each week here.' }),
          el('button', { type: 'button', className: 'button secondary', textContent: 'Open settings', onclick: () => $('.settings-open')?.click() }));
      }

      progressView.replaceChildren(el('div', { className: 'wrap' },
        el('h2', { textContent: 'Your progress', tabIndex: -1 }),
        el('p', { className: 'lead', textContent: (showHours() ? `${roundH(total - hoursLeft)} of ${roundH(total)} hours done. ` : '') + `${ticked} of ${boxes.length} skills ticked.` }),
        bars,
        rated.length ? el('p', { className: 'soft', textContent: `Rated Solid in the skill check, so counted as known: ${rated.join(', ')}.` }) : null,
        weeks,
        studyTime()));
    }
    function studyTime() {
      const days = saved.time.days;
      if (settings.timer !== true && !Object.keys(days).length) return null;
      const last7 = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
      const secs = last7.map(d => days[dayKey(d)] ?? 0);
      const most = Math.max(...secs, 1);
      const all = Object.values(days).reduce((sum, v) => sum + v, 0);
      return el('div', { className: 'weeks-box' },
        el('h3', { textContent: 'Time studied' }),
        el('p', { textContent: `${spent(all)} in all. ${spent(secs.reduce((a, b) => a + b, 0))} in the last 7 days.` }),
        el('ol', { className: 'days' }, ...last7.map((d, i) => el('li', { title: `${d.toLocaleDateString('en-US', { weekday: 'long' })}: ${spent(secs[i])}` },
          el('i', { style: `height: ${secs[i] / most * 100}%` }), el('small', { textContent: d.toLocaleDateString('en-US', { weekday: 'narrow' }) })))));
    }
    showProgressView();
    ['progress', 'timeline'].forEach(type => document.addEventListener(type, showProgressView));
    document.addEventListener('input', event => { if (event.target.matches('.pace')) showProgressView(); });

    // Views in reading order, for the left rail and for Previous and Next.
    const name = el => el === top ? 'Overview' : el.matches('.module') ? $('.title', el).dataset.short : $('h2', el).textContent;
    const views = [top, ...modules, ...sections, progressView];

    // Left rail: every module under its phase, then the sections.
    const list = document.createElement('ul');
    const item = (view, extra) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + view.id;
      a.append(...extra, Object.assign(document.createElement('span'), { textContent: name(view) }));
      li.append(a);
      return li;
    };
    list.append(item(top, []), item(progressView, []));
    $$('.phase', moduleBlock).forEach(phase => {
      const group = document.createElement('li');
      group.className = 'group';
      group.textContent = $('h3', phase).textContent;
      list.append(group, ...$$('.module', phase).map(module => {
        const li = item(module, [$('.ring', module).cloneNode(true)]);
        const hours = document.createElement('small');
        hours.textContent = $('.hours', module).textContent.replace(' hours', ' h').replace(' hour', ' h').replace(' minutes', ' min');
        $('a', li).append(hours);
        return li;
      }));
    });
    const more = document.createElement('li');
    more.className = 'group';
    more.textContent = 'Before you apply';
    list.append(more, ...sections.map(section => item(section, [])));
    $('ul', side).replaceWith(list);
    const railLinks = $$('a', list);

    // The drawer starts with the tracks, so changing track is one tap from the module list.
    const tracks = document.createElement('li');
    tracks.className = 'group tracks';
    tracks.textContent = 'Tracks';
    list.prepend(tracks, ...$$('.switch a').map(link => {
      const li = document.createElement('li');
      li.className = 'tracks';
      li.append(link.cloneNode(true));
      return li;
    }));

    // The overview lists the phases, each linking to its first module.
    const phaseList = document.createElement('ol');
    phaseList.className = 'phase-list';
    phaseList.append(...$$('.phase', moduleBlock).map(phase => {
      const li = document.createElement('li');
      const a = Object.assign(document.createElement('a'), { href: '#' + $('.module', phase).id });
      a.append(Object.assign(document.createElement('b'), { textContent: $('h3', phase).textContent }),
        Object.assign(document.createElement('span'), { textContent: $('.phase-head .soft', phase).textContent }),
        Object.assign(document.createElement('small'), { textContent: $$('.module .title', phase).map(t => t.dataset.short).join(', ') }));
      li.append(a);
      return li;
    }));
    top.querySelector('.wrap').append(phaseList);

    // The start button now opens a view instead of scrolling down.
    const arrow = $('.start svg');
    arrow?.classList.replace('down', 'right');
    $('path', arrow)?.setAttribute('d', 'M4 10h12M11 5l5 5-5 5');

    // Right rail: the strip, the tally, the weekly hours and the next step.
    const railCol = document.createElement('aside');
    railCol.className = 'rail-col';
    railCol.setAttribute('aria-label', 'Your progress');
    const rail = document.createElement('div');
    rail.className = 'rail';   // a light tint, not a solid block: the planner is the one loud panel
    railCol.append(rail);
    const heading = Object.assign(document.createElement('h2'), { textContent: 'Your progress' });
    const pace = Object.assign(document.createElement('input'), { type: 'range', min: 2, max: 20, step: 1, className: 'pace', id: 'rail-pace' });
    pace.value = memory.read('pace', 6);
    const paceRow = document.createElement('div');
    paceRow.className = 'pace-row';
    const paceLabel = Object.assign(document.createElement('label'), { htmlFor: 'rail-pace', textContent: 'Hours I have each week' });
    const paceOut = document.createElement('output');
    paceRow.append(paceLabel, paceOut);
    const finish = document.createElement('p');
    finish.className = 'finish';
    [strip, paceRow, pace, finish].forEach(el => el.classList.add('tl'));
    rail.append(heading, timelineControls(), strip, $('.tally'), el('a', { href: '#your-progress', className: 'see-progress', textContent: 'See all your progress' }), paceRow, pace, finish, $('.start'));
    columns.append(railCol);

    // The track name stays on one line (owner): it keeps its size and shrinks only when it would wrap.
    const title = $('h1', top);
    const fitTitle = () => {
      title.style.fontSize = '';
      const full = parseFloat(getComputedStyle(title).fontSize);
      const room = title.parentElement.clientWidth;   // the h1 is fit-content for the page change morph, so measure its column
      if (title.scrollWidth > room) title.style.fontSize = Math.max(20, full * room / title.scrollWidth) + 'px';
    };
    fitTitle();
    addEventListener('resize', fitTitle);
    document.fonts?.ready.then(fitTitle);   // Mona Sans is wider than the fallback, so measure again once it loads

    // The panes fill the screen under the header, so the header's real height sets theirs.
    const measure = () => document.documentElement.style.setProperty('--top-h', header.offsetHeight + 'px');
    measure();
    addEventListener('resize', measure);

    // Below the breakpoint the left rail is a drawer.
    // Both side panes fold away, so a reader can give the module the whole width. On wide screens
    // each button hides or shows its pane and the choice is remembered. Below the breakpoint
    // "Modules" opens the drawer instead.
    const narrow = matchMedia('(max-width: 1099px)');
    const paneButton = (controls, extra) => {
      const button = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet pane-toggle' + extra });
      button.setAttribute('aria-controls', controls);
      $('.top .wrap').insertBefore(button, $('.top .wrap > a[href^="https"]'));
      return button;
    };
    side.id = 'side';
    railCol.id = 'progress';
    const menu = paneButton('side', ' menu');
    const progressButton = paneButton('progress', '');
    const panes = memory.read('panes', {});
    function showPanes() {
      const sideOpen = narrow.matches ? document.body.classList.contains('drawer') : panes.side !== false;
      document.body.classList.toggle('hide-side', !narrow.matches && panes.side === false);
      document.body.classList.toggle('hide-rail', panes.rail === false);
      const label = text => Object.assign(document.createElement('span'), { className: 'label', textContent: text });
      menu.replaceChildren(icon('paneLeft'), label(narrow.matches ? 'Modules' : panes.side === false ? 'Show modules' : 'Hide modules'));
      menu.title = menu.textContent;
      menu.setAttribute('aria-expanded', String(sideOpen));
      progressButton.replaceChildren(icon('paneRight'), label(panes.rail === false ? 'Show progress' : 'Hide progress'));
      progressButton.title = progressButton.textContent;
      progressButton.setAttribute('aria-expanded', String(panes.rail !== false));
    }
    const drawer = open => {
      document.body.classList.toggle('drawer', open);
      if (narrow.matches) menu.setAttribute('aria-expanded', String(open));
      // the drawer is visibility: hidden until the class applies, so focus on the next frame
      if (open) requestAnimationFrame(() => $('li:not(.tracks) > a[aria-current]', side)?.focus());
    };
    menu.addEventListener('click', () => {
      if (narrow.matches) return drawer(!document.body.classList.contains('drawer'));
      panes.side = panes.side === false;
      memory.write('panes', panes);
      showPanes();
    });
    progressButton.addEventListener('click', () => {
      panes.rail = panes.rail === false;
      memory.write('panes', panes);
      showPanes();
    });
    narrow.addEventListener('change', () => { drawer(false); showPanes(); });
    showPanes();
    app.pane = { get: key => panes[key] !== false, set: (key, open) => { panes[key] = open; memory.write('panes', panes); showPanes(); } };
    addEventListener('keydown', event => { if (event.key === 'Escape' && document.body.classList.contains('drawer')) { drawer(false); menu.focus(); } });
    document.addEventListener('click', event => {
      if (document.body.classList.contains('drawer') && !side.contains(event.target) && event.target !== menu) drawer(false);
    });

    const hours = Number(plan.dataset.hours);
    function showFacts() {
      const weeks = Number(pace.value);
      pace.style.setProperty('--fill', `${(weeks - 2) / 18 * 100}%`);
      paceOut.textContent = weeks;
      const date = finishDate(weeksFor(hoursLeft || hours, weeks));
      finish.replaceChildren('You’d be done by', Object.assign(document.createElement('b'), { textContent: date }));
      railLinks.forEach(link => {
        const module = document.getElementById(link.hash.slice(1));
        if (!module.matches('.module')) return;
        link.style.setProperty('--done', getComputedStyle(module).getPropertyValue('--done') || 0);
        link.classList.toggle('complete', module.classList.contains('complete'));
      });
    }
    pace.addEventListener('input', () => { memory.write('pace', Number(pace.value)); showFacts(); showPlan(); });
    document.addEventListener('progress', showFacts);
    showFacts();

    // Previous and Next under every view.
    const pager = document.createElement('nav');
    pager.className = 'pager';
    pager.setAttribute('aria-label', 'Previous and next');
    main.append(pager, ...[$('.panel.next'), $('.foot')].filter(Boolean));   // the center pane is the only one that reaches the end

    // A module stays open in this layout; its summary is a title, not a toggle.
    modules.forEach(module => $('summary', module).addEventListener('click', event => event.preventDefault()));

    let shown = null;
    showView = (id, focus) => {
      const target = document.getElementById(id);
      let view = views.find(v => v.id === id)
        ?? (target?.matches('.phase') ? $('.module', target) : null)
        ?? (target && views.find(v => v.contains(target)))
        ?? top;
      const from = views.indexOf(shown), to = views.indexOf(view);
      shown = view;
      // Motion says where you went: Next slides in from the right, Previous from the left.
      if (focus && from >= 0 && from !== to && document.startViewTransition && !quiet()) {
        document.documentElement.dataset.dir = to > from ? 'next' : 'prev';
        document.startViewTransition(() => applyView(view, focus)).finished.finally(() => delete document.documentElement.dataset.dir);
      } else applyView(view, focus);
      return true;
    };
    function applyView(view, focus) {
      views.forEach(v => v.classList.toggle('current', v === view));
      moduleBlock.classList.toggle('current', view.matches('.module'));
      $$('.phase', moduleBlock).forEach(phase => phase.classList.toggle('current', phase.contains(view)));
      if (view.matches('.module')) view.open = true;
      railLinks.forEach(link => link.toggleAttribute('aria-current', link.hash === '#' + view.id));
      $('li:not(.tracks) > a[aria-current]', side)?.scrollIntoView({ block: 'nearest' });

      const at = views.indexOf(view);
      const step = (v, label, cls) => {
        if (!v) return document.createElement('span');
        const a = Object.assign(document.createElement('a'), { href: '#' + v.id, className: 'button ' + cls });
        const small = Object.assign(document.createElement('small'), { textContent: label });
        if (label === 'Previous') small.prepend(icon('prev')); else small.append(icon('next'));
        a.append(small, name(v));
        return a;
      };
      pager.replaceChildren(step(views[at - 1], 'Previous', 'back-step'), step(views[at + 1], 'Next', 'next-step'));

      drawer(false);
      main.scrollTop = 0;
      requestAnimationFrame(() => { main.scrollTop = 0; });   // after the browser's own jump to a #hash
      if (view.matches('.module')) reveal($('.inside', view));
      if (focus) (view.matches('.module') ? $('summary', view) : $('h1, h2', view))?.focus({ preventScroll: true });
      document.dispatchEvent(new Event('view'));
    }

    // Every same-page link becomes a view change, so links in the skill check and the pager work too.
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || link.hash === '#main' || !document.getElementById(link.hash.slice(1))) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      showView(link.hash.slice(1), true);
    }, true);
    addEventListener('popstate', () => showView(location.hash.slice(1), false));
    $$('h1, h2', main).forEach(h => h.setAttribute('tabindex', '-1'));
    showView(location.hash.slice(1), false);

    // Study timer, shown in the right pane when turned on in Settings. Time goes to the module that
    // is open (or the next one to learn) and to the day it started, in pathfinder.<track> "time".
    // It keeps running in other tabs, because the courses open there.
    const studyModule = () => (shown?.matches('.module') ? shown : modules.find(module => !known(module)) ?? modules[0]).id;
    const timerClock = el('output', { className: 'timer-clock' });
    const timerOn = el('small', { className: 'timer-module' });
    const timerButton = el('button', { type: 'button', className: 'button secondary timer-button' });
    const timerBox = el('div', { className: 'timer' }, el('div', {}, timerClock, timerOn), timerButton);
    timerBox.setAttribute('role', 'group');
    timerBox.setAttribute('aria-label', 'Study timer');
    rail.insertBefore(timerBox, $('.see-progress', rail));
    let ticking;
    function bank() {   // move the running stretch into the totals
      const run = saved.time.run;
      if (!run) return;
      const secs = Math.min((Date.now() - run.start) / 1000, 4 * 3600);   // shortcut: a timer left on overnight counts 4 hours at most
      saved.time.modules[run.module] = (saved.time.modules[run.module] ?? 0) + secs;
      const day = dayKey(new Date(run.start));
      saved.time.days[day] = (saved.time.days[day] ?? 0) + secs;
      saved.time.run = null;
    }
    const clockText = secs => { const t = Math.floor(secs); const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, sec = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(sec).padStart(2, '0'); };
    function showTimer() {
      const run = saved.time.run;
      const id = run?.module ?? studyModule();
      timerClock.textContent = clockText((saved.time.modules[id] ?? 0) + (run ? (Date.now() - run.start) / 1000 : 0));
      timerOn.textContent = 'on ' + $('.title', document.getElementById(id)).dataset.short;
      timerButton.replaceChildren(icon(run ? 'pause' : 'play'), run ? 'Pause' : 'Start');
      timerBox.classList.toggle('running', Boolean(run));
      clearInterval(ticking);
      if (run) ticking = setInterval(showTimer, 1000);
    }
    const startTimer = () => { saved.time.run = { start: Date.now(), module: studyModule() }; };
    timerButton.addEventListener('click', () => {
      if (saved.time.run) bank(); else startTimer();
      save();
      showTimer();
      showProgressView();
    });
    // Opening another module while the timer runs moves the clock to it.
    document.addEventListener('view', () => {
      const run = saved.time.run;
      if (run && shown.matches('.module') && run.module !== shown.id) { bank(); startTimer(); save(); }
      showTimer();
    });
    app.timer = { stop: () => { if (saved.time.run) { bank(); save(); showTimer(); showProgressView(); } } };
    showTimer();
    // The browser jumps to a #module after load, which would hide the view's top under the fold.
    history.scrollRestoration = 'manual';
    addEventListener('load', () => { measure(); requestAnimationFrame(() => { scrollTo(0, 0); main.scrollTop = 0; }); }, { once: true });
  }

  // --- Track page: side navigation (long page only) -------------------------

  const links = document.body.classList.contains('shell') ? [] : $$('.side li a');
  const bar = $('.side .bar');
  if (links.length) {
    const targets = links.map(link => $(link.hash));
    const showPlace = () => {
      const line = innerHeight * .35;
      let index = targets.findLastIndex(target => target.getBoundingClientRect().top < line);
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) index = links.length - 1;
      index = Math.max(index, 0);
      if (links[index].hasAttribute('aria-current')) return;
      links.forEach((link, i) => link.toggleAttribute('aria-current', i === index));
      links[index].setAttribute('aria-current', 'true');
      bar.style.transform = `translateY(${links[index].offsetTop}px)`;
      const row = links[index].closest('ul');
      if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: links[index].offsetLeft - 20, behavior: quiet() ? 'auto' : 'smooth' });
    };
    let waiting = false;
    addEventListener('scroll', () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => { waiting = false; showPlace(); });
    }, { passive: true });
    showPlace();
  }
}

// Icons and info buttons go on last, after the app screen has moved things into place.
decorate();
typeTitle();
buildSettings();
autoHideBar();

// --- Settings dialog ---------------------------------------------------------
// One place for every default. Each control writes the same stored value its feature already
// uses, so a change here and a change on the page always agree. Rows show only where the
// feature exists: the homepage has no panes, plans or progress. Nothing leaves the browser.

function buildSettings() {
  const refresh = [];   // each control re-reads its live value when the dialog opens

  const row = (iconName, label, hint, control) =>
    el('div', { className: 'setting' }, icon(iconName), el('div', { className: 'setting-text' }, el('span', { textContent: label }), hint && el('small', { textContent: hint })), control);
  const toggle = (label, get, set) => {
    const input = el('input', { type: 'checkbox' });
    input.setAttribute('role', 'switch');
    input.setAttribute('aria-label', label);
    input.addEventListener('change', () => set(input.checked));
    refresh.push(() => { input.checked = get(); });
    return el('label', { className: 'switcher' }, input);
  };
  const choice = (name, label, options, get, set) => {
    const box = el('div', { className: 'seg', role: 'radiogroup' });
    box.setAttribute('aria-label', label);
    const inputs = options.map(([value, text]) => {
      const input = el('input', { type: 'radio', name: 'setting-' + name, value });
      input.addEventListener('change', () => set(value));
      box.append(el('label', {}, input, el('span', { textContent: text })));
      return input;
    });
    refresh.push(() => inputs.forEach(input => { input.checked = input.value === get(); }));
    return box;
  };
  const section = (title, ...rows) => rows.some(Boolean) ? el('section', { className: 'settings-' + title.split(' ').pop().toLowerCase() }, el('h3', { textContent: title }), ...rows) : null;

  // Timeline: the same stored value as the "Show my timeline" button, which re-renders on the event.
  const setTimeline = changes => { Object.assign(timeline, changes); memory.write('timeline', timeline); showTimeline(); document.dispatchEvent(new Event('timeline')); };

  // Hours per week moves every slider on the page, so every finish date follows.
  const pace = el('input', { type: 'range', min: 2, max: 20, step: 1, className: 'pace' });
  pace.setAttribute('aria-label', 'Hours I have each week');
  const paceOut = el('output');
  const showPace = () => { paceOut.textContent = pace.value + ' h'; pace.style.setProperty('--fill', `${(pace.value - 2) / 18 * 100}%`); };
  pace.addEventListener('input', () => {
    showPace();
    $$('.pace').filter(other => other !== pace).forEach(other => { other.value = pace.value; other.dispatchEvent(new Event('input', { bubbles: true })); });
    memory.write('pace', Number(pace.value));
  });
  refresh.push(() => { pace.value = $('.pace:not(.settings .pace)')?.value ?? memory.read('pace', 6); showPace(); });

  // The start date is saved only on a press, with the browser's time zone.
  const start = el('div', { className: 'setting-start' });
  const showStart = () => {
    if (timeline.consent === 'yes' && timeline.start) {
      const date = new Date(timeline.start + 'T00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      start.replaceChildren(el('span', { textContent: date }),
        el('button', { type: 'button', className: 'button quiet', textContent: 'Forget', onclick: () => { delete timeline.start; delete timeline.zone; setTimeline({ consent: 'no' }); showStart(); } }));
    } else {
      start.replaceChildren(el('button', { type: 'button', className: 'button secondary', textContent: 'Save today',
        onclick: () => { setTimeline({ consent: 'yes', start: new Date().toLocaleDateString('en-CA'), zone }); showStart(); } }));
    }
  };
  refresh.push(showStart);

  const close = el('button', { type: 'button', className: 'button quiet settings-close', title: 'Close settings' }, icon('close'), el('span', { className: 'sr', textContent: 'Close settings' }));
  const dialog = el('dialog', { className: 'settings' },
    el('div', { className: 'settings-head' }, icon('gear'), el('h2', { id: 'settings-title', textContent: 'Settings' }), close),
    el('div', { className: 'settings-body' },
      section('Layout',
        app.pane && Object.assign(row('paneLeft', 'Modules pane', null, toggle('Show the modules pane', () => app.pane.get('side'), on => app.pane.set('side', on))), { className: 'setting wide-only' }),
        app.pane && row('paneRight', 'Progress pane', null, toggle('Show the progress pane', () => app.pane.get('rail'), on => app.pane.set('rail', on)))),
      section('Timeline',
        row('clock', 'Show hours', 'Hours on modules, phases, tracks and courses.', toggle('Show hours', () => showHours(), on => { settings.hours = on || undefined; saveSettings(); })),
        row('calendar', 'Show my timeline', null, toggle('Show my timeline', () => timeline.on === true, on => setTimeline({ on }))),
        $('.pace') && row('clock', 'Hours a week', null, el('div', { className: 'setting-pace' }, pace, paceOut)),
        row('flag', 'Start date', `Saved only when you press. Time zone: ${zone}.`, start)),
      section('Study',
        app.plan && row('folder', 'Plan my projects', null, toggle('Plan my projects', () => app.plan.get(), on => app.plan.set(on))),
        $('.module .reading') && row('read', 'Reading notes', null, toggle('Reading notes', () => settings.notes !== false, on => { settings.notes = on; saveSettings(); })),
        app.timer && row('clock', 'Study timer', 'Start and Pause in the progress pane. Time stays in this browser.', toggle('Study timer', () => settings.timer === true, on => { if (!on) app.timer.stop(); settings.timer = on || undefined; saveSettings(); document.dispatchEvent(new Event('timeline')); })),
        $('.module .steps') && row('steps', 'Study checklists', null, toggle('Study checklists', () => settings.steps !== false, on => { settings.steps = on; saveSettings(); }))),
      section('Reading',
        row('text', 'Text size', null, choice('text', 'Text size', [['normal', 'A'], ['large', 'A+'], ['larger', 'A++']], () => settings.text ?? 'normal', value => { settings.text = value === 'normal' ? undefined : value; saveSettings(); })),
        row('motion', 'Motion', null, choice('motion', 'Motion', [['device', 'Device'], ['off', 'Off']], () => settings.motion ?? 'device', value => { settings.motion = value === 'off' ? 'off' : undefined; saveSettings(); }))),
      section('Your data',
        app.share && row('link', 'Progress link', 'Open your ticks on another device.', el('button', { type: 'button', className: 'button secondary', textContent: 'Copy link', onclick: event => { app.share(); event.target.textContent = 'Copied'; setTimeout(() => { event.target.textContent = 'Copy link'; }, 2000); } })),
        $('.clear') && row('reset', 'Clear my progress', 'You can undo it for 6 seconds.', el('button', { type: 'button', className: 'button secondary', textContent: 'Clear', onclick: () => { dialog.close(); app.clear(); } }))),
      el('p', { className: 'settings-foot', textContent: 'Settings stay in this browser. Nothing is sent anywhere.' })));
  dialog.setAttribute('aria-labelledby', 'settings-title');
  dialog.append($('.settings-foot', dialog));   // the note spans both columns
  document.body.append(dialog);

  // The gear sits in the top bar on every page, just before GitHub.
  const open = el('button', { type: 'button', className: 'button quiet pane-toggle settings-open', title: 'Settings' }, icon('gear'), el('span', { className: 'label', textContent: 'Settings' }));
  open.setAttribute('aria-haspopup', 'dialog');
  $('.top .wrap').insertBefore(open, $('.top .wrap > a[href^="https"]'));
  open.addEventListener('click', () => { refresh.forEach(run => run()); dialog.showModal(); });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });   // a press on the backdrop
  dialog.addEventListener('close', () => open.focus());
}

// --- Top bar that steps aside ----------------------------------------------------
// Scrolling down to read moves the bar out of view; any scroll up, or the top of the page,
// brings it back. On track pages the center pane is what scrolls, and the panes take the
// bar's height while it is away (site.css "Top bar that steps aside"). Keyboard focus in the
// bar or an open drawer always shows it.

function autoHideBar() {
  const scroller = document.body.classList.contains('shell') ? $('main') : null;
  const at = () => scroller ? scroller.scrollTop : scrollY;
  let last = at();
  const set = away => header.classList.toggle('away', away && !header.contains(document.activeElement) && !document.body.classList.contains('drawer'));
  (scroller ?? window).addEventListener('scroll', () => {
    const now = at();
    const delta = now - last;
    if (now < header.offsetHeight) set(false);
    else if (Math.abs(delta) > 8) set(delta > 0);   // a small jitter is not a change of direction
    else return;
    last = now;
  }, { passive: true });
  header.addEventListener('focusin', () => set(false));
  addEventListener('hashchange', () => set(false));
}

// --- Title that types itself -------------------------------------------------------
// When a track page opens, its title types in, timed the way an animator times a reveal: one
// caret beat before the first letter (the anticipation), an uneven human rhythm with a short
// pause at each space, then a held pose of two blinks before the caret fades and the lines under
// the title rise in. The whole title holds its space from the start, so nothing shifts and the
// fit-to-one-line measure is right. Screen readers get the title whole. It plays only when a
// page opens, never on a view change, and never when motion is off.

function typeTitle() {
  const title = $('.track-top h1');
  const text = title && [...title.childNodes].find(node => node.nodeType === 3 && node.textContent.trim());
  if (!text || quiet()) return;
  title.setAttribute('aria-label', title.textContent.trim());
  title.style.viewTransitionName = 'none';   // the card-to-title morph would carry an empty title
  const letters = [...text.textContent.trim()].map(ch => el('span', { className: 'ch', textContent: ch }));
  const caret = el('span', { className: 'caret blink' });
  const typed = el('span', { className: 'typing' }, caret, ...letters);
  typed.setAttribute('aria-hidden', 'true');
  text.replaceWith(typed);
  const root = document.documentElement;
  root.classList.add('title-typing');

  let at = 0;
  const finish = () => {
    caret.classList.add('blink');
    root.classList.remove('title-typing');   // the lines under the title rise in
    setTimeout(() => caret.classList.add('gone'), 1000);
  };
  const next = () => {
    if (at === letters.length) return finish();
    caret.classList.remove('blink');
    letters[at].classList.add('on');
    letters[at].after(caret);
    const space = letters[at++].textContent === ' ';
    setTimeout(next, space ? 150 : 36 + Math.random() * 38);
  };
  setTimeout(next, 450);
}
