/* بانک سؤال‌های مصاحبه — دسته‌های ۱۲ و ۱۳: معماری/پرفورمنس و بک‌اند/امنیت */
(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'architecture',
  icon: '🏛️',
  title: 'معماری، پرفورمنس و System Design فرانت',
  mod: 'فصل ۱۲ و ۱۵',
  desc: 'SOLID و کد تمیز، الگوهای طراحی، معماری فرانت و دیزاین‌سیستم، Core Web Vitals، میکروفرانت‌اند و فیچرفلگ.',
  items: [
    {
      id: 'architecture-151',
      q: 'اصول SOLID را توضیح بده و برای هر کدام یک مثال فرانت‌اند بزن.',
      lvl: 'mid',
      tags: ['solid', 'clean code', 'architecture'],
      a: '<ul><li><strong>S — Single Responsibility:</strong> هر ماژول/کامپوننت یک دلیل برای تغییر داشته باشد. کامپوننت محصول نباید هم‌زمان داده‌واکشی، فرمت قیمت و مودال حذف را انجام دهد؛ هر کدام جدا.</li><li><strong>O — Open/Closed:</strong> برای افزودن قابلیت، کد قبلی را تغییر نده. مثلاً سیستم دکمه با <code>variant</code> و رجیستری آیکن‌ها، یا افزودن نوع پرداخت جدید با پیاده‌سازی یک interface.</li><li><strong>L — Liskov Substitution:</strong> جایگزینی نوع پایه با نوع مشتق نباید رفتار را بشکند. مثلاً کامپوننت پایه‌ی Input که با propهای اضافه‌ی input کار می‌کند؛ اگر TextArea جایگزینش شود نباید انتظارهای متفاوتی ایجاد کند.</li><li><strong>I — Interface Segregation:</strong> interfaceهای کوچک و متمرکز؛ کامپوننتی که فقط <code>items</code> لازم دارد نباید مجبور به گرفتن propsهای اضافه و بی‌ربط باشد (از prop drilling بزرگ پرهیز کن).</li><li><strong>D — Dependency Inversion:</strong> ماژول‌های سطح بالا به انتزاع وابسته باشند نه جزئیات. مثلاً <code>useProducts(apiClient)</code> که client قابل تعویض (fetch، mock در تست) است، یا سرویس پرداخت با interface و پیاده‌سازی‌های مختلف. در React، تزریق از طریق props/Context.</li></ul>',
      tip: 'جواب را با مثال پروژه‌ی واقعی بگو، نه فقط تعریف کتابی؛ مصاحبه‌گر می‌خواهد ببینی در عمل چه‌قدر رعایت می‌کنی.'
    },
    {
      id: 'architecture-152',
      q: 'الگوهای طراحی پرکاربرد در جاوااسکریپت/فرانت‌اند کدام‌اند؟',
      lvl: 'mid',
      tags: ['design patterns', 'patterns'],
      a: '<ul><li><strong>Module:</strong> بسته‌بندی منطق و داده‌ی خصوصی با کلوزر یا ESM؛ پایه‌ی تقریباً همه‌ی کد امروز.</li><li><strong>Singleton:</strong> یک نمونه‌ی مشترک؛ مثل کلاینت HTTP یا store. در ماژول‌های ESM با export یک نمونه به‌سادگی به دست می‌آید.</li><li><strong>Factory:</strong> ساخت شیء بدون افشای جزئیات ساخت؛ مثل <code>createButton(variant)</code> یا ساخت کلاینت API.</li><li><strong>Observer / Pub-Sub:</strong> انتشار رویداد و اشتراک؛ مثل addEventListener، storeهای واکنش‌گرا، EventEmitter در Node.</li><li><strong>Strategy:</strong> تعویض الگوریتم در زمان اجرا؛ مثل استراتژی مرتب‌سازی/فیلتر یا فرم‌ت‌کننده‌ی قیمت برای ارزهای مختلف.</li><li><strong>Decorator:</strong> افزودن رفتار بدون تغییر شیء؛ مثل HOC در React یا decoratorهای TypeScript (NestJS).</li><li><strong>Adapter:</strong> تبدیل interface یک کتابخانه به شکل دلخواه ما؛ مثل آداپتور بین پاسخ سرور و مدل UI.</li><li><strong>Facade:</strong> یک API ساده روی چند سرویس پیچیده؛ مثل BFF یا wrapper ساده برای SDK پیچیده.</li><li><strong>State Machine:</strong> برای وضعیت‌های محدود و گذارهای مشخص (idle → loading → success/error)؛ با useReducer یا XState.</li></ul><p>نکته‌ی مهم: الگو را وقتی به کار ببر که درد واقعی را حل کند، نه برای نشان دادن دانش.</p>'
    },
    {
      id: 'architecture-153',
      q: 'کد تمیز و قابل نگه‌داری در فرانت‌اند چه ویژگی‌هایی دارد؟',
      lvl: 'junior',
      tags: ['clean code', 'maintainability'],
      a: '<ul><li><strong>نام‌گذاری گویا:</strong> نام متغیر/تابع بگوید «چه چیزی» و «چرا»؛ از نام‌های کوتاه مبهم و پیشوندهای تکراری پرهیز کن.</li><li><strong>توابع کوچک و یک‌مسئله‌ای:</strong> سطح انتزاع یکدست؛ شرط‌های پیچیده را با نام گذاری (مثلاً <code>const canCheckout = ...</code>) روشن کن و early return را جای تودرتویی عمیق بگذار.</li><li><strong>کامپوننت‌های کوچک و متمرکز:</strong> کامپوننت غول‌پیکر (صدها خط JSX + داده‌واکشی + فرم) را به منطق (هوک) و نمایش (کامپوننت‌ها) بشکن.</li><li><strong>پرهیز از تکرار (DRY) با احتیاط:</strong> تکرار تصادفی را قبل از انتزاع بشناس؛ انتزاع زودهنگام بدتر از تکرار است.</li><li><strong>پرهیز از عارضه‌ی جانبی پنهان:</strong> توابع خالص و بدون تغییر مستقیم ورودی (مگر در جای مشخص).</li><li><strong>مدیریت خطا و حالت‌های مرزی:</strong> کد فقط مسیر خوشحال را پوشش ندهد.</li><li><strong>تست و مستندسازی:</strong> تست‌های رفتاری برای بخش‌های مهم، README برای راه‌اندازی، توضیح تصمیم‌های غیربدیهی (چرا، نه چه).</li><li><strong>ابزار:</strong> لینتر، فرمتر و تایپ‌ها؛ اما ابزار جای فکر کردن را نمی‌گیرد.</li></ul>'
    },
    {
      id: 'architecture-154',
      q: 'Core Web Vitals چیست؟ LCP، INP و CLS را تعریف کن و برای بهبود هر کدام چه کارهایی می‌کنی.',
      lvl: 'mid',
      tags: ['performance', 'core web vitals', 'lcp', 'inp', 'cls'],
      a: '<p>زاویه‌ی این سؤال تعریف و هدف Core Web Vitals است؛ استراتژی سریع‌کردن صفحه‌ی سنگین در سؤال architecture-155 و عیب‌یابی مشخص Next.js در rendering-136 آمده است.</p><div class="table-wrap"><table><thead><tr><th>متریک</th><th>معنی</th><th>هدف خوب</th><th>بهبود</th></tr></thead><tbody><tr><td><strong>LCP</strong></td><td>زمان نمایش بزرگ‌ترین عنصر داخل viewport (معمولاً تصویر hero یا تیتر)</td><td>≤ ۲.۵ ثانیه</td><td>TTFB بهتر (CDN/کش/SSR سبک)، preload و fetchpriority برای تصویر LCP، فرمت مدرن و ابعاد درست، حذف CSS/JS بلاک‌کننده، فونت سریع</td></tr><tr><td><strong>INP</strong></td><td>تأخیر پاسخ به تعامل کاربر (از کلیک تا رندر بعدی)</td><td>≤ ۲۰۰ میلی‌ثانیه</td><td>کاهش JS و کار سنگین در event handler، شکستن کار طولانی (yield)، Web Worker، debounce منطقی، useTransition</td></tr><tr><td><strong>CLS</strong></td><td>جمع جابه‌جایی‌های غیرمنتظره‌ی چیدمان</td><td>≤ ۰.۱</td><td>ابعاد مشخص برای تصویر/ویدیو/iframe، رزرو فضا برای تبلیغ و بنر، font-display swap با متریک‌های نزدیک، پرهیز از تزریق محتوا بالای صفحه</td></tr></tbody></table></div><p>این‌ها را با داده‌ی واقعی کاربران (RUM با <code>web-vitals</code>) اندازه بگیر؛ Lighthouse آزمایشگاهی است و کافی نیست. سایر متریک‌ها مثل TTFB و FCP را هم برای تشخیص ریشه بررسی کن.</p>'
    },
    {
      id: 'architecture-155',
      q: 'یک صفحه‌ی سنگین (با تصاویر زیاد و JS زیاد) داریم؛ برای سریع‌تر شدنش چه استراتژی‌هایی به کار می‌بری؟',
      lvl: 'senior',
      tags: ['performance', 'optimization', 'lazy loading'],
      a: '<p>زاویه‌ی این سؤال استراتژی عمومی صفحه‌ی سنگین است؛ تعریف متریک‌ها در سؤال architecture-154 و نسخه‌ی مخصوص Next.js در rendering-136 آمده است.</p><ol><li><strong>اندازه‌گیری:</strong> LCP، TTFB، INP، CLS و حجم باندل؛ بودجه‌ی عملکرد تعریف کن.</li><li><strong>مسیر بحرانی:</strong> HTML سبک، CSS حیاتی inline، defer/module برای JS، preconnect به دامنه‌ی تصاویر/فونت.</li><li><strong>تصاویر:</strong> فرمت مدرن (AVIF/WebP)، srcset/sizes، ابعاد مشخص، lazy برای پایین صفحه، preload/priority برای hero، CDN تصویر.</li><li><strong>JS:</strong> code splitting بر اساس مسیر، حذف کتابخانه‌های سنگین، tree-shaking، lazy برای کامپوننت‌های غیرضروری، کاهش polyfillها.</li><li><strong>فونت:</strong> زیرمجموعه‌سازی و فرمت woff2، فقط وزن‌های لازم، <code>font-display: swap/optional</code>، preload یک فونت اصلی، fallback با metric نزدیک.</li><li><strong>رندر/کش:</strong> SSR/SSG/ISR برای محتوای اولیه، کش CDN، هدرهای Cache-Control درست، صفحه‌بندی و مجازی‌سازی فهرست‌های بلند.</li><li><strong>شخص ثالث:</strong> تأخیر در بارگذاری اسکریپت‌های آنالیتیکس/چت تا رخداد load یا تعامل.</li><li><strong>پایش مداوم:</strong> RUM، Lighthouse CI در PR، بررسی رگرسیون بعد از هر انتشار.</li></ol>'
    },
    {
      id: 'architecture-156',
      q: 'معماری فرانت‌اند مقیاس‌پذیر چه لایه‌هایی دارد و چطور مرزها را مشخص می‌کنی؟',
      lvl: 'senior',
      tags: ['frontend architecture', 'layers', 'modular'],
      a: '<p>یک معماری رایج لایه‌ای (در React یا هر فریمورک) به این شکل است:</p><ul><li><strong>Presentation (UI):</strong> کامپوننت‌های نمایشی بدون دانش دامنه؛ قابل استفاده‌ی مجدد و تست با Storybook.</li><li><strong>Feature/Module:</strong> هر قابلیت کسب‌وکار (سبد خرید، پروفایل) با API داخلی مشخص؛ شامل کامپوننت‌های خاص دامنه، هوک‌ها و سرویس خودش.</li><li><strong>Domain/State:</strong> منطق کسب‌وکار خالص (قیمت‌گذاری، اعتبارسنجی) و مدیریت وضعیت؛ جدا از UI تا تست‌پذیر باشد.</li><li><strong>Data Access:</strong> کلاینت API، مدل‌ها و تبدیل داده‌ی سرور به مدل UI (adapter)؛ تنها لایه‌ای که از شکل API خبر دارد.</li><li><strong>Cross-cutting:</strong> احراز هویت، خطا، i18n، لاگ‌گیری، تم، A/B، دسترس‌پذیری.</li></ul><p><strong>اصول مرزبندی:</strong> وابستگی یک‌طرفه باشد (UI به دامنه، دامنه به داده)، featureها از جزئیات داخلی هم import نکنند (از index عمومی یا قرارداد)، لایه‌ی مشترک بدون دانش دامنه باشد. از تست معماری (dependency-cruiser/eslint boundaries) برای جلوگیری از نقض مرزها استفاده کن.</p>'
    },
    {
      id: 'architecture-157',
      q: 'Design System چیست و چطور آن را در تیم جا می‌اندازی؟ چه چیزی باید داشته باشد؟',
      lvl: 'senior',
      tags: ['design system', 'storybook', 'tokens'],
      a: '<p>دیزاین‌سیستم مجموعه‌ای مشترک از توکن‌ها، کامپوننت‌ها، الگوها، مستندات و اصول است که تیم محصول و مهندسی را هم‌زبان می‌کند.</p><ul><li><strong>Design Tokens:</strong> رنگ، تایپوگرافی، فاصله، شعاع، سایه، حرکت و حالت‌ها به‌صورت متغیر (CSS variables / JSON) با تم روشن و تیره؛ منبع واحد بین Figma و کد.</li><li><strong>کامپوننت‌های پایه و مرکب:</strong> Button، Input، Dialog، Table و ... با حالت‌های کامل (hover، focus، disabled، error، loading)، دسترس‌پذیری و RTL؛ API ساده و قابل ترکیب.</li><li><strong>الگوها و صفحات الگو:</strong> فرم، لیست داده با loading/empty/error، الگوهای ناوبری و چیدمان.</li><li><strong>مستندات زنده:</strong> Storybook با مثال و راهنمای استفاده/ضدالگو و مشخصات دسترس‌پذیری.</li><li><strong>تست و کیفیت:</strong> تست واحد/تعاملی، اسنپ‌شات تصویری، تست دسترس‌پذیری (axe) در CI.</li><li><strong>نسخه‌بندی و انتشار:</strong> پکیج نسخه‌دار (semver) با changelog و سیاست تغییرات ناسازگار؛ تغییر توکن‌ها هم باید نسخه‌بندی شود.</li><li><strong>پذیرش تیم:</strong> شروع از چند کامپوننت پرتکرار، همکاری با طراحی، جلسات بازبینی، و راهنمای انتقال پروژه‌های قدیمی به‌جای بازنویسی یک‌باره.</li></ul>'
    },
    {
      id: 'architecture-158',
      q: 'Micro-frontend چیست؟ چه زمانی به آن نیاز داری و چه هزینه‌ها و ریسک‌هایی دارد؟',
      lvl: 'senior',
      tags: ['micro frontends', 'module federation', 'architecture'],
      a: '<p>میکروفرانت‌اند تقسیم یک اپ فرانت بزرگ به بخش‌های مستقل است که تیم‌های جدا می‌توانند آن‌ها را جدا توسعه و دیپلوی کنند و در یک تجربه‌ی واحد کنار هم بیایند.</p><ul><li><strong>روش‌ها:</strong> Module Federation (Webpack/Vite/Rspack) برای اشتراک ماژول در زمان اجرا؛ وارد کردن اپ‌های مستقل در قالب iframe یا <code>import()</code> و Web Components؛ روتینگ و پوسته‌ی مشترک (shell) که بخش‌ها را بر اساس مسیر بارگذاری می‌کند؛ ترکیب در Edge/سرور با ESI (مثل رهیافت‌های Bean/Netflix).</li><li><strong>چه زمانی:</strong> سازمان‌های بزرگ با چند تیم مستقل روی دامنه‌های مجزا، پروژه‌ی یکپارچه‌سازی اپ‌های قدیمی و جدید، نیاز به استقلال انتشار. برای تیم‌های کوچک و اپ‌های معمولی تقریباً همیشه درد incompatibility بیشتر از سود است.</li><li><strong>هزینه‌ها:</strong> تکرار وابستگی‌ها یا تعارض نسخه (React دوتایی)، افزایش حجم JS، پیچیدگی تست و دیباگ بین‌مرزی، هم‌راستایی طراحی و تجربه، مدیریت خطا/نسخه‌ی بخش‌ها، امنیت و CSP، افت عملکرد در بارگذاری پوسته‌ها.</li><li><strong>الزامات موفقیت:</strong> قرارداد و مرز روشن، دیزاین‌سیستم مشترک، رصد و نسخه‌بندی، استراتژی خطا (اگر یک بخش نیامد اپ از کار نیفتد)، و حاکمیت سبک.</li></ul>'
    },
    {
      id: 'architecture-159',
      q: 'BFF (Backend For Frontend) چیست و چه مشکلی را حل می‌کند؟',
      lvl: 'senior',
      tags: ['bff', 'architecture', 'api'],
      a: '<p>BFF یک لایه‌ی سرور سبک و مخصوص یک کلاینت/تجربه (وب، موبایل) است که درخواست‌های متعدد به سرویس‌های پشتی را تجمیع، ساده و بهینه می‌کند و منطق مخصوص نمایش را از سرویس‌های دامنه جدا نگه می‌دارد.</p><ul><li><strong>مزایا:</strong> کاهش waterfall با ترکیب داده، شکل پاسخ دقیقاً مناسب UI (بدون over/under-fetching)، نقطه‌ی مناسب برای احراز هویت/توکن سمت سرور (توکن‌ها به مرورگر نمی‌روند)، کش و تبدیل با SSR/لبه، جداسازی تکامل سریع UI از APIهای دامنه.</li><li><strong>هزینه‌ها:</strong> یک سرویس اضافه برای نگه‌داری و مقیاس، خطر تبدیل شدن به منطق کسب‌وکار تکراری، تأخیر اضافه و نیاز به کش/قرارداد.</li><li><strong>جایگزین‌ها:</strong> GraphQL (کلاینت خودش انتخاب می‌کند)، APIهای مرکب آماده، یا Server Components که داده را سمت سرور ترکیب می‌کنند (نقش شبیه BFF در همان اپ).</li><li>نکته‌ی امنیتی: BFF را طوری بساز که کنترل دسترسی واقعی در سرویس‌های دامنه هم باشد، نه فقط در BFF.</li></ul>'
    },
    {
      id: 'architecture-160',
      q: 'Feature Flag و A/B Testing چطور کار می‌کنند؟ چالش‌های آن‌ها چیست؟',
      lvl: 'mid',
      tags: ['feature flags', 'a/b testing', 'experiments', 'release'],
      a: '<p><strong>فیچرفلگ</strong> قابلیتی را بدون دیپلوی روشن/خاموش می‌کند؛ بنابراین «دیپلوی» از «انتشار برای کاربر» جدا می‌شود. انواع: فلگ انتشار (روشن‌کردن تدریجی)، فلگ آزمایش (A/B)، فلگ مجوز (کاربر/پلن خاص)، فلگ عملیاتی (خاموش‌کردن سریع در حادثه).</p><ul><li><strong>ارزیابی:</strong> سمت سرور (امن و دقیق) یا کلاینت (سریع‌تر ولی باید داده‌ی حساس لو نرود). ابزارها: LaunchDarkly، Unleash، GrowthBook یا سرویس داخلی با config و کش.</li><li><strong>A/B تست:</strong> تعریف فرضیه و متریک موفقیت، تخصیص پایدار کاربر به گروه (hash روی userId)، نمایش یکسان بین سرور و کلاینت (جلوگیری از پرش با SSR)، حداقل حجم نمونه و تحلیل آماری معنادار، بازه‌ی زمانی کافی و پرهیز از قطع زودهنگام.</li><li><strong>چالش‌ها:</strong> انفجار ترکیب فلگ‌ها و پیچیدگی تست (هر ترکیب)، کد مرده‌ی فلگ‌های قدیمی (باید پاک‌سازی زمان‌بندی شود)، نشت اطلاعات از فلگ‌های آزمایشی، اثر تعامل و تورش نمونه، تجربه‌ی متفاوت برای تست و پشتیبانی.</li><li><strong>تعریف پایان:</strong> برای هر فلگ تاریخ بازبینی/حذف بگذار؛ بعد از تصمیم، کد شاخه‌ی قدیمی را حذف کن تا بدهی فنی جمع نشود.</li></ul>'
    },
    {
      id: 'architecture-161',
      q: 'System Design فرانت را در یک مصاحبه‌ی چطور جواب می‌دهی؟ با مثال «طراحی فید خبری» یا «لیست محصولات با فیلتر».',
      lvl: 'senior',
      tags: ['system design', 'frontend', 'interview'],
      a: '<ol><li><strong>نیازمندی‌ها (۵ دقیقه):</strong> کاربر، جریان‌های اصلی، مقیاس (تعداد آیتم، کاربر، داده)، دستگاه‌ها، سئو، آفلاین، دسترس‌پذیری، RTL. سپس محدوده را بلند بگو.</li><li><strong>معماری کلی (۱۰ دقیقه):</strong> مسیرها و صفحات، کامپوننت‌ها و مرزهای آن‌ها، لایه‌ی داده (API/BFF)، مدیریت state (سرور با TanStack Query، UI محلی، URL برای فیلتر/صفحه)، چیدمان CDN/کش/رندر.</li><li><strong>عمیق‌شدن (۱۵ دقیقه):</strong> واکشی و صفحه‌بندی (cursor و useInfiniteQuery)، حالت‌های loading/empty/error/offline، به‌روزرسانی خوش‌بینانه (لایک/ذخیره) و همگام‌سازی، به‌روزرسانی‌های زنده (SSE/WebSocket)، عملکرد (LCP، INP، مجازی‌سازی، تصاویر، splitting)، دسترس‌پذیری و تعامل کیبورد، امنیت (XSS در محتوای کاربر، مجوزها).</li><li><strong>ریسک و تکامل (۸ دقیقه):</strong> تست (RTL/MSW، E2E جریان‌های اصلی)، مانیتورینگ (Sentry، Web Vitals، متریک محصول مثل CTR)، انتشار تدریجی و rollback، مسیر رشد معماری (BFF، کش لبه، RSC، میکروفرانت در صورت نیاز تیم‌ها).</li><li><strong>شفافیت:</strong> هر انتخاب را با دلیل و هزینه بگو؛ گزینه‌ی جایگزین را نام ببر؛ از مصاحبه‌گر سؤال بپرس و در پایان بپرس کدام بخش را عمیق‌تر کنی.</li></ol>'
    },
    {
      id: 'architecture-162',
      q: 'چطور یک لیست سنگین (ده‌ها هزار ردیف) را در مرورگر رندر می‌کنی؟',
      lvl: 'mid',
      tags: ['virtualization', 'performance', 'list'],
      a: '<p>با <strong>مجازی‌سازی (windowing)</strong>: فقط آیتم‌های داخل viewport (به‌علاوه‌ی چند آیتم بافر) را در DOM نگه می‌داری و فضای خالی را با یک محصول/ارتفاع شبیه‌سازی می‌کنی. کتابخانه‌ها: TanStack Virtual، react-window، react-virtuoso.</p><ul><li>ارتفاع ردیف‌ها را ثابت نگه دار یا از اندازه‌گیری داینامیک کتابخانه استفاده کن؛ برای متن طولانی ارتفاع خودکار چالش است.</li><li>همراه با صفحه‌بندی/بارگذاری بیشتر داده (cursor) و نه بارگذاری کل داده در حافظه.</li><li>اگر فیلتر/جست‌وجو داری، در صورت امکان سمت سرور یا با Web Worker برای داده‌های بزرگ.</li><li>دسترس‌پذیری: Listbox/Grid ARIA یا استفاده از جدول معنایی؛ ناوبری کیبورد را از دست نده و کاربر باید بداند تعداد کل چقدر است.</li><li>جایگزین‌ها برای موارد ساده‌تر: <code>content-visibility: auto</code> و <code>contain-intrinsic-size</code>، یا نمایش صفحه‌بندی‌شده به‌جای فید بی‌نهایت.</li></ul>'
    },
    {
      id: 'architecture-163',
      q: 'مدیریت امنیت سمت کلاینت: XSS، CSRF، Clickjacking و Open Redirect را توضیح بده و دفاع هر کدام چیست؟',
      lvl: 'senior',
      tags: ['security', 'xss', 'csrf', 'csp'],
      a: '<ul><li><strong>XSS:</strong> تزریق اسکریپت از ورودی کاربر. دفاع: فرار دادن خروجی (<code>textContent</code>، JSX به‌صورت پیش‌فرض escape می‌کند)، پاک‌سازی HTML با DOMPurify در صورت نیاز، CSP سخت‌گیرانه (بدون unsafe-inline)، HttpOnly برای کوکی نشست، اعتبارسنجی/فیلتر ورودی در سرور.</li><li><strong>CSRF:</strong> مرورگر کاربر قربانی به‌طور خودکار کوکی‌ها را با درخواست جعلی می‌فرستد. دفاع: کوکی <code>SameSite=Lax/Strict</code>، توکن CSRF همگام با نشست، بررسی هدر Origin/Referer برای عملیات تغییردهنده، عدم استفاده از GET برای تغییر داده.</li><li><strong>Clickjacking:</strong> سایت مهاجم سایت تو را در iframe می‌گذارد. دفاع: هدر <code>Content-Security-Policy: frame-ancestors \'self\'</code> یا <code>X-Frame-Options: DENY/SAMEORIGIN</code>.</li><li><strong>Open Redirect:</strong> هدایت به آدرس دلخواه از پارامتر ورودی (مثلاً بعد از ورود). دفاع: فقط مسیرهای داخلی نسبی را قبول کن یا آدرس را با allowlist دامنه بررسی کن.</li><li><strong>موارد دیگر:</strong> Dependency confusion و بسته‌های آلوده (<code>npm audit</code>، lockfile، بررسی بسته‌های جدید)، افشای سکرت در باندل، <code>target="_blank"</code> با <code>rel="noopener"</code>، ذخیره‌ی داده‌ی حساس در localStorage، و اعتبارسنجی واقعی سمت سرور برای همه‌چیز.</li></ul>'
    },
    {
      id: 'architecture-164',
      q: 'چطور از کد قدیمی (Legacy) بازآرایی (Refactor) می‌کنی بدون این‌که چیزی خراب شود؟',
      lvl: 'senior',
      tags: ['refactoring', 'legacy', 'migration'],
      a: '<ol><li><strong>اول بفهم:</strong> جریان‌های اصلی و وابستگی‌ها را نقشه کن؛ با تیم/کاربر مطمئن شو چه رفتارهایی باید حفظ شوند.</li><li><strong>تور ایمنی:</strong> تست‌های مشخصه (characterization) بنویس تا رفتار فعلی ثبت شود، حتی قبل از تغییر یک خط.</li><li><strong>گام‌های کوچک:</strong> هر PR یک تغییر کوچک و قابل بازگشت؛ بعد از هر گام تست و دیپلوی (با فیچرفلگ اگر رفتار عوض می‌شود).</li><li><strong>جداسازی:</strong> کد جدید را در کنار کد قدیمی بساز (strangler pattern)؛ باید در صورت لزوم بتوانی برگردی.</li><li><strong>بازآرایی رفتاری را تغییر نده:</strong> جابه‌جایی کد و تغییر رفتار را در یک PR قاطی نکن؛ نام‌گذاری و استخراج تابع اول.</li><li><strong>حذف کد مرده:</strong> بعد از اطمینان با ابزار (پوشش کد، جست‌وجوی استفاده) و کشتن فیچرفلگ‌های قدیمی.</li><li><strong>مستندسازی:</strong> تصمیم‌ها و معیار موفقیت (سرعت، خطا، کاهش باندل، زمان توسعه) را ثبت کن تا بازآرایی قابل دفاع باشد.</li></ol>'
    },
    {
      id: 'architecture-165',
      q: 'مونیتورینگ و مشاهده‌پذیری (Observability) در فرانت‌اند شامل چه چیزهایی است؟',
      lvl: 'mid',
      tags: ['observability', 'monitoring', 'error tracking', 'rum'],
      a: '<ul><li><strong>خطا:</strong> Error Tracking (Sentry، Bugsnag) با stack trace، سورس‌مپ، نسخه‌ی انتشار، مرورگر/دستگاه و اطلاعات کاربر (بدون داده‌ی حساس)؛ گرفتن خطاهای <code>window.onerror</code> و <code>unhandledrejection</code>؛ شناسه‌ی همبستگی با لاگ‌های بک‌اند.</li><li><strong>عملکرد واقعی کاربران (RUM):</strong> Core Web Vitals، زمان مسیرها، خطاهای شبکه، با <code>web-vitals</code> و ابزارهای APM؛ تفکیک بر اساس دستگاه/شبکه/کشور/نسخه.</li><li><strong>متریک‌های محصول:</strong> نرخ تبدیل، تکمیل فرم، خطای جریان‌های اصلی، نیاز به رخدادن سفارشی.</li><li><strong>لاگ و ردیابی:</strong> ارسال trace-id از کلاینت به بک‌اند تا بتوانی یک درخواست خراب را از UI تا دیتابیس دنبال کنی.</li><li><strong>هشدار:</strong> روی نرخ خطا، افت Web Vitals و شکست جریان‌های حیاتی هشدار تنظیم کن؛ نه برای هر چیز (هشدار زیاد = بی‌تفاوتی).</li><li><strong>ابزارها:</strong> Sentry، Datadog، New Relic، Grafana Faro، OpenTelemetry؛ و در ساده‌ترین شکل خطاها + آنالیتیکس + داشبورد Web Vitals.</li><li>حریم خصوصی: داده‌ی شخصی را در گزارش‌ها جمع نکن و سیاست نگه‌داری مشخص کن.</li></ul>'
    },
    {
      id: 'architecture-166',
      q: 'Trade-off چیست و چطور در مصاحبه یک تصمیم فنی را توجیه می‌کنی؟',
      lvl: 'senior',
      tags: ['trade-offs', 'decision making', 'senior'],
      a: '<p>هر تصمیم فنی هزینه و سود دارد. جواب قوی در مصاحبه شامل این اجزاست:</p><ol><li><strong>زمینه و محدودیت‌ها:</strong> اندازه‌ی تیم، ددلاین، مقیاس محصول، مهارت فعلی، بودجه.</li><li><strong>گزینه‌ها:</strong> حداقل دو گزینه‌ی واقعی را نام ببر (مثلاً Zustand در برابر Redux، REST در برابر GraphQL، SSR در برابر CSR).</li><li><strong>معیار انتخاب:</strong> بر اساس معیارهای مشخص مقایسه کن: کارایی، سادگی، قابلیت نگه‌داری، سرعت تحویل، هزینه‌ی زیرساخت، ریسک.</li><li><strong>انتخاب و دلیل:</strong> انتخاب را با یک جمله‌ی روشن بگو و دلیلش را بگو.</li><li><strong>هزینه‌ی پذیرفته‌شده و برنامه‌ی بازگشت:</strong> چه چیزی را قربانی می‌کنی و اگر اشتباه بود چطور برمی‌گردی یا تغییرش می‌دهی (مثلاً تصمیم قابل بازگشت (reversible) را سریع‌تر بگیر).</li></ol><p>عبارت‌هایی مثل «بستگی دارد» را با «بستگی دارد به ...؛ در این شرایط ... را انتخاب می‌کنم چون ...» کامل کن.</p>'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'backend',
  icon: '🗄️',
  title: 'بک‌اند، امنیت، پایگاه داده و الگوریتم',
  mod: 'فصل ۱۳',
  desc: 'Node.js و مدل اجرا، طراحی API (REST/GraphQL/RPC/Realtime)، امنیت وب، دیتابیس و SQL، Big-O، احراز هویت و صف و کش.',
  items: [
    {
      id: 'backend-167',
      q: 'Node.js چیست و چه تفاوتی با جاوااسکریپت مرورگر دارد؟ مدل غیرهمگام آن چطور کار می‌کند؟',
      lvl: 'junior',
      tags: ['node.js', 'runtime', 'event loop'],
      a: '<p>Node.js یک محیط اجرای جاوااسکریپت خارج از مرورگر است که روی V8 ساخته شده و APIهایی برای فایل‌سیستم، شبکه و پروسه‌ها اضافه می‌کند. در مرورگر <code>window</code> و DOM داری؛ در Node، <code>process</code>، <code>fs</code>، <code>http</code>، <code>Buffer</code> و ماژول‌ها (CommonJS/ESM).</p><ul><li>Node تک‌رشته‌ای برای اجرای JS است ولی I/O را غیرهمگام انجام می‌دهد: عملیات شبکه/فایل به لایه‌ی سیستمی (libuv) سپرده می‌شود و با callback/Promise به event loop برمی‌گردد؛ پس هزاران اتصال هم‌زمان با یک رشته‌ی JS ممکن است.</li><li>مراحل Event Loop در Node: timers، pending callbacks، poll، check (setImmediate)، close callbacks و بین هر مرحله میکروتسک‌ها (Promise و <code>process.nextTick</code>).</li><li>کار CPU-سنگین (رمزنگاری، پردازش تصویر، حلقه‌ی بزرگ) رشته‌ی اصلی را قفل می‌کند؛ راه‌حل: Worker Threads، child process، یا سرویس جدا.</li><li>خطاهای async و مدیریت <code>process.on("unhandledRejection")</code>، <code>uncaughtException</code> برای لاگ و خروج کنترل‌شده.</li></ul>'
    },
    {
      id: 'backend-168',
      q: 'REST، GraphQL و gRPC/RPC چه تفاوت‌هایی دارند؟ برای یک پروژه کدام را انتخاب می‌کنی؟',
      lvl: 'mid',
      tags: ['api design', 'rest', 'graphql', 'rpc'],
      a: '<ul><li><strong>REST:</strong> منابع با URL و متدهای HTTP، کدهای وضعیت، بدون حالت؛ ساده، کش‌پذیر با HTTP و همه‌جا پشتیبانی‌شده. چالش: over/under-fetching و چند درخواست برای صفحه‌های ترکیبی، نسخه‌بندی.</li><li><strong>GraphQL:</strong> کلاینت فیلدها را می‌خواهد و یک endpoint همه‌چیز را جواب می‌دهد؛ مفید برای UIs با داده‌ی به‌هم‌پیوسته و تیم‌های متعدد کلاینت، اما پیچیدگی سرور (resolver، N+1 که با DataLoader حل می‌شود)، کش سخت‌تر، امنیت و محدودیت depth/query cost.</li><li><strong>gRPC:</strong> مبتنی بر HTTP/2 و Protobuf، تایپ‌دار و سریع، streaming دوطرفه؛ عالی برای ارتباط سرویس‌به‌سرویس داخلی؛ در مرورگر نیاز به grpc-web و پروکسی دارد.</li><li><strong>Realtime:</strong> WebSocket/SSE در کنار هر کدام؛ در GraphQL، subscriptions.</li></ul><p><strong>انتخاب:</strong> پیش‌فرض REST یا یک API سبک (حتی با tRPC در تیم TypeScript تک‌ریپو) برای بیشتر محصولات؛ GraphQL وقتی چند کلاینت با نیازهای متفاوت داری یا پیچیدگی گراف داده بالاست؛ gRPC برای سرویس‌های داخلی. مهم: قرارداد روشن، نسخه‌بندی/سازگاری عقب‌رو، صفحه‌بندی و خطاهای استاندارد.</p>'
    },
    {
      id: 'backend-169',
      q: 'طراحی API خوب: در مورد صفحه‌بندی، فیلتر، خطا، نسخه‌بندی و idempotency چه قواعدی داری؟',
      lvl: 'mid',
      tags: ['api design', 'rest', 'errors'],
      a: '<ul><li><strong>منابع و اکشن‌ها:</strong> نام جمع و خطی (<code>/users/42/orders</code>)؛ برای عملیات غیر CRUD از زیرمسیر اکشن یا متد مناسب استفاده کن؛ برای جست‌وجو/فیلتر از query string: <code>?status=paid&amp;sort=-createdAt&amp;cursor=...</code>.</li><li><strong>صفحه‌بندی:</strong> cursor برای فید و داده‌ی بزرگ، offset/page برای جدول‌های اداری؛ پاسخ شامل <code>data</code>، <code>nextCursor</code>، <code>total</code> (در صورت امکان).</li><li><strong>خطاها:</strong> ساختار یکدست مثل <code>{ error: { code, message, details, requestId } }</code> با کد وضعیت مناسب (۴۰۰، ۴۰۱، ۴۰۳، ۴۰۴، ۴۰۹، ۴۲۲، ۴۲۹، ۵xx)؛ خطای اعتبارسنجی فیلدبه‌فیلد؛ پیام قابل نمایش به کاربر (یا کلید ترجمه) و جزئیات فنی جدا برای لاگ.</li><li><strong>نسخه‌بندی:</strong> ترجیحاً تغییرات سازگار (افزودن فیلد اختیاری)؛ برای تغییر ناسازگار مسیر <code>/v2</code> یا هدر Accept نسخه؛ سیاست deprecation و مهلت.</li><li><strong>Idempotency:</strong> برای POSTهای حساس (پرداخت) با هدر <code>Idempotency-Key</code> و ذخیره‌ی نتیجه؛ PUT و DELETE ذاتاً idempotent.</li><li><strong>امنیت:</strong> محدودیت نرخ (rate limit)، اعتبارسنجی ورودی، عدم افشای داده‌ی اضافه (مثلاً فیلد password هرگز)، CORS محدود و مجوزها در هر منبع.</li><li><strong>مستندسازی:</strong> OpenAPI/Swagger و مثال‌ها.</li></ul>'
    },
    {
      id: 'backend-170',
      q: 'احراز هویت و مجوزدهی: تفاوت Authentication و Authorization؛ Session، JWT، OAuth2 و OIDC را توضیح بده.',
      lvl: 'mid',
      tags: ['auth', 'oauth', 'oidc', 'jwt', 'authorization'],
      a: '<p>زاویه‌ی این سؤال نقشه‌ی مفاهیم است (Authentication/Authorization و OAuth2/OIDC)؛ انتخاب عملی نشست در برابر JWT در سؤال http-9 و جزئیات JWT در backend-179 آمده است.</p><ul><li><strong>Authentication:</strong> «تو کی هستی؟» (ورود، رمز، بیومتریک، MFA). <strong>Authorization:</strong> «چه کاری می‌توانی بکنی؟» (نقش‌ها، مجوزها، مالکیت منبع).</li><li><strong>Session:</strong> سرور شناسه‌ی نشست تصادفی و امن را در کوکی HttpOnly می‌دهد؛ داده‌ی نشست در سرور (حافظه/Redis/دیتابیس). خروج و ابطال ساده، اما نیاز به ذخیره‌ی مشترک در مقیاس.</li><li><strong>JWT:</strong> توکن امضاشده با سه بخش هدر/محتوا/امضا؛ سرور بدون حالت آن را بررسی می‌کند. محتوای JWT رمزنگاری نیست، فقط امضا شده؛ پس داده‌ی حساس در آن نگذار. ابطال تا انقضا سخت است؛ راه‌حل access کوتاه‌عمر + refresh با چرخش و ذخیره‌ی نشست refresh.</li><li><strong>OAuth2:</strong> پروتکل «واگذاری دسترسی» (authorization framework) نه احراز هویت صرف؛ جریان‌های Authorization Code + PKCE برای SPA/موبایل، Client Credentials برای سرویس‌ها، refresh token. از Implicit Flow استفاده نکن.</li><li><strong>OIDC:</strong> لایه‌ی احراز هویت روی OAuth2 با ID Token (JWT) و endpointهای استاندارد (discovery، userinfo)؛ ورود با Google/شرکتی معمولاً با OIDC است.</li><li><strong>مجوزدهی:</strong> RBAC (نقش‌محور)، ABAC/ReBAC (بر اساس صفت/رابطه مثل مالکیت)، بررسی در سرور روی هر منبع، پرهیز از IDOR و اعتماد به نقش‌های ارسالی کلاینت.</li><li>رمز عبور: هش با bcrypt/argon2 و salt، محدودیت تلاش، بازیابی امن، و هرگز لاگ نکردن رمز.</li></ul>'
    },
    {
      id: 'backend-171',
      q: 'پایگاه داده رابطه‌ای در برابر NoSQL: چه تفاوت‌هایی دارند و کِی هر کدام را انتخاب می‌کنی؟',
      lvl: 'mid',
      tags: ['databases', 'sql', 'nosql'],
      a: '<ul><li><strong>رابطه‌ای (PostgreSQL/MySQL):</strong> طرح‌واره‌ی مشخص، جدول‌ها و کلیدهای خارجی، تراکنش‌های ACID، JOIN و SQL قدرتمند؛ مناسب داده‌ی ساختاریافته با روابط و نیاز به سازگاری قوی (سفارش، پرداخت، کاربر، انبار).</li><li><strong>سند‌محور (MongoDB):</strong> انعطاف طرح‌واره و مدل‌سازی سلسله‌مراتبی؛ خوب برای پروتوتایپ سریع، محتوای ناهمگون و کاتالوگ‌ها؛ چالش JOIN و سازگاری.</li><li><strong>کلید-مقدار (Redis):</strong> حافظه‌ای و فوق‌سریع برای کش، نشست، شمارنده، قفل توزیع‌شده، صف ساده و leaderboard؛ نه منبع اصلی حقیقت.</li><li><strong>ستونی (Cassandra) / تحلیلی (BigQuery) / جست‌وجو (Elasticsearch) / گراف (Neo4j):</strong> هر کدام برای الگوی دسترسی خاص (نوشتن عظیم، تحلیل، جست‌وجوی متن، روابط پیچیده).</li><li><strong>معیار انتخاب:</strong> الگوی دسترسی و پرس‌وجو، حجم و رشد، نیاز به تراکنش و سازگاری، تیم و عملیات، هزینه. در عمل Postgres + Redis + فایل/آبجکت استوریج پایه‌ی خیلی از سیستم‌هاست و گاهی سرویس تخصصی اضافه می‌شود.</li></ul>'
    },
    {
      id: 'backend-172',
      q: 'SQL در عمل: ایندکس، تراکنش، نرمال‌سازی و تفاوت UNION و JOIN را توضیح بده.',
      lvl: 'mid',
      tags: ['sql', 'index', 'transactions'],
      a: '<ul><li><strong>ایندکس:</strong> ساختار مرتب (اغلب B-Tree) برای پیدا کردن سریع ردیف‌ها؛ ایندکس روی کلیدهای جست‌وجو/فیلتر/مرتب‌سازی می‌سازیم. هزینه: نوشتن کندتر و فضای بیشتر. اشتباهات رایج: ایندکس غیرقابل‌استفاده به‌خاطر تابع روی ستون (<code>WHERE lower(email)=...</code>)، <code>LIKE \'%x\'</code> با پیشوند wildcard، ایمپلیسیت کست، و نبود ایندکس ترکیبی هم‌راستا با ترتیب شرط‌ها. <code>EXPLAIN ANALYZE</code> ابزار اصلی تشخیص است.</li><li><strong>تراکنش:</strong> مجموعه‌ای از عملیات که اتمی اجرا می‌شوند؛ خواص ACID (اتمیک، سازگاری، جداسازی، دوام). سطح جداسازی (Read Committed پیش‌فرض Postgres، Repeatable Read، Serializable) تعادل بین سازگاری و هم‌زمانی است؛ برای جلوگیری از race در شمارش/موجودی از قفل ردیف (<code>SELECT ... FOR UPDATE</code>) یا قید یکتایی استفاده کن.</li><li><strong>نرمال‌سازی:</strong> حذف تکرار و وابستگی‌های بد با تقسیم به جدول‌های مرتبط (۱NF تا ۳NF)؛ در عمل برای گزارش‌گیری یا کارایی گاهی denormalize می‌کنیم و باید هزینه‌ی همگام‌سازی را بدانیم.</li><li><strong>JOIN و UNION:</strong> JOIN ستون‌های جدول‌ها را کنار هم می‌آورد (INNER فقط ردیف‌های منطبق، LEFT همه‌ی سمت چپ)؛ UNION ردیف‌های دو پرس‌وجو را زیر هم می‌گذارد (UNION حذف تکراری‌ها، UNION ALL بدون حذف و سریع‌تر).</li><li>مثال تجمیع: <code>GROUP BY</code> + <code>HAVING</code>، <code>COUNT/SUM/AVG</code>، و زیرپرس‌وجو/CTE (<code>WITH</code>) برای خوانایی و window functions مثل <code>ROW_NUMBER() OVER (...)</code> برای رتبه‌بندی و top-N در هر گروه.</li></ul>'
    },
    {
      id: 'backend-173',
      q: 'کش (Caching) در بک‌اند: الگوهای Cache-Aside، Write-Through و TTL؛ و مشکل کهنگی و stampede چیست؟',
      lvl: 'mid',
      tags: ['caching', 'redis', 'consistency', 'stampede'],
      a: '<ul><li><strong>Cache-Aside (Lazy):</strong> برنامه اول کش را می‌خواند؛ اگر نبود از دیتابیس می‌خواند و در کش می‌گذارد. ساده و رایج.</li><li><strong>Write-Through:</strong> نوشتن هم‌زمان در دیتابیس و کش؛ خواندن همیشه از کش تازه است ولی نوشتن کندتر.</li><li><strong>Write-Back:</strong> اول در کش می‌نویسد و بعداً به دیتابیس می‌برد؛ سریع ولی ریسک از دست رفتن داده.</li><li><strong>Invalidation:</strong> بعد از تغییر داده، کش را پاک/به‌روز کن (کلید بر اساس موجودیت و نسخه/تگ). TTL بگذار تا حتی اگر invalidation از قلم افتاد، داده بعد از مدتی تازه شود.</li><li><strong>Cache Stampede/Thundering Herd:</strong> وقتی کش منقضی می‌شود و هزار درخواست هم‌زمان به دیتابیس می‌روند. راه‌حل: قفل/تک‌پرواز (singleflight) برای بازسازی، <code>stale-while-revalidate</code>، TTL با jitter تصادفی.</li><li><strong>Hot key و حافظه:</strong> کلیدهای پرتکرار را توزیع کن؛ سیاست eviction (LRU/LFU) و حداکثر حافظه Redis را تنظیم کن.</li><li><strong>کش چندلایه:</strong> مرورگر/CDN/لبه ← سرویس/BFF ← Redis ← دیتابیس؛ هر لایه TTL و قواعد invalidation خودش را دارد. داده‌ی شخصی را در کش مشترک نگذار.</li></ul>'
    },
    {
      id: 'backend-174',
      q: 'صف پیام (Message Queue) و پردازش پس‌زمینه: چرا و کجا استفاده می‌شود؟ تفاوت صف و Pub/Sub و رویداد.',
      lvl: 'mid',
      tags: ['queue', 'kafka', 'rabbitmq', 'background jobs', 'events'],
      a: '<ul><li><strong>چرا:</strong> کارهای کند را از مسیر درخواست کاربر جدا می‌کند (ارسال ایمیل، تولید گزارش/فاکتور، پردازش تصویر، همگام‌سازی با سرویس‌های دیگر) تا پاسخ سریع باشد؛ و بارهای ناگهانی ترافیک را بافر می‌کند؛ و اجازه‌ی تلاش دوباره و استقلال سرویس‌ها را می‌دهد.</li><li><strong>صف کار (Job Queue):</strong> مثل BullMQ روی Redis یا SQS: تولیدکننده job می‌سازد، کارگرها مصرف می‌کنند؛ ویژگی‌های لازم: retry با backoff نمایی، dead-letter queue برای شکست‌های مکرر، idempotency، قفل/visibility timeout، اولویت و زمان‌بندی.</li><li><strong>Pub/Sub و رویداد:</strong> یک رخداد برای چند مصرف‌کننده منتشر می‌شود (Kafka/RabbitMQ/SNS). Kafka لاگ رویداد پایدار با ترتیب در هر پارتیشن و امکان بازخوانی است؛ برای event-driven و تحلیل جریان رویداد.</li><li><strong>الگوها:</strong> Outbox (نوشتن رویداد در همان تراکنش دیتابیس و انتشار جداگانه)، Saga برای تراکنش‌های توزیع‌شده با جبران، و سازگاری نهایی (eventual consistency).</li><li><strong>نکته‌ی طراحی:</strong> مصرف‌کننده‌ها باید idempotent باشند (یک پیام ممکن است دوبار برسد)، ترتیب را در جایی که لازم است تضمین کن (کلید پارتیشن)، و مانیتور طول صف و تأخیر را فراموش نکن.</li></ul>'
    },
    {
      id: 'backend-175',
      q: 'الگوریتم‌ها و Big-O: چرا مهم است و چند مثال از تحلیل پیچیدگی بده.',
      lvl: 'junior',
      tags: ['big-o', 'algorithms', 'complexity'],
      a: '<p>Big-O رشد هزینه‌ی الگوریتم با اندازه‌ی ورودی (n) را توصیف می‌کند و به ثابت‌ها و ورودی کوچک کاری ندارد. از سریع به کند: O(1)، O(log n)، O(n)، O(n log n)، O(n²)، O(2ⁿ).</p><ul><li>دسترسی آرایه با اندیس O(1)؛ جست‌وجوی خطی O(n)؛ جست‌وجوی دودویی در آرایه‌ی مرتب O(log n)؛ درج/حذف در ابتدای آرایه O(n).</li><li>Map/Set عضویت و درج O(1) میانگین؛ برای حذف تکراری یا شمارش فراوانی (frequency counter) از آن‌ها به‌جای حلقه‌ی تودرتو O(n²) استفاده کن.</li><li>مرتب‌سازی مقایسه‌ای O(n log n)؛ الگوریتم‌های ساده مثل bubble/insertion در بدترین حالت O(n²).</li><li>درخت جست‌وجوی متوازن O(log n)؛ پیمایش درخت/گراف O(V+E).</li><li>بازگشتی: فیبوناچی ساده O(φⁿ) با φ≈۱٫۶۱۸ است (کران بالای شل آن را گاهی O(2ⁿ) می‌گویند) ولی با memoization O(n) می‌شود؛ دنباله‌ی ادغام‌شده و اسلایدینگ پنجره O(n).</li><li><strong>حافظه هم مهم است:</strong> O(1) اضافه، O(n) کپی/جدول هش. در مصاحبه بعد از کد، زمان و حافظه را بگو و اگر n کوچک است سازگاری ساده را یادآوری کن.</li></ul>'
    },
    {
      id: 'backend-176',
      q: 'الگوریتم‌ها در مصاحبه: دو مثال رایج را با راه‌حل بهینه توضیح بده (دو عدد با مجموع هدف / رشته‌ی بدون کاراکتر تکراری).',
      lvl: 'mid',
      tags: ['algorithms', 'coding', 'two pointers', 'sliding window'],
      a: '<p><strong>۱) دو عدد در آرایه که مجموعشان به target برسد:</strong> راه ساده دو حلقه O(n²). راه بهینه با Map: برای هر عدد <code>need = target - x</code> را ببین قبلاً دیده‌ای یا نه؛ اگر نه جایگاه <code>x</code> را ذخیره کن. زمان O(n) و حافظه O(n).</p><pre data-lang="js"><code>function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i &lt; nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}</code></pre><p><strong>۲) طولانی‌ترین زیررشته بدون کاراکتر تکراری:</strong> اسلایدینگ پنجره با Map از کاراکتر به آخرین اندیس؛ اگر کاراکتر تکراری دیدی، ابتدای پنجره را <code>start = Math.max(start, last + 1)</code> کن و هر بار طول را به‌روز کن. زمان O(n).</p><pre data-lang="js"><code>function longestUnique(s) {\n  const last = new Map();\n  let start = 0, best = 0;\n  for (let i = 0; i &lt; s.length; i++) {\n    if (last.has(s[i])) start = Math.max(start, last.get(s[i]) + 1);\n    last.set(s[i], i);\n    best = Math.max(best, i - start + 1);\n  }\n  return best;\n}</code></pre><p>روش جواب: نام الگو را بگو (هش‌مپ، دو اشاره‌گر، اسلایدینگ پنجره، BFS/DFS)، مثال بزن، کد بنویس و پیچیدگی را تحلیل کن.</p>'
    },
    {
      id: 'backend-177',
      q: 'ساختار داده‌ها: آرایه، لیست پیوندی، پشته، صف، درخت، گراف، جدول هش؛ هر کدام کجا به کار می‌آیند؟',
      lvl: 'junior',
      tags: ['data structures', 'algorithms'],
      a: '<ul><li><strong>آرایه:</strong> دسترسی سریع با اندیس، حافظه‌ی پیوسته؛ درج/حذف میانی کند. پایه‌ی خیلی از ساختارها.</li><li><strong>لیست پیوندی:</strong> درج/حذف O(1) با اشاره‌گر ولی دسترسی O(n) و حافظه‌ی بیشتر؛ در JS در عمل کم‌تر استفاده می‌شود.</li><li><strong>پشته (Stack) — LIFO:</strong> undo/redo، تاریخچه‌ی مرور، تجزیه‌ی عبارت‌ها، پیمایش DFS.</li><li><strong>صف (Queue) — FIFO:</strong> صف کار، BFS، مدیریت رویدادها؛ در JS با آرایه و <code>shift()</code> گران است (O(n)) — از دو اندیس یا لیست پیوندی/Deque استفاده کن.</li><li><strong>جدول هش (Map/Set/Plain Object):</strong> دسترسی O(1) میانگین؛ شمارش فراوانی، کش، حذف تکراری، گروه‌بندی. برخورد و resizing را کم‌هزینه نگه می‌دارد.</li><li><strong>درخت:</strong> سلسله‌مراتب، DOM، ساختار پوشه؛ درخت جست‌وجوی متوازن برای داده‌ی مرتب و بازه‌ای؛ Heap برای اولویت (صف اولویت‌دار مثل زمان‌بند کارها).</li><li><strong>گراف:</strong> روابط و شبکه‌ها؛ کوتاه‌ترین مسیر (BFS بدون وزن، Dijkstra با وزن)، تشخیص چرخه و ترتیب وابستگی‌ها (topological sort).</li><li><strong>Trie:</strong> جست‌وجوی پیشوندی و autocomplete؛ <strong>LRU Cache</strong> ترکیب Map/لیست پیوندی برای کش با حذف کم‌استفاده‌ترین.</li></ul>'
    },
    {
      id: 'backend-178',
      q: 'امنیت وب: مهم‌ترین آسیب‌پذیری‌ها (OWASP) را نام ببر و دفاع هر کدام را بگو.',
      lvl: 'mid',
      tags: ['security', 'owasp', 'xss', 'sql injection', 'auth'],
      a: '<ul><li><strong>Injection (SQL/Command):</strong> کوئری با الحاق رشته‌ی ورودی کاربر؛ دفاع: پارامترسازی/ORM، اعتبارسنجی و allowlist، حداقل دسترسی کاربر دیتابیس.</li><li><strong>Broken Authentication:</strong> رمزهای ضعیف، نبود MFA/محدودیت تلاش، نشست‌های ناامن؛ دفاع: هش قوی رمز، کوکی امن، چرخش توکن، rate limit، قفل موقت حساب.</li><li><strong>Broken Access Control:</strong> دسترسی به منبع دیگران با تغییر ID (IDOR)، گم شدن بررسی نقش؛ دفاع: بررسی مالکیت/مجوز در سرور برای هر درخواست.</li><li><strong>XSS:</strong> تفاوت reflected/stored/DOM-based؛ دفاع: escape خروجی، DOMPurify، CSP، HttpOnly.</li><li><strong>CSRF:</strong> SameSite، توکن CSRF، بررسی Origin.</li><li><strong>Insecure Deserialization و Mass Assignment:</strong> از <code>{...body}</code> مستقیم در مدل استفاده نکن؛ فقط فیلدهای مجاز را انتخاب کن.</li><li><strong>SSRF:</strong> سرور به URL ورودی کاربر درخواست می‌زند (مثلاً آپلود از URL)؛ با allowlist دامنه/IP و بلاک شبکه‌های داخلی محدود کن.</li><li><strong>Excessive Data Exposure:</strong> پاسخ API فیلدهای اضافی (password hash، توکن) برمی‌گرداند؛ DTOهای خروجی صریح.</li><li><strong>نکات دیگر:</strong> هدرهای امنیتی (CSP، HSTS، X-Content-Type-Options)، به‌روزرسانی وابستگی‌ها، مدیریت سکرت‌ها، لاگ بدون داده‌ی حساس، و محدودیت نرخ.</li></ul>'
    },
    {
      id: 'backend-179',
      q: 'JWT را در عمل چطور پیاده می‌کنی؟ چه اشتباهات امنیتی رایجی دارد؟',
      lvl: 'mid',
      tags: ['jwt', 'auth', 'security'],
      a: '<p>زاویه‌ی این سؤال پیاده‌سازی و اشتباهات امنیتی JWT است؛ این‌که اصلاً JWT انتخاب درستی هست یا نشست سروری، در سؤال http-9 تصمیم گرفته می‌شود.</p><ul><li>ساختار: هدر (alg/typ)، payload (sub، exp، iat، نقش‌ها و ...) و امضا؛ با الگوریتم قوی مثل HS256/RS256 امضا شود.</li><li><strong>اشتباهات رایج:</strong> پذیرش <code>alg: none</code> یا اعتماد به الگوریتم از هدر (algorithm confusion)؛ عدم بررسی <code>exp</code>/audience/issuer؛ کلید ضعیف یا هاردکد؛ اعتماد به نقش‌های داخل توکن بدون بررسی تازه (اگر مجوز کاربر عوض شد، توکن قدیمی تا انقضا معتبر است).</li><li>ذخیره: در وب، کوکی <code>HttpOnly; Secure; SameSite</code>؛ نگه‌داری در localStorage در برابر XSS آسیب‌پذیر است. در حافظه‌ی اپ + refresh در کوکی امن هم رایج است.</li><li>چرخه‌ی عمر: access token کوتاه‌عمر (چند دقیقه تا ساعت)، refresh token طولانی‌تر با چرخش و تشخیص استفاده‌ی مجدد (اگر refresh دزدیده شد، خانواده‌ی توکن باطل شود).</li><li>خروج: برای ابطال فوری، فهرست بلاک/نسخه‌ی توکن (token version) یا keep کردن نشست در سرور؛ JWT خالص بدون این‌ها قابل ابطال نیست.</li><li>اندازه: payload را کوچک نگه دار (توکن در هر درخواست فرستاده می‌شود)؛ داده‌ی حساس را داخلش نگذار چون فقط base64 است نه رمز.</li></ul>'
    },
    {
      id: 'backend-180',
      q: 'Rate Limiting و محافظت از API در برابر سوءاستفاده چطور کار می‌کند؟',
      lvl: 'mid',
      tags: ['rate limiting', 'security', 'api', 'redis'],
      a: '<ul><li><strong>الگوریتم‌ها:</strong> Fixed Window (ساده ولی در مرز پنجره اجازه‌ی انفجار می‌دهد)، Sliding Window (دقیق‌تر)، Token Bucket (نرخ میانگین با اجازه‌ی انفجار کوتاه)، Leaky Bucket.</li><li><strong>محل اجرا:</strong> لبه/CDN/WAF برای حملات بزرگ، API Gateway، یا میان‌افزار سرویس با Redis برای شمارش مشترک بین چند نمونه. کلید بر اساس IP، userId، API key و مسیر.</li><li><strong>پاسخ:</strong> کد ۴۲۹ با هدرهای <code>Retry-After</code>، <code>X-RateLimit-Limit/Remaining/Reset</code>؛ در کلاینت با backoff و پیام مناسب مدیریت شود.</li><li><strong>محدودیت‌های تکمیلی:</strong> محدودیت اندازه‌ی بدنه، تایم‌اوت، محدودیت عمقسازی و پیچیدگی در GraphQL، captcha برای فرم‌های عمومی، تأخیر تدریجی در ورود ناموفق، بلاک IPهای مخرب در لبه.</li><li><strong>سوءاستفاده‌ی حساب:</strong> credential stuffing (با رمزهای لو رفته) و اسکریپت‌های ثبت‌نام؛ ترکیب rate limit + بررسی نشتی رمز + MFA + دستگاه جدید.</li><li><strong>مانیتور:</strong> هشدار برای جهش ۴۲۹/۴۰۱ و الگوهای غیرعادی.</li></ul>'
    },
    {
      id: 'backend-181',
      q: 'مقیاس‌پذیری بک‌اند: از یک سرور تا چند سرویس؛ گلوگاه‌ها را چطور پیدا و رفع می‌کنی؟',
      lvl: 'senior',
      tags: ['scalability', 'system design', 'performance', 'backend'],
      a: '<ol><li><strong>اندازه‌گیری:</strong> latency (p50/p95/p99)، throughput، نرخ خطا و منابع (CPU، حافظه، I/O، اتصال‌های دیتابیس)؛ بدون اندازه‌گیری بهینه‌سازی نکن.</li><li><strong>گام‌های مقیاس:</strong> سرویس stateless + چند نمونه پشت Load Balancer؛ نشست در Redis؛ کش (HTTP/CDN/برنامه/دیتابیس)؛ ایندکس و بهینه‌سازی کوئری؛ صفحه‌بندی و جلوگیری از N+1؛ کارهای سنگین به صف.</li><li><strong>دیتابیس:</strong> replica خواندنی برای کوئری‌های خواندنی، پارتیشن‌بندی/شاردینگ در مقیاس بالا، pool اتصال و کش کوئری؛ نوشتن heavy را جدا کن (CQRS سبک).</li><li><strong>الگوهای خرابی:</strong> Timeout، Retry با backoff + jitter، Circuit Breaker، Bulkhead (جداسازی منابع)، Graceful Degradation (نمایش داده‌ی کش‌شده وقتی سرویس فرعی خطا داد).</li><li><strong>محدودیت‌ها و سازگاری:</strong> Idempotency برای retry، Outbox برای رویدادها، سازگاری نهایی و طراحی برای «دست‌کم یک بار» تحویل.</li><li><strong>مشاهده‌پذیری و انتشار:</strong> لاگ ساخت‌یافته با request-id، متریک‌های RED (Rate، Errors، Duration) و USE، trace توزیع‌شده، canary و rollback.</li><li><strong>هزینه:</strong> در مصاحبه اشاره کن که هر لایه‌ی اضافه هزینه‌ی عملیاتی دارد؛ سعی کن ساده‌ترین طراحی که نیاز را برآورده می‌کند بسازی.</li></ol>'
    },
    {
      id: 'backend-182',
      q: 'تفاوت احراز هویت و مجوزدهی در معماری میکروسرویس؛ SSO و توکن بین سرویس‌ها چطور کار می‌کند؟',
      lvl: 'senior',
      tags: ['microservices', 'auth', 'sso', 'oauth', 'api gateway'],
      a: '<ul><li>یک سرویس هویت مرکزی (IdP) ورود را انجام می‌دهد و توکن صادر می‌کند؛ سرویس‌های دیگر به‌جای بررسی رمز، امضا و اعتبار توکن را می‌سنجند (با کلید عمومی JWKS) و مجوز را بر اساس scope/role/claim یا پرسش از سرویس مجوز بررسی می‌کنند.</li><li><strong>SSO:</strong> با OIDC/SAML، کاربر یک بار وارد می‌شود و به چند اپ اعتماد می‌رسد؛ سرویس‌های داخلی با client credentials توکن سرویس‌به‌سرویس می‌گیرند (رویکردهای امن‌تر با mTLS/SPIFFE در شبکه‌ی صفر-اعتماد).</li><li>توکن‌های کاربر معمولاً در لبه (API Gateway/BFF) اعتبارسنجی می‌شوند و سرویس داخلی هویت را از هدر امضاشده/زمینه‌ی درخواست می‌گیرد؛ مراقب اعتماد کور به هدرهای ارسالی از بیرون باش (Gateway باید هدرهای بیرونی را پاک/بازنویسی کند).</li><li>الگوهای مجوز: RBAC، ABAC یا سرویس مجوز مرکزی (OPA/Cedar)؛ تصمیم‌های مجوز را در سرویس دامنه هم اجرا کن تا دفاع چندلایه باشد.</li><li>چرخش کلید و کوتاه بودن عمر توکن‌ها؛ audit log برای اقدام‌های حساس و حذف حداقل داده‌ی لازم.</li></ul>'
    }
  ]
});
