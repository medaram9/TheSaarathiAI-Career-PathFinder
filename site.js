// Career Pathfinder: one script for every page.
// The pages work without it. This adds the planner, saved progress and small feedback.

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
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

// --- Page header -----------------------------------------------------------

const header = $('.top');
const markScrolled = () => header.classList.toggle('scrolled', scrollY > 4);
addEventListener('scroll', markScrolled, { passive: true });
markScrolled();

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
    if (calm.matches || from === target) { shownHours.textContent = target; return; }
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
      item.append(swatch, `${phase.name}, ${phase.hours} h`);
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
    row.scrollTo({ left: label.offsetLeft - (row.clientWidth - label.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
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

    const next = modules.find(module => !module.classList.contains('complete'));
    const start = $('.start');
    start.href = next ? '#' + next.id : '#projects';
    $('span', start).textContent = next ? (count ? 'Continue with ' : 'Start with ') + $('.title', next).dataset.short : 'See the projects';
    document.dispatchEvent(new CustomEvent('progress', { detail: { count, total: boxes.length } }));
  }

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

  // Clear now, offer Undo after. Faster and safer than asking first.
  const toast = $('.toast');
  let hiding;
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
    module.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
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
      });
    });
    showAdvice();
  }

  // --- Track page: plan ------------------------------------------------------

  const plan = $('.plan');
  const planText = plan?.textContent;
  function showPlan() {
    if (!plan) return;
    const pace = memory.read('pace', 6);
    const date = Object.assign(document.createElement('span'), { className: 'plan-date', textContent: ` At ${pace} hours a week, you’d finish by ${finishDate(weeksFor(Number(plan.dataset.hours), pace))}.` });
    plan.replaceChildren(planText, date);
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

    // Views in reading order, for the left rail and for Previous and Next.
    const name = el => el === top ? 'Overview' : el.matches('.module') ? $('.title', el).dataset.short : $('h2', el).textContent;
    const views = [top, ...modules, ...sections];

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
    list.append(item(top, []));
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

    // Phones hide the track switch, so the drawer starts with the five tracks.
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
    rail.className = 'rail panel';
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
    rail.append(heading, strip, $('.tally'), paceRow, pace, finish, $('.start'));
    columns.append(railCol);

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
      menu.textContent = narrow.matches ? 'Modules' : panes.side === false ? 'Show modules' : 'Hide modules';
      menu.setAttribute('aria-expanded', String(sideOpen));
      progressButton.textContent = panes.rail === false ? 'Show progress' : 'Hide progress';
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
    addEventListener('keydown', event => { if (event.key === 'Escape' && document.body.classList.contains('drawer')) { drawer(false); menu.focus(); } });
    document.addEventListener('click', event => {
      if (document.body.classList.contains('drawer') && !side.contains(event.target) && event.target !== menu) drawer(false);
    });

    const hours = Number(plan.dataset.hours);
    function showFacts() {
      const weeks = Number(pace.value);
      pace.style.setProperty('--fill', `${(weeks - 2) / 18 * 100}%`);
      paceOut.textContent = weeks;
      const date = finishDate(weeksFor(hours, weeks));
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

    showView = (id, focus) => {
      const target = document.getElementById(id);
      let view = views.find(v => v.id === id)
        ?? (target?.matches('.phase') ? $('.module', target) : null)
        ?? (target && views.find(v => v.contains(target)))
        ?? top;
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
        a.append(Object.assign(document.createElement('small'), { textContent: label }), name(v));
        return a;
      };
      pager.replaceChildren(step(views[at - 1], 'Previous', 'secondary'), step(views[at + 1], 'Next', 'secondary'));

      drawer(false);
      main.scrollTop = 0;
      requestAnimationFrame(() => { main.scrollTop = 0; });   // after the browser's own jump to a #hash
      if (focus) (view.matches('.module') ? $('summary', view) : $('h1, h2', view))?.focus({ preventScroll: true });
      return true;
    };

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
      if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: links[index].offsetLeft - 20, behavior: calm.matches ? 'auto' : 'smooth' });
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
