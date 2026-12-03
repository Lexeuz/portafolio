/**
 * Shared helpers. Loaded first; every other script reads them from `window.Site`.
 */
window.Site = (() => {
  /** First element matching a selector. */
  const $ = (selector, root = document) => root.querySelector(selector);

  /** All elements matching a selector, as an array. */
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /**
   * True when motion should be skipped: the visitor asked for reduced motion,
   * or the page runs under browser automation, so automated screenshots show the settled page.
   */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.webdriver === true;

  const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  /** Escape text before it goes into an HTML template string. */
  const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ENTITIES[c]);

  /** In a group of toggle buttons, mark `active` as pressed and the rest as not. */
  const press = (buttons, active) => buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === active)));

  /** Markup for an icon from the sprite in index.html. */
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;

  /**
   * localStorage / sessionStorage that never throw (strict privacy modes block them).
   * Without storage the page still works; it just forgets language and progress.
   */
  const store = (area) => ({
    get(key) {
      try {
        return window[area].getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        window[area].setItem(key, value);
      } catch {
        /* storage unavailable */
      }
    },
  });

  return { $, $$, calm, esc, press, icon, saved: store("localStorage"), session: store("sessionStorage") };
})();
