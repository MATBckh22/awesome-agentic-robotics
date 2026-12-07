/* Interactive Literature Graph for Awesome Agentic Robotics
 * Warm-paper instrumentation UI following multi-sensor-drone/project2_q1 DESIGN.md
 */
(function () {
  "use strict";

  const DATA_URL = "data/graph.json";

  const state = {
    raw: null,
    categoriesById: new Map(),
    nodes: [],
    links: [],
    activeCategory: "all",
    searchQuery: "",
    activeEdgeKinds: new Set(["see-also", "shared-author", "shared-label", "shared-class"]),
    selectedId: null,
    hoveredId: null,
    zoomScale: 1,
    simulation: null,
    zoomBehavior: null,
    svg: null,
    rootG: null,
  };

  const els = {
    stage: document.querySelector(".stage"),
    svg: document.getElementById("graph-svg"),
    status: document.getElementById("graph-status"),
    hint: document.getElementById("graph-hint"),
    searchInput: document.getElementById("search-input"),
    resetBtn: document.getElementById("reset-view"),
    catPicker: document.getElementById("category-picker"),
    catTrigger: document.getElementById("category-trigger"),
    catMenu: document.getElementById("category-menu"),
    catSwatch: document.getElementById("category-swatch"),
    catLabel: document.getElementById("category-label"),
    edgePicker: document.getElementById("edge-picker"),
    edgeTrigger: document.getElementById("edge-trigger"),
    edgeMenu: document.getElementById("edge-menu"),
    edgeCountBadge: document.getElementById("edge-count-badge"),
    zoomIn: document.getElementById("zoom-in"),
    zoomOut: document.getElementById("zoom-out"),
    zoomFit: document.getElementById("zoom-fit"),
    card: document.getElementById("detail-card"),
    cardEyebrow: document.getElementById("card-eyebrow"),
    cardBody: document.getElementById("card-body"),
    cardClose: document.getElementById("card-close"),
  };

  let linkSel = null;
  let nodeSel = null;

  function cleanMath(str) {
    return String(str ?? "")
      .replace(/\$\\pi\^\{?\*\}?_\{?0\.6\}?\$/g, "π*₀.₆")
      .replace(/\$\\pi_\{?0\.5\}?\$/g, "π₀.₅")
      .replace(/\$\\pi_\{?0\}?\$/g, "π₀")
      .replace(/\$\^2\$/g, "²");
  }

  function escapeHtml(str) {
    return cleanMath(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shortLabel(node) {
    if (node.shortTitle) return cleanMath(node.shortTitle);
    const t = cleanMath(node.title || node.id);
    const colon = t.indexOf(":");
    if (colon > 2 && colon <= 26) return t.slice(0, colon);
    return t.length > 24 ? t.slice(0, 23) + "…" : t;
  }

  function nodeColor(node) {
    const cat = state.categoriesById.get(node.category);
    return (cat && cat.color) || "#245bb9";
  }

  function linkEndpointId(ep) {
    return typeof ep === "object" && ep !== null ? ep.id : ep;
  }

  function isVideoNode(node) {
    return node.thumbKind === "video" || node.kind === "video" || Boolean(node.video && !node.arxiv);
  }

  function getVisibleLinks() {
    return state.links.filter((l) => state.activeEdgeKinds.has(l.kind));
  }

  function matchesFilters(node) {
    if (state.activeCategory !== "all" && node.category !== state.activeCategory) {
      return false;
    }
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    const haystack = [
      node.title,
      node.shortTitle,
      node.arxiv,
      node.year,
      node.primaryClass,
      ...(node.authors || []),
      ...(node.labels || []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function getNeighbors(nodeId) {
    const map = new Map();
    for (const l of getVisibleLinks()) {
      const s = linkEndpointId(l.source);
      const t = linkEndpointId(l.target);
      if (s === nodeId) map.set(t, l.kind);
      else if (t === nodeId) map.set(s, l.kind);
    }
    return map;
  }

  /* ── project2_q1-style Dropdown Pickers ─────────────────────────────────── */

  function closeAllPickers(except = null) {
    [
      [els.catPicker, els.catTrigger, els.catMenu],
      [els.edgePicker, els.edgeTrigger, els.edgeMenu],
    ].forEach(([picker, trigger, menu]) => {
      if (picker === except) return;
      picker.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    });
  }

  function togglePicker(picker, trigger, menu) {
    const opening = menu.hidden;
    closeAllPickers(opening ? picker : null);
    picker.classList.toggle("is-open", opening);
    trigger.setAttribute("aria-expanded", String(opening));
    menu.hidden = !opening;
  }

  function renderCategoryPicker() {
    const counts = new Map();
    for (const n of state.nodes) {
      counts.set(n.category, (counts.get(n.category) || 0) + 1);
    }

    const activeCatObj = state.categoriesById.get(state.activeCategory);
    if (state.activeCategory === "all" || !activeCatObj) {
      els.catSwatch.style.background = "#282924";
      els.catLabel.textContent = `All categories (${state.nodes.length})`;
    } else {
      els.catSwatch.style.background = activeCatObj.color || "#245bb9";
      els.catLabel.textContent = activeCatObj.label;
    }

    const opts = [
      `<button class="picker-option" role="option" type="button" data-cat="all" aria-selected="${state.activeCategory === "all"}">
        <span class="swatch" style="background:#282924"></span>
        <span class="picker-option-label">All categories</span>
        <span class="picker-option-count">${state.nodes.length}</span>
        <span class="picker-option-check" aria-hidden="true">✓</span>
      </button>`,
    ];

    const cats = [...(state.raw.categories || [])].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    for (const c of cats) {
      const count = counts.get(c.id) || 0;
      if (!count) continue;
      opts.push(
        `<button class="picker-option" role="option" type="button" data-cat="${escapeHtml(c.id)}" aria-selected="${state.activeCategory === c.id}">
          <span class="swatch" style="background:${escapeHtml(c.color || "#245bb9")}"></span>
          <span class="picker-option-label">${escapeHtml(c.label)}</span>
          <span class="picker-option-count">${count}</span>
          <span class="picker-option-check" aria-hidden="true">✓</span>
        </button>`
      );
    }

    els.catMenu.innerHTML = opts.join("");
    els.catMenu.querySelectorAll(".picker-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.dataset.cat);
      });
    });
  }

  /* ── Inspector Detail Card ──────────────────────────────────────────────── */

  function buildPreviewHtml(node) {
    const color = nodeColor(node);
    const cat = state.categoriesById.get(node.category);
    const catLabel = (cat && cat.label) || node.category || "Robotics";

    if (isVideoNode(node) && node.thumb) {
      const href = node.video || node.url || "#";
      return `
        <div class="preview-box video-preview">
          <img src="${escapeHtml(node.thumb)}" alt="Video thumbnail for ${escapeHtml(node.title)}" loading="lazy" />
          <a class="video-play-badge" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" aria-label="Watch video on YouTube">
            <span class="video-play-pill">▶</span>
          </a>
        </div>
      `;
    }

    const typographicFallback = `
      <div class="preview-box">
        <div class="typo-cover" style="--cover-color:${escapeHtml(color)}">
          <div class="typo-meta">
            <span>${escapeHtml(node.arxiv ? `arXiv:${node.arxiv}` : node.venue || catLabel)}</span>
            <span>${escapeHtml(node.year || "")}${node.primaryClass ? ` · ${escapeHtml(node.primaryClass)}` : ""}</span>
          </div>
          <p class="typo-title">${escapeHtml(node.title)}</p>
          <p class="typo-authors">${escapeHtml((node.authors || []).slice(0, 5).join(", "))}${(node.authors || []).length > 5 ? " et al." : ""}</p>
          ${node.abstract ? `<p class="typo-abstract-preview">${escapeHtml(node.abstract)}</p>` : ""}
        </div>
      </div>
    `;

    if (node.thumbKind === "pdf" && node.thumb) {
      return `
        <div class="preview-box paper-preview" data-fallback-wrap="true">
          <img src="${escapeHtml(node.thumb)}" alt="First page of ${escapeHtml(node.title)}" loading="lazy" onerror="this.closest('[data-fallback-wrap]').outerHTML = decodeURIComponent('${encodeURIComponent(typographicFallback)}')" />
        </div>
      `;
    }

    return typographicFallback;
  }

  function renderCard(node) {
    const cat = state.categoriesById.get(node.category);
    const color = nodeColor(node);
    const eyebrowParts = [
      (cat && cat.label) || node.category,
      node.year || "",
      node.arxiv ? `arXiv:${node.arxiv}` : "",
    ].filter(Boolean);
    els.cardEyebrow.textContent = eyebrowParts.join(" · ");

    const authors = (node.authors || []).length
      ? `${node.authors.slice(0, 8).join(", ")}${node.authors.length > 8 ? " et al." : ""}`
      : node.venue || "";

    const labels = (node.labels || []).map(
      (lbl) => `<button class="chip label-chip" type="button" data-label="${escapeHtml(lbl)}" title="Filter by #${escapeHtml(lbl)}">#${escapeHtml(lbl)}</button>`
    );

    const links = [];
    if (node.arxiv) {
      links.push(`<a class="action-link primary" href="https://arxiv.org/abs/${escapeHtml(node.arxiv)}" target="_blank" rel="noopener noreferrer">arXiv ↗</a>`);
      links.push(`<a class="action-link" href="https://arxiv.org/pdf/${escapeHtml(node.arxiv)}" target="_blank" rel="noopener noreferrer">PDF ↗</a>`);
    } else if (node.url && !node.video) {
      links.push(`<a class="action-link primary" href="${escapeHtml(node.url)}" target="_blank" rel="noopener noreferrer">Open Link ↗</a>`);
    }
    if (node.project) {
      links.push(`<a class="action-link" href="${escapeHtml(node.project)}" target="_blank" rel="noopener noreferrer">Project ↗</a>`);
    }
    if (node.video) {
      links.push(`<a class="action-link ${node.arxiv ? "" : "primary"}" href="${escapeHtml(node.video)}" target="_blank" rel="noopener noreferrer">Watch Video ↗</a>`);
    }

    const neighborMap = getNeighbors(node.id);
    const neighbors = [...neighborMap.entries()]
      .map(([id, kind]) => ({ node: state.nodes.find((n) => n.id === id), kind }))
      .filter((x) => x.node)
      .slice(0, 8);

    const abstractText = (node.abstract || "No abstract available yet.")
      .replace(/^[\s—–-]+/, "")
      .replace(/\*([^*]+)\*/g, "$1");
    const needsExpand = abstractText.length > 340;

    els.cardBody.innerHTML = `
      ${buildPreviewHtml(node)}

      <div>
        <h2 class="card-title">${escapeHtml(node.title)}</h2>
        <p class="card-authors">${escapeHtml(authors)}${node.year ? ` · ${escapeHtml(node.year)}` : ""}</p>
      </div>

      <div class="chips-row">
        <span class="chip category-chip" style="border-color:${escapeHtml(color)}55; color:${escapeHtml(color)}">
          <span class="swatch" style="background:${escapeHtml(color)}"></span>
          ${escapeHtml((cat && cat.label) || node.category)}
        </span>
        ${node.primaryClass ? `<span class="chip">${escapeHtml(node.primaryClass)}</span>` : ""}
        ${labels.join("")}
      </div>

      <div>
        <h3 class="section-heading">${isVideoNode(node) ? "Overview" : "Abstract"}</h3>
        <p id="card-abstract" class="abstract-text ${needsExpand ? "clamped" : ""}">${escapeHtml(abstractText)}</p>
        ${needsExpand ? `<button id="expand-abstract" class="expand-btn" type="button">Show full abstract</button>` : ""}
      </div>

      ${links.length ? `<div class="links-row">${links.join("")}</div>` : ""}

      ${
        neighbors.length
          ? `<div>
              <h3 class="section-heading">Connected (${neighbors.length})</h3>
              <div class="neighbors-list">
                ${neighbors
                  .map(
                    ({ node: nb, kind }) => `
                      <button class="neighbor-item" type="button" data-jump-id="${escapeHtml(nb.id)}">
                        <span class="neighbor-name">
                          <span class="swatch" style="background:${escapeHtml(nodeColor(nb))}"></span>
                          <span>${escapeHtml(shortLabel(nb))}</span>
                        </span>
                        <span class="neighbor-kind">${escapeHtml(kind)}</span>
                      </button>
                    `
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    `;

    const expandBtn = document.getElementById("expand-abstract");
    const absEl = document.getElementById("card-abstract");
    if (expandBtn && absEl) {
      expandBtn.addEventListener("click", () => {
        const clamped = absEl.classList.toggle("clamped");
        expandBtn.textContent = clamped ? "Show full abstract" : "Show less";
      });
    }

    els.cardBody.querySelectorAll("[data-label]").forEach((btn) => {
      btn.addEventListener("click", () => {
        els.searchInput.value = btn.dataset.label;
        state.searchQuery = btn.dataset.label;
        updateHighlight();
      });
    });

    els.cardBody.querySelectorAll("[data-jump-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectNode(btn.dataset.jumpId, { focus: true });
      });
    });
  }

  function openCard(node) {
    const wasOpen = els.card.classList.contains("open");
    renderCard(node);
    els.card.setAttribute("aria-hidden", "false");
    els.card.classList.add("open");
    els.stage.classList.add("card-open");
    if (wasOpen) {
      els.card.classList.remove("switching");
      void els.card.offsetWidth;
      els.card.classList.add("switching");
    }
  }

  function closeCard() {
    state.selectedId = null;
    els.card.classList.remove("open", "switching");
    els.card.setAttribute("aria-hidden", "true");
    els.stage.classList.remove("card-open");
    updateHighlight();
  }

  /* ── Viewport Zoom & Focus ──────────────────────────────────────────────── */

  function setCategory(category) {
    state.activeCategory = category;
    state.hoveredId = null;
    closeCard();
    renderCategoryPicker();
    closeAllPickers();
    const focus = category !== "all";
    const simulation = state.simulation;
    if (simulation) {
      simulation.stop();
      simulation.force("collide").radius((d) =>
        d._radius + (focus && d.category === category ? 30 : 11)
      );
      simulation.alpha(0.7);
      for (let i = 0; i < 110; i += 1) simulation.tick();
      state.draw();
    }
    fitToViewport();
  }

  function fitToViewport(duration = 450) {
    if (!state.svg || !state.zoomBehavior || !state.nodes.length) return;
    const rect = els.svg.getBoundingClientRect();
    const width = rect.width || window.innerWidth;
    const height = rect.height || window.innerHeight - 64;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const points = state.activeCategory === "all"
      ? state.hubs.data().map((category) => state.clusterCenter.get(category.id))
      : state.nodes.filter((node) => node.category === state.activeCategory);
    for (const n of points) {
      if (n.x == null || n.y == null) continue;
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    }
    if (!isFinite(minX)) return;
    const padX = 85;
    const padY = 65;
    const bw = Math.max(120, maxX - minX + padX * 2);
    const bh = Math.max(120, maxY - minY + padY * 2);
    const scale = Math.min(state.activeCategory === "all" ? 1.02 : 1.22, width / bw, height / bh);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const tx = width / 2 - cx * scale;
    const ty = height / 2 - cy * scale;
    state.svg
      .transition()
      .duration(duration)
      .ease(d3.easeCubicOut)
      .call(state.zoomBehavior.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
  }

  function focusNodeOnCanvas(node) {
    if (!state.svg || !state.zoomBehavior || node.x == null || node.y == null) return;
    const rect = els.svg.getBoundingClientRect();
    const offsetX = els.card.classList.contains("open") && rect.width > 760 ? -195 : 0;
    const scale = Math.max(1.25, Math.min(1.5, state.zoomScale));
    const tx = rect.width / 2 + offsetX - node.x * scale;
    const ty = rect.height / 2 - node.y * scale;
    state.svg
      .transition()
      .duration(400)
      .ease(d3.easeCubicOut)
      .call(state.zoomBehavior.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
  }

  function selectNode(nodeId, { focus = false } = {}) {
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    if (state.activeCategory !== "all" && node.category !== state.activeCategory) {
      state.searchQuery = "";
      els.searchInput.value = "";
      setCategory(node.category);
    }
    state.selectedId = node.id;
    openCard(node);
    updateHighlight();
    if (focus) focusNodeOnCanvas(node);
  }

  /* ── Highlight & Smart Label Decluttering ───────────────────────────────── */

  function updateHighlight() {
    if (!nodeSel || !linkSel) return;
    const overview = state.activeCategory === "all";
    const matches = state.nodes.filter(matchesFilters);
    const matchingCategories = new Set(matches.map((node) => node.category));
    const visibleIds = new Set(overview ? [] : matches.map((node) => node.id));
    const showCategory = (category) => overview && matchingCategories.has(category.id);
    state.hubs
      .attr("display", (category) => showCategory(category) ? null : "none")
      .attr("tabindex", (category) => showCategory(category) ? 0 : null);

    const focusId = state.hoveredId || state.selectedId;
    const neighborSet = focusId ? new Set([focusId, ...getNeighbors(focusId).keys()]) : null;

    nodeSel
      .attr("display", (d) => visibleIds.has(d.id) ? null : "none")
      .attr("tabindex", (d) => visibleIds.has(d.id) ? 0 : null)
      .classed("selected", (d) => d.id === state.selectedId)
      .classed("neighbor", (d) => Boolean(neighborSet && neighborSet.has(d.id)))
      .classed("dimmed", (d) => Boolean(neighborSet && !neighborSet.has(d.id)))
      .classed("label-visible", (d) => visibleIds.has(d.id));

    let visibleLinkCount = 0;
    linkSel
      .attr("display", (link) => {
        const visible = state.activeEdgeKinds.has(link.kind)
          && visibleIds.has(linkEndpointId(link.source))
          && visibleIds.has(linkEndpointId(link.target));
        if (visible) visibleLinkCount += 1;
        return visible ? null : "none";
      });
    const touchesFocus = (link) =>
      linkEndpointId(link.source) === focusId || linkEndpointId(link.target) === focusId;
    linkSel.classed("highlighted", touchesFocus)
      .classed("dimmed", (link) => Boolean(focusId && !touchesFocus(link)));

    els.status.textContent = overview
      ? `${matchingCategories.size} ${matchingCategories.size === 1 ? "category" : "categories"}`
      : `${visibleIds.size} ${visibleIds.size === 1 ? "item" : "items"} · ${visibleLinkCount} ${visibleLinkCount === 1 ? "edge" : "edges"}`;
    els.hint.textContent = overview ? "Choose a category to expand it" : "Choose an item to open its details";
  }

  /* ── Force Graph Initialization ─────────────────────────────────────────── */

  function initGraph(data) {
    state.raw = data;
    state.categoriesById = new Map((data.categories || []).map((c) => [c.id, c]));
    state.nodes = (data.nodes || []).map((n) => ({ ...n }));
    const nodeIds = new Set(state.nodes.map((n) => n.id));
    state.links = (data.links || [])
      .filter((l) => nodeIds.has(linkEndpointId(l.source)) && nodeIds.has(linkEndpointId(l.target)))
      .map((l) => ({ ...l }));

    const degree = new Map();
    for (const l of state.links) {
      const s = linkEndpointId(l.source);
      const t = linkEndpointId(l.target);
      degree.set(s, (degree.get(s) || 0) + 1);
      degree.set(t, (degree.get(t) || 0) + 1);
    }

    const byCat = new Map();
    for (const n of state.nodes) {
      n._radius = isVideoNode(n) ? 6.5 : Math.min(11.5, 4.8 + Math.sqrt(degree.get(n.id) || 0) * 1.35);
      if (!byCat.has(n.category)) byCat.set(n.category, []);
      byCat.get(n.category).push(n);
    }

    renderCategoryPicker();

    const rect = els.svg.getBoundingClientRect();
    const width = rect.width || window.innerWidth;
    const height = rect.height || window.innerHeight - 64;

    const cats = [...(data.categories || [])].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    const clusterCenter = new Map();
    const ringX = Math.min(width * 0.32, height * 0.42);
    const ringY = Math.min(height * 0.3, width * 0.48);
    cats.forEach((c, idx) => {
      const angle = (idx / Math.max(1, cats.length)) * Math.PI * 2 - Math.PI / 2;
      clusterCenter.set(c.id, {
        x: width / 2 + Math.cos(angle) * ringX,
        y: height / 2 + Math.sin(angle) * ringY,
      });
    });
    state.clusterCenter = clusterCenter;

    const svg = d3.select(els.svg);
    svg.selectAll("*").remove();
    state.svg = svg;

    const rootG = svg.append("g").attr("class", "zoom-layer");
    state.rootG = rootG;

    const zoom = d3
      .zoom()
      .scaleExtent([0.28, 4])
      .on("zoom", (event) => {
        rootG.attr("transform", event.transform);
        state.zoomScale = event.transform.k;
      });
    state.zoomBehavior = zoom;
    svg.call(zoom);

    svg.on("click", (event) => {
      closeAllPickers();
      if (event.target === els.svg) closeCard();
    });

    const linkG = rootG.append("g").attr("class", "links-layer");
    const nodeG = rootG.append("g").attr("class", "nodes-layer");

    linkSel = linkG
      .selectAll("line")
      .data(state.links)
      .join("line")
      .attr("class", (d) => `link kind-${d.kind}`);

    nodeSel = nodeG
      .selectAll("g")
      .data(state.nodes, (d) => d.id)
      .join("g")
      .attr("class", (d) => `node-group${isVideoNode(d) ? " is-video" : ""}`)
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", (d) => d.title)
      .on("mouseenter", (_, d) => {
        state.hoveredId = d.id;
        updateHighlight();
      })
      .on("mouseleave", () => {
        state.hoveredId = null;
        updateHighlight();
      })
      .on("click", (event, d) => {
        event.stopPropagation();
        closeAllPickers();
        selectNode(d.id, { focus: true });
      })
      .on("keydown", (event, d) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectNode(d.id, { focus: true });
        }
      });

    // Teenage Engineering orange outer beacon ring for selected node
    nodeSel
      .append("circle")
      .attr("class", "node-beacon")
      .attr("r", (d) => d._radius + 4.5);

    nodeSel
      .append("circle")
      .attr("class", "node-circle")
      .attr("r", (d) => d._radius)
      .attr("fill", (d) => nodeColor(d));

    nodeSel
      .append("text")
      .attr("class", "node-label")
      .attr("dx", (d) => d._radius + 6)
      .attr("dy", "0.35em")
      .text((d) => shortLabel(d));
    nodeSel.append("title").text((d) => cleanMath(d.title));

    const categoryLabels = {
      tutorials: "Guides", talks: "Talks", rua: "Robot-use", cap: "Code policies",
      verify: "Verification", bench: "Benchmarks", wam: "World models",
      vla: "Learned policies", foundations: "Foundations",
    };
    const hubs = rootG.append("g").attr("class", "category-icons").selectAll("g")
      .data(cats.filter((c) => byCat.has(c.id))).join("g")
      .attr("class", "category-icon").attr("role", "button").attr("tabindex", 0)
      .attr("aria-label", (d) => `Expand ${d.label}`)
      .attr("transform", (d) => {
        const point = clusterCenter.get(d.id);
        return `translate(${point.x},${point.y})`;
      })
      .on("click", (event, d) => { event.stopPropagation(); setCategory(d.id); })
      .on("keydown", (event, d) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setCategory(d.id);
          const firstItem = nodeSel.filter((node) => matchesFilters(node)).node();
          (firstItem || els.catTrigger).focus();
        }
      });
    hubs.append("circle").attr("r", 21).attr("fill", (d) => d.color);
    hubs.append("text").attr("class", "category-number").attr("dy", "0.34em")
      .text((d) => byCat.get(d.id).length);
    hubs.append("text").attr("class", "category-name").attr("y", 36)
      .text((d) => categoryLabels[d.id] || d.label);
    hubs.append("title").text((d) => d.label);
    state.hubs = hubs;

    const draw = () => {
      linkSel.attr("x1", (d) => d.source.x).attr("y1", (d) => d.source.y)
        .attr("x2", (d) => d.target.x).attr("y2", (d) => d.target.y);
      nodeSel.attr("transform", (d) => `translate(${d.x},${d.y})`);
    };
    state.draw = draw;
    const simulation = d3
      .forceSimulation(state.nodes)
      .force(
        "link",
        d3
          .forceLink(state.links)
          .id((d) => d.id)
          .distance((l) => (l.kind === "see-also" ? 88 : l.kind === "shared-author" ? 115 : 150))
          .strength((l) => (l.kind === "see-also" ? 0.32 : l.kind === "shared-author" ? 0.14 : 0.05))
      )
      .force("charge", d3.forceManyBody().strength(-165))
      .force("collide", d3.forceCollide().radius((d) => d._radius + 11))
      .force(
        "x",
        d3.forceX((d) => (clusterCenter.get(d.category) || { x: width / 2 }).x).strength(0.13)
      )
      .force(
        "y",
        d3.forceY((d) => (clusterCenter.get(d.category) || { y: height / 2 }).y).strength(0.13)
      )
      .on("tick", draw);

    state.simulation = simulation;

    nodeSel.call(
      d3
        .drag()
        .on("start", (event, d) => {
          if (!event.active) simulation.alphaTarget(0.22).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
    );

    // Pre-settle synchronously so first paint is crisp and centered
    for (let i = 0; i < 180; i += 1) simulation.tick();
    draw();
    simulation.alpha(0.05).restart();

    updateHighlight();
    fitToViewport(0);
    window.__graph = { selectNode, closeCard, fitToViewport, state };
  }

  function wireControls() {
    els.cardClose.addEventListener("click", closeCard);

    els.catTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePicker(els.catPicker, els.catTrigger, els.catMenu);
    });

    els.edgeTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePicker(els.edgePicker, els.edgeTrigger, els.edgeMenu);
    });

    document.addEventListener("click", (e) => {
      if (!els.catPicker.contains(e.target) && !els.edgePicker.contains(e.target)) {
        closeAllPickers();
      }
    });

    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      updateHighlight();
    });

    document.querySelectorAll("[data-edge-kind]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const kind = cb.dataset.edgeKind;
        if (cb.checked) state.activeEdgeKinds.add(kind);
        else state.activeEdgeKinds.delete(kind);
        els.edgeCountBadge.textContent = `${state.activeEdgeKinds.size}/4`;
        updateHighlight();
      });
    });

    els.zoomIn.addEventListener("click", () => {
      if (state.svg && state.zoomBehavior) {
        state.svg.transition().duration(240).call(state.zoomBehavior.scaleBy, 1.32);
      }
    });

    els.zoomOut.addEventListener("click", () => {
      if (state.svg && state.zoomBehavior) {
        state.svg.transition().duration(240).call(state.zoomBehavior.scaleBy, 0.76);
      }
    });

    els.zoomFit.addEventListener("click", () => fitToViewport(350));

    els.resetBtn.addEventListener("click", () => {
      state.activeCategory = "all";
      state.searchQuery = "";
      els.searchInput.value = "";
      state.activeEdgeKinds = new Set(["see-also", "shared-author", "shared-label", "shared-class"]);
      document.querySelectorAll("[data-edge-kind]").forEach((cb) => {
        cb.checked = true;
      });
      els.edgeCountBadge.textContent = "4/4";
      closeAllPickers();
      closeCard();
      setCategory("all");
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeAllPickers();
        closeCard();
        els.searchInput.blur();
      } else if (event.key === "/" && document.activeElement !== els.searchInput) {
        event.preventDefault();
        closeAllPickers();
        els.searchInput.focus();

      }
    });
  }

  async function boot() {
    wireControls();
    try {
      const res = await fetch(DATA_URL, { cache: "no-cache" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      initGraph(data);
    } catch (err) {
      els.status.textContent = `Failed to load data/graph.json (${err.message})`;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
