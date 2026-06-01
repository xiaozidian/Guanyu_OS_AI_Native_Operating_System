(function () {
  const data = window.GUIDEBOOK_DATA;
  const versionId = document.body.dataset.version;
  const version = data.versions.find((item) => item.id === versionId) || data.versions[0];
  const state = { query: "", filter: false };

  const $ = (selector, root = document) => root.querySelector(selector);

  function normalize(value) {
    return String(value || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function searchTerms(query) {
    return normalize(query).split(" ").filter(Boolean).slice(0, 8);
  }

  function highlightEscaped(escaped, terms) {
    if (!terms.length) return escaped;
    const pattern = terms
      .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .filter(Boolean)
      .join("|");
    if (!pattern) return escaped;
    return escaped.replace(new RegExp(pattern, "gi"), (match) => `<mark>${match}</mark>`);
  }

  function formatInline(value, terms = []) {
    const source = String(value ?? "");
    const parts = source.split(/(https?:\/\/[^\s，。；）)]+)/g);
    return parts
      .map((part) => {
        if (/^https?:\/\//.test(part)) {
          const safe = escapeHtml(part);
          return `<a href="${safe}" target="_blank" rel="noreferrer">${highlightEscaped(safe, terms)}</a>`;
        }
        return highlightEscaped(escapeHtml(part), terms);
      })
      .join("");
  }

  function flattenBlockText(block) {
    if (block.type === "table") return block.rows.flat().join(" ");
    return block.text || "";
  }

  function sectionText(section) {
    return [section.title, ...section.blocks.map(flattenBlockText)].join(" ");
  }

  function displayNumber(title, fallback) {
    const numbered = String(title || "").match(/^\s*(\d+)/);
    if (numbered) return numbered[1].padStart(2, "0");
    if (String(title || "").startsWith("附录 A")) return "A";
    if (String(title || "").startsWith("附录 B")) return "B";
    if (String(title || "").includes("目录")) return "TOC";
    if (String(title || "").includes("版本记录")) return "V";
    return fallback;
  }

  function buildSections() {
    const sections = [];
    let current = {
      id: "preface",
      number: "00",
      title: data.title,
      blocks: [],
      h2: [],
    };
    sections.push(current);

    for (const block of data.blocks) {
      if (block.type === "title" || block.type === "subtitle") continue;
      if (block.type === "heading1") {
        const fallback = String(sections.length).padStart(2, "0");
        current = {
          id: block.id,
          number: displayNumber(block.text, fallback),
          title: block.text,
          blocks: [],
          h2: [],
        };
        sections.push(current);
        continue;
      }
      if (block.type === "heading2") current.h2.push({ id: block.id, title: block.text });
      current.blocks.push(block);
    }
    return sections.filter((section) => {
      const title = String(section.title || "").trim();
      return (section.blocks.length || section.id !== "preface") && title !== "目录" && !title.includes("90 天落地路线");
    });
  }

  const sections = buildSections();

  function matches(section, terms) {
    if (!terms.length) return true;
    const text = normalize(sectionText(section));
    return terms.every((term) => text.includes(term));
  }

  function matchCount(section, terms) {
    if (!terms.length) return 0;
    const text = normalize(sectionText(section));
    return terms.reduce((total, term) => {
      let count = 0;
      let pos = text.indexOf(term);
      while (pos !== -1) {
        count += 1;
        pos = text.indexOf(term, pos + Math.max(term.length, 1));
      }
      return total + count;
    }, 0);
  }

  function snippet(section, terms) {
    const text = sectionText(section).replace(/\s+/g, " ").trim();
    if (!terms.length) return text.slice(0, 86);
    const lowered = normalize(text);
    const positions = terms.map((term) => lowered.indexOf(term)).filter((pos) => pos >= 0);
    const first = positions.length ? Math.min(...positions) : 0;
    const start = Math.max(0, first - 34);
    return `${start > 0 ? "..." : ""}${text.slice(start, start + 128)}${start + 128 < text.length ? "..." : ""}`;
  }

  function renderTable(block, terms) {
    const rows = block.rows || [];
    if (rows.length === 1 && rows[0].length === 1) {
      const lines = String(rows[0][0] || "").split(/\n+/).map((line) => line.trim()).filter(Boolean);
      const title = lines.shift() || "重点";
      return `<aside class="callout">
        <div class="callout-title">${formatInline(title, terms)}</div>
        <div class="callout-body">${formatInline(lines.join(" "), terms)}</div>
      </aside>`;
    }

    const header = rows[0] || [];
    const body = rows.slice(1);
    const renderCell = (cell, tag) => {
      const lines = String(cell || "").split(/\n+/).map((line) => line.trim()).filter(Boolean);
      const html = lines.length
        ? lines.map((line) => `<div class="cell-line">${formatInline(line, terms)}</div>`).join("")
        : "";
      return `<${tag}>${html}</${tag}>`;
    };
    return `<div class="table-wrap" role="region" aria-label="表格">
      <table class="block-table">
        <thead><tr>${header.map((cell) => renderCell(cell, "th")).join("")}</tr></thead>
        <tbody>${body.map((row) => `<tr>${row.map((cell) => renderCell(cell, "td")).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>`;
  }

  function renderBlocks(blocks, terms) {
    let html = "";
    let i = 0;
    while (i < blocks.length) {
      const block = blocks[i];
      if (block.type === "list") {
        const listType = block.listType === "number" ? "ol" : "ul";
        const items = [];
        while (i < blocks.length && blocks[i].type === "list" && (blocks[i].listType === block.listType)) {
          items.push(`<li>${formatInline(blocks[i].text, terms)}</li>`);
          i += 1;
        }
        html += `<${listType} class="doc-list doc-list-cards">${items.join("")}</${listType}>`;
        continue;
      }
      if (block.type === "heading2") {
        html += `<h3 id="${block.id}">${formatInline(block.text, terms)}</h3>`;
      } else if (block.type === "paragraph" || block.type === "meta") {
        html += `<p class="doc-paragraph">${formatInline(block.text, terms)}</p>`;
      } else if (block.type === "table") {
        html += renderTable(block, terms);
      }
      i += 1;
    }
    return html;
  }

  function renderToc() {
    const toc = $("#tocList");
    toc.innerHTML = sections
      .map((section) => {
        const children = section.h2
          .map((h2) => `<li class="toc-h2"><a href="#${h2.id}">${escapeHtml(h2.title)}</a></li>`)
          .join("");
        return `<li class="toc-h1"><a href="#${section.id}" data-toc="${section.id}">${escapeHtml(section.title)}</a></li>${children}`;
      })
      .join("");
  }

  function renderStats() {
    const renderedTables = sections.reduce((total, section) => total + section.blocks.filter((block) => block.type === "table").length, 0);
    const renderedTopics = sections.reduce((total, section) => total + section.h2.length, 0);
    const faqSection = sections.find((section) => section.title.includes("FAQ"));
    const faqRows = faqSection ? faqSection.blocks
      .filter((block) => block.type === "table")
      .reduce((total, block) => total + Math.max(0, (block.rows || []).length - 1), 0) : data.stats.faqRows;
    $("#stats").innerHTML = `
      <div class="mini-stat"><strong>${sections.length}</strong><span>内容区</span></div>
      <div class="mini-stat"><strong>${renderedTables}</strong><span>原文表格</span></div>
      <div class="mini-stat"><strong>${renderedTopics}</strong><span>二级主题</span></div>
      <div class="mini-stat"><strong>${faqRows}</strong><span>FAQ 条目</span></div>
    `;
  }

  function renderAssets() {
    const visualAssets = $("#visualAssets");
    visualAssets.innerHTML = "";
    visualAssets.hidden = true;
    visualAssets.setAttribute("aria-hidden", "true");
  }

  function renderContent() {
    const terms = searchTerms(state.query);
    const content = $("#content");
    const rendered = sections
      .filter((section) => !state.filter || matches(section, terms))
      .map((section) => {
        const isDimmed = terms.length && !matches(section, terms);
        return `<section class="content-section ${isDimmed ? "is-dimmed" : ""}" id="${section.id}" data-section-id="${section.id}">
          <div class="section-eyebrow">
            <span class="section-number">${section.number}</span>
            <button class="section-link" type="button" data-copy="${section.id}">复制链接</button>
          </div>
          <h2>${formatInline(section.title, terms)}</h2>
          ${renderBlocks(section.blocks, terms)}
        </section>`;
      })
      .join("");

    content.innerHTML = rendered || `<div class="content-section is-visible"><div class="empty-state">没有匹配内容。</div></div>`;
    observeSections();
  }

  function renderResults() {
    const terms = searchTerms(state.query);
    const status = $("#searchStatus");
    const list = $("#searchResults");
    if (!terms.length) {
      status.textContent = "全文可查";
      list.innerHTML = `<div class="empty-state">已加载 ${data.stats.blocks} 个内容块。</div>`;
      return;
    }
    const results = sections
      .map((section) => ({ section, count: matchCount(section, terms) }))
      .filter((item) => item.count > 0)
      .sort((a, b) => b.count - a.count);
    status.textContent = `${results.length} 个章节`;
    list.innerHTML = results.length
      ? results
          .map(({ section, count }) => `<button class="result-item" type="button" data-jump="${section.id}">
              <div class="result-title">${formatInline(section.title, terms)} · ${count}</div>
              <div class="result-snippet">${formatInline(snippet(section, terms), terms)}</div>
            </button>`)
          .join("")
      : `<div class="empty-state">没有匹配内容。</div>`;
  }

  let sectionObserver;
  function observeSections() {
    if (sectionObserver) sectionObserver.disconnect();
    const cards = Array.from(document.querySelectorAll(".content-section"));
    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const id = entry.target.dataset.sectionId;
            document.querySelectorAll(".toc-list a").forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: 0.02 }
    );
    cards.forEach((card) => sectionObserver.observe(card));
    requestAnimationFrame(() => cards.slice(0, 2).forEach((card) => card.classList.add("is-visible")));
  }

  function updateProgress() {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const value = Math.min(100, (doc.scrollTop / max) * 100);
    $("#progressBar").style.width = `${value}%`;
  }

  function applySearch() {
    renderContent();
    renderResults();
  }

  function bindEvents() {
    $("#searchInput").addEventListener("input", (event) => {
      state.query = event.target.value;
      applySearch();
    });
    $("#filterMatches").addEventListener("change", (event) => {
      state.filter = event.target.checked;
      applySearch();
    });
    $("#clearSearch").addEventListener("click", () => {
      state.query = "";
      $("#searchInput").value = "";
      applySearch();
      $("#searchInput").focus();
    });
    $("#backTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.addEventListener("click", async (event) => {
      const jump = event.target.closest("[data-jump]");
      if (jump) {
        document.getElementById(jump.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const copy = event.target.closest("[data-copy]");
      if (copy) {
        const url = `${location.href.split("#")[0]}#${copy.dataset.copy}`;
        try {
          await navigator.clipboard.writeText(url);
          copy.textContent = "已复制";
          setTimeout(() => (copy.textContent = "复制链接"), 1300);
        } catch (_) {
          location.hash = copy.dataset.copy;
        }
      }
    });
    window.addEventListener("scroll", updateProgress, { passive: true });
  }

  function scrollToHashTarget(retries = 24) {
    const id = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!id) return;
    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      return;
    }
    if (retries > 0) {
      setTimeout(() => scrollToHashTarget(retries - 1), 80);
    }
  }

  function settleHashTarget() {
    scrollToHashTarget();
    [120, 360, 720, 1200].forEach((delay) => {
      setTimeout(() => scrollToHashTarget(0), delay);
    });
  }

  function boot() {
    document.title = `Guanyu OS · ${data.title}`;
    document.body.classList.add("appearance-light", "text-large");
    const versionName = $("#versionName");
    if (versionName) versionName.textContent = "Guanyu OS";
    $("#heroKicker").textContent = "Guanyu OS - AI Native Operating System";
    $("#heroTitle").textContent = data.title;
    $("#heroSubtitle").textContent = data.subtitle;
    $("#heroMeta").innerHTML = data.meta.map((item) => `<span class="meta-pill">${escapeHtml(item)}</span>`).join("");
    $("#footerMeta").textContent = `${data.sourceFile} · 构建时间 ${data.buildTime}`;
    renderAssets();
    renderToc();
    renderStats();
    renderContent();
    renderResults();
    bindEvents();
    updateProgress();
    settleHashTarget();
    window.addEventListener("load", settleHashTarget, { once: true });
    window.addEventListener("hashchange", settleHashTarget);
  }

  boot();
})();
