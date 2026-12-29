/**
 * Portfolio Application Controller
 * Dynamic rendering from window.PORTFOLIO_DATA, bilingual LTR/RTL toggle,
 * persisted Light/Dark theme, Case Study modal, and Copy Email toast.
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_KEYS = {
    theme: "saad_portfolio_theme",
    lang: "saad_portfolio_lang",
  };

  const state = {
    lang: getInitialLang(),
    theme: getInitialTheme(),
    activeProjectId: null,
    mobileMenuOpen: false,
    lastFocusedEl: null,
    toastTimer: null,
    modalCloseTimer: null,
    hasRevealedInitial: false,
    revealedKeys: new Set(),
  };

  // Cached DOM references
  const els = {
    html: document.documentElement,
    skipLink: document.getElementById("skip-link"),
    brandLink: document.getElementById("brand-link"),
    brandName: document.getElementById("brand-name"),
    siteNav: document.getElementById("site-nav"),
    navList: document.getElementById("nav-list"),
    mobileNavPanel: document.getElementById("mobile-nav-panel"),
    mobileNavList: document.getElementById("mobile-nav-list"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    mobileMenuIconWrap: document.getElementById("mobile-menu-icon-wrap"),
    langToggle: document.getElementById("lang-toggle"),
    langLabel: document.getElementById("lang-label"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIconWrap: document.getElementById("theme-icon-wrap"),
    heroRoot: document.getElementById("hero-root"),
    workHeader: document.getElementById("work-header"),
    bentoGrid: document.getElementById("bento-grid"),
    capabilitiesHeader: document.getElementById("capabilities-header"),
    capabilitiesGrid: document.getElementById("capabilities-grid"),
    roadmapHeader: document.getElementById("roadmap-header"),
    roadmapTrack: document.getElementById("roadmap-track"),
    contactRoot: document.getElementById("contact-root"),
    footerRoot: document.getElementById("footer-root"),
    modalBackdrop: document.getElementById("case-study-modal"),
    modalPanel: document.getElementById("modal-panel"),
    modalMeta: document.getElementById("modal-meta"),
    modalBody: document.getElementById("modal-body"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    toast: document.getElementById("toast"),
    toastMessage: document.getElementById("toast-message"),
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      return saved === "ar" ? "ar" : "en";
    } catch {
      return "en";
    }
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  }

  function persist(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Lightweight inline Lucide SVG icon map (zero CDN overhead)
  const ICONS = {
    languages:
      '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    globe:
      '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "arrow-down-right": '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    "file-text":
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    terminal:
      '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    microscope:
      '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
    "flask-conical":
      '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    "file-code-2":
      '<path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m5 12-3 3 3 3"/><path d="m9 18 3-3-3-3"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    github:
      '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin:
      '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    "layout-grid":
      '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    calendar:
      '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    "shield-check":
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "file-spreadsheet":
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
  };

  function refreshIcons(root = document) {
    const placeholders = root.querySelectorAll("[data-lucide]");
    placeholders.forEach((node) => {
      const name = node.getAttribute("data-lucide");
      const inner = ICONS[name];
      if (!inner) return;

      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");

      const className = node.getAttribute("class");
      if (className) {
        svg.setAttribute("class", className);
      }

      svg.innerHTML = inner;
      node.replaceWith(svg);
    });
  }

  /**
   * Automatic Academic Year Progression Engine
   * Egypt university academic calendar rolls over every October 1st (enrolled Oct 2025).
   * - Before Oct 1, 2027:       Year 2 (active roadmap step 0)
   * - Oct 1, 2027 – Sep 30, 2028: Year 3 (active roadmap step 1)
   * - Oct 1, 2028 – Sep 30, 2029: Year 4 (active roadmap step 2)
   * - Oct 1, 2029 onwards:      Graduate (active roadmap step 2)
   */
  function getAcademicStatus(now = new Date()) {
    const year3Start = new Date(2027, 9, 1);
    const year4Start = new Date(2028, 9, 1);
    const graduateStart = new Date(2029, 9, 1);

    if (now < year3Start) {
      return { stage: "year2", year: 2, activeRoadmapIndex: 0 };
    }
    if (now < year4Start) {
      return { stage: "year3", year: 3, activeRoadmapIndex: 1 };
    }
    if (now < graduateStart) {
      return { stage: "year4", year: 4, activeRoadmapIndex: 2 };
    }
    return { stage: "graduate", year: null, activeRoadmapIndex: 2 };
  }

  window.getAcademicStatus = getAcademicStatus;

  /* ========================================================================
     Theme & Language State Application
     ======================================================================== */

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    els.html.setAttribute("data-theme", state.theme);
    persist(STORAGE_KEYS.theme, state.theme);
    syncThemeButton();
  }

  function syncThemeButton() {
    const content = DATA[state.lang];
    const isDark = state.theme === "dark";
    els.themeToggle.setAttribute("aria-pressed", String(isDark));
    els.themeToggle.setAttribute(
      "aria-label",
      isDark ? content.meta.themeToLightAria : content.meta.themeToDarkAria
    );
    els.themeIconWrap.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}" class="icon-sm"></i>`;
  }

  function applyLanguage(lang) {
    state.lang = lang === "ar" ? "ar" : "en";
    els.html.lang = state.lang;
    els.html.dir = state.lang === "ar" ? "rtl" : "ltr";
    persist(STORAGE_KEYS.lang, state.lang);
    renderAll();
  }

  /* ========================================================================
     Renderers
     ======================================================================== */

  function getRevealAttrs(key) {
    if (state.revealedKeys.has(key)) {
      return {
        className: "reveal is-visible",
        attrs: `data-reveal-key="${escapeHtml(key)}" style="animation: none;"`,
      };
    }
    return {
      className: "reveal",
      attrs: `data-reveal-key="${escapeHtml(key)}"`,
    };
  }

  function markPersistentReveal(el, key) {
    if (!el) return;
    el.dataset.revealKey = key;
    el.classList.add("reveal");
    if (state.revealedKeys.has(key)) {
      el.classList.add("is-visible");
    }
  }

  function renderSectionHeader(container, headingId, sectionData) {
    markPersistentReveal(container, `header-${headingId}`);
    container.innerHTML = `
      <span class="section-eyebrow">
        <span class="section-index">${escapeHtml(sectionData.index)}</span>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(sectionData.eyebrow)}</span>
      </span>
      <h2 class="section-title" id="${escapeHtml(headingId)}">${escapeHtml(sectionData.title)}</h2>
      <p class="section-lead">${escapeHtml(sectionData.lead)}</p>
    `;
  }

  function renderHeader(content) {
    document.title = content.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", content.meta.description);
    }

    els.skipLink.textContent = content.meta.skipToContent;
    els.brandName.textContent = content.meta.brand;
    els.brandLink.setAttribute("aria-label", content.meta.brandAria);
    els.siteNav.setAttribute("aria-label", content.meta.navAria);
    els.langLabel.textContent = content.meta.langToggleLabel;
    els.langToggle.setAttribute("aria-label", content.meta.langToggleAria);
    els.mobileMenuToggle.setAttribute("aria-label", content.meta.menuToggleAria);
    els.modalCloseBtn.setAttribute("aria-label", content.meta.closeModalAria);

    const navMarkup = content.nav
      .map(
        (item) => `
        <li>
          <a class="nav-link" href="#${escapeHtml(item.id)}" data-section="${escapeHtml(item.id)}">
            ${escapeHtml(item.label)}
          </a>
        </li>`
      )
      .join("");

    const mobileNavMarkup = content.nav
      .map(
        (item) => `
        <li>
          <a class="mobile-nav-link" href="#${escapeHtml(item.id)}">
            ${escapeHtml(item.label)}
          </a>
        </li>`
      )
      .join("");

    els.navList.innerHTML = navMarkup;
    els.mobileNavList.innerHTML = mobileNavMarkup;
    syncThemeButton();
  }

  function renderHero(content) {
    const { hero } = content;

    els.heroRoot.innerHTML = `
      <div class="availability-pill">
        <span class="status-dot" aria-hidden="true"></span>
        <span>${escapeHtml(hero.status)}</span>
      </div>
      <h1 class="hero-name" id="hero-headline">${escapeHtml(hero.name)}</h1>
      <p class="hero-role">${escapeHtml(hero.role)}</p>
      <p class="hero-subtitle">${escapeHtml(hero.subtitle)}</p>
      <div class="hero-actions">
        <a href="#contact" class="btn btn-primary">
          <i data-lucide="calendar" class="icon-sm" aria-hidden="true"></i>
          <span>${escapeHtml(hero.primaryCta)}</span>
        </a>
        <a href="#work" class="btn btn-secondary">
          <span>${escapeHtml(hero.secondaryCta)}</span>
          <i data-lucide="arrow-down-right" class="icon-sm flip-rtl" aria-hidden="true"></i>
        </a>
      </div>
    `;
  }

  function buildMediaMarkup(project, fallbackNote, isModal) {
    const imgClass = isModal ? "modal-preview-img" : "card-media-img";
    const wrapperClass = isModal ? "modal-preview" : "card-media";
    const src = isModal && project.modalImage ? project.modalImage : project.image;
    const widthAttr = isModal ? 'width="1920" height="1440"' : 'width="1160" height="870"';
    const fallbacks = Array.isArray(project.fallbackImages)
      ? project.fallbackImages
      : [];
    const fallbackAttr = escapeHtml(JSON.stringify(fallbacks));

    return `
      <div class="${wrapperClass}" data-media-container>
        <img
          src="${escapeHtml(src)}"
          alt="${escapeHtml(project.imageAlt || project.title)}"
          class="${imgClass}"
          ${widthAttr}
          loading="${isModal ? "eager" : "lazy"}"
          decoding="async"
          data-fallbacks="${fallbackAttr}"
          data-fallback-index="0"
        />
        <div class="media-fallback" aria-hidden="true">
          <div class="media-fallback-top">
            <span class="mono">${escapeHtml(project.kicker)}</span>
            <i data-lucide="layout-grid" class="icon-sm"></i>
          </div>
          <div>
            <div class="media-fallback-title">${escapeHtml(project.title)}</div>
            <div class="media-fallback-sub">${escapeHtml(project.version || fallbackNote)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function buildPipelineMarkup(pipeline, isModal) {
    const wrapperClass = isModal
      ? "modal-preview modal-preview--pipeline"
      : "card-media card-media--pipeline";

    return `
      <div class="${wrapperClass}" aria-hidden="true">
        <div class="arch-pipeline">
          <div class="arch-pipeline-header">
            <span class="arch-pipeline-label">${escapeHtml(pipeline.headerLabel)}</span>
            <span class="arch-pipeline-status">
              <span class="status-dot status-dot--sm"></span>
              <span>${escapeHtml(pipeline.statusBadge)}</span>
            </span>
          </div>
          <ol class="arch-pipeline-nodes">
            ${pipeline.steps
              .map(
                (node, idx) => `
              <li class="arch-node">
                <div class="arch-node-badge">
                  <i data-lucide="${escapeHtml(node.icon)}" class="icon-sm"></i>
                </div>
                <div class="arch-node-content">
                  <div class="arch-node-top">
                    <span class="arch-node-step">${escapeHtml(node.step)}</span>
                    <span class="arch-node-title">${escapeHtml(node.title)}</span>
                  </div>
                  <span class="arch-node-meta">${escapeHtml(node.meta)}</span>
                </div>
                ${
                  idx < pipeline.steps.length - 1
                    ? '<span class="arch-node-connector" aria-hidden="true"></span>'
                    : ""
                }
              </li>`
              )
              .join("")}
          </ol>
        </div>
      </div>
    `;
  }

  function buildUtilitiesMarkup(utilities) {
    return `
      <div class="utility-preview" aria-hidden="true">
        ${utilities
          .map(
            (u) => `
          <div class="utility-item">
            <div class="utility-item-main">
              <i data-lucide="file-code-2" class="icon-sm utility-icon"></i>
              <span class="utility-name" dir="ltr">${escapeHtml(u.file)}</span>
            </div>
            <span class="utility-role">${escapeHtml(u.role)}</span>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderProjects(content) {
    renderSectionHeader(els.workHeader, "work-heading", content.sections.work);

    const cardsHtml = content.projects
      .map((project) => {
        const reveal = getRevealAttrs(`project-${project.id}`);

        if (project.layout === "pipeline") {
          return `
            <article class="bento-card bento-card--pipeline ${reveal.className}" ${reveal.attrs} aria-label="${escapeHtml(project.title)}">
              <div class="pipeline-main">
                <div class="pipeline-icon-box" aria-hidden="true">
                  <i data-lucide="flask-conical" class="icon-md"></i>
                </div>
                <div class="pipeline-text">
                  <div class="pipeline-badges">
                    <span class="pipeline-badge">${escapeHtml(project.kicker)}</span>
                    <span class="version-badge">${escapeHtml(project.version)}</span>
                  </div>
                  <h3 class="card-title">${escapeHtml(project.title)}</h3>
                  <p class="card-summary">${escapeHtml(project.summary)}</p>
                </div>
              </div>
              <div class="card-tags">
                ${project.tags
                  .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
                  .join("")}
              </div>
            </article>
          `;
        }

        const layoutClass = `bento-card--${project.layout || "wide"}`;
        const tagsHtml = project.tags
          .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
          .join("");

        const bodyHtml = `
          <div class="card-body">
            <div class="card-meta-row">
              <span class="card-kicker">${escapeHtml(project.kicker)}</span>
              ${
                project.version
                  ? `<span class="version-badge">${escapeHtml(project.version)}</span>`
                  : ""
              }
            </div>
            <h3 class="card-title">${escapeHtml(project.title)}</h3>
            <p class="card-summary">${escapeHtml(project.summary)}</p>
            <div class="card-tags">${tagsHtml}</div>
            <button
              type="button"
              class="card-cta"
              data-project-id="${escapeHtml(project.id)}"
              aria-label="${escapeHtml(project.title)} — ${escapeHtml(content.sections.work.viewCaseStudy)}"
            >
              <span>${escapeHtml(content.sections.work.viewCaseStudy)}</span>
              <i data-lucide="arrow-up-right" class="icon-sm card-cta-icon flip-rtl" aria-hidden="true"></i>
            </button>
          </div>
        `;

        const mediaHtml = project.pipeline
          ? buildPipelineMarkup(project.pipeline, false)
          : project.image
          ? buildMediaMarkup(project, content.modalLabels.fallbackNote, false)
          : Array.isArray(project.utilities)
          ? buildUtilitiesMarkup(project.utilities)
          : "";

        // Featured card places body on inline-start and media on inline-end;
        // standard cards show media/spec preview above the copy.
        const innerHtml =
          project.layout === "featured"
            ? `${bodyHtml}${mediaHtml}`
            : `${mediaHtml}${bodyHtml}`;

        return `
          <article class="bento-card ${layoutClass} is-interactive ${reveal.className}" ${reveal.attrs}>
            ${innerHtml}
          </article>
        `;
      })
      .join("");

    els.bentoGrid.innerHTML = cardsHtml;
    attachImageFallbackHandlers(els.bentoGrid);
  }

  function renderCapabilities(content, academicStatus) {
    renderSectionHeader(
      els.capabilitiesHeader,
      "capabilities-heading",
      content.sections.capabilities
    );

    const stageCopy =
      content.academicStages && content.academicStages[academicStatus.stage];

    els.capabilitiesGrid.innerHTML = content.capabilities
      .map((col) => {
        const reveal = getRevealAttrs(`capability-${col.id}`);
        const bodyContent =
          col.mode === "chips"
            ? `<div class="capability-chips">
                ${col.items
                  .map((item) => `<span class="capability-chip">${escapeHtml(item)}</span>`)
                  .join("")}
              </div>`
            : `<ul class="capability-list">
                ${col.items
                  .map((row) => {
                    const detail =
                      row.dynamicAcademic && stageCopy && stageCopy.academicDetail
                        ? stageCopy.academicDetail
                        : row.detail;
                    return `
                  <li class="capability-row">
                    <span class="capability-row-title">${escapeHtml(row.title)}</span>
                    <span class="capability-row-detail">${escapeHtml(detail)}</span>
                  </li>`;
                  })
                  .join("")}
              </ul>`;

        return `
          <article class="capability-card ${reveal.className}" ${reveal.attrs}>
            <div class="capability-head">
              <div class="capability-icon" aria-hidden="true">
                <i data-lucide="${escapeHtml(col.icon)}" class="icon-md"></i>
              </div>
              <div>
                <h3 class="capability-title">${escapeHtml(col.title)}</h3>
                <p class="capability-subtitle">${escapeHtml(col.subtitle)}</p>
              </div>
            </div>
            ${bodyContent}
          </article>
        `;
      })
      .join("");
  }

  function renderRoadmap(content, academicStatus) {
    renderSectionHeader(els.roadmapHeader, "roadmap-heading", content.sections.roadmap);

    els.roadmapTrack.innerHTML = content.roadmap
      .map((item, index) => {
        const isCurrent = index === academicStatus.activeRoadmapIndex;
        const reveal = getRevealAttrs(`roadmap-${index}`);
        return `
        <li class="roadmap-item${isCurrent ? " is-current" : ""} ${reveal.className}" ${reveal.attrs}>
          <span class="roadmap-phase">
            <span class="roadmap-dot" aria-hidden="true"></span>
            <span>${escapeHtml(item.phase)}</span>
          </span>
          <h3 class="roadmap-title">${escapeHtml(item.title)}</h3>
          <p class="roadmap-desc">${escapeHtml(item.description)}</p>
          <span class="roadmap-footnote">${escapeHtml(item.footnote)}</span>
        </li>`;
      })
      .join("");
  }

  function renderContactAndFooter(content) {
    const { contact, footer } = content;
    const { email, mailto, cvUrl, links } = DATA.shared;
    const copyrightYear = Math.max(2026, new Date().getFullYear());
    const copyrightText = footer.copyright.replace("{year}", String(copyrightYear));

    markPersistentReveal(els.contactRoot, "contact-card");
    els.contactRoot.innerHTML = `
      <span class="section-eyebrow">${escapeHtml(contact.eyebrow)}</span>
      <h2 class="contact-heading" id="contact-heading">${escapeHtml(contact.heading)}</h2>
      <p class="contact-desc">${escapeHtml(contact.description)}</p>
      <div class="contact-email-display">${escapeHtml(email)}</div>
      <div class="contact-actions">
        <a href="${escapeHtml(mailto)}" class="btn btn-primary">
          <i data-lucide="mail" class="icon-sm" aria-hidden="true"></i>
          <span>${escapeHtml(contact.sendEmailBtn)}</span>
        </a>
        <button type="button" class="btn btn-secondary" id="copy-email-btn">
          <i data-lucide="copy" class="icon-sm" aria-hidden="true"></i>
          <span>${escapeHtml(contact.copyBtn)}</span>
        </button>
      </div>
      <div class="contact-links">
        <a
          href="${escapeHtml(links.github)}"
          class="social-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHtml(contact.githubLabel)}"
        >
          <i data-lucide="github" class="icon-sm" aria-hidden="true"></i>
          <span>${escapeHtml(contact.githubLabel)}</span>
        </a>
        <a
          href="${escapeHtml(links.linkedin)}"
          class="social-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHtml(contact.linkedinLabel)}"
        >
          <i data-lucide="linkedin" class="icon-sm" aria-hidden="true"></i>
          <span>${escapeHtml(contact.linkedinLabel)}</span>
        </a>
        ${
          cvUrl
            ? `<a
                href="${escapeHtml(cvUrl)}"
                class="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="${escapeHtml(contact.cvLabel)}"
              >
                <i data-lucide="file-text" class="icon-sm" aria-hidden="true"></i>
                <span>${escapeHtml(contact.cvLabel)}</span>
              </a>`
            : ""
        }
      </div>
    `;

    els.footerRoot.innerHTML = `
      <span>${escapeHtml(copyrightText)}</span>
      <span class="footer-meta">${escapeHtml(footer.colophon)}</span>
    `;
  }

  function renderAll() {
    const content = DATA[state.lang];
    const academicStatus = getAcademicStatus();

    renderHeader(content);
    renderHero(content);
    renderProjects(content);
    renderCapabilities(content, academicStatus);
    renderRoadmap(content, academicStatus);
    renderContactAndFooter(content);

    if (state.activeProjectId) {
      populateModal(state.activeProjectId);
    }

    refreshIcons();
    setupSectionObserver();
    setupRevealObserver();
  }

  /* ========================================================================
     Image Fallback Chain (tries primary -> fallbackImages -> styled fallback)
     ======================================================================== */

  function attachImageFallbackHandlers(root) {
    const images = root.querySelectorAll("img[data-fallbacks]");
    images.forEach((img) => {
      img.addEventListener("error", function handleImgError() {
        let fallbacks = [];
        try {
          fallbacks = JSON.parse(img.dataset.fallbacks || "[]");
        } catch {
          fallbacks = [];
        }

        const idx = Number(img.dataset.fallbackIndex || "0");
        if (idx < fallbacks.length) {
          img.dataset.fallbackIndex = String(idx + 1);
          img.src = fallbacks[idx];
        } else {
          const container = img.closest("[data-media-container]");
          if (container) {
            container.classList.add("is-fallback");
          }
          img.removeEventListener("error", handleImgError);
        }
      });
    });
  }

  /* ========================================================================
     Case Study Modal
     ======================================================================== */

  function populateModal(projectId) {
    const content = DATA[state.lang];
    const project = content.projects.find((p) => p.id === projectId);
    if (!project || !project.caseStudy) return;

    const labels = content.modalLabels;
    const cs = project.caseStudy;

    els.modalMeta.innerHTML = `
      <span class="card-kicker">${escapeHtml(project.kicker)}</span>
      ${
        project.version
          ? `<span class="version-badge">${escapeHtml(project.version)}</span>`
          : ""
      }
    `;

    const previewSection = project.pipeline
      ? buildPipelineMarkup(project.pipeline, true)
      : project.image
      ? buildMediaMarkup(project, labels.fallbackNote, true)
      : Array.isArray(project.utilities)
      ? `<div class="modal-preview">${buildUtilitiesMarkup(project.utilities)}</div>`
      : "";

    const metricsSection =
      Array.isArray(cs.metrics) && cs.metrics.length
        ? `
      <div class="modal-section">
        <h3 class="modal-section-label">${escapeHtml(labels.metrics)}</h3>
        <dl class="modal-metrics">
          ${cs.metrics
            .map(
              (m) => `
            <div class="modal-metric-item">
              <dt class="modal-metric-label">${escapeHtml(m.label)}</dt>
              <dd class="modal-metric-value">${escapeHtml(m.value)}</dd>
            </div>`
            )
            .join("")}
        </dl>
      </div>`
        : "";

    els.modalBody.innerHTML = `
      <div>
        <h2 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h2>
        <p class="modal-subtitle">${escapeHtml(project.subtitle || project.summary)}</p>
      </div>

      ${previewSection}
      ${metricsSection}

      <div class="modal-section">
        <h3 class="modal-section-label">${escapeHtml(labels.overview)}</h3>
        <p class="modal-section-text">${escapeHtml(cs.overview)}</p>
      </div>

      <div class="modal-section">
        <h3 class="modal-section-label">${escapeHtml(labels.problem)}</h3>
        <p class="modal-section-text">${escapeHtml(cs.problem)}</p>
      </div>

      <div class="modal-section">
        <h3 class="modal-section-label">${escapeHtml(labels.architecture)}</h3>
        <div class="capability-chips">
          ${cs.stack
            .map((item) => `<span class="capability-chip">${escapeHtml(item)}</span>`)
            .join("")}
        </div>
      </div>

      <div class="modal-section">
        <h3 class="modal-section-label">${escapeHtml(labels.highlights)}</h3>
        <ul class="modal-highlights">
          ${cs.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-footer">
        ${
          project.repoUrl
            ? `<a href="${escapeHtml(project.repoUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
                <i data-lucide="github" class="icon-sm" aria-hidden="true"></i>
                <span>${escapeHtml(labels.repoCta)}</span>
                <i data-lucide="arrow-up-right" class="icon-sm flip-rtl" aria-hidden="true"></i>
              </a>`
            : "<span></span>"
        }
        <button type="button" class="btn btn-secondary" data-modal-close>
          ${escapeHtml(labels.closeCta)}
        </button>
      </div>
    `;

    attachImageFallbackHandlers(els.modalBody);
    refreshIcons();
  }

  function openModal(projectId, triggerEl) {
    const content = DATA[state.lang];
    const project = content.projects.find((p) => p.id === projectId);
    if (!project || !project.interactive || !project.caseStudy) return;

    clearTimeout(state.modalCloseTimer);
    state.activeProjectId = projectId;
    state.lastFocusedEl = triggerEl || document.activeElement;

    populateModal(projectId);

    els.modalBackdrop.hidden = false;
    els.modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    requestAnimationFrame(() => {
      els.modalBackdrop.classList.add("is-open");
      els.modalPanel.focus({ preventScroll: true });
    });
  }

  function closeModal() {
    if (!state.activeProjectId) return;

    els.modalBackdrop.classList.remove("is-open");
    els.modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    const restoreTarget = state.lastFocusedEl;
    state.activeProjectId = null;

    clearTimeout(state.modalCloseTimer);
    state.modalCloseTimer = setTimeout(() => {
      els.modalBackdrop.hidden = true;
      if (restoreTarget && typeof restoreTarget.focus === "function") {
        restoreTarget.focus();
      }
    }, 240);
  }

  /* ========================================================================
     Copy Email + Apple-Style Toast
     ======================================================================== */

  async function copyEmail() {
    const email = DATA.shared.email;
    const copiedLabel = DATA[state.lang].contact.copiedToast;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      showToast(copiedLabel);
    } catch {
      showToast(email);
    }
  }

  function showToast(message) {
    els.toastMessage.textContent = message;
    els.toast.classList.add("is-visible");

    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2200);
  }

  /* ========================================================================
     Mobile Navigation & Active Section Tracking
     ======================================================================== */

  function setMobileMenu(open) {
    state.mobileMenuOpen = Boolean(open);
    els.mobileNavPanel.hidden = !state.mobileMenuOpen;
    els.mobileMenuToggle.setAttribute("aria-expanded", String(state.mobileMenuOpen));
    els.mobileMenuIconWrap.innerHTML = `<i data-lucide="${
      state.mobileMenuOpen ? "x" : "menu"
    }" class="icon-sm"></i>`;
    refreshIcons();
  }

  let sectionObserver = null;

  function setupSectionObserver() {
    if (sectionObserver) {
      sectionObserver.disconnect();
    }

    if (!("IntersectionObserver" in window)) return;

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = els.navList.querySelectorAll(".nav-link");

    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("data-section") === activeId
            );
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  let revealObserver = null;

  function setupRevealObserver() {
    if (revealObserver) {
      revealObserver.disconnect();
    }

    const targets = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => {
        el.classList.add("is-visible");
        if (el.dataset.revealKey) {
          state.revealedKeys.add(el.dataset.revealKey);
        }
      });
      state.hasRevealedInitial = true;
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-visible");
          if (el.dataset.revealKey) {
            state.revealedKeys.add(el.dataset.revealKey);
          }
          revealObserver.unobserve(el);
        });
        state.hasRevealedInitial = true;
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     Event Bindings
     ======================================================================== */

  function bindEvents() {
    els.langToggle.addEventListener("click", () => {
      applyLanguage(state.lang === "en" ? "ar" : "en");
    });

    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
      refreshIcons();
    });

    els.mobileMenuToggle.addEventListener("click", () => {
      setMobileMenu(!state.mobileMenuOpen);
    });

    els.mobileNavList.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMobileMenu(false);
      }
    });

    // Bento Grid delegation (native button click + keyboard activation)
    els.bentoGrid.addEventListener("click", (event) => {
      const trigger = event.target.closest("button.card-cta[data-project-id]");
      if (!trigger) return;
      openModal(trigger.getAttribute("data-project-id"), trigger);
    });

    // Contact copy button delegation
    els.contactRoot.addEventListener("click", (event) => {
      if (event.target.closest("#copy-email-btn")) {
        copyEmail();
      }
    });

    // Modal closing
    els.modalCloseBtn.addEventListener("click", closeModal);

    els.modalBackdrop.addEventListener("click", (event) => {
      if (
        event.target === els.modalBackdrop ||
        event.target.closest("[data-modal-close]")
      ) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (state.activeProjectId) {
          closeModal();
        } else if (state.mobileMenuOpen) {
          setMobileMenu(false);
        }
      }
    });
  }

  /* ========================================================================
     Init
     ======================================================================== */

  bindEvents();
  applyTheme(state.theme);
  applyLanguage(state.lang);
})();
