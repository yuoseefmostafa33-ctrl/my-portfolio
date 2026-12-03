// Extra life: progress bar, gold spotlight, card tilt, count-up. No libraries.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const bar = document.querySelector(".progress");
addEventListener(
  "scroll",
  () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight)})`;
  },
  { passive: true },
);
const spot = document.querySelector(".spot");
if (!reduce)
  addEventListener("pointermove", (e) => {
    spot.style.background = `radial-gradient(500px circle at ${e.clientX}px ${e.clientY}px, rgba(201,168,76,.10), transparent 60%)`;
  });
if (!reduce)
  document.querySelectorAll(".project-card, .photo-frame").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
    });
    c.addEventListener("pointerleave", () => (c.style.transform = ""));
  });
document.querySelectorAll(".stat-number").forEach((el) => {
  const m = el.textContent.match(/^(\d+)(.*)$/);
  if (!m || reduce) return;
  const end = +m[1],
    pad = m[1].length;
  let t0;
  const step = (t) => {
    t0 ??= t;
    const k = Math.min((t - t0) / 1400, 1);
    el.textContent = String(Math.round(end * k)).padStart(pad, "0") + m[2];
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});
