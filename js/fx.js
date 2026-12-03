/**
 * Motion that is not tied to a component:
 *  - the opening mark (once per visit, skippable with a click or any key)
 *  - the desk objects arriving one by one the first time the desk scrolls into view
 * Both are skipped when Site.calm is true.
 */
(() => {
  const { $, $$, calm, session } = Site;
  const INTRO_MS = 1700; // how long the opening mark stays
  const FADE_MS = 700; // matches the .6s opacity transition on .intro, plus a margin

  /* ---------- opening mark ---------- */
  const intro = $("#intro");

  /** Tell the rest of the page (the badge) that the intro is out of the way. */
  function introDone() {
    document.documentElement.classList.add("intro-done");
    dispatchEvent(new Event("introdone"));
  }

  if (!intro || calm || session.get("introSeen")) {
    intro?.remove();
    introDone();
  } else {
    session.set("introSeen", "1");
    let finished = false;
    const finish = () => {
      if (finished) return; // click and keydown can both fire
      finished = true;
      clearTimeout(timer);
      intro.classList.add("done");
      setTimeout(() => intro.remove(), FADE_MS);
      introDone();
    };
    const timer = setTimeout(finish, INTRO_MS);
    intro.addEventListener("click", finish, { once: true });
    addEventListener("keydown", finish, { once: true });
  }

  /* ---------- desk arrival ---------- */
  const desk = $("#desk");
  if (!desk || calm) return;

  const STAGGER = 70; // ms between objects
  const objects = $$(".hot", desk);
  desk.classList.add("pre");

  const watcher = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      objects.forEach((obj, i) => {
        obj.style.transitionDelay = `${i * STAGGER}ms`;
      });
      requestAnimationFrame(() => requestAnimationFrame(() => desk.classList.remove("pre")));
      // clear the delays afterwards so hover feedback is instant
      setTimeout(
        () =>
          objects.forEach((obj) => {
            obj.style.transitionDelay = "";
          }),
        objects.length * STAGGER + 700,
      );
    },
    { threshold: 0.25 },
  );
  watcher.observe(desk);
})();
