(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'devops',
  num: '۱۴',
  title: 'DevOps، کلاد و پایداری',
  desc: 'از Docker و خط لوله‌ی CI/CD تا استقرار روی کلاد و لبه، و در نهایت Observability و مدیریت حادثه مثل یک مهندس ارشد.',
  lessons: [
    {
      id: 'docker-containers',
      title: 'Docker و کانتینرها برای مهندسان نرم‌افزار',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'چرا «روی سیستم من کار می‌کرد» مشکل است، ایمیج و کانتینر چه تفاوتی دارند و چطور یک اپ وب را کانتینری کنی.',
      tags: ['docker', 'container', 'image', 'dockerfile', 'compose', 'deploy'],
      sections: [
        {
          t: 'ماشین مجازی، کانتینر و ایمیج',
          h: '<p><strong>کانتینر</strong> بسته‌ای از کد و همه‌ی وابستگی‌های آن است که روی هسته‌ی سیستم‌عامل میزبان اجرا می‌شود؛ برخلاف ماشین مجازی، سیستم‌عامل کامل خودش را ندارد، پس سبک‌تر و سریع‌تر بالا می‌آید.</p>' +
            '<ul>' +
            '<li><strong>Image:</strong> قالب فقط‌خواندنی از برنامه و وابستگی‌ها (مثل فایل نصبی).</li>' +
            '<li><strong>Container:</strong> نمونه‌ی در حال اجرای یک ایمیج؛ می‌توانی چند کانتینر از یک ایمیج بسازی.</li>' +
            '<li><strong>Dockerfile:</strong> دستور ساخت ایمیج.</li>' +
            '<li><strong>Registry:</strong> انبار ایمیج‌ها مثل Docker Hub یا GitHub Container Registry.</li>' +
            '<li><strong>Volume:</strong> فضای ذخیره‌سازی بیرون از عمر کانتینر برای داده‌های پایدار مثل دیتابیس.</li>' +
            '</ul>' +
            '<p>مثلث مفید: «روی سیستم من کار می‌کرد» یعنی وابستگی‌های محیطی ثبت نشده بودند. کانتینر محیط اجرا را ثابت و تکرارپذیر می‌کند.</p>'
        },
        {
          t: 'یک Dockerfile خوب برای اپ Node',
          h: '<pre data-lang="docker"><code># مرحله‌ی بیلد\nFROM node:22-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\n# مرحله‌ی اجرا؛ فقط خروجی بیلد و وابستگی‌های production\nFROM node:22-alpine\nWORKDIR /app\nENV NODE_ENV=production\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY --from=build /app/dist ./dist\nUSER node\nEXPOSE 3000\nCMD ["node", "dist/server.js"]</code></pre>' +
            '<ul>' +
            '<li><strong>Multi-stage build:</strong> ابزار بیلد و کد منبع در ایمیج نهایی نمی‌مانند؛ ایمیج کوچک‌تر و امن‌تر می‌شود.</li>' +
            '<li><strong>ترتیب لایه‌ها:</strong> اول <code>package*.json</code> و بعد کد؛ تا وقتی وابستگی‌ها عوض نشده، لایه‌ی نصب از کش استفاده می‌کند.</li>' +
            '<li><strong>.dockerignore:</strong> <code>node_modules</code>، <code>.git</code>، <code>.env</code> و پوشه‌های بیلد را وارد ایمیج نکن.</li>' +
            '<li><strong>کاربر غیر root:</strong> خط <code>USER node</code> ریسک امنیتی را کم می‌کند.</li>' +
            '<li><strong>سکرت‌ها را در Dockerfile نگذار:</strong> آن‌ها را در زمان اجرا با متغیر محیطی یا Secret Manager تزریق کن.</li>' +
            '</ul>'
        },
        {
          t: 'Docker Compose و کار روزمره',
          h: '<p>برای اجرای محلی چند سرویس کنار هم (اپ، دیتابیس، Redis) از Compose استفاده کن:</p>' +
            '<pre data-lang="yaml"><code>services:\n  web:\n    build: .\n    ports: ["3000:3000"]\n    environment:\n      DATABASE_URL: postgres://app:app@db:5432/app\n    depends_on: [db]\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: app\n    volumes:\n      - pgdata:/var/lib/postgresql/data\nvolumes:\n  pgdata:</code></pre>' +
            '<p>دستورهای پرکاربرد: <code>docker build -t myapp .</code>، <code>docker run -p 3000:3000 myapp</code>، <code>docker compose up -d</code>، <code>docker logs -f web</code> و <code>docker exec -it web sh</code>.</p>' +
            '<div class="callout info"><span class="ci">🔎</span><div><b>Kubernetes کجاست؟</b><p>وقتی چند سرویس زیاد داری و به مقیاس خودکار، rollout تدریجی و خودترمیمی نیاز داری، Kubernetes (یا سرویس‌های مدیریت‌شده مثل ECS و Cloud Run) وارد می‌شود. برای یک اپ متوسط، پلتفرم‌هایی مثل Vercel، Fly.io و Render بدون Kubernetes خیلی از کارها را انجام می‌دهند؛ فقط مفاهیم ایمیج و کانتینر را باید بلد باشی.</p></div></div>'
        }
      ],
      demo: 'docker-layers',
      demoNote: 'روی هر دستور Dockerfile کلیک کن تا تغییرش بدهی و ببین کش لایه‌ها چطور کار می‌کند و ترتیب دستورها چه فرقی در زمان بیلد می‌سازد.',
      quiz: {
        q: 'تفاوت اصلی کانتینر و ماشین مجازی چیست؟',
        opts: ['کانتینر سیستم‌عامل کامل دارد', 'کانتینر هسته‌ی سیستم‌عامل میزبان را به اشتراک می‌گذارد و سبک‌تر است', 'ماشین مجازی نمی‌تواند شبکه داشته باشد', 'هیچ تفاوتی ندارند'],
        a: 1,
        why: 'ماشین مجازی سیستم‌عامل مهمان کامل را اجرا می‌کند اما کانتینر پروسه‌های ایزوله روی هسته‌ی میزبان است؛ برای همین کم‌حجم‌تر و سریع‌تر است.'
      }
    },
    {
      id: 'ci-cd-github-actions',
      title: 'CI/CD با GitHub Actions: تست، بیلد و انتشار خودکار',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'هر push باید چه مراحلی را طی کند؟ خط لوله‌ی استاندارد، کش، ماتریس نسخه‌ها، انتشار نسخه‌دار و محافظت از شاخه‌ی اصلی.',
      tags: ['ci', 'cd', 'github actions', 'pipeline', 'deploy', 'automation'],
      sections: [
        {
          t: 'CI و CD یعنی چه؟',
          h: '<ul>' +
            '<li><strong>CI (ادغام مداوم):</strong> هر تغییر کد به‌طور خودکار بررسی می‌شود: lint، typecheck، تست و بیلد. هدف: خطا قبل از merge پیدا شود.</li>' +
            '<li><strong>CD (تحویل/استقرار مداوم):</strong> تغییر تأییدشده به‌طور خودکار به محیط staging یا production می‌رود.</li>' +
            '</ul>' +
            '<p>خط لوله‌ی خوب سریع است (چند دقیقه)، شکست‌ها را واضح نشان می‌دهد و قابل تکرار است. قانون: اگر مرحله‌ای شکست خورد، مراحل بعدی اجرا نشوند و merge ممکن نباشد.</p>'
        },
        {
          t: 'یک workflow استاندارد',
          h: '<pre data-lang="yaml"><code>name: CI\non:\n  pull_request:\n  push:\n    branches: [main]\n\njobs:\n  checks:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n          cache: npm\n      - run: npm ci\n      - run: npm run lint\n      - run: npm run typecheck\n      - run: npm test -- --run\n      - run: npm run build</code></pre>' +
            '<ul>' +
            '<li><strong>npm ci نه npm install:</strong> از lockfile دقیقاً نصب می‌کند و قابل تکرار است.</li>' +
            '<li><strong>کش:</strong> <code>cache: npm</code> و کش بیلد ابزاری مثل Vite/Turbo زمان را کم می‌کند.</li>' +
            '<li><strong>ماتریس:</strong> برای تست روی چند نسخه Node یا مرورگر از <code>strategy.matrix</code> استفاده کن.</li>' +
            '<li><strong>محافظت از شاخه:</strong> در GitHub تنظیم کن که merge به <code>main</code> فقط با موفقیت workflow و بازبینی ممکن باشد.</li>' +
            '<li><strong>Secrets:</strong> توکن‌ها را در <code>Settings → Secrets</code> بگذار و در workflow با <code>${{ secrets.NAME }}</code> استفاده کن؛ هرگز در فایل workflow ننویس.</li>' +
            '</ul>'
        },
        {
          t: 'استقرار در مراحل امن',
          h: '<pre data-lang="yaml"><code>  deploy:\n    needs: checks\n    if: github.ref == "refs/heads/main"\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run build\n      - run: npx vercel deploy --prod --token=${{ secrets.VERCEL_TOKEN }}</code></pre>' +
            '<ul>' +
            '<li><strong>میزبانی‌کننده‌ی متصل به Git:</strong> در Vercel/Netlify/Cloudflare هر push به main می‌تواند خودش deploy کند؛ در این حالت workflow فقط برای بررسی‌ها کافی است.</li>' +
            '<li><strong>محیط‌ها:</strong> staging و production جدا باشند؛ روی main اول staging بعد از تأیید production.</li>' +
            '<li><strong>نسخه‌گذاری و changelog:</strong> با release-please یا changesets نسخه و تگ خودکار بساز.</li>' +
            '<li><strong>بازگشت (Rollback):</strong> باید بدانی چطور در چند دقیقه به نسخه‌ی قبل برگردی؛ ایمیج یا استقرار قبلی را نگه دار.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین عملی</b><p>یک مخزن کوچک بساز و همین workflow را اضافه کن. عمداً یک تست را بشکن و ببین PR چه وضعیتی می‌گیرد. سپس محافظت شاخه را فعال کن تا merge بدون چک سبز ممکن نباشد.</p></div></div>'
        }
      ],
      quiz: {
        q: 'چرا در خط لوله‌ی CI از npm ci به‌جای npm install استفاده می‌کنیم؟',
        opts: ['سریع‌تر است چون تست نمی‌کند', 'دقیقاً نسخه‌های lockfile را نصب می‌کند و تکرارپذیر است', 'فقط روی ویندوز کار می‌کند', 'نیازی به package.json ندارد'],
        a: 1,
        why: 'npm ci از package-lock.json نصب دقیق و پاک انجام می‌دهد و اگر lockfile با package.json نخواند خطا می‌دهد؛ نتیجه در هر اجرا یکسان است.'
      }
    },
    {
      id: 'cloud-deploy-edge',
      title: 'کلاد و لبه: استقرار، دامنه، محیط‌ها و سکرت‌ها',
      mins: '۹',
      lvl: 'mid',
      summary: 'یک اپ را از مخزن تا آدرس عمومی ببر: پلتفرم‌ها، محیط‌های پیش‌نمایش، DNS و TLS، متغیرهای محیطی و استراتژی انتشار.',
      tags: ['cloud', 'vercel', 'cloudflare', 'deploy', 'dns', 'environment variables', 'preview'],
      sections: [
        {
          t: 'گزینه‌های استقرار',
          h: '<p>سه مدل اصلی داری و انتخاب هر کدام به میزان کنترل و مسئولیت تو بستگی دارد:</p>' +
            '<ul>' +
            '<li><strong>پلتفرم‌های اپ (PaaS):</strong> Vercel، Netlify، Render، Fly.io. مخزن را وصل می‌کنی و هر push مستقر می‌شود. ساده‌ترین راه برای فرانت و APIهای سبک.</li>' +
            '<li><strong>کلاد عمومی:</strong> AWS، GCP و Azure. کنترل کامل روی شبکه، دیتابیس، مقیاس و هزینه؛ در عوض پیچیدگی و مسئولیت بیشتر.</li>' +
            '<li><strong>کانتینر روی سرور خودت:</strong> Docker + یک VPS + Nginx/Caddy. کنترل کامل با هزینه‌ی کم؛ نگهداری، امنیت و به‌روزرسانی با توست.</li>' +
            '</ul>' +
            '<p>برای استقرار استاتیک، هر جایی که فایل را از CDN سرو کند عالی است (Cloudflare Pages، GitHub Pages، S3 + CloudFront). صفحات ساخته‌شده‌ی Vite/Astro حتی روی یک باکت هم کار می‌کنند.</p>'
        },
        {
          t: 'دامنه، HTTPS و محیط‌های پیش‌نمایش',
          h: '<ul>' +
            '<li><strong>DNS:</strong> رکورد <code>A</code> به IP، <code>CNAME</code> به نام دامنه‌ی دیگر (مثلاً پلتفرم)، <code>TXT</code> برای تأیید مالکیت و ایمیل (SPF/DKIM). کاهش TTL قبل از تغییر باعث انتشار سریع‌تر می‌شود.</li>' +
            '<li><strong>TLS خودکار:</strong> Vercel/Netlify/Cloudflare گواهی Let&#39;s Encrypt را خودکار صادر و تمدید می‌کنند. روی سرور خودت از Caddy یا certbot استفاده کن.</li>' +
            '<li><strong>محیط پیش‌نمایش:</strong> هر PR یک آدرس موقت (Preview Deployment) می‌گیرد تا طراح و تستر قبل از merge ببینند؛ برای تیم‌ها بسیار ارزشمند است.</li>' +
            '<li><strong>چند محیطی:</strong> development، staging و production با دیتابیس و متغیرهای جدا.</li>' +
            '</ul>'
        },
        {
          t: 'متغیرهای محیطی، امنیت و انتشار تدریجی',
          h: '<p>تنظیمات را از کد جدا کن. در Vite فقط متغیرهایی که با <code>VITE_</code> شروع شوند در باندل کلاینت قرار می‌گیرند؛ در Next هم فقط <code>NEXT_PUBLIC_</code>. هر چیزی که در باندل کلاینت است برای همه قابل دیدن است.</p>' +
            '<pre data-lang="bash"><code># فایل .env.local برای توسعه؛ در gitignore باشد\nVITE_API_URL=http://localhost:8080\nDATABASE_URL=postgres://...   # فقط سمت سرور\n\n# اجرای محلی با متغیر\nVITE_API_URL=https://api.example.com npm run build</code></pre>' +
            '<ul>' +
            '<li><strong>سکرت‌ها:</strong> در پنل پلتفرم (Environment Variables) یا Secret Manager؛ در فایل کد و مخزن هرگز.</li>' +
            '<li><strong>کلیدهای عمومی در فرانت:</strong> کلید قابل انتشار (publishable) اشکالی ندارد؛ کلید محرمانه (secret) هرگز در فرانت نباشد. برای سرویس‌های شخص ثالث از پراکسی سمت سرور استفاده کن.</li>' +
            '<li><strong>انتشار تدریجی:</strong> اگر پلتفرم پشتیبانی می‌کند، درصدی از ترافیک را به نسخه‌ی جدید بده و متریک‌ها را ببین.</li>' +
            '<li><strong>پس از استقرار:</strong> یک تست دود (smoke test) روی صفحه‌ی اصلی و یک health check بزن؛ خطای ۵۰۰ بعد از deploy را باید فوری ببینی.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>دام رایج</b><p>«روی سیستم من کار می‌کند» در production برمی‌گردد: متغیر محیطی جا افتاده، آدرس API هنوز localhost است، یا CORS دامنه‌ی جدید را نمی‌شناسد. قبل از انتشار، چک‌لیست محیط را یک بار مرور کن.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام متغیر محیطی در باندل نهایی Vite برای همه‌ی کاربران قابل دیدن است؟',
        opts: ['DATABASE_URL', 'VITE_API_URL', 'API_SECRET_KEY', 'JWT_PRIVATE_KEY'],
        a: 1,
        why: 'در Vite فقط متغیرهای با پیشوند VITE_ به کد کلاینت تزریق می‌شوند و در باندل قابل خواندن‌اند؛ پس هیچ سکرتی نباید این پیشوند بگیرد.'
      }
    },
    {
      id: 'observability-sre',
      title: 'Observability و SRE: لاگ، متریک، Trace و مدیریت حادثه',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'بعد از انتشار چه اتفاقی می‌افتد؟ سه ستون Observability، SLO و بودجه‌ی خطا، هشدارهای معنادار و روند پاسخ به حادثه.',
      tags: ['observability', 'sentry', 'logging', 'metrics', 'tracing', 'slo', 'incident', 'sre'],
      sections: [
        {
          t: 'سه ستون Observability',
          h: '<p>«مانیتورینگ» می‌گوید سیستم سالم است یا نه؛ «Observability» می‌گوید چرا خراب شد. سه نوع داده لازم داری:</p>' +
            '<ul>' +
            '<li><strong>Logها:</strong> رخدادهای مجزا با زمینه. لاگ ساختاریافته (JSON) با شناسه‌ی درخواست (requestId) و سطح (info/warn/error) بنویس؛ نه <code>console.log("error")</code>.</li>' +
            '<li><strong>متریک‌ها:</strong> عددهای تجمعی در طول زمان: نرخ درخواست، نرخ خطا (۵xx)، تأخیر p50/p95/p99، تعداد کاربران فعال. با Prometheus یا سرویس‌های مدیریت‌شده جمع می‌شوند.</li>' +
            '<li><strong>Traceها:</strong> مسیر یک درخواست در چند سرویس با OpenTelemetry؛ می‌فهمی کندی از فرانت است، از API یا از دیتابیس.</li>' +
            '</ul>' +
            '<p>در فرانت‌اند، مهم‌ترین ابزارها <strong>Error Tracking</strong> (مثل Sentry) برای خطاهای JS با source map و <strong>RUM</strong> (Real User Monitoring) برای Core Web Vitals واقعی کاربران‌اند.</p>'
        },
        {
          t: 'خطای فرانت‌اند را درست بفرست',
          h: '<pre data-lang="js"><code>// مقداردهی اولیه‌ی Sentry در entry اپ\nSentry.init({\n  dsn: import.meta.env.VITE_SENTRY_DSN,\n  environment: import.meta.env.MODE,\n  release: "shop@1.4.2",\n  tracesSampleRate: 0.1,\n  beforeSend(event) {\n    // داده‌ی حساس را پاک کن\n    delete event.request?.cookies;\n    return event;\n  }\n});\n\n// شناسه‌ی کاربر بدون اطلاعات شخصی\nSentry.setUser({ id: user.id });\n\n// خطای هندل‌شده را هم ثبت کن\nSentry.captureException(err, { tags: { flow: "checkout" } });</code></pre>' +
            '<ul>' +
            '<li><strong>Source map:</strong> در بیلد production آپلودشان کن تا stack trace خوانا باشد، ولی خود فایل map را عمومی سرو نکن.</li>' +
            '<li><strong>Release و نسخه:</strong> بگذار خطاها به نسخه‌ی اپ نسبت داده شوند تا بفهمی از کدام انتشار آمده.</li>' +
            '<li><strong>حریم خصوصی:</strong> محتوای فرم، کوکی، توکن و آدرس صفحه را قبل از ارسال پاک یا ماسک کن.</li>' +
            '<li><strong>نوفه را کم کن:</strong> خطاهای تکراری و نامربوط (مثل خطای افزونه‌های مرورگر) را فیلتر کن.</li>' +
            '</ul>'
        },
        {
          t: 'SLI، SLO، بودجه‌ی خطا و هشدارها',
          h: '<ul>' +
            '<li><strong>SLI:</strong> شاخصی که تجربه‌ی کاربر را می‌سنجد؛ مثلاً «۹۹.۵٪ درخواست‌های checkout زیر ۲ ثانیه موفق باشند» یا «۷۵٪ بازدیدها LCP زیر ۲.۵ ثانیه».</li>' +
            '<li><strong>SLO:</strong> هدفی که تیم برای آن SLI تعیین می‌کند.</li>' +
            '<li><strong>Error Budget:</strong> میزان مجاز نقض SLO. اگر بودجه تمام شد، اولویت به پایداری و بدهی فنی می‌رود، نه قابلیت جدید.</li>' +
            '<li><strong>هشدارهای خوب:</strong> روی «نشانه‌ها» هشدار بده نه هر خطای جزئی؛ مثلاً نرخ خطای 5xx به‌جای یک Exception. هشدارهای زیاد باعث بی‌حسی تیم می‌شوند.</li>' +
            '</ul>' +
            '<h3>وقتی حادثه رخ داد</h3>' +
            '<ol>' +
            '<li><strong>تشخیص:</strong> آیا واقعی است؟ از کدام نسخه و کدام منطقه؟ از پنل مانیتورینگ و لاگ‌ها.</li>' +
            '<li><strong>کاهش اثر:</strong> Rollback، خاموش‌کردن فیچرفلگ یا ریدایرکت؛ اول کاربر را نجات بده، بعد علت را پیدا کن.</li>' +
            '<li><strong>ارتباط:</strong> یک مسئول به کاربران و ذی‌نفعان خبر بدهد.</li>' +
            '<li><strong>پس‌مرگ (Postmortem):</strong> بدون سرزنش فرد؛ خط زمانی، علت ریشه‌ای و چند اقدام اصلاحی با مسئول و مهلت.</li>' +
            '</ol>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>در مصاحبه‌ی سنیور</b><p>پرسش رایج: «چه اتفاقی می‌افتد اگر بعد از deploy آمار خطا بالا برود؟» جواب خوب: مقایسه با نسخه‌ی قبل، rollback سریع یا خاموش‌کردن فیچرفلگ، پیدا کردن علت با source map و لاگ، اطلاع‌رسانی، و افزودن بررسی که این خطا را قبل از انتشار بگیرد.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام گزینه نمونه‌ی خوبی از هشدار (Alert) برای یک تیم است؟',
        opts: ['برای هر خطای ثبت‌شده در لاگ هشدار بفرست', 'وقتی نرخ درخواست‌های ناموفق 5xx در ۵ دقیقه از حد مشخصی گذشت هشدار بفرست', 'هر ساعت یک ایمیل وضعیت بفرست', 'فقط وقتی کاربر شکایت کرد'],
        a: 1,
        why: 'هشدار خوب روی نشانه‌ی اثرگذار بر کاربر و در بازه‌ی زمانی مشخص است؛ هشدار برای تک‌تک خطاها نوفه ایجاد می‌کند و تیم نسبت به آن بی‌حس می‌شود.'
      }
    }
  ]
});
