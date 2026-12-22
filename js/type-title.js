// Title that types itself. When a track page opens, its title types in, timed the way an animator
// times a reveal: one caret beat before the first letter (the anticipation), an uneven human rhythm
// with a short pause at each space, then a held pose of two blinks before the caret fades and the
// lines under the title rise in. The whole title holds its space from the start, so nothing shifts
// and the fit-to-one-line measure is right. Screen readers get the title whole. It plays only when
// a page opens, never on a view change, and never when motion is off.
// Owns: typeTitle(). Styles: css/title.css.

function typeTitle() {
  const title = $('.track-top h1');
  const text = title && [...title.childNodes].find(node => node.nodeType === 3 && node.textContent.trim());
  if (!text || quiet()) return;
  title.setAttribute('aria-label', title.textContent.trim());
  title.style.viewTransitionName = 'none';   // the card-to-title morph would carry an empty title
  const letters = [...text.textContent.trim()].map(ch => el('span', { className: 'ch', textContent: ch }));
  const caret = el('span', { className: 'caret blink' });
  const typed = el('span', { className: 'typing' }, caret, ...letters);
  typed.setAttribute('aria-hidden', 'true');
  text.replaceWith(typed);
  const root = document.documentElement;
  root.classList.add('title-typing');

  let at = 0;
  const finish = () => {
    caret.classList.add('blink');
    root.classList.remove('title-typing');   // the lines under the title rise in
    setTimeout(() => caret.classList.add('gone'), 1000);
  };
  const next = () => {
    if (at === letters.length) return finish();
    caret.classList.remove('blink');
    letters[at].classList.add('on');
    letters[at].after(caret);
    const space = letters[at++].textContent === ' ';
    setTimeout(next, space ? 150 : 36 + Math.random() * 38);
  };
  setTimeout(next, 450);
}
