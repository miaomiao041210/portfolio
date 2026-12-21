(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ===== Toast ===== */
  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* ===== Copy Email Helper ===== */
  async function copyEmail() {
    const email = DATA.profile.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`已复制邮箱：${email}`);
    } catch {
      showToast(`请手动复制邮箱：${email}`);
    }
  }

  /* ===== 1. Render Hero ===== */
  function renderHero() {
    const p = DATA.profile;
    $("#brandInitials").textContent = p.initials;
    $("#heroBadge").textContent = p.badgeText;
    $("#heroName").textContent = `我是${p.name}`;
    $("#heroRole").textContent = `${p.englishTitle} / ${p.chineseTitle}`;
    $("#heroAvailability").textContent = p.availability;
    $("#heroSummary").textContent = p.summary;

    $("#navResumeBtn").href = p.resumePdf;
    const dlBtn = $("#heroDownloadResumeBtn");
    dlBtn.href = p.resumePdf;
    dlBtn.setAttribute("download", p.resumeDownloadName);

    const portraitImg = $("#heroPortraitImg");
    portraitImg.src = p.portraitSrc;

    $("#heroTags").innerHTML = p.tags
      .map((tag) => `<span class="chip">${esc(tag)}</span>`)
      .join("");

    $("#nowEyebrow").textContent = p.nowCard.eyebrow;
    $("#nowTitle").textContent = p.nowCard.title;
    $("#nowDesc").textContent = p.nowCard.desc;

    $("#contactEmail").textContent = p.email;
    $("#contactMailtoBtn").href = `mailto:${encodeURIComponent(p.email)}`;
  }

  /* ===== 2. Render Gallery Quick Index Strip ===== */
  function renderFolders() {
    const grid = $("#folderGrid");
    if (!grid) return;
    grid.innerHTML = DATA.projects
      .map((proj) => {
        const metricVal = proj.indexMetric || proj.heroMetric;
        const metricNote = proj.indexMetricNote || proj.heroMetricLabel;
        const actionLabel = proj.indexActionLabel || proj.folderActionLabel || "查看详情";

        const primaryActionHtml = proj.folderActionUrl
          ? `
            <a
              class="idx-btn idx-btn-primary"
              href="${esc(proj.folderActionUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 ${esc(proj.title)} 产品网页"
            >
              <span>${esc(actionLabel)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          `
          : `
            <button
              type="button"
              class="idx-btn idx-btn-primary"
              data-open-case="${esc(proj.id)}"
              aria-label="打开 ${esc(proj.title)} 复盘卡片"
            >
              <span>${esc(actionLabel)}</span>
              <span aria-hidden="true">↗</span>
            </button>
          `;

        return `
          <article class="gallery-index-card" data-theme="${esc(proj.theme)}">
            <div class="idx-top">
              <span class="idx-file-pill">FILE ${esc(proj.index)} · ${esc(proj.folderCategory)}</span>
              <span class="idx-period">${esc(proj.period)}</span>
            </div>

            <div class="idx-title-row">
              <h3 class="idx-title">
                <a class="idx-title-link" href="#project-${esc(proj.id)}" data-locate-project="project-${esc(proj.id)}">
                  ${esc(proj.title)}
                </a>
              </h3>
            </div>

            <div class="idx-bottom">
              <div class="idx-kpi">
                <span class="idx-kpi-num">${esc(metricVal)}</span>
                <span class="idx-kpi-lbl">${esc(metricNote)}</span>
              </div>
              <div class="idx-actions">
                ${primaryActionHtml}
                <a
                  class="idx-btn idx-btn-ghost"
                  href="#project-${esc(proj.id)}"
                  data-locate-project="project-${esc(proj.id)}"
                >
                  <span>定位复盘</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ===== 3. Render Detailed Project Cards with Live Interactive Mockups ===== */
  let activeZhizhenshiIdx = 0;
  let activeGuardrailMode = "guarded";

  function buildZhizhenshiVisual() {
    const samples = DATA.interactiveDemos.zhizhenshiSamples;
    const cur = samples[activeZhizhenshiIdx];
    const tabsHtml = samples
      .map(
        (s, idx) => `
        <button type="button" class="demo-tab ${idx === activeZhizhenshiIdx ? "active" : ""}" data-zzs-tab="${idx}">
          ${esc(s.tab)}
        </button>
      `
      )
      .join("");

    return `
      <div class="mockup-head">
        <span class="mockup-title">职诊室 · 证据回查交互演示</span>
        <span class="mockup-badge">可点击切换 JD 能力行</span>
      </div>
      <div class="demo-tabs">${tabsHtml}</div>
      <div class="evidence-box">
        <div>
          <div class="evidence-row-label">STEP 1 · JD 能力要求</div>
          <p class="evidence-jd">${esc(cur.jdLine)}</p>
        </div>
        <div>
          <div class="evidence-row-label">STEP 2 · 简历原文多引用回查</div>
          <p class="evidence-quote">${esc(cur.quote)}</p>
        </div>
        <div class="evidence-verdict-bar">
          <span class="verdict-pill ${esc(cur.verdictTone)}">判定：${esc(cur.verdict)}</span>
          <span style="font-size: 0.72rem; color: var(--ink-3);">支持人工复核与纠错</span>
        </div>
        <p class="evidence-plan"><strong>STEP 3 · 补强项目计划：</strong>${esc(cur.plan)}</p>
      </div>
    `;
  }

  function buildWeeklyReportVisual() {
    const state = DATA.interactiveDemos.weeklyReportStates[activeGuardrailMode];
    const rowsHtml = state.rows
      .map(
        (r) => `
        <div class="g-row ${r.status === "mismatch" ? "mismatch" : ""}">
          <div>
            <div class="g-row-name">${esc(r.metric)}</div>
            <span class="g-row-note">${esc(r.note)}</span>
          </div>
          <div class="g-row-val">${esc(r.llmVal)}</div>
        </div>
      `
      )
      .join("");

    const rawLabel = DATA.interactiveDemos.weeklyReportStates.raw.label;
    const guardedLabel = DATA.interactiveDemos.weeklyReportStates.guarded.label;

    return `
      <div class="mockup-head">
        <span class="mockup-title">AI 周报助手 · 护栏前后对照</span>
        <span class="mockup-badge mint">脱敏示例 · 点击切换</span>
      </div>
      <div class="guardrail-switch" role="tablist" aria-label="护栏模式切换">
        <button
          type="button"
          class="guardrail-btn ${activeGuardrailMode === "raw" ? "active" : ""}"
          data-guardrail="raw"
        >
          ${esc(rawLabel)}
        </button>
        <button
          type="button"
          class="guardrail-btn ${activeGuardrailMode === "guarded" ? "active" : ""}"
          data-guardrail="guarded"
        >
          ${esc(guardedLabel)}
        </button>
      </div>
      <div class="accuracy-meter">
        <div class="accuracy-top">
          <span class="accuracy-num ${esc(state.tone)}">${state.accuracy}%</span>
          <span class="accuracy-status">${esc(state.statusText)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${esc(state.tone)}" style="width: ${state.accuracy}%;"></div>
        </div>
      </div>
      <div class="guardrail-rows">${rowsHtml}</div>
    `;
  }

  function buildCampusInsightVisual() {
    const clusters = DATA.interactiveDemos.campusClusters;
    const channels = DATA.interactiveDemos.campusReachChannels;

    const barSegments = clusters
      .map(
        (c) =>
          `<span style="width: ${c.pct}%; background: ${esc(c.color)};" title="${esc(c.name)} ${c.pct}%"></span>`
      )
      .join("");

    const legendItems = clusters
      .map(
        (c) => `
        <span class="legend-item">
          <span class="legend-dot" style="background: ${esc(c.color)};"></span>
          <span>${esc(c.name)}（${c.pct}%）</span>
        </span>
      `
      )
      .join("");

    const topChannels = channels.slice(0, 3);
    const restCount = Math.max(0, channels.length - topChannels.length);

    const channelRows = topChannels
      .map((ch) => {
        let barBg = "linear-gradient(90deg, #b8cadb, #8ea8c2)";
        let pctColor = "var(--ink-2)";
        if (ch.highlight === "lavender") {
          barBg = "linear-gradient(90deg, #6fa8e6, #356db5)";
          pctColor = "var(--lavender)";
        } else if (ch.highlight === "apricot") {
          barBg = "linear-gradient(90deg, #ddb06d, #b8782e)";
          pctColor = "var(--apricot)";
        }
        return `
          <div class="reach-row">
            <div class="reach-top">
              <span>${esc(ch.name)}</span>
              <span class="reach-pct" style="color: ${pctColor};">${ch.pct.toFixed(2)}%</span>
            </div>
            <div class="bar-track sm">
              <div class="bar-fill" style="width: ${ch.pct}%; background: ${barBg};"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const moreHint = restCount
      ? `<div class="reach-more">…… 等其余 ${restCount} 项渠道（课堂讲座、科技新闻、技术社区、专业课程）</div>`
      : "";

    return `
      <div class="mockup-head">
        <span class="mockup-title">高校生成式 AI · 946 份样本洞察</span>
        <span class="mockup-badge apricot">正大杯国家三等奖</span>
      </div>
      <div class="insight-chart">
        <div class="insight-panel">
          <div class="insight-panel-title">
            <span>聚类划分 4 类用户画像</span>
            <span style="color: var(--lavender);">最大群体 37.6%</span>
          </div>
          <div class="cluster-bar" aria-label="四类用户画像占比示意">
            ${barSegments}
          </div>
          <div class="cluster-legend">
            ${legendItems}
          </div>
        </div>

        <div class="insight-panel">
          <div class="insight-panel-title">
            <span>核心触达渠道结构（Top 3）</span>
            <span class="insight-sub-note">多选题 · 占比和 &gt; 100%</span>
          </div>
          <div class="reach-list">
            ${channelRows}
          </div>
          ${moreHint}
        </div>
      </div>
    `;
  }

  function renderProjects() {
    const list = $("#projectList");
    list.innerHTML = DATA.projects
      .map((proj, idx) => {
        let visualHtml = "";
        if (proj.id === "zhizhenshi") visualHtml = buildZhizhenshiVisual();
        else if (proj.id === "weekly-report-ai") visualHtml = buildWeeklyReportVisual();
        else visualHtml = buildCampusInsightVisual();

        const prdBtnHtml = proj.prdUrl
          ? `
            <a class="btn btn-secondary btn-pill" href="${esc(proj.prdUrl)}" target="_blank" rel="noopener noreferrer">
              ${esc(proj.prdLabel || "查看迭代 PRD")} ↗
            </a>
          `
          : "";

        const actionsHtml = proj.demoUrl
          ? `
            <a class="btn btn-primary btn-pill" href="${esc(proj.demoUrl)}" target="_blank" rel="noopener noreferrer">
              打开产品网页 ↗
            </a>
            ${prdBtnHtml}
            <button type="button" class="btn btn-secondary btn-pill" data-open-case="${esc(proj.id)}">
              展开完整产品复盘
            </button>
          `
          : `
            <button type="button" class="btn btn-primary btn-pill" data-open-case="${esc(proj.id)}">
              展开完整产品复盘 ↗
            </button>
            ${prdBtnHtml}
          `;

        return `
          <article
            class="project-card ${idx % 2 === 1 ? "reverse" : ""} reveal"
            id="project-${esc(proj.id)}"
            data-theme="${esc(proj.theme)}"
          >
            <div class="project-visual" id="visual-${esc(proj.id)}">
              ${visualHtml}
            </div>

            <div class="project-copy">
              <div class="project-index ${esc(proj.theme)}">${esc(proj.index)}</div>
              <div class="project-meta">${esc(proj.role)} · ${esc(proj.period)}</div>
              <h3 class="project-title">${esc(proj.title)}</h3>
              <p class="project-oneliner">${esc(proj.oneLiner)}</p>

              <ul class="project-highlights">
                ${proj.highlights
                  .map(
                    (h) =>
                      `<li><strong>${esc(h.label)}：</strong><span>${esc(h.value)}</span></li>`
                  )
                  .join("")}
              </ul>

              <div class="project-actions">
                ${actionsHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ===== 4. Render Internship (AI Weekly Report Tool + 2 Business Cards) ===== */
  function renderInternship() {
    const intern = DATA.internship;
    const aiProj = intern.aiProject;
    const aiProjectHtml = aiProj
      ? `
      <article
        class="project-card reverse intern-featured-project"
        id="project-${esc(aiProj.id)}"
        data-theme="${esc(aiProj.theme)}"
      >
        <div class="project-visual" id="visual-${esc(aiProj.id)}">
          ${buildWeeklyReportVisual()}
        </div>

        <div class="project-copy">
          <span class="field-badge" style="background: var(--mint-soft); color: var(--mint);">
            ${esc(aiProj.folderCategory)}
          </span>
          <div class="project-meta" style="margin-top: 4px;">${esc(aiProj.role)} · ${esc(aiProj.period)}</div>
          <h3 class="project-title">${esc(aiProj.title)}</h3>
          <p class="project-oneliner">${esc(aiProj.oneLiner)}</p>

          <ul class="project-highlights">
            ${aiProj.highlights
              .map(
                (h) =>
                  `<li><strong>${esc(h.label)}：</strong><span>${esc(h.value)}</span></li>`
              )
              .join("")}
          </ul>

          <div class="project-actions">
            <a class="btn btn-primary btn-pill" href="${esc(aiProj.demoUrl)}" target="_blank" rel="noopener noreferrer">
              打开产品网页 ↗
            </a>
            <button type="button" class="btn btn-secondary btn-pill" data-open-case="${esc(aiProj.id)}">
              展开完整产品复盘
            </button>
          </div>
        </div>
      </article>
    `
      : "";

    $("#internshipContainer").innerHTML = `
      <div class="intern-header-card">
        <div>
          <h3 class="intern-company">${esc(intern.company)}</h3>
          <span class="intern-role">${esc(intern.role)}</span>
          <p class="intern-summary">${esc(intern.summary)}</p>
        </div>
        <span class="intern-period">${esc(intern.period)}</span>
      </div>

      ${aiProjectHtml}

      <div class="intern-grid">
        ${intern.blocks
          .map(
            (b) => `
            <article class="field-card">
              <div>
                <div class="field-top">
                  <div>
                    <span class="field-badge">${esc(b.badge)}</span>
                    <h4 class="field-title">${esc(b.title)}</h4>
                  </div>
                  <div class="field-kpi">
                    <span class="field-kpi-val">${esc(b.metric)}</span>
                    <span class="field-kpi-sub">${esc(b.metricSub)}</span>
                  </div>
                </div>
                <ul class="field-points" style="margin-top: 16px;">
                  ${b.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
                </ul>
              </div>
              <div class="field-chips">
                ${b.secondaryChips.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    `;
  }

  /* ===== 5. Render Education & Honors ===== */
  function renderEducation() {
    const [edu1, edu2] = DATA.education;
    const renderEduCard = (ed) => `
      <article class="edu-card" data-accent="${esc(ed.accent)}">
        <div class="edu-photo-wrap">
          <img class="edu-photo" src="${esc(ed.campusImage)}" alt="${esc(ed.school)}校园风景" />
          <div class="edu-logo-badge">
            <img src="${esc(ed.logoImage)}" alt="${esc(ed.school)}校徽" />
          </div>
        </div>
        <div class="edu-body">
          <div class="edu-period">${esc(ed.period)}</div>
          <div class="edu-degree-row">
            <span class="edu-degree">${esc(ed.degree)}</span>
            ${ed.gpaBadge ? `<span class="edu-gpa-tag">${esc(ed.gpaBadge)}</span>` : ""}
          </div>
          <h3 class="edu-school">${esc(ed.school)}</h3>
          <p class="edu-courses">${esc(ed.courses)}</p>
        </div>
      </article>
    `;

    $("#eduGrid").innerHTML = `
      ${renderEduCard(edu1)}
      <div class="edu-path-divider" aria-hidden="true">成长路径</div>
      ${renderEduCard(edu2)}
    `;

    const hc = DATA.honorsAndCampus;
    $("#honorsGrid").innerHTML = `
      <article class="honor-card">
        <h3>竞赛荣誉</h3>
        <ul class="award-list">
          ${hc.awards
            .map(
              (a) => `
              <li class="award-item">
                <span>${esc(a.name)}</span>
                <span class="award-level">${esc(a.level)}</span>
              </li>
            `
            )
            .join("")}
        </ul>
      </article>

      <article class="honor-card">
        <h3>校园组织与执行力</h3>
        <div style="font-size: 0.92rem; font-weight: 700; color: var(--lavender);">${esc(hc.leadership.title)}</div>
        <div class="lead-stats">
          <div class="lead-stat">
            <strong>${esc(hc.leadership.stat1Value)}</strong>
            <span>${esc(hc.leadership.stat1Label)}</span>
          </div>
          <div class="lead-stat">
            <strong>${esc(hc.leadership.stat2Value)}</strong>
            <span>${esc(hc.leadership.stat2Label)}</span>
          </div>
        </div>
        <p style="margin: 0; font-size: 0.88rem; color: var(--ink-2);">${esc(hc.leadership.desc)}</p>
      </article>
    `;
  }

  /* ===== 6. Butterfly Specimen Skills & Profile (Mode 1 Cabinet + Mode 2 A Closer Look) ===== */
  const SPECIMEN_SPECIES = [
    {
      latin: "Morpho menelaus",
      inner: "#74B6F5",
      mid: "#356DB5",
      outer: "#1B2938",
      spots: "#F4F8FC",
      tail: false
    },
    {
      latin: "Papilio blumei",
      inner: "#86BCA0",
      mid: "#2F7662",
      outer: "#1D2A24",
      spots: "#E6F2EC",
      tail: true
    },
    {
      latin: "Danaus plexippus",
      inner: "#E8AE62",
      mid: "#B8782E",
      outer: "#392516",
      spots: "#FFF5E8",
      tail: false
    },
    {
      latin: "Morpho aega",
      inner: "#9BB4CA",
      mid: "#546A7B",
      outer: "#232F3B",
      spots: "#EFF4F8",
      tail: false
    },
    {
      latin: "Morpho cypris",
      inner: "#8BC5FA",
      mid: "#3C7CC4",
      outer: "#1D2D40",
      spots: "#F4F9FE",
      tail: false
    },
    {
      latin: "Phoebis sennae",
      inner: "#EEDB7E",
      mid: "#B89A34",
      outer: "#4F441E",
      spots: "#FFFDF2",
      tail: false
    }
  ];

  function buildButterflySvg(specIdx, uid) {
    const s = SPECIMEN_SPECIES[specIdx % SPECIMEN_SPECIES.length];
    const gid = `bf-${uid}-${specIdx}`;
    const tailL = s.tail ? "L 18 59 L 23 50" : "";
    const tailR = s.tail ? "L 62 59 L 57 50" : "";
    return `
      <svg class="specimen-svg" viewBox="0 0 80 64" aria-hidden="true">
        <defs>
          <radialGradient id="${gid}-l" cx="65%" cy="46%" r="65%">
            <stop offset="0%" stop-color="${s.inner}" />
            <stop offset="65%" stop-color="${s.mid}" />
            <stop offset="100%" stop-color="${s.outer}" />
          </radialGradient>
          <radialGradient id="${gid}-r" cx="35%" cy="46%" r="65%">
            <stop offset="0%" stop-color="${s.inner}" />
            <stop offset="65%" stop-color="${s.mid}" />
            <stop offset="100%" stop-color="${s.outer}" />
          </radialGradient>
        </defs>
        <g class="wing-l">
          <path d="M 39 27 C 28 8, 6 8, 8 28 C 10 36, 26 37, 39 33 Z" fill="url(#${gid}-l)" />
          <path d="M 39 33 C 20 34, 14 47, 25 53 ${tailL} C 33 55, 37 46, 39 40 Z" fill="url(#${gid}-l)" />
          <circle cx="13" cy="21" r="1.2" fill="${s.spots}" opacity="0.9" />
          <circle cx="12" cy="26" r="1.0" fill="${s.spots}" opacity="0.85" />
          <circle cx="22" cy="48" r="1.0" fill="${s.spots}" opacity="0.85" />
        </g>
        <g class="wing-r">
          <path d="M 41 27 C 52 8, 74 8, 72 28 C 70 36, 54 37, 41 33 Z" fill="url(#${gid}-r)" />
          <path d="M 41 33 C 60 34, 66 47, 55 53 ${tailR} C 47 55, 43 46, 41 40 Z" fill="url(#${gid}-r)" />
          <circle cx="67" cy="21" r="1.2" fill="${s.spots}" opacity="0.9" />
          <circle cx="68" cy="26" r="1.0" fill="${s.spots}" opacity="0.85" />
          <circle cx="58" cy="48" r="1.0" fill="${s.spots}" opacity="0.85" />
        </g>
        <ellipse cx="40" cy="34" rx="2.1" ry="9.5" fill="#1F2933" />
        <path d="M 39 25 Q 35 16 32 14 M 41 25 Q 45 16 48 14" stroke="#1F2933" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.72" />
      </svg>
    `;
  }

  let activeCloserIdx = 0;

  function renderCloserLook() {
    const cards = DATA.profileCards;
    activeCloserIdx = ((activeCloserIdx % cards.length) + cards.length) % cards.length;
    const cur = cards[activeCloserIdx];
    const spec = SPECIMEN_SPECIES[activeCloserIdx % SPECIMEN_SPECIES.length];
    const codeStr = `SPECIMEN 0${activeCloserIdx + 1}`;

    $("#specimenTray").innerHTML = cards
      .map(
        (c, idx) => `
        <button
          type="button"
          class="tray-item ${idx === activeCloserIdx ? "active" : ""}"
          data-tone="${esc(c.tone)}"
          data-closer-idx="${idx}"
        >
          <div class="tray-butterfly">${buildButterflySvg(idx, "tray")}</div>
          <span class="tray-code">0${idx + 1} · ${esc(c.badge)}</span>
          <span class="tray-name">${esc(c.title)}</span>
        </button>
      `
      )
      .join("");

    $("#closerDetailCard").innerHTML = `
      <div>
        <div class="closer-top">
          <div>
            <div class="closer-eyebrow">A CLOSER LOOK · ${codeStr}</div>
            <h3 class="closer-title">${esc(cur.title)}</h3>
            <div class="closer-sub">${esc(cur.subtitle)}</div>
          </div>
          <div class="closer-hero-butterfly">${buildButterflySvg(activeCloserIdx, "hero")}</div>
        </div>
        <div class="closer-divider" style="margin: 18px 0;"></div>
        <ul class="closer-points">
          ${cur.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
        </ul>
      </div>

      <div class="closer-meta-foot">
        <div class="closer-specimen-cols">
          <div class="closer-meta-col">
            <span>CATEGORY</span>
            <strong>${esc(cur.category)}</strong>
          </div>
        </div>
        <div class="closer-nav-btns">
          <button type="button" class="closer-nav-btn" data-closer-step="-1">← 上一枚</button>
          <button type="button" class="closer-nav-btn" data-closer-step="1">下一枚 →</button>
        </div>
      </div>
    `;
  }

  function renderSkills() {
    renderCloserLook();
  }

  /* ===== 7. Case Study Modal ===== */
  function getAllCaseStudies() {
    const list = [...DATA.projects];
    if (DATA.internship && DATA.internship.aiProject) {
      list.splice(1, 0, DATA.internship.aiProject);
    }
    return list;
  }

  function openCaseModal(projectId) {
    const allCases = getAllCaseStudies();
    const proj = allCases.find((p) => p.id === projectId);
    if (!proj) return;

    const labels = proj.caseStudyLabels || {
      block3: "03 AI 边界与核心洞察",
      block5: "05 上线交付、隐私与用户信任"
    };

    const modalIdx = String(allCases.indexOf(proj) + 1).padStart(2, "0");
    $("#modalEyebrow").textContent = `FILE ${modalIdx} · ${proj.folderCategory}`;
    $("#modalTitle").textContent = proj.title;
    $("#modalMeta").textContent = `${proj.role} · ${proj.period} · 核心指标：${proj.heroMetric}（${proj.heroMetricLabel}）`;

    $("#modalFlow").innerHTML = proj.flowSteps
      .map(
        (s) => `
        <div class="flow-step">
          <div class="flow-step-num">STEP ${esc(s.step)}</div>
          <div class="flow-step-title">${esc(s.title)}</div>
          <p class="flow-step-desc">${esc(s.desc)}</p>
        </div>
      `
      )
      .join("");

    const cs = proj.caseStudy;
    $("#modalBlocks").innerHTML = `
      <div class="modal-block">
        <h4>01 业务背景与痛点</h4>
        <p>${esc(cs.problem)}</p>
      </div>
      <div class="modal-block">
        <h4>02 产品方案设计</h4>
        <p>${esc(cs.solution)}</p>
      </div>
      <div class="modal-block">
        <h4>${esc(labels.block3)}</h4>
        <p>${esc(cs.aiBoundary)}</p>
      </div>
      <div class="modal-block">
        <h4>04 评测指标与验证结果</h4>
        <p>${esc(cs.evaluation)}</p>
      </div>
      <div class="modal-block full">
        <h4>${esc(labels.block5)}</h4>
        <p>${esc(cs.trustAndLaunch)}</p>
      </div>
    `;

    const modalPrdBtn = proj.prdUrl
      ? `
        <a
          class="btn btn-secondary btn-pill"
          href="${esc(proj.prdUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          style="padding: 8px 16px; font-size: 0.82rem;"
        >
          阅读 v1.1.0 迭代 PRD ↗
        </a>
      `
      : "";

    $("#modalSwitchBtns").innerHTML =
      allCases
        .map(
          (p, idx) => `
          <button
            type="button"
            class="demo-tab ${p.id === proj.id ? "active" : ""}"
            data-open-case="${esc(p.id)}"
          >
            0${idx + 1} ${esc(p.shortName)}
          </button>
        `
        )
        .join("") + modalPrdBtn;

    const modal = $("#caseModal");
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    $("#modalCloseBtn").focus();
  }

  function closeCaseModal() {
    $("#caseModal").classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ===== 8. Events & Scroll Tracking ===== */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const locateLink = e.target.closest("[data-locate-project]");
      if (locateLink) {
        const targetEl = document.getElementById(locateLink.dataset.locateProject);
        if (targetEl) {
          targetEl.classList.remove("is-highlighted");
          void targetEl.offsetWidth;
          targetEl.classList.add("is-highlighted");
          setTimeout(() => targetEl.classList.remove("is-highlighted"), 1300);
        }
      }

      const caseBtn = e.target.closest("[data-open-case]");
      if (caseBtn) {
        openCaseModal(caseBtn.dataset.openCase);
        return;
      }

      const zzsTab = e.target.closest("[data-zzs-tab]");
      if (zzsTab) {
        activeZhizhenshiIdx = Number(zzsTab.dataset.zzsTab);
        const box = $("#visual-zhizhenshi");
        if (box) box.innerHTML = buildZhizhenshiVisual();
        return;
      }

      const guardBtn = e.target.closest("[data-guardrail]");
      if (guardBtn) {
        activeGuardrailMode = guardBtn.dataset.guardrail;
        const box = $("#visual-weekly-report-ai");
        if (box) box.innerHTML = buildWeeklyReportVisual();
        return;
      }

      const closerItem = e.target.closest("[data-closer-idx]");
      if (closerItem) {
        activeCloserIdx = Number(closerItem.dataset.closerIdx);
        renderCloserLook();
        return;
      }

      const closerStep = e.target.closest("[data-closer-step]");
      if (closerStep) {
        activeCloserIdx += Number(closerStep.dataset.closerStep);
        renderCloserLook();
        return;
      }
    });

    $("#heroCopyEmailBtn").addEventListener("click", copyEmail);
    $("#contactCopyBtn").addEventListener("click", copyEmail);

    $("#modalCloseBtn").addEventListener("click", closeCaseModal);
    $("#modalDoneBtn").addEventListener("click", closeCaseModal);
    $("#caseModal").addEventListener("click", (e) => {
      if (e.target === $("#caseModal")) closeCaseModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("#caseModal").classList.contains("open")) {
        closeCaseModal();
      }
    });
  }

  function initObservers() {
    const revealEls = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    const sectionNavMap = {
      about: "#about",
      internship: "#internship",
      projects: "#projects",
      education: "#education",
      skills: "#skills",
      contact: "#contact"
    };
    const sections = Object.keys(sectionNavMap)
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = $$(".nav-link");

    if ("IntersectionObserver" in window && sections.length) {
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const navTarget = sectionNavMap[entry.target.id];
              navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === navTarget);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => navObs.observe(s));
    }
  }

  /* ===== Boot ===== */
  renderHero();
  renderFolders();
  renderProjects();
  renderInternship();
  renderEducation();
  renderSkills();
  bindEvents();
  initObservers();
})();
