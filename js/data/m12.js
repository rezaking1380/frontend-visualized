(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'architecture',
  num: '۱۲',
  title: 'معماری، پرفورمنس و کیفیت',
  desc: 'کد تمیز و SOLID، الگوهای طراحی، معماری مقیاس‌پذیر، Core Web Vitals و مهارت کار با کد قدیمی؛ مرز جونیور و سینیور.',
  lessons: [
    {
      id: 'clean-code-solid',
      title: 'کد تمیز و اصول SOLID',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'نام‌گذاری، توابع کوچک، حذف تکرار، اصول SOLID در دنیای فرانت‌اند و تعادل بین انتزاع و سادگی.',
      tags: ['clean code', 'solid', 'dry', 'refactoring', 'abstraction', 'software design'],
      sections: [
        {
          t: 'کد برای خواندن نوشته می‌شود',
          h: '<p>کد بیشتر وقت‌ها خوانده می‌شود تا نوشته شود؛ هر خط اضافه‌ای که ننویسی، یک خط نگه‌داری کمتر داری. کد تمیز یعنی کد بعدی که کسی می‌خواند (شاید خودت در ماه آینده) سریع بفهمد «چه کاری، چرا، و در چه شرایطی».</p>' +
            '<ul>' +
            '<li><strong>نام‌های معنادار:</strong> <code>isLoading</code>، <code>activeUsers</code>، <code>onSubmitOrder</code> به‌جای <code>flag</code>، <code>data2</code>، <code>handle</code>.</li>' +
            '<li><strong>توابع کوچک و تک‌مسئول:</strong> تابعی که ۶۰ خط است و سه کار می‌کند، هم تست‌کردنش سخت است هم تغییر دادنش.</li>' +
            '<li><strong>کامنت، چرایی را بگو نه چگونگی:</strong> کد خوب خودش می‌گوید «چطور»؛ کامنت برای «چرا این راه‌حل عجیب» است (مثلاً محدودیت یک مرورگر یا تصمیم کسب‌وکار).</li>' +
            '<li><strong>سطوح انتزاع را قاطی نکن:</strong> تابعی که هم URL می‌سازد، هم fetch می‌کند، هم DOM را عوض می‌کند، سه مسئله در سه سطح است.</li>' +
            '<li><strong>جلوی شرط‌های تودرتو (early return):</strong></li>' +
            '</ul>' +
            '<pre data-lang="ts"><code>// سخت‌خوان\nfunction priceText(order) {\n  if (order) {\n    if (order.items.length &gt; 0) {\n      if (order.status !== "canceled") {\n        return formatPrice(order.total);\n      } else { return "لغو شده"; }\n    } else { return "خالی"; }\n  } else { return "-"; }\n}\n\n// خواناتر\nfunction priceText(order: Order | null): string {\n  if (!order) return "-";\n  if (order.status === "canceled") return "لغو شده";\n  if (order.items.length === 0) return "خالی";\n  return formatPrice(order.total);\n}</code></pre>' +
            '<div class="callout"><span class="ci">💡</span><div><b>DRY، ولی نه بیش از حد</b><p>«هرگز خودت را تکرار نکن» برای منطق تکراری درست است، نه برای «شباهت ظاهری». دو قطعه کد که تصادفاً شبیه‌اند ولی دلایل تغییر متفاوتی دارند را با هم ادغام نکن؛ همان انتزاع اشتباه بدتر از تکرار است.</p></div></div>'
        },
        {
          t: 'اصول SOLID برای فرانت‌اند',
          h: '<div class="table-wrap"><table><thead><tr><th>اصل</th><th>معنی ساده</th><th>مثال فرانت</th></tr></thead><tbody>' +
            '<tr><td><strong>S</strong> — تک‌مسئولیتی</td><td>هر ماژول یک دلیل برای تغییر</td><td>کامپوننت ProductCard فقط نمایش محصول است؛ واکشی داده در هوک/لایه API</td></tr>' +
            '<tr><td><strong>O</strong> — باز/بسته</td><td>بدون تغییر کد قبلی قابل گسترش باشد</td><td>افزودن نوع اعلان جدید با یک رجیستری/آبجکت تنظیمات به‌جای زنجیره‌ی if در کامپوننت</td></tr>' +
            '<tr><td><strong>L</strong> — جانشینی لیسکوف</td><td>پیش‌شرط‌ها را نشکن</td><td>کامپوننت سفارشی <code>Input</code> باید قراردادی را که مصرف‌کننده از یک input انتظار دارد حفظ کند (propها و رفتار فرم مرتبط)، وگرنه جایگزینی‌اش رفتار را می‌شکند</td></tr>' +
            '<tr><td><strong>I</strong> — جداسازی رابط</td><td>به propهای کم‌تر و هدفمند تکیه کن</td><td>به‌جای پاس دادن کل <code>user</code> به هر کامپوننت، هر کدام <code>name</code> یا <code>id</code> که لازم دارد بگیرد</td></tr>' +
            '<tr><td><strong>D</strong> — وارونگی وابستگی</td><td>به انتزاع وابسته باش نه جزئیات</td><td>هوک <code>useProducts()</code> که می‌تواند از REST یا GraphQL یا mock تغذیه شود</td></tr>' +
            '</tbody></table></div>' +
            '<pre data-lang="ts"><code>// O و D: نقشه‌ی نوع اعلان، بدون تغییر کامپوننت با هر نوع جدید\ntype Notifier = (message: string) =&gt; void;\nconst notifiers: Record&lt;NotificationType, Notifier&gt; = {\n  success: (m) =&gt; toast.success(m),\n  error: (m) =&gt; toast.error(m),\n  info: (m) =&gt; console.info(m),\n};\nconst notify = (type: NotificationType, message: string) =&gt; notifiers[type](message);</code></pre>' +
            '<p><strong>هشدار:</strong> SOLID برای برنامه‌نویسی شیءگرای سخت‌گیرانه‌ی بک‌اند متولد شد. در فرانت‌اند، «ساده نگه داشتن» همیشه مهم‌تر از رعایت کورکورانه‌ی اصول است. اگر کد کوچک است و با ۱۰ خط واضح کار می‌کند، برایش سه لایه کلاس و interface نساز.</p>'
        },
        {
          t: 'مرزهای عملی و اندازه‌گیری کیفیت',
          h: '<ul>' +
            '<li><strong>قواعد اندازه:</strong> تابع تا ~۳۰ خط، کامپوننت تا ~۱۵۰ خط، فایل تا ~۳۰۰ خط. این‌ها قانون سخت نیستند؛ علامت هستند که چیزی باید تقسیم شود.</li>' +
            '<li><strong>کامپوننت‌های نمایشی در برابر ظرف:</strong> کامپوننت نمایشی فقط props می‌گیرد و UI می‌سازد؛ کامپوننت ظرف داده و منطق را مدیریت می‌کند. نه با کورکورانه بودن دو فایل الزامی، بلکه وقتی کامپوننت بزرگ شد این جداسازی کمک می‌کند.</li>' +
            '<li><strong>کامنت‌های تصمیم (ADR):</strong> تصمیم‌های مهم معماری را در <code>docs/decisions/</code> ثبت کن: زمینه، گزینه‌ها، تصمیم و پیامدها. چند ماه بعد کسی می‌پرسد «چرا این کتابخانه؟».</li>' +
            '<li><strong>حذف کد مرده:</strong> کد استفاده‌نشده، feature flagهای قدیمی و کامنت‌های کد مرده را حذف کن؛ Git تاریخچه را نگه می‌دارد.</li>' +
            '<li><strong>پیچیدگی را با ابزار بسنج:</strong> ESLint قانون <code>complexity</code>، بازبینی کد و گفت‌وگو در تیم.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>بازآرایی بدون تغییر رفتار</b><p>قبل از refactor مطمئن شو تست داری یا رفتار را دستی ثبت کرده‌ای. تغییرات کوچک و مرحله‌ای انجام بده و بعد هر مرحله تست‌ها را اجرا کن؛ refactor و تغییر قابلیت را در یک PR قاطی نکن.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام مثال «اصل تک‌مسئولیتی» را نقض می‌کند؟',
        opts: ['یک هوک useDebounce که فقط تأخیر مقدار را مدیریت می‌کند', 'کامپوننتی که هم‌زمان داده را از API می‌گیرد، فرمت می‌کند، DOM را دستکاری می‌کند و رویدادهای تحلیلی می‌فرستد', 'یک تابع formatPrice که فقط عدد را به متن تبدیل می‌کند', 'یک ماژول API که فقط درخواست‌های محصولات را دارد'],
        a: 1,
        why: 'کامپوننتی که چند مسئله‌ی نامرتبط (واکشی، فرمت، DOM، آنالیتیکس) را با هم انجام می‌دهد، دلایل تغییر زیادی دارد و باید به لایه‌های جدا تقسیم شود.'
      }
    },
    {
      id: 'design-patterns',
      title: 'الگوهای طراحی پرکاربرد در فرانت‌اند',
      mins: '۹',
      lvl: 'senior',
      summary: 'Module، Factory، Observer، Strategy، Adapter، Facade و Command با مثال‌های واقعی React و جاوااسکریپت؛ و دانستن این‌که کِی از الگو استفاده نکنیم.',
      tags: ['design patterns', 'factory', 'observer', 'strategy', 'adapter', 'facade', 'architecture'],
      sections: [
        {
          t: 'الگو یعنی چه؟',
          h: '<p>الگوهای طراحی راه‌حل‌های شناخته‌شده برای مشکلات تکراری طراحی نرم‌افزارند. الگو دستور نیست؛ واژگان مشترک است تا تیم سریع‌تر درباره‌ی ساختار حرف بزند. در فرانت‌اند، چند الگو را بیشتر از بقیه می‌بینی:</p>' +
            '<div class="table-wrap"><table><thead><tr><th>الگو</th><th>حل چه مشکلی</th><th>مثال فرانت‌اند</th></tr></thead><tbody>' +
            '<tr><td>Module</td><td>کپسوله‌سازی و اسکوپ</td><td>هر فایل با import/export</td></tr>' +
            '<tr><td>Factory</td><td>ساخت شیء بدون درگیر شدن با جزئیات سازنده</td><td><code>createApiClient(config)</code>، <code>createStore()</code></td></tr>' +
            '<tr><td>Observer / Pub-Sub</td><td>اطلاع‌رسانی تغییر به چند مصرف‌کننده</td><td>event emitter، storeهای react به state، WebSocket</td></tr>' +
            '<tr><td>Strategy</td><td>الگوریتم قابل تعویض</td><td>روش‌های مختلف فرمت قیمت یا اعتبارسنجی</td></tr>' +
            '<tr><td>Adapter</td><td>سازگار کردن APIهای ناسازگار</td><td>تبدیل پاسخ سرور به مدل دامنه</td></tr>' +
            '<tr><td>Facade</td><td>ساده کردن یک زیرسیستم پیچیده</td><td>یک hook که چند سرویس را می‌پیچد</td></tr>' +
            '<tr><td>Command</td><td>بسته‌بندی عمل به‌عنوان شیء (undo/redo، صف)</td><td>تاریخچه‌ی Undo در ادیتور</td></tr>' +
            '<tr><td>Composite</td><td>درخت یکنواخت از عناصر</td><td>درخت کامپوننت‌های React، منوی چندسطحی</td></tr>' +
            '</tbody></table></div>'
        },
        {
          t: 'سه الگوی پرکاربرد با کد',
          h: '<h3>۱) Factory</h3>' +
            '<pre data-lang="ts"><code>type Storage = { get(key: string): string | null; set(key: string, value: string): void };\n\nfunction createStorage(type: "local" | "memory" = "local"): Storage {\n  if (type === "memory") {\n    const store = new Map&lt;string, string&gt;();\n    return { get: (k) =&gt; store.get(k) ?? null, set: (k, v) =&gt; void store.set(k, v) };\n  }\n  return {\n    get: (k) =&gt; localStorage.getItem(k),\n    set: (k, v) =&gt; localStorage.setItem(k, v),\n  };\n}\n// در تست‌ها نوع memory را می‌دهی؛ در اپ واقعی local</code></pre>' +
            '<h3>۲) Strategy</h3>' +
            '<pre data-lang="ts"><code>type Discount = (price: number) =&gt; number;\n\nconst strategies: Record&lt;string, Discount&gt; = {\n  none: (p) =&gt; p,\n  percent10: (p) =&gt; p * 0.9,\n  blackFriday: (p) =&gt; (p &gt; 500_000 ? p * 0.7 : p * 0.85),\n};\n\nfunction finalPrice(price: number, campaign: string) {\n  const apply = strategies[campaign] ?? strategies.none;\n  return apply(price);\n}</code></pre>' +
            '<p>به‌جای زنجیره‌ی if برای هر کمپین، یک نقشه‌ی استراتژی داری؛ اضافه کردن کمپین جدید فقط یک خط است و تست هر استراتژی ساده.</p>' +
            '<h3>۳) Adapter</h3>' +
            '<pre data-lang="ts"><code>// پاسخ خام سرور (snake_case، ساختار متفاوت)\ntype RawProduct = { product_id: string; title: string; price_toman: number; in_stock: 0 | 1 };\n\n// مدل دامنه‌ی اپ\ntype Product = { id: string; name: string; price: number; available: boolean };\n\nexport function adaptProduct(raw: RawProduct): Product {\n  return {\n    id: raw.product_id,\n    name: raw.title,\n    price: raw.price_toman,\n    available: raw.in_stock === 1,\n  };\n}</code></pre>' +
            '<p>اگر بک‌اند تغییر نام فیلدها را عوض کرد، فقط همین آداپتور عوض می‌شود نه ده‌ها کامپوننت.</p>'
        },
        {
          t: 'Observer در عمل و هشدارها',
          h: '<pre data-lang="ts"><code>// پیاده‌سازی ساده‌ی Event Bus — گاهی به‌جای وابستگی سنگین کافی است\nfunction createEmitter&lt;Events extends Record&lt;string, unknown&gt;&gt;() {\n  const listeners = new Map&lt;keyof Events, Set&lt;(payload: never) =&gt; void&gt;&gt;();\n  return {\n    on&lt;K extends keyof Events&gt;(event: K, fn: (payload: Events[K]) =&gt; void) {\n      if (!listeners.has(event)) listeners.set(event, new Set());\n      listeners.get(event)!.add(fn as (payload: never) =&gt; void);\n      return () =&gt; listeners.get(event)!.delete(fn as (payload: never) =&gt; void);\n    },\n    emit&lt;K extends keyof Events&gt;(event: K, payload: Events[K]) {\n      listeners.get(event)?.forEach((fn) =&gt; fn(payload as never));\n    },\n  };\n}\n\ntype AppEvents = { "cart:updated": { count: number }; "toast:show": string };\nconst bus = createEmitter&lt;AppEvents&gt;();</code></pre>' +
            '<p>در React، state خودش یک سیستم observer با بهینه‌سازی است؛ لازم نیست برای هر چیزی event bus بسازی. Event bus زمانی خوب است که سیستمی کاملاً جدا (مثلاً یک ویجت third-party یا لایه‌ی analytics) بخواهد بدون کوپلینگ مستقیم خبر بگیرد.</p>' +
            '<h3>کِی الگو را استفاده نکنیم؟</h3>' +
            '<ul>' +
            '<li>وقتی مسئله ساده است: سه خط if از یک کارخانه‌ی سه‌فایلی و سه کلاس خواناتر است.</li>' +
            '<li>وقتی فقط برای «قشنگ شدن» کد و نشان دادن دانش اضافه می‌شود؛ الگو باید درد واقعی را کم کند.</li>' +
            '<li>وقتی React یا کتابخانه خودش الگو را دارد: memoization، composition، context و reducer.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>در مصاحبه</b><p>به‌جای تعریف کتابی الگوها، یک مثال واقعی از پروژه‌ات بگو: «برای تبدیل پاسخ سرور به مدل داخلی از adapter استفاده کردیم تا تغییر بک‌اند فقط یک فایل را عوض کند». همین نشان می‌دهد تجربه‌ی واقعی داری.</p></div></div>'
        }
      ],
      quiz: {
        q: 'تبدیل پاسخ خام سرور (با نام‌گذاری و ساختار متفاوت) به مدل داخلی اپ کدام الگو است؟',
        opts: ['Observer', 'Adapter', 'Singleton', 'Composite'],
        a: 1,
        why: 'Adapter بین دو رابط ناسازگار واسطه می‌شود؛ با تغییر ساختار بک‌اند فقط آداپتور عوض می‌شود، نه کامپوننت‌ها.'
      }
    },
    {
      id: 'frontend-architecture',
      title: 'معماری فرانت‌اند و Design System',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'مرز ماژول‌ها، feature-based و Feature-Sliced، مونوریپو، Design System، بین‌المللی‌سازی و چندپلتفرمی؛ تصمیم‌های بزرگ سطح سینیور.',
      tags: ['architecture', 'monorepo', 'design system', 'i18n', 'fsd', 'scalability'],
      sections: [
        {
          t: 'معماری یعنی مرزهای روشن',
          h: '<p>اپ فرانت‌اند وقتی بزرگ می‌شود، مشکل اصلی «تمیزی کد» نیست؛ «وابستگی‌های درهم» است: تغییر در یک فیچر باعث می‌شود پنج جای دیگر بشکند. معماری یعنی تعیین مرزها و جهت وابستگی‌ها:</p>' +
            '<ul>' +
            '<li><strong>لایه‌بندی:</strong> app (راه‌اندازی) ← pages/routes ← widgets (بخش‌های صفحه) ← features (عملکردهای کاربر) ← entities (مدل‌های دامنه) ← shared (ابزارها و UI پایه). وابستگی فقط از بالا به پایین مجاز است.</li>' +
            '<li><strong>مرز فیچر:</strong> هر فیچر فقط از طریق <code>index.ts</code> خودش API عمومی دارد. اگر فیچر A از فایل داخلی فیچر B import کند، مرز نقض شده است. ابزارهایی مثل ESLint boundaries یا dependency-cruiser این را خودکار کنترل می‌کنند.</li>' +
            '<li><strong>Feature-Sliced Design (FSD):</strong> استانداردی رایج برای همین لایه‌بندی با قواعد دقیق؛ برای اپ‌های بزرگ و تیم‌های متعدد مفید است، برای اپ کوچک زیادی است.</li>' +
            '<li><strong>State کجا باشد:</strong> نزدیک‌ترین جای ممکن؛ URL برای ناوبری و فیلتر؛ سرور-کش برای داده‌ی سرور؛ store سراسری فقط برای آنچه واقعاً سراسری است.</li>' +
            '</ul>' +
            '<pre data-lang="text"><code>src/\n  app/        # providers، router، styles سراسری\n  pages/      # صفحه‌ها (ترکیب widgets و features)\n  widgets/    # header، sidebar، cart-drawer\n  features/   # add-to-cart، search-products، auth\n  entities/   # product، user (مدل، UI پایه، API)\n  shared/     # ui-kit، lib، hooks، config</code></pre>'
        },
        {
          t: 'مونوریپو، Design System و تم',
          h: '<h3>مونوریپو: کِی و چرا؟</h3>' +
            '<p>وقتی چند اپ (مثلاً فروشگاه، پنل ادمین، اپ موبایل) کد مشترک دارند، مونوریپو با ابزارهایی مثل pnpm workspaces + Turborepo یا Nx امکان می‌دهد:</p>' +
            '<ul>' +
            '<li>پکیج مشترک UI و توکن‌های طراحی در <code>packages/ui</code>.</li>' +
            '<li>پکیج مشترک منطق و تایپ‌ها (مدل‌های دامنه، کلاینت API).</li>' +
            '<li>یک‌جا بودن تغییرات: تغییر API و مصرف‌کننده‌ها در یک PR.</li>' +
            '<li>کش ساخت و اجرای موازی تسک‌ها با Turborepo.</li>' +
            '</ul>' +
            '<p><strong>هزینه‌ها:</strong> پیچیدگی CI، تنظیمات build و نسخه‌بندی. اگر فقط یک اپ داری، مونوریپو نساز.</p>' +
            '<h3>Design System</h3>' +
            '<p>Design System سه لایه دارد: <strong>توکن‌های طراحی</strong> (رنگ، فاصله، تایپوگرافی، شعاع، سایه)، <strong>کامپوننت‌های پایه</strong> (Button، Input، Dialog) و <strong>الگوها و مستندات</strong> (چطور استفاده شوند، چه زمانی نه).</p>' +
            '<ul>' +
            '<li>توکن‌ها را در یک منبع واحد (CSS variables یا JSON) نگه دار و در وب و موبایل و Figma همگام کن.</li>' +
            '<li>کامپوننت‌ها را با Storybook (یا ابزار مشابه) مستند کن: هر حالت (default، hover، disabled، loading، error، RTL، موبایل).</li>' +
            '<li>هر کامپوننت باید دسترس‌پذیری، حالت‌های loading/error، و سازگاری با تم و RTL را از پیش حل کرده باشد.</li>' +
            '<li>Design System محصولی زنده است: مالک مشخص، نسخه‌بندی و فرایند مشارکت داشته باشد.</li>' +
            '</ul>'
        },
        {
          t: 'i18n، RTL و چندپلتفرمی',
          h: '<ul>' +
            '<li><strong>متن‌ها را از کد جدا کن:</strong> از روز اول از کتابخانه‌ی i18n (i18next، react-intl یا next-intl) استفاده کن؛ متن سخت‌کدشده در کامپوننت‌ها، مهاجرت بعدی را پرهزینه می‌کند.</li>' +
            '<li><strong>تاریخ، عدد و واحد پول:</strong> با <code>Intl</code> فرمت کن؛ هرگز فرمت دستی نساز (<code>new Intl.DateTimeFormat(locale)</code>).</li>' +
            '<li><strong>RTL:</strong> از ویژگی‌های منطقی CSS (<code>margin-inline-start</code>، <code>inset-inline-start</code>) استفاده کن و جهت را روی <code>html dir</code> تنظیم کن. آیکون‌های جهت‌دار (فلش‌ها) را در RTL آینه کن.</li>' +
            '<li><strong>متن‌های بلندتر:</strong> در ترجمه‌ها متن آلمانی می‌تواند ۳۰٪ طولانی‌تر از انگلیسی باشد؛ دکمه‌ها و برچسب‌ها باید جا داشته باشند (نه ارتفاع ثابت و text-overflow بی‌دلیل).</li>' +
            '<li><strong>مناطق زمانی:</strong> تاریخ‌ها را در UTC ذخیره و بر اساس منطقه‌ی کاربر نمایش بده؛ از کتابخانه‌هایی مثل date-fns یا Luxon/Temporal استفاده کن.</li>' +
            '<li><strong>چندپلتفرمی:</strong> منطق و تایپ مشترک را در پکیج جدا نگه دار؛ UI را برای هر پلتفرم بنویس. React Native/Expo و PWA گزینه‌های رایج‌اند؛ با اپ وب اشتراک کد زیادش را با پکیج مشترک بده نه با کپی.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>سؤال معماری در مصاحبه</b><p>«ساختار پوشه‌های یک اپ بزرگ را چطور طراحی می‌کنی؟» جواب خوب: بر اساس فیچر، با لایه‌بندی و جهت وابستگی روشن، مرزهای صریح، جداسازی state سرور از UI، Design System مشترک و قواعد خودکار برای جلوگیری از نقض مرزها.</p></div></div>'
        }
      ],
      quiz: {
        q: 'در لایه‌بندی FSD یا feature-based، کدام وابستگی مجاز نیست؟',
        opts: ['pages به widgets وابسته شود', 'shared به features وابسته شود', 'features به entities و shared وابسته شود', 'widgets به features وابسته شود'],
        a: 1,
        why: 'لایه‌ی shared پایین‌ترین لایه است و نباید به لایه‌های بالاتر (features، widgets، pages، entities) وابسته باشد؛ وابستگی فقط از بالا به پایین مجاز است.'
      }
    },
    {
      id: 'web-performance',
      title: 'وب پرفورمنس و Core Web Vitals',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'LCP، INP و CLS؛ چه چیزی آن‌ها را خراب می‌کند و چطور با تصویر، فونت، جاوااسکریپت، streaming و کش سرعت را واقعاً بهتر کنیم.',
      tags: ['performance', 'core web vitals', 'lcp', 'inp', 'cls', 'lighthouse', 'optimization'],
      sections: [
        {
          t: 'سه معیار اصلی',
          h: '<p>Core Web Vitals سه معیار تجربه‌ی کاربری است که گوگل هم به آن‌ها نگاه می‌کند:</p>' +
            '<div class="table-wrap"><table><thead><tr><th>معیار</th><th>معنی</th><th>هدف خوب (صدک ۷۵ داده‌ی میدانی)</th><th>عوامل بد</th></tr></thead><tbody>' +
            '<tr><td><strong>LCP</strong> — Largest Contentful Paint</td><td>چقدر طول می‌کشد بزرگ‌ترین المان محتوا دیده شود</td><td>زیر ۲.۵ ثانیه</td><td>تصویر قهرمان سنگین، CSS/JS بلاک‌کننده، سرور کند (TTFB)</td></tr>' +
            '<tr><td><strong>INP</strong> — Interaction to Next Paint</td><td>پاسخ صفحه به کلیک/تایپ چقدر سریع است</td><td>زیر ۲۰۰ میلی‌ثانیه</td><td>کارهای سنگین جاوااسکریپت روی رشته‌ی اصلی</td></tr>' +
            '<tr><td><strong>CLS</strong> — Cumulative Layout Shift</td><td>چقدر عناصر هنگام لود جابه‌جا می‌شوند</td><td>زیر ۰٫۱</td><td>تصویر/تبلیغ بدون ابعاد، فونت بدون تنظیم اندازه</td></tr>' +
            '</tbody></table></div>' +
            '<p><strong>این آستانه‌ها برای صدک ۷۵ (p75) داده‌ی میدانی (field) هستند</strong>؛ یعنی دست‌کم ۷۵٪ بازدیدهای واقعی کاربران باید زیر آستانه باشند، نه این‌که میانگین یا یک اجرای منفرد خوب باشد. ارزیابی Core Web Vitals گوگل بر همین داده‌ی میدانی (CrUX) و به‌تفکیک موبایل و دسکتاپ انجام می‌شود.</p>' +
            '<p><strong>lab در برابر field:</strong> Lighthouse یک اجرای آزمایشگاهی (lab) با دستگاه و شبکه‌ی شبیه‌سازی‌شده است؛ برای پیدا کردن گلوگاه و مقایسه‌ی قبل/بعد عالی است، ولی عددش با تجربه‌ی واقعی کاربران یکی نیست و نباید جای p75 میدانی را بگیرد. داده‌ی میدانی را از کاربران واقعی جمع کن (RUM با <code>web-vitals</code> یا CrUX). توجه: INP به تعامل واقعی نیاز دارد و Lighthouse آن را مستقیم اندازه نمی‌گیرد؛ در lab معمولاً Total Blocking Time (TBT) شاخص نزدیک و جانشین آن است.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قانون ۸۰/۲۰</b><p>در بیشتر سایت‌ها چند کار درشت، ۸۰٪ نتیجه را می‌دهند: تصاویر بهینه + تصویر قهرمان سریع، حذف JS غیرضروری از بسته‌ی اولیه، کاهش کارهای رشته‌ی اصلی. قبل از ریزه‌کاری، این‌ها را درست کن.</p></div></div>'
        },
        {
          t: 'بهینه‌سازی LCP و بارگذاری',
          h: '<ul>' +
            '<li><strong>تصویر قهرمان:</strong> فرمت AVIF/WebP، ابعاد درست، <code>srcset</code>، <code>fetchpriority="high"</code>، <code>preload</code> و بدون lazy.</li>' +
            '<li><strong>فونت:</strong> فرمت woff2، فقط وزن‌های لازم، <code>font-display: swap</code> و preload فونت اصلی (برای فونت، <code>crossorigin</code> روی تگ preload لازم است، حتی اگر فونت هم‌دامنه باشد؛ وگرنه مرورگر فونت را دوبار دانلود می‌کند). یا از فونت سیستم استفاده کن.</li>' +
            '<li><strong>CSS بحرانی:</strong> استایل‌های بالای صفحه را inline کن یا حجم CSS را کم کن تا رندر اول زودتر شروع شود.</li>' +
            '<li><strong>سرور:</strong> TTFB خوب (CDN، کش، SSR هوشمند). TTFB بالا معمولاً LCP را هم عقب می‌اندازد، چون رندر تا رسیدن HTML شروع نمی‌شود.</li>' +
            '<li><strong>پاسخ‌های HTML با Streaming:</strong> در React 18+ و Next.js با <code>Suspense</code> بخش‌های آماده را زودتر بفرست و بخش‌های کند را بعداً (HTML Streaming).</li>' +
            '<li><strong>Third-partyها:</strong> اسکریپت‌های تحلیلی و چت را با <code>defer</code>/<code>async</code> یا بعد از تعامل کاربر بارگذاری کن.</li>' +
            '</ul>' +
            '<pre data-lang="html"><code>&lt;!-- preload تصویر قهرمان: imagesrcset/imagesizes دقیقاً همتای srcset/sizes خود تصویر --&gt;\n&lt;link rel="preload" as="image" fetchpriority="high"\n      imagesrcset="/hero-800.avif 800w, /hero-1200.avif 1200w"\n      imagesizes="(max-width: 800px) 100vw, 1200px"&gt;\n&lt;link rel="preconnect" href="https://fonts.gstatic.com" crossorigin&gt;\n&lt;img src="/hero-800.avif" srcset="/hero-800.avif 800w, /hero-1200.avif 1200w"\n     sizes="(max-width: 800px) 100vw, 1200px"\n     alt="..." width="1200" height="630" fetchpriority="high"&gt;</code></pre>' +
            '<p>اگر تصویر <code>srcset</code> و <code>sizes</code> دارد، preload آن هم باید <code>imagesrcset</code> و <code>imagesizes</code> متناسب داشته باشد تا مرورگر همان فایلی را زود دانلود کند که بعداً برای <code>img</code> انتخاب می‌کند. یک <code>href</code> ثابت کنار <code>srcset</code> می‌تواند فایل دیگری را preload کند و به دانلود اضافی و بی‌استفاده منجر شود.</p>'
        },
        {
          t: 'INP، CLS و ابزارها',
          h: '<h3>INP: صفحه باید جواب بدهد</h3>' +
            '<ul>' +
            '<li>کارهای سنگین را تکه‌تکه کن (chunking) و بین فریم‌ها فرصت بده (مثلاً <code>scheduler.yield()</code> اگر در مرورگر هدف در دسترس است، وگرنه با fallback مثل setTimeout).</li>' +
            '<li>محاسبات سنگین را به Web Worker منتقل کن.</li>' +
            '<li>لیست‌های بزرگ را virtualization کن؛ DOM را کوچک نگه دار.</li>' +
            '<li>updateهای غیرفوری (فیلتر لیست بزرگ) را با <code>useDeferredValue</code> / <code>useTransition</code> عقب بینداز.</li>' +
            '<li>رویدادهای پرتکرار را با debounce/throttle کنترل کن و listenerهای passive برای scroll.</li>' +
            '</ul>' +
            '<h3>CLS: پرش نکن</h3>' +
            '<ul>' +
            '<li>برای همه‌ی تصاویر، ویدیوها و iframeها <code>width</code> و <code>height</code> یا <code>aspect-ratio</code> بگذار.</li>' +
            '<li>برای بنرها، اعلان‌ها و اسکلتون‌ها فضای از پیش مشخص رزرو کن تا محتوای اصلی جابه‌جا نشود.</li>' +
            '<li>فونت‌ها را با <code>size-adjust</code> یا metric همخوان تنظیم کن تا هنگام تعویض فونت، متن نپرد.</li>' +
            '<li>برای انیمیشن، به‌جای تغییر <code>height</code> و <code>top</code> (که layout و جابه‌جایی عناصر اطراف را درگیر می‌کند) تا جای ممکن از <code>transform</code> و <code>opacity</code> استفاده کن.</li>' +
            '</ul>' +
            '<h3>ابزارها و سنجش</h3>' +
            '<pre data-lang="ts"><code>import { onCLS, onINP, onLCP } from "web-vitals";\n\nfunction report(metric: { name: string; value: number; rating: string }) {\n  // به سرویس analytics یا endpoint خودت بفرست\n  navigator.sendBeacon("/api/vitals", JSON.stringify(metric));\n}\nonLCP(report); onINP(report); onCLS(report);</code></pre>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>چرخه‌ی بهبود</b><p>اندازه‌گیری با داده‌ی واقعی (RUM) ← پیدا کردن بدترین صفحه ← ضبط Performance برای دیدن گلوگاه ← اصلاح ← اندازه‌گیری دوباره. بعد از هر تغییر، عدد قبل و بعد را ثبت کن.</p></div></div>'
        }
      ],
      demo: 'debounce-throttle',
      demoNote: 'در کادر تایپ کن یا تایپ خودکار را بزن و تفاوت debounce و throttle را ببین.',
      quiz: {
        q: 'برای جلوگیری از پرش چیدمان (CLS) هنگام اضافه شدن تصویر، چه می‌کنی؟',
        opts: ['تصویر را با loading="lazy" می‌گذارم', 'برای تصویر width و height (یا aspect-ratio) مشخص می‌کنم', 'تصویر را با display:none پنهان می‌کنم', 'فونت را عوض می‌کنم'],
        a: 1,
        why: 'وقتی مرورگر ابعاد تصویر را از قبل بداند، جای آن را رزرو می‌کند و محتوای اطراف هنگام لود شدن تصویر جابه‌جا نمی‌شود.'
      }
    },
    {
      id: 'refactoring-legacy',
      title: 'کار با کد قدیمی و بازآرایی',
      mins: '۹',
      lvl: 'senior',
      summary: 'چطور در کد legacy بدون شکستن آن تغییر بدهیم؟ استراتژی گام‌به‌گام، تست‌های شخصیت‌پرداز، کشتن تدریجی کد قدیمی و مهاجرت تکنولوژی.',
      tags: ['legacy', 'refactoring', 'migration', 'strangler fig', 'feature flags', 'technical debt'],
      sections: [
        {
          t: 'قبل از دست زدن: نقشه‌برداری',
          h: '<p>کد قدیمی (Legacy) یعنی کدی که کسی از آن می‌ترسد تغییرش بدهد. شروع کار با آن شبیه جراحی است: اول تصویربرداری کن، بعد برش بزن.</p>' +
            '<ol>' +
            '<li><strong>رفتار فعلی را ثبت کن:</strong> قبل از هر تغییری مسیرهای مهم را دستی تست کن یا تست شخصیت (Characterization Test) بنویس که رفتار فعلی را (حتی اگر «زشت» است) ثبت کند.</li>' +
            '<li><strong>وابستگی‌ها را ببین:</strong> از کجا import می‌شود؟ چه کسی مصرف‌کننده است؟ ابزارهایی مثل dependency-cruiser یا جستجوی global برای شناسایی.</li>' +
            '<li><strong>نقاط پرخطر را مشخص کن:</strong> پرداخت، احراز هویت و داده‌ی کاربر حساس‌ترند؛ آنجا محافظه‌کارتر باش.</li>' +
            '<li><strong>داستان کاربر را بفهم:</strong> چرا این کد این‌طور نوشته شده؟ گاهی «کد بد» جواب یک محدودیت واقعی مرورگر قدیمی یا تصمیم کسب‌وکار است.</li>' +
            '</ol>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>بازنویسی از صفر</b><p>«بیا همه‌چیز را از نو بنویسیم» معمولاً شکست می‌خورد: قابلیت‌های پنهان قدیمی جا می‌افتند و تا مدت‌ها دو محصول موازی داری. راه بهتر: تغییر تدریجی و دائمی (Incremental Refactoring).</p></div></div>'
        },
        {
          t: 'الگوی درخت انجیر (Strangler Fig)',
          h: '<p>به‌جای جایگزینی یک‌باره‌ی کل سیستم، بخش‌های جدید را کنار قدیمی بساز و ترافیک را کم‌کم منتقل کن؛ مثل درختی که دور تنه‌ی درخت قدیمی می‌پیچد و در نهایت آن را جایگزین می‌کند.</p>' +
            '<pre data-lang="ts"><code>// ۱) پشت یک interface مشترک، نسخه‌ی جدید را بساز\ninterface SearchService {\n  search(query: string): Promise&lt;Product[]&gt;;\n}\n\n// ۲) پیاده‌سازی جدید کنار قدیمی\nconst legacySearch: SearchService = { search: (q) =&gt; oldSearchClient.find(q) };\nconst newSearch: SearchService = { search: (q) =&gt; searchApi.search({ q }) };\n\n// ۳) با feature flag ترافیک را کم‌کم منتقل کن\nconst service = flags.newSearch ? newSearch : legacySearch;\n\n// ۴) بعد از اطمینان، کد قدیمی را حذف کن</code></pre>' +
            '<ul>' +
            '<li><strong>Feature Flag:</strong> امکان فعال/غیرفعال کردن تدریجی، تست A/B و برگشت سریع (rollback) بدون deploy. پرچم‌ها را بعد از پایان کار حتماً پاک کن.</li>' +
            '<li><strong>کامپوننت‌های جدید در کنار قدیمی:</strong> می‌توانی یک صفحه‌ی جدید React را داخل قالب قدیمی سوار کنی یا برعکس، تا مهاجرت تدریجی باشد.</li>' +
            '<li><strong>هر PR یک قدم کوچک:</strong> تغییر را همیشه قابل انتشار و قابل برگشت نگه دار.</li>' +
            '</ul>'
        },
        {
          t: 'بازآرایی‌های کوچک امن و بدهی فنی',
          h: '<p>بعضی بهبودها بدون هیچ ریسکی ممکن‌اند و معمولاً اول از همه انجام می‌شوند:</p>' +
            '<ul>' +
            '<li><strong>تغییر نام‌ها</strong> برای وضوح (با کمک IDE و جستجوی سراسری).</li>' +
            '<li><strong>استخراج تابع/کامپوننت</strong> از یک بلوک بزرگ بدون تغییر رفتار.</li>' +
            '<li><strong>حذف کد مرده</strong> و کامنت‌های قدیمی.</li>' +
            '<li><strong>افزودن تست</strong> به قطعه‌ای که می‌خواهی تغییرش بدهی: «تست بنویس، بازآرایی کن، تست سبز بماند».</li>' +
            '<li><strong>جایگزینی وابستگی قدیمی</strong> با یک ماژول بومی یا کتابخانه‌ی کم‌حجم‌تر.</li>' +
            '</ul>' +
            '<h3>مدیریت بدهی فنی (Technical Debt)</h3>' +
            '<p>بدهی فنی همیشه چیز بدی نیست؛ گاهی برای رسیدن به بازار آن را می‌پذیری. مهم این است که <strong>آگاهانه</strong> باشد و ثبت شود:</p>' +
            '<ul>' +
            '<li>در کد با کامنت <code>TODO</code> + لینک به تسک ثبت کن.</li>' +
            '<li>در بک‌لاگ با میزان ریسک و هزینه‌ی تقریبی نگه دار.</li>' +
            '<li>هر هفته/اسپرینت درصدی مشخص (مثلاً ۱۰–۲۰٪) برای بدهی و بازآرایی کنار قابلیت‌های جدید کنار بگذار.</li>' +
            '<li>هنگام کار روی یک بخش، «چمن‌زنی» کن: کمی بهترش کن و بعد برو (Boy Scout Rule). ولی بازآرایی نامرتبط با تسک را در PR قاطی نکن.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>در مصاحبه‌ی سینیور</b><p>سؤال «با کد legacy چه می‌کنی؟» دنبال جوابی است که نشان دهد صبور و سیستماتیک هستی: ثبت رفتار فعلی، تغییر تدریجی، تست، فلگ، اولویت بر اساس ریسک و ارزش کسب‌وکار.</p></div></div>'
        }
      ],
      quiz: {
        q: 'الگوی Strangler Fig در مهاجرت کد قدیمی یعنی چه؟',
        opts: ['بازنویسی کامل سیستم در یک برنچ و جایگزینی یک‌باره', 'ساخت تدریجی بخش‌های جدید کنار قدیمی و انتقال کم‌کم ترافیک با امکان برگشت', 'حذف کد قدیمی بدون تست', 'کپی کردن کد قدیمی در چند فایل'],
        a: 1,
        why: 'این الگو ریسک را پخش می‌کند: سیستم قدیمی تا اطمینان کامل کار می‌کند، بخش‌های جدید جهش‌وار جایگزین می‌شوند و همیشه راه برگشت وجود دارد.'
      }
    },
{
      id: 'micro-frontends',
      title: 'میکروفرانت‌اند، BFF و مرز تیم‌ها',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'وقتی یک اپ بزرگ با چند تیم می‌چرخد: راه‌های تقسیم فرانت‌اند، الگوی Backend for Frontend، هزینه‌ها و جایگزین‌های ساده‌تر.',
      tags: ['micro frontends', 'module federation', 'bff', 'monorepo', 'team boundaries', 'architecture'],
      sections: [
        {
          t: 'مشکل: یک اپ، چند تیم',
          h: '<p>وقتی ده‌ها نفر روی یک فرانت‌اند کار می‌کنند، یک مخزن و یک خط انتشار باعث می‌شود تیم‌ها در صف هم بایستند. میکروفرانت‌اند ایده‌ی تقسیم UI به بخش‌های مستقل است که هر تیم مالک یکی از آن‌هاست و جداگانه توسعه و منتشر می‌شود.</p>' +
            '<p>راه‌های رایج پیاده‌سازی:</p>' +
            '<ul>' +
            '<li><strong>ترکیب در زمان بیلد:</strong> بسته‌های npm مشترک (طراحی ناوبری سراسری در اپ اصلی، هر صفحه یک پکیج). ساده‌ترین و پایدارترین گزینه.</li>' +
            '<li><strong>ترکیب در زمان اجرا (Module Federation):</strong> اپ میزبان، کد اپ‌های راه دور را از URLهای دیگر در زمان اجرا بارگذاری می‌کند؛ هر تیم مستقل deploy می‌کند.</li>' +
            '<li><strong>ترکیب با iframe:</strong> ایزوله‌سازی کامل و ساده برای ویجت‌های شخص ثالث یا تیم‌های بسیار مستقل؛ در عوض ارتباط و یکپارچگی استایل و ارتفاع سخت‌تر است.</li>' +
            '<li><strong>ترکیب در لبه (Edge-side includes):</strong> سرور تکه‌های HTML هر تیم را کنار هم می‌گذارد؛ برای محتوای عمدتاً استاتیک مناسب است.</li>' +
            '</ul>'
        },
        {
          t: 'BFF: یک بک‌اند برای هر فرانت',
          h: '<p>در معماری Backend for Frontend، هر تجربه‌ی کاربری (وب، موبایل، پنل ادمین) یک لایه‌ی نازک روی APIهای داخلی دارد که داده را برای همان صفحه جمع، فیلتر و شکل‌دهی می‌کند.</p>' +
            '<pre data-lang="js"><code>// BFF روی سرور (مثلاً Route Handler یا یک سرویس Node)\nexport async function GET(req) {\n  const userId = await auth(req);\n  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });\n\n  const [user, latestOrders, userCart] = await Promise.all([\n    userService.get(userId),\n    orderService.latest(userId, 5),\n    cartService.get(userId)\n  ]);\n\n  return Response.json({ user: toPublicUser(user), orders: latestOrders, cartCount: userCart.items.length });\n}</code></pre>' +
            '<ul>' +
            '<li><strong>مزیت:</strong> کلاینت به‌جای ۵ درخواست و چسباندن داده، یک درخواست می‌زند؛ توکن‌ها و سکرت‌ها در سرور می‌مانند؛ هر فرانت می‌تواند شکل داده‌ی خودش را داشته باشد.</li>' +
            '<li><strong>مرز امنیتی:</strong> BFF جای احراز هویت و مجوزدهی است، نه فقط جمع‌کننده‌ی داده؛ خروجی را همیشه برای همان کاربر فیلتر کن.</li>' +
            '<li><strong>هشدار:</strong> BFF می‌تواند به یک لایه‌ی منطق تجاری سنگین و تکراری تبدیل شود. آن را نازک نگه دار و منطق اصلی را در سرویس‌های دامنه بگذار.</li>' +
            '</ul>'
        },
        {
          t: 'هزینه‌ها، راه‌های جایگزین و تصمیم درست',
          h: '<p>میکروفرانت‌اند رایگان نیست. هزینه‌های واقعی:</p>' +
            '<ul>' +
            '<li>نسخه‌های تکراری React یا کتابخانه‌ها و افزایش حجم باندل کاربر.</li>' +
            '<li>یکپارچگی طراحی و استایل: تیم‌ها باید از یک Design System مشترک و توکن‌ها استفاده کنند.</li>' +
            '<li>اشتراک وضعیت (احراز هویت، تم، اعلان‌ها) و رویدادها بین بخش‌ها.</li>' +
            '<li>تست یکپارچگی، دیباگ توزیع‌شده و پیچیدگی CI/CD.</li>' +
            '</ul>' +
            '<p><strong>اول گزینه‌های ساده‌تر را بررسی کن:</strong> مونوریپو با بسته‌های مشترک (مثلاً pnpm workspace + Turborepo) مرزهای کد را می‌دهد بدون هزینه‌ی چند اپ جدا؛ تقسیم بر اساس مسیر در همان اپ با تیم‌های مالک Feature؛ یا ماژول‌های اجرایی که در زمان بیلد یکی می‌شوند.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قاعده‌ی تصمیم</b><p>میکروفرانت‌اند وقتی توجیه دارد که تیم‌ها واقعاً مستقل deploy می‌کنند، چرخه‌ی انتشارشان متفاوت است و مرز دامنه‌ای روشنی دارند. اگر فقط «کد بزرگ شده است»، مونوریپوی منظم و لایه‌بندی معماری جواب ساده‌تر و کم‌هزینه‌تری است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'وظیفه‌ی اصلی الگوی BFF چیست؟',
        opts: ['ذخیره‌ی کش تصاویر', 'جمع و شکل‌دهی داده برای یک فرانت مشخص، همراه با احراز هویت و فیلتر خروجی', 'جایگزین کردن دیتابیس', 'حذف نیاز به تست'],
        a: 1,
        why: 'BFF یک لایه‌ی نازک سمت سرور برای هر تجربه‌ی کاربری است که درخواست‌های متعدد را یکی می‌کند و امنیت و شکل داده را برای همان کلاینت مدیریت می‌کند.'
      }
    },
    {
      id: 'feature-flags-experiments',
      title: 'فیچرفلگ، A/B تست و انتشار تدریجی',
      mins: '۹',
      lvl: 'senior',
      summary: 'قابلیت جدید را بدون ریسک منتشر کن: انواع فیچرفلگ، ارزیابی سمت سرور، آزمایش A/B با معناداری آماری و پاک‌سازی پرچم‌های قدیمی.',
      tags: ['feature flags', 'a/b testing', 'rollout', 'experimentation', 'launchdarkly', 'growth'],
      sections: [
        {
          t: 'انواع فیچرفلگ',
          h: '<p>فیچرفلگ یک کلید تصمیم در زمان اجراست: «آیا این کاربر این قابلیت را ببیند؟» و چهار نوع دارد:</p>' +
            '<ul>' +
            '<li><strong>Release Flag:</strong> کد جدید را پشت پرچم منتشر می‌کنی و با روشن کردن تدریجی (۱٪، ۱۰٪، ۵۰٪، ۱۰۰٪) ریسک را کم می‌کنی.</li>' +
            '<li><strong>Experiment Flag:</strong> گروه A و B برای سنجش اثر یک تغییر روی متریک‌ها.</li>' +
            '<li><strong>Ops Flag:</strong> کلید اضطراری برای خاموش کردن یک بخش هنگام حادثه یا فشار ترافیک.</li>' +
            '<li><strong>Permission Flag:</strong> نمایش قابلیت به بخشی از کاربران (طرح ویژه، کشور، کارمند داخلی).</li>' +
            '</ul>' +
            '<p>پرچم‌ها باید کوتاه‌عمر باشند: قاعده‌ی خوب این است که Release Flag حداکثر تا یکی دو اسپرینت بعد حذف شود؛ وگرنه ماتریس بی‌پایانی از حالت‌ها می‌سازی که کسی جرئت تغییرش را ندارد.</p>'
        },
        {
          t: 'ارزیابی: سمت کلاینت یا سرور؟',
          h: '<p>کیفیت تصمیم به محل ارزیابی بستگی دارد. برای Release Flagها یک سرویس متمرکز یا فایل پیکربندی کافی است؛ برای Experimentها تصمیم باید سمت سرور یا لبه گرفته شود تا کاربر با رفرش از گروهش خارج نشود و UI پرش نداشته باشد.</p>' +
            '<pre data-lang="js"><code>// بخشی از سرویس ارزیابی (سطح سادگی بالا)\nfunction variantFor(userId, experimentKey, salt, assignmentVersion = 1) {\n  // هش پایدار روی کلید آزمایش + نسخه‌ی تخصیص + salt + کاربر:\n  // همان کاربر در همین آزمایش همیشه همان گروه را می‌بیند،\n  // ولی در آزمایش دیگر مستقل تخصیص می‌گیرد.\n  // بالا بردن assignmentVersion یعنی تخصیص عمداً از نو چیده می‌شود.\n  const key = `${experimentKey}:v${assignmentVersion}:${salt}:${userId}`;\n  const bucket = (stableHash(key) &gt;&gt;&gt; 0) % 100;\n  return bucket &lt; 50 ? "A" : "B";\n}\n\nconst flags = await getFlags(user); // سمت سرور، یک بار\nif (flags.newCheckout) renderNewCheckout();</code></pre>' +
            '<ul>' +
            '<li><strong>پایداری:</strong> تخصیص گروه باید برای یک کاربر ثابت باشد؛ از <code>Math.random()</code> استفاده نکن.</li>' +
            '<li><strong>عدم پرش:</strong> پرچم را در HTML اولیه یا پاسخ API سرور بفرست تا کاربر ابتدا نسخه‌ی A و بعد B را نبیند.</li>' +
            '<li><strong>مقاوم در برابر خطا:</strong> اگر سرویس پرچم در دسترس نبود، مقدار پیش‌فرض امن (معمولاً خاموش) برگردان.</li>' +
            '<li><strong>ثبت تخصیص و رویداد:</strong> به‌محض این‌که کاربر واقعاً در معرض آزمایش قرار گرفت، یک رویداد assignment/exposure ثبت کن (کلید آزمایش، گروه، <code>assignmentVersion</code>، شناسه‌ی مستعار کاربر و زمان) و نمایش، کلیک، خرید و متریک‌ها را به همان تخصیص وصل کن؛ تحلیل باید بر اساس گروهی باشد که کاربر واقعاً دیده است، نه بازمحاسبه‌ی بعدی هش. بدون این ثبت، آزمایش فقط حدس است.</li>' +
            '</ul>'
        },
        {
          t: 'آزمایش، سنجش و نتیجه‌گیری',
          h: '<ul>' +
            '<li><strong>فرضیه و متریک:</strong> قبل از شروع بنویس «تغییر X باعث افزایش نرخ تبدیل (متریک اصلی) می‌شود» و یک متریک محافظ (مثل نرخ خطا یا زمان پاسخ) تعیین کن.</li>' +
            '<li><strong>حجم نمونه و زمان:</strong> با ماشین‌حساب نمونه‌ی آماری از قبل ببین چقدر کاربر لازم است و چقدر طول می‌کشد؛ زودتر از موعد نگاه کردن و توقف به‌محض تفاوت، نتیجه‌ی کاذب می‌دهد.</li>' +
            '<li><strong>معناداری آماری:</strong> <code>p-value</code> کم به‌تنهایی کافی نیست؛ فاصله‌ی اطمینان و اندازه‌ی اثر را هم گزارش کن.</li>' +
            '<li><strong>تعامل‌ها:</strong> آزمایش‌های همزمان روی حوزه‌ی مشترک همدیگر را آلوده می‌کنند؛ لایه‌بندی و مستندسازی مهم است.</li>' +
            '<li><strong>پایان:</strong> برنده را ۱۰۰٪ کن، پرچم و کد بازنده را حذف کن و یادگیری را مستند کن.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>هزینه‌ی پنهان</b><p>هر فیچرفلگ ترکیبی از کد و پیکربندی و رفتار کاربر است. پرچم‌های فراموش‌شده، باگ‌های فصلی (کدی که فقط در تعطیلات روشن است) و ناپایداری تست‌ها می‌سازند. برای پرچم‌ها مالک و تاریخ انقضا تعیین کن.</p></div></div>'
        }
      ],
      quiz: {
        q: 'چرا گروه آزمایش (A/B) باید با هش پایدار از شناسه‌ی کاربر تعیین شود و نه Math.random()؟',
        opts: ['چون Math.random کند است', 'تا یک کاربر با رفرش یا ورود مجدد از گروهش خارج نشود و نتیجه‌ی آزمایش آلوده نشود', 'چون هش رمزنگاری قوی‌تری است', 'برای اینکه سرور بتواند از آن به‌عنوان توکن استفاده کند'],
        a: 1,
        why: 'تخصیص باید برای هر کاربر ثابت بماند؛ در غیر این صورت کاربر بین نسخه‌ها جابه‌جا می‌شود و هم تجربه‌اش خراب می‌شود و هم داده‌ی آزمایش بی‌اعتبار می‌شود.'
      }
    }
  ]
});
