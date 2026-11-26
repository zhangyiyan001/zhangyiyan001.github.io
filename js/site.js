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

    if (paper.publisher) {
      fields.push(`  publisher = {${paper.publisher}}`);
    }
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

  function publicationItem(paper) {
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
      <article class="publication-item" data-publication-id="${paper.id}">
        <div class="publication-label">
          <span class="venue-tag${isPriority ? " is-priority" : ""}">${escapeHtml(venueLabel)}</span>
          <time datetime="${paper.year}">${paper.year}</time>
        </div>
        <div class="publication-body">
          <h4 class="publication-title">
            ${paperUrl
              ? `<a href="${escapeHtml(paperUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(paper.title)}</a>`
              : escapeHtml(paper.title)}
          </h4>
          <p class="publication-authors">${highlightedAuthors(paper.authors)}</p>
          <p class="publication-meta">
            ${metaParts}
            ${paper.esiHighlyCited ? '<span class="publication-badge">ESI Highly Cited</span>' : ""}
          </p>
          <div class="publication-actions">${publicationActions(paper)}</div>
          <div class="bibtex-panel" id="bibtex-${paper.id}" hidden>
            <div class="bibtex-bar">
              <span>BibTeX</span>
              <button type="button" class="bibtex-copy" data-copy-bibtex="${paper.id}">Copy</button>
            </div>
            <pre><code>${escapeHtml(bibtex)}</code></pre>
          </div>
        </div>
      </article>`;
  }

  function bindPublications() {
    const toolbar = document.getElementById("publicationToolbar");
    const search = document.getElementById("publicationQuery");
    const container = document.getElementById("publicationsList");
    const count = document.getElementById("publicationCount");
    const sorted = sortPapers([...papersData]);
    const paperMap = new Map(sorted.map((paper) => [String(paper.id), paper]));
    const groups = [
      { key: "first", title: "First-Author Publications", papers: sorted.filter((paper) => isYiyanZhangFirstAuthor(paper.authors)) },
      { key: "co", title: "Co-Authored Publications", papers: sorted.filter((paper) => !isYiyanZhangFirstAuthor(paper.authors)) }
    ];

    const filterCounts = {
      all: sorted.length,
      first: groups[0].papers.length,
      co: groups[1].papers.length
    };
    const filterNames = {
      all: "All",
      first: "First Author",
      co: "Co-authored"
    };
    toolbar.querySelectorAll("[data-filter-label]").forEach((label) => {
      const key = label.dataset.filterLabel;
      label.innerHTML = `${filterNames[key]} <em class="filter-count">${filterCounts[key]}</em>`;
    });

    function render() {
      const filter = toolbar.querySelector("input:checked").value;
      const query = search.value.trim().toLowerCase();
      const terms = query ? query.split(/\s+/) : [];
      let matches = 0;

      container.innerHTML = groups
        .filter(({ key }) => filter === "all" || key === filter)
        .map(({ key, title, papers }) => {
          const visible = papers.filter((paper) => {
            if (!terms.length) return true;
            const text = [
              paper.title,
              paper.authors,
              paper.venue,
              paper.year,
              getVenueLabel(paper),
              paper.doi,
              paper.esiHighlyCited ? "esi highly cited" : ""
            ].join(" ").toLowerCase();
            return terms.every((term) => text.includes(term));
          });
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

      count.textContent = matches === sorted.length
        ? `Showing all ${sorted.length} publications`
        : `Showing ${matches} of ${sorted.length} publications`;
      if (!matches) {
        container.innerHTML = '<p class="empty-results">No publications match the current filter.</p>';
      }
    }

    toolbar.hidden = false;
    toolbar.querySelector(".author-filter").addEventListener("change", render);
    search.addEventListener("input", render);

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
    const observedSections = ["home", "publications", "services", "gallery", "contact"]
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

  document.addEventListener("DOMContentLoaded", () => {
    bindPublications();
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

    document.querySelectorAll("[data-metric]").forEach((element) => {
      const key = element.dataset.metric;
      const value = key === "publications" && Array.isArray(papersData)
        ? papersData.length
        : scholarMetrics[key];
      if (Number.isFinite(value)) element.textContent = number.format(value);
    });

    const snapshotDate = document.getElementById("scholarUpdated");
    if (snapshotDate && scholarMetrics.lastUpdated) {
      snapshotDate.dateTime = scholarMetrics.lastUpdated;
      snapshotDate.textContent = new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
        timeZone: "UTC"
      }).format(new Date(scholarMetrics.lastUpdated));
    }

    const currentYear = document.getElementById("currentYear");
    if (currentYear) currentYear.textContent = new Date().getFullYear();
  });
})();
