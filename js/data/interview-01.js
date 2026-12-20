/* بانک سؤال‌های مصاحبه — دسته‌های ۰۱ و ۰۲: وب/HTTP و HTML/دسترس‌پذیری */
(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'http',
  icon: '🌐',
  title: 'وب، HTTP و مرورگر',
  mod: 'فصل ۰۱',
  desc: 'از «وقتی آدرس را می‌زنی چه می‌شود؟» تا متدها، کدهای وضعیت، کش، CORS، کوکی و نسخه‌های HTTP.',
  items: [
    {
      id: 'http-1',
      q: 'از لحظه‌ای که یک آدرس را در مرورگر می‌زنی تا دیدن صفحه چه اتفاقی می‌افتد؟',
      lvl: 'junior',
      tags: ['http', 'dns', 'tcp', 'tls'],
      a: '<ol><li><strong>تجزیه URL</strong> به پروتکل، دامنه، پورت، مسیر و پارامترها.</li><li><strong>DNS</strong> نام دامنه را به IP تبدیل می‌کند (با کش مرورگر، سیستم‌عامل و DNS).</li><li><strong>اتصال TCP</strong> با سه‌مرحله‌ای SYN / SYN-ACK / ACK برقرار می‌شود.</li><li><strong>دست‌دادن TLS</strong> در HTTPS برای توافق کلید و رمزنگاری.</li><li><strong>درخواست HTTP</strong> با متد، مسیر و هدرها فرستاده می‌شود.</li><li><strong>سرور</strong> درخواست را پردازش می‌کند (شاید دیتابیس یا کش) و پاسخ با کد وضعیت، هدر و بدنه برمی‌گرداند.</li><li><strong>مرورگر</strong> HTML را پارس می‌کند، منابع (CSS، JS، تصویر، فونت) را می‌گیرد و صفحه را رندر می‌کند.</li></ol>',
      tip: 'پاسخ را مرحله‌به‌مرحله و با اسم درست بگو. اگر مصاحبه‌گر گفت «عمیق‌تر»، روی DNS یا مسیر بحرانی رندر تمرکز کن.'
    },
    {
      id: 'http-2',
      q: 'تفاوت HTTP و HTTPS چیست و TLS چه می‌کند؟',
      lvl: 'junior',
      tags: ['https', 'tls'],
      a: '<p>HTTP متن ساده است؛ HTTPS همان HTTP روی TLS است. TLS سه کار می‌کند: <strong>رمزنگاری</strong> داده‌ها در مسیر، <strong>احراز هویت سرور</strong> با گواهی دیجیتال، و <strong>یکپارچگی</strong> برای جلوگیری از تغییر داده. با HTTPS، شنود و دستکاری در مسیر سخت می‌شود. بسیاری از APIهای مدرن مرورگر (Service Worker، Geolocation، Clipboard و ...) فقط در بستر امن (HTTPS یا localhost) کار می‌کنند.</p>',
      tip: 'اشاره کن به HSTS و ریدایرکت HTTP به HTTPS، و اینکه گواهی معتبر باید توسط CA امضا شده باشد.'
    },
    {
      id: 'http-3',
      q: 'متدهای اصلی HTTP را نام ببر و بگو کدام‌ها امن و کدام‌ها idempotent هستند.',
      lvl: 'junior',
      tags: ['http', 'methods', 'rest'],
      a: '<ul><li><strong>GET:</strong> خواندن منبع؛ امن و idempotent. نباید عارضه‌ی جانبی داشته باشد و نباید بدنه‌ی حساس را در URL بگذاری.</li><li><strong>POST:</strong> ساخت منبع یا اجرای عمل؛ نه امن و نه لزوماً idempotent.</li><li><strong>PUT:</strong> جایگزینی کامل منبع؛ idempotent (تکرارش نتیجه‌ی یکسان می‌دهد).</li><li><strong>PATCH:</strong> تغییر بخشی از منبع؛ لزوماً idempotent نیست.</li><li><strong>DELETE:</strong> حذف منبع؛ idempotent.</li><li><strong>HEAD / OPTIONS:</strong> هدرها بدون بدنه / پرسیدن گزینه‌های مجاز (مثلاً پیش‌پرواز CORS)؛ هر دو هم امن‌اند و هم idempotent.</li></ul><p>«امن» یعنی تغییر در سرور ایجاد نمی‌کند؛ «idempotent» یعنی تکرار درخواست مثل یک بار اجرا شدن است. این تمایز مهم است چون درخواست idempotent را می‌شود با خیال راحت دوباره تلاش کرد؛ اما کش‌پذیری جدا از این دو مفهوم است و به متد و هدرهای پاسخ (Cache-Control و ETag) بستگی دارد، نه فقط امن یا idempotent بودن.</p>'
    },
    {
      id: 'http-4',
      q: 'کدهای وضعیت مهم HTTP را با کاربردشان توضیح بده.',
      lvl: 'junior',
      tags: ['http', 'status codes'],
      a: '<ul><li><strong>1xx:</strong> اطلاعاتی؛ مثلاً 101 برای Upgrade به WebSocket.</li><li><strong>2xx:</strong> موفق؛ 200 OK، 201 Created (بعد از POST)، 204 No Content (بعد از DELETE یا PUT بدون بدنه).</li><li><strong>3xx:</strong> هدایت؛ 301 انتقال دائمی (کش می‌شود)، 302 موقت، 304 Not Modified (پاسخ از کش معتبر است).</li><li><strong>4xx:</strong> خطای کلاینت؛ 400 درخواست بد، 401 احراز هویت لازم، 403 دسترسی ممنوع، 404 پیدا نشد، 409 تعارض، 422 اعتبارسنجی، 429 درخواست بیش از حد.</li><li><strong>5xx:</strong> خطای سرور؛ 500 خطای داخلی، 502 پاسخ بد از سرویس بالادست، 503 سرویس در دسترس نیست، 504 تایم‌اوت دروازه.</li></ul>',
      tip: 'تفاوت ۴۰۱ و ۴۰۳ را خوب بدان: ۴۰۱ یعنی «تو کی هستی؟»، ۴۰۳ یعنی «می‌شناسمت ولی اجازه نداری».'
    },
    {
      id: 'http-5',
      q: 'CORS چیست و چرا مرورگر جلوی درخواست‌های بین‌دامنه‌ای را می‌گیرد؟',
      lvl: 'mid',
      tags: ['cors', 'security', 'http'],
      a: '<p>CORS سیاست امنیتی مرورگر است که از <strong>Same-Origin Policy</strong> می‌آید: اسکریپت یک مبدأ (origin = پروتکل + دامنه + پورت) به‌صورت پیش‌فرض نمی‌تواند پاسخ مبدأ دیگر را بخواند. سرور می‌تواند با هدرهای <code>Access-Control-Allow-Origin</code>، <code>Access-Control-Allow-Methods</code> و <code>Access-Control-Allow-Headers</code> اجازه بدهد.</p><ul><li>درخواست‌های ساده مستقیم فرستاده می‌شوند ولی مرورگر پاسخ را فقط اگر هدر مجاز باشد به JS می‌دهد.</li><li>برای متدهای دیگر یا هدرهای سفارشی یا <code>Content-Type: application/json</code>، مرورگر اول یک <strong>preflight</strong> با متد OPTIONS می‌فرستد.</li><li>اگر کوکی یا اطلاعات احراز هویت رد و بدل شود، هم کلاینت باید <code>credentials: "include"</code> بگذارد و هم سرور <code>Access-Control-Allow-Credentials: true</code> و origin دقیق (نه <code>*</code>) برگرداند.</li><li>CORS محافظت سمت مرورگر است؛ مثلاً جلوی درخواست‌های سرور به سرور را نمی‌گیرد. پس امنیت واقعی باید سمت سرور باشد.</li></ul>',
      tip: 'بگو خطای CORS معمولاً از تنظیمات سمت سرور است، نه کد فرانت؛ و از پورت و پروتکل اشتباه در origin هم غافل نشو.'
    },
    {
      id: 'http-6',
      q: 'کوکی، localStorage و sessionStorage چه تفاوت‌هایی دارند و برای چه چیزی مناسب‌اند؟',
      lvl: 'junior',
      tags: ['cookies', 'storage', 'security'],
      a: '<div class="table-wrap"><table><thead><tr><th>ویژگی</th><th>Cookie</th><th>localStorage</th><th>sessionStorage</th></tr></thead><tbody><tr><td>حجم</td><td>حدود ۴KB برای هر کوکی</td><td>حدود ۵MB برای هر مبدأ</td><td>حدود ۵MB</td></tr><tr><td>ارسال به سرور</td><td>خودکار در هر درخواست هم‌مبدأ</td><td>خیر</td><td>خیر</td></tr><tr><td>عمر</td><td>قابل تنظیم (Max-Age / Expires) و Session</td><td>تا پاک شدن دستی</td><td>تا بستن تب</td></tr><tr><td>دسترسی JS</td><td>اگر HttpOnly نباشد</td><td>بله</td><td>بله</td></tr></tbody></table></div><p>این سؤال مرجع اصلی مقایسه‌ی مکانیزم‌هاست؛ انتخاب امن در پروژه در سؤال html-20 و IndexedDB و ظرفیت‌ها در browser-77 آمده است.</p><p><strong>نکات امنیتی:</strong> توکن نشست را در کوکی با <code>HttpOnly; Secure; SameSite=Lax</code> نگه دار تا در برابر XSS خوانده نشود (اما مراقب CSRF باش). localStorage در برابر XSS آسیب‌پذیر است و نباید توکن حساس یا داده‌ی محرمانه در آن بگذاری. برای داده‌ی بزرگ‌تر از چند مگابایت یا ساختاردار، IndexedDB را انتخاب کن. localStorage همگام (sync) است و در حجم زیاد UI را کند می‌کند.</p>'
    },
    {
      id: 'http-7',
      q: 'HTTP/1.1، HTTP/2 و HTTP/3 چه تفاوت‌هایی دارند؟',
      lvl: 'mid',
      tags: ['http2', 'http3', 'quic'],
      a: '<ul><li><strong>HTTP/1.1:</strong> برای هر درخواست هم‌زمان معمولاً یک اتصال TCP جدا؛ هدرها متنی و تکراری؛ مسئله‌ی Head-of-Line blocking.</li><li><strong>HTTP/2:</strong> روی یک اتصال TCP چندین جریان موازی (<strong>multiplexing</strong>)، فشرده‌سازی هدرها (HPACK)، Server Push (که امروز کمتر استفاده می‌شود). مشکل باقی‌مانده: گم شدن یک بسته‌ی TCP کل اتصال را متوقف می‌کند.</li><li><strong>HTTP/3:</strong> روی <strong>QUIC</strong> و UDP؛ هر جریان مستقل است (رفع HoL blocking)، دست‌دادن سریع‌تر (0-RTT/1-RTT) و جابه‌جایی شبکه (مثلاً تغییر Wi‑Fi به موبایل) بدون قطع اتصال.</li></ul><p>اثر عملی: با HTTP/2 به‌جای دامنه‌های متعدد (domain sharding) و اسپرایت، bundling معقول و استفاده از CDN بهتر است. HTTP/3 در شبکه‌های ناپایدار و موبایل بهتر عمل می‌کند.</p>'
    },
    {
      id: 'http-8',
      q: 'کش HTTP چطور کار می‌کند؟ تفاوت Cache-Control، ETag و Last-Modified چیست؟',
      lvl: 'mid',
      tags: ['caching', 'http', 'cdn'],
      a: '<p>مرورگر (و CDN/پراکسی) بر اساس هدرهای پاسخ تصمیم می‌گیرد که پاسخ را نگه دارد یا دوباره بگیرد.</p><ul><li><strong>Cache-Control: max-age=N</strong> یعنی پاسخ N ثانیه <em>تازه</em> است و بدون رفتن به سرور استفاده می‌شود. <code>no-cache</code> یعنی می‌توانی نگه داری ولی هر بار اعتبارسنجی کن؛ <code>no-store</code> یعنی اصلاً ذخیره نکن.</li><li><strong>immutable</strong> برای فایل‌های نسخه‌دار (مثل <code>app.3f9a.js</code>): <code>max-age=31536000, immutable</code>. HTML را کوتاه‌مدت یا <code>no-cache</code> بگذار تا نسخه‌ی جدید زود دیده شود.</li><li><strong>ETag</strong> شناسه‌ی محتوای پاسخ است؛ مرورگر با <code>If-None-Match</code> می‌پرسد «تغییر کرده؟» و سرور اگر تغییر نکرده 304 برمی‌گرداند (بدون بدنه).</li><li><strong>Last-Modified</strong> تاریخ تغییر است و با <code>If-Modified-Since</code> اعتبارسنجی می‌شود؛ دقت‌اش کمتر از ETag است.</li><li><strong>Vary</strong> می‌گوید کش به کدام هدر وابسته است (مثلاً <code>Accept-Encoding</code> یا <code>Accept-Language</code>)؛ <code>Vary: *</code> عملاً کش را غیرقابل استفاده می‌کند.</li><li>در CDN می‌توانی کش لبه را با URI نسخه‌دار مدیریت کنی و برای محتوای شخصی از <code>private</code> استفاده کنی.</li></ul>',
      tip: 'مصاحبه‌گر معمولاً می‌پرسد «چطور مطمئن می‌شوی کاربر بعد از دیپلوی فایل جدید را می‌گیرد؟» جواب: HTML بدون کش طولانی + نام فایل‌های هش‌دار.'
    },
    {
      id: 'http-9',
      q: 'تفاوت احراز هویت مبتنی بر کوکی/نشست با JWT چیست و کدام را انتخاب می‌کنی؟',
      lvl: 'mid',
      tags: ['auth', 'cookies', 'jwt', 'security'],
      a: '<ul><li><strong>نشست سمت سرور (Session):</strong> سرور شناسه‌ی نشست را در کوکی HttpOnly نگه می‌دارد و داده‌ی نشست در حافظه/دیتابیس است. خروج فوری و ابطال ساده است؛ اما ذخیره‌ی نشست باید مقیاس‌پذیر باشد (Redis).</li><li><strong>JWT:</strong> توکن امضاشده و بدون حالت (stateless). سرور با امضا اعتبار را می‌سنجد. برای APIها و سرویس‌های متعدد خوب است، اما ابطال توکن تا انقضایش سخت است؛ راه‌حل: access token کوتاه‌عمر + refresh token با چرخش.</li></ul><p><strong>انتخاب، دو گزینه‌ی جدا:</strong> (۱) <strong>نشست سروری</strong> با کوکی <code>HttpOnly; Secure; SameSite</code> — برای وب‌اپ معمولی ساده‌ترین و قابل ابطال‌ترین گزینه است و JWT لازم ندارد. (۲) <strong>access token کوتاه‌عمر در حافظه + refresh token در کوکی HttpOnly با چرخش</strong> — وقتی چند سرویس یا کلاینت غیرمرورگری داری. این دو را قاطی نکن: اگر نشست سمت سرور داری، JWT اضافه است و اگر JWT را در کوکی می‌گذاری، مزیت stateless بودنش را از دست داده‌ای و همچنان محافظت CSRF لازم داری. ذخیره‌ی توکن در localStorage در برابر XSS خطرناک است و اعتبار واقعی همیشه سمت سرور سنجیده می‌شود. جریان SPA و refresh در سؤال browser-85 و اشتباهات پیاده‌سازی JWT در backend-179 آمده است.</p>'
    },
    {
      id: 'http-10',
      q: 'CDN چیست، چه سودی دارد و چطور از کش قدیمی جلوگیری می‌کند؟',
      lvl: 'mid',
      tags: ['cdn', 'caching', 'performance'],
      a: '<p>CDN شبکه‌ای از سرورهای لبه در مناطق مختلف است که محتوای استاتیک (و با Edge Functions رندر داینامیک) را نزدیک کاربر نگه می‌دارد. سود: کاهش تأخیر، کاهش بار سرور اصلی، تحمل بهتر ترافیک و DDoS، و امکان کش و فشرده‌سازی در لبه.</p><ul><li>فایل‌های استاتیک را با هش در نام و <code>immutable</code> کش کن؛ HTML را با <code>s-maxage</code> کوتاه یا <code>stale-while-revalidate</code>.</li><li>پاک کردن کش را با purging هنگام انتشار یا استفاده از آدرس نسخه‌دار مدیریت کن.</li><li>برای محتوای خاص هر کاربر از کش نکردن در لبه استفاده کن، وگرنه کاربر A محتوای B را می‌بیند.</li><li>مسیرهای مهم را با <code>Vary</code> درست و کوکی‌ها را در کش حساب کن.</li></ul>'
    },
    {
      id: 'http-11',
      q: 'TTFB، زمان دانلود و مسیر بحرانی رندر چه ارتباطی با سرعت صفحه دارند؟',
      lvl: 'mid',
      tags: ['performance', 'rendering', 'http'],
      a: '<ul><li><strong>TTFB</strong> (Time To First Byte): تا اولین بایت HTML برسد؛ شامل DNS، اتصال، TLS، صف سرور و پردازش سرور (SSR). بهبود: کش در CDN/لبه، بهینه‌سازی دیتابیس و کاهش کار سرور.</li><li><strong>بعد از HTML:</strong> مرورگر HTML را پارس می‌کند؛ CSS رندر را بلاک می‌کند و اسکریپت بدون <code>defer/async</code> پارس را متوقف می‌کند. تصاویر و فونت‌ها هم باید کشف و دانلود شوند.</li><li><strong>مسیر بحرانی:</strong> منابع ضروری برای اولین رندر = HTML + CSS حیاتی + فونت (اگر سریع باشد) + اسکریپت‌های لازم.</li><li><strong>مقدار کار مفید:</strong> LCP زمانی رخ می‌دهد که بزرگ‌ترین عنصر محتوایی رندر شود؛ اگر LCP یک تصویر hero است، آن را با <code>fetchpriority="high"</code> و <code>preload</code> جلو بینداز و روی CDN بگذار.</li></ul>',
      tip: 'در جوابت بین «سرعت سرور» و «سرعت مرورگر» تفکیک کن و بگو کدام متریک (TTFB در برابر LCP/INP) هر کدام را می‌سنجد.'
    },
    {
      id: 'http-12',
      q: 'در DevTools چه تب‌ها و ابزارهایی را برای دیباگ یک مشکل واقعی استفاده می‌کنی؟',
      lvl: 'junior',
      tags: ['devtools', 'debugging'],
      a: '<ul><li><strong>Console:</strong> خطاها، هشدارها و <code>console.log</code> ساختاردار؛ اول خطا را بخوان و لینک سورس‌مپ را باز کن.</li><li><strong>Elements:</strong> بررسی DOM، استایل‌های محاسبه‌شده و قوانین CSS؛ «لایه‌ها» و «Accessibility» برای دسترس‌پذیری.</li><li><strong>Network:</strong> فیلتر درخواست‌ها، هدرها، پاسخ، زمان‌بندی (DNS، TTFB)، کش (from disk/memory cache)، وضعیت CORS و بازپخش درخواست.</li><li><strong>Sources:</strong> breakpoint، watch، step کردن و فراخوانی‌های async؛ Workspace برای ویرایش موقت.</li><li><strong>Performance و Lighthouse:</strong> ضبط فریم‌ها، LCP، INP، Layout Shift و گزارش بودجه.</li><li><strong>Application:</strong> localStorage، sessionStorage، IndexedDB، کوکی‌ها، Service Worker و کش‌ها.</li><li><strong>Memory:</strong> heap snapshot برای پیدا کردن نشتی حافظه.</li><li><strong>React DevTools:</strong> درخت کامپوننت‌ها، props/state و رندرهای مجدد.</li></ul>',
      tip: 'یک مشکل واقعی تعریف کن: «کاربر می‌گفت دکمه گاهی کار نمی‌کند» ← اول Network و Console، بعد breaks و رویدادها، بعد بررسی رندر مجدد یا اختلاف داده در ستیت.'
    },
    {
      id: 'http-13',
      q: 'تفاوت اینترنت اینترانت و اکسترانت چیست؟ تفاوت Web و Internet را هم توضیح بده.',
      lvl: 'junior',
      tags: ['web', 'basics'],
      a: '<p>سؤال حاشیه‌ای و حفظی است و در مصاحبه‌ی فرانت تقریباً پرسیده نمی‌شود؛ کوتاه جواب بده و رد شو: <strong>اینترنت</strong> زیرساخت جهانی شبکه‌هاست (TCP/IP) و <strong>وب</strong> فقط یکی از سرویس‌های روی آن است (HTTP/HTTPS و مرورگر)؛ ایمیل و SSH هم روی اینترنت‌اند. <strong>اینترانت</strong> شبکه‌ی داخلی خصوصی سازمان و <strong>اکسترانت</strong> بخش کنترل‌شده‌ی آن برای شریک‌های بیرونی است؛ معیار تفکیک دامنه‌ی دسترسی است، نه فناوری.</p>'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'html',
  icon: '🧱',
  title: 'HTML، دسترس‌پذیری و سئو',
  mod: 'فصل ۰۲',
  desc: 'HTML معنایی، فرم‌ها، ARIA و دسترس‌پذیری، سئوی فنی و مدیا و استانداردهای وب.',
  items: [
    {
      id: 'html-14',
      q: 'HTML معنایی (Semantic HTML) چیست، چرا مهم است و مثال بزن.',
      lvl: 'junior',
      tags: ['html', 'semantic', 'accessibility', 'seo'],
      a: '<p>استفاده از تگ‌هایی که معنی محتوا را می‌رسانند، به‌جای تگ‌های فقط ظاهری مثل <code>div</code> و <code>span</code>. مثل <code>header</code>، <code>nav</code>، <code>main</code>، <code>article</code>، <code>section</code>، <code>aside</code>، <code>footer</code>، <code>figure</code>، <code>button</code>، <code>label</code>.</p><ul><li><strong>دسترس‌پذیری:</strong> اسکرین‌ریدرها و کاربران کیبورد ساختار صفحه را می‌فهمند (لندمارک‌ها، نقشه‌ی سرفصل‌ها).</li><li><strong>سئو:</strong> موتور جستجو ساختار و معنای صفحه را بهتر درک می‌کند.</li><li><strong>نگه‌داری:</strong> کد خواناتر است و رفتار پیش‌فرض مرورگر (مثل دکمه‌ی قابل فوکوس یا فرم قابل ارسال با Enter) رایگان به دست می‌آید.</li><li>مثال: استفاده از <code>&lt;button&gt;</code> برای کلیک، به‌جای <code>&lt;div onclick&gt;</code> که با کیبورد کار نمی‌کند و معنای دکمه را ندارد.</li></ul>',
      tip: 'پاسخ را به «کاربر، موتور جستجو و برنامه‌نویس» گره بزن. مصاحبه‌گر دنبال این است که بدانی semantic فقط «تمیزکاری» نیست.'
    },
    {
      id: 'html-15',
      q: 'تفاوت عناصر block و inline و inline-block چیست؟',
      lvl: 'junior',
      tags: ['html', 'css', 'display'],
      a: '<ul><li><strong>Block:</strong> خط جدید می‌گیرد و تا عرض در دسترس کشیده می‌شود؛ width/height و margin عمودی می‌پذیرد (مثل <code>div</code>، <code>p</code>، <code>h1</code>، <code>section</code>).</li><li><strong>Inline:</strong> در جریان متن می‌ماند و فقط به اندازه‌ی محتوا فضا می‌گیرد؛ width/height و margin عمودی رویش اثر ندارد (مثل <code>span</code>، <code>a</code>، <code>strong</code>).</li><li><strong>Inline-block:</strong> در خط متن می‌ماند ولی مانند block width/height و margin عمودی می‌پذیرد؛ فاصله‌ی کوچک بین عناصر به‌خاطر فضای سفید HTML دیده می‌شود (مثل <code>img</code>، <code>input</code>، <code>button</code>).</li></ul><p>امروز با Flexbox و Grid می‌توان چیدمان را تمیزتر و بدون دردسرهای inline-block ساخت.</p>'
    },
    {
      id: 'html-16',
      q: 'تفاوت input با type های مختلف و ویژگی‌های فرم را توضیح بده؛ اعتبارسنجی HTML چطور کار می‌کند؟',
      lvl: 'junior',
      tags: ['forms', 'validation', 'html'],
      a: '<p>تگ <code>input</code> با <code>type</code> مناسب تجربه‌ی موبایل، صفحه‌کلید و اعتبارسنجی پیش‌فرض را بهتر می‌کند: <code>email</code>، <code>tel</code>، <code>number</code>، <code>url</code>، <code>password</code>، <code>date</code>، <code>checkbox</code>، <code>radio</code>، <code>file</code>، <code>search</code>.</p><ul><li>هر input را با <code>label</code> با <code>for</code> به هم وصل کن (یا label را دور آن بگذار) تا کلیک روی label و اسکرین‌ریدر درست کار کند.</li><li><code>required</code>، <code>min</code>/<code>max</code>، <code>pattern</code>، <code>minlength</code>/<code>maxlength</code> و <code>type</code> اعتبارسنجی سمت مرورگر می‌دهند؛ با <code>novalidate</code> روی فرم یا <code>setCustomValidity</code> می‌توانی کنترل بیشتری بگیری.</li><li>از <code>fieldset</code> و <code>legend</code> برای گروه radio/checkbox و از <code>aria-describedby</code> برای پیام خطا استفاده کن.</li><li>اعتبارسنجی HTML جای اعتبارسنجی سرور را نمی‌گیرد؛ سمت سرور هم باید همه‌چیز را بررسی کند.</li><li>برای JS، رویداد <code>submit</code> فرم را با <code>preventDefault</code> مدیریت کن و همیشه دکمه‌ی submit را از قبل غیرفعال نکن تا پیام‌های خطای پیش‌فرض در دسترس باشند.</li></ul>'
    },
    {
      id: 'html-17',
      q: 'دسترس‌پذیری (a11y) چیست؟ مهم‌ترین کارهایی که در هر پروژه انجام می‌دهی چیست؟',
      lvl: 'junior',
      tags: ['accessibility', 'aria', 'wcag'],
      a: '<p>دسترس‌پذیری یعنی همه، از جمله کاربران اسکرین‌ریدر، کیبورد، کم‌بینا، ناشنوا و کاربران موبایل، بتوانند از محصول استفاده کنند. WCAG چهار اصل دارد: <strong>قابل ادراک، قابل استفاده، قابل فهم، مقاوم</strong>؛ سطح رایج هدف AA است.</p><ul><li>HTML معنایی و سرفصل‌های منطقی <code>h1</code> تا <code>h6</code> بدون پرش سطح؛ یک <code>main</code> و لینک «رفتن به محتوا».</li><li>همه‌ی عملکردها با کیبورد: ترتیب Tab منطقی، <code>:focus-visible</code> واضح، دام تله‌ی فوکوس در مودال و برگرداندن فوکوس.</li><li>متن جایگزین معنادار برای تصاویر (<code>alt</code> خالی برای تصاویر تزئینی)، زیرنویس برای ویدیو و transcript.</li><li>کنتراست کافی (حداقل ۴.۵:۱ برای متن معمولی)، عدم اتکای انحصاری به رنگ، اندازه‌ی هدف لمسی کافی.</li><li>ARIA فقط وقتی لازم است: <code>aria-label</code>، <code>aria-expanded</code>، <code>aria-controls</code>، <code>role="dialog"</code> و ...؛ قانون اول ARIA: HTML درست بهتر است.</li><li>ناحیه‌های زنده (<code>aria-live</code>) برای پیام‌ها و خطاها؛ فرم‌ها با label و توضیح خطای واضح.</li><li>تست با کیبورد، با اسکرین‌ریدر (VoiceOver/NVDA) و ابزارهایی مثل Lighthouse/axe؛ حرکت کم و احترام به <code>prefers-reduced-motion</code>.</li></ul>',
      tip: 'در مصاحبه یک مثال واقعی بگو: «مودال را با focus trap و بستن با Esc و برگشت فوکوس درست کردم».'
    },
    {
      id: 'html-18',
      q: 'ARIA چیست و چه زمانی از آن استفاده می‌کنی؟ چند صفت پرکاربرد را بگو.',
      lvl: 'mid',
      tags: ['aria', 'accessibility'],
      a: '<p>ARIA مجموعه‌ای از نقش‌ها (<code>role</code>) و صفت‌ها است که اطلاعات معنایی را به درخت دسترس‌پذیری اضافه می‌کند؛ وقتی HTML معنایی به اندازه‌ی کافی گویا نیست. مثلاً برای یک تب یا آکاردئون سفارشی.</p><ul><li><code>aria-expanded</code>: باز/بسته بودن منو یا آکاردئون؛ <code>aria-controls</code> برای اشاره به عنصر کنترل‌شده.</li><li><code>aria-label</code> / <code>aria-labelledby</code> / <code>aria-describedby</code>: نام و توضیح قابل خواندن برای کنترل‌ها.</li><li><code>aria-hidden="true"</code>: پنهان کردن عنصر تزئینی از اسکرین‌ریدر (هرگز روی کنترل قابل فوکوس نه).</li><li><code>aria-live="polite" / "assertive"</code> و <code>role="status" / "alert"</code>: اعلام تغییرات پویا.</li><li><code>aria-current="page"</code>: آیتم فعال منو.</li></ul><p>پرهیز از anti-patternها: <code>role="button"</code> روی div بدون پشتیبانی کیبورد کافی نیست (باید tabindex و Enter/Space هم اضافه شود)، و ARIA نمی‌تواند رفتار نامعتبر را درست کند.</p>'
    },
    {
      id: 'html-19',
      q: 'سئوی فنی (Technical SEO) در فرانت‌اند شامل چه چیزهایی است؟',
      lvl: 'mid',
      tags: ['seo', 'meta', 'performance'],
      a: '<ul><li><strong>HTML معنایی و سرفصل‌ها:</strong> یک <code>h1</code>، ساختار منطقی، محتوای اصلی در HTML (برای رندر شده).</li><li><strong>متا و Open Graph:</strong> <code>title</code> و <code>description</code> یکتا برای هر صفحه، <code>link rel="canonical"</code> برای جلوگیری از محتوای تکراری، تگ‌های og و twitter برای اشتراک‌گذاری.</li><li><strong>خزنده‌ها:</strong> فایل <code>robots.txt</code> برای مسیرهای مجاز/ممنوع و <code>sitemap.xml</code> برای معرفی صفحه‌ها.</li><li><strong>ساختار داده (JSON-LD):</strong> Schema.org مثل Article، Product، FAQ و BreadcrumbList.</li><li><strong>URL و ریدایرکت:</strong> URL خوانا، بدون پارامترهای زائد؛ ریدایرکت 301 برای تغییر آدرس؛ نداشتن زنجیره‌ی ریدایرکت.</li><li><strong>ایندکس و رندر:</strong> محتوای مهم در رندر اولیه (SSR/SSG) باشد؛ در SPAهای صرفاً CSR موتور جستجو ممکن است محتوا را دیر یا ناقص ببیند. ابزار Search Console و تست رندر.</li><li><strong>عملکرد و Core Web Vitals:</strong> LCP، INP و CLS روی رتبه و تجربه اثر دارند؛ تصاویر بهینه، فونت درست و JS کم.</li><li><strong>چندزبانه:</strong> <code>hreflang</code> برای نسخه‌های زبانی.</li><li><strong>دسترس‌پذیری:</strong> alt تصاویر، لینک‌های معنادار (نه «اینجا کلیک کن») و ساختار درست.</li></ul>',
      tip: 'در جوابت بگو SPAهای CSR چالش ایندکس دارند و Next.js/Astro با SSR/SSG این را حل می‌کنند.'
    },
    {
      id: 'html-20',
      q: 'تفاوت Cookie، localStorage و sessionStorage از دید امنیت و کاربرد؟',
      lvl: 'junior',
      tags: ['storage', 'cookies', 'security'],
      a: '<p>زاویه‌ی این سؤال امنیت و انتخاب درست در پروژه است؛ جدول مقایسه‌ی مکانیزم‌ها در سؤال http-6 و جزئیات IndexedDB در browser-77 آمده، پس اینجا فقط تصمیم را بگو. برای <strong>نشست و احراز هویت</strong> کوکی HttpOnly + Secure + SameSite انتخاب امن‌تری است چون JS به آن دسترسی ندارد و XSS نمی‌تواند بدزددش. برای <strong>تنظیمات غیرحساس UI</strong> (تم، زبان، آخرین درس) localStorage خوب است. برای <strong>داده‌ی موقت همان تب</strong> (حالت فرم ناتمام) sessionStorage. برای داده‌ی ساختاردار و حجیم یا آفلاین از IndexedDB استفاده کن چون localStorage همگام است، حجم محدودی دارد و در برابر XSS قابل خواندن است. در هیچ‌کدام داده‌ی حساس مثل رمز یا کارت بانکی ذخیره نکن.</p>'
    },
    {
      id: 'html-21',
      q: 'فرم‌ها در React چطور کار می‌کنند؟ فرق کامپوننت کنترل‌شده و کنترل‌نشده چیست؟',
      lvl: 'junior',
      tags: ['forms', 'react', 'controlled'],
      a: '<p>زاویه‌ی این سؤال مفهوم کنترل‌شده و کنترل‌نشده است؛ مدیریت فرم پیچیده در سؤال state-120 و دلیل پرفورمنسی React Hook Form در state-127 آمده است.</p><ul><li><strong>کنترل‌شده:</strong> مقدار input در state ری‌اکت است (<code>value={x} onChange={...}</code>)؛ منبع حقیقت React است. اعتبارسنجی لحظه‌ای و وابستگی بین فیلدها راحت است، اما تایپ کردن هر کاراکتر یک رندر ایجاد می‌کند و برای فرم‌های بزرگ باید بهینه کنی.</li><li><strong>کنترل‌نشده:</strong> مقدار در DOM است و با <code>ref</code> (یا <code>FormData</code>) در زمان submit می‌خوانی. ساده‌تر و کم‌هزینه‌تر، اما اعتبارسنجی زنده و مقدار وابسته سخت‌تر است.</li><li>فرم‌های پیچیده‌ی واقعی معمولاً با کتابخانه‌هایی مثل React Hook Form (کم‌رندرتر) و Zod (اعتبارسنجی طرح‌واره) + Server Actions یا API مدیریت می‌شوند.</li></ul><p>در هر حالت باید اعتبارسنجی سمت سرور هم داشته باشی و پیام‌های خطا را کنار فیلد با <code>aria-describedby</code> و <code>aria-invalid</code> نشان دهی.</p>'
    },
    {
      id: 'html-22',
      q: 'تفاوت iframe و embed چیست؟ چه محدودیت‌ها و نکات امنیتی دارد؟',
      lvl: 'junior',
      tags: ['html', 'iframe', 'security'],
      a: '<p><code>iframe</code> یک سند HTML دیگر را درون صفحه‌ی فعلی نمایش می‌دهد (مثل ویدیو، نقشه، درگاه پرداخت) و <code>embed</code>/<code>object</code> برای محتوای خارجی مثل PDF یا پلاگین‌ها استفاده می‌شد که امروز کمتر رایج است.</p><ul><li><strong>isolation:</strong> iframe از دامنه‌ی میزبان جداست ولی با <code>sandbox</code> می‌توانی امکاناتش را محدود کنی (مثلاً بدون script یا بدون same-origin).</li><li><strong>allow</strong> برای کنترل دسترسی‌ها مثل دوربین یا clipboard، و <code>loading="lazy"</code> برای بارگذاری تنبل.</li><li><strong>X-Frame-Options / CSP frame-ancestors:</strong> از سایت خودت در برابر قرار گرفتن در iframe دیگران (clickjacking) محافظت کن.</li><li><strong>ارتباط:</strong> با <code>postMessage</code> و همیشه با بررسی دقیق origin پیام؛ هرگز به هر پیام دریافتی اعتماد نکن.</li><li>در iframeهای متعدد، هر کدام یک سند و DOM جدا دارد؛ SEO و دسترس‌پذیری محتوای مهم را در iframe نگذار.</li></ul>'
    },
    {
      id: 'html-23',
      q: 'تصاویر و ویدیو در وب را چطور بهینه می‌کنی؟',
      lvl: 'junior',
      tags: ['images', 'media', 'performance'],
      a: '<ul><li><strong>فرمت مدرن:</strong> WebP/AVIF با fallback؛ برای تصاویر برداری SVG.</li><li><strong>اندازه‌ی درست:</strong> <code>srcset</code> و <code>sizes</code> یا <code>&lt;picture&gt;</code> برای ارسال نسخه‌ی متناسب با نمایشگر؛ ابعاد <code>width</code> و <code>height</code> را بنویس تا CLS ایجاد نشود.</li><li><strong>بارگذاری:</strong> تصاویر پایین صفحه <code>loading="lazy"</code>؛ تصویر LCP را lazy نکن و با <code>fetchpriority="high"</code> و preload اولویت بده.</li><li><strong>alt:</strong> توصیف معنادار برای تصاویر محتوایی، خالی برای تزئینی.</li><li><strong>ویدیو:</strong> <code>poster</code>، چند منبع fMP4/WebM، پخش بدون autoplay صدا، زیرنویس <code>track</code> و پرهیز از ویدیوی پس‌زمینه‌ی سنگین.</li><li><strong>سرویس تصویر:</strong> CDN تصویر (مثل Cloudinary/imgix) یا بهینه‌ساز فریمورک برای تغییر اندازه و فرمت خودکار.</li></ul>'
    },
    {
      id: 'html-24',
      q: 'سند HTML از چه بخش‌هایی تشکیل شده؟ تفاوت doctype، meta viewport و defer/async را بگو.',
      lvl: 'junior',
      tags: ['html', 'script', 'viewport'],
      a: '<p>ساختار پایه: <code>&lt;!doctype html&gt;</code> (حالت استاندارد HTML5)، <code>&lt;html lang="fa" dir="rtl"&gt;</code>، <code>&lt;head&gt;</code> (متا، عنوان، لینک‌ها) و <code>&lt;body&gt;</code> (محتوای قابل مشاهده).</p><ul><li><strong>doctype:</strong> بدون آن مرورگر وارد حالت quirks می‌شود و مدل جعبه/محاسبات متفاوت می‌شود.</li><li><strong>meta viewport:</strong> <code>width=device-width, initial-scale=1</code> تا صفحه در موبایل با عرض واقعی CSS رندر شود و طراحی واکنش‌گرا کار کند.</li><li><strong>script معمولی:</strong> هنگام رسیدن به آن، پارس HTML متوقف می‌شود و اسکریپت فوراً اجرا می‌شود.</li><li><strong>defer:</strong> دانلود موازی می‌شود، اجرا بعد از پارس کامل HTML و به ترتیب؛ برای اسکریپت‌های وابسته به DOM.</li><li><strong>async:</strong> دانلود موازی و اجرا به‌محض آماده شدن (بدون تضمین ترتیب)؛ برای اسکریپت‌های مستقل مثل آنالیتیکس.</li><li>فونت‌ها با <code>preconnect</code> و <code>font-display: swap</code>؛ CSS حیاتی inline و بقیه با preload.</li></ul>'
    }
  ]
});
