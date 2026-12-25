"use strict";

// A single native scroll range scrubs all three scenes, including on the way back.
(() => {
  const tour = $("#tour"),
    pin = $(".pin"),
    visual = $(".visual");
  const pages = $$(".copy > div"),
    buttons = $$(".chapters button");
  const clock = $(".clock-face"),
    dial = $(".dial");
  const scrubbing = matchMedia("(min-height:640px) and (prefers-reduced-motion:no-preference)");
  const arrival = [0, 0.415, 0.995];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  function smooth(value, a, b) {
    const u = clamp((value - a) / (b - a));
    return u * u * (3 - 2 * u);
  }
  function ticks(svg, count, radius, width) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const mark = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      const hero = svg === clock;
      const length = hero ? (i % 5 === 0 ? 40 : 20) : 40;
      const color = hero ? (i % 5 === 0 ? "#aaaab0" : "#dedee0") : i >= 20 && i < 33 ? "#aaa" : "#141414";
      for (const [key, value] of Object.entries({
        x: radius - width / 2,
        y: 4,
        width,
        height: length,
        rx: width / 2,
        fill: color,
        transform: "rotate(" + (i * 360) / count + " " + radius + " " + radius + ")",
      }))
        mark.setAttribute(key, value);
      fragment.append(mark);
    }
    svg.append(fragment);
  }
  ticks(clock, 100, 300, 3.6);
  ticks(dial, 60, 200, 6);
  tick();
  const segments = Array.from(dial.children);
  let chapter = -1,
    lastProgress = -1,
    queued = false;
  function scene(p) {
    if (p === lastProgress) return;
    lastProgress = p;
    const swap = smooth(p, 0.14, 0.33),
      zoom = smooth(p, 0.5, 0.72);
    const nextChapter = swap < 0.5 ? 0 : zoom < 0.5 ? 1 : 2;
    if (nextChapter !== chapter) {
      chapter = nextChapter;
      buttons.forEach((button, i) => {
        button.setAttribute("aria-pressed", i === chapter);
        pages[i].setAttribute("aria-hidden", i !== chapter);
      });
    }
    // Keep the same video frame in view as its browser shrinks into the dial.
    const hour = smooth(p, 0.64, 0.98) * 60;
    const replay = swap - smooth(zoom, 0.3, 1) + smooth(hour, 15, 25) - smooth(hour, 28, 38);
    const interval = hour < 20 ? "10:00 – 10:20" : hour < 33 ? "10:20 – 10:33" : "10:33 – 11:00";
    const timeRange = $(".recap-time");
    if (timeRange.textContent !== interval) timeRange.textContent = interval;
    const bounds = [0, 0.235, 0.61, 0.98];
    buttons.forEach((button, i) => {
      const fill = clamp((p - bounds[i]) / (bounds[i + 1] - bounds[i]));
      button.style.setProperty("--fill", i === chapter ? 0.12 + 0.88 * fill : fill);
    });
    const set = (key, v) => visual.style.setProperty("--" + key, v);
    set("slide", -100 * replay + "%");
    set("played", 21 + clamp(p / 0.52) * 64 - 46 * swap + "%");
    set("window-scale", 1 + 0.075 * Math.sin(Math.min(p, 0.5) * 2 * Math.PI) - 0.43 * zoom);
    set("window-opacity", 1 - smooth(zoom, 0.04, 0.58));
    set("crop", 9 * zoom + "%");
    set("offset", -6 + 3 * zoom + "cqw");
    set("reveal", smooth(zoom, 0.43, 0.94));
    set("dial-scale", 0.84 + 0.16 * zoom);
    set("angle", -18 * (1 - zoom) + "deg");
    set("label", smooth(zoom, 0.79, 0.99));
    visual.classList.toggle("away", swap >= 0.5);
    visual.classList.toggle("replay-break", replay >= 0.5);
    for (const [i, mark] of segments.entries()) {
      const opacity = (0.135 + 0.865 * smooth(hour, i - 1, i + 1)).toFixed(3);
      if (mark.style.opacity !== opacity) mark.style.opacity = opacity;
    }
    const elapsed =
      swap < 0.5 ? (p > 0.11 ? "19:59" : "19:58") : "00:0" + Math.min(9, Math.floor((p - 0.23) * 24));
    const time = $(".badge time");
    if (time.textContent !== elapsed) time.textContent = elapsed;
  }

  const hero = $(".hero"),
    above = $(".stage");
  const reveals = $$(".feature-grid figure,.control .wrap,.closing");
  function update() {
    queued = false;
    if (!scrubbing.matches) return;
    const vh = pin.offsetHeight,
      box = tour.getBoundingClientRect();
    const progress = clamp(-box.top / (box.height - vh));
    const outgoing = smooth(-hero.getBoundingClientRect().top, 0, hero.offsetHeight);
    const entries = reveals.map((el) =>
      smooth(innerHeight - el.getBoundingClientRect().top, 0, innerHeight * 0.56),
    );
    above.style.setProperty("--zoom", 1 + 0.13 * outgoing);
    above.style.setProperty("--turn", 18 * outgoing + "deg");
    above.style.setProperty("--lift", -36 * outgoing + "px");
    visual.style.setProperty("--arrival", 0.78 + 0.22 * smooth(box.top, vh, 0));
    scene(progress);
    reveals.forEach((el, i) => {
      el.style.setProperty("--rise", 36 * (1 - entries[i]) + "px");
      el.style.setProperty("--appear", 0.945 + 0.055 * entries[i]);
    });
  }
  function schedule() {
    if (queued || !scrubbing.matches) return;
    queued = true;
    requestAnimationFrame(update);
  }
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => {
      if (!scrubbing.matches) return scene(arrival[i]);
      const range = tour.offsetHeight - pin.offsetHeight;
      window.scrollTo({
        top: scrollY + tour.getBoundingClientRect().top + arrival[i] * range,
        behavior: "smooth",
      });
    }),
  );
  scrubbing.addEventListener("change", () => {
    if (!scrubbing.matches) scene(arrival[chapter]);
    else schedule();
  });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  new ResizeObserver(schedule).observe(hero);
  scene(0);
  schedule();
})();
