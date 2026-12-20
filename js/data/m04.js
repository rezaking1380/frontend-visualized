(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'js-core',
  num: '۰۴',
  title: 'جاوااسکریپت پایه',
  desc: 'انواع داده، اسکوپ و کلوزر، شیءها و prototype، آرایه‌های تابعی و رفتار this؛ ستون فقرات همه‌چیز.',
  lessons: [
    {
      id: 'js-types',
      title: 'متغیرها، انواع داده و عملگرها',
      mins: '۹',
      lvl: 'junior',
      summary: 'let و const، انواع اولیه و مرجع، تبدیل نوع، برابری، مقادیر falsy و عملگرهای پرکاربرد.',
      tags: ['javascript', 'types', 'let const', 'equality', 'coercion'],
      sections: [
        {
          t: 'let، const و var',
          h: '<p>جاوااسکریپت ۸ نوع داده دارد: هفت نوع اولیه (<code>string</code>، <code>number</code>، <code>boolean</code>، <code>null</code>، <code>undefined</code>، <code>symbol</code>، <code>bigint</code>) و یک نوع مرجع (<code>object</code>). توابع و آرایه‌ها هم از جنس object هستند.</p>' +
            '<pre data-lang="js"><code>const name = "سارا";     // قابل تغییر نیست (reassignment ممنوع)\nlet count = 0;           // قابل تغییر\ncount += 1;\n\n// var: قدیمی — اسکوپ تابعی دارد و بالا می‌رود (hoisting)؛ استفاده نکن\nfor (var i = 0; i &lt; 3; i++) {}\nconsole.log(i); // 3 — از حلقه بیرون زده!</code></pre>' +
            '<p><strong>قاعده:</strong> پیش‌فرض <code>const</code>، و فقط وقتی مقدار متغیر عوض می‌شود <code>let</code>. توجه: <code>const</code> جلوی تغییر محتوای شیء یا آرایه را نمی‌گیرد، فقط جلوی اتصال دوباره به مقدار دیگر را.</p>' +
            '<pre data-lang="js"><code>const user = { name: "Ali" };\nuser.name = "Sara";   // مجاز است!\n// user = {};        // خطا: Assignment to constant variable</code></pre>' +
            '<h3>تفاوت undefined و null</h3>' +
            '<p><code>undefined</code> یعنی «مقداری تعیین نشده» و معمولاً خود جاوااسکریپت می‌گذارد؛ <code>null</code> یعنی «عمداً خالی». هر دو falsy هستند و با <code>??</code> (Nullish Coalescing) می‌توانی فقط برای همین دو مقدار پیش‌فرض بگذاری.</p>'
        },
        {
          t: 'مقدار در برابر مرجع، و برابری',
          h: '<p>انواع اولیه با <strong>مقدار</strong> کپی می‌شوند؛ اشیاء و آرایه‌ها با <strong>مرجع</strong> (آدرس در حافظه):</p>' +
            '<pre data-lang="js"><code>let a = 1;\nlet b = a; b = 2;\nconsole.log(a); // 1\n\nconst x = { n: 1 };\nconst y = x;         // همان شیء\nconst z = { ...x };  // کپی سطحی (shallow)\ny.n = 9;\nconsole.log(x.n);    // 9\nconsole.log(z.n);    // 1</code></pre>' +
            '<h3>برابری سخت‌گیرانه</h3>' +
            '<pre data-lang="js"><code>1 == "1"    // true  (تبدیل نوع خودکار — خطرناک)\n1 === "1"   // false\nnull == undefined   // true\nnull === undefined  // false\nNaN === NaN         // false — از Number.isNaN استفاده کن\nObject.is(-0, 0)    // false\n\n// همیشه از === و !== استفاده کن</code></pre>' +
            '<h3>تبدیل نوع (Coercion)</h3>' +
            '<p>عملگرها گاهی نوع را خودکار عوض می‌کنند. نمونه‌های معروف: <code>"5" + 2 === "52"</code> (الحاق) اما <code>"5" - 2 === 3</code> (تفریق). برای تبدیل آگاهانه از <code>Number(x)</code>، <code>String(x)</code>، <code>Boolean(x)</code> و <code>parseInt(x, 10)</code> استفاده کن.</p>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>مقادیر Falsy</b><p>در خود زبان فقط این هشت مقدار در شرط false هستند: <code>false</code>، <code>0</code>، <code>-0</code>، <code>0n</code>، <code>""</code>، <code>null</code>، <code>undefined</code>، <code>NaN</code> (یک استثنای تاریخی مرورگر هم هست: <code>document.all</code>). حتی <code>"0"</code> و <code>[]</code> و <code>{}</code> truthy هستند!</p></div></div>'
        },
        {
          t: 'عملگرهای پرکاربرد',
          h: '<pre data-lang="js"><code>// فراخوانی کوتاه‌نویس (Short-circuit)\nconst name = user && user.name;      // قدیمی\nconst safe = user?.profile?.name;    // زنجیره اختیاری (Optional Chaining)\nconst count = input ?? 0;            // فقط برای null/undefined\n\n// عملگر ادغام (OR)\nconst label = title || "بدون عنوان";\n\n// تخصیص‌های مرکب\nscore ||= 10;  // اگر falsy بود مقدار بده\nuser.name ??= "مهمان";\n\n// سه‌شرطی\nconst price = isMember ? 90 : 100;\n\n// گسترش (Spread) و باقی‌مانده (Rest)\nconst merged = { ...defaults, ...options };\nconst [first, ...rest] = items;\n\n// typeof و تشخیص\ntypeof "a"        // "string"\ntypeof null       // "object" (اشکال تاریخی زبان)\ntypeof (() => 1)  // "function"\nArray.isArray([]) // true</code></pre>' +
            '<p><strong>زمان حال حاضر (Temporal)؟</strong> برای مقدار پیش‌فرض پارامترها، عملگر <code>??</code> بهتر از <code>||</code> است؛ چون <code>0</code> یا <code>""</code> را نادیده نمی‌گیرد.</p>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>کد خوانا بنویس</b><p>هر بار که تبدیل نوع خودکار انجام می‌شود، یک باگ بالقوه‌ی آینده است. اگر عدد می‌خواهی، از ورودی مرزی <code>Number()</code> بگیر و اگر ناموفق بود (NaN) خطا بده.</p></div></div>'
        }
      ],
      quiz: {
        q: 'خروجی عبارت typeof null چیست؟',
        opts: ['"null"', '"object"', '"undefined"', '"boolean"'],
        a: 1,
        why: 'این یک اشکال شناخته‌شده و تاریخی زبان است. برای بررسی null از === null استفاده کن.'
      }
    },
    {
      id: 'functions-closures',
      title: 'توابع، اسکوپ و کلوزر',
      mins: '۱۰',
      lvl: 'junior',
      summary: 'انواع تابع، اسکوپ زنجیره‌ای، کلوزر چیست و چرا یکی از مهم‌ترین مفاهیم جاوااسکریپت است.',
      tags: ['javascript', 'closure', 'scope', 'function', 'hoisting'],
      sections: [
        {
          t: 'توابع: سه شکل و یک عادت',
          h: '<pre data-lang="js"><code>// اعلان تابع (hoisted — قبل از تعریف قابل صدا زدن)\nfunction add(a, b = 0) { return a + b; }\n\n// عبارت تابعی / فلش (اعلانش hoist می‌شود ولی تا خط تعریف در TDZ است؛ قبل از آن قابل صدا زدن نیست)\nconst multiply = (a, b) => a * b;\n\n// کاربرد پارامتر: callback\nconst numbers = [1, 2, 3];\nconst doubled = numbers.map((n) => n * 2);</code></pre>' +
            '<p>تفاوت اصلی تابع معمولی و فلش، رفتار <code>this</code> است (در درس‌های بعدی). به‌طور کلی:</p>' +
            '<ul>' +
            '<li>برای توابع کوتاه و callback از فلش استفاده کن.</li>' +
            '<li>برای متدهای شیء و سازنده‌ها از تابع معمولی استفاده کن.</li>' +
            '<li>هر تابع را یک کار مشخص بده؛ اگر نامش را نمی‌توانی یک‌خطی توصیف کنی، احتمالاً تابع دارد بیشتر از یک کار می‌کند.</li>' +
            '</ul>'
        },
        {
          t: 'اسکوپ و زنجیره‌ی آن',
          h: '<p>جاوااسکریپت اسکوپ <strong>لغزشی (lexical)</strong> دارد؛ یعنی محل تعریف تابع مشخص می‌کند تابع به کدام متغیرها دسترسی دارد، نه جایی که صدا زده می‌شود.</p>' +
            '<ul>' +
            '<li><strong>اسکوپ سراسری (Global):</strong> بیرون از همه‌ی توابع.</li>' +
            '<li><strong>اسکوپ تابعی:</strong> متغیرهای تعریف‌شده داخل تابع.</li>' +
            '<li><strong>اسکوپ بلوکی:</strong> <code>let</code> و <code>const</code> داخل <code>{}</code> فقط در همان بلوک زنده‌اند.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>const a = "global";\n\nfunction outer() {\n  const b = "outer";\n  function inner() {\n    const c = "inner";\n    console.log(a, b, c); // به هر سه دسترسی دارد\n  }\n  return inner;\n}\n\nconst fn = outer();\nfn();</code></pre>' +
            '<p>وقتی موتور به دنبال یک متغیر می‌گردد، اول در اسکوپ فعلی، بعد والد، بعد والدِ والد تا محیط سراسری می‌گردد؛ اگر پیدا نشد، خطای ReferenceError می‌دهد.</p>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>Hoisting</b><p>اعلان تابع و <code>var</code> به بالای اسکوپ خودشان منتقل می‌شوند (مقداردهی var نه). <code>let</code> و <code>const</code> هم بالا می‌روند اما تا خط تعریفشان در حالت Temporal Dead Zone هستند و خواندنشان خطا می‌دهد.</p></div></div>'
        },
        {
          t: 'کلوزر: تابعی که محیطش را به یاد می‌آورد',
          h: '<p><strong>کلوزر (Closure)</strong> یعنی تابعی که هنگام برگشتن از تابع والد، دسترسی‌اش به متغیرهای همان اسکوپ را حفظ می‌کند؛ حتی اگر والد تمام شده باشد.</p>' +
            '<pre data-lang="js"><code>function createCounter() {\n  let count = 0;            // خصوصی، از بیرون قابل دسترسی نیست\n  return {\n    increment: () => ++count,\n    get: () => count,\n  };\n}\n\nconst counter = createCounter();\ncounter.increment();\ncounter.increment();\nconsole.log(counter.get()); // 2</code></pre>' +
            '<p>در مثال بالا <code>count</code> در هیچ جای دیگر کد قابل تغییر نیست؛ فقط از طریق متدها. این دقیقاً همان چیزی است که برای <strong>داده‌ی خصوصی</strong>، <strong>کارخانه‌ی توابع</strong> و <strong>هوک‌های React</strong> استفاده می‌شود.</p>' +
            '<pre data-lang="js"><code>// کاربرد رایج ۱: پارامتر ثابت برای توابع\nfunction multiplyBy(factor) {\n  return (n) => n * factor;\n}\nconst triple = multiplyBy(3);\ntriple(7); // 21\n\n// کاربرد رایج ۲: دام کلاسیک حلقه با var\nfor (var i = 0; i &lt; 3; i++) {\n  setTimeout(() => console.log(i), 0); // 3, 3, 3  ← همه یک i را می‌بینند\n}\nfor (let i = 0; i &lt; 3; i++) {\n  setTimeout(() => console.log(i), 0); // 0, 1, 2  ← هر تکرار let جدید دارد\n}</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>نشت حافظه</b><p>کلوزر متغیرها را زنده نگه می‌دارد. اگر listener یا timer اضافه کردی و بعد عنصر حذف شد، unsubscribe را فراموش نکن تا حافظه نشت نکند.</p></div></div>' +
            '<p>برای مصاحبه: «کلوزر چیست؟» جواب خوب فقط تعریف نیست؛ مثال کاربردی و اشاره به داده‌ی خصوصی و هوک‌ها نشان می‌دهد واقعاً فهمیده‌ای.</p>'
        }
      ],
      demo: 'scope-chain',
      demoNote: 'قدم‌به‌قدم ببین inner چطور به متغیر a در اسکوپ outer می‌رسد.',
      quiz: {
        q: 'در مثال createCounter، چرا count از بیرون قابل تغییر نیست؟',
        opts: ['چون const است', 'چون فقط داخل اسکوپ createCounter تعریف شده و فقط توابع برگشتی به آن دسترسی دارند', 'چون جاوااسکریپت داده‌ی خصوصی را پشتیبانی نمی‌کند', 'چون هر بار مقدارش صفر می‌شود'],
        a: 1,
        why: 'کلوزر دسترسی مستقیم به متغیر را نمی‌دهد؛ فقط متدهایی که در همان اسکوپ تعریف شده‌اند می‌توانند آن را بخوانند و تغییر دهند.'
      }
    },
    {
      id: 'objects-prototypes',
      title: 'شیءها، prototype و کلاس‌ها',
      mins: '۱۰',
      lvl: 'junior',
      summary: 'ساخت و کپی شیءها، آشنایی با prototype chain، کلاس‌های ES6، فیلدهای خصوصی و getter/setter.',
      tags: ['javascript', 'object', 'prototype', 'class', 'inheritance'],
      sections: [
        {
          t: 'شیءها و کار با آن‌ها',
          h: '<pre data-lang="js"><code>const user = {\n  name: "Sara",\n  age: 28,\n  greet() { return "سلام " + this.name; },\n};\n\n// دسترسی\nuser.name;          // نقطه‌ای\nuser["name"];       // براکت — وقتی کلید متغیر است\n\n// کلید پویا\nconst key = "role";\nconst u = { [key]: "admin", name: "Ali" };\n\n// کپی سطحی\nconst copy = { ...user, age: 29 };\n\n// کلیدهای شیء\nObject.keys(user);     // ["name", "age", "greet"]\nObject.values(user);\nObject.entries(user);  // [["name","Sara"], ...]\n\n// حذف\nconst { greet, ...rest } = user; // rest: { name, age }</code></pre>' +
            '<p>برای کپی عمیق (deep clone) از <code>structuredClone(obj)</code> استفاده کن (پشتیبانی همه‌ی مرورگرهای مدرن و Node 17+). <code>JSON.parse(JSON.stringify(obj))</code> کار می‌کند ولی <code>undefined</code>، توابع و <code>Date</code> را درست نگه نمی‌دارد.</p>'
        },
        {
          t: 'Prototype: زیر پوسته‌ی ارث‌بری',
          h: '<p>جاوااسکریپت ارث‌بری کلاسی سنتی ندارد؛ هر شیء یک پیوند مخفی به شیء دیگری به نام <code>prototype</code> دارد. وقتی خاصیتی را روی شیء صدا بزنی و نباشد، در prototype آن و بعد در prototype آن می‌گردد.</p>' +
            '<pre data-lang="js"><code>function Animal(name) {\n  this.name = name;\n}\nAnimal.prototype.speak = function () {\n  return this.name + " صدا می‌دهد";\n};\n\nconst dog = new Animal("سگ");\ndog.speak();                     // از prototype می‌آید\nObject.hasOwn(dog, "name");      // true\nObject.hasOwn(dog, "speak");     // false\nObject.getPrototypeOf(dog) === Animal.prototype; // true</code></pre>' +
            '<p>پس متدها یک بار روی prototype تعریف می‌شوند و بین همه‌ی نمونه‌ها مشترک‌اند؛ روشی کم‌مصرف.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>زنجیره‌ی prototype</b><p>هر شیء ← prototype ← ... ← <code>Object.prototype</code> ← <code>null</code>. برای همین بیشتر شیءها متدهایی مثل <code>toString</code> را از <code>Object.prototype</code> ارث می‌برند؛ استثنا شیء ساخته‌شده با <code>Object.create(null)</code> است که prototype ندارد. برای چک‌کردن مالکیت کلید از <code>Object.hasOwn(obj, key)</code> استفاده کن، نه <code>obj.hasOwnProperty</code> که روی چنین شیءهایی وجود ندارد. خود <code>Object.prototype</code> جایی به null می‌رسد و زنجیره تمام می‌شود.</p></div></div>'
        },
        {
          t: 'کلاس‌های مدرن',
          h: '<p>کلاس‌ها در ES6 «شکر نحوی» روی همان prototype هستند؛ خواناتر و با امکانات بیشتر:</p>' +
            '<pre data-lang="js"><code>class Animal {\n  #secret;               // فیلد خصوصی واقعی\n  static count = 0;      // روی خود کلاس\n\n  constructor(name) {\n    this.name = name;\n    this.#secret = 42;\n    Animal.count++;\n  }\n\n  speak() { return this.name + " صدا می‌دهد"; }\n  get label() { return "حیوان: " + this.name; }\n}\n\nclass Dog extends Animal {\n  constructor(name, breed) {\n    super(name);         // حتماً قبل از دسترسی به this\n    this.breed = breed;\n  }\n  speak() { return super.speak() + " (پارس می‌کنم)"; }\n}\n\nconst d = new Dog("رکس", "سرابی");\nd instanceof Animal; // true</code></pre>' +
            '<ul>' +
            '<li><code>extends</code> و <code>super</code> ارث‌بری و فراخوانی کلاس والد را ساده می‌کنند.</li>' +
            '<li>فیلد <code>#private</code> واقعاً از بیرون غیرقابل دسترسی است (نه فقط قرارداد).</li>' +
            '<li>در کد اپلیکیشن امروزی، اغلب به‌جای سلسله‌مراتب عمیق کلاس‌ها، ازcomposition (ترکیب شیءها و توابع) استفاده می‌شود. کلاس برای domain modelها و خطاهای سفارشی عالی است.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// خطای سفارشی — کلاس واقعاً مفید است\nclass ApiError extends Error {\n  constructor(message, status) {\n    super(message);\n    this.name = "ApiError";\n    this.status = status;\n  }\n}</code></pre>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>در React</b><p>کامپوننت‌های کلاسی حالا قدیمی‌اند، اما درک prototype در مصاحبه‌ها و دیباگ کتابخانه‌ها هنوز لازم است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'متد تعریف‌شده روی Animal.prototype در نمونه‌ی جدید چه وضعیتی دارد؟',
        opts: ['کپی جداگانه‌ای روی هر نمونه ساخته می‌شود', 'از طریق زنجیره‌ی prototype در دسترس است و بین نمونه‌ها مشترک است', 'فقط با new قابل استفاده است', 'اصلاً در دسترس نمونه نیست'],
        a: 1,
        why: 'متدها روی prototype مشترک‌اند؛ برای همین thousands of instances به‌اندازه‌ی هم حافظه مصرف نمی‌کنند.'
      }
    },
    {
      id: 'arrays-functional',
      title: 'آرایه‌ها و برنامه‌نویسی تابعی',
      mins: '۸',
      lvl: 'junior',
      summary: 'map، filter، reduce، find، sort و الگوهای تغییرناپذیر (immutable)؛ نوشتن کد تمیزتر برای کار با داده.',
      tags: ['javascript', 'array', 'map', 'filter', 'reduce', 'immutability', 'functional'],
      sections: [
        {
          t: 'متدهای تغییرناپذیر آرایه',
          h: '<p>متدهای زیر آرایه‌ی اصلی را تغییر نمی‌دهند و آرایه‌ی جدید برمی‌گردانند؛ همین باعث می‌شود کد قابل پیش‌بینی‌تر باشد:</p>' +
            '<pre data-lang="js"><code>const products = [\n  { id: 1, name: "کتاب", price: 120, stock: 4 },\n  { id: 2, name: "خودکار", price: 15, stock: 0 },\n  { id: 3, name: "دفتر", price: 60, stock: 12 },\n];\n\n// map: تبدیل هر آیتم\nconst names = products.map((p) => p.name);\n\n// filter: انتخاب آیتم‌های شرط‌دار\nconst available = products.filter((p) => p.stock &gt; 0);\n\n// reduce: جمع کردن همه‌چیز در یک مقدار\nconst total = products.reduce((sum, p) => sum + p.price * p.stock, 0);\n\n// find / findIndex\nconst book = products.find((p) => p.id === 1);\n\n// some / every\nconst hasExpensive = products.some((p) => p.price &gt; 100);\nconst allInStock = products.every((p) => p.stock &gt; 0);\n\n// flat / flatMap\nconst flat = [[1, 2], [3, 4]].flat();\nconst tags = products.flatMap((p) => p.tags ?? []);</code></pre>' +
            '<p>در <code>reduce</code> همیشه مقدار اولیه بده؛ بدون آن، روی آرایه‌ی خالی خطا می‌گیری و اولین آیتم بی‌سروصدا نقش accumulator را می‌گیرد که معمولاً همان چیزی نیست که می‌خواهی.</p>' +
            '<h3>متدهایی که آرایه را تغییر می‌دهند</h3>' +
            '<p><code>push</code>، <code>pop</code>، <code>splice</code>، <code>sort</code>، <code>reverse</code> و <code>fill</code> مستقیم روی آرایه‌ی اصلی کار می‌کنند. قبل از تغییر در کد React/state، کپی بگیر:</p>' +
            '<pre data-lang="js"><code>const next = [...items, newItem];       // افزودن بدون mutation\nconst without = items.filter((x) => x.id !== id); // حذف\n\n// sort تغییرناپذیر\nconst sorted = [...items].sort((a, b) => a.price - b.price);</code></pre>'
        },
        {
          t: 'زنجیره‌ی متدها و خوانایی',
          h: '<pre data-lang="js"><code>const result = products\n  .filter((p) => p.stock &gt; 0)\n  .sort((a, b) => a.price - b.price)\n  .slice(0, 5)\n  .map((p) => ({ ...p, label: p.name + " — " + p.price + " تومان" }));</code></pre>' +
            '<p>هر مرحله یک کار روشن انجام می‌دهد. این سبک «اعلامی (declarative)» است: می‌گویی <strong>چه چیزی</strong> می‌خواهی، نه <strong>چطور</strong> با حلقه انجامش بدهی.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>کجا حلقه‌ی for بهتر است؟</b><p>وقتی می‌خواهی زودتر از حلقه بیرون بیای (break) یا با شاخص و گام غیرعادی کار کنی. برای بقیه، متدهای آرایه خواناترند. در عملکرد برای داده‌های خیلی بزرگ، حلقه‌ی ساده ممکن است کمی سریع‌تر باشد؛ اول خوانایی.</p></div></div>' +
            '<h3>مرتب‌سازی با sort</h3>' +
            '<pre data-lang="js"><code>// sort پیش‌فرض بر اساس رشته است؛ برای عدد comparator بده\n[10, 9, 1].sort();            // [1, 10, 9]  ← اشتباه!\n[10, 9, 1].sort((a, b) => a - b); // [1, 9, 10]\n\n// مرتب‌سازی فارسی/رشته‌ای صحیح\nnames.sort((a, b) => a.localeCompare(b, "fa"));</code></pre>' +
            '<p><code>sort</code> پایدار (stable) است؛ یعنی ترتیب آیتم‌های مساوی حفظ می‌شود.</p>'
        },
        {
          t: 'الگوهای داده‌ی تغییرناپذیر',
          h: '<ul>' +
            '<li><strong>گروه‌بندی:</strong> با <code>reduce</code> یا <code>Object.groupBy</code> (مدرن) داده را دسته‌بندی کن.</li>' +
            '<li><strong>ایندکس با Map:</strong> اگر مکرراً با شناسه جستجو می‌کنی، یک بار <code>Map</code> بساز؛ جستجو O(1) می‌شود.</li>' +
            '<li><strong>کپی سطحی vs عمیق:</strong> <code>{ ...obj }</code> فقط یک لایه را کپی می‌کند؛ برای ساختار تودرتو از <code>structuredClone</code> یا به‌روزرسانی دستی تودرتو استفاده کن.</li>' +
            '<li><strong>حذف تکراری‌ها:</strong> <code>[...new Set(arr)]</code>.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// گروه‌بندی محصولات بر اساس موجود بودن\nconst byStock = products.reduce((acc, p) => {\n  const key = p.stock &gt; 0 ? "available" : "soldOut";\n  (acc[key] ??= []).push(p);\n  return acc;\n}, {});\n\n// ایندکس با Map\nconst byId = new Map(products.map((p) => [p.id, p]));\nbyId.get(2); // سریع</code></pre>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین</b><p>یک آرایه از سفارش‌ها بساز و با زنجیره‌ی متدها: سفارش‌های امروز را فیلتر کن، مجموع مبلغ را حساب کن، پرتکرارترین محصول را پیدا کن و خروجی را بدون تغییر آرایه‌ی اصلی برگردان.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام متد آرایه‌ی اصلی را تغییر می‌دهد؟',
        opts: ['map', 'filter', 'sort', 'reduce'],
        a: 2,
        why: 'sort و reverse و splice روی همان آرایه کار می‌کنند. اگر نمی‌خواهی آرایه‌ی اصلی عوض شود، اول با [...arr] کپی بگیر.'
      }
    },
    {
      id: 'this-binding',
      title: 'this، binding و الگوهای رایج',
      mins: '۹',
      lvl: 'junior',
      summary: 'this در متد، تابع معمولی، فلش، رویداد و کلاس چطور تعیین می‌شود؟ call، apply و bind چه می‌کنند؟',
      tags: ['javascript', 'this', 'bind', 'call apply', 'arrow function', 'event'],
      sections: [
        {
          t: 'چهار قانون this',
          h: '<p>مقدار <code>this</code> بستگی دارد به <strong>نحوه‌ی صدا زدن تابع</strong>، نه جایی که تعریف شده (به‌جز تابع فلش).</p>' +
            '<ol>' +
            '<li><strong>متد شیء:</strong> <code>obj.method()</code> ← <code>this</code> همان <code>obj</code> است.</li>' +
            '<li><strong>فراخوانی ساده:</strong> <code>fn()</code> ← در حالت strict، <code>this</code> برابر <code>undefined</code> است (در حالت غیر strict پنجره‌ی سراسری).</li>' +
            '<li><strong>با new:</strong> <code>new Fn()</code> ← <code>this</code> شیء تازه‌ساخته است.</li>' +
            '<li><strong>صریح:</strong> با <code>call</code>، <code>apply</code> یا <code>bind</code> خودت تعیین می‌کنی.</li>' +
            '</ol>' +
            '<pre data-lang="js"><code>const user = {\n  name: "سارا",\n  greet() { return "سلام " + this.name; },\n  greetArrow: () => "سلام " + this.name, // ❌ this اینجا user نیست\n};\n\nuser.greet();        // "سلام سارا"\nconst fn = user.greet;\nfn();                // this گم شد: در strict و ماژول undefined، در اسکریپت کلاسیک غیر strict پنجره‌ی سراسری\nconst bound = user.greet.bind(user);\nbound();             // "سلام سارا"</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>تابع فلش</b><p>تابع فلش <code>this</code> خودش را ندارد؛ از اسکوپ اطرافش قرض می‌گیرد. برای همین در متد شیء یا کلاس مناسب نیست، اما به‌عنوان callback داخل متد (مثل <code>setTimeout</code> یا <code>map</code>) عالی است.</p></div></div>'
        },
        {
          t: 'call، apply و bind',
          h: '<pre data-lang="js"><code>function introduce(greeting, punctuation) {\n  return greeting + "، من " + this.name + punctuation;\n}\n\nintroduce.call({ name: "علی" }, "سلام", "!");     // آرگومان‌ها جدا\nintroduce.apply({ name: "علی" }, ["سلام", "!"]);   // آرگومان‌ها آرایه\nconst bound = introduce.bind({ name: "علی" }, "سلام");\nbound("!");                                          // "سلام، من علی!"</code></pre>' +
            '<p>کاربردهای واقعی:</p>' +
            '<ul>' +
            '<li><strong>bind در رویدادها:</strong> وقتی متد کلاس را به‌عنوان handler پاس می‌دهی.</li>' +
            '<li><strong>bind در ماژول‌ها:</strong> تابع کمکی که باید به شیء خاصی وصل باشد.</li>' +
            '<li><strong>apply</strong> برای پاس دادن آرایه به تابعی که آرگومان متغیر می‌گیرد (مثل <code>Math.max.apply(null, arr)</code> که امروز <code>Math.max(...arr)</code> است).</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>class Modal {\n  constructor(el) {\n    this.el = el;\n    this.onClose = this.onClose.bind(this);\n    el.addEventListener("click", this.onClose);\n  }\n  onClose() { this.el.hidden = true; }\n}\n// یا با فیلد کلاس:\nclass Modal2 {\n  onClose = () => { this.el.hidden = true; };\n}</code></pre>'
        },
        {
          t: 'this در رویدادها و کلاس‌ها',
          h: '<ul>' +
            '<li>در listener معمولی <code>function () {}</code>، <code>this</code> همان عنصر است که <code>currentTarget</code> نام دارد.</li>' +
            '<li>در listener فلش، <code>this</code> از اسکوپ بیرونی می‌آید (در کد ماژول معمولاً <code>undefined</code>).</li>' +
            '<li>در کلاس، متدهای معمولی روی prototype هستند و <code>this</code> را در لحظه‌ی صدا زدن می‌گیرند؛ برای همین جدا کردنشان از شیء، <code>this</code> را از دست می‌دهد.</li>' +
            '<li>با فیلد فلش (<code>handleClick = () =&gt; {}</code>) هر نمونه یک تابع مخصوص خودش دارد که <code>this</code> را همیشه به همان نمونه می‌بندد. هزینه‌اش کمی حافظه‌ی بیشتر است.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>در مصاحبه</b><p>سؤال محبوب: «چرا خروجی این کد..."</p><pre data-lang="js"><code>const obj = {\n  name: "A",\n  regular() { return this.name; },\n  arrow: () => this.name,\n};\nconsole.log(obj.regular(), obj.arrow());</code></pre><p>با فرض این‌که کد داخل ES Module است، خروجی <code>"A undefined"</code> است، چون فلش <code>this</code> ماژول را می‌گیرد نه <code>obj</code> را. در اسکریپت کلاسیک مرورگر <code>this</code> بالای فایل <code>window</code> است و خروجی دومی معمولاً رشته‌ی خالی می‌شود.</p></div></div>' +
            '<p>در نهایت، <code>this</code> در کد مدرن کم‌تر دردسر دارد: در React با تابع‌های فلش و هوک‌ها، در ماژول‌ها با توابع مستقل و در کلاس‌ها با فیلدهای فلش. هر جا احساس کردی «this عجیب رفتار می‌کند»، ببین تابع چطور صدا زده شده است.</p>'
        }
      ],
      quiz: {
        q: 'در obj.regular() و obj.arrow() (که arrow داخل همان شیء تعریف شده و کد داخل ES Module است)، خروجی این دو چیست؟',
        opts: ['"A" و "A"', '"A" و undefined', 'undefined و "A"', 'هر دو undefined'],
        a: 1,
        why: 'متد معمولی this را از نحوه‌ی صدا زدن (obj) می‌گیرد؛ تابع فلش this را از اسکوپ تعریف خودش می‌گیرد که در ماژول undefined است، نه obj.'
      }
    }
  ]
});
