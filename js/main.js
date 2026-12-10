(() => {
  const $ = (selector) => document.querySelector(selector);
  const name = SITE_CONFIG.name || "YOUR NAME";
  ["#brand-name", "#footer-name", "#copyright-name"].forEach((selector) => {
    const element = $(selector);
    if (element) element.textContent = name;
  });
  if ($("#hero-intro")) $("#hero-intro").textContent = SITE_CONFIG.intro;
  if ($("#about-text")) $("#about-text").textContent = SITE_CONFIG.about;
  if ($("#skills-design")) $("#skills-design").textContent = SITE_CONFIG.designSkills;
  if ($("#skills-hardware")) $("#skills-hardware").textContent = SITE_CONFIG.hardwareSkills;
  if ($("#about-github")) $("#about-github").href = SITE_CONFIG.github;
  if ($("#contact-email")) $("#contact-email").href = `mailto:${SITE_CONFIG.email}`;
  if ($("#current-year")) $("#current-year").textContent = new Date().getFullYear();

  const grid = $("#project-grid");
  const filterList = $("#filter-list");
  const searchInput = $("#project-search");
  const emptyState = $("#empty-state");
  if (!grid || !filterList || !searchInput) return;

  const categories = ["All", ...new Set(PROJECTS.map((project) => project.category))];
  let activeCategory = "All";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = `filter-button${category === activeCategory ? " selected" : ""}`;
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      filterList.querySelectorAll("button").forEach((item) => {
        const selected = item.textContent === activeCategory;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderProjects();
    });
    filterList.appendChild(button);
  });

  function renderProjects() {
    const query = searchInput.value.trim().toLowerCase();
    const visible = PROJECTS.filter((project) => {
      const categoryMatch = activeCategory === "All" || project.category === activeCategory;
      const searchable = `${project.title} ${project.category} ${project.summary} ${(project.highlights || []).join(" ")}`.toLowerCase();
      return categoryMatch && searchable.includes(query);
    });
    grid.innerHTML = "";
    visible.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.style.setProperty("--card-index", index);
      const link = document.createElement("a");
      link.className = "project-card-link";
      link.href = `project.html?project=${encodeURIComponent(project.slug)}`;
      link.setAttribute("aria-label", `Open ${project.title} project details`);
      const imageWrap = document.createElement("div");
      imageWrap.className = "project-image-wrap";
      const image = document.createElement("img");
      image.src = project.cover;
      image.alt = `${project.title} project cover image`;
      image.loading = "lazy";
      imageWrap.appendChild(image);
      const imageMeta = document.createElement("span");
      imageMeta.className = "image-corner-label";
      imageMeta.textContent = `PROJECT / ${String(index + 1).padStart(2, "0")}`;
      imageWrap.appendChild(imageMeta);
      const body = document.createElement("div");
      body.className = "project-card-body";
      const meta = document.createElement("div");
      meta.className = "card-meta";
      meta.innerHTML = `<span>${escapeHTML(project.category)}</span><span>${escapeHTML(project.year)}</span>`;
      const title = document.createElement("h3");
      title.textContent = project.title;
      const description = document.createElement("p");
      description.textContent = project.summary;
      const bottom = document.createElement("div");
      bottom.className = "card-bottom";
      const status = document.createElement("span");
      status.className = "project-status";
      status.textContent = project.status;
      const arrow = document.createElement("span");
      arrow.className = "card-arrow";
      arrow.textContent = "↗";
      bottom.append(status, arrow);
      body.append(meta, title, description, bottom);
      link.append(imageWrap, body);
      card.appendChild(link);
      grid.appendChild(card);
    });
    emptyState.hidden = visible.length !== 0;
    $("#project-count").textContent = String(PROJECTS.length).padStart(2, "0");
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  }

  searchInput.addEventListener("input", renderProjects);
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput.focus();
    }
    if (event.key === "Escape") searchInput.blur();
  });
  const menuToggle = $("#menu-toggle");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const nav = document.querySelector(".nav-links");
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("nav-open", !expanded);
    });
  }
  renderProjects();
})();
