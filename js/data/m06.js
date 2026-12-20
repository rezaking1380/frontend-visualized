(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'browser',
  num: '۰۶',
  title: 'APIهای مرورگر و پلتفرم وب',
  desc: 'چیزهایی که خود مرورگر در اختیارت می‌گذارد: ذخیره‌سازی، درخواست‌های حرفه‌ای، ارتباط بلادرنگ، Observerها و Web Components.',
  lessons: [
    {
      id: 'storage-idb',
      title: 'ذخیره‌سازی در مرورگر: localStorage تا IndexedDB',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'کوکی، localStorage، sessionStorage، IndexedDB و Cache Storage: هر کدام برای چه داده‌ای مناسب‌اند و دام‌های امنیتی‌شان چیست.',
      tags: ['localstorage', 'indexeddb', 'cookies', 'sessionstorage', 'cache storage', 'storage'],
      sections: [
        {
          t: 'چهار لایه‌ی ذخیره‌سازی در مرورگر',
          h: '<p>مرورگر چند انبار داده‌ی متفاوت دارد. انتخاب درست بین آن‌ها یکی از سؤال‌های رایج مصاحبه و طراحی است.</p>' +
            '<div class="table-wrap"><table><thead><tr><th>ابزار</th><th>حجم</th><th>همگام/ناهمگام</th><th>درخواست به سرور</th><th>مناسب برای</th></tr></thead><tbody>' +
            '<tr><td><code>localStorage</code></td><td>حدود ۵ مگابایت</td><td>همگام</td><td>خیر</td><td>تنظیمات ساده مثل تم، زبان، وضعیت UI</td></tr>' +
            '<tr><td><code>sessionStorage</code></td><td>حدود ۵ مگابایت</td><td>همگام</td><td>خیر</td><td>داده‌های موقت همان تب (مثل مرحله‌ی فرم)</td></tr>' +
            '<tr><td><code>Cookie</code></td><td>حدود ۴ کیلوبایت</td><td>همگام</td><td>بله، خودکار</td><td>نشست و احراز هویت با پرچم‌های امن</td></tr>' +
            '<tr><td><code>IndexedDB</code></td><td>صدها مگابایت</td><td>ناهمگام</td><td>خیر</td><td>داده‌ی ساختاریافته، کش آفلاین، فایل و blob</td></tr>' +
            '<tr><td><code>Cache Storage</code></td><td>وابسته به سهمیه</td><td>ناهمگام</td><td>خیر</td><td>پاسخ‌های HTTP برای Service Worker و PWA</td></tr>' +
            '</tbody></table></div>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قانون انتخاب</b><p>داده‌ی کوچک و ساده؟ <code>localStorage</code>. داده‌ی حساس نشست؟ کوکی <code>HttpOnly</code> از سمت سرور. داده‌ی بزرگ یا ساختاریافته؟ <code>IndexedDB</code>. فایل و پاسخ شبکه برای حالت آفلاین؟ <code>Cache Storage</code>.</p></div></div>'
        },
        {
          t: 'localStorage درست و غلط',
          h: '<p><code>localStorage</code> فقط رشته ذخیره می‌کند، همگام است (روی رشته‌های بزرگ Main Thread را بلاک می‌کند) و برای همه‌ی اسکریپت‌های همان دامنه قابل خواندن است.</p>' +
            '<pre data-lang="js"><code>// ذخیره و خواندن شیء با نسخه‌بندی کلید\nconst KEY = "cart:v1";\n\nfunction saveCart(cart) {\n  try {\n    localStorage.setItem(KEY, JSON.stringify(cart));\n  } catch (e) {\n    // حالت خصوصی مرورگر یا پر شدن سهمیه\n    console.warn("storage failed", e);\n  }\n}\n\nfunction loadCart() {\n  try {\n    return JSON.parse(localStorage.getItem(KEY)) ?? { items: [] };\n  } catch {\n    return { items: [] };\n  }\n}</code></pre>' +
            '<ul>' +
            '<li><strong>هرگز توکن حساس را اینجا نگذار:</strong> هر XSS می‌تواند آن را بخواند. کوکی <code>HttpOnly; Secure; SameSite=Lax</code> جلوی این خواندن را می‌گیرد.</li>' +
            '<li><strong>همیشه try/catch:</strong> در حالت ناشناس یا وقتی سهمیه پر است، <code>setItem</code> خطا می‌دهد.</li>' +
            '<li><strong>کلید را نسخه‌دار کن:</strong> <code>cart:v1</code> تا وقتی ساختار داده عوض شد، داده‌ی قدیمی کد را نشکند.</li>' +
            '<li><strong>رویداد storage:</strong> وقتی تب دیگری مقدار را عوض کند، در همین تب رویداد <code>storage</code> روی <code>window</code> اجرا می‌شود؛ راهی ساده برای همگام‌کردن وضعیت بین تب‌ها.</li>' +
            '</ul>'
        },
        {
          t: 'IndexedDB و Cache Storage در عمل',
          h: '<p>IndexedDB یک دیتابیس شیءمحور در مرورگر است: انبارها (Object Store)، ایندکس، تراکنش و کوئری. API خام آن رویدادمحور و پرحجم است؛ در عمل از پوشش‌هایی مثل <code>idb</code> یا <code>Dexie</code> استفاده می‌شود.</p>' +
            '<pre data-lang="js"><code>import { openDB } from "idb";\n\nconst db = await openDB("shop", 1, {\n  upgrade(db) {\n    const store = db.createObjectStore("products", { keyPath: "id" });\n    store.createIndex("byCategory", "category");\n  }\n});\n\nawait db.put("products", { id: 1, title: "کتاب", category: "book" });\nconst books = await db.getAllFromIndex("products", "byCategory", "book");</code></pre>' +
            '<ul>' +
            '<li><strong>Cache Storage</strong> با <code>caches.open()</code> و <code>cache.put(request, response)</code> کار می‌کند و معمولاً داخل Service Worker برای استراتژی‌های آفلاین استفاده می‌شود.</li>' +
            '<li><strong>OPFS</strong> (Origin Private File System) فایل‌سیستم خصوصی و سریع برای داده‌های حجیم مثل فایل‌های ویدیو یا دیتابیس SQLite/WASM است.</li>' +
            '<li>مرورگر می‌تواند زیر فشار فضای دیسک، داده‌های ذخیره‌سازی را پاک کند. برای ذخیره‌سازی پایدار از <code>navigator.storage.persist()</code> استفاده کن.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین عملی</b><p>در DevTools ← Application ← Storage، هر بخش را ببین. یک آیتم در localStorage بگذار، سپس در Console بنویس <code>navigator.storage.estimate()</code> تا سهمیه و مصرف فعلی را ببینی.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای نگه‌داشتن چند هزار محصول در مرورگر تا اپلیکیشن آفلاین کار کند، کدام گزینه مناسب‌تر است؟',
        opts: ['localStorage', 'Cookie', 'IndexedDB', 'sessionStorage'],
        a: 2,
        why: 'IndexedDB ناهمگام است، حجم زیادی می‌پذیرد و داده‌ی ساختاریافته با ایندکس را پشتیبانی می‌کند؛ localStorage همگام است و حدود ۵ مگابایت جا دارد.'
      }
    },
    {
      id: 'fetch-abort-streams',
      title: 'Fetch حرفه‌ای: AbortController، Streams و Web Workers',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'fetch فقط یک تابع ساده نیست: خطاها، لغو درخواست، تایم‌اوت، خواندن تدریجی پاسخ و بیرون سپردن محاسبات سنگین به رشته‌ی جدا.',
      tags: ['fetch', 'abortcontroller', 'streams', 'web workers', 'timeout', 'http'],
      sections: [
        {
          t: 'fetch چه چیزی را رد می‌کند و چه چیزی را نه',
          h: '<p>پرامیس <code>fetch</code> فقط وقتی reject می‌شود که درخواست در سطح شبکه شکست بخورد (قطع اینترنت، خطای DNS، CORS). پاسخ‌های ۴۰۴ و ۵۰۰ به‌عنوان «موفق» برمی‌گردند و باید <code>res.ok</code> را خودت بررسی کنی.</p>' +
            '<pre data-lang="js"><code>async function api(path, options = {}) {\n  // headers می‌تواند شیء، Headers یا آرایه باشد؛ با new Headers یکدستش کن\n  const headers = new Headers(options.headers);\n  if (!headers.has("Content-Type") &amp;&amp; !(options.body instanceof FormData)) {\n    headers.set("Content-Type", "application/json");\n  }\n  const res = await fetch("/api" + path, {\n    ...options,\n    headers,\n    credentials: "same-origin"\n  });\n\n  if (!res.ok) {\n    const body = await res.json().catch(() => ({}));\n    throw new ApiError(res.status, body.message ?? "خطای ناشناخته");\n  }\n\n  if (res.status === 204) return null;\n  return res.json();\n}</code></pre>' +
            '<ul>' +
            '<li><strong>بدنه فقط یک بار:</strong> <code>res.json()</code> یا <code>res.text()</code> جریان بدنه را مصرف می‌کند؛ بار دوم خطا می‌دهی. اگر دو شکل لازم داری، <code>res.clone()</code> بگیر.</li>' +
            '<li><strong>گزینه‌های مهم:</strong> <code>credentials</code> (ارسال کوکی)، <code>mode</code>، <code>cache</code> و <code>signal</code>.</li>' +
            '<li><strong>محیط توسعه:</strong> آدرس‌های نسبی فقط وقتی کار می‌کنند که فرانت و بک‌اند روی یک مبدأ باشند یا پراکسی داشته باشی.</li>' +
            '</ul>'
        },
        {
          t: 'لغو درخواست، تایم‌اوت و Race',
          h: '<p>وقتی کاربر از صفحه می‌رود یا عبارت جستجو را عوض می‌کند، درخواست قبلی بی‌فایده است. <code>AbortController</code> اجازه می‌دهد آن را لغو کنی.</p>' +
            '<pre data-lang="js"><code>const controller = new AbortController();\nconst timer = setTimeout(() => controller.abort(), 8000);\n\ntry {\n  const data = await api("/search?q=react", { signal: controller.signal });\n} catch (err) {\n  if (err.name === "AbortError") return; // لغو شده، خطا نیست\n  throw err;\n} finally {\n  clearTimeout(timer);\n}</code></pre>' +
            '<ul>' +
            '<li><strong>در React:</strong> داخل <code>useEffect</code> یک controller بساز و در تابع cleanup آن را <code>abort()</code> کن تا پاسخ قدیمی وضعیت جدید را بازنویسی نکند.</li>' +
            '<li><strong>تایم‌اوت آماده:</strong> <code>AbortSignal.timeout(8000)</code> در مرورگرهای مدرن این الگو را یک‌خطی می‌کند.</li>' +
            '<li><strong>ترکیب سیگنال‌ها:</strong> <code>AbortSignal.any([a, b])</code> وقتی می‌خواهی هم تایم‌اوت و هم لغو کاربر کار کنند.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>اشتباه رایج</b><p>لغو درخواست از سمت کلاینت فقط دانلود را متوقف می‌کند؛ سرور ممکن است کار را ادامه بدهد. برای صرفه‌جویی واقعی در سرور، درخواست‌های سنگین را در سمت سرور قابل‌لغو یا idempotent طراحی کن.</p></div></div>'
        },
        {
          t: 'Streams و Web Workers',
          h: '<h3>خواندن تدریجی پاسخ</h3>' +
            '<p>بدنه‌ی پاسخ یک <code>ReadableStream</code> است. می‌توانی پاسخ‌های بزرگ یا مدل‌های زبانی را تکه‌تکه بخوانی و همان لحظه نشان بدهی؛ کاربر لازم نیست تا پایان دانلود صبر کند.</p>' +
            '<pre data-lang="js"><code>const res = await fetch("/api/chat", { method: "POST", body });\nif (!res.ok || !res.body) throw new Error("HTTP " + res.status);\nconst reader = res.body.getReader();\nconst decoder = new TextDecoder();\n\nwhile (true) {\n  const { value, done } = await reader.read();\n  if (done) break;\n  renderChunk(decoder.decode(value, { stream: true }));\n}\nrenderChunk(decoder.decode()); // flush بایت‌های باقی‌مانده‌ی UTF-8</code></pre>' +
            '<h3>Web Worker: محاسبه‌ی سنگین بدون بلاک شدن صفحه</h3>' +
            '<p>جاوااسکریپت تک‌رشته‌ای است؛ یک حلقه‌ی سنگین، کلیک و اسکرول را قفل می‌کند. Web Worker یک رشته‌ی جدا با حافظه‌ی جداگانه است و با <code>postMessage</code> ارتباط می‌گیرد (داده کپی می‌شود یا با <code>Transferable</code> منتقل می‌شود).</p>' +
            '<pre data-lang="js"><code>// worker.js\nself.onmessage = (e) => {\n  const result = heavyProcess(e.data);\n  self.postMessage(result);\n};\n\n// main.js\nconst worker = new Worker("worker.js", { type: "module" });\nworker.postMessage(bigArray);\nworker.onmessage = (e) => show(e.data);</code></pre>' +
            '<p>کاربردهای رایج: پردازش تصویر و ویدیو روی کلاینت، جستجوی کامل متن، رمزنگاری، پارس فایل‌های بزرگ CSV یا Excel و دیتابیس WASM. کتابخانه‌ی <code>Comlink</code> فراخوانی Worker را مثل یک تابع async معمولی ساده می‌کند.</p>' +
            '<div class="callout info"><span class="ci">🔎</span><div><b>کجا از Worker استفاده کنیم؟</b><p>هر کاری که بیش از ۵۰ میلی‌ثانیه طول می‌کشد و به DOM نیاز ندارد گزینه‌ی خوب Worker است. ساخت Worker هم رایگان نیست؛ برای کارهای کوچک و پرتکرار آن را نگه دار و دوباره استفاده کن.</p></div></div>'
        }
      ],
      demo: 'abort-fetch',
      demoNote: 'چند درخواست پشت‌سرهم بفرست و با خاموش و روشن کردن AbortController ببین جواب قدیمی چطور نتیجه را خراب می‌کند.',
      quiz: {
        q: 'دکمه‌ی جستجو را سریع چند بار می‌زنی. کدام ابزار درخواست‌های قبلی را متوقف می‌کند؟',
        opts: ['res.clone()', 'AbortController', 'TextDecoder', 'worker.postMessage()'],
        a: 1,
        why: 'AbortController یک signal می‌سازد که با abort() آن، fetch در انتظار با خطای AbortError لغو می‌شود.'
      }
    },
    {
      id: 'realtime-browser',
      title: 'ارتباط بلادرنگ: WebSocket، SSE و BroadcastChannel',
      mins: '۹',
      lvl: 'mid',
      summary: 'چت، اعلان، قیمت لحظه‌ای و همگام‌سازی بین تب‌ها: چطور از Polling به Push برویم و هر ابزار را کجا انتخاب کنیم.',
      tags: ['websocket', 'sse', 'eventsource', 'broadcastchannel', 'realtime', 'polling'],
      sections: [
        {
          t: 'از Polling تا Push',
          h: '<p>در HTML کلاسیک، کلاینت باید برای دیدن تغییر، دوباره سؤال بپرسد:</p>' +
            '<ul>' +
            '<li><strong>Polling:</strong> هر چند ثانیه <code>GET /messages</code>. ساده است ولی درخواست‌های بی‌فایده زیاد است و تأخیر دارد.</li>' +
            '<li><strong>Long Polling:</strong> سرور درخواست را نگه می‌دارد تا داده‌ی جدید بیاید. بهتر است ولی هر پیام یک اتصال تازه می‌خواهد.</li>' +
            '<li><strong>Push واقعی:</strong> اتصال باز می‌ماند و سرور هر وقت خواست پیام می‌فرستد. دو گزینه‌ی اصلی <strong>WebSocket</strong> و <strong>Server-Sent Events</strong> هستند.</li>' +
            '</ul>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قاعده‌ی کلی</b><p>داده‌ی دوطرفه‌ی پرتعامل (چت، بازی، ویرایش مشارکتی، معاملات) ← WebSocket. داده‌ی یک‌طرفه از سرور (اعلان، خبر، پیشرفت، قیمت) ← SSE. همگام‌سازی بین تب‌های همان دستگاه ← BroadcastChannel.</p></div></div>'
        },
        {
          t: 'WebSocket در عمل',
          h: '<p>WebSocket با یک درخواست HTTP و هدر <code>Upgrade</code> شروع می‌شود و بعد از آن یک اتصال دائم دوطرفه روی TCP/TLS است. API مرورگر ساده است، اما مدیریت اتصال را خودت باید بنویسی.</p>' +
            '<pre data-lang="js"><code>const ws = new WebSocket("wss://chat.example.com/room/42");\n\nws.onopen = () => ws.send(JSON.stringify({ type: "join", user }));\nws.onmessage = (e) => handle(JSON.parse(e.data));\nws.onclose = (e) => scheduleReconnect(e.code, e.reason);\nws.onerror = () => ws.close();\n\n// هر ۳۰ ثانیه یک ping بفرست تا پروکسی‌ها اتصال بیکار را نبندند\nconst heartbeat = setInterval(() => {\n  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: "ping" }));\n}, 30000);</code></pre>' +
            '<ul>' +
            '<li><strong>Reconnect با back-off نمایی:</strong> ۱، ۲، ۴، ۸ ثانیه و سقف ۳۰ ثانیه؛ به‌علاوه‌ی کمی تصادفی‌بودن تا همه‌ی کلاینت‌ها هم‌زمان به سرور هجوم نیاورند.</li>' +
            '<li><strong>وضعیت اتصال را در UI نشان بده:</strong> «متصل»، «در حال اتصال مجدد»، «قطع». کاربر باید بداند چرا پیام‌ها نمی‌رسند.</li>' +
            '<li><strong>پروتکل تعریف کن:</strong> پیام‌ها را با <code>type</code> و شناسه‌ی درخواست (requestId) بفرست تا بتوانی پاسخ‌ها را جفت کنی.</li>' +
            '<li><strong>احتیاط امنیتی:</strong> سرور باید origin را بررسی کند و توکن را در handshake اعتبارسنجی کند؛ اعتماد به پیام‌های کلاینت ممنوع.</li>' +
            '</ul>'
        },
        {
          t: 'SSE، BroadcastChannel و گزینه‌های دیگر',
          h: '<h3>Server-Sent Events</h3>' +
            '<p>SSE یک اتصال HTTP یک‌طرفه از سرور به کلاینت است. مرورگر اتصال را خودش دوباره وصل می‌کند و <code>Content-Type</code> پاسخ سرور <code>text/event-stream</code> است.</p>' +
            '<pre data-lang="js"><code>const es = new EventSource("/api/notifications");\nes.onmessage = (e) => addNotification(JSON.parse(e.data));\nes.addEventListener("price", (e) => updatePrice(e.data));\nes.onerror = () => console.warn("قطع موقت؛ مرورگر خودش وصل می‌کند");\n\n// سرور:\n// Content-Type: text/event-stream\n// data: {"text":"سلام"}\\n\\n</code></pre>' +
            '<p>در SSE هنگام وصل‌شدن دوباره، مرورگر هدر <code>Last-Event-ID</code> را می‌فرستد؛ اما بازیابی پیام‌های ازدست‌رفته فقط وقتی کار می‌کند که سرور برای رویدادها <code>id</code> بفرستد و replay را خودش پیاده کرده باشد. با این شرط، برای فید خبر و اعلان عالی است.</p>' +
            '<h3>BroadcastChannel و ابزارهای مرتبط</h3>' +
            '<pre data-lang="js"><code>const ch = new BroadcastChannel("auth");\nch.onmessage = (e) => { if (e.data === "logout") location.reload(); };\n\n// تب دیگر:\nch.postMessage("logout");</code></pre>' +
            '<ul>' +
            '<li><strong>BroadcastChannel:</strong> پیام متنی بین تب‌ها، iframeها و Workerهای همان مبدأ. برای «خروج از حساب در همه‌ی تب‌ها» یا همگام‌کردن سبد خرید عالی است.</li>' +
            '<li><strong>WebRTC:</strong> برای تماس صوتی/تصویری و اشتراک صفحه به‌صورت همتا‌به‌همتا (P2P).</li>' +
            '<li><strong>WebTransport:</strong> روی HTTP/3 و UDP؛ جریان‌های چندگانه با تأخیر کم برای بازی و دیتای بلادرنگ حجیم.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>برای مصاحبه</b><p>سؤال «برای اعلان زنده چرا WebSocket نه SSE؟» جواب خوب: اگر فقط سرور→کلاینت است، SSE ساده‌تر است، از پروکسی‌های HTTP عبور می‌کند و reconnect خودکار دارد. اگر کلاینت هم باید پیاپی بفرستد (چت، تایپ)، WebSocket را انتخاب کن.</p></div></div>'
        }
      ],
      quiz: {
        q: 'فید قیمت سهام که فقط سرور داده را به کلاینت می‌فرستد، با کدام ابزار ساده‌ترین پیاده‌سازی را دارد؟',
        opts: ['WebSocket', 'Server-Sent Events', 'BroadcastChannel', 'WebRTC'],
        a: 1,
        why: 'SSE یک‌طرفه است، reconnect خودکار دارد و با یک درخواست HTTP معمولی کار می‌کند؛ برای داده‌ی فقط-سرور-به-کلاینت انتخاب طبیعی است.'
      }
    },
    {
      id: 'observers-apis',
      title: 'Observerها و APIهای ضروری مرورگر',
      mins: '۹',
      lvl: 'mid',
      summary: 'IntersectionObserver، ResizeObserver، MutationObserver و APIهایی مثل Clipboard، File، History و Page Visibility که کارهای رایج را حرفه‌ای می‌کنند.',
      tags: ['intersectionobserver', 'resizeobserver', 'mutationobserver', 'clipboard', 'file api', 'history api'],
      sections: [
        {
          t: 'IntersectionObserver: دیدن و دیده شدن',
          h: '<p>قبلاً برای فهمیدن اینکه عنصری در صفحه دیده شده باید در رویداد <code>scroll</code> از <code>getBoundingClientRect()</code> استفاده می‌شد؛ کاری پرهزینه که مرتب Layout را مجبور می‌کرد. <code>IntersectionObserver</code> این کار را به‌صورت ناهمگام و بهینه انجام می‌دهد.</p>' +
            '<pre data-lang="js"><code>const io = new IntersectionObserver((entries) => {\n  for (const entry of entries) {\n    if (entry.isIntersecting) {\n      loadImage(entry.target.dataset.src);\n      io.unobserve(entry.target); // بعد از کار دیگر لازم نیست\n    }\n  }\n}, { rootMargin: "200px", threshold: 0.1 });\n\ndocument.querySelectorAll("img[data-src]").forEach((img) => io.observe(img));</code></pre>' +
            '<ul>' +
            '<li><strong>تصاویر Lazy:</strong> با <code>loading="lazy"</code> بومی مرورگر هم می‌شود؛ Observer وقتی لازم است منطق بیشتری داشته باشی.</li>' +
            '<li><strong>اسکرول بی‌نهایت:</strong> یک عنصر نگهبان در انتهای لیست را observe کن و وقتی دیده شد صفحه‌ی بعد را بگیر.</li>' +
            '<li><strong>انیمیشن ورود و شمارش آمار:</strong> وقتی بخشی از صفحه دیده شد، انیمیشن را شروع کن.</li>' +
            '<li><strong>threshold:</strong> نسبت دیده‌شدن (۰ تا ۱). برای «دیده‌شدن کامل» ۱ و برای «شروع دیده‌شدن» مقدار کوچک بگذار.</li>' +
            '</ul>'
        },
        {
          t: 'ResizeObserver و MutationObserver',
          h: '<h3>ResizeObserver</h3>' +
            '<p>وقتی اندازه‌ی یک عنصر عوض می‌شود (نه فقط اندازه‌ی پنجره) خبر می‌دهد. برای کامپوننت‌های واکنش‌گرا مثل ویرایشگر، نمودار یا چیدمان‌های Container Query خیلی مفید است.</p>' +
            '<pre data-lang="js"><code>const ro = new ResizeObserver((entries) => {\n  for (const entry of entries) {\n    const { width, height } = entry.contentRect;\n    drawChart(canvas, width, height);\n  }\n});\nro.observe(chartWrapper);</code></pre>' +
            '<h3>MutationObserver</h3>' +
            '<p>تغییرات DOM (افزودن یا حذف گره، تغییر attribute، تغییر متن) را زیر نظر می‌گیرد. برای کار با ویجت‌های شخص ثالث، اسکریپت‌های تحلیلی یا وقتی DOM را کد دیگری دست‌کاری می‌کند کاربرد دارد.</p>' +
            '<pre data-lang="js"><code>const mo = new MutationObserver((mutations) => {\n  for (const m of mutations) {\n    if (m.type === "childList") syncToolbar();\n  }\n});\nmo.observe(document.body, { childList: true, subtree: true });\n// بعد از کار: mo.disconnect()</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>دام</b><p>Observer را همیشه در تابع cleanup (مثلاً unmount در React) <code>disconnect()</code> یا <code>unobserve()</code> کن؛ وگرنه با هر بار mount شدن، observerهای تکراری جمع می‌شوند و حافظه نشت می‌کند.</p></div></div>'
        },
        {
          t: 'APIهایی که بارها به کارت می‌آیند',
          h: '<ul>' +
            '<li><strong>Clipboard:</strong> <code>navigator.clipboard.writeText(text)</code> و <code>readText()</code>؛ فقط در HTTPS و معمولاً بعد از تعامل کاربر.</li>' +
            '<li><strong>File و FileReader:</strong> انتخاب فایل با <code>&lt;input type="file"&gt;</code>، کشیدن و رها کردن، پیش‌نمایش تصویر با <code>URL.createObjectURL()</code> و خواندن محتوا.</li>' +
            '<li><strong>History API:</strong> <code>pushState</code>، <code>replaceState</code> و رویداد <code>popstate</code>. پایه‌ی روترهای SPA و مودال‌هایی که با دکمه‌ی Back بسته می‌شوند.</li>' +
            '<li><strong>Page Visibility:</strong> رویداد <code>visibilitychange</code> برای توقف انیمیشن یا پخش ویدیو وقتی تب پنهان است.</li>' +
            '<li><strong>Online/Offline:</strong> رویدادهای <code>online</code> و <code>offline</code> روی <code>window</code> برای نشان دادن وضعیت اتصال.</li>' +
            '<li><strong>Geolocation و Notification:</strong> نیاز به اجازه‌ی کاربر و HTTPS؛ هیچ‌وقت در بارگذاری اولیه درخواست نکن، در پاسخ به دکمه‌ی کاربر بخواه.</li>' +
            '<li><strong>Drag and Drop:</strong> رویدادهای <code>dragstart</code>، <code>dragover</code>، <code>drop</code>؛ برای مرتب‌سازی لیست‌ها و آپلود فایل.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین عملی</b><p>در کنسول DevTools عبارت <code>document.visibilityState</code> را ببین و تب را عوض کن. یک گوش‌دهنده برای <code>visibilitychange</code> بنویس تا لحظه‌ی پنهان و دیده شدن تب را ثبت کند.</p></div></div>'
        }
      ],
      demo: 'lazy-observer',
      demoNote: 'در کادر اسکرول کن و ببین هر کارت فقط وقتی وارد دید شد بارگذاری می‌شود.',
      quiz: {
        q: 'برای پیاده‌سازی اسکرول بی‌نهایت بدون شنود مداوم رویداد scroll، کدام API مناسب است؟',
        opts: ['MutationObserver', 'IntersectionObserver', 'ResizeObserver', 'History API'],
        a: 1,
        why: 'IntersectionObserver ناهمگام است و به‌جای محاسبه‌ی مکرر موقعیت در هر اسکرول، فقط وقتی وضعیت تقاطع عوض شد خبر می‌دهد.'
      }
    },
    {
      id: 'web-components',
      title: 'Web Components: Custom Elements، Shadow DOM و Slots',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'استاندارد بومی مرورگر برای ساخت کامپوننت‌های قابل‌استفاده در هر فریمورکی: عنصر سفارشی، کپسوله‌سازی استایل و slot.',
      tags: ['web components', 'custom elements', 'shadow dom', 'slot', 'lit', 'design system'],
      sections: [
        {
          t: 'چرا Web Components؟',
          h: '<p>Web Components مجموعه‌ای از استانداردهای مرورگر است که بدون هیچ فریمورکی کامپوننت می‌سازد. سه ستون اصلی دارد:</p>' +
            '<ul>' +
            '<li><strong>Custom Elements:</strong> تعریف یک تگ جدید مثل <code>&lt;user-card&gt;</code> با چرخه‌ی حیات مشخص.</li>' +
            '<li><strong>Shadow DOM:</strong> یک درخت DOM جدا با استایل‌های کپسوله؛ استایل بیرون به داخل و برعکس نشت نمی‌کند.</li>' +
            '<li><strong>Templates و Slots:</strong> <code>&lt;template&gt;</code> برای محتوای آماده و <code>&lt;slot&gt;</code> برای جای‌گذاری محتوای والد داخل کامپوننت.</li>' +
            '</ul>' +
            '<p>کاربرد اصلی‌اش Design Systemهای بین‌فریمورکی است: یک کتابخانه‌ی کامپوننت که هم در React، هم در Vue، هم در صفحه‌ی HTML ساده کار می‌کند.</p>'
        },
        {
          t: 'ساخت یک کامپوننت واقعی',
          h: '<pre data-lang="js"><code>class UserCard extends HTMLElement {\n  static observedAttributes = ["name", "role"];\n\n  constructor() {\n    super();\n    this.attachShadow({ mode: "open" });\n    this.shadowRoot.innerHTML = `\n      &lt;style&gt;\n        :host { display: block; border: 1px solid #ddd; padding: 12px; }\n        .name { font-weight: 700; }\n      &lt;/style&gt;\n      &lt;div class="name"&gt;&lt;/div&gt;\n      &lt;div class="role"&gt;&lt;slot name="role"&gt;&lt;/slot&gt;&lt;/div&gt;\n    `;\n  }\n\n  connectedCallback() {\n    this.render();\n  }\n\n  attributeChangedCallback() {\n    this.render();\n  }\n\n  render() {\n    this.shadowRoot.querySelector(".name").textContent = this.getAttribute("name") ?? "";\n  }\n}\n\ncustomElements.define("user-card", UserCard);</code></pre>' +
            '<pre data-lang="html"><code>&lt;user-card name="سارا"&gt;\n  &lt;span slot="role"&gt;مهندس فرانت‌اند&lt;/span&gt;\n&lt;/user-card&gt;</code></pre>' +
            '<ul>' +
            '<li><strong>constructor:</strong> فقط ساخت DOM اولیه؛ به attributeها دست نزن (در اسناد متصل‌نشده در دسترس نیستند).</li>' +
            '<li><strong>connectedCallback:</strong> وقتی عنصر به صفحه اضافه شد؛ جای مناسب برای شروع کار.</li>' +
            '<li><strong>disconnectedCallback:</strong> برای پاک‌سازی Event Listener، تایمر و Observer.</li>' +
            '<li><strong>attributeChangedCallback:</strong> فقط برای attributeهایی که در <code>observedAttributes</code> آمده‌اند اجرا می‌شود.</li>' +
            '<li><strong>Custom Events:</strong> برای ارتباط با بیرون از <code>new CustomEvent("select", { detail, bubbles: true, composed: true })</code> استفاده کن؛ <code>composed</code> لازم است تا رویداد از مرز Shadow DOM عبور کند.</li>' +
            '</ul>'
        },
        {
          t: 'Shadow DOM، استایل‌ها و محدودیت‌ها',
          h: '<ul>' +
            '<li><strong>نفوذ به استایل:</strong> استایل‌های بیرون وارد Shadow نمی‌شوند، اما <strong>CSS Custom Properties</strong> (مثل <code>--color-primary</code>) و ارث‌بری فونت‌ها رد می‌شوند؛ همین راه اصلی تم‌دهی است.</li>' +
            '<li><strong>:host و ::part:</strong> <code>:host</code> خود میزبان را استایل می‌دهد و با <code>part="title"</code> روی عنصر داخلی و انتخابگر <code>::part(title)</code> از بیرون می‌توانی بخش‌های خاص را استایل بدهی.</li>' +
            '<li><strong>Declarative Shadow DOM:</strong> با <code>&lt;template shadowrootmode="open"&gt;</code> می‌توان Shadow DOM را از سرور رندر کرد؛ لازمه‌ی SSR برای Web Components.</li>' +
            '<li><strong>فرم‌ها:</strong> عناصر سفارشی داخل <code>&lt;form&gt;</code> مقدار ارسال نمی‌کنند مگر با <code>ElementInternals</code> و <code>formAssociated = true</code>.</li>' +
            '<li><strong>مقایسه با React:</strong> React کنترل رندر را در دست دارد و به‌روزرسانی‌های DOM را خودش می‌سازد؛ برای همین تعامل دو طرف باید با احتیاط باشد. از React 19 پشتیبانی از Web Components بهتر شده است.</li>' +
            '</ul>' +
            '<p>برای کار جدی، کتابخانه‌ی <strong>Lit</strong> (از تیم Google Chrome) نوشتن کامپوننت را با template literalهای کارآمد و واکنش‌گرایی سبک بسیار راحت‌تر می‌کند؛ <strong>Stencil</strong> گزینه‌ی دیگر است.</p>' +
            '<div class="callout info"><span class="ci">🔎</span><div><b>کجا انتخابش کنیم؟</b><p>وقتی یک کتابخانه‌ی کامپوننت باید در چند فریمورک یا چند محصول مستقل استفاده شود، یا وقتی می‌خواهی یک ویجت (مثل پلیر یا چت) را در سایت‌های مشتریان جا بیندازی. برای اپلیکیشن معمولی React، همان کامپوننت‌های React کافی‌اند.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام گزینه باعث می‌شود یک Custom Event از مرز Shadow DOM عبور کند و به عنصر والد برسد؟',
        opts: ['bubbles: false', 'composed: true', 'mode: "closed"', 'slot="event"'],
        a: 1,
        why: 'گزینه‌ی composed: true به رویداد اجازه می‌دهد از Shadow Root بیرون برود؛ bubbles هم برای بالا رفتن در درخت لازم است.'
      }
    }
  ]
});
