(function () {
  const body = document.body;

  function $all(selector, target = document) {
    return Array.from(target.querySelectorAll(selector));
  }

  function applyAppearance() {
    body.classList.add("appearance-light");
    body.classList.remove("appearance-dark");
    body.dataset.appearanceMode = "light";
    body.dataset.resolvedAppearance = "light";
  }

  function relocateInsightPanel() {
    const searchDock = document.querySelector(".search-dock");
    const insight = document.querySelector(".insight-panel");
    if (!searchDock || !insight || insight.classList.contains("compact-insight")) return;
    insight.classList.add("compact-insight");
    searchDock.insertAdjacentElement("afterend", insight);
  }

  function upgradeVisualSummary() {
    const strip = document.querySelector("#visualAssets");
    if (!strip || strip.dataset.appleUpgraded === "true") return;
    strip.dataset.appleUpgraded = "true";
    const cards = $all(".asset-card", strip);
    cards.forEach((card, index) => {
      card.classList.toggle("is-featured", index === 0);
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `放大查看：${card.textContent.trim()}`);
    });
  }

  function openImageViewer(card) {
    const img = card.querySelector("img");
    if (!img) return;
    const caption = card.querySelector(".asset-caption")?.textContent?.trim() || "视觉摘要";
    let viewer = document.querySelector(".image-viewer");
    if (!viewer) {
      viewer = document.createElement("div");
      viewer.className = "image-viewer";
      viewer.innerHTML = `
        <div class="image-viewer-panel" role="dialog" aria-modal="true" aria-label="视觉摘要大图">
          <div class="image-viewer-head">
            <p class="image-viewer-title">视觉摘要</p>
            <button class="action-btn" type="button" data-close-image>关闭</button>
          </div>
          <img alt="">
          <p class="image-viewer-caption"></p>
        </div>`;
      document.body.appendChild(viewer);
      viewer.addEventListener("click", (event) => {
        if (event.target === viewer || event.target.closest("[data-close-image]")) {
          viewer.classList.remove("is-open");
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") viewer.classList.remove("is-open");
      });
    }
    viewer.querySelector("img").src = img.currentSrc || img.src;
    viewer.querySelector("img").alt = img.alt || caption;
    viewer.querySelector(".image-viewer-caption").textContent = caption;
    viewer.classList.add("is-open");
  }

  function scrollOffset() {
    const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 0;
    const searchDock = document.querySelector(".search-dock")?.getBoundingClientRect().height || 0;
    return headerHeight + searchDock + 18;
  }

  function scrollToTarget(id) {
    let target = document.getElementById(id);
    const filter = document.querySelector("#filterMatches");
    if (!target && filter?.checked) {
      filter.checked = false;
      filter.dispatchEvent(new Event("change", { bubbles: true }));
      target = document.getElementById(id);
    }
    if (!target) return false;
    const top = target.getBoundingClientRect().top + window.scrollY - scrollOffset();
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
    return true;
  }

  function bindAnchorsAndAssets() {
    document.addEventListener("click", (event) => {
      const tocLink = event.target.closest(".toc-list a[href^='#']");
      if (tocLink) {
        const id = decodeURIComponent(tocLink.getAttribute("href").slice(1));
        if (id && scrollToTarget(id)) event.preventDefault();
      }

      const result = event.target.closest("[data-jump]");
      if (result) {
        const id = result.dataset.jump;
        if (id && scrollToTarget(id)) event.preventDefault();
      }

      const assetCard = event.target.closest(".asset-card");
      if (assetCard) openImageViewer(assetCard);
    });

    document.addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && event.target.closest(".asset-card")) {
        event.preventDefault();
        openImageViewer(event.target.closest(".asset-card"));
      }
    });
  }

  function observeDynamicRender() {
    const visual = document.querySelector("#visualAssets");
    if (visual) {
      new MutationObserver(upgradeVisualSummary).observe(visual, { childList: true, subtree: true });
    }
    const searchResults = document.querySelector("#searchResults");
    if (searchResults) {
      new MutationObserver(relocateInsightPanel).observe(searchResults, { childList: true, subtree: true });
    }
  }

  function boot() {
    applyAppearance();
    relocateInsightPanel();
    upgradeVisualSummary();
    bindAnchorsAndAssets();
    observeDynamicRender();
    if (location.hash) {
      setTimeout(() => scrollToTarget(decodeURIComponent(location.hash.slice(1))), 120);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
