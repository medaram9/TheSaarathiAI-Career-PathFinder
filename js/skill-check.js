// Skill check: rate each skill New, Some or Solid, and the advice box lists where to start.
// Owns: class SkillCheck. Saves the ratings in the Track's "levels".
// A Solid rating counts the module as known, so it also updates the tally (Track.showProgress).

class SkillCheck {
  constructor(track, level) {
    this.track = track;
    this.level = level;
    this.advice = $('.advice');
    this.empty = this.advice.innerHTML;
    $$('input', level).forEach(input => {
      input.checked = track.saved.levels[input.name] === input.value;
      input.addEventListener('change', () => {
        track.saved.levels[input.name] = input.value;
        track.save();
        this.showAdvice();
        track.showProgress();   // a Solid rating changes what to continue with and the hours left
      });
    });
    this.showAdvice();
  }

  showAdvice() {
    const groups = [['new', 'Start here'], ['some', 'Then brush up'], ['solid', 'You can skip']];
    const parts = groups.flatMap(([value, heading]) => {
      const ids = [...new Set($$(`input[value="${value}"]:checked`, this.level).map(input => input.closest('fieldset').dataset.module))];
      if (!ids.length) return [];
      const title = document.createElement('h3');
      title.textContent = heading;
      const list = document.createElement('ul');
      list.append(...ids.map(id => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = '#' + id;
        link.textContent = $(`#${id} .title`).textContent;
        item.append(link);
        return item;
      }));
      return [title, list];
    });
    if (parts.length) this.advice.replaceChildren(...parts);
    else this.advice.innerHTML = this.empty;
  }
}
