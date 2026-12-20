(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'typescript',
  num: '۰۷',
  title: 'تایپ‌اسکریپت',
  desc: 'تایپ‌های استاتیک، interface و Generics، Narrowing، Utility Types و پیکربندی حرفه‌ای؛ زبان استاندارد پروژه‌های جدی.',
  lessons: [
    {
      id: 'ts-basics',
      title: 'چرا TypeScript؟ تایپ‌های پایه و استنتاج',
      mins: '۸',
      lvl: 'junior',
      summary: 'تایپ‌اسکریپت چه مشکلی را حل می‌کند؟ تایپ‌های اولیه، آرایه‌ها، آبجکت‌ها، تابع‌ها و استنتاج (inference) خودکار.',
      tags: ['typescript', 'types', 'inference', 'strict', 'tsc'],
      sections: [
        {
          t: 'تایپ‌اسکریپت چه مشکلی را حل می‌کند؟',
          h: '<p>جاوااسکریپت پویاست؛ متغیری که الان عدد است می‌تواند بعداً رشته شود و خطا فقط در زمان اجرا معلوم می‌شود. TypeScript لایه‌ای روی جاوااسکریپت است که <strong>قبل از اجرا</strong> این خطاها را می‌گیرد:</p>' +
            '<pre data-lang="ts"><code>// JavaScript: تا لحظه‌ی اجرا خبری نمی‌شود\nfunction total(price, qty) {\n  return price * qty;\n}\ntotal("120", 2);  // 240 — عدد است، چون JS بی‌صدا "120" را به عدد تبدیل می‌کند؛ همین تبدیل پنهان منشأ باگ است\n\n// TypeScript: خطا در زمان کامپایل\nfunction total(price: number, qty: number): number {\n  return price * qty;\n}\ntotal("120", 2);  // Error: Argument of type \'string\' is not assignable to parameter of type \'number\'</code></pre>' +
            '<p>TypeScript به JavaScript «کامپایل» می‌شود؛ یعنی نوع‌ها فقط در زمان توسعه وجود دارند و در خروجی نهایی حذف می‌شوند. تجربه‌ی لذت‌بخش‌تر در ویرایشگر (autocomplete دقیق، پرش به تعریف، تغییر نام امن) هم هدیه‌ی آن است.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>اصل کلیدی</b><p>تایپ خوب، «مستنداتی است که هیچ‌وقت از کد عقب نمی‌ماند». برای مهندس‌های تیم‌های متوسط و بزرگ، TypeScript دیگر انتخاب نیست؛ پیش‌فرض است.</p></div></div>'
        },
        {
          t: 'تایپ‌های پایه',
          h: '<pre data-lang="ts"><code>// اولیه‌ها — نوع معمولاً خودش استنتاج می‌شود\nlet title = "محصول";        // string\nlet price = 1200;           // number\nlet active = true;          // boolean\n\n// نوشتن صریح نوع وقتی لازم است\nlet userId: number | string;\n\n// آرایه‌ها\nconst names: string[] = ["علی", "سارا"];\nconst scores: Array&lt;number&gt; = [10, 20];\nconst matrix: number[][] = [[1, 2], [3, 4]];\n\n// آبجکت‌ها\nconst user: { id: number; name: string; isAdmin?: boolean } = {\n  id: 1,\n  name: "سارا",\n};\n\n// tuple — تعداد و ترتیب عناصر مشخص\nconst point: [number, number] = [10, 20];\n\n// تابع\nfunction greet(name: string, greeting = "سلام"): string {\n  return greeting + " " + name;\n}\n\n// special\ntype Status = "pending" | "success" | "error";\nlet s: Status = "pending";\n\nconst nothing: null = null;\nconst undef: undefined = undefined;\n// any: فرار از تایپ — تقریباً هیچ‌وقت استفاده نکن\n// unknown: مثل any ولی امن‌تر؛ باید قبل از استفاده تایپ آن را بررسی کنی\nfunction readInput(value: unknown) {\n  if (typeof value === "string") return value.trim();\n  return "";\n}</code></pre>' +
            '<p><strong>نکته‌ی فیلد اختیاری:</strong> <code>isAdmin?: boolean</code> یعنی می‌تواند <code>boolean</code> یا <code>undefined</code> باشد. با <code>exactOptionalPropertyTypes</code> سخت‌گیری بیشتر هم ممکن است.</p>'
        },
        {
          t: 'استنتاج، Readonly و تمرین',
          h: '<ul>' +
            '<li><strong>Inference:</strong> به‌جای تایپ‌نویسی همه‌جا، بگذار TypeScript نوع را از مقدار اولیه بفهمد. تایپ‌نویسی روی پارامترهای تابع و خروجی‌های عمومی (public) مفید است.</li>' +
            '<li><strong>as const:</strong> مقدار را ثابت و به‌صورت literal نگه می‌دارد: <code>const roles = ["admin", "user"] as const;</code> بعد <code>typeof roles[number]</code> می‌شود اتحاد دقیق.</li>' +
            '<li><strong>readonly:</strong> جلوگیری از تغییر: <code>readonly string[]</code> یا <code>Readonly&lt;User&gt;</code>.</li>' +
            '<li><strong>Type assertion (as):</strong> به کامپایلر می‌گویی «من می‌دانم». تا جای امکان از آن پرهیز کن؛ اگر زیاد لازم شد، معمولاً تایپ‌ها درست مدل نشده‌اند.</li>' +
            '<li><strong>Non-null assertion (!):</strong> می‌گوید این مقدار null/undefined نیست. خطرناک است اگر اشتباه باشد؛ به‌جایش شرط صریح بنویس.</li>' +
            '</ul>' +
            '<pre data-lang="ts"><code>// استنتاج دقیق برای آبجکت ثابت\nconst config = {\n  apiUrl: "/api",\n  timeout: 5000,\n} as const;\n\ntype Role = "admin" | "editor" | "viewer";\nconst canEdit = (role: Role) =&gt; role === "admin" || role === "editor";\ncanEdit("guest"); // Error — کمک بزرگی از تایپ</code></pre>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>برای شروع</b><p>در پروژه‌ی جدید <code>strict: true</code> را در tsconfig روشن کن. سخت‌گیری اولش درد دارد، ولی جلوی باگ‌های زیادی را می‌گیرد و بعد راحت‌تر می‌شوی.</p></div></div>'
        }
      ],
      quiz: {
        q: 'تفاوت any و unknown چیست؟',
        opts: ['هیچ تفاوتی ندارند', 'unknown امن‌تر است؛ قبل از استفاده باید نوعش را بررسی یا narrow کنی', 'any امن‌تر است چون خطا می‌دهد', 'unknown فقط برای توابع async است'],
        a: 1,
        why: 'any همه‌ی بررسی‌های تایپ را خاموش می‌کند ولی unknown می‌گوید «نمی‌دانم چیست» و تو را مجبور می‌کند قبل از استفاده با typeof یا instanceof یا type guard نوع را narrow کنی.'
      }
    },
    {
      id: 'ts-interfaces-generics',
      title: 'interface، type و Generics',
      mins: '۹',
      lvl: 'mid',
      summary: 'مدل‌سازی داده‌ها با interface و type، تفاوت‌ها، Generics در تابع و کلاس و قیدهای (constraints) مفید.',
      tags: ['typescript', 'interface', 'type', 'generics', 'constraints'],
      sections: [
        {
          t: 'interface و type',
          h: '<p>برای مدل‌سازی شکل داده‌ها دو ابزار اصلی داریم:</p>' +
            '<pre data-lang="ts"><code>interface User {\n  id: number;\n  name: string;\n  email?: string;             // اختیاری\n  readonly createdAt: Date;   // قابل تغییر نیست\n}\n\ntype Point = { x: number; y: number };\n\n// هر دو کار می‌کنند، ولی تفاوت‌هایی دارند:\ntype ID = string | number;                     // type می‌تواند اتحاد باشد\ninterface Admin extends User { role: "admin" } // interface بهتر ارث‌بری می‌کند و merge می‌شود</code></pre>' +
            '<div class="table-wrap"><table><thead><tr><th>ویژگی</th><th>interface</th><th>type</th></tr></thead><tbody>' +
            '<tr><td>مدل‌سازی شیء</td><td>بله</td><td>بله</td></tr>' +
            '<tr><td>اتحاد، tuple، تایپ شرطی</td><td>خیر</td><td>بله</td></tr>' +
            '<tr><td>Declaration merging</td><td>بله (چند بار تعریف شود ادغام می‌شود)</td><td>خیر</td></tr>' +
            '<tr><td>ارث‌بری</td><td>extends</td><td>با &amp; (intersection)</td></tr>' +
            '<tr><td>پیام خطای خواناتر</td><td>معمولاً بهتر</td><td>خوب</td></tr>' +
            '</tbody></table></div>' +
            '<p><strong>قاعده‌ی تیمی رایج:</strong> برای شکل آبجکت‌های عمومی <code>interface</code>، و برای بقیه (اتحادها، تایپ‌های کمکی) <code>type</code>.</p>' +
            '<pre data-lang="ts"><code>// ترکیب تایپ‌ها\ntype WithTimestamps&lt;T&gt; = T &amp; { createdAt: Date; updatedAt: Date };\ntype TimestampedUser = WithTimestamps&lt;User&gt;;\n\n// Pick / Omit برای مشتق‌گیری\ntype UserPreview = Pick&lt;User, "id" | "name"&gt;;\ntype NewUser = Omit&lt;User, "id" | "createdAt"&gt;;</code></pre>'
        },
        {
          t: 'Generics: کد بدون تکرار',
          h: '<p>Generic یعنی تایپ به‌عنوان پارامتر؛ یک بار کد می‌نویسی و برای تایپ‌های مختلف کار می‌کند بدون این‌که از تایپ‌ها چشم بپوشی.</p>' +
            '<pre data-lang="ts"><code>function identity&lt;T&gt;(value: T): T {\n  return value;\n}\nidentity("سلام"); // T = string\nidentity(42);     // T = number\n\n// چند پارامتر\nfunction pair&lt;A, B&gt;(a: A, b: B): [A, B] {\n  return [a, b];\n}\n\n// اینترفیس/تایپ generic\ntype ApiResponse&lt;T&gt; = {\n  data: T;\n  status: number;\n  message?: string;\n};\n\n// هشدار: cast زیر فقط «قول تایپی» است و هیچ اعتبارسنجی runtime ندارد؛\n// اگر پاسخ شکل اشتباه داشته باشد، همان وارد UI می‌شود.\n// نسخه‌ی امن: schema بگیر و خروجی را parse کن (درس Zod).\nasync function getJson&lt;T&gt;(url: string): Promise&lt;T&gt; {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error("HTTP " + res.status);\n  return res.json() as Promise&lt;T&gt;;\n}\n\nconst user = await getJson&lt;User&gt;("/api/me"); // تایپش User است، ولی درستی شکلش تضمین نشده</code></pre>' +
            '<p>مثال واقعی‌تر: یک تابع برای خواندن یک کلید از شیء که نوع خروجی را از خود شیء می‌گیرد:</p>' +
            '<pre data-lang="ts"><code>function getProp&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K] {\n  return obj[key];\n}\n\nconst user: User = { id: 1, name: "سارا", createdAt: new Date() };\ngetProp(user, "name");  // string\ngetProp(user, "id");    // number\ngetProp(user, "nope");  // Error: "nope" is not assignable to keyof User</code></pre>'
        },
        {
          t: 'قیدها و الگوهای پرکاربرد',
          h: '<pre data-lang="ts"><code>// constraint: T باید حتماً id داشته باشد\nfunction findById&lt;T extends { id: number }&gt;(items: T[], id: number): T | undefined {\n  return items.find((item) =&gt; item.id === id);\n}\n\n// default type parameter\ntype ListProps&lt;T = string&gt; = {\n  items: T[];\n  render: (item: T) =&gt; string;\n};\n\n// generic در کلاس (مثلاً یک Repositoy یا Store)\nclass Store&lt;T extends { id: string }&gt; {\n  private items = new Map&lt;string, T&gt;();\n  add(item: T) { this.items.set(item.id, item); }\n  get(id: string) { return this.items.get(id); }\n}\n\n// generic در هوک React\ntype AsyncState&lt;T&gt; =\n  | { status: "loading" }\n  | { status: "success"; data: T }\n  | { status: "error"; error: Error };</code></pre>' +
            '<ul>' +
            '<li><strong>keyof:</strong> اتحاد کلیدهای یک تایپ. پایه‌ی بسیاری از تایپ‌های امن.</li>' +
            '<li><strong>typeof:</strong> تایپ یک مقدار را برمی‌دارد: <code>type Config = typeof config;</code>.</li>' +
            '<li><strong>قیدهای ساده‌تر:</strong> <code>T extends string</code>، <code>T extends object</code>، <code>T extends (...args: any[]) =&gt; any</code>.</li>' +
            '<li><strong>خوانایی:</strong> اگر Genericها پیچیده و غیرقابل خواندن شدند، احتمالاً لازم است تایپ‌های میانی نام‌دار بسازی.</li>' +
            '</ul>' +
            '<div class="callout info"><span class="ci">ℹ️</span><div><b>کجا Generics را در React می‌بینی؟</b><p>هوک‌های کاستوم مثل <code>useFetch&lt;Product[]&gt;(url)</code>، کامپوننت‌های عمومی مثل <code>&lt;List&lt;T&gt; items={...} /&gt;</code> و کامپوننت‌های UI مثل <code>Select&lt;Option&gt;</code>. بدون Generics مجبور می‌شدی هر بار کد را کپی کنی یا به any پناه ببری.</p></div></div>'
        }
      ],
      quiz: {
        q: 'در تابع getProp<T, K extends keyof T>(obj, key) چرا نوع خروجی T[K] است؟',
        opts: ['چون همه‌ی مقادیر یکسان‌اند', 'چون تایپ خروجی دقیقاً همان نوع مقدار obj در کلید key است', 'چون keyof فقط برای آرایه‌ها کار می‌کند', 'چون T همیشه string است'],
        a: 1,
        why: 'T[K] «نوع دسترسی به ایندکس» است؛ اگر obj.user.name رشته باشد، getProp(user, "name") به‌طور خودکار string برمی‌گرداند.'
      }
    },
    {
      id: 'ts-narrowing-utility',
      title: 'Narrowing، Utility Types و تایپ‌های پیشرفته',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'باریک‌کردن تایپ‌های اتحادی، type guardها، Utility Types آماده و تایپ‌های شرطی و mapped.',
      tags: ['typescript', 'narrowing', 'type guards', 'utility types', 'conditional types', 'mapped types'],
      sections: [
        {
          t: 'Narrowing: از نوع کلی به نوع دقیق',
          h: '<p>وقتی تایپی اتحاد است (مثلاً <code>string | number | null</code>)، TypeScript نمی‌گذارد بدون بررسی از متد خاص یکی استفاده کنی. با شرط‌ها نوع را باریک می‌کنی:</p>' +
            '<pre data-lang="ts"><code>function format(value: string | number | null): string {\n  if (value === null) return "-";        // narrowed: null\n  if (typeof value === "number") return value.toFixed(2); // number\n  return value.trim();                   // string\n}\n\n// in برای تشخیص وجود کلید\ntype Admin = { role: "admin"; permissions: string[] };\ntype Guest = { role: "guest" };\nfunction grant(user: Admin | Guest) {\n  if ("permissions" in user) {\n    user.permissions.push("edit"); // Admin\n  }\n}\n\n// discriminated union — الگوی طلایی برای state\n// فقط status را چک کن، کل تایپ باریک می‌شود</code></pre>' +
            '<p><strong>Discriminated Union</strong> مهم‌ترین الگوی روزمره است: یک فیلد مشترک (مثل <code>status</code> یا <code>type</code>) که مقدا‌رهای literal دارد. بعد از بررسی آن، TypeScript خودش می‌فهمد کدام شکل داده میان دست.</p>' +
            '<pre data-lang="ts"><code>type State =\n  | { status: "idle" }\n  | { status: "loading" }\n  | { status: "success"; items: string[] }\n  | { status: "error"; message: string };\n\nfunction render(state: State) {\n  switch (state.status) {\n    case "success": return state.items.join(", "); // items اینجا وجود دارد\n    case "error": return "خطا: " + state.message;\n    default: return "...";\n  }\n}</code></pre>'
        },
        {
          t: 'Type Guardها و assertions',
          h: '<pre data-lang="ts"><code>// type predicate — تابعی که نوع را تضمین می‌کند\nfunction isUser(value: unknown): value is User {\n  return (\n    typeof value === "object" &amp;&amp;\n    value !== null &amp;&amp;\n    "id" in value &amp;&amp;\n    typeof (value as User).id === "number" &amp;&amp;\n    "name" in value &amp;&amp;\n    typeof (value as User).name === "string"\n  );\n}\n\nif (isUser(data)) {\n  data.name; // امن\n}\n\n// assertion function\nfunction assertDefined&lt;T&gt;(value: T): asserts value is NonNullable&lt;T&gt; {\n  if (value == null) throw new Error("مقدار تعریف نشده");\n}\n\n// never — برای بررسی کامل بودن switch\nfunction assertNever(x: never): never {\n  throw new Error("حالت غیرمنتظره: " + x);\n}\n\nfunction handle(state: State) {\n  switch (state.status) {\n    case "idle": return 0;\n    case "loading": return 1;\n    case "success": return 2;\n    case "error": return 3;\n    default: return assertNever(state); // اگر حالتی جا بیفتد، خطای کامپایل\n  }\n}</code></pre>' +
            '<p>در پروژه‌های واقعی، APIها <code>unknown</code> یا <code>any</code> برمی‌گردانند؛ با کتابخانه‌ی <strong>Zod</strong> می‌توانی اعتبارسنجی را با تایپ ترکیب کنی:</p>' +
            '<pre data-lang="ts"><code>import { z } from "zod";\n\nconst UserSchema = z.object({\n  id: z.number(),\n  name: z.string(),\n  email: z.email().optional(),\n});\n\ntype User = z.infer&lt;typeof UserSchema&gt;; // تایپ از اسکیما ساخته می‌شود\nconst user = UserSchema.parse(await res.json()); // هم بررسی، هم تایپ</code></pre>'
        },
        {
          t: 'Utility Types آماده',
          h: '<div class="table-wrap"><table><thead><tr><th>Utility</th><th>کار</th></tr></thead><tbody>' +
            '<tr><td><code>Partial&lt;T&gt;</code> / <code>Required&lt;T&gt;</code></td><td>همه اختیاری / همه اجباری</td></tr>' +
            '<tr><td><code>Pick&lt;T, K&gt;</code> / <code>Omit&lt;T, K&gt;</code></td><td>انتخاب یا حذف کلیدها</td></tr>' +
            '<tr><td><code>Record&lt;K, V&gt;</code></td><td>شیء با کلیدهای K و مقدارهای V</td></tr>' +
            '<tr><td><code>Readonly&lt;T&gt;</code></td><td>غیرقابل تغییر</td></tr>' +
            '<tr><td><code>ReturnType&lt;F&gt;</code> / <code>Parameters&lt;F&gt;</code></td><td>نوع خروجی یا پارامترهای تابع</td></tr>' +
            '<tr><td><code>NonNullable&lt;T&gt;</code></td><td>حذف null و undefined</td></tr>\n' +
            '<tr><td><code>Exclude&lt;T, U&gt;</code> / <code>Extract&lt;T, U&gt;</code></td><td>حذف/انتخاب از اتحاد</td></tr>' +
            '<tr><td><code>Awaited&lt;T&gt;</code></td><td>تایپ نهایی Promise (مثلاً ReturnType تابع async)</td></tr>' +
            '</tbody></table></div>' +
            '<pre data-lang="ts"><code>function updateUser(id: number, changes: Partial&lt;User&gt;) { ... }\n\ntype FormState = { name: string; email: string; age: number };\ntype Errors = Partial&lt;Record&lt;keyof FormState, string&gt;&gt;;\n\nconst [timerPresets, setTimer] = useState&lt;Record&lt;"short" | "long", number&gt;&gt;({ short: 5, long: 25 });\n\ntype ApiHandler = (req: Request) =&gt; Promise&lt;Response&gt;;\ntype HandlerResult = Awaited&lt;ReturnType&lt;ApiHandler&gt;&gt;; // Response</code></pre>' +
            '<h3>Mapped و Conditional Types</h3>' +
            '<pre data-lang="ts"><code>// mapped: تبدیل همه‌ی کلیدها\n// type Flags&lt;T&gt; = { [K in keyof T]?: boolean };\n\ntype Nullable&lt;T&gt; = { [K in keyof T]: T[K] | null };\ntype Getters&lt;T&gt; = { [K in keyof T as "get" + Capitalize&lt;string &amp; K&gt;]: () =&gt; T[K] };\n\n// conditional\ntype Unwrap&lt;T&gt; = T extends Promise&lt;infer U&gt; ? U : T;\ntype A = Unwrap&lt;Promise&lt;number&gt;&gt;; // number\ntype B = Unwrap&lt;string&gt;;          // string\n\n// infer در extract\n// type ElementType&lt;T&gt; = T extends (infer U)[] ? U : never;</code></pre>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>تا کجا برویم؟</b><p>Utility Types و mapped basics را هر مهندس فرانت‌اند باید بلد باشد. تایپ‌های شرطی پیچیده را وقتی بنویس که کتابخانه یا helper عمومی می‌سازی؛ در کد اپلیکیشن، تایپ‌های ساده و نام‌دار خواناترند.</p></div></div>'
        }
      ],
      demo: 'ts-unknown',
      demoNote: 'any و unknown را مقایسه کن و ببین بررسی typeof چطور جلوی کرش را می‌گیرد.',
      quiz: {
        q: 'برای محدود کردن تغییرات یک کاربر به بعضی فیلدها (userUpdate) کدام نوع مناسب است؟',
        opts: ['User', 'Partial<User>', 'Required<User>', 'readonly User[]'],
        a: 1,
        why: 'Partial همه‌ی فیلدها را اختیاری می‌کند؛ برای به‌روزرسانی جزئی فقط کلیدهایی را که می‌خواهی پاس می‌دهی.'
      }
    },
    {
      id: 'ts-config-patterns',
      title: 'پیکربندی TypeScript و الگوهای حرفه‌ای',
      mins: '۸',
      lvl: 'mid',
      summary: 'tsconfig درست، فایل‌های d.ts، تایپ رویدادها و props در React، و اشتباهات رایج تیم‌ها.',
      tags: ['typescript', 'tsconfig', 'd.ts', 'react types', 'patterns'],
      sections: [
        {
          t: 'tsconfig: تنظیمات مهم',
          h: '<pre data-lang="json"><code>{\n  "compilerOptions": {\n    "target": "ES2022",\n    "lib": ["ES2022", "DOM", "DOM.Iterable"],\n    "module": "ESNext",\n    "moduleResolution": "bundler",\n    "strict": true,\n    "noUncheckedIndexedAccess": true,\n    "noImplicitOverride": true,\n    "jsx": "react-jsx",\n    "paths": { "@/*": ["./src/*"] },\n    "skipLibCheck": true,\n    "noEmit": true\n  },\n  "include": ["src"]\n}</code></pre>' +
            '<ul>' +
            '<li><strong>strict: true</strong> مجموعه‌ای از قوانین سخت‌گیرانه (strictNullChecks، noImplicitAny، …) را فعال می‌کند؛ همان پایه‌ی ارزش واقعی TS.</li>' +
            '<li><strong>noUncheckedIndexedAccess:</strong> <code>arr[0]</code> را <code>T | undefined</code> می‌کند؛ باعث کد مطمئن‌تر می‌شود.</li>' +
            '<li><strong>noEmit:</strong> وقتی Vite یا Next کامپایل را انجام می‌دهد، tsc فقط برای بررسی نوع استفاده می‌شود.</li>' +
            '<li><strong>paths:</strong> alias مسیرها را تعریف کن تا importها تمیز باشند.</li>' +
            '</ul>' +
            '<p>در CI یا اسکریپت‌ها همیشه <code>tsc --noEmit</code> را اجرا کن تا خطای تایپ وارد main نشود.</p>'
        },
        {
          t: 'تایپ در React، رویدادها و APIها',
          h: '<pre data-lang="tsx"><code>// props کامپوننت\ntype ButtonProps = React.ComponentPropsWithoutRef&lt;"button"&gt; &amp; {\n  variant?: "primary" | "ghost";\n};\n\nexport function Button({ variant = "primary", ...rest }: ButtonProps) {\n  return &lt;button className={"btn " + variant} {...rest} /&gt;;\n}\n\n// رویدادها\nfunction onChange(e: React.ChangeEvent&lt;HTMLInputElement&gt;) { ... }\nfunction onSubmit(e: React.FormEvent&lt;HTMLFormElement&gt;) { ... }\n\n// هوک کاستوم generic\ntype AsyncState&lt;T&gt; =\n  | { status: "loading" }\n  | { status: "success"; data: T }\n  | { status: "error"; error: Error };\n\nfunction useFetch&lt;T&gt;(url: string): AsyncState&lt;T&gt; {\n  const [state, setState] = useState&lt;AsyncState&lt;T&gt;&gt;({ status: "loading" });\n  useEffect(() =&gt; {\n    const ctrl = new AbortController();\n    fetch(url, { signal: ctrl.signal })\n      .then((r) =&gt; {\n        if (!r.ok) throw new Error("HTTP " + r.status);\n        return r.json() as Promise&lt;T&gt;; // cast بدون اعتبارسنجی runtime؛ برای داده‌ی حساس schema بگیر\n      })\n      .then((data) =&gt; setState({ status: "success", data }))\n      .catch((error) =&gt; {\n        if (error.name !== "AbortError") setState({ status: "error", error });\n      });\n    return () =&gt; ctrl.abort();\n  }, [url]);\n  return state;\n}</code></pre>' +
            '<ul>' +
            '<li>به‌جای <code>React.FC</code>، props را صریح تایپ کن؛ ساده‌تر و انعطاف‌پذیرتر است.</li>' +
            '<li><code>ComponentProps&lt;"button"&gt;</code> همه‌ی ویژگی‌های بومی دکمه (onClick، disabled، type و...) را به کامپوننت تو می‌دهد.</li>' +
            '<li>برای <code>useState</code> اگر مقدار اولیه null است، تایپ را صریح بده: <code>useState&lt;User | null&gt;(null)</code>.</li>' +
            '<li>در <code>useRef</code> برای المان DOM از <code>useRef&lt;HTMLInputElement&gt;(null)</code> استفاده کن.</li>' +
            '</ul>'
        },
        {
          t: 'فایل‌های d.ts و الگوهای تیمی',
          h: '<p>اگر کتابخانه‌ای تایپ ندارد یا می‌خواهی برای متغیرهای محیطی تایپ تعریف کنی، فایل declaration بنویس:</p>' +
            '<pre data-lang="ts"><code>// src/types/env.d.ts\ndeclare module "some-untyped-lib" {\n  export function doSomething(input: string): number;\n}\n\n// تایپ متغیرهای Vite\n/// &lt;reference types="vite/client" /&gt;\ninterface ImportMetaEnv {\n  readonly VITE_API_URL: string;\n}\n\n// ماژول asset\ndeclare module "*.svg" {\n  const src: string;\n  export default src;\n}</code></pre>' +
            '<h3>الگوهای سالم در تیم</h3>' +
            '<ul>' +
            '<li><strong>any ممنوع:</strong> قانون ESLint <code>@typescript-eslint/no-explicit-any</code> را روشن کن؛ در موارد ناشناخته از <code>unknown</code> و narrowing استفاده کن.</li>' +
            '<li><strong>تایپ‌های مشترک را در یک جا نگه دار:</strong> <code>src/types/</code> یا کنار فیچر؛ از تعریف دوباره‌ی یک تایپ در چند فایل پرهیز کن.</li>' +
            '<li><strong>مرز API را اعتبارسنجی کن:</strong> با Zod یا مشابه، خروجی سرور را قبل از استفاده بررسی کن؛ <code>as User</code> روی JSON ناشناخته امنیت نمی‌آورد.</li>' +
            '<li><strong>از تایپ‌های domain استفاده کن:</strong> <code>ProductId</code> یا <code>UserId</code>های برنددار (branded type) از قاطی شدن شناسه‌ها جلوگیری می‌کنند.</li>' +
            '<li><strong>خطاهای تایپ را سرکوب نکن:</strong> <code>@ts-ignore</code> را با <code>@ts-expect-error</code> جایگزین کن تا اگر روزی خطا رفع شد، خودت باخبر شوی.</li>' +
            '</ul>' +
            '<pre data-lang="ts"><code>// Branded type — جلوگیری از جابه‌جایی شناسه‌ها\ntype Brand&lt;T, Name extends string&gt; = T &amp; { __brand: Name };\ntype UserId = Brand&lt;number, "UserId"&gt;;\ntype OrderId = Brand&lt;number, "OrderId"&gt;;\n\nconst id: UserId = 42 as UserId;\n// const bad: OrderId = id; // Error</code></pre>' +
            '<div class="callout tip"><span class="ci">✅</span><div><b>چک‌لیست پروژه</b><p>strict روشن است؟ <code>tsc --noEmit</code> در CI اجرا می‌شود؟ any در بازبینی کد علامت می‌خورد؟ خروجی API با اسکیما بررسی می‌شود؟ اگر بله، تایپ‌ها واقعاً دارند برای تیم ارزش می‌سازند.</p></div></div>'
        }
      ],
      quiz: {
        q: 'برای خروجی JSON دریافتی از API کدام رویکرد حرفه‌ای‌تر است؟',
        opts: ['نوشتن as User و ادامه کار', 'اعتبارسنجی با اسکیما (مثل Zod) و گرفتن تایپ از همان اسکیما', 'خاموش کردن strict در tsconfig', 'استفاده از any در کل پروژه'],
        a: 1,
        why: 'as فقط به کامپایلر اطمینان می‌دهد و داده را بررسی نمی‌کند؛ اسکیما هم در زمان اجرا داده را می‌سنجد و هم تایپ درست را تولید می‌کند.'
      }
    },
{
      id: 'ts-validation-dts',
      title: 'اعتبارسنجی با Zod، فایل‌های .d.ts و تایپ کتابخانه‌ها',
      mins: '۹',
      lvl: 'mid',
      summary: 'تایپ‌ها در زمان اجرا ناپدید می‌شوند؛ چطور با Zod داده‌ی بیرونی را امن کنیم، برای کتابخانه‌های بدون تایپ تعریف بنویسیم و مرز تایپ و runtime را بشناسیم.',
      tags: ['zod', 'validation', 'declaration', 'd.ts', 'types', 'runtime', 'type guard'],
      sections: [
        {
          t: 'تایپ‌ها فقط در زمان کامپایل هستند',
          h: '<p>وقتی از API داده می‌گیری، <code>res.json()</code> مقدار <code>any</code> برمی‌گرداند. اگر بنویسی <code>const user: User = await res.json()</code>، تو به کامپایلر «قول» داده‌ای اما هیچ چیزی در زمان اجرا بررسی نمی‌شود. اگر API شکل داده را عوض کند، خطا در بخش تازه‌ای از کد منفجر می‌شود.</p>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>قانون مرزی</b><p>داده‌ی بیرونی (پاسخ API، ورودی فرم، localStorage، پارامتر URL، پیام WebSocket) همیشه از نظر تایپ «نامعتبر» است تا زمانی که در زمان اجرا اعتبارسنجی شود.</p></div></div>'
        },
        {
          t: 'Zod: یک طرح، دو خروجی',
          h: '<p>با Zod شکل داده را یک بار تعریف می‌کنی و هم تایپ TypeScript را می‌گیری و هم در زمان اجرا آن را بررسی می‌کنی.</p>' +
            '<pre data-lang="ts"><code>import { z } from "zod";\n\nconst UserSchema = z.object({\n  id: z.number().int(),\n  name: z.string().min(1),\n  email: z.email(),\n  role: z.enum(["customer", "admin"]).default("customer")\n});\n\ntype User = z.infer&lt;typeof UserSchema&gt;; // همان شکل تایپ\n\nasync function getUser(id: number): Promise&lt;User&gt; {\n  const res = await fetch(`/api/users/${id}`);\n  const data = await res.json();\n  return UserSchema.parse(data); // خطا اگر شکل درست نباشد\n}\n\n// بدون پرتاب خطا: نتیجه‌ی امن\nconst result = UserSchema.safeParse(input);\nif (!result.success) console.log(result.error.issues);</code></pre>' +
            '<ul>' +
            '<li><strong>برای فرم‌ها:</strong> <code>zodResolver</code> با react-hook-form یک طرح برای تایپ فرم ∩ اعتبارسنجی ∩ پیام خطا می‌دهد.</li>' +
            '<li><strong>برای متغیرهای محیطی:</strong> <code>const env = z.object({ VITE_API_URL: z.url(), DEBUG: z.stringbool() }).parse(import.meta.env)</code> (مراقب باش: <code>z.coerce.boolean()</code> روی رشته‌ی <code>"false"</code> مقدار true می‌دهد، برای env از <code>z.stringbool()</code> استفاده کن)؛ خطای پیکربندی را در استارتاپ می‌فهمی، نه در دست کاربر.</li>' +
            '<li><strong>تحول داده:</strong> <code>.transform()</code> و <code>.default()</code> داده را هنگام اعتبارسنجی نرمال می‌کنند (مثلاً رشته‌ی تاریخ به Date).</li>' +
            '<li><strong>جایگزین‌ها:</strong> Valibot و ArkType سبک‌ترند؛ اگر فقط چند بررسی ساده داری، Type Guard دستی هم کافی است.</li>' +
            '</ul>'
        },
        {
          t: 'فایل‌های .d.ts و تعامل با کتابخانه‌های بدون تایپ',
          h: '<p>بسیاری از کتابخانه‌های قدیمی یا اسکریپت‌های عمومی تایپ ندارند. دو راه داری: نوشتن تعریف، یا استفاده از بسته‌ی <code>@types/name</code> از DefinitelyTyped.</p>' +
            '<pre data-lang="ts"><code>// src/types/legacy-chart.d.ts\ndeclare module "legacy-chart" {\n  export interface ChartOptions {\n    type: "line" | "bar";\n    data: number[];\n    animate?: boolean;\n  }\n  export function createChart(el: HTMLElement, options: ChartOptions): { destroy(): void };\n}\n\n// متغیرهای محیطی Vite\ndeclare interface ImportMetaEnv {\n  readonly VITE_API_URL: string;\n}</code></pre>' +
            '<ul>' +
            '<li><strong>declare module:</strong> فقط قرارداد کتابخانه را می‌نویسد؛ اگر کتابخانه عوض شود مسئولیت به‌روز نگه‌داشتن تعریف با توست.</li>' +
            '<li><strong>declare global:</strong> برای افزودن قابلیت به <code>window</code> یا تایپ‌های سراسری (مثلاً APIهای تحلیلی که با اسکریپت خارجی اضافه می‌شوند).</li>' +
            '<li><strong>Generics برای تعریف کتابخانه:</strong> اگر خودت کتابخانه می‌نویسی، <code>tsconfig</code> را با <code>declaration: true</code> تنظیم کن تا فایل‌های تایپ خودکار تولید شوند.</li>' +
            '<li><strong>type vs interface:</strong> interface برای قرارداد قابل توسعه (declaration merging)، type برای اجتماع‌ها و تایپ‌های ترکیبی؛ برای props و آبجکت‌های عمومی هر کدام را که در تیم توافق است انتخاب کن.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین عملی</b><p>یک تابع <code>apiFetch</code> بنویس که URL و یک طرح Zod بگیرد و خروجی تایپ‌شده برگرداند. سپس یک پاسخ خراب را شبیه‌سازی کن و ببین خطای اعتبارسنجی در همان مرز دیده می‌شود، نه در کامپوننت‌های بعدی.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام جمله درست است؟',
        opts: ['نوشتن const user: User = data شکل داده را در زمان اجرا بررسی می‌کند', 'Zod هم تایپ را استنتاج می‌کند و هم داده را در زمان اجرا اعتبارسنجی می‌کند', 'فایل .d.ts کد جاوااسکریپت کتابخانه را تغییر می‌دهد', 'TypeScript نمی‌تواند برای کتابخانه‌ی بدون تایپ تعریف بنویسد'],
        a: 1,
        why: 'با z.infer تایپ را از طرح می‌گیری و parse یا safeParse در زمان اجرا داده‌ی ورودی را بررسی می‌کند؛ تایپ‌ها به‌تنهایی در زمان اجرا وجود ندارند.'
      }
    }
  ]
});
