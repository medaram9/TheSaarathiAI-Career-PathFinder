// Side navigation for the long track page: marks the section you are reading as you scroll.
// Owns: sideNav(). Runs only when the app screen did not build (no body.shell); the app screen
// replaces this list with its own left pane.

function sideNav() {
  const links = document.body.classList.contains('shell') ? [] : $$('.side li a');
  const bar = $('.side .bar');
  if (!links.length) return;
  const targets = links.map(link => $(link.hash));
  const showPlace = () => {
    const line = innerHeight * .35;
    let index = targets.findLastIndex(target => target.getBoundingClientRect().top < line);
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) index = links.length - 1;
    index = Math.max(index, 0);
    if (links[index].hasAttribute('aria-current')) return;
    links.forEach((link, i) => link.toggleAttribute('aria-current', i === index));
    links[index].setAttribute('aria-current', 'true');
    bar.style.transform = `translateY(${links[index].offsetTop}px)`;
    const row = links[index].closest('ul');
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: links[index].offsetLeft - 20, behavior: quiet() ? 'auto' : 'smooth' });
  };
  let waiting = false;
  addEventListener('scroll', () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; showPlace(); });
  }, { passive: true });
  showPlace();
}
