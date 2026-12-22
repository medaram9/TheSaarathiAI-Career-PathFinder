// Decoration: puts icons, info buttons and screen reader notes on the page, after every feature
// has moved things into place. Owns: HEADING_ICONS, SECTION_ICONS, decorate().
// Does not own the icon shapes (js/icons.js) or the info button itself (js/ui.js).

const HEADING_ICONS = {
  'What it is': 'read', 'Why the job needs it': 'job', 'Key terms': 'term', 'Tick what you can already do': 'tick',
  'Free resources': 'link', 'Your study checklist': 'steps', 'Go further': 'compass',
};
const SECTION_ICONS = { overview: 'home', level: 'gauge', skills: 'job', interview: 'talk', projects: 'folder', 'getting-in': 'compass', 'your-progress': 'bars' };
const TRACKS = ['fde', 'network', 'devops', 'python', 'data', 'ml'];   // a new track goes here too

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
  const trackOf = el => TRACKS.find(k => el.classList.contains(k));
  // Drawer track links show the track's icon in place of the plain swatch. The top bar keeps
  // words, and its swatch becomes the current track's marker (css/top-bar.css "Top bar: words").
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
    if (text === 'Go further') explain(h, 'About going further', 'Optional extras for more depth. They are not counted in the module hours.');
  });
  const plan = $('.track-top .plan');
  if (plan && !plan.querySelector('.info')) plan.append(' ', infoButton('About the hours', 'Hours are the time to finish each module\'s free resources, added up and rounded.'));
}
