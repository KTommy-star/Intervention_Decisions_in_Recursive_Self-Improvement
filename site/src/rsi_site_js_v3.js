/* =========================================================================
   Intervention Decisions in RSI — site behaviour (English only, no deps)
   Matrix data are injected into DEMO by scripts/bind_site_data.py
   ========================================================================= */
(function () {
  'use strict';
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ------------------------------------------------------------------ */
  /* Matrix data (injected)                                             */
  /* ------------------------------------------------------------------ */
  const DEMO = {
    "columns": [],
    "reports": []
  };
  const COLUMNS = Array.isArray(DEMO.columns) ? DEMO.columns : [];
  const REPORTS = Array.isArray(DEMO.reports) ? DEMO.reports : [];

  const CODE_MEANING = {
    T: 'prescribed schedule (epoch boundary or fixed cadence)',
    C: 'constraint or mandatory operation (fixed width, required test, budget ceiling)',
    S: 'supplied rule selecting among alternatives (e.g., Thompson sampler, bandit, gate)',
    A: 'agent or learned policy exercising runtime discretion',
    E: 'rule authored or revised during search',
    H: 'human experimenter intervention',
    V: 'later invocation of an edited rule in a subsequent improvement step',
    X: 'task-level operation (inside the optimized project rather than the improver)'
  };

  /* ------------------------------------------------------------------ */
  /* Strings (dynamic UI)                                               */
  /* ------------------------------------------------------------------ */
  const FIG_EN = [
    { label: 'Figure 1 · Continue Route: From Self-Edits to Gated Expansion', cap: 'Selected milestones from self-edits to gated expansion. Earlier work edits weights, prompts, scaffolds, training data or logic; later work evolves archives and gates expansion. Each card gives the year of the version cited in this survey.' },
    { label: 'Figure 2 · Investigate Route: From Self-Feedback to Priced Evidence', cap: 'Selected milestones from self-feedback to priced evidence. Early work obtains observations through self-feedback, retrieval and tool calls; later work prices what diagnosis displaces and who can still respond.' },
    { label: 'Figure 3 · Redirect Route: From Co-Evolution to Memory and Environment Redesign', cap: 'Selected milestones from co-evolution to memory and environment redesign. Self-generated tasks and reusable skills give way to a self-evolving allocator, memory return, evolved training scenes and embodied coding agents.' },
    { label: 'Figure 4 · Operation-Level Decision Commitments', cap: 'Three commitments at an improvement checkpoint. Classify each expenditure by the opportunity it buys at the declared level.' },
    { label: 'Figure 5 · Recursive Dependence Routes', cap: 'Two routes from an edit to a later improvement decision: Promptbreeder passes on a mutation prompt; in Skill∞, a revised condition for keeping a tied candidate is subsequently invoked.' },
    { label: 'Figure 7 · SpecRSI Supervision and Complete-Search Outcome', cap: 'SpecRSI training supervision and complete-search outcome. Adding paired return differences raises held-out complete-search gain from 5.40 to 6.30 percentage points while training tokens rise from 237k to 284k.' },
    { label: 'Figure 8 · MedRSI Admission Threshold', cap: 'MedRSI tool admission threshold across one, three and five qualifying cohorts. Raising the requirement from one to three cohorts lifts round-30 balanced accuracy from 84.7 to 94.4% and cuts registrations from 39 to 18.' },
    { label: 'Figure 10 · FELIX-C3 Adoption Intervals', cap: 'FELIX-C3 evidence-based adoption against freezing and coin-flip adoption. Both round-32 solve-rate differences are positive, but their descriptive 95% intervals include zero.' },
    { label: 'Figure 13 · HGM Dispatch vs. Target Selection', cap: 'HGM separates dispatch from target selection. The proposed first-tie experiment varies one expenditure while preserving the target rules and the subsequent controller.' },
    { label: 'Figure 14 · EmbRSI Passes and Pooled Steps', cap: 'EmbRSI Precondition-and-Goal Repair deployment at budget b. Route C spends 5,498 more pooled steps than direct repair while losing one pass in 1,080 positions.' },
    { label: 'Figure 15 · EmbRSI Deployment Start', cap: 'Routes A, B and C share one enrollment boundary before purchase, so C − A measures net purchase return across all 1,080 assigned positions at three budgets.' },
    { label: 'Figure 16 · EmbRSI Paid Snapshot', cap: 'After payment the route is fixed and only proposer access varies, leaving 892 later positions in which displaced work can still occur.' },
    { label: 'Figure 17 · Full SIM vs. No SIM Paired Difference', cap: 'Published Full SIM versus No SIM comparison of whole procedures. Nine of ten independently evolved harness pairs favour Full SIM, with a mean paired gain of 2.36 held-out TB4 points.' },
    { label: 'Figure 18 · Full SIM Initialization vs. Costed Restoration', cap: 'Proposed Full SIM comparisons. Matched post-load time tests initialization; starting before loading captures recovery costs and failures.' },
    { label: 'Figure 19 · First-Use Timing', cap: 'First-use timing for one frozen version. The clock starts when the version clears eligibility and stops at the first improvement operation it governs; the two orders differ only in when the version is first activated.' },
    { label: 'Figure 20 · Evidence Base & Screening Funnel', cap: 'Original screening and coding counts. Citation roles refer to the core register before the contextual expansion; these overlapping counts cannot be added.' },
    { label: 'Figure 21 · Three Levels of Averaging', cap: 'The three levels of averaging in a checkpoint comparison: one fork from a saved state gives a paired difference; states sharing one history average δ; enrolled checkpoints average Δ.' },
    { label: 'Figure 22 · What a Checkpoint Comparison Must Clone', cap: 'What a checkpoint comparison must clone. The executor, improver, evaluator, archive, caches, controller version, visible history and remaining budget all enter both arms identically; only the policy under test differs.' },
    { label: 'Figure 23 · Counterfactual Checkpoint Contrast Design', cap: 'At one save, compare affordable actions (A) or activation now versus after one round (B). Retain lost activation opportunities. Estimate effects across saves using independent eligible histories.' }
  ];
  const TEASER_EN = { label: 'Overview Plate · Checkpoint Commitments', cap: 'At an improvement checkpoint, a recursively self-improving system allocates its next unit of budget to Continue, Investigate, or Redirect.' };
  const SENS_EN = {
    all: 'Six contrasts from three families (MedRSI, EmbRSI, CoEvo-RSI) directly inform four of the five narrow synthesis questions; costed pre-load recovery has zero direct families.',
    coevo: 'Excluding CoEvo-RSI eliminates the charged-vs.-uncharged training displacement (C1), frozen-judge population drift (H05), and cross-host schedule replay (H06) comparisons.',
    embrsi: 'Excluding EmbRSI preserves CoEvo-RSI training displacement but eliminates the pre-purchase vs. paid-snapshot disclosure fork (B1/B2) and low-budget missed task starts.',
    sim: 'Excluding Full SIM eliminates the 10-harness paired continuation-program gain (+2.36 TB4 points, I1); neither initialization alone nor costed pre-load recovery was identified even with SIM.',
    cheng: 'Excluding Cheng et al. (ProcStream-RSI) eliminates the within-family contrasts between fixed-output reassignment (SC1), single-step deployment (SC2), and 12-round live trajectory divergence (SC3).',
    note: 'Leave-one-family-out sensitivity analysis (§4.5, Table 7 & Appendix A.2)'
  };
  const S = {
    en: {
      lang: 'en',
      title: 'Intervention Decisions in Recursive Self-Improvement — A Critical Survey',
      desc: 'Should a recursively self-improving system generate another candidate, buy diagnostic evidence, or change direction? A critical survey of 19 primary reports, 33 outcome contrasts, 25 research families, and an interactive 19 × 7 operation-level authority matrix.',
      ogDesc: 'Should a recursively improving system generate another candidate, buy diagnostic evidence, or change direction? An operation-level audit of 19 reports, 122 coded authority cells, and 33 outcome contrasts.',
      copy: 'Copy', copied: 'Copied ✓', copyFail: 'Select & copy',
      searchPh: 'Search reports…', filterAll: 'All',
      empty: 'No reports match the current filter.', clear: 'Clear filters',
      statusAll: (shown, total, cells, q) => '<b>' + shown + '</b> / ' + total + ' reports · <b>' + cells + '</b> cells' + (q ? ' · “' + q + '”' : ''),
      statusCode: (m, code, shown, total, q) => '<b>' + m + '</b> × ' + code + ' highlighted · <b>' + shown + '</b> / ' + total + ' reports' + (q ? ' · “' + q + '”' : ''),
      drawerSub: (col, label, code) => col + ' column · ' + (label || ('code ' + code)),
      drawerMean: (code) => code + ' — ' + (CODE_MEANING[code] || ''),
      copyLink: 'Copy deep link', copiedLink: 'Link copied ✓', copyHint: 'Press ⌘C to copy',
      src: 'Open primary source ↗', closeDrawer: 'Close witness', closeLb: 'Close figure viewer', prevLb: 'Previous figure', nextLb: 'Next figure',
      sourceFor: (name) => 'Open primary source for ' + name,
      codeAria: (r, col, code, label) => r + ', ' + col + ', ' + code + ': ' + label,
      figLabel: (i) => FIG_EN[i] ? FIG_EN[i].label : '',
      figCap: (i) => FIG_EN[i] ? FIG_EN[i].cap : '',
      teaser: TEASER_EN,
      sens: SENS_EN,
      colName: (c) => c,
      banner: ''
    },
  };
  const t = () => S.en;

  /* ------------------------------------------------------------------ */
  /* Header, progress, active nav                                       */
  /* ------------------------------------------------------------------ */
  const head = $('#siteHead');
  const progress = $('#progress');
  const navLinks = $$('.nav a[data-nav], .mnav a[data-nav]');
  const sectionIds = ['decisions', 'stage', 'matrix', 'evidence', 'designs', 'open', 'catalog', 'cite'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  const mnavBar = $('.mnav');
  let activeNavId = '';

  // Light the chip of the section crossing a reading line in the upper half of
  // the viewport. This is scroll-driven rather than IntersectionObserver so a
  // fast momentum fling on a phone can never jump over a section boundary and
  // leave the previous chip lit.
  function syncNav() {
    if (!sections.length) return;
    const line = window.innerHeight * 0.42;
    let current = '';
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) current = sections[i].id;
    }
    const y = window.scrollY || window.pageYOffset || 0;
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }
    if (current === activeNavId) return;
    activeNavId = current;
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('data-nav') === current));
    // keep the active chip centred in the scrollable mobile nav bar
    if (!current || !mnavBar || getComputedStyle(mnavBar).display === 'none' || typeof mnavBar.scrollTo !== 'function') return;
    const chip = mnavBar.querySelector('a.active');
    if (!chip) return;
    const maxLeft = Math.max(0, mnavBar.scrollWidth - mnavBar.clientWidth);
    const target = Math.max(0, Math.min(maxLeft, chip.offsetLeft - (mnavBar.clientWidth - chip.offsetWidth) / 2));
    if (Math.abs(mnavBar.scrollLeft - target) > 8) {
      mnavBar.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function onScroll() {
    const y = window.scrollY || window.pageYOffset || 0;
    syncNav();
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progress) progress.style.width = Math.min(100, Math.max(0, (y / max) * 100)) + '%';
    if (head) head.classList.toggle('scrolled', y > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------ */
  /* Scroll reveal                                                      */
  /* ------------------------------------------------------------------ */
  const reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach((el) => revObs.observe(el));
  }

  /* ------------------------------------------------------------------ */
  /* Count-up numbers                                                   */
  /* ------------------------------------------------------------------ */
  const counters = $$('.count[data-to]');
  if (!reduceMotion && counters.length && 'IntersectionObserver' in window) {
    const animateCount = (el) => {
      const to = Number(el.dataset.to || 0);
      const dur = 1100;
      const start = performance.now();
      const step = (now) => {
        const tt = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - tt, 3);
        el.textContent = String(Math.round(to * eased));
        if (tt < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const countObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { animateCount(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => countObs.observe(el));
  }

  /* ------------------------------------------------------------------ */
  /* Hero plate: gentle pointer tilt                                    */
  /* ------------------------------------------------------------------ */
  const plate = $('#heroPlate');
  const hero = $('#top');
  if (plate && hero && !reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let raf = null;
    hero.addEventListener('pointermove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        plate.style.transform = `perspective(1100px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg) rotate(1.1deg)`;
      });
    });
    hero.addEventListener('pointerleave', () => { plate.style.transform = ''; });
  }

  /* ------------------------------------------------------------------ */
  /* Stage: lane tabs                                                   */
  /* ------------------------------------------------------------------ */
  const laneTabs = $$('.lane-tab');
  const lanePanels = $$('.stage-panel');
  function selectLane(lane, focusTab) {
    laneTabs.forEach((tab) => {
      const on = tab.dataset.lane === lane;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on && focusTab) tab.focus();
    });
    lanePanels.forEach((p) => {
      const on = p.dataset.panel === lane;
      if (on) { p.hidden = false; p.classList.add('in'); }
      else p.hidden = true;
    });
  }
  laneTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectLane(tab.dataset.lane));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % laneTabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + laneTabs.length) % laneTabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = laneTabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      selectLane(laneTabs[next].dataset.lane, true);
    });
  });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-goto-lane]');
    if (!btn) return;
    const lane = btn.dataset.gotoLane;
    selectLane(lane);
    const stage = document.getElementById('stage');
    if (stage) stage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });

  /* ------------------------------------------------------------------ */
  /* Authority matrix: render, filter, search                           */
  /* ------------------------------------------------------------------ */
  const cellIndex = {};
  const tbody = $('#mx-body');
  const mxState = { code: '', query: '' };
  const mxStatus = $('#mx-status');
  const mxRows = () => $$('#mx-body tr[data-report]');

  function renderMatrix() {
    if (!tbody) return;
    const cur = t();
    Object.keys(cellIndex).forEach((k) => { delete cellIndex[k]; });
    let html = '';
    REPORTS.forEach((r) => {
      const tds = COLUMNS.map((col) => {
        const entries = (r.cells && r.cells[col]) || [];
        if (!entries.length) return '<td><span class="dash">—</span></td>';
        return '<td>' + entries.map((e) => {
          const id = 'cell-' + r.key + '-' + col + '-' + e.code;
          cellIndex[id] = { report: r, col: col, entry: e };
          const label = (e.label || CODE_MEANING[e.code] || 'witness').replace(/\s+/g, ' ').trim();
          return '<button class="chip" type="button" data-code="' + esc(e.code) + '" data-cell="' + esc(id) + '" title="' + esc(r.name + ' · ' + cur.colName(col) + ' · ' + e.code) + '" aria-label="' + esc(cur.codeAria(r.name, col, e.code, label)) + '">' + esc(e.code) + '</button>';
        }).join('') + '</td>';
      }).join('');
      html += '<tr data-report="' + esc(r.key) + '" data-name="' + esc(String(r.name || '').toLowerCase()) + '"><th scope="row">' + esc(r.name) + '</th>' + tds + '</tr>';
    });
    html += '<tr id="mx-empty" class="hidden"><td colspan="' + (COLUMNS.length + 1) + '"><div class="mx-empty">' + esc(cur.empty) + ' <button type="button" class="link-quiet" id="mxClear" style="color:var(--text);margin-left:8px">' + esc(cur.clear) + '</button></div></td></tr>';
    tbody.innerHTML = html;
  }

  function applyMatrixFilter() {
    const rows = mxRows();
    const cur = t();
    const rawQuery = mxSearch ? mxSearch.value.trim() : '';
    let shown = 0, cells = 0, matched = 0;
    rows.forEach((row) => {
      const textOk = !mxState.query || row.dataset.name.indexOf(mxState.query) !== -1;
      let codeOk = true;
      if (mxState.code) codeOk = !!row.querySelector('.chip[data-code="' + mxState.code + '"]');
      const visible = textOk && codeOk;
      row.classList.toggle('hidden', !visible);
      if (visible) {
        shown++;
        cells += row.querySelectorAll('.chip').length;
        if (mxState.code) matched += row.querySelectorAll('.chip[data-code="' + mxState.code + '"]').length;
        row.querySelectorAll('.chip').forEach((chip) => {
          const match = !mxState.code || chip.dataset.code === mxState.code;
          chip.classList.toggle('dimmed', !match);
          chip.classList.toggle('active', !!mxState.code && chip.dataset.code === mxState.code);
        });
      }
    });
    const empty = $('#mx-empty');
    if (empty) empty.classList.toggle('hidden', shown > 0);
    if (mxStatus) {
      if (mxState.code) mxStatus.innerHTML = cur.statusCode(matched, esc(mxState.code), shown, rows.length, rawQuery ? esc(rawQuery) : '');
      else mxStatus.innerHTML = cur.statusAll(shown, rows.length, cells, rawQuery ? esc(rawQuery) : '');
    }
    if (mxReset) mxReset.hidden = !(mxState.code || mxState.query);
    if (mxClear) mxClear.hidden = !mxState.query;
  }
  function resetMatrix() {
    mxState.code = '';
    mxState.query = '';
    if (mxSearch) mxSearch.value = '';
    $$('.fchip').forEach((c) => c.setAttribute('aria-pressed', (c.dataset.code || '') === '' ? 'true' : 'false'));
    applyMatrixFilter();
  }
  $$('.fchip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const code = chip.dataset.code || '';
      mxState.code = (code && mxState.code === code) ? '' : code;
      $$('.fchip').forEach((c) => c.setAttribute('aria-pressed', (c.dataset.code || '') === mxState.code ? 'true' : 'false'));
      applyMatrixFilter();
    });
  });
  const mxSearch = $('#mx-search');
  const mxClear = $('#mx-search-clear');
  const mxReset = $('#mx-reset');
  if (mxSearch) {
    mxSearch.addEventListener('input', () => {
      mxState.query = mxSearch.value.trim().toLowerCase();
      applyMatrixFilter();
    });
  }
  if (mxClear) {
    mxClear.addEventListener('click', () => {
      mxState.query = '';
      if (mxSearch) { mxSearch.value = ''; mxSearch.focus(); }
      applyMatrixFilter();
    });
  }
  if (mxReset) mxReset.addEventListener('click', resetMatrix);
  if (tbody) {
    tbody.addEventListener('click', (e) => {
      const clearBtn = e.target.closest('#mxClear');
      if (clearBtn) {
        resetMatrix();
        if (mxSearch) mxSearch.focus();
        return;
      }
      const chip = e.target.closest('.chip[data-cell]');
      if (chip) openDrawer(chip.dataset.cell, chip);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Drawer: witness passage                                            */
  /* ------------------------------------------------------------------ */
  const drawer = $('#drawer');
  const veil = $('#drawerVeil');
  const drClose = $('#drClose');
  const drawerEls = {
    code: $('#drCode'), title: $('#drawerTitle'), sub: $('#drSub'), quote: $('#drQuote'),
    loc: $('#drLoc'), mech: $('#drMech'), mean: $('#drMean'), src: $('#drSrc'), copy: $('#drCopy')
  };
  let drawerOpen = false;
  let drawerCellId = null;
  let lastFocus = null;
  function setDrawerOpen(open) {
    if (!drawer || !veil) return;
    drawerOpen = open;
    drawer.classList.toggle('open', open);
    veil.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    veil.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) drClose.focus();
    else {
      $$('.chip.active').forEach((c) => c.classList.remove('active'));
      if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
    }
  }
  function fillDrawer(id) {
    const rec = cellIndex[id];
    if (!rec || !drawer) return;
    const cur = t();
    const e = rec.entry || {};
    drawerCellId = id;
    drawerEls.code.textContent = rec.report.key + ' · ' + rec.col + ' · ' + e.code;
    drawerEls.title.textContent = rec.report.name;
    drawerEls.sub.textContent = cur.drawerSub(rec.col, e.label, e.code);
    drawerEls.quote.textContent = e.desc || '';
    drawerEls.loc.textContent = e.locator || '—';
    drawerEls.mech.textContent = e.mech || '—';
    drawerEls.mean.textContent = cur.drawerMean(e.code);
    drawerEls.src.textContent = cur.src;
    drawerEls.copy.textContent = cur.copyLink;
    drClose.setAttribute('aria-label', cur.closeDrawer);
    if (e.url) { drawerEls.src.href = e.url; drawerEls.src.style.display = ''; }
    else { drawerEls.src.style.display = 'none'; drawerEls.src.removeAttribute('href'); }
  }
  function openDrawer(id, trigger) {
    const rec = cellIndex[id];
    if (!rec || !drawer) return;
    if (!drawerOpen) lastFocus = trigger || document.activeElement;
    $$('.chip.active').forEach((c) => c.classList.remove('active'));
    $$('.chip[data-cell="' + id + '"]').forEach((c) => c.classList.add('active'));
    fillDrawer(id);
    try { history.replaceState(null, '', '#' + id); } catch (err) { try { location.hash = id; } catch (e2) {} }
    setDrawerOpen(true);
  }
  function closeDrawer() {
    if (!drawerOpen) return;
    setDrawerOpen(false);
    try { history.replaceState(null, '', location.pathname + location.search); } catch (err) { /* file:// preview */ }
  }
  if (drClose) drClose.addEventListener('click', closeDrawer);
  if (veil) veil.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerOpen) closeDrawer();
    if (e.key === 'Tab' && drawerOpen && drawer) {
      const f = $$('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])', drawer).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  if (drawerEls.copy) {
    drawerEls.copy.addEventListener('click', async () => {
      const cur = t();
      try {
        await navigator.clipboard.writeText(location.href);
        drawerEls.copy.textContent = cur.copiedLink;
      } catch (err) {
        drawerEls.copy.textContent = cur.copyHint;
      }
      setTimeout(() => { drawerEls.copy.textContent = t().copyLink; }, 1600);
    });
  }
  function openCellFromHash() {
    const m = location.hash.match(/^#cell-(.+)-(round|branch|operation|buy|content|adopt|rule)-([A-Z])$/);
    if (!m) return;
    const id = 'cell-' + m[1] + '-' + m[2] + '-' + m[3];
    if (!cellIndex[id]) return;
    const matrix = document.getElementById('matrix');
    if (matrix) matrix.scrollIntoView({ behavior: 'auto', block: 'start' });
    const chip = $('.chip[data-cell="' + id + '"]');
    openDrawer(id, chip);
  }

  /* ------------------------------------------------------------------ */
  /* Catalog: report list + locate in matrix                            */
  /* ------------------------------------------------------------------ */
  const catList = $('#cat-list');
  function renderCatalog() {
    if (!catList) return;
    const cur = t();
    catList.innerHTML = REPORTS.map((r, i) => {
      const chips = [];
      COLUMNS.forEach((col) => {
        const entries = (r.cells && r.cells[col]) || [];
        const codes = Array.from(new Set(entries.map((e) => e.code)));
        codes.forEach((code) => chips.push('<span class="mini" data-code="' + esc(code) + '"><b>' + esc(cur.colName(col)) + '</b>' + esc(code) + '</span>'));
      });
      let url = '';
      outer: for (const col of COLUMNS) {
        const entries = (r.cells && r.cells[col]) || [];
        for (const e of entries) { if (e.url) { url = e.url; break outer; } }
      }
      return '<div class="cat-item">' +
        '<button class="cat-pick" type="button" data-find="' + esc(r.name) + '">' +
        '<span class="ci">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="cmain"><span class="cn">' + esc(r.name) + '</span><span class="cc">' + chips.join('') + '</span></span>' +
        '</button>' +
        (url ? '<a class="arr" href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="' + esc(cur.sourceFor(r.name)) + '">↗</a>' : '') +
        '</div>';
    }).join('');
  }
  function findInMatrix(name) {
    const matrix = document.getElementById('matrix');
    if (!matrix) return;
    mxState.code = '';
    mxState.query = String(name || '').toLowerCase();
    if (mxSearch) mxSearch.value = name || '';
    $$('.fchip').forEach((c) => c.setAttribute('aria-pressed', (c.dataset.code || '') === '' ? 'true' : 'false'));
    applyMatrixFilter();
    matrix.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    const row = $('#mx-body tr[data-name="' + String(name || '').toLowerCase().replace(/"/g, '\\"') + '"]');
    if (row) {
      row.classList.add('flash');
      setTimeout(() => row.classList.remove('flash'), 1800);
      const firstChip = row.querySelector('.chip');
      if (firstChip) setTimeout(() => firstChip.focus({ preventScroll: true }), reduceMotion ? 0 : 520);
    }
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-find]');
    if (el) findInMatrix(el.dataset.find);
  });

  /* ------------------------------------------------------------------ */
  /* Single-family sensitivity widget                                   */
  /* ------------------------------------------------------------------ */
  let currentFam = 'all';
  const sensOut = $('#sens-out');
  const sensWrap = $('#sens .sens-btns');
  function renderSens() {
    if (!sensOut) return;
    const cur = t();
    const text = (cur.sens[currentFam] || cur.sens.all);
    sensOut.innerHTML = esc(text) + '<small>' + esc(cur.sens.note) + '</small>';
  }
  if (sensWrap) {
    sensWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.sens-btn');
      if (!btn) return;
      currentFam = btn.dataset.fam || 'all';
      sensWrap.querySelectorAll('.sens-btn').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      if (!sensOut) return;
      if (reduceMotion) { renderSens(); return; }
      sensOut.classList.add('swap');
      setTimeout(() => { renderSens(); sensOut.classList.remove('swap'); }, 190);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Copy buttons                                                       */
  /* ------------------------------------------------------------------ */
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const target = $(btn.dataset.copy);
    if (!target) return;
    const text = (target.innerText || target.textContent || '').trim();
    const cur = t();
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = cur.copied;
    } catch (err) {
      btn.textContent = cur.copyFail;
    }
    setTimeout(() => { btn.textContent = t().copy; }, 1600);
  });

  /* ------------------------------------------------------------------ */
  /* Lightbox                                                           */
  /* ------------------------------------------------------------------ */
  // The lightbox reuses the already-loaded <img> sources (works with inlined data URIs,
  // relative files, or any base URL the preview environment may choose).
  const FIG_SRC = $$('.plates .plate-btn img').map((img) => img.src);
  const TEASER_SRC = (($('#heroPlate img') || {}).src) || '';
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbLabel = $('#lbLabel');
  const lbCap = $('#lbCap');
  const lbCount = $('#lbCount');
  const lbPrev = $('#lbPrev');
  const lbNext = $('#lbNext');
  const lbClose = $('#lbClose');
  let lbIsTeaser = false, lbIdx = 0, lbOpen = false, lbLastFocus = null;
  function paintLightbox() {
    const cur = t();
    if (lbIsTeaser) {
      lbImg.src = TEASER_SRC;
      lbImg.alt = cur.teaser.cap;
      lbLabel.textContent = cur.teaser.label;
      lbCap.textContent = cur.teaser.cap;
      lbCount.textContent = '';
      lbPrev.style.display = 'none';
      lbNext.style.display = 'none';
      return;
    }
    lbImg.src = FIG_SRC[lbIdx];
    lbImg.alt = cur.figLabel(lbIdx) + ' — ' + cur.figCap(lbIdx);
    lbLabel.textContent = cur.figLabel(lbIdx);
    lbCap.textContent = cur.figCap(lbIdx);
    lbCount.textContent = (lbIdx + 1) + ' / ' + FIG_SRC.length;
    lbPrev.style.display = '';
    lbNext.style.display = '';
  }
  function openLightbox(mode, idx, trigger) {
    if (!lb) return;
    lbIsTeaser = (mode === 'teaser');
    lbIdx = idx || 0;
    lbLastFocus = trigger || document.activeElement;
    paintLightbox();
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbOpen = true;
    lbClose.focus();
  }
  function closeLightbox() {
    if (!lb || !lbOpen) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbOpen = false;
    if (lbLastFocus && document.body.contains(lbLastFocus)) lbLastFocus.focus();
  }
  function stepLightbox(delta) {
    if (!lbOpen || lbIsTeaser) return;
    lbIdx = (lbIdx + delta + FIG_SRC.length) % FIG_SRC.length;
    paintLightbox();
  }
  document.addEventListener('click', (e) => {
    // keep native open-in-new-tab for modifier clicks; otherwise open the in-page zoom
    const plain = !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
    const figBtn = e.target.closest('[data-fig]');
    if (figBtn) {
      if (plain) { e.preventDefault(); openLightbox('figs', Number(figBtn.dataset.fig) || 0, figBtn); }
      return;
    }
    const teaserBtn = e.target.closest('[data-open-teaser]');
    if (teaserBtn && plain) { e.preventDefault(); openLightbox('teaser', 0, teaserBtn); }
  });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lbOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
  });

  /* ------------------------------------------------------------------ */
  /* UI strings (single language: English)                               */
  /* ------------------------------------------------------------------ */
  function syncUi() {
    const cur = t();
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', cur.ogDesc);
    if (mxSearch) mxSearch.placeholder = cur.searchPh;
    lbClose.setAttribute('aria-label', cur.closeLb);
    lbPrev.setAttribute('aria-label', cur.prevLb);
    lbNext.setAttribute('aria-label', cur.nextLb);
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                               */
  /* ------------------------------------------------------------------ */
  syncUi();
  renderMatrix();
  applyMatrixFilter();
  renderCatalog();
  renderSens();
  // make the "Evidence data (JSON)" links work even when the page is opened as a lone file
  try {
    if (window.Blob && window.URL && URL.createObjectURL) {
      const blobUrl = URL.createObjectURL(new Blob([JSON.stringify(DEMO, null, 1)], { type: 'application/json' }));
      $$('a[href="data/authority-matrix.json"]').forEach((a) => { a.href = blobUrl; a.setAttribute('download', 'authority-matrix.json'); });
    }
  } catch (e) { /* keep the relative link */ }
  if (location.hash) setTimeout(openCellFromHash, 60);
  window.addEventListener('hashchange', openCellFromHash);
})();
