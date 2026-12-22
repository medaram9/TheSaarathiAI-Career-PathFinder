// A track page's saved progress: skill ticks, study steps, the tally, the progress link, Clear
// and Undo, and opening a module from a link. Owns: class Track.
// Saves pathfinder.<track> = { ticks, levels, plan, time }. Other track features (js/skill-check.js,
// js/project-plans.js, js/app-screen.js and the files it uses) take the Track and read its state.
// It dispatches a "progress" event on document after every change to the tally.

class Track {
  constructor(key) {
    this.key = key;
    this.saved = memory.read(key, {});
    this.saved.ticks ??= {};
    this.saved.levels ??= {};
    this.modules = $$('.module');
    // Skills count toward progress. Study steps (.step) are saved the same way but are not skills.
    this.boxes = $$('.check:not(.step) input');
    this.steps = $$('.step input');
    this.strip = $('.track-top .strip');
    this.hoursLeft = 0;
    // A module rated Solid in the skill check counts as known (FDE m1a to m1c share the m1 rating).
    this.solid = new Set();
    this.showView = null;   // set by AppScreen; without it a module opens in the long page
    this.plan = $('.plan');
    this.planText = this.plan ? [...this.plan.childNodes] : [];   // nodes, not text, so the hour span from markHours() survives

    document.addEventListener('settings', () => this.showProgress());   // "Show hours" changes the tally text
    [...this.boxes, ...this.steps].forEach(box => box.addEventListener('change', () => {
      if (box.checked) this.saved.ticks[box.id] = 1;
      else delete this.saved.ticks[box.id];
      this.save();
      this.showProgress();
    }));
    this.applySaved();
    this.addShareLink();
    this.readProgressLink();
    this.addClear();
    this.addModuleLinks();
  }

  save() { memory.write(this.key, this.saved); }
  known(module) { return module.classList.contains('complete') || this.solid.has(module.id) || this.solid.has(module.id.replace(/[a-z]$/, '')); }
  hoursOf(module) { const t = $('.hours', module).textContent; return /minute/.test(t) ? parseFloat(t) / 60 : parseFloat(t); }

  showProgress() {
    const { modules, boxes, strip, saved } = this;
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
    $('.clear').hidden = count === 0 && !this.steps.some(box => box.checked);

    this.solid = new Set($$('.level fieldset').filter(f => saved.levels[$('input', f)?.name] === 'solid').map(f => f.dataset.module));
    this.hoursLeft = Math.round(modules.filter(module => !this.known(module)).reduce((sum, module) => sum + this.hoursOf(module), 0));
    if (showHours() && (count && count < boxes.length || this.solid.size)) tally.textContent += `. ${this.hoursLeft} hours left`;
    const next = modules.find(module => !this.known(module));
    const start = $('.start');
    start.href = next ? '#' + next.id : '#projects';
    $('span', start).textContent = next ? (count ? 'Continue with ' : 'Start with ') + $('.title', next).dataset.short : 'See the projects';
    document.dispatchEvent(new CustomEvent('progress', { detail: { count, total: boxes.length, left: this.hoursLeft } }));
  }

  applySaved() {
    [...this.boxes, ...this.steps].forEach(box => { box.checked = Boolean(this.saved.ticks[box.id]); });
    this.showProgress();
  }

  // Progress lives in one browser. A link carries it to another device; loading one always asks first.
  addShareLink() {
    this.tallyBox = $('.tally');
    if (!this.tallyBox) return;
    const share = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet share-progress', textContent: 'Copy my progress link' });
    this.tallyBox.append(share);
    app.share = () => share.click();
    share.addEventListener('click', async () => {
      const data = btoa(JSON.stringify({ t: Object.keys(this.saved.ticks), l: this.saved.levels }));
      try {
        await navigator.clipboard.writeText(location.href.split('#')[0] + '#progress=' + encodeURIComponent(data));
        share.textContent = 'Link copied';
      } catch { share.textContent = 'Copy did not work in this browser'; }
      setTimeout(() => { share.textContent = 'Copy my progress link'; }, 3000);
    });
  }

  readProgressLink() {
    if (!location.hash.startsWith('#progress=')) return;
    let incoming = null;
    try { incoming = JSON.parse(atob(decodeURIComponent(location.hash.slice('#progress='.length)))); } catch { /* not a progress link */ }
    history.replaceState(null, '', location.pathname + location.search);
    // A link is untrusted: keep only tick ids that exist on this page and ratings the skill check knows.
    const ticks = Array.isArray(incoming?.t) ? incoming.t.filter(id => typeof id === 'string' && document.getElementById(id)?.matches('.check input')) : [];
    const levels = Object.fromEntries(Object.entries(incoming?.l && typeof incoming.l === 'object' ? incoming.l : {})
      .filter(([name, value]) => ['new', 'some', 'solid'].includes(value) && document.querySelector(`.level input[name="${CSS.escape(name)}"]`)));
    if (!this.tallyBox || !(ticks.length || Object.keys(levels).length)) return;
    const ask = Object.assign(document.createElement('div'), { className: 'timeline-ask progress-ask' });
    ask.setAttribute('role', 'group');
    ask.setAttribute('aria-label', 'Load progress from a link');
    const load = Object.assign(document.createElement('button'), { type: 'button', className: 'button secondary', textContent: 'Load it' });
    const keep = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet', textContent: 'Keep mine' });
    ask.append(Object.assign(document.createElement('p'), { textContent: `Load the progress from this link? ${ticks.length} skills ticked. It replaces what this browser saved for this track.` }), load, keep);
    this.tallyBox.prepend(ask);
    load.addEventListener('click', () => {
      this.saved.ticks = Object.fromEntries(ticks.map(id => [id, 1]));
      this.saved.levels = levels;
      this.save();
      location.reload();   // every part reads the new progress on a fresh start
    });
    keep.addEventListener('click', () => ask.remove());
  }

  // Clear now, offer Undo after. Faster and safer than asking first.
  addClear() {
    const toast = $('.toast');
    let hiding;
    app.clear = () => $('.clear')?.click();
    $('.clear')?.addEventListener('click', () => {
      const before = this.saved.ticks;
      this.saved.ticks = {};
      this.save();
      this.applySaved();
      toast.classList.add('show');
      clearTimeout(hiding);
      hiding = setTimeout(() => toast.classList.remove('show'), 6000);
      $('button', toast).focus();
      $('button', toast).onclick = () => {
        this.saved.ticks = before;
        this.save();
        this.applySaved();
        toast.classList.remove('show');
        $('.clear').focus();
      };
    });
  }

  // Finding a module: links, the strip and the address open it. In the app screen that is a view.
  openModule(id) {
    const module = document.getElementById(id);
    if (!module?.matches('.module')) return false;
    if (this.showView) {
      if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
      return this.showView(id, true);
    }
    module.open = true;
    module.scrollIntoView({ behavior: quiet() ? 'auto' : 'smooth' });
    return true;
  }

  addModuleLinks() {
    const modules = this.modules;
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (link && this.openModule(link.hash.slice(1))) {
        event.preventDefault();
        history.pushState(null, '', link.hash);
        $('summary', $(link.hash)).focus({ preventScroll: true });
      }
    });
    if (this.strip) {
      new StripTip(this.strip, piece => this.openModule(piece.dataset.module));
      this.openModule(location.hash.slice(1));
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
  }

  // The plan line under the title: total hours, then the finish date at the learner's pace.
  showPlan() {
    const plan = this.plan;
    if (!plan) return;
    const pace = memory.read('pace', 6);
    const date = Object.assign(document.createElement('span'), { className: 'plan-date tl', textContent: ` At ${pace} hours a week, you’d finish by ${finishDate(weeksFor(Number(plan.dataset.hours), pace))}.` });
    plan.replaceChildren(...this.planText, date, ...[...plan.querySelectorAll('.info')].flatMap(info => [' ', info]));   // keep its info button
  }
}
