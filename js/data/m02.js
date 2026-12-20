(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'html',
  num: '۰۲',
  title: 'HTML و دسترس‌پذیری',
  desc: 'ساختار معنایی سند، فرم‌ها، دسترس‌پذیری برای همه، سئوی فنی و رسانه‌ها؛ پایه‌ای که کیفیت کل سایت روی آن سوار می‌شود.',
  lessons: [
    {
      id: 'semantic-html',
      title: 'HTML معنایی و ساختار سند',
      mins: '۸',
      lvl: 'junior',
      summary: 'چرا تگ‌های معنایی مهم‌تر از div هستند؟ ساختار درست صفحه، سلسله‌مراتب عنوان‌ها و تفاوت element، attribute و property.',
      tags: ['html', 'semantic', 'aria', 'dom', 'headings'],
      sections: [
        {
          t: 'ساختار سند',
          h: '<p>هر صفحه یک اسکلت استاندارد دارد. مرورگر بر اساس این ساختار تصمیم می‌گیرد صفحه را چطور نمایش دهد، ایندکس کند و به ابزارهای کمکی (مثل صفحه‌خوان) معرفی کند.</p>' +
            '<pre data-lang="html"><code>&lt;!doctype html&gt;\n&lt;html lang="fa" dir="rtl"&gt;\n&lt;head&gt;\n  &lt;meta charset="UTF-8"&gt;\n  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;\n  &lt;title&gt;فروشگاه من&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;header&gt;...&lt;/header&gt;\n  &lt;main&gt;...&lt;/main&gt;\n  &lt;footer&gt;...&lt;/footer&gt;\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>' +
            '<ul>' +
            '<li><code>lang</code> و <code>dir</code> را جدی بگیر؛ برای سایت فارسی <code>lang="fa" dir="rtl"</code> ضروری است.</li>' +
            '<li><code>meta charset</code> باید در ۱۰۲۴ بایت اول سند بیاید؛ در عمل آن را اولین تگ <code>head</code> بگذار تا حروف فارسی درست نمایش داده شوند.</li>' +
            '<li><code>title</code> در تب مرورگر، نتایج گوگل و بوکمارک دیده می‌شود؛ برای هر صفحه یکتا باشد.</li>' +
            '<li>در هر صفحه فقط یک <code>main</code> وجود دارد.</li>' +
            '</ul>'
        },
        {
          t: 'تگ‌های معنایی: به محتوا معنا بده',
          h: '<p><code>div</code> و <code>span</code> معنایی ندارند. HTML تگ‌هایی دارد که هم به کاربر، هم به مرورگر و هم به ابزارهای کمکی می‌گویند «این بخش چیست»:</p>' +
            '<div class="table-wrap"><table><thead><tr><th>تگ</th><th>کاربرد</th></tr></thead><tbody>' +
            '<tr><td><code>header</code> / <code>footer</code></td><td>سربرگ و پابرگ بخش یا صفحه</td></tr>' +
            '<tr><td><code>nav</code></td><td>مجموعه لینک‌های ناوبری</td></tr>' +
            '<tr><td><code>main</code></td><td>محتوای اصلی صفحه</td></tr>' +
            '<tr><td><code>article</code></td><td>محتوای مستقل (پست، کارت محصول)</td></tr>' +
            '<tr><td><code>section</code></td><td>بخش موضوعی با عنوان</td></tr>' +
            '<tr><td><code>aside</code></td><td>محتوای مکمل (سایدبار)</td></tr>' +
            '<tr><td><code>button</code> / <code>a</code></td><td>کنش درون‌صفحه‌ای در برابر پیمایش به آدرس</td></tr>' +
            '<tr><td><code>ul</code> / <code>ol</code> / <code>li</code></td><td>فهرست‌ها؛ نه دیوهای پشت‌سرهم</td></tr>' +
            '</tbody></table></div>' +
            '<pre data-lang="html"><code>&lt;!-- بد --&gt;\n&lt;div class="nav" onclick="goHome()"&gt;خانه&lt;/div&gt;\n\n&lt;!-- خوب --&gt;\n&lt;nav aria-label="اصلی"&gt;\n  &lt;a href="/"&gt;خانه&lt;/a&gt;\n&lt;/nav&gt;</code></pre>' +
            '<div class="callout"><span class="ci">💡</span><div><b>چرا مهم است؟</b><p>لینک با <code>a</code> با Ctrl+کلیک در تب جدید باز می‌شود، با کیبورد کار می‌کند و برای موتور جستجو قابل فهم است. دکمه با <code>div</code> هیچ‌کدام را ندارد و باید دستی شبیه‌سازی کنی.</p></div></div>'
        },
        {
          t: 'سلسله‌مراتب عنوان‌ها و attributeها',
          h: '<h3>قانون H1 تا H6</h3>' +
            '<p>عنوان‌ها ساختار محتوا را می‌سازند. در هر صفحه معمولاً یک <code>h1</code> است و بعد از آن <code>h2</code>، <code>h3</code> و... به ترتیب؛ از <code>h2</code> به <code>h4</code> نپر.</p>' +
            '<h3>attribute، property و dataset</h3>' +
            '<p>در HTML <strong>attribute</strong> می‌نویسی (<code>value="سلام"</code>)، در DOM جاوااسکریپت <strong>property</strong> را می‌خوانی (<code>input.value</code>). این‌ها همیشه یکی نیستند: <code>type</code>، <code>href</code> و <code>checked</code> تفاوت‌های ظریفی دارند. برای داده‌های سفارشی از <code>data-*</code> استفاده کن که در JS با <code>el.dataset.userId</code> در دسترس است.</p>' +
            '<pre data-lang="html"><code>&lt;button data-action="delete" data-id="42"&gt;حذف&lt;/button&gt;\n&lt;script&gt;\n  // el.dataset.action === "delete"\n&lt;/script&gt;</code></pre>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین</b><p>یک صفحه را باز کن و در تب Elements با ابزار Accessibility ساختار درخت دسترس‌پذیری را ببین. اگر همه‌جا فقط <code>div</code> باشد، این درخت تقریباً خالی است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای باز کردن یک صفحه‌ی دیگر در تب جدید، کدام عنصر درست است؟',
        opts: ['div با onclick', 'button با onclick', 'a با href', 'span با role="link"'],
        a: 2,
        why: 'تگ a با href ناوبری واقعی می‌سازد: Ctrl+کلیک، دکمه‌ی میانی ماوس، منوی مرورگر و صفحه‌خوان همه به‌طور رایگان کار می‌کنند.'
      }
    },
    {
      id: 'forms-validation',
      title: 'فرم‌ها و اعتبارسنجی',
      mins: '۹',
      lvl: 'junior',
      summary: 'فرم‌ها مرز بین کاربر و داده هستند. ورودی‌های درست، برچسب‌های متصل، اعتبارسنجی مرورگر و تجربه‌ی خطای خوب.',
      tags: ['form', 'input', 'validation', 'label', 'constraint validation'],
      sections: [
        {
          t: 'اجزای یک فرم خوب',
          h: '<p>فرم از <code>form</code> و کنترل‌هایی مثل <code>input</code>، <code>select</code>، <code>textarea</code> و <code>button</code> ساخته می‌شود. سه قانون پایه:</p>' +
            '<ol>' +
            '<li>هر ورودی یک <code>label</code> متصل داشته باشد (با <code>for</code> برابر <code>id</code> یا با wrap کردن).</li>' +
            '<li>نوع ورودی را درست انتخاب کن: <code>email</code>، <code>tel</code>، <code>number</code>، <code>password</code>، <code>date</code>، <code>search</code>. کیبورد موبایل و رفتار مرورگر خودش تنظیم می‌شود.</li>' +
            '<li>دکمه‌ی ثبت باید <code>type="submit"</code> باشد و دکمه‌های دیگر <code>type="button"</code> تا فرم ناخواسته ارسال نشود.</li>' +
            '</ol>' +
            '<pre data-lang="html"><code>&lt;form id="signup" novalidate&gt;\n  &lt;label for="email"&gt;ایمیل&lt;/label&gt;\n  &lt;input id="email" name="email" type="email" autocomplete="email" required&gt;\n  &lt;button type="submit"&gt;ثبت‌نام&lt;/button&gt;\n&lt;/form&gt;</code></pre>' +
            '<p><code>autocomplete</code> درست، پر کردن فرم را برای کاربر راحت‌تر می‌کند. <code>name</code> هم برای ارسال داده ضروری است.</p>'
        },
        {
          t: 'اعتبارسنجی: مرورگر + جاوااسکریپت',
          h: '<p>مرورگر اعتبارسنجی پایه را با attributeها انجام می‌دهد: <code>required</code>، <code>minlength</code>، <code>maxlength</code>، <code>pattern</code>، <code>min</code>، <code>max</code> و <code>type</code>.</p>' +
            '<pre data-lang="html"><code>&lt;input type="tel" pattern="09[0-9]{9}" title="شماره موبایل ۱۱ رقمی" required&gt;\n&lt;input type="password" minlength="8" required&gt;</code></pre>' +
            '<p>اعتبارسنجی مرورگر برای تجربه‌ی کاربری خوب است، اما امنیت نیست: هر کسی می‌تواند فرم را دور بزند. <strong>اعتبارسنجی واقعی همیشه سمت سرور هم انجام می‌شود.</strong></p>' +
            '<p>برای کنترل بیشتر، فرم را با <code>novalidate</code> خاموش کن و از Constraint Validation API استفاده کن:</p>' +
            '<pre data-lang="js"><code>const form = document.querySelector("#signup");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  if (!form.checkValidity()) {\n    form.reportValidity(); // پیام‌های بومی مرورگر\n    return;\n  }\n  const data = new FormData(form);\n  // ارسال با fetch(...)\n});</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>اشتباه رایج</b><p>خطاها را فقط با رنگ قرمز نشان نده. متن خطا کنار همان فیلد بنویس و با <code>aria-describedby</code> به آن وصل کن. رنگ به‌تنهایی برای همه قابل تشخیص نیست.</p></div></div>'
        },
        {
          t: 'تجربه‌ی خطا و جزئیات حرفه‌ای',
          h: '<ul>' +
            '<li><strong>متن خطای روشن:</strong> «ایمیل باید شامل @ باشد» بهتر از «ورودی نامعتبر است».</li>' +
            '<li><strong>اعتبارسنجی در زمان مناسب:</strong> موقع تایپ بیش از حد سخت‌گیر نباش؛ هنگام ترک فیلد (blur) یا بعد از ارسال، خطا را نشان بده.</li>' +
            '<li><strong>دکمه را غیرفعال نکن:</strong> بهتر است کاربر خطا را ببیند تا گیج شود چرا دکمه کار نمی‌کند. اگر غیرفعال می‌کنی، دلیلش را بنویس.</li>' +
            '<li><strong>حالت‌های ارسال:</strong> دکمه را در حال ارسال غیرفعال و متن آن را عوض کن و از ارسال دوباره جلوگیری کن.</li>' +
            '<li><strong>مدیریت خطای سرور:</strong> خطای ۴۲۲ یا پیام‌های برگشتی را به فیلد مربوطه وصل کن.</li>' +
            '<li><strong>فرم‌های چندمرحله‌ای:</strong> داده‌ی هر مرحله را در state نگه دار؛ در صورت خطا کاربر نباید همه‌چیز را از اول پر کند.</li>' +
            '</ul>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>نکته امنیتی</b><p>هرگز خروجی کاربر را با <code>innerHTML</code> داخل صفحه نگذار؛ برای متن از <code>textContent</code> استفاده کن تا جلوی XSS گرفته شود.</p></div></div>'
        }
      ],
      quiz: {
        q: 'اعتبارسنجی سمت کلاینت چه نقشی دارد؟',
        opts: ['برای امنیت کافی است', 'فقط تجربه کاربری را بهتر می‌کند و باید سمت سرور هم تکرار شود', 'جای اعتبارسنجی سرور را می‌گیرد', 'فقط برای فرم‌های ورود لازم است'],
        a: 1,
        why: 'کاربر می‌تواند درخواست را دستی بفرستد یا اعتبارسنجی را دور بزند؛ پس اعتبارسنجی سرور همیشه لازم است.'
      }
    },
    {
      id: 'accessibility',
      title: 'دسترس‌پذیری (a11y)',
      mins: '۱۰',
      lvl: 'junior',
      summary: 'دسترس‌پذیری یعنی سایت برای همه کار کند: با کیبورد، با صفحه‌خوان، با کنتراست کم و در هر شرایطی. اصول، ابزارها و الگوهای عملی.',
      tags: ['a11y', 'accessibility', 'aria', 'keyboard', 'screen reader', 'wcag'],
      sections: [
        {
          t: 'چرا و برای چه کسی؟',
          h: '<p>طبق برآورد WHO حدود ۱۶٪ جمعیت جهان ناتوانی قابل‌توجه دارند و جدا از آن، ناتوانی موقت یا موقعیتی هم هست: دست شکسته، یا کسی که در نور آفتاب با گوشی کار می‌کند. دسترس‌پذیری فقط «کار خیر» نیست؛ بخشی از کیفیت محصول است.</p>' +
            '<h3>اصول POUR</h3>' +
            '<ul>' +
            '<li><strong>Perceivable (قابل ادراک):</strong> اطلاعات باید با حواس مختلف در دسترس باشد؛ متن جانشین تصویر، زیرنویس ویدیو، کنتراست کافی.</li>' +
            '<li><strong>Operable (قابل استفاده):</strong> همه‌چیز با کیبورد و ماوس کار کند، زمان کافی برای تعامل باشد و فوکوس دیده شود.</li>' +
            '<li><strong>Understandable (قابل فهم):</strong> متن روشن، رفتار قابل پیش‌بینی و پیام خطای راهنما.</li>' +
            '<li><strong>Robust (مقاوم):</strong> با مرورگرها و فناوری‌های کمکی مختلف کار کند؛ HTML درست پایه‌ی این مقاومت است.</li>' +
            '</ul>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قاعده اول ARIA</b><p>«تا وقتی می‌توانی از HTML بومی استفاده کن، ARIA استفاده نکن.» <code>button</code> بهتر از <code>div role="button"</code> است، چون کیبورد، فوکوس و صفحه‌خوان را رایگان دارد.</p></div></div>'
        },
        {
          t: 'الگوهای عملی که هر روز لازم می‌شود',
          h: '<h3>۱) تصاویر</h3>' +
            '<pre data-lang="html"><code>&lt;img src="chart.png" alt="فروش ماهانه از فروردین تا خرداد ۳۰٪ رشد داشت"&gt;\n&lt;img src="divider.svg" alt=""&gt;  &lt;!-- تزئینی: alt خالی --&gt;</code></pre>' +
            '<h3>۲) فوکوس و کیبورد</h3>' +
            '<ul>' +
            '<li>هرگز <code>outline: none</code> بدون جایگزین نگذار؛ <code>:focus-visible</code> را استایل بده.</li>' +
            '<li>ترتیب Tab باید منطقی باشد؛ از <code>tabindex</code> مثبت استفاده نکن.</li>' +
            '<li>مودال‌ها باید فوکوس را داخل خودشان نگه دارند (Focus Trap) و با Esc بسته شوند.</li>' +
            '<li>منوی کشویی باید با Enter/Space باز و با کلیدهای جهت‌نما پیمایش شود.</li>' +
            '</ul>' +
            '<h3>۳) محتوای پویا</h3>' +
            '<p>وقتی داده‌ای بدون تغییر صفحه اضافه می‌شود (پیام موفقیت، تعداد آیتم‌های سبد خرید)، با <code>aria-live</code> به صفحه‌خوان خبر بده. ناحیه‌ی live باید از قبل و خالی در DOM باشد و بعد متن داخلش عوض شود تا اعلان مطمئن باشد:</p>' +
            '<pre data-lang="html"><code>&lt;!-- از اول صفحه، خالی در DOM هست --&gt;\n&lt;div id="cart-status" aria-live="polite" role="status"&gt;&lt;/div&gt;\n\n&lt;script&gt;\n  // بعد از افزودن به سبد، فقط متن را عوض کن:\n  document.getElementById("cart-status").textContent = "سبد خرید به‌روز شد";\n&lt;/script&gt;</code></pre>' +
            '<h3>۴) کنتراست و اندازه</h3>' +
            '<p>حداقل کنتراست متن معمولی ۴.۵ به ۱ و متن بزرگ ۳ به ۱ است (WCAG AA). اندازه‌ی متن را با <code>rem</code> بده تا با تنظیمات مرورگر بزرگ شود و تا جای ممکن روی hover تنها تکیه نکن.</p>'
        },
        {
          t: 'ابزارها و بررسی نهایی',
          h: '<ul>' +
            '<li><strong>Lighthouse (بخش Accessibility):</strong> بررسی خودکار سریع؛ عدد ۱۰۰ به‌معنای کامل بودن نیست.</li>' +
            '<li><strong>axe DevTools:</strong> افزونه‌ای دقیق‌تر برای پیدا کردن مشکلات رایج.</li>' +
            '<li><strong>NVDA / VoiceOver:</strong> با صفحه‌خوان واقعی صفحه را گوش کن؛ تجربه‌ای که هیچ ابزاری جای آن را نمی‌گیرد.</li>' +
            '<li><strong>تست کیبورد:</strong> ماوس را کنار بگذار و فقط با Tab و Enter کل مسیر اصلی را طی کن.</li>' +
            '<li><strong>صفحه‌خوان داخلی DevTools:</strong> در تب Elements ← Accessibility می‌توانی نام و نقش درست را ببینی.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">✅</span><div><b>چک‌لیست سریع قبل از تحویل هر کامپوننت</b><p>با کیبورد کار می‌کند؟ فوکوس دیده می‌شود؟ نقش و نام درست دارد؟ تصاویر alt دارند؟ فرم‌ها label دارند؟ خطاها با متن توضیح داده شده‌اند؟</p></div></div>' +
            '<p>در مصاحبه‌های سینیور، سؤال «دسترس‌پذیری را چطور در تیم جا می‌اندازید؟» رایج است. جواب خوب: در Definition of Done تیم، در کامپوننت‌های مشترک (Design System)، در تست‌های خودکار و در بازبینی کد.</p>'
        }
      ],
      quiz: {
        q: 'کدام جمله درباره‌ی ARIA درست است؟',
        opts: ['همیشه بهتر است به‌جای HTML بومی از ARIA استفاده کنیم', 'ARIA رفتار کیبورد و عملکرد را خودش اضافه می‌کند', 'تا وقتی عنصر HTML بومی مناسب وجود دارد، نباید از ARIA استفاده کرد', 'ARIA فقط برای صفحه‌خوان‌های فارسی است'],
        a: 2,
        why: 'ARIA فقط معنا و نقش را توصیف می‌کند و رفتار را اضافه نمی‌کند. عنصر بومی مثل button یا a همه‌چیز را از پیش دارد.'
      }
    },
    {
      id: 'technical-seo',
      title: 'سئوی فنی برای فرانت‌اند',
      mins: '۸',
      lvl: 'junior',
      summary: 'چطور موتور جستجو صفحه را می‌فهمد؟ متادیتا، ساختار داده، نقشه سایت، robots.txt و رندر جاوااسکریپت.',
      tags: ['seo', 'meta', 'sitemap', 'robots', 'json-ld', 'ssr'],
      sections: [
        {
          t: 'سئو از دید فرانت‌اند',
          h: '<p>سئوی فنی یعنی صفحه‌ات برای خزنده‌های موتور جستجو (مثل Googlebot) قابل کشف، قابل فهم و سریع باشد. سه ستون آن: <strong>ساختار</strong>، <strong>محتوا و متادیتا</strong> و <strong>عملکرد</strong>.</p>' +
            '<ul>' +
            '<li><strong>قابل کشف بودن:</strong> لینک‌ها واقعی و در HTML باشند؛ محتوای مهم پشت کلیک‌های جاوااسکریپتی پنهان نباشد.</li>' +
            '<li><strong>قابل فهم بودن:</strong> عنوان، توضیح، ساختار عنوان‌ها، داده‌ی ساخت‌یافته و آدرس‌های معنادار.</li>' +
            '<li><strong>سرعت:</strong> Core Web Vitals خوب (فصل وب پرفورمنس را ببین).</li>' +
            '</ul>' +
            '<p>در اپلیکیشن‌های تک‌صفحه‌ای (SPA) که HTML خالی است و همه‌چیز با JavaScript ساخته می‌شود، خزنده باید اسکریپت را اجرا کند؛ این کار کندتر و پرخطاتر است. برای صفحاتی که سئو اهمیت دارد، <strong>SSR</strong> یا <strong>SSG</strong> (پیش‌رندر) انتخاب بهتری است.</p>'
        },
        {
          t: 'متادیتا و داده‌ی ساخت‌یافته',
          h: '<pre data-lang="html"><code>&lt;title&gt;کفش دویدن مردانه — فروشگاه من&lt;/title&gt;\n&lt;meta name="description" content="خرید کفش دویدن مردانه با ارسال رایگان"&gt;\n&lt;link rel="canonical" href="https://shop.example.com/shoes/running"&gt;\n\n&lt;meta property="og:title" content="کفش دویدن مردانه"&gt;\n&lt;meta property="og:image" content="https://shop.example.com/og/shoes.jpg"&gt;\n&lt;meta name="twitter:card" content="summary_large_image"&gt;</code></pre>' +
            '<ul>' +
            '<li><code>title</code> حدود ۵۰–۶۰ کاراکتر، یکتا و توصیفی.</li>' +
            '<li><code>description</code> تضمین رتبه نیست، اما روی نرخ کلیک اثر دارد.</li>' +
            '<li><code>canonical</code> وقتی یک محتوا چند آدرس دارد (مثلاً با پارامترهای مختلف) نسخه‌ی اصلی را معرفی می‌کند.</li>' +
            '<li>Open Graph و Twitter Card ظاهر لینک در شبکه‌های اجتماعی را می‌سازند.</li>' +
            '</ul>' +
            '<h3>JSON-LD</h3>' +
            '<p>با JSON-LD به موتور جستجو می‌گویی صفحه درباره‌ی چیست؛ مثلاً محصول، مقاله، کسب‌وکار یا سؤال‌های متداول:</p>' +
            '<pre data-lang="html"><code>&lt;script type="application/ld+json"&gt;\n{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "کفش دویدن مردانه",\n  "offers": { "@type": "Offer", "price": 1200000, "priceCurrency": "IRR" }\n}\n&lt;/script&gt;</code></pre>'
        },
        {
          t: 'فایل‌ها، آدرس‌ها و ابزارها',
          h: '<ul>' +
            '<li><code>robots.txt</code> در ریشه‌ی دامنه: به خزنده می‌گوید چه بخش‌هایی را ببیند و کجا نقشه سایت است. <code>Disallow</code> جلوی ورود را می‌گیرد ولی محتوا را ایندکس‌نشده تضمین نمی‌کند.</li>' +
            '<li><code>sitemap.xml</code>: فهرست آدرس‌های مهم سایت. برای سایت‌های بزرگ یا محتوایی ضروری است.</li>' +
            '<li>آدرس‌های خوانا و باثبات: <code>/blog/react-hooks</code> بهتر از <code>/post?id=123</code>.</li>' +
            '<li>ریدایرکت‌ها: ۳۰۱ برای جابه‌جایی دائمی؛ زنجیره‌ی ریدایرکت نساز.</li>' +
            '<li>سلسله‌مراتب عنوان‌ها (h1، h2، h3) را با ساختار صفحه هماهنگ کن.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>تله‌های رایج</b><p>محتوای مهم داخل تصویر باشد؛ لینک‌های ناوبری با <code>onclick</code> و <code>div</code> ساخته شوند؛ متن دکمه‌ها «اینجا کلیک کنید» باشد؛ صفحه‌ی ۴۰۴ با وضعیت ۲۰۰ برگردد؛ درگاه پرداخت یا ریدایرکت صفحه را با چند hop انجام دهد.</p></div></div>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>ابزار بررسی</b><p>Lighthouse، Search Console، آزمون نتایج غنی گوگل برای JSON-LD و ابزار Inspect URL گوگل برای دیدن نسخه‌ی رندرشده‌ی صفحه.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای صفحه‌ای که محتوایش با JavaScript در مرورگر ساخته می‌شود، مطمئن‌ترین راه برای سئو چیست؟',
        opts: ['افزودن تعداد زیاد کلمه کلیدی در meta', 'رندر سمت سرور (SSR) یا تولید استاتیک (SSG) برای صفحات مهم', 'پنهان کردن محتوا با display:none', 'استفاده از چندین تگ title'],
        a: 1,
        why: 'وقتی HTML اولیه محتوای واقعی را دارد، خزنده بدون نیاز به اجرای اسکریپت آن را می‌بیند؛ سریع‌تر، مطمئن‌تر و بهتر برای اشتراک‌گذاری.'
      }
    },
    {
      id: 'media-standards',
      title: 'تصاویر، مدیا و استانداردهای وب',
      mins: '۸',
      lvl: 'junior',
      summary: 'تصویر واکنش‌گرا، فرمت‌های مدرن، ویدیو و iframe امن؛ چیزهایی که حجم صفحه و تجربه‌ی کاربر را تعیین می‌کنند.',
      tags: ['image', 'picture', 'srcset', 'lazy loading', 'iframe', 'web standards'],
      sections: [
        {
          t: 'تصاویر: بزرگ‌ترین بخش وزن صفحه',
          h: '<p>تصاویر معمولاً بیشترین حجم صفحه را دارند. سه ابزار اصلی برای کنترل آن‌ها داریم:</p>' +
            '<h3>۱) فرمت مناسب</h3>' +
            '<ul>' +
            '<li><strong>WebP</strong> برای همه‌ی مرورگرهای مدرن، با کیفیت خوب و حجم کم.</li>' +
            '<li><strong>AVIF</strong> حتی کم‌حجم‌تر، کمی کندتر در رمزگشایی؛ برای عکس‌های بزرگ عالی.</li>' +
            '<li><strong>SVG</strong> برای آیکون‌ها و لوگوها؛ در هر اندازه شارپ است.</li>' +
            '<li>PNG فقط برای شفافیت ضروری و JPG برای عکس‌های قدیمی.</li>' +
            '</ul>' +
            '<h3>۲) ابعاد و رزولوشن درست</h3>' +
            '<pre data-lang="html"><code>&lt;img\n  src="shoe-800.webp"\n  srcset="shoe-480.webp 480w, shoe-800.webp 800w, shoe-1600.webp 1600w"\n  sizes="(max-width: 600px) 100vw, 50vw"\n  width="800" height="600"\n  alt="کفش دویدن آبی"\n  loading="lazy" decoding="async"&gt;</code></pre>' +
            '<p><code>srcset</code> و <code>sizes</code> اجازه می‌دهند مرورگر از بین نسخه‌ها، مناسب‌ترین را برای اندازه‌ی صفحه و تراکم پیکسل انتخاب کند. <code>width</code> و <code>height</code> از پرش چیدمان (CLS) جلوگیری می‌کنند.</p>'
        },
        {
          t: 'بهینه‌سازی و تصمیم‌های عملی',
          h: '<h3>Lazy Loading</h3>' +
            '<p>با <code>loading="lazy"</code> تصاویر پایین صفحه فقط وقتی نزدیک دید کاربر رسیدند دانلود می‌شوند. تصویر اصلی بالای صفحه (LCP) را lazy نکن و به آن <code>fetchpriority="high"</code> بده. <code>preload</code> فقط وقتی لازم است که مرورگر تصویر را دیر کشف کند و باید با <code>imagesrcset</code> و <code>imagesizes</code> هماهنگ با خود تصویر باشد، وگرنه دانلود تکراری می‌سازد.</p>' +
            '<h3>عنصر picture</h3>' +
            '<pre data-lang="html"><code>&lt;picture&gt;\n  &lt;source srcset="hero.avif" type="image/avif"&gt;\n  &lt;source srcset="hero.webp" type="image/webp"&gt;\n  &lt;img src="hero.jpg" alt="..."&gt;\n&lt;/picture&gt;</code></pre>' +
            '<p>مرورگر اولین فرمت پشتیبانی‌شده را انتخاب می‌کند؛ <code>img</code> آخر همیشگی است (هم fallback، هم alt و هم ابعاد).</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>نکته آیکون‌ها</b><p>آیکون‌ها را به‌صورت SVG درون‌خطی قرار بده تا با <code>currentColor</code> رنگ متن را بگیرند؛ آیکون‌فونت انتخاب قدیمی و از نظر دسترس‌پذیری ضعیف است. Sprite SVG هم برای مجموعه‌های بزرگ عالی است.</p></div></div>'
        },
        {
          t: 'ویدیو، iframe و استانداردها',
          h: '<h3>ویدیو</h3>' +
            '<pre data-lang="html"><code>&lt;video controls preload="metadata" poster="cover.jpg" width="640" height="360"&gt;\n  &lt;source src="intro.webm" type="video/webm"&gt;\n  &lt;track src="intro-fa.vtt" kind="captions" srclang="fa" label="فارسی"&gt;\n&lt;/video&gt;</code></pre>' +
            '<p>بدون <code>controls</code>، پخش‌کننده‌ی پخش‌کننده‌ی خودت را بساز و دسترس‌پذیری کیبورد را فراموش نکن. زیرنویس (<code>track</code>) فقط برای ناشنوایان نیست؛ در ویدیوهای آموزشی و محیط‌های بی‌صدا هم استفاده می‌شود.</p>' +
            '<h3>iframe</h3>' +
            '<ul>' +
            '<li>همیشه <code>title</code> توصیفی بگذار (برای صفحه‌خوان).</li>' +
            '<li><code>loading="lazy"</code> برای iframeهای پایین صفحه.</li>' +
            '<li><code>sandbox</code> و <code>allow</code> را محدود کن تا اسکریپت‌های third-party دسترسی زیادی نگیرند.</li>' +
            '<li>ویدیوی یوتیوب را با دامنه‌ی <code>youtube-nocookie.com</code> جا بده تا کوکی کمتر بفرستد.</li>' +
            '</ul>' +
            '<h3>استاندارد وب چیست؟</h3>' +
            '<p>HTML، CSS و JavaScript توسط استانداردسازها (WHATWG و W3C) تعریف می‌شوند. موتورهای مرورگر (Blink در کروم، Gecko در فایرفاکس، WebKit در سافاری) این استانداردها را پیاده می‌کنند. وقتی از قابلیت‌های جدید استفاده می‌کنی، از <strong>caniuse.com</strong> یا <strong>MDN</strong> پشتیبانی مرورگرها را بررسی کن؛ ابزارهایی مثل Autoprefixer و Babel همین کار را خودکار می‌کنند.</p>'
        }
      ],
      quiz: {
        q: 'تصویر اصلی بالای صفحه (LCP) را چطور بارگذاری می‌کنی؟',
        opts: ['loading="lazy" برای اینکه بعداً لود شود', 'با loading="eager" و fetchpriority="high" (و preload هماهنگ، فقط اگر مرورگر تصویر را دیر کشف می‌کند)', 'حتماً با فرمت PNG', 'با iframe'],
        a: 1,
        why: 'تصویر LCP باید سریع‌ترین حالت را داشته باشد؛ lazy loading آن را عقب می‌اندازد و به معیار LCP آسیب می‌زند.'
      }
    }
  ]
});
