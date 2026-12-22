// Homepage planner: track tabs, the time strip, the hours slider and the finish date, plus the
// progress line on each track card. Owns: class Planner. Reads the JSON in <script id="tracks-data">.
// Saves pathfinder.pace and pathfinder.track. Does not run on track pages.

class Planner {
  constructor(planner) {
    this.planner = planner;
    this.tracks = JSON.parse($('#tracks-data').textContent);
    this.strip = $('.strip', planner);
    this.marker = $('.marker', planner);
    this.slider = $('.pace', planner);
    this.open = $('.open-track', planner);
    $$('.answer > div:first-child, .result .date, .result .weeks, .result > div > p:first-child', planner).forEach(el => el.classList.add('tl'));
    $('.answer', planner).before(timelineControls());
    this.shownHours = $('.total', planner);
    this.tip = new StripTip(this.strip);
    this.track = this.tracks[0];
    this.counting = 0;

    $('.tabs', planner).addEventListener('change', event => {
      this.showTrack(event.target.value);
      memory.write('track', event.target.value);
      // Keep the chosen tab in view on a phone, without moving the page.
      const row = event.currentTarget, label = event.target.parentElement;
      row.scrollTo({ left: label.offsetLeft - (row.clientWidth - label.offsetWidth) / 2, behavior: quiet() ? 'auto' : 'smooth' });
    });
    this.slider.addEventListener('input', () => { memory.write('pace', Number(this.slider.value)); this.showPace(); });
    addEventListener('resize', () => this.moveMarker());
    document.fonts?.ready.then(() => this.moveMarker());

    this.slider.value = memory.read('pace', 6);
    const savedTab = $(`.tabs input[value="${memory.read('track', '')}"]`, planner);
    if (savedTab) savedTab.checked = true;
    this.showTrack($('.tabs :checked', planner).value);

    // Coming back with the Back button should show fresh progress.
    this.showCardProgress();
    addEventListener('pageshow', () => this.showCardProgress());
  }

  moveMarker() {
    const label = $('.tabs :checked', this.planner).parentElement;
    this.marker.style.width = label.offsetWidth + 'px';
    this.marker.style.transform = `translateX(${label.offsetLeft}px)`;
  }

  countTo(target) {
    const shown = this.shownHours;
    cancelAnimationFrame(this.counting);
    const from = Number(shown.textContent);
    if (quiet() || from === target) { shown.textContent = target; return; }
    const start = performance.now();
    const step = now => {
      const time = Math.min((now - start) / 420, 1);
      shown.textContent = Math.round(from + (target - from) * (1 - (1 - time) ** 3));
      if (time < 1) this.counting = requestAnimationFrame(step);
    };
    this.counting = requestAnimationFrame(step);
  }

  showPace() {
    const { planner, slider } = this;
    const pace = Number(slider.value);
    const weeks = weeksFor(this.track.hours, pace);
    slider.style.setProperty('--fill', (pace - slider.min) / (slider.max - slider.min) * 100 + '%');
    $('output', planner).textContent = pace;
    $('.date', planner).textContent = finishDate(weeks);
    $('.weeks', planner).textContent = weeks === 1 ? '1 week' : weeks + ' weeks';
  }

  showTrack(key) {
    const planner = this.planner;
    const track = this.track = this.tracks.find(item => item.key === key);
    planner.className = 'planner panel ' + key;
    this.tip.hide();

    [...this.strip.children].forEach((piece, index) => {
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
      item.append(swatch, el('span', {}, phase.name, el('span', { className: 'hrs', textContent: `, ${phase.hours} h` })));   // one span, so the row gap stays out of the comma
      return item;
    }));

    this.open.href = track.file;
    $('span', this.open).textContent = 'Open ' + track.name;
    this.countTo(track.hours);
    this.moveMarker();
    this.showPace();
  }

  showCardProgress() {
    $$('.card').forEach(card => {
      const count = Object.keys(memory.read(card.dataset.track, {}).ticks ?? {}).length;
      const note = $('.note', card);
      note.dataset.rest ??= note.textContent;
      note.textContent = count ? `${count} of ${card.dataset.skills} skills ticked` : note.dataset.rest;
    });
  }
}
