/* ==========================================================================
   アイドルグループ完全図鑑（IDOL GROUP ATLAS）— Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.IDOL_ATLAS_DATA;
  if (!DATA) return;

  const { CATEGORY_META, AXIS_LABELS, ERAS, GROUPS, LINEAGES, GLOSSARY, QUIZ_QUESTIONS } = DATA;
  const GROUP_MAP = new Map(GROUPS.map((g) => [g.id, g]));

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function statusBadgeClass(status) {
    if (status === "活動中") return "is-active-status";
    return "is-ended-status";
  }

  /* ------------------------------------------------------------------------
     1. Theme Toggle & Mobile Menu
     ------------------------------------------------------------------------ */
  function initTheme() {
    const btn = document.getElementById("theme-toggle-btn");
    const moon = document.getElementById("theme-icon-moon");
    const sun = document.getElementById("theme-icon-sun");
    const STORAGE_KEY = "idol_atlas_theme_v1";

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (moon) {
        if (theme === "dark") moon.setAttribute("hidden", "");
        else moon.removeAttribute("hidden");
      }
      if (sun) {
        if (theme !== "dark") sun.setAttribute("hidden", "");
        else sun.removeAttribute("hidden");
      }
      if (btn) {
        btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      }
    }

    let initial = "light";
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        initial = saved;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        initial = "dark";
      }
    } catch (_) {}

    applyTheme(initial);

    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_) {}
      });
    }
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Quick Filter Chips
     ------------------------------------------------------------------------ */
  function initHeroQuickChips() {
    document.querySelectorAll("[data-quick-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-quick-cat");
        if (cat) {
          catalogState.category = cat;
          syncCategoryPills();
          renderCatalog();
          const sec = document.getElementById("groups");
          if (sec) sec.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Section 1: Era Timeline Tabs
     ------------------------------------------------------------------------ */
  function initEraTimeline() {
    const tabsEl = document.getElementById("era-tabs");
    const panelEl = document.getElementById("era-detail-panel");
    if (!tabsEl || !panelEl) return;

    let activeEraId = ERAS[0].id;

    function renderEraPanel(era) {
      const groupChips = era.keyGroupIds
        .map((id) => GROUP_MAP.get(id))
        .filter(Boolean)
        .map(
          (g) =>
            `<button type="button" class="era-group-chip" data-open-group="${escHtml(g.id)}">${escHtml(g.name)}</button>`
        )
        .join("");

      const highlightsHtml = era.highlights
        .map((item) => `<li>${escHtml(item)}</li>`)
        .join("");

      panelEl.innerHTML = `
        <div class="era-head">
          <h3>${escHtml(era.title)}</h3>
          <span class="era-years">${escHtml(era.years)}</span>
        </div>
        <div class="era-detail-grid">
          <div>
            <p class="era-summary">${escHtml(era.summary)}</p>
            <ul class="era-highlights">${highlightsHtml}</ul>
          </div>
          <div class="era-meta-box">
            <div class="era-meta-title">この時代を象徴する収録グループ（クリックで詳細）</div>
            <div class="era-tag-row">${groupChips}</div>
            <p class="era-media-note">${escHtml(era.mediaShift)}</p>
          </div>
        </div>
      `;

      panelEl.querySelectorAll("[data-open-group]").forEach((btn) => {
        btn.addEventListener("click", () => openGroupModal(btn.getAttribute("data-open-group")));
      });
    }

    function renderTabs() {
      tabsEl.innerHTML = ERAS.map(
        (era) => `
          <button
            type="button"
            role="tab"
            class="era-tab ${era.id === activeEraId ? "is-active" : ""}"
            id="tab-${escHtml(era.id)}"
            aria-selected="${era.id === activeEraId ? "true" : "false"}"
            data-era-id="${escHtml(era.id)}"
          >
            ${escHtml(era.tabLabel)}
          </button>
        `
      ).join("");

      tabsEl.querySelectorAll(".era-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeEraId = btn.getAttribute("data-era-id");
          const found = ERAS.find((e) => e.id === activeEraId) || ERAS[0];
          renderTabs();
          renderEraPanel(found);
        });
      });
    }

    renderTabs();
    renderEraPanel(ERAS[0]);
  }

  /* ------------------------------------------------------------------------
     4. Section 2: 45-Group Filterable Catalog
     ------------------------------------------------------------------------ */
  const catalogState = {
    query: "",
    category: "all",
    gender: "all",
    status: "all",
    sort: "debut-desc"
  };

  function syncCategoryPills() {
    document.querySelectorAll(".filter-pill[data-cat]").forEach((pill) => {
      const active = pill.getAttribute("data-cat") === catalogState.category;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderCatalog() {
    const grid = document.getElementById("groups-grid");
    const countEl = document.getElementById("catalog-count-label");
    if (!grid) return;

    const q = catalogState.query.trim().toLowerCase();

    let list = GROUPS.filter((g) => {
      if (catalogState.category !== "all" && g.category !== catalogState.category) return false;
      if (catalogState.gender !== "all" && g.gender !== catalogState.gender) return false;
      if (catalogState.status === "active" && g.status !== "活動中") return false;
      if (catalogState.status === "archive" && g.status === "活動中") return false;
      if (q) {
        const hay = [
          g.name,
          g.ruby,
          g.enName,
          g.agency,
          g.fanName,
          g.concept,
          g.summary,
          g.origin,
          ...(g.signatures || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (catalogState.sort === "debut-desc") {
      list.sort((a, b) => b.debutYear - a.debutYear || a.name.localeCompare(b.name, "ja"));
    } else if (catalogState.sort === "debut-asc") {
      list.sort((a, b) => a.debutYear - b.debutYear || a.name.localeCompare(b.name, "ja"));
    } else if (catalogState.sort === "name-asc") {
      list.sort((a, b) => a.ruby.localeCompare(b.ruby, "ja"));
    } else if (catalogState.sort === "viral-desc") {
      list.sort((a, b) => b.styleProfile.viralSns - a.styleProfile.viralSns || b.debutYear - a.debutYear);
    }

    if (countEl) {
      countEl.textContent = `${list.length} 組を表示中（全 ${GROUPS.length} 組収録）`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin-bottom: 12px;">条件に一致するアイドルグループが見つかりませんでした。</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-catalog-filters-btn">フィルターをリセット</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-catalog-filters-btn");
      if (resetBtn) resetBtn.addEventListener("click", resetCatalogFilters);
      return;
    }

    grid.innerHTML = list
      .map((g) => {
        const catShort = (CATEGORY_META[g.category] && CATEGORY_META[g.category].short) || g.category;
        return `
          <article class="group-card">
            <div class="group-card-head">
              <div class="group-monogram" style="background: ${escHtml(g.color)};" aria-hidden="true">
                ${escHtml(g.monogram)}
              </div>
              <div class="group-head-text">
                <h3 class="group-name">${escHtml(g.name)}</h3>
                <span class="group-en">${escHtml(g.enName)} · ${escHtml(g.debutYear)}年</span>
              </div>
            </div>

            <div class="group-badges">
              <span class="meta-tag ${statusBadgeClass(g.status)}">${escHtml(g.status)}</span>
              <span class="meta-tag">${escHtml(catShort)}</span>
              <span class="meta-tag">${escHtml(g.origin)} · ${escHtml(g.gender)}</span>
            </div>

            <p class="group-concept">${escHtml(g.concept)}</p>

            <div class="group-songs-preview" title="代表曲：${escHtml(g.signatures.join(" / "))}">
              代表曲：${escHtml(g.signatures.slice(0, 3).join(" / "))}
            </div>

            <div class="group-card-foot">
              <span class="group-agency" title="${escHtml(g.agency)}">${escHtml(g.agency)}</span>
              <button
                type="button"
                class="btn btn-ghost btn-sm"
                data-open-group="${escHtml(g.id)}"
                id="open-group-${escHtml(g.id)}"
              >
                詳細を見る →
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-group]").forEach((btn) => {
      btn.addEventListener("click", () => openGroupModal(btn.getAttribute("data-open-group")));
    });
  }

  function resetCatalogFilters() {
    catalogState.query = "";
    catalogState.category = "all";
    catalogState.gender = "all";
    catalogState.status = "all";
    catalogState.sort = "debut-desc";

    const searchInput = document.getElementById("group-search-input");
    const genderSel = document.getElementById("gender-filter-select");
    const statusSel = document.getElementById("status-filter-select");
    const sortSel = document.getElementById("sort-filter-select");
    if (searchInput) searchInput.value = "";
    if (genderSel) genderSel.value = "all";
    if (statusSel) statusSel.value = "all";
    if (sortSel) sortSel.value = "debut-desc";

    syncCategoryPills();
    renderCatalog();
  }

  function initCatalog() {
    const pillsWrap = document.getElementById("category-pills");
    if (pillsWrap) {
      pillsWrap.innerHTML = Object.entries(CATEGORY_META)
        .map(([key, meta]) => {
          const count = key === "all" ? GROUPS.length : GROUPS.filter((g) => g.category === key).length;
          return `
            <button
              type="button"
              class="filter-pill ${key === "all" ? "is-active" : ""}"
              data-cat="${escHtml(key)}"
              id="cat-pill-${escHtml(key)}"
              aria-pressed="${key === "all" ? "true" : "false"}"
            >
              ${escHtml(meta.label)} <span class="tabular">(${count})</span>
            </button>
          `;
        })
        .join("");

      pillsWrap.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          catalogState.category = pill.getAttribute("data-cat") || "all";
          syncCategoryPills();
          renderCatalog();
        });
      });
    }

    const searchInput = document.getElementById("group-search-input");
    const genderSel = document.getElementById("gender-filter-select");
    const statusSel = document.getElementById("status-filter-select");
    const sortSel = document.getElementById("sort-filter-select");
    const resetTopBtn = document.getElementById("catalog-reset-btn");

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        catalogState.query = e.target.value;
        renderCatalog();
      });
    }
    if (genderSel) {
      genderSel.addEventListener("change", (e) => {
        catalogState.gender = e.target.value;
        renderCatalog();
      });
    }
    if (statusSel) {
      statusSel.addEventListener("change", (e) => {
        catalogState.status = e.target.value;
        renderCatalog();
      });
    }
    if (sortSel) {
      sortSel.addEventListener("change", (e) => {
        catalogState.sort = e.target.value;
        renderCatalog();
      });
    }
    if (resetTopBtn) {
      resetTopBtn.addEventListener("click", resetCatalogFilters);
    }

    renderCatalog();
  }

  /* ------------------------------------------------------------------------
     5. Group Detail Modal
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;

  function openGroupModal(groupId) {
    const g = GROUP_MAP.get(groupId);
    const backdrop = document.getElementById("detail-modal");
    const headEl = document.getElementById("modal-head-content");
    const bodyEl = document.getElementById("modal-body-content");
    if (!g || !backdrop || !headEl || !bodyEl) return;

    lastFocusedEl = document.activeElement;

    const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(g.youtubeQuery || g.name)}`;
    const catLabel = (CATEGORY_META[g.category] && CATEGORY_META[g.category].label) || g.category;

    headEl.innerHTML = `
      <div class="group-monogram" style="background: ${escHtml(g.color)}; width: 52px; height: 52px; font-size: 0.95rem;" aria-hidden="true">
        ${escHtml(g.monogram)}
      </div>
      <div>
        <h2 id="modal-title" style="font-size: 1.42rem; margin-bottom: 3px;">${escHtml(g.name)}</h2>
        <div style="font-size: 0.82rem; color: var(--ink-muted); font-family: var(--font-mono);">
          ${escHtml(g.enName)} · ${escHtml(catLabel)}
        </div>
      </div>
    `;

    const profileRows = Object.entries(AXIS_LABELS)
      .map(([axisKey, axisLabel]) => {
        const val = (g.styleProfile && g.styleProfile[axisKey]) || 3;
        const pct = Math.round((val / 5) * 100);
        return `
          <div class="profile-bar-row">
            <span style="color: var(--ink-secondary); font-weight: 600;">${escHtml(axisLabel)}</span>
            <div class="bar-track"><div class="bar-fill-a" style="width: ${pct}%;"></div></div>
            <span class="tabular" style="font-weight: 700; text-align: right;">${val}.0</span>
          </div>
        `;
      })
      .join("");

    const songsHtml = g.signatures.map((s) => `<span class="song-chip">♪ ${escHtml(s)}</span>`).join("");
    const milestonesHtml = g.milestones.map((m) => `<li>${escHtml(m)}</li>`).join("");

    bodyEl.innerHTML = `
      <div class="modal-facts-grid">
        <div class="modal-fact-box">
          <span class="modal-fact-label">デビュー年 / 状況</span>
          <span class="modal-fact-val">${escHtml(g.debutYear)}年（${escHtml(g.status)}）</span>
        </div>
        <div class="modal-fact-box">
          <span class="modal-fact-label">所属・プロジェクト</span>
          <span class="modal-fact-val">${escHtml(g.agency)}</span>
        </div>
        <div class="modal-fact-box">
          <span class="modal-fact-label">ファンネーム</span>
          <span class="modal-fact-val">${escHtml(g.fanName)}</span>
        </div>
      </div>

      <div>
        <div class="modal-section-label">グループ解説・歴史的意義</div>
        <p style="font-size: 0.94rem; color: var(--ink); margin-bottom: 10px;"><strong>${escHtml(g.concept)}</strong></p>
        <p style="font-size: 0.92rem; color: var(--ink-secondary); margin: 0;">${escHtml(g.story)}</p>
      </div>

      <div>
        <div class="modal-section-label">代表曲</div>
        <div class="modal-song-list">${songsHtml}</div>
      </div>

      <div>
        <div class="modal-section-label">主要トピック・歩み</div>
        <ul class="era-highlights">${milestonesHtml}</ul>
      </div>

      <div>
        <div class="modal-section-label">グループ特性プロフィール（5段階評価）</div>
        <div class="profile-bars-grid">${profileRows}</div>
      </div>

      <div class="modal-actions-row">
        <a href="${escHtml(ytUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" id="modal-youtube-link">
          YouTubeで公式動画を検索 ↗
        </a>
        <button type="button" class="btn btn-secondary btn-sm" id="modal-send-compare-btn" data-compare-id="${escHtml(g.id)}">
          比較ラボで別グループと比べる
        </button>
      </div>
    `;

    const sendCompareBtn = document.getElementById("modal-send-compare-btn");
    if (sendCompareBtn) {
      sendCompareBtn.addEventListener("click", () => {
        const targetId = sendCompareBtn.getAttribute("data-compare-id");
        closeGroupModal();
        activateLabTab("compare");
        const selA = document.getElementById("compare-select-a");
        if (selA && targetId) {
          selA.value = targetId;
          renderCompareView();
        }
        const labSec = document.getElementById("idol-lab");
        if (labSec) labSec.scrollIntoView({ behavior: "smooth" });
      });
    }

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeGroupModal() {
    const backdrop = document.getElementById("detail-modal");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initModalEvents() {
    const backdrop = document.getElementById("detail-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeGroupModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeGroupModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeGroupModal();
    });
  }

  /* ------------------------------------------------------------------------
     6. Section 3: Lineage & Ecosystem Explorer
     ------------------------------------------------------------------------ */
  function initLineageExplorer() {
    const menuEl = document.getElementById("lineage-menu");
    const panelEl = document.getElementById("lineage-panel");
    if (!menuEl || !panelEl) return;

    let activeId = LINEAGES[0].id;

    function renderPanel(item) {
      const branchesHtml = item.branches
        .map(
          (b) => `
            <div class="branch-item">
              <h4>${escHtml(b.name)}</h4>
              <p>${escHtml(b.detail)}</p>
            </div>
          `
        )
        .join("");

      const chipsHtml = item.relatedGroupIds
        .map((id) => GROUP_MAP.get(id))
        .filter(Boolean)
        .map(
          (g) =>
            `<button type="button" class="era-group-chip" data-open-group="${escHtml(g.id)}">${escHtml(g.name)}</button>`
        )
        .join("");

      panelEl.innerHTML = `
        <div class="era-head">
          <div>
            <h3 style="font-size: 1.42rem; margin-bottom: 4px;">${escHtml(item.title)}</h3>
            <div style="font-size: 0.88rem; color: var(--ink-muted);">${escHtml(item.subtitle)}</div>
          </div>
          <span class="era-years">${escHtml(item.originYear)}</span>
        </div>

        <p style="font-size: 0.95rem; color: var(--ink-secondary); margin-bottom: 0;">${escHtml(item.description)}</p>

        <div class="lineage-dna-grid">
          <div class="lineage-dna-item">
            <span class="lineage-dna-label">コア思想・強み</span>
            <div class="lineage-dna-val">${escHtml(item.dna.core)}</div>
          </div>
          <div class="lineage-dna-item">
            <span class="lineage-dna-label">ビジネス・展開モデル</span>
            <div class="lineage-dna-val">${escHtml(item.dna.business)}</div>
          </div>
          <div class="lineage-dna-item">
            <span class="lineage-dna-label">ファン文化の特徴</span>
            <div class="lineage-dna-val">${escHtml(item.dna.fanCulture)}</div>
          </div>
        </div>

        <div class="modal-section-label">系譜の主要ブランチ</div>
        <div class="lineage-branches">${branchesHtml}</div>

        <div style="margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--border);">
          <div class="modal-section-label">この系譜の関連グループ（クリックで詳細）</div>
          <div class="era-tag-row" style="margin-bottom: 0;">${chipsHtml}</div>
        </div>
      `;

      panelEl.querySelectorAll("[data-open-group]").forEach((btn) => {
        btn.addEventListener("click", () => openGroupModal(btn.getAttribute("data-open-group")));
      });
    }

    function renderMenu() {
      menuEl.innerHTML = LINEAGES.map(
        (item) => `
          <button
            type="button"
            class="lineage-btn ${item.id === activeId ? "is-active" : ""}"
            id="lineage-btn-${escHtml(item.id)}"
            data-lineage-id="${escHtml(item.id)}"
          >
            <span class="lineage-btn-title">${escHtml(item.title)}</span>
            <span class="lineage-btn-sub">${escHtml(item.originYear)}</span>
          </button>
        `
      ).join("");

      menuEl.querySelectorAll(".lineage-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-lineage-id");
          const found = LINEAGES.find((l) => l.id === activeId) || LINEAGES[0];
          renderMenu();
          renderPanel(found);
        });
      });
    }

    renderMenu();
    renderPanel(LINEAGES[0]);
  }

  /* ------------------------------------------------------------------------
     7. Section 4: Interactive Idol Lab (Finder / Compare / Glossary)
     ------------------------------------------------------------------------ */
  function activateLabTab(tabName) {
    document.querySelectorAll(".lab-tab-btn[data-lab-tab]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lab-tab") === tabName;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    ["finder", "compare", "glossary"].forEach((key) => {
      const pane = document.getElementById(`lab-pane-${key}`);
      if (pane) pane.hidden = key !== tabName;
    });
  }

  function initIdolFinder() {
    const finderState = {
      gender: "any",
      vibe: "kawaii-sns",
      stage: "dome-global",
      era: "current"
    };

    const QUESTIONS = [
      {
        key: "gender",
        label: "Q1. 気になるグループの編成は？",
        options: [
          { val: "any", text: "こだわらない" },
          { val: "女性", text: "女性グループ中心" },
          { val: "男性", text: "男性グループ中心" }
        ]
      },
      {
        key: "vibe",
        label: "Q2. どんな魅力に一番惹かれる？",
        options: [
          { val: "kawaii-sns", text: "SNS映え・王道かわいい" },
          { val: "skill-music", text: "圧巻ダンス＆歌唱力" },
          { val: "live-heat", text: "全力ライブ＆コール熱量" },
          { val: "variety-bond", text: "バラエティ力＆絆の物語" }
        ]
      },
      {
        key: "stage",
        label: "Q3. 好みのシーン・カルチャー圏は？",
        options: [
          { val: "jp-classic", text: "日本の王道・坂道・ハロプロ・STARTO" },
          { val: "live-sub", text: "ライブ現場・KAWAII・ロック越境" },
          { val: "dome-global", text: "K-POP＆日韓グローバル展開" }
        ]
      },
      {
        key: "era",
        label: "Q4. 推したい・知りたい時代感は？",
        options: [
          { val: "current", text: "いま現役で推せるグループ（活動中）" },
          { val: "history", text: "時代を創った伝説グループも含めて" }
        ]
      }
    ];

    const qWrap = document.getElementById("finder-questions");
    const resWrap = document.getElementById("finder-results-list");
    if (!qWrap || !resWrap) return;

    function computeMatches() {
      return GROUPS.map((g) => {
        let score = 50;

        if (finderState.gender !== "any") {
          score += g.gender === finderState.gender ? 18 : -28;
        } else {
          score += 6;
        }

        if (finderState.era === "current") {
          score += g.status === "活動中" ? 14 : -26;
        } else {
          score += g.category === "legend" ? 12 : 6;
        }

        const p = g.styleProfile;
        if (finderState.vibe === "kawaii-sns") {
          score += p.viralSns * 4.5 + (g.category === "live-kawaii" || g.category === "major-girl" ? 8 : 0);
        } else if (finderState.vibe === "skill-music") {
          score += p.performance * 3.5 + p.vocal * 3.5;
        } else if (finderState.vibe === "live-heat") {
          score += p.liveEnergy * 5 + (g.category === "live-kawaii" ? 6 : 0);
        } else if (finderState.vibe === "variety-bond") {
          score += p.variety * 5.2;
        }

        if (finderState.stage === "jp-classic") {
          score += (g.category === "major-girl" || g.category === "jp-boys" || g.category === "legend") ? 14 : -4;
        } else if (finderState.stage === "live-sub") {
          score += g.category === "live-kawaii" ? 16 : -2;
        } else if (finderState.stage === "dome-global") {
          score += g.category === "kpop-global" || g.id === "babymetal" || g.id === "atarashii-gakko" ? 16 : -2;
        }

        const clamped = Math.max(58, Math.min(99, Math.round(score)));
        return { group: g, score: clamped };
      })
        .sort((a, b) => b.score - a.score || b.group.debutYear - a.group.debutYear)
        .slice(0, 3);
    }

    function renderResults() {
      const top3 = computeMatches();
      resWrap.innerHTML = top3
        .map(
          ({ group, score }, idx) => `
            <div class="finder-rec-card">
              <div class="finder-rec-top">
                <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                  <span class="group-monogram" style="background:${escHtml(group.color)}; width:36px; height:36px; font-size:0.74rem; border-radius:9px;" aria-hidden="true">${escHtml(group.monogram)}</span>
                  <div style="min-width:0;">
                    <div style="font-family:var(--font-serif); font-weight:700; font-size:1rem;">${idx + 1}. ${escHtml(group.name)}</div>
                    <div style="font-size:0.75rem; color:var(--ink-muted);">${escHtml(group.agency)} · ${escHtml(group.debutYear)}年</div>
                  </div>
                </div>
                <span class="match-score-pill">マッチ度 ${score}%</span>
              </div>
              <p style="font-size:0.84rem; color:var(--ink-secondary); margin:0;">${escHtml(group.concept)}</p>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <span style="font-size:0.77rem; color:var(--ink-muted);">おすすめ曲：${escHtml(group.signatures[0])}</span>
                <button type="button" class="btn btn-ghost btn-sm" data-open-group="${escHtml(group.id)}">詳細を開く →</button>
              </div>
            </div>
          `
        )
        .join("");

      resWrap.querySelectorAll("[data-open-group]").forEach((btn) => {
        btn.addEventListener("click", () => openGroupModal(btn.getAttribute("data-open-group")));
      });
    }

    function renderQuestions() {
      qWrap.innerHTML = QUESTIONS.map(
        (q) => `
          <div class="finder-q-block">
            <span class="finder-q-label">${escHtml(q.label)}</span>
            <div class="finder-options">
              ${q.options
                .map(
                  (opt) => `
                    <button
                      type="button"
                      class="finder-opt-btn ${finderState[q.key] === opt.val ? "is-selected" : ""}"
                      data-q-key="${escHtml(q.key)}"
                      data-q-val="${escHtml(opt.val)}"
                    >
                      ${escHtml(opt.text)}
                    </button>
                  `
                )
                .join("")}
            </div>
          </div>
        `
      ).join("");

      qWrap.querySelectorAll(".finder-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.getAttribute("data-q-key");
          const v = btn.getAttribute("data-q-val");
          finderState[k] = v;
          renderQuestions();
          renderResults();
        });
      });
    }

    renderQuestions();
    renderResults();
  }

  function renderCompareView() {
    const selA = document.getElementById("compare-select-a");
    const selB = document.getElementById("compare-select-b");
    const cardsWrap = document.getElementById("compare-cards-grid");
    const barsWrap = document.getElementById("compare-bars-wrap");
    if (!selA || !selB || !cardsWrap || !barsWrap) return;

    const gA = GROUP_MAP.get(selA.value) || GROUPS[0];
    const gB = GROUP_MAP.get(selB.value) || GROUPS[1];

    function buildSummaryCard(g, colorVar, labelBadge) {
      return `
        <div class="compare-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
            <span style="font-size:0.72rem; font-weight:700; letter-spacing:0.08em; color:${colorVar};">${labelBadge}</span>
            <span class="meta-tag ${statusBadgeClass(g.status)}">${escHtml(g.status)}</span>
          </div>
          <h4 style="font-size:1.2rem; margin-bottom:4px;">${escHtml(g.name)}</h4>
          <div style="font-size:0.8rem; color:var(--ink-muted); margin-bottom:12px;">
            ${escHtml(g.debutYear)}年デビュー · ${escHtml(g.agency)} · ${escHtml(g.origin)}
          </div>
          <p style="font-size:0.86rem; color:var(--ink-secondary); margin-bottom:10px;">${escHtml(g.concept)}</p>
          <div style="font-size:0.8rem; color:var(--ink-muted);">
            <strong>ファンネーム：</strong>${escHtml(g.fanName)}<br />
            <strong>代表曲：</strong>${escHtml(g.signatures.slice(0, 3).join(" / "))}
          </div>
        </div>
      `;
    }

    cardsWrap.innerHTML =
      buildSummaryCard(gA, "var(--accent)", "GROUP A（ローズバー）") +
      buildSummaryCard(gB, "var(--cobalt)", "GROUP B（コバルトバー）");

    barsWrap.innerHTML = Object.entries(AXIS_LABELS)
      .map(([axisKey, axisLabel]) => {
        const vA = gA.styleProfile[axisKey] || 3;
        const vB = gB.styleProfile[axisKey] || 3;
        return `
          <div class="compare-bar-row">
            <span class="compare-axis-label">${escHtml(axisLabel)}</span>
            <div class="compare-dual-tracks">
              <div style="display:flex; align-items:center; gap:8px;">
                <div class="bar-track" style="flex:1;"><div class="bar-fill-a" style="width:${(vA / 5) * 100}%;"></div></div>
                <span class="tabular" style="font-size:0.78rem; width:28px; color:var(--accent); font-weight:700;">${vA}.0</span>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <div class="bar-track" style="flex:1;"><div class="bar-fill-b" style="width:${(vB / 5) * 100}%;"></div></div>
                <span class="tabular" style="font-size:0.78rem; width:28px; color:var(--cobalt); font-weight:700;">${vB}.0</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function initCompareLab() {
    const selA = document.getElementById("compare-select-a");
    const selB = document.getElementById("compare-select-b");
    if (!selA || !selB) return;

    const optsHtml = GROUPS.map(
      (g) => `<option value="${escHtml(g.id)}">${escHtml(g.name)}（${g.debutYear}年・${escHtml(g.origin)}）</option>`
    ).join("");

    selA.innerHTML = optsHtml;
    selB.innerHTML = optsHtml;
    selA.value = "nogizaka46";
    selB.value = "fruits-zipper";

    selA.addEventListener("change", renderCompareView);
    selB.addEventListener("change", renderCompareView);
    renderCompareView();
  }

  function initGlossary() {
    const grid = document.getElementById("glossary-grid");
    const filterSel = document.getElementById("glossary-cat-select");
    if (!grid) return;

    const cats = Array.from(new Set(GLOSSARY.map((t) => t.cat)));
    if (filterSel) {
      filterSel.innerHTML =
        `<option value="all">すべてのカテゴリ（${GLOSSARY.length}語）</option>` +
        cats.map((c) => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join("");
    }

    function render(selectedCat) {
      const items = selectedCat === "all" ? GLOSSARY : GLOSSARY.filter((t) => t.cat === selectedCat);
      grid.innerHTML = items
        .map(
          (item) => `
            <article class="glossary-card">
              <div class="glossary-term-row">
                <h4 class="glossary-term">${escHtml(item.term)}</h4>
                <span class="glossary-cat">${escHtml(item.cat)}</span>
              </div>
              <p class="glossary-desc">${escHtml(item.desc)}</p>
            </article>
          `
        )
        .join("");
    }

    if (filterSel) {
      filterSel.addEventListener("change", (e) => render(e.target.value));
    }
    render("all");
  }

  function initIdolLab() {
    document.querySelectorAll(".lab-tab-btn[data-lab-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activateLabTab(btn.getAttribute("data-lab-tab"));
      });
    });

    initIdolFinder();
    initCompareLab();
    initGlossary();
  }

  /* ------------------------------------------------------------------------
     8. Section 5: Idol Certification Quiz (10 randomized questions)
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const container = document.getElementById("quiz-container");
    if (!container) return;

    const SESSION_LEN = 10;
    let questions = [];
    let currentIndex = 0;
    let score = 0;
    let answered = false;

    function startQuiz() {
      questions = shuffle(QUIZ_QUESTIONS).slice(0, SESSION_LEN);
      currentIndex = 0;
      score = 0;
      answered = false;
      renderQuestion();
    }

    function getRank(s) {
      if (s === 10) return { title: "伝説のアイドル史マスター", comment: "昭和から2026年の最新シーンまで完全網羅！圧巻の満点です。" };
      if (s >= 8) return { title: "アリーナ最前エキスパート", comment: "国内王道からライブ現場・K-POPまで幅広く精通しています。" };
      if (s >= 6) return { title: "全国ツアー遠征クラス", comment: "主要グループと歴史の要点をしっかり押さえています。" };
      if (s >= 4) return { title: "箱推しファン見習い", comment: "図鑑や系譜マップを巡ると、さらに推し活の世界が広がります。" };
      return { title: "アイドル沼の入り口", comment: "これから新しい推しグループに出会う絶好のタイミングです！" };
    }

    function renderResult() {
      const rank = getRank(score);
      container.innerHTML = `
        <div class="quiz-result-center">
          <span class="quiz-rank-badge">称号：${escHtml(rank.title)}</span>
          <div class="quiz-final-score tabular">${score} <span style="font-size:1.2rem; color:var(--ink-muted);">/ ${SESSION_LEN} 問正解</span></div>
          <p style="color:var(--ink-secondary); max-width:520px; margin:0 auto 24px;">${escHtml(rank.comment)}</p>
          <button type="button" class="btn btn-primary" id="quiz-restart-btn">もう一度挑戦する（問題をシャッフル）</button>
        </div>
      `;
      const restartBtn = document.getElementById("quiz-restart-btn");
      if (restartBtn) restartBtn.addEventListener("click", startQuiz);
    }

    function renderQuestion() {
      const item = questions[currentIndex];
      const pct = Math.round(((currentIndex + (answered ? 1 : 0)) / SESSION_LEN) * 100);
      const letters = ["A", "B", "C", "D"];

      container.innerHTML = `
        <div class="quiz-progress-head">
          <span class="tabular">QUESTION ${currentIndex + 1} / ${SESSION_LEN}</span>
          <span class="tabular">現在の正解数：${score}</span>
        </div>
        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width:${pct}%;"></div>
        </div>
        <h3 class="quiz-question">${escHtml(item.q)}</h3>
        <div class="quiz-options" id="quiz-options-list">
          ${item.options
            .map(
              (opt, idx) => `
                <button type="button" class="quiz-option-btn" data-opt-idx="${idx}" id="quiz-opt-${idx}">
                  <span class="quiz-option-idx">${letters[idx]}</span>
                  <span>${escHtml(opt)}</span>
                </button>
              `
            )
            .join("")}
        </div>
        <div id="quiz-feedback-slot"></div>
      `;

      const optBtns = container.querySelectorAll(".quiz-option-btn");
      optBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.getAttribute("data-opt-idx"));
          const isCorrect = chosen === item.answer;
          if (isCorrect) score += 1;

          optBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === item.answer) b.classList.add("is-correct");
            else if (i === chosen && !isCorrect) b.classList.add("is-wrong");
          });

          const slot = document.getElementById("quiz-feedback-slot");
          if (slot) {
            slot.innerHTML = `
              <div class="quiz-feedback">
                <strong>${isCorrect ? "◎ 正解！" : `✕ 不正解（正解：${escHtml(item.options[item.answer])}）`}</strong>
                ${escHtml(item.explanation)}
              </div>
              <div style="display:flex; justify-content:flex-end;">
                <button type="button" class="btn btn-primary" id="quiz-next-btn">
                  ${currentIndex + 1 < SESSION_LEN ? "次の問題へ →" : "結果を見る"}
                </button>
              </div>
            `;
            const nextBtn = document.getElementById("quiz-next-btn");
            if (nextBtn) {
              nextBtn.addEventListener("click", () => {
                currentIndex += 1;
                answered = false;
                if (currentIndex < SESSION_LEN) renderQuestion();
                else renderResult();
              });
            }
          }
        });
      });
    }

    startQuiz();
  }

  /* ------------------------------------------------------------------------
     Bootstrap on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileMenu();
    initHeroQuickChips();
    initEraTimeline();
    initCatalog();
    initModalEvents();
    initLineageExplorer();
    initIdolLab();
    initQuiz();

    if (typeof window.initIdolAtlasVisitorCounter === "function") {
      window.initIdolAtlasVisitorCounter();
    }
  });
})();
