(() => {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project");
  const project = PROJECTS.find((item) => item.slug === slug);
  const root = document.querySelector("#project-content");
  const name = SITE_CONFIG.name || "YOUR NAME";
  ["#brand-name", "#footer-name", "#copyright-name"].forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = name;
  });
  document.querySelector("#current-year").textContent = new Date().getFullYear();

  if (!project) {
    document.title = "Project not found | Electronics Lab";
    root.innerHTML = `<a class="back-link" href="index.html#projects">← BACK TO PROJECTS</a><section class="not-found"><span class="eyebrow">404 / PROJECT NOT FOUND</span><h1>This project could not be found.</h1><p>It may have been renamed or removed from the project list.</p><a class="button button-primary" href="index.html#projects">View all projects ↗</a></section>`;
    return;
  }

  document.title = `${project.title} | ${name}`;
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const list = (items) => (items || []).map((item) => `<li>${safe(item)}</li>`).join("");
  const specs = (project.specifications || []).map((item) => `<div class="spec-row"><span>${safe(item.label)}</span><strong>${safe(item.value)}</strong></div>`).join("");
  const resources = (project.resources || []).map((item) => `<a class="resource-link" href="${safe(item.path)}" download><span class="resource-type">${safe(item.type || "FILE")}</span><span>${safe(item.label)}</span><span class="resource-arrow">↓</span></a>`).join("");
  const gallery = (project.images?.gallery || []).map((src, index) => `<figure class="gallery-image"><img src="${safe(src)}" alt="${safe(project.title)} gallery image ${index + 1}" loading="lazy"><figcaption>IMAGE ${String(index + 1).padStart(2, "0")}</figcaption></figure>`).join("");

  root.innerHTML = `
    <a class="back-link" href="index.html#projects">← BACK TO PROJECTS</a>
    <section class="detail-hero">
      <div class="detail-title-block"><div class="eyebrow">${safe(project.category)} <span class="eyebrow-line"></span> ${safe(project.year)}</div><h1>${safe(project.title)}<span>.</span></h1><p>${safe(project.summary)}</p><div class="detail-badges"><span>${safe(project.status)}</span><span>PROJECT / ${safe(project.slug.toUpperCase())}</span></div></div>
      <div class="detail-cover"><img src="${safe(project.cover)}" alt="${safe(project.title)} project cover"></div>
    </section>
    <div class="detail-layout">
      <div class="detail-main-column">
        <section class="detail-block"><div class="detail-block-heading"><span>01</span><h2>Project overview</h2></div><p class="detail-prose">${safe(project.overview)}</p></section>
        <section class="detail-block"><div class="detail-block-heading"><span>02</span><h2>Key highlights</h2></div><ul class="highlight-list">${list(project.highlights)}</ul></section>
        <section class="detail-block"><div class="detail-block-heading"><span>03</span><h2>Circuit diagram</h2></div><p class="detail-note">Replace this sample image with your actual schematic export (PNG, JPG or SVG). You can also add a PDF download in the resources section.</p><a class="diagram-frame" href="${safe(project.images?.schematic || "assets/schematic-placeholder.svg")}" target="_blank" rel="noopener"><img src="${safe(project.images?.schematic || "assets/schematic-placeholder.svg")}" alt="${safe(project.title)} circuit diagram"></a></section>
        <section class="detail-block"><div class="detail-block-heading"><span>04</span><h2>PCB design</h2></div><p class="detail-note">Add a top view, bottom view or 3D render of your PCB. Keep editable project files and Gerbers in the downloadable resources.</p><a class="diagram-frame" href="${safe(project.images?.pcb || "assets/pcb-placeholder.svg")}" target="_blank" rel="noopener"><img src="${safe(project.images?.pcb || "assets/pcb-placeholder.svg")}" alt="${safe(project.title)} PCB design"></a></section>
        <section class="detail-block"><div class="detail-block-heading"><span>05</span><h2>Project gallery</h2></div><div class="gallery-grid">${gallery || "<p class='detail-note'>Add photographs of the prototype, assembly, testing and final result in the project gallery.</p>"}</div></section>
      </div>
      <aside class="detail-sidebar">
        <div class="sidebar-card"><span class="sidebar-kicker">HARDWARE & TOOLS</span><h3>Components used</h3><ul class="component-list">${list(project.components)}</ul></div>
        <div class="sidebar-card"><span class="sidebar-kicker">TECHNICAL DATA</span><h3>Specifications</h3><div class="spec-list">${specs}</div></div>
        <div class="sidebar-card"><span class="sidebar-kicker">DOWNLOADS</span><h3>Project files</h3><div class="resource-list">${resources || "<p class='no-resources'>No files have been added yet. Add source code, schematic PDFs, PCB project files, Gerbers or a report in <code>js/projects.js</code>.</p>"}</div></div>
        <div class="sidebar-note"><span>ENGINEERING NOTE</span><p>Document actual measurements, test conditions and limitations. Distinguish simulated results from hardware measurements.</p></div>
      </aside>
    </div>
    <div class="detail-end"><a class="text-link" href="index.html#projects">← Explore more projects</a><span>END OF PROJECT DOCUMENTATION</span></div>
  `;

  const menuToggle = document.querySelector("#menu-toggle");
  if (menuToggle) menuToggle.addEventListener("click", () => {
    const nav = document.querySelector(".nav-links");
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("nav-open", !expanded);
  });
})();
