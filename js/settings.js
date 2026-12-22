// Settings that apply at once: the classes on <html> that each saved default turns on or off.
// Owns: settings, applySettings(), saveSettings(), showHours(), markHours().
// Does not own the dialog that changes them: that is js/settings-dialog.js.
//
// pathfinder.settings: { motion: "off", text: "large" | "larger", notes: false, steps: false, hours: true, timer: true }.
// A missing key means the default.

const settings = memory.read('settings', {});

function applySettings() {
  const root = document.documentElement;
  root.classList.toggle('motion-off', settings.motion === 'off');
  root.style.fontSize = { large: '112.5%', larger: '125%' }[settings.text] ?? '';
  root.classList.toggle('hide-notes', settings.notes === false);
  root.classList.toggle('hide-steps', settings.steps === false);
  root.classList.toggle('hours-off', settings.hours !== true);
  root.classList.toggle('timer-on', settings.timer === true);   // hour numbers show only when asked for (owner, 2026-12-21)
}

// A change re-measures the layout (text size) and tells features that read a setting.
const saveSettings = () => { memory.write('settings', settings); applySettings(); dispatchEvent(new Event('resize')); document.dispatchEvent(new Event('settings')); };
const showHours = () => settings.hours === true;

// Hour numbers that share a line with other words get their own span, so css/settings.css can hide
// just the number: "203 hours in 16 modules." and "youtube.com, 2.5 hours". Labels that are only
// hours (.hours, phase totals, card totals) are hidden whole there.
function markHours() {
  const wrap = (node, pattern) => {
    const text = node.firstChild;
    const match = text?.nodeType === 3 && text.textContent.match(pattern);
    if (!match) return;
    const rest = text.splitText(match.index);
    rest.splitText(match[0].length);
    rest.replaceWith(el('span', { className: 'hrs', textContent: rest.textContent }));
  };
  $$('.plan').forEach(plan => wrap(plan, /^\d+(\.\d+)? hours? in /));
  $$('.resources small').forEach(small => wrap(small, /, [\d.]+ (hours?|minutes?)$/));
}
