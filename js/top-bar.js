// The top bar: its hairline once the page moves, and stepping aside while you read.
// Owns: header, markScrolled(), autoHideBar(). Styles: css/top-bar.css.
// The Modules button and the gear are added by js/app-screen.js and js/settings-dialog.js.

const header = $('.top');
const markScrolled = () => header.classList.toggle('scrolled', scrollY > 4);

// Scrolling down to read moves the bar out of view; any scroll up, or the top of the page,
// brings it back. On track pages the center pane is what scrolls, and the panes take the
// bar's height while it is away. Keyboard focus in the bar or an open drawer always shows it.
function autoHideBar() {
  const scroller = document.body.classList.contains('shell') ? $('main') : null;
  const at = () => scroller ? scroller.scrollTop : scrollY;
  let last = at();
  const set = away => header.classList.toggle('away', away && !header.contains(document.activeElement) && !document.body.classList.contains('drawer'));
  (scroller ?? window).addEventListener('scroll', () => {
    const now = at();
    const delta = now - last;
    if (now < header.offsetHeight) set(false);
    else if (Math.abs(delta) > 8) set(delta > 0);   // a small jitter is not a change of direction
    else return;
    last = now;
  }, { passive: true });
  header.addEventListener('focusin', () => set(false));
  addEventListener('hashchange', () => set(false));
}
