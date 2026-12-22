// Optional project plans: off until the learner turns them on, because everyone goes at their own
// pace. When on, each project shows how many weeks it takes at their weekly hours, and an optional
// finish date. Owns: class ProjectPlans. Saves the Track's "plan" = { on, dates }.
// Registers app.plan for the Settings dialog.

class ProjectPlans {
  constructor(track, projects) {
    this.track = track;
    const saved = track.saved;
    if (typeof saved.plan !== 'object' || saved.plan === null) saved.plan = {};
    saved.plan.dates ??= {};
    this.toggle = Object.assign(document.createElement('button'), { type: 'button', className: 'button secondary plan-toggle tl', textContent: 'Plan my projects' });
    $('#projects > p')?.after(this.toggle);
    this.rows = projects.map((project, i) => {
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
        track.save();
        this.show();
      });
      return { project, row, weeks, date, status };
    });
    this.toggle.addEventListener('click', () => { saved.plan.on = saved.plan.on !== true; track.save(); this.show(); });
    app.plan = { get: () => saved.plan.on === true, set: on => { saved.plan.on = on; track.save(); this.show(); } };
    document.addEventListener('input', event => { if (event.target.matches('.pace')) this.show(); });
    this.show();
  }

  show() {
    const plural = n => `${n} ${n === 1 ? 'week' : 'weeks'}`;
    const on = this.track.saved.plan.on === true;
    this.toggle.setAttribute('aria-pressed', String(on));
    this.toggle.textContent = on ? 'Hide my project plan' : 'Plan my projects';
    const pace = memory.read('pace', 6);
    this.rows.forEach(({ project, row, weeks, date, status }) => {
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
}
