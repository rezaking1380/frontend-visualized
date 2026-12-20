(function () {
  'use strict';
  var F = function (n) { try { return Number(n).toLocaleString('fa-IR'); } catch (e) { return String(n); } };
  var DEMOS = {};

  /* ========================================================
     1) HTTP flow
  ======================================================== */
  DEMOS['http-flow'] = {
    title: 'سفر یک درخواست HTTP',
    desc: 'دکمه را بزن و ببین درخواست تو از مرورگر تا سرور و برگشت چه مراحلی را طی می‌کند.',
    mount: function (el) {
      var nodes = [
        { i: '💻', n: 'مرورگر', s: 'تو آدرس را زدی' },
        { i: '🧭', n: 'DNS', s: 'دامنه ← IP' },
        { i: '🤝', n: 'TCP + TLS', s: 'اتصال امن' },
        { i: '📨', n: 'درخواست', s: 'GET /index.html' },
        { i: '🖥️', n: 'سرور', s: 'پردازش درخواست' },
        { i: '📦', n: 'پاسخ', s: '200 OK + HTML' },
        { i: '🎨', n: 'رندر', s: 'ساخت صفحه' }
      ];
      var notes = [
        'مرورگر آدرس را تجزیه می‌کند: پروتکل، دامنه و مسیر را جدا می‌کند.',
        'DNS دامنه را به یک IP تبدیل می‌کند (مثلاً 142.250.74.14).',
        'اتصال TCP برقرار و TLS Handshake انجام می‌شود تا کانال امن شود.',
        'مرورگر درخواست HTTP می‌فرستد: متد، مسیر، هدرها و کوکی‌ها.',
        'سرور درخواست را پردازش می‌کند: مثلاً داده را از دیتابیس می‌خواند.',
        'پاسخ برمی‌گردد: کد وضعیت، هدرها (از جمله Cache-Control) و بدنه HTML.',
        'مرورگر HTML را پارس و صفحه را رندر می‌کند.'
      ];
      el.innerHTML =
        '<div class="d-flow">' + nodes.map(function (n, i) {
          return '<div class="d-flow-node" data-i="' + i + '"><span class="fi">' + n.i + '</span><b>' + n.n + '</b><small>' + n.s + '</small></div>' +
            (i < nodes.length - 1 ? '<span class="d-flow-arrow">→</span>' : '');
        }).join('') + '</div>' +
        '<p class="d-note" id="hfNote">دکمه «ارسال درخواست» را بزن تا سفر شروع شود.</p>' +
        '<div class="d-row"><button class="d-btn primary" id="hfRun">ارسال درخواست ▶</button></div>';

      var nodeEls = Array.prototype.slice.call(el.querySelectorAll('.d-flow-node'));
      var note = el.querySelector('#hfNote'), btn = el.querySelector('#hfRun');
      var timer = null;
      function clear() { if (timer) { clearInterval(timer); timer = null; } }
      function run() {
        clear();
        btn.disabled = true;
        nodeEls.forEach(function (n) { n.classList.remove('active', 'done'); });
        var i = 0;
        function paint() {
          nodeEls.forEach(function (n, idx) {
            n.classList.toggle('active', idx === i);
            n.classList.toggle('done', idx < i);
          });
          if (i < notes.length) note.innerHTML = '<b>مرحله ' + F(i + 1) + ' از ' + F(notes.length) + ':</b> ' + notes[i];
        }
        paint();
        timer = setInterval(function () {
          i++;
          if (i >= nodeEls.length) {
            clear();
            nodeEls.forEach(function (n) { n.classList.remove('active'); n.classList.add('done'); });
            note.innerHTML = '<b>✅ تمام شد!</b> صفحه نمایش داده شد. کل این سفر معمولاً کمتر از یک ثانیه طول می‌کشد.';
            btn.disabled = false;
            return;
          }
          paint();
        }, 850);
      }
      btn.addEventListener('click', run);
      return clear;
    }
  };

  /* ========================================================
     2) Render pipeline
  ======================================================== */
  DEMOS['render-pipeline'] = {
    title: 'از HTML تا پیکسل‌های روی صفحه',
    desc: 'مرحله‌به‌مرحله ببین مرورگر چطور یک فایل متنی را به صفحه‌ی قابل دیدن تبدیل می‌کند.',
    mount: function (el) {
      var pills = ['HTML', 'DOM', 'CSSOM', 'Render Tree', 'Layout', 'Paint', 'Composite'];
      var steps = [
        { on: [0, 1], t: 'پارس HTML ← ساخت DOM', d: 'مرورگر HTML را تکه‌تکه (Tokenize) می‌خواند و یک درخت از عناصر می‌سازد: DOM.' },
        { on: [2], t: 'پارس CSS ← ساخت CSSOM', d: 'استایل‌ها (فایل‌های CSS، تگ style و استایل درون‌خطی) به درخت قوانین CSSOM تبدیل می‌شوند.' },
        { on: [3], t: 'ترکیب ← Render Tree', d: 'DOM و CSSOM با هم ترکیب می‌شوند. عناصری مثل head و script و عناصر display:none وارد درخت رندر نمی‌شوند.' },
        { on: [4], t: 'Layout (Reflow)', d: 'مرورگر جای دقیق و اندازه‌ی هر جعبه را روی صفحه حساب می‌کند.' },
        { on: [5], t: 'Paint', d: 'پیکسل‌ها رنگ می‌شوند: متن، پس‌زمینه، حاشیه، سایه و تصاویر روی لایه‌ها کشیده می‌شوند.' },
        { on: [6], t: 'Composite', d: 'لایه‌ها روی GPU کنار هم قرار می‌گیرند و فریم نهایی روی نمایشگر می‌رود.' }
      ];
      el.innerHTML =
        '<div class="d-pipe">' + pills.map(function (p, i) {
          return '<span data-p="' + i + '">' + p + '</span>' + (i < pills.length - 1 ? '<i>→</i>' : '');
        }).join('') + '</div>' +
        '<div class="d-pipe-card" id="rpCard"></div>' +
        '<div class="d-row" style="margin-top:12px"><button class="d-btn" id="rpPrev">→ قبلی</button><button class="d-btn primary" id="rpNext">مرحله بعد ←</button><button class="d-btn" id="rpReset">از اول</button></div>' +
        '<p class="d-note" id="rpNote"></p>';

      var pEls = Array.prototype.slice.call(el.querySelectorAll('.d-pipe span'));
      var card = el.querySelector('#rpCard'), note = el.querySelector('#rpNote');
      var cur = -1;
      function paint(idx) {
        cur = idx;
        if (idx < 0) {
          pEls.forEach(function (p) { p.classList.remove('on', 'done'); });
          card.innerHTML = '<b>آماده‌ای؟</b>روی «مرحله بعد» بزن تا خط لوله رندر را قدم‌به‌قدم ببینی.';
          note.textContent = '';
          return;
        }
        var s = steps[idx];
        pEls.forEach(function (p, i) {
          p.classList.toggle('on', s.on.indexOf(i) !== -1);
          p.classList.toggle('done', s.on.indexOf(i) === -1 && i < s.on[s.on.length - 1]);
        });
        card.innerHTML = '<b>مرحله ' + F(idx + 1) + ' از ' + F(steps.length) + ' — ' + s.t + '</b>' + s.d;
        note.textContent = idx === steps.length - 1 ? 'نکته: تغییر transform و opacity معمولاً فقط Composite را تکرار می‌کند؛ تغییر color یا background باعث Paint (repaint) می‌شود ولی Layout را تکرار نمی‌کند؛ و تغییر width یا font-size کل مسیر Layout و Paint را دوباره اجرا می‌کند — به همین دلیل انیمیشن با transform و opacity سریع‌تر است.' : 'در DevTools → تب Performance می‌توانی همین مراحل را برای سایت‌های واقعی ببینی.';
      }
      el.querySelector('#rpNext').addEventListener('click', function () { if (cur < steps.length - 1) paint(cur + 1); });
      el.querySelector('#rpPrev').addEventListener('click', function () { if (cur > 0) paint(cur - 1); });
      el.querySelector('#rpReset').addEventListener('click', function () { paint(-1); });
      paint(-1);
    }
  };

  /* ========================================================
     3) Cache levels
  ======================================================== */
  DEMOS['cache-levels'] = {
    title: 'کش در چند لایه: چقدر سریع‌تر؟',
    desc: 'کش‌ها را روشن و خاموش کن و ببین درخواست تا کجا پیش می‌رود و چقدر طول می‌کشد.',
    mount: function (el) {
      var layers = [
        { i: '💻', n: 'مرورگر', s: 'کش محلی' },
        { i: '🌍', n: 'CDN', s: 'نزدیک کاربر' },
        { i: '🖥️', n: 'سرور', s: 'کش سرور' },
        { i: '🗄️', n: 'دیتابیس', s: 'کوئری کند' }
      ];
      el.innerHTML =
        '<div class="d-cache-layers">' + layers.map(function (l, i) {
          return '<div class="d-cache-layer" data-i="' + i + '"><span class="ci">' + l.i + '</span><b>' + l.n + '</b><small>' + l.s + '</small></div>';
        }).join('') + '</div>' +
        '<div class="d-switches">' +
          '<label class="d-switch"><input type="checkbox" id="ccBrowser" checked> کش مرورگر</label>' +
          '<label class="d-switch"><input type="checkbox" id="ccCdn" checked> CDN</label>' +
          '<label class="d-switch"><input type="checkbox" id="ccServer" checked> کش سرور</label>' +
        '</div>' +
        '<div class="d-row"><button class="d-btn primary" id="ccRun">ارسال درخواست ▶</button></div>' +
        '<div class="d-cache-result"><b id="ccMs">—</b><span>میلی‌ثانیه</span><em id="ccWhere"></em></div>' +
        '<p class="d-note" id="ccNote">هر لایه‌ای که کش داشته باشد، درخواست را همان‌جا جواب می‌دهد و بقیه مسیر طی نمی‌شود. عددهای میلی‌ثانیه شبیه‌سازی و مثال‌اند، نه اندازه‌گیری واقعی؛ فقط نسبت لایه‌ها مهم است.</p>';

      var layerEls = Array.prototype.slice.call(el.querySelectorAll('.d-cache-layer'));
      var ms = el.querySelector('#ccMs'), where = el.querySelector('#ccWhere'), note = el.querySelector('#ccNote'), btn = el.querySelector('#ccRun');
      var timers = [], running = false;
      function clear() { timers.forEach(clearTimeout); timers = []; }
      function reset() { layerEls.forEach(function (l) { l.classList.remove('on', 'hit', 'miss'); }); ms.textContent = '—'; where.textContent = ''; }
      function run() {
        if (running) return;
        clear(); reset(); running = true; btn.disabled = true;
        var browser = el.querySelector('#ccBrowser').checked, cdn = el.querySelector('#ccCdn').checked, server = el.querySelector('#ccServer').checked;
        var total = 0;
        // plan: hops list of {idx, ms, state, note}
        var plan = [];
        if (browser) {
          plan.push({ idx: 0, ms: 3, state: 'hit', where: 'از کش مرورگر', n: 'مرورگر نسخه‌ی ذخیره‌شده را دارد (Cache-Control). درخواستی به شبکه نرفت!' });
        } else if (cdn) {
          plan.push({ idx: 0, ms: 2, state: 'miss', where: '', n: 'کش مرورگر خالی است؛ درخواست به شبکه می‌رود.' });
          plan.push({ idx: 1, ms: 26, state: 'hit', where: 'از CDN', n: 'CDN نسخه‌ی کش‌شده را از نزدیک‌ترین نقطه به کاربر می‌دهد؛ سرور اصلی درگیر نشد.' });
        } else if (server) {
          plan.push({ idx: 0, ms: 2, state: 'miss', where: '', n: 'کش مرورگر خالی است؛ درخواست به شبکه می‌رود.' });
          plan.push({ idx: 1, ms: 24, state: 'miss', where: '', n: 'CDN خاموش است (یا کش ندارد)؛ درخواست به سرور اصلی می‌رسد.' });
          plan.push({ idx: 2, ms: 30, state: 'hit', where: 'از کش سرور (Redis)', n: 'سرور جواب آماده را از حافظه می‌خواند؛ سرعت خیلی بهتر از دیتابیس است.' });
        } else {
          plan.push({ idx: 0, ms: 2, state: 'miss', where: '', n: 'کش مرورگر خالی است؛ درخواست به شبکه می‌رود.' });
          plan.push({ idx: 1, ms: 24, state: 'miss', where: '', n: 'هیچ CDN‌ای در کار نیست؛ درخواست باید تا سرور اصلی برود.' });
          plan.push({ idx: 2, ms: 28, state: 'miss', where: '', n: 'کش سرور خاموش است؛ سرور باید داده را از دیتابیس بخواند.' });
          plan.push({ idx: 3, ms: 150, state: 'hit', where: 'از دیتابیس', n: 'کوئری روی دیتابیس اجرا شد. کندترین حالت! حالا کش را روشن کن و تفاوت را ببین.' });
        }
        var i = 0;
        function step() {
          var p = plan[i];
          total += p.ms;
          layerEls[p.idx].classList.add('on', p.state);
          ms.textContent = F(total);
          where.textContent = p.where;
          note.innerHTML = p.n;
          if (p.state === 'miss' && plan[i + 1]) {
            timers.push(setTimeout(function () { layerEls[p.idx].classList.remove('on'); }, 600));
          }
          i++;
          if (i < plan.length) {
            timers.push(setTimeout(step, 680));
          } else {
            timers.push(setTimeout(function () {
              running = false; btn.disabled = false;
              layerEls.forEach(function (l) { if (l.classList.contains('hit')) l.classList.remove('on'); });
              note.innerHTML = '<b>جمع تقریبی (شبیه‌سازی): ' + F(total) + ' میلی‌ثانیه</b> — با تغییر کلیدها و ارسال دوباره، اثر هر لایه کش را مقایسه کن.';
            }, 700));
          }
        }
        timers.push(setTimeout(step, 250));
      }
      btn.addEventListener('click', run);
      return function () { clear(); running = true; };
    }
  };

  /* ========================================================
     4) Box model
  ======================================================== */
  DEMOS['box-model'] = {
    title: 'مدل جعبه CSS به‌صورت زنده',
    desc: 'اسلایدرها را جابه‌جا کن و ببین padding، border و margin چطور اندازه‌ی جعبه را عوض می‌کنند.',
    mount: function (el) {
      el.innerHTML =
        '<div class="d-box-ctrl">' +
          '<div><div class="row"><span>عرض محتوا (width)</span><b id="bmVw">160px</b></div><input class="d-slider" id="bmW" type="range" min="80" max="220" step="4" value="160"></div>' +
          '<div><div class="row"><span>padding</span><b id="bmVp">16px</b></div><input class="d-slider" id="bmP" type="range" min="0" max="36" step="2" value="16"></div>' +
          '<div><div class="row"><span>border</span><b id="bmVb">4px</b></div><input class="d-slider" id="bmB" type="range" min="0" max="12" step="1" value="4"></div>' +
          '<div><div class="row"><span>margin</span><b id="bmVm">12px</b></div><input class="d-slider" id="bmM" type="range" min="0" max="32" step="2" value="12"></div>' +
        '</div>' +
        '<div class="d-row" style="margin-bottom:10px"><label class="d-flex-check"><input type="checkbox" id="bmSizing"> box-sizing: border-box</label></div>' +
        '<div class="d-box-stage"><div class="d-box-margin" id="bmMargin"><span class="d-tag-lbl">margin</span><div class="d-box-border" id="bmBorder"><span class="d-tag-lbl">border</span><div class="d-box-padding" id="bmPad"><div class="d-box-content" id="bmContent">content</div></div></div></div></div>' +
        '<div class="d-box-out" id="bmOut"></div>' +
        '<div class="d-code" id="bmCode"></div>';

      var S = 0.68;
      var q = function (id) { return el.querySelector('#' + id); };
      var W = q('bmW'), P = q('bmP'), B = q('bmB'), M = q('bmM'), SZ = q('bmSizing');
      var marginEl = q('bmMargin'), borderEl = q('bmBorder'), padEl = q('bmPad'), contentEl = q('bmContent');
      function update() {
        var w = +W.value, p = +P.value, b = +B.value, m = +M.value, bb = SZ.checked;
        q('bmVw').textContent = w + 'px'; q('bmVp').textContent = p + 'px';
        q('bmVb').textContent = b + 'px'; q('bmVm').textContent = m + 'px';
        var content = bb ? Math.max(0, w - 2 * p - 2 * b) : w;
        marginEl.style.padding = (m * S) + 'px';
        borderEl.style.border = (Math.max(1, b * S)) + 'px solid var(--ink-strong)';
        padEl.style.padding = (p * S) + 'px';
        contentEl.style.width = (content * S) + 'px';
        contentEl.style.height = (Math.max(24, content * 0.3) * S) + 'px';
        var borderBox = content + 2 * p + 2 * b;
        var occupied = borderBox + 2 * m;
        q('bmOut').innerHTML = 'عرض محتوا: <b>' + content + 'px</b> · عرض کل جعبه (border-box): <b>' + borderBox + 'px</b> · فضای اشغال‌شده با margin: <b>' + occupied + 'px</b>' +
          (bb ? ' — در border-box، width شامل padding و border هم می‌شود؛ پس محتوا کوچک‌تر شد.' : ' — در content-box، padding و border به width اضافه می‌شوند.');
        q('bmCode').textContent =
          'box-sizing: ' + (bb ? 'border-box' : 'content-box') + ';\n' +
          'width: ' + w + 'px;      /* عرض محتوا: ' + content + 'px */\n' +
          'padding: ' + p + 'px;     border: ' + b + 'px;     margin: ' + m + 'px;\n' +
          '/* عرض کل جعبه = ' + content + ' + ' + (2 * p) + ' + ' + (2 * b) + ' = ' + borderBox + 'px */';
      }
      [W, P, B, M].forEach(function (r) { r.addEventListener('input', update); });
      SZ.addEventListener('change', update);
      update();
    }
  };

  /* ========================================================
     5) Flex playground
  ======================================================== */
  DEMOS['flex-playground'] = {
    title: 'زمین بازی Flexbox',
    desc: 'مقدارها را عوض کن و بلافاصله اثر justify-content، align-items و بقیه را روی جعبه‌ها ببین.',
    mount: function (el) {
      function opts(list, cur) {
        return list.map(function (v) { return '<option value="' + v + '"' + (v === cur ? ' selected' : '') + '>' + v + '</option>'; }).join('');
      }
      el.innerHTML =
        '<div class="d-flex-stage" id="fpStage">' +
          '<div class="d-flex-item">1</div><div class="d-flex-item">2</div><div class="d-flex-item">3</div><div class="d-flex-item">4</div><div class="d-flex-item">5</div>' +
        '</div>' +
        '<div class="d-flex-ctrl">' +
          '<div><label>flex-direction</label><select id="fpDir">' + opts(['row', 'row-reverse', 'column', 'column-reverse'], 'row') + '</select></div>' +
          '<div><label>justify-content</label><select id="fpJust">' + opts(['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'], 'flex-start') + '</select></div>' +
          '<div><label>align-items</label><select id="fpAlign">' + opts(['stretch', 'flex-start', 'center', 'flex-end'], 'stretch') + '</select></div>' +
          '<div><label>gap (<span id="fpGapV">8</span>px)</label><input type="range" id="fpGap" min="0" max="40" step="2" value="8"></div>' +
        '</div>' +
        '<div style="margin-top:9px"><label class="d-flex-check"><input type="checkbox" id="fpWrap"> flex-wrap: wrap</label></div>' +
        '<div class="d-code" id="fpCode"></div>';

      var q = function (id) { return el.querySelector('#' + id); };
      var stage = q('fpStage'), dir = q('fpDir'), just = q('fpJust'), align = q('fpAlign'), gap = q('fpGap'), wrap = q('fpWrap');
      function update() {
        stage.style.flexDirection = dir.value;
        stage.style.justifyContent = just.value;
        stage.style.alignItems = align.value;
        stage.style.gap = gap.value + 'px';
        stage.style.flexWrap = wrap.checked ? 'wrap' : 'nowrap';
        stage.style.alignContent = wrap.checked ? 'flex-start' : 'normal';
        q('fpGapV').textContent = gap.value;
        q('fpCode').textContent =
          '.container {\n  display: flex;\n  flex-direction: ' + dir.value + ';\n  justify-content: ' + just.value +
          ';\n  align-items: ' + align.value + ';\n  gap: ' + gap.value + 'px;\n  flex-wrap: ' + (wrap.checked ? 'wrap' : 'nowrap') + ';\n}';
      }
      [dir, just, align, wrap].forEach(function (c) { c.addEventListener('change', update); });
      gap.addEventListener('input', update);
      update();
    }
  };

  /* ========================================================
     6) Scope chain / closure
  ======================================================== */
  DEMOS['scope-chain'] = {
    title: 'کلوزر (Closure) قدم‌به‌قدم',
    desc: 'دکمه «قدم بعدی» را بزن و ببین تابع inner چطور به متغیر اسکوپ پدرش دسترسی پیدا می‌کند.',
    mount: function (el) {
      var G = 0, O = 1, I = 2;
      var steps = [
        { d: 'موتور جاوااسکریپت اسکریپت را می‌خواند. تابع outer در محیط سراسری (Global) تعریف می‌شود.', active: [1, 0, 0], hot: G, vars: [[['outer', 'ƒ']], [], []], lookup: [], out: '' },
        { d: 'خط const fn = outer() اجرا می‌شود. داخل outer، متغیر a و تابع inner ساخته می‌شوند.', active: [1, 1, 0], hot: O, vars: [[['outer', 'ƒ']], [['a', '"outer"'], ['inner', 'ƒ']], []], lookup: [], out: '' },
        { d: 'outer مقدار inner را برمی‌گرداند و تمام می‌شود؛ اما اسکوپ outer پاک نمی‌شود چون inner به آن ارجاع دارد. همین «به‌خاطر سپردن» یعنی Closure.', active: [1, 1, 0], hot: O, vars: [[['outer', 'ƒ'], ['fn', 'ƒ']], [['a', '"outer"'], ['inner', 'ƒ']], []], lookup: [], out: '' },
        { d: 'حالا fn() صدا زده می‌شود؛ یعنی همان inner اجرا می‌شود و متغیر b ساخته می‌شود.', active: [0, 1, 1], hot: I, vars: [[['outer', 'ƒ'], ['fn', 'ƒ']], [['a', '"outer"'], ['inner', 'ƒ']], [['b', '"inner"']]], lookup: [], out: '' },
        { d: 'برای اجرای console.log(a, b)، موتور اول a را در اسکوپ خودش (inner) می‌گردد؛ نیست. یک پله بالاتر، در outer پیدایش می‌کند.', active: [0, 1, 1], hot: O, vars: [[['outer', 'ƒ'], ['fn', 'ƒ']], [['a', '??'], ['inner', 'ƒ']], [['b', '"inner"']]], lookup: [{ t: 'inner → a؟ ✗', hit: false }, { t: 'outer → a = "outer" ✓', hit: true }], out: '' },
        { d: 'b از inner و a از outer خوانده شد. خروجی چاپ شد: outer inner. تابع inner هنوز به a دسترسی دارد — این همان کلوزر است.', active: [0, 1, 1], hot: -1, vars: [[['outer', 'ƒ'], ['fn', 'ƒ']], [['a', '"outer"'], ['inner', 'ƒ']], [['b', '"inner"']]], lookup: [{ t: 'inner → a؟ ✗', hit: false }, { t: 'outer → a = "outer" ✓', hit: true }], out: 'outer inner' }
      ];
      el.innerHTML =
        '<div class="d-scope-boxes">' +
          '<div class="d-scope" data-s="0"><b>global</b><div class="d-vars"></div></div>' +
          '<div class="d-scope" data-s="1"><b>outer()</b><div class="d-vars"></div></div>' +
          '<div class="d-scope" data-s="2"><b>inner()</b><div class="d-vars"></div></div>' +
        '</div>' +
        '<div class="d-scope-lookup" id="scLookup"></div>' +
        '<div class="d-console" id="scOut"></div>' +
        '<p class="d-note" id="scNote"></p>' +
        '<div class="d-row" style="margin-top:10px"><button class="d-btn" id="scPrev">→ قبلی</button><button class="d-btn primary" id="scNext">قدم بعدی ←</button><button class="d-btn" id="scReset">از اول</button></div>';
      var boxes = Array.prototype.slice.call(el.querySelectorAll('.d-scope'));
      var note = el.querySelector('#scNote'), out = el.querySelector('#scOut'), lookup = el.querySelector('#scLookup');
      var prev = el.querySelector('#scPrev'), next = el.querySelector('#scNext');
      var cur = -1;
      function paint(i) {
        cur = i;
        if (i < 0) {
          boxes.forEach(function (b) { b.classList.remove('alive', 'active'); b.querySelector('.d-vars').innerHTML = ''; });
          lookup.innerHTML = ''; out.textContent = ''; note.textContent = 'روی «قدم بعدی» بزن تا خط‌به‌خط اجرای کد را ببینی.';
          prev.disabled = true; next.disabled = false;
          return;
        }
        var s = steps[i];
        boxes.forEach(function (b, idx) {
          b.classList.toggle('alive', !!s.active[idx]);
          b.classList.toggle('active', s.hot === idx);
          b.querySelector('.d-vars').innerHTML = s.vars[idx].map(function (v) {
            var hot = s.hot === idx && (v[0] === 'a' || v[0] === 'b' || v[0] === 'inner');
            var val = v[1] === '??' ? '؟' : v[1];
            return '<div class="d-var show' + (hot ? ' hot' : '') + '"><span>' + v[0] + '</span> = <span class="v">' + val + '</span></div>';
          }).join('');
        });
        lookup.innerHTML = s.lookup.map(function (l) { return '<span class="' + (l.hit ? 'hit' : '') + '">' + l.t + '</span>'; }).join('');
        out.textContent = s.out;
        note.textContent = s.d;
        prev.disabled = false; next.disabled = i === steps.length - 1;
      }
      next.addEventListener('click', function () { if (cur < steps.length - 1) paint(cur + 1); });
      prev.addEventListener('click', function () { if (cur > 0) paint(cur - 1); });
      el.querySelector('#scReset').addEventListener('click', function () { paint(-1); });
      paint(-1);
    }
  };

  /* ========================================================
     7) Event loop
  ======================================================== */
  DEMOS['event-loop'] = {
    title: 'حلقه رویداد (Event Loop) زنده',
    desc: 'کد را اجرا کن و ترتیب واقعی اجرای console.log، Promise و setTimeout را روی پشته و صف‌ها ببین.',
    mount: function (el) {
      var snaps = [
        { stack: ["console.log('1')"], micro: [], macro: [], active: 'stack', out: [], d: 'کد از بالا اجرا می‌شود. console.log(1) روی پشته (Call Stack) قرار می‌گیرد.' },
        { stack: [], micro: [], macro: [], active: 'stack', out: ['1'], d: 'اجرا شد و از پشته خارج شد ← خروجی: 1' },
        { stack: ["setTimeout(...)"], micro: [], macro: [], active: 'stack', out: ['1'], d: 'setTimeout صدا زده می‌شود؛ مرورگر تایمر را ثبت می‌کند و منتظر نمی‌ماند.' },
        { stack: [], micro: [], macro: ["() => log(2)"], active: 'macro', out: ['1'], d: 'کال‌بک تایمر (حتی با تأخیر ۰) به صف ماکروتسک (Macrotask) می‌رود؛ فعلاً اجرا نمی‌شود.' },
        { stack: ["Promise.then(...)"], micro: [], macro: ["() => log(2)"], active: 'stack', out: ['1'], d: 'callback پرامیس ثبت می‌شود؛ اما این یکی به صف میکروتسک (Microtask) می‌رود.' },
        { stack: [], micro: ["() => log(3)"], macro: ["() => log(2)"], active: 'micro', out: ['1'], d: 'میکروتسک‌ها همیشه اولویت بالاتری از ماکروتسک‌ها دارند.' },
        { stack: ["console.log('4')"], micro: ["() => log(3)"], macro: ["() => log(2)"], active: 'stack', out: ['1'], d: 'آخرین خط کد اصلی هم اجرا می‌شود؛ صف‌ها هنوز دست‌نخورده‌اند.' },
        { stack: [], micro: ["() => log(3)"], macro: ["() => log(2)"], active: 'stack', out: ['1', '4'], d: 'کد اصلی تمام شد و پشته خالی است. حالا نوبت حلقه رویداد (Event Loop) است.' },
        { stack: ["() => log(3)"], micro: [], macro: ["() => log(2)"], active: 'micro', out: ['1', '4'], d: 'حلقه رویداد اول صف میکروتسک را خالی می‌کند: callback پرامیس روی پشته می‌رود.' },
        { stack: [], micro: [], macro: ["() => log(2)"], active: 'micro', out: ['1', '4', '3'], d: 'خروجی: 3. صف میکروتسک تمام شد؛ حالا نوبت ماکروتسک است.' },
        { stack: ["() => log(2)"], micro: [], macro: [], active: 'macro', out: ['1', '4', '3'], d: 'کال‌بک setTimeout از صف ماکروتسک روی پشته می‌رود.' },
        { stack: [], micro: [], macro: [], active: '', out: ['1', '4', '3', '2'], d: 'خروجی نهایی: 1 → 4 → 3 → 2. با این‌که setTimeout قبل از Promise نوشته شده بود، میکروتسک‌ها زودتر اجرا شدند.' }
      ];
      el.innerHTML =
        '<div class="d-code" style="margin:0 0 12px">console.log(\'1\');\nsetTimeout(() => console.log(\'2\'), 0);\nPromise.resolve().then(() => console.log(\'3\'));\nconsole.log(\'4\');</div>' +
        '<div class="d-loop-grid">' +
          '<div class="d-loop-col" data-c="stack"><b>CALL STACK</b><div class="d-loop-items"></div></div>' +
          '<div class="d-loop-col" data-c="micro"><b>MICROTASK QUEUE</b><div class="d-loop-items"></div></div>' +
          '<div class="d-loop-col" data-c="macro"><b>MACROTASK QUEUE</b><div class="d-loop-items"></div></div>' +
        '</div>' +
        '<div class="d-loop-out" id="elOut"></div>' +
        '<p class="d-note" id="elNote">روی «اجرا» بزن تا قدم‌به‌قدم ببینی چه اتفاقی می‌افتد.</p>' +
        '<div class="d-row" style="margin-top:8px"><button class="d-btn primary" id="elRun">اجرا ▶</button><button class="d-btn" id="elReset">بازنشانی</button></div>';

      var cols = {};
      Array.prototype.slice.call(el.querySelectorAll('.d-loop-col')).forEach(function (c) { cols[c.getAttribute('data-c')] = c; });
      var out = el.querySelector('#elOut'), note = el.querySelector('#elNote'), runBtn = el.querySelector('#elRun');
      var timer = null, i = -1;
      function clear() { if (timer) { clearInterval(timer); timer = null; } runBtn.disabled = false; }
      function paint(idx) {
        var s = snaps[idx];
        ['stack', 'micro', 'macro'].forEach(function (k) {
          cols[k].classList.toggle('active', s.active === k);
          cols[k].querySelector('.d-loop-items').innerHTML = s[k].map(function (it) { return '<div class="d-loop-item">' + it.replace(/</g, '&lt;') + '</div>'; }).join('');
        });
        out.textContent = s.out.join('\n');
        note.textContent = s.d;
      }
      function reset() { clear(); i = -1; cols.stack.classList.remove('active'); ['stack', 'micro', 'macro'].forEach(function (k) { cols[k].classList.remove('active'); cols[k].querySelector('.d-loop-items').innerHTML = ''; }); out.textContent = ''; note.textContent = 'روی «اجرا» بزن تا قدم‌به‌قدم ببینی چه اتفاقی می‌افتد.'; }
      function run() {
        clear(); i = 0; paint(0); runBtn.disabled = true;
        timer = setInterval(function () {
          i++;
          if (i >= snaps.length) { clear(); return; }
          paint(i);
          if (i === snaps.length - 1) { clear(); runBtn.disabled = false; }
        }, 1000);
      }
      runBtn.addEventListener('click', run);
      el.querySelector('#elReset').addEventListener('click', reset);
      reset();
      return clear;
    }
  };

  /* ========================================================
     8) Promise states
  ======================================================== */
  DEMOS['promise-states'] = {
    title: 'وضعیت‌های Promise',
    desc: 'روی resolve یا reject بزن و ببین یک Promise چطور از pending به وضعیت نهایی می‌رود.',
    mount: function (el) {
      el.innerHTML =
        '<div class="d-promise-diagram">' +
          '<div class="d-prom-state pending" id="psPending"><b>pending</b><small>در انتظار</small></div>' +
          '<div class="d-prom-arrow"><span id="psArrowOk">── resolve ──▶</span><span id="psArrowErr">── reject ──▶</span></div>' +
          '<div style="display:grid;gap:10px">' +
            '<div class="d-prom-state" id="psOk"><b>fulfilled</b><small>موفق → then</small></div>' +
            '<div class="d-prom-state" id="psErr"><b>rejected</b><small>ناموفق → catch</small></div>' +
          '</div>' +
        '</div>' +
        '<div class="d-prom-log" id="psLog">یک Promise ساخته شد: <b>pending</b>. هنوز نتیجه‌ای نداریم.</div>' +
        '<div class="d-row" style="margin-top:12px"><button class="d-btn primary" id="psResolve">resolve(data) ✓</button><button class="d-btn" id="psReject">reject(error) ✗</button><button class="d-btn" id="psReset">Promise جدید</button></div>' +
        '<div class="d-code" style="margin-top:12px">fetch(\'/api/user\')\n  .then(res => res.json())\n  .then(user => render(user))   // fulfilled\n  .catch(err => showError(err)); // rejected</div>';

      var q = function (id) { return el.querySelector('#' + id); };
      var pending = q('psPending'), ok = q('psOk'), err = q('psErr'), log = q('psLog'), aOk = q('psArrowOk'), aErr = q('psArrowErr');
      function reset() {
        pending.classList.add('pending'); ok.classList.remove('ok'); err.classList.remove('err');
        aOk.classList.remove('lit'); aErr.classList.remove('lit');
        log.innerHTML = 'یک Promise جدید ساخته شد: <b>pending</b>. هنوز نتیجه‌ای نداریم.';
      }
      q('psResolve').addEventListener('click', function () {
        pending.classList.remove('pending'); err.classList.remove('err');
        ok.classList.add('ok'); aOk.classList.add('lit'); aErr.classList.remove('lit');
        log.innerHTML = '<b>fulfilled:</b> مقدار data تحویل داده شد. حالا callbackهای <code>then</code> به ترتیب اجرا می‌شوند. قانون طلایی: وضعیت دیگر عوض نمی‌شود — resolve بعدی نادیده گرفته می‌شود.';
      });
      q('psReject').addEventListener('click', function () {
        pending.classList.remove('pending'); ok.classList.remove('ok');
        err.classList.add('err'); aErr.classList.add('lit'); aOk.classList.remove('lit');
        log.innerHTML = '<b>rejected:</b> خطای error رد شد. نزدیک‌ترین <code>catch</code> اجرا می‌شود. اگر catch نباشد، خطا به‌عنوان unhandled rejection در کنسول ظاهر می‌شود.';
      });
      q('psReset').addEventListener('click', reset);
    }
  };

  /* ========================================================
     9) Git branch graph
  ======================================================== */
  DEMOS['git-branch'] = {
    title: 'گراف Git: برنچ، کامیت و Merge',
    desc: 'قدم‌به‌قدم ببین برنچ فیچر چطور ساخته می‌شود، جلو می‌رود و در main ادغام می‌شود.',
    mount: function (el) {
      var MAIN = '#c46c48', FEAT = '#3f7fb5', MERGE = '#3f8a5c';
      var YM = 52, YF = 116;
      function c(label, cx, cy, color, s) {
        return '<g class="g" data-s="' + s + '"><circle cx="' + cx + '" cy="' + cy + '" r="10" fill="' + color + '" stroke="' + color + '"/>' +
          '<text x="' + cx + '" y="' + (cy + 3.5) + '" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">' + label + '</text></g>';
      }
      var svg = '<svg class="d-git-svg" viewBox="0 0 436 172" xmlns="http://www.w3.org/2000/svg">' +
        '<line x1="40" y1="' + YM + '" x2="416" y2="' + YM + '" stroke="var(--line)" stroke-dasharray="3 4" stroke-width="1.5"/>' +
        '<line x1="40" y1="' + YF + '" x2="416" y2="' + YF + '" stroke="var(--line)" stroke-dasharray="3 4" stroke-width="1.5"/>' +
        '<g class="g" data-s="1"><line x1="60" y1="' + YM + '" x2="120" y2="' + YM + '" stroke="' + MAIN + '"/></g>' +
        '<g class="g" data-s="3"><path d="M139 52 C 178 52, 162 116, 201 116" fill="none" stroke="' + FEAT + '"/><line x1="219" y1="' + YF + '" x2="277" y2="' + YF + '" stroke="' + FEAT + '"/></g>' +
        '<g class="g" data-s="5"><line x1="139" y1="' + YM + '" x2="277" y2="' + YM + '" stroke="' + MAIN + '"/></g>' +
        '<g class="g" data-s="6"><path d="M296 116 C 336 116, 320 52, 353 52" fill="none" stroke="' + FEAT + '"/><line x1="296" y1="' + YM + '" x2="353" y2="' + YM + '" stroke="' + MAIN + '"/></g>' +
        c('C1', 50, YM, MAIN, 0) + c('C2', 130, YM, MAIN, 1) + c('F1', 210, YF, FEAT, 3) + c('F2', 286, YF, FEAT, 4) +
        c('M1', 286, YM, MAIN, 5) + c('M', 364, YM, MERGE, 6) +
        '<g id="gitLabels"></g></svg>';

      var steps = [
        { d: 'git init و اولین کامیت (C1). برنچ اصلی main است.', labels: [{ t: 'main', x: 30, y: 20, c: MAIN }] },
        { d: 'کامیت دوم (C2) روی main ثبت شد؛ حالا main به C2 اشاره می‌کند.', labels: [{ t: 'main', x: 110, y: 20, c: MAIN }] },
        { d: 'git checkout -b feature — یک برنچ جدید از همان C2 ساخته شد. هنوز هیچ کامیت جدیدی ندارد.', labels: [{ t: 'main', x: 110, y: 20, c: MAIN }, { t: 'feature', x: 104, y: 136, c: FEAT }] },
        { d: 'روی feature کامیت F1 ثبت شد. main هنوز روی C2 است.', labels: [{ t: 'main', x: 110, y: 20, c: MAIN }, { t: 'feature', x: 184, y: 136, c: FEAT }] },
        { d: 'کامیت F2 هم روی feature ثبت شد؛ برنچ فیچر جلو رفت.', labels: [{ t: 'main', x: 110, y: 20, c: MAIN }, { t: 'feature', x: 260, y: 136, c: FEAT }] },
        { d: 'git checkout main و یک کامیت جدید (M1) روی main. حالا دو برنچ از هم جدا شده‌اند (diverged).', labels: [{ t: 'main', x: 266, y: 20, c: MAIN }, { t: 'feature', x: 260, y: 136, c: FEAT }] },
        { d: 'git merge feature — یک Merge Commit (M) ساخته می‌شود که دو والد دارد: M1 و F2. هر دو تاریخچه حفظ شدند.', labels: [{ t: 'main', x: 344, y: 20, c: MAIN }] }
      ];
      el.innerHTML = svg +
        '<p class="d-note" id="gbNote"></p>' +
        '<div class="d-row"><button class="d-btn" id="gbPrev">→ قبلی</button><button class="d-btn primary" id="gbNext">مرحله بعد ←</button><button class="d-btn" id="gbReset">از اول</button></div>';
      var gs = Array.prototype.slice.call(el.querySelectorAll('.d-git-svg .g[data-s]'));
      var labels = el.querySelector('#gitLabels'), note = el.querySelector('#gbNote');
      var next = el.querySelector('#gbNext'), prev = el.querySelector('#gbPrev');
      var cur = -1;
      function paint(i) {
        cur = i;
        gs.forEach(function (g) { g.classList.toggle('show', i >= Number(g.getAttribute('data-s'))); });
        if (i < 0) {
          labels.innerHTML = ''; note.textContent = 'روی «مرحله بعد» بزن تا گراف کامیت‌ها ساخته شود.';
          prev.disabled = true; next.disabled = false;
          return;
        }
        var s = steps[i];
        labels.innerHTML = s.labels.map(function (l) {
          var w = l.t.length * 6.4 + 16;
          return '<rect x="' + l.x + '" y="' + l.y + '" width="' + w + '" height="19" rx="9.5" fill="var(--card)" stroke="' + l.c + '" stroke-width="1.5"/>' +
            '<text class="lbl" x="' + (l.x + 8) + '" y="' + (l.y + 13.5) + '" fill="' + l.c + '">' + l.t + '</text>';
        }).join('');
        note.innerHTML = '<b>مرحله ' + F(i + 1) + ' از ' + F(steps.length) + ':</b> ' + s.d;
        prev.disabled = false; next.disabled = i === steps.length - 1;
      }
      next.addEventListener('click', function () { if (cur < steps.length - 1) paint(cur + 1); });
      prev.addEventListener('click', function () { if (cur > 0) paint(cur - 1); });
      el.querySelector('#gbReset').addEventListener('click', function () { paint(-1); });
      paint(-1);
    }
  };

  /* ========================================================
     10) Big-O
  ======================================================== */
  DEMOS['big-o'] = {
    title: 'نمودار رشد پیچیدگی (Big-O)',
    desc: 'اسلایدر n را جابه‌جا کن و ببین تعداد عملیات هر الگوریتم چطور رشد می‌کند.',
    mount: function (el) {
      var curves = [
        { k: 'O(1)', c: '#3f8a5c', f: function () { return 1; } },
        { k: 'O(log n)', c: '#3f8fa5', f: function (n) { return Math.log2(Math.max(n, 1)); } },
        { k: 'O(n)', c: '#b97a1f', f: function (n) { return n; } },
        { k: 'O(n log n)', c: '#d0683f', f: function (n) { return n * Math.log2(Math.max(n, 1)); } },
        { k: 'O(n²)', c: '#b0483c', f: function (n) { return n * n; } }
      ];
      var X0 = 42, X1 = 444, Y0 = 152, YH = 118, NMAX = 64;
      var x = function (n) { return X0 + (n / NMAX) * (X1 - X0); };
      var y = function (v) { return Y0 - (Math.log2(v + 1) / Math.log2(4097)) * YH; };
      var grid = '';
      [1, 4, 16, 64, 256, 1024, 4096].forEach(function (v) {
        grid += '<line x1="' + X0 + '" y1="' + y(v).toFixed(1) + '" x2="' + X1 + '" y2="' + y(v).toFixed(1) + '" stroke="var(--line)" stroke-dasharray="3 4" stroke-width="1"/>' +
          '<text x="' + (X0 - 6) + '" y="' + (y(v) + 3).toFixed(1) + '" text-anchor="end">' + (v >= 1000 ? (v / 1000) + 'k' : v) + '</text>';
      });
      [1, 16, 32, 48, 64].forEach(function (n) {
        grid += '<text x="' + x(n) + '" y="' + (Y0 + 15) + '" text-anchor="middle">' + n + '</text>';
      });
      grid += '<text x="' + X1 + '" y="' + (Y0 + 28) + '" text-anchor="end">n (اندازه ورودی)</text>' +
        '<text x="' + X0 + '" y="12" text-anchor="start">عملیات (مقیاس لگاریتمی)</text>';
      var paths = curves.map(function (cv) {
        var pts = [];
        for (var n = 1; n <= NMAX; n++) pts.push(x(n).toFixed(1) + ',' + y(cv.f(n)).toFixed(1));
        return '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + cv.c + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>';
      }).join('');
      var dots = curves.map(function (cv, i) {
        return '<circle class="bgdot" data-i="' + i + '" r="4.5" cx="' + x(16) + '" cy="' + y(cv.f(16)) + '" fill="' + cv.c + '" stroke="var(--card)" stroke-width="2"/>';
      }).join('');

      el.innerHTML =
        '<div class="d-big-wrap">' +
          '<svg class="d-big-svg" viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg">' + grid + paths +
            '<line id="bgGuide" x1="' + x(16) + '" y1="30" x2="' + x(16) + '" y2="' + Y0 + '" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="4 3"/>' + dots +
          '</svg>' +
          '<div><div class="d-label" style="margin-bottom:4px">n = <b id="bgN" style="color:var(--accent-deep);font-family:var(--mono)">16</b></div>' +
            '<input class="d-slider" id="bgRange" type="range" min="1" max="64" value="16">' +
            '<div class="d-big-list" style="margin-top:10px">' +
              curves.map(function (cv, i) {
                return '<div class="d-big-row"><i style="background:' + cv.c + '"></i><span>' + cv.k + '</span><b data-i="' + i + '">—</b></div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<p class="d-note">نمودار روی محور عمودی لگاریتمی است تا هر پنج منحنی کنار هم دیده شوند. تفاوت واقعی وقتی n بزرگ شود معلوم می‌شود: منحنی‌ها توابع نماینده‌اند، نه شمارش دقیق عملیات هر الگوریتم؛ مثلاً برای n=۶۴ مقدار تابع n² برابر ۴٬۰۹۶ و مقدار تابع n برابر ۶۴ است و همین نسبت رشد مهم است، نه عدد دقیق.</p>';

      var range = el.querySelector('#bgRange'), guide = el.querySelector('#bgGuide');
      var dotEls = Array.prototype.slice.call(el.querySelectorAll('.bgdot'));
      var valEls = Array.prototype.slice.call(el.querySelectorAll('.d-big-row b'));
      function update() {
        var n = +range.value;
        el.querySelector('#bgN').textContent = F(n);
        guide.setAttribute('x1', x(n)); guide.setAttribute('x2', x(n));
        curves.forEach(function (cv, i) {
          dotEls[i].setAttribute('cx', x(n)); dotEls[i].setAttribute('cy', y(cv.f(n)));
          valEls[i].textContent = F(Math.round(cv.f(n)));
          valEls[i].classList.toggle('hot', cv.k === 'O(n²)' || cv.k === 'O(n log n)');
        });
      }
      range.addEventListener('input', update);
      update();
    }
  };

  /* ========================================================
     11) Debounce vs Throttle
  ======================================================== */
  DEMOS['debounce-throttle'] = {
    title: 'Debounce در برابر Throttle',
    desc: 'در کادر تایپ کن (یا «تایپ خودکار» را بزن) و ببین هر تکنیک چند بار اجرا می‌شود.',
    mount: function (el) {
      function panel(id, name, sub, desc) {
        return '<div class="d-deb-panel" id="' + id + '">' +
          '<b>' + name + '() <small>' + sub + '</small></b>' +
          '<div class="d-deb-count"><strong>۰</strong><span>بار اجرا</span></div>' +
          '<div class="d-deb-bar"><i></i></div>' +
          '<span class="d-deb-chip">در انتظار ورودی</span>' +
          '<div class="d-label" style="margin-top:6px;font-weight:500">' + desc + '</div>' +
        '</div>';
      }
      el.innerHTML =
        '<input class="d-deb-input" id="dtInput" type="text" placeholder="اینجا تایپ کن… (مثلاً جستجوی محصول)" autocomplete="off" />' +
        '<div class="d-deb-panels">' +
          panel('dtDeb', 'debounce', '400ms', 'بعد از توقف تایپ اجرا می‌شود') +
          panel('dtThr', 'throttle', '400ms', 'حداکثر یک بار در هر ۴۰۰ms (نسخه‌ی leading-only)') +
        '</div>' +
        '<div class="d-row"><button class="d-btn primary" id="dtAuto">تایپ خودکار ▶</button><span class="d-label">هر تیک = یک رویداد input</span></div>' +
        '<div class="d-deb-ticks" id="dtTicks"></div>' +
        '<p class="d-note" id="dtNote">debounce برای «وقتی کاربر تمام کرد» عالی است (جستجو، اعتبارسنجی فرم). throttle برای «در حین انجام شدن، مرتب» عالی است (اسکرول، حرکت ماوس). دقت کن throttle این دمو leading-only است: اولین رویداد اجرا می‌شود و رویدادهای داخل کول‌داون دور ریخته می‌شوند، از جمله آخری؛ نسخه‌های کامل معمولاً یک اجرای trailing هم دارند تا وضعیت نهایی گم نشود.</p>';

      var input = el.querySelector('#dtInput');
      var dP = el.querySelector('#dtDeb'), tP = el.querySelector('#dtThr');
      var dCount = dP.querySelector('strong'), tCount = tP.querySelector('strong');
      var dBar = dP.querySelector('.d-deb-bar'), tBar = tP.querySelector('.d-deb-bar');
      var dChip = dP.querySelector('.d-deb-chip'), tChip = tP.querySelector('.d-deb-chip');
      var ticks = el.querySelector('#dtTicks'), autoBtn = el.querySelector('#dtAuto');
      var dN = 0, tN = 0, dTimer = null, tTimer = null, fireT1 = null, fireT2 = null, lastFire = -9999, autoTimer = null;

      function flash(p) { p.classList.add('fire'); setTimeout(function () { p.classList.remove('fire'); }, 320); }
      function onInput() {
        // ticks
        if (ticks.children.length > 26) ticks.removeChild(ticks.firstChild);
        var tk = document.createElement('i'); tk.className = 'on'; ticks.appendChild(tk);
        // debounce
        clearTimeout(dTimer);
        dChip.textContent = 'در انتظار توقف تایپ…';
        dBar.classList.remove('run'); void dBar.offsetWidth; dBar.classList.add('run');
        clearTimeout(fireT1);
        dTimer = setTimeout(function () {
          dN++; dCount.textContent = F(dN);
          dBar.classList.remove('run'); dBar.querySelector('i').style.width = '0';
          dChip.textContent = 'اجرا شد ✓';
          flash(dP);
        }, 400);
        // throttle
        var now = Date.now();
        if (now - lastFire >= 400) {
          lastFire = now; tN++; tCount.textContent = F(tN);
          tChip.textContent = 'اجرا شد ✓';
          tBar.classList.remove('cool'); void tBar.offsetWidth; tBar.classList.add('cool');
          flash(tP);
          clearTimeout(tTimer);
          tTimer = setTimeout(function () { tBar.classList.remove('cool'); tBar.querySelector('i').style.width = '0'; tChip.textContent = 'می‌تواند دوباره اجرا شود'; }, 400);
        } else {
          tChip.textContent = 'نادیده گرفته شد (در کول‌داون)';
        }
      }
      input.addEventListener('input', onInput);

      var sample = 'طراحی رابط کاربری';
      var pos = 0;
      autoBtn.addEventListener('click', function () {
        if (autoTimer) return;
        pos = 0; autoBtn.disabled = true;
        input.focus();
        autoTimer = setInterval(function () {
          if (pos >= sample.length) {
            clearInterval(autoTimer); autoTimer = null; autoBtn.disabled = false;
            return;
          }
          input.value = sample.slice(0, pos + 1);
          pos++;
          onInput();
        }, 110);
      });

      return function () {
        clearTimeout(dTimer); clearTimeout(tTimer); clearTimeout(fireT1); clearTimeout(fireT2);
        if (autoTimer) clearInterval(autoTimer);
      };
    }
  };

  /* ========================================================
     12) React re-render
  ======================================================== */
  DEMOS['react-rerender'] = {
    title: 'رندر مجدد در React: چه چیزی دوباره اجرا می‌شود؟',
    desc: 'state را عوض کن و ببین کدام کامپوننت‌ها دوباره رندر می‌شوند. گزینه‌ی React.memo را روشن و خاموش کن.',
    mount: function (el) {
      el.innerHTML =
        '<div class="d-react">' +
          '<div class="d-react-node" data-n="p">' +
            '<b>&lt;App /&gt;</b><small>state: count = <span id="rrCount">۰</span></small>' +
            '<span class="d-react-runs">رندر: <i id="rrRunsP">۰</i></span>' +
            '<div class="d-react-kids">' +
              '<div class="d-react-node child" data-n="a"><b>&lt;Header /&gt;</b><small>props: title ثابت</small><span class="d-react-runs">رندر: <i id="rrRunsA">۰</i></span></div>' +
              '<div class="d-react-node child" data-n="b"><b>&lt;Counter /&gt;</b><small>props: count = <span id="rrChildCount">۰</span></small><span class="d-react-runs">رندر: <i id="rrRunsB">۰</i></span></div>' +
              '<div class="d-react-node child" data-n="c"><b>&lt;Footer /&gt;</b><small id="rrFootSub">props: ثابت</small><span class="d-react-runs">رندر: <i id="rrRunsC">۰</i></span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<label class="d-react-memo"><input type="checkbox" id="rrMemo" /><span><b>&lt;Footer /&gt;</b> با <code>React.memo</code> پوشانده شود</span></label>' +
        '<div class="d-row">' +
          '<button class="d-btn primary" id="rrInc">setCount(count + 1) ▶</button>' +
          '<button class="d-btn" id="rrSame">setCount(count) — همان مقدار</button>' +
          '<button class="d-btn" id="rrReset">از اول</button>' +
        '</div>' +
        '<p class="d-note" id="rrNote">دکمه‌ی اول را بزن تا ببینی با عوض شدن state، خود App و همه‌ی بچه‌هایش دوباره رندر می‌شوند.</p>';

      var count = 0, memoOn = false;
      var runs = { p: 1, a: 1, b: 1, c: 1 };
      var boxes = {
        p: el.querySelector('[data-n="p"]'), a: el.querySelector('[data-n="a"]'),
        b: el.querySelector('[data-n="b"]'), c: el.querySelector('[data-n="c"]')
      };
      var note = el.querySelector('#rrNote');
      var countEl = el.querySelector('#rrCount'), childCountEl = el.querySelector('#rrChildCount');

      function paintRuns(k) {
        var map = { p: 'rrRunsP', a: 'rrRunsA', b: 'rrRunsB', c: 'rrRunsC' };
        el.querySelector('#' + map[k]).textContent = F(runs[k]);
      }
      function flash(k) {
        runs[k]++;
        paintRuns(k);
        var b = boxes[k];
        b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash');
      }
      function reset() {
        count = 0; runs = { p: 1, a: 1, b: 1, c: 1 };
        ['p', 'a', 'b', 'c'].forEach(function (k) { paintRuns(k); boxes[k].classList.remove('flash'); });
        countEl.textContent = '۰'; childCountEl.textContent = '۰';
        note.innerHTML = 'از اول شروع کردیم؛ شمارنده‌ها به ۱ برگشتند (رندر اولیه).';
      }
      el.querySelector('#rrInc').addEventListener('click', function () {
        count++;
        countEl.textContent = F(count);
        childCountEl.textContent = F(count);
        flash('p'); flash('a'); flash('b');
        if (!memoOn) flash('c');
        note.innerHTML = '<b>count = ' + F(count) + '</b> → App دوباره رندر شد و بچه‌ها هم دوباره اجرا شدند: Header و Footer هرچند propsشان ثابت است، بدون memo باز اجرا می‌شوند. Counter هم چون مقدار prop‌اش عوض شده رندر شد.' + (memoOn ? ' ولی Footer چون داخل <code>React.memo</code> است و props‌اش عوض نشده، رندر نشد. ✓' : '');
      });
      el.querySelector('#rrSame').addEventListener('click', function () {
        note.innerHTML = 'React مقدار جدید را با قبلی مقایسه می‌کند (با <code>Object.is</code>). چون <b>count = ' + F(count) + '</b> برابر قبلی است، بچه‌ها دوباره رندر نمی‌شوند و هیچ شمارنده‌ای در این دمو بالا نرفت؛ در React واقعی ممکن است خود کامپوننت یک بار رندر شود و بعد bail out کند، ولی بچه‌ها اجرا نمی‌شوند.';
      });
      el.querySelector('#rrReset').addEventListener('click', reset);
      el.querySelector('#rrMemo').addEventListener('change', function (e) {
        memoOn = e.target.checked;
        el.querySelector('#rrFootSub').textContent = memoOn ? 'props: ثابت + React.memo' : 'props: ثابت';
        note.innerHTML = memoOn
          ? '<b>React.memo روشن شد.</b> از این به بعد Footer فقط وقتی props‌اش عوض شود دوباره رندر می‌شود. حالا یک بار count را زیاد کن.'
          : '<b>React.memo خاموش شد.</b> Footer دوباره با هر رندر App اجرا می‌شود.';
      });
    }
  };

  /* ========================================================
     13) useEffect dependencies
  ======================================================== */
  DEMOS['effect-deps'] = {
    title: 'آرایه‌ی وابستگی‌های useEffect',
    desc: 'انتخاب کن چه چیزی در آرایه‌ی وابستگی باشد، بعد مقادیر را عوض کن و ببین effect کی دوباره اجرا می‌شود و کِی closure کهنه می‌بیند.',
    mount: function (el) {
      var vals = { userId: '۱', theme: 'روشن', room: 'A' };
      var depOn = { userId: true, theme: true, room: false };
      var noArray = false;
      var valsUI = {
        userId: { label: 'userId', next: 2, fmt: function (n) { return F(n); } },
        theme: { label: 'theme', next: 0, fmt: function () { return vals.theme; } },
        room: { label: 'room', next: 0, fmt: function () { return vals.room; } }
      };
      var prefix = { userId: 'کاربر ', room: 'اتاق ' };
      var renderN = 0, runN = 0, lastSeen = null, log = [];

      el.innerHTML =
        '<div class="d-effect-vals">' +
          ['userId', 'theme', 'room'].map(function (k) {
            return '<div class="d-effect-val"><small>' + k + ' = <b data-v="' + k + '"></b></small><button class="d-btn" data-change="' + k + '">تغییر ' + k + '</button></div>';
          }).join('') +
          '<div class="d-effect-val d-effect-rn"><small>تعداد رندر: <b id="efRenderN">۰</b></small><small>اجرای effect: <b id="efRunN">۰</b></small></div>' +
        '</div>' +
        '<div class="d-effect-deps">' +
          '<span class="d-label">آرایه‌ی وابستگی:</span>' +
          ['userId', 'theme', 'room'].map(function (k) {
            return '<label class="d-effect-dep"><input type="checkbox" data-dep="' + k + '"' + (depOn[k] ? ' checked' : '') + ' /> ' + k + '</label>';
          }).join('') +
          '<label class="d-effect-dep"><input type="checkbox" id="efNoArr" /> بدون آرایه (هر رندر)</label>' +
        '</div>' +
        '<div class="d-code" id="efCode"></div>' +
        '<div class="d-effect-warn" id="efWarn"></div>' +
        '<div class="d-effect-log" id="efLog"></div>' +
        '<p class="d-note" id="efNote">effect بعد از اولین paint اجرا می‌شود، نه هنگام ساخته شدن کامپوننت. بعد از آن فقط وقتی دوباره اجرا می‌شود که یکی از مقدارهای آرایه‌ی وابستگی عوض شده باشد. دقت کن تیک زدن و برداشتن وابستگی در این دمو مدل آموزشی است؛ در React واقعی اندازه‌ی آرایه‌ی وابستگی نباید بین رندرها عوض شود و React برایش هشدار می‌دهد.</p>';

      var note = el.querySelector('#efNote'), warnEl = el.querySelector('#efWarn');

      function activeDeps() {
        return ['userId', 'theme', 'room'].filter(function (k) { return depOn[k]; });
      }
      function runEffect() {
        runN++;
        lastSeen = { userId: vals.userId, theme: vals.theme, room: vals.room };
        log.unshift({ n: runN, s: lastSeen });
        if (log.length > 4) log.pop();
        el.querySelector('#efRunN').textContent = F(runN);
        paintLog();
      }
      function paintLog() {
        el.querySelector('#efLog').innerHTML = log.map(function (r) {
          return '<div class="d-effect-row"><b>اجرای #' + F(r.n) + '</b><span>userId = ' + r.s.userId + '</span><span>theme = ' + r.s.theme + '</span><span>room = ' + r.s.room + '</span></div>';
        }).join('');
      }
      function paint() {
        ['userId', 'theme', 'room'].forEach(function (k) {
          el.querySelector('[data-v="' + k + '"]').textContent = vals[k];
        });
        el.querySelector('#efRenderN').textContent = F(renderN);
        var list = '';
        if (noArray) list = '';
        else {
          var on = activeDeps();
          list = on.length ? on.join(', ') : '';
        }
        el.querySelector('#efCode').textContent =
          'useEffect(() => {\n  writeToLog(userId, theme, room)\n}, ' + (noArray ? '/* بدون آرایه */' : '[' + list + ']') + ')';
        // stale closure check
        var active = noArray ? ['userId', 'theme', 'room'] : activeDeps();
        var stale = [];
        if (lastSeen) {
          ['userId', 'theme', 'room'].forEach(function (k) {
            if (active.indexOf(k) === -1 && vals[k] !== lastSeen[k]) stale.push(k);
          });
        }
        if (stale.length) {
          warnEl.innerHTML = '⚠️ <b>closure کهنه:</b> مقدار فعلی ' + stale.map(function (k) { return k + ' = ' + vals[k]; }).join(' و ') + ' است، ولی effect هنوز ' + stale.map(function (k) { return k + ' = ' + lastSeen[k]; }).join(' و ') + ' را می‌بیند، چون در آرایه‌ی وابستگی نیست.';
          warnEl.classList.add('show');
        } else { warnEl.classList.remove('show'); }
      }
      function render(changed) {
        renderN++;
        var active = noArray ? ['userId', 'theme', 'room'] : activeDeps();
        var shouldRun = noArray;
        if (!shouldRun && changed && lastSeen) {
          shouldRun = active.some(function (k) { return vals[k] !== lastSeen[k]; });
        }
        if (shouldRun) runEffect();
        paint();
        if (changed) {
          var ran = shouldRun;
          note.innerHTML = ran
            ? '<b>' + changed + ' عوض شد</b> و چون در آرایه‌ی وابستگی هست، effect دوباره اجرا شد و مقدار جدید را دید. ✓'
            : '<b>' + changed + ' عوض شد</b>، اما effect اجرا نشد چون ' + changed + ' در آرایه‌ی وابستگی نیست. این همان جایی است که خیلی از باگ‌ها ساخته می‌شوند.';
        }
      }
      function change(k) {
        if (k === 'userId') { vals.userId = vals.userId === '۱' ? '۲' : '۱'; }
        else if (k === 'theme') { vals.theme = vals.theme === 'روشن' ? 'تاریک' : 'روشن'; }
        else { vals.room = vals.room === 'A' ? 'B' : 'A'; }
        render(k);
      }
      el.querySelectorAll('[data-change]').forEach(function (b) {
        b.addEventListener('click', function () { change(b.getAttribute('data-change')); });
      });
      el.querySelectorAll('[data-dep]').forEach(function (c) {
        c.addEventListener('change', function () {
          depOn[c.getAttribute('data-dep')] = c.checked;
          render(null);
          note.innerHTML = c.checked ? 'در مدل این دمو «' + c.getAttribute('data-dep') + '» به آرایه اضافه شد و effect دوباره اجرا شد؛ در React واقعی عوض کردن اندازه‌ی آرایه‌ی وابستگی بین رندرها مجاز نیست و هشدار می‌دهد.' : '«' + c.getAttribute('data-dep') + '» از آرایه حذف شد (مدل آموزشی دمو؛ در React واقعی اندازه‌ی آرایه ثابت می‌ماند).';
        });
      });
      el.querySelector('#efNoArr').addEventListener('change', function (e) {
        noArray = e.target.checked;
        render(null);
        note.innerHTML = noArray ? 'آرایه حذف شد: حالا effect بعد از <b>هر رندر</b> اجرا می‌شود — مخصوصاً بعد از هر تغییر state، حتی بی‌ربط.' : 'آرایه برگشت. حالا effect فقط با عوض شدن وابستگی‌ها اجرا می‌شود.';
      });

      // mount
      renderN = 1;
      runEffect();
      paint();
    }
  };

  /* ========================================================
     14) Stale-while-revalidate cache
  ======================================================== */
  DEMOS['swr-cache'] = {
    title: 'کش تازه، کش کهنه و Stale-While-Revalidate',
    desc: 'زمان را جلو ببر و واکشی را بزن؛ ببین هر بار داده از کش می‌آید یا از شبکه و چقدر طول می‌کشد.',
    mount: function (el) {
      var STALE = 30, NET = 800;
      var ver = 0, cached = null, age = 0, busy = false, timers = [], log = [];

      el.innerHTML =
        '<div class="d-swr-top">' +
          '<div class="d-swr-chip">داده‌ی کش: <b id="swrData">—</b></div>' +
          '<div class="d-swr-chip">سن کش: <b id="swrAge">—</b></div>' +
          '<div class="d-swr-chip d-swr-state" id="swrState">بدون کش</div>' +
        '</div>' +
        '<div class="d-swr-bar"><i id="swrBar"></i><span>staleTime = ' + F(STALE) + ' ثانیه</span></div>' +
        '<div class="d-row">' +
          '<button class="d-btn primary" id="swrFetch">واکشی خودکار (mount/focus) ▶</button>' +
          '<button class="d-btn" id="swrAgeUp">+۱۰ ثانیه زمان</button>' +
          '<button class="d-btn" id="swrReset">از اول</button>' +
        '</div>' +
        '<div class="d-swr-result" id="swrResult">هنوز چیزی واکشی نشده. اول «واکشی» را بزن.</div>' +
        '<div class="d-swr-log" id="swrLog"></div>' +
        '<p class="d-note">در حالت SWR وقتی کش کهنه است، کاربر فوراً همان داده‌ی قدیمی را می‌بیند و هم‌زمان در پس‌زمینه داده‌ی تازه گرفته و جایگزین می‌شود — هم سریع است، هم به‌روز.</p>';

      function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
      function addLog(txt) { log.unshift(txt); if (log.length > 4) log.pop(); paintLog(); }
      function paintLog() {
        el.querySelector('#swrLog').innerHTML = log.map(function (t) { return '<div class="d-swr-lrow">' + t + '</div>'; }).join('');
      }
      function status() {
        if (!cached) return { k: 'none', t: 'بدون کش' };
        return age < STALE ? { k: 'fresh', t: 'تازه (fresh)' } : { k: 'stale', t: 'کهنه (stale)' };
      }
      function paint() {
        var st = status();
        el.querySelector('#swrData').textContent = cached ? 'نسخه ' + F(cached.v) : '—';
        el.querySelector('#swrAge').textContent = cached ? F(age) + ' ثانیه' : '—';
        var stEl = el.querySelector('#swrState');
        stEl.textContent = st.t;
        stEl.className = 'd-swr-chip d-swr-state ' + st.k;
        el.querySelector('#swrBar').style.width = Math.min(100, cached ? (age / STALE) * 100 : 0) + '%';
      }
      function setResult(html) { el.querySelector('#swrResult').innerHTML = html; }

      function fetchNow() {
        if (busy) return;
        var st = status();
        if (st.k === 'fresh') {
          setResult('<b>✅ از کش خواند (تازه)</b><span>پاسخ فوری از کش (عددها شبیه‌سازی‌اند) — در واکشی خودکار هیچ درخواستی به سرور نرفت. دقت کن refetch صریح در TanStack Query حتی با داده‌ی fresh هم شبکه را صدا می‌زند؛ staleTime فقط واکشی خودکار را می‌بندد.</span>');
          addLog('واکشی → کش تازه بود → پاسخ فوری از کش، بدون درخواست شبکه.');
          return;
        }
        if (st.k === 'stale') {
          var oldV = cached.v;
          setResult('<b>⚡ داده‌ی کهنه فوراً نشان داده شد (نسخه ' + F(oldV) + ')</b><span>پاسخ فوری از کش (زمان‌ها شبیه‌سازی‌اند). حالا در پس‌زمینه از سرور تازه‌سازی می‌شود…</span>');
          addLog('واکشی → کش کهنه است → نسخه ' + F(oldV) + ' فوری نمایش داده شد، درخواست در پس‌زمینه شروع شد.');
          busy = true;
          later(function () {
            ver++;
            cached = { v: ver }; age = 0; busy = false;
            paint();
            setResult('<b>🔄 تازه‌سازی پس‌زمینه تمام شد</b><span>نسخه ' + F(ver) + ' از سرور آمد و جای داده‌ی قدیمی را گرفت. کاربر این را بدون انتظار می‌بیند.</span>');
            addLog('پاسخ شبکه بعد از ' + F(NET) + 'ms رسید → نسخه ' + F(ver) + ' جایگزین شد و کش دوباره تازه شد.');
          }, NET);
          return;
        }
        // miss
        busy = true;
        setResult('<b>⏳ کش خالی است — درخواست به شبکه رفت…</b><span>کاربر باید ' + F(NET) + 'ms صبر کند.</span>');
        addLog('واکشی → کش خالی → درخواست به شبکه رفت.');
        later(function () {
          ver++;
          cached = { v: ver }; age = 0; busy = false;
          paint();
          setResult('<b>📦 داده از شبکه آمد (نسخه ' + F(ver) + ')</b><span>در ' + F(NET) + 'ms. حالا در کش ذخیره شد و برای ' + F(STALE) + ' ثانیه تازه است.</span>');
          addLog('پاسخ بعد از ' + F(NET) + 'ms رسید → در کش ذخیره شد.');
        }, NET);
      }
      el.querySelector('#swrFetch').addEventListener('click', fetchNow);
      el.querySelector('#swrAgeUp').addEventListener('click', function () {
        if (!cached) { setResult('<b>اول باید یک بار واکشی کنی</b><span>وقتی کش خالی است، سن معنا ندارد.</span>'); return; }
        age += 10;
        paint();
        addLog('۱۰ ثانیه گذشت → سن کش ' + F(age) + ' ثانیه.');
      });
      el.querySelector('#swrReset').addEventListener('click', function () {
        timers.forEach(clearTimeout); timers = [];
        ver = 0; cached = null; age = 0; busy = false; log = [];
        paint(); paintLog();
        setResult('از اول شروع کردیم. اول «واکشی» را بزن.');
      });
      paint();
      return function () { timers.forEach(clearTimeout); };
    }
  };

  /* ========================================================
     15) Optimistic update
  ======================================================== */
  DEMOS['optimistic-update'] = {
    title: 'به‌روزرسانی خوش‌بینانه و برگشت در خطا',
    desc: 'پیام بفرست و ببین لیست چطور فوراً عوض می‌شود. «خطای سرور» را روشن کن تا برگشت (rollback) را ببینی.',
    mount: function (el) {
      var items = [{ id: 's0', text: 'سلام! این پیام از قبل روی سرور ذخیره شده.', state: 'ok' }];
      var n = 0, failMode = false;
      var timers = [];

      el.innerHTML =
        '<div class="d-opt-list" id="optList"></div>' +
        '<div class="d-row">' +
          '<button class="d-btn primary" id="optSend">ارسال پیام جدید ▶</button>' +
          '<label class="d-switch"><input type="checkbox" id="optFail" /><span>سرور خطا برگرداند (500)</span></label>' +
        '</div>' +
        '<p class="d-note" id="optNote">پیام را بفرست: رابط کاربری همین لحظه پیام را نشان می‌دهد، بعد با سرور هماهنگ می‌شود.</p>';

      var list = el.querySelector('#optList'), note = el.querySelector('#optNote');
      function paint(msg) {
        list.innerHTML = items.map(function (it) {
          var badge = it.state === 'pending' ? '<span class="d-opt-b pending">در حال ارسال…</span>'
            : it.state === 'fail' ? '<span class="d-opt-b fail">ناموفق — برگشت</span>'
            : '<span class="d-opt-b ok">ذخیره شد ✓</span>';
          return '<div class="d-opt-item ' + it.state + '"><span>' + it.text + '</span>' + badge + '</div>';
        }).join('');
        if (msg) note.innerHTML = msg;
      }
      el.querySelector('#optFail').addEventListener('change', function (e) { failMode = e.target.checked; });
      el.querySelector('#optSend').addEventListener('click', function () {
        var id = 'x' + (++n);
        items.push({ id: id, text: 'پیام جدید شماره ' + F(n), state: 'pending' });
        paint('<b>۱) خوش‌بینانه:</b> پیام همین لحظه به لیست اضافه شد (با نشان «در حال ارسال…») — کاربر منتظر سرور نماند.');
        timers.push(setTimeout(function () {
          var it = items.filter(function (x) { return x.id === id; })[0];
          if (!it) return;
          if (failMode) {
            it.state = 'fail';
            paint('<b>۲) سرور خطا داد (500):</b> رابط کاربری باید به حالت قبلی برگردد تا دروغ نگوید. حالا پیام با انیمیشن حذف می‌شود…');
            timers.push(setTimeout(function () {
              items = items.filter(function (x) { return x.id !== id; });
              paint('<b>۳) برگشت انجام شد (rollback):</b> لیست دوباره با داده‌ی واقعی سرور هم‌خوان است. اگر پیام خطا را هم به کاربر نشان بدهی، تجربه کامل می‌شود.');
            }, 900));
          } else {
            it.state = 'ok';
            paint('<b>۲) سرور تأیید کرد (201):</b> نشان پیام به «ذخیره شد ✓» عوض شد. کاربر از اول کارش را انجام داده بود و این تأیید را حس نکرد.');
          }
        }, 1100));
      });
      paint();
      return function () { timers.forEach(clearTimeout); };
    }
  };

  /* ========================================================
     16) AbortController
  ======================================================== */
  DEMOS['abort-fetch'] = {
    title: 'AbortController: لغو درخواست قبلی',
    desc: 'درخواست‌های پشت‌سرهم بفرست. کلید Abort را خاموش و روشن کن و ببین نتیجه‌ی قدیمی چطور می‌تواند نتیجه‌ی جدید را خراب کند.',
    mount: function (el) {
      var queries = ['ر', 'ریکت', 'ریکت ویو'];
      var durations = [1700, 900, 700];
      var abortOn = true, n = 0, lanes = [], shown = '—', timers = {};

      el.innerHTML =
        '<label class="d-switch"><input type="checkbox" id="abOn" checked /><span>AbortController روشن باشد</span></label>' +
        '<div class="d-row" style="margin-top:10px">' +
          queries.map(function (q, i) { return '<button class="d-btn primary" data-q="' + i + '">تایپ «' + q + '» ▶</button>'; }).join('') +
        '</div>' +
        '<div class="d-ab-lanes" id="abLanes"></div>' +
        '<div class="d-ab-result">روی صفحه نمایش داده می‌شود: <b id="abShown">—</b></div>' +
        '<p class="d-note" id="abNote">دو بار پشت‌سرهم کلیک کن. با Abort روشن، درخواست قبلی لغو می‌شود؛ خاموشش کن تا ببینی جواب قدیمی چطور دیرتر می‌رسد.</p>';

      var lanesEl = el.querySelector('#abLanes'), shownEl = el.querySelector('#abShown'), note = el.querySelector('#abNote');
      var laneEls = {};

      function setLaneState(L, state) {
        L.state = state;
        var node = laneEls[L.id];
        if (!node) return;
        node.className = 'd-ab-lane ' + state;
        node.querySelector('.d-ab-st').textContent = state === 'pending' ? 'در حال ارسال…' : state === 'aborted' ? '✕ لغو شد' : '✓ نتیجه رسید';
      }

      function start(i) {
        var q = queries[i], d = durations[i];
        var aborted = 0;
        if (abortOn) {
          lanes.forEach(function (L) {
            if (L.state === 'pending') { clearTimeout(timers[L.id]); setLaneState(L, 'aborted'); aborted++; }
          });
        }
        var L = { id: ++n, q: q, d: d, state: 'pending' };
        lanes.push(L);
        var node = document.createElement('div');
        node.className = 'd-ab-lane pending';
        node.innerHTML = '<b>#' + F(L.id) + '</b><span>جستجو: «' + L.q + '»</span>' +
          '<i class="d-ab-bar"><em style="animation-duration:' + d + 'ms"></em></i><span class="d-ab-st">در حال ارسال…</span>';
        laneEls[L.id] = node;
        lanesEl.appendChild(node);
        if (lanes.length > 5) { var old = lanes.shift(); if (laneEls[old.id]) { if (laneEls[old.id].parentNode) lanesEl.removeChild(laneEls[old.id]); delete laneEls[old.id]; } }
        if (aborted) note.innerHTML = '<b>درخواست قبلی با AbortController لغو شد.</b> پاسخش به صفحه نمی‌رسد و UI خراب نمی‌شود؛ ولی درخواست ممکن است قبلاً ارسال و روی سرور پردازش شده باشد — abort فقط انتظار کلاینت را قطع می‌کند و کار انجام‌شده‌ی سرور را برنمی‌گرداند.';
        else if (!abortOn) note.innerHTML = 'درخواست بدون Abort فرستاده شد. حالا درخواست بعدی را هم بفرست و ببین کدام زودتر برمی‌گردد.';
        timers[L.id] = setTimeout(function () {
          if (L.state !== 'pending') return;
          setLaneState(L, 'done');
          var stale = lanes.some(function (x) { return x.id > L.id && x.state === 'done'; });
          shown = '«' + q + '»';
          shownEl.textContent = shown;
          if (stale) note.innerHTML = '⚠️ <b>نتیجه‌ی قدیمی دیرتر رسید و نتیجه‌ی جدید را بازنویسی کرد!</b> کاربر الان نتیجه‌ی «' + q + '» را می‌بیند، در حالی که آخرین تایپش چیز دیگری بود. این همان race condition معروف است.';
          else note.innerHTML = 'نتیجه‌ی «' + q + '» نمایش داده شد.' + (lanes.some(function (x) { return x.id > L.id && x.state === 'pending'; }) ? ' (درخواست جدیدتری در راه است؛ بدون Abort ممکن است جواب قدیمی بعداً نتیجه را خراب کند.)' : '');
        }, d);
      }

      el.querySelectorAll('[data-q]').forEach(function (b) {
        b.addEventListener('click', function () { start(Number(b.getAttribute('data-q'))); });
      });
      el.querySelector('#abOn').addEventListener('change', function (e) {
        abortOn = e.target.checked;
        note.innerHTML = abortOn ? 'AbortController روشن شد: هر درخواست تازه، درخواست قبلی را لغو می‌کند.' : 'AbortController خاموش شد: درخواست‌های قبلی ادامه می‌دهند و ممکن است دیرتر برسند.';
      });
      shownEl.textContent = shown;
      return function () { Object.keys(timers).forEach(function (k) { clearTimeout(timers[k]); }); };
    }
  };

  /* ========================================================
     17) IntersectionObserver
  ======================================================== */
  DEMOS['lazy-observer'] = {
    title: 'IntersectionObserver: بارگذاری فقط وقتی دیده می‌شود',
    desc: 'در کادر پایین اسکرول کن. هر کارت فقط وقتی وارد دید شد، تصویرش بارگذاری می‌شود.',
    mount: function (el) {
      var TOTAL = 8;
      var html = '<div class="d-io-head"><span>کارت‌های بارگذاری‌شده: <b id="ioCount">۰</b> از ' + F(TOTAL) + '</span><span class="d-label">اسکرول کن ↓</span></div>' +
        '<div class="d-io-scroller" id="ioBox">';
      for (var i = 1; i <= TOTAL; i++) {
        html += '<div class="d-io-card" data-i="' + i + '"><span class="io-badge">هنوز دیده نشده</span><b>کارت ' + F(i) + '</b><small>تصویر و متن این کارت هنوز بارگذاری نشده</small></div>';
      }
      html += '</div><p class="d-note" id="ioNote">اسکرول کن تا کارت‌های پایین وارد دید شوند. هر بار که کارتی وارد کادر شود، IntersectionObserver به تو خبر می‌دهد.</p>';
      el.innerHTML = html;

      var box = el.querySelector('#ioBox'), countEl = el.querySelector('#ioCount'), note = el.querySelector('#ioNote');
      var loaded = 0;
      if (typeof IntersectionObserver === 'undefined') {
        note.textContent = 'مرورگر تو IntersectionObserver ندارد.';
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var c = en.target;
          if (c.classList.contains('loaded')) return;
          c.classList.add('loaded');
          c.querySelector('.io-badge').textContent = '✓ بارگذاری شد';
          c.querySelector('small').textContent = 'تصویر کارت ' + F(c.getAttribute('data-i')) + ' از سرور گرفته شد';
          loaded++;
          countEl.textContent = F(loaded);
          note.innerHTML = 'کارت ' + F(c.getAttribute('data-i')) + ' وارد دید شد → <b>تصویرش همین حالا بارگذاری شد.</b> ' + (loaded >= TOTAL ? 'همه‌ی کارت‌ها بارگذاری شدند ✓' : 'کارت‌های پایین‌تر هنوز هیچ درخواستی نفرستاده‌اند.');
          io.unobserve(c);
        });
      }, { root: box, threshold: 0.6 });
      box.querySelectorAll('.d-io-card').forEach(function (c) { io.observe(c); });
      return function () { io.disconnect(); };
    }
  };

  /* ========================================================
     18) any vs unknown
  ======================================================== */
  DEMOS['ts-unknown'] = {
    title: 'any در برابر unknown: اعتبارسنجی قبل از استفاده',
    desc: 'تایپ خروجی API را انتخاب کن، مقدار را عوض کن و ببین کد کامپایل می‌شود یا در زمان اجرا می‌ترکد.',
    mount: function (el) {
      var isUnknown = true, isString = true, guard = false;
      el.innerHTML =
        '<div class="d-ts-code" id="tsCode"></div>' +
        '<div class="d-ts-opts">' +
          '<label class="d-switch"><input type="checkbox" id="tsUnk" checked /><span>خروجی <code>unknown</code> باشد (وگرنه <code>any</code>)</span></label>' +
          '<label class="d-switch"><input type="checkbox" id="tsStr" checked /><span>مقداری که API برمی‌گرداند رشته باشد (وگرنه عدد ۴۲)</span></label>' +
          '<label class="d-switch"><input type="checkbox" id="tsGuard" /><span>قبل از استفاده بررسی کن: <code>typeof data === \'string\'</code></span></label>' +
        '</div>' +
        '<div class="d-row"><button class="d-btn primary" id="tsRun">اجرا و تایپ‌چک ▶</button></div>' +
        '<div class="d-ts-res">' +
          '<div class="d-ts-card" id="tsCompile"><b>کامپایلر TypeScript</b><span>هنوز اجرا نشده</span></div>' +
          '<div class="d-ts-card" id="tsRuntime"><b>زمان اجرا (مرورگر)</b><span>هنوز اجرا نشده</span></div>' +
        '</div>' +
        '<p class="d-note" id="tsNote">دکمه را بزن. سه حالت را امتحان کن: unknown بدون بررسی، any بدون بررسی، و بررسی با typeof.</p>';

      var note = el.querySelector('#tsNote');
      function code() {
        return 'const data: ' + (isUnknown ? 'unknown' : 'any') + ' = await res.json() // ' + (isString ? "'سلام'" : '42') + '\n' +
          (guard ? 'if (typeof data === \'string\') {\n  data.toUpperCase() // امن\n} else {\n  console.log(\'مقدار رشته نبود\')\n}' : 'data.toUpperCase() // بدون بررسی');
      }
      function paintCode() { el.querySelector('#tsCode').textContent = code(); }

      function run() {
        var compile = el.querySelector('#tsCompile'), runtime = el.querySelector('#tsRuntime');
        compile.className = 'd-ts-card'; runtime.className = 'd-ts-card';
        if (isUnknown && !guard) {
          compile.classList.add('fail');
          compile.innerHTML = '<b>کامپایلر TypeScript: ✗ خطا</b><span class="d-ts-ltr">error TS18046: \'data\' is of type \'unknown\'.</span><span>در پروژه‌ای که خطای تایپ جلوی بیلد را می‌گیرد، این کد به اجرا نمی‌رسد؛ باید اول تایپش را با <code>typeof</code> یا <code>in</code> محدود کنی. (خود tsc به‌صورت پیش‌فرض با وجود خطا هم JS تولید می‌کند، مگر noEmitOnError روشن باشد.)</span>';
          runtime.innerHTML = '<b>زمان اجرا</b><span>— در بیلد سالم به اجرا نمی‌رسد (خطای تایپ جلویش را می‌گیرد).</span>';
          note.innerHTML = '<b>unknown امن است:</b> TypeScript نمی‌گذارد بدون بررسی از <code>data</code> استفاده کنی.';
          return;
        }
        compile.classList.add('pass');
        compile.innerHTML = '<b>کامپایلر TypeScript: ✓ بدون خطا</b><span>کد کامپایل شد' + (!isUnknown && !guard ? ' — ولی توجه: <code>any</code> تایپ‌چک را دور زد.' : '') + '</span>';
        if (guard) {
          runtime.classList.add('pass');
          runtime.innerHTML = '<b>زمان اجرا: ✓ امن</b><span>' + (isString ? '"سلام" → "SALAM"؟ نه، \'سلام\'.toUpperCase() → \'سلام\' (حروف فارسی تغییر نمی‌کنند).' : 'مقدار عدد ۴۲ بود → شرط رد شد و پیام «مقدار رشته نبود» چاپ شد. برنامه نترکید.') + '</span>';
          note.innerHTML = '<b>بررسی قبل از استفاده، هم برای <code>any</code> هم <code>unknown</code> امن است</b> — اما فقط <code>unknown</code> تو را مجبور به نوشتن این بررسی می‌کند.';
        } else if (isString) {
          runtime.classList.add('pass');
          runtime.innerHTML = '<b>زمان اجرا: ✓ کار کرد</b><span>چون مقدار رشته بود، <code>toUpperCase()</code> مشکلی نداشت.</span>';
          note.innerHTML = 'این بار شانس آوردی. دکمه‌ی «مقدار عدد ۴۲» را امتحان کن تا فرق <code>any</code> و <code>unknown</code> را ببینی.';
        } else {
          runtime.classList.add('fail');
          runtime.innerHTML = '<b>زمان اجرا: ✗ کرش</b><span class="d-ts-ltr">TypeError: data.toUpperCase is not a function</span><span>مقدار از API عدد ۴۲ بود. چون <code>any</code> هیچ هشداری نداد، خطا فقط موقع اجرا و جلوی چشم کاربر معلوم شد.</span>';
          note.innerHTML = '<b>خطر <code>any</code>:</b> کامپایلر ساکت بود، ولی برنامه در زمان اجرا ترکید. با <code>unknown</code> کامپایلر همان اول خطا می‌داد و در بیلد سالم این کد به اجرا نمی‌رسید.';
        }
      }

      el.querySelector('#tsUnk').addEventListener('change', function (e) { isUnknown = e.target.checked; paintCode(); });
      el.querySelector('#tsStr').addEventListener('change', function (e) { isString = e.target.checked; paintCode(); });
      el.querySelector('#tsGuard').addEventListener('change', function (e) { guard = e.target.checked; paintCode(); });
      el.querySelector('#tsRun').addEventListener('click', run);
      paintCode();
    }
  };

  /* ========================================================
     19) Rendering strategies
  ======================================================== */
  DEMOS['render-strategies'] = {
    title: 'CSR، SSR، SSG، ISR و Streaming روی یک صفحه',
    desc: 'راهبرد را انتخاب کن و «درخواست صفحه» را بزن. ببین HTML کجا ساخته می‌شود و چقدر طول می‌کشد تا کاربر محتوا را ببیند.',
    mount: function (el) {
      var STRATS = [
        { id: 'csr', name: 'CSR', where: 'مرورگر', first: 'کند', seo: 'ضعیف‌تر', fresh: 'همیشه تازه', cost: 'ارزان',
          steps: [
            ['۱', 'مرورگر یک HTML تقریباً خالی و بسته‌ی JS را دانلود می‌کند', 'کند'],
            ['۲', 'React اجرا می‌شود و از API داده می‌خواهد', 'کند'],
            ['۳', 'داده می‌رسد و صفحه در مرورگر ساخته می‌شود', 'کند']
          ],
          note: 'کاربر اول یک صفحه‌ی خالی می‌بیند و بعد محتوا می‌آید. مناسب داشبورد و اپ‌های پشت لاگین؛ برای سئو و نمایش اول خوب نیست.' },
        { id: 'ssr', name: 'SSR', where: 'سرور، در هر درخواست', first: 'سریع', seo: 'عالی', fresh: 'همیشه تازه', cost: 'گران‌تر',
          steps: [
            ['۱', 'درخواست به سرور می‌رسد', 'سریع'],
            ['۲', 'سرور داده را می‌خواند و HTML کامل را می‌سازد', 'سریع'],
            ['۳', 'مرورگر HTML آماده را نشان می‌دهد؛ کاربر محتوا را می‌بیند', 'سریع'],
            ['۴', 'JS دانلود و هیدراته می‌شود تا صفحه تعاملی شود', 'کند']
          ],
          note: 'HTML آماده است، پس کاربر و خزنده‌ها محتوا را سریع می‌بینند. اما هر درخواست یک رندر کامل روی سرور می‌خواهد و تا هیدراته شدن، کلیک‌ها ممکن است دیر جواب بدهند.' },
        { id: 'ssg', name: 'SSG', where: 'هنگام بیلد', first: 'فوری', seo: 'عالی', fresh: 'تا بیلد بعدی کهنه', cost: 'ارزان',
          steps: [
            ['۱', 'HTML هنگام بیلد ساخته و روی CDN گذاشته شده', 'فوری'],
            ['۲', 'CDN نسخه‌ی آماده را مستقیم به مرورگر می‌دهد', 'فوری'],
            ['۳', 'مرورگر صفحه را تقریباً فوری نشان می‌دهد', 'فوری']
          ],
          note: 'سریع‌ترین و ارزان‌ترین حالت برای محتوای ثابت: وبلاگ، مستندات و صفحات بازاریابی. عیبش این است که تا بیلد بعدی، محتوا کهنه می‌ماند.' },
        { id: 'isr', name: 'ISR', where: 'بیلد + بازسازی در پس‌زمینه', first: 'فوری', seo: 'عالی', fresh: 'تازه با کمی تأخیر', cost: 'ارزان',
          steps: [
            ['۱', 'CDN نسخه‌ی کش‌شده را فوری به مرورگر می‌دهد', 'فوری'],
            ['۲', 'چون زمان revalidate گذشته، سرور در پس‌زمینه نسخه‌ی تازه را می‌سازد', 'سریع'],
            ['۳', 'درخواست بعدی نسخه‌ی تازه را می‌گیرد؛ کاربر منتظر نماند', 'فوری']
          ],
          note: 'ترکیب سرعت SSG با تازگی: صفحه مثل SSG از CDN می‌آید، ولی هر چند وقت یک بار بی‌سروصدا دوباره ساخته می‌شود. مناسب صفحه‌ی محصولات و کاتالوگ‌ها.' },
        { id: 'stream', name: 'Streaming', where: 'سرور، تکه‌تکه با Suspense', first: 'پوسته فوری', seo: 'عالی', fresh: 'همیشه تازه', cost: 'گران‌تر',
          steps: [
            ['۱', 'سرور پوسته‌ی صفحه (هدر و منو) را فوری می‌فرستد', 'فوری'],
            ['۲', 'بخش‌های کند (مثل پیشنهادها) داخل Suspense جا می‌مانند', 'سریع'],
            ['۳', 'هر بخش که آماده شد، تکه‌تکه به همان صفحه می‌رسد', 'سریع']
          ],
          note: 'کاربر اول پوسته را می‌بیند و بخش‌های کند بعداً پر می‌شوند؛ زمان انتظار حس نمی‌شود. برای صفحه‌های سنگین با بخش‌های مستقل عالی است.' }
      ];

      el.innerHTML =
        '<div class="d-rs-tabs" id="rsTabs">' + STRATS.map(function (s, i) {
          return '<button class="d-rs-tab' + (i === 0 ? ' active' : '') + '" data-i="' + i + '">' + s.name + '</button>';
        }).join('') + '</div>' +
        '<div class="d-row"><button class="d-btn primary" id="rsRun">درخواست صفحه ▶</button><span class="d-rs-where" id="rsWhere"></span></div>' +
        '<div class="d-rs-metrics" id="rsMetrics"></div>' +
        '<div class="d-rs-flow" id="rsFlow"></div>' +
        '<p class="d-note" id="rsNote">یک راهبرد را انتخاب کن و دکمه را بزن. بعد راهبرد دیگری را امتحان کن و زمان نمایش، سئو و تازگی داده را مقایسه کن.</p>';

      var cur = 0, timers = [];
      var tabs = el.querySelector('#rsTabs'), flow = el.querySelector('#rsFlow'), note = el.querySelector('#rsNote');
      var where = el.querySelector('#rsWhere'), metrics = el.querySelector('#rsMetrics');

      function clearTimers() { timers.forEach(clearTimeout); timers = []; }
      function tone(v) {
        if (/کند|ضعیف/.test(v)) return 'bad';
        if (/کهنه|گران|تأخیر/.test(v)) return 'warn';
        return 'good';
      }
      function chip(label, value) {
        return '<div class="d-rs-chip ' + tone(value) + '"><small>' + label + '</small><b>' + value + '</b></div>';
      }
      function reset() {
        clearTimers();
        var s = STRATS[cur];
        tabs.querySelectorAll('.d-rs-tab').forEach(function (b) { b.classList.toggle('active', Number(b.getAttribute('data-i')) === cur); });
        where.innerHTML = 'HTML کجا ساخته می‌شود؟ <b>' + s.where + '</b>';
        metrics.innerHTML = chip('نمایش اول', s.first) + chip('سئو', s.seo) + chip('تازگی داده', s.fresh) + chip('هزینه‌ی سرور', s.cost);
        flow.innerHTML = '';
        note.textContent = 'دکمه‌ی «درخواست صفحه» را بزن تا مراحل ' + s.name + ' را ببینی.';
      }
      function run() {
        clearTimers();
        var s = STRATS[cur];
        flow.innerHTML = '';
        note.textContent = 'در حال اجرای ' + s.name + '…';
        s.steps.forEach(function (st, idx) {
          timers.push(setTimeout(function () {
            var row = document.createElement('div');
            row.className = 'd-rs-step ' + tone(st[2]);
            row.innerHTML = '<span class="d-rs-n">' + st[0] + '</span><span class="d-rs-txt">' + st[1] + '</span><span class="d-rs-badge">' + st[2] + '</span>';
            flow.appendChild(row);
            void row.offsetWidth;
            row.classList.add('show');
            if (idx === s.steps.length - 1) {
              note.innerHTML = '<b>' + s.name + ':</b> ' + s.note;
              var doneEl = document.createElement('div');
              doneEl.className = 'd-rs-done';
              doneEl.innerHTML = '✓ صفحه آماده شد — نمایش اول: <b>' + s.first + '</b> · تازگی داده: <b>' + s.fresh + '</b>';
              flow.appendChild(doneEl);
            }
          }, idx * 520));
        });
      }

      tabs.addEventListener('click', function (e) {
        var b = e.target.closest('.d-rs-tab');
        if (!b) return;
        cur = Number(b.getAttribute('data-i'));
        reset();
      });
      el.querySelector('#rsRun').addEventListener('click', run);
      reset();
      return clearTimers;
    }
  };

  /* ========================================================
     20) Docker layers & cache
  ======================================================== */
  DEMOS['docker-layers'] = {
    title: 'کش لایه‌های Docker: ترتیب دستورها چقدر مهم است؟',
    desc: 'روی هر دستور Dockerfile کلیک کن تا تغییرش بدهی. ببین کدام لایه‌ها از کش می‌آیند و بیلد چقدر طول می‌کشد.',
    mount: function (el) {
      var SETS = {
        good: {
          src: 4,
          layers: [
            { cmd: 'FROM node:22-alpine', t: 2, what: 'ایمیج پایه' },
            { cmd: 'WORKDIR /app', t: 0, what: 'پوشه‌ی کار' },
            { cmd: 'COPY package*.json ./', t: 1, what: 'فقط لیست پکیج‌ها' },
            { cmd: 'RUN npm ci', t: 28, what: 'نصب وابستگی‌ها' },
            { cmd: 'COPY . .', t: 1, what: 'کد منبع' },
            { cmd: 'RUN npm run build', t: 14, what: 'بیلد پروژه' },
            { cmd: 'CMD ["node", "dist/server.js"]', t: 0, what: 'دستور اجرا' }
          ]
        },
        bad: {
          src: 2,
          layers: [
            { cmd: 'FROM node:22-alpine', t: 2, what: 'ایمیج پایه' },
            { cmd: 'WORKDIR /app', t: 0, what: 'پوشه‌ی کار' },
            { cmd: 'COPY . .', t: 1, what: 'کل پروژه، حتی package.json' },
            { cmd: 'RUN npm ci', t: 28, what: 'نصب وابستگی‌ها' },
            { cmd: 'RUN npm run build', t: 14, what: 'بیلد پروژه' },
            { cmd: 'CMD ["node", "dist/server.js"]', t: 0, what: 'دستور اجرا' }
          ]
        }
      };
      el.innerHTML =
        '<div class="d-dk-modes" id="dkModes">' +
          '<button class="d-dk-mode active" data-m="good">Dockerfile بهینه</button>' +
          '<button class="d-dk-mode" data-m="bad">ترتیب بد: کد قبل از npm ci</button>' +
        '</div>' +
        '<p class="d-dk-hint">فرض کن یک خط از <b>کد منبع</b> را عوض کرده‌ای. روی هر خط Dockerfile کلیک کن تا آن را «تغییر‌یافته» یا «بدون تغییر» کنی.</p>' +
        '<div class="d-dk-list" id="dkList"></div>' +
        '<div class="d-dk-sum" id="dkSum"></div>' +
        '<p class="d-note" id="dkNote"></p>';

      var mode = 'good', changed = {};
      var list = el.querySelector('#dkList'), sum = el.querySelector('#dkSum'), note = el.querySelector('#dkNote'), modes = el.querySelector('#dkModes');

      function resetChanged() {
        changed = {};
        changed[SETS[mode].src] = true;
      }
      function paint() {
        var set = SETS[mode];
        var first = -1;
        set.layers.forEach(function (l, i) { if (changed[i] && first === -1) first = i; });
        var rebuilt = 0, secs = 0, html = '';
        set.layers.forEach(function (l, i) {
          var isReb = first !== -1 && i >= first;
          if (isReb) { rebuilt++; secs += l.t; }
          html += '<button class="d-dk-row ' + (isReb ? 'rebuilt' : 'cached') + (changed[i] ? ' changed' : '') + '" data-i="' + i + '">' +
            '<span class="d-dk-n">' + F(i + 1) + '</span>' +
            '<code class="d-dk-cmd">' + l.cmd.replace(/</g, '&lt;') + '</code>' +
            '<span class="d-dk-what">' + l.what + (changed[i] ? ' <em>· تغییر کرد</em>' : '') + '</span>' +
            '<span class="d-dk-st">' + (isReb ? '⟳ از نو ساخته شد' : '✓ از کش آمد') + '</span>' +
          '</button>';
        });
        list.innerHTML = html;
        sum.innerHTML =
          '<div class="d-dk-stat ' + (secs > 20 ? 'warn' : 'good') + '"><small>زمان بیلد (شبیه‌سازی)</small><b>' + F(secs) + ' ثانیه</b></div>' +
          '<div class="d-dk-stat"><small>لایه‌های بازسازی‌شده</small><b>' + F(rebuilt) + ' از ' + F(set.layers.length) + '</b></div>' +
          '<div class="d-dk-stat good"><small>لایه‌های کش‌شده</small><b>' + F(set.layers.length - rebuilt) + ' لایه</b></div>';
        note.innerHTML = first === -1
          ? '<b>هیچ چیز عوض نشده:</b> همه‌ی لایه‌ها از کش می‌آیند و بیلد تقریباً فوری است.'
          : mode === 'good'
            ? '<b>ترتیب بهینه:</b> Docker از اولین لایه‌ی تغییر‌یافته به بعد را از نو می‌سازد. چون <code>package*.json</code> و <code>npm ci</code> قبل از کپی کد آمده‌اند، تغییر کد فقط لایه‌های آخر را بازسازی می‌کند. زمان‌های این دمو مثال و شبیه‌سازی‌اند. دقت کن <code>npm ci</code> به <code>package-lock.json</code> نیاز دارد و بدون آن خطا می‌دهد؛ برای همین <code>COPY package*.json</code> باید lockfile را هم بیاورد.'
            : '<b>ترتیب بد:</b> چون <code>COPY . .</code> قبل از <code>npm ci</code> است، هر تغییر کوچک در کد، لایه‌ی نصب وابستگی‌ها را هم باطل می‌کند و بیلد چند برابر طول می‌کشد. حالا دکمه‌ی «Dockerfile بهینه» را ببین.';
      }

      list.addEventListener('click', function (e) {
        var b = e.target.closest('.d-dk-row');
        if (!b) return;
        var i = Number(b.getAttribute('data-i'));
        changed[i] = !changed[i];
        paint();
      });
      modes.addEventListener('click', function (e) {
        var b = e.target.closest('.d-dk-mode');
        if (!b) return;
        mode = b.getAttribute('data-m');
        modes.querySelectorAll('.d-dk-mode').forEach(function (x) { x.classList.toggle('active', x === b); });
        resetChanged();
        paint();
      });
      resetChanged();
      paint();
    }
  };

  window.DEMOS = DEMOS;
})();
