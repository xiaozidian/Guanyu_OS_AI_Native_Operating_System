(function () {
  const data = window.GUIDEBOOK_DATA;
  const mode = document.body.dataset.experience;
  const exp = window.EXTRA_EXPERIENCE;
  const root = document.getElementById("experienceRoot");
  const drawer = document.getElementById("sourceDrawer");
  const drawerBody = document.getElementById("drawerBody");

  const ROLE_CONFIGS = [
    { id: "all", label: "全员", desc: "定义、数据安全、知识库、FAQ、培训。", terms: ["AI native", "数据", "知识库", "FAQ", "培训"] },
    { id: "exec", label: "管理层", desc: "建设原则、指标、90 天路线、治理边界。", terms: ["建设原则", "指标", "90 天", "治理", "风险"] },
    { id: "dri", label: "AI / Function DRI", desc: "DRI、Loop、Company Brain、维护机制。", terms: ["DRI", "AI Loop", "Company Brain", "维护机制"] },
    { id: "reviewer", label: "Reviewer", desc: "Quality Gate、风险等级、输出审核。", terms: ["Quality Gate", "风险等级", "审核", "不通过"] },
    { id: "agent", label: "Agent Owner", desc: "AgentOps、权限、日志、测试、停用。", terms: ["Agent", "权限", "日志", "测试", "停用"] },
    { id: "data", label: "Data Owner", desc: "数据源、权限、引用、QA、更新。", terms: ["数据源", "权限", "引用", "QA", "更新"] },
  ];

  const MAP_NODES = [
    { label: "Company Brain", terms: ["Company Brain", "知识库", "可查询"] },
    { label: "AI Loop", terms: ["AI Loop", "Trigger", "Write-back"] },
    { label: "Agent", terms: ["Agent", "AgentOps", "agent"] },
    { label: "DRI", terms: ["DRI", "责任", "owner"] },
    { label: "Quality Gate", terms: ["Quality Gate", "审核", "风险"] },
    { label: "90 天", terms: ["90 天", "路线", "阶段"] },
    { label: "FAQ", terms: ["FAQ", "问题", "回答"] },
    { label: "模板", terms: ["模板", "清单", "最低字段"] },
  ];

  let deckIndex = 0;
  let currentReader = "preface";
  let currentRole = "all";
  let currentNode = MAP_NODES[0];

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function norm(value) {
    return String(value || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function idFor(text, index, prefix) {
    const number = String(text || "").match(/^\s*(\d+(?:\.\d+)*)/);
    if (number) return `${prefix}-${String(index).padStart(2, "0")}-${number[1].replace(/\./g, "-")}`;
    if (String(text || "").startsWith("附录 A")) return `${prefix}-${String(index).padStart(2, "0")}-a`;
    if (String(text || "").startsWith("附录 B")) return `${prefix}-${String(index).padStart(2, "0")}-b`;
    return `${prefix}-${String(index).padStart(2, "0")}`;
  }

  function buildSections() {
    const sections = [];
    let current = { id: "preface", title: data.title, number: "00", blocks: [], h2: [] };
    sections.push(current);
    let h1 = 0;
    let h2 = 0;
    for (const block of data.blocks) {
      if (block.type === "title" || block.type === "subtitle") continue;
      if (block.type === "heading1") {
        h1 += 1;
        const number = String(block.text).match(/^\s*(\d+)/)?.[1] || (block.text.includes("附录 A") ? "A" : block.text.includes("附录 B") ? "B" : block.text.includes("目录") ? "TOC" : block.text.includes("版本记录") ? "V" : String(h1).padStart(2, "0"));
        current = { id: block.id || idFor(block.text, h1, "section"), title: block.text, number, blocks: [], h2: [] };
        sections.push(current);
        continue;
      }
      if (block.type === "heading2") {
        h2 += 1;
        const topic = { id: block.id || idFor(block.text, h2, "topic"), title: block.text };
        current.h2.push(topic);
      }
      current.blocks.push(block);
    }
    return sections;
  }

  const sections = buildSections();
  const contentSections = sections.filter((s) => s.id !== "preface" || s.blocks.length);

  function blockText(block) {
    if (block.type === "table") return (block.rows || []).flat().join(" ");
    return block.text || "";
  }

  function sectionText(section) {
    return [section.title, ...section.blocks.map(blockText)].join(" ");
  }

  function termsFrom(q) {
    if (Array.isArray(q)) return q.map(norm).filter(Boolean);
    return norm(q).split(" ").filter(Boolean);
  }

  function matches(section, terms) {
    if (!terms.length) return true;
    const text = norm(sectionText(section));
    return terms.some((term) => text.includes(term));
  }

  function score(section, terms) {
    const text = norm(sectionText(section));
    return terms.reduce((total, term) => total + (text.includes(term) ? 1 : 0), 0);
  }

  function search(q, limit = 8) {
    const terms = termsFrom(q);
    if (!terms.length) return contentSections.slice(0, limit);
    return contentSections
      .map((section) => ({ section, score: score(section, terms) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((item) => item.section);
  }

  function snippet(section, terms) {
    const text = sectionText(section).replace(/\s+/g, " ").trim();
    const lower = norm(text);
    const pos = termsFrom(terms).map((term) => lower.indexOf(term)).filter((p) => p >= 0).sort((a, b) => a - b)[0] || 0;
    const start = Math.max(0, pos - 42);
    return `${start ? "..." : ""}${text.slice(start, start + 142)}${start + 142 < text.length ? "..." : ""}`;
  }

  function inline(value, terms = []) {
    const termList = termsFrom(terms);
    const raw = esc(value);
    const linked = raw.replace(/(https?:\/\/[^\s，。；）)]+)/g, '<a href="$1" target="_blank" rel="noreferrer">$1</a>');
    if (!termList.length) return linked;
    const pattern = termList.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    if (!pattern) return linked;
    return linked.replace(new RegExp(pattern, "gi"), (m) => `<mark>${m}</mark>`);
  }

  function renderTable(block, terms = []) {
    const rows = block.rows || [];
    if (!rows.length) return "";
    if (rows.length === 1 && rows[0].length === 1) {
      const parts = String(rows[0][0] || "").split(/\n+/).map((x) => x.trim()).filter(Boolean);
      const title = parts.shift() || "重点";
      return `<aside class="callout"><strong>${inline(title, terms)}</strong><div>${inline(parts.join(" "), terms)}</div></aside>`;
    }
    const cell = (tag, value) => {
      const lines = String(value || "").split(/\n+/).map((line) => line.trim()).filter(Boolean);
      return `<${tag}>${lines.map((line) => `<div class="cell-line">${inline(line, terms)}</div>`).join("")}</${tag}>`;
    };
    return `<div class="table-wrap"><table class="doc-table"><thead><tr>${rows[0].map((x) => cell("th", x)).join("")}</tr></thead><tbody>${rows.slice(1).map((row) => `<tr>${row.map((x) => cell("td", x)).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  function renderBlocks(blocks, terms = []) {
    let html = "";
    let i = 0;
    while (i < blocks.length) {
      const block = blocks[i];
      if (block.type === "list") {
        const tag = block.listType === "number" ? "ol" : "ul";
        const items = [];
        while (i < blocks.length && blocks[i].type === "list" && blocks[i].listType === block.listType) {
          items.push(`<li>${inline(blocks[i].text, terms)}</li>`);
          i += 1;
        }
        html += `<${tag} class="doc-list">${items.join("")}</${tag}>`;
        continue;
      }
      if (block.type === "heading2") html += `<h3>${inline(block.text, terms)}</h3>`;
      if (block.type === "paragraph" || block.type === "meta") html += `<p class="doc-p">${inline(block.text, terms)}</p>`;
      if (block.type === "table") html += renderTable(block, terms);
      i += 1;
    }
    return html;
  }

  function renderSectionCard(section, terms = []) {
    return `<article class="card result-card" data-open-section="${section.id}">
      <div class="result-meta"><span>${esc(section.number)}</span><span>${section.blocks.filter((b) => b.type === "table").length} 表</span><span>${section.h2.length} 主题</span></div>
      <h3>${inline(section.title, terms)}</h3>
      <p>${inline(snippet(section, terms), terms)}</p>
    </article>`;
  }

  function findTableByHeader(header) {
    return data.blocks.find((block) => block.type === "table" && (block.rows?.[0] || []).includes(header));
  }

  function openSection(id, terms = []) {
    const section = sections.find((item) => item.id === id);
    if (!section) return;
    drawerBody.innerHTML = `<div class="drawer-head"><div><p class="muted">原文来源 · ${esc(section.number)}</p><h2>${inline(section.title, terms)}</h2></div><button class="ghost-btn" data-close-drawer>关闭</button></div>${renderBlocks(section.blocks, terms)}`;
    drawer.classList.add("is-open");
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawerBody.innerHTML = "";
  }

  function shell(title, desc, body) {
    root.innerHTML = `<section class="hero"><div><p class="hero-kicker">${esc(exp.id.toUpperCase())} · ${esc(exp.en)}</p><h1>${esc(title)}</h1><p>${esc(desc)}</p></div></section><section class="workspace">${body}</section>`;
  }

  function renderFinder() {
    const faq = findTableByHeader("问题");
    const questions = (faq?.rows || []).slice(1).map((row) => row[0]).filter(Boolean);
    shell(exp.cn, exp.concept, `<div class="finder-layout">
      <section class="surface card">
        <h2 class="section-title">先问问题，再看原文证据</h2>
        <div class="input-row"><input class="search-box" id="finderInput" placeholder="输入：Quality Gate、客户邮件、DRI、90 天、能不能上传敏感数据"><button class="primary-btn" id="finderGo">检索</button></div>
        <div class="chip-row" style="margin-top:14px">${["AI native 是不是让所有人都用 AI？", "没有来源的回答能不能用？", "什么情况下必须人工审核？", "什么是好的 AI Loop？"].map((q) => `<button class="pill-btn" data-fill-query="${esc(q)}">${esc(q)}</button>`).join("")}</div>
        <div class="result-list" id="finderResults" style="margin-top:18px"></div>
      </section>
      <aside class="surface answer-panel">
        <h2 class="section-title">FAQ 快速入口</h2>
        <div class="faq-grid">${questions.slice(0, 10).map((q) => `<button class="ghost-btn" data-fill-query="${esc(q)}">${esc(q)}</button>`).join("")}</div>
      </aside>
    </div>`);
    const input = document.getElementById("finderInput");
    const results = document.getElementById("finderResults");
    const update = () => {
      const q = input.value.trim() || "AI native Company Brain Quality Gate";
      const found = search(q, 12);
      results.innerHTML = found.length ? found.map((s) => renderSectionCard(s, q)).join("") : `<div class="card">没有命中，换一个关键词试试。</div>`;
    };
    document.getElementById("finderGo").addEventListener("click", update);
    input.addEventListener("input", update);
    update();
  }

  function renderMap() {
    const nodeButtons = MAP_NODES.map((node) => `<button class="node-btn" data-node="${esc(node.label)}">${esc(node.label)}</button>`).join("");
    shell(exp.cn, exp.concept, `<div class="map-stage">
      <section class="surface node-map">${nodeButtons}</section>
      <section class="surface map-results"><p class="muted" id="mapKicker"></p><h2 class="section-title" id="mapTitle"></h2><div class="result-list" id="mapResults"></div></section>
    </div>`);
    const update = (node) => {
      currentNode = node;
      document.getElementById("mapKicker").textContent = "点击系统节点查看对应原文";
      document.getElementById("mapTitle").textContent = node.label;
      document.getElementById("mapResults").innerHTML = search(node.terms, 8).map((s) => renderSectionCard(s, node.terms)).join("");
    };
    update(currentNode);
  }

  function renderTimeline() {
    const table = findTableByHeader("阶段");
    const rows = (table?.rows || []).slice(1);
    shell(exp.cn, exp.concept, `<section class="surface card">
      <h2 class="section-title">90 天不是排期，是依赖关系</h2>
      <div class="timeline-rail">${rows.map((row, idx) => `<article class="card phase-card" data-phase="${idx}"><div class="phase-period">${esc(row[1] || "")}</div><h3>${esc(row[0] || "")}</h3><p>${esc(row[2] || "")}</p></article>`).join("")}</div>
      <div class="surface phase-detail" id="phaseDetail"></div>
    </section>
    <section style="margin-top:20px"><h2 class="section-title">相关原文</h2><div class="result-list">${search(["90 天", "指标", "培训"], 6).map((s) => renderSectionCard(s, ["90 天", "指标", "培训"])).join("")}</div></section>`);
    const detail = document.getElementById("phaseDetail");
    const show = (idx) => {
      const row = rows[idx] || rows[0];
      detail.innerHTML = `<p class="muted">${esc(row[1] || "")}</p><h2 class="section-title">${esc(row[0] || "")}</h2><div class="grid-2"><div class="card"><h3>主要动作</h3><p>${esc(row[2] || "")}</p></div><div class="card"><h3>通过标准</h3><p>${esc(row[3] || "")}</p></div></div>`;
    };
    show(0);
  }

  function renderRoles() {
    shell(exp.cn, exp.concept, `<div class="role-grid">
      <aside class="role-list">${ROLE_CONFIGS.map((r) => `<button class="ghost-btn role-btn ${r.id === currentRole ? "is-active" : ""}" data-role="${r.id}"><strong>${esc(r.label)}</strong><br><span>${esc(r.desc)}</span></button>`).join("")}</aside>
      <section><div class="surface card"><p class="muted" id="roleDesc"></p><h2 class="section-title" id="roleTitle"></h2></div><div class="role-sections" id="roleSections" style="margin-top:16px"></div></section>
    </div>`);
    updateRole(currentRole);
  }

  function updateRole(id) {
    currentRole = id;
    const role = ROLE_CONFIGS.find((r) => r.id === id) || ROLE_CONFIGS[0];
    document.querySelectorAll(".role-btn").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.role === id));
    document.getElementById("roleTitle").textContent = role.label;
    document.getElementById("roleDesc").textContent = role.desc;
    document.getElementById("roleSections").innerHTML = search(role.terms, 8).map((s) => renderSectionCard(s, role.terms)).join("");
  }

  function renderDecision() {
    const dataTable = findTableByHeader("等级");
    const riskTable = findTableByHeader("风险");
    const gateTable = findTableByHeader("检查项");
    const dataRows = (dataTable?.rows || []).slice(1);
    const riskRows = (riskTable?.rows || []).slice(1);
    shell(exp.cn, exp.concept, `<div class="decision-board">
      <aside class="surface wizard">
        <h2 class="section-title">查表判断</h2>
        <label>数据等级</label><select class="select-box" id="dataLevel">${dataRows.map((row) => `<option>${esc(row[0])}</option>`).join("")}</select>
        <label>风险场景</label><select class="select-box" id="riskLevel">${riskRows.map((row) => `<option>${esc(row[0])}</option>`).join("")}</select>
        <label>动作类型</label><select class="select-box" id="actionType"><option>生成初稿</option><option>对外发送</option><option>写回业务系统</option><option>涉及付款/合同/薪酬/生产系统</option></select>
        <button class="primary-btn" id="decisionRun" style="margin-top:16px;width:100%">生成检查清单</button>
      </aside>
      <section class="decision-output" id="decisionOutput"></section>
    </div>`);
    const update = () => {
      const d = document.getElementById("dataLevel").value;
      const r = document.getElementById("riskLevel").value;
      const a = document.getElementById("actionType").value;
      const dataRow = dataRows.find((row) => row[0] === d) || dataRows[0];
      const riskRow = riskRows.find((row) => row[0] === r) || riskRows[0];
      document.getElementById("decisionOutput").innerHTML = `<article class="surface card"><p class="muted">以下内容来自原文表格，不替代 DRI 审批。</p><h2 class="section-title">${esc(d)} × ${esc(r)}</h2><div class="grid-2"><div class="card"><h3>数据默认规则</h3><p>${esc(dataRow?.[2] || "")}</p></div><div class="card"><h3>风险权限与责任</h3><p><strong>AI 权限：</strong>${esc(riskRow?.[2] || "")}</p><p><strong>人类责任：</strong>${esc(riskRow?.[3] || "")}</p><p><strong>当前动作：</strong>${esc(a)}</p></div></div></article>
      <article class="surface card"><h2 class="section-title">Quality Gate 必查项</h2><div class="chip-row" style="margin-bottom:14px"><button class="primary-btn" data-open-section="${search("治理", 1)[0]?.id || ""}">查看治理原文</button><button class="ghost-btn" data-open-section="${search("Quality Gate", 1)[0]?.id || ""}">查看质量门来源</button></div><div class="gate-list">${(gateTable?.rows || []).slice(1).map((row) => `<div class="card"><h3>${esc(row[0])}</h3><p>${esc(row[1])}</p><p class="muted">不通过：${esc(row[2])}</p></div>`).join("")}</div></article>`;
    };
    document.getElementById("decisionRun").addEventListener("click", update);
    update();
  }

  function renderDeck() {
    root.innerHTML = `<section class="deck-shell"><div class="deck-controls"><a class="exp-link" href="../index-extra.html">新增版本</a><span id="deckCounter"></span></div><main class="deck-slide" id="deckSlide"></main><div class="deck-controls"><button class="ghost-btn" id="deckPrev">上一页</button><button class="primary-btn" id="deckOpen">查看本章完整原文</button><button class="ghost-btn" id="deckNext">下一页</button></div></section>`;
    updateDeck();
  }

  function updateDeck() {
    const section = contentSections[deckIndex];
    const firstBlocks = section.blocks.filter((b) => ["paragraph", "meta", "list", "table"].includes(b.type)).slice(0, 3);
    document.getElementById("deckCounter").textContent = `${deckIndex + 1} / ${contentSections.length}`;
    document.getElementById("deckSlide").innerHTML = `<div class="deck-body"><p class="muted">${esc(section.number)}</p><h2>${esc(section.title)}</h2>${renderBlocks(firstBlocks)}</div>`;
  }

  function renderCommand() {
    shell(exp.cn, exp.concept, `<div class="command-layout">
      <aside class="surface command-box"><h2 class="section-title">Ctrl+K 知识命令</h2><input class="search-box" id="commandInput" placeholder="搜索章节、模板、Policy、FAQ"><div class="pin-row" id="pinRow"></div><div class="command-list" id="commandList"></div></aside>
      <section class="surface command-preview" id="commandPreview"></section>
    </div>`);
    const input = document.getElementById("commandInput");
    input.addEventListener("input", updateCommand);
    updateCommand();
  }

  function updateCommand() {
    const q = document.getElementById("commandInput").value.trim();
    const found = search(q || "Company Brain AI Loop Quality Gate 模板", 14);
    document.getElementById("commandList").innerHTML = found.map((section) => `<button class="ghost-btn" data-preview="${section.id}">${esc(section.number)} · ${esc(section.title)}</button>`).join("");
    const first = found[0] || contentSections[0];
    document.getElementById("commandPreview").innerHTML = `<p class="muted">预览</p><h2 class="section-title">${inline(first.title, q)}</h2>${renderBlocks(first.blocks.slice(0, 10), q)}<button class="primary-btn" data-open-section="${first.id}">打开完整原文</button>`;
  }

  function renderScorecard() {
    const metrics = findTableByHeader("维度");
    const rows = (metrics?.rows || []).slice(1);
    shell(exp.cn, exp.concept, `<div class="score-grid">
      <section class="score-list">${rows.map((row, idx) => `<label class="surface card score-item"><input type="checkbox" data-score-check="${idx}"><span><strong>${esc(row[0])}</strong><br><span class="muted">${esc(row[1])}</span></span></label>`).join("")}</section>
      <aside class="surface score-meter"><p class="muted">本轮自评完成度</p><div class="score-num" id="scoreNum">0%</div><p>用于内部复盘，不改变原文指标定义。</p><button class="primary-btn" data-open-section="${search("指标与复盘", 1)[0]?.id || ""}">查看指标原文</button></aside>
    </div>`);
    const saved = JSON.parse(localStorage.getItem("aiNativeScorecard") || "{}");
    document.querySelectorAll("[data-score-check]").forEach((box) => {
      box.checked = !!saved[box.dataset.scoreCheck];
      box.addEventListener("change", updateScore);
    });
    updateScore();
  }

  function updateScore() {
    const boxes = Array.from(document.querySelectorAll("[data-score-check]"));
    const saved = {};
    boxes.forEach((box) => (saved[box.dataset.scoreCheck] = box.checked));
    localStorage.setItem("aiNativeScorecard", JSON.stringify(saved));
    const pct = boxes.length ? Math.round((boxes.filter((b) => b.checked).length / boxes.length) * 100) : 0;
    document.getElementById("scoreNum").textContent = `${pct}%`;
  }

  function renderAcademy() {
    const training = findTableByHeader("培训模块");
    const faq = findTableByHeader("问题");
    const modules = (training?.rows || []).slice(1);
    const questions = (faq?.rows || []).slice(1);
    const trainingSource = search("内部培训设计", 1)[0]?.id || "";
    const faqSource = search("FAQ", 1)[0]?.id || "";
    shell(exp.cn, exp.concept, `<div class="academy-grid">
      <section><div class="chip-row" style="margin-bottom:14px"><button class="primary-btn" data-open-section="${trainingSource}">查看培训设计原文</button><button class="ghost-btn" data-open-section="${faqSource}">查看 FAQ 原文</button></div><h2 class="section-title">课程模块</h2><div class="module-list">${modules.map((row, idx) => `<article class="surface card module-card" data-module="${idx}"><p class="muted">${esc(row[1])}</p><h3>${esc(row[0])}</h3><p>${esc(row[2])}</p><p><strong>练习：</strong>${esc(row[3])}</p></article>`).join("")}</div></section>
      <aside class="surface quiz-panel"><h2 class="section-title">课后 FAQ</h2><div id="quizList">${questions.slice(0, 8).map((row, idx) => `<div class="card"><button class="ghost-btn" data-quiz="${idx}" style="width:100%;text-align:left">${esc(row[0])}</button><p class="quiz-answer" id="quiz-${idx}">${esc(row[1])}</p></div>`).join("")}</div></aside>
    </div>`);
    const saved = JSON.parse(localStorage.getItem("aiNativeAcademy") || "{}");
    document.querySelectorAll("[data-module]").forEach((card) => {
      card.classList.toggle("is-done", !!saved[card.dataset.module]);
      card.addEventListener("click", () => {
        saved[card.dataset.module] = !saved[card.dataset.module];
        localStorage.setItem("aiNativeAcademy", JSON.stringify(saved));
        card.classList.toggle("is-done", !!saved[card.dataset.module]);
      });
    });
  }

  function renderReference() {
    currentReader = contentSections[0].id;
    shell(exp.cn, exp.concept, `<div class="reader-layout">
      <aside class="surface reader-nav">${contentSections.map((s) => `<button class="ghost-btn" data-reader="${s.id}">${esc(s.number)} · ${esc(s.title)}</button>`).join("")}</aside>
      <article class="book-page" id="bookPage"></article>
    </div>`);
    updateReader(currentReader);
  }

  function updateReader(id) {
    currentReader = id;
    const section = contentSections.find((s) => s.id === id) || contentSections[0];
    document.getElementById("bookPage").innerHTML = `<p class="muted">AI Native Company Guidebook v1.1</p><h2>${esc(section.title)}</h2><div class="book-content">${renderBlocks(section.blocks)}</div>`;
  }

  function boot() {
    document.title = `${exp.cn} · ${data.title}`;
    document.getElementById("expName").textContent = exp.cn;
    const renderers = { finder: renderFinder, map: renderMap, timeline: renderTimeline, roles: renderRoles, decision: renderDecision, deck: renderDeck, command: renderCommand, scorecard: renderScorecard, academy: renderAcademy, reference: renderReference };
    renderers[mode]();
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-open-section]");
    if (target) openSection(target.dataset.openSection);
    if (event.target.closest("[data-close-drawer]") || event.target === drawer) closeDrawer();
    const fill = event.target.closest("[data-fill-query]");
    if (fill) {
      const input = document.getElementById("finderInput");
      if (input) {
        input.value = fill.dataset.fillQuery;
        input.dispatchEvent(new Event("input"));
      }
    }
    const node = event.target.closest("[data-node]");
    if (node) {
      const found = MAP_NODES.find((item) => item.label === node.dataset.node);
      if (found) {
        currentNode = found;
        document.getElementById("mapKicker").textContent = "点击系统节点查看对应原文";
        document.getElementById("mapTitle").textContent = found.label;
        document.getElementById("mapResults").innerHTML = search(found.terms, 8).map((s) => renderSectionCard(s, found.terms)).join("");
      }
    }
    const phase = event.target.closest("[data-phase]");
    if (phase) {
      const cards = Array.from(document.querySelectorAll("[data-phase]"));
      cards.forEach((card) => (card.style.borderColor = ""));
      phase.style.borderColor = "var(--accent-2)";
      const table = findTableByHeader("阶段");
      const row = (table?.rows || []).slice(1)[Number(phase.dataset.phase)];
      if (row) document.getElementById("phaseDetail").innerHTML = `<p class="muted">${esc(row[1])}</p><h2 class="section-title">${esc(row[0])}</h2><div class="grid-2"><div class="card"><h3>主要动作</h3><p>${esc(row[2])}</p></div><div class="card"><h3>通过标准</h3><p>${esc(row[3])}</p></div></div>`;
    }
    const role = event.target.closest("[data-role]");
    if (role) updateRole(role.dataset.role);
    const preview = event.target.closest("[data-preview]");
    if (preview) {
      const section = contentSections.find((s) => s.id === preview.dataset.preview);
      if (section) document.getElementById("commandPreview").innerHTML = `<p class="muted">预览</p><h2 class="section-title">${esc(section.title)}</h2>${renderBlocks(section.blocks.slice(0, 10))}<button class="primary-btn" data-open-section="${section.id}">打开完整原文</button>`;
    }
    const quiz = event.target.closest("[data-quiz]");
    if (quiz) document.getElementById(`quiz-${quiz.dataset.quiz}`)?.classList.toggle("is-open");
    const reader = event.target.closest("[data-reader]");
    if (reader) updateReader(reader.dataset.reader);
    if (event.target.id === "deckPrev") {
      deckIndex = (deckIndex - 1 + contentSections.length) % contentSections.length;
      updateDeck();
    }
    if (event.target.id === "deckNext") {
      deckIndex = (deckIndex + 1) % contentSections.length;
      updateDeck();
    }
    if (event.target.id === "deckOpen") openSection(contentSections[deckIndex].id);
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      const input = document.getElementById("commandInput") || document.getElementById("finderInput");
      if (input) {
        event.preventDefault();
        input.focus();
      }
    }
    if (mode === "deck" && event.key === "ArrowRight") {
      deckIndex = (deckIndex + 1) % contentSections.length;
      updateDeck();
    }
    if (mode === "deck" && event.key === "ArrowLeft") {
      deckIndex = (deckIndex - 1 + contentSections.length) % contentSections.length;
      updateDeck();
    }
  });

  boot();
})();