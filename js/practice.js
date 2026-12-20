(function () {
  'use strict';

  function show(v) {
    try {
      var s = typeof v === 'string' ? '\'' + v + '\'' : JSON.stringify(v);
      return s === undefined ? String(v) : s;
    } catch (e) { return String(v); }
  }
  function eq(fn, args, expected) {
    var got;
    try { got = fn.apply(null, args); } catch (e) { throw new Error('کد خطا داد: ' + (e && e.message ? e.message : e)); }
    if (JSON.stringify(got) !== JSON.stringify(expected)) {
      throw new Error('برای ' + show(args) + ' خروجی ' + show(expected) + ' انتظار می‌رفت، ولی ' + show(got) + ' برگشت.');
    }
  }

  var P = {};

  /* ---------- 04: js-types ---------- */
  P['js-types'] = {
    name: 'capitalizeWords',
    title: 'حرف اول هر کلمه را بزرگ کن',
    prompt: '<p>تابعی به نام <code>capitalizeWords</code> بنویس که یک رشته بگیرد و هر کلمه‌اش را با حرف بزرگ شروع کند. اول و آخر رشته را trim کن و چند فاصله‌ی پشت‌سرهم را به یک فاصله تبدیل کن.</p><p>مثال: <code>capitalizeWords(\'hello world\')</code> → <code>\'Hello World\'</code></p>',
    starter: 'function capitalizeWords(str) {\n  // کد خودت را اینجا بنویس\n  return str;\n}\n',
    hint: 'اول با <code>trim()</code> و <code>split(/\\s+/)</code> کلمه‌ها را جدا کن. برای هر کلمه حرف اول را با <code>toUpperCase()</code> بزرگ کن و بقیه را با <code>slice(1).toLowerCase()</code> کوچک نگه دار. آخر با <code>join(\' \')</code> به هم بچسبان. رشته‌ی خالی را جدا هندل کن.',
    solution: 'function capitalizeWords(str) {\n  return str.trim().split(/\\s+/).filter(Boolean)\n    .map(function (w) { return w[0].toUpperCase() + w.slice(1).toLowerCase(); })\n    .join(\' \');\n}\n',
    tests: [
      { title: 'دو کلمه‌ی ساده', check: function (fn) { eq(fn, ['hello world'], 'Hello World'); } },
      { title: 'فاصله‌های اضافه و حروف بزرگ', check: function (fn) { eq(fn, ['  react  IS   fun '], 'React Is Fun'); } },
      { title: 'رشته‌ی خالی', check: function (fn) { eq(fn, [''], ''); } }
    ]
  };

  /* ---------- 04: functions-closures ---------- */
  P['functions-closures'] = {
    name: 'makeCounter',
    title: 'شمارنده با کلوزر',
    prompt: '<p>تابعی به نام <code>makeCounter</code> بنویس که یک عدد شروع اختیاری بگیرد (پیش‌فرض ۰) و یک تابع برگرداند. هر بار که آن تابع را صدا بزنی، یکی به شمارش اضافه شود و مقدار جدید برگردد. هر شمارنده باید مستقل باشد.</p><p>مثال: <code>const c = makeCounter(); c(); c();</code> → <code>1</code> سپس <code>2</code></p>',
    starter: 'function makeCounter(start) {\n  // کد خودت را اینجا بنویس\n  return function () {\n    return 0;\n  };\n}\n',
    hint: 'یک متغیر محلی داخل <code>makeCounter</code> بساز (مثلاً <code>let n = start || 0</code>). تابع داخلی به همین متغیر دسترسی دارد و بین صدا زدن‌ها زنده می‌ماند — این همان کلوزر است.',
    solution: 'function makeCounter(start) {\n  var n = start || 0;\n  return function () {\n    n += 1;\n    return n;\n  };\n}\n',
    tests: [
      { title: 'شمردن از صفر', check: function (fn) { var c = fn(); var a = [c(), c(), c()]; if (JSON.stringify(a) !== '[1,2,3]') throw new Error('خروجی ' + show(a) + ' شد، ولی [1,2,3] انتظار می‌رفت.'); } },
      { title: 'شروع از عدد دلخواه', check: function (fn) { var c = fn(10); var a = [c(), c()]; if (JSON.stringify(a) !== '[11,12]') throw new Error('خروجی ' + show(a) + ' شد، ولی [11,12] انتظار می‌رفت.'); } },
      { title: 'دو شمارنده‌ی مستقل', check: function (fn) { var a = fn(), b = fn(); a(); a(); var x = a(); var y = b(); if (x !== 3 || y !== 1) throw new Error('شمارنده‌ها باید مستقل باشند: اولی 3 و دومی 1 انتظار می‌رفت، ولی ' + show([x, y]) + ' شد.'); } }
    ]
  };

  /* ---------- 04: arrays-functional ---------- */
  P['arrays-functional'] = {
    name: 'groupBy',
    title: 'گروه‌بندی با reduce',
    prompt: '<p>تابعی به نام <code>groupBy</code> بنویس که آرایه‌ای از شیءها و نام یک کلید را بگیرد و شیءای برگرداند که هر کلیدش یک گروه است.</p><p>مثال: <code>groupBy([{role:\'a\'},{role:\'b\'},{role:\'a\'}], \'role\')</code> → <code>{ a: [{role:\'a\'},{role:\'a\'}], b: [{role:\'b\'}] }</code></p>',
    starter: 'function groupBy(items, key) {\n  // کد خودت را اینجا بنویس\n  return {};\n}\n',
    hint: 'با <code>reduce</code> و یک شیء بدون prototype شروع کن: <code>Object.create(null)</code>. شیء ساده <code>{}</code> برای کلیدهایی مثل <code>__proto__</code> و <code>constructor</code> می‌ترکد، چون <code>acc[k]</code> مقدار ارثی truthy برمی‌گرداند و <code>.push</code> ندارد. برای هر آیتم، مقدار <code>item[key]</code> را کلید گروه بگیر؛ اگر آن گروه نبود بسازش و آیتم را push کن.',
    solution: 'function groupBy(items, key) {\n  return items.reduce(function (acc, item) {\n    var k = item[key];\n    if (!acc[k]) acc[k] = [];\n    acc[k].push(item);\n    return acc;\n  }, Object.create(null));  // شیء ساده روی کلید __proto__ می‌ترکد\n}\n',
    tests: [
      { title: 'دو گروه', check: function (fn) { var items = [{ role: 'a', n: 1 }, { role: 'b', n: 2 }, { role: 'a', n: 3 }]; eq(fn, [items, 'role'], { a: [{ role: 'a', n: 1 }, { role: 'a', n: 3 }], b: [{ role: 'b', n: 2 }] }); } },
      { title: 'آرایه‌ی خالی', check: function (fn) { eq(fn, [[], 'x'], {}); } },
      { title: 'کلید عددی', check: function (fn) { var items = [{ id: 1, t: 'a' }, { id: 2, t: 'b' }, { id: 1, t: 'c' }]; eq(fn, [items, 'id'], { 1: [{ id: 1, t: 'a' }, { id: 1, t: 'c' }], 2: [{ id: 2, t: 'b' }] }); } },
      { title: 'کلیدهای خاص __proto__ و constructor', check: function (fn) { var r = fn([{ role: '__proto__', n: 1 }, { role: 'constructor', n: 2 }, { role: '__proto__', n: 3 }], 'role'); if (!r || !Array.isArray(r['__proto__']) || r['__proto__'].length !== 2 || !Array.isArray(r['constructor']) || r['constructor'].length !== 1) throw new Error('کلیدهای خاص باید گروه واقعی بسازند، ولی خروجی ' + show(r) + ' شد. راه‌حل: Object.create(null) یا Map.'); } }
    ]
  };

  /* ---------- 05: promises-async ---------- */
  P['promises-async'] = {
    name: 'withTimeout',
    title: 'مهلت برای یک Promise',
    prompt: '<p>تابعی به نام <code>withTimeout</code> بنویس که یک promise و یک عدد میلی‌ثانیه بگیرد. اگر promise تا آن زمان تمام شد، نتیجه‌اش را برگردان. اگر دیرتر تمام شد، با خطای <code>new Error(\'timeout\')</code> رد شو.</p><p>نکته: با <code>Promise.race</code> خیلی کوتاه می‌شود.</p>',
    starter: 'function withTimeout(promise, ms) {\n  // کد خودت را اینجا بنویس\n  return promise;\n}\n',
    hint: 'یک promise برای تایمر بساز که بعد از <code>ms</code> با <code>reject(new Error(\'timeout\'))</code> رد شود. بعد <code>Promise.race([promise, timeoutPromise])</code> را برگردان. اگر خواستی حرفه‌ای‌تر باشد، در هر دو حالت <code>clearTimeout</code> را هم انجام بده.',
    solution: 'function withTimeout(promise, ms) {\n  var timer;\n  var timeout = new Promise(function (_, reject) {\n    timer = setTimeout(function () { reject(new Error(\'timeout\')); }, ms);\n  });\n  return Promise.race([promise, timeout]).finally(function () { clearTimeout(timer); });\n}\n',
    tests: [
      { title: 'زودتر از مهلت تمام می‌شود', check: async function (fn) { var r = await fn(new Promise(function (res) { setTimeout(function () { res('ok'); }, 5); }), 60); if (r !== 'ok') throw new Error('نتیجه باید \'ok\' باشد، ولی ' + show(r) + ' شد.'); } },
      { title: 'از مهلت رد می‌شود', check: async function (fn) { var err = null; try { await fn(new Promise(function (res) { setTimeout(function () { res('late'); }, 80); }), 15); } catch (e) { err = e; } if (!err || err.message !== 'timeout') throw new Error('باید با خطای timeout رد می‌شد، ولی ' + (err ? 'خطای «' + err.message + '»' : 'بدون خطا برگشت') + '.'); } },
      { title: 'خطای خود promise رد می‌شود', check: async function (fn) { var err = null; try { await fn(Promise.reject(new Error('boom')), 60); } catch (e) { err = e; } if (!err || err.message !== 'boom') throw new Error('خطای اصلی promise باید رد شود؛ خطای دیدم‌شده: ' + (err ? err.message : 'هیچ').concat('.')); } }
    ]
  };

  /* ---------- 05: js-collections ---------- */
  P['js-collections'] = {
    name: 'hasDuplicates',
    title: 'پیدا کردن مقدار تکراری با Set',
    prompt: '<p>تابعی به نام <code>hasDuplicates</code> بنویس که اگر آرایه مقدار تکراری داشت <code>true</code> و در غیر این صورت <code>false</code> برگرداند.</p><p>مثال: <code>hasDuplicates([1, 2, 2])</code> → <code>true</code></p>',
    starter: 'function hasDuplicates(arr) {\n  // کد خودت را اینجا بنویس\n  return false;\n}\n',
    hint: '<code>new Set(arr).size</code> تعداد مقدارهای یکتا را می‌دهد. آن را با <code>arr.length</code> مقایسه کن — یک خط کافی است.',
    solution: 'function hasDuplicates(arr) {\n  return new Set(arr).size !== arr.length;\n}\n',
    tests: [
      { title: 'بدون تکرار', check: function (fn) { eq(fn, [[1, 2, 3]], false); } },
      { title: 'عدد تکراری', check: function (fn) { eq(fn, [[1, 2, 2]], true); } },
      { title: 'رشته‌ی تکراری', check: function (fn) { eq(fn, [['a', 'b', 'a']], true); } },
      { title: 'آرایه‌ی خالی', check: function (fn) { eq(fn, [[]], false); } }
    ]
  };

  /* ---------- 05: js-iterators-proxy ---------- */
  P['js-iterators-proxy'] = {
    name: 'range',
    title: 'Generator برای بازه‌ی اعداد',
    prompt: '<p>یک generator به نام <code>range(start, end, step)</code> بنویس که عددهای <code>start</code> تا قبل از <code>end</code> را با گام <code>step</code> (پیش‌فرض ۱) یکی‌یکی تولید کند. اگر <code>step</code> بزرگ‌تر از صفر نبود، خطای <code>new Error(\'step must be positive\')</code> بده.</p><p>مثال: <code>[...range(1, 5)]</code> → <code>[1, 2, 3, 4]</code> و <code>[...range(0, 10, 3)]</code> → <code>[0, 3, 6, 9]</code></p>',
    starter: 'function* range(start, end, step) {\n  // کد خودت را اینجا بنویس\n  // yield کنید!\n}\n',
    hint: 'بعد از <code>function*</code> می‌توانی با <code>yield</code> مقدار بدهی. اگر <code>step === undefined</code> باشد آن را ۱ بگذار. در یک حلقه <code>for (let i = start; i &lt; end; i += step) yield i;</code> بنویس. برای خطا قبل از حلقه <code>if (step &lt;= 0) throw new Error(\'step must be positive\')</code> بگذار.',
    solution: 'function* range(start, end, step) {\n  if (step === undefined) step = 1;\n  if (step <= 0) throw new Error(\'step must be positive\');\n  for (var i = start; i < end; i += step) {\n    yield i;\n  }\n}\n',
    tests: [
      { title: 'بازه‌ی ساده', check: function (fn) { var out = []; for (var v of fn(1, 5)) out.push(v); if (JSON.stringify(out) !== '[1,2,3,4]') throw new Error('خروجی ' + show(out) + ' شد، ولی [1,2,3,4] انتظار می‌رفت.'); } },
      { title: 'با گام', check: function (fn) { var fn2 = fn; var out = []; for (var v of fn2(0, 10, 3)) out.push(v); if (JSON.stringify(out) !== '[0,3,6,9]') throw new Error('خروجی ' + show(out) + ' شد، ولی [0,3,6,9] انتظار می‌رفت.'); } },
      { title: 'گام نامعتبر', check: function (fn) { var err = null; try { var it = fn(0, 5, 0); it.next(); } catch (e) { err = e; } if (!err || err.message !== 'step must be positive') throw new Error('باید خطای step must be positive می‌داد.'); } }
    ]
  };

  /* ---------- 08: react-performance ---------- */
  P['react-performance'] = {
    name: 'shallowEqual',
    title: 'مقایسه‌ی سطحی دو شیء (منطق React.memo)',
    prompt: '<p><code>React.memo</code> با مقایسه‌ی سطحی props تصمیم می‌گیرد کامپوننت را دوباره رندر کند یا نه. (<code>useMemo</code> props مقایسه نمی‌کند؛ وابستگی‌هایش را با <code>Object.is</code> چک می‌کند.) تابعی به نام <code>shallowEqual(a, b)</code> بنویس که اگر دو شیء همان تعداد کلید را داشتند و همه‌ی مقدارهایشان با <code>Object.is</code> برابر بود <code>true</code> برگرداند.</p><p>مثال: <code>shallowEqual({a: 1, b: 2}, {a: 1, b: 2})</code> → <code>true</code>، <code>shallowEqual({a: 1}, {a: 2})</code> → <code>false</code></p>',
    starter: 'function shallowEqual(a, b) {\n  // کد خودت را اینجا بنویس\n  return false;\n}\n',
    hint: 'اول اگر <code>Object.is(a, b)</code> بود <code>true</code> برگردان. بعد تعداد کلیدها را با <code>Object.keys(a).length</code> مقایسه کن. آخر با <code>every</code> چک کن هر کلید در <code>b</code> باشد و <code>Object.is(a[k], b[k])</code> برقرار باشد. یادت باشد <code>Object.is(NaN, NaN)</code> برابر است.',
    solution: 'function shallowEqual(a, b) {\n  if (Object.is(a, b)) return true;\n  if (typeof a !== \'object\' || a === null || typeof b !== \'object\' || b === null) return false;\n  var ka = Object.keys(a), kb = Object.keys(b);\n  if (ka.length !== kb.length) return false;\n  return ka.every(function (k) {\n    return Object.prototype.hasOwnProperty.call(b, k) && Object.is(a[k], b[k]);\n  });\n}\n',
    tests: [
      { title: 'مقادیر یکسان', check: function (fn) { eq(fn, [{ a: 1, b: 2 }, { a: 1, b: 2 }], true); } },
      { title: 'مقدار متفاوت', check: function (fn) { eq(fn, [{ a: 1 }, { a: 2 }], false); } },
      { title: 'تعداد کلید متفاوت', check: function (fn) { eq(fn, [{ a: 1 }, { a: 1, b: undefined }], false); } },
      { title: 'کلید متفاوت با مقدار یکسان', check: function (fn) { eq(fn, [{ a: 1 }, { b: 1 }], false); } },
      { title: 'NaN با NaN برابر است', check: function (fn) { eq(fn, [{ x: NaN }, { x: NaN }], true); } }
    ]
  };

  /* ---------- 09: state-management ---------- */
  P['state-management'] = {
    name: 'todoReducer',
    title: 'ریدوسر خالص برای لیست کارها',
    prompt: '<p>یک ریدوسر خالص به نام <code>todoReducer(state, action)</code> بنویس. <code>state</code> آرایه‌ای از <code>{ id, text, done }</code> است و actionها این‌ها هستند:</p><ul><li><code>{ type: \'add\', id, text }</code>: آیتم جدید با <code>done: false</code> به آخر لیست اضافه شود.</li><li><code>{ type: \'toggle\', id }</code>: مقدار <code>done</code> آن آیتم برعکس شود.</li><li><code>{ type: \'remove\', id }</code>: آن آیتم حذف شود.</li><li>هر action دیگر: همان state بدون تغییر برگردد.</li></ul><p>مهم: state قبلی را تغییر نده (بدون <code>push</code> یا تغییر مستقیم)؛ یک آرایه یا آیتم جدید برگردان.</p>',
    starter: 'function todoReducer(state, action) {\n  // کد خودت را اینجا بنویس\n  return state;\n}\n',
    hint: 'برای add از <code>state.concat([{...}])</code> و برای toggle/remove از <code>map</code> و <code>filter</code> استفاده کن که آرایه‌ی جدید می‌سازند. برای toggle آیتم را کپی کن: <code>Object.assign({}, item, { done: !item.done })</code>. در انتها <code>return state</code> برای action ناشناخته.',
    solution: 'function todoReducer(state, action) {\n  switch (action.type) {\n    case \'add\':\n      return state.concat([{ id: action.id, text: action.text, done: false }]);\n    case \'toggle\':\n      return state.map(function (t) {\n        return t.id === action.id ? Object.assign({}, t, { done: !t.done }) : t;\n      });\n    case \'remove\':\n      return state.filter(function (t) { return t.id !== action.id; });\n    default:\n      return state;\n  }\n}\n',
    tests: [
      { title: 'افزودن', check: function (fn) { eq(fn, [[], { type: 'add', id: 1, text: 'تمرین' }], [{ id: 1, text: 'تمرین', done: false }]); } },
      { title: 'برعکس کردن done', check: function (fn) { eq(fn, [[{ id: 1, text: 'a', done: false }], { type: 'toggle', id: 1 }], [{ id: 1, text: 'a', done: true }]); } },
      { title: 'حذف', check: function (fn) { eq(fn, [[{ id: 1, text: 'a', done: false }, { id: 2, text: 'b', done: true }], { type: 'remove', id: 1 }], [{ id: 2, text: 'b', done: true }]); } },
      { title: 'بدون تغییر دادن state قبلی', check: function (fn) { var orig = [{ id: 1, text: 'a', done: false }]; fn(orig, { type: 'toggle', id: 1 }); if (orig[0].done !== false) throw new Error('state قبلی تغییر کرد! ریدوسر باید خالص باشد و فقط نسخه‌ی جدید بسازد.'); } },
      { title: 'action ناشناخته', check: function (fn) { var s = [{ id: 1, text: 'a', done: false }]; eq(fn, [s, { type: '???', id: 1 }], s); } }
    ]
  };

  /* ---------- 09: api-clients ---------- */
  P['api-clients'] = {
    name: 'buildQuery',
    title: 'ساخت query string امن',
    prompt: '<p>تابعی به نام <code>buildQuery(params)</code> بنویس که یک شیء پارامتر بگیرد و query string بسازد.</p><p>مثال: <code>buildQuery({ q: \'hello world\', page: 2 })</code> → <code>\'q=hello%20world&amp;page=2\'</code></p><p>مقدارهای <code>undefined</code> و <code>null</code> باید حذف شوند. دامنه‌ی این تمرین فقط مقدارهای ساده‌ی رشته‌ای، عددی و بولین است؛ آرایه و شیء جزو قرارداد نیستند (با <code>String(...)</code> به <code>1,2</code> و <code>[object Object]</code> تبدیل می‌شوند که معمولاً خواسته‌ی API نیست؛ برای آن‌ها <code>URLSearchParams</code> با چند مقدار هم‌کلید راه درست است). ترتیب کلیدها ترتیب پیمایش شیء در جاوااسکریپت است؛ دقت کن کلیدهای عددی‌مانند طبق مشخصات زبان اول و به ترتیب عددی می‌آیند، نه ترتیب درج.</p>',
    starter: 'function buildQuery(params) {\n  // کد خودت را اینجا بنویس\n  return \'\';\n}\n',
    hint: 'با <code>Object.keys(params)</code> روی کلیدها بگرد. برای هر کلید که مقدارش <code>null</code> یا <code>undefined</code> نیست، <code>encodeURIComponent(key) + \'=\' + encodeURIComponent(value)</code> را به آرایه اضافه کن و آخر با <code>&amp;</code> به هم بچسبان.',
    solution: 'function buildQuery(params) {\n  return Object.keys(params)\n    .filter(function (k) { return params[k] !== undefined && params[k] !== null; })\n    .map(function (k) { return encodeURIComponent(k) + \'=\' + encodeURIComponent(String(params[k])); })\n    .join(\'&\');\n}\n',
    tests: [
      { title: 'مقدار با فاصله', check: function (fn) { eq(fn, [{ q: 'hello world', page: 2 }], 'q=hello%20world&page=2'); } },
      { title: 'حذف null و undefined', check: function (fn) { eq(fn, [{ a: 1, b: null, c: undefined, d: 'x' }], 'a=1&d=x'); } },
      { title: 'شیء خالی', check: function (fn) { eq(fn, [{}], ''); } },
      { title: 'مقدار false حفظ می‌شود', check: function (fn) { eq(fn, [{ flag: false }], 'flag=false'); } }
    ]
  };

  /* ---------- 12: web-security ---------- */
  P['web-security'] = {
    name: 'escapeHtml',
    title: 'امن کردن متن کاربر برای HTML',
    prompt: '<p>وقتی متن کاربر را داخل HTML می‌گذاری، کاراکترهای ویژه می‌توانند ساختار صفحه را بشکنند و راه XSS باز کنند. تابعی به نام <code>escapeHtml(str)</code> بنویس که این کاراکترها را جایگزین کند:</p><p><b>دامنه‌ی این escape:</b> فقط متن داخل عنصر و attribute نقل‌قول‌دار را امن می‌کند. برای <code>href</code> با <code>javascript:</code>، attribute بدون نقل‌قول یا داخل <code>&lt;script&gt;</code> کافی نیست و هر context راه‌حل خودش را می‌خواهد. در عمل، تا جای ممکن از <code>textContent</code> و escape خودکار فریم‌ورک استفاده کن، نه چسباندن رشته‌ی HTML.</p><p><code>&amp;</code> → <code>&amp;amp;</code>، <code>&lt;</code> → <code>&amp;lt;</code>، <code>&gt;</code> → <code>&amp;gt;</code>، <code>"</code> → <code>&amp;quot;</code>، <code>\'</code> → <code>&amp;#39;</code></p><p>مثال: <code>escapeHtml(\'&lt;b&gt;hi&lt;/b&gt;\')</code> → <code>\'&amp;lt;b&amp;gt;hi&amp;lt;/b&amp;gt;\'</code></p>',
    starter: 'function escapeHtml(str) {\n  // کد خودت را اینجا بنویس\n  return str;\n}\n',
    hint: '<code>&amp;</code> را <b>اول</b> جایگزین کن، وگرنه بقیه‌ی جایگزینی‌ها دوباره escape می‌شوند. یک نقشه (object) بساز و با <code>replace(/[&amp;&lt;&gt;"\']/g, function (ch) { return map[ch]; })</code> یک‌جا انجامش بده — این روش تمیزتر است.',
    solution: 'function escapeHtml(str) {\n  var map = { \'&\': \'&amp;\', \'<\': \'&lt;\', \'>\': \'&gt;\', \'"\': \'&quot;\', "\\\'": \'&#39;\' };\n  return String(str).replace(/[&<>"\']/g, function (ch) { return map[ch]; });\n}\n',
    tests: [
      { title: 'تگ مخرب', check: function (fn) { eq(fn, ['<script>alert(1)</script>'], '&lt;script&gt;alert(1)&lt;/script&gt;'); } },
      { title: 'علامت نقل‌قول', check: function (fn) { eq(fn, ['<img src=x onerror="alert(1)">'], '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'); } },
      { title: 'آمپرسند', check: function (fn) { eq(fn, ['a & b'], 'a &amp; b'); } },
      { title: 'تک‌کوتیشن', check: function (fn) { eq(fn, ["it's ok"], 'it&#39;s ok'); } },
      { title: 'متن امن دست‌نخورده می‌ماند', check: function (fn) { eq(fn, ['سلام دنیا 123'], 'سلام دنیا 123'); } }
    ]
  };

  /* ---------- 13: algorithms-big-o ---------- */
  P['algorithms-big-o'] = {
    name: 'twoSum',
    title: 'Two Sum در زمان O(n)',
    prompt: '<p>تابعی به نام <code>twoSum(nums, target)</code> بنویس که ایندکس دو عدد از آرایه را برگرداند که جمعشان <code>target</code> می‌شود. اگر چنین جفتی نبود <code>null</code> برگردان. حداکثر یک جواب وجود دارد و یک عدد را دو بار نمی‌توانی استفاده کنی.</p><p>مثال: <code>twoSum([2, 7, 11, 15], 9)</code> → <code>[0, 1]</code></p><p>الگوریتم باید <b>O(n)</b> باشد: یک بار روی آرایه بگرد و با <code>Map</code> عددهای دیده‌شده و ایندکسشان را نگه دار.</p>',
    starter: 'function twoSum(nums, target) {\n  // کد خودت را اینجا بنویس\n  return null;\n}\n',
    hint: 'حلقه بزن؛ برای عدد فعلی حساب کن <code>need = target - nums[i]</code>. اگر <code>seen.has(need)</code> بود <code>[seen.get(need), i]</code> را برگردان. وگرنه <code>seen.set(nums[i], i)</code>.',
    solution: 'function twoSum(nums, target) {\n  var seen = new Map();\n  for (var i = 0; i < nums.length; i++) {\n    var need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return null;\n}\n',
    tests: [
      { title: 'مثال کلاسیک', check: function (fn) { eq(fn, [[2, 7, 11, 15], 9], [0, 1]); } },
      { title: 'جفت در انتهای آرایه', check: function (fn) { eq(fn, [[3, 2, 4], 6], [1, 2]); } },
      { title: 'دو عدد برابر', check: function (fn) { eq(fn, [[3, 3], 6], [0, 1]); } },
      { title: 'بدون جواب', check: function (fn) { eq(fn, [[1, 2], 10], null); } }
    ]
  };

  window.PRACTICES = P;
})();
