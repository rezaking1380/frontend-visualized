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
            '<pre data-lang="js"><code>import express from "express";\n// db = کلاینت Prisma فرضی؛ wrapper یعنی در Express 4 هم خطای handler async به error handler می‌رسد\n// (در Express 5 این کار خودکار است، ولی wrapper کد را مستقل از نسخه می‌کند)\nconst asyncHandler = (fn) =&gt; (req, res, next) =&gt; Promise.resolve(fn(req, res, next)).catch(next);\n\nconst app = express();\napp.use(express.json({ limit: "100kb" }));\n\nfunction badRequest(message) {\n  return Object.assign(new Error(message), { status: 400, publicMessage: message });\n}\n\n// schema + whitelist: فقط همین فیلدها از body عبور می‌کنند؛\n// فیلدهای اضافه مثل id، isAdmin یا createdAt هرگز به دیتابیس نمی‌رسند (mass assignment)\nfunction parseProductInput(body) {\n  if (!body || typeof body !== "object" || Array.isArray(body)) throw badRequest("بدنه‌ی درخواست نامعتبر است");\n  const { name, price } = body;\n  if (typeof name !== "string" || !name.trim() || name.length &gt; 200) throw badRequest("نام محصول نامعتبر است");\n  if (!Number.isInteger(price) || price &lt; 0) throw badRequest("قیمت باید عدد صحیح نامنفی باشد");\n  return { name: name.trim(), price };\n}\n\napp.get("/api/products", asyncHandler(async (req, res) =&gt; {\n  // page/limit ورودی کاربرند: NaN، صفر، منفی و اعشاری را به بازه‌ی امن clamp کن\n  const parsedPage = Number(req.query.page ?? 1);\n  const parsedLimit = Number(req.query.limit ?? 20);\n  const page = Number.isInteger(parsedPage) ? Math.min(Math.max(parsedPage, 1), 10000) : 1;\n  const limit = Number.isInteger(parsedLimit) ? Math.min(Math.max(parsedLimit, 1), 100) : 20;\n  const items = await db.products.findMany({\n    skip: (page - 1) * limit, take: limit, orderBy: { id: "asc" },\n  });\n  res.json({ items, page, limit });\n}));\n\napp.post("/api/products", asyncHandler(async (req, res) =&gt; {\n  const data = parseProductInput(req.body); // نه خود req.body\n  const product = await db.products.create({ data });\n  res.status(201).json(product);\n}));\n\n// مدیریت خطای مرکزی: جزئیات فقط در لاگ سرور؛ به کلاینت پیام sanitize شده می‌رود\napp.use((err, req, res, next) =&gt; {\n  console.error(err);\n  const status = Number.isInteger(err.status) &amp;&amp; err.status &gt;= 400 &amp;&amp; err.status &lt; 500 ? err.status : 500;\n  const message = status &lt; 500 ? (err.publicMessage ?? "درخواست نامعتبر است") : "خطای سرور";\n  res.status(status).json({ error: { message } });\n});\n\napp.listen(3000);</code></pre>' +
            '<p>در پروژه‌ی واقعی همین schema را با کتابخانه‌ای مثل zod یا valibot تعریف کن تا تایپ و اعتبارسنجی از یک منبع بیایند؛ اصل ثابت است: <strong>هرگز <code>req.body</code> را مستقیم به دیتابیس نده</strong> و <code>err.message</code> خام (که می‌تواند جزئیات داخلی مثل نام جدول یا مسیر فایل داشته باشد) را به کلاینت برنگردان.</p>' +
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
            '<li><strong>هماهنگی با درس‌های امنیت و احراز هویت:</strong> این درس محل مرجع مبانی API است و جزئیات توکن و کوکی در درس‌های «امنیت وب» و «احراز هویت» همین ماژول آمده است. نکته‌ی اتصال این دو: access token در حافظه و refresh token در کوکی HttpOnly یعنی endpoint تازه‌سازی کوکی‌محور است؛ پس برای آن بررسی <code>Origin</code> یا CSRF token هم بگذار و فقط به <code>SameSite</code> تکیه نکن.</li>' +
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
            '<li><strong><code>SameSite=Lax</code>:</strong> کوکی در درخواست‌های cross-site از نوع POST و fetch/XHR فرستاده نمی‌شود، اما در <strong>navigation سطح‌بالای cross-site با GET</strong> (کلیک روی لینک سایت دیگر به سمت سایت تو) فرستاده می‌شود. پس Lax به‌تنهایی کافی نیست.</li>' +
            '<li><strong><code>SameSite=Strict</code>:</strong> حتی در navigation سطح‌بالای cross-site هم کوکی نمی‌رود؛ امن‌تر است ولی کاربری که از لینک ایمیل یا سایت دیگر می‌آید، در اولین بارگذاری «خارج از حساب» دیده می‌شود. برای کوکی نشست اصلی معمولاً Lax و برای کوکی‌های حساس (مثل refresh token) Strict انتخاب می‌شود.</li>' +
            '<li><strong>endpoint تغییردهنده‌ی وضعیت با GET ممنوع:</strong> چون Lax در GET سطح‌بالا کوکی را می‌فرستد، اگر حذف/انتقال/تأیید با GET انجام شود، یک لینک یا حتی <code>&lt;img&gt;</code> در سایت مهاجم می‌تواند آن را به نام کاربر اجرا کند. عملیات تغییردهنده فقط با POST/PATCH/DELETE.</li>' +
            '<li>برای عملیات حساس، علاوه بر SameSite، <strong>CSRF token</strong> در هدر سفارشی یا <strong>بررسی <code>Origin</code></strong> در سرور هم لازم است؛ SameSite یک لایه‌ی کاهنده‌ی ریسک است، نه جایگزین این دو.</li>' +
            '<li>توکن CSRF (مقدار یکتای هر session) در هدر سفارشی درخواست‌های تغییردهنده.</li>' +
            '<li>بررسی هدر <code>Origin</code>/<code>Referer</code> در سرور.</li>' +
            '<li>استفاده از Authorization: Bearer برای APIهای توکنی (چون مرورگر توکن را خودکار نمی‌فرستد).</li>' +
            '</ul>' +
            '<h3>Clickjacking و هدرهای امنیتی</h3>' +
            '<pre data-lang="http"><code>Content-Security-Policy: default-src \'self\'; script-src \'self\' \'nonce-&lt;random-per-response&gt;\'; style-src \'self\'; img-src \'self\' data:; connect-src \'self\'; object-src \'none\'; base-uri \'self\'; form-action \'self\'; frame-ancestors \'none\'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin\nStrict-Transport-Security: max-age=31536000; includeSubDomains</code></pre>' +
            '<p><strong>CSP دفاع اصلی در برابر XSS نیست؛ defense-in-depth است.</strong> دفاع اصلی همان output encoding درست در هر context (متن، attribute، URL) و sanitization با DOMPurify وقتی واقعاً HTML لازم داری است. CSP لایه‌ی دوم است: اگر با وجود آن‌ها تزریقی رخ داد، مرورگر جلوی اجرای اسکریپت تزریق‌شده را می‌گیرد و اثر حمله را کم می‌کند.</p>' +
            '<ul>' +
            '<li>منبع‌ها را تا جای ممکن محدود کن: <code>script-src \'self\'</code> به‌همراه <code>nonce</code> یکتا و تصادفی برای هر پاسخ (همان nonce روی تگ‌های script مجاز صفحه) یا <code>hash</code> اسکریپت‌های inline ثابت. اجازه دادن به یک CDN عمومی یعنی هر اسکریپتی که روی آن دامنه میزبانی شود (از جمله محتوای کاربر یا endpointهای JSONP) می‌تواند در صفحه‌ی تو اجرا شود؛ اسکریپت را خودت میزبانی کن.</li>' +
            '<li>directiveهای پایه را فراموش نکن: <code>object-src \'none\'</code> (بدون plugin)، <code>base-uri \'self\'</code> (جلوگیری از دزدیدن آدرس‌های نسبی با تگ base تزریقی)، <code>form-action \'self\'</code> و <code>frame-ancestors</code> برای Clickjacking.</li>' +
            '<li>اول با <code>Content-Security-Policy-Report-Only</code> شروع کن، گزارش تخلف‌ها را ببین و بعد enforce کن تا صفحه‌ی سالم را نشکنی.</li>' +
            '</ul>' +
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
        why: 'کوکی HttpOnly را جاوااسکریپت نمی‌تواند بخواند (ضد XSS) و Secure فقط روی HTTPS می‌فرستد؛ SameSite هم ریسک CSRF را کم می‌کند، ولی برای عملیات حساس همچنان CSRF token یا بررسی Origin لازم است.'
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
      title: 'Big-O و انتخاب ساختار داده در فرانت‌اند',
      mins: '۹',
      lvl: 'mid',
      summary: 'Big-O به زبان ساده و انتخاب ساختار داده برای مسئله‌ی واقعی فرانت‌اند: هزینه‌ی الگوریتم داخل UI کجا دیده می‌شود؟ تمرین مصاحبه در بانک ۶۶ الگوریتم سایت است و اینجا تکرار نمی‌شود.',
      tags: ['algorithms', 'data structures', 'big o', 'complexity', 'map', 'interview'],
      sections: [
        {
          t: 'Big-O: زبان سنجش رشد',
          h: '<p>Big-O یک <strong>کران بالای مجانبی</strong> است: می‌گوید وقتی اندازه‌ی ورودی (n) بزرگ می‌شود، زمان یا حافظه‌ی الگوریتم حداکثر با چه نرخی رشد می‌کند. Big-O ذاتاً «بدترین حالت» نیست؛ همین نماد برای تحلیل best case، average case، worst case و حالت مستهلک (amortized) هم به کار می‌رود و باید بگویی کدام را منظورت است. ثابت‌ها و جمله‌های کوچک‌تر نادیده گرفته می‌شوند، پس برای nهای کوچک ممکن است الگوریتم «بدتر» سریع‌تر باشد؛ برای nهای بزرگ (هزاران آیتم در یک لیست) تفاوت O(n²) و O(n log n) تفاوت «فریز شدن» و «روان بودن» UI است.</p>' +
            '<div class="table-wrap"><table><thead><tr><th>پیچیدگی</th><th>نام</th><th>مثال روزمره</th></tr></thead><tbody>' +
            '<tr><td><code>O(1)</code></td><td>ثابت</td><td>دسترسی به ایندکس آرایه؛ <code>Map.get</code> و <code>Set.has</code> به‌طور میانگین/مستهلک</td></tr>' +
            '<tr><td><code>O(log n)</code></td><td>لگاریتمی</td><td>جستجوی دودویی در آرایه‌ی مرتب</td></tr>' +
            '<tr><td><code>O(n)</code></td><td>خطی</td><td>یک بار گشتن آرایه (<code>map</code>/<code>filter</code>)</td></tr>' +
            '<tr><td><code>O(n log n)</code></td><td>خطی-لگاریتمی</td><td><code>sort</code> — وابسته به پیاده‌سازی موتور و شکل ورودی؛ موتورهای مدرن معمولاً در بدترین حالت O(n log n) و برای ورودی تقریباً مرتب نزدیک O(n) هستند، به‌علاوه‌ی هزینه‌ی خود comparator</td></tr>' +
            '<tr><td><code>O(n²)</code></td><td>مربعی</td><td>حلقه‌ی تو در تو؛ جستجوی خطی داخل حلقه</td></tr>' +
            '<tr><td><code>O(2ⁿ)</code> / <code>O(n!)</code></td><td>نمایی / فاکتوریل</td><td>زیرمسئله‌های تکراری بدون کش، جایگشت‌ها</td></tr>' +
            '</tbody></table></div>' +
            '<pre data-lang="js"><code>// O(n²) — برای هر آیتم کل آرایه را می‌گردد\nfunction hasDuplicateSlow(items) {\n  for (let i = 0; i &lt; items.length; i++)\n    for (let j = i + 1; j &lt; items.length; j++)\n      if (items[i] === items[j]) return true;\n  return false;\n}\n\n// O(n) — با Set\nfunction hasDuplicate(items) {\n  const seen = new Set();\n  for (const item of items) {\n    if (seen.has(item)) return true;\n    seen.add(item);\n  }\n  return false;\n}</code></pre>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قانون تجربه</b><p>در فرانت‌اند، هر جا حلقه‌ی تو در تو یا <code>find</code>/<code>includes</code> داخل حلقه دیدی، به Map/Set فکر کن: یک بار ایندکس بساز و بعد هر جستجو به‌طور میانگین O(1) می‌شود. هزینه‌ی ساختن ایندکس O(n) و حافظه‌ی اضافه را هم در حساب بیاور.</p></div></div>'
        },
        {
          t: 'انتخاب ساختار داده برای مسئله‌ی واقعی فرانت‌اند',
          h: '<ul>' +
            '<li><strong>Array:</strong> وقتی ترتیب و رندر لیست مهم است. دسترسی با ایندکس O(1)، جستجو O(n)، <code>push/pop</code> به‌طور مستهلک O(1)، <code>unshift/shift</code> از O(n) چون بقیه‌ی عناصر جابه‌جا می‌شوند. برای صف از <code>shift</code> در حلقه استفاده نکن؛ اشاره‌گر head نگه دار.</li>' +
            '<li><strong>Map:</strong> ایندکس با id برای join کردن دو لیست، کش نتیجه و شمارش تکرار. <code>get/set/has/delete</code> به‌طور میانگین/مستهلک O(1) است (در بدترین حالتِ برخوردهای hash می‌تواند بدتر شود) و ترتیب ورود حفظ می‌شود.</li>' +
            '<li><strong>Set:</strong> آیتم‌های انتخاب‌شده، حذف تکراری‌ها و بررسی عضویت؛ <code>add/has/delete</code> به‌طور میانگین/مستهلک O(1).</li>' +
            '<li><strong>WeakMap/WeakSet:</strong> کلیدها شیء هستند و مانع Garbage Collection نمی‌شوند؛ مناسب متادیتای همراه شیء.</li>' +
            '<li><strong>Stack و Queue:</strong> تاریخچه‌ی undo/redo و ناوبری با Stack؛ صف کارهای پس‌زمینه و پردازش تکه‌ای لیست بزرگ با Queue (با اشاره‌گر head روی آرایه).</li>' +
            '<li><strong>درخت:</strong> منو و دسته‌بندی تودرتو؛ برای رندر، اول آن را به لیست تختِ ردیف‌های قابل‌مشاهده تبدیل کن تا virtualization و صفحه‌بندی ساده شود. پیمایش عمیق (DFS) و سطحی (BFS) و بقیه‌ی الگوهای مصاحبه‌ای در بانک ۶۶ الگوریتم تمرین می‌شوند.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// join دو لیست: O(n × m) با find داخل حلقه، در برابر O(n + m) با ایندکس Map\nconst userById = new Map(users.map((u) =&gt; [u.id, u]));\nconst rows = orders.map((o) =&gt; ({ ...o, user: userById.get(o.userId) }));\n\n// گروه‌بندی در یک پاس O(n) — مثلاً سفارش‌ها بر اساس وضعیت برای ستون‌های کانبان\nfunction groupBy(items, keyFn) {\n  const map = new Map();\n  for (const item of items) {\n    const key = keyFn(item);\n    if (!map.has(key)) map.set(key, []);\n    map.get(key).push(item);\n  }\n  return map;\n}</code></pre>'
        },
        {
          t: 'هزینه‌ی الگوریتم داخل UI و تمرین مصاحبه',
          h: '<ul>' +
            '<li><strong>مسیر رندر را سبک نگه دار:</strong> filter/sort/groupBy روی لیست بزرگ در هر رندر یا هر keystroke یعنی کار تکراری روی main thread و افت فریم. نتیجه را با ورودی ثابت memoize کن (مثلاً <code>useMemo</code>)، جستجو را debounce کن و برای جستجوی متنی ایندکس از پیش بساز.</li>' +
            '<li><strong>DOM هم هزینه دارد:</strong> حتی الگوریتم O(n) اگر هزاران گره DOM بسازد کند است؛ برای لیست بلند virtualization یا صفحه‌بندی، و برای درخت منو فقط ردیف‌های باز را رندر کن.</li>' +
            '<li><strong>ثابت‌ها و تخصیص حافظه:</strong> Big-O ثابت‌ها را پنهان می‌کند؛ ساختن آبجکت و آرایه‌ی میانی زیاد یعنی فشار روی Garbage Collection. اول با Profiler اندازه بگیر، بعد بهینه کن؛ بهینه‌سازی حدسی روی n کوچک معمولاً فقط کد را پیچیده می‌کند.</li>' +
            '<li><strong>کار سنگین را از main thread بیرون ببر:</strong> اگر محاسبه ذاتاً بزرگ است (پارس، تبدیل داده‌ی حجیم)، Web Worker یا سرور جای آن است، نه ریزبهینه‌سازی حلقه.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین مصاحبه اینجاست، نه در این درس</b><p>الگوهای مصاحبه‌ای — دو اشاره‌گر، پنجره‌ی لغزان، جستجوی دودویی، BFS/DFS، بازگشتی و memoization، LRU و بقیه — در <strong>بانک ۶۶ الگوریتم</strong> همین سایت با تمرین آمده‌اند؛ برای آماده‌سازی مصاحبه سراغ همان بانک برو. این درس فقط برای تصمیم روزمره است: کدام ساختار داده، با چه هزینه‌ای، داخل UI واقعی.</p></div></div>'
        }
      ],
      demo: 'big-o',
      demoNote: 'اسلایدر n را حرکت بده و رشد تعداد عملیات هر پیچیدگی را مقایسه کن.',
      quiz: {
        q: 'یافتن تکراری در آرایه‌ای با n عنصر با Set چند وقت می‌برد؟',
        opts: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'],
        a: 2,
        why: 'آرایه را یک بار می‌گردیم و هر بررسی عضویت در Set به‌طور میانگین O(1) است؛ پس کل کار به‌طور میانگین خطی است.'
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
            '<li><strong>CSRF و XSS:</strong> کوکی نشست را با <code>SameSite=Lax</code> (یا <code>Strict</code> برای کوکی‌های حساس مثل refresh token) بگذار، اما یادت باشد Lax در navigation سطح‌بالای cross-site با GET کوکی را می‌فرستد؛ پس عملیات تغییردهنده با GET انجام نشود و برای عملیات حساس CSRF token یا بررسی <code>Origin</code> هم داشته باش. توکن را در localStorage نگه ندار.</li>' +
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
            '<pre data-lang="js"><code>import { randomUUID } from "node:crypto";\n\nconst sleep = (ms) =&gt; new Promise((resolve) =&gt; setTimeout(resolve, ms));\n\n// release اتمیک: فقط اگر قفل هنوز مال ماست حذفش کن (چک و حذف در یک اسکریپت Lua)\nconst RELEASE_LOCK = `\n  if redis.call("get", KEYS[1]) == ARGV[1] then\n    return redis.call("del", KEYS[1])\n  end\n  return 0`;\n\nasync function getProduct(id) {\n  const key = `product:${id}`;\n  const hit = await redis.get(key);\n  if (hit) return JSON.parse(hit);\n\n  // token یکتا برای هر دارنده‌ی قفل؛ بدون آن ممکن است قفلِ دیگری را آزاد کنی\n  const token = randomUUID();\n  const acquired = await redis.set(`lock:${key}`, token, "NX", "EX", 5);\n\n  if (!acquired) {\n    // درخواست‌های دیگر: انتظار محدود برای پر شدن کش توسط دارنده‌ی قفل\n    for (let i = 0; i &lt; 20; i++) {\n      await sleep(50);\n      const filled = await redis.get(key);\n      if (filled) return JSON.parse(filled);\n    }\n    // بعد از مهلت: نسخه‌ی stale (اگر هست) بهتر از هجوم همزمان به دیتابیس است\n    const stale = await redis.get(`stale:${key}`);\n    if (stale) return JSON.parse(stale);\n    throw new Error("product cache is being rebuilt, retry shortly");\n  }\n\n  try {\n    // double-check: شاید بین خواندن اول و گرفتن قفل، کش پر شده باشد\n    const again = await redis.get(key);\n    if (again) return JSON.parse(again);\n    const product = await db.product.find(id);\n    const ttl = 60 + Math.floor(Math.random() * 30); // TTL تصادفی ضد stampede\n    await redis.set(key, JSON.stringify(product), "EX", ttl);\n    await redis.set(`stale:${key}`, JSON.stringify(product), "EX", 600);\n    return product;\n  } finally {\n    await redis.eval(RELEASE_LOCK, 1, `lock:${key}`, token);\n  }\n}</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>قفل توزیع‌شده جایگزین constraint دیتابیس نیست</b><p>این قفل فقط برای کم کردن stampede روی کش است. اگر TTL قفل تمام شود، ساعت‌ها اختلاف داشته باشند یا Redis failover کند، دو دارنده همزمان ممکن است. برای درستی داده (مثلاً «سفارش تکراری ساخته نشود») تکیه‌گاه باید unique constraint و تراکنش خود دیتابیس باشد، نه قفل Redis.</p></div></div>' +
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
            '<li><strong>Transactional Outbox:</strong> «اول commit کن، بعد پیام را بفرست» غلط است؛ اگر پروسه بین commit و ارسال crash کند، پیام برای همیشه گم می‌شود (مشکل dual-write). در Outbox رکورد پیام <strong>داخل همان تراکنش دیتابیس</strong> و در جدول <code>outbox</code> نوشته می‌شود، پس یا هر دو با هم commit می‌شوند یا هیچ‌کدام. یک relay جداگانه رکوردهای منتشرنشده را می‌خواند، به صف منتشر می‌کند و وضعیت ارسال را در همان جدول ثبت می‌کند. crash بین commit و ارسال چیزی را گم نمی‌کند، چون رکورد پیام در دیتابیس مانده و relay بعد از برگشت آن را می‌فرستد.</li>' +
            '<li><strong>Outbox هم at-least-once است:</strong> اگر relay بعد از انتشار و قبل از ثبت وضعیت crash کند، پیام دوباره منتشر می‌شود؛ پس مصرف‌کننده همچنان باید idempotent باشد (کلید یکتای پیام + جدول پردازش‌شده‌ها یا claim اتمیک، مثل مثال کارگر پایین).</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// کارگر با BullMQ — claim اتمیک قبل از side effect\n// جدول email_jobs: ستون order_id با unique constraint، status و claim_id و claimed_at\nimport { randomUUID } from "node:crypto";\n\nconst worker = new Worker("emails", async (job) =&gt; {\n  const { orderId } = job.data;\n  const claimId = randomUUID();\n\n  // یک دستور اتمیک: یا این کارگر رکورد را claim می‌کند، یا هیچ ردیفی برنمی‌گردد\n  // (کارگر دیگری در حال ارسال است، قبلاً sent شده، یا lease کارگر قبلی هنوز تمام نشده)\n  const claim = await db.query(\n    `INSERT INTO email_jobs (order_id, status, claim_id, claimed_at)\n     VALUES ($1, \'processing\', $2, now())\n     ON CONFLICT (order_id) DO UPDATE\n       SET status = \'processing\', claim_id = EXCLUDED.claim_id, claimed_at = now()\n       WHERE email_jobs.status = \'pending\'\n          OR (email_jobs.status = \'processing\'\n              AND email_jobs.claimed_at &lt; now() - interval \'5 minutes\')\n     RETURNING order_id`,\n    [orderId, claimId],\n  );\n  if (!claim.rows[0]) return; // دیگری گرفته یا قبلاً ارسال شده\n\n  try {\n    // idempotency key ثابت برای سرویس خارجی: تلاش مجدد همان کلید را می‌فرستد\n    await mailer.sendOrderConfirmation(orderId, {\n      idempotencyKey: `order-email:${orderId}`,\n    });\n    await db.query(\n      "UPDATE email_jobs SET status = \'sent\' WHERE order_id = $1 AND claim_id = $2",\n      [orderId, claimId],\n    );\n  } catch (err) {\n    // claim را آزاد کن تا تلاش مجدد BullMQ بتواند دوباره بگیردش\n    await db.query(\n      "UPDATE email_jobs SET status = \'pending\' WHERE order_id = $1 AND claim_id = $2 AND status = \'processing\'",\n      [orderId, claimId],\n    );\n    throw err;\n  }\n}, { connection: redis, concurrency: 5 });\n\nworker.on("failed", (job, err) =&gt; log.error({ jobId: job.id, err }));</code></pre>' +
            '<p>ترتیب «اول بررسی کن پردازش شده یا نه، بعد بفرست، بعد ثبت کن» race دارد: دو کارگر همزمان هر دو «پردازش نشده» می‌بینند و هر دو ایمیل می‌فرستند، و crash بین ارسال و ثبت هم ارسال تکراری می‌سازد. برای همین claim باید <strong>قبل از side effect</strong> و به‌صورت اتمیک انجام شود (unique constraint یا تغییر وضعیت تراکنشی مثل بالا؛ lease پنج‌دقیقه‌ای هم رکورد کارگر crash‌کرده را قابل بازیابی می‌کند).</p>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>ارسال دقیقاً یک‌بار (exactly-once) تضمین‌پذیر نیست</b><p>تحویل صف at-least-once است و ایمیل یک side effect بیرون از تراکنش دیتابیس توست؛ اگر پاسخ سرویس ایمیل در شبکه گم شود، نمی‌دانی ارسال انجام شده یا نه. هدف واقع‌بینانه effectively-once است: claim اتمیک + idempotency key ثابت نزد سرویس خارجی (اگر پشتیبانی کند، تلاش مجدد را خودش deduplicate می‌کند) + پذیرش اینکه بدون پشتیبانی سرویس، احتمال نادر ایمیل تکراری صفر نمی‌شود.</p></div></div>' +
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
      title: 'SQL در عمل: نقشه‌ی اجرا، قفل و ایزولاسیون',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'لایه‌ی عملیاتی پایگاه داده: خواندن query plan با EXPLAIN، ایندکس پیشرفته، locking و deadlock، سطح‌های isolation و تمرین. مبانی (SQL/NoSQL، ACID، مدل‌سازی) در درس «پایگاه داده و مدل‌سازی» همین ماژول آمده و اینجا تکرار نمی‌شود.',
      tags: ['sql', 'explain', 'query plan', 'locking', 'isolation', 'postgres', 'index'],
      sections: [
        {
          t: 'نقشه‌ی اجرا: EXPLAIN را چطور بخوانیم؟',
          h: '<p>مفاهیم پایه‌ی ایندکس و تراکنش را در درس «پایگاه داده و مدل‌سازی» دیدی؛ اینجا سؤال عملی است: کوئری کند شده، از کجا بفهمم چرا؟ جواب نقشه‌ی اجراست، نه حدس.</p>' +
            '<pre data-lang="sql"><code>-- ایندکس مرکب + covering: ستون‌های خروجی داخل خود ایندکس‌اند\nCREATE INDEX idx_orders_user_created\n  ON orders (user_id, created_at DESC) INCLUDE (status, total);\n\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT id, status, total, created_at\nFROM orders\nWHERE user_id = 42\n  AND created_at &gt;= \'2026-01-01\'\n  AND created_at &lt;  \'2026-02-01\'\nORDER BY created_at DESC\nLIMIT 20;</code></pre>' +
            '<ul>' +
            '<li><strong>Sargable بنویس:</strong> <code>WHERE DATE(created_at) = \'2026-01-01\'</code> ایندکس روی <code>created_at</code> را بی‌اثر می‌کند، چون تابع باید برای هر ردیف حساب شود؛ بازه‌ی مستقیم روی خود ستون بنویس: <code>created_at &gt;= \'2026-01-01\' AND created_at &lt; \'2026-01-02\'</code>. در PostgreSQL نقل‌قول دوتایی شناسه (نام ستون) است، نه رشته؛ رشته با نقل‌قول تکی نوشته می‌شود. مرز روز را هم با timezone مشخص کن، وگرنه «اول ژانویه» برای هر سرور یک لحظه‌ی متفاوت است.</li>' +
            '<li><strong>Seq Scan همیشه بد نیست:</strong> روی جدول کوچک یا وقتی بیشتر ردیف‌ها برمی‌گردند، اسکن کامل انتخاب درست دیتابیس است. زنگ خطر وقتی است که جدول بزرگ است، فیلتر گزینش‌پذیر است و باز Seq Scan می‌بینی.</li>' +
            '<li><strong>تخمین در برابر واقعیت:</strong> اختلاف زیاد <code>rows</code> تخمینی با <code>actual rows</code> یعنی آمار دیتابیس کهنه یا توزیع داده نامتوازن است؛ <code>ANALYZE</code> و بازبینی شرط‌ها را بررسی کن، چون انتخاب plan بر اساس همان تخمین‌هاست.</li>' +
            '<li><strong><code>loops</code> بزرگ</strong> یعنی یک گره از plan بارها اجرا شده؛ همان‌جا N+1 خودش را نشان می‌دهد (درمانش در درس پایگاه داده آمد: join یا include، نه کوئری در حلقه).</li>' +
            '<li><strong>ایندکس پیشرفته:</strong> partial index برای زیرمجموعه‌ی پرتکرار (<code>WHERE status = \'pending\'</code>)، expression index فقط اگر واقعاً همیشه با همان تابع فیلتر می‌کنی، و covering با <code>INCLUDE</code> تا دیتابیس به جدول اصلی نرود. هر ایندکس هزینه‌ی نوشتن و دیسک دارد؛ ایندکس استفاده‌نشده را از آمار پیدا و حذف کن.</li>' +
            '<li><strong>هشدار:</strong> <code>EXPLAIN ANALYZE</code> کوئری را واقعاً اجرا می‌کند؛ برای UPDATE و DELETE آن را داخل <code>BEGIN</code> ... <code>ROLLBACK</code> اجرا کن.</li>' +
            '</ul>'
        },
        {
          t: 'قفل، deadlock و سطح ایزولاسیون',
          h: '<p>ACID و مثال انتقال وجه در درس پایگاه داده آمد؛ اینجا رفتار همزمانی در عمل مهم است: دو درخواست همزمان روی یک ردیف چه می‌شود؟</p>' +
            '<pre data-lang="sql"><code>-- کسر موجودی اتمیک: خواندن و نوشتن جدا یعنی race\nUPDATE products\nSET stock = stock - 1\nWHERE id = $1 AND stock &gt; 0\nRETURNING stock;\n-- صفر ردیف برگشت؟ یعنی موجودی تمام شده؛ سفارش را رد کن</code></pre>' +
            '<ul>' +
            '<li><strong>قفل ردیف:</strong> <code>SELECT ... FOR UPDATE</code> داخل تراکنش، ردیف را تا پایان تراکنش قفل می‌کند تا تراکنش دیگر منتظر بماند. تراکنش را کوتاه نگه دار و کار بیرونی (ارسال ایمیل، صدا زدن API) را داخلش نگذار؛ برای پیام همزمان با تراکنش از Outbox درس «کش و صف پیام» استفاده کن.</li>' +
            '<li><strong>Deadlock:</strong> وقتی دو تراکنش منابع را با ترتیب مخالف قفل می‌کنند، دیتابیس یکی را قربانی و rollback می‌کند. پیشگیری: همیشه منابع را با ترتیب ثابت قفل کن (مثلاً حساب‌ها به ترتیب id صعودی) و در کد برای خطای deadlock تلاش مجدد محدود داشته باش.</li>' +
            '<li><strong>Optimistic locking:</strong> ستون <code>version</code> نگه دار و با <code>UPDATE ... SET version = version + 1 WHERE id = $1 AND version = $2</code> بنویس؛ صفر ردیف یعنی کسی وسط کار داده را عوض کرده، دوباره بخوان و تصمیم بگیر. برای تعارض کم‌تکرار بهتر از قفل نگه داشتن است.</li>' +
            '<li><strong>سطح ایزولاسیون:</strong> پیش‌فرض PostgreSQL یعنی <code>READ COMMITTED</code> است و هر دستور snapshot تازه می‌بیند. <code>REPEATABLE READ</code> کل تراکنش را روی یک snapshot می‌خواند. <code>SERIALIZABLE</code> سخت‌گیرانه‌ترین است و ناهنجاری‌هایی مثل write skew (هر دو پزشک آن‌کال می‌بینند دیگری هست و هر دو خارج می‌شوند) را هم می‌گیرد، ولی به قیمت خطای serialization و نیاز به retry در کد. سطح را آگاهانه انتخاب کن، نه از روی عادت.</li>' +
            '<li><strong>Migration</strong> هم در درس پایگاه داده آمد؛ فقط یادآوری عملی: روی جدول بزرگ الگوی expand-contract (ستون تازه، سازگار کردن کد، پر کردن داده، حذف قدیمی) و ایندکس با <code>CREATE INDEX CONCURRENTLY</code> تا جدول قفل نشود.</li>' +
            '</ul>'
        },
        {
          t: 'تمرین و ابزارهای کنار دیتابیس اصلی',
          h: '<p>مقایسه‌ی SQL و NoSQL در درس پایگاه داده انجام شد و اینجا تکرار نمی‌شود. قاعده‌ی عملی همان است: یک منبع حقیقت (معمولاً PostgreSQL)، Redis برای کش و صف، و موتور جستجو یا برداری فقط وقتی نیاز واقعی داری و همگام‌سازی‌اش را با Outbox حل کرده‌ای. هر دیتابیس اضافه یعنی یک سازگاری اضافه برای نگه داشتن.</p>' +
            '<ol>' +
            '<li>یک کوئری فیلترشده روی جدول نمونه بنویس، قبل از اجرا plan را حدس بزن، بعد با <code>EXPLAIN ANALYZE</code> بسنج؛ ایندکس مناسب اضافه کن و تفاوت را با عدد بگو.</li>' +
            '<li>شرط <code>DATE(created_at) = \'2026-01-01\'</code> را به بازه‌ی sargable بازنویسی کن و در plan نشان بده ایندکس استفاده شده است.</li>' +
            '<li>در دو session همزمان deadlock بساز (قفل دو ردیف با ترتیب مخالف)، خطا را ببین، بعد با ترتیب ثابت قفل اصلاحش کن.</li>' +
            '<li>همان سناریوی خواندن-تغییر را با <code>READ COMMITTED</code> و <code>REPEATABLE READ</code> در دو session اجرا کن و تفاوت رفتار را یادداشت کن.</li>' +
            '</ol>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>در مصاحبه</b><p>«کوئری کند است، چه می‌کنی؟» جواب قوی: اول <code>EXPLAIN ANALYZE</code> و خواندن plan (Seq Scan، تخمین غلط، loops)، بعد ایندکس با ترتیب و شکل درست یا بازنویسی sargable، حذف N+1، و فقط در آخر کش یا صفحه‌بندی cursor. بدون اندازه‌گیری ایندکس اضافه نمی‌کنم.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام کارکرد باعث می‌شود ایندکس روی ستون created_at برای کوئری زیر بی‌استفاده بماند؟',
        opts: ['SELECT * FROM orders WHERE created_at >= \'2026-01-01\'', 'WHERE DATE(created_at) = \'2026-01-01\'', 'ORDER BY created_at DESC', 'JOIN روی created_at'],
        a: 1,
        why: 'اعمال تابع DATE روی ستون ایندکس را غیرقابل استفاده می‌کند چون دیتابیس باید تابع را برای هر ردیف حساب کند؛ به‌جای آن محدوده‌ی مستقیم روی ستون بنویس: created_at >= \'2026-01-01\' AND created_at < \'2026-01-02\'. در PostgreSQL هم رشته با نقل‌قول تکی نوشته می‌شود و نقل‌قول دوتایی شناسه است.'
      }
    }
  ]
});
