// "Your progress" view, linked second in the left pane: each phase as a bar of the hours already
// known, the modules rated Solid and, with the timeline on, one cell per week from the start date
// to the projected finish. Then the time studied, from the study timer.
// Owns: class ProgressView. Reads the same ticks and ratings as the tally; saves nothing itself
// except creating the Track's empty "time" record.

class ProgressView {
  constructor(track, moduleBlock) {
    this.track = track;
    this.moduleBlock = moduleBlock;
    this.section = el('section', { className: 'block progress-view', id: 'your-progress' });
    track.saved.time ??= { modules: {}, days: {} };   // seconds studied, by module id and by date
  }

  // Called once the section is in the page, so the events can re-render it.
  listen() {
    this.render();
    ['progress', 'timeline'].forEach(type => document.addEventListener(type, () => this.render()));
    document.addEventListener('input', event => { if (event.target.matches('.pace')) this.render(); });
  }

  render() {
    const { track, moduleBlock } = this;
    const { modules, boxes } = track;
    const roundH = h => Math.round(h * 10) / 10;
    const pace = memory.read('pace', 6);
    const total = modules.reduce((sum, module) => sum + track.hoursOf(module), 0);
    const ticked = boxes.filter(box => box.checked).length;
    const bars = el('ul', { className: 'phase-bars' }, ...$$('.phase', moduleBlock).map(phase => {
      const inPhase = $$('.module', phase);
      const all = inPhase.reduce((sum, module) => sum + track.hoursOf(module), 0);
      const done = inPhase.filter(module => track.known(module)).reduce((sum, module) => sum + track.hoursOf(module), 0);
      const skills = $$('.check:not(.step) input', phase);
      return el('li', {}, el('b', { textContent: $('h3', phase).textContent }),
        el('span', { className: 'bar' }, el('i', { style: `width: ${all ? done / all * 100 : 0}%` })),
        el('small', { textContent: (showHours() ? `${roundH(done)} of ${roundH(all)} hours, ` : '') + `${skills.filter(box => box.checked).length} of ${skills.length} skills` }));
    }));
    const rated = modules.filter(module => !module.classList.contains('complete') && track.known(module)).map(module => $('.title', module).dataset.short);

    this.section.replaceChildren(el('div', { className: 'wrap' },
      el('h2', { textContent: 'Your progress', tabIndex: -1 }),
      el('p', { className: 'lead', textContent: (showHours() ? `${roundH(total - track.hoursLeft)} of ${roundH(total)} hours done. ` : '') + `${ticked} of ${boxes.length} skills ticked.` }),
      bars,
      rated.length ? el('p', { className: 'soft', textContent: `Rated Solid in the skill check, so counted as known: ${rated.join(', ')}.` }) : null,
      this.weeks(pace),
      this.studyTime()));
  }

  // Weeks: the ones behind you, this one, and the ones the hours left need at your pace.
  weeks(pace) {
    const hoursLeft = this.track.hoursLeft;
    if (timeline.on && timeline.consent === 'yes' && timeline.start) {
      const begun = new Date(timeline.start + 'T00:00');
      const now = Math.floor((Date.now() - begun) / (7 * 864e5)) + 1;
      const left = weeksFor(hoursLeft, pace);
      const last = Math.max(now, now - 1 + left);
      const since = begun.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      return el('div', { className: 'weeks-box' },
        el('h3', { textContent: 'Your weeks' }),
        el('p', { textContent: hoursLeft ? `Week ${now} since ${since}. At ${pace} hours a week, you finish around ${finishDate(left)}.` : `Week ${now} since ${since}. Every module is done or known.` }),
        last <= 156 ? el('ol', { className: 'weeks', ariaLabel: `${now} weeks behind you, ${last - now} to go` },
          ...Array.from({ length: last }, (_, i) => el('li', { className: i + 1 < now ? 'past' : i + 1 === now ? 'now' : '', title: `Week ${i + 1}` }))) : null,
        el('p', { className: 'small soft', textContent: 'Filled: weeks behind you. Outlined: this week. Empty: weeks still to go.' }));
    }
    return el('div', { className: 'weeks-box' },
      el('h3', { textContent: 'Your weeks' }),
      el('p', { className: 'soft', textContent: 'Turn on your timeline and save a start date in Settings to see each week here.' }),
      el('button', { type: 'button', className: 'button secondary', textContent: 'Open settings', onclick: () => $('.settings-open')?.click() }));
  }

  // The last 7 days as bars. Shown while the timer is on, or once any time is saved.
  studyTime() {
    const days = this.track.saved.time.days;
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
}
