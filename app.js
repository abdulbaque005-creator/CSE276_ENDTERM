/* CSE276 Revision Notes & Exam Prep — Dual-Mode Interactive App
 * Modes: "notes" (Overview + Units 1–6) | "exams" (Hub, 4 Mock Papers, 120 MCQs, 20 Subjective)
 */

(function () {
  'use strict';

  const STORAGE_THEME = 'cse276-theme';
  const STORAGE_REVIEWED = 'cse276-reviewed';
  const STORAGE_MCQ_ANS = 'cse276-exam-mcq';
  const STORAGE_SUBJ_DONE = 'cse276-exam-subj';

  const LETTERS = ['a', 'b', 'c', 'd'];

  /* ---------- Pre-build 4 Non-Overlapping 70-Mark Mock Paper Sets ----------
   * Uses all 120 MCQs (30 U1–3 + 90 U4–6) and all 20 Subjective (8 U1–3 + 12 U4–6)
   * Set 1: 8 U1–3 + 22 U4–6 (73.3%) | Set 2: 8 + 22 (73.3%)
   * Set 3: 7 U1–3 + 23 U4–6 (76.7%) | Set 4: 7 + 23 (76.7%)
   * Every set has EXACTLY 2 Subjective from U1–3 & 3 from U4–6.
   */
  function buildPresetSets() {
    const lowM = EXAM_MCQS.filter((m) => m.unit <= 3);
    const highM = EXAM_MCQS.filter((m) => m.unit >= 4);
    const lowS = EXAM_SUBJECTIVE.filter((s) => s.unit <= 3);
    const highS = EXAM_SUBJECTIVE.filter((s) => s.unit >= 4);

    // Interleave within U1–3 and U4–6 so every set spans all units evenly
    const interleave = (arr, units) => {
      const buckets = units.map((u) => arr.filter((x) => x.unit === u));
      const out = [];
      let more = true;
      let i = 0;
      while (more) {
        more = false;
        buckets.forEach((b) => {
          if (i < b.length) {
            out.push(b[i]);
            more = true;
          }
        });
        i += 1;
      }
      return out;
    };

    const lm = interleave(lowM, [1, 2, 3]);
    const hm = interleave(highM, [4, 5, 6]);
    const ls = interleave(lowS, [1, 2, 3]);
    const hs = interleave(highS, [4, 5, 6]);

    const lowCounts = [8, 8, 7, 7];
    const highCounts = [22, 22, 23, 23];
    let li = 0;
    let hi = 0;
    return [0, 1, 2, 3].map((k) => {
      const mcqs = [
        ...lm.slice(li, li + lowCounts[k]),
        ...hm.slice(hi, hi + highCounts[k])
      ];
      li += lowCounts[k];
      hi += highCounts[k];
      const subj = [
        ...ls.slice(k * 2, k * 2 + 2),
        ...hs.slice(k * 3, k * 3 + 3)
      ];
      const u46Count = highCounts[k];
      return {
        id: `set-${k + 1}`,
        name: `Mock Paper ${k + 1}`,
        mcqs: mcqs.map((m) => m.id),
        subj: subj.map((s) => s.id),
        u13Mcq: lowCounts[k],
        u46Mcq: u46Count,
        u46Pct: ((u46Count / 30) * 100).toFixed(1)
      };
    });
  }

  const PRESET_SETS = buildPresetSets();
  const MCQ_BY_ID = Object.fromEntries(EXAM_MCQS.map((m) => [m.id, m]));
  const SUBJ_BY_ID = Object.fromEntries(EXAM_SUBJECTIVE.map((s) => [s.id, s]));

  /* ---------- Storage Helpers ---------- */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota/private-mode errors */
    }
  }

  /* ---------- State ---------- */
  const state = {
    mode: 'notes', // 'notes' | 'exams'
    activeView: 'overview', // notes: overview|unit-1..6 | exams: exam-overview|exam-mock|exam-mcqs|exam-subjective
    reviewed: new Set(Array.isArray(readJSON(STORAGE_REVIEWED, [])) ? readJSON(STORAGE_REVIEWED, []) : []),
    mcqAnswers: readJSON(STORAGE_MCQ_ANS, {}), // { [mcqId]: optionIndex }
    subjDone: new Set(Array.isArray(readJSON(STORAGE_SUBJ_DONE, [])) ? readJSON(STORAGE_SUBJ_DONE, []) : []),
    searchQuery: '',
    observer: null,

    // MCQ Bank filters
    mcqFilterUnit: 'all', // 'all' | 'u13' | 'u46' | '1'..'6'
    mcqFilterStatus: 'all', // 'all' | 'unanswered' | 'wrong' | 'correct'
    mcqInstant: true,
    mcqRevealAll: false,
    mcqOrder: EXAM_MCQS.map((m) => m.id),

    // Subjective Bank filters
    subjFilterUnit: 'all',
    subjFilterStatus: 'all',

    // Mock Paper state
    mock: {
      activeSetId: PRESET_SETS[0].id,
      mcqIds: [...PRESET_SETS[0].mcqs],
      subjIds: [...PRESET_SETS[0].subj],
      answers: {}, // { [mcqId]: optionIndex }
      submitted: false,
      instant: true,
      attemptedSubj: [], // ordered list of subjIds marked attempted
      selfScores: {}, // { [subjId]: number 0..10 }
      secondsLeft: 90 * 60,
      timerRunning: false,
      timerHandle: null
    }
  };

  /* ---------- Elements ---------- */
  const els = {
    modeNotes: document.getElementById('mode-notes-btn'),
    modeExams: document.getElementById('mode-exams-btn'),
    tabs: document.getElementById('unit-tabs'),
    subNav: document.getElementById('sub-nav'),
    view: document.getElementById('view-container'),
    tocList: document.getElementById('toc-list'),
    tocBadge: document.getElementById('sidebar-unit-badge'),
    sidebarControls: document.getElementById('sidebar-controls'),
    expandAll: document.getElementById('expand-all-btn'),
    collapseAll: document.getElementById('collapse-all-btn'),
    themeBtn: document.getElementById('theme-toggle'),
    themeLabel: document.getElementById('theme-label'),
    printBtn: document.getElementById('print-btn'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    searchWrap: document.querySelector('.search-wrap'),
    searchResults: document.getElementById('search-results'),
    progressPill: document.getElementById('header-progress'),
    progressFill: document.getElementById('progress-bar-fill'),
    progressLabel: document.getElementById('progress-label')
  };

  /* ---------- Theme ---------- */
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  function applyTheme(theme, persist = true) {
    document.documentElement.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    els.themeBtn.setAttribute('aria-pressed', String(isDark));
    els.themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    els.themeLabel.textContent = isDark ? 'Light' : 'Dark';
    if (persist) {
      try { localStorage.setItem(STORAGE_THEME, theme); } catch { /* ignore */ }
    }
  }
  function initTheme() {
    applyTheme(getTheme(), false);
    els.themeBtn.addEventListener('click', () => {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        try {
          if (!localStorage.getItem(STORAGE_THEME)) {
            applyTheme(e.matches ? 'dark' : 'light', false);
          }
        } catch {
          applyTheme(e.matches ? 'dark' : 'light', false);
        }
      });
    }
  }

  /* ---------- Helpers ---------- */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function stripTags(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = String(html);
    return tmp.textContent || tmp.innerText || '';
  }
  function highlightMatch(text, terms) {
    const safe = escapeHTML(text);
    const list = (Array.isArray(terms) ? terms : [terms])
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!list.length) return safe;
    return safe.replace(new RegExp(`(${list.join('|')})`, 'gi'), '<mark>$1</mark>');
  }
  function shuffleCopy(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function formatScore(num) {
    const rounded = Math.round(num * 100) / 100;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
  }
  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }
  function calcMcqScore(ids, answerMap) {
    let attempted = 0;
    let correct = 0;
    let wrong = 0;
    ids.forEach((id) => {
      const chosen = answerMap[id];
      if (chosen === undefined || chosen === null) return;
      attempted += 1;
      if (chosen === MCQ_BY_ID[id].answer) correct += 1;
      else wrong += 1;
    });
    const net = correct - wrong * 0.25;
    return { total: ids.length, attempted, correct, wrong, unattempted: ids.length - attempted, net };
  }

  /* ---------- Progress Pill ---------- */
  function updateProgressUI() {
    if (state.mode === 'notes') {
      const count = UNITS.filter((u) => state.reviewed.has(u.id)).length;
      const pct = Math.round((count / UNITS.length) * 100);
      els.progressFill.style.width = `${pct}%`;
      els.progressLabel.textContent = `${count}/${UNITS.length}`;
      els.progressPill.title = 'Units marked as reviewed';
    } else {
      const mcqDone = EXAM_MCQS.filter((m) => state.mcqAnswers[m.id] !== undefined).length;
      const subjDone = EXAM_SUBJECTIVE.filter((s) => state.subjDone.has(s.id)).length;
      const total = EXAM_MCQS.length + EXAM_SUBJECTIVE.length;
      const done = mcqDone + subjDone;
      els.progressFill.style.width = `${Math.round((done / total) * 100)}%`;
      els.progressLabel.textContent = `${done}/${total}`;
      els.progressPill.title = `Exam bank practiced: ${mcqDone}/120 MCQs, ${subjDone}/20 Subjective`;
    }

    els.tabs.querySelectorAll('.unit-tab').forEach((btn) => {
      const id = btn.dataset.nav;
      btn.classList.toggle('is-done', state.mode === 'notes' && state.reviewed.has(id));
    });
  }

  /* ---------- Primary Mode Switcher & Sub-Tabs ---------- */
  function updateModeButtons() {
    const isNotes = state.mode === 'notes';
    els.modeNotes.classList.toggle('is-active', isNotes);
    els.modeNotes.setAttribute('aria-pressed', String(isNotes));
    els.modeExams.classList.toggle('is-active', !isNotes);
    els.modeExams.setAttribute('aria-pressed', String(!isNotes));
    els.subNav.setAttribute('aria-label', isNotes ? 'Unit navigation' : 'Exam prep navigation');
    els.sidebarControls.hidden = state.mode === 'exams' && (state.activeView === 'exam-overview' || state.activeView === 'exam-mcqs');
  }

  function renderTabs() {
    const items = state.mode === 'notes'
      ? [
          { id: 'overview', num: 'ALL', label: 'Overview', accent: 'overview' },
          ...UNITS.map((u) => ({ id: u.id, num: `U${u.num}`, label: u.navTitle, accent: u.accent }))
        ]
      : [
          { id: 'exam-overview', num: 'HUB', label: 'Exam Hub', accent: 'exam' },
          { id: 'exam-mock', num: '70M', label: 'Mock Paper (30+5)', accent: 'exam' },
          { id: 'exam-mcqs', num: '120', label: 'MCQ Bank', accent: 'exam' },
          { id: 'exam-subjective', num: '20', label: 'Subjective Bank', accent: 'exam' }
        ];

    els.tabs.innerHTML = items.map((item) => `
      <button
        type="button"
        role="tab"
        class="unit-tab${state.mode === 'notes' && state.reviewed.has(item.id) ? ' is-done' : ''}"
        id="tab-${item.id}"
        data-nav="${item.id}"
        data-unit-accent="${item.accent}"
        aria-selected="${state.activeView === item.id}"
        aria-controls="view-container"
        tabindex="${state.activeView === item.id ? '0' : '-1'}"
      >
        <span class="tab-num">${item.num}</span>
        <span>${escapeHTML(item.label)}</span>
        <span class="tab-done-dot" aria-label="reviewed"></span>
      </button>
    `).join('');

    els.tabs.querySelectorAll('.unit-tab').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
    });
  }

  function updateTabSelection() {
    els.tabs.querySelectorAll('.unit-tab').forEach((btn) => {
      const active = btn.dataset.nav === state.activeView;
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
      if (active) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
    els.view.setAttribute('aria-labelledby', `tab-${state.activeView}`);
  }

  /* ---------- Sidebar TOC ---------- */
  function setSidebar(badge, items) {
    els.tocBadge.textContent = badge;
    els.tocList.innerHTML = items.map((item) => `
      <li><a class="toc-link" href="#${item.id}" data-toc="${item.id}">${escapeHTML(item.label)}</a></li>
    `).join('');

    els.tocList.querySelectorAll('.toc-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(link.dataset.toc);
        if (!target) return;
        if (target.tagName === 'DETAILS') target.open = true;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveToc(link.dataset.toc);
      });
    });

    if (state.observer) state.observer.disconnect();
    const targets = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (targets.length && 'IntersectionObserver' in window) {
      state.observer = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActiveToc(visible[0].target.id);
      }, { rootMargin: '-120px 0px -65% 0px', threshold: 0 });
      targets.forEach((t) => state.observer.observe(t));
    }
    if (items.length) setActiveToc(items[0].id);
  }
  function setActiveToc(id) {
    els.tocList.querySelectorAll('.toc-link').forEach((a) => {
      a.classList.toggle('active', a.dataset.toc === id);
    });
  }

  /* ---------- Shared Table Renderer ---------- */
  function renderTable(headers, rows) {
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${headers.map((h) => `<th>${escapeHTML(h)}</th>`).join('')}</tr></thead>
          <tbody>
            ${rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ===================== NOTES VIEWS ===================== */
  function renderOverview() {
    const totalTopics = UNITS.reduce((sum, u) => sum + u.parts.reduce((ps, p) => ps + p.topics.length, 0), 0);
    const doneCount = UNITS.filter((u) => state.reviewed.has(u.id)).length;

    const unitCardsHTML = UNITS.map((u) => {
      const topicTitles = u.parts.flatMap((p) => p.topics.map((t) => t.title));
      const preview = topicTitles.slice(0, 4);
      const extra = topicTitles.length - preview.length;
      const isDone = state.reviewed.has(u.id);
      return `
        <button type="button" class="unit-link-card" data-unit-accent="${u.accent}" data-nav="${u.id}">
          <div class="unit-link-head">
            <span class="badge">Unit ${u.num}</span>
            ${isDone ? '<span class="badge badge-emerald">Reviewed ✓</span>' : `<span class="badge badge-neutral">${topicTitles.length} topics</span>`}
          </div>
          <h3>${escapeHTML(u.title)}</h3>
          <ul class="unit-link-topics">
            ${preview.map((t) => `<li>${escapeHTML(t)}</li>`).join('')}
            ${extra > 0 ? `<li>+ ${extra} more topics</li>` : ''}
          </ul>
          <div class="unit-link-foot">
            <span>Open Unit ${u.num} notes</span>
            <span aria-hidden="true">→</span>
          </div>
        </button>
      `;
    }).join('');

    const coRows = COURSE_META.outcomes.map((c) => [
      `<strong>${escapeHTML(c.id)}</strong>`,
      `<code>${escapeHTML(c.units)}</code>`,
      escapeHTML(c.text)
    ]);
    const pracRows = COURSE_META.practicals.map((p) => [
      `<strong>${escapeHTML(p.num)}</strong>`,
      `<code>${escapeHTML(p.unit)}</code>`,
      `<strong>${escapeHTML(p.title)}</strong>`,
      escapeHTML(p.note)
    ]);

    els.view.innerHTML = `
      <section class="unit-hero" data-unit-accent="overview" id="ov-top">
        <div class="unit-meta-row">
          <span class="badge">${COURSE_META.code}</span>
          <span class="badge badge-neutral">${COURSE_META.session}</span>
          <span class="badge badge-neutral">${COURSE_META.ltp}</span>
          <span class="badge badge-neutral">Credits: ${COURSE_META.credits}</span>
        </div>
        <h1>${escapeHTML(COURSE_META.title)}</h1>
        <p class="unit-subtitle">${escapeHTML(COURSE_META.subtitle)}</p>
        <div class="stats-row">
          <div class="stat-box"><div class="stat-value">6</div><div class="stat-label">Syllabus Units</div></div>
          <div class="stat-box"><div class="stat-value">${totalTopics}</div><div class="stat-label">Topic Cards</div></div>
          <div class="stat-box"><div class="stat-value">120+20</div><div class="stat-label">Exam Bank (MCQ+Subj)</div></div>
          <div class="stat-box"><div class="stat-value">${doneCount}/6</div><div class="stat-label">Units Reviewed</div></div>
        </div>
        <div class="subj-actions" style="margin-top:14px">
          <button type="button" class="action-btn primary" id="ov-go-exams">Practice Exams (120 MCQs · 20 Subjective · 4 Mock Papers) →</button>
        </div>
      </section>

      <div class="part-heading" id="ov-units">All 6 Units — Quick Jump</div>
      <div class="overview-grid">${unitCardsHTML}</div>

      <div class="part-heading" id="ov-outcomes">Course Outcomes &amp; Books</div>
      <div class="topics-stack">
        <details class="topic-card" open id="ov-cos">
          <summary class="topic-summary">
            <span class="topic-summary-left"><span class="topic-index">CO</span><span class="topic-title">Course Outcomes (CO1–CO6)</span></span>
            <svg class="topic-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <div class="topic-body">${renderTable(['CO', 'Unit', 'Outcome'], coRows)}</div>
        </details>

        <details class="topic-card" open id="ov-books">
          <summary class="topic-summary">
            <span class="topic-summary-left"><span class="topic-index">BK</span><span class="topic-title">Prescribed Text &amp; Reference Books</span></span>
            <svg class="topic-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <div class="topic-body">
            <div class="card-grid">
              ${COURSE_META.books.map((b) => `
                <div class="mini-card">
                  <h3>${escapeHTML(b.role)}</h3>
                  <p><strong>${escapeHTML(b.title)}</strong></p>
                  <p>${escapeHTML(b.author)} · ${escapeHTML(b.publisher)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </details>

        <details class="topic-card" open id="ov-practicals">
          <summary class="topic-summary">
            <span class="topic-summary-left"><span class="topic-index">LAB</span><span class="topic-title">List of Practicals / Experiments (12)</span></span>
            <svg class="topic-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </summary>
          <div class="topic-body">${renderTable(['#', 'Unit', 'Practical', 'Key Focus'], pracRows)}</div>
        </details>
      </div>

      ${renderPager(null, UNITS[0])}
    `;

    document.getElementById('ov-go-exams').addEventListener('click', () => navigateTo('exam-overview'));
    els.view.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
    });

    setSidebar('Overview', [
      { id: 'ov-units', label: 'Units 1–6' },
      { id: 'ov-cos', label: 'Course Outcomes' },
      { id: 'ov-books', label: 'Books' },
      { id: 'ov-practicals', label: '12 Practicals' }
    ]);
  }

  function renderTopic(topic, idx) {
    const numStr = String(idx + 1).padStart(2, '0');
    const blocks = [];
    if (topic.lead) blocks.push(`<p class="topic-lead">${topic.lead}</p>`);
    if (topic.diagram && DIAGRAMS[topic.diagram]) {
      const d = DIAGRAMS[topic.diagram];
      blocks.push(`<figure class="diagram-box" style="margin-inline:0">${d.svg}<figcaption class="diagram-caption">${escapeHTML(d.caption)}</figcaption></figure>`);
    }
    if (topic.flow) {
      blocks.push(`<div class="flow-strip" aria-label="Process steps">${topic.flow.map((s, i) => `${i > 0 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : ''}<span class="flow-step">${escapeHTML(s)}</span>`).join('')}</div>`);
    }
    if (topic.timeline) {
      blocks.push(`<ul class="timeline">${topic.timeline.map((item) => `<li><span class="tl-year">${escapeHTML(item.year)}</span>${escapeHTML(item.text)}</li>`).join('')}</ul>`);
    }
    if (topic.formula) {
      blocks.push(`<div class="formula-box"><span class="formula-label">${escapeHTML(topic.formula.label)}</span>${escapeHTML(topic.formula.text)}</div>`);
    }
    if (topic.cards) {
      blocks.push(`<div class="card-grid">${topic.cards.map((c) => `<div class="mini-card"><h3>${escapeHTML(c.title)}</h3>${c.text ? `<p>${escapeHTML(c.text)}</p>` : ''}${c.bullets ? `<ul>${c.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}${c.eg ? `<div class="eg">↳ ${escapeHTML(c.eg)}</div>` : ''}</div>`).join('')}</div>`);
    }
    if (topic.bullets) blocks.push(`<ul class="note-list">${topic.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`);
    if (topic.table) blocks.push(renderTable(topic.table.headers, topic.table.rows.map((r) => r.map((c) => escapeHTML(c)))));
    if (topic.callout) {
      const cls = topic.callout.type === 'teal' ? ' tip-teal' : (topic.callout.type === 'rose' ? ' tip-rose' : '');
      blocks.push(`<div class="callout${cls}">${topic.callout.html}</div>`);
    }
    return `
      <details class="topic-card" id="${topic.id}" open>
        <summary class="topic-summary">
          <span class="topic-summary-left"><span class="topic-index">${numStr}</span><h2 class="topic-title">${escapeHTML(topic.title)}</h2></span>
          <span class="topic-summary-left">
            ${topic.tag ? `<span class="topic-tag">${escapeHTML(topic.tag)}</span>` : ''}
            <svg class="topic-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
          </span>
        </summary>
        <div class="topic-body">${blocks.join('')}</div>
      </details>
    `;
  }

  function renderPager(prev, next) {
    const prevHTML = prev
      ? `<button type="button" class="pager-btn" data-nav="${prev.id}"><span class="pager-dir">← Previous</span><span class="pager-label">${prev.num ? `Unit ${prev.num}: ` : ''}${escapeHTML(prev.shortLabel || prev.title)}</span></button>`
      : '<div></div>';
    const nextHTML = next
      ? `<button type="button" class="pager-btn next" data-nav="${next.id}"><span class="pager-dir">Next →</span><span class="pager-label">${next.num ? `Unit ${next.num}: ` : ''}${escapeHTML(next.shortLabel || next.title)}</span></button>`
      : '<div></div>';
    return `<nav class="unit-pager" aria-label="Unit pagination">${prevHTML}${nextHTML}</nav>`;
  }

  function renderUnit(unit) {
    const idx = UNITS.findIndex((u) => u.id === unit.id);
    const prev = idx === 0 ? { id: 'overview', shortLabel: 'Course Overview' } : UNITS[idx - 1];
    const next = idx < UNITS.length - 1 ? UNITS[idx + 1] : null;
    const isDone = state.reviewed.has(unit.id);
    const totalTopics = unit.parts.reduce((acc, p) => acc + p.topics.length, 0);

    let running = 0;
    const tocItems = [];
    const partsHTML = unit.parts.map((part) => {
      const cardsHTML = part.topics.map((t) => {
        tocItems.push({ id: t.id, label: `${String(running + 1).padStart(2, '0')} · ${t.title}` });
        const html = renderTopic(t, running);
        running += 1;
        return html;
      }).join('');
      return `<div class="part-heading">${escapeHTML(part.label)}</div><div class="topics-stack">${cardsHTML}</div>`;
    }).join('');

    els.view.innerHTML = `
      <div data-unit-accent="${unit.accent}">
        <section class="unit-hero">
          <div class="unit-hero-top">
            <div>
              <div class="unit-meta-row">
                <span class="badge">Unit ${unit.num} of 6</span>
                <span class="badge badge-neutral">${totalTopics} topics</span>
              </div>
              <h1>${escapeHTML(unit.title)}</h1>
              <p class="unit-subtitle">${escapeHTML(unit.subtitle)}</p>
            </div>
            <button type="button" class="review-toggle${isDone ? ' is-done' : ''}" id="unit-review-btn" aria-pressed="${isDone}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
              <span>${isDone ? 'Reviewed' : 'Mark reviewed'}</span>
            </button>
          </div>
          <div class="unit-co"><strong>OUTCOME</strong><span>${escapeHTML(unit.co)}</span></div>
        </section>

        ${partsHTML}

        <section class="takeaways-card" id="${unit.id}-takeaways">
          <h2>Unit ${unit.num} · Quick Recall Takeaways</h2>
          <ul class="takeaways-list">${unit.takeaways.map((t) => `<li>${escapeHTML(t)}</li>`).join('')}</ul>
        </section>

        ${renderPager(prev, next)}
      </div>
    `;

    tocItems.push({ id: `${unit.id}-takeaways`, label: 'Quick Recall Takeaways' });
    setSidebar(`Unit ${unit.num}`, tocItems);

    document.getElementById('unit-review-btn').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const nowDone = !state.reviewed.has(unit.id);
      if (nowDone) state.reviewed.add(unit.id);
      else state.reviewed.delete(unit.id);
      writeJSON(STORAGE_REVIEWED, [...state.reviewed]);
      btn.classList.toggle('is-done', nowDone);
      btn.setAttribute('aria-pressed', String(nowDone));
      btn.querySelector('span').textContent = nowDone ? 'Reviewed' : 'Mark reviewed';
      updateProgressUI();
    });

    els.view.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
    });
  }

  /* ===================== EXAM VIEWS ===================== */
  function renderExamOverview() {
    const mcqStats = calcMcqScore(EXAM_MCQS.map((m) => m.id), state.mcqAnswers);
    const subjPracticed = EXAM_SUBJECTIVE.filter((s) => state.subjDone.has(s.id)).length;
    const u46Mcqs = EXAM_MCQS.filter((m) => m.unit >= 4).length;
    const u13Mcqs = EXAM_MCQS.length - u46Mcqs;
    const u46Subj = EXAM_SUBJECTIVE.filter((s) => s.unit >= 4).length;
    const u13Subj = EXAM_SUBJECTIVE.length - u46Subj;

    els.view.innerHTML = `
      <div data-unit-accent="exam">
        <section class="unit-hero" id="ex-top">
          <div class="unit-meta-row">
            <span class="badge">CSE276 · End Term Prep</span>
            <span class="badge badge-neutral">Time: ${EXAM_META.timeAllowed}</span>
            <span class="badge badge-neutral">Max Marks: ${EXAM_META.maxMarks}</span>
            <span class="badge badge-amber">Negative Marking: −0.25</span>
          </div>
          <h1>Exam Practice Hub</h1>
          <p class="unit-subtitle">Built directly from your official CSE276 Sample Question Paper and exam weightage: 120 MCQs (75% from Units 4–6) + 20 ten-mark subjective questions (8 from Units 1–3, 12 from Units 4–6).</p>
          <div class="stats-row">
            <div class="stat-box"><div class="stat-value">120</div><div class="stat-label">Practice MCQs</div></div>
            <div class="stat-box"><div class="stat-value">20</div><div class="stat-label">10-Mark Subjective</div></div>
            <div class="stat-box"><div class="stat-value">${mcqStats.attempted}/120</div><div class="stat-label">MCQs Attempted</div></div>
            <div class="stat-box"><div class="stat-value">${subjPracticed}/20</div><div class="stat-label">Subjective Practiced</div></div>
          </div>
        </section>

        <div class="part-heading" id="ex-rules">Official Paper Pattern &amp; Rules</div>
        <div class="rules-grid">
          <div class="rule-card"><strong>Part A · 30 Marks (OMR · First 90 mins)</strong><span>30 MCQs × 1 mark each. <strong>−0.25 deducted</strong> per wrong answer; 0 for unattempted.</span></div>
          <div class="rule-card"><strong>Part B · 40 Marks (Long Answer)</strong><span>5 questions × 10 marks each. <strong>Attempt any 4</strong> (if all 5 attempted, only first 4 evaluated).</span></div>
          <div class="rule-card"><strong>Unit Weightage (Your Exam)</strong><span>MCQs: <strong>70–80% from Units 4–6</strong>. Subjective: <strong>2 from U1–3, 3 from U4–6</strong>.</span></div>
          <div class="rule-card"><strong>Bloom's &amp; CO Mapping</strong><span>Every practice item includes <code>[marks]</code>, <code>[COx]</code>, and <code>[Lx]</code> level tags matching the sample paper.</span></div>
        </div>

        <div class="topic-card" style="padding:16px 20px;margin-top:14px" id="ex-dist">
          <h2 class="topic-title" style="margin:0 0 6px;font-size:0.96rem">Practice Bank Weightage Breakdown</h2>
          <div class="dist-bar-wrap">
            <div class="dist-bar-label"><span><strong>120 MCQs:</strong> Units 1–3: ${u13Mcqs} (25%)</span><span>Units 4–6: ${u46Mcqs} (75%)</span></div>
            <div class="dist-bar"><div class="dist-seg-low" style="width:25%"></div><div class="dist-seg-high" style="width:75%"></div></div>
          </div>
          <div class="dist-bar-wrap">
            <div class="dist-bar-label"><span><strong>20 Subjective (10m):</strong> Units 1–3: ${u13Subj} (40% = 2/5)</span><span>Units 4–6: ${u46Subj} (60% = 3/5)</span></div>
            <div class="dist-bar"><div class="dist-seg-low" style="width:40%"></div><div class="dist-seg-high" style="width:60%"></div></div>
          </div>
        </div>

        <div class="part-heading" id="ex-mocks">4 Full Non-Overlapping Mock Papers (70 Marks Each)</div>
        <p class="topic-lead" style="margin-top:0">All 120 MCQs and 20 subjective questions are split evenly across 4 zero-repeat exam papers matching your exact exam blueprint.</p>
        <div class="set-cards">
          ${PRESET_SETS.map((set) => `
            <button type="button" class="set-card" data-launch-set="${set.id}">
              <strong>${escapeHTML(set.name)}</strong>
              <span>30 MCQs: ${set.u13Mcq} (U1–3) + ${set.u46Mcq} (U4–6 · ${set.u46Pct}%)</span>
              <span>5 Subjective: 2 (U1–3) + 3 (U4–6)</span>
              <span style="color:var(--rose);font-weight:700;margin-top:4px">Start paper →</span>
            </button>
          `).join('')}
        </div>

        <div class="part-heading" id="ex-banks">Jump Into Practice Banks</div>
        <div class="card-grid">
          <div class="mini-card">
            <h3>MCQ Bank (120 Questions)</h3>
            <p>Filter by unit (U1–3, U4–6, individual units) or status (wrong/unanswered). Instant check, shuffle, −0.25 net scoring, and explanations.</p>
            <div class="subj-actions"><button type="button" class="action-btn primary" data-nav="exam-mcqs">Open 120 MCQs →</button></div>
          </div>
          <div class="mini-card">
            <h3>Subjective Bank (20 Questions)</h3>
            <p>Authentic 10-mark long-answer prompts with collapsible mark-by-mark answer keys and practiced tracking.</p>
            <div class="subj-actions"><button type="button" class="action-btn" data-nav="exam-subjective">Open 20 Subjective →</button></div>
          </div>
        </div>
      </div>
    `;

    els.view.querySelectorAll('[data-launch-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        loadMockSet(btn.dataset.launchSet);
        navigateTo('exam-mock');
      });
    });
    els.view.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
    });

    setSidebar('Exam Hub', [
      { id: 'ex-rules', label: 'Paper Pattern & Rules' },
      { id: 'ex-dist', label: 'Weightage Breakdown' },
      { id: 'ex-mocks', label: '4 Mock Papers' },
      { id: 'ex-banks', label: 'Practice Banks' }
    ]);
  }

  /* ---------- MCQ Card Renderer ---------- */
  function renderMcqCard(m, displayNum, chosen, revealResult, contextPrefix) {
    const isAnswered = chosen !== undefined && chosen !== null;
    const isCorrect = isAnswered && chosen === m.answer;
    const cardCls = revealResult && isAnswered ? (isCorrect ? ' is-correct' : ' is-wrong') : '';
    const wtCls = m.unit >= 4 ? 'high-wt' : 'low-wt';

    const optsHTML = m.options.map((opt, idx) => {
      let cls = 'mcq-opt';
      if (revealResult) {
        if (idx === m.answer) cls += ' is-correct';
        else if (isAnswered && idx === chosen) cls += ' is-wrong';
      } else if (isAnswered && idx === chosen) {
        cls += ' is-selected';
      }
      return `
        <button type="button" class="${cls}" data-mcq-id="${m.id}" data-opt-idx="${idx}" data-ctx="${contextPrefix}">
          <span class="opt-key">${LETTERS[idx]}</span>
          <span>${escapeHTML(opt)}</span>
        </button>
      `;
    }).join('');

    const revealCls = revealResult && isAnswered ? (isCorrect ? ' is-correct' : ' is-wrong') : '';
    const feedbackHead = isAnswered
      ? (isCorrect
          ? '✓ Correct (+1 mark)'
          : `✗ Wrong (−0.25 mark) · Answer: (${LETTERS[m.answer]})`)
      : `Answer: (${LETTERS[m.answer]})`;

    return `
      <article class="mcq-card${cardCls}" id="${contextPrefix}-${m.id}">
        <div class="q-head">
          <div class="q-badges">
            <span class="q-num">Q${displayNum}</span>
            <span class="q-meta ${wtCls}">Unit ${m.unit}</span>
          </div>
          <div class="q-badges">
            <span class="q-meta">[1 mark]</span>
            <span class="q-meta">[${escapeHTML(m.co)}, ${escapeHTML(m.rbt)}]</span>
          </div>
        </div>
        <p class="q-stem">${escapeHTML(m.question)}</p>
        <div class="mcq-options">${optsHTML}</div>
        ${revealResult ? `<div class="mcq-explain${revealCls}"><strong>${feedbackHead}</strong> — ${escapeHTML(m.explanation)}</div>` : ''}
      </article>
    `;
  }

  /* ---------- 120 MCQ Bank View ---------- */
  function getFilteredMcqs() {
    return state.mcqOrder
      .map((id) => MCQ_BY_ID[id])
      .filter((m) => {
        if (state.mcqFilterUnit === 'u13' && m.unit > 3) return false;
        if (state.mcqFilterUnit === 'u46' && m.unit < 4) return false;
        if (/^[1-6]$/.test(state.mcqFilterUnit) && m.unit !== Number(state.mcqFilterUnit)) return false;

        const chosen = state.mcqAnswers[m.id];
        if (state.mcqFilterStatus === 'unanswered' && chosen !== undefined) return false;
        if (state.mcqFilterStatus === 'correct' && chosen !== m.answer) return false;
        if (state.mcqFilterStatus === 'wrong' && (chosen === undefined || chosen === m.answer)) return false;
        return true;
      });
  }

  function renderMcqBank(preserveScroll = false) {
    const scrollY = preserveScroll ? window.scrollY : 0;
    const filtered = getFilteredMcqs();
    const overall = calcMcqScore(EXAM_MCQS.map((m) => m.id), state.mcqAnswers);
    const unitPills = [
      ['all', 'All (120)'],
      ['u46', 'Units 4–6 (90 · 75%)'],
      ['u13', 'Units 1–3 (30 · 25%)'],
      ['1', 'U1 (10)'], ['2', 'U2 (10)'], ['3', 'U3 (10)'],
      ['4', 'U4 (30)'], ['5', 'U5 (30)'], ['6', 'U6 (30)']
    ];
    const statusPills = [
      ['all', 'All'],
      ['unanswered', 'Unanswered'],
      ['wrong', 'Wrong'],
      ['correct', 'Correct']
    ];

    els.view.innerHTML = `
      <div data-unit-accent="exam">
        <section class="unit-hero">
          <div class="unit-meta-row">
            <span class="badge">Part A Practice</span>
            <span class="badge badge-neutral">120 MCQs · 75% U4–6</span>
            <span class="badge badge-amber">+1 / −0.25 Scoring</span>
          </div>
          <h1>MCQ Practice Bank (120 Questions)</h1>
          <p class="unit-subtitle">Click an option to record your answer. Answers save automatically in your browser. Filter to review wrong questions before your exam.</p>
        </section>

        <div class="score-strip" aria-live="polite">
          <div class="score-metrics">
            <span class="score-metric">Attempted: <strong>${overall.attempted}/120</strong></span>
            <span class="score-metric score-ok">✓ ${overall.correct}</span>
            <span class="score-metric score-bad">✗ ${overall.wrong}</span>
            <span class="score-net">Net: ${formatScore(overall.net)}</span>
          </div>
          <div class="toolbar-row">
            <button type="button" class="action-btn" id="mcq-shuffle-btn">Shuffle</button>
            <button type="button" class="action-btn" id="mcq-reveal-btn">${state.mcqRevealAll ? 'Hide keys' : 'Reveal all'}</button>
            <button type="button" class="action-btn danger" id="mcq-reset-btn">Reset</button>
          </div>
        </div>

        <div class="exam-toolbar">
          <div class="toolbar-row">
            ${unitPills.map(([val, label]) => `<button type="button" class="filter-pill${state.mcqFilterUnit === val ? ' is-active' : ''}" data-mcq-unit="${val}">${label}</button>`).join('')}
          </div>
          <div class="toolbar-row toolbar-row-between">
            <div class="toolbar-row">
              ${statusPills.map(([val, label]) => `<button type="button" class="filter-pill pill-accent${state.mcqFilterStatus === val ? ' is-active' : ''}" data-mcq-status="${val}">${label}</button>`).join('')}
            </div>
            <label class="toggle-chip">
              <input type="checkbox" id="mcq-instant-chk" ${state.mcqInstant ? 'checked' : ''}>
              <span>Instant feedback</span>
            </label>
          </div>
        </div>

        <div class="mcq-list">
          ${filtered.length
            ? filtered.map((m, i) => {
                const chosen = state.mcqAnswers[m.id];
                const reveal = state.mcqRevealAll || (state.mcqInstant && chosen !== undefined);
                return renderMcqCard(m, i + 1, chosen, reveal, 'bank');
              }).join('')
            : '<div class="topic-card" style="padding:20px;text-align:center;color:var(--text-muted)">No MCQs match this filter. Try switching back to <strong>All</strong>.</div>'}
        </div>
      </div>
    `;

    // Wire events
    els.view.querySelectorAll('[data-mcq-unit]').forEach((b) => {
      b.addEventListener('click', () => { state.mcqFilterUnit = b.dataset.mcqUnit; renderMcqBank(false); });
    });
    els.view.querySelectorAll('[data-mcq-status]').forEach((b) => {
      b.addEventListener('click', () => { state.mcqFilterStatus = b.dataset.mcqStatus; renderMcqBank(false); });
    });
    document.getElementById('mcq-instant-chk').addEventListener('change', (e) => {
      state.mcqInstant = e.target.checked;
      renderMcqBank(true);
    });
    document.getElementById('mcq-shuffle-btn').addEventListener('click', () => {
      state.mcqOrder = shuffleCopy(state.mcqOrder);
      renderMcqBank(false);
    });
    document.getElementById('mcq-reveal-btn').addEventListener('click', () => {
      state.mcqRevealAll = !state.mcqRevealAll;
      renderMcqBank(true);
    });
    document.getElementById('mcq-reset-btn').addEventListener('click', () => {
      if (!Object.keys(state.mcqAnswers).length) return;
      state.mcqAnswers = {};
      state.mcqRevealAll = false;
      writeJSON(STORAGE_MCQ_ANS, state.mcqAnswers);
      updateProgressUI();
      renderMcqBank(true);
    });
    els.view.querySelectorAll('[data-ctx="bank"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const { mcqId, optIdx } = btn.dataset;
        const idx = Number(optIdx);
        if (state.mcqAnswers[mcqId] === idx) delete state.mcqAnswers[mcqId];
        else state.mcqAnswers[mcqId] = idx;
        writeJSON(STORAGE_MCQ_ANS, state.mcqAnswers);
        updateProgressUI();
        renderMcqBank(true);
      });
    });

    const ranges = [
      { id: 'bank-' + (filtered[0]?.id || ''), label: `Showing ${filtered.length} MCQs` }
    ];
    for (let k = 0; k < filtered.length; k += 20) {
      ranges.push({ id: `bank-${filtered[k].id}`, label: `Jump Q${k + 1}–Q${Math.min(k + 20, filtered.length)}` });
    }
    setSidebar('MCQ Bank', ranges.slice(1).length ? ranges.slice(1) : ranges);
    if (preserveScroll) window.scrollTo(0, scrollY);
  }

  /* ---------- 20 Subjective Bank View ---------- */
  function renderSubjectiveCard(s, displayNum, opts = {}) {
    const practiced = state.subjDone.has(s.id);
    const wtCls = s.unit >= 4 ? 'high-wt' : 'low-wt';
    const isMock = Boolean(opts.isMock);
    const isAttempted = isMock && state.mock.attemptedSubj.includes(s.id);
    const attemptOrder = isAttempted ? state.mock.attemptedSubj.indexOf(s.id) + 1 : 0;
    const isCounted = isAttempted && attemptOrder <= 4;
    const selfVal = state.mock.selfScores[s.id] !== undefined ? state.mock.selfScores[s.id] : '';

    return `
      <article class="subj-card${practiced && !isMock ? ' is-practiced' : ''}" id="${opts.prefix || 'subj'}-${s.id}">
        <div class="q-head">
          <div class="q-badges">
            <span class="q-num">Q${displayNum}</span>
            <span class="q-meta ${wtCls}">Unit ${s.unit}${s.unit <= 3 ? ' · U1–3' : ' · U4–6'}</span>
            ${isMock && isAttempted ? `<span class="q-meta" style="${isCounted ? 'background:var(--emerald-soft);color:var(--emerald)' : 'background:var(--amber-soft);color:var(--amber)'}">${isCounted ? `Evaluated #${attemptOrder}` : '5th (ignored)'}</span>` : ''}
          </div>
          <div class="q-badges">
            <span class="q-meta">[${s.marks} marks]</span>
            <span class="q-meta">[${escapeHTML(s.co)}, ${escapeHTML(s.rbt)}]</span>
          </div>
        </div>
        <p class="q-stem">${escapeHTML(s.question)}</p>

        <div class="subj-actions">
          ${isMock ? `
            <label class="toggle-chip">
              <input type="checkbox" data-mock-attempt="${s.id}" ${isAttempted ? 'checked' : ''}>
              <span>Mark attempted</span>
            </label>
            <label class="self-score-wrap">
              <span>Self-score:</span>
              <input type="number" class="self-score-input" min="0" max="10" step="0.5" placeholder="0–10" value="${selfVal}" data-mock-score="${s.id}" ${isAttempted ? '' : 'disabled'}>
              <span>/ 10</span>
            </label>
          ` : `
            <button type="button" class="action-btn${practiced ? ' primary' : ''}" data-subj-toggle="${s.id}">
              ${practiced ? 'Practiced ✓' : 'Mark practiced'}
            </button>
          `}
        </div>

        <details class="subj-key"${opts.openKey ? ' open' : ''}>
          <summary><span>Show Answer Key &amp; Marking Scheme (10 marks)</span><span aria-hidden="true">▾</span></summary>
          <ul>${s.answerKey.map((pt) => `<li>${escapeHTML(pt)}</li>`).join('')}</ul>
        </details>
      </article>
    `;
  }

  function renderSubjectiveBank(preserveScroll = false) {
    const scrollY = preserveScroll ? window.scrollY : 0;
    const filtered = EXAM_SUBJECTIVE.filter((s) => {
      if (state.subjFilterUnit === 'u13' && s.unit > 3) return false;
      if (state.subjFilterUnit === 'u46' && s.unit < 4) return false;
      if (/^[1-6]$/.test(state.subjFilterUnit) && s.unit !== Number(state.subjFilterUnit)) return false;
      const done = state.subjDone.has(s.id);
      if (state.subjFilterStatus === 'done' && !done) return false;
      if (state.subjFilterStatus === 'todo' && done) return false;
      return true;
    });
    const doneTotal = EXAM_SUBJECTIVE.filter((s) => state.subjDone.has(s.id)).length;

    const unitPills = [
      ['all', 'All (20)'],
      ['u46', 'Units 4–6 (12 · 60%)'],
      ['u13', 'Units 1–3 (8 · 40%)'],
      ['1', 'U1 (2)'], ['2', 'U2 (3)'], ['3', 'U3 (3)'],
      ['4', 'U4 (4)'], ['5', 'U5 (4)'], ['6', 'U6 (4)']
    ];

    els.view.innerHTML = `
      <div data-unit-accent="exam">
        <section class="unit-hero">
          <div class="unit-meta-row">
            <span class="badge">Part B Practice</span>
            <span class="badge badge-neutral">20 Questions × 10 Marks</span>
            <span class="badge badge-emerald">${doneTotal}/20 Practiced</span>
          </div>
          <h1>Subjective Question Bank (20 Questions)</h1>
          <p class="unit-subtitle">Try outlining your 10-mark answer before opening the collapsible marking scheme. Includes mark-by-mark breakdown for every question.</p>
        </section>

        <div class="exam-toolbar">
          <div class="toolbar-row">
            ${unitPills.map(([v, l]) => `<button type="button" class="filter-pill${state.subjFilterUnit === v ? ' is-active' : ''}" data-subj-unit="${v}">${l}</button>`).join('')}
          </div>
          <div class="toolbar-row">
            <button type="button" class="filter-pill pill-accent${state.subjFilterStatus === 'all' ? ' is-active' : ''}" data-subj-status="all">All</button>
            <button type="button" class="filter-pill pill-accent${state.subjFilterStatus === 'todo' ? ' is-active' : ''}" data-subj-status="todo">To Practice</button>
            <button type="button" class="filter-pill pill-accent${state.subjFilterStatus === 'done' ? ' is-active' : ''}" data-subj-status="done">Practiced</button>
          </div>
        </div>

        <div class="mcq-list">
          ${filtered.map((s, i) => renderSubjectiveCard(s, i + 1, { prefix: 'subj' })).join('')}
        </div>
      </div>
    `;

    els.view.querySelectorAll('[data-subj-unit]').forEach((b) => {
      b.addEventListener('click', () => { state.subjFilterUnit = b.dataset.subjUnit; renderSubjectiveBank(false); });
    });
    els.view.querySelectorAll('[data-subj-status]').forEach((b) => {
      b.addEventListener('click', () => { state.subjFilterStatus = b.dataset.subjStatus; renderSubjectiveBank(false); });
    });
    els.view.querySelectorAll('[data-subj-toggle]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.subjToggle;
        if (state.subjDone.has(id)) state.subjDone.delete(id);
        else state.subjDone.add(id);
        writeJSON(STORAGE_SUBJ_DONE, [...state.subjDone]);
        updateProgressUI();
        renderSubjectiveBank(true);
      });
    });

    setSidebar('Subjective', filtered.map((s, i) => ({ id: `subj-${s.id}`, label: `Q${i + 1} · Unit ${s.unit} (${s.co})` })));
    if (preserveScroll) window.scrollTo(0, scrollY);
  }

  /* ---------- Full 70-Mark Mock Paper View ---------- */
  function stopTimer() {
    if (state.mock.timerHandle) {
      clearInterval(state.mock.timerHandle);
      state.mock.timerHandle = null;
    }
    state.mock.timerRunning = false;
  }

  function loadMockSet(setId) {
    stopTimer();
    const set = PRESET_SETS.find((s) => s.id === setId) || PRESET_SETS[0];
    state.mock.activeSetId = set.id;
    state.mock.mcqIds = [...set.mcqs];
    state.mock.subjIds = [...set.subj];
    state.mock.answers = {};
    state.mock.submitted = false;
    state.mock.attemptedSubj = [];
    state.mock.selfScores = {};
    state.mock.secondsLeft = 90 * 60;
  }

  function loadRandomMock() {
    stopTimer();
    const lm = shuffleCopy(EXAM_MCQS.filter((m) => m.unit <= 3)).slice(0, 7);
    const hm = shuffleCopy(EXAM_MCQS.filter((m) => m.unit >= 4)).slice(0, 23);
    const ls = shuffleCopy(EXAM_SUBJECTIVE.filter((s) => s.unit <= 3)).slice(0, 2);
    const hs = shuffleCopy(EXAM_SUBJECTIVE.filter((s) => s.unit >= 4)).slice(0, 3);
    state.mock.activeSetId = 'random';
    state.mock.mcqIds = shuffleCopy([...lm, ...hm]).map((m) => m.id);
    state.mock.subjIds = [...ls, ...hs].map((s) => s.id);
    state.mock.answers = {};
    state.mock.submitted = false;
    state.mock.attemptedSubj = [];
    state.mock.selfScores = {};
    state.mock.secondsLeft = 90 * 60;
  }

  function calcPartBScore() {
    const first4 = state.mock.attemptedSubj.slice(0, 4);
    return first4.reduce((sum, id) => sum + (Number(state.mock.selfScores[id]) || 0), 0);
  }

  function renderMockPaper(preserveScroll = false) {
    const scrollY = preserveScroll ? window.scrollY : 0;
    const partA = calcMcqScore(state.mock.mcqIds, state.mock.answers);
    const partBScore = calcPartBScore();
    const totalScore = Math.max(0, partA.net) + partBScore;
    const u46Count = state.mock.mcqIds.filter((id) => MCQ_BY_ID[id].unit >= 4).length;
    const u13Count = state.mock.mcqIds.length - u46Count;
    const u46Pct = ((u46Count / 30) * 100).toFixed(1);
    const isUrgent = state.mock.secondsLeft <= 600;

    els.view.innerHTML = `
      <div data-unit-accent="exam">
        <section class="unit-hero" id="mock-top">
          <div class="unit-meta-row">
            <span class="badge">Simulated End Term Paper</span>
            <span class="badge badge-neutral">Part A: ${u13Count} (U1–3) + ${u46Count} (U4–6 · ${u46Pct}%)</span>
            <span class="badge badge-neutral">Part B: 2 (U1–3) + 3 (U4–6)</span>
          </div>
          <h1>${state.mock.activeSetId === 'random' ? 'Randomized Mock Paper' : escapeHTML((PRESET_SETS.find((s) => s.id === state.mock.activeSetId) || PRESET_SETS[0]).name)}</h1>
          <p class="unit-subtitle">Official pattern: 30 MCQs (+1 / −0.25, OMR 90 mins) + 5 long answers of 10 marks (attempt any 4). Max Marks: <strong>70</strong>.</p>
          <div class="toolbar-row" style="margin-top:12px">
            ${PRESET_SETS.map((s) => `<button type="button" class="filter-pill${state.mock.activeSetId === s.id ? ' is-active' : ''}" data-mock-set="${s.id}">${escapeHTML(s.name)}</button>`).join('')}
            <button type="button" class="action-btn" id="mock-random-btn">Shuffle Random Paper</button>
          </div>
        </section>

        <div class="score-strip" aria-live="polite">
          <div class="score-metrics">
            <span class="score-metric">Part A: <strong>${state.mock.submitted || state.mock.instant ? `${formatScore(partA.net)}/30` : `${partA.attempted}/30 ans`}</strong></span>
            ${(state.mock.submitted || state.mock.instant) ? `<span class="score-metric score-ok">✓ ${partA.correct}</span><span class="score-metric score-bad">✗ ${partA.wrong}</span>` : ''}
            <span class="score-metric">Part B: <strong>${formatScore(partBScore)}/40</strong></span>
            ${state.mock.submitted ? `<span class="score-net">Total: ${formatScore(totalScore)}/70</span>` : ''}
          </div>
          <div class="toolbar-row">
            <label class="toggle-chip">
              <input type="checkbox" id="mock-instant-chk" ${state.mock.instant ? 'checked' : ''}>
              <span>Instant feedback</span>
            </label>
            <span class="timer-badge${isUrgent ? ' is-urgent' : ''}" id="mock-timer" title="OMR 90-minute timer">⏱ ${formatTime(state.mock.secondsLeft)}</span>
            <button type="button" class="action-btn" id="mock-timer-btn">${state.mock.timerRunning ? 'Pause' : 'Start 90m'}</button>
            <button type="button" class="action-btn primary" id="mock-submit-btn">${state.mock.submitted ? 'Submitted ✓' : 'Submit Part A'}</button>
            <button type="button" class="action-btn danger" id="mock-reset-btn">Reset</button>
          </div>
        </div>

        <div class="part-heading" id="mock-part-a">Part A · 30 Objective Questions (1 mark each · −0.25 wrong)</div>
        <div class="mcq-list">
          ${state.mock.mcqIds.map((id, i) => {
            const chosen = state.mock.answers[id];
            const reveal = state.mock.submitted || (state.mock.instant && chosen !== undefined);
            return renderMcqCard(MCQ_BY_ID[id], i + 1, chosen, reveal, 'mock');
          }).join('')}
        </div>

        <div class="part-heading" id="mock-part-b" style="margin-top:28px">Part B · 5 Long Answer Questions (Attempt any 4 · 10 marks each)</div>
        ${state.mock.attemptedSubj.length > 4 ? '<div class="warning-banner"><strong>Exam Rule Notice:</strong> You marked all 5 questions as attempted. Per the sample paper instructions, <em>only the first 4 attempted questions</em> are counted in your Part B score.</div>' : ''}
        <div class="mcq-list">
          ${state.mock.subjIds.map((id, i) => renderSubjectiveCard(SUBJ_BY_ID[id], i + 1, { isMock: true, prefix: 'mocksubj', openKey: state.mock.submitted })).join('')}
        </div>
      </div>
    `;

    // Events
    els.view.querySelectorAll('[data-mock-set]').forEach((b) => {
      b.addEventListener('click', () => { loadMockSet(b.dataset.mockSet); renderMockPaper(false); });
    });
    document.getElementById('mock-instant-chk').addEventListener('change', (e) => {
      state.mock.instant = e.target.checked;
      renderMockPaper(true);
    });
    document.getElementById('mock-random-btn').addEventListener('click', () => {
      loadRandomMock();
      renderMockPaper(false);
    });
    document.getElementById('mock-timer-btn').addEventListener('click', () => {
      if (state.mock.timerRunning) {
        stopTimer();
      } else {
        state.mock.timerRunning = true;
        state.mock.timerHandle = setInterval(() => {
          if (state.mock.secondsLeft > 0) state.mock.secondsLeft -= 1;
          else stopTimer();
          const tEl = document.getElementById('mock-timer');
          if (tEl) {
            tEl.textContent = `⏱ ${formatTime(state.mock.secondsLeft)}`;
            tEl.classList.toggle('is-urgent', state.mock.secondsLeft <= 600);
          }
        }, 1000);
      }
      renderMockPaper(true);
    });
    document.getElementById('mock-submit-btn').addEventListener('click', () => {
      state.mock.submitted = true;
      stopTimer();
      renderMockPaper(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.getElementById('mock-reset-btn').addEventListener('click', () => {
      if (state.mock.activeSetId === 'random') loadRandomMock();
      else loadMockSet(state.mock.activeSetId);
      renderMockPaper(false);
    });

    els.view.querySelectorAll('[data-ctx="mock"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.mock.submitted) return;
        const { mcqId, optIdx } = btn.dataset;
        const idx = Number(optIdx);
        if (state.mock.answers[mcqId] === idx) delete state.mock.answers[mcqId];
        else state.mock.answers[mcqId] = idx;
        renderMockPaper(true);
      });
    });

    els.view.querySelectorAll('[data-mock-attempt]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const id = chk.dataset.mockAttempt;
        if (chk.checked) {
          if (!state.mock.attemptedSubj.includes(id)) state.mock.attemptedSubj.push(id);
        } else {
          state.mock.attemptedSubj = state.mock.attemptedSubj.filter((x) => x !== id);
        }
        renderMockPaper(true);
      });
    });

    els.view.querySelectorAll('[data-mock-score]').forEach((inp) => {
      inp.addEventListener('change', () => {
        const id = inp.dataset.mockScore;
        const v = Math.min(10, Math.max(0, Number(inp.value) || 0));
        state.mock.selfScores[id] = v;
        renderMockPaper(true);
      });
    });

    setSidebar('Mock Paper', [
      { id: 'mock-top', label: 'Paper Controls' },
      { id: 'mock-part-a', label: 'Part A · 30 MCQs' },
      { id: 'mock-part-b', label: 'Part B · 5 Subjective' }
    ]);
    if (preserveScroll) window.scrollTo(0, scrollY);
  }

  /* ===================== UNIFIED SEARCH (Notes + Exam Bank) ===================== */
  function buildSearchIndex() {
    const noteItems = [];
    UNITS.forEach((u) => {
      u.parts.forEach((p) => {
        p.topics.forEach((t) => {
          const chunks = [t.title, t.tag || '', t.lead ? stripTags(t.lead) : ''];
          if (t.bullets) t.bullets.forEach((b) => chunks.push(stripTags(b)));
          if (t.cards) t.cards.forEach((c) => {
            chunks.push(c.title, c.text || '', c.eg || '');
            if (c.bullets) c.bullets.forEach((b) => chunks.push(stripTags(b)));
          });
          if (t.timeline) t.timeline.forEach((x) => chunks.push(`${x.year} ${x.text}`));
          if (t.formula) chunks.push(t.formula.label, t.formula.text);
          if (t.flow) chunks.push(t.flow.join(' '));
          if (t.table) {
            chunks.push(t.table.headers.join(' '));
            t.table.rows.forEach((r) => chunks.push(r.join(' ')));
          }
          if (t.callout) chunks.push(stripTags(t.callout.html));
          const fullText = chunks.filter(Boolean).join(' · ');
          noteItems.push({
            kind: 'note', unitId: u.id, unitNum: u.num, accent: u.accent, topicId: t.id,
            title: t.title, tag: t.tag || '', fullText, haystack: fullText.toLowerCase()
          });
        });
      });
    });

    const mcqItems = EXAM_MCQS.map((m) => {
      const fullText = `${m.question} · ${m.options.join(' · ')} · ${m.explanation}`;
      return {
        kind: 'mcq', id: m.id, unitNum: m.unit, accent: 'exam',
        title: m.question, tag: `${m.co}, ${m.rbt}`, fullText, haystack: fullText.toLowerCase()
      };
    });

    const subjItems = EXAM_SUBJECTIVE.map((s) => {
      const fullText = `${s.question} · ${s.answerKey.join(' · ')}`;
      return {
        kind: 'subj', id: s.id, unitNum: s.unit, accent: 'exam',
        title: s.question, tag: `10 marks · ${s.co}`, fullText, haystack: fullText.toLowerCase()
      };
    });

    return { noteItems, mcqItems, subjItems };
  }

  const SEARCH_INDEX = buildSearchIndex();

  function makeSnippet(text, query) {
    const pos = text.toLowerCase().indexOf(query.toLowerCase());
    if (pos === -1) return text.slice(0, 150) + (text.length > 150 ? '…' : '');
    const start = Math.max(0, pos - 48);
    const end = Math.min(text.length, pos + query.length + 100);
    return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
  }

  function runSearch(raw) {
    const q = raw.trim();
    state.searchQuery = q;
    els.searchWrap.classList.toggle('has-value', raw.length > 0);
    els.searchClear.hidden = raw.length === 0;

    if (!q) {
      els.searchResults.hidden = true;
      els.searchResults.innerHTML = '';
      els.view.hidden = false;
      return;
    }

    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const matchAll = (item) => terms.every((t) => item.haystack.includes(t));
    const nMatches = SEARCH_INDEX.noteItems.filter(matchAll);
    const mMatches = SEARCH_INDEX.mcqItems.filter(matchAll);
    const sMatches = SEARCH_INDEX.subjItems.filter(matchAll);
    const total = nMatches.length + mMatches.length + sMatches.length;

    els.view.hidden = true;
    els.searchResults.hidden = false;

    if (!total) {
      els.searchResults.innerHTML = `
        <div class="search-results-head">
          <h2>No matches for “${escapeHTML(q)}”</h2>
          <button type="button" class="ctrl-btn" style="flex:0 0 auto" id="search-reset-inline">Clear</button>
        </div>
        <p class="unit-subtitle">Try terms like <code>A*</code>, <code>Bayes</code>, <code>PEAS</code>, <code>RAG</code>, <code>SHAP</code>, <code>Ollama</code>, or <code>quantization</code>.</p>
      `;
      document.getElementById('search-reset-inline').addEventListener('click', () => clearSearch(false));
      return;
    }

    const renderGroup = (title, items, limit = 15) => {
      if (!items.length) return '';
      const slice = items.slice(0, limit);
      return `
        <div class="part-heading">${escapeHTML(title)} (${items.length})</div>
        ${slice.map((m) => `
          <button type="button" class="search-result-card" data-unit-accent="${m.accent}" data-sr-kind="${m.kind}" data-sr-unit="${m.unitId || m.unitNum}" data-sr-id="${m.topicId || m.id}">
            <span class="search-result-meta">${m.kind === 'note' ? `UNIT ${m.unitNum} NOTE` : (m.kind === 'mcq' ? `MCQ · UNIT ${m.unitNum}` : `SUBJECTIVE · UNIT ${m.unitNum}`)}${m.tag ? ` · ${escapeHTML(m.tag.toUpperCase())}` : ''}</span>
            <span class="search-result-title">${highlightMatch(m.title, terms)}</span>
            <span class="search-result-snippet">${highlightMatch(makeSnippet(m.fullText, terms[0]), terms)}</span>
          </button>
        `).join('')}
        ${items.length > limit ? `<p class="unit-subtitle" style="margin-bottom:10px">Showing first ${limit} of ${items.length} matches. Refine search to narrow down.</p>` : ''}
      `;
    };

    els.searchResults.innerHTML = `
      <div class="search-results-head">
        <h2>${total} match${total === 1 ? '' : 'es'} across Notes &amp; Exam Bank</h2>
        <button type="button" class="ctrl-btn" style="flex:0 0 auto" id="search-reset-inline">Close results</button>
      </div>
      ${renderGroup('Revision Notes', nMatches, 20)}
      ${renderGroup('MCQ Practice Bank', mMatches, 15)}
      ${renderGroup('Subjective Questions', sMatches, 10)}
    `;

    document.getElementById('search-reset-inline').addEventListener('click', () => clearSearch(false));
    els.searchResults.querySelectorAll('.search-result-card').forEach((card) => {
      card.addEventListener('click', () => {
        const { srKind, srUnit, srId } = card.dataset;
        clearSearch(false);
        if (srKind === 'note') {
          navigateTo(srUnit, srId);
        } else if (srKind === 'mcq') {
          state.mcqFilterUnit = 'all';
          state.mcqFilterStatus = 'all';
          navigateTo('exam-mcqs', `bank-${srId}`);
        } else {
          state.subjFilterUnit = 'all';
          state.subjFilterStatus = 'all';
          navigateTo('exam-subjective', `subj-${srId}`);
        }
      });
    });
  }

  function clearSearch(focusInput = false) {
    els.searchInput.value = '';
    runSearch('');
    if (focusInput) els.searchInput.focus();
  }

  /* ===================== NAVIGATION & ROUTING ===================== */
  const EXAM_VIEWS = new Set(['exam-overview', 'exam-mock', 'exam-mcqs', 'exam-subjective']);

  function modeForView(viewId) {
    return EXAM_VIEWS.has(viewId) ? 'exams' : 'notes';
  }

  function resolveView(id) {
    if (id === 'overview' || EXAM_VIEWS.has(id)) return id;
    if (UNITS.some((u) => u.id === id)) return id;
    return 'overview';
  }

  function hashForView(viewId, anchorId) {
    let base = `#${viewId}`;
    if (viewId === 'exam-overview') base = '#exam/overview';
    else if (viewId === 'exam-mock') base = '#exam/mock';
    else if (viewId === 'exam-mcqs') base = '#exam/mcqs';
    else if (viewId === 'exam-subjective') base = '#exam/subjective';
    return anchorId ? `${base}/${anchorId}` : base;
  }

  function navigateTo(viewId, anchorId = null, updateHash = true) {
    const resolved = resolveView(viewId);
    const nextMode = modeForView(resolved);
    const modeChanged = nextMode !== state.mode;

    if (state.activeView === 'exam-mock' && resolved !== 'exam-mock') {
      stopTimer();
    }

    state.mode = nextMode;
    state.activeView = resolved;

    if (state.searchQuery) {
      els.searchInput.value = '';
      state.searchQuery = '';
      els.searchWrap.classList.remove('has-value');
      els.searchClear.hidden = true;
      els.searchResults.hidden = true;
      els.searchResults.innerHTML = '';
      els.view.hidden = false;
    }

    if (modeChanged || !els.tabs.children.length) renderTabs();
    updateModeButtons();

    if (resolved === 'overview') renderOverview();
    else if (resolved === 'exam-overview') renderExamOverview();
    else if (resolved === 'exam-mock') renderMockPaper(false);
    else if (resolved === 'exam-mcqs') renderMcqBank(false);
    else if (resolved === 'exam-subjective') renderSubjectiveBank(false);
    else renderUnit(UNITS.find((u) => u.id === resolved));

    updateTabSelection();
    updateProgressUI();

    if (updateHash) {
      const h = hashForView(resolved, anchorId);
      if (window.location.hash !== h) history.pushState(null, '', h);
    }

    if (anchorId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          if (el.tagName === 'DETAILS') el.open = true;
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.remove('is-highlighted');
          void el.offsetWidth;
          el.classList.add('is-highlighted');
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function parseHash() {
    const raw = window.location.hash.replace(/^#/, '');
    if (!raw) return { view: 'overview', anchor: null };
    const parts = raw.split('/');
    if (parts[0] === 'exam') {
      const sub = parts[1] || 'overview';
      const mapped = `exam-${sub}`;
      return { view: EXAM_VIEWS.has(mapped) ? mapped : 'exam-overview', anchor: parts[2] || null };
    }
    return { view: resolveView(parts[0]), anchor: parts[1] || null };
  }

  /* ---------- Event Wiring ---------- */
  function initEvents() {
    els.modeNotes.addEventListener('click', () => {
      if (state.mode !== 'notes') navigateTo('overview');
    });
    els.modeExams.addEventListener('click', () => {
      if (state.mode !== 'exams') navigateTo('exam-overview');
    });

    document.querySelectorAll('.brand-link').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('overview');
      });
    });

    els.tabs.addEventListener('keydown', (e) => {
      const tabs = [...els.tabs.querySelectorAll('.unit-tab')];
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[nextIdx].focus();
      navigateTo(tabs[nextIdx].dataset.nav);
    });

    els.expandAll.addEventListener('click', () => {
      els.view.querySelectorAll('details').forEach((d) => { d.open = true; });
    });
    els.collapseAll.addEventListener('click', () => {
      els.view.querySelectorAll('details').forEach((d) => { d.open = false; });
    });

    els.printBtn.addEventListener('click', () => window.print());
    els.searchInput.addEventListener('input', (e) => runSearch(e.target.value));
    els.searchClear.addEventListener('click', () => clearSearch(true));

    document.addEventListener('keydown', (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        els.searchInput.focus();
        els.searchInput.select();
      } else if (e.key === 'Escape' && document.activeElement === els.searchInput) {
        clearSearch(false);
        els.searchInput.blur();
      }
    });

    window.addEventListener('popstate', () => {
      const { view, anchor } = parseHash();
      navigateTo(view, anchor, false);
    });
  }

  /* ---------- Init ---------- */
  initTheme();
  initEvents();
  const initial = parseHash();
  state.mode = modeForView(initial.view);
  renderTabs();
  navigateTo(initial.view, initial.anchor, false);
})();
