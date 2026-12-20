(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'js-advanced',
  num: '۰۵',
  title: 'جاوااسکریپت پیشرفته',
  desc: 'حلقه رویداد، Promise و async/await، DOM و رویدادها، ماژول‌ها، مدیریت خطا و حافظه؛ جایی که سطح جونیور از متوسط جدا می‌شود.',
  lessons: [
    {
      id: 'event-loop',
      title: 'حلقه رویداد، میکروتسک و ماکروتسک',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'جاوااسکریپت تک‌رشته‌ای چطور هم‌زمان کارهای زیادی انجام می‌دهد؟ Call Stack، صف‌ها، Web APIs و ترتیب اجرا.',
      tags: ['javascript', 'event loop', 'microtask', 'macrotask', 'async', 'callback queue'],
      sections: [
        {
          t: 'چرا حلقه رویداد وجود دارد؟',
          h: '<p>جاوااسکریپت فقط <strong>یک رشته‌ی اجرا (Single Thread)</strong> دارد؛ یعنی در هر لحظه یک قطعه کد در حال اجراست. اما صفحه‌ی وب هم‌زمان با تایمرها، کلیک‌ها، درخواست‌های شبکه و انیمیشن سر و کار دارد. حلقه رویداد همان مکانیزمی است که این کارها را نوبتی و بدون بلاک شدن انجام می‌دهد.</p>' +
            '<p>اجزای اصلی:</p>' +
            '<ul>' +
            '<li><strong>Call Stack:</strong> پشته‌ی فراخوانی توابع؛ هر تابعی که صدا زده می‌شود اینجا می‌آید و بعد از پایان می‌رود.</li>' +
            '<li><strong>Web APIs:</strong> امکانات مرورگر (تایمر، fetch، DOM events) بیرون از موتور JS. کارهای کند را این‌ها انجام می‌دهند.</li>' +
            '<li><strong>Microtask Queue:</strong> callbackهای Promise، <code>queueMicrotask</code> و <code>MutationObserver</code>.</li>' +
            '<li><strong>Macrotask Queue:</strong> <code>setTimeout</code>، <code>setInterval</code>، رویدادها و I/O.</li>' +
            '</ul>' +
            '<p><strong>قانون حلقه رویداد:</strong> وقتی پشته خالی شد، <em>تمام</em> میکروتسک‌ها را یکی‌یکی اجرا می‌کند (و میکروتسک‌های جدیدی که در این حین ساخته شوند هم در همان دور اجرا می‌شوند)؛ بعد <em>یک</em> ماکروتسک را برمی‌دارد و دوباره از اول.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>نتیجه‌ی عملی</b><p>وقتی Promise و setTimeout در یک task زمان‌بندی شده‌اند، میکروتسک Promise زودتر از تایمر (حتی با تأخیر صفر) اجرا می‌شود. این یک تصمیم طراحی است، نه تصادف.</p></div></div>'
        },
        {
          t: 'مثال‌های کلاسیک و محاسبه‌ها',
          h: '<pre data-lang="js"><code>console.log("1");\nsetTimeout(() =&gt; console.log("2"), 0);\nPromise.resolve().then(() =&gt; console.log("3"));\nconsole.log("4");\n// خروجی: 1, 4, 3, 2</code></pre>' +
            '<pre data-lang="js"><code>setTimeout(() =&gt; {\n  console.log("timeout");\n  Promise.resolve().then(() =&gt; console.log("micro inside timeout"));\n}, 0);\nPromise.resolve().then(() =&gt; console.log("micro 1"));\n// خروجی: micro 1 → timeout → micro inside timeout</code></pre>' +
            '<p><strong>تأخیر setTimeout دقیق نیست:</strong> مقدار دوم یعنی حداقل زمان انتظار، نه زمان دقیق. اگر پشته مشغول باشد یا ماکروتسک‌های قبلی در صف باشند، دیرتر اجرا می‌شود.</p>' +
            '<pre data-lang="js"><code>// بلاک کردن رشته: خطرناک\nbutton.addEventListener("click", () =&gt; {\n  const start = Date.now();\n  while (Date.now() - start &lt; 3000) {} // ۳ ثانیه صفحه یخ می‌زند\n});\n\n// جایگزین: کار سنگین را تکه‌تکه کن یا به Web Worker بده\nsetTimeout(() =&gt; doHeavyChunk(0), 0);</code></pre>' +
            '<h3>fetch و await</h3>' +
            '<p><code>await</code> رشته را بلاک نمی‌کند؛ فقط اجرای همان تابع async را متوقف می‌کند و به حلقه رویداد فرصت کار دادن می‌دهد. بقیه‌ی کد (event listenerها، کلیک کاربر) ادامه پیدا می‌کند.</p>'
        },
        {
          t: 'نکات حرفه‌ای و مالتی‌تردینگ',
          h: '<ul>' +
            '<li><strong>Web Worker:</strong> برای محاسبات سنگین (پردازش تصویر، رمزنگاری، پارس فایل بزرگ) یک رشته‌ی جدا بساز. Worker به DOM دسترسی ندارد ولی با پیام (postMessage) با صفحه ارتباط دارد.</li>' +
            '<li><strong>Idle Callback و requestAnimationFrame:</strong> برای کارهای کم‌اهمیت در زمان بیکاری از <code>requestIdleCallback</code> و برای انیمیشن هماهنگ با نمایشگر از <code>requestAnimationFrame</code> استفاده کن.</li>' +
            '<li><strong>ستاره‌زدن در میکروتسک:</strong> اگر میکروتسکی مدام میکروتسک جدید بسازد، ماکروتسک‌ها و رندر هرگز اجرا نمی‌شوند (مثلاً حلقه‌ی بی‌پایان <code>Promise.resolve().then(...)</code>).</li>' +
            '<li><strong>Yield کردن:</strong> برای حلقه‌های طولانی، هر چند هزار تکرار یک بار با <code>await new Promise(r =&gt; setTimeout(r, 0))</code> کنترل را برگردان تا صفحه پاسخ‌گو بماند. <code>scheduler.yield()</code> هم همین کار را تمیزتر می‌کند، ولی هنوز پشتیبانی همگانی ندارد و باید با feature check استفاده شود.</li>' +
            '<li><strong>در Node.js</strong> معماری مشابه است اما <code>process.nextTick</code> و فازهای صف متفاوتی دارد؛ Worker Threads برای کارهای CPU-محور استفاده می‌شود.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>در DevTools</b><p>تب Performance را ضبط کن و دنبال «Long Task»های بیشتر از ۵۰ میلی‌ثانیه بگرد؛ هر کدام یعنی صفحه در آن بازه به کلیک کاربر جواب نمی‌دهد و باید تکه‌تکه‌اش کنی.</p></div></div>'
        }
      ],
      demo: 'event-loop',
      demoNote: 'دکمه اجرا را بزن و ترتیب واقعی اجرا را روی پشته و صف‌ها ببین.',
      quiz: {
        q: 'خروجی کد زیر چیست؟ console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);',
        opts: ['1, 2, 3, 4', '1, 3, 4, 2', '1, 4, 3, 2', '1, 4, 2, 3'],
        a: 2,
        why: 'کد اصلی 1 و 4 را چاپ می‌کند؛ بعد میکروتسک (Promise) یعنی 3 و در آخر ماکروتسک (setTimeout) یعنی 2.'
      }
    },
    {
      id: 'promises-async',
      title: 'Promise و async/await',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'سه وضعیت Promise، زنجیره‌ی then، مدیریت خطا، الگوهای موازی با Promise.all/allSettled و اشتباهات رایج async/await.',
      tags: ['javascript', 'promise', 'async await', 'fetch', 'error handling', 'concurrency'],
      sections: [
        {
          t: 'Promise: قرارداد برای آینده',
          h: '<p>Promise نماینده‌ی نتیجه‌ی یک عملیات ناهمگام (asynchronous) است که ممکن است حالا یا بعداً آماده شود. یک Promise دقیقاً سه وضعیت دارد:</p>' +
            '<ul>' +
            '<li><strong>pending:</strong> در انتظار.</li>' +
            '<li><strong>fulfilled:</strong> با یک مقدار موفق شد.</li>' +
            '<li><strong>rejected:</strong> با یک خطا شکست خورد.</li>' +
            '</ul>' +
            '<p>وضعیت بعد از نهایی شدن دیگر عوض نمی‌شود. سه متد اصلی: <code>.then(onFulfilled)</code>، <code>.catch(onRejected)</code>، <code>.finally(fn)</code>.</p>' +
            '<pre data-lang="js"><code>function delay(ms) {\n  return new Promise((resolve) =&gt; setTimeout(resolve, ms));\n}\n\nfetchProduct(42)\n  .then((p) =&gt; p.price)\n  .then((price) =&gt; console.log(price))\n  .catch((err) =&gt; console.error("خطا:", err))\n  .finally(() =&gt; spinner.hide());</code></pre>' +
            '<p>مقداری که تابع <code>then</code> برمی‌گرداند به قبول‌کننده‌ی بعدی می‌رسد. اگر خطایی در هر مرحله پرتاب شود، به نزدیک‌ترین <code>catch</code> می‌رود. اگر <code>then</code> خودش Promise برگرداند، زنجیره منتظر آن می‌ماند.</p>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>فراموشی catch</b><p>اگر rejection جایی مدیریت نشود، <code>unhandledrejection</code> رخ می‌دهد و در مرورگر پیام خطا می‌بینی. همیشه مسیر خطا را مشخص کن.</p></div></div>'
        },
        {
          t: 'async/await: ناهمگامی هم‌شکل کد همگام',
          h: '<pre data-lang="js"><code>async function loadProduct(id) {\n  try {\n    const res = await fetch("/api/products/" + id);\n    if (!res.ok) throw new Error("HTTP " + res.status);\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error("بارگذاری محصول شکست خورد:", err.message);\n    throw err; // یا مقدار جایگزین برگردان\n  } finally {\n    spinner.hide();\n  }\n}</code></pre>' +
            '<ul>' +
            '<li>هر تابع <code>async</code> همیشه یک Promise برمی‌گرداند.</li>' +
            '<li><code>await</code> فقط داخل تابع async (یا top-level در ماژول‌ها) کار می‌کند.</li>' +
            '<li><code>try/catch</code> خطاهای همگام و ناهمگام را یک‌جا می‌گیرد.</li>' +
            '<li><code>fetch</code> برای کدهای وضعیت خطا (مثل ۴۰۴ یا ۵۰۰) reject نمی‌کند؛ باید خودت <code>res.ok</code> را بررسی کنی. این یکی از رایج‌ترین باگ‌هاست.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// اشتباه: اجرا پشت‌سرهم و کند\nconst user = await getUser();\nconst posts = await getPosts();   // منتظر getUser می‌ماند\n\n// درست: مستقل‌اند، موازی بگیر\nconst [user, posts] = await Promise.all([getUser(), getPosts()]);</code></pre>'
        },
        {
          t: 'الگوهای هم‌زمانی و خطا',
          h: '<div class="table-wrap"><table><thead><tr><th>متد</th><th>رفتار</th><th>کاربرد</th></tr></thead><tbody>' +
            '<tr><td><code>Promise.all</code></td><td>همه باید موفق شوند؛ با اولین خطا رد می‌شود</td><td>چند عملیات مستقل که نتیجه‌ی همه‌شان برای ادامه لازم است</td></tr>' +
            '<tr><td><code>Promise.allSettled</code></td><td>منتظر همه می‌ماند؛ برای هرکدام وضعیت موفق/ناموفق برمی‌گرداند</td><td>ویجت‌های مستقل داشبورد</td></tr>' +
            '<tr><td><code>Promise.race</code></td><td>نتیجه‌ی اولین Promise تمام‌شده</td><td>تایم‌اوت یا رقابت دو منبع</td></tr>' +
            '<tr><td><code>Promise.any</code></td><td>اولین موفقیت؛ اگر همه شکست خوردند AggregateError</td><td>امتحان چند CDN یا میرور</td></tr>' +
            '</tbody></table></div>' +
            '<pre data-lang="js"><code>// تایم‌اوت برای fetch\nfunction fetchWithTimeout(url, ms = 8000) {\n  const ctrl = new AbortController();\n  const timer = setTimeout(() =&gt; ctrl.abort(), ms);\n  return fetch(url, { signal: ctrl.signal }).finally(() =&gt; clearTimeout(timer));\n}\n\n// تلاش دوباره با تأخیر نمایی (exponential backoff)\nasync function retry(fn, times = 3) {\n  for (let i = 0; i &lt; times; i++) {\n    try { return await fn(); }\n    catch (err) {\n      if (i === times - 1) throw err;\n      await delay(2 ** i * 500);\n    }\n  }\n}</code></pre>' +
            '<ul>' +
            '<li><strong>حلقه‌ی موازی:</strong> <code>for...of</code> با <code>await</code> ترتیبی است؛ برای موازی از <code>Promise.all(items.map(fn))</code> استفاده کن (مراقب فشار روی سرور باش).</li>' +
            '<li><strong>Race Condition در UI:</strong> وقتی خروجی جستجو با هر تایپ عوض می‌شود، درخواست قدیمی ممکن است دیرتر برگردد و نتیجه‌ی جدید را خراب کند. با <code>AbortController</code> درخواست قبلی را لغو کن.</li>' +
            '<li><strong>Async iteration:</strong> برای خواندن استریم‌ها <code>for await (const chunk of stream)</code>.</li>' +
            '<li><strong>Promise با تایمر:</strong> <code>Promise.race([p, delay(5000).then(() =&gt; { throw new Error("timeout") })])</code> الگوی ساده‌ی تایم‌اوت است.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>برای مصاحبه</b><p>«تفاوت Promise.all و allSettled؟» و «چرا fetch برای ۴۰۴ reject نمی‌کند؟» از سؤال‌های پرتکرار سطح متوسط‌اند. تفاوت race و any را هم با مثال توضیح بده.</p></div></div>'
        }
      ],
      demo: 'promise-states',
      demoNote: 'روی resolve و reject بزن و وضعیت‌های Promise را ببین.',
      quiz: {
        q: 'fetch("/api/not-found") که پاسخ ۴۰۴ بگیرد چه می‌کند؟',
        opts: ['Promise را reject می‌کند', 'Promise موفق برمی‌گرداند ولی res.ok برابر false است', 'خطای همگام پرتاب می‌کند', 'هیچ‌وقت تمام نمی‌شود'],
        a: 1,
        why: 'fetch فقط برای خطاهای شبکه reject می‌کند. برای کدهای وضعیت خطا باید خودت res.ok یا res.status را بررسی کنی و خطا پرتاب کنی.'
      }
    },
    {
      id: 'dom-events',
      title: 'DOM، رویدادها و Event Delegation',
      mins: '۹',
      lvl: 'junior',
      summary: 'انتخاب و تغییر عناصر، ساخت امن DOM، حباب رویداد (bubbling)، delegation و کنترل رفتار پیش‌فرض.',
      tags: ['javascript', 'dom', 'events', 'delegation', 'bubbling', 'event listener'],
      sections: [
        {
          t: 'DOM API: خواندن و ساختن',
          h: '<p>DOM یک درخت از اشیاء است که جاوااسکریپت از طریق آن با صفحه حرف می‌زند.</p>' +
            '<pre data-lang="js"><code>const list = document.querySelector("#todo-list"); // اولین تطابق\nconst items = document.querySelectorAll(".item"); // همه (NodeList)\n\n// ساختن امن — بدون خطر XSS\nconst li = document.createElement("li");\nli.className = "item";\nli.dataset.id = "42";\nli.textContent = userInput;   // نه innerHTML!\nlist.append(li);\n\n// خواندن/نوشتن ویژگی\nli.setAttribute("aria-label", "حذف مورد");\n\n// حذف و جابه‌جایی\nli.remove();\nlist.prepend(li);</code></pre>' +
            '<p><strong>چرا <code>textContent</code>؟</strong> اگر متن کاربر را با <code>innerHTML</code> وارد کنی و او <code>&lt;img onerror=...&gt;</code> بنویسد، اسکریپت اجرا می‌شود (حمله XSS). فقط وقتی <code>innerHTML</code> بزن که محتوا از منبع کاملاً مطمئن است یا از کتابخانه‌ی sanitize استفاده کن.</p>' +
            '<p>تغییرات را تا جای ممکن روی عنصر انجام بده و از خواندن مکرر چیدمان (مثل <code>offsetWidth</code> در حلقه) پرهیز کن؛ همان Layout Thrashing که در فصل مرورگر گفتیم.</p>'
        },
        {
          t: 'رویدادها: جریان و حباب',
          h: '<p>وقتی روی یک عنصر کلیک می‌شود، رویداد سه فاز را طی می‌کند:</p>' +
            '<ol>' +
            '<li><strong>Capture:</strong> از ریشه (document) به سمت هدف پایین می‌آید.</li>' +
            '<li><strong>Target:</strong> روی خود عنصر هدف اجرا می‌شود.</li>' +
            '<li><strong>Bubbling:</strong> از هدف به سمت بالا برمی‌گردد.</li>' +
            '</ol>' +
            '<pre data-lang="js"><code>btn.addEventListener("click", handler);            // فاز حباب (پیش‌فرض)\nwrap.addEventListener("click", handler, true);      // فاز capture\n\nfunction handler(e) {\n  e.preventDefault();          // جلوی رفتار پیش‌فرض (مثل ارسال فرم)\n  e.stopPropagation();         // جلوی حباب به والدها\n  console.log(e.target, e.currentTarget);\n}</code></pre>' +
            '<p><code>e.target</code> عنصری است که رویداد از آن شروع شده؛ <code>e.currentTarget</code> (یا <code>this</code> در تابع معمولی) عنصری است که listener روی آن است.</p>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>گزینه‌های addEventListener</b><p><code>{ once: true }</code> برای یک بار اجرا، <code>{ passive: true }</code> برای رویدادهای اسکرول/لمس تا مرورگر روان‌تر اسکرول کند، و <code>{ signal }</code> برای حذف خودکار با AbortController.</p></div></div>'
        },
        {
          t: 'Event Delegation و Cleanup',
          h: '<p>به‌جای این‌که به صد آیتم لیست listener جدا بدهی، یک listener روی والد بگذار و از <code>e.target.closest()</code> استفاده کن:</p>' +
            '<pre data-lang="js"><code>list.addEventListener("click", (e) =&gt; {\n  const btn = e.target.closest("[data-action=\\"delete\\"]");\n  if (!btn || !list.contains(btn)) return;\n  deleteItem(btn.dataset.id);\n});</code></pre>' +
            '<p>مزیت‌ها: حافظه‌ی کمتر، کار کردن با آیتم‌هایی که بعداً اضافه می‌شوند، و کد تمیزتر. در React هم دقیقاً همین ایده در سیستم رویداد‌های مصنوعی استفاده می‌شود.</p>' +
            '<ul>' +
            '<li>رویدادهای ساده‌ی کاربر: <code>click</code> برای دکمه‌ها کافی است (keydown دستی لازم نیست، چون button خودش با Enter/Space کلیک می‌سازد).</li>' +
            '<li><code>input</code> هنگام هر تغییر مقدار می‌دهد؛ <code>change</code> وقتی مقدار نهایی تأیید شد (blur یا Enter).</li>' +
            '<li><code>DOMContentLoaded</code> وقتی HTML پارس شد؛ اگر اسکریپت با <code>defer</code> بارگذاری شود، دیگر لازم نیست منتظر آن باشی.</li>' +
            '<li><code>visibilitychange</code> و <code>pagehide</code> برای متوقف کردن تایمرها یا ذخیره‌ی وضعیت هنگام ترک تب.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// حذف listener برای جلوگیری از نشت حافظه\nconst ctrl = new AbortController();\nwindow.addEventListener("resize", onResize, { signal: ctrl.signal });\n// بعداً:\nctrl.abort();</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>کدهای پرهزینه در listenerهای پرتکرار</b><p>رویدادهای <code>scroll</code>، <code>resize</code> و <code>input</code> خیلی زیاد اجرا می‌شوند. کار سنگین را با debounce/throttle یا requestAnimationFrame کنترل کن.</p></div></div>'
        }
      ],
      quiz: {
        q: 'مزیت اصلی Event Delegation چیست؟',
        opts: ['رویدادها سریع‌تر اجرا می‌شوند', 'فقط یک listener به جای چندین listener لازم است و برای عناصر آینده هم کار می‌کند', 'جلوی حباب رویداد را می‌گیرد', 'کد را کوتاه‌تر نمی‌کند'],
        a: 1,
        why: 'با یک listener روی والد و closest، حافظه و تعداد listenerها کم می‌شود و آیتم‌هایی که بعداً اضافه می‌شوند هم پوشش داده می‌شوند.'
      }
    },
    {
      id: 'modules-errors',
      title: 'ماژول‌ها، مدیریت خطا و امکانات مدرن',
      mins: '۹',
      lvl: 'mid',
      summary: 'ES Modules، import/export، خطاهای سفارشی، الگوهای مدیریت خطا، ابزارهای ES2020+ مثل Optional Chaining و Map/Set.',
      tags: ['javascript', 'modules', 'import export', 'error handling', 'Map Set', 'es2022'],
      sections: [
        {
          t: 'ماژول‌ها: تقسیم کد به قطعه‌های مستقل',
          h: '<p>در پروژه‌های واقعی کد را در فایل‌های جدا می‌نویسیم. ES Modules استاندارد رسمی است:</p>' +
            '<pre data-lang="js"><code>// api.js — export نام‌دار\nexport const BASE_URL = "/api";\nexport async function getProduct(id) { ... }\nexport default function createClient() { ... }\n\n// main.js — import\nimport createClient, { getProduct, BASE_URL } from "./api.js";\nimport * as api from "./api.js";            // همه چیز در یک شیء\n\n// import داینامیک (بارگذاری هنگام نیاز)\nconst { Chart } = await import("./chart.js");</code></pre>' +
            '<ul>' +
            '<li>هر ماژول اسکوپ خودش را دارد؛ متغیرها آلوده‌ی سراسری نمی‌شوند.</li>' +
            '<li>همه‌ی importها در ابتدای ماژول اجرا می‌شوند (static)؛ برای بارگذاری شرطی از dynamic import استفاده کن.</li>' +
            '<li>در <code>index.html</code> با <code>&lt;script type="module"&gt;</code> یا در Vite/Next بدون نگرانی از این جزئیات کار کن.</li>' +
            '<li>برای مسیرهای import می‌توانی از alias مثل <code>@/components/Button</code> استفاده کنی تا مسیرهای نسبی زشت نشوند؛ فقط وقتی در bundler و <code>paths</code> در tsconfig تعریف شده باشد، چون alias قابلیت ES Modules یا مرورگر نیست. در ماژول بومی مرورگر از مسیر نسبی یا import map استفاده کن.</li>' +
            '</ul>' +
            '<div class="callout"><span class="ci">💡</span><div><b>ساختار خوب پوشه</b><p>کد را بر اساس <strong>ویژگی (feature)</strong> بچین، نه بر اساس نوع فایل. مثلاً <code>features/cart/</code> شامل کامپوننت، هوک، API و تست‌های سبد خرید باشد.</p></div></div>'
        },
        {
          t: 'مدیریت خطا مثل یک مهندس',
          h: '<pre data-lang="js"><code>class ApiError extends Error {\n  constructor(message, status, body) {\n    super(message);\n    this.name = "ApiError";\n    this.status = status;\n    this.body = body;\n  }\n}\n\nasync function request(url, options) {\n  let res;\n  try {\n    res = await fetch(url, options);\n  } catch (networkErr) {\n    throw new ApiError("اتصال برقرار نشد", 0, null);\n  }\n  if (!res.ok) {\n    throw new ApiError("درخواست ناموفق", res.status, await res.json().catch(() =&gt; null));\n  }\n  return res.json();\n}</code></pre>' +
            '<ul>' +
            '<li><strong>خطای قابل پیش‌بینی را مدیریت کن:</strong> مثلاً اعتبارسنجی فرم.</li>' +
            '<li><strong>خطای پیش‌بینی‌نشده را گزارش کن:</strong> در سطح بالای برنامه با Error Boundary یا <code>window.onerror</code> / <code>unhandledrejection</code> به سرویس مانیتورینگ بفرست.</li>' +
            '<li><strong>ارور را ببلع نکن:</strong> <code>catch {}</code> خالی بدترین کار است؛ کاربر گیر می‌کند و تو نمی‌فهمی.</li>' +
            '<li><strong>ارور را برای کاربر ترجمه کن:</strong> پیام فنی را در لاگ بگذار و به کاربر متن روشن و راه‌حل بده.</li>' +
            '<li><strong>خطا در React:</strong> Error Boundary برای خطاهای رندر؛ خطاهای async را باید دستی با try/catch مدیریت کرد.</li>' +
            '</ul>'
        },
        {
          t: 'ابزارهای مدرن زبان که باید بشناسی',
          h: '<pre data-lang="js"><code>// Map و Set — برای داده‌های پویا با کلید غیررشته‌ای و افزودن/حذف مکرر معمولاً انتخاب بهتری از شیء هستند (نه همیشه سریع‌تر)\nconst cache = new Map();          // هر نوع کلید، حفظ ترتیب، size\ncache.set(userObj, "داده");\nconst unique = new Set([1, 2, 2, 3]); // {1, 2, 3}\n\n// WeakMap — برای داده‌های همراه شیء (بدون جلوگیری از GC)\nconst meta = new WeakMap();\n\n// Array.prototype.at — ایندکس منفی\nconst last = items.at(-1);\n\n// Object.hasOwn — جایگزین امن hasOwnProperty\nObject.hasOwn(obj, "key");\n\n// String.replaceAll\n"a-b-c".replaceAll("-", "_");\n\n// structuredClone برای کپی عمیق\nconst clone = structuredClone(state);\n\n// Generator و Iterator helpers (مدرن)\nfunction* range(start, end) { for (let i = start; i &lt; end; i++) yield i; }\n[...range(1, 4)]; // [1, 2, 3]\n// متدهای تنبل روی خود iterator، بدون آرایه‌ی میانی:\n[...range(1, 10).filter((n) =&gt; n % 2 === 0).map((n) =&gt; n * n).take(2)]; // [4, 16]\n\n// Intl برای فرمت تاریخ و عدد فارسی\nnew Intl.NumberFormat("fa-IR").format(1234567);   // ۱٬۲۳۴٬۵۶۷\nnew Intl.DateTimeFormat("fa-IR", { dateStyle: "long" }).format(new Date());</code></pre>' +
            '<ul>' +
            '<li><strong>Symbol:</strong> کلید یکتا برای خاصیت‌های متادیتا یا جلوگیری از تداخل نام‌ها.</li>' +
            '<li><strong>Proxy و Reflect:</strong> پایه‌ی سیستم‌های واکنش‌پذیری مثل Vue؛ برای کد روزمره لازم نیست ولی برای درک کتابخانه‌ها مهم است.</li>' +
            '<li><strong>JSON:</strong> <code>JSON.stringify(value, null, 2)</code> برای خوانایی؛ همیشه در نظر داشته باش که توابع و <code>undefined</code> حذف می‌شوند و تاریخ به رشته تبدیل می‌شود.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>یادگیری mdn</b><p>هر وقت با متد جدیدی روبه‌رو شدی، MDN را باز کن و به بخش «Browser compatibility» و مثال‌هایش نگاه کن. خواندن MDN یکی از سریع‌ترین راه‌های رشد است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'چرا استفاده از catch خالی ({}) در کد نادرست است؟',
        opts: ['کد را کند می‌کند', 'خطا را بی‌صدا می‌خورد و کاربر و توسعه‌دهنده هیچ‌کدام نمی‌فهمند چه شد', 'در JavaScript مجاز نیست', 'فقط در async کار می‌کند'],
        a: 1,
        why: 'بلعیدن خطا دیباگ را سخت می‌کند و باعث می‌شود برنامه در حالت نامعتبر ادامه بدهد. یا خطا را مدیریت کن یا دوباره پرتابش کن.'
      }
    },
    {
      id: 'memory-performance',
      title: 'حافظه، Garbage Collection و بهینه‌سازی',
      mins: '۹',
      lvl: 'mid',
      summary: 'حافظه در جاوااسکریپت چطور مدیریت می‌شود؟ نشت حافظه، debounce و throttle، و بهینه‌سازی حلقه‌های داغ.',
      tags: ['javascript', 'memory', 'garbage collection', 'leak', 'debounce', 'throttle', 'performance'],
      sections: [
        {
          t: 'حافظه چطور مدیریت می‌شود؟',
          h: '<p>در جاوااسکریپت حافظه خودکار مدیریت می‌شود: مقدارها در heap ذخیره می‌شوند و وقتی دیگر قابل دسترسی نباشند، <strong>Garbage Collector</strong> آن‌ها را آزاد می‌کند. الگوریتم اصلی «Mark and Sweep» است: از ریشه‌ها (متغیرهای سراسری، پشته‌ی فراخوانی) شروع می‌کند، هر چیزی که قابل دسترسی باشد را علامت می‌زند و بقیه را پاک می‌کند.</p>' +
            '<p>پس شرط اصلی آزاد شدن یک شیء این است: <strong>هیچ مرجعی به آن نمانده باشد</strong>. نشت حافظه (Memory Leak) وقتی رخ می‌دهد که کد تو ناخواسته مرجع‌ها را زنده نگه دارد.</p>' +
            '<h3>نشت‌های رایج</h3>' +
            '<ul>' +
            '<li><strong>Listenerهای فراموش‌شده:</strong> عنصری حذف شده ولی listener روی window یا document هنوز به آن اشاره دارد.</li>' +
            '<li><strong>تایمرها:</strong> <code>setInterval</code> که هرگز clear نمی‌شود.</li>' +
            '<li><strong>کلوزرهای سنگین:</strong> تابعی که آرایه‌ی بزرگی را در اسکوپ نگه می‌دارد و مدت زیادی زنده می‌ماند.</li>' +
            '<li><strong>کش‌های بی‌حد:</strong> Map یا آرایه‌ای که مدام بزرگ می‌شود و پاک نمی‌شود.</li>' +
            '<li><strong>اشتراک global:</strong> ذخیره‌ی داده‌ی هر صفحه/کامپوننت روی window.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// الگوی امن: پاک‌سازی در cleanup\nuseEffect(() =&gt; {\n  const id = setInterval(poll, 5000);\n  return () =&gt; clearInterval(id);\n}, []);</code></pre>'
        },
        {
          t: 'ابزارهای کنترل نرخ: debounce و throttle',
          h: '<p>رویدادهای پرتکرار (تایپ، اسکرول، تغییر اندازه) می‌توانند صدها بار در ثانیه اجرا شوند. دو تکنیک استاندارد داریم:</p>' +
            '<pre data-lang="js"><code>function debounce(fn, delay = 300) {\n  let timer;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() =&gt; fn.apply(this, args), delay);\n  };\n}\n\nfunction throttle(fn, interval = 300) {\n  let last = 0;\n  let timer = null;\n  let pending = null;\n  return function (...args) {\n    const now = Date.now();\n    const wait = interval - (now - last);\n    if (wait &lt;= 0) {\n      last = now;\n      fn.apply(this, args);\n    } else {\n      // trailing: آخرین رویداد داخل بازه گم نمی‌شود\n      pending = { self: this, args };\n      if (!timer) {\n        timer = setTimeout(() =&gt; {\n          timer = null;\n          last = Date.now();\n          if (pending) fn.apply(pending.self, pending.args);\n          pending = null;\n        }, wait);\n      }\n    }\n  };\n}\n\n// استفاده\nconst onSearch = debounce((q) =&gt; searchApi(q), 400);\ninput.addEventListener("input", (e) =&gt; onSearch(e.target.value));\nconst onScroll = throttle(updateProgressBar, 100);\nwindow.addEventListener("scroll", onScroll, { passive: true });</code></pre>' +
            '<div class="table-wrap"><table><thead><tr><th></th><th>debounce</th><th>throttle</th></tr></thead><tbody>' +
            '<tr><td>چه زمانی اجرا می‌شود</td><td>بعد از توقف رویدادها</td><td>حداکثر یک بار در هر بازه</td></tr>' +
            '<tr><td>مثال</td><td>جستجوی زنده، اعتبارسنجی فرم، ذخیره‌ی خودکار</td><td>اسکرول، حرکت ماوس، تغییر اندازه</td></tr>' +
            '<tr><td>تعداد اجرا با ۱۰ رویداد سریع</td><td>۱</td><td>۱ تا ۲</td></tr>' +
            '</tbody></table></div>' +
            '<p>کتابخانه‌های معروف (lodash، use-debounce در React) نسخه‌های کامل‌تر با cancel و flush دارند؛ در پروژه از همان‌ها استفاده کن.</p>'
        },
        {
          t: 'بهینه‌سازی‌های عملی',
          h: '<ul>' +
            '<li><strong>اندازه‌گیری قبل از بهینه‌سازی:</strong> با <code>performance.now()</code> یا Performance panel ببین واقعاً کجا کند است. بهینه‌سازی کورکورانه معمولاً فایده‌ای ندارد.</li>' +
            '<li><strong>حلقه‌های داغ:</strong> داخل حلقه‌های بزرگ از عملیات سنگین مثل <code>JSON.stringify</code>، جستجوی خطی در آرایه‌ی بزرگ یا دسترسی مکرر به DOM پرهیز کن؛ با <code>Map</code> جستجو را O(1) کن.</li>' +
            '<li><strong>Lazy loading:</strong> کامپوننت‌ها، تصاویر و کتابخانه‌های سنگین (نمودارها، ادیتور) را فقط وقتی لازم شد بارگذاری کن.</li>' +
            '<li><strong>Web Worker:</strong> محاسبات سنگین را از رشته‌ی اصلی خارج کن تا UI پاسخ‌گو بماند.</li>' +
            '<li><strong>کاهش کارهای تکراری:</strong> نتیجه‌ی محاسبه‌ی سنگین را memoize کن.</li>' +
            '<li><strong>حافظه را در DevTools ببین:</strong> تب Memory و گرفتن Heap Snapshot برای پیدا کردن اشیای زنده‌مانده.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// memoize ساده\nfunction memoize(fn) {\n  const cache = new Map();\n  return (arg) =&gt; {\n    if (cache.has(arg)) return cache.get(arg);\n    const result = fn(arg);\n    cache.set(arg, result);\n    return result;\n  };\n}</code></pre>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>کجا زحمت نکشیم؟</b><p>در ۹۵٪ اپلیکیشن‌ها، خوانایی کد مهم‌تر از چند میلی‌ثانیه بهینه‌سازی است. ابتدا با اندازه‌گیری گلوگاه واقعی را پیدا کن، بعد بهینه کن و دوباره اندازه بگیر تا مطمئن شوی بهتر شده است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای جستجوی زنده‌ای که با هر حرف API را صدا می‌زند، کدام تکنیک مناسب‌تر است؟',
        opts: ['throttle', 'debounce', 'setInterval', 'درخواست همگام'],
        a: 1,
        why: 'debounce تا وقتی کاربر از تایپ کردن دست نکشد اجرا را عقب می‌اندازد؛ پس به‌جای ده‌ها درخواست، فقط یک یا دو درخواست برای عبارت نهایی می‌فرستد.'
      }
    },
{
      id: 'js-collections',
      title: 'Map، Set، WeakMap و انتخاب ساختار داده',
      mins: '۹',
      lvl: 'mid',
      summary: 'فراتر از شیء و آرایه: کالکشن‌های داخلی جاوااسکریپت، تفاوت‌های ظریف‌شان و کاربردهای حرفه‌ای مثل کش و حذف تکراری‌ها.',
      tags: ['map', 'set', 'weakmap', 'weakset', 'data structures', 'structuredclone'],
      sections: [
        {
          t: 'چرا Map و Set؟',
          h: '<p>شیء ساده برای نگاشت کلید-مقدار خوب است، اما <code>Map</code> و <code>Set</code> چند مزیت مهم دارند:</p>' +
            '<ul>' +
            '<li><strong>کلید در Map می‌تواند هر چیزی باشد:</strong> شیء، تابع، عدد، NaN؛ در شیء، کلیدها همیشه به رشته یا Symbol تبدیل می‌شوند.</li>' +
            '<li><strong>ترتیب درج حفظ می‌شود</strong> و اندازه با <code>size</code> در O(1) در دسترس است.</li>' +
            '<li><strong>عملکرد قابل‌پیش‌بینی:</strong> Map برای اضافه و حذف مکرر بهینه است.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>const counts = new Map();\nfor (const word of words) {\n  counts.set(word, (counts.get(word) ?? 0) + 1);\n}\n\nconst unique = [...new Set(items)];            // حذف تکراری\nconst tags = new Set(["js", "css"]);\ntags.has("css");                               // true\n\nfor (const [key, value] of counts) { /* ... */ }</code></pre>'
        },
        {
          t: 'WeakMap و WeakSet: هرچه خارج شد، آزاد می‌شود',
          h: '<p>کلیدهای <code>WeakMap</code> شیء هستند (از ES2023 Symbolهای ثبت‌نشده هم می‌توانند کلید باشند) و به‌صورت Weak نگه داشته می‌شوند: اگر شیء در جای دیگری ارجاع نداشته باشد، Garbage Collector می‌تواند آن را جمع کند و ورودی خودش هم از Map حذف می‌شود. <code>WeakMap</code> قابل شمارش و پیمایش نیست.</p>' +
            '<pre data-lang="js"><code>// داده‌ی خصوصی وابسته به یک شیء، بدون نشت حافظه\nconst cache = new WeakMap();\n\nfunction getExpensiveData(profile) {\n  if (!cache.has(profile)) cache.set(profile, compute(profile));\n  return cache.get(profile);\n}\n\n// در کتابخانه‌ها: نگه‌داشتن وضعیت DOM برای هر عنصر\nconst handlers = new WeakMap();\nhandlers.set(button, onClick);</code></pre>' +
            '<ul>' +
            '<li><strong>WeakMap برای:</strong> کش وابسته به شیء، داده‌ی خصوصی کلاس، متادیتای اضافه روی عناصر DOM بدون دست‌کاری خودشان.</li>' +
            '<li><strong>WeakSet برای:</strong> علامت‌گذاری «قبلاً پردازش شده» روی اشیا بدون جلوگیری از GC.</li>' +
            '<li><strong>در Map معمولی</strong> کلیدها قوی نگه داشته می‌شوند؛ اگر یک شیء بزرگ را به‌عنوان کلید در Map دائمی بگذاری، ممکن است هرگز آزاد نشود.</li>' +
            '</ul>'
        },
        {
          t: 'انتخاب ساختار داده در عمل',
          h: '<div class="table-wrap"><table><thead><tr><th>نیاز</th><th>ابزار</th><th>چرا</th></tr></thead><tbody>' +
            '<tr><td>دسترسی سریع به مقدار با کلید رشته‌ای ثابت</td><td>شیء ساده</td><td>سینتکس ساده، JSON-friendly</td></tr>' +
            '<tr><td>نگاشت با کلید غیررشته‌ای یا حذف/افزودن زیاد</td><td>Map</td><td>هر نوع کلید، ترتیب، size</td></tr>' +
            '<tr><td>حذف تکراری یا بررسی عضویت</td><td>Set</td><td>جستجو و افزودن در O(1)</td></tr>' +
            '<tr><td>داده‌ی وابسته به عمر یک شیء</td><td>WeakMap</td><td>بدون نشت حافظه</td></tr>' +
            '<tr><td>صف و پردازش ون‌یبوج</td><td>آرایه + سربار/شاخص یا لیست پیوندی</td><td>shift در آرایه‌ی بزرگ O(n) است</td></tr>' +
            '</tbody></table></div>' +
            '<p>در آرایه‌ی بزرگ، <code>array.shift()</code> همه‌ی عناصر را جابه‌جا می‌کند. برای صف از یک شاخص سربار (<code>head++</code>) یا یک Map به‌عنوان صف استفاده کن.</p>' +
            '<p><strong>کپی عمیق:</strong> <code>structuredClone(obj)</code> در مرورگرهای مدرن کپی عمیق واقعی می‌سازد (شیءهای تودرتو، Date، Map، Set، ArrayBuffer و حتی Blob) و برای داده‌های حاوی تابع یا DOM کار نمی‌کند؛ در آن موارد کتابخانه‌ای مثل lodash.cloneDeep را استفاده کن.</p>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>برای مصاحبه</b><p>سؤال «تفاوت Map و شیء؟» سه نکته را بگو: نوع کلید (هر مقدار در برابر رشته/Symbol)، حفظ ترتیب و size، و بهینه‌بودن برای افزودن و حذف مکرر. برای WeakMap هم «ضعف ارجاع و جلوگیری از نشت حافظه» نکته‌ی اصلی است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای کش کردن نتیجه‌ی محاسبه به‌ازای هر شیء کاربر، به‌طوری‌که با حذف کاربر حافظه آزاد شود، کدام گزینه مناسب است؟',
        opts: ['آرایه', 'WeakMap', 'localStorage', 'Set از رشته‌ها'],
        a: 1,
        why: 'WeakMap کلید را ضعیف نگه می‌دارد؛ وقتی شیء کاربر در جای دیگری ارجاع نداشته باشد، Garbage Collector آن و ورودی کش را آزاد می‌کند.'
      }
    },
    {
      id: 'js-regex-date-intl',
      title: 'عبارت‌های منظم، Date و Intl',
      mins: '۹',
      lvl: 'mid',
      summary: 'Regex کاربردی بدون حفظ کردن طلسم، کار درست با زمان و منطقه‌ی زمانی، و قالب‌بندی اعداد، ارز و تاریخ برای کاربران فارسی‌زبان.',
      tags: ['regex', 'date', 'intl', 'timezone', 'localization', 'format'],
      sections: [
        {
          t: 'Regex: ابزار، نه معما',
          h: '<p>عبارت منظم برای پیدا کردن، اعتبارسنجی و جایگزینی الگو در رشته‌هاست. برای شروع، چند ابزار پرکاربرد را بشناس:</p>' +
            '<ul>' +
            '<li><strong>\\d</strong> رقم، <strong>\\w</strong> حرف/رقم/زیرخط، <strong>\\s</strong> فاصله و <strong>.</strong> هر کاراکتر به‌جز خط جدید.</li>' +
            '<li><strong>کمیت‌ها:</strong> <code>*</code> صفر یا بیشتر، <code>+</code> یک یا بیشتر، <code>?</code> صفر یا یک، <code>{2,4}</code> بین ۲ تا ۴.</li>' +
            '<li><strong>گروه‌ها:</strong> <code>(...)</code> برای گرفتن بخشی و <code>(?:...)</code> گروه بی‌نام.</li>' +
            '<li><strong>پرچم‌ها:</strong> <code>g</code> همه‌ی موارد، <code>i</code> بی‌توجه به بزرگی حروف، <code>m</code> چندخطی، <code>u</code> یونیکد، <code>s</code> dotAll.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// ایمیل ساده (اعتبارسنجی نهایی با ارسال ایمیل انجام می‌شود)\nconst email = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n\n// شماره موبایل ایران\nconst mobile = /^09\\d{9}$/;\n\n// تاریخ YYYY-MM-DD با گروه‌های نام‌دار\nconst date = /^(?&lt;year&gt;\\d{4})-(?&lt;month&gt;\\d{2})-(?&lt;day&gt;\\d{2})$/;\nconst m = "2026-12-19".match(date);\nm.groups.year; // "2026"\n\n// جایگزینی همه با تابع\n"a-b-c".replace(/-/g, "_"); // "a_b_c"</code></pre>' +
            '<ul>' +
            '<li><strong>ابزارها:</strong> در DevTools یا سایت‌هایی مثل regex101 الگو را با توضیح گام‌به‌گام تست کن.</li>' +
            '<li><strong>ReDoS:</strong> الگوهای با ترکیب کمیت‌های تودرتو مثل <code>(a+)+$</code> می‌توانند روی رشته‌ی خاص مکث طولانی ایجاد کنند؛ الگو را ساده نگه دار.</li>' +
            '<li><strong>برای HTML و ایمیل و URL:</strong> تا حد امکان از پارسر آماده یا <code>new URL</code> و <code>FormData</code> استفاده کن، نه Regex شکننده.</li>' +
            '</ul>'
        },
        {
          t: 'Date بدون دردسر',
          h: '<p>در جاوااسکریپت، <code>Date</code> همیشه یک لحظه‌ی زمانی (میلی‌ثانیه از ۱۹۷۰) را نگه می‌دارد و ماه‌ها از صفر شروع می‌شوند (ژانویه = ۰). منطقه‌ی زمانی محلی دستگاه فقط هنگام گرفتن بخش‌ها یا نمایش اعمال می‌شود.</p>' +
            '<pre data-lang="js"><code>const now = new Date();\nnow.toISOString();            // "2026-12-19T10:30:00.000Z" (UTC)\n\n// ذخیره در سرور/دیتابیس: همیشه ISO یا timestamp\n// نمایش به کاربر: با Intl و منطقه‌ی زمانی مشخص\n\nconst d = new Date("2026-12-19T10:30:00Z");\nnew Intl.DateTimeFormat("fa-IR", {\n  dateStyle: "full", timeStyle: "short", timeZone: "Asia/Tehran"\n}).format(d);</code></pre>' +
            '<ul>' +
            '<li><strong>قانون طلایی:</strong> ذخیره در UTC، نمایش به وقت محلی کاربر؛ تاریخ را با رشته‌ی بدون منطقه‌ی زمانی ذخیره نکن.</li>' +
            '<li><strong>تاریخ محلی و بدون ساعت:</strong> اگر داده‌ای مثل «روز تولد» تاریخ است نه لحظه، آن را به‌صورت رشته‌ی <code>"1990-05-12"</code> نگه دار تا با جابه‌جایی منطقه‌ی زمانی یک روز جابه‌جا نشود.</li>' +
            '<li><strong>محاسبات:</strong> برای مدت زمان از <code>Intl.DurationFormat</code> یا کتابخانه‌های سبک استفاده کن؛ برای تاریخ شمسی کتابخانه‌هایی مثل date-fns-jalali یا jalaali-js هستند. عوض کردن تقویم در <code>Intl</code> با <code>calendar: "persian"</code> هم برای فرمت‌کردن کار می‌کند.</li>' +
            '<li><strong>Date.now() و Performance.now():</strong> اولی زمان تقویمی و دومی زمان دقیق برای اندازه‌گیری عملکرد است.</li>' +
            '</ul>'
        },
        {
          t: 'Intl: بومی‌سازی واقعی',
          h: '<p>اپلیکیشن فارسی‌زبان باید عدد، قیمت، تاریخ و واحدها را درست نشان دهد. <code>Intl</code> این کار را بدون وابستگی انجام می‌دهد:</p>' +
            '<pre data-lang="js"><code>new Intl.NumberFormat("fa-IR").format(1250000);          // «۱٬۲۵۰٬۰۰۰»\nnew Intl.NumberFormat("fa-IR", { style: "currency", currency: "IRR", maximumFractionDigits: 0 }).format(250000);\nnew Intl.NumberFormat("fa-IR", { notation: "compact" }).format(1200000); // «۱٫۲ میلیون»\nnew Intl.RelativeTimeFormat("fa-IR").format(-3, "day");    // «۳ روز پیش»\nnew Intl.PluralRules("fa-IR").select(2);                   // «other»\nnew Intl.ListFormat("fa-IR").format(["است", "حساب", "ارسال"]);</code></pre>' +
            '<ul>' +
            '<li><strong>در React:</strong> <code>Intl.NumberFormat</code> را یک بار بیرون کامپوننت بساز و دوباره استفاده کن؛ ساختن مکرر آن هزینه دارد.</li>' +
            '<li><strong>ارقام لاتین در فرم‌ها:</strong> کاربر ممکن است با صفحه‌کلید انگلیسی «123» یا فارسی «۱۲۳» وارد کند؛ قبل از پردازش، هر دو را با یک تابع نرمال‌سازی به یک شکل دربیاور.</li>' +
            '<li><strong>RTL:</strong> اعداد، آدرس‌ها و کد در متن فارسی باید با <code>dir="ltr"</code> یا <code>&lt;bdi&gt;</code> علامت‌گذاری شوند تا ترتیب نمایش به‌هم نریزد.</li>' +
            '</ul>' +
            '<div class="callout info"><span class="ci">🔎</span><div><b>چندزبانه کردن اپ</b><p>کتابخانه‌هایی مثل i18next یا FormatJS روی همین APIهای بومی ساخته شده‌اند: متن‌ها را در فایل‌های ترجمه نگه دار، برای اعداد و تاریخ‌ها از <code>Intl</code> استفاده کن و متن فارسی را داخل کد سخت‌کد نکن تا افزودن زبان بعدی ساده باشد.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای نمایش قیمت ۲۵۰۰۰۰ ریال به‌صورت «۲۵۰٬۰۰۰ ریال» با ارقام فارسی، کدام گزینه بهترین است؟',
        opts: ['رشته‌ی دستی با replace', 'Intl.NumberFormat("fa-IR", { style: "currency", currency: "IRR" })', 'ضرب در ۱۰۰ و تقسیم', 'Date.toLocaleString()'],
        a: 1,
        why: 'Intl.NumberFormat با locale فارسی و style ارزی، جداکننده‌ی هزارگان، ارقام فارسی و نام واحد پول را درست تولید می‌کند.'
      }
    },
    {
      id: 'js-iterators-proxy',
      title: 'Iterator، Generator، Symbol و Proxy',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'مکانیزم‌هایی که جاوااسکریپت را قابل توسعه می‌کنند: چگونه شیء خودت را قابل پیمایش کنی، جریان‌های داده‌ی تنبل بسازی و رفتار شیء را رهگیری کنی.',
      tags: ['iterator', 'generator', 'symbol', 'proxy', 'reflect', 'for of', 'lazy'],
      sections: [
        {
          t: 'پروتکل‌های Iterable و Iterator',
          h: '<p><code>for...of</code>، اسپرد (<code>...</code>)، destructuring و <code>Array.from</code> همگی با یک قرارداد کار می‌کنند: شیء باید متد <code>[Symbol.iterator]</code> داشته باشد که یک iterator برمی‌گرداند؛ iterator هم متد <code>next()</code> دارد که <code>{ value, done }</code> می‌دهد.</p>' +
            '<pre data-lang="js"><code>class Range {\n  constructor(start, end) { this.start = start; this.end = end; }\n  [Symbol.iterator]() {\n    let current = this.start;\n    const end = this.end;\n    return {\n      next: () => current &lt;= end ? { value: current++, done: false } : { value: undefined, done: true },\n      return() { return { done: true }; } // برای break در for...of\n    };\n  }\n}\n\n[...new Range(1, 3)]; // [1, 2, 3]</code></pre>' +
            '<p>آرایه‌ها، رشته‌ها، Map، Set، NodeList و <code>arguments</code> همه iterable هستند. با همین پروتکل می‌توانی هر ساختار داده‌ی خودت را با حلقه‌ی <code>for...of</code> و اسپرد سازگار کنی.</p>'
        },
        {
          t: 'Generatorها: توقف و ادامه',
          h: '<p>تابع <code>function*</code> با <code>yield</code> اجرایش را متوقف می‌کند و با هر <code>next()</code> از همان‌جا ادامه می‌دهد. Generator هم iterable است و iterator برمی‌گرداند.</p>' +
            '<pre data-lang="js"><code>function* ids() {\n  let id = 1;\n  while (true) yield id++;\n}\n\nfunction* take(it, n) {\n  let i = 0;\n  for (const x of it) {\n    if (i++ &gt;= n) return;\n    yield x;\n  }\n}\n\n// جریان بی‌نهایت، فقط ۵ عضو مصرف می‌شود\nconsole.log([...take(ids(), 5)]); // [1, 2, 3, 4, 5]</code></pre>' +
            '<ul>' +
            '<li><strong>تنبل (Lazy):</strong> داده تا وقتی لازم نشده ساخته نمی‌شود؛ برای فایل‌های بزرگ، صفحه‌بندی API و خطوط داده‌ی بی‌پایان عالی است.</li>' +
            '<li><strong>ارسال مقدار به داخل:</strong> <code>it.next(value)</code> مقدار را به <code>yield</code> برمی‌گرداند؛ پایه‌ی کتابخانه‌هایی مثل Redux-Saga.</li>' +
            '<li><strong>خطا:</strong> با <code>it.throw(err)</code> می‌توان خطا را داخل generator پرتاب کرد و <code>it.return()</code> آن را پایان می‌دهد (در <code>finally</code> آزادسازی منابع را انجام بده).</li>' +
            '<li><strong>Generatorهای async:</strong> <code>async function*</code> + <code>for await (const chunk of stream)</code>؛ روش خواندن Streamها و صفحه‌بندی async.</li>' +
            '</ul>'
        },
        {
          t: 'Symbol و Proxy',
          h: '<h3>Symbol</h3>' +
            '<p>Symbol یک کلید یکتا و غیرقابل‌تکرار است؛ برای افزودن متادیتا یا رفتار به شیء بدون تداخل با کلیدهای معمولی. برخی Symbolهای خوب‌شناخته‌شده رفتار داخلی زبان را تغییر می‌دهند:</p>' +
            '<pre data-lang="js"><code>const tag = Symbol("tag");\nconst user = { name: "سارا", [tag]: "admin" };\n\nconst obj = {\n  [Symbol.toPrimitive](hint) { return hint === "number" ? 42 : "پاسخ"; },\n  [Symbol.toStringTag]: "Answer"\n};\n`${obj}`; // "پاسخ"\nObject.prototype.toString.call(obj); // "[object Answer]"</code></pre>' +
            '<h3>Proxy و Reflect</h3>' +
            '<p>Proxy یک لایه‌ی واسط دور شیء می‌گذارد و عملیات‌هایی مثل خواندن، نوشتن، حذف، <code>in</code>، پیمایش و اجرای تابع را رهگیری می‌کند. <code>Reflect</code> رفتار پیش‌فرض همین عملیات را انجام می‌دهد.</p>' +
            '<pre data-lang="js"><code>function reactive(target, onChange) {\n  return new Proxy(target, {\n    get(obj, key, recv) {\n      return Reflect.get(obj, key, recv);\n    },\n    set(obj, key, value, recv) {\n      const old = obj[key];\n      const ok = Reflect.set(obj, key, value, recv);\n      if (old !== value) onChange(key, value, old);\n      return ok;\n    }\n  });\n}\n\nconst state = reactive({ count: 0 }, (k, v) => console.log(k, "→", v));\nstate.count++; // count → 1</code></pre>' +
            '<ul>' +
            '<li><strong>کاربردها:</strong> واکنش‌گرایی فریمورک‌ها (Vue 3 و MobX بر پایه‌ی Proxy هستند)، اعتبارسنجی، لاگ‌گیری، کش خواندن و mock در تست.</li>' +
            '<li><strong>محدودیت‌ها:</strong> Proxy روی شیءهای داخلی (Map، Set، Date) و آبجکت‌های خصوصی (مثل #private) بی‌واسطه کار نمی‌کند و در حلقه‌های داغ کند است؛ همچنین شیء proxy دیگر <code>===</code> هدف اصلی نیست.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>برای مصاحبه</b><p>سؤال «چطور یک شیء را قابل‌پیمایش کنیم؟» جواب: پیاده‌سازی <code>[Symbol.iterator]</code> که iterator با متد <code>next()</code> برمی‌گرداند. سؤال «Generator چه فایده‌ای دارد؟»: پیمایش تنبل، جریان بی‌نهایت و async generators برای صفحه‌بندی و Streamها.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام گزینه باعث می‌شود شیء سفارشی تو با حلقه‌ی for...of کار کند؟',
        opts: ['افزودن متد length', 'پیاده‌سازی متد [Symbol.iterator]() که شیءای با متد next() برمی‌گرداند', 'ارث‌بری از Array', 'تعریف getter به نام items'],
        a: 1,
        why: 'حلقه‌ی for...of و اسپرد از پروتکل Iterable استفاده می‌کنند: متد Symbol.iterator باید یک iterator با متد next() برگرداند که { value, done } می‌دهد.'
      }
    }
  ]
});
