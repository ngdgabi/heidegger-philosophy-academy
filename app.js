(function () {
  const STORAGE_KEY = "heidegger_philosophy_academy_v1";

  const state = Object.assign(
    {
      lang: "hu",
      theme: "dark",
      view: "home",
      chapterId: "ch0",
      completedChapters: [],
      masteredTheses: [],
      quizAnswers: {},
      beginnerHighlight: true,
      labsCat: "all",
      glossaryCat: "all"
    },
    (() => {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
    })()
  );

  let activeCleanups = [];
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }
  function t(key) { return (window.HEIDEGGER.i18n[state.lang] && window.HEIDEGGER.i18n[state.lang][key]) || (window.HEIDEGGER.i18n.hu && window.HEIDEGGER.i18n.hu[key]) || key; }
  function L(obj) { if (!obj) return ""; if (typeof obj === "string") return obj; return obj[state.lang] || obj.hu || obj.en || obj.de || ""; }
  function cleanupSims() { activeCleanups.forEach((fn) => { try { if (typeof fn === "function") fn(); } catch {} }); activeCleanups = []; }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀" : "☾";
  }

  function applyBeginnerHighlight() {
    document.body.classList.toggle("hide-beginner-highlight", !state.beginnerHighlight);
    const cb = document.getElementById("beginnerHighlightToggle");
    if (cb) cb.checked = state.beginnerHighlight;
  }

  function updateProgressPill() {
    const total = window.HEIDEGGER.chapters.length;
    const done = state.completedChapters.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const el = document.getElementById("progressText");
    if (el) el.textContent = `${pct}% (${done}/${total})`;
  }

  function updateChromeText() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    const search = document.getElementById("globalSearch");
    if (search) search.placeholder = t("searchPlaceholder");
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("active", b.dataset.lang === state.lang); });
    updateProgressPill();
  }

  function closeMobileSidebar() { const sb = document.getElementById("sidebar"); if (sb) sb.classList.remove("open"); }

  function jumpToChapter(chId, secId) {
    state.view = "chapter"; state.chapterId = chId; saveState(); closeMobileSidebar(); renderAll();
    if (secId) {
      setTimeout(() => { const el = document.getElementById(secId); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function renderSidebar() {
    document.querySelectorAll(".sidebar .nav-item[data-view]").forEach((b) => { b.classList.toggle("active", state.view === b.dataset.view); });
    const nav = document.getElementById("chapterNav");
    nav.innerHTML = "";
    let lastPart = null;
    window.HEIDEGGER.chapters.forEach((ch) => {
      if (ch.part && ch.part !== lastPart) {
        lastPart = ch.part;
        const pObj = (window.HEIDEGGER.parts || []).find((p) => p.id === ch.part);
        const div = document.createElement("div");
        div.className = "part-divider";
        div.textContent = pObj ? L(pObj.short) : ch.part;
        nav.appendChild(div);
      }
      const isDone = state.completedChapters.includes(ch.id);
      const isActive = state.view === "chapter" && state.chapterId === ch.id;
      const btn = document.createElement("button");
      btn.className = `nav-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""}`;
      btn.innerHTML = `<span class="nav-icon">${ch.num}</span><span class="nav-label">${L(ch.shortTitle)}</span><span class="nav-badge">${isDone ? "✓" : ch.sections.length}</span>`;
      btn.addEventListener("click", () => jumpToChapter(ch.id));
      nav.appendChild(btn);

      if (isActive) {
        const sub = document.createElement("div");
        sub.className = "sub-nav";
        ch.sections.forEach((sec) => {
          const sb = document.createElement("button");
          sb.className = "sub-nav-btn";
          const title = L(sec.title);
          sb.textContent = `${sec.num} ${title.slice(0, 34)}${title.length > 34 ? "…" : ""}`;
          sb.addEventListener("click", () => {
            closeMobileSidebar();
            const target = document.getElementById(sec.id);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          sub.appendChild(sb);
        });
        nav.appendChild(sub);
      }
    });
  }

  function createSimBox(simId) {
    const sim = window.HEIDEGGER.simulators[simId];
    if (!sim) return document.createElement("div");
    const box = document.createElement("div");
    box.className = "sim-box";
    box.innerHTML = `
      <div class="sim-header">
        <div class="sim-title-group">
          <span class="sim-pill">${t("interactiveLabTag")}</span>
          <h3 class="sim-title">${L(sim.title)}</h3>
        </div>
      </div>
      <p class="sim-desc">${L(sim.desc)}</p>
      <div class="sim-body"></div>
    `;
    const body = box.querySelector(".sim-body");
    try {
      const cleanup = sim.mount(body, state.lang, { jumpToChapter });
      if (typeof cleanup === "function") activeCleanups.push(cleanup);
    } catch (err) {
      body.innerHTML = `<div class="callout warning"><div class="callout-title">Simulator Error</div><div>${String(err)}</div></div>`;
    }
    return box;
  }

  function renderHome(main) {
    const simCount = Object.keys(window.HEIDEGGER.simulators || {}).length;
    const gCount = (window.HEIDEGGER.glossary || []).length;
    const tCount = (window.HEIDEGGER.theses || []).length;
    const qCount = (window.HEIDEGGER.quizzes || []).length;
    const sources = window.HEIDEGGER.sources || [];

    main.innerHTML = `
      <section class="hero">
        <div class="hero-eyebrow">${t("heroEyebrow")}</div>
        <h1>${t("heroTitle")}</h1>
        <p>${t("heroLead")}</p>
        <div class="hero-stats">
          <div class="stat-chip"><strong>${window.HEIDEGGER.chapters.length}</strong><span>${t("statChapters")}</span></div>
          <div class="stat-chip"><strong>${gCount}</strong><span>${t("statGlossary")}</span></div>
          <div class="stat-chip"><strong>${simCount}</strong><span>${t("statLabs")}</span></div>
          <div class="stat-chip"><strong>${tCount}</strong><span>${t("statTheses")}</span></div>
          <div class="stat-chip"><strong>${qCount}</strong><span>${t("statQuizzes")}</span></div>
          <div class="stat-chip"><strong>HU / EN / 中文 / DE</strong><span>${t("statLangs")}</span></div>
        </div>
        <div class="btn-row">
          <button class="primary-btn" id="heroStart">${t("startCourse")}</button>
          <button class="secondary-btn" id="heroGlossary">${t("openGlossary")}</button>
          <button class="secondary-btn" id="heroLabs">${t("openLabs")}</button>
          <button class="ghost-btn" id="heroTheses">${t("openTheses")}</button>
        </div>
      </section>

      <h2 style="margin:0 0 10px;font-family:var(--font-serif);font-size:20px;">${t("sourcesTitle")}</h2>
      <div class="source-strip">
        ${sources.map((s) => `
          <div class="source-card">
            <span class="sc-tag">${L(s.tag)}</span>
            <h4>${s.title}</h4>
            <p>${L(s.desc)}</p>
          </div>
        `).join("")}
      </div>

      <h2 style="margin:0 0 10px;font-family:var(--font-serif);font-size:21px;">${t("roadmapTitle")}</h2>
      <div id="homeRoadmap"></div>
    `;
    main.querySelector("#heroStart").addEventListener("click", () => jumpToChapter("ch0"));
    main.querySelector("#heroGlossary").addEventListener("click", () => { state.view = "glossary"; saveState(); renderAll(); window.scrollTo(0, 0); });
    main.querySelector("#heroLabs").addEventListener("click", () => { state.view = "labs"; saveState(); renderAll(); window.scrollTo(0, 0); });
    main.querySelector("#heroTheses").addEventListener("click", () => { state.view = "theses"; saveState(); renderAll(); window.scrollTo(0, 0); });

    const container = main.querySelector("#homeRoadmap");
    (window.HEIDEGGER.parts || []).forEach((part) => {
      const partCh = window.HEIDEGGER.chapters.filter((c) => c.part === part.id);
      if (!partCh.length) return;
      const h = document.createElement("div");
      h.className = "part-section-title";
      h.textContent = L(part.title);
      container.appendChild(h);

      const grid = document.createElement("div");
      grid.className = "card-grid";
      partCh.forEach((ch) => {
        const done = state.completedChapters.includes(ch.id);
        const card = document.createElement("div");
        card.className = "card clickable";
        card.innerHTML = `<span class="card-tag ${ch.tagColor || ""}">${ch.num} ${done ? "• ✓" : ""}</span><h3>${L(ch.title)}</h3><p>${L(ch.lead)}</p>`;
        card.addEventListener("click", () => jumpToChapter(ch.id));
        grid.appendChild(card);
      });
      container.appendChild(grid);
    });
  }

  function renderGlossaryView(main) {
    const items = window.HEIDEGGER.glossary || [];
    const cats = [
      { id: "all", label: { hu: `Összes (${items.length})`, en: `All (${items.length})`, zh: `全部 (${items.length})`, de: `Alle (${items.length})` } },
      { id: "seinsfrage", label: { hu: "Seinsfrage & Ontológia", en: "Seinsfrage & Ontology", zh: "Seinsfrage 与存在论", de: "Seinsfrage & Ontologie" } },
      { id: "dasein", label: { hu: "Dasein & In-der-Welt-sein", en: "Dasein & Worldhood", zh: "Dasein 与世界性", de: "Dasein & In-der-Welt-sein" } },
      { id: "everyday", label: { hu: "Alltäglichkeit, Angst & Sorge", en: "Everydayness, Angst & Sorge", zh: "日常性、Angst 与 Sorge", de: "Alltäglichkeit, Angst & Sorge" } },
      { id: "temporality", label: { hu: "Tod, Gewissen & Zeitlichkeit", en: "Death, Conscience & Temporality", zh: "死亡、良知与 Zeitlichkeit", de: "Tod, Gewissen & Zeitlichkeit" } },
      { id: "kehre", label: { hu: "Kehre, Denken & Technik", en: "Kehre, Thinking & Technology", zh: "Kehre、思与技术", de: "Kehre, Denken & Technik" } }
    ];

    main.innerHTML = `
      <div class="chapter-header">
        <div>
          <span class="card-tag amber">${t("glossaryTag")}</span>
          <h1>${t("glossaryViewTitle")}</h1>
          <p class="chapter-lead">${t("glossaryViewLead")}</p>
        </div>
      </div>
      <div class="sim-controls" style="margin-bottom:12px;">
        <div class="ctrl" style="flex:1;"><input type="search" id="glossSearch" placeholder="${t("searchGlossary")}" /></div>
      </div>
      <div class="sim-tabs" id="glossTabs"></div>
      <div class="card-grid" id="glossGrid"></div>
    `;

    const tabsEl = main.querySelector("#glossTabs");
    const gridEl = main.querySelector("#glossGrid");
    const searchEl = main.querySelector("#glossSearch");

    function renderGrid() {
      const q = (searchEl.value || "").trim().toLowerCase();
      tabsEl.innerHTML = cats.map((c) => `<button class="sim-tab ${state.glossaryCat === c.id ? "active" : ""}" data-cat="${c.id}">${L(c.label)}</button>`).join("");
      tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { state.glossaryCat = b.dataset.cat; saveState(); renderGrid(); }));

      const filt = items.filter((it) => {
        if (state.glossaryCat !== "all" && it.cat !== state.glossaryCat) return false;
        if (!q) return true;
        return it.term.toLowerCase().includes(q) || (it.etym || "").toLowerCase().includes(q) || L(it.def).toLowerCase().includes(q) || L(it.trap).toLowerCase().includes(q);
      });

      if (!filt.length) {
        gridEl.innerHTML = `<div class="callout warning"><div>${t("noSearchResults")}</div></div>`;
        return;
      }

      gridEl.innerHTML = "";
      filt.forEach((it) => {
        const card = document.createElement("div");
        card.className = "glossary-card";
        card.innerHTML = `
          <div class="glossary-head">
            <div class="glossary-de">${it.term}</div>
            <button class="ghost-btn small g-jump" data-ch="${it.ch}">${it.ref} →</button>
          </div>
          <div class="glossary-etym">${it.etym}</div>
          <p class="glossary-def">${L(it.def)}</p>
          <div class="glossary-trap"><strong>${t("commonTrapLabel")}:</strong> ${L(it.trap)}</div>
        `;
        card.querySelector(".g-jump").addEventListener("click", () => jumpToChapter(it.ch));
        gridEl.appendChild(card);
      });
    }

    searchEl.addEventListener("input", renderGrid);
    renderGrid();
  }

  function renderLabsHub(main) {
    const simIds = Object.keys(window.HEIDEGGER.simulators || {});
    const cats = [
      { id: "all", label: { hu: `Összes (${simIds.length})`, en: `All (${simIds.length})`, zh: `全部 (${simIds.length})`, de: `Alle (${simIds.length})` } },
      { id: "sz1", label: { hu: "Seinsfrage & Sein und Zeit I.", en: "Seinsfrage & Being and Time I", zh: "存在之问与《存在与时间》第一篇", de: "Seinsfrage & Sein und Zeit I" } },
      { id: "sz2", label: { hu: "Sein und Zeit II. (Tod & Zeitlichkeit)", en: "Being and Time II (Death & Time)", zh: "《存在与时间》第二篇（死亡与时间性）", de: "Sein und Zeit II (Tod & Zeitlichkeit)" } },
      { id: "late", label: { hu: "Kehre, Was heißt Denken? & Szintézis", en: "Kehre, Thinking & Synthesis", zh: "转向、《何为思？》与综合", de: "Kehre, Was heißt Denken? & Synthese" } }
    ];
    main.innerHTML = `
      <div class="chapter-header"><div><span class="card-tag emerald">${t("interactiveLabTag")}</span><h1>${t("labsHubTitle")}</h1><p class="chapter-lead">${t("labsHubLead")}</p></div></div>
      <div class="sim-tabs" id="labsCatTabs"></div>
      <div id="labsContainer"></div>
    `;
    const tabsEl = main.querySelector("#labsCatTabs"), wrap = main.querySelector("#labsContainer");
    function renderList() {
      cleanupSims();
      tabsEl.innerHTML = cats.map((c) => `<button class="sim-tab ${state.labsCat === c.id ? "active" : ""}" data-cat="${c.id}">${L(c.label)}</button>`).join("");
      tabsEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { state.labsCat = b.dataset.cat; saveState(); renderList(); }));
      wrap.innerHTML = "";
      simIds.forEach((simId) => {
        const sim = window.HEIDEGGER.simulators[simId];
        if (state.labsCat !== "all" && sim.category !== state.labsCat) return;
        const box = createSimBox(simId);
        if (sim.chapter && sim.chapter !== "all") {
          const jumpBtn = document.createElement("button");
          jumpBtn.className = "ghost-btn small";
          jumpBtn.textContent = `${t("openInChapter")} (${sim.chapter.toUpperCase()})`;
          jumpBtn.addEventListener("click", () => jumpToChapter(sim.chapter));
          box.querySelector(".sim-header").appendChild(jumpBtn);
        }
        wrap.appendChild(box);
      });
    }
    renderList();
  }

  function renderThesesView(main) {
    main.innerHTML = `<div class="chapter-header"><div><span class="card-tag violet">${t("thesesTag")}</span><h1>${t("thesesViewTitle")}</h1><p class="chapter-lead">${t("thesesViewLead")}</p></div></div>`;
    if (window.HEIDEGGER.simulators.heideggerSynthesisLab) main.appendChild(createSimBox("heideggerSynthesisLab"));

    // 10 Core Theses
    const sec1 = document.createElement("section");
    sec1.className = "lesson-section";
    sec1.innerHTML = `<h2><span class="sec-num">1–10</span> ${t("tenThesesHeading")}</h2><div id="thesesList"></div>`;
    const tList = sec1.querySelector("#thesesList");
    (window.HEIDEGGER.theses || []).forEach((item) => {
      const done = state.masteredTheses.includes(item.id);
      const card = document.createElement("div");
      card.className = "q-item";
      card.innerHTML = `
        <button class="q-summary" type="button">
          <div>
            <div class="q-meta">
              <span class="pill firm">${item.code}</span>
              <span class="pill topic">${item.pillar}</span>
              <span class="pill diff">${item.chRef}</span>
              ${done ? `<span class="pill solved">${t("markSolved")} ✓</span>` : ""}
            </div>
            <div class="q-prompt">${L(item.statement)}</div>
          </div>
          <span style="font-size:18px;color:var(--text-muted);">▾</span>
        </button>
        <div class="q-body hidden">
          <div class="btn-row" style="margin-top:12px;">
            <button class="secondary-btn small solve-toggle">${done ? t("completed") : t("markSolved")}</button>
            <button class="ghost-btn small ch-jump">${item.ch.toUpperCase()} →</button>
          </div>
          <div class="q-hint"><strong>${t("thesisEvidence")}:</strong> ${L(item.evidence)}</div>
        </div>
      `;
      const body = card.querySelector(".q-body");
      card.querySelector(".q-summary").addEventListener("click", () => body.classList.toggle("hidden"));
      card.querySelector(".solve-toggle").addEventListener("click", () => {
        const idx = state.masteredTheses.indexOf(item.id);
        if (idx === -1) state.masteredTheses.push(item.id); else state.masteredTheses.splice(idx, 1);
        saveState(); renderAll();
      });
      card.querySelector(".ch-jump").addEventListener("click", () => jumpToChapter(item.ch));
      tList.appendChild(card);
    });
    main.appendChild(sec1);

    // 6 Critical Objections & Honest Answers
    const sec2 = document.createElement("section");
    sec2.className = "lesson-section";
    sec2.innerHTML = `<h2><span class="sec-num">Q&A</span> ${t("critiquesHeading")}</h2><div id="critList"></div>`;
    const cList = sec2.querySelector("#critList");
    (window.HEIDEGGER.critiques || []).forEach((qa) => {
      const card = document.createElement("div");
      card.className = "q-item";
      card.innerHTML = `
        <button class="q-summary" type="button">
          <div><div class="q-meta"><span class="pill firm">${qa.tag}</span></div><div class="q-prompt">${L(qa.q)}</div></div>
          <span style="font-size:18px;color:var(--text-muted);">▾</span>
        </button>
        <div class="q-body hidden"><div class="q-solution" style="margin-top:12px;">${L(qa.a)}</div></div>
      `;
      card.querySelector(".q-summary").addEventListener("click", () => card.querySelector(".q-body").classList.toggle("hidden"));
      cList.appendChild(card);
    });
    main.appendChild(sec2);

    // Searchable Thinkers & Commentators Index
    const items = window.HEIDEGGER.thinkers || [];
    const allLbl = t("allCategories");
    const cats = [allLbl, ...Array.from(new Set(items.map((x) => x.tradition)))];
    let selectedCat = cats[0];

    const sec3 = document.createElement("section");
    sec3.className = "lesson-section";
    sec3.innerHTML = `
      <h2><span class="sec-num">▤</span> ${t("thinkersHeading")} (${items.length})</h2>
      <div class="sim-controls" style="margin-bottom:10px;"><div class="ctrl" style="flex:1;"><input type="search" id="thinkerSearch" placeholder="${t("searchThinkers")}" /></div></div>
      <div class="q-filters" id="thinkerFilters"></div>
      <div class="table-wrap"><table class="qtable"><thead><tr><th>${t("colThinker")}</th><th>${t("colTradition")}</th><th>${t("colWork")}</th><th>${t("colRole")}</th><th>${t("colChapter")}</th></tr></thead><tbody id="thinkerBody"></tbody></table></div>
    `;
    const filtersEl = sec3.querySelector("#thinkerFilters"), bodyEl = sec3.querySelector("#thinkerBody"), searchEl = sec3.querySelector("#thinkerSearch");
    function renderFilters() {
      filtersEl.innerHTML = cats.map((c) => `<button class="sim-tab ${c === selectedCat ? "active" : ""}" data-c="${c}">${c}</button>`).join("");
      filtersEl.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { selectedCat = b.dataset.c; renderFilters(); renderRows(); }));
    }
    function renderRows() {
      const q = (searchEl.value || "").trim().toLowerCase();
      const filt = items.filter((it) => {
        if (selectedCat !== allLbl && it.tradition !== selectedCat) return false;
        if (!q) return true;
        return it.name.toLowerCase().includes(q) || it.work.toLowerCase().includes(q) || it.tradition.toLowerCase().includes(q) || L(it.role).toLowerCase().includes(q);
      });
      bodyEl.innerHTML = filt.map((it) => `<tr><td><b>${it.name}</b></td><td><span class="pill topic">${it.tradition}</span></td><td style="font-style:italic;font-size:12.8px;">${it.work}</td><td style="font-size:12.8px;">${L(it.role)}</td><td><button class="ghost-btn small a-jump" data-ch="${it.ch}">${it.ch.toUpperCase()} →</button></td></tr>`).join("");
      bodyEl.querySelectorAll(".a-jump").forEach((b) => b.addEventListener("click", () => jumpToChapter(b.dataset.ch)));
    }
    searchEl.addEventListener("input", renderRows);
    renderFilters(); renderRows();
    main.appendChild(sec3);
  }

  function renderChapter(main) {
    const chIdx = window.HEIDEGGER.chapters.findIndex((c) => c.id === state.chapterId);
    const ch = window.HEIDEGGER.chapters[chIdx >= 0 ? chIdx : 0];
    const isDone = state.completedChapters.includes(ch.id);

    const header = document.createElement("div");
    header.className = "chapter-header";
    header.innerHTML = `
      <div>
        <span class="card-tag ${ch.tagColor || ""}">${ch.num} • ${ch.sourceBadge ? L(ch.sourceBadge) : ""}</span>
        <h1>${L(ch.title)}</h1>
        <p class="chapter-lead">${L(ch.lead)}</p>
      </div>
      <button class="${isDone ? "secondary-btn" : "primary-btn"}" id="toggleCompleteBtn">${isDone ? t("completed") : t("markComplete")}</button>
    `;
    main.appendChild(header);
    header.querySelector("#toggleCompleteBtn").addEventListener("click", () => {
      const idx = state.completedChapters.indexOf(ch.id);
      if (idx === -1) state.completedChapters.push(ch.id); else state.completedChapters.splice(idx, 1);
      saveState(); renderAll();
    });

    ch.sections.forEach((sec) => {
      const secEl = document.createElement("section");
      secEl.className = "lesson-section"; secEl.id = sec.id;
      secEl.innerHTML = `<h2><span class="sec-num">${sec.num}</span> ${L(sec.title)}</h2>`;
      sec.blocks.forEach((blk) => {
        if (blk.type === "html") {
          const div = document.createElement("div"); div.innerHTML = L(blk.content); secEl.appendChild(div);
        } else if (blk.type === "quote") {
          const q = document.createElement("blockquote"); q.className = "quote-block";
          q.innerHTML = `„${L(blk.text)}”<span class="quote-author">— ${L(blk.author)}</span>`;
          secEl.appendChild(q);
        } else if (blk.type === "callout") {
          const box = document.createElement("div");
          const v = blk.variant || "beginner";
          box.className = `callout ${v}`;
          const map = { beginner: ["💡", "beginnerBox"], concept: ["❖", "conceptBox"], case: ["◈", "caseBox"], defense: ["★", "defenseBox"], warning: ["!", "warningBox"] };
          const [icon, key] = map[v] || ["💡", "beginnerBox"];
          box.innerHTML = `<div class="callout-title"><span>${icon}</span> ${blk.customTitle ? L(blk.customTitle) : t(key)}</div><div>${L(blk.content)}</div>`;
          secEl.appendChild(box);
        } else if (blk.type === "table") {
          const wrap = document.createElement("div"); wrap.className = "table-wrap";
          const headers = L(blk.headers), rows = L(blk.rows);
          wrap.innerHTML = `<table class="qtable"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
          secEl.appendChild(wrap);
        } else if (blk.type === "simulator") {
          secEl.appendChild(createSimBox(blk.simId));
        }
      });
      main.appendChild(secEl);
    });

    const footer = document.createElement("div");
    footer.className = "chapter-footer-nav";
    const prev = window.HEIDEGGER.chapters[chIdx - 1], next = window.HEIDEGGER.chapters[chIdx + 1];
    footer.innerHTML = `<div>${prev ? `<button class="secondary-btn" id="prevChBtn">${t("prevChapter")}: ${L(prev.shortTitle)}</button>` : ""}</div><div>${next ? `<button class="primary-btn" id="nextChBtn">${t("nextChapter")}: ${L(next.shortTitle)}</button>` : ""}</div>`;
    if (prev) footer.querySelector("#prevChBtn").addEventListener("click", () => jumpToChapter(prev.id));
    if (next) footer.querySelector("#nextChBtn").addEventListener("click", () => jumpToChapter(next.id));
    main.appendChild(footer);
  }

  function renderQuiz(main) {
    const qs = window.HEIDEGGER.quizzes || [];
    let correctCnt = 0;
    qs.forEach((q) => { if (state.quizAnswers[q.id] === q.correct) correctCnt++; });
    main.innerHTML = `
      <div class="chapter-header">
        <div><span class="card-tag violet">${t("quizTag")}</span><h1>${t("quizTitle")}</h1><p class="chapter-lead">${t("quizLead")}</p></div>
        <div class="btn-row"><div class="progress-pill">${t("quizScore")}: ${correctCnt} / ${qs.length}</div><button class="ghost-btn small" id="quizResetBtn">${t("quizReset")}</button></div>
      </div>
      <div id="quizList"></div>
    `;
    main.querySelector("#quizResetBtn").addEventListener("click", () => { state.quizAnswers = {}; saveState(); renderAll(); });
    const list = main.querySelector("#quizList");
    qs.forEach((q, idx) => {
      const picked = state.quizAnswers[q.id];
      const card = document.createElement("div"); card.className = "quiz-card";
      const opts = L(q.options);
      card.innerHTML = `
        <div class="pill topic" style="margin-bottom:8px;">Q${idx + 1} • ${q.chapter.toUpperCase()}</div>
        <h3 style="margin:0 0 12px;font-family:var(--font-serif);font-size:17px;">${L(q.q)}</h3>
        <div class="quiz-options">${opts.map((o, oi) => {
          let cls = "quiz-opt";
          if (picked !== undefined) { if (oi === q.correct) cls += " correct"; else if (oi === picked) cls += " wrong"; }
          return `<button class="${cls}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${o}</button>`;
        }).join("")}</div>
        ${picked !== undefined ? `<div class="callout ${picked === q.correct ? "beginner" : "warning"}" style="margin-top:10px;"><div>${L(q.exp)}</div></div>` : ""}
      `;
      card.querySelectorAll(".quiz-opt").forEach((btn) => btn.addEventListener("click", () => { state.quizAnswers[q.id] = +btn.dataset.oi; saveState(); renderAll(); }));
      list.appendChild(card);
    });
  }

  function setupSearch() {
    const input = document.getElementById("globalSearch"), drop = document.getElementById("searchResults");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { drop.classList.add("hidden"); return; }
      const hits = [];
      (window.HEIDEGGER.glossary || []).forEach((g) => {
        if (g.term.toLowerCase().includes(q) || L(g.def).toLowerCase().includes(q)) {
          hits.push({ title: `[DE] ${g.term}`, meta: `${g.ref} • ${L(g.def).slice(0, 72)}…`, action: () => jumpToChapter(g.ch) });
        }
      });
      window.HEIDEGGER.chapters.forEach((ch) => {
        ch.sections.forEach((sec) => {
          if (L(sec.title).toLowerCase().includes(q) || L(ch.title).toLowerCase().includes(q)) {
            hits.push({ title: `${sec.num} ${L(sec.title)}`, meta: L(ch.shortTitle), action: () => jumpToChapter(ch.id, sec.id) });
          }
        });
      });
      (window.HEIDEGGER.thinkers || []).forEach((a) => {
        if (a.name.toLowerCase().includes(q) || a.work.toLowerCase().includes(q)) {
          hits.push({ title: `[THINKER] ${a.name}`, meta: `${a.tradition} • ${a.work}`, action: () => jumpToChapter(a.ch) });
        }
      });
      Object.entries(window.HEIDEGGER.simulators || {}).forEach(([id, sim]) => {
        if (L(sim.title).toLowerCase().includes(q)) {
          hits.push({ title: `[LAB] ${L(sim.title)}`, meta: (sim.chapter || "ALL").toUpperCase(), action: () => { if (sim.chapter && sim.chapter !== "all") jumpToChapter(sim.chapter); else { state.view = "labs"; saveState(); renderAll(); } } });
        }
      });
      if (!hits.length) drop.innerHTML = `<div style="padding:10px 12px;font-size:13px;color:var(--text-muted);">${t("noSearchResults")}</div>`;
      else {
        drop.innerHTML = "";
        hits.slice(0, 14).forEach((h) => {
          const btn = document.createElement("button"); btn.className = "search-item";
          btn.innerHTML = `<span class="search-item-title">${h.title}</span><span class="search-item-meta">${h.meta}</span>`;
          btn.addEventListener("click", () => { drop.classList.add("hidden"); input.value = ""; h.action(); });
          drop.appendChild(btn);
        });
      }
      drop.classList.remove("hidden");
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".search-wrap")) drop.classList.add("hidden"); });
  }

  function renderAll() {
    cleanupSims(); applyTheme(); applyBeginnerHighlight(); updateChromeText(); renderSidebar();
    const main = document.getElementById("mainContent"); main.innerHTML = "";
    if (state.view === "home") renderHome(main);
    else if (state.view === "glossary") renderGlossaryView(main);
    else if (state.view === "labs") renderLabsHub(main);
    else if (state.view === "theses") renderThesesView(main);
    else if (state.view === "quiz") renderQuiz(main);
    else renderChapter(main);
  }

  function init() {
    document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => { state.lang = b.dataset.lang; saveState(); renderAll(); }));
    document.getElementById("themeToggle").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); renderAll(); });
    document.getElementById("brandHome").addEventListener("click", () => { state.view = "home"; saveState(); renderAll(); window.scrollTo(0, 0); });
    document.querySelectorAll(".sidebar .nav-item[data-view]").forEach((b) => b.addEventListener("click", () => { state.view = b.dataset.view; saveState(); closeMobileSidebar(); renderAll(); window.scrollTo(0, 0); }));
    document.getElementById("sidebarToggle").addEventListener("click", () => { document.getElementById("sidebar").classList.toggle("open"); });
    document.getElementById("beginnerHighlightToggle").addEventListener("change", (e) => { state.beginnerHighlight = e.target.checked; saveState(); applyBeginnerHighlight(); });
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm(t("confirmReset"))) { state.completedChapters = []; state.masteredTheses = []; state.quizAnswers = {}; saveState(); renderAll(); }
    });
    setupSearch(); renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
