/**
 * Light / dark theme switch.
 *
 * The starting theme is set before paint by the inline script in <head>.
 * Pressing the corner button swaps it inside a View Transition: the old page stays
 * as a snapshot and the new one is revealed by a circle that grows from the button
 * until it covers the furthest corner of the screen (the "wave").
 * Without View Transition support, or with reduced motion, the switch is instant.
 */
(() => {
  const { $, calm, saved } = Site;
  const root = document.documentElement;
  const button = $("#theme-toggle");
  if (!button) return;

  const WAVE_MS = 750;
  const EASE = "cubic-bezier(.16,1,.3,1)"; // same ease-out as --ease in the CSS

  const isDark = () => root.dataset.theme === "dark";
  const label = () => UI[root.lang] ?? UI.es;

  /** Keep the button's pressed state and spoken label in step with the theme and language. */
  function updateButton() {
    button.setAttribute("aria-pressed", String(isDark()));
    button.setAttribute("aria-label", isDark() ? label().themeToLight : label().themeToDark);
  }

  function apply(theme) {
    if (theme === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    updateButton();
  }

  /** Switch theme with the wave starting at the centre of the button. */
  function toggle() {
    const next = isDark() ? "light" : "dark";
    saved.set("theme", next);

    if (calm || !document.startViewTransition) {
      apply(next);
      return;
    }

    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    // radius that reaches the screen corner furthest from the button
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => apply(next));
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: WAVE_MS, easing: EASE, pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  button.addEventListener("click", toggle);
  addEventListener("langchange", updateButton);

  // follow the system setting live, as long as the visitor has not chosen a theme here
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!saved.get("theme")) apply(e.matches ? "dark" : "light");
  });

  updateButton();
})();
