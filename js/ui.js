// Small shared parts that several features use: the module reveal, info buttons, resource kinds,
// finish dates and the label that follows the pointer along a strip.
// Owns: reveal(), infoButton(), explain(), kindOf(), weeksFor(), dayKey(), spent(), finishDate(), StripTip.
// Does not own any page part: each feature file decides where these go.

// When a module opens, its parts arrive in reading order: what it is, terms, skills, resources.
// Once per open, at most 8 steps of 40 ms. Reduced motion skips it.
function reveal(box) {
  if (!box || quiet()) return;
  [...box.children].forEach((el, i) => el.style.setProperty('--i', Math.min(i, 8)));
  box.classList.remove('reveal');
  void box.offsetWidth;   // restart the animation on a second open
  box.classList.add('reveal');
}

// An info button holds one sentence about what a block is for. Its popover lives in <body>,
// so the heading it explains keeps its own text.
let infoCount = 0;
function infoButton(label, sentence) {
  const id = 'info-' + ++infoCount;
  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'info' });
  button.setAttribute('aria-label', label);
  button.setAttribute('popovertarget', id);
  button.append(icon('info'));
  const pop = Object.assign(document.createElement('div'), { id, className: 'info-pop', textContent: sentence });
  pop.setAttribute('popover', '');
  pop.setAttribute('role', 'note');
  document.body.append(pop);
  // Place it under its button. A native popover opens in the middle of the screen otherwise.
  pop.addEventListener('beforetoggle', event => {
    if (event.newState !== 'open') return;
    const box = button.getBoundingClientRect();
    pop.style.left = Math.max(16, Math.min(box.left - 12, innerWidth - 316)) + 'px';
    pop.style.top = box.bottom + 8 + 'px';
  });
  return button;
}

// Put an info button after a heading, not inside it, so the heading's name stays the heading.
function explain(heading, label, sentence) {
  if (!heading || heading.nextElementSibling?.matches('.info')) return;
  heading.classList.add('has-info');
  heading.after(infoButton(label, sentence));
}

// What kind of resource a link is, from its address.
function kindOf(url) {
  if (/youtube\.com|youtu\.be/.test(url)) return ['video', 'Video'];
  if (/skills\.github|killercoda|play-with-docker|labex|overthewire|sqlzoo|subnettingpractice|cloudskillsboost|skills\.google|clouddocs\.f5|developer\.cisco/.test(url)) return ['lab', 'Hands-on lab'];
  if (/github\.com/.test(url)) return ['code', 'Code repository'];
  if (/coursera|skillbuilder|academy\.|deeplearning\.ai|netacad|learn\.microsoft|freecodecamp\.org|skilljar|kaggle\.com\/learn|madewithml/.test(url)) return ['course', 'Course'];
  return ['doc', 'Reading'];
}

// --- Dates -----------------------------------------------------------------

const weeksFor = (hours, pace) => Math.ceil(hours / pace);
const dayKey = date => date.toLocaleDateString('en-CA');   // 2026-12-22, the key for a day of study time
const spent = secs => { const m = Math.floor(secs / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };

function finishDate(weeks) {
  const date = new Date();
  date.setDate(date.getDate() + weeks * 7);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// --- Label that follows the pointer along a strip --------------------------
// One per strip. onPick, if given, runs when a piece is clicked.

class StripTip {
  constructor(strip, onPick) {
    this.strip = strip;
    this.current = null;
    this.tip = document.createElement('div');
    this.tip.className = 'tip';
    this.tip.setAttribute('aria-hidden', 'true');
    document.body.append(this.tip);

    strip.addEventListener('pointermove', event => {
      const piece = event.target.closest('i:not([data-gone])');
      if (piece) this.show(piece);
    });
    strip.addEventListener('pointerdown', event => {
      const piece = event.target.closest('i:not([data-gone])');
      if (piece) this.show(piece);
    });
    strip.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') this.hide(); });
    document.addEventListener('pointerdown', event => { if (!strip.contains(event.target)) this.hide(); });
    if (onPick) strip.addEventListener('click', event => {
      const piece = event.target.closest('i');
      if (piece) { this.hide(); onPick(piece); }
    });
  }

  show(piece) {
    const tip = this.tip;
    if (piece === this.current) return;
    this.current?.classList.remove('on');
    const arriving = !this.current;
    this.current = piece;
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

  hide() {
    this.current?.classList.remove('on');
    this.current = null;
    this.tip.classList.remove('show');
  }
}
