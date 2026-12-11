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
  const yearElement = document.querySelector("#current-year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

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
  const gallery = (project.images?.gallery || []).map((image, index) => {
    const src = typeof image === "string" ? image : image.src;
    const caption = typeof image === "string" ? `PROJECT IMAGE ${String(index + 1).padStart(2, "0")}` : (image.caption || `PROJECT IMAGE ${String(index + 1).padStart(2, "0")}`);
    return `<figure class="gallery-image"><a href="${safe(src)}" target="_blank" rel="noopener"><img src="${safe(src)}" alt="${safe(project.title)} — ${safe(caption)}" loading="lazy"></a><figcaption>${safe(caption)}</figcaption></figure>`;
  }).join("");
  const formulas = (items) => (items || []).map((item) => `<div class="formula-row"><span>${safe(item.label)}</span><code>${safe(item.expression)}</code></div>`).join("");
  const technicalSections = (project.sections || []).map((section, index) => {
    const paragraphs = (section.paragraphs || []).map((paragraph) => `<p class="detail-prose">${safe(paragraph)}</p>`).join("");
    const bulletList = section.bullets?.length ? `<ul class="highlight-list technical-bullets">${list(section.bullets)}</ul>` : "";
    const formulaList = section.formulas?.length ? `<div class="formula-list">${formulas(section.formulas)}</div>` : "";
    return `<section class="detail-block technical-section"><div class="detail-block-heading"><span>${String(index + 6).padStart(2, "0")}</span><h2>${safe(section.title)}</h2></div>${paragraphs}${formulaList}${bulletList}</section>`;
  }).join("");

  const schematic = project.images?.schematic || "assets/schematic-placeholder.svg";
  const pcb = project.images?.pcb || "assets/pcb-placeholder.svg";
  const schematicCaption = project.images?.schematicCaption || "Open the image in a new tab to inspect it at full size.";
  const pcbCaption = project.images?.pcbCaption || "Open the image in a new tab to inspect it at full size.";

  root.innerHTML = `
    <a class="back-link" href="index.html#projects">← BACK TO PROJECTS</a>
    <section class="detail-hero">
      <div class="detail-title-block"><div class="eyebrow">${safe(project.category)} <span class="eyebrow-line"></span> ${safe(project.year)}</div><h1>${safe(project.title)}<span>.</span></h1><p>${safe(project.summary)}</p><div class="detail-badges"><span>${safe(project.status)}</span><span>PROJECT / ${safe(project.slug.toUpperCase())}</span></div></div>
      <div class="detail-cover"><img src="${safe(project.cover)}" alt="${safe(project.title)} cover illustration"></div>
    </section>
    <div class="detail-layout">
      <div class="detail-main-column">
        <section class="detail-block"><div class="detail-block-heading"><span>01</span><h2>Project overview</h2></div><p class="detail-prose">${safe(project.overview)}</p></section>
        <section class="detail-block"><div class="detail-block-heading"><span>02</span><h2>Key highlights</h2></div><ul class="highlight-list">${list(project.highlights)}</ul></section>
        <section class="detail-block"><div class="detail-block-heading"><span>03</span><h2>Circuit schematic</h2></div><p class="detail-note">${safe(schematicCaption)}</p><a class="diagram-frame" href="${safe(schematic)}" target="_blank" rel="noopener"><img src="${safe(schematic)}" alt="${safe(project.title)} circuit schematic"></a></section>
        <section class="detail-block"><div class="detail-block-heading"><span>04</span><h2>PCB design</h2></div><p class="detail-note">${safe(pcbCaption)}</p><a class="diagram-frame" href="${safe(pcb)}" target="_blank" rel="noopener"><img src="${safe(pcb)}" alt="${safe(project.title)} PCB design"></a></section>
        <section class="detail-block"><div class="detail-block-heading"><span>05</span><h2>Project gallery</h2></div><div class="gallery-grid">${gallery || "<p class='detail-note'>No project photographs have been added yet. Add transformer, prototype, assembly and test-setup photographs to the gallery folder.</p>"}</div></section>
        ${technicalSections}
      </div>
      <aside class="detail-sidebar">
        <div class="sidebar-card"><span class="sidebar-kicker">HARDWARE & TOOLS</span><h3>Components used</h3><ul class="component-list">${list(project.components)}</ul></div>
        <div class="sidebar-card"><span class="sidebar-kicker">TECHNICAL DATA</span><h3>Specifications</h3><div class="spec-list">${specs}</div></div>
        <div class="sidebar-card"><span class="sidebar-kicker">DOWNLOADS</span><h3>Project files</h3><div class="resource-list">${resources || "<p class='no-resources'>Project files will appear here when the schematic PDF, editable CAD files, firmware, BOM, calculations and Gerbers are added to the project resources list.</p>"}</div></div>
        <div class="sidebar-note"><span>ENGINEERING NOTE</span><p>Separate design targets, simulation results and measured hardware results. Include test conditions and instrument details for every measurement.</p></div>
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
