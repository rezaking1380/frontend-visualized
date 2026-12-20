/* بانک سؤال‌های مصاحبه — دسته‌های ۰۳ و ۰۴: CSS و جاوااسکریپت پایه */
(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'css',
  icon: '🎨',
  title: 'CSS، چیدمان و ریسپانسیو',
  mod: 'فصل ۰۳',
  desc: 'مدل جعبه، specificity، Flex و Grid، ریسپانسیو، انیمیشن، CSS مدرن و معماری استایل.',
  items: [
    {
      id: 'css-25',
      q: 'مدل جعبه (Box Model) چیست و box-sizing چه تأثیری دارد؟',
      lvl: 'junior',
      tags: ['box model', 'css'],
      a: '<p>هر عنصر یک جعبه است شامل <strong>content</strong>، <strong>padding</strong>، <strong>border</strong> و <strong>margin</strong>. در مقدار پیش‌فرض <code>box-sizing: content-box</code>، عرضی که برای <code>width</code> می‌نویسی فقط محتوای درونی است و padding و border به آن اضافه می‌شوند؛ پس جعبه پهن‌تر از انتظار می‌شود.</p><p>با <code>box-sizing: border-box</code>، عرض شامل padding و border است. تقریباً همه‌ی پروژه‌ها این را سراسری می‌گذارند:</p><pre data-lang="css"><code>*, *::before, *::after { box-sizing: border-box; }</code></pre><p>حاشیه‌ها (margin) در جمع عرض جعبه نیستند و در چیدمان Flex/Grid فضای بیرونی محسوب می‌شوند.</p>'
    },
    {
      id: 'css-26',
      q: 'Specificity و ترتیب آبشار (Cascade) چطور کار می‌کند؟ اگر دو قانون با هم تعارض داشتند کدام برنده است؟',
      lvl: 'junior',
      tags: ['specificity', 'cascade', 'css'],
      a: '<p>ترتیب تصمیم‌گیری Cascade این است: <strong>origin و importance</strong> (استایل مرورگر، کاربر و نویسنده؛ و این‌که قانون !important است یا نه) ← <strong>لایه‌ها (@layer)</strong> ← <strong>specificity</strong> ← <strong>ترتیب ظهور در سورس</strong>. style اینلاین معمولی از هر انتخابگری قوی‌تر است ولی از !important نویسنده ضعیف‌تر؛ اینلاینِ !important بالاترین اولویت نویسنده را دارد. استایل بدون لایه هم از استایل لایه‌دار معمولی قوی‌تر است و در !important ترتیب لایه‌ها برعکس می‌شود.</p><ul><li>specificity بر اساس (ID، class/attribute/pseudo-class، element/pseudo-element) شمرده می‌شود؛ مثلاً <code>#nav .item a</code> قوی‌تر از <code>.nav a</code> است. <code>:where()</code> specificity صفر دارد و <code>:is()</code> بیشترین specificity ورودی‌ها را می‌گیرد.</li><li><code>!important</code> قانون‌های معمولی را کنار می‌زند، ولی مطلق نیست: important دیگری با origin یا specificity بالاتر و اینلاینِ !important می‌توانند برنده شوند. باید آخرین چاره باشد؛ معمولاً نشانه‌ی معماری بد استایل است.</li><li>ارث‌بری (inheritance) فقط برای بخشی از ویژگی‌ها (مثل color و font) است و از خود عنصر مقدار مستقیم نمی‌گیرد؛ مقدارهای <code>inherit</code>، <code>initial</code>، <code>unset</code> و <code>revert</code> را بشناس.</li><li>برای جلوگیری از جنگ specificity: انتخابگرهای کم‌عمق، نام‌گذاری منظم (BEM یا CSS Modules) و استفاده از لایه‌ها.</li></ul>',
      tip: 'در DevTools روی استایل خط‌خورده کلیک کن تا ببینی چه قانونی برنده شده؛ این جواب عملی خیلی امتیاز دارد.'
    },
    {
      id: 'css-27',
      q: 'Flexbox در برابر Grid؛ کدام را کِی انتخاب می‌کنی و چطور یک عنصر را وسط‌چین می‌کنی؟',
      lvl: 'junior',
      tags: ['flexbox', 'grid', 'layout'],
      a: '<ul><li><strong>Flexbox</strong> برای چیدمان یک‌بعدی (یک ردیف یا یک ستون) و پخش فضا بین آیتم‌ها: نوار ناوبری، دکمه‌ها، ردیف کارت‌ها با wrap.</li><li><strong>Grid</strong> برای چیدمان دوبعدی (سطر و ستون با هم): صفحه‌ی اصلی داشبورد، گالری، قالب صفحه با areas.</li><li>در عمل با هم ترکیب می‌شوند: Grid برای ساختار صفحه، Flex برای محتوای داخل هر ناحیه.</li></ul><p>وسط‌چین کردن (فقط مثال کوتاه؛ مرجع کامل وسط‌چین و تله‌های چیدمان سؤال css-40 و layout صفحه‌ی کامل css-37 است):</p><pre data-lang="css"><code>/* با Flex */\n.box { display: flex; align-items: center; justify-content: center; }\n\n/* با Grid */\n.box { display: grid; place-items: center; }\n\n/* برای متن، اگر ارتفاع مشخص نیست */\n.text { text-align: center; line-height: ... }</code></pre><p>نکات Flex که باید بدانی: <code>flex: 1</code> یعنی <code>flex-grow: 1; flex-shrink: 1; flex-basis: 0%</code>؛ <code>min-width: 0</code> روی آیتم لازم است تا متن با ellipsis جمع شود؛ <code>gap</code> فاصله‌ی تمیز می‌دهد؛ <code>flex-wrap</code> اجازه‌ی شکستن خط را می‌دهد.</p>'
    },
    {
      id: 'css-28',
      q: 'Grid را با یک مثال واقعی توضیح بده: template areas، repeat/minmax و auto-fit در برابر auto-fill.',
      lvl: 'mid',
      tags: ['grid', 'layout', 'responsive'],
      a: '<pre data-lang="css"><code>.page {\n  display: grid;\n  grid-template-columns: 240px minmax(0, 1fr);\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    "header header"\n    "sidebar main"\n    "footer footer";\n  min-height: 100dvh;\n}\n.page &gt; header { grid-area: header; }\n\n/* گرید واکنش‌گرای کارت‌ها بدون مدیا کوئری */\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}</code></pre><ul><li><code>auto-fit</code> ستون‌های خالی را جمع می‌کند و آیتم‌ها را می‌کشد؛ <code>auto-fill</code> ستون‌های خالی را نگه می‌دارد. وقتی می‌خواهی کارت‌ها عرض ستون را پر کنند <code>auto-fit</code> بهتر است.</li><li><code>minmax(0, 1fr)</code> برای ستون اصلی مهم است تا محتوای بزرگ (جدول یا کد) باعث سرریز نشود؛ <code>1fr</code> معادل <code>minmax(auto, 1fr)</code> است و حداقل را از محتوا می‌گیرد.</li><li><code>place-items</code>، <code>place-content</code> و <code>justify-self</code> برای تراز کردن؛ خطوط نام‌دار (named lines) برای کنترل دقیق.</li><li>Grid subgrid برای هم‌ترازی کارت‌های تودرتو با گرید والد.</li></ul>'
    },
    {
      id: 'css-29',
      q: 'ریسپانسیو دیزاین چیست؟ رویکرد Mobile-First و کاربرد media query، واحدها و container query را بگو.',
      lvl: 'junior',
      tags: ['responsive', 'media query', 'container query', 'units'],
      a: '<p>ریسپانسیو یعنی چیدمان با اندازه‌ی صفحه و امکانات دستگاه هماهنگ شود، نه فقط «کوچک‌تر شدن». رویکرد <strong>Mobile-First</strong>: استایل پایه برای موبایل، سپس با <code>@media (min-width: ...)</code> لایه‌های بزرگ‌تر را اضافه کن. این رویکرد کد کمتری تولید می‌کند و معمولاً عملکرد بهتری دارد.</p><ul><li><strong>بریک‌پوینت‌ها را از محتوا انتخاب کن</strong> نه از مدل گوشی‌ها؛ جایی که چیدمان می‌شکند.</li><li><strong>واحدها:</strong> <code>rem</code> برای فونت و فاصله (وابسته به تنظیم کاربر)، <code>%</code>/<code>fr</code> برای چیدمان، <code>vw/vh</code> با احتیاط (مشکل نوار آدرس موبایل ← از <code>dvh/svh</code> استفاده کن)، <code>ch</code> برای عرض متن.</li><li><strong>Container Query:</strong> <code>container-type: inline-size</code> روی والد و <code>@container (min-width: 400px)</code> برای واکنش کامپوننت به عرض ظرف خودش، نه کل صفحه — عالی برای کامپوننت‌های قابل استفاده در جاهای مختلف.</li><li><strong>تصاویر و تایپوگرافی سیال:</strong> <code>clamp(1rem, 2.5vw, 1.5rem)</code> و <code>max-width: 100%</code>.</li><li><strong>ماوس و لمس:</strong> افکت‌های hover را در <code>@media (hover: hover)</code> بگذار؛ هدف لمسی حداقل ۴۴×۴۴ پیکسل.</li><li><strong>حرکت کم:</strong> <code>prefers-reduced-motion</code> و <code>prefers-color-scheme</code> را رعایت کن.</li></ul>'
    },
    {
      id: 'css-30',
      q: 'تفاوت position: static, relative, absolute, fixed و sticky چیست؟',
      lvl: 'junior',
      tags: ['position', 'css', 'layout'],
      a: '<ul><li><strong>static:</strong> پیش‌فرض؛ در جریان عادی سند. <code>top/left</code> اثری ندارد.</li><li><strong>relative:</strong> در جای خود می‌ماند ولی با <code>top/left</code> جابه‌جا می‌شود (فضای قبلی‌اش حفظ می‌شود) و <strong>مرجع</strong> برای عناصر absolute داخلش می‌شود.</li><li><strong>absolute:</strong> از جریان سند خارج می‌شود و نسبت به نزدیک‌ترین جدِ position‌دار (غیر static) یا initial containing block جای می‌گیرد.</li><li><strong>fixed:</strong> نسبت به viewport ثابت می‌ماند و با اسکرول جابه‌جا نمی‌شود؛ مگر جدی <code>transform</code>/<code>filter</code>/<code>contain</code> داشته باشد که containing block می‌سازد (تله‌ی رایج!).</li><li><strong>sticky:</strong> ترکیبی از relative و fixed؛ تا رسیدن به آستانه (مثل <code>top: 0</code>) در جریان است و بعد چسبیده می‌ماند. باید فضای کافی در والدش باشد و والد نباید <code>overflow: hidden</code> داشته باشد.</li></ul><p>برای لایه‌بندی از <code>z-index</code> استفاده کن؛ z-index فقط روی عناصر position‌دار یا در Flex/Grid itemها اثر دارد و stacking context می‌سازد.</p>'
    },
    {
      id: 'css-31',
      q: 'Margin collapsing چیست و در چه شرایطی رخ می‌دهد؟',
      lvl: 'mid',
      tags: ['margin', 'box model', 'css'],
      a: '<p>در جریان عادی بلوکی، حاشیه‌های عمودی مجاور با هم جمع نمی‌شوند بلکه <strong>در هم ادغام</strong> می‌شوند و بزرگ‌ترین حاشیه (یا مجموع مثبت‌ها و منفی‌ها) اعمال می‌شود. سه حالت:</p><ul><li>دو عنصر خواهر/برادر که یکی زیر دیگری است: فاصله‌ی بین آن‌ها <code>max(margin پایین اولی, margin بالای دومی)</code> است، نه جمعشان.</li><li>والد و اولین/آخرین فرزند بلوکی وقتی والد padding/border/content بالایی ندارد (حاشیه‌ی فرزند به بیرون والد «نشت» می‌کند).</li><li>عنصر خالی با ارتفاع صفر که margin بالا و پایینش به هم می‌رسند.</li></ul><p>Margin collapsing در Flex items، Grid items، عناصر absolute/fixed، عناصر inline-block و وقتی <code>overflow</code> غیر visible یا <code>display: flow-root</code> باشد رخ نمی‌دهد. راه‌حل‌های ساده: استفاده از <code>gap</code> در Flex/Grid یا <code>display: flow-root</code> روی والد.</p>'
    },
    {
      id: 'css-32',
      q: 'تفاوت واحدهای px، em، rem، vw، vh و درصد را بگو و بگو کدام را کِی به کار می‌بری.',
      lvl: 'junior',
      tags: ['units', 'css', 'responsive'],
      a: '<ul><li><strong>px:</strong> واحد مطلق CSS (در نمایشگرهای با zoom/DPI متفاوت مقیاس می‌شود)؛ برای border و سایه‌های ریز مناسب است.</li><li><strong>em:</strong> نسبی به font-size خود عنصر (یا والد برای font-size)؛ اگر تودرتو باشد ضرب می‌شود و می‌تواند غیرمنتظره شود.</li><li><strong>rem:</strong> نسبی به font-size ریشه (<code>html</code>)؛ برای تایپوگرافی، padding و فاصله‌ها بهترین انتخاب است چون تنظیمات دسترس‌پذیری کاربر را دنبال می‌کند.</li><li><strong>%:</strong> نسبی به اندازه‌ی والد (برای width/height) یا هم‌نوع خودش (مثل line-height).</li><li><strong>vw/vh:</strong> نسبی به viewport؛ برای hero و تصاویر تمام‌صفحه. در موبایل نوار آدرس ارتفاع <code>vh</code> را جابه‌جا می‌کند؛ از <code>dvh</code> (پویا)، <code>svh</code> (کوچک) و <code>lvh</code> (بزرگ) استفاده کن.</li><li><strong>ch / ex:</strong> عرض یک کاراکتر (برای طول خط خوانا حدود ۶۵ch).</li></ul><p>الگوی رایج: <code>html { font-size: 100%; }</code> و سپس همه‌ی فاصله‌ها و فونت‌ها با rem.</p>'
    },
    {
      id: 'css-33',
      q: 'Chrome DevTools چطور به دیباگ CSS کمک می‌کند؟ مثلاً چطور بفهمی چرا یک عنصر جابه‌جا شده؟',
      lvl: 'junior',
      tags: ['devtools', 'css', 'debugging'],
      a: '<ul><li>در تب <strong>Elements</strong> با hover روی کد رنگ، box model چهارلایه (content/padding/border/margin) را ببین؛ رنگ‌ها به‌سرعت می‌گویند مشکل padding است یا margin.</li><li>پنل <strong>Styles</strong> قانون‌های اعمال‌شده را با ترتیب آبشار نشان می‌دهد؛ خط‌خورده‌ها را ببین و روی آیکن فایل کلیک کن تا بفهمی از کدام فایل/لایه آمده است. با «:hov» حالت hover/focus را شبیه‌سازی کن.</li><li>در پنل <strong>Computed</strong> مقدار نهایی و منبع هر ویژگی را ببین؛ «؟» کنار مقدار توضیح می‌دهد.</li><li>در پنل <strong>Layout</strong> نمای Flex/Grid overlay را روشن کن تا خطوط گرید و فضای خالی را ببینی.</li><li>برای overflow: خطاهای overflow را در Console ببین یا موقتاً <code>* { outline: 1px solid red; }</code> بزن.</li><li>تغییرات را در DevTools امتحان کن و بعد به فایل اصلی منتقل کن؛ برای چیدمان از <code>debug</code> در <code>@layer</code> یا scratch style استفاده کن.</li></ul>'
    },
    {
      id: 'css-34',
      q: 'انیمیشن و ترنزیشن در CSS: تفاوت transition و animation، و چطور انیمیشن روان بسازیم؟',
      lvl: 'junior',
      tags: ['animation', 'transition', 'performance'],
      a: '<ul><li><strong>transition:</strong> تغییر تدریجی یک ویژگی بین دو حالت (مثلاً hover)؛ به شروع تغییر نیاز دارد.</li><li><strong>animation + @keyframes:</strong> توالی چندمرحله‌ای و قابل تکرار، با کنترل کامل روی زمان‌بندی و direction؛ به رویداد نیاز ندارد.</li></ul><p>برای روانی و عملکرد:</p><ul><li>فقط <code>transform</code> و <code>opacity</code> را انیمیت کن؛ این‌ها فقط مرحله‌ی Composite را می‌سازند. انیمیت کردن width، height، top، left یا box-shadow باعث Layout/Paint مکرر می‌شود.</li><li><code>will-change: transform</code> را فقط در زمان نیاز و با احتیاط به کار ببر (لایه‌ی زیاد حافظه می‌گیرد).</li><li>در keyframes برای حرکت از <code>transform: translateY(0)</code> به <code>translateY(-12px)</code> استفاده کن، نه از <code>top</code>.</li><li>از <code>@media (prefers-reduced-motion: reduce)</code> برای احترام به تنظیم کاربر.</li><li>برای انیمیشن‌های پیچیده و اسکرول‌محور از Web Animations API یا کتابخانه‌هایی مثل Motion/Framer Motion استفاده کن؛ برای spinner/watch از SVG و <code>stroke-dashoffset</code>.</li></ul><pre data-lang="css"><code>.modal { animation: slideIn .3s cubic-bezier(.2, .8, .2, 1) both; }\n@keyframes slideIn { from { transform: translateY(12px); opacity: 0; } }</code></pre>'
    },
    {
      id: 'css-35',
      q: 'ویژگی‌های مدرن CSS که باید بشناسی: Custom Properties، :has()، Container Queries، Nesting و @layer.',
      lvl: 'mid',
      tags: ['css variables', 'has', 'nesting', 'layers', 'modern css'],
      a: '<ul><li><strong>Custom Properties (متغیرها):</strong> با <code>--name</code> تعریف و با <code>var(--name, fallback)</code> استفاده می‌شوند، در زمان اجرا با JS قابل تغییرند، ارث‌بری می‌کنند و در media query هم می‌شوند؛ پایه‌ی تم‌دهی و dark mode هستند. برخلاف متغیر Sass، مقدارشان در زمان اجرا حل می‌شود.</li><li><strong>:has()</strong>: انتخابگر والد/خواهر بر اساس محتوای داخل؛ مثل <code>.card:has(img)</code> یا <code>label:has(input:checked)</code> — جایگزین بسیاری از کارهای JS برای تغییر استایل.</li><li><strong>Container Queries:</strong> <code>container-type: inline-size</code> و <code>@container (min-width: 400px)</code>؛ کامپوننت بر اساس عرض ظرفش تغییر می‌کند نه عرض صفحه. با <code>@container style(...)</code> می‌توان به مقدار متغیر هم واکنش داد.</li><li><strong>Nesting:</strong> نوشتن انتخابگر تودرتو شبیه Sass به‌صورت بومی: <code>.nav { &amp; a { ... } &amp;:hover { ... } }</code>؛ از ۲۰۲۳ انتخابگر تودرتو می‌تواند بدون <code>&amp;</code> و با نام عنصر، کلاس، id یا attribute شروع شود؛ برای pseudo-class و pseudo-element هنوز <code>&amp;</code> لازم است (مثل <code>&amp;:hover</code>) و داخل @media هم کار می‌کند.</li><li><strong>@layer:</strong> ترتیب اولویت لایه‌ها را تعیین می‌کند؛ استایل‌های پایه در لایه‌ی اول و overrideها در لایه‌ی آخر، بدون جنگ specificity و بدون !important.</li><li>دیگر موارد: <code>color-mix()</code>، <code>oklch()</code>، <code>aspect-ratio</code>، <code>gap</code> در Flex، <code>scroll-snap</code>، <code>text-wrap: balance</code>، <code>subgrid</code> و <code>anchor positioning</code>.</li></ul>'
    },
    {
      id: 'css-36',
      q: 'معماری CSS: BEM، CSS Modules، CSS-in-JS و Tailwind؛ مزایا و معایب هر کدام چیست و چه چیزی انتخاب می‌کنی؟',
      lvl: 'mid',
      tags: ['architecture', 'css', 'bem', 'tailwind', 'css modules'],
      a: '<ul><li><strong>BEM (بلوک، المنت، مودیفایر):</strong> نام‌گذاری صریح و specificity ثابت (<code>.card__title--large</code>). بدون ابزار کار می‌کند، در تیم‌های بزرگ نام‌ها طولانی می‌شود و ممکن است قانون‌ها فراموش شوند.</li><li><strong>CSS Modules:</strong> نام کلاس‌ها در زمان بیلد محلی می‌شوند (<code>styles.card</code>)؛ بدون تداخل نام، مشخص است کدام فایل از کدام کلاس استفاده می‌کند؛ برای React رایج و ساده است، اما استایل‌های سراسری و تم‌دهی نیاز به متغیر CSS دارد.</li><li><strong>CSS-in-JS:</strong> مزیت‌ها: هم‌محلی با کامپوننت، تم و prop پویا، حذف کد بی‌استفاده. معایب: هزینه‌ی اجرا در زمان اجرا (بعضی کتابخانه‌ها)، پیچیدگی SSR و کش استایل؛ کتابخانه‌هایی مثل vanilla-extract و StyleX هزینه‌ی اجرا را حذف می‌کنند.</li><li><strong>Tailwind:</strong> توسعه‌ی سریع، طراحی محدود به توکن‌ها و CSS تولیدی کوچک؛ در عوض HTML شلوغ می‌شود و کامپوننت‌بندی و انتزاع برای جلوگیری از تکرار مهم است. با CSS variables و <code>@apply</code> کمتر می‌توان انتزاع ساخت.</li></ul><p><strong>انتخاب:</strong> برای پروژه‌ی React تیمی، CSS Modules + توکن‌های CSS variables گزینه‌ی امن و مقیاس‌پذیر است؛ Tailwind برای تیم منظم و پروژه‌ی جدید؛ BEM برای پروژه‌های بدون بیلد یا تیم‌های سنتی‌تر. مهم‌تر از ابزار: توکن‌های طراحی، نام‌گذاری منظم، پرهیز از استایل‌های سراسری ناخواسته و مستندسازی.</p>'
    },
    {
      id: 'css-37',
      q: 'CSS Grid و Flex برای طراحی یک صفحه‌ی کامل چطور انتخاب می‌شوند؟ چطور یک sticky footer یا layout با سایدبار بسازی؟',
      lvl: 'junior',
      tags: ['layout', 'grid', 'flex', 'sticky footer'],
      a: '<p>زاویه‌ی این سؤال layout صفحه‌ی کامل است (sticky footer و سایدبار)؛ انتخاب Flex در برابر Grid در سؤال css-27 و وسط‌چین در css-40 آمده است. الگوی رایج صفحه:</p><pre data-lang="css"><code>body {\n  margin: 0;\n  min-height: 100dvh;\n  display: flex;\n  flex-direction: column;\n}\nmain { flex: 1; }          /* sticky footer با Flex */\n\n/* یا با Grid */\nbody {\n  min-height: 100dvh;\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n}</code></pre><p>برای layout با سایدبار چسبان:</p><pre data-lang="css"><code>.layout {\n  display: grid;\n  grid-template-columns: 280px minmax(0, 1fr);\n}\n.sidebar { position: sticky; top: 0; height: 100dvh; overflow-y: auto; }\n@media (max-width: 900px) {\n  .layout { grid-template-columns: 1fr; }\n  .sidebar { position: static; height: auto; }\n}</code></pre><p>نکته: <code>minmax(0, 1fr)</code> از سرریز محتوای بزرگ جلوگیری می‌کند و <code>overflow-y: auto</code> روی سایدبار برای اسکرول مستقل لازم است.</p>'
    },
    {
      id: 'css-38',
      q: 'CSS Reflow و Repaint چیست و چطور کد CSS را از نظر عملکردی بهینه می‌کنی؟',
      lvl: 'mid',
      tags: ['performance', 'reflow', 'paint'],
      a: '<p>تغییر استایل‌ها می‌تواند بخشی از خط لوله‌ی رندر را دوباره اجرا کند:</p><ul><li><strong>Reflow/Layout:</strong> محاسبه‌ی جای عناصر؛ تغییر width، height، font-size، padding، margin، افزودن/حذف DOM. گران‌ترین حالت.</li><li><strong>Repaint:</strong> رنگ‌آمیزی مجدد بدون تغییر چیدمان؛ تغییر color، background، box-shadow.</li><li><strong>Composite:</strong> چیدن لایه‌ها؛ تغییر transform و opacity فقط این مرحله را تکرار می‌کند.</li></ul><p>بهینه‌سازی‌های عملی:</p><ul><li>برای انیمیشن از <code>transform/opacity</code> استفاده کن.</li><li>خواندن و نوشتن DOM را جدا کن تا Layout Thrashing پیش نیاید: همه‌ی <code>getBoundingClientRect</code>ها را اول انجام بده، بعد استایل بنویس یا از <code>requestAnimationFrame</code> استفاده کن.</li><li>از <code>content-visibility: auto</code> و <code>contain: layout paint</code> برای بخش‌های بزرگ خارج از صفحه استفاده کن.</li><li>تعداد سلکتورهای پیچیده و استفاده‌ی زیاد از <code>*</code> یا descendantهای عمیق را کم کن، اما در عمل بزرگ‌ترین هزینه‌ی CSS در پروژه‌ها حجم فایل و بلاک شدن رندر است: CSS حیاتی را inline کن و بقیه را با <code>media</code> غیرمسدودکننده بارگذاری کن.</li><li>فونت‌ها را با <code>font-display: swap</code> بارگذاری کن و تعداد وزن‌ها را کم کن.</li></ul>'
    },
    {
      id: 'css-39',
      q: 'چطور یک تم تیره (dark mode) یا تم قابل تغییر با CSS پیاده می‌کنی؟',
      lvl: 'junior',
      tags: ['dark mode', 'css variables', 'theme'],
      a: '<p>متغیرهای CSS را روی ریشه یا <code>data-theme</code> تعریف کن و با یک attribute عوض کن:</p><pre data-lang="css"><code>:root {\n  --bg: #fef4ec; --ink: #1d1c1b; --accent: #cf7b57;\n}\n[data-theme="dark"] {\n  --bg: #1a1817; --ink: #ebe4de; --accent: #de7c52;\n}\nbody { background: var(--bg); color: var(--ink); }</code></pre><ul><li>مقدار اولیه را از <code>localStorage</code> یا <code>prefers-color-scheme</code> بخوان؛ برای جلوگیری از پرش رنگ در بارگذاری اول، یک اسکریپت کوچک inline در <code>head</code> بگذار (قبل از رندر).</li><li>برای همه‌ی رنگ‌ها توکن بساز (سطح، متن، حاشیه، وضعیت‌ها) و از رنگ مستقیم در کامپوننت‌ها استفاده نکن.</li><li><code>color-scheme: light dark</code> روی ریشه کمک می‌کند اسکرول‌بار و کنترل‌های بومی درست شوند.</li><li>متن و تصویر را در هر دو تم از نظر کنتراست بررسی کن.</li></ul>'
    },
    {
      id: 'css-40',
      q: 'چطور در CSS یک عنصر را دقیقاً در مرکز صفحه قرار می‌دهی و چه تله‌هایی در چیدمان وجود دارد؟',
      lvl: 'junior',
      tags: ['layout', 'center', 'css'],
      a: '<p>این سؤال مرجع وسط‌چین و تله‌های چیدمان است؛ انتخاب Flex در برابر Grid در سؤال css-27 و layout صفحه‌ی کامل در css-37 آمده است. چند راه رایج:</p><pre data-lang="css"><code>/* ۱) Flex روی والد */\n.wrap { display: flex; align-items: center; justify-content: center; min-height: 100dvh; }\n\n/* ۲) Grid روی والد */\n.wrap { display: grid; place-items: center; }\n\n/* ۳) absolute + translate */\n.el { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); }\n\n/* ۴) مودال با margin auto در flex */\n.modal { margin: auto; }</code></pre><p>تله‌های رایج چیدمان:</p><ul><li><strong>سرریز افقی:</strong> عنصر 100vw به‌خاطر اسکرول‌بار از عرض صفحه بیشتر می‌شود؛ از <code>width: 100%</code> استفاده کن.</li><li><strong>min-width: auto در Flex/Grid:</strong> آیتم‌ها زیر عرض محتوا جمع نمی‌شوند؛ <code>min-width: 0</code> بگذار.</li><li><strong>height: 100%</strong> وقتی والد ارتفاع مشخص ندارد کار نمی‌کند؛ به <code>dvh</code> یا زنجیره‌ی flex-1 فکر کن.</li><li><strong>position: fixed</strong> درون عنصر دارای <code>transform</code> نسبت به همان عنصر ثابت می‌شود، نه viewport.</li><li><strong>aspect-ratio</strong> برای تصاویر و ویدیوها تا CLS نداشته باشیم.</li></ul>'
    },
    {
      id: 'css-41',
      q: 'سازگاری مرورگرها (Cross-Browser) را چطور مدیریت می‌کنی؟ ابزارهای PostCSS و Autoprefixer چه می‌کنند؟',
      lvl: 'mid',
      tags: ['compatibility', 'postcss', 'browserslist'],
      a: '<ul><li><strong>Browserslist</strong> دامنه‌ی مرورگرهای هدف را تعریف می‌کند (مثلاً «آخرین ۲ نسخه + سهم بازار > ۰.۵٪») و ابزارها از آن استفاده می‌کنند.</li><li><strong>Autoprefixer</strong> (پلاگین PostCSS) پیشوندهای لازم مثل <code>-webkit-</code> را خودکار اضافه می‌کند؛ <strong>PostCSS</strong> هم می‌تواند ویژگی‌های آینده را به CSS سازگارتر تبدیل کند (مثل nesting یا رنگ‌های مدرن).</li><li><strong>@supports</strong> و <code>@layer</code> + fallback: برای استفاده از ویژگی‌های جدید، مقدار fallback بده: <code>background: #fff; background: oklch(...);</code> یا با <code>@supports (backdrop-filter: blur(8px))</code>.</li><li><strong>can I use / MDN</strong> را قبل از استفاده از APIهای جدید چک کن؛ برای JS پلی‌فیل و transpile (Babel/SWC از طریق Vite) را در نظر بگیر.</li><li><strong>polyfill</strong> فقط وقتی لازم است بارگذاری کن (مثل <code>dialog</code> یا <code>IntersectionObserver</code>)، چون حجم اضافه می‌کند.</li><li>تست واقعی روی مرورگرهای هدف با Device Farm یا BrowserStack؛ تست خودکار E2E روی چند مرورگر (Playwright) هم کمک می‌کند.</li></ul>',
      tip: 'بگو که «سازگاری» فقط CSS نیست؛ تفاوت فونت‌ها، RTL، اسکرول و رویدادهای لمسی هم مهم‌اند.'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'js-core',
  icon: '🟨',
  title: 'جاوااسکریپت پایه: اسکوپ، کلوزر، شیء و this',
  mod: 'فصل ۰۴',
  desc: 'انواع داده و تبدیل‌ها، var/let/const و hoisting، کلوزر، prototype و کلاس، آرایه‌ها و this.',
  items: [
    {
      id: 'js-core-42',
      q: 'تفاوت var، let و const چیست؟ Hoisting و Temporal Dead Zone را توضیح بده.',
      lvl: 'junior',
      tags: ['scope', 'hoisting', 'var let const'],
      a: '<p>این سؤال مرجع var/let/const و TDZ است؛ hoisting توابع و کلاس‌ها در سؤال js-core-52 جدا آمده است.</p><ul><li><strong>var:</strong> اسکوپ تابعی (یا سراسری)، قابل بازتعریف و بازمقداردهی؛ در زمان hoisting با مقدار <code>undefined</code> بالا می‌رود.</li><li><strong>let:</strong> اسکوپ بلوکی، قابل بازمقداردهی، بدون اجازه‌ی تعریف دوباره در همان بلوک؛ hoist می‌شود اما تا خط تعریف قابل دسترسی نیست.</li><li><strong>const:</strong> مثل let با اسکوپ بلوکی و برد بالا، اما الزام به مقدار اولیه و جلوگیری از بازمقداردهی. <strong>غیرقابل‌تغییر نیست:</strong> محتوای شیء یا آرایه‌ی const را می‌توان تغییر داد (فقط binding ثابت است).</li></ul><p><strong>Hoisting:</strong> اعلان‌ها (تابع‌ها و متغیرها) در زمان کامپایل به بالای اسکوپ منتقل می‌شوند؛ اعلان تابع کامل (با بدنه) بالا می‌آید اما <code>var</code> با undefined و <code>let/const</code> در <strong>Temporal Dead Zone</strong> هستند: دسترسی قبل از خط تعریف خطای ReferenceError می‌دهد.</p><pre data-lang="js"><code>console.log(a); // undefined\nvar a = 1;\n// console.log(b); // ReferenceError (TDZ)\nlet b = 2;</code></pre>'
    },
    {
      id: 'js-core-43',
      q: 'تفاوت == و === چیست و coercion در جاوااسکریپت چطور کار می‌کند؟ چند مثال عجیب بگو.',
      lvl: 'junior',
      tags: ['equality', 'coercion', 'types'],
      a: '<p><code>===</code> برابری سخت‌گیرانه است: نوع و مقدار باید یکی باشند. <code>==</code> اول <strong>نوع‌ها را تبدیل (coerce)</strong> می‌کند و بعد مقایسه می‌کند؛ بنابراین همیشه <code>===</code> را استفاده کن، مگر برای بررسی <code>x == null</code> که هم null و هم undefined را می‌گیرد.</p><ul><li><code>"1" == 1</code> ← true (رشته به عدد)</li><li><code>null == undefined</code> ← true ولی <code>null === undefined</code> ← false</li><li><code>NaN === NaN</code> ← false (از <code>Number.isNaN</code> یا <code>Object.is</code> استفاده کن)</li><li><code>[] == false</code> ← true! چون <code>[]</code> به <code>""</code> و بعد به <code>0</code> تبدیل می‌شود.</li><li><code>"0" == false</code> ← true، ولی <code>"0"</code> truthy است. پس در شرط‌ها <code>if ("0")</code> درست است.</li><li><code>Object.is(-0, 0)</code> ← false و <code>Object.is(NaN, NaN)</code> ← true.</li></ul><p>مقدارهای falsy: <code>false</code>، <code>0</code>، <code>-0</code>، <code>0n</code>، <code>""</code>، <code>null</code>، <code>undefined</code>، <code>NaN</code>. بقیه (از جمله <code>"0"</code>، <code>[]</code>، <code>{}</code>) truthy هستند.</p>',
      tip: 'اگر مصاحبه‌گر پرسید «coercion کجا خطرناک است؟» به جمع عدد و رشته در <code>"5" + 3 = "53"</code> و مقایسه‌ی آرایه‌ها اشاره کن.'
    },
    {
      id: 'js-core-44',
      q: 'انواع داده در جاوااسکریپت چند دسته‌اند؟ تفاوت نوع اولیه و شیء و مفهوم مقدار در برابر مرجع چیست؟',
      lvl: 'junior',
      tags: ['types', 'primitive', 'reference'],
      a: '<p>این سؤال مرجع دسته‌های نوع و مقدار در برابر مرجع است؛ null و undefined به‌صورت عمیق در سؤال js-core-49 آمده‌اند.</p><p>هفت نوع اولیه (primitive): <code>string</code>، <code>number</code>، <code>bigint</code>، <code>boolean</code>، <code>undefined</code>، <code>symbol</code>، <code>null</code>؛ و یک نوع شیء (شامل آرایه، تابع، Date، Map و ...). <code>typeof null === "object"</code> یک باگ تاریخی است؛ <code>typeof function</code> برابر <code>"function"</code> است.</p><ul><li><strong>اولیه‌ها:</strong> غیرقابل تغییر (immutable) و با مقدار کپی می‌شوند؛ <code>let a = "x"; let b = a; b = "y"</code> روی a اثر ندارد.</li><li><strong>شیءها:</strong> مرجع‌اند؛ کپی متغیر فقط آدرس شیء را کپی می‌کند. <code>const o1 = {n:1}; const o2 = o1; o2.n = 2</code> پس o1.n هم ۲ می‌شود.</li><li>مقایسه‌ی دو شیء با <code>===</code> مرجع را می‌سنجد، نه محتوا؛ برای مقایسه‌ی محتوا باید deep compare یا <code>JSON.stringify</code> (با محدودیت) یا <code>structuredClone</code> برای کپی استفاده کن.</li><li>تبدیل‌ها: <code>Number("12px")</code> ← NaN ولی <code>parseInt("12px", 10)</code> ← 12؛ <code>String(null)</code> ← <code>"null"</code>؛ <code>Boolean("")</code> ← false.</li><li>بررسی امن: <code>Array.isArray</code>، <code>Number.isFinite</code>، <code>Number.isInteger</code>.</li></ul>'
    },
    {
      id: 'js-core-45',
      q: 'کلوزر (Closure) چیست؟ یک مثال کاربردی و یک دام رایج بگو.',
      lvl: 'junior',
      tags: ['closure', 'scope'],
      a: '<p>کلوزر یعنی تابعی که به متغیرهای اسکوپ لکسیکال بیرونی خودش دسترسی دارد، حتی بعد از این‌که آن اسکوپ اجرایش تمام شده. در جاوااسکریپت هر تابعی که تعریف می‌شود کلوزر می‌سازد.</p><pre data-lang="js"><code>function makeCounter() {\n  let count = 0;\n  return {\n    inc: () =&gt; ++count,\n    get: () =&gt; count,\n  };\n}\nconst c = makeCounter();\nc.inc(); c.inc();\nc.get(); // 2</code></pre><p><strong>کاربردها:</strong> داده‌ی خصوصی (encapsulation)، فکتوری تابع، کش، debounce/throttle، هوک‌ها و هندلرهای رویداد در React.</p><p><strong>دام‌ها:</strong></p><ul><li>در حلقه با <code>var</code> همه‌ی callbackها آخرین مقدار را می‌بینند؛ با <code>let</code> در هر تکرار binding جدید ساخته می‌شود: <code>for (let i = 0; i &lt; 3; i++) setTimeout(() =&gt; console.log(i));</code> ← ۰،۱،۲.</li><li>حفظ حافظه‌ی اسکوپ‌های بزرگ در کلوزر طولانی‌عمر می‌تواند نشتی حافظه بدهد؛ متغیرهای لازم را انتخاب و بقیه را رها کن.</li><li>تغییر متغیر در کلوزر مشترک است، نه کپی؛ مثلاً استفاده‌ی چند جا از یک شمارنده.</li></ul>'
    },
    {
      id: 'js-core-46',
      q: 'مفهوم Lexical Scope و Scope Chain چیست؟ تفاوتش با dynamic scope چیست؟',
      lvl: 'junior',
      tags: ['scope', 'lexical'],
      a: '<p>جاوااسکریپت <strong>scope لکسیکال (استاتیک)</strong> دارد: اینکه یک تابع به کدام متغیرها دسترسی دارد، بر اساس جای <em>نوشته شدن</em> تابع در کد تعیین می‌شود، نه جای صدا زدن آن. هر تابعزنجیره‌ای از اسکوپ‌های دربرگیرنده دارد و برای پیدا کردن متغیر، از درونی‌ترین تا سراسری جست‌وجو می‌کند.</p><pre data-lang="js"><code>const x = "global";\nfunction outer() {\n  const x = "outer";\n  return () =&gt; x;\n}\nconst fn = outer();\nfn(); // "outer" — بر اساس محل تعریف، نه محل فراخوانی</code></pre><p>در dynamic scope (مثل بعضی زبان‌های دیگر) مقدار بر اساس محل صدا زدن تعیین می‌شد. نکته: <code>this</code> در جاوااسکریپت برخلاف متغیرها عمدتاً <em>dynamic</em> است (به محل فراخوانی وابسته است) مگر تابع فلش که این را از اسکوپ اطرافش می‌گیرد.</p>'
    },
    {
      id: 'js-core-47',
      q: 'this در جاوااسکریپت چگونه تعیین می‌شود؟ call، apply و bind چه می‌کنند؟',
      lvl: 'junior',
      tags: ['this', 'bind', 'call apply'],
      a: '<p>مقدار <code>this</code> بر اساس <strong>نحوه‌ی فراخوانی</strong> تعیین می‌شود:</p><ul><li><strong>فراخوانی تابع ساده</strong> (<code>fn()</code>): در حالت strict مقدار undefined، در غیر strict در مرورگر <code>window</code>.</li><li><strong>متد شیء</strong> (<code>obj.fn()</code>): خود شیء.</li><li><strong>call/apply</strong>: اولی مقدار را یکی‌یکی و دومی به‌صورت آرایه می‌گیرد: <code>fn.call(obj, 1, 2)</code>، <code>fn.apply(obj, [1, 2])</code>.</li><li><strong>bind</strong>: نسخه‌ی جدید با this قفل‌شده برمی‌گرداند (و آرگومان‌های اولیه هم می‌تواند قفل کند).</li><li><strong>new</strong>: شیء جدید و this همان شیء است.</li><li><strong>تابع فلش</strong>: this ندارد و از اسکوپ بیرونی خود می‌گیرد؛ با call/apply/bind قابل تغییر نیست و در متدها/کلاس‌ها نباید جای متد معمولی استفاده شود.</li><li>در هندلر رویداد DOM، <code>this</code> در تابع معمولی همان عنصر است؛ در callback تایمر مرورگر، <code>this</code> برابر <code>window</code> است (چه strict چه غیرstrict؛ در Node شیء Timeout است) — برای همین متدی که از شیء جدا و به تایمر داده شود، <code>this</code> خودش را از دست می‌دهد.</li></ul><pre data-lang="js"><code>const user = { name: "Sara", hi() { return this.name; } };\nconst hi = user.hi;\nhi(); // undefined یا خطا (this از دست رفته)\nconst bound = user.hi.bind(user);\nbound(); // "Sara"</code></pre>',
      tip: 'سؤال «چرا this در کلاس/متد setTimeout گم می‌شود؟» خیلی رایج است؛ جواب: متد از شیء جدا و به‌صورت تابع ساده صدا زده شده است.'
    },
    {
      id: 'js-core-48',
      q: 'Prototype و زنجیره‌ی Prototype را توضیح بده؛ تفاوت prototype و __proto__ چیست؟',
      lvl: 'junior',
      tags: ['prototype', 'inheritance', 'class'],
      a: '<p>جاوااسکریپت ارث‌بری را با <strong>prototype chain</strong> انجام می‌دهد: هر شیء یک ارجاع داخلی به شیء prototype خودش دارد. وقتی خاصیتی را می‌خوانی، ابتدا روی خود شیء و سپس در زنجیره تا <code>Object.prototype</code> جست‌وجو می‌شود.</p><ul><li><code>F.prototype</code> خاصیتی روی تابع سازنده است که وقتی با <code>new F()</code> شیء می‌سازی، به‌عنوان prototype شیءهای ساخته‌شده قرار می‌گیرد.</li><li><code>Object.getPrototypeOf(obj)</code> روش درست خواندن prototype است؛ <code>obj.__proto__</code> از ES6 در Annex B استاندارد شده، ولی دسترسی قدیمی و ناپسند است؛ روش درست <code>Object.getPrototypeOf</code> و <code>Object.setPrototypeOf</code> است.</li><li>متدها را روی prototype بگذار تا بین نمونه‌ها مشترک باشند و حافظه هدر نرود؛ داده‌ی اختصاصی هر نمونه در سازنده بگذار.</li></ul><pre data-lang="js"><code>function Person(name) { this.name = name; }\nPerson.prototype.greet = function () { return "Hi " + this.name; };\nconst p = new Person("Ali");\np.greet(); // "Hi Ali"\nObject.getPrototypeOf(p) === Person.prototype; // true\n\nclass Person2 {\n  constructor(name) { this.name = name; }\n  greet() { return "Hi " + this.name; } // روی prototype قرار می‌گیرد\n}</code></pre><p>کلاس‌های ES6 در واقع syntactic sugar روی همین prototype هستند، با تفاوت‌هایی مثل عدم hoist، strict بودن و غیرقابل فراخوانی بدون new.</p>'
    },
    {
      id: 'js-core-49',
      q: 'تفاوت null و undefined چیست؟ و typeof null چرا object است؟',
      lvl: 'junior',
      tags: ['null', 'undefined', 'types'],
      a: '<p>زاویه‌ی این سؤال فقط null و undefined است؛ دسته‌های نوع و مقدار/مرجع در سؤال js-core-44 آمده‌اند.</p><p><code>undefined</code> یعنی «مقداری تنظیم نشده»: متغیر اعلان‌شده ولی بدون مقدار، پارامتر نداده، مقدار بازگشتی نبوده. <code>null</code> یعنی «عمداً خالی»: مقداری که برنامه‌نویس صریحاً برای «هیچ» گذاشته (مثلاً <code>element = null</code> بعد از پاک کردن).</p><ul><li><code>typeof undefined</code> ← <code>"undefined"</code>؛ <code>typeof null</code> ← <code>"object"</code> به دلیل باگ طراحی اولیه‌ی زبان که برای سازگاری عقب‌رو نگه داشته شده است.</li><li><code>null == undefined</code> ← true ولی <code>null === undefined</code> ← false.</li><li><code>null &gt;= 0</code> true و <code>null &lt;= 0</code> true (چون null در مقایسه‌ی عددی ۰ می‌شود) ولی <code>null == 0</code> false! از مقایسه‌ی عددی null پرهیز کن.</li><li>برای بررسی امن از <code>v == null</code> استفاده کن که هر دو را می‌گیرد یا <code>v === undefined</code> اگر فقط undefined مدنظر است.</li><li>پارامترهای تابع می‌توانند <code>= null</code> یا <code>= undefined</code> پیش‌فرض بگیرند؛ فقط undefined پیش‌فرض را فعال می‌کند نه null.</li></ul>'
    },
    {
      id: 'js-core-50',
      q: 'آرایه‌ها: تفاوت map، forEach، filter، reduce، some و find چیست؟ و کدام‌ها آرایه‌ی جدید برمی‌گردانند؟',
      lvl: 'junior',
      tags: ['array', 'functional', 'map filter reduce'],
      a: '<ul><li><strong>map:</strong> آرایه‌ی جدید با همان طول از تبدیل هر عضو؛ <strong>forEach:</strong> فقط تکرار، خروجی undefined و قابل break نیست.</li><li><strong>filter:</strong> آرایه‌ی جدید از اعضایی که شرط را پاس کنند.</li><li><strong>reduce:</strong> آرایه را به یک مقدار (عدد، شیء، آرایه، حتی درخت) تبدیل می‌کند؛ قدرتمندترین اما اگر پیچیده شود خوانایی را کم می‌کند.</li><li><strong>some / every:</strong> آیا حداقل یکی / همه شرط را دارند؟ (بولی)</li><li><strong>find / findIndex / findLast:</strong> اولین عضو/اندیس یا آخرین عضو منطبق؛ در نبود پیدا شدن undefined یا -1.</li><li><strong>flat / flatMap:</strong> صاف کردن آرایه‌های تودرتو.</li><li><strong>sort:</strong> آرایه را در جا تغییر می‌دهد (mutate) و مقایسه به‌صورت رشته‌ای است؛ برای عدد <code>sort((a,b) =&gt; a-b)</code> بده. <code>toSorted</code> نسخه‌ی غیرتغییری است.</li><li>متدهای تغییردهنده: push، pop، splice، sort، reverse، shift، unshift؛ متدهای بدون تغییر: slice، concat، map، filter، toSorted.</li></ul><pre data-lang="js"><code>const nums = [1, 2, 3, 4, 5];\nconst evens = nums.filter(n =&gt; n % 2 === 0);\nconst sum = nums.reduce((acc, n) =&gt; acc + n, 0);\nnums.some(n =&gt; n &gt; 4); // true</code></pre>'
    },
    {
      id: 'js-core-51',
      q: 'تفاوت slice و splice، و تفاوت Object.assign و spread operator چیست؟ کپی کم‌عمق و عمیق چطور؟',
      lvl: 'junior',
      tags: ['array', 'object', 'clone'],
      a: '<p>زاویه‌ی این سؤال slice/splice و کپی کم‌عمق است؛ محدودیت‌های JSON در سؤال js-core-55، structuredClone و immutability در js-advanced-73 و پیاده‌سازی deepClone در coding-207 آمده است.</p><ul><li><strong>slice(start, end):</strong> آرایه/رشته‌ی جدید برمی‌گرداند و اصل را تغییر نمی‌دهد. <strong>splice(start, deleteCount, ...items):</strong> خود آرایه را در جا تغییر می‌دهد و عناصر حذف‌شده را برمی‌گرداند.</li><li><strong>spread (...)</strong> و <code>Object.assign({}, obj)</code> هر دو کپی کم‌عمق (shallow) می‌سازند؛ یعنی سطح اول کپی می‌شود ولی شیءهای تودرتو مشترک می‌مانند. <code>Object.assign</code> شیء اول را تغییر می‌دهد.</li><li>برای کپی عمیق: <code>structuredClone(obj)</code> (مدرن و خوب، توابع و DOM را پشتیبانی نمی‌کند)، یا <code>JSON.parse(JSON.stringify(obj))</code> (محدودیت: undefined، تابع، Date، Map/Set، NaN/Infinity و ارجاع‌های چرخه‌ای را درست مدیریت نمی‌کند)، یا کتابخانه مثل lodash <code>cloneDeep</code>.</li><li>برای به‌روزرسانی تغییرناپذیر (immutable) شیء تو در تو باید همه‌ی مسیر را کپی کنی: <code>{...state, user: {...state.user, name: "x"}}</code>؛ در غیر این صورت mutation رخ می‌دهد.</li></ul>'
    },
    {
      id: 'js-core-52',
      q: 'hoisting برای توابع و کلاس‌ها چطور است؟ تفاوت function declaration و function expression چیست؟',
      lvl: 'junior',
      tags: ['hoisting', 'function'],
      a: '<p>زاویه‌ی این سؤال توابع و کلاس‌هاست؛ مبنای var/let/const و TDZ در سؤال js-core-42 آمده و اینجا تکرارش نکن.</p><ul><li><strong>Function declaration</strong> (<code>function f() {}</code>) کامل hoist می‌شود و قبل از خط تعریف هم قابل صدا زدن است.</li><li><strong>Function expression</strong> (<code>const f = function () {}</code>) مثل متغیر بوده: با var مقدار undefined است و با let/const در TDZ است و قبل از تعریف خطا می‌دهد.</li><li><strong>Arrow function</strong> expression است، this لکسیکال دارد، <code>arguments</code> و <code>new</code> ندارد و مناسب callbackهای کوتاه است.</li><li><strong>class</strong> hoist نمی‌شود (در TDZ می‌ماند) و باید قبل از استفاده تعریف شود.</li><li>در بلوک‌ها در حالت strict، تابع declaration رفتار بلوکی دارد؛ در کد مدرن با ماژول‌ها و strict همیشه ساده‌تر است که قبل از استفاده تعریف کنی.</li></ul>',
      tip: 'سؤال کلاسیک: «خروجی این کد چیست؟» با hoisting و TDZ معمولاً دنبال این است که ببینی بین undefined و ReferenceError فرق می‌گذاری.'
    },
    {
      id: 'js-core-53',
      q: 'تفاوت متدهای آرایه‌ای مثل map و for...of در برابر forEach درباره‌ی async چیست؟',
      lvl: 'mid',
      tags: ['async', 'array', 'foreach'],
      a: '<p><code>forEach</code> منتظر Promiseها نمی‌ماند و مقدار برگشتی callback را دور می‌ریزد؛ پس <code>arr.forEach(async x =&gt; await work(x))</code> کارها را موازی شروع می‌کند ولی منتظر اتمامشان نمی‌ماند و خطاها هم مدیریت نمی‌شوند.</p><pre data-lang="js"><code>// موازی و منتظر همه\nawait Promise.all(items.map(x =&gt; work(x)));\n\n// ترتیبی (یکی بعد از دیگری)\nfor (const x of items) { await work(x); }\n\n// ترتیبی با خروجی\nconst res = [];\nfor (const x of items) res.push(await work(x));</code></pre><p><code>map</code> با async آرایه‌ای از Promiseها می‌دهد؛ برای نتیجه‌ی واقعی <code>Promise.all</code> یا <code>Promise.allSettled</code> (اگر نمی‌خواهی یک خطا همه را خراب کند). برای کنترل هم‌زمانی (مثلاً حداکثر ۳ کار هم‌زمان) از قالب‌های request pool یا کتابخانه استفاده کن.</p>'
    },
    {
      id: 'js-core-54',
      q: 'عملگرهای اختیاری و مدرن: ?. ، ?? ، || ، && و ?: را با مثال توضیح بده.',
      lvl: 'junior',
      tags: ['operators', 'optional chaining', 'nullish'],
      a: '<ul><li><strong>?. (optional chaining):</strong> اگر سمت چپ null یا undefined باشد، به‌جای خطا undefined برمی‌گرداند: <code>user?.profile?.name</code>، <code>arr?.[0]</code>، <code>fn?.()</code>.</li><li><strong>?? (nullish coalescing):</strong> فقط وقتی سمت چپ null یا undefined باشد سمت راست را برمی‌گرداند: <code>count ?? 10</code> وقتی count = 0 باشد ۰ می‌ماند.</li><li><strong>||:</strong> هر مقدار falsy را رد می‌کند؛ <code>0 || 10</code> ← ۱۰ و <code>"" || "x"</code> ← x. برای مقدار پیش‌فرض عددی/بولی گاهی ?? درست‌تر است.</li><li><strong>?: (ternary):</strong> شرط کوتاه؛ برای خوانایی بیشتر از if استفاده کن.</li><li><code>&amp;&amp;</code> و <code>||</code> برای short-circuit؛ <code>??=</code> و <code>||=</code> و <code>&amp;&amp;=</code> برای مقداردهی شرطی.</li><li><code>a?.b.c</code> فقط nullish بودن خود <code>a</code> را پوشش می‌دهد: اگر <code>a</code> null یا undefined باشد کل زنجیره short-circuit می‌شود و undefined برمی‌گردد؛ اما اگر <code>a</code> باشد و <code>a.b</code> نباشد، خواندن <code>.c</code> خطای TypeError می‌دهد. برای پوشش هر دو حلقه بنویس <code>a?.b?.c</code>.</li></ul>'
    },
    {
      id: 'js-core-55',
      q: 'JSON.stringify و JSON.parse چه محدودیت‌هایی دارند؟',
      lvl: 'junior',
      tags: ['json', 'serialization'],
      a: '<p>زاویه‌ی این سؤال محدودیت‌های خود JSON است؛ کپی کم‌عمق و عمیق در سؤال js-core-51 و structuredClone در js-advanced-73 آمده است.</p><ul><li>در <code>JSON.stringify</code>: مقدارهای <code>undefined</code>، تابع و Symbol در شیء حذف می‌شوند و در آرایه به null تبدیل می‌شوند؛ <code>NaN</code> و <code>Infinity</code> به null تبدیل می‌شوند.</li><li>تاریخ (Date) به رشته‌ی ISO تبدیل می‌شود و بعد از parse رشته می‌ماند نه Date؛ Map/Set/RegExp به شیء/رشته‌ی ساده تبدیل می‌شوند.</li><li>ارجاع‌های چرخه‌ای خطای <code>Converting circular structure to JSON</code> می‌دهند.</li><li>getterها اجرا می‌شوند و ویژگی‌های نمادین و غیرقابل شمارش نادیده گرفته می‌شوند.</li><li>در <code>JSON.parse</code> ورودی نامعتبر خطا می‌دهد؛ همیشه try/catch کن؛ پارامتر reviver برای تبدیل مقادیر ویژه.</li><li>برای کلون کردن عمیق داده‌های ساختاردار از <code>structuredClone</code> استفاده کن که Date، Map، Set، TypedArray و ارجاع‌های چرخه‌ای را درست پشتیبانی می‌کند (توابع را نه).</li></ul>'
    },
    {
      id: 'js-core-56',
      q: 'چطور دو شیء را عمیقاً مقایسه کنی؟',
      lvl: 'mid',
      tags: ['object', 'deep equal'],
      a: '<pre data-lang="js"><code>function deepEqual(a, b) {\n  if (Object.is(a, b)) return true;\n  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  if (ka.length !== kb.length) return false;\n  return ka.every(k =&gt; Object.prototype.hasOwnProperty.call(b, k) &amp;&amp; deepEqual(a[k], b[k]));\n}</code></pre><p>محدودیت‌های نسخه‌ی ساده: Date را باید با زمانش مقایسه کرد، RegExp/Map/Set را ویژه بررسی کرد، ارجاع‌های چرخه‌ای نیاز به WeakMap دارند، و <code>NaN</code> با <code>Object.is</code> درست مقایسه می‌شود. در پروژه‌ی واقعی <code>structuredClone</code> برای کپی و یک utility تست‌شده یا <code>node:assert deepStrictEqual</code> در تست‌ها استفاده می‌شود.</p>'
    },
    {
      id: 'js-core-57',
      q: 'ES Modules در برابر CommonJS؛ تفاوت import/export و require چیست؟',
      lvl: 'mid',
      tags: ['modules', 'esm', 'commonjs'],
      a: '<ul><li><strong>CommonJS (Node سنتی):</strong> <code>require()</code> و <code>module.exports</code>؛ همگام، در زمان اجرا بارگذاری می‌شود، کش‌شده و هر فایل یک بار اجرا می‌شود؛ <code>__dirname</code> و <code>module</code> در دسترس‌اند.</li><li><strong>ESM (استاندارد):</strong> <code>import/export</code>؛ اعلان‌های استاتیک در زمان کامپایل بررسی می‌شوند، پشتیبانی از top-level await، live binding (تغییر صادرات در ماژول مبدأ دیده می‌شود) و Tree-shaking بهتر در باندلرها. در مرورگر نیاز به <code>&lt;script type="module"&gt;</code> و مسیر کامل با پسوند دارد.</li><li>در Node برای استفاده از ESM یا پسوند <code>.mjs</code> بگذار یا در <code>package.json</code> مقدار <code>"type": "module"</code>. برای import ماژول CJS از ESM معمولاً کار می‌کند؛ عکسش با <code>await import()</code> پویا است و از Node 22، <code>require()</code> هم ماژول ESM بدون top-level await را لود می‌کند.</li><li>هر دو ماژول را کش می‌کنند؛ در ESM تغییر مستقیم صادرات از بیرون ممکن نیست و باید تابع ست‌کننده صادر شود.</li><li>مزیت ESM برای فرانت: bundler می‌تواند کد بی‌استفاده را حذف کند و تقسیم کد (code splitting) با <code>import()</code> پویا ساده است.</li></ul>'
    },
    {
      id: 'js-core-58',
      q: 'کاربرد Map/Set در برابر Object/Array چیست و WeakMap کجا به کار می‌آید؟',
      lvl: 'junior',
      tags: ['map', 'set', 'weakmap'],
      a: '<p>زاویه‌ی این سؤال انتخاب Map/Set در برابر Object/Array است؛ عمق WeakMap و GC در سؤال js-advanced-68 آمده است.</p><ul><li><strong>Map:</strong> کلید در هر نوعی (شیء، تابع، عدد) و ترتیب درج را حفظ می‌کند؛ <code>size</code> مستقیم و درج/حذف/دسترسی سریع‌تر دارد؛ <code>get/set/has/delete/clear</code>. مناسب کش کلیددار و داده‌ی مرتب.</li><li><strong>Object:</strong> کلیدها رشته یا Symbol هستند؛ برای ساختار شبیه رکورد و سریال‌سازی JSON راحت‌تر است. برای شمارش اعضا <code>Object.keys</code> لازم است و کلیدها ترتیب خاصی دارند.</li><li><strong>Set:</strong> مجموعه‌ی یکتا از مقادیر؛ حذف تکراری با <code>[...new Set(arr)]</code> و عضویت O(1) نسبت به <code>includes</code> روی آرایه.</li><li><strong>WeakMap:</strong> کلیدها شیء هستند (و Symbolهای ثبت‌نشده در مرورگرهای جدید) و به‌صورت ضعیف نگه داشته می‌شوند؛ وقتی شیء کلید دیگر ارجاعی نداشته باشد، حافظه‌اش آزاد می‌شود. کاربرد: کش داده‌ی اضافی برای DOM nodeها، داده‌ی خصوصی در کلاس‌ها، جلوگیری از نشتی حافظه. قابل iteration نیست.</li><li><strong>WeakSet:</strong> مشابه برای علامت‌گذاری اشیاء (مثلاً «این شیء قبلاً پردازش شده») بدون جلوگیری از GC.</li></ul>'
    },
    {
      id: 'js-core-59',
      q: 'Symbol و BigInt چه هستند و چه کاربردی دارند؟',
      lvl: 'mid',
      tags: ['symbol', 'bigint', 'es6'],
      a: '<ul><li><strong>Symbol:</strong> نوع اولیه‌ی یکتا و غیرقابل تغییر که معمولاً برای کلید خصوصی/یکتای شیء یا تعریف رفتارهای درونی زبان استفاده می‌شود. <code>Symbol("id") !== Symbol("id")</code>. کلیدهای Symbol در <code>Object.keys</code> و JSON دیده نمی‌شوند (با <code>Object.getOwnPropertySymbols</code> قابل خواندن‌اند). Symbolهای معروف مثل <code>Symbol.iterator</code>، <code>Symbol.asyncIterator</code> و <code>Symbol.toPrimitive</code> رفتار شیء را در پروتکل‌های زبان تعیین می‌کنند.</li><li><strong>BigInt:</strong> اعداد صحیح با دقت دلخواه (<code>12345678901234567890n</code>)؛ برای عددهای بزرگ‌تر از <code>Number.MAX_SAFE_INTEGER</code>، شناسه‌های بزرگ و محاسبات مالی. نمی‌توان BigInt و Number را با هم جمع کرد و تقسیمش صحیح است. JSON.stringify از BigInt پشتیبانی نمی‌کند و باید به رشته تبدیل شود.</li></ul>'
    }
  ]
});
