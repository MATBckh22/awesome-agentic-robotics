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
    rotation: [-12, -12],
  };

  const els = {
    stage: document.querySelector(".stage"),
    svg: document.getElementById("graph-svg"),
    status: document.getElementById("graph-status"),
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
    back: document.getElementById("back-to-globe"),
    card: document.getElementById("detail-card"),
    cardEyebrow: document.getElementById("card-eyebrow"),
    cardBody: document.getElementById("card-body"),
    cardClose: document.getElementById("card-close"),
  };

  let linkSel = null;
  let nodeSel = null;
  let hubSel, outline, graticule;
  const sphere = { type: "Sphere" };
  const grid = d3.geoGraticule().step([30, 20])();
  const projection = d3.geoOrthographic().clipAngle(90);
  const path = d3.geoPath(projection);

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

  function renderGlobe() {
    if (!nodeSel) return;
    const width = els.svg.clientWidth;
    const categoryMode = state.activeCategory !== "all";
    const filtered = categoryMode ? state.nodes.filter(matchesFilters) : [];
    const columns = width >= 1050 ? 3 : width >= 680 ? 2 : 1;
    const rows = Math.ceil(filtered.length / columns);
    const rowHeight = 74;
    els.svg.style.minHeight = categoryMode ? `${rows * rowHeight + 120}px` : "";
    const height = els.svg.clientHeight;
    const center = [width / 2, height / 2];
    const radius = Math.max(50, Math.min(width * 0.44, height * 0.42));
    projection.translate(center).scale(radius * state.zoomScale).rotate(state.rotation);
    outline.attr("d", path(sphere));
    graticule.attr("d", path(grid));
    const origin = projection.invert(center);
    const front = (coordinates) => d3.geoDistance(origin, coordinates) < Math.PI / 2;
    const positions = new Map();
    const pitch = (width - 48) / columns;

    if (categoryMode) {
      filtered.forEach((node, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        positions.set(node.id, [30 + column * pitch, 77 + row * rowHeight]);
      });
    }
    nodeSel
      .attr("display", (d) => positions.has(d.id) ? null : "none")
      .attr("tabindex", (d) => positions.has(d.id) ? 0 : -1)
      .attr("transform", (d) => positions.has(d.id) ? `translate(${positions.get(d.id)})` : null);
    if (categoryMode) {
      nodeSel.filter((d) => positions.has(d.id)).select(".node-label").each(function (d) {
        const label = d3.select(this);
        const left = d._radius + 9;
        const maxWidth = pitch - left - 12;
        label.text(null).attr("dx", null).attr("dy", null);
        let line = "";
        let tspan = label.append("tspan").attr("x", left).attr("y", 0);
        for (const word of cleanMath(d.title).split(/\s+/)) {
          const next = line ? line + " " + word : word;
          tspan.text(next);
          if (line && tspan.node().getComputedTextLength() > maxWidth) {
            tspan.text(line);
            tspan = label.append("tspan").attr("x", left).attr("dy", "1.18em").text(word);
            line = word;
          } else {
            line = next;
          }
        }
      });
    }

    hubSel
      .attr("display", (d) => categoryMode || !front(d.coords) || !state.nodes.some(n => n.category === d.id && matchesFilters(n)) ? "none" : null)
      .attr("transform", (d) => `translate(${projection(d.coords)})`);
    linkSel
      .attr("d", (d) => {
        if (categoryMode) {
          const a = positions.get(linkEndpointId(d.source));
          const b = positions.get(linkEndpointId(d.target));
          return a && b ? `M${a}L${b}` : null;
        }
        return null;
      });
  }

  function fitToViewport() {
    state.rotation = [-12, -12];
    state.zoomScale = 1;
    updateHighlight();
  }

  function focusNodeOnCanvas(node) {
    renderGlobe();
    if (state.activeCategory !== "all") {
      nodeSel.filter((d) => d.id === node.id).node()?.scrollIntoView({ block: "nearest" });
    }
  }

  function setCategory(category) {
    state.activeCategory = category;
    els.back.hidden = category === "all";
    els.svg.parentElement.classList.toggle("category-focus", category !== "all");
    els.svg.parentElement.scrollTop = 0;
    closeCard();
    closeAllPickers();
    renderCategoryPicker();
    fitToViewport();
    requestAnimationFrame(renderGlobe);
  }

  function zoomBy(factor) {
    state.zoomScale = Math.max(0.65, Math.min(2.2, state.zoomScale * factor));
    updateHighlight();
  }

  function selectNode(nodeId, { focus = false } = {}) {
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    if (state.activeCategory !== node.category) setCategory(node.category);
    state.selectedId = node.id;
    openCard(node);
    updateHighlight();
    if (focus) focusNodeOnCanvas(node);
  }

  /* ── Highlight & Smart Label Decluttering ───────────────────────────────── */

  function updateHighlight() {
    if (!nodeSel || !linkSel) return;

    const focusId = state.hoveredId || state.selectedId;
    const neighborSet = focusId ? new Set([focusId, ...getNeighbors(focusId).keys()]) : null;
    const hasFilter = state.activeCategory !== "all" || state.searchQuery.trim().length > 0;
    const zoomedIn = state.zoomScale >= 1.18;

    let visibleCount = 0;
    nodeSel
      .classed("selected", (d) => d.id === state.selectedId)
      .classed("neighbor", (d) => Boolean(neighborSet && neighborSet.has(d.id)))
      .classed("dimmed", (d) => {
        const match = matchesFilters(d);
        if (match) visibleCount += 1;
        if (!match) return true;
        if (neighborSet && !neighborSet.has(d.id)) return true;
        return false;
      })
      .classed("label-visible", (d) => {
        if (!matchesFilters(d)) return false;
        if (hasFilter || zoomedIn) return true;
        return d._isHub;
      });

    linkSel
      .style("display", (l) => (state.activeEdgeKinds.has(l.kind) ? null : "none"))
      .classed("highlighted", (l) => {
        if (!focusId) return false;
        const s = linkEndpointId(l.source);
        const t = linkEndpointId(l.target);
        return s === focusId || t === focusId;
      })
      .classed("dimmed", (l) => {
        const s = linkEndpointId(l.source);
        const t = linkEndpointId(l.target);
        if (focusId && s !== focusId && t !== focusId) return true;
        if (hasFilter) {
          const sn = state.nodes.find((n) => n.id === s);
          const tn = state.nodes.find((n) => n.id === t);
          if (!sn || !tn || !matchesFilters(sn) || !matchesFilters(tn)) return true;
        }
        return false;
      });

    renderGlobe();
    const activeLinksCount = getVisibleLinks().length;
    els.status.textContent = `${visibleCount} / ${state.nodes.length} nodes · ${activeLinksCount} edges`;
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

    // Show clean hub labels at rest (top 3 hubs per category) to prevent label clutter
    const byCat = new Map();
    for (const n of state.nodes) {
      n._degree = degree.get(n.id) || 0;
      n._radius = isVideoNode(n) ? 6.5 : Math.min(11.5, 4.8 + Math.sqrt(n._degree) * 1.35);
      if (!byCat.has(n.category)) byCat.set(n.category, []);
      byCat.get(n.category).push(n);
    }
    for (const arr of byCat.values()) {
      arr.sort((a, b) => b._degree - a._degree);
      arr.forEach((n, i) => {
        n._isHub = i < 3;
      });
    }

    renderCategoryPicker();

    const cats = [...(data.categories || [])]
      .filter((c) => byCat.has(c.id))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    const iconLabels = {
      tutorials: "Guides", talks: "Talks", rua: "Robot-use", cap: "Code policies",
      verify: "Verification", bench: "Benchmarks", wam: "World models",
      vla: "Learned policies", foundations: "Foundations",
    };
    const positions = [[-42, 27], [4, 42], [47, 23], [-48, -19], [0, -1],
      [48, -23], [121, 26], [163, -19], [-125, -24]];
    const hubs = cats.map((category, i) => ({
      ...category, coords: positions[i] || [i * 137.5, 0],
      iconLabel: iconLabels[category.id] || category.label,
      count: byCat.get(category.id).length,
    }));

    const svg = d3.select(els.svg);
    svg.selectAll("*").remove();
    const fill = svg.append("defs").append("radialGradient")
      .attr("id", "globe-surface").attr("cx", "34%").attr("cy", "28%").attr("r", "74%");
    fill.append("stop").attr("offset", "0%").attr("stop-color", "#fffef9");
    fill.append("stop").attr("offset", "75%").attr("stop-color", "#eeeee4");
    fill.append("stop").attr("offset", "100%").attr("stop-color", "#d7d9cc");
    outline = svg.append("path").attr("class", "globe-surface");
    graticule = svg.append("path").attr("class", "globe-grid");
    linkSel = svg.append("g").attr("class", "links-layer").selectAll("path")
      .data(state.links).join("path").attr("class", (d) => `link kind-${d.kind}`);
    const nodeG = svg.append("g").attr("class", "nodes-layer");

    svg.call(d3.drag().clickDistance(5).on("drag", (event) => {
      if (state.activeCategory !== "all") return;
      const speed = 65 / Math.max(85, projection.scale());
      state.rotation[0] += event.dx * speed;
      state.rotation[1] = Math.max(-85, Math.min(85, state.rotation[1] - event.dy * speed));
      renderGlobe();
    }).filter(() => state.activeCategory === "all"));
    svg.on("wheel.globe", (event) => {
      if (state.activeCategory !== "all") return;
      event.preventDefault();
      zoomBy(Math.exp(Math.max(-120, Math.min(120, -event.deltaY)) * 0.002));
    }, { passive: false });
    svg.on("click", (event) => {
      closeAllPickers();
      if (event.target === els.svg || event.target === outline.node()) closeCard();
    });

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
    hubSel = svg.append("g").attr("class", "category-markers").selectAll("g")
      .data(hubs).join("g").attr("class", "category-marker")
      .attr("role", "button").attr("tabindex", 0)
      .attr("aria-label", (d) => `${d.label}, ${d.count} items`)
      .on("click", (event, d) => { event.stopPropagation(); setCategory(d.id); })
      .on("keydown", (event, d) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setCategory(d.id);
        }
      });
    hubSel.append("circle").attr("r", 23).attr("fill", (d) => d.color || "#245bb9");
    hubSel.append("text").attr("class", "category-count").attr("dy", "0.34em").text((d) => d.count);
    hubSel.append("text").attr("class", "category-marker-label").attr("y", 40).text((d) => d.iconLabel);
    hubSel.append("title").text((d) => d.label);
    new ResizeObserver(renderGlobe).observe(els.svg.parentElement);
    document.fonts.ready.then(renderGlobe);

    updateHighlight();
    fitToViewport();
    window.__graph = { selectNode, closeCard, fitToViewport, state };
  }

  function wireControls() {
    els.cardClose.addEventListener("click", closeCard);
    els.back.addEventListener("click", () => setCategory("all"));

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

    els.searchInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      const match = state.nodes.find(matchesFilters);
      if (match) selectNode(match.id, { focus: true });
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

    els.zoomIn.addEventListener("click", () => zoomBy(1.22));
    els.zoomOut.addEventListener("click", () => zoomBy(1 / 1.22));
    els.zoomFit.addEventListener("click", fitToViewport);

    els.resetBtn.addEventListener("click", () => {
      state.activeCategory = "all";
      els.back.hidden = true;
      els.svg.parentElement.classList.remove("category-focus");
      state.searchQuery = "";
      els.searchInput.value = "";
      state.activeEdgeKinds = new Set(["see-also", "shared-author", "shared-label", "shared-class"]);
      document.querySelectorAll("[data-edge-kind]").forEach((cb) => {
        cb.checked = true;
      });
      els.edgeCountBadge.textContent = "4/4";
      closeAllPickers();
      closeCard();
      renderCategoryPicker();
      fitToViewport();
      updateHighlight();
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
