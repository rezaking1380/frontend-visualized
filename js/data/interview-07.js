/* بانک سؤال‌های مصاحبه — دسته‌های ۱۴ تا ۱۶: DevOps، رفتاری/سینیور و چالش‌های کدنویسی */
(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'devops',
  icon: '☁️',
  title: 'DevOps، کلاد و پایداری',
  mod: 'فصل ۱۴',
  desc: 'Docker و کانتینر، CI/CD، ابر و لبه، دامنه و سکرت، Observability و SRE و مدیریت حادثه.',
  items: [
    {
      id: 'devops-183',
      q: 'Docker چیست و تفاوت ایمیج، کانتینر و ماشین مجازی چیست؟',
      lvl: 'junior',
      tags: ['docker', 'container', 'vm'],
      a: '<ul><li><strong>ایمیج (Image):</strong> بسته‌ی فقط‌خواندنی از کد، وابستگی‌ها، کتابخانه‌های سیستمی و تنظیمات؛ مثل یک قالب.</li><li><strong>کانتینر:</strong> نمونه‌ی در حال اجرای ایمیج با لایه‌ی نوشتنی خودش؛ سبک و سریع راه می‌افتد.</li><li><strong>Dockerfile:</strong> دستور ساخت ایمیج (FROM، WORKDIR، COPY، RUN، CMD و ...).</li><li>کانتینرها هسته‌ی سیستم‌عامل میزبان را به اشتراک می‌گذارند و با namespace/cgroup جداسازی می‌کنند؛ بنابراین از ماشین مجازی (که کل سیستم‌عامل مهمان را مجازی‌سازی می‌کند) سبک‌تر و سریع‌ترند، ولی جداسازی امنیتی‌شان از VM کمتر است.</li><li>مزیت برای تیم: محیط یکسان در توسعه، CI و production («روی سیستم من کار می‌کرد» تمام می‌شود) و مقیاس‌پذیری و استقرار آسان.</li></ul>'
    },
    {
      id: 'devops-184',
      q: 'یک Dockerfile بهینه برای اپ فرانت‌اند چطور می‌نویسی؟ ترتیب لایه‌ها و multi-stage build چه اهمیتی دارد؟',
      lvl: 'mid',
      tags: ['docker', 'dockerfile', 'multi-stage', 'caching'],
      a: '<pre data-lang="docker"><code># مرحله ۱: بیلد\nFROM node:22-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nARG VITE_API_URL\nENV VITE_API_URL=$VITE_API_URL\nRUN npm run build\n\n# مرحله ۲: سرو استاتیک با کاربر غیرroot (ایمیج unprivileged روی پورت 8080 گوش می‌دهد)\nFROM nginxinc/nginx-unprivileged:alpine\nCOPY --from=build /app/dist /usr/share/nginx/html\nCOPY nginx.conf /etc/nginx/conf.d/default.conf\nEXPOSE 8080\nCMD ["nginx", "-g", "daemon off;"]</code></pre><ul><li><strong>ترتیب لایه‌ها:</strong> اول فایل‌های وابستگی (<code>package*.json</code>) و <code>npm ci</code>، بعد کد؛ چون Docker لایه‌ها را کش می‌کند و تغییر کد باعث نصب دوباره‌ی بسته‌ها نمی‌شود.</li><li><strong>Multi-stage:</strong> خروجی نهایی فقط فایل‌های build و nginx است؛ node_modules و کد منبع و ابزار بیلد در ایمیج نهایی نیستند (حجم و سطح حمله کمتر).</li><li><strong>.dockerignore:</strong> <code>node_modules</code>، <code>.git</code>، <code>dist</code> و فایل‌های env را حذف کن تا context سبک باشد و سکرت لو نرود.</li><li>نسخه‌ی پایه را پین کن (نه latest)، با کاربر غیرroot اجرا کن (ایمیج <code>nginx-unprivileged</code> همین کار را می‌کند و در nginx.conf باید <code>listen 8080</code> باشد، چون کاربر غیرroot نمی‌تواند پورت زیر ۱۰۲۴ بگیرد)، سکرت را در <code>ARG</code> یا <code>ENV</code> ایمیج قرار نده (در history دیده می‌شود؛ از secrets build یا تزریق زمان اجرا استفاده کن).</li><li>در نهایت nginx SPA fallback (<code>try_files $uri $uri/ /index.html</code>) و کش طولانی برای فایل‌های هش‌دار و کوتاه برای index.html.</li></ul>',
      tip: 'مصاحبه‌گر می‌پرسد «چرا COPY . . را آخر گذاشتی؟» — جواب: برای استفاده از کش لایه‌ها و بیلد سریع‌تر.'
    },
    {
      id: 'devops-185',
      q: 'CI/CD چیست و یک خط لوله‌ی خوب برای فرانت‌اند چه مراحلی دارد؟',
      lvl: 'junior',
      tags: ['ci/cd', 'github actions', 'pipeline'],
      a: '<p><strong>CI (یکپارچه‌سازی مداوم):</strong> هر تغییر به‌طور خودکار بررسی می‌شود تا خطا زود پیدا شود. <strong>CD:</strong> تحویل/استقرار خودکار به محیط‌ها. خط لوله‌ی معمول فرانت:</p><ol><li>نصب وابستگی با <code>npm ci</code> + کش.</li><li>کیفیت: lint، format check، typecheck (<code>tsc --noEmit</code>).</li><li>تست: واحد/یکپارچه (Vitest) و در صورت نیاز E2E محدود (Playwright) روی مسیرهای بحرانی.</li><li>بیلد با متغیرهای محیطی همان محیط (مثلاً <code>VITE_API_URL</code>).</li><li>انتشار Preview برای PR و بعد از تأیید، دیپلوی به staging و production.</li><li>بررسی بعد از انتشار: healthcheck/Smoke test، مانیتورینگ و امکان rollback.</li></ol><ul><li>ابزار: GitHub Actions، GitLab CI، CircleCI، Jenkins؛ میزبان‌های Vercel/Netlify/Cloudflare با اتصال Git.</li><li>سکرت‌ها در Secrets مخزن یا محیط ذخیره می‌شوند نه در فایل؛ دسترسی‌ها با محیط (environment protection) محدود.</li><li>سرعت: کش وابستگی‌ها، اجرای موازی jobها، و فقط اجرای کارهای لازم برای فایل‌های تغییریافته.</li><li>شکست سریع: اگر lint شکست، بیلد سنگین را ادامه نده.</li></ul>'
    },
    {
      id: 'devops-186',
      q: 'استراتژی‌های انتشار: Blue-Green، Canary و Feature Flag؛ هر کدام چه زمانی؟',
      lvl: 'mid',
      tags: ['deployment', 'canary', 'blue-green', 'rollback'],
      a: '<ul><li><strong>Recreate/Aliasing:</strong> ساده‌ترین: نسخه‌ی جدید جایگزین قبلی (در پلتفرم‌های استاتیک با سوییچ اشاره‌گر).</li><li><strong>Blue-Green:</strong> دو محیط کامل؛ ترافیک یک‌باره به نسخه‌ی سبز منتقل می‌شود؛ برگشت فوری با برگرداندن ترافیک به آبی، اما دو برابر منابع می‌خواهد.</li><li><strong>Canary:</strong> درصد کمی از ترافیک (مثلاً ۵٪) به نسخه‌ی جدید می‌رود؛ اگر متریک‌های خطا/عملکرد سالم بود، درصد بالا می‌رود. برای سیستم‌هایی که کنترل ترافیک دقیق دارند.</li><li><strong>Feature Flag/Rolling:</strong> کد جدید دیپلوی می‌شود ولی برای درصدی از کاربران یا تیم داخلی فعال است؛ جدا کردن انتشار از دیپلوی، امکان خاموش کردن سریع بدون بازاستقرار.</li><li><strong>Rollback:</strong> همیشه باید نسخه‌ی قبلی قابل بازگشت باشد (تصویر tag شده، کامیت قبلی، یا تغییر فلگ) و تمرین شده باشد؛ برای تغییرات دیتابیس سازگاری عقب‌رو رعایت شود.</li><li>انتشار در ساعات کم‌ترافیک و با اطلاع تیم پشتیبانی؛ مانیتورینگ فعال در دقایق اول.</li></ul>'
    },
    {
      id: 'devops-187',
      q: 'متغیرهای محیطی و مدیریت سکرت در فرانت‌اند: چه چیزی امن است و چه چیزی نیست؟',
      lvl: 'junior',
      tags: ['env', 'secrets', 'security', 'vite'],
      a: '<ul><li>هر متغیری که در بیلد فرانت‌اند قرار می‌گیرد (<code>VITE_*</code>، <code>NEXT_PUBLIC_*</code>، <code>REACT_APP_*</code>) در باندل نهایی قابل مشاهده است؛ پس هرگز کلید خصوصی، توکن API مخفی، رمز دیتابیس یا کلید سمت سرور را در آن نگذار.</li><li>فایل‌های <code>.env.local</code>/<code>.env.*</code> با سکرت را در <code>.gitignore</code> بگذار و نمونه‌ی بدون مقدار (<code>.env.example</code>) را commit کن.</li><li>در CI/CD مقادیر از Secrets مخزن/محیط تزریق شوند؛ سکرت‌ها را در لاگ‌های بیلد چاپ نکن.</li><li>کارهایی که به کلید مخفی نیاز دارند (درگاه پرداخت، ارسال ایمیل، دسترسی به دیتابیس) باید در سرور/BFF/BFF یا Server Action انجام شوند.</li><li>تنظیمات عمومی (آدرس API، کلید عمومی analytics) می‌تواند در باندل باشد؛ اما با محدودیت دامنه/Referrer در سرویس مربوطه محافظت شود.</li><li>در صورت لو رفتن سکرت: باطل و چرخش (rotate) کن؛ پاک کردن از تاریخچه‌ی Git کافی نیست چون ممکن است قبلاً برداشت شده باشد.</li></ul>'
    },
    {
      id: 'devops-188',
      q: 'میزبانی وب‌اپ فرانت: تفاوت سرویس استاتیک/Edge و کانتینر/سرور مجازی؛ CDN و دامنه و HTTPS چطور تنظیم می‌شوند؟',
      lvl: 'junior',
      tags: ['hosting', 'cloud', 'cdn', 'dns', 'https'],
      a: '<ul><li><strong>میزبانی استاتیک/Edge (Vercel، Netlify، Cloudflare Pages، S3+CloudFront):</strong> عالی برای SPA، SSG و SSG/ISR؛ CDN و HTTPS و Preview Deploy آماده؛ کم‌ترین کار عملیاتی.</li><li><strong>کانتینر/ارکستریشن (Docker + ECS/Kubernetes/Cloud Run):</strong> کنترل بیشتر، مناسب SSR سنگین، سرویس‌های چندبخشی و نیاز به شبکه‌ی داخلی؛ عملیات بیشتر.</li><li><strong>سرور مجازی (VPS):</strong> برای پروژه‌های کوچک یا نیاز به کنترل کامل؛ خودت مسئول امنیت، به‌روزرسانی و پشتیبان‌گیری هستی.</li><li><strong>دامنه و DNS:</strong> رکورد A/AAAA برای سرور، CNAME برای سرویس‌های ابری، TXT برای تأیید مالکیت و ایمیل (SPF/DKIM/DMARC)؛ TTL و انتشار تغییرات را در نظر بگیر. رکوردهای ریشه (apex) با ALIAS/ANAME یا پشتیبانی میزبان حل می‌شوند.</li><li><strong>HTTPS:</strong> گواهی خودکار Let\'s Encrypt یا گواهی مدیریت‌شده‌ی پلتفرم؛ ریدایرکت HTTP به HTTPS، HSTS، و تمدید خودکار؛ در محیط توسعه هم localhost امن محسوب می‌شود.</li><li><strong>SPA fallback:</strong> برای مسیرهای کلاینتی باید همه‌ی مسیرهای ناشناخته به index.html برسند (rewrite در پلتفرم یا try_files در nginx).</li><li><strong>محیط‌ها:</strong> preview برای PR، staging شبیه production، production؛ داده و کلید هر محیط جدا.</li></ul>'
    },
    {
      id: 'devops-189',
      q: 'Observability چیست؟ تفاوت لاگ، متریک و Trace؛ و SRE با SLO/Error Budget چه می‌کند؟',
      lvl: 'mid',
      tags: ['observability', 'sre', 'logging', 'metrics', 'tracing', 'slo'],
      a: '<ul><li><strong>لاگ (Logs):</strong> رویدادهای جدا با جزئیات (ساخت‌یافته و دارای request-id)؛ برای بررسی علت یک خطای خاص.</li><li><strong>متریک (Metrics):</strong> اعداد تجمیعی در زمان (نرخ درخواست، نرخ خطا، latency، مصرف CPU)؛ برای داشبورد و هشدار. الگوهای RED (Rate، Errors، Duration) برای سرویس‌ها و USE (Utilization، Saturation، Errors) برای منابع.</li><li><strong>Trace:</strong> مسیر یک درخواست در سرویس‌های مختلف با spanها؛ برای پیدا کردن گلوگاه در معماری توزیع‌شده. ابزار: OpenTelemetry، Jaeger، Tempo.</li><li><strong>SLI/SLO/Error Budget:</strong> شاخص قابل اندازه‌گیری (مثلاً ۹۹.۹٪ درخواست‌های موفق در ماه یا p95 latency کمتر از ۳۰۰ms)؛ SLO هدف است؛ Error Budget بودجه‌ی مجاز خطاست. اگر بودجه تمام شد، اولویت به پایداری می‌رود و انتشارها محدود/محافظه‌کارانه می‌شوند.</li><li><strong>هشدار خوب:</strong> مبتنی بر نشانه‌های کاربر (نرخ خطا، کندی، شکست جریان خرید) نه هر پرش CPU؛ هر هشدار باید قابل اقدام و دارای runbook باشد.</li><li><strong>فرانت‌اند:</strong> RUM و Web Vitals، خطاهای JS، و همبستگی با trace بک‌اند تا تجربه‌ی خراب کاربر سریع پیدا شود.</li></ul>'
    },
    {
      id: 'devops-190',
      q: 'یک حادثه (Incident) در production رخ داده؛ مراحل مدیریت آن چیست؟ Postmortem چطور می‌نویسی؟',
      lvl: 'senior',
      tags: ['incident', 'postmortem', 'sre', 'on-call'],
      a: '<ol><li><strong>تشخیص و اعلام:</strong> از هشدار/گزارش کاربر بفهم؛ شدت را تعیین کن و یک نفر مسئول هماهنگی (incident commander) و یک نفر ارتباط با ذی‌نفعان مشخص کن.</li><li><strong>کاهش اثر (Mitigation) قبل از ریشه‌یابی:</strong> rollback به نسخه‌ی قبلی، خاموش کردن فیچرفلگ، ریدایرکت/کش، یا افزایش ظرفیت. هدف اول برگرداندن سرویس است.</li><li><strong>ارتباط:</strong> اطلاع‌رسانی شفاف و منظم (وضعیت، اثر، اقدام بعدی، زمان تخمینی) در کانال/صفحه‌ی status؛ از حدس و وعده‌ی بی‌پایه پرهیز کن.</li><li><strong>ریشه‌یابی:</strong> با لاگ، متریک، trace و تغییرات اخیر؛ یک نفر یادداشت‌بردار زمانی برای خط زمانی حادثه.</li><li><strong>رفع قطعی و پایش:</strong> بعد از کاهش اثر، اصلاح واقعی را منتشر و متریک‌ها را تا تثبیت زیر نظر بگیر.</li><li><strong>Postmortem بدون سرزنش:</strong> خط زمانی، اثر (کاربر/کسب‌وکار)، علت ریشه‌ای و عوامل کمک‌کننده، آنچه خوب کار کرد، و اقدام‌های اصلاحی با مالک و مهلت. تمرکز بر سیستم و فرایند باشد نه مقصر.</li><li><strong>پیگیری:</strong> اقدام‌ها را در backlog پیگیری کن؛ تست/هشدار جدید اضافه کن تا کلاس آن حادثه تکرار نشود؛ درس‌ها را با تیم به اشتراک بگذار.</li></ol>'
    },
    {
      id: 'devops-191',
      q: 'امنیت زیرساخت و زنجیره‌ی تأمین (Supply Chain) در پروژه‌های فرانت: چه کارهایی انجام می‌دهی؟',
      lvl: 'senior',
      tags: ['security', 'supply chain', 'dependencies', 'ci'],
      a: '<ul><li>قفل کردن نسخه‌ها با lockfile و استفاده از <code>npm ci</code> در CI؛ commit کردن lockfile.</li><li>بررسی آسیب‌پذیری‌ها با <code>npm audit</code> یا Dependabot/Renovate و به‌روزرسانی منظم؛ نگه داشتن تعداد وابستگی‌ها کم برای کاهش سطح حمله.</li><li>هشدار درباره‌ی تایپواسکواتینگ و بسته‌های مخرب: قبل از افزودن بسته، اعتبار نگه‌دارنده، تعداد دانلود، مخزن و آخرین به‌روزرسانی را بررسی کن؛ برای بسته‌های حساس نسخه را pin کن.</li><li>در CI: حداقل دسترسی <code>GITHUB_TOKEN</code>، تأیید دستی برای production، محافظت شاخه‌ی main، بررسی اجباری PR و اجازه‌ی push مستقیم ندادن؛ سکرت‌ها در محیط‌های محافظت‌شده.</li><li>هدرهای امنیتی سایت (CSP، HSTS، X-Content-Type-Options، Referrer-Policy، Permissions-Policy) و کوکی امن.</li><li>محدود کردن دسترسی‌ها با اصل حداقل امتیاز؛ کلیدهای API با محدودیت دامنه و انقضا؛ لاگ و مانیتور دسترسی غیرعادی.</li><li>برنامه‌ی پاسخ به رخداد برای لو رفتن کلید/بسته‌ی آلوده: چرخش کلیدها، بازسازی ایمیج‌ها، بررسی بیلدهای آلوده.</li></ul>'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'senior',
  icon: '🎤',
  title: 'رفتاری، منتورینگ و نقش سینیور',
  mod: 'فصل ۱۵',
  desc: 'سؤال‌های رفتاری با روش STAR، کار تیمی و بازبینی کد، منتورینگ، ارتباط و مستندسازی، و مسئولیت‌پذیری.',
  items: [
    {
      id: 'senior-192',
      q: 'خودت را معرفی کن (معرفی ۶۰ ثانیه‌ای).',
      lvl: 'junior',
      tags: ['behavioral', 'introduction', 'self intro'],
      a: '<p>یک ساختار ساده که در ۶۰ ثانیه جا می‌شود:</p><ol><li><strong>نقش و سابقه:</strong> «من ... هستم، X سال تجربه‌ی فرانت‌اند دارم و الان روی ... کار می‌کنم.»</li><li><strong>تخصص و دستاورد:</strong> دو مهارت کلیدی + یک دستاورد عددی یا پروژه‌ی شاخص («تمرکز من React و TypeScript است؛ در پروژه‌ی قبلی سرعت صفحه‌ی محصول را از ... به ... رساندم»).</li><li><strong>چرا این نقش/شرکت:</strong> یک جمله‌ی مشخص که نشان دهد درباره‌ی این تیم/محصول تحقیق کرده‌ای.</li></ol><p>تمرین کن بلند و با تایمر. از خواندن رزومه خط‌به‌خط، تعریف‌های کلی («من آدم سخت‌کوشی هستم»)، و داستان‌های غیرمرتبط پرهیز کن.</p>',
      tip: 'این اولین سؤال است و برداشت اول را می‌سازد. در پایانش یک قلاب بگذار تا مصاحبه‌گر سراغ بخش قوی تو برود.'
    },
    {
      id: 'senior-193',
      q: 'از یک چالش فنی سخت بگو و چطور حلش کردی. (STAR)',
      lvl: 'mid',
      tags: ['behavioral', 'star', 'problem solving'],
      a: '<p>این نمونه‌ی داستان «چالش فنی» است؛ بانک کامل داستان‌ها و روش آماده‌سازی در سؤال senior-205 و قالب کلی STAR در راهنمای مصاحبه آمده است. ساختار STAR را رعایت کن و یک داستان واقعی و مشخص بگو:</p><ul><li><strong>S (موقعیت):</strong> کوتاه: «صفحه‌ی داشبورد گزارش در مرورگرهای موبایل چند ثانیه طول می‌کشید و کاربران شکایت می‌کردند.»</li><li><strong>T (وظیفه):</strong> «مسئول بودم زمان بارگذاری را در بودجه‌ی مشخصی برسانم بدون تغییر رفتار محصول.»</li><li><strong>A (اقدام):</strong> چند قدم فنی روشن: اندازه‌گیری با Lighthouse و RUM، پیدا کردن ریشه (باندل حجیم و کتابخانه‌ی تاریخ و تصاویر بدون بهینه‌سازی)، تقسیم کد بر اساس مسیر، lazy کردن نمودار، جایگزینی کتابخانه، افزودن کش و preload تصویر اصلی، و افزودن بودجه‌ی حجم در CI.</li><li><strong>R (نتیجه):</strong> «LCP از ۴.۲ به ۱.۹ ثانیه رسید، باندل اولیه ۴۰٪ کم شد و نرخ پرش صفحه‌ی گزارش X٪ کاهش یافت.»</li></ul><p>پایان را به یادگیری وصل کن: «یاد گرفتم اول اندازه‌گیری کنم و برای هر تغییر معیار داشته باشم.» اگر عدد دقیق یادت نیست، تخمین صادقانه با توضیح تقریبی بده.</p>'
    },
    {
      id: 'senior-194',
      q: 'درباره‌ی یک اختلاف نظر یا تعارض با هم‌تیمی/مدیر بگو و چطور حلش کردی.',
      lvl: 'mid',
      tags: ['behavioral', 'conflict', 'teamwork', 'star'],
      a: '<p>این نمونه‌ی داستان «تعارض» است؛ بقیه‌ی داستان‌های آماده را از بانک سؤال senior-205 بردار. مصاحبه‌گر می‌خواهد ببیند با تعارض چه می‌کنی، نه این‌که هیچ‌وقت تعارض نداشته‌ای. نمونه‌ی ساختار:</p><ul><li><strong>موقعیت:</strong> «در انتخاب کتابخانه‌ی مدیریت فرم اختلاف داشتیم؛ من از راه‌حل A دفاع می‌کردم و همکار ارشد از B.»</li><li><strong>وظیفه:</strong> «باید تصمیم می‌گرفتیم بدون این‌که تیم دو دسته شود یا پروژه عقب بیفتد.»</li><li><strong>اقدام:</strong> «به‌جای بحث سلیقه‌ای، معیارهای تیم را نوشتم (حجم باندل، منحنی یادگیری، نگه‌داری)؛ برای هر دو یک واکاوی کوچک روی یک فرم واقعی انجام دادم، نتیجه را در جلسه‌ی ۱۵ دقیقه‌ای ارائه دادم و نظر دو نفر دیگر را هم پرسیدم. در نهایت B را انتخاب کردیم چون برای فرم‌های ما بهتر بود و من هم پذیرفتم و پیشنهاد دادم یک راهنمای مهاجرت کوچک بنویسم.»</li><li><strong>نتیجه:</strong> «تصمیم با اجماع گرفته شد، زمان کمتری صرف بحث شد و بعد از یک ماه با داده‌ی واقعی دیدیم انتخاب درستی بود؛ رابطه‌ی کاری‌ام هم بهتر شد چون روی داده تمرکز کردیم نه برنده‌شدن.»</li></ul><p>از بدگویی، سرزنش و «من راست می‌گفتم» پرهیز کن؛ حتی اگر در نهایت نظر طرف مقابل درست بود، نشان بده چطور به آن رسیدید.</p>'
    },
    {
      id: 'senior-195',
      q: 'از یک اشتباه یا شکست کاری بگو و چه چیزی از آن یاد گرفتی.',
      lvl: 'mid',
      tags: ['behavioral', 'failure', 'learning', 'star'],
      a: '<p>این نمونه‌ی داستان «اشتباه و یادگیری» است؛ بقیه‌ی داستان‌های آماده را از بانک سؤال senior-205 بردار. اشتباه واقعی و قابل‌قبول (نه «کمال‌گرایی» یا «زیادی کار می‌کنم») انتخاب کن و سه چیز را نشان بده: مسئولیت‌پذیری، تحلیل، و تغییر رفتار پس از آن.</p><ul><li><strong>موقعیت:</strong> «در انتشار یک قابلیت، تغییر دیتابیس/فرمتی را بدون سازگاری عقب‌رو منتشر کردم و بخشی از کاربران نسخه‌ی قبلی خطا گرفتند.»</li><li><strong>اقدام جبران:</strong> «فوراً بررسی کردم، نسخه‌ی قبلی را برگرداندم، در کانال تیم اطلاع دادم و مستند حادثه را نوشتم؛ بعد در ۲۴ ساعت رفع را با سازگاری کامل منتشر کردیم.»</li><li><strong>یادگیری:</strong> «یاد گرفتم تغییرات داده و API باید سازگار عقب‌رو باشند یا با فیچرفلگ/مرحله‌بندی منتشر شوند؛ از آن به بعد بخشی از چک‌لیست بازبینی کد و انتشار شد و بعداً مانع یک مشکل مشابه در تیم شدم.»</li><li><strong>نتیجه:</strong> «زمان خرابی کوتاه ماند چون برگشت‌پذیری آماده داشتیم؛ و آن چک‌لیست بعداً به بخشی از روند تیم تبدیل شد.»</li></ul>'
    },
    {
      id: 'senior-196',
      q: 'دستاوردی که به آن افتخار می‌کنی چیست؟ (با عدد و نقش خودت)',
      lvl: 'mid',
      tags: ['behavioral', 'achievement', 'star', 'impact'],
      a: '<p>این نمونه‌ی داستان «دستاورد» است؛ بقیه‌ی داستان‌های آماده را از بانک سؤال senior-205 بردار. یک دستاورد که تأثیر قابل اندازه‌گیری داشته باشد انتخاب کن و نقش خودت را دقیق جدا کن از کار تیم:</p><ul><li>«یک دیزاین‌سیستم کوچک برای ۳ اپ داخلی راه انداختم: ۲۵ کامپوننت پایه، توکن‌های مشترک و Storybook. با تیم طراحی هفته‌ای یک جلسه‌ی بازبینی داشتم و مهاجرت تیم‌ها را مرحله‌ای برگزار کردم.»</li><li>«نتیجه: زمان ساخت یک صفحه‌ی جدید حدود ۳۰٪ کم شد، ناهماهنگی‌های ظاهری در QA کاهش پیدا کرد و دو تیم دیگر هم شروع به استفاده کردند.»</li><li>اگر داده‌ی عددی نداری، از مقیاس و دامنه بگو: «تعداد کاربران/تیم‌ها، مدت زمان، کاهش باگ یا زمان انتشار».</li><li>در پایان به چیزی که یاد گرفتی اشاره کن: «یاد گرفتم پذیرش یک ابزار مشترک به‌اندازه‌ی ساختنش مهم است و باید اول با یک تیم کوچک موفقیت را نشان داد.»</li></ul>'
    },
    {
      id: 'senior-197',
      q: 'وقتی با یک هم‌تیمی یا مدیر درباره‌ی حجم کار اختلاف داری یا بیش از ظرفیت کار به تو می‌دهند چه می‌کنی؟',
      lvl: 'mid',
      tags: ['behavioral', 'prioritization', 'communication', 'stress'],
      a: '<ul><li>ابتدا شفاف می‌کنم: اولویت‌ها کدام‌اند و چه چیزی را می‌توانیم جابه‌جا یا حذف کنیم؟ به‌جای «نمی‌توانم» روی «اگر این را اول انجام دهم، آن‌یکی عقب می‌افتد؛ کدام مهم‌تر است؟» کار می‌کنم.</li><li>برآورد واقع‌بینانه با فرض‌های روشن می‌دهم (مثلاً با شکستن کار به بخش‌ها و اعلام ریسک‌ها) و زودتر از موعد هشدار می‌دهم که محتمل است تاریخ عقب بیفتد.</li><li>اگر موردی به‌طور مکرر اتفاق افتد، درباره‌ی ریشه‌ی مسئله (کمبود نیرو، اولویت‌های متعارض، جلسات زیاد) با مدیر صحبت می‌کنم و راه‌حل پیشنهاد می‌دهم.</li><li>در داستان STAR باید نتیجه‌ی مشخص ذکر شود: چه چیزی واقعاً تحویل شد، چه چیزی حذف/به تعویق افتاد و چه توافقی با ذی‌نفعان گرفتی.</li></ul>'
    },
    {
      id: 'senior-198',
      q: 'بازخورد (Feedback) چطور می‌دهی و چطور دریافت می‌کنی؟',
      lvl: 'senior',
      tags: ['behavioral', 'feedback', 'mentoring', 'communication'],
      a: '<ul><li><strong>دادن بازخورد:</strong> خاص و مبتنی بر رفتار قابل مشاهده، نه قضاوت شخصیت؛ سریع و نزدیک به رخداد؛ با احترام و در جای مناسب (خصوصی برای انتقاد، عمومی برای قدردانی). الگو: «وقتی در جلسه‌ی ... این اتفاق افتاد، اثرش ... بود؛ پیشنهادم برای بار بعد ... است. نظر تو چیست؟»</li><li><strong>دریافت بازخورد:</strong> گوش کن، سؤال بپرس تا دقیق بفهمی، از خودت دفاع نکن و تشکر کن؛ بعد تصمیم بگیر چه چیزی را تغییر می‌دهی و اگر لازم است بعداً پیگیری کن.</li><li><strong>بازخورد به مدیر:</strong> در جلسه‌های یک‌به‌یک، هم درباره‌ی کارهایی که خوب پیش می‌رود و هم چیزهایی که مانع توست صحبت کن؛ با داده و مثال.</li><li><strong>فرهنگ تیم:</strong> اگر کسی بازخورد داد، قدردانی کن؛ بازخورد مستقیم و زودهنگام بهتر از انبار کردن و انفجار در بازبینی سالانه است.</li></ul>'
    },
    {
      id: 'senior-199',
      q: 'بازبینی کد (Code Review) خوب چه ویژگی‌هایی دارد؟ به چه چیزهایی توجه می‌کنی؟',
      lvl: 'senior',
      tags: ['code review', 'collaboration', 'quality'],
      a: '<ul><li><strong>هدف:</strong> بالا بردن کیفیت و اشتراک دانش، نه اثبات برتری؛ لحن مؤدبانه و پیشنهادی («این‌جا می‌شود ...» به‌جای «این غلط است»). تمایز نظر شخصی از مشکل واقعی و برچسب‌گذاری ( blocker / suggestion / nit ).</li><li><strong>PR کوچک:</strong> بررسی PRهای کوچک سریع‌تر و دقیق‌تر است؛ بهتر است بازبین‌ها زودتر (قبل از کامل شدن) هم نظر بدهند.</li><li><strong>چه چیزهایی را بررسی می‌کنم:</strong> درستی منطق و حالت‌های مرزی، خوانایی و نام‌گذاری، تایپ‌ها و مدیریت خطا، عملکرد (رندر اضافی، حلقه‌های سنگین، باندل)، دسترس‌پذیری، امنیت (ورودی کاربر، مجوزها)، تست‌های کافی، و هم‌راستایی با معماری و الگوهای تیم.</li><li>برای مسائل تکرارشونده، به‌جای کامنت‌های پراکنده قانون linter یا راهنمای تیم اضافه کن.</li><li>سؤال بپرس و فرض نکن نیت نویسنده را می‌دانی؛ اگر تغییر بزرگی لازم است، جلسه‌ی کوتاه بهتر از زنجیره‌ی ۳۰ کامنت است.</li><li>به‌عنوان نویسنده: توضیح PR را روشن بنویس، خودت اول بازبینی کن، کامنت‌ها را با احترام جواب بده و در صورت توافق اعمال کن.</li></ul>'
    },
    {
      id: 'senior-200',
      q: 'منتورینگ: چطور یک توسعه‌دهنده‌ی جونیور را رشد می‌دهی؟',
      lvl: 'senior',
      tags: ['mentoring', 'senior', 'growth', 'leadership'],
      a: '<ul><li><strong>شناخت و هدف:</strong> اول بفهم کجا قوی است و چه چیزی را می‌خواهد یاد بگیرد؛ هدف‌های کوچک و قابل اندازه‌گیری با او تعیین کن.</li><li><strong>یادگیری با انجام کار واقعی:</strong> کارهای چالشی اما امن بده (با محدوده‌ی روشن و پشتیبانی)، به‌جای توضیح تئوری صرف. اگر گیر کرد، اول سؤال بپرس تا خودش به جواب برسد.</li><li><strong>بازبینی کد آموزشی:</strong> در کامنت‌ها «چرا» را توضیح بده، راهنما و منبع بده و از تحویل دادن جواب آماده پرهیز کن؛ گاهی جفت‌برنامه‌نویسی کن.</li><li><strong>فضای امن برای اشتباه:</strong> اشتباه را به‌عنوان فرصت یادگیری ببین؛ در جلسه‌های یک‌به‌یک منظم بازخورد سازنده و قدردانی بده.</li><li><strong>الگوی رفتاری:</strong> خودت خوب مستند کن، کارت را بازبینی پذیر تحویل بده و در جلسات تصمیم‌گیری شفاف فکر کن؛ رفتار تو بیشترین تأثیر را دارد.</li><li><strong>سنجش رشد:</strong> هر چند هفته پیشرفت را مرور کن؛ مسئولیت‌ها را تدریجی زیاد کن (از یک بخش کوچک تا مالکیت کامل) و اجازه بده در جلسات ارائه دهد.</li></ul>'
    },
    {
      id: 'senior-201',
      q: 'یک تصمیم فنی مهم را چطور به ذی‌نفعان غیرفنی توضیح می‌دهی؟',
      lvl: 'senior',
      tags: ['communication', 'stakeholders', 'senior'],
      a: '<ul><li>با <strong>نتیجه و اثر کسب‌وکار</strong> شروع کن، نه با نام فناوری: «این کار زمان بارگذاری صفحه‌ی خرید را نصف می‌کند و نرخ رها کردن سبد را کم می‌کند» به‌جای «می‌خواهیم باندلر را عوض کنیم».</li><li>گزینه‌ها را در حد ۲–۳ با هزینه و سود کوتاه بگو (زمان، ریسک، هزینه‌ی نگه‌داری، تأثیر روی تیم) و توصیه‌ی خودت را با دلیل روشن بده.</li><li>زبان ساده و بدون اصطلاح؛ از تشبیه و عدد استفاده کن و جزئیات فنی را به پیوست/جلسه‌ی فنی جدا کن.</li><li>ریسک‌ها و برنامه‌ی جبران را شفاف بگو تا اعتماد ساخته شود؛ بگو چه زمانی نتیجه دیده می‌شود و چطور اندازه‌گیری می‌شود.</li><li>در پایان تصمیم، مالک و زمان‌بندی را مشخص کن و در نوشته ثبت کن تا همه یک برداشت داشته باشند.</li></ul>'
    },
    {
      id: 'senior-202',
      q: 'چطور یک تصمیم فنی مهم را مستند می‌کنی؟ (RFC یا ADR)',
      lvl: 'senior',
      tags: ['documentation', 'rfc', 'adr', 'senior'],
      a: '<p>سند تصمیم (ADR) یا RFC کوتاه چند بخش دارد:</p><ul><li><strong>عنوان و وضعیت:</strong> «استفاده از TanStack Query برای state سرور — پذیرفته‌شده» با تاریخ.</li><li><strong>زمینه و مسئله:</strong> وضعیت فعلی، دردها و محدودیت‌ها (ساده و بدون راه‌حل).</li><li><strong>گزینه‌ها:</strong> حداقل دو گزینه با مزایا/معایب واقعی.</li><li><strong>تصمیم و دلیل:</strong> گزینه‌ی انتخابی و معیارهایی که به آن وزن دادیم.</li><li><strong>پیامدها:</strong> اثر روی تیم، هزینه‌ها، ریسک‌ها، مهاجرت و اینکه بعداً چه چیزی را باید دوباره بررسی کنیم.</li><li><strong>جمع‌بندی بازخورد:</strong> برای RFC نظر تیم را در مدت مشخص جمع کن، تغییرات را ثبت کن و نسخه‌ی نهایی را در مخزن/ویکی نگه دار.</li></ul><p>مستند خوب کوتاه و قابل خواندن است؛ هدفش ثبت «چرا» است نه فرار از تصمیم‌گیری.</p>'
    },
    {
      id: 'senior-203',
      q: 'در ۹۰ روز اول یک نقش جدید چه برنامه‌ای داری؟ و از مصاحبه‌گر چه می‌پرسی؟',
      lvl: 'senior',
      tags: ['career', 'onboarding', 'questions', 'senior'],
      a: '<p><strong>۹۰ روز اول:</strong></p><ul><li><strong>روز ۱–۳۰ (یادگیری):</strong> راه‌اندازی محیط، خواندن معماری و مستندات، پیاده کردن یک تغییر کوچک، جلسه با اعضای کلیدی و ذی‌نفعان، فهمیدن فرایند انتشار و معیارهای موفقیت.</li><li><strong>روز ۳۱–۶۰ (مشارکت):</strong> تحویل قابلیت‌های کوچک تا متوسط با کیفیت، بازبینی کد دیگران، شناسایی یک مشکل/بهبود کوچک و پیشنهاد راه‌حل.</li><li><strong>روز ۶۱–۹۰ (اثر):</strong> مالکیت یک بخش، بهبود قابل اندازه‌گیری (سرعت، پایداری، تجربه‌ی توسعه)، مستندسازی و دریافت بازخورد از مدیر.</li></ul><p><strong>سؤال‌های خوب از مصاحبه‌گر:</strong> انتظار موفقیت در ۶ ماه اول چیست؟ بزرگ‌ترین چالش فنی تیم الان چیست؟ فرایند بازبینی کد و انتشار چطور است؟ چطور تصمیم‌های فنی گرفته می‌شود؟ فرصت رشد و بازخورد چطور است؟ و «قدم‌های بعدی و زمان بازخورد چیست؟»</p>',
      tip: 'در مصاحبه سؤال‌هایت را از قبل یادداشت کن؛ پرسیدن سؤال درست به‌اندازه‌ی جواب دادن مهم است.'
    },
    {
      id: 'senior-204',
      q: 'چرا باید تو را استخدام کنیم؟ و چرا این شرکت/نقش؟',
      lvl: 'junior',
      tags: ['behavioral', 'motivation', 'closing'],
      a: '<p>این سؤال فرصت جمع‌بندی است، نه تعریف کلی از خودت. سه بخش کوتاه:</p><ol><li><strong>تطابق:</strong> دو یا سه نیاز اصلی شرح شغل را نام ببر و نشان بده با تجربه/مهارت تو جور است (با یک مثال کوتاه: «برای نیاز به طراحی کامپوننت‌های قابل استفاده‌ی مجدد، در پروژه‌ی قبل ...»).</li><li><strong>تمایز:</strong> یک ویژگی که تو را متفاوت می‌کند: یادگیری سریع با شاهد، تجربه‌ی دامنه‌ی مرتبط، مهارت حل مسئله یا همکاری.</li><li><strong>انگیزه‌ی مشخص:</strong> چرا این محصول/تیم؟ به چیزی اشاره کن که واقعاً بررسی کرده‌ای (محصول، چالش فنی، فرهنگ، مرحله‌ی رشد).</li></ol><p>از اغراق، مقایسه‌ی منفی با دیگران و جواب‌های کلی («چون شرکت خوبی است») پرهیز کن.</p>'
    },
    {
      id: 'senior-205',
      q: 'سؤال‌های رفتاری را چطور برای هر مصاحبه آماده می‌کنی؟ چه داستان‌هایی باید همیشه آماده داشته باشی؟',
      lvl: 'mid',
      tags: ['behavioral', 'preparation', 'star'],
      a: '<p>این سؤال روش آماده‌سازی و چک‌لیست بانک داستان‌هاست، نه یک داستان دیگر؛ نمونه‌ی آماده‌ی چهار داستان اول در سؤال‌های senior-193 تا senior-196 و قالب کلی STAR در راهنمای مصاحبه آمده است. شش تا هشت داستان واقعی بنویس و هر کدام را در دو سه جمله STAR آماده کن؛ بعد برای هر سؤال، داستان مناسب را انتخاب و کمی تنظیم کن:</p><ul><li>چالش فنی سخت و حل آن (تفکر تحلیلی و پشتکار).</li><li>اختلاف نظر و مدیریت آن (همکاری و ارتباط).</li><li>اشتباه و یادگیری (مسئولیت‌پذیری و رشد).</li><li>دستاورد با عدد (اثرگذاری و مالکیت).</li><li>مدیریت اولویت‌ها تحت فشار زمانی (تصمیم‌گیری).</li><li>کمک به هم‌تیمی / منتورینگ یا انتقال دانش (کار تیمی و رهبری).</li><li>یادگیری سریع یک فناوری جدید برای پروژه (یادگیری).</li><li>رد کردن یا پذیرفتن یک پیشنهاد/تغییر دشوار (انعطاف و بلوغ).</li></ul><p>برای هر داستان: نقش خودت را روشن بگو («من ... کردم» نه «ما ... کردیم»)، نتیجه را عددی یا مشخص کن، و از داستان‌های تکراری برای همه‌ی سؤال‌ها استفاده نکن.</p>'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'coding',
  icon: '💻',
  title: 'چالش‌های کدنویسی مصاحبه (با پاسخ)',
  mod: 'تمرین عملی',
  desc: 'پیاده‌سازی‌های کلاسیک مصاحبه‌ی فرانت‌اند با کد کامل: debounce، کلون عمیق، curry، Promise.all، LRU، EventEmitter و ... .',
  items: [
    {
      id: 'coding-206',
      q: 'Debounce را پیاده کن (با امکان cancel). تفاوتش با throttle چیست؟',
      lvl: 'junior',
      tags: ['coding', 'debounce', 'javascript'],
      a: '<pre data-lang="js"><code>function debounce(fn, delay = 300) {\n  let timer = null;\n  function debounced(...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() =&gt; {\n      timer = null;\n      fn.apply(this, args);\n    }, delay);\n  }\n  debounced.cancel = () =&gt; { clearTimeout(timer); timer = null; };\n  return debounced;\n}\n\n// استفاده در React: تابع debounced باید بین رندرها پایدار بماند،\n// وگرنه هر رندر یک debounce تازه می‌سازد و تایمر قبلی گم می‌شود\nconst fetchRef = useRef(fetchResults);\nfetchRef.current = fetchResults;\nconst debouncedSearch = useMemo(\n  () =&gt; debounce((q) =&gt; fetchRef.current(q), 300),\n  []\n);\nuseEffect(() =&gt; { debouncedSearch(query); }, [query, debouncedSearch]);\nuseEffect(() =&gt; () =&gt; debouncedSearch.cancel(), [debouncedSearch]);</code></pre><p><strong>Debounce:</strong> تا وقتی رویدادها پشت سر هم‌اند اجرا نمی‌کند و بعد از سکوت یک بار اجرا می‌شود (جست‌وجوی تایپی). <strong>Throttle:</strong> حداکثر یک بار در هر بازه اجرا می‌کند (اسکرول، resize). نکته: <code>this</code> و آرگومان‌ها را با <code>apply</code> نگه دار و برای استفاده‌ی چندباره تابع جدید بساز. زاویه‌ی این سؤال پیاده‌سازی و cancel و الگوی درست React است؛ تفاوت مفهومی debounce و throttle در سؤال js-advanced-71 آمده است.</p>'
    },
    {
      id: 'coding-207',
      q: 'یک کپی عمیق (deepClone) بنویس که Date، آرایه، شیء و ارجاع‌های چرخه‌ای را مدیریت کند.',
      lvl: 'mid',
      tags: ['coding', 'deep clone', 'javascript'],
      a: '<pre data-lang="js"><code>function deepClone(value, seen = new WeakMap()) {\n  if (value === null || typeof value !== "object") return value;\n  if (seen.has(value)) return seen.get(value);\n  if (value instanceof Date) {\n    const out = new Date(value);\n    seen.set(value, out); // تا مرجع مشترک Date در دو جا، یک کلون بماند\n    return out;\n  }\n  if (value instanceof RegExp) {\n    const out = new RegExp(value.source, value.flags);\n    out.lastIndex = value.lastIndex;\n    seen.set(value, out);\n    return out;\n  }\n  if (value instanceof ArrayBuffer) {\n    const out = value.slice(0);\n    seen.set(value, out);\n    return out;\n  }\n  if (ArrayBuffer.isView(value)) { // TypedArray و DataView\n    const buffer = deepClone(value.buffer, seen);\n    const out = value instanceof DataView\n      ? new DataView(buffer, value.byteOffset, value.byteLength)\n      : new value.constructor(buffer, value.byteOffset, value.length);\n    seen.set(value, out);\n    return out;\n  }\n  if (value instanceof Map) {\n    const out = new Map();\n    seen.set(value, out);\n    value.forEach((v, k) =&gt; out.set(deepClone(k, seen), deepClone(v, seen)));\n    return out;\n  }\n  if (value instanceof Set) {\n    const out = new Set();\n    seen.set(value, out);\n    value.forEach(v =&gt; out.add(deepClone(v, seen)));\n    return out;\n  }\n  if (Array.isArray(value)) {\n    const out = [];\n    seen.set(value, out);\n    value.forEach((v, i) =&gt; { out[i] = deepClone(v, seen); });\n    return out;\n  }\n  const out = Object.create(Object.getPrototypeOf(value));\n  seen.set(value, out);\n  for (const key of Reflect.ownKeys(value)) {\n    const desc = Object.getOwnPropertyDescriptor(value, key);\n    if (desc &amp;&amp; "value" in desc) desc.value = deepClone(value[key], seen);\n    Object.defineProperty(out, key, desc);\n  }\n  return out;\n}</code></pre><p>در مصاحبه می‌توانی نسخه‌ی ساده‌تر (بدون Map/Set/Descriptor) بنویسی و بعد بگویی برای حالت‌های پیچیده‌تر <code>structuredClone</code> در مرورگرهای مدرن وجود دارد (توابع و DOM را پشتیبانی نمی‌کند). WeakMap برای حل چرخه‌ها و حفظ اشتراک مرجع ضروری است و باید برای Date و RegExp هم قبل از برگرداندن ثبت شود، وگرنه <code>{a: d, b: d}</code> بعد از کلون دو Date جدا می‌شود. TypedArray هم شاخه‌ی جدا می‌خواهد؛ مسیر عمومی شیء برایش کلونی بدون buffer داخلی می‌سازد که خواندن <code>.length</code> رویش خطا می‌دهد.</p>'
    },
    {
      id: 'coding-208',
      q: 'flatten عمیق یک آرایه و حذف تکراری‌ها را پیاده کن.',
      lvl: 'junior',
      tags: ['coding', 'array', 'recursion', 'flatten'],
      a: '<pre data-lang="js"><code>function flatten(arr, depth = Infinity) {\n  const out = [];\n  for (const item of arr) {\n    if (Array.isArray(item) &amp;&amp; depth &gt; 0) out.push(...flatten(item, depth - 1));\n    else out.push(item);\n  }\n  return out;\n}\n\n// نسخه‌ی تک‌خطی\nconst flat = arr =&gt; arr.flat(Infinity);\n\n// یکتا کردن با حفظ ترتیب\nconst unique = arr =&gt; [...new Set(arr)];\n\n// یکتا کردن اشیاء بر اساس کلید بدون ملحق کردن با copy\nconst uniqueBy = (arr, key) =&gt; {\n  const seen = new Set();\n  return arr.filter(x =&gt; (seen.has(x[key]) ? false : seen.add(x[key])));\n};</code></pre><p>پیچیدگی زمان O(n) برای پیمایش همه‌ی عناصر و حافظه O(n) برای خروجی. اگر آرایه شامل آرایه‌ی خیلی عمیق باشد، نسخه‌ی بازگشتی ممکن است به سقف استک بخورد؛ می‌توان از پشته‌ی صریح استفاده کرد. در Set برای اشیاء بر اساس مرجع مقایسه می‌شود، نه محتوا.</p>'
    },
    {
      id: 'coding-209',
      q: 'تابع curry را پیاده کن که هم با فراخوانی کامل و هم مرحله‌به‌مرحله کار کند.',
      lvl: 'mid',
      tags: ['coding', 'curry', 'closure'],
      a: '<pre data-lang="js"><code>function curry(fn) {\n  return function curried(...args) {\n    if (args.length &gt;= fn.length) return fn.apply(this, args);\n    return (...rest) =&gt; curried.apply(this, [...args, ...rest]);\n  };\n}\n\nconst add = (a, b, c) =&gt; a + b + c;\nconst curriedAdd = curry(add);\ncurriedAdd(1)(2)(3); // 6\ncurriedAdd(1, 2)(3); // 6\ncurriedAdd(1)(2, 3); // 6\ncurriedAdd(1, 2, 3); // 6</code></pre><p>نکته‌ها: <code>fn.length</code> تعداد پارامترهای تعریف‌شده (قبل از اولین مقدار پیش‌فرض یا rest) است. نسخه‌ی «curry دلخواه» ممکن است جای <code>fn.length</code> از یک آرگومان placeholder (مثل <code>curry.placeholder</code>) پشتیبانی کند. کاربرد: پارسیال کردن تابع‌های چندآرگومانی مثل <code>curry(add)(1)</code> برای استفاده‌ی مجدد.</p>'
    },
    {
      id: 'coding-210',
      q: 'memoize را با پشتیبانی از کلیدهای پیچیده (شیء) بنویس.',
      lvl: 'mid',
      tags: ['coding', 'memoize', 'cache'],
      a: '<pre data-lang="js"><code>function serialize(value) {\n  // کلید تایپ‌دار: 1 و "1" و null و "null" نباید برخورد کنند\n  if (value === null) return "null";\n  if (value === undefined) return "undefined";\n  const t = typeof value;\n  if (t === "number") return "num:" + (Object.is(value, -0) ? "-0" : String(value));\n  if (t === "string") return "str:" + JSON.stringify(value);\n  if (t === "boolean" || t === "bigint") return t + ":" + String(value);\n  if (value instanceof Date) return "date:" + value.getTime();\n  if (Array.isArray(value)) return "arr:[" + value.map(serialize).join(",") + "]";\n  if (t === "object") {\n    // مرتب‌سازی کلیدها تا {a:1,b:2} و {b:2,a:1} یک کلید بگیرند\n    const keys = Object.keys(value).sort();\n    return "obj:{" + keys.map(k =&gt; JSON.stringify(k) + ":" + serialize(value[k])).join(",") + "}";\n  }\n  throw new TypeError("memoize: آرگومان تابع/Symbol قابل سریال‌سازی نیست");\n}\nfunction memoize(fn) {\n  const cache = new Map();\n  return function (...args) {\n    const key = JSON.stringify(args.map(serialize));\n    if (cache.has(key)) return cache.get(key);\n    const result = fn.apply(this, args);\n    cache.set(key, result);\n    return result;\n  };\n}\n\nconst slowSquare = memoize(n =&gt; { for (let i = 0; i &lt; 1e7; i++); return n * n; });</code></pre><p>نکته‌ی اصلی همین کلید تایپ‌دار است: با <code>join("|")</code> ساده، <code>f(1, "2")</code> و <code>f("1", 2)</code> یک کلید می‌گیرند و دومی جواب اولی را برمی‌گرداند؛ همین برخورد برای null و "null" و undefined و "undefined" هم رخ می‌دهد. محدودیت این نسخه: ارجاع چرخه‌ای و کلاس‌های خاص (Map/Set) را پوشش نمی‌دهد و برای آرگومان شیئیِ هویتی، Map تودرتو یا WeakMap انتخاب درست‌تری است. اگر تابع async است، Promise را کش کن ولی خطاها را نگیر (وگرنه شکست ماندگار می‌شود). برای محدود کردن حافظه از LRU استفاده کن.</p>'
    },
    {
      id: 'coding-211',
      q: 'Promise.all را از صفر پیاده کن.',
      lvl: 'mid',
      tags: ['coding', 'promise', 'promise.all'],
      a: '<pre data-lang="js"><code>function promiseAll(iterable) {\n  return new Promise((resolve, reject) =&gt; {\n    const items = Array.from(iterable);\n    const results = new Array(items.length);\n    let remaining = items.length;\n    if (remaining === 0) return resolve(results);\n    items.forEach((item, index) =&gt; {\n      Promise.resolve(item).then(value =&gt; {\n        results[index] = value; // ترتیب اصلی حفظ می‌شود\n        remaining--;\n        if (remaining === 0) resolve(results);\n      }, reject); // اولین خطا کل promise را reject می‌کند\n    });\n  });\n}</code></pre><p>نکته‌های مهم: ورودی می‌تواند هر iterable باشد، مقادیر غیر Promise هم باید پشتیبانی شوند (<code>Promise.resolve(item)</code>)، خروجی آرایه‌ای با ترتیب اصلی است نه ترتیب اتمام، و آرایه‌ی خالی بلافاصله resolve می‌شود. برای نسخه‌ی allSettled، خطا را به <code>{status: "rejected", reason}</code> و موفق را به <code>{status: "fulfilled", value}</code> تبدیل کن و هر دو را در آرایه بگذار.</p>'
    },
    {
      id: 'coding-212',
      q: 'تابعی بنویس که یک کار async را با تلاش دوباره و تأخیر فزاینده (retry with backoff) اجرا کند.',
      lvl: 'mid',
      tags: ['coding', 'async', 'retry', 'backoff'],
      a: '<pre data-lang="js"><code>function sleep(ms) { return new Promise(r =&gt; setTimeout(r, ms)); }\n\nasync function retry(fn, { retries = 3, baseDelay = 300, factor = 2 } = {}) {\n  let lastError;\n  for (let attempt = 0; attempt &lt;= retries; attempt++) {\n    try {\n      return await fn(attempt);\n    } catch (err) {\n      lastError = err;\n      if (attempt === retries) break;\n      // jitter تصادفی برای جلوگیری از هجوم هم‌زمان\n      const delay = baseDelay * Math.pow(factor, attempt) + Math.random() * 100;\n      await sleep(delay);\n    }\n  }\n  throw lastError;\n}\n\nconst data = await retry(() =&gt; fetchSomething(), { retries: 3 });</code></pre><p>برای کارهای واقعی: خطاهای ۴xx (به‌جز ۴۲۹) را دوباره تلاش نکن، عملیات باید idempotent باشد یا سرور Idempotency-Key بگیرد، و در نهایت خطا را به لایه‌ی UI بده تا پیام مناسب نشان دهد. گاهی خوب است تأخیر را از هدر <code>Retry-After</code> بخوانی.</p>'
    },
    {
      id: 'coding-213',
      q: 'یک LRU Cache با ظرفیت محدود پیاده کن (get و put در O(1)).',
      lvl: 'mid',
      tags: ['coding', 'lru', 'cache', 'data structures'],
      a: '<pre data-lang="js"><code>class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    this.map = new Map(); // ترتیب درج را حفظ می‌کند\n  }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const value = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, value); // به انتهای «اخیراً استفاده‌شده» منتقل می‌شود\n    return value;\n  }\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size &gt; this.capacity) {\n      const oldest = this.map.keys().next().value;\n      this.map.delete(oldest);\n    }\n  }\n}</code></pre><p>چرا O(1)؟ Map ترتیب درج را نگه می‌دارد و حذف/درج/جست‌وجو میانگین O(1) است؛ برای ایده‌ی کلاسیک می‌توان با «لیست پیوندی دوطرفه + جدول هش» هم توضیح داد. پیچیدگی حافظه O(capacity). در مصاحبه معمولاً می‌پرسند «اگر بخواهیم TTL هم داشته باشیم؟» — می‌توانی زمان انقضا را کنار مقدار ذخیره و در get بررسی کنی.</p>'
    },
    {
      id: 'coding-214',
      q: 'EventEmitter ساده با on، off، once و emit پیاده کن.',
      lvl: 'mid',
      tags: ['coding', 'event emitter', 'pubsub'],
      a: '<pre data-lang="js"><code>class EventEmitter {\n  constructor() { this.listeners = new Map(); }\n  on(event, fn) {\n    if (!this.listeners.has(event)) this.listeners.set(event, []);\n    this.listeners.get(event).push(fn);\n    return () =&gt; this.off(event, fn);\n  }\n  once(event, fn) {\n    const wrapper = (...args) =&gt; { this.off(event, wrapper); fn(...args); };\n    wrapper.original = fn; // تا off با تابع اصلی هم پیدایش کند\n    return this.on(event, wrapper);\n  }\n  off(event, fn) {\n    const list = this.listeners.get(event);\n    if (!list) return;\n    this.listeners.set(event, list.filter(f =&gt; f !== fn &amp;&amp; f.original !== fn));\n  }\n  emit(event, ...args) {\n    const list = this.listeners.get(event);\n    if (!list) return;\n    const errors = [];\n    for (const fn of [...list]) { // کپی برای امنیت اگر listener تغییر کند\n      try { fn(...args); } catch (err) { errors.push(err); }\n    }\n    if (errors.length) throw errors[0]; // بعد از اجرای همه، اولین خطا بالا می‌آید\n  }\n}</code></pre><p>نکته‌ها: snapshot گرفتن از آرایه در emit تا حذف/افزودن listener در حین انتشار مشکل ایجاد نکند؛ برگرداندن تابع unsubscribe از on الگوی تمیز و رایج در React است؛ خطای یک listener نباید بقیه را متوقف کند، پس دور هر کدام try/catch هست و اولین خطا بعد از اجرای همه پرتاب می‌شود. تله‌ی کلاسیک once هم این است که wrapper ثبت می‌شود؛ بدون نگه‌داشتن ارجاع تابع اصلی روی wrapper، <code>off(event, fn)</code> چیزی حذف نمی‌کند.</p>'
    },
    {
      id: 'coding-215',
      q: 'groupBy را پیاده کن (گروه‌بندی آرایه بر اساس تابع کلید) و یک مثال از کاربردش بزن.',
      lvl: 'junior',
      tags: ['coding', 'array', 'reduce', 'groupby'],
      a: '<pre data-lang="js"><code>function groupBy(items, getKey) {\n  const out = Object.create(null); // بدون prototype: کلید "__proto__" هم امن است\n  for (const item of items) {\n    const key = String(getKey(item));\n    (out[key] ||= []).push(item);\n  }\n  return out;\n}\n\nconst orders = [\n  { id: 1, status: "paid", total: 120 },\n  { id: 2, status: "pending", total: 80 },\n  { id: 3, status: "paid", total: 45 },\n];\nconst byStatus = groupBy(orders, o =&gt; o.status);\n// { paid: [{...}, {...}], pending: [{...}] }\n\n// در مرورگرهای جدید:\nconst native = Object.groupBy(orders, o =&gt; o.status);</code></pre><p>پیچیدگی زمان O(n) و حافظه O(n + k). مراقب prototype pollution باش: با <code>const out = {}</code> کلید <code>"__proto__"</code> روی prototype ارثی می‌نشیند و کد می‌ترکد؛ برای همین در خود کد <code>Object.create(null)</code> گذاشته شده (یا از <code>Map.groupBy</code> استفاده کن). اگر جمع یا تعداد بخواهی، نسخه‌ی <code>countBy</code> و <code>sumBy</code> را با reduce بنویس.</p>'
    },
    {
      id: 'coding-216',
      q: 'تابعی بنویس که آرایه‌ای از کارهای async را با محدودیت هم‌زمانی اجرا کند و نتایج را به ترتیب برگرداند.',
      lvl: 'mid',
      tags: ['coding', 'async', 'concurrency', 'pool'],
      a: '<pre data-lang="js"><code>async function asyncPool(limit, items, worker) {\n  if (!Number.isInteger(limit) || limit &lt; 1) throw new RangeError("limit باید عدد صحیح مثبت باشد");\n  const results = new Array(items.length);\n  let next = 0;\n  async function run() {\n    while (next &lt; items.length) {\n      const index = next++;\n      results[index] = await worker(items[index], index);\n    }\n  }\n  const runners = Array.from({ length: Math.min(limit, items.length) }, run);\n  await Promise.all(runners);\n  return results;\n}\n\nconst urls = [/* ... */];\nconst responses = await asyncPool(3, urls, async (url) =&gt; {\n  const res = await fetch(url);\n  return res.json();\n});</code></pre><p>چرا این نسخه؟ هر worker تا اتمام کارها کار بعدی را برمی‌دارد، حداکثر <code>limit</code> کار هم‌زمان است و <code>results</code> ترتیب ورودی را نگه می‌دارد. خطاها: اگر یکی از کارها reject شود، Promise.all با همان خطا برمی‌گردد و بقیه‌ی runnerها ادامه می‌دهند؛ اگر می‌خواهی صبر کنی تا هر چه توانست تمام شود، در worker خطا را بگیر و در نتیجه ذخیره کن یا از طرح‌واره‌ی نتیجه‌ی success/error استفاده کن. اجرای دقیقاً ترتیبی هم همین است با <code>limit = 1</code> یا حلقه‌ی <code>for...of</code> با await. حالت مرزی limit را هم گارد کن: با <code>limit = 0</code> هیچ runnerای ساخته نمی‌شود و آرایه‌ی خالیِ حفره‌دار بی‌صدا برمی‌گردد.</p>'
    },
    {
      id: 'coding-217',
      q: 'در مصاحبه‌ی زنده‌کد چطور فکر و کد را ارائه می‌دهی تا بیشترین امتیاز را بگیری؟',
      lvl: 'mid',
      tags: ['coding', 'interview', 'communication'],
      a: '<ol><li><strong>تکرار و شفاف‌سازی:</strong> سؤال را با کلمات خودت بازگو کن، ورودی/خروجی و محدودیت‌ها را بپرس (نوع داده، اندازه، حالت خالی، آیا آرایه مرتب است؟).</li><li><strong>مثال:</strong> یک مثال کوچک بزن و با مصاحبه‌گر تأیید بگیر؛ بعد الگوریتم ساده را توضیح بده (می‌توانی brute force را نام ببری و بعد بهینه کنی).</li><li><strong>قبل از کد، نقشه:</strong> «می‌خواهم با هش‌مپ کار کنم؛ برای هر عدد مکملش را چک می‌کنم؛ زمان O(n) و حافظه O(n).»</li><li><strong>کد تمیز:</strong> نام‌های گویا، تابع کوچک، بدون کپی‌پیست؛ بلند صحبت کن که چه می‌نویسی و چرا.</li><li><strong>تست دستی:</strong> با مثال اصلی و حالت‌های مرزی (خالی، یکی، منفی، تکراری) خط‌به‌خط اجرا کن؛ باگ را خودت پیدا کن.</li><li><strong>جمع‌بندی و بهبودها:</strong> پیچیدگی زمان/حافظه را بگو و اگر وقت بود، بهبود یا trade-off را پیشنهاد بده.</li><li>اگر گیر کردی: سؤال بپرس، فرضت را بلند بگو، سراغ راه‌حل ساده‌تر برو و از راهنمایی مصاحبه‌گر استقبال کن.</li></ol>'
    }
  ]
});
