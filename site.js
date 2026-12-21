// Career Pathfinder: one script for every page.
// The pages work without it. This adds the planner, saved progress and small feedback.

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const memory = {
  read(key, fallback) {
    try { return JSON.parse(localStorage.getItem('pathfinder.' + key)) ?? fallback; }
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
    // Keep the chosen tab in view on a phone, without moving the page.
    const row = event.currentTarget, label = event.target.parentElement;
    row.scrollTo({ left: label.offsetLeft - (row.clientWidth - label.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  });
  slider.addEventListener('input', () => { memory.write('pace', Number(slider.value)); showPace(); });
  addEventListener('resize', moveMarker);
  document.fonts?.ready.then(moveMarker);

  slider.value = memory.read('pace', 6);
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
  const boxes = $$('.check input');
  const strip = $('.track-top .strip');

  function showProgress() {
    modules.forEach(module => {
      const all = $$('.check input', module);
      const done = all.filter(box => box.checked).length / all.length;
      module.style.setProperty('--done', done);
      module.classList.toggle('complete', done === 1);
      strip && $(`[data-module="${module.id}"]`, strip).style.setProperty('--done', done);
    });

    const tally = $('.tally-text');
    if (!tally) return;
    const count = boxes.filter(box => box.checked).length;
    tally.textContent = count === boxes.length ? 'Every skill ticked. Time to apply.' : `${count} of ${boxes.length} skills ticked`;
    $('.clear').hidden = count === 0;

    const next = modules.find(module => !module.classList.contains('complete')) ?? modules[0];
    const start = $('.start');
    start.href = '#' + next.id;
    $('span', start).textContent = (count ? 'Continue with ' : 'Start with ') + $('.title', next).dataset.short;
  }

  function applySaved() {
    boxes.forEach(box => { box.checked = Boolean(saved.ticks[box.id]); });
    showProgress();
  }

  boxes.forEach(box => box.addEventListener('change', () => {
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
    $('button', toast).onclick = () => {
      saved.ticks = before;
      save();
      applySaved();
      toast.classList.remove('show');
    };
  });

  // --- Track page: finding a module ----------------------------------------

  function openModule(id) {
    const module = document.getElementById(id);
    if (!module?.matches('.module')) return false;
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

  // --- Track page: side navigation and plan --------------------------------

  const plan = $('.plan');
  if (plan) {
    const pace = memory.read('pace', 6);
    const weeks = weeksFor(Number(plan.dataset.hours), pace);
    plan.textContent += ` At ${pace} hours a week, you’d finish by ${finishDate(weeks)}.`;
  }

  const links = $$('.side li a');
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
