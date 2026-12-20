(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'meta',
  num: '۱۰',
  title: 'متافریمورک‌ها، رندر و Next.js',
  desc: 'از CSR و SSR تا Server Components: کجا کد روی سرور اجرا می‌شود، چرا این مهم است و چطور متافریمورک مناسب را انتخاب کنیم.',
  lessons: [
    {
      id: 'rendering-strategies',
      title: 'راهبردهای رندر: CSR، SSR، SSG، ISR و Streaming',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'یک صفحه را کجا بسازیم: مرورگر کاربر یا سرور؟ تفاوت زمان تحویل، سئو، هزینه و تجربه‌ی کاربر در هر راهبرد.',
      tags: ['ssr', 'csr', 'ssg', 'isr', 'streaming', 'rendering', 'hydration'],
      sections: [
        {
          t: 'پنج راهبرد اصلی',
          h: '<div class="table-wrap"><table><thead><tr><th>راهبرد</th><th>HTML کجا ساخته می‌شود؟</th><th>سرعت نمایش اول</th><th>سئو</th><th>مناسب برای</th></tr></thead><tbody>' +
            '<tr><td><strong>CSR</strong></td><td>مرورگر</td><td>کند؛ باید JS دانلود و اجرا شود</td><td>ضعیف‌تر</td><td>داشبوردها و اپ‌های پشت لاگین</td></tr>' +
            '<tr><td><strong>SSR</strong></td><td>سرور، در هر درخواست</td><td>سریع؛ HTML آماده است</td><td>عالی</td><td>صفحات شخصی‌سازی‌شده و پویا</td></tr>' +
            '<tr><td><strong>SSG</strong></td><td>هنگام بیلد</td><td>سریع‌ترین؛ قابل کش روی CDN</td><td>عالی</td><td>وبلاگ، مستندات، صفحات بازاریابی</td></tr>' +
            '<tr><td><strong>ISR</strong></td><td>بیلد + بازسازی هنگام درخواست بعد از کهنه شدن (stale-while-revalidate)</td><td>سریع مثل SSG</td><td>عالی</td><td>محصولات فروشگاه، کاتالوگ‌ها</td></tr>' +
            '<tr><td><strong>Streaming</strong></td><td>سرور، تکه‌تکه با Suspense</td><td>پوسته فوری، بقیه تدریجی</td><td>عالی</td><td>صفحات سنگین با بخش‌های کند</td></tr>' +
            '</tbody></table></div>' +
            '<p>در عمل یک اپلیکیشن معمولاً ترکیبی است: صفحه‌ی اصلی SSG، صفحه‌ی محصول ISR، داشبورد CSR و جستجو SSR. به این «رندر هیبریدی» می‌گویند.</p>'
        },
        {
          t: 'Hydration: جایی که قیمت اصلی را می‌دهیم',
          h: '<p>در SSR، سرور HTML آماده می‌فرستد و کاربر سریع محتوا را می‌بیند. اما صفحه تا وقتی تعاملی شود که JS اجرا شود و React رویدادها را به همان DOM وصل کند. به این مرحله <strong>Hydration</strong> می‌گویند.</p>' +
            '<ul>' +
            '<li><strong>ناهم‌خوانی Hydration:</strong> اگر خروجی سرور با اولین رندر مرورگر فرق کند (مثلاً <code>new Date()</code> یا <code>localStorage</code> یا <code>Math.random()</code> در رندر)، خطا یا پرش می‌بینی.</li>' +
            '<li><strong>TBT و INP:</strong> هیدراته‌کردن یک صفحه‌ی بزرگ Main Thread را مشغول می‌کند و پاسخ‌دهی به کلیک را کند می‌کند.</li>' +
            '<li><strong>راه‌حل‌ها:</strong> جزیره‌های تعاملی (Astro)، Server Components (کمتر JS می‌فرستد)، و تقسیم کد بر اساس مسیر و تعامل.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>اشتباه رایج</b><p>در SSR، کد مرورگر و سرور جدا هستند: <code>window</code> روی سرور وجود ندارد و <code>document</code> هم نه. هر کدی که به این‌ها نیاز دارد باید داخل <code>useEffect</code> یا بعد از تعامل اجرا شود. کوکی و هدر درخواست هم فقط در سمت سرور در دسترس‌اند.</p></div></div>'
        },
        {
          t: 'انتخاب درست و کش لبه',
          h: '<p>سه سؤال از خودت بپرس:</p>' +
            '<ol>' +
            '<li><strong>محتوا برای همه یکسان است؟</strong> اگر بله، SSG یا ISR؛ اگر شخصی‌سازی‌شده است، SSR یا CSR.</li>' +
            '<li><strong>چه قدر تازه باید باشد؟</strong> «چند دقیقه کهنه» اشکالی ندارد؟ ISR با <code>revalidate</code> کوتاه کافی است؛ فقط بدان بازسازی تایمر ندارد: بعد از پایان مدت، اولین درخواست نسخه‌ی کهنه را می‌گیرد و بازسازی را در پس‌زمینه شروع می‌کند (stale-while-revalidate).</li>' +
            '<li><strong>چه بخشی واقعاً تعامل دارد؟</strong> فقط همان بخش را کلاینت‌محور کن؛ بقیه را استاتیک بفرست.</li>' +
            '</ol>' +
            '<p>در Vercel و Netlify، خروجی SSG/ISR روی CDN کش می‌شود. با <code>Cache-Control</code> و <code>stale-while-revalidate</code> می‌توانی حتی HTML رندرشده‌ی سرور را هم در لبه کش کنی. تفاوت عملی این راهبردها اغلب بیش از انتخاب فریمورک روی LCP و TTFB اثر دارد.</p>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>برای مصاحبه</b><p>سؤال «چرا همه‌جا SSR نمی‌گیریم؟» جواب خوب: SSR هزینه‌ی سرور و تأخیر TTFB دارد، به سرور وابسته است و اگر داده‌ی شخصی کش نشود، هر بازدید یک رندر کامل می‌خواهد. برای محتوای ثابت، SSG ارزان‌تر و سریع‌تر است.</p></div></div>'
        }
      ],
      demo: 'render-strategies',
      demoNote: 'راهبردها را عوض کن، «درخواست صفحه» را بزن و زمان نمایش، سئو و تازگی داده را با هم مقایسه کن.',
      quiz: {
        q: 'کدام راهبرد برای صفحه‌ی محصولات فروشگاهی که هر چند دقیقه به‌روز می‌شود و باید سریع و سئوپسند باشد بهترین است؟',
        opts: ['CSR', 'SSG خالص', 'ISR', 'فقط استفاده از WebSocket'],
        a: 2,
        why: 'ISR صفحه را هنگام بیلد می‌سازد. بعد از پایان مدت revalidate، اولین درخواست هنوز نسخه‌ی کهنه (stale) را می‌گیرد و همان درخواست بازسازی در پس‌زمینه را trigger می‌کند؛ درخواست‌های بعدی نسخه‌ی تازه را می‌بینند. تایمر دوره‌ای در کار نیست؛ اگر درخواستی نیاید، بازسازی هم اتفاق نمی‌افتد.'
      }
    },
    {
      id: 'nextjs-app-router',
      title: 'Next.js و App Router: Server Components و Server Actions',
      mins: '۱۱',
      lvl: 'senior',
      summary: 'مؤلفه‌های سرور و کلاینت، مرز use client، واکشی داده، Server Actions، کش و revalidate، و خطاهای رایج.',
      tags: ['nextjs', 'app router', 'server components', 'server actions', 'rsc', 'next'],
      sections: [
        {
          t: 'Server Components در یک نگاه',
          h: '<p>در App Router همه‌ی کامپوننت‌ها به‌صورت پیش‌فرض <strong>Server Component</strong> هستند: فقط روی سرور اجرا می‌شوند، کدشان به مرورگر نمی‌رود و می‌توانند مستقیم به دیتابیس یا APIهای داخلی دسترسی داشته باشند.</p>' +
            '<pre data-lang="tsx"><code>// app/products/[id]/page.tsx  (Server Component)\nexport default async function ProductPage({\n  params,\n}: {\n  params: Promise&lt;{ id: string }&gt;; // از Next 15 به بعد Promise است\n}) {\n  const { id } = await params;\n  const product = await db.product.findUnique({ where: { id } });\n  if (!product) notFound();\n\n  return (\n    &lt;main&gt;\n      &lt;h1&gt;{product.title}&lt;/h1&gt;\n      &lt;AddToCartButton id={product.id} /&gt;\n    &lt;/main&gt;\n  );\n}</code></pre>' +
            '<pre data-lang="jsx"><code>// AddToCartButton.jsx  (Client Component)\n"use client";\nimport { useState } from "react";\n\nexport default function AddToCartButton({ id }) {\n  const [busy, setBusy] = useState(false);\n  return &lt;button disabled={busy} onClick={() => addToCart(id)}&gt;افزودن به سبد&lt;/button&gt;;\n}</code></pre>' +
            '<ul>' +
            '<li><strong>مرز use client:</strong> این دستور یک مرز است، نه برچسب تک‌تک فایل‌ها. هر چیزی که از کامپوننت کلاینت import شود کلاینت می‌شود؛ پس آن را تا جایی که ممکن است پایین درخت بگذار (مثل دکمه‌ی بالا).</li>' +
            '<li><strong>در سمت سرور:</strong> می‌توانی <code>async/await</code> مستقیم در کامپوننت داشته باشی، به دیتابیس وصل شوی و از سکرت‌ها استفاده کنی؛ هیچ‌کدام به bundle مرورگر نمی‌رود.</li>' +
            '<li><strong>props باید قابل سریال‌سازی باشد:</strong> تابع یا کلاس instance را نمی‌توان از Server به Client پاس داد.</li>' +
            '<li><strong>ورودی‌های درخواست async هستند:</strong> از Next 15، <code>params</code> و <code>searchParams</code> در page و layout و Route Handler، و همین‌طور <code>cookies()</code> و <code>headers()</code>، همگی Promise برمی‌گردانند و باید <code>await</code> شوند؛ مثلاً <code>const cookieStore = await cookies()</code>. دسترسی هم‌زمان قدیمی در Next 15 فقط هشدار می‌داد و در <strong>Next 16 کاملاً حذف شده است</strong>.</li>' +
            '</ul>'
        },
        {
          t: 'واکشی داده، کش و به‌روزرسانی',
          h: '<pre data-lang="tsx"><code>// واکشی در سرور؛ کش opt-in است\nconst res = await fetch("https://api.example.com/products", {\n  next: { revalidate: 60, tags: ["products"] },\n});</code></pre>' +
            '<ul>' +
            '<li><strong>پیش‌فرض بدون کش:</strong> از Next 15 به بعد، <code>fetch</code> در سرور به‌صورت پیش‌فرض کش نمی‌شود و پاسخ Route Handlerها هم پیش‌فرض کش نمی‌شوند (در Next 14 برعکس بود). کش را صریح انتخاب کن: <code>cache: "force-cache"</code> برای کش پایدار، <code>next: { revalidate: 60 }</code> برای تازگی زمان‌دار (ISR)، و <code>next: { tags: [...] }</code> برای ابطال دستی. برای داده‌ای که هرگز نباید کش شود هم <code>cache: "no-store"</code> را صریح بنویس تا نیتت روشن باشد.</li>' +
            '<li><strong>ابطال بعد از تغییر داده:</strong> دو ابزار با دو معنای متفاوت داری و قاطی کردنشان باگ می‌سازد (پایین توضیح داده شده).</li>' +
            '<li><strong>Route Handler:</strong> برای APIهای عمومی یا وب‌هوک‌ها فایل <code>app/api/.../route.ts</code> با توابع <code>GET</code>، <code>POST</code> و... بساز.</li>' +
            '<li><strong>Streaming:</strong> با <code>loading.tsx</code> یا <code>&lt;Suspense&gt;</code> پوسته را فوری بفرست و بخش‌های کند را بعداً جایگزین کن.</li>' +
            '<li><strong>خطا:</strong> فایل <code>error.tsx</code> برای مرز خطا و <code>not-found.tsx</code> برای ۴۰۴.</li>' +
            '<li><strong>نام تازه‌ی middleware:</strong> در Next 16 فایل <code>middleware.ts</code> به <code>proxy.ts</code> تغییر نام داده است (همان نقش، نام روشن‌تر)؛ اگر پروژه‌ات هنوز middleware دارد، هنگام ارتقا این جابه‌جایی را در نظر بگیر.</li>' +
            '</ul>' +
            '<h3>updateTag در برابر revalidateTag</h3>' +
            '<p>در Next 16، <code>revalidateTag</code> تک‌آرگومانی قدیمی کنار رفته و باید رفتار ابطال را صریح انتخاب کنی:</p>' +
            '<ul>' +
            '<li><strong><code>updateTag("products")</code></strong> فقط داخل Server Action صدا زده می‌شود و کش را فوراً منقضی می‌کند؛ کاربری که خودش تغییری داده، در همان درخواست بعدی داده‌ی تازه‌ی خودش را می‌بیند (read-your-own-writes). برای فرم‌ها و اکشن‌هایی که UI را به‌روز می‌کنند همین را می‌خواهی.</li>' +
            '<li><strong><code>revalidateTag("products", "max")</code></strong> رفتار stale-while-revalidate دارد: نسخه‌ی کهنه فعلاً سرو می‌شود و بازسازی در پس‌زمینه اتفاق می‌افتد. برای جاهایی مناسب است که تأخیر کوتاه قابل‌قبول است، مثل webhook سیستم بیرونی یا Route Handler که از بیرون صدا زده می‌شود.</li>' +
            '<li><strong><code>revalidatePath</code></strong> برای ابطال یک مسیر مشخص (مثل <code>"/products"</code>) همچنان هست، ولی تگ معمولاً دقیق‌تر است چون داده را دنبال می‌کند، نه آدرس صفحه را.</li>' +
            '</ul>' +
            '<h3>Cache Components و use cache در Next 16</h3>' +
            '<p>Next 16 مدل صریح‌تری هم معرفی کرده است: با فعال‌کردن <strong>Cache Components</strong> در تنظیمات پروژه، کش دیگر ضمنی و غافلگیرکننده نیست؛ هر تابعی یا کامپوننتی که می‌خواهی کش شود با دستور <code>\'use cache\'</code> مشخص می‌شود و عمر و ابطالش با <code>cacheLife</code> و <code>cacheTag</code> کنترل می‌شود. این مدل تدریجی است و فعال‌کردنش رفتار پیش‌فرض صفحه‌ها را عوض می‌کند، پس آن را مثل یک مهاجرت آگاهانه انجام بده و مستندات همان نسخه را مبنا بگیر، نه حافظه‌ی مدل‌های قدیمی.</p>' +
            '<pre data-lang="tsx"><code>// فقط با Cache Components فعال در Next 16\nasync function getProducts() {\n  "use cache";\n  cacheLife("minutes");\n  cacheTag("products");\n  return db.product.findMany();\n}</code></pre>'
        },
        {
          t: 'Server Actions و الگوهای امن',
          h: '<p>Server Action تابعی است که با <code>"use server"</code> مشخص می‌شود و مستقیم از فرم یا دکمه‌ی سمت کلاینت صدا زده می‌شود؛ Next درخواست را می‌فرستد، تابع روی سرور اجرا می‌شود و UI بازآوری می‌شود.</p>' +
            '<pre data-lang="jsx"><code>// app/products/actions.js\n"use server";\nimport { updateTag } from "next/cache";\nimport { auth } from "@/lib/auth";\n\nexport async function createProduct(formData) {\n  const user = await auth();\n  if (!user?.isAdmin) throw new Error("Forbidden");\n\n  const title = String(formData.get("title") ?? "").trim();\n  if (title.length &lt; 2) return { error: "عنوان خیلی کوتاه است" };\n\n  await db.product.create({ data: { title } });\n  updateTag("products"); // read-your-own-writes: کاربر داده‌ی تازه‌ی خودش را می‌بیند\n  return { ok: true };\n}</code></pre>' +
            '<ul>' +
            '<li><strong>Server Action یک endpoint عمومی است:</strong> هر پیام از کلاینت را مثل هر API دیگری اعتبارسنجی کن و Authorization را داخل خود اکشن چک کن.</li>' +
            '<li><strong>استفاده در فرم:</strong> <code>&lt;form action={createProduct}&gt;</code> بدون نیاز به fetch دستی کار می‌کند و با <code>useActionState</code> می‌توانی حالت انتظار و خطا را بگیری.</li>' +
            '<li><strong>کجا اکشن، کجا Route Handler؟</strong> اکشن برای تغییراتی که UI را به‌روز می‌کنند؛ Route Handler برای مصرف‌کننده‌ی بیرونی (اپ موبایل، وب‌هوک، تیم دیگر).</li>' +
            '<li><strong>ابطال کش در اکشن:</strong> داخل Server Action از <code>updateTag</code> استفاده کن تا کاربر نتیجه‌ی تغییر خودش را فوراً ببیند؛ <code>revalidateTag("products", "max")</code> با رفتار stale-while-revalidate برای webhook و Route Handler است.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>عادت خوب</b><p>بیلد را بررسی کن: اگر کامپوننت سنگینی در bundle کلاینت است، احتمالاً جایی بالای درخت <code>"use client"</code> گذاشته‌ای. کامپوننت‌های interactive را به برگ‌های درخت منتقل کن و از ابزار تحلیل bundle استفاده کن.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام گزینه درست است؟',
        opts: ['هر فایلی که در پوشه‌ی app است باید "use client" داشته باشد', 'کامپوننت‌های سرور می‌توانند مستقیم به دیتابیس وصل شوند و کدشان به مرورگر نمی‌رود', 'Server Actionها فقط از سرور صدا زده می‌شوند و نیازی به بررسی دسترسی ندارند', 'در Server Component نمی‌توان await نوشت'],
        a: 1,
        why: 'کامپوننت سرور روی سرور اجرا می‌شود، پس کد و سکرت‌ها به bundle مرورگر نمی‌روند و دسترسی مستقیم به دیتابیس ممکن است. Server Action هم مثل هر endpoint دیگری باید اعتبارسنجی و کنترل دسترسی داشته باشد.'
      }
    },
    {
      id: 'framework-ecosystem',
      title: 'اکوسیستم فریمورک‌ها: Astro، Remix، SvelteKit و انتخاب درست',
      mins: '۹',
      lvl: 'mid',
      summary: 'نقشه‌ی بازار متافریمورک‌ها، تفاوت‌های معماری‌شان و معیارهای واقعی برای انتخاب، مهاجرت و یادگیری.',
      tags: ['astro', 'remix', 'sveltekit', 'nuxt', 'meta-framework', 'islands', 'vue', 'svelte'],
      sections: [
        {
          t: 'متافریمورک چیست؟',
          h: '<p>فریمورک (React، Vue، Svelte) کار ساخت UI را انجام می‌دهد. متافریمورک روی آن روتینگ، رندر سمت سرور، واکشی داده، بیلد و استقرار را اضافه می‌کند تا یک اپلیکیشن کامل داشته باشی.</p>' +
            '<div class="table-wrap"><table><thead><tr><th>متافریمورک</th><th>هسته</th><th>ایده‌ی کلیدی</th><th>مناسب برای</th></tr></thead><tbody>' +
            '<tr><td><strong>Next.js</strong></td><td>React</td><td>Server Components، App Router، اکوسیستم بزرگ و Vercel</td><td>اپلیکیشن‌های بزرگ، فروشگاه، داشبورد</td></tr>' +
            '<tr><td><strong>React Router (Remix)</strong></td><td>React</td><td>مدل Web API (loader/action)، Progressive Enhancement</td><td>تیم‌های React که به مدل داده‌ی مبتنی بر وب نزدیک‌ترند</td></tr>' +
            '<tr><td><strong>Astro</strong></td><td>هر فریمورکی</td><td>جزیره‌های تعاملی؛ پیش‌فرض صفر JS</td><td>سایت‌های محتوایی، مستندات، بازاریابی، بلاگ</td></tr>' +
            '<tr><td><strong>SvelteKit</strong></td><td>Svelte</td><td>کد کم، کامپایل‌شده و سریع، مدل load/actions</td><td>تیم‌های کوچک و محصولات سبک</td></tr>' +
            '<tr><td><strong>Nuxt</strong></td><td>Vue</td><td>شبیه Next در اکوسیستم Vue</td><td>تیم‌های Vue</td></tr>' +
            '<tr><td><strong>TanStack Start</strong></td><td>React</td><td>تایپ‌سیف از سرور تا کلاینت، انعطاف در انتخاب</td><td>تیم‌های حرفه‌ای که پشته‌ی خودشان را می‌سازند</td></tr>' +
            '</tbody></table></div>'
        },
        {
          t: 'جزیره‌ها در برابر درخت کامل',
          h: '<p><strong>Astro</strong> رویکرد متفاوتی دارد: صفحه HTML استاتیک ساخته می‌شود و فقط بخش‌هایی که تعامل دارند (مثل سبد خرید یا جستجو) به‌عنوان «جزیره» با <code>client:load</code> یا <code>client:visible</code> هیدراته می‌شوند.</p>' +
            '<pre data-lang="jsx"><code>---\nimport Search from "../components/Search.jsx";\nimport products from "../data/products.json";\n---\n&lt;Layout&gt;\n  &lt;Search client:visible /&gt;\n  &lt;ul&gt;\n    {products.map((p) => &lt;li&gt;{p.title}&lt;/li&gt;)}\n  &lt;/ul&gt;\n&lt;/Layout&gt;</code></pre>' +
            '<ul>' +
            '<li>می‌توانی در یک پروژه‌ی Astro هم React، هم Vue و هم Svelte استفاده کنی؛ مهاجرت تدریجی آسان‌تر است.</li>' +
            '<li>خروجی برای محتوای سنگین عالی است: JS کمتر، Core Web Vitals بهتر.</li>' +
            '<li>برای اپلیکیشن‌های پیچیده با وضعیت سراسری زیاد، مدیرت جزیره‌ها می‌تواند سخت‌تر از یک درخت React کامل باشد.</li>' +
            '</ul>'
        },
        {
          t: 'معیارهای انتخاب در تیم واقعی',
          h: '<ol>' +
            '<li><strong>نوع محصول:</strong> سایت محتوایی یا فروشگاه با هزاران صفحه؟ Astro یا Next با ISR. داشبورد تعاملی؟ Next، SvelteKit یا React Router.</li>' +
            '<li><strong>مهارت تیم:</strong> یادگیری فریمورک جدید هزینه دارد؛ گاهی بهترین انتخاب فریمورکی است که تیم می‌شناسد.</li>' +
            '<li><strong>اکوسیستم و استخدام:</strong> بازار کار، کتابخانه‌های آماده و جواب‌های موجود برای Next و React بزرگ‌تر است.</li>' +
            '<li><strong>قفل فروشنده:</strong> بپرس روی چه زیرساختی اجرا می‌شود؛ می‌توانی روی سرور خودت یا کلاد دیگری هم ببری؟</li>' +
            '<li><strong>هزینه‌ی نگهداشت:</strong> نسخه‌های بزرگ و مهاجرت‌ها را در نظر بگیر؛ سادگی و پایداری API ارزش دارد.</li>' +
            '</ol>' +
            '<div class="callout"><span class="ci">💡</span><div><b>توصیه‌ی مسیر یادگیری</b><p>اول React را عمیق یاد بگیر و با Next.js یک پروژه‌ی واقعی (با احراز هویت، دیتابیس و استقرار) بساز. بعد یک پروژه‌ی کوچک با Astro یا SvelteKit انجام بده تا دیدت باز شود؛ ارزش «فریمورک‌های دیگر» را فقط وقتی می‌فهمی که مفاهیم مشترک (رندر، روتینگ، داده، وضعیت) را جدا از API حفظ نکرده باشی.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای یک وبلاگ شرکتی با صدها صفحه که فقط بخش جستجوی آن تعامل دارد، کدام گزینه سبک‌ترین و سریع‌ترین است؟',
        opts: ['CSR کامل با React', 'Astro با جزیره‌ی جستجو', 'Next.js با همه‌ی کامپوننت‌ها Client Component', 'Web Components بدون هیچ ابزاری'],
        a: 1,
        why: 'Astro به‌صورت پیش‌فرض HTML استاتیک با صفر JS می‌سازد و فقط بخش تعاملی را هیدراته می‌کند؛ نتیجه JS کمتر و بارگذاری سریع‌تر است.'
      }
    }
  ]
});
