(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'backend',
  num: '۱۳',
  title: 'مهارت‌های بک‌اند و مهندسی',
  desc: 'Node.js، طراحی API، امنیت وب، پایگاه داده و الگوریتم‌ها؛ چیزهایی که یک مهندس ارشد فرانت‌اند باید بداند تا مرز سیستم را بفهمد.',
  lessons: [
    {
      id: 'nodejs-runtime',
      title: 'Node.js و مدل اجرای آن',
      mins: '۹',
      lvl: 'mid',
      summary: 'چرا جاوااسکریپت روی سرور؟ حلقه رویداد در Node، ماژول‌ها، npm، استریم‌ها، worker threads و Express/API سریع با Node.',
      tags: ['nodejs', 'runtime', 'npm', 'express', 'streams', 'worker threads'],
      sections: [
        {
          t: 'Node.js چیست؟',
          h: '<p>Node.js موتور V8 (همان موتور جاوااسکریپت کروم) را از مرورگر بیرون آورده و امکانات سیستمی مثل فایل، شبکه و پروسه را به آن اضافه کرده است. یعنی با یک زبان، یک تیم و آشنایی قبلی با JS می‌توانی سرور هم بنویسی.</p>' +
            '<p><strong>مدل اجرا:</strong> Node تک‌رشته‌ای با حلقه رویداد غیرهمگام (asynchronous) است. کارهای I/O (خواندن فایل، درخواست شبکه، دیتابیس) در پس‌زمینه انجام می‌شوند و رشته‌ی اصلی بلاک نمی‌شود؛ به همین دلیل برای APIهایی که I/O زیادی دارند بسیار مقیاس‌پذیر است.</p>' +
            '<pre data-lang="js"><code>// server.js — یک سرور HTTP بدون هیچ کتابخانه‌ای\nimport http from "node:http";\n\nconst server = http.createServer((req, res) =&gt; {\n  if (req.url === "/api/health") {\n    res.writeHead(200, { "Content-Type": "application/json" });\n    res.end(JSON.stringify({ status: "ok", time: Date.now() }));\n    return;\n  }\n  res.writeHead(404).end();\n});\nserver.listen(3000, () =&gt; console.log("http://localhost:3000"));</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>هرگز CPU را بلاک نکن</b><p>محاسبه‌ی سنگین (رمزنگاری، پردازش تصویر، پارس JSON غول‌آسا) رشته‌ی اصلی را قفل می‌کند و همه‌ی درخواست‌ها منتظر می‌مانند. برای کارهای CPU-محور از Worker Threads یا سرویس جداگانه استفاده کن.</p></div></div>'
        },
        {
          t: 'ماژول‌ها، فایل‌ها و Express',
          h: '<pre data-lang="js"><code>import { readFile, writeFile } from "node:fs/promises";\nimport path from "node:path";\nimport { fileURLToPath } from "node:url";\n\nconst __dirname = path.dirname(fileURLToPath(import.meta.url));\nconst data = JSON.parse(await readFile(path.join(__dirname, "data.json"), "utf8"));</code></pre>' +
            '<p>در Node مفاهیم مهم: <code>process.env</code> برای تنظیمات محیطی، <code>process.cwd()</code> برای پوشه‌ی اجرا، و <code>node:fs</code>، <code>node:path</code>، <code>node:crypto</code> و <code>node:events</code> به‌عنوان ماژول‌های داخلی.</p>' +
            '<p>برای وب فریم‌ورک‌ها: <strong>Express</strong> ساده و شناخته‌شده است؛ <strong>Fastify</strong> سریع‌تر با اعتبارسنجی اسکیما؛ <strong>Hono</strong> سبک و مدرن (مناسب Edge). مثال Express:</p>' +
            '<pre data-lang="js"><code>import express from "express";\nconst app = express();\napp.use(express.json());\n\napp.get("/api/products", async (req, res) =&gt; {\n  const page = Number(req.query.page ?? 1);\n  const items = await db.products.findMany({ skip: (page - 1) * 20, take: 20 });\n  res.json({ items, page });\n});\n\napp.post("/api/products", async (req, res) =&gt; {\n  const product = await db.products.create({ data: req.body }); // اعتبارسنجی body فراموش نشود!\n  res.status(201).json(product);\n});\n\n// مدیریت خطای مرکزی\napp.use((err, req, res, next) =&gt; {\n  console.error(err);\n  res.status(err.status ?? 500).json({ message: err.message ?? "خطای سرور" });\n});\n\napp.listen(3000);</code></pre>' +
            '<p><strong>استریم‌ها</strong> برای فایل‌های بزرگ و پاسخ‌های حجیم: به‌جای خواندن کل فایل در حافظه، آن را تکه‌تکه منتقل کن (<code>fs.createReadStream</code>).</p>' +
            '<p><strong>ESM در برابر CommonJS:</strong> پروژه‌های جدید با <code>"type": "module"</code> و <code>import/export</code>. برخی کتابخانه‌های قدیمی فقط CommonJS هستند ولی معمولاً از ESM قابل import‌اند.</p>'
        },
        {
          t: 'پروسه، پیکربندی و استقرار',
          h: '<ul>' +
            '<li><strong>تنظیمات:</strong> هر چیزی که بین محیط‌ها فرق دارد (پورت، آدرس دیتابیس، کلیدها) از <code>process.env</code> بخوان، نه از کد.</li>' +
            '<li><strong>لاگ ساخت‌یافته:</strong> به‌جای <code>console.log</code> پراکنده از کتابخانه‌ای مثل pino استفاده کن (JSON، سطح لاگ، شناسه‌ی درخواست).</li>' +
            '<li><strong>Graceful Shutdown:</strong> با سیگنال‌های <code>SIGTERM</code> درخواست‌های در حال اجرا را تمام کن و اتصال‌ها را ببند تا در استقرار جدید کاربر حس نکند.</li>' +
            '<li><strong>مدیریت پردازش:</strong> در production از pm2، systemd یا کانتینر با چند نمونه (cluster) استفاده کن.</li>' +
            '<li><strong>کدام سرویس؟</strong> اگر تیم جاوااسکریپت است و API سبک می‌خواهد، Node انتخاب طبیعی است. برای محاسبات سنگین یا اکوسیستم خاص، Python/Go/Java هم گزینه‌اند.</li>' +
            '</ul>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>سرورلس (Serverless)</b><p>توابعی مثل Cloudflare Workers، Vercel Functions یا AWS Lambda کد تو را بدون سرور مدیریت‌شده اجرا می‌کنند. برای APIهای سبک و Edge عالی‌اند، ولی محدودیت زمان اجرا، شروع سرد و اتصال دیتابیس دارند. برای کارهای طولانی یا اتصال‌های پایدار (WebSocket) شاید سرور سنتی بهتر باشد.</p></div></div>'
        }
      ],
      quiz: {
        q: 'چرا Node.js برای APIهایی که کار زیادی با I/O دارند مناسب است؟',
        opts: ['چون همه‌ی کارها را روی چندین رشته‌ی CPU موازی انجام می‌دهد', 'چون I/O به‌صورت غیرهمگام و روی حلقه رویداد انجام می‌شود و رشته‌ی اصلی در انتظار نمی‌ماند', 'چون از دیتابیس استفاده نمی‌کند', 'چون محاسبات سنگین را خودکار به GPU می‌فرستد'],
        a: 1,
        why: 'Node با مدل غیرهمگام، در حین انتظار برای دیسک یا شبکه سراغ کارهای دیگر می‌رود؛ برای همین با یک رشته درخواست‌های هم‌زمان زیادی را سرو می‌کند (به شرطی که CPU بلاک نشود).'
      }
    },
    {
      id: 'api-design',
      title: 'طراحی API: REST، GraphQL، RPC و Realtime',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'اصول طراحی REST خوب، نسخه‌بندی، خطاها، احراز هویت، Idempotency، GraphQL و gRPC، و انتخاب درست برای هر سناریو.',
      tags: ['api', 'rest', 'graphql', 'grpc', 'openapi', 'idempotency', 'pagination'],
      sections: [
        {
          t: 'REST خوب چه شکلی است؟',
          h: '<p>REST یعنی منابع (Resource) با آدرس و متدهای HTTP. یک API خوب قابل پیش‌بینی، مستند و پایدار است:</p>' +
            '<pre data-lang="http"><code>GET    /api/v1/products?page=2&amp;limit=20&amp;sort=-price   # لیست (فیلتر، مرتب‌سازی، صفحه)\nGET    /api/v1/products/42                                # یک منبع\nPOST   /api/v1/products                                    # ساخت (201 + Location)\nPATCH  /api/v1/products/42                                # به‌روزرسانی جزئی\nDELETE /api/v1/products/42                                # حذف (204)\nGET    /api/v1/products/42/reviews                        # زیرمنبع\nPOST   /api/v1/orders/77/cancel                           # اکشن غیر CRUD</code></pre>' +
            '<ul>' +
            '<li><strong>اسم جمع برای منابع:</strong> <code>/products</code> نه <code>/getProducts</code>. اکشن‌های خاص را با متد/زیرمسیر مشخص کن.</li>' +
            '<li><strong>کدهای وضعیت درست:</strong> 200، 201، 204، 400، 401، 403، 404، 409 (تعارض)، 422 (خطای اعتبارسنجی)، 429 (محدودیت نرخ).</li>' +
            '<li><strong>فرمت خطای یکدست:</strong> همه‌ی خطاها یک شکل داشته باشند تا فرانت‌اند راحت نمایش دهد:</li>' +
            '</ul>' +
            '<pre data-lang="json"><code>{\n  "error": {\n    "code": "VALIDATION_ERROR",\n    "message": "ایمیل نامعتبر است",\n    "fields": { "email": "فرمت ایمیل درست نیست" },\n    "requestId": "req_8f2a1c"\n  }\n}</code></pre>' +
            '<ul>' +
            '<li><strong>صفحه‌بندی:</strong> offset/limit ساده است؛ cursor برای فیدهای بزرگ و در حال تغییر بهتر. همیشه یک ساختار ثابت برگردان (items, nextCursor/total).</li>' +
            '<li><strong>نسخه‌بندی:</strong> <code>/v1</code> یا هدر. تغییر ناسازگار فقط با نسخه‌ی جدید؛ فیلد جدید اضافه کردن ناسازگار نیست.</li>' +
            '<li><strong>مستندسازی:</strong> OpenAPI/Swagger استاندارد است و می‌تواند کلاینت و تست تولید کند.</li>' +
            '<li><strong>Idempotency:</strong> برای POSTهای حساس (پرداخت) هدر <code>Idempotency-Key</code> بگیر تا ارسال دوباره همان درخواست، عملیات را تکرار نکند.</li>' +
            '<li><strong>Rate limiting:</strong> جلوی سوءاستفاده و بار اضافه را با محدودیت تعداد درخواست در بازه‌ی زمانی بگیر (429 + هدرهای Retry-After).</li>' +
            '</ul>'
        },
        {
          t: 'GraphQL و gRPC',
          h: '<h3>GraphQL</h3>' +
            '<p>در GraphQL یک endpoint و یک زبان پرس‌وجو داری؛ کلاینت دقیقاً فیلدهایی را که لازم دارد می‌خواهد و چند منبع را در یک درخواست می‌گیرد. مزیت بزرگ: جلوگیری از over-fetching و زیراستفاده از چند درخواست؛ عیب: پیچیدگی کش، محدودیت نرخ و خطر queryهای گران.</p>' +
            '<pre data-lang="graphql"><code>query ProductPage($id: ID!) {\n  product(id: $id) {\n    id name price\n    reviews(limit: 3) { rating text author { name } }\n    category { id title }\n  }\n}\n\n# mutation\nmutation { addToCart(productId: "42", qty: 1) { cart { total } } }</code></pre>' +
            '<ul>' +
            '<li>در سرور باید عمق و هزینه‌ی query را محدود کنی (depth limit، timeout، persisted queries) تا کسی سرور را با یک query سنگین نخواباند.</li>' +
            '<li>N+1 problem: برای هر آیتم یک بار دیتابیس صدا زده نشود؛ از DataLoader یا join استفاده کن.</li>' +
            '</ul>' +
            '<h3>gRPC</h3>' +
            '<p>مبتنی بر HTTP/2 و Protocol Buffers؛ سریع، تایپ‌دار و دوطرفه (streaming). بیشتر برای ارتباط سرویس‌به‌سرویس در بک‌اند (میکروسرویس‌ها) استفاده می‌شود تا مرورگر؛ چون در مرورگر پشتیبانی مستقیم ندارد (gRPC-Web محدودتر است).</p>' +
            '<div class="table-wrap"><table><thead><tr><th></th><th>REST</th><th>GraphQL</th><th>gRPC</th></tr></thead><tbody>' +
            '<tr><td>سناریوی اصلی</td><td>API عمومی و ساده</td><td>گراف داده‌ی پیچیده، چند کلاینت</td><td>ارتباط داخلی میکروسرویس</td></tr>' +
            '<tr><td>کش</td><td>بسیار خوب</td><td>نیاز به کلاینت کش</td><td>کم‌کاربرد در مرورگر</td></tr>' +
            '<tr><td>یادگیری</td><td>ساده</td><td>متوسط</td><td>بیشتر در بک‌اند</td></tr>' +
            '</tbody></table></div>'
        },
        {
          t: 'احراز هویت و الگوهای امنیتی API',
          h: '<pre data-lang="http"><code># جریان رایج: لاگین → توکن دسترسی کوتاه‌عمر + توکن تازه‌سازی\nPOST /api/v1/auth/login  { "email": "...", "password": "..." }\n200 { "accessToken": "eyJ...", "expiresIn": 900 }\nSet-Cookie: refresh_token=...; HttpOnly; Secure; SameSite=Strict\n\n# درخواست‌های بعدی\nGET /api/v1/me\nAuthorization: Bearer eyJ...</code></pre>' +
            '<ul>' +
            '<li><strong>JWT</strong> امضاشده است ولی رمزنگاری‌شده نیست؛ هیچ داده‌ی حساسی داخلش نگذار. هر کسی payload را می‌خواند.</li>' +
            '<li><strong>Access token کوتاه‌عمر</strong> (۱۵ دقیقه) و Refresh token در کوکی HttpOnly؛ در صورت لو رفتن، دامنه‌ی آسیب محدود است.</li>' +
            '<li><strong>Session در برابر JWT:</strong> session سمت سرور قابل باطل‌کردن فوری است؛ JWT بدون لیست سیاه تا انقضا معتبر می‌ماند. برای اپ‌های داخلی session کار می‌کند؛ برای APIهای چندسرویسی JWT مفید است.</li>' +
            '<li><strong>CORS دقیق:</strong> فقط دامنه‌های مشخص را اجازه بده؛ <code>*</code> با کوکی و احراز هویت کار نمی‌کند و امن نیست.</li>' +
            '<li><strong>OAuth 2.0 / OIDC:</strong> وقتی می‌خواهی «ورود با گوگل» یا واگذاری دسترسی به سرویس دیگر را ممکن کنی.</li>' +
            '<li><strong>Versioning و مستندات زنده:</strong> API را مثل یک محصول با قرارداد روشن نگه دار؛ تغییر را به مصرف‌کننده‌ها اطلاع بده.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>سؤال مصاحبه</b><p>«REST یا GraphQL؟» جواب خوب جواب مطلق نیست: به تعداد کلاینت‌ها، پیچیدگی داده، تیم و نیاز به کش بستگی دارد. مثال بزن که چرا در پروژه‌ات کدام را انتخاب کردی.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای جلوگیری از ثبت دوباره‌ی یک پرداخت وقتی کاربر دکمه را دو بار می‌زند (یا شبکه قطع و وصل می‌شود)، کدام مکانیزم مناسب‌تر است؟',
        opts: ['افزودن کد وضعیت ۲۰۰ به همه‌ی پاسخ‌ها', 'Idempotency-Key روی درخواست POST و ذخیره‌ی نتیجه‌ی هر کلید در سرور', 'استفاده از متد GET برای پرداخت', 'کش کردن پاسخ در مرورگر'],
        a: 1,
        why: 'با Idempotency-Key، ارسال دوباره‌ی همان درخواست نتیجه‌ی قبلی را برمی‌گرداند و عملیات دوباره اجرا نمی‌شود.'
      }
    },
    {
      id: 'web-security',
      title: 'امنیت وب برای فرانت‌اند',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'XSS، CSRF، Clickjacking، حملات زنجیره‌ی تأمین، مدیریت توکن و CSP؛ امنیت را از روز اول در کد بنا کن.',
      tags: ['security', 'xss', 'csrf', 'csp', 'owasp', 'https', 'cookies'],
      sections: [
        {
          t: 'XSS: وقتی ورودی کاربر به کد تبدیل می‌شود',
          h: '<p><strong>Cross-Site Scripting</strong> رایج‌ترین آسیب‌پذیری فرانت‌اند است: مهاجم اسکریپت خودش را داخل صفحه‌ی تو اجرا می‌کند تا توکن/کوکی کاربر را بدزدد، درخواست به نام او بفرستد یا صفحه را دست‌کاری کند. سه نوع دارد: ذخیره‌شده (در دیتابیس)، بازتابی (در URL) و DOM-based (در کد سمت کلاینت).</p>' +
            '<pre data-lang="js"><code>// ❌ خطرناک — هر چیزی که کاربر کنترلش کند\nel.innerHTML = userComment;\nelement.insertAdjacentHTML("beforeend", "<p>" + bio + "</p>");\nlocation.href = redirectUrl;\n\n// ✅ امن — برای متن\nel.textContent = userComment;\nel.setAttribute("href", safeUrl); // و بررسی کن که با javascript: شروع نشود\n\n// اگر واقعاً HTML لازم داری، اول sanitize کن (DOMPurify)\n// el.innerHTML = DOMPurify.sanitize(userHtml);</code></pre>' +
            '<ul>' +
            '<li>در React، مقدار داخل <code>{}</code> به‌صورت متن امن قرار می‌گیرد؛ خطر وقتی است که از <code>dangerouslySetInnerHTML</code> یا <code>href={userUrl}</code> بدون بررسی استفاده کنی.</li>' +
            '<li>URLها را اعتبارسنجی کن؛ آدرس‌هایی که با <code>javascript:</code> یا <code>data:</code> شروع شوند را رد کن.</li>' +
            '<li>برای پرونده‌های آپلودی، نوع و محتوا را بررسی کن و آن‌ها را از دامنه‌ی جدا (یا با Content-Disposition: attachment) سرو کن.</li>' +
            '<li>در بک‌اند، همه‌ی ورودی‌ها را با اسکیما اعتبارسنجی و در دیتابیس به‌صورت پارامتری (ORM/Prepared Statement) ذخیره کن تا SQL Injection هم رخ ندهد.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>قاعده‌ی طلایی</b><p>هیچ‌وقت به ورودی کاربر اعتماد نکن — نه از فرم، نه از URL، نه از پاسخ API. اگر API هم مهاجم‌زده باشد، فرانت‌اند با innerHTML خام ضرر را چند برابر می‌کند.</p></div></div>'
        },
        {
          t: 'CSRF، Clickjacking و تنظیمات مرورگر',
          h: '<h3>CSRF — درخواست جعل‌شده از سایت دیگر</h3>' +
            '<p>وقتی احراز هویت با کوکی است، یک سایت مخرب می‌تواند فرمی بسازد که به API تو درخواست بفرستد و مرورگر کوکی کاربر را خودکار همراه کند. دفاع‌ها:</p>' +
            '<ul>' +
            '<li>کوکی با <code>SameSite=Lax</code> یا <code>Strict</code>؛ برای درخواست‌های cross-site فرستاده نمی‌شود.</li>' +
            '<li>توکن CSRF (مقدار یکتای هر session) در هدر سفارشی درخواست‌های تغییردهنده.</li>' +
            '<li>بررسی هدر <code>Origin</code>/<code>Referer</code> در سرور.</li>' +
            '<li>استفاده از Authorization: Bearer برای APIهای توکنی (چون مرورگر توکن را خودکار نمی‌فرستد).</li>' +
            '</ul>' +
            '<h3>Clickjacking و هدرهای امنیتی</h3>' +
            '<pre data-lang="http"><code>Content-Security-Policy: default-src \'self\'; img-src \'self\' https://cdn.example.com data:; script-src \'self\' https://trusted.cdn.com; frame-ancestors \'none\'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin\nStrict-Transport-Security: max-age=31536000; includeSubDomains</code></pre>' +
            '<p><strong>CSP</strong> قوی‌ترین لایه‌ی دفاع در برابر XSS است: به مرورگر می‌گوید اسکریپت از کجاها مجاز است اجرا شود. inline script را ممنوع می‌کند (به‌جز nonce/hash) تا حتی اگر مهاجم HTML تزریق کند، اجرا نشود.</p>' +
            '<p><strong>iframe:</strong> با <code>frame-ancestors \'none\'</code> یا <code>X-Frame-Options: DENY</code> جلوی قرار گرفتن سایتت داخل iframe دیگری را بگیر؛ برای embed کردن سرویس بیرونی هم از <code>sandbox</code> استفاده کن.</p>'
        },
        {
          t: 'توکن‌ها، رمزها و زنجیره‌ی تأمین',
          h: '<div class="table-wrap"><table><thead><tr><th>محل نگه‌داری توکن</th><th>امنیت در برابر XSS</th><th>امنیت در برابر CSRF</th><th>توضیح</th></tr></thead><tbody>' +
            '<tr><td>localStorage</td><td>ضعیف (هر XSS می‌تواند بخواند)</td><td>خوب</td><td>فقط برای توکن‌های کم‌خطر یا اپ‌های داخلی</td></tr>' +
            '<tr><td>حافظه‌ی JS (متغیر)</td><td>خوب‌تر (بین رفرش از دست می‌رود)</td><td>خوب</td><td>با refresh token در کوکی HttpOnly</td></tr>' +
            '<tr><td>کوکی HttpOnly + Secure + SameSite</td><td>عالی (JS نمی‌خواند)</td><td>نیاز به محافظت CSRF</td><td>رایج‌ترین انتخاب امن</td></tr>' +
            '</tbody></table></div>' +
            '<ul>' +
            '<li><strong>رمز عبور:</strong> هرگز در فرانت‌اند hash نکن (بی‌فایده است)؛ ارسال روی HTTPS و hash قوی (bcrypt/argon2) در سرور.</li>' +
            '<li><strong>افشای اطلاعات:</strong> در پیام‌های خطا نگو «این ایمیل وجود دارد» یا «رمز اشتباه است»؛ پیام کلی «ایمیل یا رمز نادرست است» بده.</li>' +
            '<li><strong>وابستگی‌ها:</strong> پکیج‌های به‌روز، قفل‌شده و بررسی‌شده؛ <code>npm audit</code>، Renovate و بررسی PRهای ناشناخته.</li>' +
            '<li><strong>کلیدها:</strong> هر کلید داخل کد فرانت‌اند عمومی است. کلید API واقعی را پشت سرور/پراکسی نگه دار.</li>' +
            '<li><strong>HTTPS همه‌جا:</strong> بدون آن هیچ‌کدام از این دفاع‌ها کامل نیست.</li>' +
            '<li><strong>آموزش تیم:</strong> بیشتر حوادث از یک خط کد ساده‌ی ناامن شروع می‌شود؛ بازبینی کد امنیتی و چک‌لیست قبل از انتشار مهم است.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>مدل ذهنی</b><p>امنیت لایه‌ای است: اعتبارسنجی و رمزنگاری در سرور + HTML امن و CSP در کلاینت + کوکی امن + وابستگی‌های به‌روز. اگر یک لایه بشکند، لایه‌ی بعدی جلوی فاجعه را می‌گیرد.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام گزینه امن‌ترین محل نگه‌داری توکن نشست است؟',
        opts: ['localStorage', 'کوکی HttpOnly + Secure + SameSite', 'داخل کد جاوااسکریپت در فایل عمومی', 'در URL صفحه'],
        a: 1,
        why: 'کوکی HttpOnly را جاوااسکریپت نمی‌تواند بخواند (ضد XSS) و Secure فقط روی HTTPS می‌فرستد؛ SameSite هم محافظت CSRF می‌دهد.'
      }
    },
    {
      id: 'databases',
      title: 'پایگاه داده و مدل‌سازی',
      mins: '۹',
      lvl: 'mid',
      summary: 'SQL در برابر NoSQL، جدول‌ها و روابط، ایندکس، تراکنش‌ها و ACID، و اینکه مهندس فرانت‌اند از داده چه چیزهایی باید بداند.',
      tags: ['database', 'sql', 'nosql', 'index', 'acid', 'transactions', 'orm'],
      sections: [
        {
          t: 'SQL و NoSQL: انتخاب درست',
          h: '<p>دو خانواده‌ی اصلی پایگاه داده:</p>' +
            '<div class="table-wrap"><table><thead><tr><th></th><th>رابطه‌ای (SQL)</th><th>سند/کلید-مقدار (NoSQL)</th></tr></thead><tbody>' +
            '<tr><td>نمونه‌ها</td><td>PostgreSQL، MySQL، SQLite</td><td>MongoDB، Redis، DynamoDB</td></tr>' +
            '<tr><td>ساختار</td><td>جدول با ستون‌های مشخص، رابطه‌های صریح</td><td>سند JSON انعطاف‌پذیر یا جفت کلید-مقدار</td></tr>' +
            '<tr><td>مزیت</td><td>تضمین داده، کوئری‌های پیچیده، تراکنش</td><td>مقیاس افقی، تغییرپذیری ساختار، سرعت خواندن ساده</td></tr>' +
            '<tr><td>مناسب برای</td><td>اکثر اپ‌ها: کاربر، سفارش، پرداخت، انبار</td><td>کش، session، لاگ، فید، داده‌ی نیمه‌ساخت‌یافته</td></tr>' +
            '</tbody></table></div>' +
            '<p>پیش‌فرض معقول برای اکثر محصولات <strong>PostgreSQL</strong> است: هم رابطه‌ای محکم است هم ستون JSONB و جستجوی متن و قابلیت‌های مدرن دارد. Redis را کنارش برای کش و صف و session بگذار.</p>' +
            '<pre data-lang="sql"><code>-- نمونه مدل‌سازی فروشگاه\nCREATE TABLE users (\n  id BIGSERIAL PRIMARY KEY,\n  email TEXT UNIQUE NOT NULL,\n  name TEXT NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nCREATE TABLE orders (\n  id BIGSERIAL PRIMARY KEY,\n  user_id BIGINT NOT NULL REFERENCES users(id),\n  status TEXT NOT NULL DEFAULT \'pending\',\n  total BIGINT NOT NULL, -- مبلغ به ریال/تومان، نه float!\n  created_at TIMESTAMPTZ NOT NULL DEFAULT now()\n);\n\nCREATE TABLE order_items (\n  order_id BIGINT REFERENCES orders(id) ON DELETE CASCADE,\n  product_id BIGINT NOT NULL,\n  quantity INT NOT NULL CHECK (quantity &gt; 0),\n  unit_price BIGINT NOT NULL,\n  PRIMARY KEY (order_id, product_id)\n);</code></pre>' +
            '<ul>' +
            '<li><strong>پول را با عدد صحیح ذخیره کن</strong> (کوچک‌ترین واحد پول) یا Decimal؛ float برای پول خطای گرد کردن می‌دهد.</li>' +
            '<li><strong>کلید اصلی و کلید خارجی</strong> را جدی بگیر؛ <code>PRIMARY KEY</code> و <code>REFERENCES</code> یکپارچگی را خودکار می‌کنند.</li>' +
            '<li><strong>نرمال‌سازی</strong> تا جایی که تکرار داده نداشته باشی؛ اما برای گزارش‌ها و فیدها گاهی نسخه‌ی denormalized (کپی‌شده) برای سرعت منطقی است.</li>' +
            '</ul>'
        },
        {
          t: 'ایندکس، تراکنش و ACID',
          h: '<h3>ایندکس: چرا کوئری‌ها کند می‌شوند؟</h3>' +
            '<pre data-lang="sql"><code>-- کوئری: سفارش‌های یک کاربر به ترتیب تاریخ\nSELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 10;\n\n-- بدون ایندکس: اسکن کل جدول (هر چه بزرگ‌تر، کندتر)\nCREATE INDEX idx_orders_user_created ON orders (user_id, created_at DESC);\n-- حالا دیتابیس مستقیم سراغ ردیف‌های مورد نیاز می‌رود</code></pre>' +
            '<ul>' +
            '<li>ایندکس خواندن را سریع و نوشتن را کمی کندتر می‌کند؛ فقط روی ستون‌هایی بگذار که در <code>WHERE</code>، <code>JOIN</code> و <code>ORDER BY</code> استفاده می‌شوند.</li>' +
            '<li>ترتیب ستون‌ها در ایندکس ترکیبی مهم است: ستون مساوی اول، ستون بازه/مرتب‌سازی دوم.</li>' +
            '<li><code>EXPLAIN ANALYZE</code> را یاد بگیر؛ نشان می‌دهد دیتابیس از ایندکس استفاده کرده یا کل جدول را اسکن می‌کند.</li>' +
            '<li>N+1 در ORM: اگر در حلقه برای هر سفارش کاربر را جدا بخوانی، صد کوئری می‌زنی. با <code>include/join</code> یک کوئری بگیر.</li>' +
            '</ul>' +
            '<h3>تراکنش و ACID</h3>' +
            '<p>تراکنش مجموعه‌ای از عملیات است که یا همه انجام می‌شوند یا هیچ‌کدام (<strong>A</strong>tomicity). <strong>C</strong>onsistency یعنی داده از قوانین تخطی نمی‌کند، <strong>I</strong>solation یعنی تراکنش‌های هم‌زمان تصادفی با هم تداخل نمی‌کنند و <strong>D</strong>urability یعنی بعد از commit حتی با قطع برق داده می‌ماند.</p>' +
            '<pre data-lang="sql"><code>BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nINSERT INTO transfers (from_id, to_id, amount) VALUES (1, 2, 100);\nCOMMIT; -- اگر هر خطی خطا داد: ROLLBACK</code></pre>' +
            '<p>مثال خرید: کسر موجودی انبار، ثبت سفارش و ایجاد پرداخت باید در یک تراکنش باشند؛ در غیر این صورت ممکن است سفارش ثبت شود ولی موجودی کم نشود.</p>'
        },
        {
          t: 'آنچه فرانت‌اند باید بداند',
          h: '<ul>' +
            '<li><strong>شناسه‌ها:</strong> شماره‌ی ترتیبی (1, 2, 3) ساده است ولی حدس‌زدنی؛ برای منابع عمومی از UUID/ULID استفاده کن تا شمارش رقبا لو نرود.</li>' +
            '<li><strong>صفحه‌بندی با offset</strong> برای جدول‌های بزرگ کند می‌شود (دیتابیس باید ردیف‌های قبلی را رد کند)؛ keyset/cursor pagination با <code>WHERE id &gt; last_id LIMIT 20</code> سریع‌تر و پایدارتر است.</li>' +
            '<li><strong>زمان:</strong> همه‌ی تاریخ‌ها را با منطقه‌ی زمانی (UTC یا TIMESTAMPTZ) ذخیره کن و در فرانت با <code>Intl</code> به وقت کاربر نمایش بده.</li>' +
            '<li><strong>حذف نرم (Soft Delete):</strong> ستون <code>deleted_at</code> به‌جای حذف فیزیکی، برای بازیابی و سوابق؛ ولی یادت باشد همه‌ی کوئری‌ها <code>deleted_at IS NULL</code> را لحاظ کنند.</li>' +
            '<li><strong>ORM:</strong> Prisma، Drizzle یا TypeORM کار با دیتابیس را تایپ‌دار می‌کنند؛ ولی SQL پایه را بلد باش تا بدانی ORM چه کوئری‌ای می‌زند.</li>' +
            '<li><strong>مهاجرت (Migration):</strong> تغییر ساختار دیتابیس باید نسخه‌دار و برگشت‌پذیر باشد و بدون downtime روی جدول‌های بزرگ انجام شود.</li>' +
            '</ul>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>چرا برای فرانت مهم است؟</b><p>خیلی از باگ‌های «کندی اپ» در واقع کندی API است: صفحه‌بندی بد، N+1 در بک‌اند، نبود ایندکس یا کوئری سنگین. وقتی این‌ها را بفهمی، می‌توانی با تیم بک‌اند دقیق حرف بزنی و مشکل را در جای درست حل کنی.</p></div></div>'
        }
      ],
      quiz: {
        q: 'اگر کوئری‌های فیلترشده روی یک جدول بزرگ کند شده‌اند، اولین اقدام منطقی چیست؟',
        opts: ['افزودن رم بیشتر به سرور', 'بررسی EXPLAIN و افزودن ایندکس مناسب روی ستون‌های WHERE/JOIN', 'تبدیل همه‌ی داده‌ها به JSON در فرانت', 'کش کردن همه‌ی پاسخ‌ها برای همیشه'],
        a: 1,
        why: 'ایندکس مناسب روی ستون‌هایی که در فیلتر و مرتب‌سازی استفاده می‌شوند، بزرگ‌ترین اثر را دارد و با EXPLAIN می‌توانی قبل و بعد را بسنجی.'
      }
    },
    {
      id: 'algorithms-big-o',
      title: 'الگوریتم‌ها، ساختار داده و Big-O',
      mins: '۹',
      lvl: 'mid',
      summary: 'چرا مهندس فرانت‌اند هم به Big-O نیاز دارد؟ آرایه، Map، Set، پشته، صف، درخت و الگوریتم‌های پرتکرار در مصاحبه و کد روزمره.',
      tags: ['algorithms', 'data structures', 'big o', 'complexity', 'map', 'interview'],
      sections: [
        {
          t: 'Big-O: زبان سنجش رشد',
          h: '<p>Big-O می‌گوید وقتی اندازه‌ی ورودی (n) بزرگ می‌شود، زمان یا حافظه‌ی الگوریتم چقدر رشد می‌کند. ثابت‌ها را نادیده می‌گیرد و بدترین حالت را می‌سنجد. برای nهای کوچک فرقی نمی‌کند؛ برای nهای بزرگ (مثلاً هزاران آیتم) تفاوت بین O(n²) و O(n log n) بین «فریز شدن» و «روان بودن» است.</p>' +
            '<div class="table-wrap"><table><thead><tr><th>پیچیدگی</th><th>نام</th><th>مثال روزمره</th></tr></thead><tbody>' +
            '<tr><td><code>O(1)</code></td><td>ثابت</td><td>دسترسی به ایندکس آرایه، <code>Map.get</code>، <code>Set.has</code></td></tr>' +
            '<tr><td><code>O(log n)</code></td><td>لگاریتمی</td><td>جستجوی دودویی در آرایه‌ی مرتب</td></tr>' +
            '<tr><td><code>O(n)</code></td><td>خطی</td><td>یک بار گشتن آرایه (<code>map</code>/<code>filter</code>)</td></tr>' +
            '<tr><td><code>O(n log n)</code></td><td>خطی-لگاریتمی</td><td>مرتب‌سازی خوب (<code>sort</code>)</td></tr>' +
            '<tr><td><code>O(n²)</code></td><td>مربعی</td><td>حلقه‌ی تو در تو؛ جستجوی خطی داخل حلقه</td></tr>' +
            '<tr><td><code>O(2ⁿ)</code> / <code>O(n!)</code></td><td>نمایی / فاکتوریل</td><td>زیرمسئله‌های تکراری بدون کش، جایگشت‌ها</td></tr>' +
            '</tbody></table></div>' +
            '<pre data-lang="js"><code>// O(n²) — برای هر آیتم کل آرایه را می‌گردد\nfunction hasDuplicateSlow(items) {\n  for (let i = 0; i &lt; items.length; i++)\n    for (let j = i + 1; j &lt; items.length; j++)\n      if (items[i] === items[j]) return true;\n  return false;\n}\n\n// O(n) — با Set\nfunction hasDuplicate(items) {\n  const seen = new Set();\n  for (const item of items) {\n    if (seen.has(item)) return true;\n    seen.add(item);\n  }\n  return false;\n}</code></pre>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قانون تجربه</b><p>در فرانت‌اند، هر جا حلقه‌ی تو در تو دیدی، به Map/Set فکر کن: به‌جای جستجوی خطی در آرایه، یک بار ایندکس بساز و بعد O(1) جستجو کن.</p></div></div>'
        },
        {
          t: 'ساختارهای داده در جاوااسکریپت',
          h: '<ul>' +
            '<li><strong>Array:</strong> دسترسی با ایندکس O(1)، جستجو O(n)، <code>push/pop</code> O(1)، <code>unshift/shift</code> O(n). برای صف از آرایه با shift در حلقه استفاده نکن؛ با یک اشاره‌گر (head index) یا ساختار مشابه کار کن.</li>' +
            '<li><strong>Map:</strong> جفت کلید-مقدار با هر نوع کلید، حفظ ترتیب ورود، <code>get/set/has/delete</code> O(1). برای کش، ایندکس با id، شمارش تکرار.</li>' +
            '<li><strong>Set:</strong> مجموعه‌ی یکتا با <code>add/has/delete</code> O(1). حذف تکراری‌ها و بررسی عضویت.</li>' +
            '<li><strong>WeakMap/WeakSet:</strong> کلیدها شیء هستند و مانع Garbage Collection نمی‌شوند؛ مناسب متادیتای همراه شیء.</li>' +
            '<li><strong>Stack و Queue:</strong> جاوااسکریپت مستقیم ندارد ولی با آرایه یا لیست پیوندی پیاده می‌شود؛ در الگوریتم‌ها (DFS، BFS، مسیریابی) پرکاربردند.</li>' +
            '<li><strong>درخت و گراف:</strong> ساختار منو، دسته‌بندی محصولات، وابستگی‌ها و نمودارها. پیمایش با BFS (کوتاه‌ترین مسیر در گراف بدون وزن) و DFS (جستجوی عمیق، تشخیص چرخه).</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// الگوی پرکاربرد: گروه‌بندی با Map در یک پاس O(n)\nfunction groupBy(items, keyFn) {\n  const map = new Map();\n  for (const item of items) {\n    const key = keyFn(item);\n    if (!map.has(key)) map.set(key, []);\n    map.get(key).push(item);\n  }\n  return map;\n}\n\n// پنجره‌ی لغزان (Sliding Window): طولانی‌ترین زیررشته بدون تکرار O(n)\nfunction longestUnique(s) {\n  const last = new Map();\n  let start = 0, best = 0;\n  for (let i = 0; i &lt; s.length; i++) {\n    if (last.has(s[i]) &amp;&amp; last.get(s[i]) &gt;= start) start = last.get(s[i]) + 1;\n    last.set(s[i], i);\n    best = Math.max(best, i - start + 1);\n  }\n  return best;\n}\n\n// جستجوی دودویی O(log n) روی آرایه‌ی مرتب\nfunction binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo &lt;= hi) {\n    const mid = (lo + hi) &gt;&gt; 1;\n    if (arr[mid] === target) return mid;\n    if (arr[mid] &lt; target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}</code></pre>'
        },
        {
          t: 'الگوریتم‌های مصاحبه و راهبرد حل مسئله',
          h: '<p>در مصاحبه‌های فرانت‌اند و مهندسی نرم‌افزار این موضوعات بیشتر تکرار می‌شوند:</p>' +
            '<ul>' +
            '<li><strong>قالب‌بندی و تحلیل داده:</strong> groupBy، شمارش تکرار، مرتب‌سازی سفارشی، ادغام لیست‌ها، حذف تکراری‌ها.</li>' +
            '<li><strong>دو اشاره‌گر / پنجره‌ی لغزان:</strong> مجموع زیرآرایه، رشته‌ی پلیندروم، طولانی‌ترین زیررشته.</li>' +
            '<li><strong>Hash Map:</strong> Two Sum، آناگرام، گروه‌بندی، cache با LRU (با Map و مرتب‌سازی ترتیب).</li>' +
            '<li><strong>بازگشتی (Recursion) و درخت:</strong> پیمایش درخت منو، flatten کردن آبجکت تودرتو، clone عمیق، memoization.</li>' +
            '<li><strong>صف و پشته:</strong> متعادل‌کننده‌ی پرانتزها، اعتبارسنجی مسیر، BFS/DFS.</li>' +
            '<li><strong>Debounce/Throttle و Promise:</strong> الگوریتم‌های async هم در مصاحبه‌ی فرانت‌اند پرتکرارند (مثلاً پیاده‌سازی Promise.all به صورت دستی).</li>' +
            '</ul>' +
            '<h3>روش حل در مصاحبه</h3>' +
            '<ol>' +
            '<li>سؤال را تکرار و مثال‌ها و ورودی‌های لبه (خالی، تکراری، منفی، بزرگ) را روشن کن.</li>' +
            '<li>راه‌حل ساده‌ی درست را بگو (حتی O(n²)) و بعد بهبودش بده.</li>' +
            '<li>قبل از کدنویسی، پیچیدگی زمانی و حافظه‌ی راه‌حل نهایی را بگو.</li>' +
            '<li>کد را تمیز بنویس، با نام‌های معنادار؛ حین کد بلند فکر کن و فرض‌هایت را بگو.</li>' +
            '<li>با مثال تست کن، بعد بهینه‌سازی کن.</li>' +
            '</ol>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین روزانه</b><p>هفته‌ای ۲–۳ مسئله‌ی سطح آسان/متوسط (NeetCode، LeetCode) کافی است اگر مرتب باشد. هدف حفظ کردن جواب‌ها نیست؛ شناختن الگوها و توضیح شفاف راه‌حل است.</p></div></div>'
        }
      ],
      demo: 'big-o',
      demoNote: 'اسلایدر n را حرکت بده و رشد تعداد عملیات هر پیچیدگی را مقایسه کن.',
      quiz: {
        q: 'یافتن تکراری در آرایه‌ای با n عنصر با Set چند وقت می‌برد؟',
        opts: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'],
        a: 2,
        why: 'آرایه را یک بار می‌گردیم و هر بررسی عضویت در Set از O(1) است؛ پس کل کار خطی است.'
      }
    },
{
      id: 'auth-oauth',
      title: 'احراز هویت: Session، JWT، OAuth2 و OIDC',
      mins: '۱۱',
      lvl: 'mid',
      summary: 'کاربر کیست و چه اجازه‌ای دارد؟ مقایسه‌ی نشست کوکی‌محور و توکن‌محور، جریان‌های OAuth2، نقش OpenID Connect و اشتباهات امنیتی رایج.',
      tags: ['auth', 'oauth2', 'oidc', 'jwt', 'session', 'cookie', 'refresh token', 'pkce'],
      sections: [
        {
          t: 'احراز هویت و مجوزدهی',
          h: '<p>دو سؤال متفاوت‌اند: <strong>Authentication</strong> «تو کی هستی؟» و <strong>Authorization</strong> «تو اجازه‌ی چه کاری را داری؟». همیشه اول هویت را اثبات کن و بعد مجوز را بررسی کن؛ در سمت سرور، نه فقط در UI.</p>' +
            '<h3>دو مدل اصلی</h3>' +
            '<div class="table-wrap"><table><thead><tr><th>ویژگی</th><th>نشست با کوکی (Session)</th><th>توکن (JWT)</th></tr></thead><tbody>' +
            '<tr><td>داده کجاست؟</td><td>در حافظه/دیتابیس سرور؛ مرورگر فقط شناسه را دارد</td><td>خود توکن حامل اطلاعات امضاشده است</td></tr>' +
            '<tr><td>خروج از حساب</td><td>فوری؛ نشست روی سرور حذف می‌شود</td><td>سخت؛ تا انقضا معتبر است مگر لیست سیاه داشته باشی</td></tr>' +
            '<tr><td>چند دامنه/اپ موبایل</td><td>با CORS و SameSite محدودیت دارد</td><td>راحت‌تر بین سرویس‌ها و دستگاه‌ها جابه‌جا می‌شود</td></tr>' +
            '<tr><td>امنیت در مرورگر</td><td>کوکی <code>HttpOnly; Secure; SameSite</code> در برابر XSS مقاوم‌تر</td><td>در localStorage در برابر XSS آسیب‌پذیر است</td></tr>' +
            '<tr><td>مقیاس</td><td>نیاز به انبار مشترک نشست (Redis)</td><td>بدون وضعیت؛ اما لغو توکن دشوارتر</td></tr>' +
            '</tbody></table></div>' +
            '<p>برای یک اپ وب معمولی، نشست با کوکی <code>HttpOnly</code> ساده‌ترین و امن‌ترین انتخاب است. JWT وقتی می‌درخشد که چند سرویس مستقل یا کلاینت موبایل داریم و باید هویت را بدون پرسیدن از یک دیتابیس مرکزی منتقل کنیم.</p>'
        },
        {
          t: 'OAuth2 و OIDC در یک نگاه',
          h: '<p><strong>OAuth2</strong> یک چارچوب مجوزدهی است: «به اپ سوم اجازه بده از طرف من به بخشی از داده‌هایم دسترسی بگیرد» بدون اینکه رمز عبور را به او بدهد. <strong>OpenID Connect</strong> یک لایه‌ی هویت روی OAuth2 است که در نهایت یک <em>ID Token</em> (JWT) با اطلاعات کاربر برمی‌گرداند.</p>' +
            '<ul>' +
            '<li><strong>Authorization Code + PKCE:</strong> جریان استاندارد برای اپ‌های وب و موبایل و SPA. کاربر به صفحه‌ی شناسه‌دهنده (Keycloak، Auth0، Google، Microsoft) می‌رود، وارد می‌شود، و با یک <code>code</code> یک‌بارمصرف برمی‌گردد.</li>' +
            '<li><strong>PKCE:</strong> اپ یک code_verifier می‌سازد و هش آن (code_challenge) را می‌فرستد؛ هنگام گرفتن توکن، verifier را می‌دهد. جلوی دزدیدن code در SPAها را می‌گیرد.</li>' +
            '<li><strong>Client Credentials:</strong> برای ارتباط ماشین‌به‌ماشین، بدون کاربر.</li>' +
            '<li><strong>Implicit و Password:</strong> منسوخ‌اند؛ استفاده نکن.</li>' +
            '</ul>' +
            '<pre data-lang="http"><code>1) کاربر → /authorize?response_type=code&amp;client_id=shop&amp;redirect_uri=https://shop.example/callback&amp;scope=openid profile email&amp;code_challenge=...&amp;state=xyz\n2) بازگشت → /callback?code=ABC&amp;state=xyz\n3) اپ (سرور یا BFF) → POST /token  (code + code_verifier)\n4) پاسخ → { access_token, refresh_token, id_token, expires_in }</code></pre>' +
            '<p>توکن‌ها را سمت سرور یا BFF نگه دار و به مرورگر فقط کوکی نشست بده؛ اگر SPA مستقیم توکن می‌گیرد، access token را در حافظه نگه دار و refresh token را در کوکی <code>HttpOnly</code> بگذار.</p>'
        },
        {
          t: 'JWT و اشتباهات امنیتی',
          h: '<p>JWT سه بخش دارد: هدر، payload (claims) و امضا. <strong>payload رمزنگاری نمی‌شود</strong> و هر کسی می‌تواند آن را بخواند؛ پس اطلاعات حساس داخلش نگذار و همیشه امضا و <code>exp</code> و <code>iss</code> و <code>aud</code> را در سرور بررسی کن.</p>' +
            '<ul>' +
            '<li><strong>الگوریتم را ثابت کن:</strong> سرور فقط الگوریتم انتظار رفته (مثلاً RS256) را قبول کند؛ به <code>alg: "none"</code> اعتماد نکن.</li>' +
            '<li><strong>الگوی توکن دوگانه:</strong> access token کوتاه‌عمر (۵ تا ۱۵ دقیقه) و refresh token بلندعمر که قابل ابطال است و با چرخش (rotation) و تشخیص استفاده‌ی مجدد کار می‌کند.</li>' +
            '<li><strong>رمز عبور:</strong> با الگوریتم کند و مناسب مثل Argon2id یا bcrypt با salt ذخیره کن؛ هرگز SHA-256 ساده.</li>' +
            '<li><strong>CSRF و XSS:</strong> کوکی نشست را با <code>SameSite=Lax</code> یا <code>Strict</code> و در صورت نیاز CSRF token محافظت کن؛ توکن را در localStorage نگه ندار.</li>' +
            '<li><strong>در کنترل دسترسی:</strong> هر endpoint باید مجوز را خودش چک کند؛ مخفی کردن دکمه در UI امنیت نیست.</li>' +
            '<li><strong>Identification:</strong> خطای ورود پیام مبهم «نام کاربری یا رمز اشتباه است» بده تا مشخص نشود کدام حساب وجود دارد؛ نرخ تلاش را محدود کن.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>برای مصاحبه</b><p>سؤال «برای اپ خودت Session یا JWT؟» جواب قوی: برای اپ وب تک‌سروره Session با کوکی HttpOnly؛ JWT وقتی چند سرویس و کلاینت غیرمرورگری داریم و می‌خواهیم بی‌وضعیت مقیاس بگیریم؛ در هر دو حالت توکن کوتاه‌عمر، چرخش، ابطال و کنترل دسترسی سمت سرور لازم است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام جریان OAuth2 برای یک SPA یا اپ موبایل امروز استاندارد است؟',
        opts: ['Implicit Flow', 'Resource Owner Password Flow', 'Authorization Code با PKCE', 'Client Credentials بدون کاربر'],
        a: 2,
        why: 'Authorization Code + PKCE کد یک‌بارمصرف را با اثبات مالکیت کلید محافظت می‌کند و برای کلاینت‌هایی که نمی‌توانند سکرت را امن نگه دارند (SPA و موبایل) طراحی شده است.'
      }
    },
    {
      id: 'queues-caching',
      title: 'کش، صف پیام و پردازش پس‌زمینه',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'وقتی کار سنگین را نباید در چرخه‌ی درخواست انجام داد: Redis، الگوهای کش، صف‌ها، کارگرها، idempotency و تضمین تحویل پیام.',
      tags: ['redis', 'queue', 'kafka', 'rabbitmq', 'worker', 'background jobs', 'caching', 'rate limit'],
      sections: [
        {
          t: 'چرا کار را به پس‌زمینه می‌بریم؟',
          h: '<p>ارسال ایمیل، تولید PDF، پردازش ویدیو، همگام‌سازی با سرویس بیرونی و محاسبه‌ی گزارش‌های سنگین نباید کاربر را منتظر بگذارند و تایم‌اوت درخواست HTTP را پر کنند. الگوی استاندارد:</p>' +
            '<ol>' +
            '<li>سرور درخواست را اعتبارسنجی می‌کند و یک رکورد «در حال پردازش» می‌سازد.</li>' +
            '<li>یک پیام به صف می‌فرستد (با شناسه‌ی کار).</li>' +
            '<li>کارگر (Worker) پیام را برمی‌دارد و کار سنگین را انجام می‌دهد.</li>' +
            '<li>وضعیت کار در دیتابیس به‌روز می‌شود و کاربر از طریق polling یا WebSocket/SSE نتیجه را می‌بیند.</li>' +
            '</ol>' +
            '<p>مزیت‌ها: پاسخ سریع، مقاومت در برابر موج ترافیک (صف بافر می‌شود)، تلاش مجدد خودکار و جداسازی خطا.</p>'
        },
        {
          t: 'کش در سمت سرور',
          h: '<p>مثل کش مرورگر، اینجا هم چند الگو داری:</p>' +
            '<ul>' +
            '<li><strong>Cache-Aside:</strong> اول کش را بخوان؛ اگر نبود از دیتابیس بگیر و با TTL بنویس. ساده و رایج‌ترین.</li>' +
            '<li><strong>Write-Through:</strong> همزمان در کش و دیتابیس بنویس؛ سازگاری بیشتر، نوشتن کندتر.</li>' +
            '<li><strong>Stampede (Thundering Herd):</strong> وقتی یک کلید پرطرفدار منقضی می‌شود، صدها درخواست همزمان به دیتابیس می‌زنند. راه‌حل: قفل توزیع‌شده یا single-flight کردن محاسبه.</li>' +
            '<li><strong>TTL تصادفی:</strong> به مدت کش کمی نویز اضافه کن تا انقضاها همزمان نشوند.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>async function getProduct(id) {\n  const key = `product:${id}`;\n  const hit = await redis.get(key);\n  if (hit) return JSON.parse(hit);\n\n  const product = await db.product.find(id);\n  await redis.set(key, JSON.stringify(product), "EX", 60 + Math.floor(Math.random() * 30));\n  return product;\n}\n\n// الگوی قفل برای جلوگیری از stampede\nconst lock = await redis.set(`lock:${key}`, "1", "NX", "EX", 5);</code></pre>' +
            '<p>کش مناسب برای داده‌های پرخواننده و کم‌نویسنده مثل کاتالوگ، تنظیمات، پروفایل عمومی و نتیجه‌ی کوئری‌های سنگین. کش را همیشه با تغییر داده باطل کن (یا TTL کوتاه بگذار) و «آبدار بودن» پاسخ‌های شخصی‌سازی‌شده را فراموش نکن.</p>'
        },
        {
          t: 'صف‌ها، کارگرها و تضمین‌ها',
          h: '<ul>' +
            '<li><strong>ابزارها:</strong> Redis (با BullMQ برای کارهای سبک و تاخیری)، RabbitMQ (مسیریابی پیچیده)، SQS (مدیریت‌شده روی AWS)، Kafka (جریان رویداد با نگهداری و مصرف‌کنندگان متعدد).</li>' +
            '<li><strong>At-least-once:</strong> پیام‌رسان‌ها معمولاً حداقل یک بار تحویل می‌دهند؛ پس مصرف‌کننده باید idempotent باشد (مثلاً با کلید یکتای کار یا جدول «پردازش‌شده‌ها»).</li>' +
            '<li><strong>تلاش مجدد و Dead Letter Queue:</strong> برای خطاهای گذرا back-off نمایی بگذار و بعد از چند تلاش پیام را به DLQ بفرست تا بررسی دستی شود.</li>' +
            '<li><strong>Delay و زمان‌بندی:</strong> کارهای آینده (یادآوری، انقضای سبد) با delayed job یا cron.</li>' +
            '<li><strong>مشاهده‌پذیری صف:</strong> طول صف، نرخ پردازش، نرخ خطا و زمان انتظار را اندازه بگیر؛ هشدار روی رشد صف.</li>' +
            '<li><strong>تراکنش + صف:</strong> پیام را بعد از commit دیتابیس بفرست (Outbox Pattern) تا در صورت خطا پیام گم یا تکراری نشود.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// کارگر با BullMQ\nconst worker = new Worker("emails", async (job) => {\n  const { orderId } = job.data;\n  if (await processed(orderId, "order-email")) return; // idempotent\n  await mailer.sendOrderConfirmation(orderId);\n  await markProcessed(orderId, "order-email");\n}, { connection: redis, concurrency: 5 });\n\nworker.on("failed", (job, err) => log.error({ jobId: job.id, err }));</code></pre>' +
            '<div class="callout info"><span class="ci">🔎</span><div><b>Rate Limiting</b><p>الگوریتم‌های رایج محدودسازی نرخ هم روی کش/Redis پیاده می‌شوند: Token Bucket یا Sliding Window. کلید را بر اساس کاربر، IP یا API Key بگذار و پاسخ 429 همراه با هدرهای <code>Retry-After</code> و <code>X-RateLimit-*</code> برگردان.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام الگوی کش برای داده‌ی پرخواننده و کم‌نویسنده ساده‌ترین و رایج‌ترین است؟',
        opts: ['Write-Behind با چند لایه', 'Cache-Aside: خواندن از کش، در صورت نبود از دیتابیس و نوشتن با TTL', 'کش نکردن هیچ داده‌ای', 'نگه داشتن داده فقط در localStorage کاربر'],
        a: 1,
        why: 'Cache-Aside (Lazy Loading) کش را فقط وقتی پر می‌کند که لازم باشد و با TTL از کهنه شدن جلوگیری می‌کند؛ پیاده‌سازی و درک آن ساده است.'
      }
    },
    {
      id: 'databases-in-practice',
      title: 'SQL در عمل: ایندکس، تراکنش و انتخاب NoSQL',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'فراتر از CRUD: ایندکس و نقشه‌ی اجرای کوئری، تراکنش و سطح ایزولاسیون، N+1، مهاجرت‌ها و اینکه کدام دیتابیس برای چه کاری ساخته شده است.',
      tags: ['sql', 'index', 'transaction', 'acid', 'nosql', 'postgres', 'mongodb', 'migrations'],
      sections: [
        {
          t: 'ایندکس و نقشه‌ی اجرا',
          h: '<p>ایندکس مثل فهرست کتاب است: بدون آن دیتابیس باید همه‌ی ردیف‌ها را اسکن کند. اما هر ایندکس نوشتن را کمی کندتر و فضای دیسک را بیشتر می‌کند؛ پس فقط برای ستون‌هایی که در <code>WHERE</code>، <code>JOIN</code>، <code>ORDER BY</code> و <code>GROUP BY</code> استفاده می‌شوند و گزینش‌پذیری کافی دارند ساخته می‌شود.</p>' +
            '<pre data-lang="sql"><code>-- کوئری پرتکرار: سفارش‌های یک کاربر به ترتیب تاریخ\nCREATE INDEX idx_orders_user_created ON orders (user_id, created_at DESC);\n\nEXPLAIN ANALYZE\nSELECT * FROM orders\nWHERE user_id = 42\nORDER BY created_at DESC\nLIMIT 20;</code></pre>' +
            '<ul>' +
            '<li><strong>Index مرکب:</strong> ترتیب ستون‌ها مهم است؛ <code>(user_id, status)</code> برای فیلتر روی <code>user_id</code> و هر دو خوب است، اما برای فیلتر فقط <code>status</code> نه.</li>' +
            '<li><strong>Sargable:</strong> نوشتن <code>WHERE DATE(created_at) = "2026-01-01"</code> ایندکس را بی‌اثر می‌کند؛ بازه‌ی <code>created_at &gt;= ... AND &lt; ...</code> بنویس.</li>' +
            '<li><strong>Covering Index:</strong> اگر ایندکس همه‌ی ستون‌های موردنیاز کوئری را داشته باشد، دیتابیس حتی به جدول اصلی نمی‌رود.</li>' +
            '<li><strong>N+1:</strong> گرفتن لیست محصولات و بعد برای هر کدام یک کوئری برای دسته‌بندی، کلاسیک‌ترین مشکل فرانت+بک است؛ با <code>JOIN</code>، <code>IN</code> یا <code>include</code> در ORM حلش کن.</li>' +
            '<li><strong>Nقشه‌ی اجرا:</strong> در Postgres با <code>EXPLAIN ANALYZE</code> ببین آیا Seq Scan روی جدول بزرگ داری، تخمین ردیف‌ها درست است و کدام مرحله بیشترین زمان را می‌برد.</li>' +
            '</ul>'
        },
        {
          t: 'تراکنش، سازگاری و مهاجرت',
          h: '<p>تراکنش مجموعه‌ای از عملیات را «همه یا هیچ» اجرا می‌کند و خواص ACID (اتمیک، سازگاری، ایزولاسیون، پایداری) را فراهم می‌کند.</p>' +
            '<pre data-lang="sql"><code>BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nINSERT INTO transfers (from_id, to_id, amount) VALUES (1, 2, 100);\nCOMMIT;</code></pre>' +
            '<ul>' +
            '<li><strong>سطح ایزولاسیون:</strong> <code>READ COMMITTED</code> پیش‌فرض Postgres است. <code>SERIALIZABLE</code> جلوی ناهنجاری‌های پیچیده را می‌گیرد ولی ممکن است درخواست را مجبور به تلاش دوباره کند.</li>' +
            '<li><strong>مهاجرت‌ها:</strong> تغییر ساختار دیتابیس را با ابزار (Prisma Migrate، Drizzle Kit، Flyway، Knex) و فایل‌های نسخه‌دار انجام بده. برای تغییرات بزرگ، الگوی «گسترش و جمع‌کردن»: اول ستون تازه را اضافه کن، کد را سازگار کن، داده را پر کن، بعد ستون قدیمی را حذف کن.</li>' +
            '<li><strong>تراکنش کوتاه:</strong> تراکنش‌های طولانی قفل‌ها را نگه می‌دارند و سیستم را کند می‌کنند؛ کارهای بیرونی مثل ارسال ایمیل را از تراکنش بیرون بگذار.</li>' +
            '<li><strong>ORM:</strong> Prisma و Drizzle کار را راحت می‌کنند، اما بدان کوئری چه SQLای تولید می‌کند؛ گاهی یک <code>include</code> به‌جای حل N+1، یک کوئری غول می‌سازد.</li>' +
            '</ul>'
        },
        {
          t: 'SQL یا NoSQL؟',
          h: '<div class="table-wrap"><table><thead><tr><th>نوع</th><th>نمونه</th><th>برای چه داده‌ای</th><th>نکته</th></tr></thead><tbody>' +
            '<tr><td>رابطه‌ای (SQL)</td><td>PostgreSQL، MySQL</td><td>داده‌ی ساختاریافته با روابط و نیاز به تراکنش</td><td>پیش‌فرض بیشتر پروژه‌ها. Postgres با JSONB حتی نیمه‌ساختاریافته را هم می‌پذیرد</td></tr>' +
            '<tr><td>سندمحور</td><td>MongoDB</td><td>سندهای تودرتو با شکل متغیر، کاتالوگ محصول</td><td>روابط و تراکنش‌های چندسندی محدودتر است؛ برای join سنگین مناسب نیست</td></tr>' +
            '<tr><td>کلید-مقدار / کش</td><td>Redis</td><td>کش، نشست، شمارنده، صف</td><td>حافظه‌ی فرار؛ برای منبع حقیقت دائمی نه</td></tr>' +
            '<tr><td>جستجوی تمام‌متن / برداری</td><td>Elasticsearch، pgvector</td><td>جستجوی متنی پیشرفته، تشابه معنایی و RAG</td><td>معمولاً کنار دیتابیس اصلی نگه داشته می‌شود</td></tr>' +
            '<tr><td>گرافی</td><td>Neo4j</td><td>روابط پیچیده و چندگامی (شبکه‌ی اجتماعی، توصیه)</td><td>برای کاربردهای خاص</td></tr>' +
            '<tr><td>سری زمانی</td><td>TimescaleDB، InfluxDB</td><td>متریک و داده‌ی IoT</td><td>بهینه برای داده‌ی زمان‌دار حجیم</td></tr>' +
            '</tbody></table></div>' +
            '<p>الگوی رایج و حرفه‌ای: Postgres به‌عنوان دیتابیس اصلی + Redis برای کش و صف + یک موتور جستجو فقط وقتی واقعاً لازم شد. به دلایل مد روز دیتابیس اصلی را عوض نکن.</p>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>در مصاحبه</b><p>سؤال «کوئری کند است چه می‌کنی؟» جواب: با <code>EXPLAIN ANALYZE</code> نقشه‌ی اجرا را می‌بینم، ایندکس مناسب (و با ترتیب درست) اضافه می‌کنم، الگوی N+1 را حذف می‌کنم، ستون‌های لازم را انتخاب می‌کنم، و در صورت نیاز نتیجه را کش می‌کنم یا صفحه‌بندی مبتنی بر cursor را جایگزین offset می‌کنم.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام کارکرد باعث می‌شود ایندکس روی ستون created_at برای کوئری زیر بی‌استفاده بماند؟',
        opts: ['SELECT * FROM orders WHERE created_at >= "2026-01-01"', 'WHERE DATE(created_at) = "2026-01-01"', 'ORDER BY created_at DESC', 'JOIN روی created_at'],
        a: 1,
        why: 'اعمال تابع DATE روی ستون ایندکس را غیرقابل استفاده می‌کند چون دیتابیس باید تابع را برای هر ردیف حساب کند؛ به‌جای آن محدوده‌ی مستقیم روی ستون بنویس.'
      }
    }
  ]
});
