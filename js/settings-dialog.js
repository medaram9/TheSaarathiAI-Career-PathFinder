// Settings dialog: one place for every default. Each control writes the same stored value its
// feature already uses, so a change here and a change on the page always agree. Rows show only
// where the feature exists: the homepage has no panes, plans or progress. Nothing leaves the browser.
// Owns: class SettingsDialog and the gear button in the top bar. Styles: css/settings.css.
// Add a row here when you add a default; it reaches the feature through app.* or a saved key.

class SettingsDialog {
  constructor() {
    this.refresh = [];   // each control re-reads its live value when the dialog opens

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
    this.refresh.push(() => { pace.value = $('.pace:not(.settings .pace)')?.value ?? memory.read('pace', 6); showPace(); });

    // The start date is saved only on a press, with the browser's time zone.
    const start = el('div', { className: 'setting-start' });
    const showStart = () => {
      if (timeline.consent === 'yes' && timeline.start) {
        const date = new Date(timeline.start + 'T00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        start.replaceChildren(el('span', { textContent: date }),
          el('button', { type: 'button', className: 'button quiet', textContent: 'Forget', onclick: () => { delete timeline.start; delete timeline.zone; this.setTimeline({ consent: 'no' }); showStart(); } }));
      } else {
        start.replaceChildren(el('button', { type: 'button', className: 'button secondary', textContent: 'Save today',
          onclick: () => { this.setTimeline({ consent: 'yes', start: new Date().toLocaleDateString('en-CA'), zone }); showStart(); } }));
      }
    };
    this.refresh.push(showStart);

    const { row, toggle, choice, section } = this;
    const close = el('button', { type: 'button', className: 'button quiet settings-close', title: 'Close settings' }, icon('close'), el('span', { className: 'sr', textContent: 'Close settings' }));
    const dialog = el('dialog', { className: 'settings' },
      el('div', { className: 'settings-head' }, icon('gear'), el('h2', { id: 'settings-title', textContent: 'Settings' }), close),
      el('div', { className: 'settings-body' },
        section('Layout',
          app.pane && Object.assign(row('paneLeft', 'Modules pane', null, toggle('Show the modules pane', () => app.pane.get('side'), on => app.pane.set('side', on))), { className: 'setting wide-only' }),
          app.pane && row('paneRight', 'Progress pane', null, toggle('Show the progress pane', () => app.pane.get('rail'), on => app.pane.set('rail', on)))),
        section('Timeline',
          row('clock', 'Show hours', 'Hours on modules, phases, tracks and courses.', toggle('Show hours', () => showHours(), on => { settings.hours = on || undefined; saveSettings(); })),
          row('calendar', 'Show my timeline', null, toggle('Show my timeline', () => timeline.on === true, on => this.setTimeline({ on }))),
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
    open.addEventListener('click', () => { this.refresh.forEach(run => run()); dialog.showModal(); });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });   // a press on the backdrop
    dialog.addEventListener('close', () => open.focus());
  }

  // Timeline: the same stored value as the "Show my timeline" button, which re-renders on the event.
  setTimeline(changes) { Object.assign(timeline, changes); memory.write('timeline', timeline); showTimeline(); document.dispatchEvent(new Event('timeline')); }

  // One row shape: icon, label with an optional hint, the control on the right.
  row = (iconName, label, hint, control) =>
    el('div', { className: 'setting' }, icon(iconName), el('div', { className: 'setting-text' }, el('span', { textContent: label }), hint && el('small', { textContent: hint })), control);

  // An on and off switch, from a checkbox.
  toggle = (label, get, set) => {
    const input = el('input', { type: 'checkbox' });
    input.setAttribute('role', 'switch');
    input.setAttribute('aria-label', label);
    input.addEventListener('change', () => set(input.checked));
    this.refresh.push(() => { input.checked = get(); });
    return el('label', { className: 'switcher' }, input);
  };

  // A segmented choice, from radios.
  choice = (name, label, options, get, set) => {
    const box = el('div', { className: 'seg', role: 'radiogroup' });
    box.setAttribute('aria-label', label);
    const inputs = options.map(([value, text]) => {
      const input = el('input', { type: 'radio', name: 'setting-' + name, value });
      input.addEventListener('change', () => set(value));
      box.append(el('label', {}, input, el('span', { textContent: text })));
      return input;
    });
    this.refresh.push(() => inputs.forEach(input => { input.checked = input.value === get(); }));
    return box;
  };

  // A titled group; it is left out when none of its rows exist on this page.
  section = (title, ...rows) => rows.some(Boolean) ? el('section', { className: 'settings-' + title.split(' ').pop().toLowerCase() }, el('h3', { textContent: title }), ...rows) : null;
}
