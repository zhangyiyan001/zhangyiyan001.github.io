(() => {
  "use strict";

  const number = new Intl.NumberFormat("en");

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function highlightedAuthors(authors) {
    return escapeHtml(authors).replaceAll("Yiyan Zhang", "<strong>Yiyan Zhang</strong>");
  }

  function getVenueLabel(paper) {
    if (typeof venueAbbreviations !== "undefined" && venueAbbreviations.has(paper.venue)) {
      return venueAbbreviations.get(paper.venue);
    }
    if (priorityVenues.has(paper.venue)) return priorityVenues.get(paper.venue);
    if (paper.type === "chapter") return "Book Ch.";
    return paper.type === "journal" ? "Journal" : "Conf.";
  }

  function sortByMode(papers, mode) {
    const list = [...papers];
    if (mode === "year") {
      const venueOrder = [...priorityVenues.keys()];
      const venueRank = (v) => {
        const i = venueOrder.indexOf(v);
        return i === -1 ? venueOrder.length : i;
      };
      return list.sort((a, b) =>
        b.year - a.year ||
        venueRank(a.venue) - venueRank(b.venue) ||
        (b.citations ?? -1) - (a.citations ?? -1) ||
        a.title.localeCompare(b.title, "en")
      );
    }
    if (mode === "citations") {
      return list.sort((a, b) =>
        (b.citations ?? -1) - (a.citations ?? -1) ||
        b.year - a.year ||
        a.title.localeCompare(b.title, "en")
      );
    }
    return sortPapers(list);
  }

  function generateBibTeX(paper) {
    const firstAuthor = (paper.authors.split(",")[0] || "author").trim();
    const surname = firstAuthor.split(/\s+/).at(-1).toLowerCase().replace(/[^a-z0-9]/g, "") || "paper";
    const stopWords = new Set(["a", "an", "the", "for", "of", "on", "in", "to", "via", "and", "based", "with"]);
    const keyword = paper.title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .find((word) => word.length > 2 && !stopWords.has(word)) || "work";
    const key = `${surname}${paper.year}${keyword}`;
    const entryType = paper.type === "chapter"
      ? "incollection"
      : (paper.type === "conference" ? "inproceedings" : "article");
    const venueField = paper.type === "journal" ? "journal" : "booktitle";
    const bibAuthors = paper.authors.split(/\s*,\s*/).join(" and ");
    const fields = [
      `  author    = {${bibAuthors}}`,
      `  title     = {${paper.title}}`,
      `  ${venueField.padEnd(9)} = {${paper.venue}}`,
      `  year      = {${paper.year}}`
    ];

    if (paper.publisher) fields.push(`  publisher = {${paper.publisher}}`);
    if (paper.publicationDetails) {
      const chMatch = paper.publicationDetails.match(/Ch\.\s*([^,]+)/i);
      const volMatch = paper.publicationDetails.match(/Vol\.\s*([^,]+)/i);
      const noMatch = paper.publicationDetails.match(/No\.\s*([^,]+)/i);
      const pagesMatch = paper.publicationDetails.match(/pp\.\s*([^,]+)/i);
      if (chMatch) fields.push(`  chapter   = {${chMatch[1].trim()}}`);
      if (volMatch) fields.push(`  volume    = {${volMatch[1].trim()}}`);
      if (noMatch) fields.push(`  number    = {${noMatch[1].trim()}}`);
      if (pagesMatch) {
        fields.push(`  pages     = {${pagesMatch[1].trim().replace(/–/g, "--")}}`);
      } else if (volMatch) {
        const trailing = paper.publicationDetails.split(",").at(-1)?.trim();
        if (trailing && !/^vol\.|^no\./i.test(trailing)) {
          fields.push(`  pages     = {${trailing}}`);
        }
      }
    }
    if (paper.doi) fields.push(`  doi       = {${paper.doi}}`);

    return `@${entryType}{${key},\n${fields.join(",\n")}\n}`;
  }

  async function copyText(text) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    document.body.removeChild(helper);
  }

  function publicationActions(paper) {
    const actions = [];
    const paperUrl = paper.doi ? `https://doi.org/${paper.doi}` : paper.pdf;

    if (paperUrl) {
      actions.push(`<a href="${escapeHtml(paperUrl)}" target="_blank" rel="noopener noreferrer">${paper.doi ? "DOI" : "Paper"}</a>`);
    }
    if (paper.code) {
      actions.push(`<a href="${escapeHtml(paper.code)}" target="_blank" rel="noopener noreferrer">Code</a>`);
    }
    if (paper.hasModelImage && paper.modelImage) {
      actions.push(`<button type="button" data-model-image="${escapeHtml(paper.modelImage)}" data-model-alt="${escapeHtml(paper.modelImageAlt || paper.title)}">Figure</button>`);
    }
    actions.push(`<button type="button" data-bibtex-toggle="${paper.id}" aria-expanded="false" aria-controls="bibtex-${paper.id}">BibTeX</button>`);

    if (Number.isFinite(paper.citations) && paper.citations > 0) {
      const scholarUrl = paper.scholarUrl || `https://scholar.google.com/scholar?q=${encodeURIComponent(paper.title)}`;
      const label = paper.citations === 1 ? "citation" : "citations";
      actions.push(`<a class="action-citations" href="${escapeHtml(scholarUrl)}" target="_blank" rel="noopener noreferrer" title="View Google Scholar record">${number.format(paper.citations)} ${label} ↗</a>`);
    }
    return actions.join("");
  }

  function publicationBody(paper, options = {}) {
    const { showEyebrow = false } = options;
    const venueLabel = getVenueLabel(paper);
    const isPriority = priorityVenues.has(paper.venue);
    const paperUrl = paper.doi ? `https://doi.org/${paper.doi}` : paper.pdf;
    const cleanJournalInfo = (paper.type === "journal" || paper.type === "chapter") && paper.journalInfo
      ? paper.journalInfo.replace(/[()]/g, "").trim()
      : "";
    const bibtex = generateBibTeX(paper);

    const metaParts = [
      `<cite>${escapeHtml(paper.venue)}</cite>`,
      paper.publicationDetails ? `<span>${escapeHtml(paper.publicationDetails)}</span>` : "",
      cleanJournalInfo ? `<span class="meta-jcr">${escapeHtml(cleanJournalInfo)}</span>` : ""
    ].filter(Boolean).join('<span class="meta-sep" aria-hidden="true">·</span>');

    return `
      <div class="publication-body">
        ${showEyebrow ? `
          <div class="featured-eyebrow">
            <span class="venue-tag${isPriority ? " is-priority" : ""}">${escapeHtml(venueLabel)}</span>
            <time datetime="${paper.year}">${paper.year}</time>
            ${paper.esiHighlyCited ? '<span class="publication-badge">ESI Highly Cited</span>' : ""}
          </div>` : ""}
        <h4 class="publication-title">
          ${paperUrl
            ? `<a href="${escapeHtml(paperUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(paper.title)}</a>`
            : escapeHtml(paper.title)}
        </h4>
        <p class="publication-authors">${highlightedAuthors(paper.authors)}</p>
        <p class="publication-meta">
          ${metaParts}
          ${!showEyebrow && paper.esiHighlyCited ? '<span class="publication-badge">ESI Highly Cited</span>' : ""}
        </p>
        <div class="publication-actions">${publicationActions(paper)}</div>
        <div class="bibtex-panel" id="bibtex-${paper.id}" hidden>
          <div class="bibtex-bar">
            <span>BibTeX</span>
            <button type="button" class="bibtex-copy" data-copy-bibtex="${paper.id}">Copy</button>
          </div>
          <pre><code>${escapeHtml(bibtex)}</code></pre>
        </div>
      </div>`;
  }

  function featuredPublicationItem(paper) {
    const thumbSrc = paper.modelThumb || paper.modelImage;
    const fullSrc = paper.modelImage;
    const alt = paper.modelImageAlt || paper.title;

    return `
      <article class="publication-item is-featured" data-publication-id="${paper.id}">
        <button type="button" class="publication-thumb" data-model-image="${escapeHtml(fullSrc)}" data-model-alt="${escapeHtml(alt)}" aria-label="View architecture diagram for ${escapeHtml(paper.title)}">
          <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">
          <span class="thumb-hint" aria-hidden="true">Zoom</span>
        </button>
        ${publicationBody(paper, { showEyebrow: true })}
      </article>`;
  }

  function publicationItem(paper) {
    const venueLabel = getVenueLabel(paper);
    const isPriority = priorityVenues.has(paper.venue);

    return `
      <article class="publication-item" data-publication-id="${paper.id}">
        <div class="publication-label">
          <span class="venue-tag${isPriority ? " is-priority" : ""}">${escapeHtml(venueLabel)}</span>
          <time datetime="${paper.year}">${paper.year}</time>
        </div>
        ${publicationBody(paper, { showEyebrow: false })}
      </article>`;
  }

  function bindPublications() {
    const toolbar = document.getElementById("publicationToolbar");
    const search = document.getElementById("publicationQuery");
    const sortSelect = document.getElementById("publicationSort");
    const container = document.getElementById("publicationsList");
    const footer = document.getElementById("publicationsFooter");
    const showAllButton = document.getElementById("showAllPublications");

    const allPapers = [...papersData];
    const paperMap = new Map(allPapers.map((paper) => [String(paper.id), paper]));
    const firstCount = allPapers.filter((paper) => isYiyanZhangFirstAuthor(paper.authors)).length;
    const featuredCount = allPapers.filter((paper) => paper.featured).length;
    const filterCounts = {
      selected: featuredCount,
      all: allPapers.length,
      first: firstCount,
      co: allPapers.length - firstCount
    };
    const filterNames = {
      selected: "Selected",
      all: "All",
      first: "First Author",
      co: "Co-authored"
    };

    toolbar.querySelectorAll("[data-filter-label]").forEach((el) => {
      const key = el.dataset.filterLabel;
      el.innerHTML = `${filterNames[key]} <em class="filter-count">${filterCounts[key]}</em>`;
    });
    search.placeholder = `Search all ${allPapers.length} papers…`;
    if (showAllButton) {
      showAllButton.textContent = `Browse all ${allPapers.length} publications →`;
    }

    function matchesQuery(paper, terms) {
      if (!terms.length) return true;
      const text = [
        paper.title,
        paper.authors,
        paper.venue,
        paper.year,
        getVenueLabel(paper),
        paper.doi,
        paper.esiHighlyCited ? "esi highly cited" : "",
        paper.type === "chapter" ? "book chapter wiley" : ""
      ].join(" ").toLowerCase();
      return terms.every((term) => text.includes(term));
    }

    function render() {
      const filter = toolbar.querySelector("input:checked").value;
      const sortMode = sortSelect ? sortSelect.value : "default";
      const query = search.value.trim().toLowerCase();
      const terms = query ? query.split(/\s+/) : [];
      const ordered = sortByMode(allPapers, sortMode);

      if (filter === "selected" && !terms.length) {
        const featured = ordered.filter((paper) => paper.featured);
        container.innerHTML = `
          <section class="publication-group" aria-labelledby="publications-selected">
            <div class="group-heading">
              <h3 id="publications-selected">Selected First-Author Works</h3>
              <span>${featured.length}</span>
            </div>
            ${featured.map(featuredPublicationItem).join("")}
          </section>`;
        if (footer) footer.hidden = false;
        return;
      }

      if (footer) footer.hidden = true;
      const effectiveFilter = filter === "selected" ? "all" : filter;

      if (effectiveFilter === "all" && sortMode !== "default") {
        const visible = ordered.filter((paper) => matchesQuery(paper, terms));
        if (!visible.length) {
          container.innerHTML = '<p class="empty-results">No publications match the current filter.</p>';
        } else {
          const title = sortMode === "citations" ? "Publications by Citations" : "Publications by Year";
          container.innerHTML = `
            <section class="publication-group" aria-labelledby="publications-sorted">
              <div class="group-heading">
                <h3 id="publications-sorted">${title}</h3>
                <span>${visible.length}</span>
              </div>
              ${visible.map(publicationItem).join("")}
            </section>`;
        }
        return;
      }

      const groups = [
        { key: "first", title: "First-Author Publications", papers: ordered.filter((paper) => isYiyanZhangFirstAuthor(paper.authors)) },
        { key: "co", title: "Co-Authored Publications", papers: ordered.filter((paper) => !isYiyanZhangFirstAuthor(paper.authors)) }
      ];

      let matches = 0;
      container.innerHTML = groups
        .filter(({ key }) => effectiveFilter === "all" || key === effectiveFilter)
        .map(({ key, title, papers }) => {
          const visible = papers.filter((paper) => matchesQuery(paper, terms));
          if (!visible.length) return "";
          matches += visible.length;
          return `
            <section class="publication-group" aria-labelledby="publications-${key}">
              <div class="group-heading">
                <h3 id="publications-${key}">${title}</h3>
                <span>${visible.length}</span>
              </div>
              ${visible.map(publicationItem).join("")}
            </section>`;
        }).join("");

      if (!matches) {
        container.innerHTML = '<p class="empty-results">No publications match the current filter.</p>';
      }
    }

    toolbar.hidden = false;
    toolbar.querySelector(".author-filter").addEventListener("change", render);
    search.addEventListener("input", render);
    if (sortSelect) sortSelect.addEventListener("change", render);

    if (showAllButton) {
      showAllButton.addEventListener("click", () => {
        const allRadio = toolbar.querySelector('input[value="all"]');
        if (allRadio) {
          allRadio.checked = true;
          render();
          document.getElementById("publications")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    container.addEventListener("click", async (event) => {
      const figureButton = event.target.closest("[data-model-image]");
      if (figureButton) {
        openImage(figureButton.dataset.modelImage, figureButton.dataset.modelAlt);
        return;
      }

      const bibToggle = event.target.closest("[data-bibtex-toggle]");
      if (bibToggle) {
        const panel = document.getElementById(`bibtex-${bibToggle.dataset.bibtexToggle}`);
        if (!panel) return;
        const willShow = panel.hidden;
        panel.hidden = !willShow;
        bibToggle.setAttribute("aria-expanded", String(willShow));
        bibToggle.classList.toggle("is-active", willShow);
        return;
      }

      const bibCopy = event.target.closest("[data-copy-bibtex]");
      if (bibCopy) {
        const paper = paperMap.get(bibCopy.dataset.copyBibtex);
        if (!paper) return;
        try {
          await copyText(generateBibTeX(paper));
          bibCopy.textContent = "Copied";
          bibCopy.classList.add("is-copied");
          setTimeout(() => {
            bibCopy.textContent = "Copy";
            bibCopy.classList.remove("is-copied");
          }, 1800);
        } catch {
          bibCopy.textContent = "Failed";
        }
      }
    });

    render();
    return { render };
  }

  function openImage(src, caption) {
    const dialog = document.getElementById("mediaDialog");
    const image = document.getElementById("dialogImage");
    const label = document.getElementById("dialogCaption");
    image.src = src;
    image.alt = caption;
    label.textContent = caption;
    dialog.showModal();
    document.body.classList.add("dialog-open");
  }

  function bindDialog(dialog) {
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
    });
  }

  function bindNavigation() {
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.getElementById("siteNav");

    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      menuButton.textContent = open ? "Close" : "Menu";
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "Menu";
    }));

    const navLinks = [...nav.querySelectorAll("a")];
    const observedSections = ["home", "highlights", "publications", "services", "gallery", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function updateNavigation() {
      const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 4;
      const current = atBottom
        ? observedSections.at(-1)
        : observedSections.findLast((section) => section.getBoundingClientRect().top <= 132) || observedSections[0];
      navLinks.forEach((link) => {
        if (link.hash === `#${current?.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", updateNavigation, { passive: true });
    updateNavigation();
  }

  function cleanupLegacyServiceWorkers() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistrations()
        .then((registrations) => registrations.forEach((reg) => reg.unregister()))
        .catch(() => {});
    }
    if ("caches" in window) {
      caches.keys()
        .then((keys) => keys.filter((k) => k.startsWith("academic-homepage")).forEach((k) => caches.delete(k)))
        .catch(() => {});
    }
  }

  function loadEnhancementFonts() {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&display=swap";
    document.head.appendChild(link);
  }

  document.addEventListener("DOMContentLoaded", () => {
    cleanupLegacyServiceWorkers();
    const publicationsView = bindPublications();
    bindNavigation();

    const mediaDialog = document.getElementById("mediaDialog");
    const wechatDialog = document.getElementById("wechatDialog");
    bindDialog(mediaDialog);
    bindDialog(wechatDialog);

    document.querySelectorAll(".js-wechat-trigger").forEach((button) => {
      button.addEventListener("click", () => {
        wechatDialog.showModal();
        document.body.classList.add("dialog-open");
      });
    });

    const galleryGrid = document.getElementById("galleryGrid");
    if (galleryGrid) {
      galleryGrid.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-gallery-image]");
        if (trigger) openImage(trigger.dataset.galleryImage, trigger.dataset.galleryCaption || "");
      });
    }

    const copyEmailButton = document.getElementById("copyEmailButton");
    if (copyEmailButton) {
      copyEmailButton.addEventListener("click", async () => {
        try {
          await copyText(copyEmailButton.dataset.copyText || "");
          copyEmailButton.textContent = "Copied";
          copyEmailButton.classList.add("is-copied");
          setTimeout(() => {
            copyEmailButton.textContent = "Copy";
            copyEmailButton.classList.remove("is-copied");
          }, 1800);
        } catch {
          copyEmailButton.textContent = "Failed";
        }
      });
    }

    const applyScholarMetrics = (metrics) => {
      if (!metrics || typeof metrics !== "object") return;
      document.querySelectorAll("[data-metric]").forEach((element) => {
        const key = element.dataset.metric;
        const rawValue = metrics[key];
        const metricValue = rawValue === null || rawValue === undefined || rawValue === ""
          ? Number.NaN
          : Number(rawValue);
        const value = key === "publications" && Array.isArray(papersData)
          ? Math.max(papersData.length, Number.isFinite(metricValue) ? metricValue : 0)
          : metricValue;
        if (Number.isFinite(value)) element.textContent = number.format(value);
      });

      const snapshotDate = document.getElementById("scholarUpdated");
      if (snapshotDate && typeof metrics.lastUpdated === "string") {
        const parsedDate = new Date(metrics.lastUpdated);
        if (!Number.isNaN(parsedDate.getTime())) {
          snapshotDate.dateTime = metrics.lastUpdated;
          snapshotDate.textContent = new Intl.DateTimeFormat("en-GB", {
            dateStyle: "medium",
            timeZone: "UTC"
          }).format(parsedDate);
        }
      }

      if (metrics.paperCitations && typeof metrics.paperCitations === "object" && Array.isArray(papersData)) {
        let papersChanged = false;
        papersData.forEach((paper) => {
          if (!paper || typeof paper.scholarUrl !== "string") return;
          const match = paper.scholarUrl.match(/citation_for_view=([^&]+)/);
          if (!match) return;
          const cid = decodeURIComponent(match[1]);
          if (!Object.prototype.hasOwnProperty.call(metrics.paperCitations, cid)) return;
          const rawCount = metrics.paperCitations[cid];
          if (rawCount === null || rawCount === undefined || rawCount === "") return;
          const nextCount = Number(rawCount);
          if (Number.isFinite(nextCount) && nextCount >= 0 && paper.citations !== nextCount) {
            paper.citations = nextCount;
            papersChanged = true;
          }
        });
        if (papersChanged && publicationsView) publicationsView.render();
      }
    };

    const isSnapshotFreshEnough = (candidate, baseline) => {
      if (!candidate || typeof candidate !== "object") return false;
      const candDate = typeof candidate.lastUpdated === "string" ? candidate.lastUpdated : "";
      const baseDate = baseline && typeof baseline.lastUpdated === "string" ? baseline.lastUpdated : "";
      if (/^\d{4}-\d{2}-\d{2}$/.test(candDate) && /^\d{4}-\d{2}-\d{2}$/.test(baseDate)) {
        return candDate >= baseDate;
      }
      return true;
    };

    applyScholarMetrics(scholarMetrics);

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      fetch("data/scholar-metrics.json", { cache: "no-cache" })
        .then((response) => (response.ok ? response.json() : null))
        .then((latest) => {
          if (isSnapshotFreshEnough(latest, scholarMetrics)) applyScholarMetrics(latest);
        })
        .catch(() => {});
    }

    const currentYear = document.getElementById("currentYear");
    if (currentYear) currentYear.textContent = new Date().getFullYear();
  });

  window.addEventListener("load", () => {
    setTimeout(loadEnhancementFonts, 120);
  });
})();
