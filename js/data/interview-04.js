/* بانک سؤال‌های مصاحبه — دسته‌های ۰۷ و ۰۸: TypeScript و React */
(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'ts',
  icon: '🔷',
  title: 'TypeScript',
  mod: 'فصل ۰۷',
  desc: 'تایپ‌های پایه، interface و type، Generics، Narrowing، Utility Types، پیکربندی و اعتبارسنجی زمان اجرا.',
  items: [
    {
      id: 'ts-87',
      q: 'چرا TypeScript؟ مزایا و هزینه‌های آن چیست؟',
      lvl: 'junior',
      tags: ['typescript', 'types'],
      a: '<p>TypeScript یک لایه‌ی تایپ ایستا روی جاوااسکریپت است که در زمان کامپایل (بیلد) خطاها را پیدا می‌کند و در نهایت به JS تبدیل می‌شود.</p><ul><li><strong>مزایا:</strong> کشف زودهنگام خطاهای نوع و صفت اشتباه، خودتوصیفی کد و autocomplete بهتر، بازآرایی مطمئن‌تر، قرارداد روشن بین کامپوننت‌ها/ماژول‌ها، مستندسازی ضمنی با تایپ‌ها، ایمنی بیشتر در تیم‌های بزرگ.</li><li><strong>هزینه‌ها:</strong> زمان بیلد و پیکربندی، منحنی یادگیری (Generics و تایپ‌های شرطی)، تایپ‌های پیچیده‌ی غیرضروری می‌توانند کد را ناخوانا کنند، نیاز به نگه‌داری تعریف‌ها.</li><li>تایپ‌ها در زمان اجرا وجود ندارند؛ داده‌ای که از API یا کاربر می‌آید باید با Zod/Valibot و ... در زمان اجرا هم اعتبارسنجی شود.</li></ul>'
    },
    {
      id: 'ts-88',
      q: 'تفاوت any، unknown و never و void چیست؟',
      lvl: 'junior',
      tags: ['typescript', 'unknown', 'never'],
      a: '<ul><li><strong>any:</strong> تایپ‌چک را خاموش می‌کند؛ هر کاری مجاز است و ایمنی از بین می‌رود. تا حد ممکن از آن پرهیز کن (اگر مجبور شدی، دامنه را محدود کن).</li><li><strong>unknown:</strong> نوع امن برای ورودی نامعلوم؛ می‌توانی هر مقداری را به آن بدهی ولی قبل از استفاده باید با narrowing نوعش را مشخص کنی (<code>typeof</code>، <code>in</code>، <code>instanceof</code>، اعتبارسنجی). مناسب داده‌ی JSON و catch.</li><li><strong>never:</strong> مقداری که ممکن نیست رخ دهد؛ تابعی که همیشه throw می‌کند یا حلقه‌ی بی‌پایان دارد never برمی‌گرداند. برای exhaustive check در switch روی unionها مفید است.</li><li><strong>void:</strong> تابعی که مقدار معناداری برنمی‌گرداند (در عمل undefined).</li></ul><pre data-lang="ts"><code>function assertNever(x: never): never { throw new Error("unexpected: " + x); }\nswitch (status) {\n  case "idle": return A();\n  case "loading": return B();\n  default: return assertNever(status); // اگر حالت جدید اضافه شود، خطای کامپایل\n}</code></pre>'
    },
    {
      id: 'ts-89',
      q: 'تفاوت type و interface چیست؟ کدام را کِی استفاده می‌کنی؟',
      lvl: 'junior',
      tags: ['typescript', 'interface', 'type'],
      a: '<p>هر دو شکل شیء و قرارداد را توصیف می‌کنند و در بیشتر موارد قابل تعویض‌اند. تفاوت‌ها:</p><ul><li><strong>Interface:</strong> قابل توسعه‌ی دوباره (declaration merging) در همان نام، مناسب قرارداد عمومی کتابخانه‌ها و <code>extends</code> از چند interface. خطاهایش معمولاً خواناتر است.</li><li><strong>Type:</strong> می‌تواند union (<code>"a" | "b"</code>)، tuple، mapped type، conditional type و تایپ‌های پایه را نام‌گذاری کند؛ با <code>&amp;</code> ترکیب می‌شود، ولی declaration merging ندارد.</li><li>در تیم‌ها یک قرارداد انتخاب کن و ثابت بمان (مثلاً interface برای propها و قرارداد شیء، type برای union و utility).</li><li>نکته: interface از type در <code>extends</code> و نمایش پیام خطا بهتر عمل می‌کند؛ در عوض type برای تایپ‌های پیچیده‌تر انعطاف بیشتری دارد.</li></ul>'
    },
    {
      id: 'ts-90',
      q: 'Generics چیست و چطور یک تابع/کامپوننت عمومی و امن بنویسیم؟',
      lvl: 'mid',
      tags: ['typescript', 'generics'],
      a: '<p>Generics به تابع، کلاس یا تایپ اجازه می‌دهد نوع را به‌عنوان پارامتر بگیرد تا کد بدون از دست دادن اطلاعات نوع، برای انواع مختلف کار کند.</p><pre data-lang="ts"><code>function first&lt;T&gt;(arr: T[]): T | undefined {\n  return arr[0];\n}\nfunction request&lt;T&gt;(url: string): Promise&lt;T&gt; { ... }\n\ntype ApiResult&lt;T&gt; =\n  | { ok: true; data: T }\n  | { ok: false; error: string };\n\nfunction pick&lt;T, K extends keyof T&gt;(obj: T, keys: K[]): Pick&lt;T, K&gt; {\n  const out = {} as Pick&lt;T, K>;\n  for (const k of keys) out[k] = obj[k];\n  return out;\n}</code></pre><ul><li><code>extends</code> روی پارامتر نوع، محدوده تعیین می‌کند (<code>T extends { id: string }</code>).</li><li>با تعریف پیش‌فرض (<code>T = unknown</code>) و <code>infer</code>/conditional types می‌توان الگوهای پیشرفته ساخت.</li><li>در React: <code>function List&lt;T&gt;(props: { items: T[]; render: (item: T) =&gt; ReactNode })</code> برای لیست‌های عمومی.</li><li>در استفاده‌ی عادی، خود TS نوع را استنتاج می‌کند؛ لازم نیست همیشه دستی <code>&lt;T&gt;</code> بدهی.</li></ul>'
    },
    {
      id: 'ts-91',
      q: 'Narrowing چیست؟ ابزارهای رایج محدود کردن نوع را با مثال بگو.',
      lvl: 'mid',
      tags: ['typescript', 'narrowing', 'type guard'],
      a: '<p>Narrowing یعنی TS با بررسی‌های در زمان اجرا، تایپ را در آن شاخه از کد محدودتر و دقیق‌تر می‌کند:</p><ul><li><code>typeof x === "string"</code> برای ابتدایی‌ها؛ <code>Array.isArray(x)</code> برای آرایه؛ <code>x instanceof Date</code> برای کلاس‌ها.</li><li>بررسی <code>x !== null &amp;&amp; x !== undefined</code> یا <code>if (!x) return</code> برای حذف null/undefined.</li><li><code>"kind" in shape</code> یا بررسی discriminant در union: <code>if (result.ok) { result.data }</code>.</li><li>بررسی صفت‌های امن: <code>if ("data" in res)</code>؛ برای ورودی JSON ابتدا <code>typeof</code> و سپس ساختار.</li><li><strong>Type predicate:</strong> <code>function isUser(x: unknown): x is User { ... }</code>؛ <strong>assertion function</strong> <code>function assertIsUser(x: unknown): asserts x is User</code>.</li><li>Exhaustiveness با <code>never</code>؛ و <code>satisfies</code> برای تأیید هم‌خوانی بدون گم کردن نوع دقیق.</li></ul><pre data-lang="ts"><code>function pad(value: string | number) {\n  if (typeof value === "number") return value.toFixed(2); // اینجا number است\n  return value.padStart(4, "0");\n}</code></pre>'
    },
    {
      id: 'ts-92',
      q: 'Utility Types پرکاربرد TypeScript را نام ببر و کاربردشان را بگو.',
      lvl: 'mid',
      tags: ['typescript', 'utility types', 'mapped types'],
      a: '<ul><li><code>Partial&lt;T&gt;</code> / <code>Required&lt;T&gt;</code>: همه‌ی صفت‌ها اختیاری / اجباری.</li><li><code>Pick&lt;T, K&gt;</code> / <code>Omit&lt;T, K&gt;</code>: انتخاب یا حذف مجموعه‌ای از صفت‌ها.</li><li><code>Record&lt;K, V&gt;</code>: شیء با کلیدهای K و مقدار V؛ <code>Readonly&lt;T&gt;</code>: فقط‌خواندنی در سطح تایپ.</li><li><code>Exclude&lt;T, U&gt;</code> / <code>Extract&lt;T, U&gt;</code> / <code>NonNullable&lt;T&gt;</code> برای کار روی unionها.</li><li><code>ReturnType&lt;F&gt;</code> / <code>Parameters&lt;F&gt;</code> / <code>Awaited&lt;T&gt;</code> / <code>InstanceType&lt;C&gt;</code> برای استخراج نوع از تابع/کلاس.</li><li>الگوی دست‌ساز mapped type: <code>type Flags&lt;T&gt; = { [K in keyof T]?: boolean }</code> و <code>as</code> برای تغییر نام کلید.</li><li>در React: <code>ComponentProps&lt;typeof Button&gt;</code>، <code>PropsWithChildren&lt;P&gt;</code>.</li></ul><p>نکته: Utility Typeها نوع را در زمان کامپایل می‌سازند و هزینه‌ی اجرا ندارند؛ ولی زنجیره‌ی طولانی آن‌ها پیام خطا را پیچیده و IDE را کند می‌کند.</p>'
    },
    {
      id: 'ts-93',
      q: 'تفاوت extends در Generic و تایپ‌های شرطی، و مفهوم satisfies چیست؟',
      lvl: 'senior',
      tags: ['typescript', 'conditional types', 'satisfies'],
      a: '<p><strong>تایپ شرطی</strong> شبیه if در سطح تایپ است: <code>T extends U ? X : Y</code>. با <code>infer</code> می‌توان نوع درون ساختار را استخراج کرد.</p><pre data-lang="ts"><code>type Unwrap&lt;T&gt; = T extends Promise&lt;infer U&gt; ? U : T;\ntype S = Unwrap&lt;Promise&lt;string&gt;&gt;; // string\n\ntype EventMap = {\n  click: { x: number; y: number };\n  focus: { target: string };\n};\ntype Handler&lt;E extends keyof EventMap&gt; = (payload: EventMap[E]) =&gt; void;\n\n// satisfies: بررسی هم‌خوانی ولی حفظ نوع دقیق\nconst routes = {\n  home: "/",\n  user: "/users/:id",\n} satisfies Record&lt;string, string&gt;;\nroutes.home; // نوع "/" دقیق، نه string</code></pre><p><code>satisfies</code> وقتی مفید است که می‌خواهی شیء با یک قرارداد جور باشد ولی کلیدها و مقادیر دقیق (مثلاً برای literal types) حفظ شوند؛ در غیر این صورت <code>const x: Record&lt;...&gt;</code> نوع را پهن می‌کند. mapped typeهای <code>as</code> هم برای ساخت کلیدهای جدید مثل <code>onClick</code> از <code>click</code> کاربرد دارند.</p>'
    },
    {
      id: 'ts-94',
      q: 'tsconfig.json: مهم‌ترین گزینه‌ها و تفاوت strict، target، module و moduleResolution چیست؟',
      lvl: 'mid',
      tags: ['typescript', 'tsconfig'],
      a: '<ul><li><code>strict: true</code> مجموعه‌ای از گزینه‌های سخت‌گیرانه را روشن می‌کند: <code>noImplicitAny</code>، <code>strictNullChecks</code>، <code>strictFunctionTypes</code>، <code>strictBindCallApply</code> و ...؛ تقریباً همیشه روشن باشد.</li><li><code>target</code>: نسخه‌ی JS خروجی/کتابخانه‌ها (مثلاً ES2022)؛ <code>lib</code> برای تایپ DOM و ES.</li><li><code>module</code> (مثل ESNext/Preserve) و <code>moduleResolution</code> (مثل bundler یا NodeNext) نحوه‌ی resolve شدن importها را تعیین می‌کنند؛ در پروژه‌های Vite معمولاً <code>"moduleResolution": "bundler"</code>.</li><li><code>jsx</code>: <code>react-jsx</code> برای React 17+ بدون import React.</li><li><code>noEmit</code> وقتی بیلد را Vite/esbuild انجام می‌دهد (فقط typecheck با <code>tsc --noEmit</code>).</li><li><code>paths</code> و <code>baseUrl</code> برای alias مثل <code>@/components/*</code> (و هم‌سان‌سازی با alias باندلر).</li><li><code>skipLibCheck</code> برای سرعت بررسی کتابخانه‌ها؛ <code>noUncheckedIndexedAccess</code> و <code>exactOptionalPropertyTypes</code> برای سخت‌گیری بیشتر.</li><li>در پروژه‌ی تک‌ریپو ممکن است <code>tsconfig.base.json</code> مشترک و tsconfig جدا برای اپ‌ها باشد.</li></ul>'
    },
    {
      id: 'ts-95',
      q: 'اعتبارسنجی زمان اجرا: چرا TypeScript کافی نیست و Zod چطور کمک می‌کند؟',
      lvl: 'mid',
      tags: ['zod', 'validation', 'typescript', 'runtime'],
      a: '<p>تایپ‌های TS فقط در زمان کامپایل‌اند و در خروجی JS وجود ندارند. پاسخ API، <code>localStorage</code>، ورودی فرم و پیام WebSocket داده‌ای هستند که در زمان اجرا می‌آیند و ممکن است با قرارداد تایپ نخوانند. بدون اعتبارسنجی، <code>as User</code> فقط به TS دروغ گفتن است و خطا در جای دورتر منفجر می‌شود.</p><pre data-lang="ts"><code>import { z } from "zod";\n\nconst UserSchema = z.object({\n  id: z.string(),\n  name: z.string().min(1),\n  email: z.string().email(),\n  role: z.enum(["admin", "user"]),\n});\ntype User = z.infer&lt;typeof UserSchema&gt;; // تایپ از طرح‌واره ساخته می‌شود\n\nconst data = await res.json();\nconst parsed = UserSchema.safeParse(data);\nif (!parsed.success) {\n  // parsed.error.issues جزئیات خطا\n  return;\n}\nconst user: User = parsed.data;</code></pre><p>مزیت Zod: طرح‌واره‌ی واحد هم اعتبارسنجی زمان اجرا و هم تایپ استاتیک می‌دهد؛ در فرم‌ها (React Hook Form + zodResolver) و API layer هم استفاده می‌شود. گزینه‌های سبک‌تر: Valibot یا ArkType.</p>'
    },
    {
      id: 'ts-96',
      q: 'فایل .d.ts و declare چیست؟ چطور برای کتابخانه‌ی بدون تایپ، تایپ بنویسی؟',
      lvl: 'mid',
      tags: ['typescript', 'd.ts', 'declaration'],
      a: '<ul><li>فایل‌های <code>.d.ts</code> فقط تایپ‌اند و کد اجرایی ندارند؛ خروجی <code>tsc --declaration</code> برای کتابخانه‌ها همین است تا مصرف‌کننده تایپ‌ها را ببیند.</li><li><code>declare module "lib-name" { ... }</code> برای اعلام ماژول بدون تایپ؛ <code>declare const</code>، <code>declare function</code>، <code>declare global</code> برای افزودن به فضای سراسری.</li><li>اول از همه چک کن بسته‌ی <code>@types/... </code> وجود دارد یا خود کتابخانه تایپ دارد.</li><li>برای ماژول‌های asset در Vite، فایل <code>vite-env.d.ts</code> با <code>/// &lt;reference types="vite/client" /&gt;</code> import تصاویر و CSS را تعریف می‌کند.</li><li>افزودن به تایپ‌های کتابخانه: module augmentation مثل <code>declare module "express" { interface Request { user?: User } }</code>.</li><li>تایپ‌های <code>declare</code> فقط به کامپایلر می‌گویند چه انتظاری داشته باشد؛ مسئولیت درستی در زمان اجرا با تست است.</li></ul>'
    },
    {
      id: 'ts-97',
      q: 'در React چطور از TypeScript استفاده می‌کنی؟ تایپ propها، رویدادها، useState و Context.',
      lvl: 'junior',
      tags: ['typescript', 'react', 'typing'],
      a: '<pre data-lang="tsx"><code>type ButtonProps = {\n  variant?: "primary" | "ghost";\n  onClick?: (e: React.MouseEvent&lt;HTMLButtonElement&gt;) =&gt; void;\n  children: React.ReactNode;\n};\n\nfunction Button({ variant = "primary", ...rest }: ButtonProps) { ... }\n\n// state و reducer\nconst [user, setUser] = useState&lt;User | null&gt;(null);\ntype Action = { type: "set"; user: User } | { type: "clear" };\nfunction reducer(state: User | null, action: Action): User | null { ... }\n\n// context با بررسی undefined\nconst ThemeContext = createContext&lt;Theme | null&gt;(null);\nfunction useTheme() {\n  const ctx = useContext(ThemeContext);\n  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");\n  return ctx;\n}</code></pre><ul><li>برای تایپ propهای HTML از <code>ComponentPropsWithoutRef&lt;"button"&gt;</code> یا <code>ComponentProps&lt;typeof ...&gt;</code> استفاده کن.</li><li><code>React.ChangeEvent&lt;HTMLInputElement&gt;</code>، <code>React.FormEvent&lt;HTMLFormElement&gt;</code>، <code>React.ReactNode</code> برای فرزندان.</li><li>برای ref: <code>useRef&lt;HTMLInputElement | null&gt;(null)</code>؛ برای useState null و بعد مقداردهی.</li><li>از <code>as</code> و <code>any</code> بی‌مورد پرهیز کن؛ narrowing و generics را جایگزین کن.</li></ul>'
    }
  ]
});

(window.INTERVIEW_CATS = window.INTERVIEW_CATS || []).push({
  id: 'react',
  icon: '⚛️',
  title: 'React و هوک‌ها',
  mod: 'فصل ۰۸',
  desc: 'مدل رندر و state، useEffect، هوک‌های پیشرفته و کاستوم، پرفورمنس و الگوها، Suspense و React 19.',
  items: [
    {
      id: 'react-98',
      q: 'چرا React و چه زمانی از آن استفاده نمی‌کنی؟',
      lvl: 'junior',
      tags: ['react', 'basics'],
      a: '<p>React برای ساخت رابط‌های کاربری تعاملی و مبتنی بر کامپوننت است؛ مدل اعلانی (UI را به‌صورت تابعی از state توصیف می‌کنی)، اکوسیستم بزرگ، بازار کار، امکان SSR/SSG با Next.js و یادگیری یک‌بار برای وب و موبایل (React Native) از مزایای اصلی است.</p><ul><li><strong>برای چه خوب است:</strong> اپ‌های داشبوردی و تعاملی، تیم‌های بزرگ با نیاز به الگو و کتابخانه‌ی جاافتاده، پروژه‌هایی که با Next.js نیاز به رندر سمت سرور و سئو دارند.</li><li><strong>برای چه شاید انتخاب نباشد:</strong> صفحه‌ی کاملاً استاتیک و محتوایی (Astro یا HTML ساده سبک‌تر است)، ویجت‌های کوچک که فقط با JS کمی کار می‌کنند، تیم بدون ظرفیت یادگیری، یا وقتی حجم JS مانع بودجه‌ی عملکرد است (Preact/Solid/Svelte سبک‌ترند).</li><li>بگو انتخاب ابزار باید بر اساس نیاز محصول، تیم و بودجه‌ی نگه‌داری باشد، نه مد.</li></ul>'
    },
    {
      id: 'react-99',
      q: 'تفاوت کامپوننت تابعی و کلاسی چیست؟ چرا هوک‌ها جایگزین شدند؟',
      lvl: 'junior',
      tags: ['react', 'functional', 'hooks'],
      a: '<ul><li><strong>کامپوننت کلاسی:</strong> با <code>class X extends React.Component</code>، state در <code>this.state</code>، چرخه‌ی حیات <code>componentDidMount/Update/WillUnmount</code> و <code>this</code> که باید bind شود؛ منطق تکراری بین کامپوننت‌ها سخت به اشتراک گذاشته می‌شد (HOC و render props).</li><li><strong>کامپوننت تابعی + هوک‌ها (React 16.8+):</strong> تابع خالص‌تر، بدون <code>this</code>، منطق قابل استخراج به هوک کاستوم، کد جمع‌وجورتر.</li><li><code>useEffect</code> سه چرخه‌ی mount/update/unmount را با یک API و بر اساس وابستگی‌ها ادغام می‌کند.</li><li>Error Boundary هنوز فقط با کامپوننت کلاسی ساخته می‌شود و معادل هوکی بومی ندارد؛ کتابخانه‌ی <code>react-error-boundary</code> یک هوک کمکی برای پرتاب خطا به نزدیک‌ترین Boundary می‌دهد، ولی خودش خطای async را نمی‌گیرد. چرخه‌ی حیات کلاسی را در سؤال چرخه‌ی حیات (react-108) جدا مرور کن.</li><li>در مصاحبه بگو «هوک‌ها مشکل اشتراک منطق stateful را حل کردند، نه این‌که کلاس‌ها بد بودند».</li></ul>'
    },
    {
      id: 'react-100',
      q: 'State و Props چه تفاوتی دارند؟ جریان داده در React یک‌طرفه است؛ state را کجا نگه می‌داری؟',
      lvl: 'junior',
      tags: ['react', 'state', 'props'],
      a: '<ul><li><strong>Props:</strong> ورودی‌های فقط‌خواندنی کامپوننت از والد؛ کامپوننت نباید prop را تغییر دهد.</li><li><strong>State:</strong> داده‌ی درونی و قابل تغییر (با setter) که رندر مجدد ایجاد می‌کند.</li><li><strong>جریان یک‌طرفه:</strong> داده از والد به فرزند با props می‌رود؛ فرزند با callback (prop) درخواست تغییر می‌دهد. این مدل دیباگ را ساده‌تر می‌کند.</li><li><strong>Lifting state up:</strong> اگر دو خواهر/برادر به یک state نیاز دارند، آن را به نزدیک‌ترین والد مشترک ببر.</li><li><strong>Derived state:</strong> اگر مقداری از props/state دیگر قابل محاسبه است، آن را در state نگه ندار (مثلاً تعداد فیلترشده‌ها را بجای state محاسبه کن). اگر مقدار مشتق‌شده سنگین است <code>useMemo</code>.</li><li>state را در کم‌ترین سطح لازم نگه دار؛ برای state سراسری واقعی (تم، زبان، نشست، سبد خرید) از Context/Zustand و برای state سرور از TanStack Query.</li></ul>'
    },
    {
      id: 'react-101',
      q: 'رندر مجدد (Re-render) در React چه زمانی رخ می‌دهد؟ چطور از رندرهای اضافی جلوگیری می‌کنی؟',
      lvl: 'mid',
      tags: ['react', 'rerender', 'performance'],
      a: '<p>زاویه‌ی این سؤال علت رندر مجدد و پیدا کردن رندر اضافی است؛ تفاوت دقیق سه ابزار memo در سؤال react-103 آمده است.</p><p>رندر مجدد کامپوننت زمانی رخ می‌دهد که: state خودش با setter عوض شود (اگر مقدار جدید با مقدار قبلی یکسان باشد، React ممکن است بعد از یک رندر اضافه از ادامه صرف‌نظر کند)، prop جدید دریافت کند یا parent رندر شود (مگر memo شده باشد)، یا Contextی که مصرف می‌کند عوض شود.</p><ul><li><strong>React.memo:</strong> فقط وقتی propها با <code>Object.is</code> عوض شوند رندر می‌کند؛ propهای شیء/تابع در هر رندر والد جدیدند، پس با <code>useCallback</code>/<code>useMemo</code> پایدار نگه‌دار، یا بهتر: state را پایین‌تر ببر یا فرزند را به‌عنوان <code>children</code> پاس بده.</li><li><strong>یافتن رندرهای اضافی:</strong> React DevTools (گزینه Highlight updates و Profiler)، چک کردن «چرا رندر شد» (Why Did You Render).</li><li><strong>الگوهای مهم:</strong> split کردن Contextها (مثلاً State و Dispatch جدا)، استفاده از selector در Zustand/Redux، کلید React مناسب برای لیست، مجازی‌سازی لیست‌های بلند.</li><li><strong>پرهیز از over-optimization:</strong> memo و useMemo همه‌جا می‌گذارند کد پیچیده و گاهی کندتر می‌شود؛ اول اندازه‌گیری کن.</li><li>در React Compiler (نسخه‌های جدید) بخشی از این memoization خودکار می‌شود.</li></ul>'
    },
    {
      id: 'react-102',
      q: 'useEffect چیست؟ درباره‌ی وابستگی‌ها، cleanup و جایگزین‌های آن توضیح بده.',
      lvl: 'mid',
      tags: ['react', 'useeffect', 'hooks'],
      a: '<p><code>useEffect</code> برای همگام‌سازی کامپوننت با دنیای بیرون است: داده‌واکشی، اشتراک به رویداد/WebSocket/تایمر، دستکاری DOM و ذخیره‌سازی. بعد از رندر و paint اجرا می‌شود.</p><pre data-lang="jsx"><code>useEffect(() =&gt; {\n  if (!query) return;\n  const ctrl = new AbortController();\n  let alive = true;\n  setStatus("loading");\n  fetch("/api/search?q=" + encodeURIComponent(query), { signal: ctrl.signal })\n    .then(r =&gt; r.ok ? r.json() : Promise.reject(r.status))\n    .then(data =&gt; { if (alive) { setResults(data); setStatus("ready"); } })\n    .catch(err =&gt; { if (err.name !== "AbortError") setStatus("error"); });\n  return () =&gt; { alive = false; ctrl.abort(); };\n}, [query]);</code></pre><ul><li><strong>وابستگی‌ها:</strong> هر مقدار بیرونی که در effect استفاده می‌شود باید در آرایه باشد؛ خالی گذاشتن یا دروغ گفتن به آن باعث داده‌ی کهنه (stale) می‌شود. ESLint react-hooks/exhaustive-deps کمک می‌کند.</li><li><strong>Cleanup:</strong> تابع برگشتی قبل از اجرای بعدی effect و هنگام unmount اجرا می‌شود؛ تایمر، listener، اشتراک و درخواست در حال اجرا را پاک کن تا نشتی و race نداشته باشی.</li><li><strong>StrictMode:</strong> در توسعه effect دو بار mount/unmount می‌شود تا اثر cleanup را ببینی؛ این طبیعی است.</li><li><strong>جایگزین‌ها:</strong> برای داده‌واکشی TanStack Query یا Server Components/لایبرری‌های fetch؛ برای محاسبه‌ی مشتق‌شده از state نیازی به effect نیست (در رندر حساب کن)؛ برای واکنش به یک رویداد در useEffect استفاده نکن (در event handler همان کار را بکن)؛ برای انیمیشن‌ها کتابخانه/useLayoutEffect.</li><li><code>useEffectEvent</code> (React 19) برای خواندن آخرین مقدار بدون افزودن به وابستگی‌ها.</li></ul>',
      tip: 'مصاحبه‌گر دنبال جمله‌ی «داده‌واکشی در useEffect دیگر الگوی اول نیست» است؛ اگر TanStack Query/SSR بلدی بگو.'
    },
    {
      id: 'react-103',
      q: 'تفاوت useMemo، useCallback و React.memo چیست و هر کدام کِی استفاده می‌شوند؟',
      lvl: 'mid',
      tags: ['react', 'usememo', 'usecallback', 'memo'],
      a: '<p>زاویه‌ی این سؤال تفاوت سه ابزار است؛ علت‌های رندر مجدد و روش تشخیصشان در سؤال react-101 آمده است.</p><ul><li><strong>useMemo(fn, deps):</strong> مقدار محاسبه‌شده را کش می‌کند تا وقتی وابستگی‌ها عوض نشده‌اند، محاسبه‌ی سنگین تکرار نشود (مرتب‌سازی/فیلتر بزرگ، ساخت شیء پایدار برای prop).</li><li><strong>useCallback(fn, deps):</strong> همان مقدار تابع را بین رندرها نگه می‌دارد؛ برای پاس دادن callback به کامپوننت memo شده یا وابستگی effect.</li><li><strong>React.memo(Component):</strong> از رندر مجدد کامپوننت وقتی props با <code>Object.is</code> برابرند جلوگیری می‌کند (مقایسه‌ی سطحی). با گزینه‌ی compare سفارشی می‌توانی دقیق‌تر کنی.</li></ul><p>نکته‌ها: این‌ها ضمانت معنایی نیستند؛ React می‌تواند کش را دور بریزد. استفاده‌ی بی‌رویه حافظه و پیچیدگی می‌آورد. مسیر بهتر: پایین بردن state، جا‌به‌جایی کامپوننت‌ها، Contextهای تفکیک‌شده، استفاده از key برای ریست یا کامپوننت `children` برای جلوگیری از رندر. <code>useMemo</code> را برای محاسبات سنگین یا پایداری مرجع لازم به کار ببر.</p>'
    },
    {
      id: 'react-104',
      q: 'useRef چیست؟ دو کاربرد اصلی آن را بگو و تفاوتش با state چیست.',
      lvl: 'junior',
      tags: ['react', 'useref', 'dom'],
      a: '<ul><li><strong>دسترسی به DOM:</strong> <code>const inputRef = useRef(null); &lt;input ref={inputRef} /&gt;</code> و بعد <code>inputRef.current.focus()</code>. برای فوکوس، اسکرول، اندازه‌گیری و ادغام با کتابخانه‌ی بیرونی.</li><li><strong>ذخیره‌ی مقدار بین رندرها بدون رندر مجدد:</strong> شناسه‌ی تایمر، آخرین مقدار، شمارنده‌ی رندر، آبجکت‌های قابل تغییر؛ مثلاً <code>const timer = useRef(); timer.current = setTimeout(...)</code>. تغییر <code>.current</code> رندر ایجاد نمی‌کند.</li><li>تفاوت با state: state باعث رندر می‌شود و در snapshot هر رندر مقدار ثابتی دارد؛ ref ظرف پایدار در طول عمر کامپوننت است.</li><li>مقدار ref را در رندر نخوان و به‌عنوان منبع داده‌ی UI استفاده نکن (چون تغییرش رندر نمی‌دهد)؛ برای props به <code>forwardRef</code> (در React 19، <code>ref</code> یک prop معمولی است) و <code>useImperativeHandle</code> نیاز داری.</li><li>در StrictMode و Concurrent، ref ماندگار است ولی render ممکن است چند بار اجرا شود.</li></ul>'
    },
    {
      id: 'react-105',
      q: 'useReducer در برابر useState؛ چه زمانی reducer را انتخاب می‌کنی؟',
      lvl: 'mid',
      tags: ['react', 'usereducer'],
      a: '<p><code>useReducer(reducer, initialState)</code> برای state با گذارهای متعدد و منطق پیچیده است: reducer تابع خالص <code>(state, action) =&gt; nextState</code> است که همه‌ی تغییرات را متمرکز و قابل تست می‌کند. مناسب فرم چندمرحله‌ای، ماشین حالت (idle/loading/error/success)، سبد خرید و هر چیزی که مسائل «booleanهای پراکنده» ندارد.</p><pre data-lang="js"><code>function reducer(state, action) {\n  switch (action.type) {\n    case "add": return { ...state, items: [...state.items, action.item] };\n    case "remove": return { ...state, items: state.items.filter(i =&gt; i.id !== action.id) };\n    case "reset": return initialState;\n    default: return state;\n  }\n}\nconst [state, dispatch] = useReducer(reducer, initialState);</code></pre><p>مزایا: منطق جدا از UI، تست راحت‌تر، جلوگیری از به‌روزرسانی‌های هم‌زمان نامنظم. در Context هم می‌توانی <code>dispatch</code> را جدا بدهی تا مصرف‌کننده‌های فقط‌اکشن رندر نشوند. اگر state ساده است (یک شماره یا بولی)، useState کوتاه‌تر و بهتر است.</p>'
    },
    {
      id: 'react-106',
      q: 'Context API چه زمانی خوب است و چه زمانی استفاده از آن اشتباه است؟',
      lvl: 'mid',
      tags: ['react', 'context', 'state'],
      a: '<p>Context برای عبور داده‌ی «سراسری کم‌تغییر» از درخت کامپوننت بدون prop drilling است: تم، زبان/RTL، نشست کاربر، تنظیمات، و گاهی dispatch یک reducer.</p><ul><li><strong>مشکل اصلی:</strong> هر تغییری در Context باعث رندر همه‌ی مصرف‌کننده‌ها می‌شود؛ برای داده‌ای که مکرر عوض می‌شود (مثل مقدار input یا state بازی) مناسب نیست.</li><li><strong>راه‌حل‌ها:</strong> جدا کردن Contextهای state و dispatch، تقسیم به چند Context کوچک، یا استفاده از کتابخانه‌ای با subscription و selector مثل Zustand/Jotai/Redux.</li><li><strong>هشدار:</strong> Context جایگزین کتابخانه‌ی state management نیست؛ برای state سرور از TanStack Query استفاده کن و Context را برای داده‌ی UI نگه دار.</li><li>مقدار Provider را با useMemo پایدار نگه دار تا وقتی مقدار واقعاً تغییر نکرده باشد، رندر اضافی ایجاد نشود.</li></ul>'
    },
    {
      id: 'react-107',
      q: 'هوک کاستوم (Custom Hook) چیست؟ یک هوک کاستوم مفید بنویس.',
      lvl: 'mid',
      tags: ['react', 'custom hooks'],
      a: '<p>هوک کاستوم فقط یک تابع جاوااسکریپت است که نامش با <code>use</code> شروع می‌شود و از هوک‌های دیگر استفاده می‌کند؛ منطق stateful را بین کامپوننت‌ها به اشتراک می‌گذارد بدون تغییر سلسله‌مراتب.</p><pre data-lang="js"><code>function readStored(key, initial) {\n  if (typeof window === "undefined") return initial; // SSR: localStorage نیست\n  try {\n    const raw = window.localStorage.getItem(key);\n    return raw === null ? initial : JSON.parse(raw);\n  } catch { return initial; }\n}\nfunction useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() =&gt; readStored(key, initial));\n  const [storedKey, setStoredKey] = useState(key);\n  if (key !== storedKey) { // با تغییر key دوباره بخوان، وگرنه مقدار قبلی در key جدید نوشته می‌شود\n    setStoredKey(key);\n    setValue(readStored(key, initial));\n  }\n  useEffect(() =&gt; {\n    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch {}\n  }, [key, value]);\n  return [value, setValue];\n}\n\nfunction useDebouncedValue(value, delay = 300) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() =&gt; {\n    const t = setTimeout(() =&gt; setDebounced(value), delay);\n    return () =&gt; clearTimeout(t);\n  }, [value, delay]);\n  return debounced;\n}</code></pre><ul><li>هوک‌ها را در سطح بالای کامپوننت صدا بزن، نه داخل شرط/حلقه.</li><li>هر هوک یک واحد مستقل است؛ state بین دو استفاده از یک هوک مشترک نیست (مگر در خود هوک با Context).</li><li>هوک خوب یک مسئله را حل می‌کند و API تمیز دارد: مثل useFetch، useMediaQuery، useClickOutside، useIntersection، useToggle.</li><li>همین useLocalStorage نمونه دو تله دارد که در مصاحبه باید بگویی: در SSR نباید در initializer به localStorage دست زد و با تغییر key باید دوباره خواند. نسخه‌ی production همگام‌سازی بین تب‌ها را هم با <code>useSyncExternalStore</code> و رویداد <code>storage</code> انجام می‌دهد؛ این نسخه آن را ندارد.</li></ul>'
    },
    {
      id: 'react-108',
      q: 'چرخه‌ی حیات کامپوننت در React (mount، update، unmount) و معادل‌های هوکی آن چیست؟',
      lvl: 'junior',
      tags: ['react', 'lifecycle'],
      a: '<p>زاویه‌ی این سؤال نگاشت چرخه‌ی حیات کلاسی به هوک‌هاست؛ مقایسه‌ی کلی کامپوننت کلاسی و تابعی در سؤال react-99 آمده است.</p><ul><li><strong>Render:</strong> اجرای تابع کامپوننت برای محاسبه‌ی خروجی؛ باید خالص باشد و عارضه‌ی جانبی نداشته باشد.</li><li><strong>Mount (بعد از درج در DOM):</strong> <code>useEffect(fn, [])</code> یا <code>componentDidMount</code>؛ جای مناسب برای اشتراک، فوکوس، آنالیتیکس.</li><li><strong>Update (پس از تغییر state/props):</strong> <code>useEffect(fn, [deps])</code>؛ effectهای بدون آرایه‌ی وابستگی بعد از هر رندر اجرا می‌شوند.</li><li><strong>Cleanup:</strong> تابع برگشتی effect با تغییر وابستگی‌ها و قبل از unmount اجرا می‌شود؛ معادل <code>componentWillUnmount</code>.</li><li><strong>Layout:</strong> <code>useLayoutEffect</code> قبل از paint برای اندازه‌گیری/همگام‌سازی چیدمان؛ <code>useEffect</code> بعد از paint.</li><li><strong>خطا:</strong> Error Boundary با <code>getDerivedStateFromError</code>/<code>componentDidCatch</code>.</li><li>در React 18+ با StrictMode در توسعه، mount ← unmount ← mount دوباره دیده می‌شود؛ این برای تست درستی cleanup است.</li></ul>'
    },
    {
      id: 'react-109',
      q: 'چطور یک مودال یا منوی دسترس‌پذیر (Accessible) در React می‌سازی؟',
      lvl: 'mid',
      tags: ['react', 'accessibility', 'modal', 'focus'],
      a: '<ul><li>از عنصر بومی <code>&lt;dialog&gt;</code> با <code>showModal()</code> استفاده کن تا نقش و رفتار و بک‌دراپ و Esc رایگان به دست آید؛ اگر سفارشی می‌سازی: <code>role="dialog"</code>، <code>aria-modal="true"</code>، <code>aria-labelledby</code>.</li><li><strong>مدیریت فوکوس:</strong> هنگام باز شدن فوکوس را به داخل مودال ببر (اولین عنصر یا خود دیالوگ)، داخل مودال نگه دار (focus trap) و هنگام بستن به دکمه‌ی بازکننده برگردان.</li><li><strong>کیبورد:</strong> Esc برای بستن؛ Tab و Shift+Tab در حلقه‌ی مودال؛ <code>aria-hidden</code> یا <code>inert</code> روی محتوای پشت مودال.</li><li><strong>قفل اسکرول</strong> صفحه‌ی پشت بدون پرش چیدمان (جبران عرض اسکرول‌بار)؛ کلیک روی بک‌دراپ برای بستن (به‌جز مودال‌های حساس).</li><li>در React: استفاده از Portal برای رندر بیرون از والد، cleanup در effect، و مدیریت state باز/بسته در والد.</li><li>از کتابخانه‌های تست‌شده مثل Radix UI/Headless UI/downshift استفاده کن؛ چرخ را دوباره اختراع نکن.</li></ul>'
    },
    {
      id: 'react-110',
      q: 'لیست‌ها و key در React: چرا key مهم است و چرا استفاده از index مشکل‌ساز است؟',
      lvl: 'junior',
      tags: ['react', 'key', 'list', 'reconciliation'],
      a: '<p>هنگام رندر یک آرایه، React هر آیتم را با <code>key</code> می‌شناسد تا در رندر بعد بفهمد کدام آیتم حفظ، حذف یا اضافه شده است (reconciliation). key باید در بین خواهر/برادرها <strong>یکتا، پایدار و قابل پیش‌بینی</strong> باشد (مثلاً <code>item.id</code>).</p><ul><li>با index: اگر آیتمی از ابتدای لیست حذف یا درج شود، ایندکس‌ها جابه‌جا می‌شوند و React state کامپوننت‌ها (مثل مقدار input یا باز بودن) را به آیتم اشتباه می‌دهد؛ رندر اضافی هم می‌شود.</li><li>علاوه بر این، انیمیشن و ترنزیشن و ترتیب DOM درست کار نمی‌کنند.</li><li>key را به شاخص‌های دیگر مثل تصادفی (Math.random) نده؛ چون هر رندر کل لیست را از نو می‌سازد.</li><li>key فقط برای React است و در DOM ظاهر نمی‌شود؛ key تکراری هشدار می‌دهد و رندر اشتباه ایجاد می‌کند.</li><li>در بعضی جاها عوض کردن key عمدی است (مثلاً ریست کامل یک فرم): <code>&lt;Form key={userId} /&gt;</code>.</li></ul>'
    },
    {
      id: 'react-111',
      q: 'Higher-Order Component، Render Props و Compound Component را مقایسه کن؛ امروز کدام را ترجیح می‌دهی؟',
      lvl: 'mid',
      tags: ['react', 'patterns', 'hoc', 'compound'],
      a: '<ul><li><strong>HOC:</strong> تابعی که کامپوننت می‌گیرد و کامپوننت جدید برمی‌گرداند (<code>withAuth(Page)</code>)؛ برای تزریق رفتار/داده. معایب: پیچیدگی درخت و prop collision و type سختی در TS.</li><li><strong>Render Props:</strong> کامپوننت تابعی می‌گیرد و به آن داده می‌دهد (<code>&lt;Mouse&gt;{({x,y}) =&gt; ...}&lt;/Mouse&gt;</code>)؛ انعطاف خوب، ولی nesting و کد شلوغ.</li><li><strong>Compound Components:</strong> مجموعه‌ای از کامپوننت‌های مرتبط که با Context با هم کار می‌کنند: <code>&lt;Tabs&gt;&lt;TabList&gt;&lt;Tab /&gt;&lt;/TabList&gt;&lt;Panel /&gt;&lt;/Tabs&gt;</code>؛ API خوانا و انعطاف‌پذیر (الگوی کتابخانه‌هایی مثل Radix).</li><li><strong>هوک کاستوم</strong> امروز جای HOC و Render Props را برای به اشتراک‌گذاری منطق گرفته است؛ برای الگوهای UI Compound یا slot/prop با کامپوننت آلوده‌تر.</li></ul><p>انتخاب عملی: منطق = هوک؛ شکیلی با API اعلانی = Compound Component؛ ترکیب نادر = HOC.</p>'
    },
    {
      id: 'react-112',
      q: 'React Portal چیست و چه کاربردی دارد؟',
      lvl: 'junior',
      tags: ['react', 'portal'],
      a: '<p><code>createPortal(children, domNode)</code> کامپوننت را در بخش دیگری از DOM (مثلاً <code>document.body</code>) رندر می‌کند، در حالی که در درخت React همان‌جا زیر والد منطقی خودش باقی می‌ماند؛ پس props، state و Context و bubbling رویدادها همچنان از طریق React کار می‌کنند.</p><ul><li>کاربرد: مودال، Popover، Tooltip، منوی کشویی و Notification — جاهایی که <code>overflow: hidden</code> یا <code>z-index</code> والد خرابکاری می‌کند.</li><li>در HTML خروجی، Portal بیرون از ریشه‌ی اپ است؛ اطمینان حاصل کن که استایل‌ها و تم در آن در دسترس‌اند (مثلاً روی body یا در wrapper خودت).</li><li>موارد دسترس‌پذیری (فوکوس و aria) همچنان مسئولیت تو است؛ Portal به‌تنهایی مودال دسترس‌پذیر نمی‌سازد.</li></ul>'
    },
    {
      id: 'react-113',
      q: 'Error Boundary چیست، چه خطاهایی را می‌گیرد و چه چیزهایی را نمی‌گیرد؟',
      lvl: 'mid',
      tags: ['react', 'error boundary', 'suspense'],
      a: '<p>Error Boundary کامپوننتی کلاسی است (React هنوز معادل هوکی بومی برایش ندارد) که که خطاهای رندر در زیرشاخه‌اش را می‌گیرد و به‌جای صفحه‌ی سفید، UI جایگزین با دکمه‌ی تلاش دوباره نشان می‌دهد. با <code>static getDerivedStateFromError</code> و <code>componentDidCatch</code> (برای لاگ‌گیری) پیاده می‌شود.</p><ul><li><strong>می‌گیرد:</strong> خطاهای رندر کامپوننت‌های تابعی/کلاسی، خطاهای چرخه‌ی حیات و خطاهایی که هنگام رندر پرتاب می‌شوند.</li><li><strong>نمی‌گیرد:</strong> رویدادها (onClick)، کد async داخل setTimeout/Promise، خطاهای سمت سرور (SSR) و خطاهای خود Error Boundary.</li><li>می‌توانی چند لایه داشته باشی: یکی دور کل اپ و یکی دور هر بخش مستقل تا یک ویجت کل صفحه را نیندازد.</li><li>کتابخانه‌ی <code>react-error-boundary</code> ساخت Boundary را راحت‌تر می‌کند و هوک کمکی‌اش فقط خطا را به نزدیک‌ترین Boundary پرتاب می‌کند؛ خطای async یا رویداد را خودش نمی‌گیرد و باید آن را دستی به Boundary برسانی.</li></ul>'
    },
    {
      id: 'react-114',
      q: 'Suspense، Lazy Loading و Code Splitting در React چطور کار می‌کنند؟',
      lvl: 'mid',
      tags: ['react', 'suspense', 'lazy', 'code splitting'],
      a: '<pre data-lang="jsx"><code>const Reports = React.lazy(() =&gt; import("./Reports"));\n\n&lt;Suspense fallback={&lt;Spinner /&gt;}&gt;\n  &lt;Reports /&gt;\n&lt;/Suspense&gt;</code></pre><ul><li><code>React.lazy</code> کامپوننت را در زمان نیاز بارگذاری می‌کند و باندلر کد آن را در تکه‌ی جدا (chunk) قرار می‌دهد؛ <code>Suspense</code> تا آماده شدن، fallback را نشان می‌دهد.</li><li>در روترها معمولاً هر مسیر lazy می‌شود؛ کامپوننت‌های سنگین (ویرایشگر، نمودار، مودال‌های کم‌کاربرد) هم lazy بارگذاری می‌شوند.</li><li><strong>Suspense</strong> در React 18+ با data fetching (مثل React Query <code>useSuspenseQuery</code> یا RSC) و <code>startTransition</code> هم کار می‌کند: وقتی data آماده نیست، نزدیک‌ترین مرز Suspense نمایش داده می‌شود و UI قبلی با <code>isPending</code> قابل نمایش است.</li><li>با <code>preload</code> یا hover/focus روی لینک می‌توانی بارگذاری زودهنگام را شروع کنی تا تجربه روان‌تر شود.</li><li>مراقب باش lazy بیش‌ازحد باعث waterfall درخواست‌ها و پرش‌های اسکلتون شود.</li></ul>'
    },
    {
      id: 'react-115',
      q: 'useTransition، useDeferredValue و useId در React 18/19 چه می‌کنند؟',
      lvl: 'mid',
      tags: ['react', 'concurrent', 'usetransition', 'react 19'],
      a: '<ul><li><strong>useTransition:</strong> به‌روزرسانی‌ای را به‌عنوان «غیرفوری» علامت می‌زند تا React آن را در پس‌زمینه محاسبه کند و تعامل فوری کاربر (مثل تایپ) قفل نشود؛ <code>const [isPending, startTransition] = useTransition(); startTransition(() =&gt; setFilter(text));</code>.</li><li><strong>useDeferredValue(value):</strong> نسخه‌ی تأخیری یک مقدار را برمی‌گرداند تا لیست سنگین با تأخیر رندر شود و input سریع بماند؛ گزینه‌ی ساده‌تر وقتی نمی‌خواهی منطق به‌روزرسانی را در transition بگذاری.</li><li><strong>useId:</strong> شناسه‌ی یکتا و پایدار برای اتصال label و input و aria؛ در SSR و CSR هم‌خوان است (به‌جای شمارنده‌ی دستی).</li><li><strong>React 19:</strong> <code>use()</code> برای خواندن Promise/Context، <code>useOptimistic</code>، <code>useFormStatus</code>، <code>useActionState</code>، Server Components و Server Actions، بهبود <code>ref</code> به‌عنوان prop، metadocument support.</li><li>این قابلیت‌ها برای روانی تجربه (INP) عالی‌اند، اما جای معماری درست state را نمی‌گیرند.</li></ul>'
    },
    {
      id: 'react-116',
      q: 'StrictMode چه می‌کند و چرا effect من دو بار اجرا می‌شود؟',
      lvl: 'mid',
      tags: ['react', 'strictmode', 'effects'],
      a: '<p>StrictMode یک ابزار توسعه است که کد را در حالت سخت‌گیرانه‌تر اجرا می‌کند تا باگ‌ها را زودتر ببینی: فراخوانی دوباره‌ی کامپوننت‌های تابعی و reducerها برای یافتن عارضه‌ی جانبی در رندر، اجرای دوباره‌ی effectها در mount (mount ← unmount ← mount) برای بررسی درستی cleanup، و هشدار برای APIهای قدیمی.</p><ul><li>در production هیچ‌کدام از این اجراهای دوباره نیست؛ پس اگر منطق app به دو بار اجرا شدن effect حساس است، یعنی cleanup یا معماری‌ات مشکل دارد.</li><li>راه‌حل: cleanup کامل (لغو درخواست، پاک کردن تایمر، حذف listener)، توابع خالص در رندر، و جلوگیری از عارضه در بدنه‌ی کامپوننت.</li><li>State و ref بین دو mount حفظ نمی‌شوند در StrictMode؟ در واقع state کامپوننت حفظ می‌شود ولی effect دوباره اجرا می‌شود؛ در React 19 نکات مشابه است.</li><li>StrictMode را حذف نکن؛ درست کردن مشکلش بهتر از خاموش کردن ابزار است.</li></ul>'
    },
    {
      id: 'react-117',
      q: 'در React 19 چه چیزهای جدیدی اضافه شده است؟',
      lvl: 'senior',
      tags: ['react 19', 'new features', 'server components'],
      a: '<ul><li><strong>Actions:</strong> توابع async برای فرم و تعاملات با مدیریت pending/error/optimistic؛ هوک‌های <code>useActionState</code>، <code>useFormStatus</code>، <code>useOptimistic</code>.</li><li><strong>Server Components و Server Actions:</strong> کامپوننت‌هایی که فقط روی سرور اجرا می‌شوند و JS به مرورگر نمی‌فرستند؛ Server Action تابع async سمت سرور که مستقیماً از کلاینت صدا زده می‌شود (در Next.js App Router و React 19).</li><li><strong><code>use(promise)</code>:</strong> خواندن Promise در رندر همراه Suspense؛ و <code>use(Context)</code> در شرایط.</li><li><strong>ref به‌عنوان prop:</strong> دیگر نیازی به <code>forwardRef</code> در کامپوننت‌های جدید نیست؛ ref cleanup در callback refs.</li><li><strong>Document Metadata:</strong> تگ‌های <code>&lt;title&gt;</code>، <code>&lt;meta&gt;</code> و <code>&lt;link&gt;</code> را می‌توان در کامپوننت نوشت و React به head منتقل می‌کند.</li><li>بهبود مدیریت خطا و hydration، پشتیبانی از stylesheetها، و حذف propTypes/string refs قدیمی.</li><li>در مصاحبه بگو این‌ها را در Next.js 15+/React 19 استفاده کرده‌ای یا یاد گرفته‌ای و تفاوت مدل ذهنی RSC (رندر سرور، سریال‌سازی، مرز client/server) را بدان.</li></ul>'
    }
  ]
});
