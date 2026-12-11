/* Electronics Portfolio motion controller — vanilla JavaScript, no dependencies. */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;
  if (!body) return;

  body.classList.add("motion-ready");
  if (reducedMotion) return; // CSS makes all content immediately visible.

  // Thin reading-progress indicator.
  const progress = document.createElement("div");
  progress.id = "portfolio-scroll-progress";
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", "Page reading progress");
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", "100");
  progress.setAttribute("aria-valuenow", "0");
  body.prepend(progress);

  let progressQueued = false;
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
    progress.style.transform = `scaleX(${percent / 100})`;
    progress.setAttribute("aria-valuenow", String(Math.round(percent)));
    progressQueued = false;
  };
  const queueProgress = () => {
    if (progressQueued) return;
    progressQueued = true;
    window.requestAnimationFrame(updateProgress);
  };
  window.addEventListener("scroll", queueProgress, { passive: true });
  window.addEventListener("resize", queueProgress, { passive: true });
  updateProgress();

  // Reveal page sections as they enter the viewport. No content is hidden unless
  // this script runs, and the fallback below shows everything on older browsers.
  const revealSelectors = [
    ".topbar", ".hero-visual", ".focus-strip", ".section-heading", ".project-tools",
    ".project-card", ".section-footnote", ".about-visual", ".about-copy > *",
    ".contact-panel", ".footer", ".detail-hero", ".detail-block", ".sidebar-card",
    ".sidebar-note", ".detail-end", ".gallery-image"
  ];

  let revealObserver = null;
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("motion-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -38px 0px" });
  }

  const observed = new WeakSet();
  function prepareReveal(element, index = 0) {
    if (!element || observed.has(element)) return;
    observed.add(element);

    element.classList.add("motion-reveal");
    if (element.matches(".about-visual, .hero-visual")) element.classList.add("motion-from-left");
    if (element.matches(".about-copy")) element.classList.add("motion-from-right");

    if (element.matches(".project-card")) {
      const cards = Array.from(element.parentElement?.children || []);
      const cardIndex = Math.max(0, cards.indexOf(element));
      element.style.setProperty("--motion-delay", `${Math.min(cardIndex, 5) * 75}ms`);
    } else if (element.matches(".gallery-image")) {
      const images = Array.from(element.parentElement?.children || []);
      const imageIndex = Math.max(0, images.indexOf(element));
      element.style.setProperty("--motion-delay", `${Math.min(imageIndex, 7) * 45}ms`);
    } else {
      element.style.setProperty("--motion-delay", `${Math.min(index, 2) * 45}ms`);
    }

    if (revealObserver) revealObserver.observe(element);
    else element.classList.add("motion-visible");
  }

  function scan(root = document) {
    let index = 0;
    revealSelectors.forEach((selector) => {
      root.querySelectorAll(selector).forEach((element) => prepareReveal(element, index++));
    });
  }
  scan();

  // The homepage re-renders project cards when the user filters/searches.
  // Observe newly-created cards too, so the animation continues to work.
  const projectGrid = document.querySelector("#project-grid");
  if (projectGrid && "MutationObserver" in window) {
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(".project-card")) prepareReveal(node);
          node.querySelectorAll?.(".project-card").forEach((card) => prepareReveal(card));
        });
      });
    });
    mutations.observe(projectGrid, { childList: true });
  }

  // Make external-link and image hover animations feel less abrupt when assets load.
  document.querySelectorAll(".detail-cover img, .diagram-frame img, .gallery-image img, .project-image-wrap img")
    .forEach((image) => {
      if (image.complete) image.classList.add("motion-image-ready");
      else image.addEventListener("load", () => image.classList.add("motion-image-ready"), { once: true });
    });
})();
