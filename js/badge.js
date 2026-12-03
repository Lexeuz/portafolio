/**
 * The access badge on its lanyard.
 * It drops in after the intro, swings like a pendulum, can be dragged sideways,
 * and flips on tap, click or Enter/Space. With reduced motion it only flips.
 */
(() => {
  const { $, calm } = Site;
  const rig = $("#rig");
  const badge = $("#badge");
  const zone = $("#lanyard");
  if (!rig || !badge) return;

  // pendulum tuning
  const STIFFNESS = 26; // pull back to vertical
  const DAMPING = 2.2; // how fast the swing dies out
  const MAX_ANGLE = 0.9; // radians the badge can be dragged to
  const DRAG_START = 6; // pixels before a press counts as a drag
  // drop-in spring: damping ratio ≈ 0.8, so it lands with a small bounce (≈ 2 %) instead of overshooting into the title
  const DROP_STIFFNESS = 90;
  const DROP_DAMPING = 15;

  const state = {
    angle: 0,
    speed: 0,
    drop: calm ? 0 : -520 /* starts above the screen */,
    dropSpeed: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
  };
  let frame = 0;
  let last = 0;

  const render = () => {
    rig.style.transform = `translateY(${state.drop}px) rotate(${state.angle}rad)`;
  };
  const settled = () =>
    !state.dragging && Math.abs(state.angle) < 5e-4 && Math.abs(state.speed) < 5e-4 && state.drop === 0;

  /** One physics step: swing back toward vertical, and finish the drop-in spring. */
  function step(now) {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    if (!state.dragging) {
      state.speed += (-STIFFNESS * Math.sin(state.angle) - DAMPING * state.speed) * dt;
      state.angle += state.speed * dt;
    }
    if (state.drop !== 0) {
      state.dropSpeed += (-DROP_STIFFNESS * state.drop - DROP_DAMPING * state.dropSpeed) * dt;
      state.drop += state.dropSpeed * dt;
      if (Math.abs(state.drop) < 0.3 && Math.abs(state.dropSpeed) < 0.3) state.drop = 0;
    }
    render();
    frame = settled() ? 0 : requestAnimationFrame(step);
  }

  /** Start the loop if it is not already running. */
  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  }

  function flip() {
    const back = badge.getAttribute("aria-pressed") !== "true";
    badge.setAttribute("aria-pressed", String(back));
    if (!calm) {
      state.speed += back ? 0.35 : -0.35;
      wake();
    }
  }

  // drop in once the intro has finished
  if (!calm) {
    render();
    const start = () =>
      setTimeout(() => {
        state.speed = 0.9;
        wake();
      }, 120);
    if (document.documentElement.classList.contains("intro-done")) start();
    else addEventListener("introdone", start, { once: true });
  }

  badge.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    Object.assign(state, { dragging: true, moved: false, startX: e.clientX, startY: e.clientY });
    badge.setPointerCapture(e.pointerId);
  });

  badge.addEventListener("pointermove", (e) => {
    if (!state.dragging) return;
    if (Math.hypot(e.clientX - state.startX, e.clientY - state.startY) > DRAG_START) state.moved = true;
    if (!state.moved || calm) return;
    const pivot = zone.getBoundingClientRect();
    const target = Math.atan2(pivot.left + pivot.width / 2 - e.clientX, e.clientY - pivot.top);
    const previous = state.angle;
    state.angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, target));
    state.speed = (state.angle - previous) * 40;
    wake();
  });

  badge.addEventListener("pointerup", () => {
    if (!state.dragging) return;
    state.dragging = false;
    if (state.moved) wake();
    else flip();
  });
  badge.addEventListener("pointercancel", () => {
    state.dragging = false;
    wake();
  });
  // keyboard activation fires a click with detail 0; pointer taps are handled above
  badge.addEventListener("click", (e) => {
    if (e.detail === 0) flip();
  });

  // a light nudge when a mouse brushes past the badge
  if (!calm && matchMedia("(hover: hover)").matches) {
    let lastX = null;
    zone.addEventListener("pointermove", (e) => {
      if (state.dragging) return;
      if (lastX !== null && Math.abs(e.clientX - lastX) > 2) {
        state.speed += (e.clientX - lastX) * 0.0016;
        wake();
      }
      lastX = e.clientX;
    });
    zone.addEventListener("pointerleave", () => {
      lastX = null;
    });
  }
})();
