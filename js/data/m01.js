(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'web',
  num: '۰۱',
  title: 'مبانی وب و مرورگر',
  desc: 'وب چطور کار می‌کند، مرورگر یک صفحه را چطور می‌سازد، HTTP چیست و چطور مثل یک مهندس دیباگ کنیم.',
  lessons: [
    {
      id: 'how-web-works',
      title: 'وب چطور کار می‌کند؟',
      mins: '۸',
      lvl: 'junior',
      summary: 'وقتی یک آدرس را در مرورگر می‌زنی دقیقاً چه اتفاقی می‌افتد؟ از DNS و اتصال امن تا درخواست HTTP و رسیدن پاسخ.',
      tags: ['http', 'dns', 'tcp', 'tls', 'client server'],
      sections: [
        {
          t: 'وب در یک نگاه',
          h: '<p>وب بر پایه‌ی یک مدل ساده ساخته شده: <strong>کلاینت</strong> (مرورگر تو) از <strong>سرور</strong> درخواست می‌کند و سرور پاسخ می‌دهد. به این مدل «درخواست و پاسخ» می‌گویند.</p>' +
            '<p>مرورگر سه کار اصلی انجام می‌دهد: درخواست را می‌فرستد، پاسخ را می‌گیرد و آن را به صفحه‌ی قابل دیدن تبدیل می‌کند. هر چیزی که به‌عنوان فرانت‌اند می‌نویسی (HTML، CSS، JavaScript) در همین مرحله‌ی آخر اجرا می‌شود.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>نکته کلیدی</b><p>هر بار که صفحه‌ای باز می‌شود، ممکن است ده‌ها یا صدها درخواست جداگانه ارسال شود: فایل HTML، استایل‌ها، اسکریپت‌ها، تصاویر، فونت‌ها و درخواست‌های API.</p></div></div>'
        },
        {
          t: 'از آدرس تا پاسخ؛ قدم‌به‌قدم',
          h: '<ol>' +
            '<li><strong>تجزیه آدرس (URL):</strong> مرورگر پروتکل (<code>https</code>)، دامنه (<code>example.com</code>)، پورت و مسیر را جدا می‌کند.</li>' +
            '<li><strong>DNS:</strong> دامنه به یک آدرس IP تبدیل می‌شود. اگر در کش مرورگر یا سیستم‌عامل باشد، سریع‌تر انجام می‌شود.</li>' +
            '<li><strong>اتصال TCP:</strong> مرورگر با سرور یک اتصال قابل‌اعتماد برقرار می‌کند (سه‌طرفه: SYN، SYN-ACK، ACK).</li>' +
            '<li><strong>دست‌دادن TLS:</strong> در HTTPS، طرفین کلیدهای رمزنگاری را رد و بدل می‌کنند تا داده‌ها رمز شوند.</li>' +
            '<li><strong>درخواست HTTP:</strong> مرورگر یک پیام مثل <code>GET /index.html HTTP/2</code> با هدرها می‌فرستد.</li>' +
            '<li><strong>پردازش در سرور:</strong> سرور (مثلاً با Node.js، Python یا PHP) درخواست را می‌خواند، شاید دیتابیس را صدا بزند و پاسخ را می‌سازد.</li>' +
            '<li><strong>پاسخ:</strong> سرور کد وضعیت (<code>200 OK</code>)، هدرها و بدنه را برمی‌گرداند. مرورگر سپس صفحه را رندر می‌کند.</li>' +
            '</ol>' +
            '<div class="table-wrap"><table><thead><tr><th>بخش URL</th><th>مثال</th><th>معنی</th></tr></thead><tbody>' +
            '<tr><td>پروتکل</td><td><code>https://</code></td><td>نحوه ارتباط (امن)</td></tr>' +
            '<tr><td>دامنه</td><td><code>shop.example.com</code></td><td>نام سرور</td></tr>' +
            '<tr><td>پورت</td><td><code>:443</code></td><td>پورت پیش‌فرض HTTPS (پنهان است)</td></tr>' +
            '<tr><td>مسیر</td><td><code>/products/12</code></td><td>منبع مورد نظر روی سرور</td></tr>' +
            '<tr><td>پارامترها</td><td><code>?sort=price</code></td><td>داده‌های اضافه برای درخواست</td></tr>' +
            '<tr><td>هش</td><td><code>#reviews</code></td><td>فقط در مرورگر استفاده می‌شود و به سرور نمی‌رود</td></tr>' +
            '</tbody></table></div>'
        },
        {
          t: 'نکته‌های حرفه‌ای',
          h: '<ul>' +
            '<li><strong>پورت‌ها را بشناس:</strong> ۸۰ برای HTTP، ۴۴۳ برای HTTPS، ۳۰۰۰ برای سرور توسعه‌ی محلی. <code>localhost:3000</code> یعنی سروری روی همان کامپیوتر خودت.</li>' +
            '<li><strong>DNS کش می‌شود:</strong> در مرورگر، سیستم‌عامل و حتی روتر. برای همین تغییر دامنه ممکن است چند ساعت طول بکشد تا همه‌جا دیده شود (TTL).</li>' +
            '<li><strong>HTTPS فقط امنیت نیست:</strong> برخی قابلیت‌های مدرن مرورگر مثل Geolocation، Service Worker و Clipboard فقط روی HTTPS (یا localhost) فعال‌اند.</li>' +
            '<li><strong>مرورگر در چند مرحله درخواست می‌زند:</strong> اول HTML را می‌گیرد؛ همین که تگ <code>&lt;link&gt;</code> یا <code>&lt;script&gt;</code> را ببیند، درخواست فایل‌های بعدی را شروع می‌کند.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین عملی</b><p>DevTools را باز کن (F12) ← تب Network ← صفحه را Refresh کن. برای یک درخواست، از ستون Timing ببین چقدر زمان صرف DNS، اتصال، انتظار سرور (TTFB) و دانلود شده است.</p></div></div>'
        }
      ],
      demo: 'http-flow',
      demoNote: 'دکمه را بزن و مسیر کامل یک درخواست را در هفت مرحله ببین.',
      quiz: {
        q: 'کدام مرحله، دامنه را به آدرس IP تبدیل می‌کند؟',
        opts: ['TLS Handshake', 'DNS', 'پردازش سرور', 'رندر مرورگر'],
        a: 1,
        why: 'DNS مثل دفترچه تلفن وب است و نام دامنه را به IP تبدیل می‌کند. بعد از آن نوبت اتصال TCP و TLS است.'
      }
    },
    {
      id: 'render-pipeline',
      title: 'از HTML تا پیکسل: خط لوله رندر',
      mins: '۹',
      lvl: 'junior',
      summary: 'مرورگر چطور متن را به صفحه‌ی قابل دیدن تبدیل می‌کند؟ DOM، CSSOM، Render Tree، Layout، Paint و Composite.',
      tags: ['dom', 'cssom', 'layout', 'paint', 'composite', 'critical rendering path'],
      sections: [
        {
          t: 'خط لوله رندر چیست؟',
          h: '<p>مرورگر HTML و CSS را می‌گیرد و در چند مرحله آن‌ها را به پیکسل‌های روی نمایشگر تبدیل می‌کند. به این مسیر <strong>Critical Rendering Path</strong> می‌گویند.</p>' +
            '<ol>' +
            '<li><strong>DOM:</strong> HTML پارس می‌شود و یک درخت از عناصر ساخته می‌شود.</li>' +
            '<li><strong>CSSOM:</strong> قوانین CSS به درختی از استایل‌ها تبدیل می‌شوند.</li>' +
            '<li><strong>Render Tree:</strong> DOM و CSSOM ترکیب می‌شوند؛ فقط عناصری که قرار است دیده شوند.</li>' +
            '<li><strong>Layout:</strong> جای دقیق و اندازه‌ی هر جعبه محاسبه می‌شود.</li>' +
            '<li><strong>Paint:</strong> پیکسل‌ها رنگ می‌شوند و روی لایه‌ها کشیده می‌شوند.</li>' +
            '<li><strong>Composite:</strong> لایه‌ها روی GPU کنار هم قرار می‌گیرند و فریم نهایی نمایش داده می‌شود.</li>' +
            '</ol>' +
            '<div class="callout info"><span class="ci">🔎</span><div><b>چرا مهم است؟</b><p>هر تغییری که در DOM یا استایل بدهی، بخشی از این خط لوله دوباره اجرا می‌شود. اگر بدانی کدام مرحله تکرار می‌شود، می‌توانی انیمیشن‌ها و تعامل‌ها را بسیار سریع‌تر کنی.</p></div></div>'
        },
        {
          t: 'سه اتفاق مهم در مسیر',
          h: '<h3>۱) CSS رندر را بلاک می‌کند</h3>' +
            '<p>مرورگر تا وقتی CSSOM آماده نشود، صفحه را رندر نمی‌کند؛ چون نمی‌داند عناصر را چطور نشان دهد. برای همین فایل‌های CSS بزرگ در ابتدای صفحه، اولین نمایش را عقب می‌اندازند.</p>' +
            '<h3>۲) JavaScript پارس HTML را متوقف می‌کند</h3>' +
            '<p>وقتی مرورگر به <code>&lt;script&gt;</code> معمولی می‌رسد، تا اجرای آن صبر می‌کند. با <code>defer</code> اسکریپت بعد از پارس HTML اجرا می‌شود و با <code>async</code> به‌محض آماده شدن. برای اسکریپت‌های غیرضروری از هر دو استفاده کن.</p>' +
            '<pre data-lang="html"><code>&lt;script src="app.js" defer&gt;&lt;/script&gt;\n&lt;link rel="preload" href="font.woff2" as="font"&gt;</code></pre>' +
            '<h3>۳) Reflow و Repaint</h3>' +
            '<p><strong>Reflow (Layout)</strong> وقتی رخ می‌دهد که اندازه یا جای عناصر عوض شود (width، font-size، افزودن عنصر به DOM). <strong>Repaint</strong> وقتی رنگ یا ظاهر عوض شود (color، background). تغییر <code>transform</code> و <code>opacity</code> فقط مرحله‌ی Composite را تکرار می‌کند و ارزان‌ترین است.</p>' +
            '<pre data-lang="css"><code>/* گران: Layout را دوباره اجرا می‌کند */\n.box { transition: width .3s; }\n\n/* ارزان: فقط Composite */\n.box { transition: transform .3s, opacity .3s; }</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>دام رایج</b><p>داخل حلقه به‌صورت پشت‌سرهم از <code>offsetHeight</code> یا <code>getBoundingClientRect()</code> بخوانی و بعد استایل بنویسی، مرورگر مجبور می‌شود مکرر Layout را دوباره حساب کند. به این «Layout Thrashing» می‌گویند؛ خواندن‌ها را یک‌جا و نوشتن‌ها را جدا انجام بده.</p></div></div>'
        },
        {
          t: 'جمع‌بندی',
          h: '<ul>' +
            '<li>DOM از HTML، CSSOM از CSS ساخته می‌شود و Render Tree از ترکیب آن‌ها.</li>' +
            '<li>Layout یعنی جای جعبه‌ها، Paint یعنی رنگ‌آمیزی، Composite یعنی چیدن لایه‌ها.</li>' +
            '<li>برای انیمیشن روان از <code>transform</code> و <code>opacity</code> استفاده کن.</li>' +
            '<li>در DevTools ← Performance می‌توانی ضبط کنی و ببینی هر فریم چقدر هزینه‌ی Layout و Paint دارد.</li>' +
            '</ul>'
        }
      ],
      demo: 'render-pipeline',
      demoNote: 'خط لوله‌ی رندر را مرحله‌به‌مرحله جلو ببر.',
      quiz: {
        q: 'کدام تغییر معمولاً فقط مرحله Composite را اجرا می‌کند؟',
        opts: ['تغییر width', 'تغییر font-size', 'تغییر transform', 'افزودن یک div'],
        a: 2,
        why: 'transform و opacity روی لایه‌ی خودشان در GPU اعمال می‌شوند و نیازی به Layout و Paint دوباره ندارند.'
      }
    },
    {
      id: 'http-in-depth',
      title: 'HTTP و HTTPS در عمق',
      mins: '۱۰',
      lvl: 'junior',
      summary: 'متدها، کدهای وضعیت، هدرهای مهم، کوکی‌ها، CORS و تفاوت HTTP/1.1، HTTP/2 و HTTP/3.',
      tags: ['http', 'https', 'headers', 'status codes', 'cors', 'cookies', 'http2'],
      sections: [
        {
          t: 'پیام HTTP: درخواست و پاسخ',
          h: '<p>هر پیام HTTP سه بخش دارد: خط شروع، هدرها و بدنه (اختیاری).</p>' +
            '<pre data-lang="http"><code>GET /api/products?page=2 HTTP/2\nHost: shop.example.com\nAccept: application/json\nAuthorization: Bearer eyJhbGciOi...\n\n</code></pre>' +
            '<pre data-lang="http"><code>HTTP/2 200\nContent-Type: application/json; charset=utf-8\nCache-Control: max-age=60\n\n{ "items": [...], "total": 42 }</code></pre>' +
            '<h3>متدهای اصلی</h3>' +
            '<div class="table-wrap"><table><thead><tr><th>متد</th><th>کاربرد</th><th>بدنه دارد؟</th></tr></thead><tbody>' +
            '<tr><td><code>GET</code></td><td>خواندن داده</td><td>خیر</td></tr>' +
            '<tr><td><code>POST</code></td><td>ساخت منبع جدید یا عملیات</td><td>بله</td></tr>' +
            '<tr><td><code>PUT</code></td><td>جایگزینی کامل منبع</td><td>بله</td></tr>' +
            '<tr><td><code>PATCH</code></td><td>تغییر بخشی از منبع</td><td>بله</td></tr>' +
            '<tr><td><code>DELETE</code></td><td>حذف منبع</td><td>معمولاً خیر</td></tr>' +
            '</tbody></table></div>' +
            '<p><strong>GET باید امن و idempotent باشد:</strong> یعنی فراخوانی مکرر آن نباید داده را تغییر دهد. برای بدنه‌ی GET و DELETE معنای تعریف‌شده‌ای در پروتکل نیست؛ بعضی سرورها آن را نادیده می‌گیرند، پس روی بدنه‌ی این دو متد حساب نکن.</p>'
        },
        {
          t: 'کدهای وضعیت و هدرهای مهم',
          h: '<ul>' +
            '<li><strong>2xx موفق:</strong> 200 OK، 201 Created، 204 No Content.</li>' +
            '<li><strong>3xx تغییر مسیر:</strong> 301 (دائمی)، 302 (موقت)، 304 (استفاده از کش).</li>' +
            '<li><strong>4xx خطای کلاینت:</strong> 400 درخواست بد، 401 نیاز به احراز هویت، 403 دسترسی ممنوع، 404 پیدا نشد، 429 درخواست بیش از حد.</li>' +
            '<li><strong>5xx خطای سرور:</strong> 500 خطای داخلی، 502 Bad Gateway، 503 سرویس در دسترس نیست.</li>' +
            '</ul>' +
            '<h3>هدرهایی که باید بشناسی</h3>' +
            '<ul>' +
            '<li><code>Content-Type</code>: نوع داده (JSON، HTML، فرم).</li>' +
            '<li><code>Authorization</code>: توکن احراز هویت.</li>' +
            '<li><code>Cache-Control</code>: قوانین کش (مثلاً <code>max-age=3600</code> یا <code>no-store</code>).</li>' +
            '<li><code>Set-Cookie</code> و <code>Cookie</code>: نگه‌داری وضعیت بین درخواست‌ها.</li>' +
            '<li><code>ETag</code> و <code>If-None-Match</code>: اعتبارسنجی نسخه‌ی کش‌شده.</li>' +
            '<li><code>Access-Control-Allow-Origin</code>: مربوط به CORS.</li>' +
            '</ul>' +
            '<h3>CORS در یک پاراگراف</h3>' +
            '<p>مرورگر اجازه نمی‌دهد صفحه‌ای در دامنه‌ی A داده را از دامنه‌ی B بخواند، مگر سرور B با هدر <code>Access-Control-Allow-Origin</code> اجازه بدهد. در درخواست‌های غیرساده (مثل متد PUT یا هدر سفارشی) مرورگر اول یک درخواست <code>OPTIONS</code> (Preflight) می‌فرستد. خطای CORS خطای سرور نیست؛ سرور جواب داده، ولی مرورگر جواب را به کد تو نمی‌دهد.</p>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>اشتباه رایج</b><p>CORS را در فرانت‌اند «حل» نمی‌کنی. هدرها باید از سمت سرور ارسال شوند (یا در محیط توسعه از پراکسی استفاده کنی).</p></div></div>'
        },
        {
          t: 'استریم‌ها، کوکی‌ها و نسل‌های HTTP',
          h: '<h3>کوکی‌ها</h3>' +
            '<p>کوکی داده‌ی کوچکی است که مرورگر ذخیره می‌کند و در هر درخواست به همان دامنه می‌فرستد. برای نشست (session) به‌جای <code>localStorage</code>، کوکی با پرچم‌های امن بهتر است:</p>' +
            '<pre data-lang="http"><code>Set-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax; Path=/</code></pre>' +
            '<p><code>HttpOnly</code> جلوی خواندن کوکی از JavaScript را می‌گیرد (ضد XSS) و <code>Secure</code> یعنی فقط روی HTTPS فرستاده شود.</p>' +
            '<h3>HTTP/1.1، HTTP/2 و HTTP/3</h3>' +
            '<div class="table-wrap"><table><thead><tr><th>نسخه</th><th>ویژگی کلیدی</th></tr></thead><tbody>' +
            '<tr><td>HTTP/1.1</td><td>روی هر اتصال درخواست‌ها عملاً ترتیبی‌اند؛ مرورگر چند اتصال موازی باز می‌کند ولی صف شدن (head-of-line blocking) همچنان مشکل است</td></tr>' +
            '<tr><td>HTTP/2</td><td>چندین درخواست هم‌زمان روی یک اتصال TCP (multiplexing) و هدرهای فشرده؛ server push عملاً کنار گذاشته شده و جای آن را 103 Early Hints و preload گرفته‌اند</td></tr>' +
            '<tr><td>HTTP/3</td><td>روی QUIC/UDP؛ اتصال سریع‌تر و حذف head-of-line blocking در سطح انتقال</td></tr>' +
            '</tbody></table></div>' +
            '<h3>ایمنی (HTTPS)</h3>' +
            '<p>HTTPS سه چیز می‌دهد: <strong>رمزنگاری</strong> (کسی داده را نمی‌خواند)، <strong>یکپارچگی</strong> (داده دست‌کاری نمی‌شود) و <strong>احراز هویت</strong> (گواهی سرور تأیید می‌کند تو به سرور درست وصل شده‌ای).</p>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>برای مصاحبه</b><p>سؤال پرتکرار: «از GET و POST چه زمانی استفاده می‌کنی؟» جواب خوب: GET برای خواندن بدون عوارض جانبی؛ POST برای ساخت یا عملیاتی که در URL جا نمی‌شود، داده حساس یا حجم زیاد دارد، یا نباید کش شود.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کد وضعیت 401 و 403 چه تفاوتی دارند؟',
        opts: ['۴۰۱ یعنی پیدا نشد، ۴۰۳ یعنی خطای سرور', '۴۰۱ یعنی احراز هویت لازم است یا ناموفق بوده، ۴۰۳ یعنی سرور درخواست را فهمیده ولی اجازه نمی‌دهد', 'هر دو یکی هستند', '۴۰۱ فقط برای POST است'],
        a: 1,
        why: '۴۰۱ یعنی احراز هویت لازم است یا ناموفق بوده؛ ۴۰۳ یعنی سرور درخواست را فهمیده ولی اجازه نمی‌دهد (حتی ممکن است برای کاربر ناشناس هم برگردد). ۴۰۴ هم یعنی منبع وجود ندارد.'
      }
    },
    {
      id: 'devtools',
      title: 'DevTools: آزمایشگاه هر مهندس فرانت‌اند',
      mins: '۹',
      lvl: 'junior',
      summary: 'با تب‌های Elements، Console، Network، Sources، Application، Performance و Lighthouse حرفه‌ای دیباگ کن.',
      tags: ['devtools', 'debugging', 'network', 'console', 'lighthouse'],
      sections: [
        {
          t: 'تب‌هایی که باید بلدباشی',
          h: '<p>DevTools فقط برای دیدن خطاها نیست؛ مهم‌ترین ابزار یادگیری و دیباگ توست. با F12 (یا Cmd+Option+I) بازش کن.</p>' +
            '<ul>' +
            '<li><strong>Elements:</strong> ساختار DOM و استایل‌های اعمال‌شده. با تغییر زنده‌ی کلاس‌ها و استایل‌ها ببین کدام قانون برنده می‌شود.</li>' +
            '<li><strong>Console:</strong> خروجی‌ها و خطاها. <code>console.table</code>، <code>console.group</code> و <code>console.time</code> کار را سریع‌تر می‌کنند.</li>' +
            '<li><strong>Network:</strong> همه‌ی درخواست‌ها: URL، متد، کد وضعیت، هدرها، پاسخ، زمان‌بندی و حجم.</li>' +
            '<li><strong>Sources:</strong> کد منبع، گذاشتن Breakpoint و اجرای خط‌به‌خط (Step over/into/out).</li>' +
            '<li><strong>Application:</strong> localStorage، sessionStorage، کوکی‌ها، Service Worker و کش‌ها.</li>' +
            '<li><strong>Performance:</strong> ضبط فعالیت صفحه و دیدن فریم‌ها، Layout، Paint و Long Tasks.</li>' +
            '<li><strong>Lighthouse:</strong> گزارش خودکار عملکرد، دسترس‌پذیری، سئو و بهترین شیوه‌ها.</li>' +
            '</ul>' +
            '<div class="callout"><span class="ci">🧠</span><div><b>عادت خوب</b><p>وقتی چیزی درست کار نمی‌کند، اول Network و بعد Console را نگاه کن. بیشتر باگ‌های فرانت‌اند یا یک درخواست ناموفق‌اند یا یک خطای اجرایی.</p></div></div>'
        },
        {
          t: 'دیباگ با Breakpoint',
          h: '<p>گذاشتن <code>console.log</code> سریع است، اما Breakpoint دقیق‌تر است. در تب Sources روی شماره‌ی خط کلیک کن یا در کد <code>debugger;</code> بنویس.</p>' +
            '<pre data-lang="js"><code>function applyDiscount(cart, user) {\n  debugger; // اجرای کد اینجا متوقف می‌شود\n  if (!user.isMember) return cart;\n  return { ...cart, total: cart.total * 0.9 };\n}</code></pre>' +
            '<h3>وقتی کد متوقف شد چه کار کنی؟</h3>' +
            '<ul>' +
            '<li>در پنل Scope مقدار متغیرها را ببین.</li>' +
            '<li>با Watch عبارت‌های خاص را زیر نظر بگیر.</li>' +
            '<li>در Console همان لحظه می‌توانی متغیرها را تغییر بدهی و ادامه بدهی.</li>' +
            '<li>در تب Network روی درخواست کلیک کن ← «Copy as fetch» تا همان درخواست را در کد بازتولید کنی.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>ترفندهای Console</b><p><code>$0</code> عنصر انتخاب‌شده در Elements است، <code>$$(\'a\')</code> همه‌ی لینک‌ها را برمی‌گرداند، <code>copy(obj)</code> به کلیپ‌بورد کپی می‌کند و <code>console.time/timeEnd</code> سرعت یک بخش کد را می‌سنجد.</p></div></div>'
        },
        {
          t: 'خواندن Network مثل یک مهندس',
          h: '<p>ستون‌های مهم: <strong>Name</strong>، <strong>Status</strong>، <strong>Type</strong>، <strong>Size</strong> و <strong>Time</strong>. از فیلترها استفاده کن (مثلاً <code>Fetch/XHR</code> برای درخواست‌های API) و گزینه‌ی «Preserve log» را روشن کن تا با جابه‌جایی صفحه تاریخچه پاک نشود.</p>' +
            '<ul>' +
            '<li>روی درخواست کلیک کن و در تب Timing ببین زمان کجا خرج شده: DNS، اتصال، انتظار سرور یا دانلود.</li>' +
            '<li>در تب Payload داده‌ی ارسالی و در تب Response داده‌ی برگشتی را ببین.</li>' +
            '<li>سرعت شبکه را با Throttling (مثلاً Fast 3G) شبیه‌سازی کن تا رفتار کاربران واقعی را ببینی.</li>' +
            '<li>برای کند کردن درخواست‌ها و انداختن خطای مصنوعی، از «Network request blocking» استفاده کن.</li>' +
            '</ul>' +
            '<div class="callout info"><span class="ci">🔎</span><div><b>نشانه‌های یک صفحه‌ی ناسالم</b><p>تعداد زیاد درخواست، فایل‌های سنگین بدون فشرده‌سازی، پاسخ‌های ۴xx/۵xx پشت‌سرهم، درخواست‌های تکراری به یک API و منبعی که HTTP/1.1 به‌جای HTTP/2 سرو می‌شود.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای دیدن اینکه چرا یک درخواست API شکست خورده، اول کدام تب را باز می‌کنی؟',
        opts: ['Performance', 'Application', 'Network', 'Lighthouse'],
        a: 2,
        why: 'تب Network کد وضعیت، هدرها، بدنه‌ی درخواست و پاسخ را نشان می‌دهد و سریع‌ترین راه تشخیص خطای درخواست است.'
      }
    },
    {
      id: 'caching-cdn',
      title: 'کش، CDN و سفر مدرن درخواست',
      mins: '۹',
      lvl: 'junior',
      summary: 'چرا سایت‌های سریع تقریباً هیچ‌وقت به سرور اصلی نمی‌رسند؟ کش مرورگر، CDN، کش سرور و Reverse Proxy.',
      tags: ['cache', 'cdn', 'cache-control', 'etag', 'performance', 'redis'],
      sections: [
        {
          t: 'کش چیست و چرا همه‌جا هست؟',
          h: '<p>کش یعنی «نگه‌داشتن جواب آماده در جایی نزدیک‌تر». هر لایه‌ای که جواب را نگه دارد، از تکرار کار گران جلوگیری می‌کند. در وب چند لایه‌ی کش داریم:</p>' +
            '<ul>' +
            '<li><strong>کش مرورگر:</strong> نزدیک‌ترین لایه به کاربر (تقریباً صفر میلی‌ثانیه).</li>' +
            '<li><strong>CDN:</strong> شبکه‌ای از سرورها در شهرها و کشورهای مختلف که نسخه‌ی فایل‌ها و پاسخ‌ها را نزدیک کاربر نگه می‌دارد.</li>' +
            '<li><strong>کش سرور (Reverse Proxy / Redis):</strong> پاسخ‌های پرتکرار API یا خروجی رندر را در حافظه نگه می‌دارد.</li>' +
            '<li><strong>کش دیتابیس:</strong> نتیجه‌ی کوئری‌های سنگین در حافظه.</li>' +
            '</ul>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قانون طلایی</b><p>هر لایه‌ای که کش داشته باشد، درخواست را همان‌جا قطع می‌کند. برای همین روشن کردن CDN می‌تواند زمان پاسخ را از ۲۰۰ میلی‌ثانیه به ۳۰ میلی‌ثانیه برساند؛ بدون تغییر یک خط کد.</p></div></div>'
        },
        {
          t: 'کنترل کش با هدرها',
          h: '<p>سرور با هدر <code>Cache-Control</code> به مرورگر و CDN می‌گوید چطور رفتار کنند:</p>' +
            '<div class="table-wrap"><table><thead><tr><th>مقدار</th><th>معنی</th></tr></thead><tbody>' +
            '<tr><td><code>public, max-age=31536000, immutable</code></td><td>کش طولانی برای فایل‌های نسخه‌دار (مثل app.3f9a.js)</td></tr>' +
            '<tr><td><code>no-cache</code></td><td>می‌تواند کش شود ولی قبل از استفاده باید با سرور بررسی شود</td></tr>' +
            '<tr><td><code>no-store</code></td><td>هیچ‌جا ذخیره نشود (داده‌های حساس)</td></tr>' +
            '<tr><td><code>private</code></td><td>فقط در مرورگر کاربر کش شود، نه CDN</td></tr>' +
            '<tr><td><code>s-maxage=60</code></td><td>مدت کش مشترک (CDN) جدا از max-age</td></tr>' +
            '</tbody></table></div>' +
            '<h3>اعتبارسنجی با ETag</h3>' +
            '<p>وقتی کش منقضی شده اما می‌خواهی داده‌ی کامل دانلود نشود، مرورگر با <code>If-None-Match</code> نسخه‌ی قبلی را معرفی می‌کند. اگر تغییری نکرده باشد، سرور <code>304 Not Modified</code> برمی‌گرداند؛ یعنی هیچ بدنه‌ای رد و بدل نمی‌شود.</p>' +
            '<pre data-lang="http"><code>ETag: "v42-abc"            ← پاسخ اول\nIf-None-Match: "v42-abc"   ← درخواست بعدی\n304 Not Modified           ← پاسخ دوم (بدون بدنه)</code></pre>' +
            '<h3>الگوی حرفه‌ای فایل‌های استاتیک</h3>' +
            '<p>نام فایل را به محتوایش گره بزن (مثلاً <code>app.9f2c1a.js</code>) و آن را برای همیشه immutable کش کن. با هر تغییر، نام جدید تولید می‌شود و مرورگر خودش نسخه‌ی تازه را می‌گیرد. برای فایل HTML همیشه <code>no-cache</code> بگذار تا کاربر جدیدترین نسخه‌ی برنامه را بگیرد.</p>'
        },
        {
          t: 'CDN و لبه‌ی شبکه (Edge)',
          h: '<p>CDN فقط برای فایل‌های استاتیک نیست. امروزه توابع Edge هم اجرا می‌شوند و می‌توان منطق‌هایی مثل ریدایرکت، احراز هویت، A/B تست و شخصی‌سازی را نزدیک کاربر اجرا کرد.</p>' +
            '<ul>' +
            '<li><strong>Origin Shield:</strong> یک لایه‌ی میانی تا هر CDN برای هر چیزی به سرور اصلی نزند.</li>' +
            '<li><strong>Cache Key:</strong> بر اساس چه چیزی کش جداگانه ساخته شود؛ معمولاً URL + چند هدر یا کوکی خاص. اگر همه‌چیز وارد Cache Key شود، نرخ برخورد (Hit Ratio) پایین می‌آید.</li>' +
            '<li><strong>Purge / Invalidation:</strong> پاک کردن نسخه‌ی قدیمی از CDN وقتی محتوا عوض شد.</li>' +
            '<li><strong>Stale-While-Revalidate:</strong> نسخه‌ی قدیمی را فوری بده و در پس‌زمینه نسخه‌ی تازه را بگیر.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>در بریف‌های معماری</b><p>قبل از انتخاب هر کش، از خودت بپرس: «این داده چند وقت یک‌بار عوض می‌شود؟ اگر کاربر نسخه‌ی ۵ دقیقه‌ای قدیم را ببیند مشکلی پیش می‌آید؟» جواب همین سؤال، مدت کش را مشخص می‌کند.</p></div></div>'
        }
      ],
      demo: 'cache-levels',
      demoNote: 'کلیدهای کش را روشن و خاموش کن و با دکمه‌ی ارسال، زمان پاسخ را مقایسه کن.',
      quiz: {
        q: 'برای فایل app.9f2c1a.js که با هر انتشار نامش عوض می‌شود، بهترین هدر چیست؟',
        opts: ['no-store', 'public, max-age=31536000, immutable', 'no-cache', 'private, max-age=0'],
        a: 1,
        why: 'چون نام فایل به محتوا گره خورده، می‌توان آن را برای همیشه کش کرد؛ تغییر بعدی نام جدید می‌گیرد و مشکلی پیش نمی‌آید.'
      }
    }
  ]
});
