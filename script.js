(() => {
  const data = window.PORTFOLIO;
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const safeUrl = value => { try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) ? url.href : ""; } catch { return ""; } };

  function bindProjectDepth() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".project-card").forEach(card => {
      if (card.dataset.depthBound) return;
      card.dataset.depthBound = "true";
      card.addEventListener("pointermove", event => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        card.style.setProperty("--card-rx", (-y * 3.5) + "deg");
        card.style.setProperty("--card-ry", (x * 4) + "deg");
      });
      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--card-rx");
        card.style.removeProperty("--card-ry");
      });
    });
  }
  function setupHeroDepth() {
    const stage = $("#heroStage");
    if (!stage || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stage.addEventListener("pointermove", event => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      stage.style.setProperty("--tilt-x", (-y * 10) + "deg");
      stage.style.setProperty("--tilt-y", (x * 13) + "deg");
    });
    stage.addEventListener("pointerleave", () => {
      stage.style.setProperty("--tilt-x", "0deg");
      stage.style.setProperty("--tilt-y", "0deg");
    });
  }

  function renderSkills() {
    $("#skillGroups").innerHTML = data.skills.map(group => `<div class="skill-group"><span>${esc(group.name)}</span><div>${group.items.map(item => `<span class="skill-pill">${esc(item)}</span>`).join("")}</div></div>`).join("");
  }
  function renderProjects(filter = "All") {
    const projects = data.projects.filter(project => filter === "All" || project.category.toLowerCase().includes(filter.toLowerCase()) || project.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase())));
    $("#projectGrid").innerHTML = projects.map(project => `<article class="project-card reveal" data-project="${esc(project.number)}"><div class="project-art ${esc(project.tone)}"><div class="project-art-top"><span>${esc(project.category.toUpperCase())}</span><span>${esc(project.year)}</span></div><div class="project-icon">${esc(project.icon)}</div><div class="project-art-bottom"><span>PROJECT ${esc(project.number)}</span><span>↗</span></div><button class="card-hit" aria-label="View ${esc(project.title)} details"></button></div><div class="project-info"><div><span class="project-kicker">${esc(project.number)} <i>·</i> ${esc(project.year)}</span><h3>${esc(project.title)}</h3></div><p>${esc(project.description)}</p><div class="tag-row">${project.tags.map(tag => `<span>${esc(tag)}</span>`).join("")}</div></div></article>`).join("");
    document.querySelectorAll(".project-card").forEach(card => card.addEventListener("click", () => openProject(card.dataset.project)));
    observeReveals();
    bindProjectDepth();
  }
  function renderFilters() {
    const filters = ["All", ...new Set(data.projects.map(project => project.category.split(" · ")[0]))];
    $("#projectFilters").innerHTML = filters.map((filter, index) => `<button class="filter-chip ${index === 0 ? "active" : ""}" type="button" data-filter="${esc(filter)}">${esc(filter)}<span>${String(data.projects.filter(project => filter === "All" || project.category.toLowerCase().includes(filter.toLowerCase()) || project.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase()))).length).padStart(2, "0")}</span></button>`).join("");
    $("#projectFilters").addEventListener("click", event => { const button = event.target.closest("[data-filter]"); if (!button) return; document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button)); renderProjects(button.dataset.filter); });
  }
  function renderEducation() {
    $("#educationList").innerHTML = data.education.map((item, index) => `<div class="education-item"><span class="edu-index">0${index + 1}</span><div><h3>${esc(item.degree)}</h3><p>${esc(item.focus)}</p><span class="edu-note">${esc(item.note)}</span></div><span class="edu-date">${esc(item.date)}</span></div>`).join("");
    $("#certList").innerHTML = data.certifications.map((item, index) => `<div class="cert-row"><span>${String(index + 1).padStart(2, "0")}</span><b>${esc(item.name)}</b><span>${esc(item.issuer)}</span><i>↗</i></div>`).join("");
  }
  async function renderProblemCount() {
    try {
      const response = await fetch(new URL("codolio-stats.json", window.location.href), { cache: "no-store" });
      if (!response.ok) return;
      const stats = await response.json();
      const total = Number(stats.questionsSolved);
      if (!Number.isSafeInteger(total) || total < 0) return;
      const formatted = total.toLocaleString("en-IN");
      const heroCount = $(".note-bottom b");
      const achievementCount = $(".achievement-mark");
      if (heroCount) heroCount.textContent = `${formatted}+`;
      if (achievementCount?.firstChild?.nodeType === Node.TEXT_NODE) achievementCount.firstChild.nodeValue = formatted;
    } catch {
      // Keep the last displayed value if the latest Codolio snapshot is unavailable.
    }
  }
  function renderSocials() {
    $("#socialLinks").innerHTML = data.socials.map(item => `<a href="${esc(safeUrl(item.url))}" target="_blank" rel="noreferrer">${esc(item.label)} ↗</a>`).join("");
    $("#emailText").textContent = data.email; $("#emailText").href = `mailto:${encodeURIComponent(data.email)}`;
    $("#emailButton").href = `mailto:${encodeURIComponent(data.email)}`;
    document.title = `${data.name} — Developer Portfolio`;
  }
  function openProject(number) {
    const project = data.projects.find(item => item.number === number); if (!project) return;
    $("#dialogContent").innerHTML = `<span class="section-index">PROJECT ${esc(project.number)} · ${esc(project.year)}</span><h2>${esc(project.title)}</h2><p>${esc(project.details)}</p><div class="tag-row">${project.tags.map(tag => `<span>${esc(tag)}</span>`).join("")}</div>${safeUrl(project.url) ? `<a class="button button-dark dialog-link" href="${esc(safeUrl(project.url))}" target="_blank" rel="noreferrer">View source <span>↗</span></a>` : `<span class="in-progress-label">Currently in progress</span>`}`;
    $("#projectDialog").showModal();
  }
  function observeReveals() {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: .12 });
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(node => observer.observe(node));
  }
  function setTheme(theme) { document.documentElement.dataset.theme = theme; localStorage.setItem("portfolio-theme", theme); $("#themeToggle").setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme"); }

  renderSkills(); renderFilters(); renderProjects(); renderEducation(); renderProblemCount(); renderSocials(); observeReveals(); setupHeroDepth();
  setTheme(localStorage.getItem("portfolio-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  $("#themeToggle").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  $("#dialogClose").addEventListener("click", () => $("#projectDialog").close());
  $("#projectDialog").addEventListener("click", event => { if (event.target === $("#projectDialog")) $("#projectDialog").close(); });
  $("#menuToggle").addEventListener("click", () => { const open = $("#mainNav").classList.toggle("nav-open"); $("#menuToggle").setAttribute("aria-expanded", String(open)); });
  $("#mainNav").addEventListener("click", event => { if (event.target.closest("a")) { $("#mainNav").classList.remove("nav-open"); $("#menuToggle").setAttribute("aria-expanded", "false"); } });
  $("#copyEmail").addEventListener("click", async () => { try { await navigator.clipboard.writeText(data.email); $("#copyEmail").textContent = "COPIED ✓"; setTimeout(() => { $("#copyEmail").textContent = "COPY EMAIL"; }, 1600); } catch { location.href = `mailto:${encodeURIComponent(data.email)}`; } });
  window.addEventListener("scroll", () => { const max = document.documentElement.scrollHeight - innerHeight; $("#progressBar").style.width = `${max ? scrollY / max * 100 : 0}%`; }, { passive: true });
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { document.querySelectorAll(".main-nav a").forEach(link => link.classList.toggle("current", link.hash === `#${entry.target.id}`)); } }), { rootMargin: "-35% 0px -60% 0px" });
  document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
})();

