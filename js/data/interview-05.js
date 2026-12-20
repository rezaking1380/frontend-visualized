/* بانک سؤال‌های مصاحبه — دسته‌های ۰۹ تا ۱۱: وضعیت/داده، رندر و متافریمورک، ابزارها */
(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'state',
  icon: '🗃️',
  title: 'وضعیت، داده و فرم در React',
  mod: 'فصل ۰۹',
  desc: 'واکشی داده و کش سرور، مدیریت state، فرم‌ها، روتینگ، کار با API و به‌روزرسانی خوش‌بینانه و آفلاین.',
  items: [
    {
      id: 'state-118',
      q: 'state سرور و state کلاینت چه تفاوتی دارند؟ چرا کتابخانه‌هایی مثل TanStack Query محبوب شدند؟',
      lvl: 'mid',
      tags: ['state', 'server state', 'react query'],
      a: '<ul><li><strong>State سرور:</strong> داده‌ای که مالکش سرور است (کاربر، محصولات، سفارش‌ها)؛ ناهمگام، قابل کهنه شدن، مشترک بین کاربران و نیازمند کش، تازه‌سازی و ابطال.</li><li><strong>State کلاینت/UI:</strong> داده‌ی محلی مثل باز بودن مودال، تب فعال، متن input و وضعیت تم؛ همگام و در اختیار کامل کلاینت.</li></ul><p>کتابخانه‌هایی مثل TanStack Query (React Query) و SWR مسئولیت state سرور را برمی‌دارند: کش با کلید، <code>staleTime</code>/<code>gcTime</code>، refetch در فوکوس/اتصال مجدد، retry، pagination، جهش‌ها (mutations) و ابطال کش. دیگر لازم نیست در هر کامپوننت useEffect بنویسی و loading/error را دستی مدیریت کنی.</p><pre data-lang="js"><code>const { data, isPending, error } = useQuery({\n  queryKey: ["product", id],\n  queryFn: () =&gt; api.getProduct(id),\n  staleTime: 60_000,\n});\nconst mutation = useMutation({\n  mutationFn: (dto) =&gt; api.updateProduct(id, dto),\n  onSuccess: () =&gt; qc.invalidateQueries({ queryKey: ["product", id] }),\n});</code></pre>'
    },
    {
      id: 'state-119',
      q: 'کتابخانه‌های مدیریت state: Context، Redux Toolkit، Zustand، Jotai و MobX؛ چه تفاوت‌هایی دارند و چه چیزی انتخاب می‌کنی؟',
      lvl: 'mid',
      tags: ['state management', 'redux', 'zustand', 'jotai'],
      a: '<ul><li><strong>Context:</strong> فقط ابزار تزریق وابستگی است؛ برای state کم‌تغییر عالی، برای state پرتغییر همه‌ی مصرف‌کننده‌ها را رندر می‌کند.</li><li><strong>Redux Toolkit:</strong> store واحد، reducerهای قابل پیش‌بینی، DevTools قدرتمند، RTK Query برای state سرور؛ مناسب اپ‌های بزرگ با تیم چندنفره و منطق پیچیده؛ boilerplate بیشتر (اما RTK آن را کم کرده).</li><li><strong>Zustand:</strong> store سبک با هوک، بدون Provider، انتخاب‌گر (selector) برای رندر دقیق، API خیلی ساده؛ محبوب برای اپ‌های متوسط که به سادگی اهمیت می‌دهند.</li><li><strong>Jotai / Recoil (منسوخ):</strong> atomهای ریزدانه و مشتق؛ مناسب state بسیار modular و واکنش‌گرا.</li><li><strong>MobX:</strong> واکنش‌گرا با observable و decorator؛ تیم‌های بزرگ‌تر سنتی‌تر.</li></ul><p><strong>پیشنهاد عملی:</strong> اول state سرور را به TanStack Query بده، بعد state URL (فیلتر و صفحه‌بندی) را در URL نگه دار، state محلی را در useState/useReducer، Context برای تم/نشست و اگر به store سراسری واقعی (سبد خرید، وضعیت چندمرحله‌ای، واکنش‌گرایی پیچیده) نیاز بود Zustand یا Redux Toolkit. از یک الگو برای همه‌ی state استفاده نکن.</p>'
    },
    {
      id: 'state-120',
      q: 'فرم‌های پیچیده در React: اعتبارسنجی، خطاها، ارسال و مقابله با حالت‌های مختلف را چطور مدیریت می‌کنی؟',
      lvl: 'mid',
      tags: ['forms', 'react hook form', 'validation'],
      a: '<p>زاویه‌ی این سؤال مدیریت سرتاسری فرم پیچیده است (اعتبارسنجی، خطا، ارسال، چندمرحله‌ای)؛ مفهوم کنترل‌شده/کنترل‌نشده در سؤال html-21 و چرایی React Hook Form در state-127 آمده است.</p><ul><li>کتابخانه‌ی <strong>React Hook Form</strong> (کم‌رندرتر برای فرم‌های بزرگ) + <strong>Zod</strong> برای طرح‌واره‌ی اعتبارسنجی و استنتاج تایپ؛ یا Formik در پروژه‌های قدیمی‌تر.</li><li>خطاها را کنار هر فیلد با <code>aria-invalid</code> و <code>aria-describedby</code> و پیام متنی نشان بده (فقط رنگ کافی نیست) و روی اولین فیلد خطادار فوکوس کن.</li><li>در زمان submit: دکمه را در حالت loading بگذار و از ارسال دوباره جلوگیری کن؛ خطاهای سرور را به فیلد یا فرم نگاشت کن؛ در موفقیت پیام موفقیت یا هدایت.</li><li>ذخیره‌ی پیش‌نویس در sessionStorage/localStorage و هشدار ترک صفحه (<code>beforeunload</code>) برای فرم‌های طولانی.</li><li>فرم چندمرحله‌ای: state یکجا در والد یا reducer با ولیدیشن هر مرحله و حفظ مقادیر بین مراحل.</li><li>فایل‌ها: <code>FormData</code>، اعتبارسنجی نوع/اندازه در کلاینت و سرور، آپلود با پیشرفت (با XHR؛ fetch پیشرفت ارسال را گزارش نمی‌دهد) و امکان لغو.</li><li>برای فرم‌های ساده از قابلیت‌های HTML و Server Actions (در Next/React 19) هم می‌توانی استفاده کنی.</li></ul>'
    },
    {
      id: 'state-121',
      q: 'به‌روزرسانی خوش‌بینانه (Optimistic Update) چیست و چطور پیاده‌سازی و مدیریت خطا می‌کنی؟',
      lvl: 'mid',
      tags: ['optimistic', 'ux', 'mutation'],
      a: '<p>در به‌روزرسانی خوش‌بینانه، UI را فوراً طوری نشان می‌دهی که انگار درخواست موفق شده (مثلاً لایک زرد می‌شود) و بعد پاسخ سرور را می‌گیری؛ اگر خطا داد، تغییر را برمی‌گردانی و پیام می‌دهی.</p><ol><li>ذخیره‌ی حالت قبلی (برای rollback).</li><li>اعمال تغییر فوری روی کش/state محلی با یک شناسه‌ی موقت برای آیتم جدید.</li><li>ارسال درخواست؛ در موفقیت جایگزینی با داده‌ی واقعی سرور (شناسه‌ی واقعی، زمان و شمارنده).</li><li>در خطا برگرداندن حالت قبلی و نمایش پیام/گزینه‌ی تلاش دوباره.</li></ol><pre data-lang="js"><code>const mutation = useMutation({\n  mutationFn: (like) =&gt; api.like(like.id),\n  onMutate: async (like) =&gt; {\n    await qc.cancelQueries({ queryKey: ["post", like.postId] });\n    const prev = qc.getQueryData(["post", like.postId]);\n    qc.setQueryData(["post", like.postId], old =&gt; ({ ...old, liked: true, count: old.count + 1 }));\n    return { prev };\n  },\n  onError: (_err, like, ctx) =&gt; { qc.setQueryData(["post", like.postId], ctx.prev); toast("لایک ثبت نشد"); },\n  onSettled: (_d, _e, like) =&gt; qc.invalidateQueries({ queryKey: ["post", like.postId] }),\n});</code></pre><p>در React 19 هوک <code>useOptimistic</code> همین الگو را ساده می‌کند. برای عملیات حساس (پرداخت، حذف حساب) خوش‌بینانه نباش.</p>'
    },
    {
      id: 'state-122',
      q: 'کار آفلاین و همگام‌سازی (Offline & Sync) در یک اپ وب چطور پیاده می‌شود؟',
      lvl: 'senior',
      tags: ['offline', 'pwa', 'sync', 'indexeddb'],
      a: '<ul><li><strong>کش دارایی‌ها:</strong> Service Worker با Workbox کش می‌کند تا اپ بدون شبکه باز شود.</li><li><strong>ذخیره‌ی داده‌ی سرور:</strong> Query persistence (مثلاً TanStack Query persister با IndexedDB/localStorage) تا آخرین داده‌ی دیده‌شده در دسترس باشد و UI حالت «آفلاین» را نشان دهد.</li><li><strong>صف جهش‌ها:</strong> عملیات کاربر (مثل ثبت یادداشت) را با شناسه‌ی موقت در صف IndexedDB ذخیره کن و در بازگشت اتصال به ترتیب ارسال کن (outbox pattern). از idempotency key در درخواست استفاده کن تا ارسال دوباره باعث رکورد تکراری نشود.</li><li><strong>هم‌زمانی:</strong> Background Sync API جایی که پشتیبانی می‌شود؛ در غیر این صورت ارسال در <code>online</code> event. تعارض را با استراتژی روشن حل کن (آخرین تغییر برنده یا merge سمت سرور با version/updatedAt).</li><li><strong>UX:</strong> نشانگر وضعیت آنلاین/آفلاین، پیام «همگام‌سازی شد»، مدیریت خطای دائمی (مثلاً درخواست رد شده) و امکان دور انداختن یا ویرایش عمل صف‌شده.</li><li><strong>محدودیت‌ها:</strong> امنیت داده‌ی ذخیره‌شده در دستگاه، پاک شدن کش توسط مرورگر، و تست سناریوهای قطع/وصل.</li></ul>'
    },
    {
      id: 'state-123',
      q: 'صفحه‌بندی (Pagination) در فیدها: offset در برابر cursor؛ کدام را انتخاب می‌کنی؟',
      lvl: 'mid',
      tags: ['pagination', 'api', 'infinite scroll'],
      a: '<ul><li><strong>Offset/Page:</strong> <code>?page=3&amp;limit=20</code>؛ ساده برای پرش به صفحه و نمایش تعداد کل، ولی در داده‌ی در حال تغییر (فید، جدول پرتغییر) آیتم‌ها جابه‌جا می‌شوند و تکراری/جاافتاده می‌بینیم؛ با OFFSET بزرگ دیتابیس کند می‌شود.</li><li><strong>Cursor:</strong> <code>?cursor=abc&amp;limit=20</code> که cursor مثلاً شناسه یا زمان آخرین آیتم است؛ پایدار در برابر درج/حذف، کارایی بهتر برای فیدهای بزرگ و «بارگذاری بیشتر».</li><li>در UI: صفحه‌بندی عددی برای جدول‌های اداری (با امکان پرش)؛ دکمه‌ی «بارگذاری بیشتر» یا infinite scroll با IntersectionObserver برای فید. در infinite scroll دسترس‌پذیری و بازگشت به موقعیت اسکرول و فوتر را در نظر بگیر.</li><li>مشخصات فنی خوب: صفحه‌ی بعدی با <code>nextCursor</code> و <code>hasMore</code>، و در کلاینت ذخیره‌ی صفحات قبلی در کش (مثل <code>useInfiniteQuery</code>).</li><li>صفحه‌بندی، فیلتر و مرتب‌سازی را در URL نگه دار تا قابل بازگشت و اشتراک باشد.</li></ul>'
    },
    {
      id: 'state-124',
      q: 'مدیریت خطای شبکه در UI: چطور حالت‌های loading، empty، error و offline را طراحی می‌کنی؟',
      lvl: 'junior',
      tags: ['ux', 'error', 'loading', 'empty state'],
      a: '<ul><li><strong>Loading:</strong> اسکلتون هم‌ابعاد محتوای واقعی (جلوگیری از CLS) یا اسپینر برای اقدام‌های کوتاه؛ دکمه‌ها هنگام ارسال غیرفعال با نشانگر.</li><li><strong>Empty:</strong> پیام روشن + اقدام بعدی («هنوز پروژه‌ای نساخته‌ای — ساخت پروژه‌ی جدید»)، نه صفحه‌ی خالی.</li><li><strong>Error:</strong> پیام قابل فهم به‌جای stack trace، دکمه‌ی «تلاش دوباره»، و در صورت امکان داده‌ی کش‌شده‌ی قبلی با هشدار کهنه بودن.</li><li><strong>Offline:</strong> نوار وضعیت و مسدود کردن اقدام‌هایی که شبکه لازم دارند یا صف کردن آن‌ها.</li><li><strong>خطاهای جزئی:</strong> Toast برای خطای غیرمسدودکننده، Inline error برای فرم، و Error Boundary برای خطای رندر.</li><li><strong>در سطح داده:</strong> تفکیک خطای ۴۰۱ (هدایت به ورود)، ۴۰۳، ۴۰۴، ۴۲۹ (پیام «کمی بعد تلاش کن» و احترام به Retry-After) و ۵xx (تلاش دوباره با backoff).</li><li>در TanStack Query می‌توانی retry فقط برای خطاهای شبکه/۵xx تنظیم کنی و برای ۴xx غیرفعال کنی.</li></ul>'
    },
    {
      id: 'state-125',
      q: 'ساختار پوشه‌ها و معماری اپ React را چطور طراحی می‌کنی؟',
      lvl: 'mid',
      tags: ['architecture', 'folder structure', 'react'],
      a: '<p>رویکرد <strong>Feature-based</strong> امروز از گروه‌بندی صرف بر اساس نوع فایل (همه‌ی hooksها یکجا، همه‌ی componentsها یکجا) بهتر مقیاس می‌گیرد:</p><pre data-lang="text"><code>src/\n  app/            # راه‌اندازی، روتر، Providerها، استایل‌های سراسری\n  features/\n    auth/         # api، hooks، components، pages، schema، tests\n    products/\n  components/     # کامپوننت‌های مشترک بدون دانش دامنه (Button، Modal)\n  lib/            # ابزارهای مشترک (http client، formatters، hooks عمومی)\n  services/       # لایه‌ی API (یا داخل هر feature)\n  types/          # تایپ‌های مشترک\n  routes/         # تعریف مسیرها</code></pre><ul><li>مرز روشن بین UI، منطق دامنه و دسترسی داده: کامپوننت‌ها داده را از hook بگیرند، hook از سرویس API، سرویس از http client.</li><li>قواعد import (مثلاً featureها نباید مستقیم از هم import کنند؛ از shared یا route) و جلوگیری از وابستگی چرخه‌ای.</li><li>در حالت feature-based، حذف یک قابلیت و تست آن راحت‌تر است.</li><li>در اپ‌های Next.js، پوشه‌بندی App Router (app با route groupها و colocation) و مرز server/client را رعایت کن.</li><li>مهم‌تر از نام پوشه‌ها: ثبات در تیم و یکدستی.</li></ul>'
    },
    {
      id: 'state-126',
      q: 'API Client: چطور یک لایه‌ی ارتباط با API تمیز و قابل نگه‌داری می‌سازی؟',
      lvl: 'mid',
      tags: ['api client', 'fetch', 'axios', 'typescript'],
      a: '<ul><li>یک http client مرکزی (fetch wrapper یا axios) با baseURL، هدرها، timeout، <code>credentials</code>، و interceptorها: افزودن توکن، بررسی ۴۰۱ و تازه‌سازی، لاگ‌گیری، تبدیل خطا به <code>ApiError</code> با کد و پیام.</li><li>هر feature ماژول API خودش را با تابع‌های معنادار دارد: <code>productsApi.list(params)</code>، نه صدا زدن مستقیم fetch در کامپوننت.</li><li>تایپ پاسخ‌ها با TS و اعتبارسنجی با Zod در مرز ورودی (حداقل برای داده‌های حساس/حیاتی).</li><li>لغو درخواست با AbortSignal (parameter در توابع)، صفحه‌بندی و پارامترها به‌صورت تایپ‌دار، و ساخت query string با URLSearchParams.</li><li>پشتیبانی از آپلود فایل (FormData) و Errors ساختاریافته‌ی سرور (مثلاً خطاهای اعتبارسنجی فیلدبه‌فیلد).</li><li>مستندسازی (OpenAPI) و تولید تایپ‌ها اگر API doc دارد؛ نسخه‌بندی API و سازگاری عقب‌رو.</li></ul>'
    },
    {
      id: 'state-127',
      q: 'چرا فرم‌های بزرگ را با React Hook Form مدیریت کنی؟ مشکل state در فرم‌های بزرگ چیست؟',
      lvl: 'mid',
      tags: ['forms', 'react hook form', 'controlled'],
      a: '<p>زاویه‌ی این سؤال فقط هزینه‌ی رندر فرم بزرگ و دلیل انتخاب React Hook Form است؛ مدیریت سرتاسری فرم در سؤال state-120 آمده است.</p><p>در فرم بزرگ با کامپوننت‌های کنترل‌شده‌ی ساده، هر تایپ یک setState در والد ایجاد می‌کند که کل فرم (ممکن است صدها فیلد) را رندر می‌کند؛ و مدیریت خطا، touched، dirty و وابستگی فیلدها دستی و پرخطاست.</p><ul><li>React Hook Form از refهای کنترل‌نشده استفاده می‌کند و ثبت فیلدها بدون رندر مجدد انجام می‌شود؛ رندر مجدد فقط برای خطاها یا فیلدهای تحت نظر رخ می‌دهد.</li><li>بخشی از فیلدها می‌توانند با <code>watch</code> فقط در کامپوننت‌های لازم رندر شوند.</li><li>اعتبارسنجی با Zod (و <code>zodResolver</code>) طرح‌واره‌ی واحد و تایپ‌شده می‌دهد؛ خطاها را می‌توان به schema سرور هم نگاشت کرد.</li><li><code>useFieldArray</code> برای آرایه‌های پویا (آیتم‌های فاکتور)، <code>Controller</code> برای کامپوننت‌های سفارشی مثل date-picker و select.</li><li>مشابه: Formik + Yup رایج است ولی رندرهای بیشتری دارد.</li></ul>'
    },
    {
      id: 'state-128',
      q: 'روتینگ در اپ‌های بزرگ React: lazy routes، محافظت از مسیرها و مسیرهای تودرتو را چطور پیاده می‌کنی؟',
      lvl: 'mid',
      tags: ['routing', 'react router', 'guards'],
      a: '<ul><li>هر صفحه/مسیر با lazy loading بارگذاری می‌شود و مسیرها با پدر/فرزند تودرتو (layout + outlet) تعریف می‌شوند تا هدر/سایدبار فقط یک بار رندر شود.</li><li>محافظ مسیر (ProtectedRoute): وضعیت احراز هویت را از Context بخوان؛ اگر نامشخص است اسپینر/اسکلتون، اگر وارد نشده هدایت به ورود با <code>state.from</code> برای بازگشت بعد از ورود، اگر نبود نقش هدایت به ۴۰۳.</li><li>مسیرهای RBAC: بررسی نقش/مجوز در سرور هم انجام شود (نه فقط UI).</li><li>فیلترها و جست‌وجو در query string یا searchParams باشد تا لینک قابل اشتراک و back/forward درست کار کند.</li><li>صفحه‌ی ۴۰۴، مسیرهای ناشناخته، و کد خطا در بارگذاری چانک (مثلاً بعد از دیپلوی جدید ← پیشنهاد بازخوانی صفحه).</li><li>نوع مسیرها با تایپ (در TanStack Router یا تعریف مسیرهای تایپ‌دار) از خطای مسیر جلوگیری می‌کند.</li></ul>'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'rendering',
  icon: '🖥️',
  title: 'رندر، متافریمورک و Next.js',
  mod: 'فصل ۱۰',
  desc: 'CSR، SSR، SSG، ISR و Streaming؛ App Router، Server Components و Actions؛ انتخاب فریمورک.',
  items: [
    {
      id: 'rendering-129',
      q: 'راهبردهای رندر را مقایسه کن: CSR، SSR، SSG، ISR و Streaming.',
      lvl: 'mid',
      tags: ['rendering', 'csr', 'ssr', 'ssg', 'isr', 'streaming'],
      a: '<div class="table-wrap"><table><thead><tr><th>راهبرد</th><th>ساخت صفحه</th><th>مناسب برای</th><th>هزینه/توجه</th></tr></thead><tbody><tr><td>CSR</td><td>مرورگر با JS می‌سازد؛ HTML تقریباً خالی</td><td>اپ‌های داشبوردی، بخش‌های لاگین‌شده</td><td>نمایش اول کندتر، سئوی ضعیف‌تر</td></tr><tr><td>SSR</td><td>سرور در هر درخواست HTML می‌سازد</td><td>صفحه‌های شخصی‌سازی‌شده، قیمت لحظه‌ای، سئو</td><td>هزینه‌ی سرور و TTFB، نیاز به کش در لبه</td></tr><tr><td>SSG</td><td>در زمان بیلد HTML ثابت ساخته می‌شود</td><td>وبلاگ، مستندات، صفحه‌های بازاریابی</td><td>برای تعداد خیلی زیاد صفحه‌ها بیلد طولانی</td></tr><tr><td>ISR</td><td>ثابت + بازتولید در پس‌زمینه با بازه/درخواست</td><td>صفحه‌های محتوایی که گاهی عوض می‌شوند</td><td>کهنگی کوتاه‌مدت، مدیریت revalidate</td></tr><tr><td>Streaming</td><td>HTML تکه‌تکه ارسال می‌شود (Suspense)</td><td>صفحه‌های دارای بخش‌های کند و سریع</td><td>پیچیدگی بیشتر در طراحی بارگذاری</td></tr></tbody></table></div><p>در عمل معمولاً ترکیب می‌شوند: صفحه‌ی محصول ISR/SSR با بخش‌های تعاملی CSR و بخش‌های کند Stream شده. تصمیم را بر اساس سئو، تازگی داده، شخصی‌سازی و بودجه‌ی عملکرد بگیر.</p>'
    },
    {
      id: 'rendering-130',
      q: 'هیدراسیون (Hydration) چیست و خطای Hydration Mismatch از کجا می‌آید؟ چطور حلش می‌کنی؟',
      lvl: 'mid',
      tags: ['hydration', 'ssr', 'react'],
      a: '<p>در SSR، سرور HTML آماده را می‌فرستد؛ مرورگر آن را سریع نمایش می‌دهد ولی هنوز تعاملی نیست. <strong>Hydration</strong> فرایندی است که React همین HTML را با درخت کامپوننت‌ها تطبیق می‌دهد و listenerها را وصل می‌کند.</p><p><strong>خطای mismatch:</strong> وقتی HTML سرور با خروجی رندر کلاینت فرق دارد؛ React هشدار می‌دهد و در نسخه‌های جدید بخشی را از نو می‌سازد.</p><ul><li>دلایل رایج: استفاده از <code>Date.now()</code>/<code>Math.random()</code> در رندر، <code>typeof window</code> متفاوت بین سرور و کلاینت، خواندن localStorage در رندر، HTML نامعتبر در JSX (مثلاً <code>div</code> داخل <code>p</code> یا تودرتویی نادرست تگ‌ها)، locale/timezone متفاوت سرور و کاربر، افزونه‌های مرورگر که DOM را تغییر می‌دهند.</li><li>راه‌حل‌ها: رندر داده‌ی وابسته به کلاینت را بعد از mount انجام بده (<code>useEffect</code>) یا با <code>dynamic(..., { ssr: false })</code>؛ از <code>suppressHydrationWarning</code> فقط برای موارد ناگزیر (مثل timestamp) استفاده کن؛ تاریخ/عدد را در سرور و کلاینت با همین تنظیمات فرمت کن (یا سمت سرور فرمت کن).</li><li>در React 18+ اگر mismatch در متن یا صفت باشد، بخشی از درخت به سمت کلاینت رندر می‌شود؛ اما این هزینه‌ی عملکرد دارد و باید ریشه را درست کرد.</li></ul>'
    },
    {
      id: 'rendering-131',
      q: 'Server Components و Client Components چه تفاوتی دارند؟ مرز «use client» کجاست؟',
      lvl: 'senior',
      tags: ['react server components', 'next.js', 'app router'],
      a: '<ul><li><strong>Server Components:</strong> فقط روی سرور اجرا می‌شوند، به دیتابیس/سرویس‌ها مستقیم دسترسی دارند و کدشان به مرورگر نمی‌رود (کاهش حجم JS). نمی‌توانند از state، effect، رویدادها یا APIهای مرورگر استفاده کنند. خروجی‌شان یک توصیف قابل سریال‌سازی است.</li><li><strong>Client Components:</strong> با <code>"use client"</code> مشخص می‌شوند و در مرورگر هیدراته می‌شوند؛ برای تعامل، state، هوک‌ها، دسترسی به window و کتابخانه‌های کلاینتی لازم‌اند.</li><li>مرز <code>use client</code> یک مرز ماژول است: هر چیزی که import شود هم کلاینتی می‌شود؛ پس آن را تا جای ممکن پایین درخت ببر و کامپوننت‌های تعاملی کوچک بساز.</li><li>ارتباط: Server Component می‌تواند Client Component را رندر کند و propهای سریال‌پذیر به آن بدهد؛ ولی Client Component نمی‌تواند Server Component را import کند (می‌تواند به‌عنوان <code>children</code> از والد سرور دریافت کند).</li><li>داده: در Server Component می‌توانی مستقیم <code>await fetch</code>/ORM را صدا بزنی؛ برای تغییر داده از Server Actions یا Route Handler استفاده کن.</li></ul><p>مزیت اصلی: ارسال JS کمتر، دسترسی امن به منابع سرور و آبشار داده‌ی راحت‌تر. چالش: مدل ذهنی جدید، الگوهای کش و سریال‌سازی و دیباگ.</p>'
    },
    {
      id: 'rendering-132',
      q: 'Next.js App Router: تفاوت layout، page، loading، error و not-found را بگو و کش و revalidate چطور کار می‌کند.',
      lvl: 'mid',
      tags: ['next.js', 'app router', 'caching', 'revalidate'],
      a: '<ul><li>فایل‌های ویژه در هر پوشه: <code>layout.jsx</code> (پوسته‌ی مشترک و پایدار)، <code>page.jsx</code> (محتوای مسیر)، <code>loading.jsx</code> (Suspense خودکار)، <code>error.jsx</code> (Error Boundary بخش)، <code>not-found.jsx</code>، <code>route.js</code> برای API.</li><li>مسیرها با ساختار پوشه تعریف می‌شوند: <code>app/products/[id]/page.jsx</code>؛ route groupها با <code>(marketing)</code> برای اشتراک layout بدون اثر در URL؛ پوشه‌ی <code>_private</code> برای فایل‌های غیرمسیر.</li><li>پارامترها: <code>params</code> و <code>searchParams</code> در نسخه‌های جدید async هستند و باید await شوند. <code>generateMetadata</code> برای SEO هر مسیر؛ <code>generateStaticParams</code> برای تولید مسیرهای استاتیک.</li><li><strong>کش:</strong> Next کش‌های متعددی دارد: Full Route Cache (برای مسیرهای استاتیک)، Data Cache برای fetch و Router Cache سمت کلاینت. از Next.js 15، <code>fetch</code> و GET Route Handlerها به‌صورت پیش‌فرض کش نمی‌شوند؛ کش کردن opt-in است (<code>cache: "force-cache"</code> یا <code>next: { revalidate }</code>). مدل «fetch پیش‌فرض کش می‌شود» مربوط به Next 14 و قبل از آن است.</li><li><code>fetch(url, { next: { revalidate: 60, tags: ["products"] } })</code> برای ISR و کش برچسبی؛ <code>revalidatePath("/products")</code> بعد از تغییر داده؛ برای کش برچسبی، داخل Server Action از <code>updateTag("products")</code> استفاده کن تا کاربر بلافاصله داده‌ی خودش را ببیند و <code>revalidateTag("products", "max")</code> برای stale-while-revalidate است (مثلاً از webhook یا Route Handler). فراخوانی تک‌آرگومانی <code>revalidateTag</code> در Next 16 deprecated است.</li><li><code>cache: "no-store"</code> یا <code>export const dynamic = "force-dynamic"</code> برای داده‌ی همیشه تازه (SSR). <code>revalidate = 0</code> یا زمان ثابت روی segment.</li><li><code>cookies()</code>، <code>headers()</code> و خواندن session مسیر را dynamic می‌کنند.</li><li>با <code>proxy.ts</code> می‌توان ریدایرکت، rewrite و تغییر هدر/کوکی را قبل از رسیدن به مسیر انجام داد؛ این فایل تا Next 15 <code>middleware.ts</code> نام داشت و در Next 16 به <code>proxy.ts</code> تغییر نام داده است.</li></ul>'
    },
    {
      id: 'rendering-133',
      q: 'Server Actions چیستند و مزایا/معایب آن‌ها نسبت به API Route سنتی چیست؟',
      lvl: 'senior',
      tags: ['server actions', 'next.js', 'mutations'],
      a: '<p>Server Action تابع async سمت سرور است که با <code>"use server"</code> علامت می‌خورد و از کامپوننت کلاینت یا فرم مستقیم صدا زده می‌شود؛ Next درخواست POST به همان مسیر می‌فرستد و React نتیجه را در فرم/state ادغام می‌کند.</p><pre data-lang="ts"><code>// app/actions.ts\n"use server";\nimport { revalidatePath } from "next/cache";\n\nexport async function createTodo(formData: FormData) {\n  const title = String(formData.get("title") || "").trim();\n  if (!title) return { error: "عنوان لازم است" };\n  const user = await getSessionUser(); // احراز هویت\n  await db.todo.create({ data: { title, userId: user.id } });\n  revalidatePath("/todos");\n}</code></pre><ul><li><strong>مزایا:</strong> حذف boilerplate ساخت endpoint و fetch، اعتبارسنجی فرم با <code>useActionState</code>، آماده‌سازی داده‌ی فرم بدون JS سمت کلاینت (Progressive Enhancement)، دسترسی مستقیم به دیتابیس و session و revalidate.</li><li><strong>معایب/نکات:</strong> فقط داخل Next کار می‌کند (وابستگی به فریمورک)، فراخوانی عملاً یک endpoint عمومی است و باید در خود Action احراز هویت و autorization و اعتبارسنجی انجام شود، محدودیت سریال‌سازی آرگومان‌ها، سخت‌تر برای مصرف خارجی (موبایل/شریک) که آنجا API معمولی بهتر است.</li><li>برای عملیات پرترافیک/عمومی، API Route یا سرویس جدا و برای جهش‌های فرم داخلی Server Action مناسب است.</li></ul>'
    },
    {
      id: 'rendering-134',
      q: 'Hydration و SSR با React Query چطور هماهنگ می‌شود؟',
      lvl: 'senior',
      tags: ['react query', 'ssr', 'hydration', 'next.js'],
      a: '<ul><li>در سرور، داده را با <code>queryClient.prefetchQuery(...)</code> یا <code>prefetchInfiniteQuery</code> واکشی کن و سپس با <code>dehydrate(queryClient)</code> کش را به‌صورت سریال‌پذیر به کلاینت بفرست.</li><li>در کلاینت/سرور، <code>HydrationBoundary state={dehydrated}</code> قرار بده تا کش از همان لحظه‌ی اول پر باشد و <code>useQuery</code> بدون loading اولیه رندر شود.</li><li>در App Router، هر درخواست باید QueryClient مخصوص خودش داشته باشد (نه singleton سراسری در سرور) تا داده‌ی کاربران بین درخواست‌ها نشت نکند؛ الگوی رایج: یک <code>QueryClientProvider</code> کلاینتی که در هر درخواست یکی می‌سازد.</li><li><code>HydrationBoundary</code> در Server Component کار می‌کند و Provider در Client Component زیر آن.</li><li>توجه به <code>staleTime</code> تا کلاینت بلافاصله دوباره fetch نکند؛ داده‌ی شخصی را با کلید شامل userId یا هدرهای no-store مدیریت کن.</li></ul>'
    },
    {
      id: 'rendering-135',
      q: 'Next.js در برابر Remix/React Router، Astro، SvelteKit و Nuxt؛ کدام را کِی انتخاب می‌کنی؟',
      lvl: 'mid',
      tags: ['frameworks', 'astro', 'remix', 'sveltekit', 'next.js'],
      a: '<ul><li><strong>Next.js:</strong> بزرگ‌ترین اکوسیستم React، SSR/SSG/ISR، App Router و RSC، استخدام آسان‌تر؛ گزینه‌ی پیش‌فرض برای اپ‌های متنوع React. معایب: پیچیدگی فزاینده، وابستگی زیاد به Vercel در بعضی قابلیت‌ها.</li><li><strong>Remix / React Router v7:</strong> مدل داده‌ی مبتنی بر وب استاندارد (loader/action/form)، تمرکز بر پیشرفت تدریجی و مدیریت بهتر خطا/نت‌ورک؛ مناسب تیم‌های React که به web standards نزدیک‌تر می‌خواهند.</li><li><strong>Astro:</strong> سایت‌های محتوایی، وبلاگ و بازاریابی با «جزیره‌های تعاملی»؛ صفر JS به‌صورت پیش‌فرض و بهینه‌ترین LCP؛ می‌تواند React/Vue/Svelte را به‌عنوان جزیره بپذیرد.</li><li><strong>SvelteKit:</strong> تجربه‌ی توسعه‌ی سبک و سریع با Svelte؛ SSR/SSG و routing یکپارچه؛ خوب برای تیم‌های کوچک و پروژه‌های پرفورمنس‌محور. <strong>Nuxt:</strong> معادل Next برای Vue.</li></ul><p>معیار انتخاب: نیاز رندر/سئو، ترکیب تیم و مهارت موجود، اندازه‌ی اکوسیستم و کتابخانه‌ها/استخدام، هزینه‌ی نگه‌داری و میزبانی. برای سایت محتوایی Astro معمولاً بهترین نسبت عملکرد/سادگی را دارد؛ برای اپ React بزرگ با نیازهای متنوع Next.</p>'
    },
    {
      id: 'rendering-136',
      q: 'اگر سرعت اپ Next.js اپت خیلی کند است، به ترتیب چه کارهایی می‌کنی؟',
      lvl: 'senior',
      tags: ['performance', 'next.js', 'lcp', 'ttfb'],
      a: '<p>زاویه‌ی این سؤال عیب‌یابی مشخص اپ Next.js است؛ تعریف Core Web Vitals در سؤال architecture-154 و استراتژی عمومی صفحه‌ی سنگین در architecture-155 آمده است.</p><ol><li><strong>اندازه‌گیری:</strong> Lighthouse/PageSpeed، تب Performance، داده‌ی RUM و Web Vitals در production؛ مشخص کن LCP یا TTFB یا INP مشکل دارد.</li><li><strong>TTFB:</strong> مسیرهای استاتیک/ISR را dynamic نکن؛ کش fetch را صریح opt-in کن (از Next 15 پیش‌فرض بدون کش است) و ابطال برچسبی را با updateTag/revalidateTag درست تنظیم کن؛ درخواست‌های داده‌ی تکراری را با <code>React.cache</code> و <code>Promise.all</code> به جای زنجیره‌ی await اجرا کن؛ دیتابیس را بهینه و ایندکس کن؛ صفحه را نزدیک کاربر اجرا کن.</li><li><strong>JavaScript:</strong> کامپوننت‌های تعاملی را کوچک و <code>"use client"</code> را پایین درخت ببر؛ کتابخانه‌های سنگین را <code>dynamic()</code> و lazy کن؛ وابستگی‌های غیرضروری را حذف کن (تحلیل باندل).</li><li><strong>LCP:</strong> تصویر hero را با <code>next/image</code> با <code>priority</code>، فونت با <code>next/font</code>، و بخش‌های کند را با Suspense/Streaming بفرست.</li><li><strong>رندر مجدد:</strong> در کلاینت Profiler و split کردن state؛ استفاده‌ی درست از React Query برای داده‌ی کلاینتی.</li><li><strong>CDN و هدرهای کش:</strong> فایل‌های استاتیک <code>_next/static</code> با هش و immutable؛ HTML کوتاه‌مدت.</li></ol>'
    },
    {
      id: 'rendering-137',
      q: 'در Next.js چطور امنیت را رعایت می‌کنی (نشت سکرت، احراز هویت، متغیرهای محیطی)؟',
      lvl: 'senior',
      tags: ['next.js', 'security', 'env'],
      a: '<ul><li>فقط متغیرهایی که با <code>NEXT_PUBLIC_</code> شروع می‌شوند به مرورگر می‌روند؛ هر سکرت (کلید دیتابیس، کلید پرداخت، توکن) هرگز نباید این پیشوند را داشته باشد.</li><li>احراز هویت را در سرور بررسی کن: در Server Component/Route Handler/Action با <code>cookies()</code> یا session و <code>redirect</code>؛ proxy (middleware سابق) لایه‌ی کمکی است نه جایگزین کنترل واقعی دسترسی.</li><li>ورودی کاربر را در سمت سرور اعتبارسنجی کن (Zod) و در کوئری‌ها از ORM/پارامتر استفاده کن تا SQL Injection نشود؛ خروجی متنی کاربر را escape کن (XSS).</li><li>هدرهای امنیتی: CSP، X-Frame-Options/frame-ancestors، Referrer-Policy، Permissions-Policy از طریق <code>next.config.js</code> یا proxy.</li><li>مراقب Route Handlerهای بدون احراز هویت و Server Actionهای بدون بررسی مالکیت منبع باش (IDOR).</li><li>به‌روزرسانی وابستگی‌ها، بررسی <code>npm audit</code>، لاگ‌گیری خطاها بدون ثبت داده‌ی حساس.</li></ul>'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'tooling',
  icon: '🛠️',
  title: 'Git، بیلد، تست و کیفیت کد',
  mod: 'فصل ۱۱',
  desc: 'Git حرفه‌ای، npm و سمانتیک ورژن، باندلرها و Vite، ESLint/Prettier و تست نرم‌افزار.',
  items: [
    {
      id: 'tooling-138',
      q: 'Git: تفاوت merge و rebase؛ چه زمانی کدام را انتخاب می‌کنی؟',
      lvl: 'junior',
      tags: ['git', 'merge', 'rebase'],
      a: '<ul><li><strong>merge:</strong> تاریخچه را حفظ می‌کند و یک merge commit می‌سازد؛ برای ادغام شاخه‌ی فیچر در main امن و واضح است، خصوصاً وقتی شاخه‌های مشترک‌اند.</li><li><strong>rebase:</strong> commits شاخه را روی نوک شاخه‌ی دیگر بازپخش می‌کند و تاریخچه‌ی خطی و تمیز می‌دهد؛ برای به‌روزرسانی شاخه‌ی فیچر شخصی روی main قبل از PR خوب است (همچنین squash کردن commits بی‌ربط).</li><li><strong>قانون طلایی:</strong> هرگز commits شاخه‌ی مشترک/عمومی (مثل main) را که دیگران رویش کار می‌کنند rebase نکن؛ چون هش‌ها عوض می‌شوند و history می‌شکند.</li><li>خطاهای rebase: با <code>git status</code> فایل‌های تعارض را حل کن، <code>git add</code> و <code>git rebase --continue</code>؛ یا <code>--abort</code> برای برگشت. بعد از rebase شاخه‌ی خودت <code>push --force-with-lease</code> (نه --force).</li><li>در تیم‌ها معمولاً squash merge در PR تنظیم می‌شود تا main تاریخچه‌ی تمیز داشته باشد.</li></ul>'
    },
    {
      id: 'tooling-139',
      q: 'Git: تفاوت reset، revert و checkout/restore چیست؟ اگر commit اشتباهی به main رفته چه می‌کنی؟',
      lvl: 'mid',
      tags: ['git', 'reset', 'revert', 'restore'],
      a: '<ul><li><strong>reset --soft/--mixed/--hard:</strong> HEAD (و در حالت hard، index و working tree) را عقب می‌برد؛ تاریخچه را بازنویسی می‌کند. برای شاخه‌ی خصوصی و کامیت محلی خوب است.</li><li><strong>revert:</strong> یک commit جدید می‌سازد که تغییرات commit قبلی را برمی‌گرداند؛ تاریخچه حفظ می‌شود و برای شاخه‌های مشترک (main) امن است.</li><li><strong>restore:</strong> فایل را از stage یا commit به working tree برمی‌گرداند؛ <code>git checkout &lt;branch&gt;</code> برای جابه‌جایی شاخه و <code>git switch</code> نسخه‌ی جدیدتر.</li><li>commit اشتباه در main (pushed): <code>git revert &lt;sha&gt;</code> و push؛ اگر محتوای حساس (سکرت) leaked شده باید کلید را باطل/چرخش کنی چون در تاریخچه مانده است (یا با filter-repo پاک کنی و هماهنگی تیمی).</li><li><code>git stash</code> برای کنار گذاشتن موقت تغییرات ناتمام؛ <code>git reflog</code> برای پیدا کردن commits گم‌شده.</li></ul>'
    },
    {
      id: 'tooling-140',
      q: 'Git: pull با merge یا rebase؟ چطور تغییری را از شاخه‌ی دیگر بیاوری بدون commit اضافه؟',
      lvl: 'junior',
      tags: ['git', 'pull', 'cherry-pick'],
      a: '<p><code>git pull --rebase</code> commits محلی را روی آخرین main بازپخش می‌کند و از merge commitهای بی‌مورد جلوگیری می‌کند (می‌توانی <code>pull.rebase true</code> را پیش‌فرض کنی). <code>git pull --ff-only</code> فقط اگر fast-forward ممکن باشد موفق می‌شود و جلوی merge ناخواسته را می‌گیرد.</p><p><strong>انتخاب commit خاص از شاخه‌ی دیگر:</strong> <code>git cherry-pick &lt;sha&gt;</code> (ممکن است تعارض بدهد). <strong>فقط چند فایل:</strong> <code>git restore --source=other-branch path/to/file</code> یا <code>git checkout other-branch -- file</code>. <strong>دیدن تغییرات شاخه‌ی دیگر:</strong> <code>git log --oneline main..feature</code>، <code>git diff main...feature</code>. <strong>پیدا کردن commit که باگ را آورد:</strong> <code>git bisect</code> با دو نقطه‌ی خوب/بد و اجرای تست.</p>'
    },
    {
      id: 'tooling-141',
      q: 'معنی Semantic Versioning چیست و تفاوت ^ و ~ در package.json چیست؟',
      lvl: 'junior',
      tags: ['npm', 'semver', 'package.json'],
      a: '<p>نسخه‌بندی معنایی سه بخش دارد: <code>MAJOR.MINOR.PATCH</code> — تغییر ناسازگار (breaking)، افزودن قابلیت سازگار، رفع باگ. پیش‌انتشار با <code>-beta.1</code> و متادیتای بیلد با <code>+...</code>.</p><ul><li><code>^1.2.3</code> یعنی سازگار با همان major؛ به‌روزرسانی تا <code>&lt;2.0.0</code> مجاز است (نسخه‌ی نصب‌شده ممکن است ۱.۹.۰ شود).</li><li><code>~1.2.3</code> یعنی فقط patch؛ تا <code>&lt;1.3.0</code> مجاز است.</li><li>در نسخه‌های صفر، caret سخت‌گیرتر است: <code>^0.2.3</code> فقط تا <code>&lt;0.3.0</code> و <code>^0.0.3</code> عملاً فقط خود 0.0.3 (تا <code>&lt;0.0.4</code>)؛ این سؤال کلاسیک semver است.</li><li><code>1.2.3</code> دقیق؛ <code>*</code> یا <code>latest</code> نامناسب برای production.</li><li>در <code>npm install</code> نسخه‌ها از lockfile (<code>package-lock.json</code>) خوانده می‌شود؛ پس <code>^</code> در package.json باعث تغییر ناگهانی در بازتولید بیلد نمی‌شود. <code>npm ci</code> از lockfile دقیقاً نصب می‌کند و در CI استفاده می‌شود.</li><li>یک کتابخانه‌ی خوب در major جدید تغییرات ناسازگار را در changelog توضیح می‌دهد و در نسخه‌ی minor فقط قابلیت اضافه می‌کند.</li></ul>'
    },
    {
      id: 'tooling-142',
      q: 'تفاوت npm، yarn و pnpm؛ dependencies در برابر devDependencies و peerDependencies چیست؟',
      lvl: 'junior',
      tags: ['npm', 'pnpm', 'dependencies'],
      a: '<ul><li><strong>npm:</strong> پیش‌فرض Node، lockfile <code>package-lock.json</code>؛ <strong>yarn:</strong> کلاسیک یا Berry با PnP و workspace؛ <strong>pnpm:</strong> نصب سریع و کم‌حجم با وابستگی‌های سخت‌لینک‌شده و strictness بیشتر (جلوگیری از phantom dependencies).</li><li><strong>dependencies:</strong> لازم برای اجرای برنامه در production (React، date-fns).</li><li><strong>devDependencies:</strong> فقط برای توسعه و بیلد (TypeScript، Vite، ESLint، Vitest، Playwright)؛ در نصب production نصب نمی‌شوند.</li><li><strong>peerDependencies:</strong> برای کتابخانه‌ها: می‌گوید مصرف‌کننده باید نسخه‌ی خاصی از یک بسته (مثل react ^18 || ^19) را نصب کند تا دو نسخه‌ی تکراری نداشته باشیم.</li><li><code>optionalDependencies</code> اختیاری؛ <code>overrides</code>/<code>resolutions</code> برای اجبار نسخه در صورت تعارض.</li><li>در مونوریپو از workspaces (npm/yarn/pnpm) با Turborepo/Nx برای اجرای موازی و کش بیلد استفاده می‌شود.</li></ul>'
    },
    {
      id: 'tooling-143',
      q: 'باندلر چه کاری انجام می‌دهد و Vite چه تفاوتی با Webpack دارد؟',
      lvl: 'mid',
      tags: ['bundler', 'vite', 'webpack', 'esbuild'],
      a: '<p>باندلر کد ماژولار را به فایل‌های قابل اجرا در مرورگر تبدیل می‌کند: resolve کردن importها، تبدیل TS/JSX، مدیریت CSS و assetها، tree-shaking، code splitting، فشرده‌سازی و هش‌گذاری نام فایل‌ها.</p><ul><li><strong>Webpack:</strong> مبتنی بر گراف ماژول‌ها و loader/plugin؛ قدرتمند و جاافتاده، ولی در پروژه‌های بزرگ dev server و بیلد کندتر (با کش‌ها بهتر شده).</li><li><strong>Vite:</strong> در توسعه از ESM بومی مرورگر استفاده می‌کند و dev server تقریباً فوری است (esbuild برای تبدیل اولیه)؛ در production Rollup (یا Rolldown) بیلد بهینه می‌سازد. پیکربندی ساده‌تر و Hot Module Replacement سریع.</li><li><strong>esbuild:</strong> فوق‌سریع برای تبدیل و باندل ساده؛ <strong>SWC:</strong> جایگزین سریع Babel برای TS/JSX.</li><li>Vite امکانات آماده دارد: پشتیبانی TS، CSS modules، env با <code>import.meta.env</code>، proxy در dev، lazy import، تحلیل باندل (rollup-plugin-visualizer).</li></ul>'
    },
    {
      id: 'tooling-144',
      q: 'چه چیزهایی روی حجم باندل اثر دارند و چطور آن را کاهش می‌دهی؟',
      lvl: 'mid',
      tags: ['bundle size', 'performance', 'tree shaking', 'code splitting'],
      a: '<ol><li><strong>اندازه‌گیری:</strong> <code>vite build</code> و visualizer؛ بررسی بزرگ‌ترین chunkها؛ Lighthouse و Coverage در DevTools.</li><li><strong>Code splitting:</strong> lazy کردن مسیرها و کامپوننت‌های سنگین با <code>import()</code> پویا؛ تقسیم وندورهای بزرگ.</li><li><strong>Tree-shaking:</strong> با ESM؛ import فقط چیزی که لازم است (مثلاً <code>import { debounce } from "lodash-es"</code> یا بهتر جایگزین سبک). بررسی اینکه کتابخانه sideEffects نداشته باشد.</li><li><strong>جایگزینی:</strong> date-fns یا Intl به‌جای moment، fetch/ky به‌جای axios اگر سنگین نیست، کتابخانه‌های سبک‌تر برای نمودار/ویرایشگر.</li><li><strong>تجزیه وابستگی‌ها:</strong> حذف polyfillهای غیرضروری، تنظیم target مرورگرهای پشتیبانی‌شده، فشرده‌سازی (gzip/brotli در سرور یا CDN) و minify.</li><li><strong>فونت‌ها و CSS:</strong> زیرمجموعه‌سازی فونت، حذف CSS بی‌استفاده (PurgeCSS یا Tailwind)، بارگذاری شرطی CSS سنگین.</li><li><strong>تحلیل مستمر:</strong> بودجه‌ی حجم (size-limit) در CI.</li></ol>'
    },
    {
      id: 'tooling-145',
      q: 'ESLint، Prettier و husky چه تفاوتی دارند و چطور کیفیت کد را خودکار نگه می‌داری؟',
      lvl: 'junior',
      tags: ['eslint', 'prettier', 'quality', 'husky'],
      a: '<ul><li><strong>ESLint:</strong> خطاها و بوی کد (متغیر استفاده‌نشده، وابستگی useEffect، any، مشکل دسترس‌پذیری با jsx-a11y) را با قواعد قابل تنظیم پیدا می‌کند. با <code>eslint-config-prettier</code> قواعد فرمت را خاموش کن تا با Prettier تداخل نکند.</li><li><strong>Prettier:</strong> قالب‌بندی (indentation، quote، comma) را به‌طور کامل خودکار می‌کند؛ بحث سلیقه‌ای را حذف می‌کند.</li><li><strong>Husky + lint-staged:</strong> در pre-commit فقط فایل‌های تغییرکرده را lint/format می‌کند؛ در commit-msg پیام commit را با commitlint بررسی کن؛ در pre-push تست‌ها را اجرا کن (یا در CI).</li><li><strong>CI:</strong> lint + typecheck + test + build در هر PR اجباری؛ EditorConfig و تنظیمات IDE مشترک.</li><li>قواعد سخت‌گیرانه‌ی تدریجی: شروع با recommended و افزودن قواعد تیمی (مثلاً ممنوعیت any، import order) بدون شکستن یک‌باره‌ی کل کدبیس.</li></ul>'
    },
    {
      id: 'tooling-146',
      q: 'انواع تست نرم‌افزار (هرم تست) را توضیح بده؛ در فرانت‌اند چه چیزی را چطور تست می‌کنی؟',
      lvl: 'mid',
      tags: ['testing', 'unit', 'integration', 'e2e'],
      a: '<ul><li><strong>واحد (Unit):</strong> تابع/هوک/کامپوننت کوچک در انزوا؛ سریع و ارزان. ابزار: Vitest یا Jest + React Testing Library.</li><li><strong>یکپارچه (Integration):</strong> چند کامپوننت با هم، تعامل فرم، حالت‌های loading/error، ارتباط با mock API (با MSW)؛ بیشترین ارزش در فرانت.</li><li><strong>E2E:</strong> جریان‌های اصلی کاربر در مرورگر واقعی (ورود، جست‌وجو، خرید) با Playwright/Cypress؛ کندتر و شکننده‌تر، پس تعداد کم اما مسیرهای بحرانی.</li><li><strong>ویژوال:</strong> اسنپ‌شات تصویری یا Storybook + Chromatic برای جلوگیری از رگرسیون ظاهری.</li><li><strong>دسترس‌پذیری و پرفورمنس:</strong> axe در تست‌ها، Lighthouse CI در PR.</li></ul><p>اصول: به رفتار کاربر تست کن نه جزئیات پیاده‌سازی (نقش‌ها و متن قابل دسترس، نه کلاس CSS یا state داخلی)؛ تست‌های شکننده را حذف/درست کن؛ پوشش ۱۰۰٪ هدف نیست، مسیرهای پرخطر مهم‌اند.</p>'
    },
    {
      id: 'tooling-147',
      q: 'React Testing Library: چرا query با نقش (getByRole) بهتر از کلاس یا test-id است؟ تفاوت getBy، queryBy، findBy.',
      lvl: 'mid',
      tags: ['testing', 'react testing library', 'queries'],
      a: '<ul><li><code>getByRole("button", { name: "ذخیره" })</code> همان چیزی را می‌سنجد که کاربر/اسکرین‌ریدر می‌بیند؛ باعث می‌شود تست به بازآرایی کد مقاوم باشد و دسترس‌پذیری را هم ضمنی تست کند. از <code>data-testid</code> فقط وقتی چیزی نقش معنایی ندارد استفاده کن.</li><li><code>getBy*</code> خطا می‌دهد اگر پیدا نشود (یا بیشتر از یکی)؛ <code>queryBy*</code> null برمی‌گرداند (برای بررسی عدم وجود)؛ <code>findBy*</code> برای چیزی که async ظاهر می‌شود (برمی‌گرداند Promise و منتظر می‌ماند).</li><li><code>getAllBy / queryAllBy / findAllBy</code> برای چند مورد.</li><li>رویدادها: <code>userEvent</code> (شبیه کاربر واقعی، با await) بهتر از <code>fireEvent</code>؛ برای form و کلیک.</li><li>Mock کردن: <code>vi.mock</code> برای ماژول‌ها، <code>vi.fn</code> برای توابع، MSW برای APIها، و <code>msw/node</code> در تست‌های Node.</li><li>تست هوک کاستوم با <code>renderHook</code>؛ تست Context با wrapper.</li></ul>'
    },
    {
      id: 'tooling-148',
      q: 'TDD چیست و چرخه‌ی red-green-refactor چطور کار می‌کند؟ مزایا و محدودیت‌هایش.',
      lvl: 'mid',
      tags: ['tdd', 'testing'],
      a: '<p>توسعه‌ی تست‌محور: اول تستی بنویس که شکست می‌خورد (Red)، بعد کمترین کد برای پاس شدن (Green)، بعد کد را بدون تغییر رفتار تمیز کن (Refactor).</p><ul><li><strong>مزایا:</strong> طراحی بهتر و ماژولارتر (کد از دید مصرف‌کننده نوشته می‌شود)، اطمینان برای بازآرایی، مستندسازی رفتار، کاهش باگ‌های بازگشتی.</li><li><strong>محدودیت‌ها:</strong> برای کشف نیازها و کارهای اکتشافی/UI سنگین همیشه مناسب نیست؛ زمان اولیه می‌خواهد و تست‌های بی‌ارزش هم می‌تواند تولید کند.</li><li>در عمل ترکیبی: برای منطق دامنه، تابع‌های کمکی، هوک‌ها، باگ‌های بازگشتی و APIها TDD عالی است؛ برای پروتوتایپ UI اول کد بعد تست‌های رفتاری.</li><li>قاعده‌ی رایج برای باگ: اول تستی بنویس که باگ را بازتولید کند، بعد رفعش کن.</li></ul>'
    },
    {
      id: 'tooling-149',
      q: 'چطور یک باگ در production را دیباگ می‌کنی؟ روشت را مرحله‌به‌مرحله بگو.',
      lvl: 'mid',
      tags: ['debugging', 'production', 'process'],
      a: '<ol><li><strong>بازتولید و دامنه:</strong> چه کاربرانی، چه مرورگری، چه نسخه‌ای؟ آیا با داده‌ی خاص یا زمان خاص رخ می‌دهد؟ پیام خطا و stack trace را از Sentry/لاگ بگیر.</li><li><strong>سورس‌مپ:</strong> خطا را به کد اصلی نگاشت کن؛ نسخه‌ی انتشار (commit) را مشخص کن.</li><li><strong>فرضیه و آزمایش:</strong> چند فرضیه بساز و با کمترین تغییر، هر کدام را بیازما. در محیط محلی با داده‌ی مشابه بازتولید کن یا در staging.</li><li><strong>ابزارها:</strong> Network (درخواست، پاسخ، CORS، کد وضعیت)، Console، breakpoint و watch، Performance برای مشکل کندی، Application برای کش و ذخیره‌سازی، لاگ‌های سرور و trace برای همبستگی.</li><li><strong>محدود کردن:</strong> باgit bisect یا بررسی تغییرات اخیر (deployها، فیچرفلگ) علت را پیدا کن؛ اگر ممکن است موقتاً فیچرفلگ را خاموش یا rollback کن.</li><li><strong>رفع و جلوگیری:</strong> تست بازگشتی بنویس، اصلاح را با PR کوچک منتشر کن، مانیتور کن خطا تمام شد و در post-mortem/یادداشت ثبت کن.</li></ol>',
      tip: 'مصاحبه‌گر دنبال یک روش سیستماتیک است، نه «دنبال console.log گشتم». حدس و گمان را از اندازه‌گیری جدا کن.'
    },
    {
      id: 'tooling-150',
      q: 'Monorepo چیست و چه ابزارهایی برای آن استفاده می‌شود؟ مزایا و چالش‌ها.',
      lvl: 'senior',
      tags: ['monorepo', 'turborepo', 'nx', 'workspaces'],
      a: '<p>مونوریپو یعنی چند پروژه/بسته/اپ (مثل web، admin، ui-kit، config) در یک مخزن با نسخه‌بندی و CI مشترک.</p><ul><li><strong>ابزارها:</strong> workspaces در npm/yarn/pnpm، Turborepo یا Nx برای گراف وابستگی، اجرای موازی و کش بیلد/تست، Changesets برای نسخه‌بندی بسته‌ها، Lerna (قدیمی‌تر).</li><li><strong>مزایا:</strong> اشتراک کد بدون انتشار پکیج (ui-kit و ابزارها)، بازآرایی هم‌زمان بین اپ و کتابخانه، وابستگی سازگار، یک CI و استاندارد مشترک.</li><li><strong>چالش‌ها:</strong> زمان بیلد و تست (با کش و فقط تغییرات حل می‌شود)، مرز مالکیت تیم‌ها و قواعد import، اندازه‌ی مخزن و ابزار Git، پیچیدگی CI/CD و انتشار مستقل.</li><li>برای مونوریپوی بزرگ: حذف وابستگی‌های پنهان، تعریف پروژه‌های <code>shared</code>، و فقط بیلد/تست پکیج‌های متأثر از تغییر (<code>--filter=...[origin/main]</code> یا affected در Nx).</li><li>اگر تیم‌ها واقعاً مستقل‌اند و چرخه‌ی انتشار جدا دارند، polyrepo با پکیج‌های نسخه‌دار شاید ساده‌تر باشد.</li></ul>'
    }
  ]
});
