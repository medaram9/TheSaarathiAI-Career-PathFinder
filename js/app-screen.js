// The app screen on a track page: one view at a time. Without this the track page is one long
// document. With it, the center shows one module or one section, the left pane lists all of them
// and the right pane keeps progress in view. Views are switched by the #id in the address.
// Owns: class AppScreen (body.shell, both side panes, the drawer, Previous and Next, routing).
// Uses: js/progress-view.js for the "Your progress" view, js/study-timer.js for the timer.
// Registers app.pane for the Settings dialog. Dispatches a "view" event after each view change.
// Every rule it needs is scoped to .shell in css/app-screen.css, so the long page is unchanged.

class AppScreen {
  constructor(track, columns, top) {
    this.track = track;
    this.columns = columns;
    this.top = top;
    this.shown = null;
    document.body.classList.add('shell');
    this.main = $('main');
    this.side = $('.side');
    this.moduleBlock = $('main > .block:not([id])');
    this.sections = $$('main > .block[id]');
    top.id = 'overview';
    top.classList.remove('panel');
    this.main.prepend(top);

    this.progress = new ProgressView(track, this.moduleBlock);
    this.main.append(this.progress.section);
    this.progress.listen();

    // Views in reading order, for the left pane and for Previous and Next.
    this.views = [top, ...track.modules, ...this.sections, this.progress.section];
    this.buildLeftPane();
    this.buildOverview();
    this.buildRightPane();
    this.fitTitle();
    this.measure();
    addEventListener('resize', () => this.measure());
    this.buildPanes();
    this.buildFacts();

    // Previous and Next under every view.
    this.pager = document.createElement('nav');
    this.pager.className = 'pager';
    this.pager.setAttribute('aria-label', 'Previous and next');
    this.main.append(this.pager, ...[$('.panel.next'), $('.foot')].filter(Boolean));   // the center pane is the only one that reaches the end

    // A module stays open in this layout; its summary is a title, not a toggle.
    track.modules.forEach(module => $('summary', module).addEventListener('click', event => event.preventDefault()));
    track.showView = (id, focus) => this.showView(id, focus);
    this.route();

    this.timer = new StudyTimer(track, this);
    // The browser jumps to a #module after load, which would hide the view's top under the fold.
    history.scrollRestoration = 'manual';
    addEventListener('load', () => { this.measure(); requestAnimationFrame(() => { scrollTo(0, 0); this.main.scrollTop = 0; }); }, { once: true });
  }

  nameOf(view) { return view === this.top ? 'Overview' : view.matches('.module') ? $('.title', view).dataset.short : $('h2', view).textContent; }

  // Left pane: the tracks (shown in the drawer), every module under its phase, then the sections.
  buildLeftPane() {
    const list = document.createElement('ul');
    const item = (view, extra) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + view.id;
      a.append(...extra, Object.assign(document.createElement('span'), { textContent: this.nameOf(view) }));
      li.append(a);
      return li;
    };
    list.append(item(this.top, []), item(this.progress.section, []));
    $$('.phase', this.moduleBlock).forEach(phase => {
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
    list.append(more, ...this.sections.map(section => item(section, [])));
    $('ul', this.side).replaceWith(list);
    this.railLinks = $$('a', list);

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
  }

  // The overview lists the phases, each linking to its first module.
  buildOverview() {
    const phaseList = document.createElement('ol');
    phaseList.className = 'phase-list';
    phaseList.append(...$$('.phase', this.moduleBlock).map(phase => {
      const li = document.createElement('li');
      const a = Object.assign(document.createElement('a'), { href: '#' + $('.module', phase).id });
      a.append(Object.assign(document.createElement('b'), { textContent: $('h3', phase).textContent }),
        Object.assign(document.createElement('span'), { textContent: $('.phase-head .soft', phase).textContent }),
        Object.assign(document.createElement('small'), { textContent: $$('.module .title', phase).map(t => t.dataset.short).join(', ') }));
      li.append(a);
      return li;
    }));
    this.top.querySelector('.wrap').append(phaseList);

    // The start button now opens a view instead of scrolling down.
    const arrow = $('.start svg');
    arrow?.classList.replace('down', 'right');
    $('path', arrow)?.setAttribute('d', 'M4 10h12M11 5l5 5-5 5');
  }

  // Right pane: the strip, the tally, the weekly hours and the next step.
  buildRightPane() {
    const railCol = this.railCol = document.createElement('aside');
    railCol.className = 'rail-col';
    railCol.setAttribute('aria-label', 'Your progress');
    const rail = this.rail = document.createElement('div');
    rail.className = 'rail';   // a light tint, not a solid block: the planner is the one loud panel
    railCol.append(rail);
    const heading = Object.assign(document.createElement('h2'), { textContent: 'Your progress' });
    const pace = this.pace = Object.assign(document.createElement('input'), { type: 'range', min: 2, max: 20, step: 1, className: 'pace', id: 'rail-pace' });
    pace.value = memory.read('pace', 6);
    const paceRow = document.createElement('div');
    paceRow.className = 'pace-row';
    const paceLabel = Object.assign(document.createElement('label'), { htmlFor: 'rail-pace', textContent: 'Hours I have each week' });
    this.paceOut = document.createElement('output');
    paceRow.append(paceLabel, this.paceOut);
    this.finish = document.createElement('p');
    this.finish.className = 'finish';
    const strip = this.track.strip;
    [strip, paceRow, pace, this.finish].forEach(el => el.classList.add('tl'));
    rail.append(heading, timelineControls(), strip, $('.tally'), el('a', { href: '#your-progress', className: 'see-progress', textContent: 'See all your progress' }), paceRow, pace, this.finish, $('.start'));
    this.columns.append(railCol);
  }

  // The track name stays on one line (owner): it keeps its size and shrinks only when it would wrap.
  fitTitle() {
    const title = $('h1', this.top);
    const fit = () => {
      title.style.fontSize = '';
      const full = parseFloat(getComputedStyle(title).fontSize);
      const room = title.parentElement.clientWidth;   // the h1 is fit-content for the page change morph, so measure its column
      if (title.scrollWidth > room) title.style.fontSize = Math.max(20, full * room / title.scrollWidth) + 'px';
    };
    fit();
    addEventListener('resize', fit);
    document.fonts?.ready.then(fit);   // Mona Sans is wider than the fallback, so measure again once it loads
  }

  // The panes fill the screen under the header, so the header's real height sets theirs.
  measure() { document.documentElement.style.setProperty('--top-h', header.offsetHeight + 'px'); }

  // Both side panes fold away, so a reader can give the module the whole width. On wide screens
  // Settings hides or shows each pane and the choice is remembered (pathfinder.panes). Below the
  // breakpoint the left pane is a drawer, and the "Modules" button in the top bar opens it.
  buildPanes() {
    const side = this.side;
    const narrow = this.narrow = matchMedia('(max-width: 1099px)');
    const paneButton = (controls, extra) => {
      const button = Object.assign(document.createElement('button'), { type: 'button', className: 'button quiet pane-toggle' + extra });
      button.setAttribute('aria-controls', controls);
      $('.top .wrap').insertBefore(button, $('.top .wrap > a[href^="https"]'));
      return button;
    };
    side.id = 'side';
    this.railCol.id = 'progress';
    const menu = this.menu = paneButton('side', ' menu');
    const progressButton = this.progressButton = paneButton('progress', '');
    const panes = this.panes = memory.read('panes', {});
    menu.addEventListener('click', () => {
      if (narrow.matches) return this.drawer(!document.body.classList.contains('drawer'));
      panes.side = panes.side === false;
      memory.write('panes', panes);
      this.showPanes();
    });
    progressButton.addEventListener('click', () => {
      panes.rail = panes.rail === false;
      memory.write('panes', panes);
      this.showPanes();
    });
    narrow.addEventListener('change', () => { this.drawer(false); this.showPanes(); });
    this.showPanes();
    app.pane = { get: key => panes[key] !== false, set: (key, open) => { panes[key] = open; memory.write('panes', panes); this.showPanes(); } };
    addEventListener('keydown', event => { if (event.key === 'Escape' && document.body.classList.contains('drawer')) { this.drawer(false); menu.focus(); } });
    document.addEventListener('click', event => {
      if (document.body.classList.contains('drawer') && !side.contains(event.target) && event.target !== menu) this.drawer(false);
    });
  }

  showPanes() {
    const { narrow, panes, menu, progressButton } = this;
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

  drawer(open) {
    document.body.classList.toggle('drawer', open);
    if (this.narrow.matches) this.menu.setAttribute('aria-expanded', String(open));
    // the drawer is visibility: hidden until the class applies, so focus on the next frame
    if (open) requestAnimationFrame(() => $('li:not(.tracks) > a[aria-current]', this.side)?.focus());
  }

  // The finish date and the rings in the left pane follow the weekly hours and the ticks.
  buildFacts() {
    const hours = Number(this.track.plan.dataset.hours);
    const { pace, paceOut, finish } = this;
    const show = () => {
      const weeks = Number(pace.value);
      pace.style.setProperty('--fill', `${(weeks - 2) / 18 * 100}%`);
      paceOut.textContent = weeks;
      const date = finishDate(weeksFor(this.track.hoursLeft || hours, weeks));
      finish.replaceChildren('You’d be done by', Object.assign(document.createElement('b'), { textContent: date }));
      this.railLinks.forEach(link => {
        const module = document.getElementById(link.hash.slice(1));
        if (!module.matches('.module')) return;
        link.style.setProperty('--done', getComputedStyle(module).getPropertyValue('--done') || 0);
        link.classList.toggle('complete', module.classList.contains('complete'));
      });
    };
    pace.addEventListener('input', () => { memory.write('pace', Number(pace.value)); show(); this.track.showPlan(); });
    document.addEventListener('progress', show);
    show();
  }

  showView(id, focus) {
    const { views, top } = this;
    const target = document.getElementById(id);
    const view = views.find(v => v.id === id)
      ?? (target?.matches('.phase') ? $('.module', target) : null)
      ?? (target && views.find(v => v.contains(target)))
      ?? top;
    const from = views.indexOf(this.shown), to = views.indexOf(view);
    this.shown = view;
    // Motion says where you went: Next slides in from the right, Previous from the left.
    if (focus && from >= 0 && from !== to && document.startViewTransition && !quiet()) {
      document.documentElement.dataset.dir = to > from ? 'next' : 'prev';
      document.startViewTransition(() => this.applyView(view, focus)).finished.finally(() => delete document.documentElement.dataset.dir);
    } else this.applyView(view, focus);
    return true;
  }

  applyView(view, focus) {
    const { views, main, moduleBlock, side, pager } = this;
    views.forEach(v => v.classList.toggle('current', v === view));
    moduleBlock.classList.toggle('current', view.matches('.module'));
    $$('.phase', moduleBlock).forEach(phase => phase.classList.toggle('current', phase.contains(view)));
    if (view.matches('.module')) view.open = true;
    this.railLinks.forEach(link => link.toggleAttribute('aria-current', link.hash === '#' + view.id));
    $('li:not(.tracks) > a[aria-current]', side)?.scrollIntoView({ block: 'nearest' });

    const at = views.indexOf(view);
    const step = (v, label, cls) => {
      if (!v) return document.createElement('span');
      const a = Object.assign(document.createElement('a'), { href: '#' + v.id, className: 'button ' + cls });
      const small = Object.assign(document.createElement('small'), { textContent: label });
      if (label === 'Previous') small.prepend(icon('prev')); else small.append(icon('next'));
      a.append(small, this.nameOf(v));
      return a;
    };
    pager.replaceChildren(step(views[at - 1], 'Previous', 'back-step'), step(views[at + 1], 'Next', 'next-step'));

    this.drawer(false);
    main.scrollTop = 0;
    requestAnimationFrame(() => { main.scrollTop = 0; });   // after the browser's own jump to a #hash
    if (view.matches('.module')) reveal($('.inside', view));
    if (focus) (view.matches('.module') ? $('summary', view) : $('h1, h2', view))?.focus({ preventScroll: true });
    document.dispatchEvent(new Event('view'));
  }

  // Every same-page link becomes a view change, so links in the skill check and the pager work too.
  route() {
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || link.hash === '#main' || !document.getElementById(link.hash.slice(1))) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      this.showView(link.hash.slice(1), true);
    }, true);
    addEventListener('popstate', () => this.showView(location.hash.slice(1), false));
    $$('h1, h2', this.main).forEach(h => h.setAttribute('tabindex', '-1'));
    this.showView(location.hash.slice(1), false);
  }
}
