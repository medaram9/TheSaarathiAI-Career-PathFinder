// Study timer, shown in the right pane when turned on in Settings. Time goes to the module that
// is open (or the next one to learn) and to the day it started, in the Track's "time" record:
// { modules: {id: seconds}, days: {date: seconds}, run: {start, module} | null }.
// It keeps running in other tabs, because the courses open there.
// Owns: class StudyTimer. Registers app.timer for the Settings dialog. Needs the AppScreen,
// because it follows the view that is shown.

class StudyTimer {
  constructor(track, screen) {
    this.track = track;
    this.screen = screen;
    this.time = track.saved.time;
    this.clock = el('output', { className: 'timer-clock' });
    this.on = el('small', { className: 'timer-module' });
    this.button = el('button', { type: 'button', className: 'button secondary timer-button' });
    this.box = el('div', { className: 'timer' }, el('div', {}, this.clock, this.on), this.button);
    this.box.setAttribute('role', 'group');
    this.box.setAttribute('aria-label', 'Study timer');
    screen.rail.insertBefore(this.box, $('.see-progress', screen.rail));
    this.ticking = 0;

    this.button.addEventListener('click', () => {
      if (this.time.run) this.bank(); else this.start();
      track.save();
      this.show();
      screen.progress.render();
    });
    // Opening another module while the timer runs moves the clock to it.
    document.addEventListener('view', () => {
      const run = this.time.run, shown = screen.shown;
      if (run && shown.matches('.module') && run.module !== shown.id) { this.bank(); this.start(); track.save(); }
      this.show();
    });
    app.timer = { stop: () => { if (this.time.run) { this.bank(); track.save(); this.show(); screen.progress.render(); } } };
    this.show();
  }

  studyModule() {
    const { shown } = this.screen, { modules } = this.track;
    return (shown?.matches('.module') ? shown : modules.find(module => !this.track.known(module)) ?? modules[0]).id;
  }

  start() { this.time.run = { start: Date.now(), module: this.studyModule() }; }

  bank() {   // move the running stretch into the totals
    const time = this.time, run = time.run;
    if (!run) return;
    const secs = Math.min((Date.now() - run.start) / 1000, 4 * 3600);   // shortcut: a timer left on overnight counts 4 hours at most
    time.modules[run.module] = (time.modules[run.module] ?? 0) + secs;
    const day = dayKey(new Date(run.start));
    time.days[day] = (time.days[day] ?? 0) + secs;
    time.run = null;
  }

  show() {
    const clockText = secs => { const t = Math.floor(secs); const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, sec = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(sec).padStart(2, '0'); };
    const run = this.time.run;
    const id = run?.module ?? this.studyModule();
    this.clock.textContent = clockText((this.time.modules[id] ?? 0) + (run ? (Date.now() - run.start) / 1000 : 0));
    this.on.textContent = 'on ' + $('.title', document.getElementById(id)).dataset.short;
    this.button.replaceChildren(icon(run ? 'pause' : 'play'), run ? 'Pause' : 'Start');
    this.box.classList.toggle('running', Boolean(run));
    clearInterval(this.ticking);
    if (run) this.ticking = setInterval(() => this.show(), 1000);
  }
}
