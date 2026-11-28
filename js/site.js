(() => {
  "use strict";

  const number = new Intl.NumberFormat("en");

  const I18N = {
    en: {
      pageTitle: "Yiyan Zhang | Multimodal Remote Sensing",
      langToggle: "中文",
      langToggleAria: "Switch to Chinese",
      skip: "Skip to content",
      menu: "Menu",
      close: "Close",
      navAbout: "About",
      navHighlights: "Highlights",
      navPublications: "Publications",
      navService: "Service",
      navGallery: "Gallery",
      navContact: "Contact",
      eyebrow: "Faculty Member · Nantong University",
      heroRole: "Machine Learning for Multimodal Remote Sensing",
      bio1: 'I am a faculty member at the <a href="https://ai.ntu.edu.cn/" target="_blank" rel="noopener noreferrer">School of Artificial Intelligence and Computer Science, Nantong University</a>, and a member of the <a href="http://www.uaibc.com/" target="_blank" rel="noopener noreferrer">Uncertainty Artificial Intelligence and Brain Cognition Research Team</a> led by <a href="https://weiping-ding.github.io/" target="_blank" rel="noopener noreferrer">Prof. Weiping Ding</a>.',
      bio2: 'I received my Ph.D. from Hohai University under the supervision of <a href="https://jszy.hhu.edu.cn/ghm/" target="_blank" rel="noopener noreferrer">Prof. Hongmin Gao</a> and <a href="https://jszy.hhu.edu.cn/lcm/" target="_blank" rel="noopener noreferrer">Prof. Chenming Li</a>.',
      interestsLabel: "Research Interests",
      topic1: "Hyperspectral & LiDAR Fusion",
      topic2: "Change Detection",
      topic3: "Efficient Deep Learning",
      linkEmail: "Email",
      linkWechat: "WeChat",
      metricCitations: "Citations",
      metricHIndex: "h-index",
      metricI10: "i10-index",
      metricPubs: "Publications",
      syncedPrefix: "Synced",
      highlightsTitle: "Recent Highlights",
      news1: "First-author paper <em>Seed-to-Semantics</em> published in <strong>IEEE Transactions on Image Processing</strong> (Vol. 35).",
      news2: "Book chapter <em>Lightweight Models for Hyperspectral Image Classification</em> published in Wiley's <em>Machine-Learning-Based Hyperspectral Image Processing</em>.",
      news3: "Two first-author Mamba fusion papers (<em>AMSFN</em> &amp; <em>E-Mamba</em>) published in <strong>Information Fusion</strong> (Vols. 125–126).",
      news4: "Presented <em>DualMamba</em> at <strong>IEEE IGARSS 2025</strong>; three <em>IEEE TGRS</em> works recognized as <strong>ESI Highly Cited</strong>.",
      backgroundTitle: "Academic Background",
      timePresent: "Present",
      roleFaculty: "Faculty Member",
      orgNTU: "School of Artificial Intelligence and Computer Science, Nantong University",
      teamNTU: "UAIBC Research Team · Led by Prof. Weiping Ding",
      timePhd: "Ph.D.",
      rolePhd: "Doctor of Engineering",
      orgHHU: "Hohai University",
      advisorsHHU: "Supervised by Prof. Hongmin Gao & Prof. Chenming Li",
      pubsTitle: "Publications",
      pubsSubtitle: "Representative works with architecture diagrams, plus full searchable bibliography.",
      scholarProfileLink: "Google Scholar Profile ↗",
      filterSelected: "Selected",
      filterAll: "All",
      filterFirst: "First Author",
      filterCo: "Co-authored",
      sortLabel: "Sort publications",
      sortDefault: "Sort: Featured",
      sortYear: "Sort: Newest",
      sortCitations: "Sort: Most Cited",
      searchPlaceholder: (total) => `Search all ${total} papers…`,
      groupSelected: "Selected First-Author Works",
      groupFirst: "First-Author Publications",
      groupCo: "Co-Authored Publications",
      groupAllSorted: (mode) => mode === "citations" ? "Publications by Citations" : "Publications by Year",
      countSelected: (shown, total) => `Highlighting ${shown} representative works with architecture previews (${total} total publications)`,
      countSearch: (shown, total, query) => `Found ${shown} of ${total} publications matching "${query}"`,
      countAll: (total) => `Showing all ${total} publications`,
      countFiltered: (shown, total) => `Showing ${shown} of ${total} publications`,
      emptyResults: "No publications match the current filter.",
      browseAll: (total) => `Browse all ${total} publications →`,
      actionPaper: "Paper",
      actionCode: "Code",
      actionFigure: "Figure",
      actionZoom: "Zoom",
      citationSingular: "citation",
      citationPlural: "citations",
      copy: "Copy",
      copied: "Copied",
      failed: "Failed",
      serviceTitle: "Academic Service",
      serviceNote: "Peer reviewer for international journals in remote sensing, machine learning, and information fusion.",
      galleryTitle: "Research Life",
      gallerySubtitle: "Academic exchange & lab moments",
      gal1: "Research group",
      gal2: "Academic exchange",
      gal3: "Conference moment",
      gal4: "Research community",
      gal5: "Campus life",
      gal6: "Shared moments",
      contactTitle: "Contact",
      contactNote: "Welcome inquiries regarding research collaboration and academic exchange.",
      footerOwner: "Yiyan Zhang · Nantong University",
      backToTop: "Back to top ↑",
      wechatNote: "Scan the QR code to connect on WeChat."
    },
    zh: {
      pageTitle: "张亦严 | 多模态遥感与机器学习",
      langToggle: "EN",
      langToggleAria: "Switch to English",
      skip: "跳至正文",
      menu: "菜单",
      close: "关闭",
      navAbout: "简介",
      navHighlights: "动态",
      navPublications: "论文",
      navService: "学术服务",
      navGallery: "科研生活",
      navContact: "联系",
      eyebrow: "南通大学 · 教师",
      heroRole: "面向多模态遥感影像解译的机器学习方法",
      bio1: '现任<a href="https://ai.ntu.edu.cn/" target="_blank" rel="noopener noreferrer">南通大学人工智能与计算机学院</a>教师，隶属<a href="https://weiping-ding.github.io/" target="_blank" rel="noopener noreferrer">丁卫平教授</a>领衔的<a href="http://www.uaibc.com/" target="_blank" rel="noopener noreferrer">不确定性人工智能与脑认知研究团队（UAIBC）</a>。',
      bio2: '于河海大学获工学博士学位，师从<a href="https://jszy.hhu.edu.cn/ghm/" target="_blank" rel="noopener noreferrer">高红民教授</a>与<a href="https://jszy.hhu.edu.cn/lcm/" target="_blank" rel="noopener noreferrer">李臣明教授</a>。',
      interestsLabel: "研究方向",
      topic1: "高光谱与激光雷达融合",
      topic2: "变化检测",
      topic3: "高效深度学习",
      linkEmail: "邮箱",
      linkWechat: "微信",
      metricCitations: "总引用",
      metricHIndex: "h 指数",
      metricI10: "i10 指数",
      metricPubs: "论文总数",
      syncedPrefix: "同步于",
      highlightsTitle: "近期动态",
      news1: "第一作者论文 <em>Seed-to-Semantics</em> 发表于 <strong>IEEE Transactions on Image Processing</strong>（Vol. 35）。",
      news2: "参编英文学术专著章节 <em>Lightweight Models for Hyperspectral Image Classification</em> 由 <strong>Wiley</strong> 正式出版。",
      news3: "两篇第一作者 Mamba 融合论文（<em>AMSFN</em> 与 <em>E-Mamba</em>）发表于 <strong>Information Fusion</strong>（Vols. 125–126）。",
      news4: "在 <strong>IEEE IGARSS 2025</strong> 报告 <em>DualMamba</em>；3 篇 <em>IEEE TGRS</em> 论文入选 <strong>ESI 高被引论文</strong>。",
      backgroundTitle: "学术经历",
      timePresent: "至今",
      roleFaculty: "专任教师",
      orgNTU: "南通大学 · 人工智能与计算机学院",
      teamNTU: "不确定性人工智能与脑认知研究团队（丁卫平教授）",
      timePhd: "博士",
      rolePhd: "工学博士",
      orgHHU: "河海大学",
      advisorsHHU: "导师：高红民教授、李臣明教授",
      pubsTitle: "学术论文",
      pubsSubtitle: "默认呈现含模型架构图预览的代表作，可一键切换查看全部 30 篇论文并支持多维度排序与检索。",
      scholarProfileLink: "Google Scholar 主页 ↗",
      filterSelected: "代表作",
      filterAll: "全部",
      filterFirst: "第一作者",
      filterCo: "合作论文",
      sortLabel: "论文排序",
      sortDefault: "排序：默认精选",
      sortYear: "排序：最新发表",
      sortCitations: "排序：引用最多",
      searchPlaceholder: (total) => `检索全部 ${total} 篇论文（标题、作者、期刊、年份）…`,
      groupSelected: "代表性第一作者成果",
      groupFirst: "第一作者论文",
      groupCo: "合作发表成果",
      groupAllSorted: (mode) => mode === "citations" ? "全部成果（按引用量排序）" : "全部成果（按发表年份排序）",
      countSelected: (shown, total) => `当前展示 ${shown} 篇含架构图预览的代表作（共收录 ${total} 篇学术成果）`,
      countSearch: (shown, total, query) => `共检索到 ${shown} / ${total} 篇匹配 “${query}” 的成果`,
      countAll: (total) => `显示全部 ${total} 篇学术成果`,
      countFiltered: (shown, total) => `当前显示 ${shown} / ${total} 篇学术成果`,
      emptyResults: "没有找到符合当前筛选条件的论文。",
      browseAll: (total) => `查看全部 ${total} 篇学术成果 →`,
      actionPaper: "原文",
      actionCode: "代码",
      actionFigure: "架构图",
      actionZoom: "放大",
      citationSingular: "次引用",
      citationPlural: "次引用",
      copy: "复制",
      copied: "已复制",
      failed: "失败",
      serviceTitle: "学术服务",
      serviceNote: "担任遥感、机器学习与信息融合领域多个国际权威期刊审稿人。",
      galleryTitle: "科研生活",
      gallerySubtitle: "学术交流与课题组剪影",
      gal1: "课题组合影",
      gal2: "学术交流",
      gal3: "会议瞬间",
      gal4: "科研同行",
      gal5: "校园生活",
      gal6: "难忘时刻",
      contactTitle: "联系方式",
      contactNote: "欢迎就科研合作、学术交流与相关研究方向来信联系。",
      footerOwner: "张亦严 · 南通大学",
      backToTop: "返回顶部 ↑",
      wechatNote: "微信扫描下方二维码添加联系。"
    }
  };

  let currentLang = detectInitialLang();
  let renderPublicationsFn = () => {};

  function detectInitialLang() {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param === "zh" || param === "en") return param;
      const saved = localStorage.getItem("site-lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "en";
  }

  function t(key) {
    return I18N[currentLang][key] ?? I18N.en[key] ?? "";
  }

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
      actions.push(`<a href="${escapeHtml(paperUrl)}" target="_blank" rel="noopener noreferrer">${paper.doi ? "DOI" : escapeHtml(t("actionPaper"))}</a>`);
    }
    if (paper.code) {
      actions.push(`<a href="${escapeHtml(paper.code)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("actionCode"))}</a>`);
    }
    if (paper.hasModelImage && paper.modelImage) {
      actions.push(`<button type="button" data-model-image="${escapeHtml(paper.modelImage)}" data-model-alt="${escapeHtml(paper.modelImageAlt || paper.title)}">${escapeHtml(t("actionFigure"))}</button>`);
    }
    actions.push(`<button type="button" data-bibtex-toggle="${paper.id}" aria-expanded="false" aria-controls="bibtex-${paper.id}">BibTeX</button>`);

    if (Number.isFinite(paper.citations) && paper.citations > 0) {
      const scholarUrl = paper.scholarUrl || `https://scholar.google.com/scholar?q=${encodeURIComponent(paper.title)}`;
      const label = paper.citations === 1 ? t("citationSingular") : t("citationPlural");
      const spacer = currentLang === "zh" ? "" : " ";
      actions.push(`<a class="action-citations" href="${escapeHtml(scholarUrl)}" target="_blank" rel="noopener noreferrer" title="Google Scholar">${number.format(paper.citations)}${spacer}${escapeHtml(label)} ↗</a>`);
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
            <button type="button" class="bibtex-copy" data-copy-bibtex="${paper.id}">${escapeHtml(t("copy"))}</button>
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
          <span class="thumb-hint" aria-hidden="true">${escapeHtml(t("actionZoom"))}</span>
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
    const count = document.getElementById("publicationCount");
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

    function updateFilterChrome() {
      const labels = {
        selected: t("filterSelected"),
        all: t("filterAll"),
        first: t("filterFirst"),
        co: t("filterCo")
      };
      toolbar.querySelectorAll("[data-filter-label]").forEach((el) => {
        const key = el.dataset.filterLabel;
        el.innerHTML = `${escapeHtml(labels[key])} <em class="filter-count">${filterCounts[key]}</em>`;
      });
      search.placeholder = t("searchPlaceholder")(allPapers.length);
      if (showAllButton) {
        showAllButton.textContent = t("browseAll")(allPapers.length);
      }
    }

    function render() {
      updateFilterChrome();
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
              <h3 id="publications-selected">${escapeHtml(t("groupSelected"))}</h3>
              <span>${featured.length}</span>
            </div>
            ${featured.map(featuredPublicationItem).join("")}
          </section>`;
        count.textContent = t("countSelected")(featured.length, allPapers.length);
        if (footer) footer.hidden = false;
        return;
      }

      if (footer) footer.hidden = true;
      const effectiveFilter = filter === "selected" ? "all" : filter;

      // When viewing All under Year or Citations sort, render one unified ranked list so the sort order is strictly preserved.
      if (effectiveFilter === "all" && sortMode !== "default") {
        const visible = ordered.filter((paper) => matchesQuery(paper, terms));
        if (!visible.length) {
          container.innerHTML = `<p class="empty-results">${escapeHtml(t("emptyResults"))}</p>`;
        } else {
          container.innerHTML = `
            <section class="publication-group" aria-labelledby="publications-sorted">
              <div class="group-heading">
                <h3 id="publications-sorted">${escapeHtml(t("groupAllSorted")(sortMode))}</h3>
                <span>${visible.length}</span>
              </div>
              ${visible.map(publicationItem).join("")}
            </section>`;
        }
        count.textContent = terms.length
          ? t("countSearch")(visible.length, allPapers.length, search.value.trim())
          : t("countAll")(allPapers.length);
        return;
      }

      const groups = [
        { key: "first", title: t("groupFirst"), papers: ordered.filter((paper) => isYiyanZhangFirstAuthor(paper.authors)) },
        { key: "co", title: t("groupCo"), papers: ordered.filter((paper) => !isYiyanZhangFirstAuthor(paper.authors)) }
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
                <h3 id="publications-${key}">${escapeHtml(title)}</h3>
                <span>${visible.length}</span>
              </div>
              ${visible.map(publicationItem).join("")}
            </section>`;
        }).join("");

      if (terms.length) {
        count.textContent = t("countSearch")(matches, allPapers.length, search.value.trim());
      } else {
        count.textContent = matches === allPapers.length
          ? t("countAll")(allPapers.length)
          : t("countFiltered")(matches, allPapers.length);
      }

      if (!matches) {
        container.innerHTML = `<p class="empty-results">${escapeHtml(t("emptyResults"))}</p>`;
      }
    }

    renderPublicationsFn = render;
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
          bibCopy.textContent = t("copied");
          bibCopy.classList.add("is-copied");
          setTimeout(() => {
            bibCopy.textContent = t("copy");
            bibCopy.classList.remove("is-copied");
          }, 1800);
        } catch {
          bibCopy.textContent = t("failed");
        }
      }
    });

    render();
  }

  function updateSnapshotDate() {
    const snapshotDate = document.getElementById("scholarUpdated");
    if (!snapshotDate || !scholarMetrics.lastUpdated) return;
    snapshotDate.dateTime = scholarMetrics.lastUpdated;
    const locale = currentLang === "zh" ? "zh-CN" : "en-GB";
    snapshotDate.textContent = new Intl.DateTimeFormat(locale, {
      dateStyle: currentLang === "zh" ? "long" : "medium",
      timeZone: "UTC"
    }).format(new Date(scholarMetrics.lastUpdated));
  }

  function applyLanguage(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = t("pageTitle");

    const toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.textContent = t("langToggle");
      toggle.setAttribute("aria-label", t("langToggleAria"));
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t(el.dataset.i18n);
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const value = t(el.dataset.i18nHtml);
      if (typeof value === "string") el.innerHTML = value;
    });

    updateSnapshotDate();
    renderPublicationsFn();

    try {
      localStorage.setItem("site-lang", currentLang);
    } catch {
      // Ignore storage access errors
    }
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
      menuButton.textContent = open ? t("close") : t("menu");
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = t("menu");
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
        if (!trigger) return;
        const caption = trigger.dataset.galleryKey ? t(trigger.dataset.galleryKey) : (trigger.dataset.galleryCaption || "");
        openImage(trigger.dataset.galleryImage, caption);
      });
    }

    const copyEmailButton = document.getElementById("copyEmailButton");
    if (copyEmailButton) {
      copyEmailButton.addEventListener("click", async () => {
        try {
          await copyText(copyEmailButton.dataset.copyText || "");
          copyEmailButton.textContent = t("copied");
          copyEmailButton.classList.add("is-copied");
          setTimeout(() => {
            copyEmailButton.textContent = t("copy");
            copyEmailButton.classList.remove("is-copied");
          }, 1800);
        } catch {
          copyEmailButton.textContent = t("failed");
        }
      });
    }

    const langToggle = document.getElementById("langToggle");
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "zh" : "en");
      });
    }

    document.querySelectorAll("[data-metric]").forEach((element) => {
      const key = element.dataset.metric;
      const value = key === "publications" && Array.isArray(papersData)
        ? papersData.length
        : scholarMetrics[key];
      if (Number.isFinite(value)) element.textContent = number.format(value);
    });

    const currentYear = document.getElementById("currentYear");
    if (currentYear) currentYear.textContent = new Date().getFullYear();

    applyLanguage(currentLang);
  });

  window.addEventListener("load", () => {
    setTimeout(loadEnhancementFonts, 120);
  });
})();
