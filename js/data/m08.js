(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'react',
  num: '۰۸',
  title: 'React',
  desc: 'ذهنیت کامپوننتی، state و هوک‌ها، useEffect، الگوهای پیشرفته، رندر و بهینه‌سازی؛ پرکاربردترین کتابخانه‌ی فرانت‌اند.',
  lessons: [
    {
      id: 'react-mental-model',
      title: 'ذهنیت کامپوننتی، JSX و رندر',
      mins: '۹',
      lvl: 'junior',
      summary: 'React چه مدلی دارد؟ کامپوننت، JSX، props، رندر و Virtual DOM؛ چرا UI را تابعی از state می‌بینیم؟',
      tags: ['react', 'jsx', 'components', 'props', 'vdom', 'declarative'],
      sections: [
        {
          t: 'UI به‌عنوان تابعی از state',
          h: '<p>ایده‌ی مرکزی React ساده است: <strong>رابط کاربری = تابع(state)</strong>. تو نمی‌گویی «این عنصر را عوض کن»؛ می‌گویی «اگر state این بود، UI باید این شکلی باشد». وقتی state عوض می‌شود، React دوباره کامپوننت را صدا می‌زند و تفاوت‌ها را روی صفحه اعمال می‌کند.</p>' +
            '<pre data-lang="jsx"><code>function Counter() {\n  const [count, setCount] = React.useState(0);\n  return (\n    &lt;div&gt;\n      &lt;p&gt;تعداد: {count}&lt;/p&gt;\n      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;افزایش&lt;/button&gt;\n    &lt;/div&gt;\n  );\n}</code></pre>' +
            '<p>این مدل <strong>اعلامی (declarative)</strong> است؛ برخلاف jQuery که دستورهای مستقیم DOM می‌دهی. مزیت: وضعیت‌های مختلف UI خودبه‌خود هماهنگ می‌مانند و باگ‌های «فراموش کردم این عنصر را هم به‌روز کنم» کم می‌شوند.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>اصطلاح مهم</b><p>هر بار که React کامپوننت را صدا می‌زند «رندر (render)» است. رندر یعنی اجرای تابع کامپوننت، نه دست زدن به DOM. React نتیجه را با رندر قبلی مقایسه (reconciliation) و کمترین تغییرات لازم را اعمال می‌کند.</p></div></div>'
        },
        {
          t: 'کامپوننت، JSX و props',
          h: '<pre data-lang="jsx"><code>// کامپوننت = تابعی که JSX برمی‌گرداند؛ نامش با حرف بزرگ\ntype ProductCardProps = {\n  title: string;\n  price: number;\n  onAdd?: () =&gt; void;\n};\n\nfunction ProductCard({ title, price, onAdd }: ProductCardProps) {\n  return (\n    &lt;article className="card"&gt;\n      &lt;h3&gt;{title}&lt;/h3&gt;\n      &lt;p&gt;{price.toLocaleString("fa-IR")} تومان&lt;/p&gt;\n      {onAdd &amp;&amp; &lt;button onClick={onAdd}&gt;افزودن به سبد&lt;/button&gt;}\n    &lt;/article&gt;\n  );\n}\n\n// استفاده\n&lt;ProductCard title="کتاب" price={120000} onAdd={() =&gt; add("book")} /&gt;</code></pre>' +
            '<ul>' +
            '<li><strong>JSX</strong> شبیه HTML است ولی JavaScript است: با <code>{}</code> عبارت جاوااسکریپت می‌گذاری، صفت‌ها camelCase هستند (<code>className</code>، <code>htmlFor</code>، <code>onClick</code>).</li>' +
            '<li><strong>props</strong> فقط‌خواندنی‌اند؛ کامپوننت نباید props خودش را تغییر بدهد.</li>' +
            '<li>هر لیست نیاز به <code>key</code> پایدار و یکتا دارد؛ از ایندکس به‌عنوان key برای لیست‌های قابل تغییر استفاده نکن.</li>' +
            '<li>شرط‌ها با <code>&amp;&amp;</code>، ternary یا برگرداندن <code>null</code>. توجه: <code>{count &amp;&amp; &lt;Badge /&gt;}</code> وقتی count صفر است ۰ را چاپ می‌کند؛ از <code>{count &gt; 0 &amp;&amp; ...}</code> استفاده کن.</li>' +
            '<li>کامپوننت را کوچک و تک‌مسئولیتی نگه دار؛ اگر propsهایش از ۷–۸ بیشتر شد، احتمالاً باید تقسیم شود یا <code>children</code> بگیری.</li>' +
            '</ul>'
        },
        {
          t: 'رندر، Virtual DOM و قوانین طلایی',
          h: '<p>React در هر رندر یک درخت از اشیاء ساده (عناصر React) می‌سازد و با درخت قبلی مقایسه می‌کند. الگوریتم مقایسه دو فرض دارد: عناصر با تایپ متفاوت، زیردرخت کاملاً جایگزین می‌شوند؛ و با <code>key</code> یکتا می‌فهمد کدام آیتم همان آیتم قبلی است.</p>' +
            '<ul>' +
            '<li><strong>کامپوننت باید خالص (pure) باشد:</strong> برای همان props و state همیشه همان خروجی را بدهد و در حین رندر side effect نداشته باشد (نه fetch، نه تغییر متغیر بیرونی).</li>' +
            '<li><strong>state را مستقیم تغییر نده:</strong> <code>items.push(x)</code> باعث رندر نمی‌شود؛ باید مقدار جدید بسازی (<code>[...items, x]</code>) و با setter بدهی.</li>' +
            '<li><strong>StrictMode:</strong> فقط در development کامپوننت‌ها را اضافه رندر می‌کند و effectها را یک دور setup/cleanup اضافه می‌دهد تا side effectهای ناخواسته لو بروند؛ در production چنین رفتاری نیست. این طبیعی است.</li>' +
            '<li><strong>Synthetic Events:</strong> رویدادهای React روی ریشه‌ی اپ شنیده می‌شوند (delegation خودکار) و API یکسانی در همه‌ی مرورگرها دارند.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>نصب و شروع سریع</b><p>با <code>npm create vite@latest my-app -- --template react-ts</code> پروژه‌ی جدید بساز؛ Vite سریع‌ترین تجربه‌ی توسعه را دارد. React DevTools را هم در مرورگر نصب کن تا درخت کامپوننت‌ها و propsها را ببینی.</p></div></div>'
        }
      ],
      demo: 'react-rerender',
      demoNote: 'دکمه‌ی افزایش را بزن و ببین کدام کامپوننت‌ها دوباره رندر می‌شوند؛ React.memo را هم امتحان کن.',
      quiz: {
        q: 'کدام جمله درباره‌ی رندر در React درست است؟',
        opts: ['رندر یعنی تغییر مستقیم DOM', 'کامپوننت‌ها باید در حین رندر side effect داشته باشند', 'کامپوننت‌ها باید خالص باشند و خروجی‌شان فقط به props و state وابسته باشد', 'state را می‌توان با push تغییر داد و React خودش می‌فهمد'],
        a: 2,
        why: 'کامپوننت خالص یعنی همان ورودی، همان خروجی و بدون اثر جانبی در حین رندر؛ side effectها جای مشخص خودشان (مثل useEffect) را دارند.'
      }
    },
    {
      id: 'react-state',
      title: 'state، رویدادها و فرم‌های کنترل‌شده',
      mins: '۹',
      lvl: 'junior',
      summary: 'useState، به‌روزرسانی تابعی، state به‌عنوان snapshot، بالابردن state (lifting) و ورودی‌های کنترل‌شده.',
      tags: ['react', 'usestate', 'state', 'controlled input', 'events'],
      sections: [
        {
          t: 'useState و به‌روزرسانی درست',
          h: '<pre data-lang="jsx"><code>const [count, setCount] = useState(0);\nsetCount(count + 1);              // مقدار جدید\nsetCount((c) =&gt; c + 1);           // تابعی — وقتی مقدار قبلی مهم است\n\n// وضعیت‌های پیچیده‌تر\nconst [user, setUser] = useState&lt;User | null&gt;(null);\nconst [items, setItems] = useState&lt;Item[]&gt;([]);\n\n// به‌روزرسانی تغییرناپذیر\nsetItems((prev) =&gt; [...prev, newItem]);\nsetItems((prev) =&gt; prev.filter((i) =&gt; i.id !== id));\nsetUser((prev) =&gt; prev ? { ...prev, name: "سارا" } : prev);</code></pre>' +
            '<p><strong>state یک snapshot است:</strong> در یک رندر، مقدار state ثابت است. اگر دو بار پشت‌سرهم <code>setCount(count + 1)</code> صدا بزنی، هر دو مقدار قدیمی count را می‌بینند و فقط یک بار افزایش می‌یابد. برای افزایش‌های پشت‌سرهم از فرم تابعی استفاده کن.</p>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>state مشتق‌شده را ذخیره نکن</b><p>اگر می‌توانی چیزی را از state یا props دیگر حساب کنی، آن را در state جدا نگه ندار: <code>const fullName = first + " " + last</code>. نگه‌داشتن مقادیر مشتق، منبع همیشگی ناسازگاری است.</p></div></div>' +
            '<p>برای stateهای مرتبط (مثلاً <code>isLoading</code>، <code>data</code>، <code>error</code>) یا در یک آبجکت جمع کن یا از یک discriminated union استفاده کن تا وضعیت‌های ناممکن (loading و error هم‌زمان) ساخته نشوند.</p>'
        },
        {
          t: 'بالابردن state و رویدادها',
          h: '<p>وقتی دو کامپوننت به یک داده نیاز دارند، state را به نزدیک‌ترین والد مشترک ببر (Lifting State Up) و با props و callback هماهنگ کن:</p>' +
            '<pre data-lang="jsx"><code>function Shopping() {\n  const [cart, setCart] = useState&lt;Item[]&gt;([]);\n  return (\n    &lt;&gt;\n      &lt;ProductList onAdd={(item) =&gt; setCart((c) =&gt; [...c, item])} /&gt;\n      &lt;Cart items={cart} onClear={() =&gt; setCart([])} /&gt;\n    &lt;/&gt;\n  );\n}</code></pre>' +
            '<p>این الگو ساده و شفاف است؛ وقتی خیلی از کامپوننت‌ها به یک state نیاز پیدا کردند یا propsها در چند لایه رد می‌شوند (prop drilling)، نوبت Context یا کتابخانه‌ی state است (فصل بعد).</p>' +
            '<ul>' +
            '<li>هندلر رویداد را به‌صورت تابع پاس بده، نه نتیجه‌ی صدا زدنش: <code>onClick={() =&gt; save(id)}</code> نه <code>onClick={save(id)}</code>.</li>' +
            '<li>در map برای هر آیتم هندلر جدا بساز: <code>onDelete={() =&gt; remove(item.id)}</code>.</li>' +
            '<li>برای دکمه‌های داخل فرم، <code>type="button"</code> بگذار تا ناخواسته فرم را ارسال نکنند.</li>' +
            '</ul>'
        },
        {
          t: 'ورودی‌های کنترل‌شده و غیرکنترل‌شده',
          h: '<p>در ورودی کنترل‌شده، state منبع حقیقت است؛ در غیرکنترل‌شده، خود DOM مقدار را نگه می‌دارد و با ref می‌خوانی.</p>' +
            '<pre data-lang="jsx"><code>// کنترل‌شده: state حقیقت است\nfunction SearchBox({ onSearch }: { onSearch: (q: string) =&gt; void }) {\n  const [query, setQuery] = useState("");\n  return (\n    &lt;form onSubmit={(e) =&gt; { e.preventDefault(); onSearch(query); }} role="search"&gt;\n      &lt;label htmlFor="q"&gt;جستجو&lt;/label&gt;\n      &lt;input id="q" value={query} onChange={(e) =&gt; setQuery(e.target.value)} /&gt;\n      &lt;button type="submit"&gt;بگرد&lt;/button&gt;\n    &lt;/form&gt;\n  );\n}\n\n// غیرکنترل‌شده: برای فرم‌های ساده یا فایل\nfunction Upload() {\n  const inputRef = useRef&lt;HTMLInputElement&gt;(null);\n  return &lt;input type="file" ref={inputRef} /&gt;;\n}</code></pre>' +
            '<div class="table-wrap"><table><thead><tr><th></th><th>کنترل‌شده</th><th>غیرکنترل‌شده</th></tr></thead><tbody>' +
            '<tr><td>منبع مقدار</td><td>state</td><td>DOM</td></tr>' +
            '<tr><td>اعتبارسنجی زنده</td><td>آسان</td><td>سخت‌تر</td></tr>\n' +
            '<tr><td>تعداد رندر با هر تایپ</td><td>بیشتر</td><td>کمتر</td></tr>' +
            '<tr><td>مناسب برای</td><td>فرم‌های تعاملی، وابستگی فیلدها</td><td>فرم‌های ساده، آپلود فایل</td></tr>' +
            '</tbody></table></div>' +
            '<p>یک خطای رایج: وقتی <code>value</code> می‌دهی و <code>onChange</code> را وصل نمی‌کنی، ورودی قفل می‌شود. برای مقدار پیش‌فرض بدون کنترل از <code>defaultValue</code> استفاده کن.</p>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>الگوی خوب</b><p>کامپوننت‌های UI را «کنترل‌شده» بساز (value + onChange از بیرون)، تا قابل استفاده‌ی مجدد و تست‌شدن باشند. فقط در سطح صفحه است که تصمیم می‌گیری state کجا زندگی کند.</p></div></div>'
        }
      ],
      quiz: {
        q: 'اگر در یک handler دو بار setCount(count + 1) صدا زده شود، نتیجه چیست؟',
        opts: ['دو واحد افزایش می‌یابد', 'یک واحد افزایش می‌یابد', 'هیچ تغییری نمی‌کند', 'خطا می‌دهد'],
        a: 1,
        why: 'در یک رندر، count همان snapshot قبلی است؛ هر دو فراخوانی مقدار قدیمی را می‌بینند. برای افزایش دو واحدی از setCount(c => c + 1) دو بار استفاده کن.'
      }
    },
    {
      id: 'react-effects',
      title: 'useEffect و هماهنگی با دنیای بیرون',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'useEffect کجا لازم است و کجا نه؟ وابستگی‌ها، cleanup، داده‌واکشی، StrictMode و جایگزین‌های مدرن.',
      tags: ['react', 'useeffect', 'side effects', 'cleanup', 'fetching', 'strict mode'],
      sections: [
        {
          t: 'useEffect چه کاری می‌کند؟',
          h: '<p>کامپوننت باید خالص باشد؛ اما گاهی باید با دنیای بیرون حرف بزند: درخواست شبکه، اشتراک به رویداد، تغییر عنوان صفحه، کار با DOM. <code>useEffect</code> این کارها را <strong>بعد از رندر</strong> و همگام با commit انجام می‌دهد.</p>' +
            '<pre data-lang="jsx"><code>useEffect(() =&gt; {\n  // ۱) setup: بعد از رندر اجرا می‌شود\n  document.title = "محصول " + id;\n\n  return () =&gt; {\n    // ۲) cleanup: قبل از اجرای بعدی و هنگام unmount\n  };\n}, [id]); // ۳) dependencies: فقط وقتی id عوض شد</code></pre>' +
            '<ul>' +
            '<li>آرایه‌ی خالی <code>[]</code>: فقط یک بار بعد از mount (و cleanup هنگام unmount).</li>' +
            '<li>بدون آرایه: بعد از هر رندر.</li>' +
            '<li>با وابستگی: وقتی حداقل یکی از آن‌ها با مقدار قبلی (با <code>Object.is</code>) فرق کند.</li>' +
            '<li>هر چیزی که از بیرون effect می‌خوانی (props، state، تابع) باید در وابستگی‌ها باشد؛ قانون exhaustive-deps را جدی بگیر.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>برای محاسبه از effect استفاده نکن</b><p>اگر چیزی از props و state قابل محاسبه است (فیلتر کردن لیست، مجموع قیمت)، در بدنه‌ی کامپوننت حسابش کن؛ نه در state و نه در effect. effect فقط برای «هماهنگی با بیرون» است.</p></div></div>'
        },
        {
          t: 'داده‌واکشی و جلوگیری از race condition',
          h: '<pre data-lang="jsx"><code>function ProductPage({ id }: { id: string }) {\n  const [state, setState] = useState&lt;{ loading: boolean; product?: Product; error?: string }&gt;({\n    loading: true,\n  });\n\n  useEffect(() =&gt; {\n    const ctrl = new AbortController();\n    setState({ loading: true });\n\n    async function load() {\n      try {\n        const res = await fetch("/api/products/" + id, { signal: ctrl.signal });\n        if (!res.ok) throw new Error("HTTP " + res.status);\n        const product = await res.json();\n        setState({ loading: false, product });\n      } catch (err) {\n        if ((err as Error).name === "AbortError") return; // درخواست قبلی لغو شد\n        setState({ loading: false, error: (err as Error).message });\n      }\n    }\n    load();\n\n    return () =&gt; ctrl.abort();\n  }, [id]);\n}\n</code></pre>' +
            '<p>اگر id سریع عوض شود، درخواست قدیمی با cleanup لغو می‌شود تا نتیجه‌ی دیرتررسیده، داده‌ی جدید را خراب نکند. این «race condition» یکی از رایج‌ترین باگ‌های async در React است.</p>' +
            '<p><strong>در دنیای واقعی:</strong> برای واکشی داده از React Query / TanStack Query / SWR استفاده کن. آن‌ها کش، تلاش مجدد، لغو، به‌روزرسانی پس‌زمینه و حالت‌های loading/error را آماده دارند و تو مجبور نیستی این کد را در هر کامپوننت تکرار کنی.</p>'
        },
        {
          t: 'cleanup، اشتراک‌ها و StrictMode',
          h: '<pre data-lang="jsx"><code>// اشتراک به رویداد بیرونی\nuseEffect(() =&gt; {\n  const onKey = (e: KeyboardEvent) =&gt; {\n    if (e.key === "Escape") close();\n  };\n  window.addEventListener("keydown", onKey);\n  return () =&gt; window.removeEventListener("keydown", onKey);\n}, [close]);\n\n// تایمر\nuseEffect(() =&gt; {\n  const id = setInterval(tick, 1000);\n  return () =&gt; clearInterval(id);\n}, []);</code></pre>' +
            '<ul>' +
            '<li><strong>در development هر effect در StrictMode یک دور اضافه اجرا می‌شود</strong> (mount → cleanup → mount) تا مطمئن شود setup و cleanup درست جفت‌اند؛ در production این دور اضافه نیست. اگر تایمر یا listener را پاک نکنی، این تست لو می‌دهد.</li>' +
            '<li><strong>تابع‌ها در وابستگی‌ها:</strong> اگر تابعی از props داخل effect استفاده می‌شود و هر رندر ساخته می‌شود، یا با <code>useCallback</code> پایدارش کن یا تعریفش را داخل خود effect ببر.</li>' +
            '<li><strong>useLayoutEffect:</strong> نسخه‌ای که قبل از رنگ‌آمیزی صفحه اجرا می‌شود؛ فقط برای اندازه‌گیری چیدمان یا جلوگیری از پرش بصری. در بقیه موارد useEffect کافی است.</li>' +
            '<li><strong>Event handler در effect:</strong> از React 19.2 به بعد می‌توانی با <code>useEffectEvent</code> منطق رویداد را بدون اضافه کردن به وابستگی‌ها جدا کنی؛ در React 18 و 19.0/19.1 این API پایدار نیست و باید از الگوی latest-ref استفاده کنی (آخرین callback را در یک ref نگه دار و داخل effect از ref بخوان).</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>سؤال طلایی</b><p>قبل از نوشتن effect از خودت بپرس: «آیا این کد واقعاً باید بعد از رندر و هماهنگ با بیرون اجرا شود؟» اگر فقط قرار است چیزی را از state یا props حساب کنی، جواب منفی است.</p></div></div>'
        }
      ],
      demo: 'effect-deps',
      demoNote: 'وابستگی‌ها را عوض کن، مقدارها را تغییر بده و ببین effect کِی اجرا می‌شود یا closure کهنه می‌بیند.',
      quiz: {
        q: 'کدام کار را نباید در useEffect انجام داد؟',
        opts: ['اشتراک به رویداد window', 'لغو درخواست شبکه در cleanup', 'محاسبه‌ی مجموع قیمت لیست از روی state برای نمایش', 'تغییر عنوان صفحه'],
        a: 2,
        why: 'محاسبه‌ی مجموع از روی state یک مقدار مشتق‌شده است و باید مستقیم در بدنه‌ی کامپوننت محاسبه شود؛ گذاشتنش در state یا effect رندر اضافه و احتمال ناسازگاری می‌آورد.'
      }
    },
    {
      id: 'react-advanced-hooks',
      title: 'useRef، useReducer، Context و هوک‌های کاستوم',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'ref برای مقدارهای غیررندری، reducer برای وضعیت‌های پیچیده، Context برای اشتراک بدون prop drilling و ساخت هوک شخصی.',
      tags: ['react', 'useref', 'usereducer', 'context', 'custom hooks', 'memo'],
      sections: [
        {
          t: 'useRef: حافظه‌ی بین رندرها بدون رندر',
          h: '<p>با <code>useRef</code> یک شیء با کلید <code>current</code> می‌گیری که بین رندرها باقی می‌ماند و تغییرش باعث رندر نمی‌شود. دو کاربرد اصلی دارد:</p>' +
            '<pre data-lang="jsx"><code>// ۱) دسترسی به عنصر DOM\nconst inputRef = useRef&lt;HTMLInputElement&gt;(null);\nuseEffect(() =&gt; { inputRef.current?.focus(); }, []);\nreturn &lt;input ref={inputRef} /&gt;;\n\n// ۲) نگه‌داشتن مقدارهای غیررندری\nconst timerRef = useRef&lt;number | null&gt;(null);\nconst start = () =&gt; {\n  timerRef.current = window.setInterval(tick, 1000);\n};\nconst stop = () =&gt; {\n  if (timerRef.current) clearInterval(timerRef.current);\n};\n\n// ۳) ذخیره‌ی مقدار قبلی\nconst prevCount = useRef(count);\nuseEffect(() =&gt; { prevCount.current = count; });</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>ref را در رندر نخوان</b><p>خواندن یا نوشتن <code>ref.current</code> در حین رندر، با مدل ذهنی React در تضاد است و در حالت هم‌زمان (Concurrent) می‌تواند باگ‌دار شود. خواندن/نوشتن ref کار event handler و effect است.</p></div></div>' +
            '<p><strong>forwardRef:</strong> وقتی کامپوننت خودت باید ref را به عنصر داخلی پاس بدهد (مثلاً در Design System)، با <code>forwardRef</code> یا در React 19 با <code>ref</code> به‌عنوان prop معمولی این کار را انجام بده.</p>'
        },
        {
          t: 'useReducer و Context',
          h: '<p>وقتی تغییرات state پیچیده‌اند و چند فیلد به هم وابسته‌اند، <code>useReducer</code> منطق را در یک تابع خالص جمع می‌کند و تست‌کردنش راحت است:</p>' +
            '<pre data-lang="tsx"><code>type Action =\n  | { type: "add"; item: Item }\n  | { type: "remove"; id: string }\n  | { type: "clear" };\n\nfunction cartReducer(state: Item[], action: Action): Item[] {\n  switch (action.type) {\n    case "add": return [...state, action.item];\n    case "remove": return state.filter((i) =&gt; i.id !== action.id);\n    case "clear": return [];\n    default: return state;\n  }\n}\n\nconst [cart, dispatch] = useReducer(cartReducer, []);\ndispatch({ type: "add", item });</code></pre>' +
            '<p><strong>Context</strong> برای به اشتراک گذاشتن داده‌ای است که خیلی از کامپوننت‌ها در عمق‌های مختلف می‌خواهند (تم، زبان، کاربر فعلی، سبد خرید) بدون این‌که در هر لایه prop رد شود.</p>' +
            '<pre data-lang="tsx"><code>type ThemeContextValue = { theme: Theme; setTheme: React.Dispatch&lt;React.SetStateAction&lt;Theme&gt;&gt; };\nconst ThemeContext = createContext&lt;ThemeContextValue | null&gt;(null);\n\nexport function ThemeProvider({ children }: { children: React.ReactNode }) {\n  const [theme, setTheme] = useState&lt;Theme&gt;("light");\n  const value = useMemo(() =&gt; ({ theme, setTheme }), [theme]);\n  return &lt;ThemeContext.Provider value={value}&gt;{children}&lt;/ThemeContext.Provider&gt;;\n}\n\nexport function useTheme() {\n  const ctx = useContext(ThemeContext);\n  if (!ctx) throw new Error("useTheme باید داخل ThemeProvider استفاده شود");\n  return ctx;\n}</code></pre>' +
            '<ul>' +
            '<li>Context را برای state پرتغییر (مثل مقدار input) استفاده نکن؛ هر تغییر Context همه‌ی مصرف‌کننده‌ها را رندر می‌کند.</li>' +
            '<li>الگوی خوب: Context + هوک کاستوم با خطای واضح اگر Provider نبود، + <code>useMemo</code> برای value.</li>' +
            '<li>Context جایگزین کتابخانه‌ی state نیست؛ ابزاری برای <em>تزریق وابستگی</em> است.</li>' +
            '</ul>'
        },
        {
          t: 'هوک‌های کاستوم',
          h: '<p>هوک کاستوم تابعی است که با <code>use</code> شروع می‌شود، از هوک‌های دیگر استفاده می‌کند و منطق قابل استفاده‌ی مجدد را بسته‌بندی می‌کند. هر هوک کاستوم یک «کامپوننت بدون UI» است.</p>' +
            '<pre data-lang="tsx"><code>function readStored&lt;T&gt;(key: string, initial: T): T {\n  if (typeof window === "undefined") return initial; // SSR: localStorage نیست\n  try {\n    const raw = window.localStorage.getItem(key);\n    return raw ? (JSON.parse(raw) as T) : initial;\n  } catch { return initial; }\n}\n\nfunction useLocalStorage&lt;T&gt;(key: string, initial: T): [T, (v: T | ((p: T) =&gt; T)) =&gt; void] {\n  const [entry, setEntry] = useState(() =&gt; ({ key, value: readStored(key, initial) }));\n  // با تغییر key دوباره بخوان، وگرنه مقدار key قبلی داخل key جدید نوشته می‌شود\n  if (entry.key !== key) setEntry({ key, value: readStored(key, initial) });\n  const value = entry.key === key ? entry.value : readStored(key, initial);\n\n  useEffect(() =&gt; {\n    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch {}\n  }, [key, value]);\n\n  // همگام‌سازی بین تب‌ها\n  useEffect(() =&gt; {\n    const onStorage = (e: StorageEvent) =&gt; {\n      if (e.key === key) setEntry({ key, value: readStored(key, initial) });\n    };\n    window.addEventListener("storage", onStorage);\n    return () =&gt; window.removeEventListener("storage", onStorage);\n  }, [key, initial]);\n\n  const setValue = (v: T | ((p: T) =&gt; T)) =&gt;\n    setEntry((prev) =&gt; ({\n      key,\n      value: typeof v === "function"\n        ? (v as (p: T) =&gt; T)(prev.key === key ? prev.value : readStored(key, initial))\n        : v,\n    }));\n\n  return [value, setValue];\n}\n\n// هوک debounce\nfunction useDebouncedValue&lt;T&gt;(value: T, delay = 300): T {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() =&gt; {\n    const id = setTimeout(() =&gt; setDebounced(value), delay);\n    return () =&gt; clearTimeout(id);\n  }, [value, delay]);\n  return debounced;\n}\n\n// استفاده\nconst [theme, setTheme] = useLocalStorage("theme", "light");\nconst query = useDebouncedValue(input, 400);</code></pre>' +
            '<ul>' +
            '<li><strong>قوانین هوک‌ها:</strong> فقط در سطح بالای کامپوننت یا هوک کاستوم صدا بزن؛ نه داخل شرط، حلقه یا بعد از return. چون React ترتیب فراخوانی هوک‌ها را برای تطبیق state نگه می‌دارد.</li>' +
            '<li>نام هوک را از کارش بگیر: <code>useFetch</code>، <code>useMediaQuery</code>، <code>useOnClickOutside</code>، <code>useIntersection</code>.</li>' +
            '<li>هر هوک فقط یک مسئله را حل کند؛ هوک‌های غول با ده خروجی نساز.</li>' +
            '<li>کامپوننت خودش را هم می‌توانی مثل هوک «ترکیب» کنی؛ لازم نیست همه‌چیز هوک باشد.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>کتابخانه‌های مفید</b><p>قبل از نوشتن هوک‌های رایج (media query، intersection، click outside، local storage، debounce) نگاهی به <code>usehooks-ts</code> یا <code>@mantine/hooks</code> بینداز؛ معمولاً نسخه‌ی تست‌شده دارند.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام گزینه درباره‌ی Context درست است؟',
        opts: ['Context جایگزین کامل Redux است و برای همه‌ی stateها خوب است', 'Context برای اشتراک داده‌های کم‌تغییر در سراسر درخت است و تغییرش همه‌ی مصرف‌کننده‌ها را رندر می‌کند', 'هر بار که Context عوض شود فقط یک کامپوننت رندر می‌شود', 'Context فقط در کلاس‌ها کار می‌کند'],
        a: 1,
        why: 'Context ابزار تزریق داده است؛ برای داده‌های پرتغییر باعث رندرهای زیاد می‌شود و کتابخانه‌های state با اشتراک انتخابی بهتر عمل می‌کنند.'
      }
    },
    {
      id: 'react-performance',
      title: 'رندر مجدد، reconciliation و بهینه‌سازی',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'چرا کامپوننت‌ها دوباره رندر می‌شوند؟ memo، useMemo، useCallback، key و الگوهای واقعی بهینه‌سازی بدون بهینه‌سازی زودهنگام.',
      tags: ['react', 'performance', 'memo', 'usememo', 'usecallback', 'reconciliation', 'profiler'],
      sections: [
        {
          t: 'چه زمانی رندر مجدد رخ می‌دهد؟',
          h: '<p>یک کامپوننت وقتی دوباره رندر می‌شود که:</p>' +
            '<ol>' +
            '<li>state خودش تغییر کند.</li>' +
            '<li>والدش رندر شود (مگر این‌که props عوض نشده باشد و با memo محافظت شده باشد).</li>' +
            '<li>Contextی که مصرف می‌کند تغییر کند.</li>' +
            '</ol>' +
            '<p>رندر مجدد به‌خودی‌خود بد نیست؛ React خیلی سریع است و DOM فقط برای تفاوت‌ها عوض می‌شود. مشکل وقتی شروع می‌شود که رندرها به کار سنگین یا تعداد زیاد برسند.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>قانون اول</b><p>اول اندازه بگیر (React DevTools ← Profiler)، بعد بهینه کن. <code>useMemo</code> و <code>memo</code> رایگان نیستند: حافظه و پیچیدگی می‌خواهند.</p></div></div>'
        },
        {
          t: 'ابزارها: memo، useMemo، useCallback',
          h: '<pre data-lang="tsx"><code>// ۱) memo: اگر props عوض نشده، رندر نشود\nconst ProductRow = React.memo(function ProductRow({ product }: { product: Product }) {\n  return &lt;li&gt;{product.name}&lt;/li&gt;;\n});\n\n// ۲) useMemo: نتیجه‌ی محاسبه‌ی سنگین را کش کن\nconst filtered = useMemo(\n  () =&gt; products.filter((p) =&gt; p.name.includes(query)),\n  [products, query]\n);\n\n// ۳) useCallback: تابع را پایدار نگه دار تا memo والد نشکند\nconst handleDelete = useCallback((id: string) =&gt; {\n  setItems((prev) =&gt; prev.filter((i) =&gt; i.id !== id));\n}, []);</code></pre>' +
            '<p><strong>نکته‌ی مهم:</strong> اگر به <code>memo</code>شده کامپوننت تابع inline بدهی (<code>onDelete={() =&gt; ...}</code>)، هر رندر تابع جدید است و memo بی‌فایده می‌شود. یا با <code>useCallback</code> تابع را پایدار کن یا callback را به‌صورت id بگیر (پاس دادن <code>onDelete(id)</code> به جای <code>onDelete()</code>).</p>' +
            '<pre data-lang="tsx"><code>// به‌جای تابع inline برای هر ردیف، از delegation و data-attribute استفاده کن\n&lt;ul onClick={(e) =&gt; {\n  const li = (e.target as HTMLElement).closest("li[data-id]");\n  if (li) handleDelete(li.dataset.id!);\n}}&gt;\n  {items.map((item) =&gt; &lt;ProductRow key={item.id} product={item} /&gt;)}\n&lt;/ul&gt;</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>دوست memo نشو</b><p>اضافه کردن memo به همه‌چیز کد را پیچیده می‌کند. فقط جایی که Profiler نشان می‌دهد رندر گران است یا کامپوننت‌ها واقعاً زیاد رندر می‌شوند از آن استفاده کن.</p></div></div>'
        },
        {
          t: 'الگوهای بهینه‌سازی واقعی',
          h: '<ul>' +
            '<li><strong>state را پایین ببر:</strong> اگر یک ورودی فقط یک بخش کوچک را تحت تأثیر قرار می‌دهد، state را همان‌جا بگذار تا فرزندان دیگر رندر نشوند.</li>' +
            '<li><strong>children را پاس بده:</strong> اگر کامپوننت گران با children تزریق شود، وقتی والد رندر می‌شود همان عناصر children دوباره ساخته نمی‌شوند.</li>' +
            '<li><strong>لیست‌های بلند:</strong> برای هزاران ردیف از virtualization (TanStack Virtual) استفاده کن تا فقط ردیف‌های قابل مشاهده در DOM باشند.</li>' +
            '<li><strong>تقسیم کد:</strong> <code>React.lazy</code> + <code>Suspense</code> برای بخش‌های سنگین یا مسیرهای کمتر استفاده‌شده.</li>' +
            '<li><strong>key پایدار:</strong> برای لیست‌های قابل مرتب‌سازی/حذف، key باید شناسه‌ی آیتم باشد نه ایندکس.</li>' +
            '<li><strong>Context را تقسیم کن:</strong> به‌جای یک Context بزرگ برای همه‌چیز، چند Context کوچک بساز تا هر مصرف‌کننده فقط به چیزی که لازم دارد گوش بدهد.</li>' +
            '<li><strong>Transitions:</strong> در React 18+ با <code>useTransition</code> یا <code>useDeferredValue</code> می‌توانی ورودی‌های فوری (تایپ) را از به‌روزرسانی‌های سنگین لیست جدا کنی.</li>' +
            '</ul>' +
            '<pre data-lang="tsx"><code>const [query, setQuery] = useState("");\nconst deferredQuery = useDeferredValue(query);\n// ورودی فوری جواب می‌دهد، فیلتر لیست سنگین کمی عقب‌تر\nconst list = useMemo(() =&gt; filterBigList(deferredQuery), [deferredQuery]);\n\n// تقسیم کد\nconst Chart = React.lazy(() =&gt; import("./Chart"));\n&lt;Suspense fallback={&lt;p&gt;در حال بارگذاری…&lt;/p&gt;}&gt;{show &amp;&amp; &lt;Chart /&gt;}&lt;/Suspense&gt;</code></pre>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>ترتیب اقدام در عمل</b><p>۱) Profiler: کدام کامپوننت کند است؟ ۲) آیا می‌توان state را پایین‌تر برد یا کار را کم کرد؟ ۳) آیا محاسبه‌ی سنگین فقط به یک prop بستگی دارد (useMemo)؟ ۴) آیا کامپوننت memoشده تابع جدید می‌گیرد؟ ۵) در آخر memo.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کامپوننتی که با React.memo پوشیده شده، چرا ممکن است باز هم رندر شود؟',
        opts: ['memo همیشه بی‌اثر است', 'چون prop جدیدی گرفته (مثلاً تابع inline که هر رندر ساخته می‌شود) یا Contextش عوض شده یا state خودش تغییر کرده', 'فقط اگر key نداشته باشد', 'چون React نمی‌تواند کامپوننت‌های تابعی را memo کند'],
        a: 1,
        why: 'memo فقط مقایسه‌ی سطحی props را انجام می‌دهد؛ reference جدید برای propهای تابعی/شیئی، تغییر state داخلی یا Context باعث رندر می‌شود.'
      }
    },
    {
      id: 'react-patterns',
      title: 'الگوهای کامپوننت در React',
      mins: '۹',
      lvl: 'senior',
      summary: 'ترکیب (composition)، کامپوننت‌های Compound، الگوهای کنترل‌شده/غیرکنترل‌شده، render props، HOC و پورتال‌ها؛ طراحی کتابخانه‌ی UI تمیز.',
      tags: ['react', 'patterns', 'composition', 'compound components', 'portal', 'hoc', 'render props'],
      sections: [
        {
          t: 'ترکیب به‌جای وراثت',
          h: '<p>در React به‌جای ساخت سلسله‌مراتب کلاس‌ها، کامپوننت‌ها را با هم ترکیب می‌کنیم. <code>children</code> و propهای از نوع ReactNode ابزار اصلی‌اند:</p>' +
            '<pre data-lang="tsx"><code>function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {\n  return &lt;div className={"card " + className}&gt;{children}&lt;/div&gt;;\n}\nCard.Header = function CardHeader({ children }: { children: React.ReactNode }) {\n  return &lt;header className="card__header"&gt;{children}&lt;/header&gt;;\n};\nCard.Body = function CardBody({ children }: { children: React.ReactNode }) {\n  return &lt;div className="card__body"&gt;{children}&lt;/div&gt;;\n};\n\n&lt;Card&gt;\n  &lt;Card.Header&gt;عنوان&lt;/Card.Header&gt;\n  &lt;Card.Body&gt;محتوا&lt;/Card.Body&gt;\n&lt;/Card&gt;</code></pre>' +
            '<p>مزیت: انعطاف کامل در چیدمان محتوا بدون این‌که Card ده‌ها prop برای همه‌ی حالت‌ها بگیرد.</p>' +
            '<h3>Compound Components</h3>' +
            '<p>در کامپوننت‌های تعاملی (Tabs، Accordion، Select)، زیرکامپوننت‌ها از طریق Context با هم حرف می‌زنند تا API تمیزی داشته باشند:</p>' +
            '<pre data-lang="tsx"><code>const TabsContext = createContext&lt;{ active: string; setActive: (v: string) =&gt; void } | null&gt;(null);\n\nfunction Tabs({ defaultValue, children }: { defaultValue: string; children: React.ReactNode }) {\n  const [active, setActive] = useState(defaultValue);\n  return (\n    &lt;TabsContext.Provider value={{ active, setActive }}&gt;\n      &lt;div className="tabs"&gt;{children}&lt;/div&gt;\n    &lt;/TabsContext.Provider&gt;\n  );\n}\n\nfunction Tab({ value, children }: { value: string; children: React.ReactNode }) {\n  const ctx = useContext(TabsContext)!;\n  return (\n    &lt;button role="tab" aria-selected={ctx.active === value} onClick={() =&gt; ctx.setActive(value)}&gt;\n      {children}\n    &lt;/button&gt;\n  );\n}\n\nfunction TabPanel({ value, children }: { value: string; children: React.ReactNode }) {\n  const ctx = useContext(TabsContext)!;\n  return ctx.active === value ? &lt;div role="tabpanel"&gt;{children}&lt;/div&gt; : null;\n}</code></pre>' +
            '<p>نکته: مثال بالا فقط اسکلت آموزشی الگوست و قرارداد دسترس‌پذیری Tabs را کامل نمی‌کند؛ نسخه‌ی واقعی به <code>tablist</code>، اتصال <code>aria-controls</code> و <code>aria-labelledby</code>، مدیریت tabindex و پیمایش با Arrow/Home/End نیاز دارد. دسترس‌پذیری را جزو قرارداد کامپوننت کن و برای production از Radix یا React Aria استفاده کن، نه این‌که مصرف‌کننده یادش بماند.</p>'
        },
        {
          t: 'کنترل‌شده/غیرکنترل‌شده و Render Props',
          h: '<h3>الگوی دوگانه (Controlled / Uncontrolled)</h3>' +
            '<p>کامپوننت‌های کتابخانه‌ای (مثل Input یا Accordion) هم باید هم قابل کنترل از بیرون باشند هم بدون کنترل کار کنند:</p>' +
            '<pre data-lang="tsx"><code>function Accordion({ open: controlledOpen, defaultOpen = false, onOpenChange, children }) {\n  const [uncontrolled, setUncontrolled] = useState(defaultOpen);\n  const isControlled = controlledOpen !== undefined;\n  const open = isControlled ? controlledOpen : uncontrolled;\n\n  const toggle = () =&gt; {\n    if (!isControlled) setUncontrolled(!open);\n    onOpenChange?.(!open);\n  };\n  return &lt;div data-state={open ? "open" : "closed"}&gt;{children(open, toggle)}&lt;/div&gt;;\n}</code></pre>' +
            '<p>این دقیقاً همان الگویی است که Radix UI و MUI استفاده می‌کنند: <code>open</code> اگر داده شد کنترل‌شده، وگرنه <code>defaultOpen</code> پایه.</p>' +
            '<h3>Render Props و HOC</h3>' +
            '<p>قبل از هوک‌ها، برای اشتراک منطق از render props استفاده می‌شد (تابعی به‌عنوان child که داده را می‌گیرد). امروز معمولاً هوک کاستوم جای آن را می‌گیرد، اما گاهی برای کامپوننت‌های UI مفید است:</p>' +
            '<pre data-lang="tsx"><code>&lt;MouseTracker&gt;{({ x, y }) =&gt; &lt;p&gt;ماوس: {x}, {y}&lt;/p&gt;}&lt;/MouseTracker&gt;\n\n// HOC: برای تزریق prop یا رفتار به کامپوننت\nconst withAuth = (Wrapped) =&gt; function Authed(props) {\n  const user = useUser();\n  if (!user) return &lt;Redirect to="/login" /&gt;;\n  return &lt;Wrapped {...props} user={user} /&gt;;\n};\nconst Profile = withAuth(ProfilePage);</code></pre>' +
            '<p>HOC نام تابع را در DevTools خراب می‌کند و لایه‌های تودرتو می‌سازد؛ در کد مدرن ترجیح بده منطق را در هوک بگذاری یا از layout route استفاده کنی.</p>'
        },
        {
          t: 'پورتال، دسترس‌پذیری و انتخاب الگو',
          h: '<p><strong>Portal</strong> اجازه می‌دهد محتوایی (مودال، تولتیپ، منوی کشویی) را بیرون از سلسله‌مراتب DOM والد رندر کنی، بدون این‌که Context یا eventهای React قطع شوند:</p>' +
            '<pre data-lang="tsx"><code>import { createPortal } from "react-dom";\n\nfunction Modal({ open, onClose, children }: ModalProps) {\n  useEffect(() =&gt; {\n    if (!open) return;\n    const onKey = (e: KeyboardEvent) =&gt; e.key === "Escape" &amp;&amp; onClose();\n    document.addEventListener("keydown", onKey);\n    document.body.style.overflow = "hidden";\n    return () =&gt; {\n      document.removeEventListener("keydown", onKey);\n      document.body.style.overflow = "";\n    };\n  }, [open, onClose]);\n\n  if (!open) return null;\n  return createPortal(\n    &lt;div className="overlay" onClick={onClose} role="presentation"&gt;\n      &lt;div role="dialog" aria-modal="true" onClick={(e) =&gt; e.stopPropagation()}&gt;{children}&lt;/div&gt;\n    &lt;/div&gt;,\n    document.body\n  );\n}</code></pre>' +
            '<ul>' +
            '<li>برای انتخاب الگو، اول سؤال «چه کسی کنترل را دارد؟» را جواب بده: مصرف‌کننده (کنترل‌شده/compound) یا خود کامپوننت (غیرکنترل‌شده با پیش‌فرض‌ها).</li>' +
            '<li>هر چه کامپوننت عمومی‌تر، APIش باید ساده‌تر و قابل حدس‌تر باشد؛ <code>variant</code> و <code>size</code> را به‌جای ده‌ها prop شبیه <code>isBigRed</code> بگذار.</li>' +
            '<li>دسترس‌پذیری را در کامپوننت‌های پایه حل کن: فوکوس، کیبورد، aria؛ نه این‌که به هر صفحه منتقل شود. مثال Modal بالا هم فقط اسکلت آموزشی است و فوکوس اولیه، focus trap، برگرداندن فوکوس و نام دسترس‌پذیر ندارد؛ برای production از <code>&lt;dialog&gt;</code> بومی یا Radix/React Aria استفاده کن.</li>' +
            '<li>State را تا جای ممکن نزدیک مصرف‌کننده نگه دار و برای تعامل‌های پیچیده reducer را در نظر بگیر.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>در مصاحبه‌ی سینیور</b><p>سؤال «کامپوننت قابل استفاده‌ی مجدد چطور طراحی می‌کنی؟» جواب خوب: با ترکیب (children)، جدا کردن منطق (هوک) از ظاهر، API کوچک و صریح، پوشش حالت‌های loading/error/empty و دسترس‌پذیری.</p></div></div>'
        }
      ],
      quiz: {
        q: 'الگوی Compound Components (مثل Tabs و Tab) بیشتر برای چه مناسب است؟',
        opts: ['برای همگام کردن منطق بین چند زیرکامپوننت با API خوانا', 'برای حذف کامل state', 'فقط برای کامپوننت‌های کلاسی', 'برای جایگزینی روتر'],
        a: 0,
        why: 'در این الگو زیرکامپوننت‌ها از طریق Context مشترک هماهنگ می‌شوند و مصرف‌کننده با JSX خوانا آن‌ها را کنار هم می‌چیند.'
      }
    },
{
      id: 'react-concurrent-suspense',
      title: 'Suspense، Error Boundary، Transitions و React 19',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'رندر همزمان (Concurrent) و قابلیت‌هایی که تجربه‌ی کاربر را نرم‌تر می‌کنند: Suspense، مرز خطا، useTransition، useDeferredValue و قابلیت‌های تازه‌ی React 19.',
      tags: ['suspense', 'error boundary', 'useTransition', 'useDeferredValue', 'react 19', 'concurrent'],
      sections: [
        {
          t: 'چرا رندر باید «همزمان» باشد؟',
          h: '<p>رندر معمولی React یک کار طولانی و غیرقابل‌توقف روی Main Thread است: تا تمام نشود، مرورگر نمی‌تواند به کلیک یا تایپ واکنش نشان دهد. رندر همزمان به React اجازه می‌دهد کار را تکه‌تکه کند، اولویت‌بندی کند و در صورت رسیدن ورودی مهم‌تر (مثل تایپ کاربر) آن را متوقف یا دور بریزد.</p>' +
            '<ul>' +
            '<li><strong>اورژانسی:</strong> تایپ، کلیک، hover — باید فوری پاسخ دهند.</li>' +
            '<li><strong>انتقالی (Transition):</strong> به‌روزرسانی نتایج جستجو، تغییر تب، بارگذاری لیست — می‌تواند کمی صبر کند.</li>' +
            '</ul>' +
            '<p>سه ابزار اصلی این دنیا: <code>Suspense</code>، <code>useTransition</code> و <code>useDeferredValue</code>.</p>'
        },
        {
          t: 'Suspense و Error Boundary',
          h: '<pre data-lang="jsx"><code>import { Suspense } from "react";\n\nfunction ProfilePage({ id }) {\n  return (\n    &lt;ErrorBoundary fallback={(err, retry) => &lt;ErrorBox error={err} onRetry={retry} /&gt;}&gt;\n      &lt;Suspense fallback={&lt;Skeleton /&gt;}&gt;\n        &lt;Profile id={id} /&gt;   {/* داده را با use() یا کتابخانه‌ای مثل TanStack Query می‌گیرد */}\n      &lt;/Suspense&gt;\n    &lt;/ErrorBoundary&gt;\n  );\n}</code></pre>' +
            '<ul>' +
            '<li><strong>Suspense:</strong> وقتی کامپوننت Promise معلق (ثبت‌شده) بخواند، React جایگزین fallback را نشان می‌دهد تا داده آماده شود. این در React 19 با هوک <code>use(promise)</code> مستقیم در کلاینت هم کار می‌کند؛ فقط Promise را داخل هر رندر نساز، وگرنه حلقه‌ی تعلیق و درخواست تکراری می‌سازی: Promise باید cache شده باشد یا از بیرون کامپوننت و کتابخانه‌ی داده بیاید.</li>' +
            '<li><strong>Error Boundary:</strong> خطای رندر یا چرخه‌ی حیات فرزندان را می‌گیرد و به‌جای صفحه‌ی سفید، UI جایگزین نشان می‌دهد. باید کلاس کامپوننت با <code>getDerivedStateFromError</code> یا کتابخانه‌ای مثل react-error-boundary باشد؛ هوک ندارد.</li>' +
            '<li><strong>خطاهای گرفته‌نشده:</strong> خطا در Event Handler یا کد async را Error Boundary نمی‌گیرد؛ آن‌ها را خودت با try/catch و وضعیت خطا مدیریت کن.</li>' +
            '<li><strong>مرزها را فکر شده بگذار:</strong> یک مرز دور کل اپ + مرزهای کوچک‌تر دور بخش‌های مستقل، تا خرابی یک ویجت بقیه‌ی صفحه را از کار نیندازد.</li>' +
            '</ul>'
        },
        {
          t: 'useTransition و useDeferredValue',
          h: '<pre data-lang="jsx"><code>function SearchPage({ allResults }) {\n  const [query, setQuery] = useState("");\n  const [list, setList] = useState(allResults);\n  const [isPending, startTransition] = useTransition();\n\n  function onChange(e) {\n    const value = e.target.value;\n    setQuery(value);              // فوری: ورودی کنترل‌شده روان می‌ماند\n    startTransition(() => {       // کم‌اهمیت‌تر: لیست سنگین بعداً به‌روز می‌شود\n      setList(filterResults(allResults, value));\n    });\n  }\n\n  return (\n    &lt;&gt;\n      &lt;input value={query} onChange={onChange} /&gt;\n      &lt;div className={isPending ? "dim" : ""}&gt;&lt;Results items={list} /&gt;&lt;/div&gt;\n    &lt;/&gt;\n  );\n}</code></pre>' +
            '<ul>' +
            '<li><strong>useTransition:</strong> به‌روزرسانی کند را در اولویت پایین می‌گذارد تا تایپ کاربر معطل نماند؛ <code>isPending</code> برای نشان دادن وضعیت در انتظار است.</li>' +
            '<li><strong>به تعویق انداختن مقدار:</strong> <code>const deferred = useDeferredValue(query)</code> وقتی نمی‌خواهی <code>setState</code> را در transition بپیچی؛ مقدار قدیمی را نگه می‌دارد و بعد به‌روز می‌کند.</li>' +
            '<li><strong>کجا به کار می‌آید؟</strong> فیلتر لیست‌های بزرگ، تغییر تب با نمودار سنگین، پیش‌نمایش جستجو، تغییر مسیر در روتر.</li>' +
            '<li><strong>هزینه‌ی ساخت:</strong> این به‌روزرسانی ممکن است دو بار رندر شود؛ آن را دور کارهای خیلی سریع و ارزان نپیچ.</li>' +
            '</ul>'
        },
        {
          t: 'قابلیت‌های تازه‌ی React 19',
          h: '<ul>' +
            '<li><strong>Actions و useActionState:</strong> فرم‌ها با <code>&lt;form action={fn}&gt;</code>، مدیریت خودکار وضعیت در انتظار، خطا و ریست فرم.</li>' +
            '<li><strong>useOptimistic:</strong> نمایش فوری نتیجه‌ی خوشبینانه (مثلاً پیام ارسال‌شده) و برگشت خودکار در صورت خطا.</li>' +
            '<li><strong>useFormStatus:</strong> برای دکمه‌ی ارسال که بدون پاس دادن prop می‌فهمد فرم در حال ارسال است.</li>' +
            '<li><strong>ref به‌عنوان prop:</strong> دیگر نیازی به <code>forwardRef</code> نیست؛ <code>function Input({ ref })</code> کافی است.</li>' +
            '<li><strong>Document Metadata:</strong> <code>&lt;title&gt;</code>، <code>&lt;meta&gt;</code> و <code>&lt;link&gt;</code> را مستقیم در کامپوننت بنویس تا React آن‌ها را به head منتقل کند.</li>' +
            '<li><strong>React Compiler (اختیاری):</strong> بهینه‌سازی خودکار memoization؛ کد را ساده‌تر می‌کند و نیازی به useMemo/useCallback دستی در خیلی از جاها نیست، ولی هنوز باید قواعد React را رعایت کنی.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>اشتباه رایج</b><p>«useTransition کندی را حل می‌کند» غلط است: رندر سنگین را غیرمسدودکننده‌تر می‌کند ولی زمان CPU کم نمی‌شود. اگر کمبود اصلی الگوریتم یا تعداد کامپوننت‌هاست، ابتدا همان را اصلاح کن (تقسیم کد، مجازی‌سازی لیست، محاسبه در Worker).</p></div></div>'
        }
      ],
      quiz: {
        q: 'کاربر در ورودی جستجوی بزرگ تایپ می‌کند و لیست نتایج کند به‌روز می‌شود. کدام ابزار تجربه را روان‌تر می‌کند؟',
        opts: ['گذاشتن کل صفحه در Error Boundary', 'useTransition یا useDeferredValue برای اولویت پایین‌تر دادن به به‌روزرسانی لیست و فوری نگه‌داشتن ورودی', 'حذف input کنترل‌شده و استفاده از ref', 'استفاده از dangerouslySetInnerHTML'],
        a: 1,
        why: 'Transition به‌روزرسانی سنگین را قابل‌توقف و کم‌اولویت می‌کند تا React ابتدا ورودی کاربر را رسم کند و صفحه پاسخ‌گو بماند.'
      }
    }
  ]
});
