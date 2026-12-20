/* بانک سؤال‌های مصاحبه — دسته‌های ۰۵ و ۰۶: جاوااسکریپت پیشرفته و APIهای مرورگر */
(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'js-advanced',
  icon: '⚡',
  title: 'جاوااسکریپت پیشرفته: رویداد، Promise، حافظه',
  mod: 'فصل ۰۵',
  desc: 'Event Loop و میکروتسک، Promise و async، DOM و رویدادها، ماژول و خطا، حافظه و GC، ساختار داده، Generator و Proxy.',
  items: [
    {
      id: 'js-advanced-60',
      q: 'Event Loop در جاوااسکریپت چطور کار می‌کند؟ ترتیب اجرای کد همگام، میکروتسک و ماکروتسک را با مثال بگو.',
      lvl: 'mid',
      tags: ['event loop', 'microtask', 'macrotask'],
      a: '<p>جاوااسکریپت تک‌رشته‌ای است ولی مرورگر کارهای سنگین (شبکه، تایمر، I/O) را در پس‌زمینه انجام می‌دهد. <strong>Event Loop</strong> مسئول برگرداندن نتیجه‌ها به استک اجراست:</p><ol><li>همه‌ی کد همگام در call stack اجرا می‌شود.</li><li>بعد از خالی شدن استک، <strong>همه‌ی میکروتسک‌ها</strong> (Promise.then/catch/finally، queueMicrotask، MutationObserver) یکی‌یکی تا خالی شدن صف اجرا می‌شوند (میکروتسک جدیدی که در همین مرحله ساخته شود هم در همان دور اجرا می‌شود).</li><li>سپس اگر لازم باشد رندر انجام می‌شود (در مرورگر).</li><li>بعد <strong>یک</strong> ماکروتسک (تایمر setTimeout/setInterval، رویداد، MessageChannel، I/O) برداشته و اجرا می‌شود و دوباره میکروتسک‌ها بررسی می‌شوند.</li></ol><pre data-lang="js"><code>console.log("1");\nsetTimeout(() =&gt; console.log("2"), 0);\nPromise.resolve().then(() =&gt; console.log("3"));\nconsole.log("4");\n// خروجی: 1, 4, 3, 2</code></pre><p><strong>نکته‌ها:</strong> <code>setTimeout(fn, 0)</code> بعد از همه‌ی میکروتسک‌ها و در نوبت بعدی Event Loop اجرا می‌شود، نه بلافاصله؛ مرورگر فقط بعد از ۵ سطح تودرتویی تایمر، حداقل تأخیر را به ۴ms می‌رساند (clamp)؛ حلقه‌ی بی‌پایان میکروتسک‌ها UI را قفل می‌کند (ستاره‌ی گرسنه)؛ در Node تایمرها و <code>setImmediate</code>/<code>process.nextTick</code> قواعد کمی متفاوت دارند (<code>nextTick</code> قبل از Promiseها اجرا می‌شود).</p>',
      tip: 'این سؤال تقریباً در هر مصاحبه‌ای هست. همیشه ترتیب را روی کاغذ در سه ستون (stack، microtask، macrotask) بنویس.'
    },
    {
      id: 'js-advanced-61',
      q: 'Promise چیست و چه حالت‌هایی دارد؟ تفاوت Promise.all، allSettled، race و any چیست؟',
      lvl: 'junior',
      tags: ['promise', 'async', 'promise combinators'],
      a: '<p>Promise نماینده‌ی نتیجه‌ی یک عمل async است و سه حالت دارد: <strong>pending</strong>، <strong>fulfilled</strong> و <strong>rejected</strong>؛ بعد از settle شدن تغییر حالت نمی‌دهد. با <code>.then/.catch/.finally</code> نتیجه را مصرف می‌کنیم؛ <code>fetch</code> فقط روی خطای شبکه reject می‌شود و خطای HTTP مثل ۴۰۴ یا ۵۰۰ همچنان resolve است، پس باید <code>res.ok</code> را بررسی کنی.</p><ul><li><strong>Promise.all:</strong> منتظر همه می‌ماند؛ اگر یکی reject شود کل Promise با همان خطا reject می‌شود (بقیه همچنان اجرا می‌شوند ولی نتیجه‌شان نادیده می‌ماند).</li><li><strong>Promise.allSettled:</strong> منتظر همه می‌ماند و آرایه‌ای از <code>{status, value/reason}</code> برمی‌گرداند؛ برای کارهای مستقل که نمی‌خواهیم یک خطا همه را خراب کند.</li><li><strong>Promise.race:</strong> نتیجه/خطای اولین Promise تمام‌شده (settle) را برمی‌گرداند؛ برای timeout مفید است: <code>Promise.race([fetch(url), timeout(5000)])</code>.</li><li><strong>Promise.any:</strong> اولین Promise <em>موفق</em> را برمی‌گرداند؛ اگر همه reject شوند <code>AggregateError</code> می‌دهد. برای چند منبع جایگزین (مثل دو CDN).</li></ul>'
    },
    {
      id: 'js-advanced-62',
      q: 'async/await چطور کار می‌کند و مدیریت خطا در آن چطور است؟',
      lvl: 'junior',
      tags: ['async await', 'error handling'],
      a: '<p><code>async</code> باعث می‌شود تابع همیشه Promise برگرداند و <code>await</code> اجرای تابع را تا settle شدن Promise متوقف می‌کند، بدون این‌که رشته‌ی اصلی بلاک شود. کد بعد از <code>await</code> در واقع در <code>.then</code> ادامه پیدا می‌کند.</p><pre data-lang="js"><code>async function loadUser(id) {\n  try {\n    const res = await fetch("/api/users/" + id);\n    if (!res.ok) throw new Error("HTTP " + res.status);\n    return await res.json();\n  } catch (err) {\n    console.error("load failed", err);\n    throw err; // یا مقدار جایگزین برگردان\n  } finally {\n    // پاک‌سازی، بستن لودینگ\n  }\n}</code></pre><ul><li><strong>تله ۱:</strong> فراموش کردن <code>await</code> یا <code>return</code> روی Promise؛ نتیجه Promise می‌ماند و خطاها گرفته نمی‌شوند.</li><li><strong>تله ۲:</strong> اجرای ترتیبی با await داخل حلقه به‌جای موازی با <code>Promise.all(items.map(...))</code>.</li><li><strong>تله ۳:</strong> <code>try/catch</code> دور کد async کار می‌کند اما دور <code>setTimeout</code> نه.</li><li><strong>تله ۴:</strong> <code>forEach</code> با callback async منتظر نمی‌ماند (از <code>for...of</code> یا <code>Promise.all</code> استفاده کن).</li><li>در top-level ماژول‌های ESM می‌توانی <code>await</code> بدون async بنویسی.</li></ul>'
    },
    {
      id: 'js-advanced-63',
      q: 'تفاوت defer، async و script معمولی چیست و کدام برای چه کاری بهتر است؟',
      lvl: 'junior',
      tags: ['script', 'defer', 'async', 'rendering'],
      a: '<ul><li><strong>معمولی:</strong> دانلود و اجرا جلوی پارس HTML را می‌گیرد؛ اسکریپت به DOM زیر خودش دسترسی ندارد.</li><li><strong>defer:</strong> دانلود موازی با پارس، اجرا بعد از کامل شدن DOM و به ترتیب اسکریپت‌ها؛ برای اسکریپت‌هایی که به DOM یا به اسکریپت قبلی وابسته‌اند.</li><li><strong>async:</strong> دانلود موازی، اجرا به‌محض آماده شدن و بدون تضمین ترتیب؛ برای اسکریپت‌های مستقل (آنالیتیکس، تبلیغات).</li><li>هر دو فقط روی اسکریپت‌های خارجی اثر دارند.</li><li>برای ماژول‌ها (<code>type="module"</code>) رفتار پیش‌فرض defer است.</li><li>در SPAها اسکریپت اصلی معمولاً در انتهای body یا با defer/module؛ اسکریپت‌های شخص ثالث سنگین را با <code>lazyOnload</code> یا بعد از تعامل بارگذاری کن.</li></ul>'
    },
    {
      id: 'js-advanced-64',
      q: 'Event Delegation چیست، چه مزیتی دارد و چطور پیاده می‌شود؟',
      lvl: 'junior',
      tags: ['dom', 'events', 'delegation'],
      a: '<p>به‌جای وصل کردن listener به هر فرزند، یک listener روی والد مشترک می‌گذاری و با <code>event.target.closest()</code> تشخیص می‌دهی کدام فرزند رخداد را ایجاد کرده. مزیت‌ها: تعداد listener کم‌تر و حافظه‌ی کم‌تر، کار کردن با عناصری که بعداً به DOM اضافه می‌شوند، و تمیزتر بودن کد.</p><pre data-lang="js"><code>list.addEventListener("click", (e) =&gt; {\n  const btn = e.target.closest("[data-action]");\n  if (!btn || !list.contains(btn)) return;\n  doAction(btn.dataset.action, btn);\n});</code></pre><ul><li><strong>مراحل رویداد:</strong> capturing (از بالا به پایین) ← target ← bubbling (از پایین به بالا). listener پیش‌فرض روی bubbling است؛ با <code>{ capture: true }</code> در فاز capturing می‌گیری.</li><li><code>stopPropagation</code> جلوی ادامه‌ی bubbling را می‌گیرد؛ <code>preventDefault</code> رفتار پیش‌فرض مرورگر را لغو می‌کند (این دو را با هم اشتباه نگیر).</li><li>برخی رویدادها bubble نمی‌کنند (مثل <code>focus</code>، <code>blur</code>، <code>mouseenter</code>)؛ از نسخه‌های bubbling مثل <code>focusin</code> استفاده کن.</li><li>بررسی با <code>closest</code> و محدود کردن به محدوده‌ی کانتینر، از فعال شدن روی عناصر بیرونی جلوگیری می‌کند.</li></ul>'
    },
    {
      id: 'js-advanced-65',
      q: 'DOM چیست؟ تفاوت DOM واقعی و Virtual DOM و دیفینگ (reconciliation) در React چیست؟',
      lvl: 'mid',
      tags: ['dom', 'virtual dom', 'reconciliation'],
      a: '<p><strong>DOM</strong> نمایش درختی سند HTML در حافظه است که مرورگر آن را رندر می‌کند. تغییر مستقیم DOM گران است و ممکن است Layout/Paint را دوباره راه بیندازد.</p><p><strong>Virtual DOM</strong> یک درخت سبک از اشیای جاوااسکریپتی است که React در حافظه می‌سازد. با هر تغییر state، درخت جدید ساخته می‌شود و با درخت قبلی <strong>diff</strong> می‌شود تا React تغییرات لازم را روی DOM واقعی اعمال کند (reconciliation). این «کمترین تغییرات ممکن» نیست؛ heuristic است و گاهی بیشتر از حد لازم رندر و commit می‌کند.</p><ul><li>الگوریتم diff در React مبتنی بر heuristic است، نه مقایسه‌ی کامل درخت: سطح‌به‌سطح مقایسه می‌کند، اگر نوع عنصر عوض شود زیرشاخه از نو ساخته می‌شود و با <code>key</code> آیتم‌های لیست را جابه‌جا/حفظ می‌کند.</li><li>Key باید پایدار و یکتا باشد؛ استفاده از index برای لیستی که ترتیب/حذف دارد باعث رندر اشتباه یا از دست رفتن state می‌شود.</li><li>React 18+ و فریمورک‌های سیگنالی (Solid, Svelte) رویکردهای متفاوتی دارند؛ مزیت اصلی Virtual DOM سادگی مدل ذهنی و امکان رندر روی اهداف دیگر (مثل React Native) است، نه لزوماً سرعت خالص.</li><li>درجا کار نکردن مستقیم با DOM (به‌جز refهای کنترلی) از تضاد بین مدل React و DOM جلوگیری می‌کند.</li></ul>'
    },
    {
      id: 'js-advanced-66',
      q: 'مدیریت خطا در جاوااسکریپت: try/catch/finally، error boundaries و خطاهای async را توضیح بده.',
      lvl: 'mid',
      tags: ['error handling', 'exceptions'],
      a: '<ul><li><code>try { ... } catch (err) { ... } finally { ... }</code>؛ catch فقط خطاهای همگام داخل بلوک را می‌گیرد. خطاهای اجرای Promise نیاز به <code>.catch</code> یا try/catch دور <code>await</code> دارند؛ <code>throw</code> داخل <code>setTimeout</code> را try/catch همگام نمی‌گیرد.</li><li><code>window.onerror</code> / <code>window.addEventListener("error")</code> برای خطاهای اسکریپت و <code>unhandledrejection</code> برای Promiseهای reject نشده‌ی هندل‌نشده — برای گزارش‌گیری به Sentry و ... .</li><li>خطاها را در سطح لایه‌ی مناسب مدیریت کن: سرویس API خطا را به شکل استاندارد (کد، پیام، جزئیات) پرتاب کند و UI پیام مناسب نشان دهد.</li><li>برای خطاهای قابل انتظار (مثل خطای اعتبارسنجی) از مقادیر نتیجه (Result/union) استفاده کن، نه throw؛ throw برای شرایط استثنایی.</li><li>در React، Error Boundary (کامپوننت کلاس با <code>componentDidCatch</code>/<code>getDerivedStateFromError</code>) خطاهای رندر زیرشاخه را می‌گیرد؛ خطاهای رویداد و async را نه (باید خودت هندل کنی). کتابخانه‌ی react-error-boundary کمک می‌کند.</li><li>هرگز خطا را بی‌صدا نبلع: حداقل log غنی با context (کاربر، مسیر، نسخه) داشته باش؛ در production پیام‌های حساس کاربر را نشان نده.</li></ul>'
    },
    {
      id: 'js-advanced-67',
      q: 'Garbage Collection در جاوااسکریپت چطور کار می‌کند و چه چیزهایی باعث نشت حافظه (Memory Leak) می‌شود؟',
      lvl: 'mid',
      tags: ['memory', 'gc', 'leaks', 'performance'],
      a: '<p>موتورهای مدرن از <strong>Mark-and-Sweep</strong> استفاده می‌کنند: از ریشه‌ها (استک، سراسری، closureهای فعال) شروع می‌کنند و هر شیء قابل دسترس را mark می‌کنند؛ بقیه جمع‌آوری می‌شوند. پس ملاک «قابل دسترس بودن» است، نه تعداد ارجاع‌ها.</p><p><strong>نشت‌های رایج:</strong></p><ul><li>تایمر یا <code>setInterval</code> بدون <code>clearInterval</code>، به‌خصوص درون کامپوننت‌های unmount شده.</li><li>listenerهای رویداد روی <code>window/document</code> که حذف نمی‌شوند (در React در cleanup <code>useEffect</code> حذف کن).</li><li>رشد نامحدود آرایه/Map/Set یا کش بدون حد و انقضا (از LRU یا WeakMap استفاده کن).</li><li>گرفتن ارجاع به DOM حذف‌شده یا closureهای بزرگ که داده‌ی سنگین را نگه می‌دارند.</li><li>اشتراک‌های <code>WebSocket</code>، <code>IntersectionObserver</code>، <code>AbortController</code> و subscriptions که در cleanup بسته نمی‌شوند.</li></ul><p>برای پیدا کردن Leak: تب Memory در DevTools، گرفتن دو Heap Snapshot و مقایسه (Comparison)، یا Performance monitor؛ مرورگر در Listeners و Detached elements هم کمک می‌کند.</p>'
    },
    {
      id: 'js-advanced-68',
      q: 'تفاوت Map و WeakMap و Set و WeakSet را دقیق بگو؛ WeakMap چه زمانی انتخاب درستی است؟',
      lvl: 'mid',
      tags: ['map', 'weakmap', 'set', 'memory'],
      a: '<p>زاویه‌ی این سؤال حافظه و GC است؛ انتخاب Map/Set در برابر Object/Array در سؤال js-core-58 آمده. Map و Set کلید/عضویت از هر نوعی می‌پذیرند، ترتیب درج را حفظ می‌کنند و قابل پیمایش‌اند؛ اما ارجاع قوی نگه می‌دارند، پس تا وقتی خودشان زنده‌اند کلید و مقدارشان GC نمی‌شود و اگر فراموششان کنی نشتی حافظه می‌سازی. WeakMap و WeakSet فقط شیء را می‌پذیرند، قابل پیمایش نیستند و ارجاع ضعیف دارند: اگر تنها ارجاع به کلید همان WeakMap باشد، بعد از GC حذف می‌شود.</p><p><strong>WeakMap وقتی بهترین انتخاب است که:</strong> می‌خواهی داده‌ی اضافی را به یک شیء/DOM node نسبت بدهی و نمی‌خواهی عمر آن داده از خود شیء بیشتر شود؛ مثل کش کردن نتیجه‌ی محاسبه برای یک شیء، ذخیره‌ی metadata برای elementها، یا داده‌ی خصوصی در کلاس‌ها. در غیر این صورت که نیاز به شمارش، پیمایش یا کلید اولیه داری، Map.</p><p>نکته‌ی مصاحبه: WeakMap در ES2015 فقط با کلید شیء کار می‌کرد و امروز Symbolهای ثبت‌نشده هم (در مرورگرهای جدید) مجازند.</p>'
    },
    {
      id: 'js-advanced-69',
      q: 'Generator و Iterator چه هستند؟ async Generator چه کاربردی دارد؟',
      lvl: 'mid',
      tags: ['generator', 'iterator', 'symbol.iterator'],
      a: '<ul><li><strong>Iterator:</strong> شیئی با متد <code>next()</code> که <code>{value, done}</code> برمی‌گرداند. با <code>Symbol.iterator</code> هر شیء را قابل پیمایش با <code>for...of</code> و spread می‌کنی.</li><li><strong>Generator:</strong> تابع با <code>function*</code> که اجرایش را با هر <code>yield</code> متوقف می‌کند و بعد ادامه می‌دهد؛ هم generator و هم iterator است. برای دنباله‌های تنبل (lazy) و بی‌نهایت (مثل شمارنده‌ی فیبوناچی)، پیمایش درخت و مدیریت state ماشین‌وار.</li><li><strong>yield*</strong> برای واگذاری به generator دیگر؛ <code>return()</code> و <code>throw()</code> برای پایان/خطای خارجی.</li><li><strong>async generator</strong> (<code>async function*</code> با <code>for await...of</code>) برای جریان داده‌ی async: صفحه‌بندی APIها، خواندن Stream پاسخ fetch، subscription.</li></ul><pre data-lang="js"><code>async function* fetchPages(url) {\n  let next = url;\n  while (next) {\n    const res = await fetch(next);\n    const data = await res.json();\n    yield data.items;\n    next = data.nextUrl;\n  }\n}\nfor await (const items of fetchPages("/api/items")) render(items);</code></pre>'
    },
    {
      id: 'js-advanced-70',
      q: 'Proxy و Reflect در جاوااسکریپت چیست و کجا استفاده می‌شوند؟',
      lvl: 'mid',
      tags: ['proxy', 'reflect', 'metaprogramming'],
      a: '<p>Proxy یک شیء واسط می‌سازد که عملیات‌های پایه‌ی شیء (خواندن، نوشتن، حذف، <code>in</code>، فراخوانی تابع و ...) را با <strong>trap</strong> رهگیری می‌کند. <code>Reflect</code> رفتار پیش‌فرض همان عملیات‌ها را با API تمیز و مقدار بازگشتی درست ارائه می‌دهد.</p><pre data-lang="js"><code>const state = { count: 0 };\nconst reactive = new Proxy(state, {\n  set(target, key, value) {\n    target[key] = value;\n    track(key); // اطلاع‌رسانی به سیستم واکنش‌گرا\n    return true;\n  }\n});</code></pre><ul><li><strong>کاربردها:</strong> سیستم‌های reactivity (Vue 3، MobX)، اعتبارسنجی و مقدار پیش‌فرض برای شیء، لاگ‌گیری و ردیابی دسترسی، ویوهای فقط‌خواندنی، APIهای شبیه آرایه یا شیء پویا.</li><li><strong>هزینه‌ها:</strong> کندتر از دسترسی مستقیم، سخت‌تر برای دیباگ، و ممکن است روی Proxyها invariant و کارایی خاصی اعمال شود؛ برای داده‌های حلقه‌ی داغ از آن استفاده نکن.</li></ul>'
    },
    {
      id: 'js-advanced-71',
      q: 'ابزارهای کنترل نرخ رویداد در جاوااسکریپت: debounce و throttle چه تفاوتی دارند و چطور پیاده می‌شوند؟',
      lvl: 'mid',
      tags: ['debounce', 'throttle', 'performance', 'coding'],
      a: '<ul><li><strong>Debounce:</strong> تا وقتی رویدادها پشت سر هم می‌آیند، اجرا را عقب می‌اندازد؛ بعد از سکوت به مدت مشخص یک بار اجرا می‌شود. کاربرد: جست‌وجوی تایپی، اعتبارسنجی فرم، ذخیره‌ی خودکار.</li><li><strong>Throttle:</strong> حداکثر یک بار در هر بازه‌ی زمانی اجرا می‌کند. کاربرد: اسکرول، تغییر اندازه‌ی پنجره، حرکت ماوس، رویدادهای پرتکرار.</li></ul><pre data-lang="js"><code>function debounce(fn, delay) {\n  let t;\n  return function (...args) {\n    clearTimeout(t);\n    t = setTimeout(() =&gt; fn.apply(this, args), delay);\n  };\n}\nfunction throttle(fn, wait) {\n  let last = 0;\n  return function (...args) {\n    const now = Date.now();\n    if (now - last &gt;= wait) {\n      last = now;\n      fn.apply(this, args);\n    }\n  };\n}</code></pre><p>در نسخه‌های کامل، debounce گاهی <code>cancel()</code> و اجرای فوری (<code>leading</code>) دارد و throttle گاهی trailing را هم اجرا می‌کند. این‌ها utility هستند نه operator زبان. در React برای پایدار ماندن تابع بین رندرها از useMemo/useRef استفاده کن و در cleanup تایمر را پاک کن؛ پیاده‌سازی کامل debounce با cancel در سؤال coding-206 آمده است.</p>'
    },
    {
      id: 'js-advanced-72',
      q: 'RegExp و String: تفاوت test، match، exec و replace را بگو و درباره پرچم‌های g، i، m، s، u توضیح بده.',
      lvl: 'junior',
      tags: ['regex', 'string'],
      a: '<ul><li><code>re.test(str)</code> بولی برمی‌گرداند؛ <code>str.match(re)</code> با پرچم g آرایه‌ی همه‌ی تطابق‌ها و بدون آن جزئیات اولین تطابق (شامل گروه‌ها) را می‌دهد؛ <code>re.exec(str)</code> تطابق بعدی را با <code>lastIndex</code> برمی‌گرداند (وقتی g فعال است در حلقه به کار می‌آید)؛ <code>str.replace(re, ...)</code> با g همه را جایگزین می‌کند و <code>replaceAll</code> برای رشته‌ی ساده.</li><li>پرچم‌ها: <code>i</code> بی‌توجه به بزرگی/کوچکی، <code>g</code> همه‌ی تطابق‌ها، <code>m</code> چندخطی (<code>^</code> و <code>$</code> در هر خط)، <code>s</code> dotAll (نقطه خط جدید را هم می‌گیرد)، <code>u</code> یونیکد، <code>d</code> اندیس‌ها.</li><li>گروه نام‌دار: <code>/(?&lt;year&gt;\d{4})/</code> و خواندن با <code>match.groups.year</code>؛ lookahead <code>(?=...)</code> و lookbehind <code>(?&lt;=...)</code>.</li><li>در replace تابع می‌شود داد: <code>str.replace(/(\w+)/g, (m) =&gt; m.toUpperCase())</code>.</li><li>Regex hit-highlight یا ورودی کاربر را مستقیم به RegExp نده؛ کاراکترهای ویژه را escape کن تا خطا یا ReDoS نشود.</li><li><code>Intl</code> برای فرمت تاریخ، عدد و رشته (NumberFormat، DateTimeFormat، RelativeTimeFormat) به‌جای دست‌کاری دستی.</li></ul>'
    },
    {
      id: 'js-advanced-73',
      q: 'Structured Clone و Immutability چطور در جاوااسکریپت پیاده می‌شوند؟ چطور بدون کتابخانه داده را تغییرناپذیر به‌روز کنی؟',
      lvl: 'mid',
      tags: ['immutability', 'clone', 'state'],
      a: '<p>زاویه‌ی این سؤال structuredClone و الگوی به‌روزرسانی تغییرناپذیر است؛ محدودیت‌های JSON در سؤال js-core-55 و پیاده‌سازی دستی deepClone در coding-207 آمده است.</p><p><code>structuredClone(value)</code> کپی عمیق و درست اکثر انواع (Date، Map، Set، TypedArray، ArrayBuffer) را می‌دهد، بدون توابع و DOM nodeها و بدون حفظ getter/prototype. برای به‌روزرسانی تغییرناپذیر شیء تو در تو، مسیر را با spread/کپی کپی کن:</p><pre data-lang="js"><code>const next = {\n  ...state,\n  user: { ...state.user, address: { ...state.user.address, city: "Tehran" } },\n  items: state.items.map(it =&gt; it.id === id ? { ...it, done: true } : it),\n};\n\n// حذف از object با rest\nconst { password, ...safeUser } = user;\n\n// به‌روزرسانی آرایه بدون تغییر منبع\nconst added = [...items, newItem];\nconst removed = items.filter(x =&gt; x.id !== id);\nconst sorted = items.toSorted((a, b) =&gt; a.order - b.order);</code></pre><p>کتابخانه‌هایی مثل Immer امکان نوشتن حالت «تغییردهنده» روی draft و برگرداندن نسخه‌ی تغییرناپذیر را می‌دهند. چرا مهم است؟ در React و Redux تغییرناپذیری باعث می‌شود مقایسه‌ی مرجع ارزان باشد و رندر مجدد درست تشخیص داده شود؛ mutating مستقیم state باعث می‌شود React متوجه تغییر نشود.</p>'
    },
    {
      id: 'js-advanced-74',
      q: 'Web Worker چه زمانی استفاده می‌شود و محدودیت‌هایش چیست؟',
      lvl: 'mid',
      tags: ['worker', 'performance', 'browser'],
      a: '<p>Web Worker یک رشته‌ی جداگانه است که جاوااسکریپت را در پس‌زمینه اجرا می‌کند و رشته‌ی اصلی (UI) را آزاد نگه می‌دارد. برای محاسبات سنگین مثل رمزنگاری، پردازش تصویر/ویدیو، پارس فایل‌های بزرگ، جست‌وجوی فازی یا محاسبات داده‌ی زیاد مفید است.</p><ul><li>ارتباط با <code>postMessage</code> و <code>onmessage</code>؛ داده‌ها با structured clone کپی می‌شوند (یا با Transferable مثل ArrayBuffer مالکیت منتقل می‌شود). اشیای غیرقابل clone (تابع، DOM) قابل ارسال نیستند.</li><li>به <code>window</code> و DOM دسترسی ندارد؛ ولی <code>fetch</code>، <code>IndexedDB</code>، <code>WebSocket</code> و <code>OffscreenCanvas</code> در دسترس‌اند.</li><li>از <code>type="module"</code> برای import استفاده می‌کنی؛ در کتابخانه‌ها و Vite می‌توان با سینتکس خاص Worker ساخت.</li><li>هزینه‌ی ساخت worker را با استخر یا worker طولانی‌عمر کم کن؛ برای کار خیلی سبک، سربار پیام‌رسانی از سودش بیشتر است.</li><li>Service Worker با Web Worker فرق دارد: پروکسی شبکه‌ی برنامه برای کش آفلاین و Push است و به DOM دسترسی ندارد.</li></ul>'
    },
    {
      id: 'js-advanced-75',
      q: 'چطور کد جاوااسکریپت را پرفورمنس-بهینه می‌کنی؟ چه چیزهایی روی INP و روانی UI اثر دارند؟',
      lvl: 'mid',
      tags: ['performance', 'inp', 'optimization'],
      a: '<ul><li><strong>کار سنگین را از رشته‌ی اصلی بیرون ببر:</strong> Web Worker، تقسیم کار با <code>requestIdleCallback</code>/<code>scheduler.yield</code> یا chunk کردن.</li><li><strong>هزینه‌ی شروع را کم کن:</strong> code splitting بر اساس مسیر و کامپوننت، <code>import()</code> پویا، حذف وابستگی‌های سنگین و جایگزینی با گزینه‌ی سبک‌تر؛ درخت‌لرزشی (tree-shaking) با ESM.</li><li><strong>رندر:</strong> کاهش کار JavaScript در لود اول، مجازی‌سازی لیست‌های بلند، debounce برای input (اما نه آن‌قدر که INP را خراب کند)، در React استفاده‌ی درست از memo و split state.</li><li><strong>DOM:</strong> کم کردن تغییرات مستقیم، دسته‌بندی خواندن/نوشتن برای پرهیز از Layout Thrashing، استفاده از transform/opacity.</li><li><strong>حافظه:</strong> پاک کردن تایمرها و listenerها، محدود کردن کش‌ها.</li><li><strong>اندازه‌گیری:</strong> Performance panel در DevTools، Lighthouse، RUM و Web Vitals در production (LCP، INP، CLS)، و A/B قبل/بعد. «اندازه‌گیری قبل از بهینه‌سازی» را در جوابت بگو.</li></ul>'
    },
    {
      id: 'js-advanced-76',
      q: 'امکانات مدرن جاوااسکریپت که در مصاحبه ممکن است بپرسند: ??=، at()، Object.groupBy، structuredClone، top-level await و Symbol.iterator.',
      lvl: 'mid',
      tags: ['modern js', 'es2022', 'features'],
      a: '<ul><li><code>arr.at(-1)</code> برای آخرین عضو (منفی از انتها)؛ برای رشته هم کار می‌کند.</li><li><code>Object.hasOwn(obj, key)</code> جای امن <code>hasOwnProperty.call</code>.</li><li><code>Object.groupBy(items, fn)</code> و <code>Map.groupBy</code> برای گروه‌بندی بدون reduce پیچیده.</li><li><code>??=</code>، <code>||=</code>، <code>&amp;&amp;=</code> برای مقداردهی شرطی؛ <code>toSorted/toReversed/toSpliced/with</code> برای تغییرناپذیری آرایه.</li><li><code>Promise.withResolvers()</code> برای دسترسی به resolve/reject بیرون از executor؛ <code>Array.fromAsync</code>.</li><li>top-level await در ماژول‌های ESM؛ <code>import.meta.url</code>؛ dynamic import.</li><li><code>structuredClone</code> برای کپی عمیق؛ <code>Intl.Segmenter</code> برای تقسیم متن؛ <code>Temporal</code> (استاندارد جدید تاریخ، در مرورگرهای جدید).</li><li>Private class fields با <code>#field</code> و static blocks.</li></ul>',
      tip: 'لازم نیست همه را حفظ کنی؛ دو سه مورد را که واقعاً در پروژه استفاده کرده‌ای با مثال بگو.'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'browser',
  icon: '🧭',
  title: 'مرورگر، ذخیره‌سازی و APIها',
  mod: 'فصل ۰۶',
  desc: 'کوکی تا IndexedDB، Fetch و AbortController و Streams، WebSocket و SSE، Observerها و Web Components.',
  items: [
    {
      id: 'browser-77',
      q: 'تفاوت localStorage، sessionStorage، کوکی و IndexedDB را با ذکر حجم و کاربرد بگو.',
      lvl: 'junior',
      tags: ['storage', 'indexeddb'],
      a: '<p>زاویه‌ی این سؤال ظرفیت و گزینه‌های حجیم‌تر (IndexedDB و Cache Storage) است؛ مقایسه‌ی پایه‌ی کوکی و storageها در سؤال http-6 و انتخاب امن در html-20 آمده است.</p><div class="table-wrap"><table><thead><tr><th>گزینه</th><th>حجم</th><th>عمر</th><th>مناسب برای</th></tr></thead><tbody><tr><td>Cookie</td><td>~۴KB</td><td>قابل تنظیم</td><td>نشست و ارسال خودکار به سرور</td></tr><tr><td>localStorage</td><td>~۵MB</td><td>تا پاک شدن دستی</td><td>تنظیمات ساده‌ی UI</td></tr><tr><td>sessionStorage</td><td>~۵MB</td><td>تا بستن تب</td><td>حالت موقت فرم</td></tr><tr><td>IndexedDB</td><td>صدها مگابایت (وابسته به مرورگر/فضا)</td><td>ماندگار تا حذف</td><td>داده‌ی ساختاردار، فایل، کش آفلاین</td></tr><tr><td>Cache Storage</td><td>وابسته</td><td>تا حذف</td><td>کش درخواست‌ها در Service Worker</td></tr></tbody></table></div><p>همه‌ی این‌ها به مبدأ (origin) وابسته‌اند. localStorage همگام است و در حجم زیاد UI را کند می‌کند؛ IndexedDB ناهمگام و تراکنشی است (مستقیم یا با کتابخانه‌هایی مثل Dexie/idb). در حالت Private موبایل، ماندگاری می‌تواند محدود باشد. داده‌ی حساس را در هیچ‌کدام به‌عنوان توکن قابل خواندن با JS ذخیره نکن؛ توکن نشست را در کوکی HttpOnly بگذار.</p>'
    },
    {
      id: 'browser-78',
      q: 'Fetch API: چطور خطاها و timeout و لغو درخواست را مدیریت می‌کنی؟ تفاوت fetch و XMLHttpRequest در چیست؟',
      lvl: 'junior',
      tags: ['fetch', 'abortcontroller', 'error handling'],
      a: '<pre data-lang="js"><code>const ctrl = new AbortController();\nconst timer = setTimeout(() =&gt; ctrl.abort(), 8000);\ntry {\n  const res = await fetch(url, {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify(payload),\n    signal: ctrl.signal,\n    credentials: "include",\n  });\n  if (!res.ok) throw new Error("HTTP " + res.status);\n  const data = await res.json();\n  return data;\n} catch (err) {\n  if (err.name === "AbortError") return null; // لغو شده\n  throw err;\n} finally {\n  clearTimeout(timer);\n}</code></pre><ul><li><code>fetch</code> روی خطای شبکه reject می‌شود ولی ۴۰۴ و ۵۰۰ را resolve می‌کند؛ حتماً <code>res.ok</code> یا <code>res.status</code> را بررسی کن.</li><li>لغو با <code>AbortController</code>؛ در React در cleanup اثر یا هنگام تغییر ورودی جست‌وجو abort کن تا پاسخ قدیمی وضعیت را خراب نکند.</li><li>درخواست‌های هم‌مبدأ به‌طور پیش‌فرض کوکی‌ها را می‌فرستند؛ برای بین‌مبدأ <code>credentials: "include"</code> لازم است.</li><li>XMLHttpRequest قدیمی‌تر است ولی هنوز ابزار عملی گزارش پیشرفت آپلود است؛ Streams در fetch برای خواندن تدریجی پاسخ است، نه پیشرفت ارسال (request stream هنوز محدود و وابسته به مرورگر است).</li><li>در پروژه از کتابخانه‌ای مثل TanStack Query یا axios (با interceptor و retry) استفاده می‌شود؛ مفهوم‌ها همین‌هاست.</li></ul>'
    },
    {
      id: 'browser-79',
      q: 'WebSocket در برابر SSE (Server-Sent Events) و Polling: هر کدام کِی مناسب‌اند؟',
      lvl: 'mid',
      tags: ['websocket', 'sse', 'realtime'],
      a: '<ul><li><strong>Polling:</strong> کلاینت هر چند وقت یک بار درخواست می‌زند. ساده و سازگار، ولی تأخیر دارد و درخواست‌های بیهوده زیاد دارد. Long polling نسخه‌ی بهبودیافته با نگه داشتن درخواست تا رسیدن داده است.</li><li><strong>SSE:</strong> کانال یک‌طرفه‌ی سرور به کلاینت روی HTTP معمولی (<code>EventSource</code>)؛ خودکار reconnect می‌کند و با HTTP/2 چند جریان از یک اتصال ممکن است. برای اعلان، شمارنده، فید قیمت، پیشرفت کار طولانی عالی است. محدودیت: ارسال از کلاینت نه (فقط fetch جدا)، متن (نه باینری) و سقف اتصال در HTTP/1.1.</li><li><strong>WebSocket:</strong> کانال دوطرفه‌ی کامل و کم‌تأخیر با handshake اولیه‌ی HTTP و سپس پروتکل مستقل؛ برای چت، بازی، همکاری زنده (CRDT/OT)، ارسال مکرر از کلاینت. مدیریت reconnect، heartbeat (ping/pong) و صف پیام‌ها بر عهده‌ی خودت است؛ باید با HTTPS ← wss امن باشد.</li><li>WebRTC برای صوت/ویدیو نظیر به نظیر و DataChannel.</li></ul><p>در انتخاب: اگر فقط سرور باید داده بفرستد و به‌روزرسانی مکرر لازم نیست، SSE یا حتی Polling ساده‌تر و کم‌هزینه‌تر است. WebSocket وقتی لازم است که تعامل دوطرفه‌ی مکرر داری.</p>'
    },
    {
      id: 'browser-80',
      q: 'IntersectionObserver، ResizeObserver، MutationObserver و PerformanceObserver را توضیح بده و بگو کجا استفاده می‌شوند.',
      lvl: 'mid',
      tags: ['observer', 'performance', 'dom'],
      a: '<ul><li><strong>IntersectionObserver:</strong> می‌گوید عنصر چه زمانی وارد/خارج viewport یا ظرف اسکرول شد. کاربرد: lazy-load تصاویر و iframe، بارگذاری صفحه‌ی بعدی (infinite scroll)، انیمیشن ورود، تشخیص دیده شدن تبلیغ یا ویدیو، پخش خودکار. گزینه‌ی <code>rootMargin</code> برای پیش‌بارگذاری زودتر.</li><li><strong>ResizeObserver:</strong> تغییر اندازه‌ی عنصر (نه پنجره) را گزارش می‌دهد؛ برای canvasهای واکنش‌گرا، ویرایشگرها و نمودارها؛ تکرار ResizeObserver loop را با محدود کردن تغییرات مدیریت کن.</li><li><strong>MutationObserver:</strong> تغییرات DOM (افزودن/حذف گره، صفت‌ها، متن) را می‌بیند؛ برای یکپارچه‌سازی با کتابخانه‌های شخص ثالث یا ابزارها. جدیداً <code>MutationObserver</code> در دیباگ.</li><li><strong>PerformanceObserver:</strong> رویدادهای عملکردی مثل LCP، INP، CLS و longtask را می‌گیرد؛ پایه‌ی جمع‌آوری RUM.</li><li>همه‌ی observerها باید در زمان مناسب <code>disconnect()</code> شوند و از انجام کار سنگین در callback پرهیز شود.</li></ul>'
    },
    {
      id: 'browser-81',
      q: 'Web Components چیست؟ عناصر سفارشی، Shadow DOM و Template را توضیح بده؛ مزایا و معایب نسبت به React.',
      lvl: 'mid',
      tags: ['web components', 'shadow dom', 'custom elements'],
      a: '<p>Web Components مجموعه‌ای از استانداردهای مرورگر برای ساخت کامپوننت‌های قابل استفاده‌ی مجدد و مستقل از فریمورک است:</p><ul><li><strong>Custom Elements:</strong> تعریف تگ سفارشی با کلاس و <code>customElements.define("user-card", UserCard)</code> و چرخه‌ی حیات <code>connectedCallback</code>، <code>disconnectedCallback</code>، <code>attributeChangedCallback</code>.</li><li><strong>Shadow DOM:</strong> درخت DOM و استایل جدا (scoped) برای کامپوننت؛ از تداخل CSS جلوگیری می‌کند. متغیرهای CSS و ::part/::slotted برای استایل‌دهی از بیرون. در Ref‌ها به <code>shadowRoot</code> دسترسی داری.</li><li><strong>HTML Templates:</strong> <code>&lt;template&gt;</code> و <code>&lt;slot&gt;</code> برای ساختار و جای‌گذاری محتوا؛ <code>&lt;template shadowrootmode="open"&gt;</code> برای Declarative Shadow DOM و SSR.</li><li>اتصال داده و حالت را خودت باید مدیریت کنی (یا از کتابخانه‌هایی مثل Lit استفاده کنی).</li></ul><p><strong>مزایا:</strong> استاندارد مرورگر، کار در هر فریمورک (حتی صفحات قدیمی)، encapsulation واقعی استایل، وزن کم. <strong>معایب:</strong> تجربه‌ی DX ضعیف‌تر از React، مدیریت state و فرم‌ها دستی، SSR/Seo با Shadow DOM چالش دارد، تست و ابزار. <strong>کاربرد خوب:</strong> دیزاین‌سیستم مشترک بین چند تیم/فریمورک یا ویجت‌های embed شدنی.</p>'
    },
    {
      id: 'browser-82',
      q: 'Service Worker و PWA چطور کار می‌کنند؟ راهبردهای کش برای آفلاین چیست؟',
      lvl: 'mid',
      tags: ['service worker', 'pwa', 'offline', 'caching'],
      a: '<p>Service Worker یک اسکریپت پس‌زمینه است که بین صفحه و شبکه قرار می‌گیرد و می‌تواند درخواست‌ها را رهگیری (<code>fetch</code>) و از کش پاسخ دهد. فقط روی HTTPS یا localhost کار می‌کند. چرخه‌ی حیات: install ← activate ← fetch، با <code>skipWaiting</code> و <code>clients.claim</code> برای به‌روزرسانی.</p><p><strong>راهبردهای کش:</strong></p><ul><li><strong>Cache First:</strong> اول کش، در نبود از شبکه؛ برای فایل‌های استاتیک نسخه‌دار.</li><li><strong>Network First:</strong> اول شبکه با fallback به کش؛ برای داده‌ی تازه یا HTML.</li><li><strong>Stale-While-Revalidate:</strong> پاسخ کش سریع + به‌روزرسانی در پس‌زمینه؛ برای تصاویر و فید.</li><li><strong>Network Only / Cache Only</strong> برای مسیرهای خاص.</li></ul><p>برای PWA: manifest (نام، آیکن، رنگ، display standalone)، کارکرد آفلاین، نصب‌پذیری و Push (با سرویس‌های خارجی). به‌روزرسانی نسخه‌ی Service Worker باید با حذف کش قدیمی در activate مدیریت شود. از کتابخانه‌هایی مثل Workbox برای سادگی استفاده کن.</p>'
    },
    {
      id: 'browser-83',
      q: 'BroadcastChannel و MessageChannel و Storage Event چه کاربردی دارند؟',
      lvl: 'mid',
      tags: ['broadcastchannel', 'cross-tab', 'events'],
      a: '<ul><li><strong>BroadcastChannel:</strong> کانال پیام ساده بین تب‌ها، iframeها و workerهای هم‌مبدأ: <code>const ch = new BroadcastChannel("auth"); ch.postMessage({ logout: true }); ch.onmessage = ...</code>. کاربرد: خروج همگام از همه‌ی تب‌ها، همگام‌سازی تم/زبان/سبد خرید، اطلاع‌رسانی تازه‌سازی توکن.</li><li><strong>window.postMessage:</strong> ارتباط بین پنجره/iframeها با مبدأهای متفاوت؛ باید <code>event.origin</code> را بررسی کنی و <code>targetOrigin</code> دقیق بدهی.</li><li><strong>MessageChannel:</strong> کانال دوطرفه‌ی مستقیم با دو پورت؛ برای ارتباط با Web Worker یا iframe بدون پل زدن روی window.</li><li><strong>Storage Event:</strong> وقتی <code>localStorage</code> از تب دیگری تغییر کند، در تب‌های دیگر (نه خود تب تغییردهنده) رویداد <code>storage</code> می‌آید؛ روش قدیمی‌تر همگام‌سازی تب‌ها.</li><li><strong>navigator.locks</strong> در مرورگرهای جدید برای قفل توزیع‌شده بین تب‌ها (مثلاً جلوگیری از اجرای هم‌زمان refresh توکن).</li></ul>'
    },
    {
      id: 'browser-84',
      q: 'تفاوت documentFragment و innerHTML از نظر عملکرد و امنیت؟ چطور DOM را امن و سریع تغییر می‌دهی؟',
      lvl: 'junior',
      tags: ['dom', 'xss', 'performance'],
      a: '<ul><li><code>documentFragment</code> یک ظرف سبک خارج از DOM اصلی است؛ چند عنصر را در آن بساز و یک بار به DOM اضافه کن تا reflow‌های متعدد ایجاد نشود.</li><li><code>innerHTML</code> محتوای HTML را پارس و جایگزین می‌کند؛ اگر ورودی کاربر باشد خطر <strong>XSS</strong> دارد. برای نمایش متن کاربر از <code>textContent</code> یا <code>createElement + textContent</code> استفاده کن؛ اگر HTML لازم است، اول با یک sanitizer معتبر (DOMPurify) پاک‌سازی کن.</li><li>هزینه‌های innerHTML: پارس دوباره‌ی کل رشته و از دست رفتن listenerها و فوکوس روی فرزندان. برای درج مکرر از DOM API یا کتابخانه‌ای با رندر تفاضلی استفاده کن.</li><li><code>insertAdjacentHTML</code> با موقعیت مشخص؛ <code>replaceChildren</code> برای پاک کردن سریع.</li><li>خواندن‌های مکرر مثل <code>offsetHeight</code> در حلقه را جمع کن و بعد بنویس (Layout Thrashing).</li><li>مالکیت DOM را با فریمورک قاطی نکن؛ اگر React داری، دستکاری مستقیم را به ref و موارد خاص محدود کن.</li></ul>'
    },
    {
      id: 'browser-85',
      q: 'احراز هویت در SPA: توکن را کجا نگه می‌داری و چطور جریان ورود و تازه‌سازی (refresh) را مدیریت می‌کنی؟',
      lvl: 'mid',
      tags: ['auth', 'spa', 'security', 'cookies'],
      a: '<p>زاویه‌ی این سؤال جریان عملی SPA است (شروع اپ، refresh و صف درخواست‌ها)؛ انتخاب نشست در برابر JWT در سؤال http-9 و اشتباهات پیاده‌سازی JWT در backend-179 آمده است.</p><p>گزینه‌ی امن‌تر برای وب‌اپ: access token کوتاه‌عمر در حافظه یا کوکی HttpOnly، و refresh token در کوکی <code>HttpOnly; Secure; SameSite=Lax/Strict</code> که فقط برای مسیر refresh ارسال می‌شود. localStorage برای توکن حساس انتخاب ضعیفی است چون XSS می‌تواند بخواندش.</p><ul><li>در SPA، در شروع اپ یک درخواست «من کی هستم» به سرور بزن تا نشست معتبر را تشخیص دهی؛ وضعیت احراز هویت را در Context/Store نگه دار.</li><li>برای تازه‌سازی: interceptor روی 401 یک بار refresh کند و درخواست‌های در صف را بعد از موفقیت دوباره بفرستد (و اگر refresh شکست خورد، خروج و هدایت به ورود). جلوی چند refresh هم‌زمان را با یک Promise مشترک یا قفل بگیر.</li><li>مسیرهای محافظت‌شده را هم سمت کلاینت (Route Guard) و هم سمت سرور (کنترل دسترسی واقعی) محافظت کن؛ امنیت سمت کلاینت فقط تجربه‌ی کاربری است.</li><li>خروج باید توکن‌ها/نشست را پاک کند و در صورت امکان نشست سرور را باطل کند؛ خروج از همه‌ی تب‌ها با BroadcastChannel.</li><li>CSRF را با SameSite و در صورت نیاز anti-CSRF token مدیریت کن؛ ورودی‌های برگشتی از سرور (مثل بازگشت URL) را اعتبارسنجی کن تا Open Redirect نشود.</li></ul>'
    },
    {
      id: 'browser-86',
      q: 'History API و روتینگ در مرورگر: تفاوت hash routing و history routing چیست؟',
      lvl: 'junior',
      tags: ['routing', 'history api', 'spa'],
      a: '<ul><li><strong>Hash routing:</strong> مسیر در <code>location.hash</code> (مثل <code>#/products</code>) و رویداد <code>hashchange</code>؛ نیازی به تنظیم سرور ندارد و در فایل استاتیک هم کار می‌کند. معایب: URL کمی زشت‌تر و در سئو ضعیف‌تر (بخشی از مرورگرها hash را به سرور نمی‌فرستند).</li><li><strong>History routing:</strong> با <code>history.pushState/replaceState</code> و رویداد <code>popstate</code>؛ URL تمیز و واقعی. نیازمند تنظیم سرور/هاست برای برگرداندن <code>index.html</code> در مسیرهای ناشناخته (SPA fallback / <code>try_files</code> در nginx یا rewrites در Vercel/Netlify).</li><li>قبل از استفاده از History API در روترت مطمئن شو لینک‌های داخلی با <code>href</code> واقعی ساخته می‌شوند تا کلیک راست/باز کردن در تب جدید کار کند؛ اگر <code>preventDefault</code> می‌کنی، خودت باید pushState کنی.</li><li>پارامترهای فیلتر و صفحه‌بندی را در URL نگه دار (query string) تا قابل اشتراک و رفرش باشد.</li><li>در فریمورک‌ها روتر (React Router، TanStack Router، Next App Router) این‌ها را مدیریت می‌کند؛ مفهوم lazy loading مسیرها و error boundary مسیر را بدان.</li></ul>'
    }
  ]
});
