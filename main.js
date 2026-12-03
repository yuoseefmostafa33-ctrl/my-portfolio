// Youseef Mustafa — Portfolio
// Scroll reveal + active nav highlighting. No libraries.

// Reveal elements when they enter the viewport (staggered)
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

// Small stagger between siblings that share a parent
document.querySelectorAll(".reveal").forEach((el) => {
  const siblings = Array.from(
    el.parentElement.querySelectorAll(":scope > .reveal"),
  );
  const index = siblings.indexOf(el);
  el.style.transitionDelay = `${Math.max(index, 0) * 0.1}s`;
  revealObserver.observe(el);
});

// Highlight the nav link of the section currently in view
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`,
          );
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" },
);

sections.forEach((section) => navObserver.observe(section));
