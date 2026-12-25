"use strict";

(() => {
  const tour = $("#tour"),
    pin = $(".pin"),
    visual = $(".visual"),
    pages = $$(".copy > div"),
    buttons = $$(".chapters button"),
    recap = $(".recap"),
    clock = $(".clock-face");
  const motion = matchMedia("(min-height:640px) and (prefers-reduced-motion:no-preference)");
  const stops = [0, 0.5, 1];
  const edges = [0, 0.25, 0.75, 1];
  const clamp = (value) => Math.min(1, Math.max(0, value));

  // The live menu bar timer and the three recorded moments have independent clocks.
  const ticks = document.createDocumentFragment();
  for (let i = 0; i < 100; i++) {
    const mark = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    const major = i % 5 === 0;
    for (const [key, value] of Object.entries({
      x: 298.2, y: 4, width: 3.6, height: major ? 40 : 20, rx: 1.8,
      fill: major ? "#aaaab0" : "#dedee0",
      transform: "rotate(" + i * 3.6 + " 300 300)",
    })) mark.setAttribute(key, value);
    ticks.append(mark);
  }
  clock.append(ticks);
  tick();

  let chapter = -1;
  function selectChapter(i) {
    if (i === chapter) return;
    chapter = i;
    for (const [n, button] of buttons.entries()) {
      button.setAttribute("aria-pressed", n === i);
      pages[n].setAttribute("aria-hidden", n !== i);
    }
    visual.classList.toggle("away", i > 0);
    visual.classList.toggle("summary", i === 2);
    recap.inert = i !== 2;
  }

  // Only the progress line follows the scroll position pixel for pixel. A wheel
  // notch can change chapters, but can't throw the contents across the window.
  let start = 0, range = 0, frame = 0, lastProgress = -1;
  let destination = null;
  const fills = $$(".chapters .fill");
  function paint() {
    frame = 0;
    if (!range) return;
    const y = scrollY;
    if (destination !== null && Math.abs(y - destination) > 1) return;
    destination = null;
    const p = clamp((y - start) / range);
    if (lastProgress === p) return;
    lastProgress = p;
    // A small deadband keeps trackpad noise from toggling the same boundary.
    const first = edges[1] + (chapter === 0 ? 0.015 : -0.015);
    const second = edges[2] + (chapter === 2 ? -0.015 : 0.015);
    selectChapter(p < first ? 0 : p < second ? 1 : 2);
    progressLine(p);
  }
  function progressLine(p) {
    for (let i = 0; i < fills.length; i++) {
      const fraction = clamp((p - edges[i]) / (edges[i + 1] - edges[i]));
      const scale = i < chapter ? 1 : i > chapter ? 0 : 0.15 + 0.85 * fraction;
      const transform = "scaleX(" + scale.toFixed(4) + ")";
      if (fills[i].style.transform !== transform) fills[i].style.transform = transform;
    }
  }
  function queue() {
    if (!frame && range) frame = requestAnimationFrame(paint);
  }
  function cancelJump() {
    if (destination === null) return;
    destination = null;
    lastProgress = -1;
    queue();
  }

  // Read geometry after layout changes only. No wheel interception or custom inertia.
  function measure() {
    start = scrollY + tour.getBoundingClientRect().top;
    range = Math.max(0, tour.offsetHeight - pin.offsetHeight);
    lastProgress = -1;
    queue();
  }
  function setMode() {
    cancelJump();
    const pinned = tour.classList.contains("pinned");
    const oldTop = tour.getBoundingClientRect().top;
    const oldEnd = oldTop + tour.offsetHeight;
    const wasInside = oldTop <= 0 && oldEnd >= pin.offsetHeight - 1;
    tour.classList.toggle("pinned", motion.matches);
    measure();
    // Keep the visible section when the user toggles Reduce Motion.
    if (pinned !== motion.matches && chapter >= 0) {
      if (oldEnd <= 0) {
        scrollBy({ top: tour.getBoundingClientRect().bottom - oldEnd, behavior: "instant" });
      } else if (wasInside) {
        scrollTo({ top: start + stops[chapter] * range, behavior: "instant" });
      }
    }
    if (!range) fills.forEach((fill) => fill.style.removeProperty("transform"));
    if (chapter < 0) selectChapter(0);
  }
  buttons.forEach((button, i) => {
    button.addEventListener("click", () => {
      selectChapter(i);
      if (!range) return;
      // While pinned, move the invisible scroll position and animate the scene
      // directly. A jump from chapter 3 to 1 never plays chapter 2 on the way.
      const inside = scrollY >= start - 1 && scrollY <= start + range + 1;
      const top = start + stops[i] * range;
      destination = inside ? null : top;
      progressLine(stops[i]);
      scrollTo({ top, behavior: inside ? "instant" : "smooth" });
      queue();
    });
  });
  motion.addEventListener("change", setMode);
  addEventListener("scroll", queue, { passive: true });
  for (const type of ["wheel", "touchstart", "keydown", "scrollend"])
    addEventListener(type, cancelJump, { passive: true });
  addEventListener("pageshow", measure);
  const observer = new ResizeObserver(measure);
  for (const node of [$(".hero"), tour, pin]) observer.observe(node);
  setMode();
})();
