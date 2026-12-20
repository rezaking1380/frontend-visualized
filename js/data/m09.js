(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'state-data',
  num: '۰۹',
  title: 'مدیریت وضعیت و داده',
  desc: 'واکشی داده، کش سرور، state سراسری، فرم‌ها، روتینگ و کار حرفه‌ای با APIها؛ ستون فقرات اپلیکیشن‌های واقعی.',
  lessons: [
    {
      id: 'data-fetching',
      title: 'واکشی داده و کش سرور',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'چرا useEffect برای fetch کافی نیست؟ مدل ذهنی React Query: stale-while-revalidate، کلیدها، mutation و ابطال کش.',
      tags: ['react', 'react query', 'tanstack query', 'swr', 'caching', 'server state'],
      sections: [
        {
          t: 'داده‌ی سرور با داده‌ی کلاینت فرق دارد',
          h: '<p>داده‌ی سرور مال تو نیست: جای دیگری زندگی می‌کند، ممکن است تغییر کرده باشد، در چند کامپوننت استفاده می‌شود و به کش، همگام‌سازی و ابطال نیاز دارد. نوشتن همه‌ی این‌ها با <code>useEffect</code> و <code>useState</code> در هر صفحه، تکرار زیاد و باگ‌های ریز می‌آورد (race condition، نبود کش، عدم retry، loading تکراری).</p>' +
            '<p>کتابخانه‌های <strong>Server State</strong> مثل TanStack Query (React Query) و SWR دقیقاً همین کار را حل می‌کنند:</p>' +
            '<pre data-lang="tsx"><code>import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";\n\nfunction useProducts() {\n  return useQuery({\n    queryKey: ["products"],\n    queryFn: async () =&gt; {\n      const res = await fetch("/api/products");\n      if (!res.ok) throw new Error("خطا در دریافت محصولات");\n      return res.json() as Promise&lt;Product[]&gt;;\n    },\n    staleTime: 60_000, // تا یک دقیقه داده تازه حساب می‌شود\n  });\n}\n\nfunction ProductList() {\n  const { data, isPending, isError, error, refetch } = useProducts();\n  if (isPending) return &lt;Skeleton /&gt;;\n  if (isError) return &lt;ErrorBox message={error.message} onRetry={refetch} /&gt;;\n  return &lt;ul&gt;{data.map((p) =&gt; &lt;li key={p.id}&gt;{p.name}&lt;/li&gt;)}&lt;/ul&gt;;\n}</code></pre>' +
            '<div class="callout"><span class="ci">💡</span><div><b>Stale-While-Revalidate</b><p>بار اول که هنوز چیزی در کش نیست، حالت <code>pending</code> و skeleton داری. از بار دوم به بعد، داده‌ی کش‌شده فوری نشان داده می‌شود و اگر کهنه (stale) شده باشد، نسخه‌ی تازه در پس‌زمینه واکشی می‌شود؛ یعنی اسپینر فقط در بارگذاری اول دیده می‌شود، نه در هر بازگشت به صفحه.</p><p>نکته‌ی مهم: پایان <code>staleTime</code> به‌تنهایی هیچ واکشی‌ای زمان‌بندی نمی‌کند؛ فقط داده را «کهنه» علامت می‌زند. واکشی دوباره وقتی اتفاق می‌افتد که یک رویداد محرک رخ دهد: mount شدن دوباره‌ی کامپوننت، برگشت فوکوس به پنجره، وصل شدن دوباره‌ی شبکه، invalidation دستی، یا <code>refetch</code> صریح.</p></div></div>'
        },
        {
          t: 'کلیدها، Mutation و ابطال کش',
          h: '<pre data-lang="tsx"><code>// واکشی وابسته به پارامتر — کلید بخشی از هویت کش است\nfunction useProduct(id: string) {\n  return useQuery({\n    queryKey: ["products", id],\n    queryFn: () =&gt; fetchProduct(id),\n    enabled: Boolean(id),\n  });\n}\n\n// تغییر داده (mutation) + به‌روزرسانی کش\nfunction useAddProduct() {\n  const qc = useQueryClient();\n  return useMutation({\n    mutationFn: (newProduct: NewProduct) =&gt;\n      fetch("/api/products", {\n        method: "POST",\n        headers: { "Content-Type": "application/json" },\n        body: JSON.stringify(newProduct),\n      }).then((r) =&gt; {\n        if (!r.ok) throw new Error("ثبت ناموفق");\n        return r.json();\n      }),\n    onSuccess: () =&gt; {\n      qc.invalidateQueries({ queryKey: ["products"] }); // کش لیست را تازه کن\n    },\n  });\n}</code></pre>' +
            '<ul>' +
            '<li><strong>queryKey ساختارمند:</strong> از سلسله‌مراتب کلید استفاده کن (<code>["products"]</code>، <code>["products", id]</code>، <code>["products", id, "reviews"]</code>) تا ابطال کش دقیق و آسان باشد.</li>' +
            '<li><strong>Optimistic Update:</strong> برای لایک یا حذف، UI را فوری عوض کن و اگر سرور خطا داد برگردان.</li>' +
            '<li><strong>Prefetch:</strong> وقتی کاربر روی لینک محصول hover کرد، صفحه‌ی بعدی را از قبل بگیر.</li>' +
            '<li><strong>Infinite Query:</strong> برای اسکرول بی‌نهایت و صفحه‌بندی.</li>' +
            '<li><strong>وابستگی‌ها را ساده کن:</strong> بعد از mutation فقط دقیقاً همان چیزی را باطل کن که تغییر کرده، نه کل کش.</li>' +
            '</ul>' +
            '<pre data-lang="tsx"><code>// optimistic update نمونه‌وار\nuseMutation({\n  mutationFn: toggleLike,\n  onMutate: async (postId) =&gt; {\n    await qc.cancelQueries({ queryKey: ["post", postId] });\n    const prev = qc.getQueryData(["post", postId]);\n    qc.setQueryData(["post", postId], (old: Post) =&gt; ({ ...old, liked: !old.liked }));\n    return { prev };\n  },\n  onError: (_err, postId, ctx) =&gt; {\n    qc.setQueryData(["post", postId], ctx?.prev); // برگشت در صورت خطا\n  },\n  onSettled: (_d, _e, postId) =&gt; qc.invalidateQueries({ queryKey: ["post", postId] }),\n});</code></pre>'
        },
        {
          t: 'بدون کتابخانه و با Next.js',
          h: '<p>اگر پروژه کوچک است یا نمی‌خواهی وابستگی اضافه کنی، حداقل این‌ها را خودت مدیریت کن:لغو درخواست، حالت‌های loading/error/data، جلوگیری از setState بعد از unmount و کش ساده در سطح ماژول.</p>' +
            '<p>در Next.js (App Router) بخشی از داده‌واکشی در Server Component انجام می‌شود: کامپوننت <code>async</code> می‌نویسی و مستقیم <code>await</code> می‌کنی؛ برای داده‌های پرتغییر سمت کلاینت هم دوباره React Query را استفاده کن.</p>' +
            '<p>مدل کش را درست بشناس: از <strong>Next 15</strong> به بعد، <code>fetch</code> در سرور به‌صورت پیش‌فرض <strong>بدون کش</strong> است (در Next 14 پیش‌فرض کش می‌شد و خیلی‌ها را غافلگیر کرد). کش حالا opt-in است: یا <code>cache: "force-cache"</code>، یا <code>next: { revalidate: 60 }</code> برای تازگی زمان‌دار، یا <code>next: { tags: [...] }</code> برای ابطال دستی. همچنین از Next 15، <code>params</code> یک Promise است و باید <code>await</code> شود:</p>' +
            '<pre data-lang="tsx"><code>// Next.js App Router — Server Component (Next 15/16)\nexport default async function Page({ params }: { params: Promise&lt;{ id: string }&gt; }) {\n  const { id } = await params;\n  const res = await fetch("https://api.example.com/products/" + id, {\n    next: { revalidate: 60, tags: ["products"] }, // کش opt-in: ۶۰ ثانیه + ابطال با تگ\n  });\n  if (!res.ok) notFound();\n  const product = await res.json();\n  return &lt;ProductView product={product} /&gt;;\n}</code></pre>' +
            '<p>در <strong>Next 16</strong> مدل تازه‌ای هم هست: با فعال‌کردن <strong>Cache Components</strong> در تنظیمات، می‌توانی یک تابع یا کامپوننت را با دستور <code>\'use cache\'</code> صریحاً کش کنی و عمر و ابطالش را با <code>cacheLife</code> و <code>cacheTag</code> کنترل کنی. این مدل تدریجی است و جای همه‌ی کش‌های قبلی را یک‌شبه نمی‌گیرد؛ قبل از مهاجرت، مستندات همان نسخه‌ای را که نصب کرده‌ای بخوان. جزئیات بیشتر در فصل ۱۰.</p>' +
            '<pre data-lang="tsx"><code>// Next 16 — فقط با Cache Components فعال\nasync function getProducts() {\n  "use cache";\n  cacheLife("minutes");\n  cacheTag("products");\n  return db.product.findMany();\n}</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>اشتباه رایج: همه‌چیز در useEffect</b><p>اگر می‌بینی در چند کامپوننت کد مشابه <code>useEffect(fetch)</code> تکرار شده یا کاربران از کندی و داده‌ی قدیمی شکایت دارند، وقت مهاجرت به React Query یا مشابه آن است.</p></div></div>'
        }
      ],
      demo: 'swr-cache',
      demoNote: 'زمان را جلو ببر و واکشی را بزن تا کش تازه، کش کهنه و stale-while-revalidate را ببینی.',
      quiz: {
        q: 'staleTime در React Query چه کاری انجام می‌دهد؟',
        opts: ['کل زمانی که درخواست طول می‌کشد', 'مدتی که داده تازه حساب می‌شود و بدون واکشی دوباره استفاده می‌شود', 'مدت نگهداری کش بعد از بی‌استفاده شدن', 'تعداد تلاش مجدد'],
        a: 1,
        why: 'تا وقتی staleTime تمام نشده، داده‌ی کش تازه حساب می‌شود و واکشی دوباره انجام نمی‌شود. بعد از آن داده کهنه علامت می‌خورد و در اولین رویداد محرک (mount، فوکوس، reconnect یا invalidation) نسخه‌ی تازه در پس‌زمینه گرفته می‌شود؛ پایان staleTime به‌تنهایی تایمر واکشی نیست.'
      }
    },
    {
      id: 'state-management',
      title: 'مدیریت وضعیت: محلی، سراسری، سرور',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'چه stateی کجا باید زندگی کند؟ tree state، Context، Zustand، Redux Toolkit و انتخاب درست؛ بدون over-engineering.',
      tags: ['react', 'state management', 'zustand', 'redux', 'context', 'state machine'],
      sections: [
        {
          t: 'اول دسته‌بندی کن',
          h: '<p>قبل از انتخاب ابزار، نوع state را مشخص کن:</p>' +
            '<div class="table-wrap"><table><thead><tr><th>نوع</th><th>مثال</th><th>ابزار مناسب</th></tr></thead><tbody>' +
            '<tr><td>محلی (UI)</td><td>باز بودن مودال، مقدار ورودی، تب فعال</td><td><code>useState</code> در همان کامپوننت</td></tr>' +
            '<tr><td>مشترک بین چند کامپوننت</td><td>سبد خرید، تم، کاربر فعلی</td><td>Lifting state، Context یا Zustand</td></tr>' +
            '<tr><td>سرور</td><td>لیست محصولات، پروفایل</td><td>React Query / SWR / Next.js cache</td></tr>' +
            '<tr><td>URL</td><td>فیلترها، صفحه، تب، جستجو</td><td>SearchParams روتر — قابل اشتراک و رفرش‌پذیر</td></tr>' +
            '<tr><td>فرم</td><td>مقادیر و خطاهای فرم</td><td>React Hook Form / Formik</td></tr>' +
            '</tbody></table></div>' +
            '<p>بسیاری از اپلیکیشن‌ها با همین جدول بدون هیچ کتابخانه‌ی سراسری کار می‌کنند. <strong>State را تا جای ممکن نزدیک به جایی که استفاده می‌شود نگه دار.</strong> URL را دست‌کم نگیر: فیلترها و تب‌ها در URL یعنی لینک قابل اشتراک، دکمه‌ی Back درست و رفرش بدون از دست رفتن وضعیت.</p>'
        },
        {
          t: 'Redux Toolkit، Zustand و بقیه',
          h: '<p><strong>Zustand</strong> سبک، ساده و خوش‌دست است؛ store را با یک تابع می‌سازی و در کامپوننت با selector استفاده می‌کنی:</p>' +
            '<pre data-lang="ts"><code>import { create } from "zustand";\n\ntype CartState = {\n  items: Item[];\n  add: (item: Item) =&gt; void;\n  remove: (id: string) =&gt; void;\n  total: () =&gt; number;\n};\n\nexport const useCart = create&lt;CartState&gt;((set, get) =&gt; ({\n  items: [],\n  add: (item) =&gt; set((s) =&gt; ({ items: [...s.items, item] })),\n  remove: (id) =&gt; set((s) =&gt; ({ items: s.items.filter((i) =&gt; i.id !== id) })),\n  total: () =&gt; get().items.reduce((sum, i) =&gt; sum + i.price, 0),\n}));\n\n// در کامپوننت — فقط بخش لازم را انتخاب کن\nconst count = useCart((s) =&gt; s.items.length);\nconst add = useCart((s) =&gt; s.add);</code></pre>' +
            '<p><strong>Redux Toolkit</strong> برای اپ‌های بزرگ با نیاز به قواعد سخت‌گیرانه، DevTools قدرتمند، middleware (مثل saga/thunk/listener) و تاریخچه‌ی طولانی تیم مناسب است:</p>' +
            '<pre data-lang="ts"><code>import { createSlice, configureStore } from "@reduxjs/toolkit";\n\nconst cartSlice = createSlice({\n  name: "cart",\n  initialState: { items: [] as Item[] },\n  reducers: {\n    add(state, action: PayloadAction&lt;Item&gt;) {\n      state.items.push(action.payload); // Immer اجازه‌ی «تغییر» می‌دهد، ولی تغییرناپذیر است\n    },\n    remove(state, action: PayloadAction&lt;string&gt;) {\n      state.items = state.items.filter((i) =&gt; i.id !== action.payload);\n    },\n  },\n});\n\nexport const { add, remove } = cartSlice.actions;\nexport const store = configureStore({ reducer: { cart: cartSlice.reducer } });</code></pre>' +
            '<ul>' +
            '<li><strong>Context</strong> برای داده‌های کم‌تغییر (تم، زبان، کاربر) عالی است؛ برای state پرتغییر انتخاب خوبی نیست.</li>' +
            '<li><strong>Zustand</strong> نقطه‌ی شیرین برای اکثر پروژه‌های متوسط: کم‌حجم، بدون Provider، selector دارد.</li>' +
            '<li><strong>Redux Toolkit</strong> وقتی تیم بزرگ است یا منطق پیچیده و قابل ردیابی لازم داری.</li>' +
            '<li><strong>XState</strong> وقتی وضعیت‌ها و گذارها پیچیده‌اند (چندمرحله‌ای، با قوانین دقیق) و دوست داری ماشین حالت رسمی داشته باشی.</li>' +
            '<li><strong>سرور را در state سراسری کپی نکن:</strong> دیتای سرور جای خودش (React Query) را دارد.</li>' +
            '</ul>'
        },
        {
          t: 'قواعد طراحی store تمیز',
          h: '<ul>' +
            '<li><strong>حداقل state:</strong> چیزی که قابل محاسبه است ذخیره نکن؛ computedها را در selector یا تابع حساب کن.</li>' +
            '<li><strong>گروه‌بندی بر اساس دامنه:</strong> به‌جای یک store غول برای همه‌چیز، storeهای موضوعی بساز (cart، user، ui).</li>' +
            '<li><strong>اکشن‌ها معنای تجاری داشته باشند:</strong> <code>cartClearedAfterCheckout</code> بهتر از <code>setItems([])</code> است.</li>' +
            '<li><strong>داده را نرمال کن:</strong> اگر آیتمی در چند لیست می‌آید، با id ذخیره و در لیست‌ها فقط id نگه دار تا کپی‌های ناسازگار نسازی.</li>' +
            '<li><strong>Persistence:</strong> فقط بخش لازم را در localStorage ذخیره کن (سبد خرید، تم)، نه داده‌ی حساس یا خیلی بزرگ.</li>' +
            '<li><strong>تست:</strong> منطق reducer/store را جدا از React تست کن؛ توابع خالص تست‌شان راحت است.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>دام over-engineering</b><p>اگر تیم ۲ نفره است و اپ ۵ صفحه دارد، هیچ نیازی به Redux با ۲۰ فایل نیست. ابزار را بعد از درد انتخاب کن، نه قبل از آن.</p></div></div>'
        }
      ],
      quiz: {
        q: 'وضعیت فیلترها و صفحه‌ی فعلی لیست محصولات بهتر است کجا نگه داشته شود؟',
        opts: ['فقط در useState کامپوننت و بدون اشتراک', 'در URL (query string) تا قابل اشتراک و رفرش‌پذیر باشد', 'در localStorage به‌عنوان کش سرور', 'در یک متغیر سراسری window'],
        a: 1,
        why: 'قرار دادن فیلتر و صفحه در URL یعنی Back/Forward درست، لینک قابل اشتراک و رفرش بدون از دست دادن وضعیت.'
      }
    },
    {
      id: 'react-forms',
      title: 'فرم‌ها در React و کتابخانه‌های فرم',
      mins: '۹',
      lvl: 'mid',
      summary: 'فرم‌های کنترل‌شده در مقیاس، React Hook Form، اسکیما اعتبارسنجی با Zod، خطاهای فیلد و فرم‌های چندمرحله‌ای.',
      tags: ['react', 'forms', 'react hook form', 'zod', 'validation', 'controlled'],
      sections: [
        {
          t: 'چرا فرم‌ها سخت می‌شوند؟',
          h: '<p>یک فرم واقعی چندین نیاز دارد: خواندن مقادیر، اعتبارسنجی هم‌زمان، نمایش خطای هر فیلد، حالت ارسال، خطای سرور، مقدارهای اولیه برای ویرایش، فیلدهای وابسته و ریست. نوشتن دستی همه‌ی این‌ها با <code>useState</code> برای هر فیلد، به‌سرعت کد تکراری و حساس به باگ می‌شود.</p>' +
            '<p>الگوی پایه در فرم‌های کوچک: یک آبجکت state برای مقادیر و یک تابع عمومی برای تغییر:</p>' +
            '<pre data-lang="tsx"><code>const [values, setValues] = useState({ name: "", email: "" });\nconst [errors, setErrors] = useState&lt;Partial&lt;typeof values&gt;&gt;({});\n\nfunction handleChange(e: React.ChangeEvent&lt;HTMLInputElement&gt;) {\n  const { name, value } = e.target;\n  setValues((v) =&gt; ({ ...v, [name]: value }));\n  setErrors((err) =&gt; ({ ...err, [name]: undefined }));\n}\n\nfunction handleSubmit(e: React.FormEvent) {\n  e.preventDefault();\n  const next: Partial&lt;typeof values&gt; = {};\n  if (!values.name.trim()) next.name = "نام را وارد کن";\n  if (!/^\\S+@\\S+\\.\\S+$/.test(values.email)) next.email = "ایمیل معتبر نیست";\n  setErrors(next);\n  if (Object.keys(next).length) return;\n  // ارسال\n}</code></pre>' +
            '<p>در این سطح، خطاها را روی همان فیلد و با اتصال <code>aria-describedby</code> نشان بده و پیام‌ها را بعد از blur یا submit ظاهر کن، نه با هر حرف.</p>'
        },
        {
          t: 'React Hook Form + Zod',
          h: '<p>برای فرم‌های واقعی، <strong>React Hook Form</strong> محبوب‌ترین انتخاب است: رندرهای کم (به‌جای state برای هر فیلد، با ref کار می‌کند)، API ساده و پشتیبانی عالی از TypeScript. ترکیبش با <strong>Zod</strong> و <code>@hookform/resolvers</code> تایپ و اعتبارسنجی را یکی می‌کند:</p>' +
            '<pre data-lang="tsx"><code>import { useForm } from "react-hook-form";\nimport { zodResolver } from "@hookform/resolvers/zod";\nimport { z } from "zod";\n\nconst schema = z.object({\n  name: z.string().min(2, "نام حداقل ۲ حرف باشد"),\n  email: z.email("ایمیل معتبر نیست"), // Zod 4\n  role: z.enum(["admin", "editor", "viewer"]),\n  age: z.coerce.number().min(18, "حداقل ۱۸ سال").max(99),\n});\n\ntype FormInput = z.input&lt;typeof schema&gt;;   // چیزی که از inputها می‌آید\ntype FormValues = z.output&lt;typeof schema&gt;; // بعد از coerce و اعتبارسنجی\n\nexport function UserForm({ defaultValues, onSubmit }: {\n  defaultValues?: Partial&lt;FormInput&gt;;\n  onSubmit: (values: FormValues) =&gt; Promise&lt;void&gt;;\n}) {\n  const {\n    register, handleSubmit, formState: { errors, isSubmitting },\n  } = useForm&lt;FormInput, unknown, FormValues&gt;({\n    resolver: zodResolver(schema),\n    defaultValues: { name: "", email: "", role: "viewer", age: 18, ...defaultValues },\n  });\n\n  return (\n    &lt;form onSubmit={handleSubmit(onSubmit)} noValidate&gt;\n      &lt;label htmlFor="name"&gt;نام&lt;/label&gt;\n      &lt;input id="name" {...register("name")}\n        aria-invalid={!!errors.name}\n        aria-describedby={errors.name ? "name-error" : undefined} /&gt;\n      {errors.name &amp;&amp; &lt;p id="name-error" role="alert"&gt;{errors.name.message}&lt;/p&gt;}\n\n      &lt;label htmlFor="email"&gt;ایمیل&lt;/label&gt;\n      &lt;input id="email" type="email" {...register("email")}\n        aria-invalid={!!errors.email}\n        aria-describedby={errors.email ? "email-error" : undefined} /&gt;\n      {errors.email &amp;&amp; &lt;p id="email-error" role="alert"&gt;{errors.email.message}&lt;/p&gt;}\n\n      &lt;label htmlFor="role"&gt;نقش&lt;/label&gt;\n      &lt;select id="role" {...register("role")}\n        aria-invalid={!!errors.role}\n        aria-describedby={errors.role ? "role-error" : undefined}&gt;\n        &lt;option value="viewer"&gt;بیننده&lt;/option&gt;\n        &lt;option value="editor"&gt;ویرایشگر&lt;/option&gt;\n        &lt;option value="admin"&gt;مدیر&lt;/option&gt;\n      &lt;/select&gt;\n      {errors.role &amp;&amp; &lt;p id="role-error" role="alert"&gt;{errors.role.message}&lt;/p&gt;}\n\n      &lt;label htmlFor="age"&gt;سن&lt;/label&gt;\n      &lt;input id="age" type="number" inputMode="numeric" {...register("age")}\n        aria-invalid={!!errors.age}\n        aria-describedby={errors.age ? "age-error" : undefined} /&gt;\n      {errors.age &amp;&amp; &lt;p id="age-error" role="alert"&gt;{errors.age.message}&lt;/p&gt;}\n\n      &lt;button disabled={isSubmitting}&gt;{isSubmitting ? "در حال ثبت…" : "ثبت"}&lt;/button&gt;\n    &lt;/form&gt;\n  );\n}</code></pre>' +
            '<ul>' +
            '<li><code>register</code> ورودی را به فرم وصل می‌کند و خطاها از روی schema می‌آیند.</li>' +
            '<li><code>z.coerce.number()</code> مقدار رشته‌ای ورودی را به عدد تبدیل می‌کند (مهم برای <code>input</code>ها)؛ برای همین تایپ ورودی فرم (<code>z.input</code>) با تایپ خروجی بعد از اعتبارسنجی (<code>z.output</code>) فرق دارد.</li>' +
            '<li>هر فیلد schema باید واقعاً در فرم رندر شود و پیام خطایش با <code>id</code> مشخص، از طریق <code>aria-describedby</code> به همان input وصل باشد تا screen reader آن را بخواند.</li>' +
            '<li><code>isSubmitting</code> برای غیرفعال کردن دکمه و جلوگیری از ارسال دوباره.</li>' +
            '<li>فیلدهای پیچیده‌تر: <code>Controller</code> یا <code>useController</code> برای کامپوننت‌های UI کاستوم (Select، DatePicker).</li>' +
            '<li>خطای سرور را با <code>setError("email", { message: "این ایمیل قبلاً ثبت شده" })</code> به همان فیلد وصل کن.</li>' +
            '</ul>'
        },
        {
          t: 'فرم‌های چندمرحله‌ای و جزئیات UX',
          h: '<ul>' +
            '<li><strong>یک schema برای هر مرحله + schema نهایی:</strong> در Wizard، هر مرحله را جدا اعتبارسنجی کن و در پایان کل داده را یک بار دیگر.</li>' +
            '<li><strong>حفظ داده بین مراحل:</strong> مقادیر را در state والد یا یک context فرم نگه دار؛ در بازگشت به مرحله‌ی قبل نباید پاک شوند.</li>' +
            '<li><strong>ذخیره‌ی پیش‌نویس:</strong> برای فرم‌های طولانی، مقادیر را در localStorage ذخیره و هنگام بازگشت بازیابی کن.</li>' +
            '<li><strong>خطاها را خلاصه کن:</strong> در فرم‌های بلند، بالای فرم یک کادر خطا بگذار که به اولین فیلد خطادار فوکوس کند (یا با اسکرول برود).</li>' +
            '<li><strong>disabled یا readOnly؟</strong> دکمه‌ی ارسال را به‌جای disabled (که کاربر دلیلش را نمی‌فهمد) با پیام اعتبارسنجی همراه کن.</li>' +
            '<li><strong>تست:</strong> با Testing Library فرم را مثل کاربر پر کن و ارسال/خطا را بررسی کن.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>قاعده‌ی طلایی UX فرم</b><p>کاربر نباید هیچ‌وقت داده‌ای را از دست بدهد: نه با خطای اعتبارسنجی، نه با تغییر مسیر، نه با خطای شبکه. دکمه‌ی بازگشت و پیام‌های روشن، نصف رضایت فرم است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'چرا React Hook Form برای فرم‌های بزرگ کم‌رندرتر از useState برای تک‌تک فیلدهاست؟',
        opts: ['چون اصلاً state ندارد', 'چون مقادیر را با ref مدیریت می‌کند و فقط در زمان‌های لازم (اعتبارسنجی/ارسال) کامپوننت را رندر می‌کند', 'چون از Redux استفاده می‌کند', 'چون اعتبارسنجی سمت سرور انجام می‌دهد'],
        a: 1,
        why: 'در حالت uncontrolled، خود DOM مقدار را نگه می‌دارد و RHF با ref می‌خواند؛ پس هر تایپ باعث رندر کل فرم نمی‌شود.'
      }
    },
    {
      id: 'routing-structure',
      title: 'روتینگ و ساختار اپلیکیشن',
      mins: '۹',
      lvl: 'mid',
      summary: 'مسیرها، پارامترها، مسیرهای تودرتو و layout، code splitting در سطح مسیر، محافظت از مسیر و ساختار پوشه‌ها.',
      tags: ['react', 'react router', 'next js', 'routing', 'code splitting', 'app structure', 'lazy'],
      sections: [
        {
          t: 'روتر و انواع مسیرها',
          h: '<p>در اپ‌های تک‌صفحه‌ای، روتر با History API آدرس مرورگر را عوض می‌کند بدون بارگذاری مجدد صفحه. مفاهیم اصلی:</p>' +
            '<ul>' +
            '<li><strong>مسیرهای استاتیک:</strong> <code>/products</code>، <code>/about</code>.</li>' +
            '<li><strong>مسیر پارامتری:</strong> <code>/products/:id</code> — با <code>useParams()</code> می‌خوانی.</li>' +
            '<li><strong>Query String:</strong> <code>/products?sort=price&amp;page=2</code> — با <code>useSearchParams()</code>.</li>' +
            '<li><strong>مسیرهای تودرتو و Layout:</strong> بخش مشترک (هدر، سایدبار) یک بار رندر می‌شود و فرزندان در <code>&lt;Outlet /&gt;</code> یا <code>children</code> ظاهر می‌شوند.</li>' +
            '<li><strong>مسیر ۴۰۴:</strong> <code>&lt;Route path="*" element={&lt;NotFound /&gt;} /&gt;</code>.</li>' +
            '</ul>' +
            '<p>نسخه‌ی فعلی <strong>React Router v7</strong> است و سه حالت (mode) دارد؛ هر سه از یک هسته می‌آیند و انتخابشان به نیاز پروژه بستگی دارد:</p>' +
            '<ul>' +
            '<li><strong>Declarative:</strong> همان الگوی آشنای <code>BrowserRouter</code> و <code>Routes</code>؛ ساده‌ترین شروع برای SPA.</li>' +
            '<li><strong>Data:</strong> با <code>createBrowserRouter</code> تعریف مسیرها بیرون از JSX انجام می‌شود و هر مسیر می‌تواند <code>loader</code> و <code>action</code> داشته باشد (واکشی و تغییر داده در سطح مسیر).</li>' +
            '<li><strong>Framework:</strong> جانشین Remix؛ مسیرها با فایل تعریف می‌شوند و SSR، واکشی سرور و بیلد کامل داری؛ وقتی به یک متافریمورک کامل نیاز داری.</li>' +
            '</ul>' +
            '<p>مثال زیر حالت declarative است. نکته‌ی کلیدی مسیرهای تودرتو: کامپوننت والد باید <code>&lt;Outlet /&gt;</code> رندر کند، وگرنه فرزندان اصلاً دیده نمی‌شوند:</p>' +
            '<pre data-lang="tsx"><code>import { BrowserRouter, Routes, Route, Outlet } from "react-router";\n\nfunction RootLayout() {\n  return (\n    &lt;&gt;\n      &lt;Header /&gt;\n      &lt;main&gt;&lt;Outlet /&gt;&lt;/main&gt;   {/* فرزند مسیر اینجا رندر می‌شود */}\n    &lt;/&gt;\n  );\n}\n\nfunction DashboardLayout() {\n  return (\n    &lt;div className="dashboard"&gt;\n      &lt;Sidebar /&gt;\n      &lt;Outlet /&gt;               {/* Overview یا Orders */}\n    &lt;/div&gt;\n  );\n}\n\nexport function App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;Routes&gt;\n        &lt;Route element={&lt;RootLayout /&gt;}&gt;\n          &lt;Route index element={&lt;Home /&gt;} /&gt;\n          &lt;Route path="products" element={&lt;Products /&gt;} /&gt;\n          &lt;Route path="products/:id" element={&lt;ProductDetail /&gt;} /&gt;\n          &lt;Route path="dashboard" element={&lt;RequireAuth&gt;&lt;DashboardLayout /&gt;&lt;/RequireAuth&gt;}&gt;\n            &lt;Route index element={&lt;Overview /&gt;} /&gt;\n            &lt;Route path="orders" element={&lt;Orders /&gt;} /&gt;\n          &lt;/Route&gt;\n          &lt;Route path="*" element={&lt;NotFound /&gt;} /&gt;\n        &lt;/Route&gt;\n      &lt;/Routes&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}</code></pre>' +
            '<p>در Next.js (App Router) ساختار پوشه‌ها مسیر را می‌سازد: <code>app/products/[id]/page.tsx</code>، <code>layout.tsx</code> برای layout مشترک، <code>loading.tsx</code> و <code>error.tsx</code> برای حالت‌ها.</p>'
        },
        {
          t: 'تقسیم کد و بارگذاری تنبل',
          h: '<p>هیچ کاربری در لحظه‌ی اول به کد همه‌ی صفحات نیاز ندارد. با <code>React.lazy</code> هر مسیر فقط وقتی باز شد بارگذاری می‌شود:</p>' +
            '<pre data-lang="tsx"><code>import { lazy, Suspense } from "react";\nconst Dashboard = lazy(() =&gt; import("./pages/Dashboard"));\nconst Settings = lazy(() =&gt; import("./pages/Settings"));\n\n&lt;Suspense fallback={&lt;PageSkeleton /&gt;}&gt;\n  &lt;Routes&gt;\n    &lt;Route path="/dashboard" element={&lt;Dashboard /&gt;} /&gt;\n    &lt;Route path="/settings" element={&lt;Settings /&gt;} /&gt;\n  &lt;/Routes&gt;\n&lt;/Suspense&gt;</code></pre>' +
            '<p>در Next.js همین کار خودکار انجام می‌شود؛ هر <code>page.tsx</code> بسته‌ی جداگانه دارد و می‌توانی کتابخانه‌های سنگین (نمودار، ادیتور) را هم با <code>next/dynamic</code> جدا کنی.</p>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>Prefetch</b><p>در Next.js کامپوننت <code>Link</code> لینک‌های قابل مشاهده را از قبل prefetch می‌کند. در React Router می‌توانی روی hover یا focus لینک، ماژول را از قبل import کنی.</p></div></div>'
        },
        {
          t: 'محافظت از مسیر و ساختار پوشه‌ها',
          h: '<pre data-lang="tsx"><code>function RequireAuth({ children }: { children: React.ReactNode }) {\n  const { user, isLoading } = useAuth();\n  const location = useLocation();\n  if (isLoading) return &lt;FullPageSpinner /&gt;;\n  if (!user) return &lt;Navigate to="/login" state={{ from: location }} replace /&gt;;\n  return children;\n}\n\n// بعد از ورود موفق:\nnavigate(state?.from?.pathname ?? "/dashboard", { replace: true });</code></pre>' +
            '<p><strong>یادت باشد:</strong> محافظت سمت کلاینت فقط UX است؛ هر API واقعی باید خودش احراز هویت و مجوز را بررسی کند. کاربر می‌تواند کد فرانت را دور بزند.</p>' +
            '<h3>ساختار پوشه‌ها: feature-based</h3>' +
            '<pre data-lang="text"><code>src/\n  app/            # راه‌اندازی، Providerها، روتر\n  features/\n    cart/\n      components/\n      hooks/\n      api.ts\n      types.ts\n      index.ts      # API عمومی فیچر\n    products/\n      ...\n  components/     # کامپوننت‌های مشترک UI\n  hooks/          # هوک‌های مشترک\n  lib/            # ابزارها (fetch client، format، ...)\n  pages/ یا routes/\n  styles/</code></pre>' +
            '<ul>' +
            '<li>هر فیچر، کد خودش را دارد؛ تغییر در سبد خرید نباید فایل‌های محصولات را دست بزند.</li>' +
            '<li>فیچرها فقط از طریق <code>index.ts</code> خودشان با بیرون حرف بزنند (مرز روشن).</li>' +
            '<li>کد عمومی UI را در <code>components/</code> بگذار، ولی هر چیزی را زودتر از موعد «مشترک» نکن.</li>' +
            '<li>در پروژه‌های خیلی بزرگ، معماری Feature-Sliced Design (لایه‌های app، pages، widgets، features، entities، shared) قواعد روشن‌تری می‌دهد.</li>' +
            '</ul>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>SPA یا SSR؟</b><p>برای داشبورد و اپ‌های داخلی، SPA با Vite ساده و کافی است. برای سایت‌های محتوایی، فروشگاهی یا هر جایی که سئو و اولین نمایش سریع مهم است، Next.js/Remix (SSR/SSG) انتخاب بهتری است.</p></div></div>'
        }
      ],
      quiz: {
        q: 'محافظت از مسیر (RequireAuth) در فرانت‌اند چه تضمینی می‌دهد؟',
        opts: ['امنیت کامل APIها را', 'فقط تجربه‌ی کاربری؛ دسترسی واقعی باید در سرور بررسی شود', 'اینکه کاربر هرگز نبیند صفحه‌ای وجود دارد', 'جلوگیری از دانلود کد صفحه'],
        a: 1,
        why: 'کاربر می‌تواند کد فرانت را دست‌کاری کند یا مستقیم API را صدا بزند؛ پس احراز هویت و مجوز باید در سرور اعمال شود.'
      }
    },
    {
      id: 'api-clients',
      title: 'کار حرفه‌ای با APIها',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'لایه‌ی کلاینت API: کلاینت مرکزی fetch، خطا و توکن، صفحه‌بندی و جستجو، آپلود فایل و ارتباط زنده. مبانی REST و JWT و CORS در فصل ۱۳ است.',
      tags: ['api', 'rest', 'graphql', 'websocket', 'sse', 'pagination', 'typescript'],
      sections: [
        {
          t: 'یک لایه‌ی API تمیز بساز',
          h: '<p>درخواست‌های <code>fetch</code> را در کامپوننت‌ها پخش نکن. یک کلاینت مرکزی بساز که کارهای تکراری را یک بار انجام دهد: آدرس پایه، هدرها، توکن، خطاها، JSON و تایم‌اوت.</p>' +
            '<pre data-lang="ts"><code>// lib/http.ts\n// قرارداد احراز هویت این لایه: access token کوتاه‌عمر فقط در حافظه‌ی JS\n// نگه داشته می‌شود (نه localStorage) و refresh token در کوکی HttpOnly است.\n// مبانی این انتخاب (JWT، Session، CORS) در فصل ۱۳ آمده است.\nlet accessToken: string | null = null;\nexport function setAccessToken(token: string | null) { accessToken = token; }\nexport function getAccessToken() { return accessToken; }\n\nlet onSessionExpired = () =&gt; {};\nexport function setSessionExpiredHandler(fn: () =&gt; void) { onSessionExpired = fn; }\n\nclass HttpError extends Error {\n  constructor(public status: number, message: string, public body?: unknown) {\n    super(message);\n  }\n}\n\n// refresh هم‌زمان چند درخواست فقط یک بار انجام می‌شود (single-flight)\nlet refreshing: Promise&lt;boolean&gt; | null = null;\nexport function refreshSession(): Promise&lt;boolean&gt; {\n  refreshing ??= fetch(import.meta.env.VITE_API_URL + "/auth/refresh", {\n    method: "POST",\n    credentials: "include", // کوکی HttpOnly refresh token\n  })\n    .then(async (res) =&gt; {\n      if (!res.ok) return false;\n      const data = await res.json().catch(() =&gt; null);\n      accessToken = data?.accessToken ?? null;\n      return accessToken !== null;\n    })\n    .catch(() =&gt; false)\n    .finally(() =&gt; { refreshing = null; });\n  return refreshing;\n}\n\nfunction clean(params: Record&lt;string, string | number | boolean | null | undefined&gt;) {\n  return Object.fromEntries(\n    Object.entries(params)\n      .filter(([, v]) =&gt; v !== undefined &amp;&amp; v !== null &amp;&amp; v !== "")\n      .map(([k, v]) =&gt; [k, String(v)])\n  );\n}\n\nasync function request&lt;T&gt;(path: string, options: RequestInit, retryAfterRefresh: boolean): Promise&lt;T&gt; {\n  const body = options.body;\n  // برای FormData و URLSearchParams و Blob خود مرورگر Content-Type را\n  // با boundary درست می‌گذارد؛ هدر دستی آن را خراب می‌کند.\n  const browserSetsContentType =\n    body instanceof FormData || body instanceof URLSearchParams || body instanceof Blob;\n  const res = await fetch(import.meta.env.VITE_API_URL + path, {\n    ...options,\n    credentials: options.credentials ?? "include",\n    headers: {\n      Accept: "application/json",\n      ...(body &amp;&amp; !browserSetsContentType ? { "Content-Type": "application/json" } : {}),\n      ...(accessToken ? { Authorization: "Bearer " + accessToken } : {}),\n      ...options.headers,\n    },\n  });\n  // قرارداد 401: یک بار refresh و یک بار تکرار همان درخواست؛\n  // اگر باز هم 401 بود، نشست تمام شده: خروج و برگشت به صفحه‌ی ورود.\n  if (res.status === 401 &amp;&amp; retryAfterRefresh &amp;&amp; (await refreshSession())) {\n    return request&lt;T&gt;(path, options, false);\n  }\n  if (res.status === 401) {\n    accessToken = null;\n    onSessionExpired();\n  }\n  // پاسخ موفقِ خالی (نه فقط 204) نباید در res.json() خطا بدهد:\n  const text = await res.text();\n  let data: unknown = undefined;\n  if (text) {\n    try { data = JSON.parse(text); } catch { data = text; }\n  }\n  if (!res.ok) {\n    const message = (data as { message?: string } | undefined)?.message;\n    throw new HttpError(res.status, message ?? "خطای " + res.status, data);\n  }\n  return data as T;\n}\n\nexport function http&lt;T&gt;(path: string, options: RequestInit = {}): Promise&lt;T&gt; {\n  return request&lt;T&gt;(path, options, true);\n}\n\n// features/products/api.ts\nexport const productsApi = {\n  list: (params: { page: number; q?: string; sort?: string }) =&gt;\n    http&lt;Page&lt;Product&gt;&gt;("/products?" + new URLSearchParams(clean(params))),\n  get: (id: string) =&gt; http&lt;Product&gt;("/products/" + id),\n  create: (input: NewProduct) =&gt;\n    http&lt;Product&gt;("/products", { method: "POST", body: JSON.stringify(input) }),\n  remove: (id: string) =&gt; http&lt;void&gt;("/products/" + id, { method: "DELETE" }),\n};</code></pre>' +
            '<ul>' +
            '<li>لایه‌ی API را جدا نگه دار تا تست و mock کردن آسان باشد و تغییر backend در یک جا انجام شود.</li>' +
            '<li>خطاها را نوع‌دار کن (HttpError) تا UI بتواند بر اساس کد وضعیت تصمیم بگیرد.</li>' +
            '<li>مقادیر خالی را از query حذف کن تا URL تمیز باشد (<code>clean()</code> فقط کلیدهای غیرخالی را نگه می‌دارد).</li>' +
            '<li>برای <code>FormData</code> هرگز <code>Content-Type</code> دستی نگذار؛ مرورگر خودش boundary را تولید می‌کند و هدر دستی آپلود را خراب می‌کند.</li>' +
            '<li>قرارداد <code>401</code> را از اول مشخص کن: یک refresh (هم‌زمان‌ها یکی می‌شوند)، یک تکرار درخواست، و اگر باز هم 401 بود خروج و برگشت به ورود — نه حلقه‌ی بی‌نهایت retry. این تکرار فقط وقتی امن است که سرور درخواست 401 را قبل از هر اثر جانبی رد کرده باشد.</li>' +
            '<li>محدودیت‌ها: درخواست‌های تکراری را لغو کن (AbortController) و برای عملیات‌های ساخت، idempotency key یا قفل UI برای جلوگیری از دوباره‌فرستادن در نظر بگیر.</li>' +
            '</ul>'
        },
        {
          t: 'صفحه‌بندی، جستجو و مصرف API در کلاینت',
          h: '<p>مبانی طراحی REST و GraphQL، احراز هویت با JWT و Session و قواعد CORS در <strong>فصل ۱۳</strong> آمده است و اینجا تکرار نمی‌شود. در این درس فقط لایه‌ی کلاینت را می‌بینیم: چطور داده را صفحه‌صفحه بگیری، جستجو را بدون فشار به سرور انجام دهی و حالت‌ها را درست نشان دهی.</p>' +
            '<pre data-lang="ts"><code>// صفحه‌بندی و جستجو از نگاه کلاینت\nconst res = await productsApi.list({ page: 2, q: "کتاب" });\n// res: { items: Product[], total: number, nextPage: number | null }\n\n// اگر API پروژه GraphQL است، کلاینت (Apollo یا urql) کش نرمال‌شده دارد؛\n// از نگاه UI همان سه حالت pending / error / data را مدیریت می‌کنی.\nconst { data } = await graphqlClient.query({\n  query: PRODUCTS_QUERY, variables: { page: 1 },\n});</code></pre>' +
            '<p><strong>صفحه‌بندی:</strong> سه سبک رایج: شماره‌صفحه (<code>?page=2</code>)، offset/limit و cursor (<code>?after=abc</code>). cursor برای فیدهای زنده و داده‌ی در حال رشد بهتر است، چون آیتم‌های جدید جای صفحه‌ها را جابه‌جا نمی‌کنند. هر سبکی که سرور انتخاب کرده، وضعیت صفحه و فیلتر را در URL نگه دار تا Back و اشتراک لینک درست کار کند.</p>' +
            '<ul>' +
            '<li><strong>جستجو:</strong> ورودی را debounce کن (مثلاً ۳۰۰ میلی‌ثانیه)، درخواست قبلی را با <code>AbortController</code> لغو کن و نتایج قبلی را تا رسیدن پاسخ تازه نگه دار تا صفحه نپرد.</li>' +
            '<li><strong>کش کلاینت:</strong> پاسخ‌های GET را با React Query کش کن (درس اول همین فصل)؛ کش HTTP مرورگر و CDN لایه‌ی دیگری است و به هدرهای سرور بستگی دارد.</li>' +
            '<li><strong>خطا را ترجمه کن:</strong> کد وضعیت سرور را به پیام قابل‌فهم تبدیل کن؛ «۴۲۲» برای کاربر هیچ معنایی ندارد، ولی «این ایمیل قبلاً ثبت شده» دارد.</li>' +
            '</ul>'
        },
        {
          t: 'آپلود فایل، ارتباط زنده و نکات مهم',
          h: '<pre data-lang="ts"><code>// آپلود با FormData و پیشرفت\nconst form = new FormData();\nform.append("file", file);\n\n// با fetch پیشرفت آپلود در دسترس نیست؛ از XHR یا کتابخانه استفاده کن:\nconst xhr = new XMLHttpRequest();\nxhr.upload.onprogress = (e) =&gt; {\n  if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));\n};\nxhr.open("POST", "/api/upload");\nxhr.send(form);</code></pre>' +
            '<h3>ارتباط زنده: WebSocket در برابر SSE</h3>' +
            '<div class="table-wrap"><table><thead><tr><th></th><th>WebSocket</th><th>Server-Sent Events</th></tr></thead><tbody>' +
            '<tr><td>جهت</td><td>دوطرفه</td><td>فقط سرور به کلاینت</td></tr>' +
            '<tr><td>کاربرد</td><td>چت، بازی، همکاری هم‌زمان</td><td>اعلان، قیمت لحظه‌ای، پیشرفت کار</td></tr>' +
            '<tr><td>پیچیدگی</td><td>بیشتر (reconnect را خودت بنویس یا کتابخانه)</td><td>ساده‌تر؛ EventSource خودش reconnect می‌کند</td></tr>' +
            '</tbody></table></div>' +
            '<pre data-lang="ts"><code>const source = new EventSource("/api/notifications");\nsource.onmessage = (e) =&gt; addNotification(JSON.parse(e.data));\nsource.onerror = () =&gt; console.warn("قطع شد؛ تلاش مجدد خودکار…");\n// در cleanup: source.close();</code></pre>' +
            '<ul>' +
            '<li><strong>نکات امنیتی سمت کلاینت:</strong> access token را در حافظه نگه دار و refresh token را به کوکی HttpOnly بسپار (دلیل و جزئیات در فصل ۱۳)؛ خروجی سرور را هرگز مستقیم با innerHTML نگذار.</li>' +
            '<li><strong>خطای شبکه را از خطای کاربر جدا کن:</strong> «اینترنتت قطع است» با «این محصول وجود ندارد» فرق دارد.</li>' +
            '<li><strong>حالت خالی و حالت خطا را طراحی کن:</strong> «چیزی پیدا نشد» با «برو محصول اضافه کن» بهتر از صفحه‌ی سفید است.</li>' +
            '<li><strong>CORS در محیط توسعه:</strong> قواعد CORS در فصل ۱۳ است؛ در عمل، در Vite از <code>server.proxy</code> یا در Next از rewrites استفاده کن تا در محیط توسعه درگیرش نشوی.</li>' +
            '<li><strong>لاگ و مانیتورینگ:</strong> خطاهای API را با context (URL، وضعیت، زمان) ثبت کن تا دیباگ در production ممکن باشد.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>در مصاحبه</b><p>سؤال «صفحه‌بندی و جستجو را چطور پیاده می‌کنی؟» جواب خوب: الگوی URL به‌عنوان منبع حقیقت، debounce جستجو، لغو درخواست قبلی، حالت loading برای تغییر فیلترها بدون پرش، و صفحه‌بندی cursor برای فیدهای زنده.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای نمایش قیمت لحظه‌ای سهام که فقط سرور آن را می‌فرستد، کدام گزینه ساده‌تر و مناسب‌تر است؟',
        opts: ['WebSocket با پیاده‌سازی کامل reconnect', 'Server-Sent Events (EventSource)', 'setInterval هر ۱۰ میلی‌ثانیه', 'iframe'],
        a: 1,
        why: 'SSE برای جریان یک‌طرفه‌ی سرور به کلاینت ساده است و EventSource خودش اتصال را دوباره برقرار می‌کند.'
      }
    },
{
      id: 'state-optimistic-offline',
      title: 'به‌روزرسانی خوشبینانه، حالت آفلاین و همگام‌سازی',
      mins: '۱۰',
      lvl: 'senior',
      summary: 'اپلیکیشن‌هایی که با اینترنت کند یا قطعی هم روان به نظر می‌رسند: UI خوشبینانه، صف تغییرات، رفع تعارض و کش آفلاین با Service Worker.',
      tags: ['optimistic ui', 'offline', 'service worker', 'pwa', 'sync', 'tanstack query', 'conflict'],
      sections: [
        {
          t: 'UI خوشبینانه در حالت آفلاین',
          h: '<p>الگوی پایه‌ی optimistic update — <code>onMutate</code>، گرفتن snapshot، برگشت در <code>onError</code> و invalidation در <code>onSettled</code> — در درس اول همین فصل («واکشی داده و کش سرور») کامل آمده و مرجع همان‌جاست؛ اینجا تکرارش نمی‌کنیم. در حالت آفلاین سه نکته به آن اضافه می‌شود:</p>' +
            '<ul>' +
            '<li><strong>شناسه‌ی موقت پایدار:</strong> آیتم تازه تا وقتی سرور شناسه‌ی واقعی ندهد با شناسه‌ی موقت (مثل <code>crypto.randomUUID()</code>) کار می‌کند؛ همین شناسه بعداً کلید idempotency صف ارسال هم می‌شود.</li>' +
            '<li><strong>حالت «در انتظار» روی خود آیتم:</strong> به‌جای برگشت فوری در خطای شبکه، آیتم با نشانه‌ی «در انتظار ارسال» می‌ماند؛ برگشت (rollback) فقط برای خطای قطعی سرور است، نه قطعی موقت اینترنت.</li>' +
            '<li><strong>ترتیب و نسخه:</strong> اگر دو عمل پشت‌سرهم روی یک آیتم انجام شد، پاسخ دیررس نباید وضعیت تازه‌تر را خراب کند؛ برای هر آیتم نسخه یا شماره‌ی ترتیبی نگه دار.</li>' +
            '</ul>'
        },
        {
          t: 'صف آفلاین و همگام‌سازی مجدد',
          h: '<p>وقتی کاربر آفلاین است یا درخواست شکست می‌خورد، تغییر را در یک صف محلی (outbox در IndexedDB) نگه دار و وقتی اتصال برگشت، به ترتیب ارسال کن. قانون طلایی: <strong>آیتم فقط بعد از پاسخ موفق سرور از صف حذف می‌شود</strong>؛ صرف تمام شدن <code>fetch</code> یعنی موفقیت نیست، چون <code>fetch</code> برای خطاهای HTTP (مثل 500 یا 422) reject نمی‌شود و باید <code>res.ok</code> را خودت بررسی کنی.</p>' +
            '<p>خطاها دو دسته‌اند و رفتارشان فرق دارد: <strong>خطای موقت</strong> (قطعی شبکه، 429، خطاهای 5xx) یعنی «بعداً دوباره تلاش کن» و آیتم با backoff در صف می‌ماند. <strong>خطای دائمی</strong> (بیشتر 4xxها مثل 401 بعد از refresh ناموفق، 409 تعارض، 422 اعتبارسنجی) با retry کورکورانه درست نمی‌شود؛ آیتم به فهرست «ناموفق» منتقل، جداگانه ثبت و به کاربر گزارش می‌شود تا اصلاحش کند یا حذفش کند.</p>' +
            '<pre data-lang="js"><code>// outbox در IndexedDB:\n// { id, method, url, body, ifMatch?, createdAt, attempts, nextAttemptAt }\n// id همان Idempotency-Key است و در همه‌ی retryها ثابت می‌ماند.\n\nasync function enqueue(method, url, body, ifMatch) {\n  const item = {\n    id: crypto.randomUUID(), method, url, body, ifMatch,\n    createdAt: Date.now(), attempts: 0, nextAttemptAt: 0,\n  };\n  await outbox.add(item);\n  updateSyncBadge();\n  flushOutbox();\n  return item;\n}\n\nfunction send(item) {\n  return fetch(item.url, {\n    method: item.method,\n    headers: {\n      "Content-Type": "application/json",\n      Authorization: "Bearer " + getAccessToken(), // از لایه‌ی http درس قبل\n      "Idempotency-Key": item.id,\n      ...(item.ifMatch ? { "If-Match": item.ifMatch } : {}),\n    },\n    body: JSON.stringify(item.body),\n  });\n}\n\nlet flushing = false;\nlet retryTimer;\n\nasync function flushOutbox() {\n  if (flushing || !navigator.onLine) return;\n  flushing = true;\n  try {\n    const items = (await outbox.all()).sort((a, b) =&gt; a.createdAt - b.createdAt);\n    for (const item of items) {\n      if (item.nextAttemptAt &gt; Date.now()) {\n        scheduleRetry(item.nextAttemptAt - Date.now());\n        break; // ترتیب ارسال حفظ شود\n      }\n      let res;\n      try {\n        res = await send(item);\n        if (res.status === 401 &amp;&amp; (await refreshSession())) {\n          res = await send(item); // توکن تازه، همان آیتم، همان کلید\n        }\n      } catch {\n        await defer(item); // قطعی شبکه: خطای موقت\n        break;\n      }\n      if (res.ok) {\n        await outbox.delete(item.id); // حذف فقط بعد از موفقیت واقعی\n        continue;\n      }\n      if (res.status === 429 || res.status &gt;= 500) {\n        await defer(item, retryAfterMs(res)); // موقت: بعداً با backoff\n        break;\n      }\n      // خطای دائمی (401/409/422 و بقیه‌ی 4xx): retry فایده ندارد\n      const detail = await res.text().catch(() =&gt; "");\n      await outbox.moveToFailed(item.id, {\n        status: res.status, detail, failedAt: Date.now(),\n      });\n      notifyFailed(item, res.status); // به کاربر نشان بده، ساکت حذف نکن\n    }\n  } finally {\n    flushing = false;\n    updateSyncBadge();\n  }\n}\n\nasync function defer(item, delayMs) {\n  const attempts = item.attempts + 1;\n  if (attempts &gt;= 8) {\n    await outbox.moveToFailed(item.id, {\n      status: 0, detail: "max attempts", failedAt: Date.now(),\n    });\n    notifyFailed(item, 0);\n    return;\n  }\n  const backoff =\n    delayMs ?? Math.min(30_000, 1000 * 2 ** attempts) + Math.random() * 500;\n  await outbox.update(item.id, {\n    attempts, nextAttemptAt: Date.now() + backoff,\n  });\n  scheduleRetry(backoff);\n}\n\nfunction scheduleRetry(ms) {\n  clearTimeout(retryTimer);\n  retryTimer = setTimeout(flushOutbox, ms);\n}\n\nfunction retryAfterMs(res) {\n  const value = res.headers.get("Retry-After");\n  if (!value) return undefined;\n  const seconds = Number(value);\n  return Number.isFinite(seconds)\n    ? seconds * 1000\n    : Math.max(0, Date.parse(value) - Date.now());\n}\n\nwindow.addEventListener("online", flushOutbox);</code></pre>' +
            '<ul>' +
            '<li><strong>چه چیزی صف می‌شود:</strong> درخواست‌های تغییردهنده (POST/PUT/PATCH/DELETE) با body قابل سریال‌سازی JSON. فایل و FormData را مستقیم در outbox نگذار؛ Blob را جدا در IndexedDB نگه دار و هنگام ارسال FormData را بازسازی کن (و آن‌جا Content-Type دستی نگذار).</li>' +
            '<li><strong>تکرارپذیری:</strong> اگر پاسخ سرور گم شود و دوباره بفرستی، ممکن است یک خرید دو بار ثبت شود. سرور باید <code>Idempotency-Key</code> ثابت هر آیتم را بشناسد و درخواست تکراری را دوباره اجرا نکند.</li>' +
            '<li><strong>احراز هویت در صف:</strong> توکن را داخل آیتم صف ذخیره نکن؛ هنگام ارسال، access token فعلی را از حافظه بگیر و اگر 401 گرفتی یک بار refresh کن. اگر نشست واقعاً تمام شده بود، آیتم ناموفق ثبت می‌شود و کاربر بعد از ورود دوباره می‌تواند ارسالش کند.</li>' +
            '<li><strong>ترتیب و وابستگی:</strong> در خطای موقت صف را متوقف کن تا ترتیب حفظ شود. در خطای دائمی، آیتم‌های بعدی فقط وقتی ادامه پیدا کنند که به آیتم ناموفق وابسته نباشند؛ اگر وابسته‌اند، صف را نگه دار و از کاربر بپرس.</li>' +
            '<li><strong>نشانه‌ی وضعیت:</strong> «آفلاین»، «۲ تغییر در انتظار ارسال»، «۱ تغییر ارسال نشد» و «همگام‌سازی شد» را به کاربر نشان بده؛ سکوت باعث بی‌اعتمادی می‌شود. Background Sync API در Chromium حتی وقتی تب بسته است می‌تواند ارسال را انجام دهد، ولی روی همه‌ی مرورگرها نیست؛ مسیر اصلی همان رویداد <code>online</code> و باز شدن دوباره‌ی اپ است.</li>' +
            '</ul>' +
            '<h3>رفع تعارض (conflict resolution)</h3>' +
            '<p>وقتی دو دستگاه یک آیتم را عوض می‌کنند، سیاست را از قبل مشخص کن، نه وسط بحران:</p>' +
            '<ul>' +
            '<li><strong>آخرین نوشته برنده (last-write-wins):</strong> ساده است و برای داده‌ی کم‌اهمیت (مثل ترجیحات نمایش) کافی است؛ برای داده‌ی مهم، تغییر یک کاربر بی‌صدا گم می‌شود.</li>' +
            '<li><strong>نسخه‌دار با If-Match:</strong> کلاینت نسخه‌ای را که دیده می‌فرستد؛ اگر سرور عوض شده باشد 409 یا 412 برمی‌گرداند و بدنه‌ی پاسخ نسخه‌ی فعلی سرور را دارد. آن‌وقت یا ادغام فیلد‌به‌فیلد انجام بده یا انتخاب را به کاربر بسپار، و نتیجه را به‌صورت آیتم تازه‌ای در صف بگذار — روی همان آیتم ناموفق retry نکن.</li>' +
            '<li><strong>ادغام خودکار:</strong> برای متن و لیست‌های مشترک، الگوریتم‌های CRDT یا OT لازم است؛ برای بیشتر اپ‌های معمولی همان دو سیاست بالا کافی است.</li>' +
            '</ul>'
        },
        {
          t: 'کش آفلاین با Service Worker',
          h: '<p>Service Worker یک پروکسی جاوااسکریپتی بین اپ و شبکه است که فقط روی HTTPS (یا localhost) کار می‌کند. اشتباه رایج این است که تقریباً هر GET را cache-first کنیم و برای هر خطایی <code>/offline.html</code> برگردانیم؛ نتیجه‌اش HTML به‌جای فایل JS، پاسخ API کهنه و داده‌ی کاربر قبلی برای کاربر بعدی است. هر دسته از درخواست استراتژی خودش را دارد:</p>' +
            '<ul>' +
            '<li><strong>Asset نسخه‌دار (هش‌دار در نام فایل):</strong> cache-first؛ چون با هر انتشار نامش عوض می‌شود، نسخه‌ی کش‌شده همیشه درست است.</li>' +
            '<li><strong>Navigation (باز شدن صفحه):</strong> network-first؛ فقط اگر شبکه نبود، صفحه‌ی آفلاین نشان داده می‌شود — fallback آفلاین فقط برای navigation است، نه برای هر درخواستی.</li>' +
            '<li><strong>API:</strong> network-only (یا network-first بدون کش)؛ پاسخ احراز هویت‌شده هرگز در کش مشترک مرورگر نمی‌نشیند.</li>' +
            '<li><strong>بقیه‌ی فایل‌های same-origin:</strong> stale-while-revalidate، و فقط پاسخ سالم (<code>res.ok</code>) ذخیره می‌شود.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// sw.js\nconst CACHE = "static-v3";\nconst OFFLINE = "/offline.html";\n// فهرست assetهای هش‌دار را ابزار بیلد تولید می‌کند و به این لیست اضافه می‌شود.\nconst PRECACHE = [OFFLINE];\n\nself.addEventListener("install", (e) =&gt; {\n  e.waitUntil(caches.open(CACHE).then((c) =&gt; c.addAll(PRECACHE)));\n});\n\nself.addEventListener("activate", (e) =&gt; {\n  e.waitUntil(\n    caches.keys()\n      .then((keys) =&gt; Promise.all(\n        keys.filter((k) =&gt; k !== CACHE).map((k) =&gt; caches.delete(k))\n      ))\n      .then(() =&gt; self.clients.claim())\n  );\n});\n\nself.addEventListener("fetch", (e) =&gt; {\n  const { request } = e;\n  if (request.method !== "GET") return;\n  if (request.headers.has("range")) return; // مدیا را دست نزن\n  const url = new URL(request.url);\n  if (url.origin !== self.location.origin) return;\n\n  // API: network-only؛ پاسخ احراز هویت‌شده کش نمی‌شود\n  if (url.pathname.startsWith("/api/")) return;\n\n  // Navigation: network-first، fallback آفلاین فقط همین‌جا\n  if (request.mode === "navigate") {\n    e.respondWith(\n      fetch(request).catch(() =&gt; caches.match(OFFLINE))\n    );\n    return;\n  }\n\n  const hashedAsset = /^\\/assets\\/.+-[A-Za-z0-9_-]{8,}\\.[a-z0-9]+$/i.test(url.pathname);\n  if (hashedAsset) {\n    // Asset هش‌دار: cache-first\n    e.respondWith(\n      caches.match(request).then((cached) =&gt;\n        cached ??\n        fetch(request).then((res) =&gt; {\n          if (res.ok) {\n            const copy = res.clone();\n            e.waitUntil(caches.open(CACHE).then((c) =&gt; c.put(request, copy)));\n          }\n          return res;\n        })\n      )\n    );\n    return;\n  }\n\n  // بقیه‌ی فایل‌های same-origin: stale-while-revalidate، فقط پاسخ سالم\n  e.respondWith(\n    caches.match(request).then((cached) =&gt; {\n      const network = fetch(request)\n        .then((res) =&gt; {\n          if (res.ok) {\n            const copy = res.clone();\n            e.waitUntil(caches.open(CACHE).then((c) =&gt; c.put(request, copy)));\n          }\n          return res;\n        })\n        .catch((err) =&gt; {\n          if (cached) return cached;\n          throw err;\n        });\n      return cached ?? network;\n    })\n  );\n});</code></pre>' +
            '<ul>' +
            '<li><strong>فقط پاسخ قابل‌کش را ذخیره کن:</strong> پاسخ خطا (404 یا 500) را کش نکن، وگرنه همان خطا برای همیشه از کش برمی‌گردد. پاسخ‌های opaque بین‌دامنه‌ای را هم بدون سیاست دقیق کش نکن.</li>' +
            '<li><strong>نسخه‌بندی و پاک‌سازی:</strong> نام کش را با هر انتشار عوض کن و در <code>activate</code> کش‌های قدیمی را پاک کن؛ وگرنه کاربران نسخه‌ی کهنه می‌بینند و فضای ذخیره‌سازی پر می‌شود.</li>' +
            '<li><strong>به‌روزرسانی محتاطانه:</strong> فعال‌سازی فوری نسخه‌ی تازه (<code>skipWaiting</code>) می‌تواند صفحه‌ی بازِ قدیمی را با chunkهای تازه قاطی کند؛ یا assetهای نسخه‌ی قبل را مدتی نگه دار یا به کاربر پیام «نسخه‌ی تازه آماده است» بده و با تأیید او reload کن.</li>' +
            '<li><strong>هرگز API احراز هویت‌شده را در کش مشترک نگذار</strong> بدون سیاست دقیق؛ داده‌ی یک کاربر نباید به کاربر دیگری در همان مرورگر نشت کند. اگر API عمومی و بدون احراز هویت داری، برای همان مسیر مشخص می‌توانی stale-while-revalidate جدا تعریف کنی.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>در مصاحبه‌ی سینیور</b><p>سؤال «اپ را آفلاین‌محور طراحی می‌کنی؛ چه چیزهایی مهم است؟» جواب خوب: داده‌ی محلی با IndexedDB، صف تغییرات با حذف فقط بعد از موفقیت و تفکیک خطای موقت از دائمی، idempotency روی سرور، رفع تعارض، نشان دادن وضعیت همگام‌سازی و استراتژی کش جدا برای هر دسته از درخواست.</p></div></div>'
        }
      ],
      demo: 'optimistic-update',
      demoNote: 'پیام بفرست و با روشن کردن خطای سرور، به‌روزرسانی خوش‌بینانه و برگشت را ببین.',
      quiz: {
        q: 'چرا در ارسال مجدد صف تغییرات (مثلاً دکمه‌ی پرداخت) سرور به کلید Idempotency نیاز دارد؟',
        opts: ['برای سریع‌تر شدن شبکه', 'تا اگر پاسخ گم شد و درخواست دوباره رسید، عملیات دو بار انجام نشود', 'برای فشرده‌سازی داده', 'تا کوکی‌ها ارسال شوند'],
        a: 1,
        why: 'شبکه‌ی ناپایدار ممکن است پاسخ را گم کند و کلاینت دوباره بفرستد؛ سرور با کلید یکتا تشخیص می‌دهد که این همان درخواست قبلی است و آن را دوباره اجرا نمی‌کند.'
      }
    }
  ]
});
