(function () {
  'use strict';

  var MODULES = window.COURSE_MODULES || [];
  var LESSONS = [];
  var BY_ID = {};

  MODULES.forEach(function (m, mi) {
    m.index = mi;
    m.lessons.forEach(function (l, li) {
      l.module = m;
      l.moduleId = m.id;
      l.li = li;
      l.order = LESSONS.length;
      l.steps = (l.sections || []).map(function (s) { return Object.assign({ type: 'read' }, s); });
      if (l.demo) l.steps.push({ type: 'demo', t: 'آزمایشگاه تعاملی', demo: l.demo, h: l.demoNote || 'با ابزار زیر کار کن و رفتار را زنده ببین.' });
      if (window.PRACTICES && window.PRACTICES[l.id]) l.steps.push({ type: 'practice', t: 'تمرین کدنویسی', practice: window.PRACTICES[l.id] });
      if (l.quiz) l.steps.push({ type: 'quiz', t: 'خودت را بسنج', quiz: l.quiz });
      BY_ID[l.id] = l;
      LESSONS.push(l);
    });
  });

  var TOTAL = LESSONS.length;
  var DEMO_COUNT = new Set(LESSONS.filter(function (l) { return l.demo; }).map(function (l) { return l.demo; })).size;
  var EX_COUNT = LESSONS.filter(function (l) { return window.PRACTICES && window.PRACTICES[l.id]; }).length;
  var LEVELS = { junior: 'مبتدی', mid: 'متوسط', senior: 'پیشرفته' };
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  var fa = function (n) { try { return Number(n).toLocaleString('fa-IR'); } catch (e) { return String(n); } };
  var pct = function (n) { return Math.round(n) + '٪'; };
  var enDigits = function (s) { return String(s).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- interview + algorithm banks (lazy) ----------
     These two banks are ~900KB of data, so they are NOT loaded with the
     first paint. They load on first entry to their view (or first search)
     and are cached for the rest of the session. The totals below are only
     for counters shown before the bank loads; once loaded, the real
     lengths take over. Keep them in sync when adding content. */
  var IV_CATS = [], IV_ALL = [], IV_BY_ID = {};
  var ALGO_CATS = [], ALGO_ALL = [], ALGO_BY_SLUG = {};
  var IV_TOTAL = 217, IV_CATS_TOTAL = 16, ALGO_TOTAL = 66, ALGO_CATS_TOTAL = 11;
  var ivTotal = function () { return IV_ALL.length || IV_TOTAL; };
  var ivCatsTotal = function () { return IV_CATS.length || IV_CATS_TOTAL; };
  var algoTotal = function () { return ALGO_ALL.length || ALGO_TOTAL; };
  var algoCatsTotal = function () { return ALGO_CATS.length || ALGO_CATS_TOTAL; };

  function buildInterview() {
    IV_CATS = window.INTERVIEW_CATS || [];
    IV_ALL = []; IV_BY_ID = {};
    IV_CATS.forEach(function (c) {
      c.items.forEach(function (it) {
        /* id is frozen in the data file. The positional fallback only
           covers a newly added question that has no id yet; give it one
           before shipping, or its reviewed-mark will move when the bank
           is reordered. */
        if (!it.id) it.id = c.id + '-' + (IV_ALL.length + 1);
        it.cat = c;
        it.catId = c.id;
        it.order = IV_ALL.length;
        it.plain = (it.q + ' ' + (it.a || '') + ' ' + (it.tags || []).join(' ')).replace(/<[^>]*>/g, ' ').toLowerCase();
        IV_BY_ID[it.id] = it;
        IV_ALL.push(it);
      });
    });
  }
  function buildAlgos() {
    ALGO_CATS = window.ALGO_CATS || [];
    ALGO_ALL = []; ALGO_BY_SLUG = {};
    ALGO_CATS.forEach(function (c) {
      c.items.forEach(function (it) {
        it.cat = c;
        it.catId = c.id;
        it.order = ALGO_ALL.length;
        it.plain = (it.title + ' ' + (it.en || '') + ' ' + (it.short || '') + ' ' + (it.problem || '') + ' ' + (it.idea || '') + ' ' + (it.tags || []).join(' ') + ' ' + (it.aliases || []).join(' ') + ' ' + (it.pseudo || '') + ' ' + (it.js || '')).replace(/<[^>]*>/g, ' ').toLowerCase();
        it.plainN = it.plain.replace(/\u200c/g, '');
        ALGO_BY_SLUG[it.slug] = it;
        ALGO_ALL.push(it);
      });
    });
  }

  var BANK_FILES = {
    interview: ['interview-guide', 'interview-01', 'interview-02', 'interview-03', 'interview-04', 'interview-05', 'interview-06', 'interview-07'],
    algorithms: ['algorithms-guide', 'algorithms-01', 'algorithms-02', 'algorithms-03', 'algorithms-04', 'algorithms-05']
  };
  var bankPromises = {};
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var el = document.createElement('script');
      el.src = src;
      el.onload = resolve;
      el.onerror = function () { reject(new Error(src)); };
      document.head.appendChild(el);
    });
  }
  function loadBank(kind) {
    if (kind === 'interview' && IV_ALL.length) return Promise.resolve();
    if (kind === 'algorithms' && ALGO_ALL.length) return Promise.resolve();
    if (!bankPromises[kind]) {
      bankPromises[kind] = BANK_FILES[kind].reduce(function (chain, name) {
        return chain.then(function () { return loadScript('js/data/' + name + '.js?v=18'); });
      }, Promise.resolve()).then(function () {
        if (kind === 'interview') buildInterview(); else buildAlgos();
        indexBankInSearch(kind);
        renderSideIv(); renderSideAlgo();
      }).catch(function (err) {
        delete bankPromises[kind]; /* allow retry */
        throw err;
      });
    }
    return bankPromises[kind];
  }
  /* Show a loading state, load the bank, then run the real render.
     If the user navigated away meanwhile, do not yank them back. */
  function withBank(kind, render) {
    var doneLoading = function () { render(); };
    if ((kind === 'interview' && IV_ALL.length) || (kind === 'algorithms' && ALGO_ALL.length)) { render(); return; }
    var hashAtStart = location.hash;
    unmountDemo();
    main.innerHTML = '<section class="bank-loading"><p>در حال بارگذاری…</p></section>';
    loadBank(kind).then(function () {
      if (location.hash === hashAtStart) doneLoading();
    }).catch(function () {
      if (location.hash !== hashAtStart) return;
      main.innerHTML = '<section class="bank-loading"><p>بارگذاری انجام نشد. اتصال یا فایل‌ها را بررسی کن.</p>' +
        '<button class="btn primary" id="bankRetry" type="button">تلاش دوباره</button></section>';
      var b = $('#bankRetry');
      if (b) b.addEventListener('click', function () { withBank(kind, render); });
    });
  }

  /* ---------- storage ---------- */
  function loadDone() {
    try { var a = JSON.parse(localStorage.getItem('fv:done') || '[]'); return new Set(Array.isArray(a) ? a : []); }
    catch (e) { return new Set(); }
  }
  function saveDone() {
    try { localStorage.setItem('fv:done', JSON.stringify(Array.from(done))); } catch (e) {}
  }
  var done = loadDone();
  var openMods = new Set();
  var seen = {};          // lessonId -> Set(step indexes)
  var state = { view: 'home', lessonId: null, step: 0 };
  var cleanupDemo = null;

  /* ---------- interview storage ---------- */
  function loadIvDone() {
    try { var o = JSON.parse(localStorage.getItem('fv:iv') || '{}'); return o && typeof o === 'object' ? o : {}; }
    catch (e) { return {}; }
  }
  function saveIvDone() { try { localStorage.setItem('fv:iv', JSON.stringify(ivDone)); } catch (e) {} }
  var ivDone = loadIvDone();
  var ivState = { cat: 'all', query: '', todo: false, open: {} };
  var pendingIvOpen = null;

  /* ---------- algorithms storage ---------- */
  function loadAlgoDone() {
    try { var o = JSON.parse(localStorage.getItem('fv:algo') || '{}'); return o && typeof o === 'object' ? o : {}; }
    catch (e) { return {}; }
  }
  function saveAlgoDone() { try { localStorage.setItem('fv:algo', JSON.stringify(algoDone)); } catch (e) {} }
  var algoDone = loadAlgoDone();
  var algoState = { cat: 'all', query: '', todo: false };

  /* ---------- shell ---------- */
  var app = document.getElementById('app');
  app.className = 'app';
  app.innerHTML =
    '<header class="top">' +
      '<button class="icon-btn menu-btn" id="menuBtn" aria-label="فهرست درس‌ها">☰</button>' +
      '<a class="brand" href="#/">' +
        '<span class="brand-mark">&lt;/&gt;</span>' +
        '<span class="brand-text"><b>Frontend Visualized</b><small>از جونیور تا مهندس نرم‌افزار</small></span>' +
      '</a>' +
      '<button class="search-trigger" id="searchOpen" aria-label="جستجو">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>' +
        '<span class="stext">جستجوی درس، موضوع، مفهوم…</span><kbd>Ctrl K</kbd>' +
      '</button>' +
      '<div class="top-actions">' +
        '<button class="icon-btn" id="themeBtn" title="تغییر تم" aria-label="تغییر تم">🌙</button>' +
        '<a class="prog-pill" href="#/" id="progPill" title="پیشرفت کلی"><span class="bar"><i></i></span><span class="pct">۰٪</span></a>' +
      '</div>' +
    '</header>' +
    '<aside class="sidebar" id="sidebar">' +
      '<div class="side-head" id="sideHead"></div>' +
      '<div id="sideIv"></div>' +
      '<div id="sideAlgo"></div>' +
      '<p class="side-label">فصل‌های دوره</p>' +
      '<nav id="sideNav"></nav>' +
      '<div class="side-foot">' + fa(MODULES.length) + ' فصل، ' + fa(TOTAL) + ' درس، ' + fa(DEMO_COUNT) + ' آزمایشگاه تعاملی، ' + fa(EX_COUNT) + ' تمرین کدنویسی، ' + fa(ivTotal()) + ' سؤال مصاحبه و ' + fa(algoTotal()) + ' الگوریتم با شبه‌کد.<br>پیشرفت تو در همین مرورگر ذخیره می‌شود.</div>' +
    '</aside>' +
    '<div class="scrim" id="scrim"></div>' +
    '<main class="main" id="main"></main>';

  var header = $('.top');
  var sidebar = $('#sidebar');
  var sideNav = $('#sideNav');
  var sideHead = $('#sideHead');
  var main = $('#main');
  var progPill = $('#progPill');
  var themeBtn = $('#themeBtn');
  var sideIv = $('#sideIv');
  var sideAlgo = $('#sideAlgo');

  /* toast */
  var toastEl = document.createElement('div');
  toastEl.className = 'toast';
  document.body.appendChild(toastEl);
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  /* ---------- progress ui ---------- */
  function moduleDone(m) { return m.lessons.filter(function (l) { return done.has(l.id); }).length; }
  function ivMasteredCount() {
    var n = 0;
    for (var k in ivDone) if (ivDone[k] && (!IV_ALL.length || IV_BY_ID[k])) n++;
    return n;
  }
  function renderSideIv() {
    if (!sideIv) return;
    var c = ivMasteredCount();
    sideIv.innerHTML = '<a class="side-iv' + (state.view === 'interview' ? ' active' : '') + '" href="#/interview">' +
      '<span class="si-ico">🎯</span>' +
      '<span class="si-body"><b>بانک سؤالات مصاحبه</b><small>' + fa(ivTotal()) + ' سؤال و پاسخ · ' + fa(c) + ' مرورشده</small></span>' +
      '<span class="si-go">←</span></a>';
  }

  function algoMasteredCount() {
    var n = 0;
    for (var k in algoDone) if (algoDone[k] && (!ALGO_ALL.length || ALGO_BY_SLUG[k])) n++;
    return n;
  }
  function renderSideAlgo() {
    if (!sideAlgo) return;
    var c = algoMasteredCount();
    sideAlgo.innerHTML = '<a class="side-iv side-algo' + ((state.view === 'algos' || state.view === 'algo') ? ' active' : '') + '" href="#/algorithms">' +
      '<span class="si-ico">🧠</span>' +
      '<span class="si-body"><b>الگوریتم‌های مصاحبه</b><small>' + fa(algoTotal()) + ' الگوریتم + شبه‌کد · ' + fa(c) + ' مرورشده</small></span>' +
      '<span class="si-go">←</span></a>';
  }

  function renderProgress() {
    var p = TOTAL ? (done.size / TOTAL) * 100 : 0;
    $('.bar i', progPill).style.width = p + '%';
    $('.pct', progPill).textContent = pct(p).replace('٪', '٪');
    var next = LESSONS.find(function (l) { return !done.has(l.id); });
    sideHead.innerHTML =
      '<div class="sh-top"><b>پیشرفت تو</b><span dir="ltr">' + fa(done.size) + ' / ' + fa(TOTAL) + '</span></div>' +
      '<div class="sh-bar"><i style="width:' + p + '%"></i></div>' +
      '<small>' + (done.size === TOTAL && TOTAL ? 'همه درس‌ها را خواندی. حالا بساز و تمرین کن! 🎉' : (done.size ? 'درس بعدی: ' + (next ? next.title : '—') : 'از اولین درس شروع کن و قدم‌به‌قدم جلو برو.')) + '</small>';
  }

  function renderSidebar() {
    var html = '';
    MODULES.forEach(function (m) {
      var d = moduleDone(m);
      var open = openMods.has(m.id);
      html += '<div class="mod' + (open ? ' open' : '') + '" data-mod="' + m.id + '">' +
        '<button class="mod-head" data-toggle="' + m.id + '" title="' + m.title + '">' +
          '<span class="mnum">' + m.num + '</span>' +
          '<span class="mtitle">' + m.title + '</span>' +
          '<span class="mcount">' + fa(d) + '/' + fa(m.lessons.length) + '</span>' +
          '<span class="chev">◀</span>' +
        '</button>' +
        '<ul class="mod-lessons">';
      m.lessons.forEach(function (l) {
        var isDone = done.has(l.id);
        var active = state.view === 'lesson' && state.lessonId === l.id;
        html += '<li><a href="#/lesson/' + l.id + '" class="' + (isDone ? 'done ' : '') + (active ? 'active' : '') + '">' +
          '<span class="dot">' + (isDone ? '✓' : fa(l.li + 1)) + '</span><span>' + l.title + '</span></a></li>';
      });
      html += '</ul></div>';
    });
    sideNav.innerHTML = html;
    var a = sideNav.querySelector('a.active');
    if (a && a.scrollIntoView) { try { a.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
    renderSideIv();
    renderSideAlgo();
    renderProgress();
    syncThemeBtn();
  }

  sideNav.addEventListener('click', function (e) {
    var t = e.target.closest('[data-toggle]');
    if (t) {
      var id = t.getAttribute('data-toggle');
      if (openMods.has(id)) openMods.delete(id); else openMods.add(id);
      var box = t.parentElement;
      box.classList.toggle('open');
      return;
    }
    e.stopPropagation();
  });
  sidebar.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeSidebar();
  });

  function openSidebar() { app.classList.add('side-open'); }
  function closeSidebar() { app.classList.remove('side-open'); }
  $('#menuBtn').addEventListener('click', function () { app.classList.toggle('side-open'); });
  $('#scrim').addEventListener('click', closeSidebar);

  /* ---------- theme ---------- */
  function syncThemeBtn() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? '☀️' : '🌙';
  }
  themeBtn.addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme');
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('fv:theme', next); } catch (e) {}
    syncThemeBtn();
  });

  /* ---------- demo lifecycle ---------- */
  function unmountDemo() {
    if (typeof cleanupDemo === 'function') { try { cleanupDemo(); } catch (e) {} }
    cleanupDemo = null;
  }

  /* ---------- آزمایشگاه عمیق (Frontend Explorer) ---------- */
  var EXPLORER_TITLES = window.EXPLORER_TITLES || [];
  var EXPLORER_MAP = window.EXPLORER_MAP || {};
  function explorerSummary() {
    try {
      var s = JSON.parse(localStorage.getItem('fx-explorer:v1:summary') || 'null');
      if (s && typeof s.mastered === 'number' && typeof s.total === 'number') return s;
    } catch (e) {}
    return null;
  }
  function deepLabHTML(lessonId) {
    var nums = EXPLORER_MAP[lessonId];
    if (!nums || !nums.length) return '';
    var chips = nums.map(function (n) {
      return '<a class="deep-chip" href="explorer.html?lesson=' + n + '">' +
        '<span class="dc-num">' + fa(n) + '</span><span class="dc-title">' + (EXPLORER_TITLES[n - 1] || '') + '</span><span class="dc-go">باز کن ←</span></a>';
    }).join('');
    return '<section class="deep-lab"><div class="deep-lab-head"><span class="dl-ico">🔬</span>' +
      '<div><b>آزمایشگاه عمیق</b><p>همین موضوع را قدم‌به‌قدم و تصویری ببین؛ با حدس، آزمون و چک‌لیست تسلط.</p></div></div>' +
      '<div class="deep-chips">' + chips + '</div></section>';
  }

  /* ================= HOME ================= */
  function renderHome() {
    unmountDemo();
    state.view = 'home';
    state.lessonId = null;
    document.title = 'Frontend Visualized — از جونیور فرانت‌اند تا مهندس نرم‌افزار ارشد';

    var nextLesson = LESSONS.find(function (l) { return !done.has(l.id); }) || LESSONS[0];
    var started = done.size > 0;
    var totalMins = 0;
    LESSONS.forEach(function (l) { totalMins += parseInt(enDigits(l.mins).replace(/[^0-9]/g, ''), 10) || 0; });

    var savedExams = loadExams();
    var html = '<section class="home">' +
      '<div class="hero">' +
        '<span class="hero-badge">🚀 نقشه راه ۰ تا ۱۰۰ · به‌روز و کاربردی</span>' +
        '<h1>از <em>جونیور فرانت‌اند</em><br>تا مهندس نرم‌افزار ارشد</h1>' +
        '<p class="hero-sub">یک مسیر کامل، مرحله‌به‌مرحله و تصویری: از این‌که مرورگر چطور کار می‌کند تا طراحی سیستم‌های مقیاس‌پذیر. هر درس شامل توضیح ساده، مثال کد، نکته‌های حرفه‌ای، آزمایشگاه تعاملی، تمرین کدنویسی و آزمون است. یک بانک کامل «سؤالات مصاحبه» با پاسخ هم برای مرور قبل از مصاحبه داری.</p>' +
        '<div class="hero-cta">' +
          '<a class="btn primary" href="#/lesson/' + nextLesson.id + '">' + (started ? 'ادامه مسیر: ' + nextLesson.title : 'شروع مسیر از اولین درس') + ' ←</a>' +
          '<button class="btn ghost" id="toRoadmap">دیدن نقشه راه کامل</button>' +
        '</div>' +
        '<div class="hero-stats">' +
          '<div class="stat"><b>' + fa(MODULES.length) + '</b><span>فصل دسته‌بندی‌شده</span></div>' +
          '<div class="stat"><b>' + fa(TOTAL) + '</b><span>درس عمیق</span></div>' +
          '<div class="stat"><b>' + fa(window.DEMOS ? Object.keys(window.DEMOS).length : 0) + '</b><span>آزمایشگاه تعاملی</span></div>' +
          '<div class="stat"><b>' + fa(Math.round(totalMins / 60)) + '</b><span>ساعت یادگیری</span></div>' +
          '<div class="stat"><b>' + fa(ivTotal()) + '</b><span>سؤال مصاحبه</span></div>' +
          '<div class="stat"><b>' + fa(algoTotal()) + '</b><span>الگوریتم + شبه‌کد</span></div>' +
        '</div>' +
      '</div>' +

      '<div class="iv-banner rnzone-banner">' +
        '<div class="fe-ico">📡</div>' +
        '<div class="fe-body"><b>RNZONE</b><p>این پروژه بخشی از RNZONE است؛ جایی برای خبرهای مرتبط فرانت‌اند و هوش مصنوعی، لاگ ساخت و تست‌های واقعی. همه لینک‌ها یکجا در هاب RNZONE است.</p></div>' +
        '<a class="btn primary" href="https://rnzone.loc.cc/" target="_blank" rel="noopener">رفتن به RNZONE ←</a>' +
      '</div>' +
      '<div class="howto">' +
        '<div class="how-card"><div class="hc-ico">📖</div><h4>۱. بخوان و بفهم</h4><p>هر درس را مرحله‌به‌مرحله جلو ببر. مفاهیم با زبان ساده و مثال‌های واقعی توضیح داده شده‌اند.</p></div>' +
        '<div class="how-card"><div class="hc-ico">🧪</div><h4>۲. زنده امتحان کن</h4><p>در آزمایشگاه‌های تعاملی پارامترها را تغییر بده و نتیجه را همان لحظه ببین؛ یادگیری عمیق‌تر می‌شود.</p></div>' +
        '<div class="how-card"><div class="hc-ico">✍️</div><h4>۳. خودت بنویس و بسنج</h4><p>در تمرین‌های کدنویسی کد بنویس و با تست‌های خودکار بسنجش کن. آخر هر درس هم آزمون کوتاه و ذخیره‌ی پیشرفت هست.</p></div>' +
      '</div>' +

      '<div class="roadmap-head" id="roadmap"><h2>نقشه راه کامل</h2><p>' + fa(MODULES.length) + ' فصل، ' + fa(TOTAL) + ' درس — از پایه‌ترین مفاهیم وب تا مهارت‌های سینیور شدن. روی هر درس کلیک کن تا مستقیم بروی.</p></div>' +
      '<div class="roadmap">';

    MODULES.forEach(function (m) {
      var d = moduleDone(m);
      var p = (d / m.lessons.length) * 100;
      html += '<article class="mod-card">' +
        '<div class="mod-card-head">' +
          '<span class="mod-num">' + m.num + '</span>' +
          '<div class="mc-body"><h3>' + m.title + '</h3><p>' + m.desc + '</p></div>' +
          '<div class="mod-meta"><span class="cnt">' + fa(m.lessons.length) + ' درس</span><span class="pct">' + (d ? pct(p) : 'شروع نشده') + '</span></div>' +
        '</div>' +
        '<div class="mod-progress"><i style="width:' + p + '%"></i></div>' +
        '<ul class="lesson-chips">';
      m.lessons.forEach(function (l) {
        var isDone = done.has(l.id);
        html += '<li><a class="chip' + (isDone ? ' done' : '') + '" href="#/lesson/' + l.id + '"><span class="tick">✓</span>' + l.title + ' <small>' + l.mins + ' دقیقه</small></a></li>';
      });
      var examN = m.lessons.filter(function (l) { return l.quiz; }).length;
      var best = savedExams[m.id];
      html += '</ul>' +
        '<div class="mod-foot"><a class="mod-exam" href="#/exam/' + m.id + '"><span class="me-ico">🎓</span><span class="me-body"><b>آزمون پایان فصل</b><small>' + fa(examN) + ' سؤال' + (best ? ' · بهترین نمره: ' + fa(best.correct) + ' از ' + fa(best.total) : ' · هنوز شرکت نکردی') + '</small></span><span class="me-go">شروع ←</span></a></div>' +
        '</article>';
    });

    var finalSaved = savedExams.final;
    var finalBest = finalSaved ? 'بهترین نمره‌ی تو: ' + fa(finalSaved.correct) + ' از ' + fa(finalSaved.total) : 'هنوز شرکت نکردی';
    var ivMastered = ivMasteredCount();
    html += '</div>' +
      '<div class="iv-banner">' +
        '<div class="fe-ico">🎯</div>' +
        '<div class="fe-body"><b>بانک سؤالات مصاحبه‌ی شغلی</b><p>' + fa(ivTotal()) + ' سؤال با پاسخ کامل در ' + fa(ivCatsTotal()) + ' دسته — مطابق هر ۱۵ فصل دوره، از مبانی وب تا طراحی سیستم و سؤال‌های رفتاری — همراه با راهنمای قبل، حین و بعد از مصاحبه. ' + (ivMastered ? 'مرورشده‌ی تو: ' + fa(ivMastered) + ' از ' + fa(ivTotal()) + '.' : 'هنوز شروع نکردی.') + '</p></div>' +
        '<a class="btn primary" href="#/interview">شروع مرور مصاحبه ←</a>' +
      '</div>' +
      '<div class="iv-banner algo-banner">' +
        '<div class="fe-ico">🧠</div>' +
        '<div class="fe-body"><b>الگوریتم‌های احتمالی مصاحبه + شبه‌کد کامل</b><p>' + fa(algoTotal()) + ' الگوریتم پرتکرار در ' + fa(algoCatsTotal()) + ' دسته: از Two Sum و پنجره‌ی لغزان تا درخت، گراف، بازگشت به عقب و DP — با صورت مسئله، شهود، شبه‌کد کامل، پیاده‌سازی جاوااسکریپت، پیچیدگی و اشتباهات رایج. ' + (algoMasteredCount() ? 'مرورشده‌ی تو: ' + fa(algoMasteredCount()) + ' از ' + fa(algoTotal()) + '.' : 'هنوز شروع نکردی.') + '</p></div>' +
        '<a class="btn primary" href="#/algorithms">یادگیری الگوریتم‌ها ←</a>' +
      '</div>' +
      '<div class="iv-banner deep-banner">' +
        '<div class="fe-ico">🔬</div>' +
        '<div class="fe-body"><b>آزمایشگاه عمیق: ' + fa(EXPLORER_TITLES.length) + ' درس قدم‌به‌قدم تصویری</b><p>هر موضوع نقشه راه، یک صحنه تعاملی هم دارد: اجرا را قدم‌به‌قدم ببین، قبل از هر قدم حدس بزن، آزمون بده و با مرور فاصله‌دار مسلط شو. از داخل هر درس هم مستقیم به آزمایشگاه همان موضوع می‌رسی.' +
        (function () { var s = explorerSummary(); return s ? ' مسلط‌شده‌ی تو: ' + fa(s.mastered) + ' از ' + fa(s.total) + '.' : ''; })() + '</p></div>' +
        '<a class="btn primary" href="explorer.html">ورود به آزمایشگاه ←</a>' +
      '</div>' +
      '<div class="final-exam">' +
        '<div class="fe-ico">🏆</div>' +
        '<div class="fe-body"><b>آزمون جامع پایان دوره</b><p>' + fa(20) + ' سؤال تصادفی از همه‌ی ' + fa(MODULES.length) + ' فصل؛ بسنج ببین کل مسیر را گرفته‌ای یا نه. ' + finalBest + '.</p></div>' +
        '<a class="btn primary" href="#/exam/final">شروع آزمون جامع ←</a>' +
      '</div>' +
      '</section>';
    main.innerHTML = html;
    window.scrollTo(0, 0);

    var toRoad = $('#toRoadmap');
    if (toRoad) toRoad.addEventListener('click', function () {
      var el = $('#roadmap');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ================= LESSON ================= */
  function renderLesson(id, step) {
    var lesson = BY_ID[id];
    if (!lesson) { renderHome(); return; }
    unmountDemo();
    state.view = 'lesson';
    state.lessonId = id;
    state.step = Math.max(0, Math.min(step || 0, lesson.steps.length - 1));
    openMods.add(lesson.moduleId);
    if (!seen[id]) seen[id] = new Set();
    document.title = lesson.title + ' — Frontend Visualized';
    closeSidebar();

    var m = lesson.module;
    var hasEx = !!(window.PRACTICES && window.PRACTICES[lesson.id]);
    var out = '<div class="lesson-wrap">' +
      '<article class="lesson">' +
        '<nav class="crumbs"><a href="#/">خانه</a><span class="sep">/</span><span>فصل ' + m.num + ' · ' + m.title + '</span><span class="sep">/</span><span>درس ' + fa(lesson.li + 1) + ' از ' + fa(m.lessons.length) + '</span></nav>' +
        '<header class="lesson-head">' +
          '<div class="lesson-tags">' +
            '<span class="tag lvl ' + (lesson.lvl || 'junior') + '">' + (LEVELS[lesson.lvl] || LEVELS.junior) + '</span>' +
            '<span class="tag">⏱ ' + lesson.mins + ' دقیقه</span>' +
            '<span class="tag">درس ' + fa(lesson.order + 1) + ' از ' + fa(TOTAL) + '</span>' +
            (lesson.demo ? '<span class="tag">🧪 آزمایشگاه تعاملی</span>' : '') +
            (hasEx ? '<span class="tag">✍️ تمرین کدنویسی</span>' : '') +
            (lesson.quiz ? '<span class="tag">🎯 آزمون</span>' : '') +
          '</div>' +
          '<h1>' + lesson.title + '</h1>' +
          '<p class="lead">' + lesson.summary + '</p>' +
        '</header>' +
        deepLabHTML(lesson.id) +
        '<div class="step-wrap">' +
          '<div class="step-bar">' +
            '<div class="step-dots" id="stepDots"></div>' +
            '<span class="step-count" id="stepCount"></span>' +
          '</div>' +
          '<div class="step" id="step"></div>' +
          '<footer class="step-nav">' +
            '<span class="hint">با کلیدهای ← و → بین مرحله‌ها جابه‌جا شو</span>' +
            '<div class="btns">' +
              '<button class="btn ghost" id="prevStep">→ مرحله قبل</button>' +
              '<button class="btn primary" id="nextStep">مرحله بعد ←</button>' +
            '</div>' +
          '</footer>' +
        '</div>' +
        '<div class="lesson-foot">' +
          '<label class="done-toggle"><input type="checkbox" id="doneChk"' + (done.has(id) ? ' checked' : '') + '><span>این درس را کامل خواندم</span></label>' +
          '<div class="lf-links">' +
            (lesson.order > 0 ? '<a class="lf-link" href="#/lesson/' + LESSONS[lesson.order - 1].id + '">→ ' + LESSONS[lesson.order - 1].title + '</a>' : '') +
            (lesson.order < TOTAL - 1 ? '<a class="lf-link" href="#/lesson/' + LESSONS[lesson.order + 1].id + '">' + LESSONS[lesson.order + 1].title + ' ←</a>' : '') +
          '</div>' +
        '</div>' +
      '</article>' +
      '<aside class="lesson-aside">' +
        '<div class="aside-card"><h4>در این درس</h4><ol class="toc" id="toc"></ol></div>' +
        '<div class="aside-card aside-tip"><b>💡 چطور بخوانم؟</b><p>مرحله‌ها را به ترتیب برو. بعد از هر مرحله، یک جمله برای خودت خلاصه کن. در آزمایشگاه حتماً بازی کن و آخر سر آزمون بده.</p></div>' +
        '<div class="aside-card aside-meta">' +
          '<div class="row"><span>سطح</span><b>' + (LEVELS[lesson.lvl] || LEVELS.junior) + '</b></div>' +
          '<div class="row"><span>فصل</span><b>' + m.title + '</b></div>' +
          '<div class="row"><span>زمان مطالعه</span><b>' + lesson.mins + ' دقیقه</b></div>' +
        '</div>' +
      '</aside>' +
    '</div>';

    main.innerHTML = out;
    window.scrollTo(0, 0);
    renderSidebar();
    renderStep();

    $('#prevStep').addEventListener('click', function () { goStep(state.step - 1); });
    $('#nextStep').addEventListener('click', onNext);
    $('#doneChk').addEventListener('change', function (e) {
      if (e.target.checked) { setDone(id, true); toast('درس کامل شد ✓'); }
      else { setDone(id, false); }
    });
    $('#toc').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-step]');
      if (b) goStep(Number(b.getAttribute('data-step')));
    });
  }

  function setDone(id, val) {
    if (val) done.add(id); else done.delete(id);
    saveDone();
    renderSidebar();
    var chk = $('#doneChk');
    if (chk) chk.checked = done.has(id);
  }

  function nextLessonOf(lesson) {
    return lesson.order < TOTAL - 1 ? LESSONS[lesson.order + 1] : null;
  }

  function onNext() {
    var lesson = BY_ID[state.lessonId];
    if (!lesson) return;
    if (state.step < lesson.steps.length - 1) { goStep(state.step + 1); return; }
    var wasDone = done.has(lesson.id);
    if (!wasDone) { setDone(lesson.id, true); toast('درس کامل شد ✓'); }
    var nx = nextLessonOf(lesson);
    if (nx) { location.hash = '#/lesson/' + nx.id; }
    else if (!wasDone) { toast('به پایان مسیر رسیدی! حالا وقت ساختن است 🎉'); }
  }

  function goStep(i) {
    var lesson = BY_ID[state.lessonId];
    if (!lesson) return;
    if (i < 0 || i >= lesson.steps.length) return;
    state.step = i;
    renderStep();
    var wrap = $('.step-wrap');
    if (wrap) {
      var y = wrap.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  function renderStep() {
    var lesson = BY_ID[state.lessonId];
    var steps = lesson.steps;
    var i = state.step;
    var s = steps[i];
    unmountDemo();
    seen[lesson.id].add(i);

    /* dots */
    var dots = '';
    for (var k = 0; k < steps.length; k++) {
      var cls = k === i ? 'now' : (seen[lesson.id].has(k) ? 'done' : '');
      dots += '<button class="' + cls + '" data-dot="' + k + '" aria-label="مرحله ' + fa(k + 1) + '"></button>';
    }
    $('#stepDots').innerHTML = dots;
    $('#stepDots').onclick = function (e) {
      var b = e.target.closest('button[data-dot]');
      if (b) goStep(Number(b.getAttribute('data-dot')));
    };
    $('#stepCount').textContent = 'مرحله ' + fa(i + 1) + ' از ' + fa(steps.length);

    /* toc */
    $('#toc').innerHTML = steps.map(function (st, idx) {
      var c = idx === i ? 'active' : (seen[lesson.id].has(idx) ? 'seen' : '');
      return '<li><button class="' + c + '" data-step="' + idx + '">' + st.t + '</button></li>';
    }).join('');

    /* content */
    var el = $('#step');
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';

    if (s.type === 'read') {
      el.innerHTML = '<h2>' + s.t + '</h2><div class="prose">' + s.h + '</div>';
    } else if (s.type === 'demo') {
      el.innerHTML = '<h2>' + s.t + '</h2><div class="prose"><p>' + s.h + '</p></div><div class="demo" id="demoBox"></div>';
      var box = $('#demoBox');
      var def = window.DEMOS && window.DEMOS[s.demo];
      if (def) {
        box.innerHTML = '<div class="demo-head"><span class="demo-ico">🧪</span><div><b>' + def.title + '</b><small>' + (def.desc || '') + '</small></div></div><div class="demo-body"></div>';
        try { cleanupDemo = def.mount($('.demo-body', box)); } catch (err) { console.error(err); $('.demo-body', box).innerHTML = '<p class="demo-err">خطا در بارگذاری آزمایشگاه.</p>'; }
      } else {
        box.innerHTML = '<p class="demo-err">آزمایشگاه پیدا نشد.</p>';
      }
    } else if (s.type === 'practice') {
      renderPractice(el, s.practice, lesson);
    } else if (s.type === 'quiz') {
      var q = s.quiz;
      el.innerHTML = '<h2>' + s.t + '</h2><div class="prose"><p>یک سؤال کوتاه برای این‌که مطمئن شوی مفهوم را گرفته‌ای.</p>' +
        '<div class="quiz"><div class="q">' + q.q + '</div><div class="quiz-opts">' +
        q.opts.map(function (o, idx) {
          return '<button class="quiz-opt" data-i="' + idx + '"><span class="qi">' + (LETTERS[idx] || idx + 1) + '</span><span>' + o + '</span></button>';
        }).join('') +
        '</div><div class="quiz-why" id="quizWhy"></div></div></div>';
      var opts = el.querySelectorAll('.quiz-opt');
      var answered = false;
      el.querySelector('.quiz-opts').addEventListener('click', function (e) {
        var b = e.target.closest('.quiz-opt');
        if (!b || answered) return;
        answered = true;
        var pick = Number(b.getAttribute('data-i'));
        var ok = pick === q.a;
        opts.forEach(function (o, idx) {
          o.disabled = true;
          if (idx === q.a) o.classList.add('correct');
          else if (idx === pick) o.classList.add('wrong');
        });
        var why = $('#quizWhy');
        why.innerHTML = '<b>' + (ok ? '✅ آفرین، درست است!' : '❌ درست نبود.') + '</b> ' + q.why;
        why.classList.add('show');
      });
    }

    /* nav buttons */
    var prev = $('#prevStep'), next = $('#nextStep');
    prev.disabled = i === 0;
    var last = i === steps.length - 1;
    if (last) {
      var nx = nextLessonOf(lesson);
      next.textContent = !done.has(lesson.id) ? 'پایان درس ✓' : (nx ? 'درس بعدی ←' : 'پایان مسیر 🎉');
    } else {
      next.textContent = 'مرحله بعد ←';
    }
  }

  /* ================= PRACTICE ================= */
  function loadExMap() {
    try { var o = JSON.parse(localStorage.getItem('fv:ex') || '{}'); return o && typeof o === 'object' ? o : {}; }
    catch (e) { return {}; }
  }
  function saveExMap(o) { try { localStorage.setItem('fv:ex', JSON.stringify(o)); } catch (e) {} }
  function escHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function renderPractice(el, p, lesson) {
    var saved = loadExMap()[lesson.id] || {};
    var passed = saved.passed === true;
    el.innerHTML = '<h2>تمرین کدنویسی</h2>' +
      '<div class="prose"><p>حالا خودت بنویس. کد را در کادر بنویس، «اجرا و بررسی» را بزن و تا همه‌ی تست‌ها سبز نشوند ادامه بده. کد تو در همین مرورگر ذخیره می‌شود.</p>' +
      '<div class="ex">' +
        '<div class="ex-head"><b>✍️ ' + p.title + '</b><span class="ex-badge' + (passed ? ' show' : '') + '">حل شد ✓</span></div>' +
        '<div class="ex-prompt">' + p.prompt + '</div>' +
        '<textarea class="ex-code" id="exCode" dir="ltr" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="کد تمرین"></textarea>' +
        '<div class="d-row ex-actions">' +
          '<button class="d-btn primary" id="exRun">اجرا و بررسی ▶</button>' +
          '<button class="d-btn" id="exHint">راهنما</button>' +
          '<button class="d-btn" id="exSol">نمایش پاسخ</button>' +
          '<button class="d-btn" id="exReset">بازگردانی کد اولیه</button>' +
        '</div>' +
        '<div class="ex-box" id="exHintBox"></div>' +
        '<div class="ex-box" id="exSolBox"></div>' +
        '<ul class="ex-tests" id="exTests"></ul>' +
        '<div class="ex-status" id="exStatus"></div>' +
      '</div></div>';

    var ta = el.querySelector('#exCode');
    ta.value = typeof saved.code === 'string' ? saved.code : p.starter;
    var hintBox = el.querySelector('#exHintBox'), solBox = el.querySelector('#exSolBox');
    var testsEl = el.querySelector('#exTests'), statusEl = el.querySelector('#exStatus');
    var badge = el.querySelector('.ex-badge');

    function persist() {
      var map = loadExMap();
      var cur = map[lesson.id] || {};
      cur.code = ta.value;
      map[lesson.id] = cur;
      saveExMap(map);
    }
    ta.addEventListener('input', persist);
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        var st = ta.selectionStart, en = ta.selectionEnd;
        ta.value = ta.value.slice(0, st) + '  ' + ta.value.slice(en);
        ta.selectionStart = ta.selectionEnd = st + 2;
        persist();
      }
    });
    el.querySelector('#exReset').addEventListener('click', function () {
      ta.value = p.starter; persist(); statusEl.textContent = ''; statusEl.className = 'ex-status'; testsEl.innerHTML = '';
    });
    el.querySelector('#exHint').addEventListener('click', function () {
      hintBox.innerHTML = '<b>💡 راهنما</b><div>' + p.hint + '</div>';
      hintBox.classList.toggle('show');
    });
    el.querySelector('#exSol').addEventListener('click', function () {
      solBox.innerHTML = '<b>✅ یک پاسخ درست</b><pre class="ex-pre">' + escHtml(p.solution) + '</pre>';
      solBox.classList.toggle('show');
    });

    el.querySelector('#exRun').addEventListener('click', async function () {
      var btn = el.querySelector('#exRun');
      btn.disabled = true;
      statusEl.className = 'ex-status';
      statusEl.textContent = 'در حال اجرا…';
      testsEl.innerHTML = '';

      function showResult(setupErr, results) {
        if (setupErr) {
          var li0 = document.createElement('li');
          li0.className = 'ex-test fail';
          li0.innerHTML = '<span class="ex-ic">✗</span><div><b>اجرا نشد</b><small>' + escHtml(setupErr) + '</small></div>';
          testsEl.appendChild(li0);
          statusEl.className = 'ex-status fail';
          statusEl.textContent = 'کد اجرا نشد. خطا را بخوان و درستش کن.';
          btn.disabled = false;
          return;
        }
        var passCount = 0;
        results.forEach(function (r, i) {
          if (r.ok) passCount++;
          var li = document.createElement('li');
          li.className = 'ex-test ' + (r.ok ? 'pass' : 'fail');
          li.innerHTML = '<span class="ex-ic">' + (r.ok ? '✓' : '✗') + '</span><div><b>' + escHtml(p.tests[i].title) + '</b>' + (r.ok ? '' : '<small>' + escHtml(r.msg) + '</small>') + '</div>';
          testsEl.appendChild(li);
        });
        var all = passCount === p.tests.length;
        statusEl.className = 'ex-status ' + (all ? 'pass' : 'fail');
        statusEl.textContent = all
          ? '🎉 همه‌ی ' + fa(p.tests.length) + ' تست پاس شد! حالا کدت را با «نمایش پاسخ» مقایسه کن.'
          : fa(passCount) + ' از ' + fa(p.tests.length) + ' تست پاس شد. تست‌های قرمز را بخوان و دوباره امتحان کن.';
        if (all) {
          var map = loadExMap();
          var cur = map[lesson.id] || {};
          cur.code = ta.value; cur.passed = true;
          map[lesson.id] = cur; saveExMap(map);
          if (badge) badge.classList.add('show');
        }
        btn.disabled = false;
      }

      /* Run the learner's code in a Web Worker, never on the main thread:
         an infinite loop must not freeze the page, and the code gets no
         access to the page or localStorage. A 3s budget kills runaways.
         Test checks are serialized; they may only use the eq/show helpers
         defined here (same contract as js/practice.js). */
      var workerSrc = [
        'function show(v){try{var s=typeof v==="string"?"\\\'"+v+"\\\'":JSON.stringify(v);return s===undefined?String(v):s;}catch(e){return String(v);}}',
        'function eq(fn,args,expected){var got;try{got=fn.apply(null,args);}catch(e){throw new Error("کد خطا داد: "+(e&&e.message?e.message:e));}if(JSON.stringify(got)!==JSON.stringify(expected)){throw new Error("برای "+show(args)+" خروجی "+show(expected)+" انتظار می‌رفت، ولی "+show(got)+" برگشت.");}}',
        'onmessage=async function(e){',
        '  var d=e.data, fn=null;',
        '  try{',
        '    var factory=new Function(\'"use strict";\\n\'+d.code+\'\\n;return typeof \'+d.name+\'==="function"?\'+d.name+\':undefined;\');',
        '    fn=factory();',
        '  }catch(err){ postMessage({setupErr:"کد خطای نگارشی دارد: "+(err&&err.message?err.message:err)}); return; }',
        '  if(typeof fn!=="function"){ postMessage({setupErr:"تابعی با نام "+d.name+" پیدا نشد. باید یک function به همین نام بنویسی."}); return; }',
        '  var results=[];',
        '  for(var i=0;i<d.checks.length;i++){',
        '    try{ var check=eval("("+d.checks[i]+")"); await check(fn); results.push({ok:true,msg:""}); }',
        '    catch(err){ results.push({ok:false,msg:(err&&err.message)||String(err)}); }',
        '  }',
        '  postMessage({results:results});',
        '};'
      ].join('\n');

      var worker = null;
      try {
        worker = new Worker(URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' })));
      } catch (e) { worker = null; }

      if (!worker) {
        /* Worker unavailable in this browser/context: fall back to the
           main thread so the exercise still works. */
        var fn = null, setupErr = '';
        try {
          var factory = new Function('"use strict";\n' + ta.value + '\n;return typeof ' + p.name + ' === "function" ? ' + p.name + ' : undefined;');
          fn = factory();
          if (typeof fn !== 'function') setupErr = 'تابعی با نام ' + p.name + ' پیدا نشد. باید یک function به همین نام بنویسی.';
        } catch (err) {
          setupErr = 'کد خطای نگارشی دارد: ' + (err && err.message ? err.message : err);
        }
        if (setupErr) { showResult(setupErr, null); return; }
        var fbResults = [];
        for (var i = 0; i < p.tests.length; i++) {
          try { await p.tests[i].check(fn); fbResults.push({ ok: true, msg: '' }); }
          catch (err) { fbResults.push({ ok: false, msg: (err && err.message) || String(err) }); }
        }
        showResult('', fbResults);
        return;
      }

      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        worker.terminate();
        showResult('اجرای کد بیش از ۳ ثانیه طول کشید و متوقف شد. احتمالاً یک حلقه‌ی بی‌نهایت داری؛ شرط پایان حلقه را بررسی کن.', null);
      }, 3000);
      worker.onmessage = function (e) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        worker.terminate();
        showResult(e.data.setupErr || '', e.data.results || null);
      };
      worker.onerror = function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        worker.terminate();
        showResult('اجرای کد با خطای پیش‌بینی‌نشده متوقف شد.', null);
      };
      worker.postMessage({
        code: ta.value,
        name: p.name,
        checks: p.tests.map(function (t) { return t.check.toString(); })
      });
    });
  }

  /* ================= CHAPTER EXAM ================= */
  function loadExams() {
    try { var o = JSON.parse(localStorage.getItem('fv:exams') || '{}'); return o && typeof o === 'object' ? o : {}; }
    catch (e) { return {}; }
  }
  function saveExams(o) { try { localStorage.setItem('fv:exams', JSON.stringify(o)); } catch (e) {} }
  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function finalExamLessons() {
    var onePerMod = MODULES.map(function (m) {
      var qs = m.lessons.filter(function (l) { return l.quiz; });
      return qs.length ? qs[Math.floor(Math.random() * qs.length)] : null;
    }).filter(Boolean);
    var used = new Set(onePerMod.map(function (l) { return l.id; }));
    var rest = shuffled(LESSONS.filter(function (l) { return l.quiz && !used.has(l.id); }));
    return shuffled(onePerMod.concat(rest).slice(0, 20));
  }

  function renderExam(modId) {
    var isFinal = modId === 'final';
    var mod = isFinal ? null : MODULES.filter(function (m) { return m.id === modId; })[0];
    if (!isFinal && !mod) { renderHome(); return; }
    unmountDemo();
    state.view = 'exam';
    state.lessonId = null;
    closeSidebar();
    var examTitle = isFinal ? 'آزمون جامع پایان دوره' : 'آزمون پایان فصل ' + mod.num;
    document.title = examTitle + (isFinal ? '' : ' — ' + mod.title) + ' — Frontend Visualized';
    if (mod) openMods.add(mod.id);
    renderSidebar();

    var saved = loadExams()[modId] || null;
    var src = isFinal ? finalExamLessons() : mod.lessons.filter(function (l) { return l.quiz; });
    var qs = shuffled(src.map(function (l) {
      var opts = shuffled(l.quiz.opts.map(function (o, i) { return { o: o, ok: i === l.quiz.a }; }));
      return {
        lesson: l,
        q: l.quiz.q,
        opts: opts,
        why: l.quiz.why,
        correct: opts.map(function (x) { return x.ok; }).indexOf(true)
      };
    }));
    var picked = qs.map(function () { return -1; });
    var done = false;
    var passMark = Math.ceil(qs.length * 0.7);

    var modsInExam = isFinal ? new Set(src.map(function (l) { return l.moduleId; })).size : 0;
    var html = '<div class="lesson-wrap exam-wrap"><article class="lesson exam-page">' +
      '<nav class="crumbs"><a href="#/">خانه</a><span class="sep">/</span>' +
        (isFinal ? '<span>آزمون جامع پایان دوره</span>' : '<span>فصل ' + mod.num + ' · ' + mod.title + '</span><span class="sep">/</span><span>آزمون پایان فصل</span>') +
      '</nav>' +
      '<header class="lesson-head">' +
        '<div class="lesson-tags">' +
          '<span class="tag">' + (isFinal ? '🏆 آزمون جامع پایان دوره' : '🎓 آزمون پایان فصل') + '</span>' +
          '<span class="tag">' + fa(qs.length) + ' سؤال' + (isFinal ? ' از ' + fa(modsInExam) + ' فصل' : '') + '</span>' +
          '<span class="tag">قبولی: ' + fa(passMark) + ' پاسخ درست</span>' +
          (saved ? '<span class="tag">🏆 بهترین نمره: ' + fa(saved.correct) + ' از ' + fa(saved.total) + '</span>' : '') +
        '</div>' +
        '<h1>' + examTitle + '</h1>' +
        '<p class="lead">' + (isFinal
          ? 'بیست سؤال تصادفی از همه‌ی فصل‌ها: از مبانی وب و جاوااسکریپت تا معماری، بک‌اند و DevOps. هر بار سؤال‌ها و گزینه‌ها عوض می‌شوند. اگر فصل قرمزی داشتی، همان را مرور کن و برگرد.'
          : 'به همه‌ی سؤال‌ها جواب بده و بعد نتیجه را ببین. هر بار ترتیب سؤال‌ها و گزینه‌ها عوض می‌شود تا حفظی نشود.') + '</p>' +
      '</header>' +
      '<ol class="exam-list">' +
      qs.map(function (q, qi) {
        return '<li class="exam-q" data-q="' + qi + '">' +
          '<div class="eq-head"><span class="eq-num">' + fa(qi + 1) + '</span><div><p class="eq-q">' + q.q + '</p><small class="eq-src">' + (isFinal ? 'فصل ' + q.lesson.module.num + ' · ' + q.lesson.module.title + ' — ' : 'درس: ') + q.lesson.title + '</small></div></div>' +
          '<div class="exam-opts">' + q.opts.map(function (o, oi) {
            return '<button class="exam-opt" data-o="' + oi + '"><span class="qi">' + LETTERS[oi] + '</span><span>' + o.o + '</span></button>';
          }).join('') + '</div>' +
          '<div class="eq-why"></div>' +
        '</li>';
      }).join('') +
      '</ol>' +
      '<div class="exam-foot">' +
        '<button class="btn primary" id="examSubmit" disabled>ثبت پاسخ‌ها و دیدن نتیجه ←</button>' +
        '<span class="exam-prog" id="examProg">۰ از ' + fa(qs.length) + ' پاسخ داده شد</span>' +
      '</div>' +
      '<div class="exam-result" id="examResult"></div>' +
      '<div class="exam-links">' + (isFinal ? '<a class="lf-link" href="#/lesson/' + LESSONS[0].id + '">→ شروع دوباره از اولین درس</a>' : '<a class="lf-link" href="#/lesson/' + mod.lessons[0].id + '">→ مرور درس‌های فصل</a>') + '<a class="lf-link" href="#/">نقشه راه ←</a></div>' +
    '</article></div>';
    main.innerHTML = html;
    window.scrollTo(0, 0);

    var list = $('.exam-list', main);
    var submit = $('#examSubmit'), prog = $('#examProg'), resultEl = $('#examResult');
    function answeredCount() { return picked.filter(function (p) { return p >= 0; }).length; }

    list.addEventListener('click', function (e) {
      if (done) return;
      var b = e.target.closest('.exam-opt');
      if (!b) return;
      var li = b.closest('.exam-q');
      var qi = Number(li.getAttribute('data-q'));
      var oi = Number(b.getAttribute('data-o'));
      picked[qi] = oi;
      li.querySelectorAll('.exam-opt').forEach(function (x) {
        x.classList.toggle('sel', Number(x.getAttribute('data-o')) === oi);
      });
      var a = answeredCount();
      prog.textContent = fa(a) + ' از ' + fa(qs.length) + ' پاسخ داده شد' + (a === qs.length ? ' — همه را جواب دادی ✓' : '');
      submit.disabled = a !== qs.length;
    });

    submit.addEventListener('click', function () {
      if (answeredCount() !== qs.length) return;
      done = true;
      var correct = 0;
      qs.forEach(function (q, qi) {
        var li = list.querySelector('.exam-q[data-q="' + qi + '"]');
        var ok = picked[qi] === q.correct;
        if (ok) correct++;
        li.classList.add(ok ? 'right' : 'wrong');
        li.querySelectorAll('.exam-opt').forEach(function (x) {
          var oi = Number(x.getAttribute('data-o'));
          x.disabled = true;
          x.classList.remove('sel');
          if (oi === q.correct) x.classList.add('correct');
          else if (oi === picked[qi]) x.classList.add('wrongpick');
        });
        var why = li.querySelector('.eq-why');
        why.innerHTML = '<b>' + (ok ? '✓ درست' : '✗ نادرست') + '</b> ' + q.why;
        why.classList.add('show');
      });
      var pctVal = Math.round((correct / qs.length) * 100);
      var pass = correct >= passMark;
      var all = loadExams();
      var prev = all[modId];
      var newBest = !prev || correct > prev.correct;
      all[modId] = { correct: newBest ? correct : prev.correct, total: qs.length, last: correct };
      saveExams(all);
      resultEl.classList.add('show');
      resultEl.innerHTML = '<div class="exam-score ' + (pass ? 'pass' : 'fail') + '"><b>' + fa(correct) + ' از ' + fa(qs.length) + '</b><span>' + fa(pctVal) + '٪</span></div>' +
        '<div class="exam-verdict"><b>' + (pass ? '🎉 قبول شدی!' : 'هنوز آماده نیستی') + '</b><p>' +
        (pass ? 'بیشتر سؤال‌ها را درست جواب دادی.' : 'درس‌های قرمز را مرور کن و دوباره امتحان بده؛ حداقل ' + fa(passMark) + ' پاسخ درست لازم است.') +
        (newBest ? ' این بهترین نمره‌ی توست و ذخیره شد.' : '') + '</p>' +
        '<div class="exam-btns"><button class="btn primary" id="examRetry">تلاش دوباره</button><a class="btn ghost" href="#/">بازگشت به نقشه راه</a></div></div>';
      submit.disabled = true;
      prog.textContent = 'نتیجه ثبت شد.';
      $('#examRetry').addEventListener('click', function () { renderExam(modId); });
      if (resultEl.scrollIntoView) { try { resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} }
    });
  }

  /* ================= INTERVIEW BANK ================= */
  function ivMatches(it) {
    if (ivState.todo && ivDone[it.id]) return false;
    if (ivState.cat !== 'all' && it.catId !== ivState.cat) return false;
    var qy = ivState.query.trim().toLowerCase();
    if (qy) {
      var words = qy.split(/\s+/);
      if (!words.every(function (w) { return it.plain.indexOf(w) !== -1; })) return false;
    }
    return true;
  }

  function ivItemHtml(it) {
    var lvl = it.lvl || 'mid';
    var isDone = !!ivDone[it.id];
    var tags = (it.tags || []).slice(0, 3).map(function (t) { return '<span class="iv-tag">#' + t + '</span>'; }).join('');
    return '<article class="iv-q' + (isDone ? ' learned' : '') + '" id="q-' + it.id + '" data-id="' + it.id + '">' +
      '<button class="iv-head" type="button" aria-expanded="false">' +
        '<span class="iv-num">' + fa(it.order + 1) + '</span>' +
        '<span class="iv-qwrap"><b class="iv-qt">' + it.q + '</b>' +
          '<span class="iv-meta"><span class="tag lvl ' + lvl + '">' + (LEVELS[lvl] || LEVELS.mid) + '</span>' + tags + '</span>' +
        '</span>' +
        '<span class="iv-chev">◀</span>' +
      '</button>' +
      '<div class="iv-body">' +
        '<div class="prose iv-answer">' + it.a + '</div>' +
        (it.tip ? '<div class="callout tip iv-tip"><span class="ci">🎤</span><div><b>نکته‌ی مصاحبه‌گر</b><p>' + it.tip + '</p></div></div>' : '') +
        '<div class="iv-actions">' +
          '<button class="iv-mark' + (isDone ? ' on' : '') + '" type="button">' + (isDone ? '✓ مرورش کردم' : 'علامت «مرورش کردم»') + '</button>' +
          '<span class="iv-src">' + it.cat.icon + ' ' + it.cat.title + ' · شماره ' + fa(it.order + 1) + '</span>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderIvList() {
    var listEl = $('#ivList');
    if (!listEl) return;
    var html = '';
    var totalShown = 0;
    IV_CATS.forEach(function (c) {
      if (ivState.cat !== 'all' && ivState.cat !== c.id) return;
      var items = c.items.filter(ivMatches);
      if (!items.length) return;
      html += '<section class="iv-cat" id="ivcat-' + c.id + '">' +
        '<div class="iv-cat-head"><h2>' + c.icon + ' ' + c.title + '</h2><span class="iv-cat-count">' + fa(items.length) + ' سؤال</span></div>' +
        '<p class="iv-cat-desc">' + (c.mod ? '<span class="iv-mod">' + c.mod + '</span> ' : '') + c.desc + '</p>' +
        '<div class="iv-items">' + items.map(function (it) { totalShown++; return ivItemHtml(it); }).join('') + '</div>' +
      '</section>';
    });
    if (!html) html = '<div class="iv-empty"><b>سؤالی با این فیلترها پیدا نشد.</b><p>عبارت جست‌وجو را کوتاه‌تر کن یا فیلترها را بردار.</p></div>';
    listEl.innerHTML = html;

    var metaEl = $('#ivListMeta');
    if (metaEl) {
      var qy = ivState.query.trim();
      metaEl.textContent = fa(totalShown) + ' سؤال نمایش داده شد' + (qy ? ' برای «' + qy + '»' : '') + (ivState.todo ? ' · فقط مرورنشده‌ها' : '');
    }
    Object.keys(ivState.open).forEach(function (id) {
      if (!ivState.open[id]) return;
      var card = listEl.querySelector('.iv-q[data-id="' + id + '"]');
      if (card) {
        card.classList.add('open');
        var b = card.querySelector('.iv-head');
        if (b) b.setAttribute('aria-expanded', 'true');
      }
    });
    if (pendingIvOpen) {
      var target = listEl.querySelector('.iv-q[data-id="' + pendingIvOpen + '"]');
      pendingIvOpen = null;
      if (target) {
        target.classList.add('open');
        ivState.open[target.getAttribute('data-id')] = true;
        var hb = target.querySelector('.iv-head');
        if (hb) hb.setAttribute('aria-expanded', 'true');
        setTimeout(function () {
          var y = target.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 60);
      }
    }
  }

  function updateIvProgress() {
    var mastered = ivMasteredCount();
    var tag = $('#ivDoneTag');
    if (tag) tag.textContent = 'مرورشده: ' + fa(mastered) + ' از ' + fa(IV_ALL.length);
    var prog = $('#ivSideProg');
    if (prog) prog.textContent = fa(mastered) + ' از ' + fa(IV_ALL.length);
    var bar = $('#ivSideBar');
    if (bar) bar.style.width = (IV_ALL.length ? (mastered / IV_ALL.length) * 100 : 0) + '%';
    IV_CATS.forEach(function (c) {
      var el = $('#ivtoc-' + c.id);
      if (el) el.textContent = fa(c.items.filter(function (it) { return ivDone[it.id]; }).length) + '/' + fa(c.items.length);
    });
    renderSideIv();
  }

  function renderInterview(catId) {
    unmountDemo();
    state.view = 'interview';
    state.lessonId = null;
    closeSidebar();
    var cat = IV_CATS.filter(function (c) { return c.id === catId; })[0] || null;
    ivState.cat = cat ? cat.id : 'all';
    ivState.query = '';
    ivState.todo = false;
    document.title = (cat ? cat.title + ' — ' : '') + 'بانک سؤالات مصاحبه — Frontend Visualized';
    renderSidebar();

    var mastered = ivMasteredCount();
    var guide = window.INTERVIEW_GUIDE;
    var toc = '<li><button class="' + (ivState.cat === 'all' ? 'active' : '') + '" data-toc="all">همه‌ی سؤال‌ها <small>' + fa(IV_ALL.length) + '</small></button></li>' +
      IV_CATS.map(function (c) {
        var d = c.items.filter(function (it) { return ivDone[it.id]; }).length;
        return '<li><button class="' + (ivState.cat === c.id ? 'active' : '') + '" data-toc="' + c.id + '">' + c.icon + ' ' + c.title + ' <small id="ivtoc-' + c.id + '">' + fa(d) + '/' + fa(c.items.length) + '</small></button></li>';
      }).join('');
    var chips = '<button class="iv-chip' + (ivState.cat === 'all' ? ' active' : '') + '" data-cat="all">همه <small>' + fa(IV_ALL.length) + '</small></button>' +
      IV_CATS.map(function (c) {
        return '<button class="iv-chip' + (ivState.cat === c.id ? ' active' : '') + '" data-cat="' + c.id + '">' + c.icon + ' ' + c.title + ' <small>' + fa(c.items.length) + '</small></button>';
      }).join('');

    var html = '<div class="lesson-wrap iv-wrap"><article class="lesson iv-page">' +
      '<nav class="crumbs"><a href="#/">خانه</a><span class="sep">/</span>' + (cat ? '<a href="#/interview">بانک سؤالات مصاحبه</a><span class="sep">/</span><span>' + cat.title + '</span>' : '<span>بانک سؤالات مصاحبه</span>') + '</nav>' +
      '<header class="lesson-head">' +
        '<div class="lesson-tags">' +
          '<span class="tag">🎯 ' + fa(IV_ALL.length) + ' سؤال و پاسخ</span>' +
          '<span class="tag">' + fa(IV_CATS.length) + ' دسته</span>' +
          '<span class="tag">پوشش کامل ۱۵ فصل دوره</span>' +
          '<span class="tag" id="ivDoneTag">مرورشده: ' + fa(mastered) + ' از ' + fa(IV_ALL.length) + '</span>' +
        '</div>' +
        '<h1>بانک سؤالات مصاحبه</h1>' +
        '<p class="lead">هر چیزی که برای مصاحبه‌ی فرانت‌اند و مهندسی نرم‌افزار لازم داری یک‌جا: سؤال‌های پرتکرار هر سطح با پاسخ کامل، نکته‌ی مصاحبه‌گر، چالش‌های کدنویسی با کد، و راهنمای قبل، حین و بعد از مصاحبه. جواب را اول خودت بلند بگو، بعد باز کن.</p>' +
      '</header>' +
      (guide ? '<details class="iv-guide"><summary><span class="iv-gi">📋</span><span class="iv-gt"><b>' + guide.title + '</b><small>' + guide.lead + '</small></span><span class="iv-chev">◀</span></summary><div class="iv-guide-body prose">' + guide.sections.map(function (s) { return '<h3>' + s.t + '</h3>' + s.h; }).join('') + '</div></details>' : '') +
      '<div class="iv-controls">' +
        '<div class="iv-search"><span>🔍</span><input id="ivQuery" type="search" placeholder="جست‌وجو در سؤال‌ها و جواب‌ها… (مثلاً: closure، CORS، useEffect، LRU)" autocomplete="off" aria-label="جست‌وجو در سؤال‌های مصاحبه" /></div>' +
        '<label class="iv-todo"><input type="checkbox" id="ivTodo"><span>فقط مرورنشده‌ها</span></label>' +
      '</div>' +
      '<div class="iv-chips" id="ivChips">' + chips + '</div>' +
      '<p class="iv-listmeta" id="ivListMeta"></p>' +
      '<div id="ivList" class="iv-list"></div>' +
      '<div class="lesson-foot"><div class="lf-links"><a class="lf-link" href="#/algorithms">🧠 الگوریتم‌ها و شبه‌کد مصاحبه</a><a class="lf-link" href="#/exam/final">🏆 آزمون جامع پایان دوره</a><a class="lf-link" href="#/lesson/career-interview">درس آمادگی مصاحبه ←</a></div></div>' +
    '</article>' +
    '<aside class="lesson-aside">' +
      '<div class="aside-card"><h4>دسته‌ها</h4><ol class="toc iv-toc" id="ivToc">' + toc + '</ol></div>' +
      '<div class="aside-card aside-tip"><b>💡 روش مطالعه‌ی درست</b><p>اول جواب را بلند برای خودت بگو، بعد بازش کن و مقایسه کن. هر سؤال را که مطمئن نبودی «مرورش کردم» نزن. شب قبل مصاحبه فقط سؤال‌های مرورنشده را ببین.</p></div>' +
      '<div class="aside-card aside-meta"><div class="row"><span>پیشرفت مرور</span><b id="ivSideProg">' + fa(mastered) + ' از ' + fa(IV_ALL.length) + '</b></div><div class="iv-sidebar-bar"><i id="ivSideBar" style="width:' + (IV_ALL.length ? (mastered / IV_ALL.length) * 100 : 0) + '%"></i></div></div>' +
    '</aside></div>';
    main.innerHTML = html;
    window.scrollTo(0, 0);
    renderIvList();

    var listEl = $('#ivList');
    listEl.addEventListener('click', function (e) {
      var mark = e.target.closest('.iv-mark');
      if (mark) {
        var cardM = mark.closest('.iv-q');
        var mid = cardM.getAttribute('data-id');
        if (ivDone[mid]) delete ivDone[mid]; else ivDone[mid] = true;
        saveIvDone();
        var nowDone = !!ivDone[mid];
        cardM.classList.toggle('learned', nowDone);
        mark.classList.toggle('on', nowDone);
        mark.textContent = nowDone ? '✓ مرورش کردم' : 'علامت «مرورش کردم»';
        updateIvProgress();
        if (ivState.todo) renderIvList();
        return;
      }
      var head = e.target.closest('.iv-head');
      if (head) {
        var card = head.closest('.iv-q');
        var id = card.getAttribute('data-id');
        var willOpen = !card.classList.contains('open');
        card.classList.toggle('open', willOpen);
        head.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        ivState.open[id] = willOpen;
      }
    });

    var queryEl = $('#ivQuery');
    queryEl.addEventListener('input', function () {
      ivState.query = queryEl.value;
      renderIvList();
    });
    var todoEl = $('#ivTodo');
    todoEl.addEventListener('change', function () {
      ivState.todo = todoEl.checked;
      renderIvList();
    });

    function setIvCat(id) {
      ivState.cat = id;
      Array.prototype.forEach.call(document.querySelectorAll('#ivChips .iv-chip'), function (b) {
        b.classList.toggle('active', b.getAttribute('data-cat') === id);
      });
      Array.prototype.forEach.call(document.querySelectorAll('#ivToc button[data-toc]'), function (b) {
        b.classList.toggle('active', b.getAttribute('data-toc') === id);
      });
      try { history.replaceState(null, '', '#/interview' + (id === 'all' ? '' : '/' + id)); } catch (err) {}
      renderIvList();
      var top = $('.iv-controls');
      if (top && top.scrollIntoView) { try { top.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err2) {} }
    }
    $('#ivChips').addEventListener('click', function (e) {
      var b = e.target.closest('.iv-chip');
      if (b) setIvCat(b.getAttribute('data-cat'));
    });
    $('#ivToc').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-toc]');
      if (b) setIvCat(b.getAttribute('data-toc'));
    });
  }

  /* ================= ALGORITHMS ================= */
  function algoMatches(it) {
    if (algoState.todo && algoDone[it.slug]) return false;
    if (algoState.cat !== 'all' && it.catId !== algoState.cat) return false;
    var qy = algoState.query.trim().toLowerCase().replace(/\u200c/g, '');
    if (qy) {
      var words = qy.split(/\s+/);
      if (!words.every(function (w) { return it.plainN.indexOf(w) !== -1; })) return false;
    }
    return true;
  }

  function algoCardHtml(it) {
    var lvl = it.lvl || 'mid';
    var isDone = !!algoDone[it.slug];
    var tags = (it.tags || []).slice(0, 3).map(function (t) { return '<span class="iv-tag">#' + t + '</span>'; }).join('');
    return '<a class="algo-card' + (isDone ? ' learned' : '') + '" href="#/algorithms/' + it.slug + '" data-slug="' + it.slug + '">' +
      '<span class="algo-num">' + fa(it.order + 1) + '</span>' +
      '<span class="algo-card-body">' +
        '<span class="algo-card-top"><b class="algo-title">' + it.title + '</b>' + (isDone ? '<span class="algo-done-tag">✓ مرورشده</span>' : '') + '</span>' +
        '<span class="algo-en">' + (it.en || '') + '</span>' +
        '<span class="algo-short">' + it.short + '</span>' +
        '<span class="algo-meta"><span class="tag lvl ' + lvl + '">' + (LEVELS[lvl] || LEVELS.mid) + '</span>' + tags +
          '<span class="algo-cx">⏱ <span dir="ltr">' + it.time + '</span></span><span class="algo-cx">💾 <span dir="ltr">' + it.space + '</span></span></span>' +
      '</span>' +
      '<span class="algo-go">مطالعه ←</span>' +
    '</a>';
  }

  function renderAlgoList() {
    var listEl = $('#algoList');
    if (!listEl) return;
    var html = '';
    var totalShown = 0;
    ALGO_CATS.forEach(function (c) {
      if (algoState.cat !== 'all' && algoState.cat !== c.id) return;
      var items = c.items.filter(algoMatches);
      if (!items.length) return;
      html += '<section class="iv-cat" id="algocat-' + c.id + '">' +
        '<div class="iv-cat-head"><h2>' + c.icon + ' ' + c.title + '</h2><span class="iv-cat-count">' + fa(items.length) + ' الگوریتم</span></div>' +
        '<p class="iv-cat-desc">' + c.desc + '</p>' +
        '<div class="algo-list">' + items.map(function (it) { totalShown++; return algoCardHtml(it); }).join('') + '</div>' +
      '</section>';
    });
    if (!html) html = '<div class="iv-empty"><b>الگوریتمی با این فیلترها پیدا نشد.</b><p>عبارت جست‌وجو را کوتاه‌تر کن یا فیلترها را بردار.</p></div>';
    listEl.innerHTML = html;
    var metaEl = $('#algoListMeta');
    if (metaEl) {
      var qy = algoState.query.trim();
      metaEl.textContent = fa(totalShown) + ' الگوریتم نمایش داده شد' + (qy ? ' برای «' + qy + '»' : '') + (algoState.todo ? ' · فقط مرورنشده‌ها' : '');
    }
  }

  function updateAlgoProgress() {
    var m = algoMasteredCount();
    var tag = $('#algoDoneTag');
    if (tag) tag.textContent = 'مرورشده: ' + fa(m) + ' از ' + fa(ALGO_ALL.length);
    var prog = $('#algoSideProg');
    if (prog) prog.textContent = fa(m) + ' از ' + fa(ALGO_ALL.length);
    var bar = $('#algoSideBar');
    if (bar) bar.style.width = (ALGO_ALL.length ? (m / ALGO_ALL.length) * 100 : 0) + '%';
    ALGO_CATS.forEach(function (c) {
      var el = $('#algotoc-' + c.id);
      if (el) el.textContent = fa(c.items.filter(function (it) { return algoDone[it.slug]; }).length) + '/' + fa(c.items.length);
    });
    renderSideAlgo();
  }

  function renderAlgos(catId) {
    unmountDemo();
    state.view = 'algos';
    state.lessonId = null;
    closeSidebar();
    var cat = ALGO_CATS.filter(function (c) { return c.id === catId; })[0] || null;
    algoState.cat = cat ? cat.id : 'all';
    algoState.query = '';
    algoState.todo = false;
    document.title = (cat ? cat.title + ' — ' : '') + 'الگوریتم‌های مصاحبه و شبه‌کد — Frontend Visualized';
    renderSidebar();

    var mastered = algoMasteredCount();
    var guide = window.ALGO_GUIDE;
    var toc = '<li><button class="' + (algoState.cat === 'all' ? 'active' : '') + '" data-toc="all">همه‌ی الگوریتم‌ها <small>' + fa(ALGO_ALL.length) + '</small></button></li>' +
      ALGO_CATS.map(function (c) {
        var d = c.items.filter(function (it) { return algoDone[it.slug]; }).length;
        return '<li><button class="' + (algoState.cat === c.id ? 'active' : '') + '" data-toc="' + c.id + '">' + c.icon + ' ' + c.title + ' <small id="algotoc-' + c.id + '">' + fa(d) + '/' + fa(c.items.length) + '</small></button></li>';
      }).join('');
    var chips = '<button class="iv-chip' + (algoState.cat === 'all' ? ' active' : '') + '" data-cat="all">همه <small>' + fa(ALGO_ALL.length) + '</small></button>' +
      ALGO_CATS.map(function (c) {
        return '<button class="iv-chip' + (algoState.cat === c.id ? ' active' : '') + '" data-cat="' + c.id + '">' + c.icon + ' ' + c.title + ' <small>' + fa(c.items.length) + '</small></button>';
      }).join('');

    var html = '<div class="lesson-wrap iv-wrap"><article class="lesson iv-page">' +
      '<nav class="crumbs"><a href="#/">خانه</a><span class="sep">/</span>' + (cat ? '<a href="#/algorithms">الگوریتم‌های مصاحبه</a><span class="sep">/</span><span>' + cat.title + '</span>' : '<span>الگوریتم‌های مصاحبه</span>') + '</nav>' +
      '<header class="lesson-head">' +
        '<div class="lesson-tags">' +
          '<span class="tag">🧠 ' + fa(ALGO_ALL.length) + ' الگوریتم</span>' +
          '<span class="tag">' + fa(ALGO_CATS.length) + ' دسته</span>' +
          '<span class="tag">شبه‌کد + کد جاوااسکریپت</span>' +
          '<span class="tag" id="algoDoneTag">مرورشده: ' + fa(mastered) + ' از ' + fa(ALGO_ALL.length) + '</span>' +
        '</div>' +
        '<h1>الگوریتم‌های احتمالی مصاحبه و شبه‌کد کامل</h1>' +
        '<p class="lead">هر الگوریتمی که در مصاحبه‌های فرانت‌اند، فول‌استک و مهندسی نرم‌افزار پرتکرار است، با یک ساختار ثابت: صورت مسئله، شهود و ایده، مراحل حل، شبه‌کد کامل، پیاده‌سازی جاوااسکریپت، پیچیدگی، مثال گام‌به‌گام، اشتباهات رایج و سؤال‌های بعدی. اول خودت شبه‌کد را روی کاغذ بنویس، بعد با پاسخ مقایسه کن.</p>' +
      '</header>' +
      (guide ? '<details class="iv-guide"><summary><span class="iv-gi">📋</span><span class="iv-gt"><b>' + guide.title + '</b><small>' + guide.lead + '</small></span><span class="iv-chev">◀</span></summary><div class="iv-guide-body prose">' + guide.sections.map(function (s) { return '<h3>' + s.t + '</h3>' + s.h; }).join('') + '</div></details>' : '') +
      '<div class="iv-controls">' +
        '<div class="iv-search"><span>🔍</span><input id="algoQuery" type="search" placeholder="جست‌وجو در الگوریتم‌ها، شبه‌کد و کد… (مثلاً: two sum، پنجره، دیجسترا، DP)" autocomplete="off" aria-label="جست‌وجو در الگوریتم‌ها" /></div>' +
        '<label class="iv-todo"><input type="checkbox" id="algoTodo"><span>فقط مرورنشده‌ها</span></label>' +
      '</div>' +
      '<div class="iv-chips" id="algoChips">' + chips + '</div>' +
      '<p class="iv-listmeta" id="algoListMeta"></p>' +
      '<div id="algoList" class="algo-cats"></div>' +
      '<div class="lesson-foot"><div class="lf-links"><a class="lf-link" href="#/interview/coding">💻 چالش‌های کدنویسی فرانت‌اند</a><a class="lf-link" href="#/interview">🎯 بانک سؤالات مصاحبه</a></div></div>' +
    '</article>' +
    '<aside class="lesson-aside">' +
      '<div class="aside-card"><h4>دسته‌ها</h4><ol class="toc iv-toc" id="algoToc">' + toc + '</ol></div>' +
      '<div class="aside-card aside-tip"><b>💡 روش مطالعه‌ی درست</b><p>برای هر الگوریتم اول فقط صورت مسئله را بخوان، سعی کن شبه‌کد را خودت بنویسی، بعد «شبه‌کد کامل» را باز کن. هر الگوریتم را که بدون نگاه کردن می‌توانی بنویسی، «مرورش کردم» بزن.</p></div>' +
      '<div class="aside-card aside-meta"><div class="row"><span>پیشرفت مرور</span><b id="algoSideProg">' + fa(mastered) + ' از ' + fa(ALGO_ALL.length) + '</b></div><div class="iv-sidebar-bar"><i id="algoSideBar" style="width:' + (ALGO_ALL.length ? (mastered / ALGO_ALL.length) * 100 : 0) + '%"></i></div></div>' +
    '</aside></div>';
    main.innerHTML = html;
    window.scrollTo(0, 0);
    renderAlgoList();

    var queryEl = $('#algoQuery');
    queryEl.addEventListener('input', function () {
      algoState.query = queryEl.value;
      renderAlgoList();
    });
    var todoEl = $('#algoTodo');
    todoEl.addEventListener('change', function () {
      algoState.todo = todoEl.checked;
      renderAlgoList();
    });
    function setAlgoCat(id) {
      algoState.cat = id;
      Array.prototype.forEach.call(document.querySelectorAll('#algoChips .iv-chip'), function (b) {
        b.classList.toggle('active', b.getAttribute('data-cat') === id);
      });
      Array.prototype.forEach.call(document.querySelectorAll('#algoToc button[data-toc]'), function (b) {
        b.classList.toggle('active', b.getAttribute('data-toc') === id);
      });
      try { history.replaceState(null, '', '#/algorithms' + (id === 'all' ? '' : '/' + id)); } catch (err) {}
      renderAlgoList();
      var top = $('.iv-controls');
      if (top && top.scrollIntoView) { try { top.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err2) {} }
    }
    $('#algoChips').addEventListener('click', function (e) {
      var b = e.target.closest('.iv-chip');
      if (b) setAlgoCat(b.getAttribute('data-cat'));
    });
    $('#algoToc').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-toc]');
      if (b) setAlgoCat(b.getAttribute('data-toc'));
    });
  }

  function fallbackCopy(txt) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {}
  }

  function renderAlgo(slug) {
    var it = ALGO_BY_SLUG[slug];
    if (!it) { renderAlgos('all'); return; }
    unmountDemo();
    state.view = 'algo';
    state.lessonId = null;
    closeSidebar();
    document.title = it.title + ' — الگوریتم‌های مصاحبه — Frontend Visualized';
    renderSidebar();

    var c = it.cat;
    var isDone = !!algoDone[it.slug];
    var idx = ALGO_ALL.indexOf(it);
    var prev = ALGO_ALL[idx - 1], next = ALGO_ALL[idx + 1];
    var sib = c.items.filter(function (x) { return x.slug !== it.slug; });
    var mastered = algoMasteredCount();

    var cx = '<div class="algo-cxgrid"><div class="algo-cxbox"><small>پیچیدگی زمانی</small><b dir="ltr">' + it.time + '</b></div><div class="algo-cxbox"><small>پیچیدگی مکانی</small><b dir="ltr">' + it.space + '</b></div></div>';
    function listHtml(arr) { return '<ul>' + (arr || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
    var secs = [
      { id: 'problem', n: 'صورت مسئله', t: '📌 صورت مسئله', h: it.problem },
      { id: 'idea', n: 'شهود و ایده', t: '💡 شهود و ایده‌ی اصلی', h: it.idea },
      { id: 'steps', n: 'مراحل حل', t: '🧭 مراحل حل قدم‌به‌قدم', h: '<ol class="algo-steps">' + it.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' },
      { id: 'pseudo', n: 'شبه‌کد کامل', t: '📝 شبه‌کد کامل', h: '<pre data-lang="pseudocode"><code>' + escHtml(it.pseudo) + '</code></pre>', btn: '<button class="algo-copy" type="button" data-copy="pseudo">کپی شبه‌کد</button>' },
      { id: 'js', n: 'کد جاوااسکریپت', t: '💻 پیاده‌سازی در جاوااسکریپت', h: '<pre data-lang="js"><code>' + escHtml(it.js) + '</code></pre>', btn: '<button class="algo-copy" type="button" data-copy="js">کپی کد</button>' },
      { id: 'complexity', n: 'پیچیدگی', t: '📊 پیچیدگی زمانی و مکانی', h: cx + it.complexity },
      it.trace ? { id: 'trace', n: 'مثال گام‌به‌گام', t: '🔎 مثال گام‌به‌گام', h: it.trace } : null,
      { id: 'pitfalls', n: 'اشتباهات رایج', t: '⚠️ اشتباهات رایج و حالت‌های لبه', h: listHtml(it.pitfalls) },
      { id: 'variants', n: 'سؤال‌های بعدی', t: '🔁 سؤال‌های بعدی و تغییرات مصاحبه', h: listHtml(it.variants) }
    ].filter(Boolean);

    var secsHtml = secs.map(function (s) {
      return '<section class="algo-sec" id="sec-' + s.id + '"><div class="algo-sec-head"><h2>' + s.t + '</h2>' + (s.btn || '') + '</div><div class="prose algo-sec-body">' + s.h + '</div></section>';
    }).join('');

    var html = '<div class="lesson-wrap iv-wrap"><article class="lesson algo-page">' +
      '<nav class="crumbs"><a href="#/">خانه</a><span class="sep">/</span><a href="#/algorithms">الگوریتم‌های مصاحبه</a><span class="sep">/</span><a href="#/algorithms/' + c.id + '">' + c.title + '</a><span class="sep">/</span><span>' + it.title + '</span></nav>' +
      '<header class="lesson-head">' +
        '<div class="lesson-tags">' +
          '<span class="tag">' + c.icon + ' ' + c.title + '</span>' +
          '<span class="tag lvl ' + (it.lvl || 'mid') + '">' + (LEVELS[it.lvl] || LEVELS.mid) + '</span>' +
          '<span class="tag">⏱ <span dir="ltr">' + it.time + '</span></span>' +
          '<span class="tag">💾 <span dir="ltr">' + it.space + '</span></span>' +
          '<span class="tag">الگوریتم ' + fa(it.order + 1) + ' از ' + fa(ALGO_ALL.length) + '</span>' +
        '</div>' +
        '<h1>' + it.title + '</h1>' +
        (it.en ? '<p class="algo-entitle">' + it.en + '</p>' : '') +
        '<p class="lead">' + it.short + '</p>' +
      '</header>' +
      secsHtml +
      '<div class="algo-markbar"><b>این الگوریتم را می‌توانی بدون نگاه نوشتن؟</b><button class="iv-mark algo-mark' + (isDone ? ' on' : '') + '" id="algoMarkMain" type="button">' + (isDone ? '✓ مرورش کردم' : 'علامت «مرورش کردم»') + '</button></div>' +
      '<div class="algo-prevnext">' +
        (prev ? '<a class="lf-link" href="#/algorithms/' + prev.slug + '">→ ' + prev.title + '</a>' : '<a class="lf-link" href="#/algorithms">→ همه‌ی الگوریتم‌ها</a>') +
        (next ? '<a class="lf-link" href="#/algorithms/' + next.slug + '">' + next.title + ' ←</a>' : '<a class="lf-link" href="#/algorithms">همه‌ی الگوریتم‌ها ←</a>') +
      '</div>' +
      '<div class="lesson-foot"><div class="lf-links"><a class="lf-link" href="#/algorithms">📚 فهرست الگوریتم‌ها</a><a class="lf-link" href="#/interview/coding">💻 چالش‌های کدنویسی فرانت‌اند</a><a class="lf-link" href="#/interview">🎯 بانک سؤالات مصاحبه</a></div></div>' +
    '</article>' +
    '<aside class="lesson-aside">' +
      '<div class="aside-card"><h4>در این الگوریتم</h4><ol class="toc iv-toc algo-toc">' + secs.map(function (s) { return '<li><button type="button" data-sec="' + s.id + '">' + s.n + '</button></li>'; }).join('') + '</ol></div>' +
      '<div class="aside-card aside-meta"><div class="row"><span>وضعیت مرور</span><b id="algoSideProg">' + fa(mastered) + ' از ' + fa(ALGO_ALL.length) + '</b></div><div class="iv-sidebar-bar"><i id="algoSideBar" style="width:' + (ALGO_ALL.length ? (mastered / ALGO_ALL.length) * 100 : 0) + '%"></i></div><button class="iv-mark algo-mark' + (isDone ? ' on' : '') + '" id="algoMark" type="button">' + (isDone ? '✓ مرورش کردم' : 'علامت «مرورش کردم»') + '</button></div>' +
      '<div class="aside-card"><h4>سایر الگوریتم‌های ' + c.title + '</h4><ol class="toc iv-toc algo-sib">' + sib.map(function (x) { return '<li><a href="#/algorithms/' + x.slug + '" class="algo-sib-link' + (algoDone[x.slug] ? ' done' : '') + '">' + x.title + '</a></li>'; }).join('') + '</ol></div>' +
      '<div class="aside-card aside-tip"><b>💡 در مصاحبه</b><p>اول شبه‌کد را بلند توضیح بده، بعد کد بزن. نام متغیرها را گویا انتخاب کن و در پایان پیچیدگی و حالت‌های لبه را خودت بگو.</p></div>' +
    '</aside></div>';
    main.innerHTML = html;
    window.scrollTo(0, 0);

    var wrap = $('.lesson-wrap', main);
    wrap.addEventListener('click', function (e) {
      var cp = e.target.closest('.algo-copy');
      if (cp) {
        var codeEl = $('#sec-' + cp.getAttribute('data-copy') + ' code');
        if (!codeEl) return;
        var txt = codeEl.textContent;
        var ok = function () { toast('کپی شد ✓'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(ok, function () { fallbackCopy(txt); ok(); });
        } else { fallbackCopy(txt); ok(); }
        return;
      }
      var tb = e.target.closest('[data-sec]');
      if (tb) {
        var target = $('#sec-' + tb.getAttribute('data-sec'));
        if (target && target.scrollIntoView) { try { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) {} }
        return;
      }
      var mk = e.target.closest('.algo-mark');
      if (mk) {
        if (algoDone[it.slug]) delete algoDone[it.slug]; else algoDone[it.slug] = true;
        saveAlgoDone();
        var now = !!algoDone[it.slug];
        Array.prototype.forEach.call(wrap.querySelectorAll('.algo-mark'), function (b) {
          b.classList.toggle('on', now);
          b.textContent = now ? '✓ مرورش کردم' : 'علامت «مرورش کردم»';
        });
        updateAlgoProgress();
      }
    });
  }

  /* ================= SEARCH ================= */
  var modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'searchModal';
  modal.innerHTML =
    '<div class="modal-card" role="dialog" aria-modal="true" aria-label="جستجو">' +
      '<div class="modal-input"><span>🔍</span><input id="searchInput" type="text" placeholder="نام درس یا مفهوم را بنویس… (مثلاً: کلوزر، Event Loop، هوک)" autocomplete="off" /><kbd>Esc</kbd></div>' +
      '<ul class="results" id="searchResults"></ul>' +
      '<div class="modal-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> جابه‌جایی</span><span><kbd>Enter</kbd> رفتن به درس</span><span><kbd>Esc</kbd> بستن</span></div>' +
    '</div>';
  document.body.appendChild(modal);

  var searchIndex = LESSONS.map(function (l) {
    var extra = (l.tags || []).join(' ') + ' ' + (l.sections || []).map(function (s) { return s.t; }).join(' ');
    return { kind: 'lesson', lesson: l, title: l.title, text: (l.title + ' ' + (l.summary || '') + ' ' + l.module.title + ' ' + extra).toLowerCase() };
  });
  EXPLORER_TITLES.forEach(function (t, i) {
    searchIndex.push({ kind: 'explorer', n: i + 1, title: t, text: (t + ' آزمایشگاه عمیق').toLowerCase() });
  });
  searchIndex.forEach(function (x) { x.norm = x.text.replace(/\u200c/g, ''); });
  var indexedBanks = {};
  function indexBankInSearch(kind) {
    if (indexedBanks[kind]) return;
    indexedBanks[kind] = true;
    if (kind === 'interview') {
      IV_ALL.forEach(function (it) {
        searchIndex.push({ kind: 'iv', iv: it, title: it.q, text: (it.q + ' ' + it.cat.title + ' ' + (it.tags || []).join(' ')).toLowerCase() });
      });
    } else {
      ALGO_ALL.forEach(function (it) {
        searchIndex.push({ kind: 'algo', algo: it, title: it.title, text: it.plain });
      });
    }
    searchIndex.forEach(function (x) { if (!x.norm) x.norm = x.text.replace(/\u200c/g, ''); });
    if (modal.classList.contains('open')) renderResults($('#searchInput').value);
  }
  var selIdx = 0, currentResults = [];

  function openSearch() {
    loadBank('interview').catch(function () {});
    loadBank('algorithms').catch(function () {});
    modal.classList.add('open');
    var inp = $('#searchInput');
    inp.value = '';
    renderResults('');
    setTimeout(function () { inp.focus(); }, 30);
  }
  function closeSearch() { modal.classList.remove('open'); }

  function renderResults(q) {
    var query = q.trim().toLowerCase().replace(/\u200c/g, '');
    var res;
    if (!query) {
      res = searchIndex.filter(function (it) { return it.kind === 'lesson'; }).slice(0, 8);
    } else {
      var words = query.split(/\s+/).filter(Boolean);
      res = searchIndex.filter(function (it) {
        return words.every(function (w) { return it.norm.indexOf(w) !== -1; });
      }).sort(function (a, b) {
        var aTitle = (a.kind === 'iv' ? a.iv.q : a.kind === 'algo' ? a.algo.title : a.kind === 'explorer' ? a.title : a.lesson.title).toLowerCase().replace(/\u200c/g, '');
        var bTitle = (b.kind === 'iv' ? b.iv.q : b.kind === 'algo' ? b.algo.title : b.kind === 'explorer' ? b.title : b.lesson.title).toLowerCase().replace(/\u200c/g, '');
        var at = aTitle.indexOf(query) !== -1 ? 0 : 1;
        var bt = bTitle.indexOf(query) !== -1 ? 0 : 1;
        var ao = a.kind === 'iv' ? 1000 + a.iv.order : a.kind === 'algo' ? 2000 + a.algo.order : a.kind === 'explorer' ? 3000 + a.n : a.lesson.order;
        var bo = b.kind === 'iv' ? 1000 + b.iv.order : b.kind === 'algo' ? 2000 + b.algo.order : b.kind === 'explorer' ? 3000 + b.n : b.lesson.order;
        return at - bt || ao - bo;
      });
    }
    currentResults = res.slice(0, 9);
    selIdx = 0;
    var ul = $('#searchResults');
    if (!currentResults.length) {
      ul.innerHTML = '<li class="empty">چیزی پیدا نشد. کلمه دیگری را امتحان کن.</li>';
      return;
    }
    ul.innerHTML = currentResults.map(function (it, idx) {
      if (it.kind === 'iv') {
        return '<li><button data-kind="iv" data-id="' + it.iv.id + '" class="' + (idx === 0 ? 'sel' : '') + '">' +
          '<span class="r-ico">🎯</span>' +
          '<span class="r-body"><b>' + it.iv.q + '</b><small>' + it.iv.cat.title + '</small></span>' +
          '<span class="r-mod">سؤال مصاحبه</span></button></li>';
      }
      if (it.kind === 'algo') {
        return '<li><button data-kind="algo" data-id="' + it.algo.slug + '" class="' + (idx === 0 ? 'sel' : '') + '">' +
          '<span class="r-ico">🧠</span>' +
          '<span class="r-body"><b>' + it.algo.title + '</b><small>' + it.algo.cat.title + ' · زمان ' + it.algo.time + '</small></span>' +
          '<span class="r-mod">الگوریتم</span></button></li>';
      }
      if (it.kind === 'explorer') {
        return '<li><button data-kind="explorer" data-id="' + it.n + '" class="' + (idx === 0 ? 'sel' : '') + '">' +
          '<span class="r-ico">🔬</span>' +
          '<span class="r-body"><b>' + it.title + '</b><small>درس ' + fa(it.n) + ' آزمایشگاه عمیق</small></span>' +
          '<span class="r-mod">آزمایشگاه عمیق</span></button></li>';
      }
      var l = it.lesson;
      return '<li><button data-kind="lesson" data-id="' + l.id + '" class="' + (idx === 0 ? 'sel' : '') + '">' +
        '<span class="r-ico">' + (done.has(l.id) ? '✓' : '📘') + '</span>' +
        '<span class="r-body"><b>' + l.title + '</b><small>' + l.summary + '</small></span>' +
        '<span class="r-mod">' + l.module.title + '</span></button></li>';
    }).join('');
  }

  function selectSearch(idx) {
    var btns = modal.querySelectorAll('#searchResults button');
    if (!btns.length) return;
    selIdx = (idx + btns.length) % btns.length;
    btns.forEach(function (b, i) { b.classList.toggle('sel', i === selIdx); });
    btns[selIdx].scrollIntoView({ block: 'nearest' });
  }
  function gotoFromSearch(kind, id) {
    closeSearch();
    if (kind === 'explorer') { location.href = 'explorer.html?lesson=' + id; return; }
    if (kind === 'iv') {
      pendingIvOpen = id;
      if (state.view === 'interview') renderInterview('all');
      else location.hash = '#/interview';
      return;
    }
    if (kind === 'algo') {
      var target = '#/algorithms/' + id;
      if (location.hash === target) withBank('algorithms', function () { renderAlgo(id); });
      else location.hash = target;
      return;
    }
    if (state.view === 'lesson' && state.lessonId === id) { renderLesson(id, 0); }
    else { location.hash = '#/lesson/' + id; }
  }
  $('#searchResults').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]');
    if (b) gotoFromSearch(b.getAttribute('data-kind'), b.getAttribute('data-id'));
  });
  $('#searchOpen').addEventListener('click', openSearch);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeSearch(); });

  var searchInput = $('#searchInput');
  searchInput.addEventListener('input', function () { renderResults(searchInput.value); });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); selectSearch(selIdx + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); selectSearch(selIdx - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (currentResults[selIdx]) { var it = currentResults[selIdx]; gotoFromSearch(it.kind, it.kind === 'iv' ? it.iv.id : it.kind === 'algo' ? it.algo.slug : it.kind === 'explorer' ? it.n : it.lesson.id); } }
  });

  /* ================= KEYS ================= */
  document.addEventListener('keydown', function (e) {
    var key = e.key;
    if ((e.ctrlKey || e.metaKey) && key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
    if (modal.classList.contains('open')) {
      if (key === 'Escape') { e.preventDefault(); closeSearch(); }
      return;
    }
    var tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (state.view !== 'lesson') return;
    if (key === 'ArrowLeft') { e.preventDefault(); goStep(state.step + 1); }
    else if (key === 'ArrowRight') { e.preventDefault(); goStep(state.step - 1); }
  });

  /* ================= ROUTER ================= */
  function route() {
    var h = (location.hash || '').replace(/^#/, '');
    var m = /^\/lesson\/([\w-]+)/.exec(h);
    var ex = /^\/exam\/([\w-]+)/.exec(h);
    var iv = /^\/interview(?:\/([\w-]+))?$/.exec(h);
    var alg = /^\/algorithms(?:\/([\w-]+))?$/.exec(h);
    if (alg) withBank('algorithms', function () {
      if (ALGO_BY_SLUG[alg[1]]) renderAlgo(alg[1]);
      else renderAlgos(alg[1] && ALGO_CATS.some(function (x) { return x.id === alg[1]; }) ? alg[1] : 'all');
    });
    else if (iv) withBank('interview', function () { renderInterview(iv[1] || 'all'); });
    else if (ex && (ex[1] === 'final' || MODULES.some(function (x) { return x.id === ex[1]; }))) renderExam(ex[1]);
    else if (m && BY_ID[m[1]]) renderLesson(m[1], 0);
    else { renderHome(); renderSidebar(); }
  }
  window.addEventListener('hashchange', route);

  syncThemeBtn();
  renderSidebar();
  route();
})();
