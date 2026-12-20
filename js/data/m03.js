(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'css',
  num: '۰۳',
  title: 'CSS مدرن',
  desc: 'مدل جعبه، Flexbox، Grid، طراحی واکنش‌گرا، انیمیشن و معماری CSS قابل نگه‌داری.',
  lessons: [
    {
      id: 'box-model-units',
      title: 'مدل جعبه، واحدها و انتخابگرها',
      mins: '۹',
      lvl: 'junior',
      summary: 'هر عنصر یک جعبه است. box-sizing، واحدهای اندازه، specificity و آبشار (cascade) را عمیق بفهم.',
      tags: ['css', 'box model', 'box-sizing', 'units', 'specificity', 'cascade'],
      sections: [
        {
          t: 'جعبه‌ای که همه‌چیز است',
          h: '<p>در CSS هر عنصر یک جعبه است با چهار لایه: <strong>content</strong> (محتوا)، <strong>padding</strong> (فاصله داخلی)، <strong>border</strong> (حاشیه) و <strong>margin</strong> (فاصله بیرونی).</p>' +
            '<p>پیش‌فرض مرورگر <code>box-sizing: content-box</code> است؛ یعنی <code>width</code> فقط عرض محتواست و padding و border به آن اضافه می‌شوند. این باعث می‌شود یک جعبه‌ی ۳۰۰ پیکسلی با padding بیست‌تایی، ۳۴۰ پیکسل جا بگیرد و چیدمان به‌هم بریزد.</p>' +
            '<pre data-lang="css"><code>*, *::before, *::after { box-sizing: border-box; }\n\n.card {\n  width: 300px;\n  padding: 20px;\n  border: 1px solid #ddd;\n  /* با border-box عرض کل جعبه دقیقاً 300px می‌ماند */\n}</code></pre>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قاعده عملی</b><p>تقریباً همیشه <code>box-sizing: border-box</code> را سراسری فعال کن؛ محاسبه‌ی عرض جعبه‌ها پیش‌بینی‌پذیر می‌شود.</p></div></div>' +
            '<p><strong>Margin Collapse:</strong> در جریان عمودی، margin پایین یک جعبه و margin بالای جعبه‌ی بعدی با هم ادغام می‌شوند (بزرگ‌تر برنده است). در Flex و Grid این اتفاق نمی‌افتد. اگر می‌خواهی حتماً جدا بمانند، از padding یا gap استفاده کن.</p>'
        },
        {
          t: 'واحدها: کدام را کجا؟',
          h: '<div class="table-wrap"><table><thead><tr><th>واحد</th><th>نسبت به</th><th>کاربرد</th></tr></thead><tbody>' +
            '<tr><td><code>px</code></td><td>پیکسل ثابت</td><td>حاشیه، سایه، خطوط ریز</td></tr>' +
            '<tr><td><code>rem</code></td><td>فونت ریشه‌ی سند</td><td>فاصله‌ها، فونت‌ها، اندازه‌های واکنش‌گرا</td></tr>' +
            '<tr><td><code>em</code></td><td>فونت همان عنصر</td><td>padding دکمه یا کارت متناسب با متن خودش</td></tr>' +
            '<tr><td><code>%</code></td><td>عرض/ارتفاع والد</td><td>عرض بلوک‌ها و تصاویر</td></tr>' +
            '<tr><td><code>vw / vh</code></td><td>اندازه دیدپنجره</td><td>بخش‌های تمام‌صفحه</td></tr>' +
            '<tr><td><code>dvh / svh / lvh</code></td><td>ارتفاع پویا/کوچک/بزرگ دید</td><td>ارتفاع دقیق در موبایل (نوار آدرس)</td></tr>' +
            '<tr><td><code>ch</code></td><td>عرض کاراکتر «۰»</td><td>عرض خوانای ستون متن</td></tr>' +
            '</tbody></table></div>' +
            '<p><code>rem</code> را برای فونت و فاصله ترجیح بده: اگر کاربر در تنظیمات مرورگر فونت را بزرگ کند، کل رابط هم‌پای او بزرگ می‌شود (دسترس‌پذیری).</p>' +
            '<pre data-lang="css"><code>html { font-size: 100%; } /* 16px پیش‌فرض، ولی قابل احترام به تنظیمات کاربر */\nbody { font-size: 1rem; line-height: 1.8; max-width: 68ch; }\n.btn { padding: .6em 1.2em; }</code></pre>'
        },
        {
          t: 'Specificity و آبشار',
          h: '<p>وقتی چند قانون یک عنصر را هدف می‌گیرند، مرورگر تصمیم می‌گیرد کدام برنده باشد:</p>' +
            '<ol>' +
            '<li><strong>منبع و اهمیت (origin و importance):</strong> اول مشخص می‌شود قانون از کجاست (مرورگر، کاربر یا نویسنده‌ی صفحه) و <code>!important</code> دارد یا نه؛ قوانین مهم بر قوانین عادی برنده‌اند و در میان مهم‌ها ترتیب منبع برعکس می‌شود.</li>' +
            '<li><strong>لایه (cascade layer):</strong> بعد نوبت <code>@layer</code> است؛ استایل بدون لایه از استایل لایه‌دار عادی قوی‌تر است و در <code>!important</code> ترتیب لایه‌ها برعکس می‌شود.</li>' +
            '<li><strong>Specificity:</strong> وزن انتخابگر؛ ترتیب قدرت: inline style <code>&gt;</code> <code>#id</code> <code>&gt;</code> <code>.class</code> / <code>[attr]</code> / <code>:hover</code> <code>&gt;</code> <code>element</code>. ترکیب‌ها جمع می‌شوند.</li>' +
            '<li><strong>ترتیب نوشتن:</strong> فقط وقتی همه‌ی مراحل بالا مساوی باشند، قانونی که دیرتر نوشته شده برنده است.</li>' +
            '<li><strong>!important مطلق نیست:</strong> مثلاً inline style با <code>!important</code> و قوانین مهم کاربر یا مرورگر بالاتر از <code>!important</code> نویسنده‌اند؛ با این حال تقریباً هیچ‌وقت لازمش نداری.</li>' +
            '<li><strong>ارث‌بری:</strong> بعضی ویژگی‌ها (مثل <code>color</code> و <code>font-family</code>) از والد به فرزند ارث می‌رسند؛ ویژگی‌های جعبه‌ای (margin, border) نه.</li>' +
            '</ol>' +
            '<pre data-lang="css"><code>/* اگه کلاس کافی نیست، دنبال !important نگرد؛ دنبال انتخابگر درست بگرد */\n.nav a { color: gray; }          /* 0,1,1 */\n.nav .active { color: tomato; }   /* 0,2,0 ← برنده */\n\n/* :where حذف‌کننده‌ی وزن است — عالی برای استایل پایه */\n:where(ul, ol) { margin: 0; padding: 0; }\n\n/* :is وزن بالاترین انتخابگرش را می‌گیرد */\n:is(h1, h2, h3) { line-height: 1.4; }</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>نشانه‌ی مشکلات آینده</b><p>اگر برای اعمال یک استایل مجبور می‌شوی از <code>!important</code>، انتخابگر اعجاب‌بازار یا ID استفاده کنی، ساختار استایل‌هایت به مشکل خورده. کلاس‌های کم‌عمق و معنادار بنویس.</p></div></div>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>وراثت و متغیرها</b><p>متغیرهای CSS (<code>--primary</code>) هم ارث می‌رسند. آن‌ها را روی <code>:root</code> تعریف کن و در تم تاریک روی <code>[data-theme="dark"]</code> بازنویسی کن.</p></div></div>'
        }
      ],
      demo: 'box-model',
      demoNote: 'اسلایدرها را جابه‌جا کن و box-sizing را عوض کن تا تفاوت را ببینی.',
      quiz: {
        q: 'با box-sizing: border-box، عنصری با width: 300px و padding: 20px و بدون border چقدر عرض کل جعبه دارد؟',
        opts: ['۳۴۰ پیکسل', '۳۰۰ پیکسل', '۲۶۰ پیکسل', 'بستگی به border دارد'],
        a: 1,
        why: 'در border-box عرض شامل content، padding و border است؛ پس کل جعبه ۳۰۰ پیکسل می‌ماند و چون border نداریم، محتوا ۲۶۰ پیکسل می‌شود (با border، محتوا کمتر از این بود).'
      }
    },
    {
      id: 'flexbox',
      title: 'Flexbox به‌صورت شهودی',
      mins: '۹',
      lvl: 'junior',
      summary: 'محور اصلی و عرضی، تراز کردن آیتم‌ها، رشد و کوچک شدن و الگوهای پرکاربردی مثل نوار بالا و کارت‌ها.',
      tags: ['css', 'flexbox', 'layout', 'justify-content', 'align-items'],
      sections: [
        {
          t: 'ذهنیت Flexbox: دو محور',
          h: '<p>Flexbox برای چیدمان <strong>یک‌بعدی</strong> (در یک ردیف یا یک ستون) طراحی شده. با <code>display: flex</code> روی ظرف، دو محور داریم:</p>' +
            '<ul>' +
            '<li><strong>محور اصلی (Main Axis):</strong> جهت <code>flex-direction</code> (پیش‌فرض `row`).</li>' +
            '<li><strong>محور عرضی (Cross Axis):</strong> عمود بر محور اصلی.</li>' +
            '</ul>' +
            '<p>در صفحه‌ی RTL، <code>row</code> از راست به چپ می‌رود! اگر می‌خواهی جهت را صریح کنی از <code>row-reverse</code> یا ویژگی‌های منطقی مثل <code>margin-inline-start</code> استفاده کن.</p>' +
            '<div class="table-wrap"><table><thead><tr><th>ویژگی ظرف</th><th>روی کدام محور</th><th>کار</th></tr></thead><tbody>' +
            '<tr><td><code>justify-content</code></td><td>اصلی</td><td>پخش آیتم‌ها: flex-start, center, space-between...</td></tr>' +
            '<tr><td><code>align-items</code></td><td>عرضی</td><td>تراز آیتم‌ها در یک خط</td></tr>' +
            '<tr><td><code>align-content</code></td><td>عرضی</td><td>تراز خطوط وقتی wrap فعال است</td></tr>' +
            '<tr><td><code>gap</code></td><td>هر دو</td><td>فاصله بین آیتم‌ها بدون margin</td></tr>' +
            '<tr><td><code>flex-wrap</code></td><td>—</td><td>شکستن خطوط وقتی جا کم است</td></tr>' +
            '</tbody></table></div>' +
            '<div class="callout"><span class="ci">💡</span><div><b>به‌جای محور فکر کن</b><p>بپرس: «آیتم‌ها کجا قرار بگیرند؟» → <code>justify</code>. «در امتداد عمود کجا قرار بگیرند؟» → <code>align</code>.</p></div></div>'
        },
        {
          t: 'آیتم‌ها: رشد، کوچک شدن و ترتیب',
          h: '<p>روی خود آیتم‌ها سه ویژگی مهم داریم:</p>' +
            '<pre data-lang="css"><code>.item {\n  flex-grow: 1;   /* اگر جا اضافه بود، چقدر بزرگ شود */\n  flex-shrink: 1; /* اگر جا کم بود، چقدر کوچک شود */\n  flex-basis: 200px; /* اندازه پایه قبل از رشد */\n}\n/* کوتاه‌نویسی: */\n.one { flex: 1 1 0%; }  /* همه هم‌اندازه و پرکننده */\n.fixed { flex: 0 0 auto; } /* اندازه خودش، نه رشد نه کوچک‌شدن */</code></pre>' +
            '<p><code>flex: 1</code> یعنی <code>flex: 1 1 0%</code>؛ آیتم‌ها از صفر شروع به تقسیم فضا می‌کنند. اگر می‌خواهی اندازه‌ی محتوا هم در تقسیم حساب شود از <code>flex: 1 1 auto</code> استفاده کن.</p>' +
            '<h3>دام کلاسیک: سرریز متن</h3>' +
            '<p>در Flex، آیتم‌ها به‌طور پیش‌فرض نمی‌خواهند از <code>min-content</code> کوچک‌تر شوند. برای اینکه متن بلند با <code>text-overflow: ellipsis</code> کوتاه شود، باید <code>min-width: 0</code> (در ستون flex: <code>min-height: 0</code>) بدهی:</p>' +
            '<pre data-lang="css"><code>.row { display: flex; gap: 12px; }\n.row .title {\n  flex: 1;\n  min-width: 0;            /* بدون این، ellipsis کار نمی‌کند */\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}</code></pre>'
        },
        {
          t: 'الگوهای روزمره',
          h: '<pre data-lang="css"><code>/* ۱) وسط‌چین کامل */\n.center { display: flex; align-items: center; justify-content: center; min-height: 100dvh; }\n\n/* ۲) نوار بالا: لوگو چپ، منو کنار آن */\n.navbar { display: flex; align-items: center; justify-content: space-between; gap: 16px; }\n\n/* ۳) سایدبار و محتوای اصلی (سایدبار ثابت، محتوا پرکننده) */\n.layout { display: flex; }\n.layout aside { flex: 0 0 260px; }\n.layout main { flex: 1; min-width: 0; }\n\n/* ۴) کارت با فوتر چسبیده به پایین */\n.card { display: flex; flex-direction: column; }\n.card .body { flex: 1; }\n\n/* ۵) ردیفی از چیپ‌ها که در صورت کمبود جا می‌شکنند */\n.tags { display: flex; flex-wrap: wrap; gap: 8px; }</code></pre>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تشخیص سریع</b><p>«کنار هم / در راستای محور» ← Flex. «شبکه‌ی دو بعدی، هم‌ترازی ردیف و ستون» ← Grid. برای فاصله‌ها همیشه اول <code>gap</code> را امتحان کن.</p></div></div>'
        }
      ],
      demo: 'flex-playground',
      demoNote: 'مقدارها را عوض کن و نتیجه را همان لحظه ببین.',
      quiz: {
        q: 'برای وسط‌چین کردن افقی و عمودی یک آیتم در Flex کدام ترکیب درست است؟',
        opts: ['justify-content: center و align-items: center', 'justify-content: middle و align-items: center', 'align-content: center تنها', 'text-align: center و vertical-align: middle'],
        a: 0,
        why: 'justify روی محور اصلی و align روی محور عرضی کار می‌کند؛ در حالت row همان افقی و عمودی می‌شوند.'
      }
    },
    {
      id: 'css-grid',
      title: 'Grid و چیدمان دوبعدی',
      mins: '۱۰',
      lvl: 'junior',
      summary: 'ستون‌ها و ردیف‌ها با fr و minmax، شبکه‌ی خودتنظیم با auto-fit، ناحیه‌های نام‌دار و انتخاب بین Grid و Flex.',
      tags: ['css', 'grid', 'layout', 'auto-fit', 'grid-template'],
      sections: [
        {
          t: 'Grid در یک نگاه',
          h: '<p>Grid برای چیدمان <strong>دوبعدی</strong> است؛ هم ردیف و هم ستون را با هم کنترل می‌کند. یک ظرف شبکه تعریف می‌کنی و آیتم‌ها را در خانه‌ها می‌گذاری.</p>' +
            '<pre data-lang="css"><code>.grid {\n  display: grid;\n  grid-template-columns: 240px 1fr;\n  grid-template-rows: auto 1fr auto;\n  gap: 16px;\n}\n\n/* واحد fr یعنی سهم از فضای باقی‌مانده */\n.equal { grid-template-columns: 1fr 2fr 1fr; }</code></pre>' +
            '<h3>repeat و minmax</h3>' +
            '<pre data-lang="css"><code>.cards {\n  display: grid;\n  gap: 16px;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n}\n/* auto-fit: ستون‌های خالی جمع می‌شوند و آیتم‌ها کشیده می‌شوند */\n.cards.fit { grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }</code></pre>' +
            '<p>این خط، شبکه‌ای واکنش‌گرا بدون مدیا کوئری می‌سازد: هر ستون حداقل ۲۴۰ پیکسل و حداکثر سهم مساوی دارد.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>auto-fit یا auto-fill؟</b><p><code>auto-fill</code> ستون‌های خالی را نگه می‌دارد و آیتم‌ها کشیده نمی‌شوند؛ <code>auto-fit</code> ستون‌های خالی را حذف می‌کند و آیتم‌ها پهن‌تر می‌شوند. برای کارت‌های محصول معمولاً <code>auto-fill</code> قشنگ‌تر است.</p></div></div>'
        },
        {
          t: 'ناحیه‌های نام‌دار و جای‌گذاری',
          h: '<p>با <code>grid-template-areas</code> می‌توانی چیدمان صفحه را مثل یک نقشه‌ی ASCII بنویسی. این روش برای لایه‌بندی صفحات (Layout) خیلی خواناست:</p>' +
            '<pre data-lang="css"><code>.page {\n  display: grid;\n  grid-template-columns: 220px 1fr;\n  grid-template-areas:\n    "header header"\n    "sidebar main"\n    "footer footer";\n  min-height: 100dvh;\n  gap: 12px;\n}\n.page > header { grid-area: header; }\n.page > aside  { grid-area: sidebar; }\n.page > main   { grid-area: main; }\n.page > footer { grid-area: footer; }\n\n@media (max-width: 720px) {\n  .page {\n    grid-template-columns: 1fr;\n    grid-template-areas: "header" "main" "sidebar" "footer";\n  }\n}</code></pre>' +
            '<h3>جای‌گذاری دقیق</h3>' +
            '<pre data-lang="css"><code>.featured {\n  grid-column: 1 / 3;  /* از خط ۱ تا خط ۳ */\n  grid-row: span 2;    /* دو ردیف جا بگیرد */\n}\n\n.grid {\n  grid-auto-rows: minmax(120px, auto); /* حداقل ارتفاع ردیف‌ها */\n  place-items: center;                  /* هم‌ترازی افقی و عمودی */\n}</code></pre>'
        },
        {
          t: 'Grid یا Flex؟ و نکات حرفه‌ای',
          h: '<ul>' +
            '<li><strong>Flex</strong> وقتی جهت چیدمان از محتوا می‌آید (نوار ابزار، چیپ‌ها، دکمه‌ها کنار هم).</li>' +
            '<li><strong>Grid</strong> وقتی چیدمان ساختار مشخصی دارد (داشبورد، گالری، لایه‌ی صفحه).</li>' +
            '<li>می‌توانی ترکیبشان کنی: یک ظرف Grid و داخل هر خانه یک Flex.</li>' +
            '<li><code>grid-auto-flow: dense</code> جاهای خالی را پر می‌کند، اما ترتیب بصری و DOM را به‌هم می‌ریزد؛ با احتیاط استفاده کن (دسترس‌پذیری).</li>' +
            '<li><code>subgrid</code> به آیتم‌های فرزند اجازه می‌دهد از شبکه‌ی والد ارث ببرند؛ برای کارت‌هایی که عنوان و محتوایشان باید هم‌تراز باشند عالی است.</li>' +
            '<li><code>grid-auto-flow: column</code> برای اسلایدرهای افقی یا نمودار گانت.</li>' +
            '</ul>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>آناتومی خطوط</b><p>در Grid خطوط شمرده می‌شوند، نه ستون‌ها؛ شبکه‌ی سه‌ستونی چهار خط عمودی دارد (خط ۱ تا ۴). <code>1 / -1</code> یعنی از اولین خط تا آخرین خط = تمام عرض.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام خط یک شبکه‌ی واکنش‌گرای خودتنظیم بدون مدیا کوئری می‌سازد؟',
        opts: ['grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))', 'grid-template-columns: 240px 240px 240px', 'display: flex; flex-wrap: wrap', 'grid-template-columns: 1fr 1fr 1fr 1fr'],
        a: 0,
        why: 'auto-fit به‌همراه minmax(240px, 1fr) تعداد ستون‌ها را بر اساس فضای موجود تنظیم می‌کند.'
      }
    },
    {
      id: 'responsive-design',
      title: 'واکنش‌گرایی و طراحی تطبیقی',
      mins: '۹',
      lvl: 'junior',
      summary: 'Mobile-first، مدیا کوئری‌ها، Container Queries، تایپوگرافی سیال با clamp و جزئیات RTL و لمس.',
      tags: ['responsive', 'media query', 'container query', 'clamp', 'rtl', 'mobile first'],
      sections: [
        {
          t: 'از کجا شروع کنیم؟ Mobile-First',
          h: '<p>واکنش‌گرایی یعنی یک رابط که در هر اندازه‌ای خوب کار کند. رویکرد <strong>Mobile-First</strong> یعنی اول برای کوچک‌ترین صفحه استایل می‌نویسی و بعد با <code>min-width</code> برای صفحه‌های بزرگ‌تر گسترش می‌دهی.</p>' +
            '<pre data-lang="css"><code>/* پایه: موبایل */\n.grid { display: grid; grid-template-columns: 1fr; gap: 12px; }\n\n/* تبلت به بالا */\n@media (min-width: 640px) {\n  .grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n/* دسکتاپ به بالا */\n@media (min-width: 1024px) {\n  .grid { grid-template-columns: repeat(3, 1fr); gap: 20px; }\n}</code></pre>' +
            '<p>چرا بهتر است؟ کد پایه سبک‌تر است، منطق «اضافه کردن» است نه «کم کردن»، و تجربه‌ی موبایل که اکثر کاربران با آن می‌آیند اولویت دارد.</p>' +
            '<h3>نقاط شکست را از کجا بیاوریم؟</h3>' +
            '<p>از محتوا، نه از دستگاه‌ها. اگر محصول «Apple» بفروشی، نقطه‌شکست iPad و iPhone مهم است؛ اگر نه، به اندازه‌ای که چیدمانت می‌شکند <code>min-width</code> بگذار. معمولاً ۶۴۰، ۷۶۸، ۱۰۲۴ و ۱۲۸۰ کافی‌اند.</p>'
        },
        {
          t: 'ابزارهای مدرن: clamp، Container Query و dvh',
          h: '<h3>تایپوگرافی سیال با clamp</h3>' +
            '<pre data-lang="css"><code>h1 {\n  /* حداقل 1.75rem، ترجیحاً 4vw، حداکثر 3rem */\n  font-size: clamp(1.75rem, 1rem + 3vw, 3rem);\n}\n.section { padding-block: clamp(2rem, 5vw, 5rem); }</code></pre>' +
            '<p>به‌جای پرش‌های ناگهانی در مدیا کوئری، اندازه پیوسته تغییر می‌کند.</p>' +
            '<h3>Container Queries</h3>' +
            '<p>مدیا کوئری به اندازه‌ی کل صفحه نگاه می‌کند؛ اما یک کامپوننت را نمی‌دانی در سایدبار قرار می‌گیرد یا در عرض کامل. Container Query به اندازه‌ی <strong>ظرف خودش</strong> واکنش نشان می‌دهد:</p>' +
            '<pre data-lang="css"><code>.card-wrap { container-type: inline-size; }\n\n@container (min-width: 420px) {\n  .card { display: flex; align-items: center; gap: 16px; }\n  .card img { width: 140px; }\n}</code></pre>' +
            '<p>این یعنی کامپوننت‌های واقعاً مستقل و قابل استفاده در هر جا.</p>' +
            '<h3>dvh برای موبایل</h3>' +
            '<p><code>100vh</code> در موبایل با ظاهر شدن نوار آدرس مشکل دارد. از <code>100dvh</code> استفاده کن تا ارتفاع همیشه با فضای واقعاً قابل مشاهده هماهنگ باشد.</p>'
        },
        {
          t: 'جزئیات RTL، لمس و تصاویر',
          h: '<ul>' +
            '<li><strong>ویژگی‌های منطقی:</strong> به‌جای <code>margin-left</code> از <code>margin-inline-start</code> و به‌جای <code>text-align: left</code> از <code>text-align: start</code> استفاده کن؛ سایت خودش با RTL/LTR هماهنگ می‌شود.</li>' +
            '<li><strong>هدف لمسی:</strong> دکمه‌ها حداقل ۴۴×۴۴ پیکسل باشند (حداقل ۲۴ در WCAG 2.2). فاصله‌ی کافی بین لینک‌های کوچک بگذار.</li>' +
            '<li><strong>ورودی‌ها:</strong> <code>font-size: 16px</code> یا بیشتر برای input تا iOS هنگام فوکوس زوم نکند.</li>' +
            '<li><strong>تصاویر:</strong> <code>max-width: 100%; height: auto;</code> روی تصاویر محتوا + <code>srcset</code> برای نسخه‌های متفاوت.</li>' +
            '<li><strong>hover نیست، چون لمس وجود ندارد:</strong> اطلاعات حیاتی را پشت <code>:hover</code> پنهان نکن؛ از <code>@media (hover: hover)</code> برای افکت‌های ماوسی استفاده کن.</li>' +
            '<li><strong>حالت‌های مختلف:</strong> <code>prefers-color-scheme</code> (تم سیستم)، <code>prefers-reduced-motion</code> (کاهش انیمیشن)، <code>prefers-contrast</code>.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تست واقعی</b><p>در DevTools حالت Device Toolbar را باز کن، بین ۳۲۰ تا ۱۹۲۰ پیکسل بکش، و صفحه را در ۲۰۰٪ زوم هم ببین. بعد با کیبورد Tab بزن و در حالت RTL/LTR هر دو بررسی کن.</p></div></div>'
        }
      ],
      quiz: {
        q: 'Container Query چه مزیتی بر Media Query دارد؟',
        opts: ['سریع‌تر است', 'بر اساس اندازه‌ی ظرف کامپوننت واکنش نشان می‌دهد، نه کل صفحه', 'فقط در موبایل کار می‌کند', 'جای Grid را می‌گیرد'],
        a: 1,
        why: 'کامپوننتی که در سایدبار و در عرض کامل استفاده می‌شود، با Container Query می‌تواند در هر محیطی شکل مناسب خودش را بگیرد.'
      }
    },
    {
      id: 'css-animation-architecture',
      title: 'انیمیشن، ترنزیشن و معماری CSS',
      mins: '۱۰',
      lvl: 'junior',
      summary: 'transition و keyframes، انیمیشن‌های روان، متغیرهای CSS، نام‌گذاری BEM، لایه‌ها و توکن‌های طراحی.',
      tags: ['css', 'animation', 'transition', 'bem', 'css variables', 'design tokens', 'architecture'],
      sections: [
        {
          t: 'Transition یا Animation؟',
          h: '<p><strong>Transition</strong> وقتی است که وضعیت عنصر عوض می‌شود (:hover، افزودن کلاس) و می‌خواهی تغییر نرم باشد. <strong>Animation</strong> با <code>@keyframes</code> وقتی است که می‌خواهی چند مرحله یا تکرار داشته باشی و به تغییر وضعیت وابسته نباشد.</p>' +
            '<pre data-lang="css"><code>.btn {\n  transition: transform .15s ease, background-color .2s ease;\n}\n.btn:hover { transform: translateY(-2px); }\n\n@keyframes pulse {\n  0%, 100% { opacity: 1; }\n  50% { opacity: .45; }\n}\n.skeleton { animation: pulse 1.4s ease-in-out infinite; }</code></pre>' +
            '<p>برای انیمیشن روان فقط <code>transform</code> و <code>opacity</code> را تغییر بده؛ بقیه ویژگی‌ها Layout یا Paint را دوباره اجرا می‌کنند.</p>' +
            '<pre data-lang="css"><code>/* در 1/3 زمان: سریع شروع، آرام تمام */\n.modal { animation: slideIn .3s cubic-bezier(.2, .8, .2, 1) both; }\n@keyframes slideIn { from { transform: translateY(12px); opacity: 0; } }\n\n@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: .01ms !important;\n    animation-iteration-count: 1 !important; /* وگرنه انیمیشن بی‌نهایت چشمک می‌زند */\n    transition-duration: .01ms !important;\n    scroll-behavior: auto !important;\n  }\n}</code></pre>' +
            '<div class="callout"><span class="ci">💡</span><div><b>سه قانون انیمیشن خوب</b><p>۱) کوتاه باشد (۱۵۰–۳۰۰ میلی‌ثانیه برای تعامل‌ها). ۲) هدفش کمک به فهم باشد نه خودنمایی. ۳) در حالت کاهش حرکت، خاموش یا کم شود.</p></div></div>'
        },
        {
          t: 'متغیرهای CSS، تم و توکن‌های طراحی',
          h: '<p>متغیرهای CSS (Custom Properties) پایه‌ی تم‌پذیری و طراحی سیستم‌مند هستند:</p>' +
            '<pre data-lang="css"><code>:root {\n  --color-bg: #fffaf6;\n  --color-ink: #1d1c1b;\n  --color-brand: #c46c48;\n  --radius: 12px;\n  --space-2: 8px;\n  --space-4: 16px;\n}\n[data-theme="dark"] {\n  --color-bg: #1a1817;\n  --color-ink: #ebe4de;\n}\n.card {\n  background: var(--color-bg);\n  color: var(--color-ink);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}</code></pre>' +
            '<p>نام‌گذاری معنایی داشته باش، نه ظاهری: <code>--color-brand</code> بهتر از <code>--orange</code> است؛ چون در تم تاریک هم معنی‌اش درست می‌ماند.</p>' +
            '<p>در جاوااسکریپت هم می‌توانی بخوانی و بنویسی: <code>el.style.setProperty("--x", "10px")</code>. مثلاً برای موقعیت نشانگر ماوس یا پیشرفت اسکرول.</p>' +
            '<h3>Nesting و لایه‌ها</h3>' +
            '<pre data-lang="css"><code>/* CSS تو در تو (پشتیبانی همه مرورگرهای مدرن) */\n.card {\n  padding: 16px;\n  & .title { font-weight: 700; }\n  &:hover { border-color: var(--color-brand); }\n}\n\n/* کنترل ترتیب آبشار بدون بالا بردن specificity */\n@layer base, components, utilities;\n@layer utilities { .hidden { display: none; } }</code></pre>'
        },
        {
          t: 'معماری CSS: از آشفتگی به نظم',
          h: '<h3>سه رویکرد رایج</h3>' +
            '<ul>' +
            '<li><strong>BEM (Block, Element, Modifier):</strong> نام‌گذاری صریح و مستقل از ساختار. <code>.card</code>، <code>.card__title</code>، <code>.card--featured</code>. مزیت: قابل پیش‌بینی بودن، عیب: نام‌های طولانی.</li>' +
            '<li><strong>CSS ماژولار (CSS Modules):</strong> در React/Vite، هر فایل جدا و کلاس‌ها هش می‌شوند؛ دیگر نگران تداخل نام نیستی.</li>' +
            '<li><strong>Utility-First (Tailwind و مشابه):</strong> ترکیب کلاس‌های کوچک در HTML. مزیت: سرعت و یکدستی؛ عیب: شلوغی HTML و نیاز به کامپوننت‌سازی.</li>' +
            '</ul>' +
            '<p>هیچ‌کدام «بهترین» مطلق نیست. پروژه‌های کوچک با CSS ساده و متغیرها راه می‌افتند؛ تیم‌های بزرگ اغلب ترکیبی از توکن‌ها + کامپوننت‌های مشترک + utility برای استثناها استفاده می‌کنند.</p>' +
            '<pre data-lang="css"><code>/* ساختار پوشه‌ها یک پیشنهاد رایج */\nstyles/\n  tokens.css       /* رنگ، فاصله، تایپوگرافی */\n  base.css         /* reset و استایل‌های پایه */\n  layout.css       /* کانتینر، گریدهای اصلی */\n  components/      /* هر کامپوننت یک فایل */\n  utilities.css</code></pre>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>اصل طلایی</b><p>هرچه انتخابگر کم‌عمق‌تر و وابستگی‌اش به HTML کمتر باشد، نگه‌داری‌اش راحت‌تر است. کلاس‌ها را طوری بنویس که با جابه‌جا شدن کامپوننت در صفحه، استایلش نشکند.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای انیمیشن روان‌تر، کدام ویژگی‌ها را تغییر می‌دهی؟',
        opts: ['width و height', 'top و left', 'transform و opacity', 'margin و padding'],
        a: 2,
        why: 'transform و opacity در مرحله‌ی Composite روی GPU اعمال می‌شوند و Layout و Paint را دوباره اجرا نمی‌کنند.'
      }
    },
{
      id: 'css-modern-features',
      title: 'CSS مدرن: متغیرها، :has()، Container Queries و Nesting',
      mins: '۹',
      lvl: 'mid',
      summary: 'قابلیت‌هایی که CSS را از یک زبان استایل ساده به ابزاری قدرتمند تبدیل کرده‌اند: Custom Properties، انتخابگرهای مدرن، Container Queries، منطق رنگ و ویژگی‌های منطقی.',
      tags: ['css variables', 'has', 'container queries', 'nesting', 'clamp', 'logical properties', 'dark mode'],
      sections: [
        {
          t: 'CSS Custom Properties (متغیرها)',
          h: '<p>متغیرهای CSS در زمان اجرا محاسبه می‌شوند، از ارث‌بری پیروی می‌کنند و با JavaScript قابل تغییرند. پایه‌ی هر Design System و تم تاریک/روشن‌اند.</p>' +
            '<pre data-lang="css"><code>:root {\n  --brand: #d6744a;\n  --bg: #fef4ec;\n  --text: #2b1d16;\n  --space: 1rem;\n}\n\n[data-theme="dark"] {\n  --bg: #1b1410;\n  --text: #f5ebe3;\n}\n\n.card {\n  background: var(--bg);\n  color: var(--text);\n  padding: var(--space, 1rem); /* مقدار جایگزین */\n  border: 1px solid color-mix(in srgb, var(--brand) 30%, transparent);\n}</code></pre>' +
            '<ul>' +
            '<li><strong>برخلاف متغیر Sass</strong> در مرورگر زنده‌اند: با تغییر <code>data-theme</code> روی html همه‌چیز فوراً عوض می‌شود.</li>' +
            '<li><strong>دامنه:</strong> متغیر روی هر عنصر تعریف شود فقط برای همان عنصر و فرزندانش معتبر است؛ برای تم‌های محلی یا کامپوننت‌ها عالی است.</li>' +
            '<li><strong>مقدار جایگزین:</strong> <code>var(--x, fallback)</code> وقتی متغیر تعریف نشده باشد.</li>' +
            '<li><strong>در SVG و Canvas:</strong> می‌توانی مقدار متغیر را با <code>getComputedStyle</code> بخوانی و در کد استفاده کنی.</li>' +
            '</ul>'
        },
        {
          t: 'انتخابگرها و توابع تازه',
          h: '<ul>' +
            '<li><strong>:has()</strong> — «والد» انتخاب می‌شود: <code>.card:has(img.error) { border-color: red; }</code>. حالا خیلی از کارهای JS برای تغییر استایل والد لازم نیست.</li>' +
            '<li><strong>:is() و :where()</strong> — گروه‌بندی انتخابگرها با اختلاف specificity؛ <code>:where()</code> وزن صفر دارد و برای resetها عالی است: <code>:where(h1, h2, h3) { margin: 0; }</code>.</li>' +
            '<li><strong>color-mix() و رنگ‌های مدرن</strong> — ساختن سایه و حالت‌های hover از یک رنگ برند: <code>color-mix(in oklab, var(--brand) 80%, white)</code>؛ رنگ‌های <code>oklch()</code> روشنایی ادراکی یکنواخت‌تری می‌دهند.</li>' +
            '<li><strong>clamp()</strong> — اندازه‌ی روان بدون Media Query: <code>font-size: clamp(1rem, 0.8rem + 1vw, 1.5rem)</code>.</li>' +
            '<li><strong>aspect-ratio</strong> — حفظ نسبت بدون padding hack؛ <code>aspect-ratio: 16 / 9</code>.</li>' +
            '<li><strong>ویژگی‌های منطقی</strong> — <code>margin-inline-start</code>، <code>padding-block</code>، <code>inset-inline</code> به‌جای left/right تا طرح در RTL و LTR بدون درد کار کند.</li>' +
            '<li><strong>scroll-behavior، scroll-snap و :focus-visible</strong> برای اسکرول نرم، چسبیدن کارت‌ها و حلقه‌ی فوکوس فقط برای کیبورد.</li>' +
            '</ul>'
        },
        {
          t: 'Container Queries، Nesting و @layer',
          h: '<h3>Container Queries: واکنش به اندازه‌ی والد، نه صفحه</h3>' +
            '<pre data-lang="css"><code>.card-wrap { container-type: inline-size; }\n\n@container (min-width: 420px) {\n  .card { display: grid; grid-template-columns: 120px 1fr; }\n}</code></pre>' +
            '<p>کامپوننت را یک بار می‌نویسی و در سایدبار باریک یا محتوای پهن، خودش را تطبیق می‌دهد. این همان چیزی است که Media Query نمی‌تواند بدهد.</p>' +
            '<h3>Nesting بومی</h3>' +
            '<pre data-lang="css"><code>.nav {\n  display: flex;\n  & a { color: inherit; }\n  &:hover { background: var(--hover); }\n  @media (max-width: 640px) { display: none; }\n}</code></pre>' +
            '<p>نستینگ بومی CSS حالا در همه‌ی مرورگرهای مدرن پشتیبانی می‌شود و لازم نیست همیشه برای آن به Sass پناه ببری.</p>' +
            '<h3>@layer، @supports و @starting-style</h3>' +
            '<ul>' +
            '<li><strong>@layer:</strong> ترتیب وزن استایل‌ها را صریح می‌کند: <code>@layer reset, base, components, utilities;</code>؛ در قوانین عادی، layer بعدی بر قبلی برنده است، مستقل از specificity. دو استثنا را یادت باشد: استایل بدون لایه از استایل لایه‌دار عادی قوی‌تر است و در <code>!important</code> ترتیب لایه‌ها برعکس می‌شود.</li>' +
            '<li><strong>@supports:</strong> استفاده‌ی امن از قابلیت‌های تازه: <code>@supports (display: grid) { ... }</code>.</li>' +
            '<li><strong>@starting-style:</strong> انیمیشن ورود عناصری که تازه نمایش داده می‌شوند (مثل dialog و popover).</li>' +
            '<li><strong>popover و dialog بومی:</strong> مودال‌ها و منوها را با HTML و CSS بدون کتابخانه هم می‌شود ساخت.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین عملی</b><p>یک کارت محصول بساز که در عرض ۳۰۰ و ۶۰۰ پیکسل چیدمانش عوض شود، فقط با Container Query. سپس یک متغیر <code>--brand</code> تعریف کن و با عوض کردن آن در DevTools ببین همه‌ی اجزا هماهنگ تغییر کنند.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام انتخابگر به تو اجازه می‌دهد والدی را انتخاب کنی که داخلش عنصری با کلاس مشخص وجود دارد؟',
        opts: [':where()', ':has()', ':is()', ':host()'],
        a: 1,
        why: ':has() یک «شبه‌کلاس والد» است؛ مثلاً .form:has(input:invalid) فرمی را انتخاب می‌کند که ورودی نامعتبر دارد.'
      }
    },
    {
      id: 'css-tooling-methodologies',
      title: 'ابزارهای CSS: Sass، PostCSS، Tailwind و متدولوژی‌ها',
      mins: '۹',
      lvl: 'mid',
      summary: 'چه زمانی پیش‌پردازنده لازم است، PostCSS چه می‌کند، Tailwind چه چیزی را حل می‌کند و کدام متدولوژی نام‌گذاری در تیم‌های بزرگ جواب می‌دهد.',
      tags: ['sass', 'postcss', 'tailwind', 'bem', 'css modules', 'css-in-js', 'design tokens'],
      sections: [
        {
          t: 'پیش‌پردازنده‌ها: Sass و کمتر از آن',
          h: '<p>پیش‌پردازنده کدی می‌نویسد که به CSS کامپایل می‌شود. Sass هنوز محبوب‌ترین است: متغیر (که با Custom Properties جایگزین شده)، نستینگ (که حالا بومی است)، mixin، تابع و <code>@use</code> برای ماژول‌ها.</p>' +
            '<pre data-lang="scss"><code>@use "sass:math";\n\n@mixin button($bg) {\n  background: $bg;\n  border-radius: 8px;\n  padding: 8px 16px;\n  &:hover { filter: brightness(0.95); }\n}\n\n.btn-primary { @include button(#d6744a); }</code></pre>' +
            '<ul>' +
            '<li><strong>مزیت باقی‌مانده‌ی Sass:</strong> mixinها و حلقه‌های <code>@each</code>/<code>@for</code> برای تولید کلاس‌های تکراری (مثل فاصله‌ها یا ستون‌های گرید).</li>' +
            '<li><strong>PostCSS:</strong> CSS را با پلاگین‌ها پردازش می‌کند: autoprefixer (پیشوند مرورگرها)، cssnano (فشرده‌سازی) و پلاگین‌های مدرن‌سازی. Vite وقتی کانفیگ PostCSS در پروژه باشد آن را به کار می‌گیرد.</li>' +
            '<li><strong>Lightning CSS:</strong> جایگزین سریع‌تر و نوشته‌شده به Rust که نستینگ، تبدیل واحدها و فشرده‌سازی را انجام می‌دهد.</li>' +
            '</ul>'
        },
        {
          t: 'Tailwind و Utility-First',
          h: '<p>در رویکرد Utility-First، به‌جای نوشتن کلاس‌های معنایی، از کلاس‌های کوچک تک‌کاره استفاده می‌کنی: <code>flex items-center gap-2 px-4 py-2</code>.</p>' +
            '<pre data-lang="html"><code>&lt;button class="rounded-lg bg-orange-600 px-4 py-2 text-sm font-bold text-white hover:bg-orange-700 disabled:opacity-50"&gt;\n  افزودن به سبد\n&lt;/button&gt;</code></pre>' +
            '<ul>' +
            '<li><strong>مزیت‌ها:</strong> دیگر اسم نمی‌سازی، CSS کلاس‌های استفاده‌نشده تولید نمی‌شود و فقط کلاس‌های استفاده‌شده به‌همراه preflight و CSS پایه در باندل می‌روند، تغییر طراحی سریع است و همه‌ی تیم یک زبان مشترک دارند.</li>' +
            '<li><strong>معایب:</strong> HTML طولانی می‌شود، منطق شرطی به رشته‌های کلاس می‌آید و کامپوننت‌سازی و ابزارهایی مثل <code>cva</code> یا <code>tailwind-merge</code> لازم می‌شود.</li>' +
            '<li><strong>وقتی کامپوننت‌های خودت را می‌سازی:</strong> کلاس‌های تکراری را در یک کامپوننت (React یا با <code>@apply</code>) جمع کن.</li>' +
            '<li><strong>پیکربندی:</strong> رنگ‌ها، فاصله‌ها و فونت‌ها را در theme به‌عنوان Design Token تعریف کن؛ نه مقدار جادویی پراکنده.</li>' +
            '</ul>'
        },
        {
          t: 'متدولوژی‌ها و کپسوله‌سازی استایل',
          h: '<ul>' +
            '<li><strong>BEM:</strong> <code>block__element--modifier</code>؛ نام‌گذاری صریح که تداخل و specificity را کنترل می‌کند. هنوز در تیم‌های Sassمحور رایج است.</li>' +
            '<li><strong>CSS Modules:</strong> نام کلاس‌ها در بیلد هش می‌شوند (<code>card_x7f2</code>) و هر کامپوننت استایل کپسوله دارد؛ ساده و بدون وابستگی زمان اجرا.</li>' +
            '<li><strong>CSS-in-JS (styled-components، Emotion):</strong> استایل کنار کامپوننت و وابسته به prop. انعطاف بالا، ولی هزینه‌ی زمان اجرا و پیچیدگی SSR دارد؛ امروزه بیشتر به‌سمت CSS Modules، Zero-runtime (vanilla-extract) و Tailwind رفته‌اند.</li>' +
            '<li><strong>Design Tokens:</strong> لایه‌ی مشترک رنگ، فاصله، تایپوگرافی و شعاع بین Figma، CSS و کد؛ معمولاً به‌صورت متغیر CSS تولید و در تم‌ها استفاده می‌شود.</li>' +
            '<li><strong>مقیاس‌پذیری:</strong> برای هر انتخاب، از خودت بپرس «وقتی پروژه دو برابر شد چه می‌شود؟» — کپسوله‌سازی و توکن‌ها مهم‌تر از کوتاه‌نویسی‌اند.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>اشتباه رایج</b><p>ترکیب بی‌قاعده‌ی همه‌ی رویکردها (BEM + Tailwind + CSS-in-JS در یک پروژه) هزینه‌ی یادگیری و نگهداشت را چند برابر می‌کند. یک رویکرد را انتخاب کن و کنار آن فقط برای موارد خاص استثنا بگذار.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام گزینه درست‌ترین توضیح درباره‌ی Tailwind است؟',
        opts: ['یک پیش‌پردازنده‌ی CSS مثل Sass است', 'در بیلد فقط کلاس‌هایی را تولید می‌کند که در کد استفاده شده‌اند', 'برای اجرا به زمان اجرای جاوااسکریپت در مرورگر نیاز دارد', 'فقط با React کار می‌کند'],
        a: 1,
        why: 'Tailwind در زمان بیلد کد را اسکن می‌کند و CSS کلاس‌های استفاده‌شده را به‌همراه preflight و CSS پایه در خروجی می‌گذارد؛ برای همین حجم خروجی معمولاً کوچک می‌ماند.'
      }
    }
  ]
});
