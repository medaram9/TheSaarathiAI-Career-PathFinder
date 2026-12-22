// Optional timeline: dates, the hours slider and the strip appear only when the learner asks.
// Owns: timeline (pathfinder.timeline), zone, showTimeline(), timelineControls().
// Off by default. The first time it is turned on, it asks before saving today as a start date,
// with the browser's time zone. Nothing leaves the browser.
// A change anywhere dispatches a "timeline" event on document, so every copy of the controls,
// the progress view and the Settings dialog stay in step.

const timeline = memory.read('timeline', {});
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'your time zone';
const showTimeline = () => document.documentElement.classList.toggle('timeline-on', timeline.on === true);

// The "Show my timeline" button, the start date question and the saved start date.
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
