// Core: DOM helpers, saved data and the feature registry. Every other file in js/ uses these.
// Owns: $, $$, el, quiet(), app, memory. Does not own any feature.
// The pages work without the script. js/README.md lists every file and the load order.

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(Boolean)); return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const quiet = () => calm.matches || document.documentElement.classList.contains('motion-off');
// Features register here so the Settings dialog can reach them.
const app = {};
document.documentElement.classList.add('js');   // css/base.css hides script-only controls without this

// Everything saved lives in localStorage under "pathfinder.<key>". A value of the wrong type
// reads as the fallback, so an old or hand-edited value cannot break a page.
const memory = {
  read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem('pathfinder.' + key)) ?? fallback;
      return typeof value === typeof fallback && Array.isArray(value) === Array.isArray(fallback) ? value : fallback;
    }
    catch { return fallback; }
  },
  write(key, value) {
    try { localStorage.setItem('pathfinder.' + key, JSON.stringify(value)); }
    catch { /* Private window or full storage. The page still works. */ }
  },
};
