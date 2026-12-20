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
            '<div class="callout"><span class="ci">💡</span><div><b>Stale-While-Revalidate</b><p>داده‌ی قدیمی را فوری نشان بده و در پس‌زمینه نسخه‌ی تازه را بگیر. کاربر هیچ‌وقت اسپینر نمی‌بیند و همیشه داده‌ی نسبتاً تازه دارد.</p></div></div>'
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
            '<pre data-lang="tsx"><code>// Next.js App Router — Server Component\nexport default async function Page({ params }: { params: { id: string } }) {\n  const res = await fetch("https://api.example.com/products/" + params.id, {\n    next: { revalidate: 60 }, // کش ۶۰ ثانیه‌ای در سرور\n  });\n  if (!res.ok) notFound();\n  const product = await res.json();\n  return &lt;ProductView product={product} /&gt;;\n}</code></pre>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>اشتباه رایج: همه‌چیز در useEffect</b><p>اگر می‌بینی در چند کامپوننت کد مشابه <code>useEffect(fetch)</code> تکرار شده یا کاربران از کندی و داده‌ی قدیمی شکایت دارند، وقت مهاجرت به React Query یا مشابه آن است.</p></div></div>'
        }
      ],
      demo: 'swr-cache',
      demoNote: 'زمان را جلو ببر و واکشی را بزن تا کش تازه، کش کهنه و stale-while-revalidate را ببینی.',
      quiz: {
        q: 'staleTime در React Query چه کاری انجام می‌دهد؟',
        opts: ['کل زمانی که درخواست طول می‌کشد', 'مدتی که داده تازه حساب می‌شود و بدون واکشی دوباره استفاده می‌شود', 'مدت نگهداری کش بعد از بی‌استفاده شدن', 'تعداد تلاش مجدد'],
        a: 1,
        why: 'تا وقتی staleTime تمام نشده، داده از کش خوانده می‌شود؛ بعد از آن در پس‌زمینه نسخه‌ی تازه واکشی می‌شود (stale-while-revalidate).'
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
            '<pre data-lang="tsx"><code>import { useForm } from "react-hook-form";\nimport { zodResolver } from "@hookform/resolvers/zod";\nimport { z } from "zod";\n\nconst schema = z.object({\n  name: z.string().min(2, "نام حداقل ۲ حرف باشد"),\n  email: z.string().email("ایمیل معتبر نیست"),\n  role: z.enum(["admin", "editor", "viewer"]),\n  age: z.coerce.number().min(18, "حداقل ۱۸ سال").max(99),\n});\n\ntype FormValues = z.infer&lt;typeof schema&gt;;\n\nexport function UserForm({ defaultValues, onSubmit }: {\n  defaultValues?: Partial&lt;FormValues&gt;;\n  onSubmit: (values: FormValues) =&gt; Promise&lt;void&gt;;\n}) {\n  const {\n    register, handleSubmit, formState: { errors, isSubmitting },\n  } = useForm&lt;FormValues&gt;({\n    resolver: zodResolver(schema),\n    defaultValues: { name: "", email: "", role: "viewer", age: 18, ...defaultValues },\n  });\n\n  return (\n    &lt;form onSubmit={handleSubmit(onSubmit)} noValidate&gt;\n      &lt;label htmlFor="name"&gt;نام&lt;/label&gt;\n      &lt;input id="name" {...register("name")} aria-invalid={!!errors.name} /&gt;\n      {errors.name &amp;&amp; &lt;p role="alert"&gt;{errors.name.message}&lt;/p&gt;}\n\n      &lt;label htmlFor="email"&gt;ایمیل&lt;/label&gt;\n      &lt;input id="email" type="email" {...register("email")} /&gt;\n      {errors.email &amp;&amp; &lt;p role="alert"&gt;{errors.email.message}&lt;/p&gt;}\n\n      &lt;button disabled={isSubmitting}&gt;{isSubmitting ? "در حال ثبت…" : "ثبت"}&lt;/button&gt;\n    &lt;/form&gt;\n  );\n}</code></pre>' +
            '<ul>' +
            '<li><code>register</code> ورودی را به فرم وصل می‌کند و خطاها از روی schema می‌آیند.</li>' +
            '<li><code>z.coerce.number()</code> مقدار رشته‌ای ورودی را به عدد تبدیل می‌کند (مهم برای <code>input</code>ها).</li>' +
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
            '<pre data-lang="tsx"><code>// React Router v6\n&lt;BrowserRouter&gt;\n  &lt;Routes&gt;\n    &lt;Route element={&lt;RootLayout /&gt;}&gt;\n      &lt;Route index element={&lt;Home /&gt;} /&gt;\n      &lt;Route path="products" element={&lt;Products /&gt;} /&gt;\n      &lt;Route path="products/:id" element={&lt;ProductDetail /&gt;} /&gt;\n      &lt;Route path="dashboard" element={&lt;RequireAuth&gt;&lt;Dashboard /&gt;&lt;/RequireAuth&gt;}&gt;\n        &lt;Route index element={&lt;Overview /&gt;} /&gt;\n        &lt;Route path="orders" element={&lt;Orders /&gt;} /&gt;\n      &lt;/Route&gt;\n      &lt;Route path="*" element={&lt;NotFound /&gt;} /&gt;\n    &lt;/Route&gt;\n  &lt;/Routes&gt;\n&lt;/BrowserRouter&gt;</code></pre>' +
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
      summary: 'لایه‌ی API تمیز، REST در برابر GraphQL، صفحه‌بندی، جستجو، آپلود فایل، WebSocket/SSE و نکات عملی شبکه.',
      tags: ['api', 'rest', 'graphql', 'websocket', 'sse', 'pagination', 'typescript'],
      sections: [
        {
          t: 'یک لایه‌ی API تمیز بساز',
          h: '<p>درخواست‌های <code>fetch</code> را در کامپوننت‌ها پخش نکن. یک کلاینت مرکزی بساز که کارهای تکراری را یک بار انجام دهد: آدرس پایه، هدرها، توکن، خطاها، JSON و تایم‌اوت.</p>' +
            '<pre data-lang="ts"><code>// lib/http.ts\nclass HttpError extends Error {\n  constructor(public status: number, message: string, public body?: unknown) {\n    super(message);\n  }\n}\n\nexport async function http&lt;T&gt;(path: string, options: RequestInit = {}): Promise&lt;T&gt; {\n  const token = getToken();\n  const res = await fetch(import.meta.env.VITE_API_URL + path, {\n    ...options,\n    headers: {\n      Accept: "application/json",\n      ...(options.body ? { "Content-Type": "application/json" } : {}),\n      ...(token ? { Authorization: "Bearer " + token } : {}),\n      ...options.headers,\n    },\n  });\n  if (res.status === 401) {\n    // توکن منقضی شده — تلاش برای refresh یا خروج\n  }\n  if (!res.ok) {\n    const body = await res.json().catch(() =&gt; null);\n    throw new HttpError(res.status, body?.message ?? "خطای " + res.status, body);\n  }\n  if (res.status === 204) return undefined as T;\n  return res.json() as Promise&lt;T&gt;;\n}\n\n// features/products/api.ts\nexport const productsApi = {\n  list: (params: { page: number; q?: string; sort?: string }) =&gt;\n    http&lt;Page&lt;Product&gt;&gt;("/products?" + new URLSearchParams(clean(params))),\n  get: (id: string) =&gt; http&lt;Product&gt;("/products/" + id),\n  create: (input: NewProduct) =&gt;\n    http&lt;Product&gt;("/products", { method: "POST", body: JSON.stringify(input) }),\n  remove: (id: string) =&gt; http&lt;void&gt;("/products/" + id, { method: "DELETE" }),\n};</code></pre>' +
            '<ul>' +
            '<li>لایه‌ی API را جدا نگه دار تا تست و mock کردن آسان باشد و تغییر backend در یک جا انجام شود.</li>' +
            '<li>خطاها را نوع‌دار کن (HttpError) تا UI بتواند بر اساس کد وضعیت تصمیم بگیرد.</li>' +
            '<li>مقادیر خالی را از query حذف کن تا URL تمیز باشد (<code>clean()</code> فقط کلیدهای غیرخالی را نگه می‌دارد).</li>' +
            '<li>محدودیت‌ها: درخواست‌های تکراری را لغو کن (AbortController) و برای عملیات‌های ساخت، idempotency key یا قفل UI برای جلوگیری از دوباره‌فرستادن در نظر بگیر.</li>' +
            '</ul>'
        },
        {
          t: 'REST، GraphQL و انتخاب',
          h: '<div class="table-wrap"><table><thead><tr><th></th><th>REST</th><th>GraphQL</th></tr></thead><tbody>' +
            '<tr><td>ساختار</td><td>منابع و متدهای HTTP</td><td>یک endpoint، query از سمت کلاینت</td></tr>' +
            '<tr><td>داده‌ی اضافی</td><td>ممکن است بیش از نیاز دریافت شود</td><td>دقیقاً همان فیلدهای خواسته‌شده</td></tr>' +
            '<tr><td>درخواست‌های متعدد صفحه</td><td>ممکن است چندین درخواست لازم شود</td><td>یک query می‌تواند چند منبع را بیاورد</td></tr>' +
            '<tr><td>کش HTTP</td><td>عالی (هر URL یک منبع)</td><td>سخت‌تر؛ معمولاً کلاینت کش قوی مثل Apollo/urql لازم است</td></tr>' +
            '<tr><td>رایج برای</td><td>APIهای ساده و عمومی، میکروسرویس‌ها</td><td>اپ‌های پیچیده با گراف داده‌ی درهم‌تنیده</td></tr>' +
            '</tbody></table></div>' +
            '<pre data-lang="ts"><code>// REST با صفحه‌بندی و کش\nconst res = await productsApi.list({ page: 2, q: "کتاب" });\n// res: { items: Product[], total: number, nextPage: number | null }\n\n// GraphQL\nconst QUERY = `query Products($page: Int!) {\n  products(page: $page) {\n    id name price\n    category { title }\n  }\n}`;\nconst { data } = await graphqlClient.query({ query: QUERY, variables: { page: 1 } });</code></pre>' +
            '<p><strong>صفحه‌بندی:</strong> سه سبک رایج: شماره‌صفحه (<code>?page=2</code>)، offset/limit و cursor (<code>?after=abc</code>). cursor برای فیدهای زنده و داده‌ی در حال رشد بهتر است، چون آیتم‌های جدید جای صفحه‌ها را جابه‌جا نمی‌کنند.</p>'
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
            '<li><strong>نکات امنیتی:</strong> توکن را در localStorage نگه ندار اگر می‌توانی؛ کوکی HttpOnly + SameSite امن‌تر است. خروجی سرور را هرگز مستقیم با innerHTML نگذار.</li>' +
            '<li><strong>خطای شبکه را از خطای کاربر جدا کن:</strong> «اینترنتت قطع است» با «این محصول وجود ندارد» فرق دارد.</li>' +
            '<li><strong>حالت خالی و حالت خطا را طراحی کن:</strong> «چیزی پیدا نشد» با «برو محصول اضافه کن» بهتر از صفحه‌ی سفید است.</li>' +
            '<li><strong>CORS و پراکسی توسعه:</strong> در Vite از <code>server.proxy</code> یا در Next از rewrites استفاده کن تا در محیط توسعه درگیر CORS نشوی.</li>' +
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
          t: 'UI خوشبینانه',
          h: '<p>در UI خوشبینانه، نتیجه‌ی عمل را قبل از تأیید سرور نشان می‌دهی (مثلاً پیام در چت فوراً ظاهر می‌شود، «لایک» فوری قرمز می‌شود). حس سرعت عالی است، اما باید برگشت‌پذیر باشد.</p>' +
            '<pre data-lang="js"><code>// TanStack Query: الگوی خوشبینانه\nconst mutation = useMutation({\n  mutationFn: (todo) => api.addTodo(todo),\n  onMutate: async (newTodo) => {\n    await queryClient.cancelQueries({ queryKey: ["todos"] });\n    const previous = queryClient.getQueryData(["todos"]);\n    queryClient.setQueryData(["todos"], (old) => [...old, { ...newTodo, id: "temp-" + Date.now() }]);\n    return { previous };                       // زمینه برای برگشت\n  },\n  onError: (_err, _todo, ctx) => {\n    queryClient.setQueryData(["todos"], ctx.previous); // برگشت به حالت قبل\n    toast("ذخیره نشد؛ دوباره تلاش کن");\n  },\n  onSettled: () => queryClient.invalidateQueries({ queryKey: ["todos"] })\n});</code></pre>' +
            '<ul>' +
            '<li><strong>شناسه‌ی موقت:</strong> آیتم تازه تا وقتی سرور شناسه‌ی واقعی ندهد با شناسه‌ی موقت کار می‌کند؛ در پاسخ سرور جایگزینش کن.</li>' +
            '<li><strong>برگشت روشن:</strong> همیشه حالت قبلی را ذخیره کن و خطا را به کاربر با گزینه‌ی «تلاش دوباره» نشان بده.</li>' +
            '<li><strong>ترتیب:</strong> اگر دو عمل پشت‌سرهم روی یک آیتم انجام شد، پاسخ‌های دیررس نباید وضعیت تازه‌تر را خراب کنند (نسخه‌ی هر آیتم یا شماره‌ی ترتیبی نگه دار).</li>' +
            '</ul>'
        },
        {
          t: 'صف آفلاین و همگام‌سازی مجدد',
          h: '<p>وقتی کاربر آفلاین است یا درخواست شکست می‌خورد، تغییر را در یک صف محلی (IndexedDB) نگه دار و وقتی اتصال برگشت، به ترتیب ارسال کن. Background Sync API در Chromium حتی وقتی تب بسته است می‌تواند این کار را انجام دهد.</p>' +
            '<pre data-lang="js"><code>// outbox در IndexedDB: { id, method, url, body, createdAt, attempts }\n\nwindow.addEventListener("online", flushOutbox);\n\nasync function flushOutbox() {\n  const items = await outbox.all();\n  for (const item of items) {\n    try {\n      await fetch(item.url, { method: item.method, body: JSON.stringify(item.body) });\n      await outbox.delete(item.id);\n    } catch (e) {\n      if (item.attempts + 1 &gt;= 5) { await outbox.delete(item.id); notifyFailed(item); }\n      else await outbox.update(item.id, { attempts: item.attempts + 1 });\n      break; // ترتیب را حفظ کن؛ بعدی‌ها منتظر می‌مانند\n    }\n  }\n}</code></pre>' +
            '<ul>' +
            '<li><strong>محیط‌های قابل‌انتقال:</strong> درخواست‌های POST/PUT/PATCH/DELETE را صف کن. GETها را می‌توان با کش پاسخ داد.</li>' +
            '<li><strong>تکرارپذیری:</strong> اگر پاسخ سرور گم شود و دوباره بفرستی، ممکن است یک خرید دو بار ثبت شود. سرور باید کلید یکتا (Idempotency-Key) را بشناسد.</li>' +
            '<li><strong>نشانه‌ی وضعیت:</strong> «آفلاین»، «۲ تغییر در انتظار ارسال»، «همگام‌سازی شد» را به کاربر نشان بده؛ سکوت باعث بی‌اعتمادی می‌شود.</li>' +
            '<li><strong>تعارض:</strong> وقتی دو دستگاه یک آیتم را عوض می‌کنند، سیاست مشخص کن: آخرین نوشته برنده (ساده)، نسخه‌دار با If-Match، یا ادغام فیلد‌به‌فیلد.</li>' +
            '</ul>'
        },
        {
          t: 'کش آفلاین با Service Worker',
          h: '<p>Service Worker یک پروکسی جاوااسکریپتی بین اپ و شبکه است که فقط روی HTTPS (یا localhost) کار می‌کند و می‌تواند درخواست‌ها را از کش پاسخ دهد.</p>' +
            '<pre data-lang="js"><code>// sw.js\nconst CACHE = "app-v3";\nconst PRECACHE = ["/", "/offline.html", "/assets/app.js", "/assets/app.css"];\n\nself.addEventListener("install", (e) => {\n  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));\n});\n\nself.addEventListener("fetch", (e) => {\n  if (e.request.method !== "GET") return;\n  e.respondWith(\n    caches.match(e.request).then((cached) =>\n      cached || fetch(e.request).then((res) => {\n        const copy = res.clone();\n        caches.open(CACHE).then((c) => c.put(e.request, copy));\n        return res;\n      }).catch(() => caches.match("/offline.html"))\n    )\n  );\n});</code></pre>' +
            '<ul>' +
            '<li><strong>استراتژی‌ها:</strong> cache-first برای فایل‌های نسخه‌دار، network-first برای HTML و APIهای تازه، stale-while-revalidate برای ترکیب سرعت و تازگی.</li>' +
            '<li><strong>نسخه‌بندی کش:</strong> نام کش را با هر انتشار عوض کن و در <code>activate</code> کش‌های قدیمی را پاک کن؛ وگرنه کاربران نسخه‌ی کهنه می‌بینند.</li>' +
            '<li><strong>هرگز APIهای احراز هویت‌شده را در کش مشترک نگذار</strong> بدون سیاست دقیق؛ داده‌ی یک کاربر نباید به کاربر دیگری در همان مرورگر نشت کند.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🧠</span><div><b>در مصاحبه‌ی سنیور</b><p>سؤال «اپ را آفلاین‌محور طراحی می‌کنی؛ چه چیزهایی مهم است؟» جواب خوب: داده‌ی محلی با IndexedDB، صف تغییرات، idempotency روی سرور، رفع تعارض، نشان دادن وضعیت همگام‌سازی و استراتژی کش برای فایل‌ها.</p></div></div>'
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
