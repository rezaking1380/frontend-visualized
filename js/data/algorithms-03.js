/* الگوریتم‌های مصاحبه — دسته ۰۵: پشته، صف و لینک‌دلیست، دسته ۰۶: درخت‌ها، BST و تری */
(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'stack-queue',
  icon: '🧱',
  title: 'پشته، صف و لینک‌دلیست',
  desc: 'پشته (LIFO) و صف (FIFO) و لیست پیوندی: از بررسی پرانتزها و پشته‌ی یکنواخت تا صف دوطرفه، معکوس کردن لیست و الگوریتم لاک‌پشت و خرگوش. این‌ها در مصاحبه‌های فرانت‌اند خیلی پرتکرارند.',
  items: [
    {
      slug: 'valid-parentheses',
      title: 'Valid Parentheses — پرانتزهای معتبر',
      en: 'Valid Parentheses',
      lvl: 'junior',
      tags: ['stack', 'string'],
      time: 'O(n)',
      space: 'O(n)',
      short: 'بررسی کن رشته‌ای از پرانتزها و آکولادها و کروشه‌ها درست بسته شده‌اند یا نه.',
      problem: '<p>رشته‌ای <code>s</code> شامل فقط کاراکترهای <code>( ) [ ] { }</code> داری. اگر پرانتزها به‌درستی باز و بسته شده باشند <code>true</code> برگردان. هر پرانتز بسته باید از نوع پرانتز بازِ آخر بسته شود.</p><p>مثال: <code>"()[]{}"</code> ← <code>true</code>، <code>"(]"</code> ← <code>false</code>، <code>"([)]"</code> ← <code>false</code>، <code>"(("</code> ← <code>false</code>.</p>',
      idea: '<p>پرانتزها ساختار تودرتوی LIFO دارند: آخرین پرانتز بازی که باز شده باید اول بسته شود؛ این دقیقاً رفتار <strong>پشته</strong> است. با هر پرانتز باز، آن را در پشته <code>push</code> می‌کنیم. با هر پرانتز بسته، باید بالای پشته همان نوع باز باشد؛ اگر بود <code>pop</code> می‌کنیم وگرنه <code>false</code>. در پایان هم پشته باید خالی باشد؛ وگرنه پرانتز بازی باقی مانده که بسته نشده است. اگر پرانتز بسته‌ای بیاید و پشته خالی باشد، آن هم <code>false</code> است.</p>',
      steps: [
        'یک آرایه‌ی خالی به عنوان پشته بساز و یک <code>Map</code> از پرانتز بسته به باز متناظرش.',
        'برای هر کاراکتر رشته: اگر پرانتز باز بود آن را <code>push</code> کن.',
        'اگر پرانتز بسته بود: بالای پشته را <code>pop</code> کن و با بازِ متناظر مقایسه کن؛ اگر مساوی نبود <code>false</code> برگردان.',
        'در پایان <code>stack.length === 0</code> را برگردان.'
      ],
      pseudo: `function isValid(s):
    stack = []
    matches = { ")": "(", "]": "[", "}": "{" }
    for ch in s:
        if ch is one of "(", "[", "{":
            stack.push(ch)
        else:
            if stack is empty: return false
            top = stack.pop()
            if top != matches[ch]: return false
    return length(stack) == 0`,
      js: `function isValid(s) {
  const stack = [];
  const matches = { ')': '(', ']': '[', '}': '{' };

  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else {
      if (stack.length === 0) return false;
      if (stack.pop() !== matches[ch]) return false;
    }
  }
  return stack.length === 0;
}

isValid('()[]{}');   // true
isValid('([{}])');   // true
isValid('(]');       // false
isValid('([)]');     // false
isValid('((');       // false
isValid('');         // true`,
      complexity: '<p>هر کاراکتر یک بار پردازش می‌شود و هر <code>push/pop</code> روی آرایه <code>O(1)</code> است: زمان <code>O(n)</code> و حافظه <code>O(n)</code> در بدترین حالت (رشته‌ای از پرانتزهای باز).</p>',
      trace: '<p><code>"([{}])"</code>: <code>(</code> push ← <code>[(]</code>؛ <code>[</code> ← <code>[(, []</code>؛ <code>{</code> ← <code>[(, [, {]</code>؛ <code>}</code> با <code>{</code> جور است ← pop؛ <code>]</code> با <code>[</code> جور است ← pop؛ <code>)</code> با <code>(</code> جور است ← pop؛ پشته خالی ← <code>true</code>.</p><p><code>"([)]"</code>: بعد از <code>([</code>، با <code>)</code> باید <code>[</code> بسته شود ولی <code>(</code> بالای پشته است ← <code>false</code>.</p>',
      pitfalls: [
        'بررسی نکردن خالی بودن پشته قبل از <code>pop</code>؛ در جاوااسکریپت <code>pop</code> روی آرایه‌ی خالی <code>undefined</code> می‌دهد و مقایسه‌اش شاید تصادفی <code>false</code> شود، ولی صریح بررسی کن.',
        'فراموش کردن شرط خالی بودن پشته در پایان: <code>"(("</code> اگر <code>return true</code> بگذاری جواب غلط می‌دهد.',
        'استفاده از شمارنده‌ی ساده برای همه‌ی انواع پرانتز؛ فقط برای یک نوع پرانتز کافی است ولی با چند نوع باید پشته نگه داری.',
        'مقایسه‌ی نادرست (باز را با باز مقایسه کردن) یا جا انداختن یک نوع؛ از یک <code>Map</code> استفاده کن.',
        'اگر رشته کاراکترهای دیگری هم دارد، صورت مسئله را بخوان: معمولاً فقط پرانتزها هستند.'
      ],
      variants: [
        '<strong>Minimum Remove to Make Valid Parentheses:</strong> با پشته‌ی اندیس‌ها پرانتزهای بی‌جفت را علامت بزن و حذف کن؛ <code>O(n)</code>.',
        '<strong>Longest Valid Parentheses:</strong> با پشته‌ی اندیس‌ها یا DP؛ طول بلندترین زیررشته‌ی معتبر را حساب کن؛ <code>O(n)</code>.',
        '<strong>Generate Parentheses:</strong> با بازگشت به عقب همه‌ی رشته‌های معتبر با n جفت را بساز؛ ببین الگوریتم Backtracking.',
        '<strong>Evaluate Reverse Polish Notation:</strong> پشته‌ی اعداد؛ عملگر دو عدد آخر را برمی‌دارد و نتیجه را push می‌کند.',
        '<strong>Remove Invalid Parentheses / Check if Word Is Valid:</strong> یا با شمارش باز/بسته و پشته.'
      ]
    },
    {
      slug: 'min-stack',
      title: 'Min Stack — پشته‌ای که کمینه را در O(1) می‌دهد',
      en: 'Min Stack',
      lvl: 'junior',
      tags: ['stack', 'design'],
      time: 'O(1) per op',
      space: 'O(n)',
      short: 'پشته‌ای طراحی کن که push، pop، top و getMin همه در زمان ثابت کار کنند.',
      problem: '<p>کلاس <code>MinStack</code> را طوری پیاده کن که این عملیات را در <code>O(1)</code> انجام دهد:</p><ul><li><code>push(val)</code>: عضو را به پشته اضافه کن.</li><li><code>pop()</code>: عضو بالای پشته را حذف کن.</li><li><code>top()</code>: عضوی بالای پشته را برگردان.</li><li><code>getMin()</code>: کوچک‌ترین عضو فعلی پشته را برگردان.</li></ul><p>مثال: <code>push(-2)</code>، <code>push(0)</code>، <code>push(-3)</code>، <code>getMin() → -3</code>، <code>pop()</code>، <code>top() → 0</code>، <code>getMin() → -2</code>.</p>',
      idea: '<p>اگر هر بار برای پیدا کردن کمینه کل پشته را بگردی، <code>getMin</code> می‌شود <code>O(n)</code>. ترفند ساده: یک پشته‌ی کمکی <code>mins</code> کنار پشته‌ی اصلی نگه دار که در هر لحظه کمینه‌ی همان ارتفاع را دارد. وقتی <code>push</code> می‌کنی، کمینه‌ی جدید = <code>min(val, mins.top)</code> را در <code>mins</code> می‌گذاری. وقتی <code>pop</code> می‌کنی، از هر دو پشته یکی کم می‌کنی تا کمینه‌ی قبلی خودش برگردد. پس <code>getMin</code> فقط دیدن بالای <code>mins</code> است. نسخه‌ی دیگر این است که هر عضو را به صورت زوج <code>[val, currentMin]</code> در یک پشته نگه داری. هر دو <code>O(1)</code> برای هر عملیات و <code>O(n)</code> حافظه‌اند.</p>',
      steps: [
        'دو آرایه‌ی <code>data</code> و <code>mins</code> بساز.',
        '<code>push(val)</code>: <code>data.push(val)</code>؛ اگر <code>mins</code> خالی بود یا <code>val &lt;= mins[mins.length - 1]</code> بود، <code>val</code> را push کن؛ وگرنه مقدار بالای <code>mins</code> را دوباره push کن.',
        '<code>pop()</code>: از هر دو آرایه <code>pop</code> کن.',
        '<code>top()</code>: <code>data[data.length - 1]</code> را برگردان؛ <code>getMin()</code>: <code>mins[mins.length - 1]</code> را برگردان.'
      ],
      pseudo: `class MinStack:
    data = []
    mins = []

    push(val):
        data.append(val)
        if mins is empty or val <= mins.top:
            mins.append(val)
        else:
            mins.append(mins.top)

    pop():
        data.pop()
        mins.pop()

    top():
        return data.top

    getMin():
        return mins.top`,
      js: `class MinStack {
  constructor() {
    this.data = [];
    this.mins = [];
  }

  push(val) {
    this.data.push(val);
    const currentMin = this.mins.length === 0
      ? val
      : Math.min(val, this.mins[this.mins.length - 1]);
    this.mins.push(currentMin);
  }

  pop() {
    this.data.pop();
    this.mins.pop();
  }

  top() {
    return this.data[this.data.length - 1];
  }

  getMin() {
    return this.mins[this.mins.length - 1];
  }
}

const s = new MinStack();
s.push(-2);
s.push(0);
s.push(-3);
s.getMin();   // -3
s.pop();
s.top();      // 0
s.getMin();   // -2`,
      complexity: '<p>هر چهار عملیات فقط چند دسترسی/درج/حذف در انتهای آرایه انجام می‌دهند (<code>O(1)</code>) و حافظه <code>O(n)</code> است (دو آرایه به اندازه‌ی تعداد اعضا). اگر حافظه‌ی کمتر خواستی، می‌توانی به جای پشته‌ی کمکی هر عضو را زوج <code>[value, minSoFar]</code> ذخیره کنی.</p>',
      trace: '<p><code>push(-2)</code> ← <code>data=[-2]</code>، <code>mins=[-2]</code>.<br><code>push(0)</code> ← <code>data=[-2,0]</code>، <code>mins=[-2,-2]</code>.<br><code>push(-3)</code> ← <code>data=[-2,0,-3]</code>، <code>mins=[-2,-2,-3]</code>؛ <code>getMin() = -3</code>.<br><code>pop()</code> ← <code>data=[-2,0]</code>، <code>mins=[-2,-2]</code>؛ <code>top()=0</code>، <code>getMin()=-2</code>.</p>',
      pitfalls: [
        'شرط <code>&lt;</code> در برابر <code>&lt;=</code> به طراحی بستگی دارد: در طراحی این صفحه که در هر push کمینه‌ی فعلی هم push می‌شود، این شرط اصلاً وجود ندارد و تکرار کمینه مشکلی نمی‌سازد. فقط در طراحی جایگزینِ «فقط وقتی کمینه‌ی جدید آمد push کن» باید <code>&lt;=</code> باشد، وگرنه بعد از pop یکی از دو کمینه‌ی مساوی، کمینه گم می‌شود.',
        'فراموش کردن همگام‌سازی دو پشته در <code>pop</code>.',
        'فراخوانی <code>pop/top/getMin</code> روی پشته‌ی خالی؛ در مصاحبه قرارداد را بپرس.',
        'استفاده از متغیر <code>min</code> واحد: بعد از pop عضو کمینه، باید بدانی کمینه‌ی قبلی چه بود؛ پشته‌ی کمینه همین را حل می‌کند.',
        'تغییر نام متدها از صورت مسئله؛ دقیقاً همان امضایی را که خواسته‌اند پیاده کن.'
      ],
      variants: [
        '<strong>Max Stack:</strong> نسخه‌ی ساده با پشته‌ی بیشینه؛ نسخه‌ی سخت‌تر با <code>popMax</code> نیاز به ساختار مرتب یا دو پشته دارد.',
        '<strong>Queue with Two Stacks:</strong> صف با دو پشته؛ هر عضو یک بار بین پشته‌ها جابه‌جا می‌شود و amortized <code>O(1)</code>.',
        '<strong>Min Stack با یک پشته:</strong> ذخیره‌ی زوج <code>[value, minSoFar]</code>.',
        '<strong>Stack of Plates / Set of Stacks:</strong> طراحی پشته‌های چندتایی با ظرفیت محدود؛ سؤال طراحی داده‌ی بعدی.'
      ]
    },
    {
      slug: 'daily-temperatures',
      title: 'Daily Temperatures — روزهای گرم‌تر بعدی',
      en: 'Daily Temperatures',
      lvl: 'mid',
      tags: ['monotonic stack', 'array'],
      time: 'O(n)',
      space: 'O(n)',
      short: 'برای هر روز، تعداد روزهایی که باید صبر کنی تا روزی با دمای بیشتر برسد را حساب کن؛ اگر نرسید صفر.',
      problem: '<p>آرایه‌ی <code>temperatures</code> دمای روزهای متوالی را دارد. برای هر روز <code>i</code> برگردان چند روز باید صبر کنی تا اولین روز <code>j</code> با <code>temperatures[j] &gt; temperatures[i]</code> برسد. اگر چنین روزی نیست، <code>0</code> بگذار.</p><p>مثال: <code>[73, 74, 75, 71, 69, 72, 76, 73]</code> ← <code>[1, 1, 4, 2, 1, 1, 0, 0]</code>.</p>',
      idea: '<p>راه خام برای هر روز به بعد نگاه می‌کند: <code>O(n²)</code>. با <strong>پشته‌ی یکنواخت (monotonic stack)</strong> یک عبور کافی است: اندیس روزهایی را که هنوز جوابشان را پیدا نکرده‌اند در پشته نگه دار، طوری که دماهایشان از پایین به بالا نزولی باشد. وقتی روز جدید <code>i</code> می‌رسد، تا وقتی پشته خالی نیست و دمای امروز از دمای بالای پشته بیشتر است، آن اندیس را pop کن و جوابش را <code>i - index</code> بگذار. بعد اندیس امروز را push کن. هر اندیس یک بار push و یک بار pop می‌شود، پس <code>O(n)</code>. همین الگو برای «اولین عضو بزرگ‌تر در سمت راست/چپ»، «بزرگ‌ترین مستطیل در هیستوگرام» و «جمع کمینه‌های زیرآرایه‌ها» استفاده می‌شود.</p>',
      steps: [
        'آرایه‌ی جواب <code>result</code> هم‌اندازه‌ی ورودی با مقدار اولیه‌ی صفر بساز و <code>stack = []</code> (اندیس‌ها).',
        'برای <code>i</code> از 0 تا آخر: تا وقتی <code>stack</code> خالی نیست و <code>temperatures[i] &gt; temperatures[stack[stack.length - 1]]</code>:',
        'اندیس <code>prev</code> را از پشته pop کن و <code>result[prev] = i - prev</code> بگذار.',
        '<code>i</code> را به پشته push کن.',
        'در پایان <code>result</code> را برگردان.'
      ],
      pseudo: `function dailyTemperatures(temperatures):
    n = length(temperatures)
    result = array of n zeros
    stack = []                        // indices, temps decreasing bottom -> top
    for i from 0 to n - 1:
        while stack is not empty and temperatures[i] > temperatures[stack.top]:
            prev = stack.pop()
            result[prev] = i - prev
        stack.push(i)
    return result`,
      js: `function dailyTemperatures(temperatures) {
  const result = new Array(temperatures.length).fill(0);
  const stack = [];                            // indices of waiting days

  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length > 0 &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      const prev = stack.pop();
      result[prev] = i - prev;
    }
    stack.push(i);
  }
  return result;
}

dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]);
// [1, 1, 4, 2, 1, 1, 0, 0]
dailyTemperatures([30, 40, 50, 60]);  // [1, 1, 1, 0]
dailyTemperatures([30, 60, 90]);      // [1, 1, 0]`,
      complexity: '<p>هر اندیس حداکثر یک بار <code>push</code> و یک بار <code>pop</code> می‌شود: زمان <code>O(n)</code> و حافظه <code>O(n)</code> (بدترین حالت وقتی دماها نزولی‌اند و همه در پشته می‌مانند). راه دو حلقه‌ای <code>O(n²)</code> است.</p>',
      trace: '<p><code>[73, 74, 75, 71, 69, 72, 76, 73]</code>:</p><ul><li><code>i=0</code> (73) push ← <code>[0]</code>.</li><li><code>i=1</code> <code>74 &gt; 73</code>): pop 0، <code>result[0]=1</code>؛ push 1 ← <code>[1]</code>.</li><li><code>i=2</code> <code>75 &gt; 74</code>): pop 1، <code>result[1]=1</code>؛ push 2 ← <code>[2]</code>.</li><li><code>i=3</code> (71) و <code>i=4</code> (69): کوچک‌ترند، فقط push ← <code>[2,3,4]</code>.</li><li><code>i=5</code> (72): 69 و 71 از 72 کوچک‌ترند ← pop 4 (<code>result[4]=1</code>)، pop 3 (<code>result[3]=2</code>)؛ 75 بزرگ‌تر است، توقف؛ push 5 ← <code>[2,5]</code>.</li><li><code>i=6</code> (76): 72، 75 از 76 کوچک‌ترند ← <code>result[5]=1</code>، <code>result[2]=4</code>؛ push 6 ← <code>[6]</code>.</li><li><code>i=7</code> (73): کوچک‌تر، push ← <code>[6,7]</code>. در پایان 6 و 7 جواب ندارند ← صفر.</li></ul>',
      pitfalls: [
        'فراموش کردن شرط خالی نبودن پشته در حلقه‌ی <code>while</code> ← خطای اندیس.',
        'مقایسه‌ی اشتباه (<code>&gt;=</code> به جای <code>&gt;</code>): «گرم‌تر» یعنی اکیداً بیشتر؛ با <code>&gt;=</code> روزهای با دمای برابر هم حساب می‌شوند که غلط است.',
        'ذخیره‌ی دما به جای اندیس در پشته: بدون اندیس نمی‌توانی فاصله‌ی روزها را حساب کنی (می‌توانی زوج <code>[index, temp]</code> نگه داری).',
        'جا انداختن push اندیس فعلی در انتهای حلقه.',
        'در نسخه‌ی «اولین بزرگ‌تر در سمت راست» (Next Greater Element) همین کد جواب را مقدار عضو می‌دهد نه فاصله؛ صورت مسئله را دقیق بخوان.'
      ],
      variants: [
        '<strong>Next Greater Element I / II:</strong> برای هر عضو، اولین عضو بزرگ‌تر در سمت راست؛ برای آرایه‌ی دوری، آرایه را دو بار با <code>i % n</code> طی کن.',
        '<strong>Next Smaller Element:</strong> همان پشته ولی با شرط <code>&lt;</code>.',
        '<strong>Largest Rectangle in Histogram:</strong> با پشته‌ی صعودی مرز چپ و راست هر ستون را پیدا کن؛ <code>O(n)</code>.',
        '<strong>Stock Span / Sum of Subarray Minimums:</strong> پشته‌ی یکنواخت با محاسبه‌ی سهم هر عضو.',
        '<strong>Trapping Rain Water:</strong> با همین پشته هم قابل حل است (هر چند دو اشاره‌گر حافظه‌ی کمتری دارد).'
      ]
    },
    {
      slug: 'sliding-window-maximum',
      title: 'Sliding Window Maximum — بیشینه‌ی پنجره‌ی لغزان',
      en: 'Sliding Window Maximum',
      lvl: 'senior',
      tags: ['deque', 'monotonic queue', 'sliding window'],
      time: 'O(n)',
      space: 'O(k)',
      short: 'در هر پنجره‌ی به اندازه‌ی k، بزرگ‌ترین عضو را برگردان؛ در O(n) با صف دوطرفه‌ی یکنواخت.',
      problem: '<p>آرایه‌ی <code>nums</code> و عدد <code>k</code> داری. پنجره‌ای به اندازه‌ی <code>k</code> روی آرایه می‌لغزد (هر بار یک خانه به راست). بیشترین عضو هر پنجره را به ترتیب برگردان.</p><p>مثال: <code>nums = [1,3,-1,-3,5,3,6,7]</code>، <code>k = 3</code> ← <code>[3, 3, 5, 5, 6, 7]</code>.</p>',
      idea: '<p>راه خام برای هر پنجره <code>k</code> عضو را ببیند: <code>O(n·k)</code>. با <strong>دِک (deque) یکنواخت</strong> اندیس‌ها را در صف دوطرفه‌ای نگه می‌داریم با این ویژگی: مقادیر از جلو به عقب اکیداً نزولی‌اند و اندیس‌ها افزایشی. برای هر عضو جدید <code>i</code>: (۱) اندیس‌های بیرون از پنجره (<code>&lt;= i - k</code>) را از جلو حذف کن؛ (۲) هر اندیسی از عقب که مقدارش <code>&lt;= nums[i]</code> است را حذف کن (چون دیگر هیچ‌وقت جواب نمی‌شود، عضو جدید هم بزرگ‌تر است و هم دیرتر از پنجره خارج می‌شود)؛ (۳) <code>i</code> را از عقب اضافه کن؛ (۴) اگر <code>i &gt;= k - 1</code> بود، عضو جلوی دِک بیشینه‌ی پنجره‌ی فعلی است. هر اندیس یک بار وارد و یک بار خارج می‌شود: <code>O(n)</code>. در جاوااسکریپت <code>Deque</code> بومی نیست؛ آرایه + اشاره‌گر <code>head</code> برای جلو مؤثر است.</p>',
      steps: [
        '<code>dq = []</code> و <code>head = 0</code> (صف با حذف از جلو بدون shift)؛ <code>result = []</code>.',
        'برای <code>i</code> از 0 تا آخر: تا وقتی <code>head &lt; dq.length</code> و <code>dq[head] &lt;= i - k</code> بود <code>head++</code> (خروج از پنجره).',
        'تا وقتی <code>dq.length &gt; head</code> و <code>nums[dq[dq.length - 1]] &lt;= nums[i]</code> بود از عقب <code>pop</code> کن.',
        '<code>dq.push(i)</code>. اگر <code>i &gt;= k - 1</code> بود <code>nums[dq[head]]</code> را به <code>result</code> اضافه کن.',
        'در پایان <code>result</code> را برگردان (طولش <code>n - k + 1</code> است).'
      ],
      pseudo: `function maxSlidingWindow(nums, k):
    dq = empty deque                  // indices, values decreasing
    result = []
    for i from 0 to length(nums) - 1:
        while dq is not empty and dq.front <= i - k:
            dq.removeFront()
        while dq is not empty and nums[dq.back] <= nums[i]:
            dq.removeBack()
        dq.addBack(i)
        if i >= k - 1:
            result.append(nums[dq.front])
    return result`,
      js: `function maxSlidingWindow(nums, k) {
  let dq = [];                    // stores indices; front = head pointer
  const result = [];
  let head = 0;

  for (let i = 0; i < nums.length; i++) {
    while (head < dq.length && dq[head] <= i - k) head++;
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) result.push(nums[dq[head]]);
    // فشرده‌سازی دوره‌ای: بدون آن آرایه‌ی dq تا O(n) رشد می‌کند، نه O(k)
    if (head > 1024 && head * 2 >= dq.length) {
      dq = dq.slice(head);
      head = 0;
    }
  }
  return result;
}

maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3);  // [3, 3, 5, 5, 6, 7]
maxSlidingWindow([1], 1);                          // [1]
maxSlidingWindow([9, 11], 2);                      // [11]
maxSlidingWindow([4, -2], 2);                      // [4]`,
      complexity: '<p>هر اندیس حداکثر یک بار به دِک اضافه و یک بار حذف می‌شود: زمان <code>O(n)</code>. حافظه <code>O(k)</code> برای دِک (در بدترین حالت وقتی پنجره نزولی است، k اندیس زنده در آن می‌ماند)؛ دقت کن حذف از جلو فقط با <code>head++</code> به‌تنهایی کافی نیست و آرایه تا <code>O(n)</code> رشد می‌کند، برای همین کد دوره‌ای بخش مرده‌ی اول آرایه را دور می‌اندازد (هزینه‌ی سرشکن‌شده همچنان <code>O(1)</code> در هر گام است). راه هیپ بیشینه <code>O(n log k)</code> و راه خام <code>O(n·k)</code> است.</p>',
      trace: '<p><code>[1,3,-1,-3,5,3,6,7]</code>، <code>k=3</code> (دِک از چپ به راست: قدیمی‌ترین تا جدیدترین اندیس):</p><ul><li><code>i=0</code> (1): دِک <code>[0]</code>.</li><li><code>i=1</code> (3): 1 از عقب حذف می‌شود ← <code>[1]</code>.</li><li><code>i=2</code> (-1): <code>[1,2]</code>؛ <code>i &gt;= 2</code> ← بیشینه <code>nums[1]=3</code>.</li><li><code>i=3</code> (-3): اندیس خارج از پنجره نداریم (<code>3 - 3 = 0</code> و <code>0</code> در دِک نیست)؛ <code>-1 &gt; -3</code> پس چیزی حذف نمی‌شود ← <code>[1,2,3]</code>؛ بیشینه <code>nums[1]=3</code>.</li><li><code>i=4</code> (5): ابتدا اندیس 1 از جلو بیرون می‌رود (<code>1 &lt;= 4 - 3</code>)، سپس اندیس‌های 3 و 2 از عقب حذف می‌شوند (مقدارشان <code>≤ 5</code>)؛ <code>dq=[1,4]</code> با <code>head=1</code> ← بیشینه <code>nums[4]=5</code>.</li><li><code>i=5</code> (3): <code>[4,5]</code> ← بیشینه 5. <code>i=6</code> (6): اندیس‌های 5 و 4 حذف می‌شوند ← <code>[6]</code> ← بیشینه 6. <code>i=7</code> (7): 6 از عقب حذف می‌شود ← <code>[7]</code> ← بیشینه 7.</li><li>خروجی <code>[3,3,5,5,6,7]</code>.</li></ul>',
      pitfalls: [
        'استفاده از <code>shift()</code> برای حذف از جلو در هر گام ← <code>O(n·k)</code>؛ از اشاره‌گر <code>head</code> استفاده کن، ولی یادت باشد <code>head++</code> به‌تنهایی حافظه را <code>O(k)</code> نمی‌کند و آرایه رشد می‌کند؛ یا دوره‌ای فشرده‌سازی کن (مثل کد) یا دِک واقعی با لیست پیوندی داشته باش.',
        'شرط حذف از عقب: اگر <code>&lt;</code> بگذاری، اعضای مساوی در دِک می‌مانند و حافظه زیاد می‌شود (هنوز درست است ولی <code>&lt;=</code> بهتر است).',
        'اضافه کردن به جواب قبل از رسیدن <code>i</code> به <code>k - 1</code> ← پنجره‌های ناقص وارد خروجی می‌شوند.',
        'فراموش کردن حذف اندیس‌های بیرون از پنجره از جلو ← عضو قدیمی بیشینه‌ی غلط می‌دهد.',
        'حالت‌های <code>k = 1</code> (خروجی خود آرایه) و <code>k &gt; nums.length</code> (در صورت مسئله معمولاً <code>k &lt;= n</code> است؛ اگر نبود باید خروجی خالی باشد).',
        'آرایه‌ی خالی؛ حلقه هیچ بار اجرا نمی‌شود و خروجی <code>[]</code> است.'
      ],
      variants: [
        '<strong>Sliding Window Minimum:</strong> همان دِک با مقایسه‌ی <code>&gt;=</code> برای صعودی نگه داشتن مقادیر.',
        '<strong>First Negative Number in Every Window:</strong> دِک اندیس اعداد منفی؛ فقط اندیس‌های بیرون از پنجره را حذف کن.',
        '<strong>Max of Min for Every Window Size:</strong> پشته‌ی یکنواخت برای مرزهای کوچک‌تر قبلی/بعدی + پر کردن جواب‌ها.',
        '<strong>Longest Subarray with <code>Diff ≤ Limit</code>:</strong> پنجره‌ی لغزان + دِک بیشینه و کمینه.',
        '<strong>سؤال ظالمانه:</strong> «اگر پنجره به جای k ثابت، اندازه‌اش متغیر بود؟» ← دِک هنوز کار می‌کند ولی باید با شرط پنجره هماهنگ شود.'
      ]
    },
    {
      slug: 'reverse-linked-list',
      title: 'Reverse Linked List — معکوس کردن لیست پیوندی',
      en: 'Reverse Linked List',
      lvl: 'junior',
      tags: ['linked list', 'pointers'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'یک لیست پیوندی یک‌طرفه را درجا معکوس کن و سر جدید را برگردان.',
      problem: '<p>سر یک لیست پیوندی یک‌طرفه مثل <code>1 → 2 → 3 → 4 → 5</code> داری. لیست را معکوس کن و سر جدید را برگردان: <code>5 → 4 → 3 → 2 → 1</code>. حل بازگشتی هم قبول است، ولی نسخه‌ی حلقه‌ای <code>O(1)</code> حافظه دارد.</p>',
      idea: '<p>سه اشاره‌گر نگه دار: <code>prev</code> (بخش معکوس‌شده)، <code>curr</code> (عضو فعلی) و <code>next</code> (عضو بعدی). در هر گام: اول <code>next = curr.next</code> را ذخیره کن تا بقیه‌ی لیست را گم نکنی؛ بعد <code>curr.next = prev</code> تا اشاره‌گر فعلی برگردد به عقب؛ بعد <code>prev = curr</code> و <code>curr = next</code>. وقتی <code>curr</code> به <code>null</code> رسید، <code>prev</code> سر جدید لیست است. نکته‌ی کلیدی ترتیب این چهار خط است؛ همین الگو در «برگرداندن بخشی از لیست»، «بررسی پالیندروم لیست» و «جابه‌جایی جفت‌ها» تکرار می‌شود.</p>',
      steps: [
        '<code>prev = null</code>، <code>curr = head</code> قرار بده.',
        'تا وقتی <code>curr !== null</code>: <code>next = curr.next</code> را ذخیره کن.',
        '<code>curr.next = prev</code> کن (اشاره‌گر را برگردان).',
        '<code>prev = curr</code>، <code>curr = next</code>.',
        'در پایان <code>prev</code> را برگردان.'
      ],
      pseudo: `function reverseList(head):
    prev = null
    curr = head
    while curr != null:
        next = curr.next              // save the rest of the list
        curr.next = prev              // reverse the pointer
        prev = curr
        curr = next
    return prev                       // new head`,
      js: `function ListNode(val, next = null) {
  return { val, next };
}

function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

// کمک‌تابع‌ها برای تست
function buildList(arr) {
  let head = null;
  for (let i = arr.length - 1; i >= 0; i--) head = ListNode(arr[i], head);
  return head;
}
function toArray(head) {
  const out = [];
  while (head) { out.push(head.val); head = head.next; }
  return out;
}

toArray(reverseList(buildList([1, 2, 3, 4, 5])));  // [5, 4, 3, 2, 1]
toArray(reverseList(buildList([])));                // []
toArray(reverseList(buildList([1])));               // [1]

// نسخه‌ی بازگشتی (حافظه‌ی O(n) برای پشته)
function reverseListRec(head) {
  if (!head || !head.next) return head;
  const newHead = reverseListRec(head.next);
  head.next.next = head;
  head.next = null;
  return newHead;
}`,
      complexity: '<p>هر گره یک بار دیده می‌شود: زمان <code>O(n)</code>. نسخه‌ی حلقه‌ای فقط سه اشاره‌گر دارد: حافظه‌ی <code>O(1)</code>. نسخه‌ی بازگشتی تا عمق <code>n</code> پشته مصرف می‌کند و برای لیست‌های خیلی بزرگ ممکن است سرریز کند.</p>',
      trace: '<p>لیست <code>1 → 2 → 3</code>:</p><ul><li>شروع: <code>prev=null, curr=1</code>.</li><li><code>next=2</code>؛ <code>1.next=null</code>؛ <code>prev=1, curr=2</code>.</li><li><code>next=3</code>؛ <code>2.next=1</code>؛ <code>prev=2, curr=3</code>.</li><li><code>next=null</code>؛ <code>3.next=2</code>؛ <code>prev=3, curr=null</code>.</li><li>بازگشت <code>prev</code> یعنی گره 3: <code>3 → 2 → 1 → null</code>.</li></ul>',
      pitfalls: [
        'پاک نکردن <code>head.next</code> (یا فراموش کردن <code>curr.next = prev</code> در گام اول) ← حلقه‌ی بی‌پایان در لیست خروجی.',
        'جابه‌جا کردن <code>prev</code> و <code>curr</code> قبل از ذخیره‌ی <code>next</code> ← ادامه‌ی لیست گم می‌شود.',
        'برگرداندن <code>curr</code> به جای <code>prev</code> در پایان (در پایان <code>curr</code> برابر <code>null</code> است).',
        'آرایه‌ی خالی (سر <code>null</code>) ← حلقه اجرا نمی‌شود و <code>null</code> برمی‌گردد که درست است.',
        'در نسخه‌ی بازگشتی، ترتیب <code>head.next.next = head</code> و <code>head.next = null</code> را اشتباه نکن؛ اگر <code>head.next</code> را اول <code>null</code> کنی، به عضو بعدی دسترسی نداری.'
      ],
      variants: [
        '<strong>Reverse Linked List II:</strong> معکوس کردن بازه‌ی <code>[m, n]</code> با یک گره‌ی ساختگی (dummy) و چهار اشاره‌گر؛ <code>O(n)</code>.',
        '<strong>Swap Nodes in Pairs:</strong> جابه‌جایی جفت‌های مجاور با dummy و بازآرایی اشاره‌گرها.',
        '<strong>Palindrome Linked List:</strong> وسط لیست را با slow/fast پیدا کن، نیمه‌ی دوم را معکوس کن و با نیمه‌ی اول مقایسه کن؛ <code>O(n)</code> زمان و <code>O(1)</code> حافظه.',
        '<strong>Reverse Nodes in k-Group:</strong> هر k گره را معکوس کن و دنباله را وصل کن؛ سؤال سینیور.',
        '<strong>Add Two Numbers / Reorder List:</strong> ترکیب معکوس کردن با ادغام یا جابه‌جایی.'
      ]
    },
    {
      slug: 'merge-two-lists',
      title: 'Merge Two Sorted Lists — ادغام دو لیست مرتب',
      en: 'Merge Two Sorted Lists',
      lvl: 'junior',
      tags: ['linked list', 'two pointers'],
      time: 'O(n + m)',
      space: 'O(1)',
      short: 'دو لیست پیوندی مرتب را در یک لیست مرتب ادغام کن؛ ترجیحاً بدون ساختن لیست جدید.',
      problem: '<p>سر دو لیست پیوندی مرتب <code>list1</code> و <code>list2</code> را داری. آن‌ها را در یک لیست پیوندی مرتب ادغام کن و سر لیست جدید را برگردان. می‌توانی گره‌های موجود را دوباره به هم وصل کنی.</p><p>مثال: <code>1 → 2 → 4</code> و <code>1 → 3 → 4</code> ← <code>1 → 1 → 2 → 3 → 4 → 4</code>.</p>',
      idea: '<p>ادغام همان کاری است که در merge sort کردیم، ولی روی لیست پیوندی: دو اشاره‌گر روی سر دو لیست. یک <strong>گره‌ی ساختگی (dummy)</strong> می‌سازیم تا سر لیست خروجی همیشه موجود باشد و کد شاخه‌ی خاص برای «اولین عضو» لازم نداشته باشد. هر بار عضو کوچک‌تر را به <code>tail.next</code> وصل می‌کنیم، <code>tail</code> را جلو می‌بریم و آن لیست را یک قدم جلو می‌بریم. وقتی یکی از دو لیست تمام شد، باقی‌مانده‌ی لیست دیگر را یک‌جا به <code>tail.next</code> وصل می‌کنیم. در پایان <code>dummy.next</code> سر لیست خروجی است. با <code>&lt;=</code> مقایسه کن تا ادغام پایدار باشد (اعضای مساوی از لیست اول اول بیایند).</p>',
      steps: [
        '<code>dummy = ListNode(0)</code>، <code>tail = dummy</code> بساز.',
        'تا وقتی هر دو لیست سر دارند: اگر <code>list1.val &lt;= list2.val</code> بود <code>tail.next = list1</code> و <code>list1 = list1.next</code>؛ وگرنه <code>tail.next = list2</code> و <code>list2 = list2.next</code>.',
        '<code>tail = tail.next</code> را در هر گام انجام بده.',
        'بعد از حلقه، <code>tail.next = list1 || list2</code> (باقی‌مانده را وصل کن).',
        '<code>dummy.next</code> را برگردان.'
      ],
      pseudo: `function mergeTwoLists(list1, list2):
    dummy = new ListNode(0)
    tail = dummy
    while list1 != null and list2 != null:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next
    tail.next = list1 if list1 != null else list2
    return dummy.next`,
      js: `function ListNode(val, next = null) {
  return { val, next };
}
function buildList(arr) {
  let head = null;
  for (let i = arr.length - 1; i >= 0; i--) head = ListNode(arr[i], head);
  return head;
}
function toArray(head) {
  const out = [];
  while (head) { out.push(head.val); head = head.next; }
  return out;
}

function mergeTwoLists(list1, list2) {
  const dummy = ListNode(0);
  let tail = dummy;

  while (list1 && list2) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }
  tail.next = list1 || list2;
  return dummy.next;
}

toArray(mergeTwoLists(buildList([1, 2, 4]), buildList([1, 3, 4])));
// [1, 1, 2, 3, 4, 4]
toArray(mergeTwoLists(buildList([]), buildList([0])));  // [0]`,
      complexity: '<p>هر گام یک گره از یکی از دو لیست را مصرف می‌کند و فقط به گره‌های موجود اشاره‌گر عوض می‌شود: زمان <code>O(n + m)</code> و حافظه‌ی اضافه <code>O(1)</code> (به جز گره‌ی dummy). نسخه‌ای که با <code>new ListNode</code> لیست جدید می‌سازد <code>O(n + m)</code> حافظه می‌گیرد.</p>',
      trace: '<p><code>list1 = 1→2→4</code>، <code>list2 = 1→3→4</code>:</p><ul><li><code>1 ≤ 1</code> ← گره‌ی 1 از list1؛ <code>tail=1</code>، <code>list1=2</code>.</li><li><code>2 &gt; 1</code> ← گره‌ی 1 از list2؛ <code>tail=1</code>، <code>list2=3</code>.</li><li><code>2 ≤ 3</code> ← گره‌ی 2؛ <code>list1=4</code>.</li><li><code>4 &gt; 3</code> ← گره‌ی 3؛ <code>list2=4</code>.</li><li><code>4 ≤ 4</code> ← گره‌ی 4 از list1؛ <code>list1=null</code>؛ حلقه تمام می‌شود و باقی‌مانده‌ی list2 (4) وصل می‌شود ← <code>1→1→2→3→4→4</code>.</li></ul>',
      pitfalls: [
        'فراموش کردن وصل کردن باقی‌مانده بعد از حلقه ← بخشی از لیست از دست می‌رود.',
        'فراموش کردن جلو بردن <code>tail</code> ← گره‌های بعدی روی هم بازنویسی می‌شوند.',
        'ساختن سر جدید بدون dummy و دست‌وپاگیر شدن با حالت خالی؛ dummy کار را ساده می‌کند.',
        'مقایسه با <code>&lt;</code> به جای <code>&lt;=</code> ← پایداری از بین می‌رود (برای اعداد مساوی مهم نیست ولی در اشیاء با کلید یکسان مهم است).',
        'برگرداندن <code>dummy</code> به جای <code>dummy.next</code>.'
      ],
      variants: [
        '<strong>Merge k Sorted Lists:</strong> با هیپ کمینه‌ی سر لیست‌ها <code>O(N log k)</code> یا ادغام تقسیم و غلبه‌ای.',
        '<strong>Merge Two Sorted Arrays:</strong> نسخه‌ی آرایه‌ای با سه اشاره‌گر (از انتها برای in-place اگر آرایه‌ی اول فضای کافی دارد).',
        '<strong>Add Two Numbers:</strong> دو لیست نشان‌دهنده‌ی عدد؛ جمع رقم‌به‌رقم با رقم نقلی.',
        '<strong>Sort List:</strong> merge sort روی لیست پیوندی: وسط را پیدا کن، بشکن، مرتب کن و ادغام کن.',
        '<strong>Remove Duplicates from Sorted List:</strong> یک عبور روی لیست مرتب.'
      ]
    },
    {
      slug: 'linked-list-cycle',
      title: 'Linked List Cycle — تشخیص چرخه با لاک‌پشت و خرگوش',
      en: 'Linked List Cycle (Floyd Algorithm)',
      lvl: 'mid',
      tags: ['linked list', 'two pointers', 'floyd'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'تشخیص بده لیست پیوندی چرخه دارد یا نه و اگر دارد، سر چرخه را پیدا کن؛ با الگوریتم Floyd و حافظه‌ی O(1).',
      problem: '<p>سر یک لیست پیوندی داری. مشخص کن آیا در لیست چرخه وجود دارد (اشاره‌گر عضوی به عضو قبلی برمی‌گردد). اگر خواستند، عضوی را که چرخه از آن شروع می‌شود هم برگردان.</p><p>مثال: <code>3 → 2 → 0 → -4 → (برگشت به 2)</code> ← چرخه دارد و شروع چرخه گره 2 است.</p>',
      idea: '<p><strong>الگوریتم Floyd (لاک‌پشت و خرگوش):</strong> دو اشاره‌گر <code>slow</code> (گام ۱) و <code>fast</code> (گام ۲) از سر شروع می‌کنند. اگر چرخه نباشد، <code>fast</code> زودتر به <code>null</code> می‌رسد. اگر چرخه باشد، هر دو وارد چرخه می‌شوند و چون سرعت‌شان فرق دارد، بالاخره روی یک گره به هم می‌رسند. برای پیدا کردن <strong>شروع چرخه</strong> یک ترفند ریاضی هست: اگر فاصله‌ی سر تا شروع چرخه <code>a</code> و فاصله‌ی شروع چرخه تا نقطه‌ی برخورد <code>b</code> و طول چرخه <code>c</code> باشد، در لحظه‌ی برخورد <code>a + b</code> با مضربی از <code>c</code> رابطه دارد؛ نتیجه می‌شود که اگر یک اشاره‌گر را به سر برگردانیم و هر دو را با سرعت یک قدم جلو ببریم، دقیقاً در شروع چرخه به هم می‌رسند. پس دو فاز داریم: اول برخورد را پیدا کن، بعد شروع چرخه. این روش <code>O(n)</code> زمان و <code>O(1)</code> حافظه دارد (به جای استفاده از <code>Set</code> با <code>O(n)</code> حافظه).</p>',
      steps: [
        '<code>slow = head</code>، <code>fast = head</code>.',
        'تا وقتی <code>fast</code> و <code>fast.next</code> غیر null هستند: <code>slow = slow.next</code>، <code>fast = fast.next.next</code>.',
        'اگر <code>slow === fast</code> شد، برخورد پیدا شد (چرخه وجود دارد)؛ حلقه را بشکن.',
        'برای شروع چرخه: <code>slow = head</code>؛ تا وقتی <code>slow !== fast</code> هر دو را یک قدم جلو ببر (حالا هر دو سرعت ۱).',
        'وقتی برابر شدند، آن گره شروع چرخه است. اگر حلقه بدون برخورد تمام شد، چرخه‌ای نیست.'
      ],
      pseudo: `function detectCycle(head):
    slow = head
    fast = head
    while fast != null and fast.next != null:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:              // meeting point found
            slow = head
            while slow != fast:
                slow = slow.next
                fast = fast.next
            return slow               // start of the cycle
    return null                       // no cycle

function hasCycle(head):              // same walk, just report whether they meet
    slow = head; fast = head
    while fast != null and fast.next != null:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: return true
    return false`,
      js: `function ListNode(val, next = null) {
  return { val, next };
}

function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

function detectCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      slow = head;                    // phase 2: find the entry
      while (slow !== fast) {
        slow = slow.next;
        fast = fast.next;
      }
      return slow;
    }
  }
  return null;
}

// تست: 3 -> 2 -> 0 -> -4 -> back to 2
const n3 = ListNode(3), n2 = ListNode(2), n0 = ListNode(0), n4 = ListNode(-4);
n3.next = n2; n2.next = n0; n0.next = n4; n4.next = n2;
hasCycle(n3);         // true
detectCycle(n3).val;  // 2

// بدون چرخه
const a = ListNode(1), b = ListNode(2);
a.next = b;
hasCycle(a);          // false
detectCycle(a);       // null

// چرخه‌ی تک‌گرهی
const self = ListNode(1);
self.next = self;
hasCycle(self);       // true
detectCycle(self).val; // 1`,
      complexity: '<p>فاز اول در بدترین حالت (بدون چرخه) <code>fast</code> نصف لیست را طی می‌کند و <code>O(n)</code> است؛ فاز دوم حداکثر <code>O(n)</code> است. زمان کل <code>O(n)</code> و حافظه <code>O(1)</code>. راه با <code>Set</code> گره‌های دیده‌شده هم <code>O(n)</code> زمان دارد ولی <code>O(n)</code> حافظه می‌خواهد.</p>',
      trace: '<p>لیست <code>3 → 2 → 0 → -4 → (2)</code>:</p><ul><li>شروع: <code>slow=3, fast=3</code>.</li><li>گام ۱: <code>slow=2, fast=0</code>.</li><li>گام ۲: <code>slow=0, fast=2</code> (fast از 0 به -4 و به 2).</li><li>گام ۳: <code>slow=-4, fast=-4</code> ← برخورد.</li><li>فاز دوم: <code>slow=3</code>، <code>fast=-4</code>؛ هر دو یک قدم: <code>slow=2</code>، <code>fast=2</code> ← شروع چرخه گره 2.</li></ul>',
      pitfalls: [
        'بررسی <code>fast.next.next</code> بدون چک کردن <code>fast.next</code> ← خطای null؛ شرط حلقه باید <code>fast &amp;&amp; fast.next</code> باشد.',
        'مقایسه‌ی مقدارها (<code>slow.val === fast.val</code>) به جای مقایسه‌ی خود گره‌ها؛ مقادیر می‌توانند تکراری باشند.',
        'در فاز دوم، جابه‌جا کردن <code>fast</code> با سرعت ۲ به جای ۱ ← هرگز به هم نمی‌رسند یا جواب غلط می‌دهد.',
        'لیست خالی یا تک‌گرهی بدون چرخه ← <code>while</code> اجرا نمی‌شود و <code>false/null</code> برمی‌گردد.',
        'فراموش کردن اینکه ممکن است چرخه از خود سر شروع شود؛ فاز دوم این حالت را هم درست پوشش می‌دهد (چون بعد از برخورد اگر <code>slow=head</code> و <code>fast</code> هنوز همان سر باشد، بلافاصله جواب سر است).'
      ],
      variants: [
        '<strong>Middle of the Linked List:</strong> <code>slow</code> با گام ۱ و <code>fast</code> با گام ۲؛ وقتی <code>fast</code> به آخر رسید <code>slow</code> وسط است.',
        '<strong>Length of Cycle:</strong> بعد از پیدا شدن برخورد، با یک شمارنده دور چرخه بزن تا به همان گره برگردی.',
        '<strong>Remove Nth Node From End:</strong> دو اشاره‌گر با فاصله‌ی n؛ وقتی اولی به آخر رسید، دومی روی گره قبل از حذف است (با dummy).',
        '<strong>Palindrome Linked List:</strong> وسط را پیدا کن، نیمه‌ی دوم را معکوس کن و مقایسه کن.',
        '<strong>Find the Duplicate Number:</strong> همان Floyd روی آرایه‌ای که <code>nums[i]</code> به عنوان اشاره‌گر بعدی است (چون در بازه‌ی <code>[1, n]</code> و n+1 عضو داریم).'
      ]
    }
  ]
});

(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'trees',
  icon: '🌳',
  title: 'درخت‌ها، BST و تری',
  desc: 'پیمایش‌های درخت (DFS و BFS)، بازگشت، BST، LCA، قطر، سریال‌سازی و تری. باید بتوانی هر دو نسخه‌ی بازگشتی و حلقه‌ای را بنویسی و بگویی هر کدام چه حافظه‌ای می‌گیرند.',
  items: [
    {
      slug: 'tree-traversals',
      title: 'پیمایش‌های درخت دودویی — Preorder، Inorder، Postorder و BFS',
      en: 'Binary Tree Traversals (DFS & BFS)',
      lvl: 'junior',
      tags: ['tree', 'dfs', 'bfs', 'recursion'],
      time: 'O(n)',
      space: 'O(h) / O(w)',
      short: 'چهار روش استاندارد پیمایش درخت: سه پیمایش عمق‌اول و یک پیمایش سطح‌به‌سطح؛ بازگشتی و حلقه‌ای.',
      problem: '<p>ریشه‌ی یک درخت دودویی را داری. اعضای درخت را به چهار ترتیب برگردان:</p><ul><li><strong>Preorder (ریشه-چپ-راست):</strong> برای مثال درخت <code>1(2(4,5), 3)</code> ← <code>[1, 2, 4, 5, 3]</code>.</li><li><strong>Inorder (چپ-ریشه-راست):</strong> ← <code>[4, 2, 5, 1, 3]</code> (در BST خروجی مرتب است).</li><li><strong>Postorder (چپ-راست-ریشه):</strong> ← <code>[4, 5, 2, 3, 1]</code>.</li><li><strong>Level order (BFS):</strong> ← <code>[[1], [2, 3], [4, 5]]</code>.</li></ul>',
      idea: '<p>سه پیمایش اول <strong>DFS</strong> هستند: ریشه را در یکی از سه جایگاه نسبت به فرزندانش بازدید می‌کنیم. نسخه‌ی بازگشتی آن‌ها سه خط است و حافظه‌اش <code>O(h)</code> (ارتفاع درخت) برای پشته‌ی بازگشت است. اگر درخت کج باشد <code>h = n</code> و ممکن است پشته سرریز کند؛ برای همین نسخه‌ی حلقه‌ای با پشته‌ی صریح را هم باید بلد باشی. <strong>BFS</strong> با <strong>صف</strong> کار می‌کند: اول همه‌ی اعضای یک سطح، بعد سطح بعد؛ حافظه‌اش <code>O(w)</code> (عرض درخت) است. مرتب کردن عناصر به صورت سطحی فقط با BFS ممکن است. در جاوااسکریپت برای صف مؤثر از آرایه + اشاره‌گر <code>head</code> استفاده کن، چون <code>shift()</code> <code>O(n)</code> است.</p>',
      steps: [
        '<strong>Preorder:</strong> اگر گره null است برگرد؛ مقدار گره را اضافه کن؛ بازگشتی چپ؛ بازگشتی راست.',
        '<strong>Inorder:</strong> بازگشتی چپ؛ مقدار گره را اضافه کن؛ بازگشتی راست. نسخه‌ی حلقه‌ای: تا وقتی گره یا پشته داریم، چپ‌ها را push کن، بعد pop و اضافه کن، بعد به راست برو.',
        '<strong>Postorder:</strong> بازگشتی چپ؛ بازگشتی راست؛ مقدار گره را اضافه کن. (حلقه‌ای: با پشته و برعکس کردن خروجی preorderِ راست-چپ.)',
        '<strong>BFS:</strong> ریشه را در صف بگذار؛ تا وقتی صف خالی نیست، تعداد اعضای سطح فعلی را بگیر، آن‌ها را از صف بردار و فرزندانشان را اضافه کن؛ سطح را در خروجی ثبت کن.'
      ],
      pseudo: `// DFS traversals (recursive)
function preorder(node, out):
    if node == null: return
    out.append(node.val)
    preorder(node.left, out)
    preorder(node.right, out)

function inorder(node, out):
    if node == null: return
    inorder(node.left, out)
    out.append(node.val)
    inorder(node.right, out)

function postorder(node, out):
    if node == null: return
    postorder(node.left, out)
    postorder(node.right, out)
    out.append(node.val)

// BFS (level order) with a queue
function levelOrder(root):
    if root == null: return []
    result = []
    queue = [root]; head = 0
    while head < length(queue):
        size = length(queue) - head
        level = []
        repeat size times:
            node = queue[head]; head = head + 1
            level.append(node.val)
            if node.left != null: queue.append(node.left)
            if node.right != null: queue.append(node.right)
        result.append(level)
    return result`,
      js: `function TreeNode(val, left = null, right = null) {
  return { val, left, right };
}

function preorder(node, out = []) {
  if (!node) return out;
  out.push(node.val);
  preorder(node.left, out);
  preorder(node.right, out);
  return out;
}

function inorder(node, out = []) {
  if (!node) return out;
  inorder(node.left, out);
  out.push(node.val);
  inorder(node.right, out);
  return out;
}

function postorder(node, out = []) {
  if (!node) return out;
  postorder(node.left, out);
  postorder(node.right, out);
  out.push(node.val);
  return out;
}

// iterative inorder (stack) — no recursion limit
function inorderIterative(root) {
  const stack = [];
  const out = [];
  let curr = root;
  while (curr || stack.length) {
    while (curr) { stack.push(curr); curr = curr.left; }
    curr = stack.pop();
    out.push(curr.val);
    curr = curr.right;
  }
  return out;
}

function levelOrder(root) {
  if (!root) return [];
  const result = [];
  let queue = [root];
  let head = 0;
  while (head < queue.length) {
    const size = queue.length - head;       // nodes in current level
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
    // فشرده‌سازی دوره‌ای: بدون آن آرایه‌ی صف تا O(n) رشد می‌کند، نه O(w)
    if (head > 1024 && head * 2 >= queue.length) {
      queue = queue.slice(head);
      head = 0;
    }
  }
  return result;
}

const tree = {
  val: 1,
  left: { val: 2, left: { val: 4 }, right: { val: 5 } },
  right: { val: 3 },
};
preorder(tree);         // [1, 2, 4, 5, 3]
inorder(tree);          // [4, 2, 5, 1, 3]
inorderIterative(tree); // [4, 2, 5, 1, 3]
postorder(tree);        // [4, 5, 2, 3, 1]
levelOrder(tree);       // [[1], [2, 3], [4, 5]]`,
      complexity: '<p>هر گره یک بار دیده می‌شود: زمان <code>O(n)</code> برای همه. حافظه: پیمایش‌های بازگشتی <code>O(h)</code> برای پشته (بدترین حالت درخت کج <code>O(n)</code>)، inorder حلقه‌ای <code>O(h)</code> و BFS <code>O(w)</code> برای صف زنده که در بدترین حالت (درخت کامل) <code>O(n)</code> است؛ دقت کن صفِ آرایه‌ای با فقط <code>head++</code> در عمل تا <code>O(n)</code> رشد می‌کند (در درخت کج با عرض 1 هم در پایان n خانه دارد)، برای همین کد دوره‌ای بخش مرده را دور می‌اندازد تا حافظه واقعاً <code>O(w)</code> بماند.</p>',
      trace: '<p>درخت <code>1</code> با فرزندان <code>2</code> (فرزندان <code>4</code>، <code>5</code>) و <code>3</code>:</p><ul><li>Preorder: 1 ← چپ 2 ← چپ 4 ← راست 5 ← راست 3 ← <code>[1,2,4,5,3]</code>.</li><li>Inorder: چپ 2 ← چپ 4 ← 2 ← راست 5 ← 1 ← راست 3 ← <code>[4,2,5,1,3]</code>.</li><li>Postorder: 4 ← 5 ← 2 ← 3 ← 1 ← <code>[4,5,2,3,1]</code>.</li><li>BFS: سطح ۱: 1؛ سطح ۲: 2، 3؛ سطح ۳: 4، 5.</li></ul>',
      pitfalls: [
        'فراموش کردن بررسی <code>null</code> در ابتدای تابع بازگشتی ← خطای دسترسی به <code>left</code>.',
        'استفاده از <code>queue.shift()</code> در BFS ← <code>O(n)</code> در هر بار و <code>O(n²)</code> کل؛ از اشاره‌گر <code>head</code> استفاده کن و برای اینکه حافظه واقعاً <code>O(w)</code> بماند، بخش مرده‌ی اول آرایه را دوره‌ای دور بینداز (یا صف واقعی با لیست پیوندی داشته باش).',
        'اشتباه گرفتن ترتیب inorder و preorder؛ به جای حفظ کردن، ساختار «کِی ریشه را بازدید می‌کنی؟» را به خاطر بسپار: قبل (pre)، بین (in)، بعد (post).',
        'درخت کج/عمیق و بازگشت ← سرریز پشته؛ نسخه‌ی حلقه‌ای را بتوانی بنویسی امتیاز دارد.',
        'در سؤال «هم‌سطح» (level order) اگر خروجی تخت خواسته شده باشد، سطح‌ها را در یک آرایه جمع نکن؛ صورت مسئله را دقیق بخوان.',
        'Postorder حلقه‌ای: با یک پشته و ثبت «ریشه، راست، چپ» و برعکس کردن نتیجه ساده‌ترین راه است (یا با <code>lastVisited</code>).'
      ],
      variants: [
        '<strong>Zigzag Level Order:</strong> سطح‌های فرد را برعکس کن (یا با دو پشته/دِک).',
        '<strong>Right Side View / Average of Levels:</strong> در BFS آخرین یا میانگین هر سطح را بردار.',
        '<strong>Reconstruct Tree from Preorder + Inorder:</strong> ریشه اولین عضو preorder است؛ جای آن در inorder دو نیمه را می‌سازد؛ با <code>Map</code> اندیس‌ها <code>O(n)</code>.',
        '<strong>Binary Tree Paths / Root to Leaf Sums:</strong> DFS با آرایه‌ی مسیر یا مجموع جزئی.',
        '<strong>Morris Traversal:</strong> inorder با <code>O(1)</code> حافظه اضافه و تغییر موقت اشاره‌گرها؛ سؤال سینیور.'
      ]
    },
    {
      slug: 'invert-binary-tree',
      title: 'Invert Binary Tree — معکوس کردن درخت (و عمق درخت)',
      en: 'Invert Binary Tree / Maximum Depth of Binary Tree',
      lvl: 'junior',
      tags: ['tree', 'recursion'],
      time: 'O(n)',
      space: 'O(h)',
      short: 'درخت دودویی را آینه‌ای کن: هر گره فرزند چپ و راستش را جابه‌جا کند. عمق بیشینه هم همین الگوی بازگشتی است.',
      problem: '<p><strong>Invert:</strong> ریشه‌ی یک درخت دودویی را داری. درخت معکوس (آینه‌ای) را برگردان؛ یعنی برای هر گره، زیردرخت چپ و راست جابه‌جا شوند.</p><p>مثال: درخت <code>[4, 2, 7, 1, 3, 6, 9]</code> ← <code>[4, 7, 2, 9, 6, 3, 1]</code>.</p><p><strong>Maximum Depth (در همین الگو):</strong> بیشترین تعداد گره‌ها از ریشه تا برگ را حساب کن؛ درخت بالا عمق ۳ دارد.</p>',
      idea: '<p>معکوس کردن یک درخت تعریف بازگشتی دارد: درخت معکوس = ریشه‌ای که فرزند چپش درخت معکوس راست و فرزند راستش درخت معکوس چپ است. پس تابع را روی چپ و راست صدا بزن و نتیجه‌ها را جابه‌جا بگذار. همین یک الگو برای «عمق بیشینه» (۱ + بیشینه‌ی عمق دو زیردرخت)، «آیا دو درخت یکسان‌اند؟» و «درخت متقارن است؟» تکرار می‌شود. اگر خواستی درخت اصلی را تغییر ندهی (immutable)، باید گره‌های جدید بسازی؛ در مصاحبه این سؤال را بپرس: «می‌توانم درخت ورودی را تغییر دهم؟».</p>',
      steps: [
        'حالت پایه: اگر گره <code>null</code> بود، <code>null</code> برگردان.',
        'چپ و راست را بازگشتی معکوس کن (یا در یک خط: <code>[node.left, node.right] = [invert(node.right), invert(node.left)]</code>).',
        'زیردرخت‌ها را جابه‌جا کن و گره را برگردان.',
        'برای عمق: اگر گره null است صفر برگردان؛ وگرنه <code>1 + max(depth(left), depth(right))</code>.'
      ],
      pseudo: `function invertTree(node):
    if node == null: return null
    left = invertTree(node.left)
    right = invertTree(node.right)
    node.left = right
    node.right = left
    return node

function maxDepth(node):
    if node == null: return 0
    return 1 + max(maxDepth(node.left), maxDepth(node.right))`,
      js: `function invertTree(node) {
  if (!node) return null;
  const left = invertTree(node.left);
  const right = invertTree(node.right);
  node.left = right;
  node.right = left;
  return node;
}

function maxDepth(node) {
  if (!node) return 0;
  return 1 + Math.max(maxDepth(node.left), maxDepth(node.right));
}

function isSameTree(a, b) {
  if (!a && !b) return true;
  if (!a || !b || a.val !== b.val) return false;
  return isSameTree(a.left, b.left) && isSameTree(a.right, b.right);
}

const tree = {
  val: 4,
  left: { val: 2, left: { val: 1 }, right: { val: 3 } },
  right: { val: 7, left: { val: 6 }, right: { val: 9 } },
};
maxDepth(tree);                 // 3
invertTree(tree);
tree.left.val;                  // 7
tree.right.val;                 // 2
tree.left.left.val;             // 9
isSameTree({ val: 1, left: null, right: null }, { val: 1 });  // true`,
      complexity: '<p>هر گره یک بار دیده می‌شود: زمان <code>O(n)</code> و حافظه <code>O(h)</code> برای پشته‌ی بازگشت (میانگین <code>O(log n)</code> برای درخت متعادل، بدترین حالت <code>O(n)</code> برای درخت کج). نسخه‌ی حلقه‌ای با صف/پشته هم <code>O(n)</code> زمان و <code>O(w)</code>/<code>O(h)</code> حافظه دارد.</p>',
      trace: '<p>درخت <code>4(2(1,3), 7(6,9))</code>:</p><ul><li><code>invert(1)</code> ← <code>1</code>؛ <code>invert(3)</code> ← <code>3</code>؛ گره 2 فرزندانش جابه‌جا می‌شوند ← <code>2(3,1)</code>.</li><li><code>invert(6)</code> و <code>invert(9)</code> ← خودشان؛ گره 7 ← <code>7(9,6)</code>.</li><li>ریشه 4 ← <code>4(7(9,6), 2(3,1))</code>.</li></ul>',
      pitfalls: [
        'جابه‌جایی قبل از بازگشت به‌خودی‌خود غلط نیست: اگر فرزندان را عوض کنی و بعد روی هر دو فرزند فعلی بازگشت بزنی، نتیجه درست است. خطر واقعی بازنویسی بدون متغیر موقت است، مثل <code>node.left = node.right</code> که فرزند چپ اصلی را گم می‌کند؛ یا نتیجه‌ها را در متغیر نگه دار (مثل کد) یا جابه‌جایی هم‌زمان با destructuring انجام بده.',
        'تغییر درخت ورودی بدون اجازه در سناریوی immutable؛ اگر خواسته شد درخت اصلی سالم بماند، گره‌های جدید بساز.',
        'عمق: مقداردهی اولیه‌ی اشتباه (صفر برای گره غیرnull یا یکی برای null).',
        'درخت کج و بازگشت عمیق؛ نسخه‌ی حلقه‌ای با صف را در مصاحبه به عنوان جایگزین نام ببر.',
        'فراموش کردن حالت <code>null</code> برای ریشه‌ی خالی: <code>invert(null) = null</code> و <code>maxDepth(null) = 0</code>.'
      ],
      variants: [
        '<strong>Same Tree:</strong> ساختار و مقدارها یکسان باشند؛ بازگشتی دو فرزند را مقایسه کن.',
        '<strong>Symmetric Tree:</strong> درخت با خودش آینه‌ای است؛ <code>mirror(left, right)</code> تعریف کن.',
        '<strong>Balanced Binary Tree:</strong> اختلاف ارتفاع دو زیردرخت هر گره حداکثر ۱؛ با برگرداندن <code>-1</code> در صورت نامتعادل، در یک عبور <code>O(n)</code>.',
        '<strong>Subtree of Another Tree:</strong> برای هر گره <code>isSameTree</code> را چک کن؛ <code>O(n·m)</code> یا با سریال‌سازی/KMP سریع‌تر.',
        '<strong>Diameter of Binary Tree:</strong> الگوریتم بعدی در همین دسته.'
      ]
    },
    {
      slug: 'validate-bst',
      title: 'Validate BST — اعتبارسنجی درخت جست‌وجوی دودویی',
      en: 'Validate Binary Search Tree',
      lvl: 'mid',
      tags: ['tree', 'bst', 'inorder'],
      time: 'O(n)',
      space: 'O(h)',
      short: 'بررسی کن درخت دودویی یک BST معتبر است یا نه: همه‌ی زیردرخت چپ کوچک‌تر و زیردرخت راست بزرگ‌تر از گره باشند.',
      problem: '<p>ریشه‌ی یک درخت دودویی را داری. اگر BST معتبر باشد <code>true</code> برگردان. شرط BST: برای هر گره، همه‌ی مقادیر زیردرخت چپش اکیداً کوچک‌تر و همه‌ی مقادیر زیردرخت راستش اکیداً بزرگ‌تر از آن باشند.</p><p>مثال: <code>[2, 1, 3]</code> ← <code>true</code>؛ <code>[5, 1, 4, null, null, 3, 6]</code> ← <code>false</code> (4 در زیردرخت راست 5 است ولی <code>4 &lt; 5</code>).</p>',
      idea: '<p>تله‌ی کلاسیک: فقط مقایسه‌ی گره با فرزندان مستقیم کافی نیست. شرط BST یک شرط <strong>بازه‌ای</strong> است: هر گره باید در بازه‌ای از مقادیر مجاز باشد که از اجدادش به ارث می‌برد. ریشه در بازه‌ی <code>(-∞, +∞)</code> است؛ وقتی به چپ می‌رویم کران بالا برابر مقدار گره می‌شود و وقتی به راست می‌رویم کران پایین. پس تابع را با <code>(low, high)</code> صدا می‌زنیم و اگر <code>node.val &lt;= low</code> یا <code>node.val &gt;= high</code> بود <code>false</code> برمی‌گردانیم. راه دوم و خیلی تمیز: <strong>پیمایش inorder</strong> یک BST باید اکیداً صعودی باشد؛ کافی است در حین inorder مقدار قبلی را نگه داری و بررسی کنی <code>prev &lt; curr</code>. هر دو <code>O(n)</code> زمان دارند.</p>',
      steps: [
        'تابع <code>isValid(node, low = -Infinity, high = Infinity)</code> بنویس.',
        'اگر <code>node === null</code> بود <code>true</code> برگردان.',
        'اگر <code>node.val &lt;= low</code> یا <code>node.val &gt;= high</code> بود <code>false</code> برگردان (تساوی هم نامعتبر است چون BST معمولاً اکید است).',
        'چپ را با بازه‌ی <code>(low, node.val)</code> و راست را با <code>(node.val, high)</code> بررسی کن؛ حاصل هر دو را <code>&amp;&amp;</code> کن.',
        'نسخه‌ی inorder: تا وقتی پشته/گره داریم، چپ‌ها را برو؛ مقدار فعلی باید از مقدار قبلی بزرگ‌تر باشد؛ بعد به راست برو.'
      ],
      pseudo: `function isValidBST(node, low = null, high = null):   // null = no bound
    if node == null: return true
    if (low != null and node.val <= low) or (high != null and node.val >= high):
        return false
    return isValidBST(node.left, low, node.val) and
           isValidBST(node.right, node.val, high)`,
      js: `function isValidBST(node, low = null, high = null) {   // null یعنی بدون کران
  if (!node) return true;
  if (low !== null && node.val <= low) return false;
  if (high !== null && node.val >= high) return false;
  return isValidBST(node.left, low, node.val) &&
         isValidBST(node.right, node.val, high);
}

// نسخه‌ی inorder (تکراری‌نشدن مقدارها را با prev چک می‌کند)
function isValidBSTInorder(root) {
  const stack = [];
  let curr = root;
  let prev = null;   // null یعنی هنوز مقداری ندیده‌ایم
  while (curr || stack.length) {
    while (curr) { stack.push(curr); curr = curr.left; }
    curr = stack.pop();
    if (prev !== null && curr.val <= prev) return false;
    prev = curr.val;
    curr = curr.right;
  }
  return true;
}

const ok = { val: 2, left: { val: 1 }, right: { val: 3 } };
const bad = {
  val: 5,
  left: { val: 1 },
  right: { val: 4, left: { val: 3 }, right: { val: 6 } },
};
isValidBST(ok);            // true
isValidBST(bad);           // false
isValidBSTInorder(bad);    // false
isValidBST({ val: 1, right: { val: 1 } });  // false (duplicates)
isValidBST({ val: -Infinity });             // true (کران null است، نه -Infinity)`,
      complexity: '<p>هر گره یک بار بازدید می‌شود: زمان <code>O(n)</code>. در نسخه‌ی بازگشتی حافظه <code>O(h)</code> برای پشته است (بدترین حالت <code>O(n)</code> برای درخت کج) و در نسخه‌ی inorder حلقه‌ای هم <code>O(h)</code>. اگر فقط فرزندان مستقیم را چک کنی، هم زمان هنوز <code>O(n)</code> است ولی جواب غلط می‌دهد؛ همیشه نمونه‌ی نقض <code>[5,1,4,null,null,3,6]</code> را با خودت مثال بزن.</p>',
      trace: '<p>درخت <code>5(1, 4(3,6))</code>:</p><ul><li>ریشه 5 در <code>(-∞, ∞)</code> مجاز است. چپ با بازه‌ی <code>(-∞, 5)</code> بررسی می‌شود: گره 1 مجاز است.</li><li>راست با بازه‌ی <code>(5, ∞)</code> بررسی می‌شود: گره 4 در این بازه نیست (<code>4 &lt;= 5</code>) ← <code>false</code>.</li><li>نسخه‌ی inorder: ترتیب <code>[1, 5, 3, 4, 6]</code> است؛ <code>3 &lt; 5</code> ← <code>false</code>.</li></ul>',
      pitfalls: [
        'مقایسه‌ی فقط گره با فرزند چپ و راست مستقیم ← نمونه‌ی <code>[5,1,4,null,null,3,6]</code> را قبول می‌کند ولی BST نیست.',
        'رعایت نکردن اکید بودن: <code>left &lt; node &lt; right</code>؛ مقدار تکراری در BST استاندارد مجاز نیست. اگر صورت مسئله تکرار را مجاز دانست، شرط را تغییر بده.',
        'کران اولیه را عددی نگیر: <code>Number.MIN_SAFE_INTEGER</code> و <code>MAX_SAFE_INTEGER</code> برای مقدارهای بزرگ‌تر جواب غلط می‌دهند و <code>±Infinity</code> هم امن نیست، چون اگر خود مقدار گره <code>-Infinity</code> یا <code>Infinity</code> باشد رد می‌شود (تک‌گره‌ی <code>-Infinity</code> در نسخه‌ی کران‌دار غلط <code>false</code> می‌گیرد). کران را <code>null</code> بگیر یعنی «بدون کران»؛ در نسخه‌ی inorder هم <code>prev</code> را با <code>null</code> شروع کن.',
        'در نسخه‌ی inorder، مقدار <code>prev</code> را به‌روز نکردن ← مقایسه‌ها همه با یک مقدار انجام می‌شود.',
        'درخت خالی: تعریف می‌شود BST معتبر است ← <code>true</code>.'
      ],
      variants: [
        '<strong>Kth Smallest Element in a BST:</strong> inorder حلقه‌ای؛ به شمارنده‌ی k برس و همان لحظه برگردان؛ <code>O(h + k)</code> زمان و <code>O(h)</code> حافظه.',
        '<strong>LCA in BST:</strong> با مقایسه‌ی مقادیر پایین برو؛ الگوریتم بعدی.',
        '<strong>Convert Sorted Array to BST:</strong> میانه‌ی آرایه ریشه، بازگشتی چپ و راست؛ <code>O(n)</code>.',
        '<strong>Recover BST / Trim BST / Insert into BST:</strong> با بازه‌ها و inorder کار می‌کنند.',
        '<strong>BST Iterator:</strong> پشته‌ی inorder برای next/nextO(1) amortized.'
      ]
    },
    {
      slug: 'lowest-common-ancestor',
      title: 'Lowest Common Ancestor — نزدیک‌ترین جد مشترک',
      en: 'Lowest Common Ancestor of a Binary Tree / BST',
      lvl: 'mid',
      tags: ['tree', 'bst', 'recursion'],
      time: 'O(n) / O(h)',
      space: 'O(h) / O(1)',
      short: 'برای دو گره p و q در درخت، پایین‌ترین گرهی را پیدا کن که جد هر دو است.',
      problem: '<p>ریشه‌ی یک درخت دودویی و دو گره <code>p</code> و <code>q</code> را داری و تضمین شده هر دو در درخت‌اند (بدون این تضمین، الگوریتم جواب غلطِ ظاهراً معقول می‌دهد). <strong>LCA</strong> یا نزدیک‌ترین جد مشترک، پایین‌ترین گرهی است که هم <code>p</code> و هم <code>q</code> در زیردرخت‌های آن هستند (یک گره جد خودش هم حساب می‌شود).</p><ul><li>درخت عمومی: ریشه 3 با فرزندان 5 (فرزندان 6، 2 (فرزندان 7، 4)) و 1 (فرزندان 0، 8). با <code>p = 5</code> و <code>q = 1</code> ← جواب <code>3</code>.</li><li>در BST: درخت <code>6(2(0,4(3,5)), 8(7,9))</code> با <code>p=2</code> و <code>q=8</code> ← جواب <code>6</code>.</li></ul>',
      idea: '<p>برای <strong>BST</strong> خیلی راحت است: چون چپ همه‌چیز کوچک‌تر و راست همه‌چیز بزرگ‌تر است، از ریشه پایین می‌رویم؛ اگر هم <code>p</code> و هم <code>q</code> از گره فعلی کوچک‌تر بودند به چپ می‌رویم، اگر هر دو بزرگ‌تر بودند به راست، و وگرنه این گره همان جد مشترک است (یکی در چپ و یکی در راست یا یکی برابر خود گره). این <code>O(h)</code> است و با حلقه <code>O(1)</code> حافظه.</p><p>برای <strong>درخت دودویی عمومی</strong>، از پایین به بالا فکر کن: در گره فعلی، اگر خودش <code>p</code> یا <code>q</code> باشد یا <code>null</code> باشد، همان را برگردان؛ وگرنه LCA را در زیردرخت چپ و راست دنبال کن. اگر هر دو طرف نتیجه‌ی غیرnull دادند یعنی <code>p</code> و <code>q</code> در دو زیردرخت جدا هستند و گره فعلی LCA است. اگر فقط یک طرف نتیجه داد، جواب همان طرف است. هر گره یک بار بازدید می‌شود: <code>O(n)</code> زمان و <code>O(h)</code> حافظه‌ی پشته.</p>',
      steps: [
        '<strong>BST:</strong> <code>node = root</code>؛ تا وقتی node غیرnull است: اگر هم p و هم q کوچک‌تر از node هستند <code>node = node.left</code>؛ اگر هر دو بزرگ‌ترند <code>node = node.right</code>؛ وگرنه <code>node</code> را برگردان.',
        '<strong>درخت عمومی:</strong> اگر <code>root</code> برابر null یا p یا q بود، <code>root</code> را برگردان.',
        'LCA را در زیردرخت چپ و راست حساب کن.',
        'اگر هر دو غیرnull بودند، <code>root</code> را برگردان؛ وگرنه <code>left || right</code>.'
      ],
      pseudo: `// BST version
function lowestCommonAncestorBST(root, p, q):
    node = root
    while node != null:
        if p.val < node.val and q.val < node.val:
            node = node.left
        else if p.val > node.val and q.val > node.val:
            node = node.right
        else:
            return node
    return null

// general binary tree version
function lowestCommonAncestor(root, p, q):
    if root == null or root == p or root == q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    if left != null and right != null: return root
    return left if left != null else right`,
      js: `function lowestCommonAncestorBST(root, p, q) {
  let node = root;
  while (node) {
    if (p.val < node.val && q.val < node.val) node = node.left;
    else if (p.val > node.val && q.val > node.val) node = node.right;
    else return node;
  }
  return null;
}

function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
}

// BST sample: 6(2(0,4(3,5)), 8(7,9))
const bst = {
  val: 6,
  left: { val: 2, left: { val: 0 }, right: { val: 4, left: { val: 3 }, right: { val: 5 } } },
  right: { val: 8, left: { val: 7 }, right: { val: 9 } },
};
const p1 = bst.left;                 // node 2
const q1 = bst.right;                // node 8
lowestCommonAncestorBST(bst, p1, q1).val;   // 6
lowestCommonAncestor(bst, p1, q1).val;      // 6

// general tree sample: 3(5(6,2(7,4)), 1(0,8))
const root = {
  val: 3,
  left: { val: 5, left: { val: 6 }, right: { val: 2, left: { val: 7 }, right: { val: 4 } } },
  right: { val: 1, left: { val: 0 }, right: { val: 8 } },
};
const p2 = root.left;                // node 5
const q2 = root.right;               // node 1
lowestCommonAncestor(root, p2, q2).val;     // 3
lowestCommonAncestor(root, p2, root.left.right).val;  // 5`,
      complexity: '<p>درخت عمومی: هر گره حداکثر یک بار بازدید می‌شود و در بدترین حالت <code>O(n)</code> زمان و <code>O(h)</code> حافظه‌ی پشته دارد. BST: فقط یک مسیر از ریشه به پایین طی می‌شود؛ <code>O(h)</code> زمان (متعادل <code>O(log n)</code>، کج <code>O(n)</code>) و با نسخه‌ی حلقه‌ای <code>O(1)</code> حافظه.</p>',
      trace: '<p>BST <code>6(2(0,4(3,5)), 8(7,9))</code>، <code>p=2</code>، <code>q=8</code>:</p><ul><li><code>node=6</code>: <code>2 &lt; 6</code> ولی <code>8 &gt; 6</code> ← نه هر دو کوچک‌ترند نه هر دو بزرگ‌تر ← جواب <code>6</code>.</li></ul><p>درخت عمومی <code>3(5(6,2(7,4)), 1(0,8))</code>، <code>p=5</code>، <code>q=1</code>:</p><ul><li><code>lca(3)</code> خودش p یا q نیست؛ در چپ (زیردرخت 5) تابع <code>lca(5)</code> مقدار 5 را برمی‌گرداند؛ در راست (زیردرخت 1) مقدار 1 را؛ هر دو غیرnull ← جواب <code>3</code>.</li><li>اگر <code>q</code> گره 4 بود: سمت چپ 5 برمی‌گردد، سمت راست null؛ پس جواب 5 است.</li></ul>',
      pitfalls: [
        'استفاده از الگوریتم BST روی درخت عمومی ← جواب غلط؛ اول صورت مسئله را بخوان که BST است یا نه.',
        'مقایسه‌ی <code>root.val === p.val</code> به جای <code>root === p</code> در درخت عمومی: مقدارها می‌توانند تکراری باشند؛ گره‌ها با مرجع مقایسه شوند. (در صورت مسئله‌ی BST با مقادیر یکتا، مقایسه‌ی مقدار هم مشکلی ندارد.)',
        'فراموش کردن اینکه ممکن است یکی از گره‌ها جد خودش باشد (<code>p === root</code> ← همان گره جواب است).',
        'در BST شرط‌های <code>&lt;</code> و <code>&gt;</code> را با پرش از حالت «یکی چپ یکی راست» ننوشتن ← باید در حالت بعدی <code>return node</code> انجام شود.',
        '<strong>پیش‌شرط حیاتی:</strong> هر دو گره باید واقعاً در درخت باشند؛ صورت مسئله معمولاً همین را تضمین می‌کند و باید در مصاحبه صریح بگویی. اگر یکی نباشد، الگوریتم خطا نمی‌دهد بلکه جواب ظاهراً معقول ولی غلط برمی‌گرداند: در درخت <code>3(5,1)</code> با <code>q</code> خارج از درخت خروجی 5 می‌شود و در نسخه‌ی BST با مقدار ناموجود ممکن است ریشه برگردد. اگر تضمین نبود، اول حضور هر دو را بررسی کن (پرچم found) و در نبودنشان <code>null</code> برگردان.'
      ],
      variants: [
        '<strong>LCA with Parent Pointers:</strong> دو مسیر تا ریشه را بساز و از انتها اولین گره مشترک را پیدا کن؛ <code>O(h)</code> زمان و حافظه.',
        '<strong>Distance Between Two Nodes:</strong> <code>depth(p) + depth(q) - 2 × depth(lca)</code>؛ با یک DFS عمق‌ها را حساب کن.',
        '<strong>LCA of Deepest Leaves:</strong> هم‌زمان با بازگشت ارتفاع و LCA را نگه دار.',
        '<strong>Lowest Common Ancestor of a BST II:</strong> با اشاره‌گر والد و بدون دسترسی به ریشه؛ از p و q به سمت بالا برو.',
        '<strong>Range Minimum Query در Euler Tour:</strong> برای پاسخ‌های زیاد، LCA را به RMQ تبدیل کن؛ سؤال سینیور.'
      ]
    },
    {
      slug: 'diameter-of-tree',
      title: 'Diameter of Binary Tree — قطر درخت',
      en: 'Diameter of Binary Tree',
      lvl: 'mid',
      tags: ['tree', 'postorder', 'dfs'],
      time: 'O(n)',
      space: 'O(h)',
      short: 'طول (تعداد یال‌های) بلندترین مسیر بین هر دو گره در درخت را پیدا کن؛ این مسیر لزوماً از ریشه نمی‌گذرد.',
      problem: '<p>ریشه‌ی یک درخت دودویی را داری. <strong>قطر</strong> درخت، طول بلندترین مسیر بین هر دو گره است که بر حسب <em>تعداد یال‌ها</em> سنجیده می‌شود. این مسیر ممکن است از ریشه نگذرد.</p><p>مثال: درخت <code>1(2(4,5), 3)</code> ← بلندترین مسیر 4 ← 2 ← 1 ← 3 (یا 5 ← 2 ← 1 ← 3) با طول <code>3</code>.</p>',
      idea: '<p>برای هر گره، بلندترین مسیری که از آن می‌گذرد از «بلندترین عمق در زیردرخت چپ + بلندترین عمق در زیردرخت راست» می‌آید. اگر تابع بازگشتی ما ارتفاع هر زیردرخت را برگرداند (تعداد یال‌ها یا گره‌ها تا پایین‌ترین برگ)، در همان پیمایش postorder می‌توانیم در هر گره <code>leftHeight + rightHeight</code> را حساب کنیم و بیشینه‌ی کلی را به‌روز کنیم. به این ترتیب به جای محاسبه‌ی ارتفاع برای هر گره به صورت جداگانه (<code>O(n²)</code>)، در یک عبور <code>O(n)</code> کار انجام می‌شود. باید تصمیم بگیریم ارتفاع را با یال بشماریم یا گره: اگر در هر گره <code>1 + max(left, right)</code> برگردانیم (گره‌شمار) و قطر را <code>left + right</code> بگیریم، قطر بر حسب یال درست درمی‌آید (چون <code>left</code> و <code>right</code> هر کدام تعداد گره‌های یک طرف منهای یک‌اند).</p>',
      steps: [
        'یک متغیر <code>best = 0</code> در بسته‌ی تابع نگه دار.',
        'تابع <code>height(node)</code> بنویس: اگر null بود صفر برگردان.',
        '<code>left = height(node.left)</code> و <code>right = height(node.right)</code> را حساب کن.',
        '<code>best = Math.max(best, left + right)</code> را به‌روز کن.',
        'ارتفاع این گره را برگردان: <code>1 + Math.max(left, right)</code> (گره‌شمار).',
        'در پایان <code>height(root)</code> را صدا بزن و <code>best</code> را برگردان.'
      ],
      pseudo: `function diameterOfBinaryTree(root):
    best = 0
    function height(node):
        if node == null: return 0
        left = height(node.left)
        right = height(node.right)
        best = max(best, left + right)     // path through this node
        return 1 + max(left, right)        // height in nodes
    height(root)
    return best`,
      js: `function diameterOfBinaryTree(root) {
  let best = 0;
  function height(node) {
    if (!node) return 0;
    const left = height(node.left);
    const right = height(node.right);
    best = Math.max(best, left + right);
    return 1 + Math.max(left, right);
  }
  height(root);
  return best;
}

const tree = {
  val: 1,
  left: { val: 2, left: { val: 4 }, right: { val: 5 } },
  right: { val: 3 },
};
diameterOfBinaryTree(tree);             // 3  (4-2-1-3 or 5-2-1-3)
diameterOfBinaryTree({ val: 1, left: { val: 2 } });  // 1
diameterOfBinaryTree(null);             // 0
diameterOfBinaryTree({ val: 1 });       // 0`,
      complexity: '<p>هر گره یک بار در پیمایش postorder بازدید می‌شود: زمان <code>O(n)</code> و حافظه‌ی <code>O(h)</code> برای پشته‌ی بازگشت. راه ساده‌ای که برای هر گره ارتفاع را جدا حساب می‌کند <code>O(n²)</code> در بدترین حالت است؛ در مصاحبه اول آن را نام ببر و بعد این راه یک‌عبوری را توضیح بده.</p>',
      trace: '<p>درخت <code>1(2(4,5), 3)</code>:</p><ul><li><code>height(4) = 1</code>، <code>height(5) = 1</code>؛ در گره 2: <code>best = max(0, 1+1) = 2</code>؛ ارتفاع 2 برابر <code>1 + max(1,1) = 2</code>.</li><li><code>height(3) = 1</code>؛ در گره 1: <code>best = max(2, 2+1) = 3</code>؛ ارتفاع 1 برابر 3.</li><li>خروجی <code>best = 3</code>.</li></ul>',
      pitfalls: [
        'شمردن گره به جای یال (یا برعکس): مسیر <code>4→2→1→3</code> سه یال و چهار گره دارد؛ صورت مسئله را دقیق بخوان و بگو کدام را حساب می‌کنی.',
        'محاسبه‌ی قطر فقط از ریشه (یعنی <code>height(left) + height(right)</code> فقط برای ریشه) ← مسیر بهینه ممکن است کاملاً در یک زیردرخت باشد؛ <code>best</code> باید در همه‌ی گره‌ها به‌روز شود.',
        'تعریف تابع بازگشتی که هم ارتفاع و هم قطر را برمی‌گرداند بدون متغیر بیرونی؛ با زوج <code>[height, diameter]</code> هم می‌شود ولی کد طولانی‌تر می‌شود؛ هر دو درست‌اند.',
        'درخت کج و عمق زیاد ← پشته؛ نسخه‌ی تکراری با پشته‌ی صریح و پیمایش postorder را بلد باش.',
        'درخت خالی یا تک‌گرهی ← قطر صفر است.'
      ],
      variants: [
        '<strong>Balanced Binary Tree:</strong> در همان بازگشت اگر اختلاف <code>|left - right| &gt; 1</code> بود <code>-1</code> برگردان و زودتر قطع کن؛ <code>O(n)</code>.',
        '<strong>Maximum Path Sum in a Binary Tree:</strong> مقادیر گره‌ها (حتی منفی)؛ هر طرف فقط اگر مثبت بود در مسیر شرکت می‌کند: <code>gain = max(0, left) + max(0, right) + node.val</code> و بازگشت <code>node.val + max(0, left, right)</code>.',
        '<strong>Longest ZigZag Path:</strong> دو حالت جهت چپ/راست را در بازگشت نگه دار.',
        '<strong>Diameter of N-ary Tree / Longest Univalue Path:</strong> همان ایده‌ی دو بلندترین شاخه‌ها با شرط‌های اضافه.',
        '<strong>مقایسه با قطر با گره‌شمار:</strong> اگر خواستند تعداد گره‌های مسیر، جواب <code>diameter + 1</code> است (برای درخت غیرخالی).'
      ]
    },
    {
      slug: 'serialize-tree',
      title: 'Serialize و Deserialize درخت دودویی',
      en: 'Serialize and Deserialize Binary Tree',
      lvl: 'senior',
      tags: ['tree', 'design', 'dfs'],
      time: 'O(n)',
      space: 'O(n)',
      short: 'درخت را به رشته تبدیل کن و از همان رشته دوباره درخت را بساز؛ هر دو در O(n).',
      problem: '<p>دو تابع طراحی کن: <code>serialize(root)</code> که درخت دودویی را به یک رشته تبدیل می‌کند و <code>deserialize(data)</code> که از آن رشته دقیقاً همان ساختار درخت را برمی‌گرداند. قالب دقیق رشته مهم نیست؛ فقط باید خودت بتوانی برگردانی و برای هر درختی یکتا باشد. مقدار گره‌ها در کد این صفحه با <code>JSON.stringify</code> توکن می‌شوند، پس رشته، عدد و هر مقدار JSON‌پذیر دیگر بدون تغییر نوع برمی‌گردد.</p>',
      idea: '<p>یک قالب ساده و در عین حال کامل: <strong>پیمایش preorder با علامت تهی</strong>. هر گره را به صورت توکن <code>JSON.stringify(val)</code> و هر جای خالی (<code>null</code>) را با علامت <code>#</code> در یک آرایه‌ی توکن می‌نویسیم و در پایان با newline به هم وصل می‌کنیم. JSON بودن توکن مهم است: با توکن خام، مقدار رشته‌ای <code>\'abc\'</code> هنگام بازسازی <code>NaN</code> می‌شد، <code>\'12\'</code> به عدد 12 تبدیل می‌شد، <code>\'#\'</code> کل درخت را گم می‌کرد و مقدار حاوی کاما ساختار را می‌شکست. چرا این قالب کافی است؟ چون preorder ترتیب «ریشه، چپ، راست» است و با داشتن علامت <code>#</code> برای تهی، مرز زیردرخت‌ها مشخص است. در بازسازی هم توکن‌ها را از اول می‌خوانیم: اگر <code>#</code> بود <code>null</code>؛ وگرنه گره‌ای با آن مقدار بساز، بعد <em>به ترتیب</em> زیردرخت چپ و راست را با ادامه‌ی توکن‌ها بساز. یک شمارنده‌ی مشترک (<code>index</code>) نشان می‌دهد کجا هستیم. ساختن رشته با الحاق پشت سر هم در بازگشت در بدترین حالت <code>O(n²)</code> می‌شود؛ پس توکن‌ها را در آرایه جمع کن و یک بار <code>join</code> بزن.</p>',
      steps: [
        '<code>serialize</code>: آرایه‌ی <code>tokens</code> بساز؛ تابع <code>walk(node)</code> بنویس: اگر null بود <code>"#"</code> اضافه کن؛ وگرنه <code>JSON.stringify(node.val)</code> را اضافه کن، بعد <code>walk(node.left)</code> و <code>walk(node.right)</code>.',
        'در پایان <code>tokens.join(\'\\n\')</code> را برگردان (newline جداکننده‌ی امنی است، چون داخل توکن JSON به صورت literal نمی‌آید).',
        '<code>deserialize</code>: اگر رشته خالی بود <code>null</code> برگردان؛ <code>tokens = data.split(",")</code> و <code>index = 0</code>.',
        'تابع <code>build()</code>: <code>token = tokens[index++]</code>؛ اگر توکن تمام شده بود خطا بده (ورودی ناقص)؛ اگر <code>#</code> بود null برگردان؛ گره‌ای با مقدار <code>JSON.parse(token)</code> بساز؛ <code>node.left = build()</code>؛ <code>node.right = build()</code>؛ گره را برگردان. در پایان هم چک کن همه‌ی توکن‌ها مصرف شده باشند، وگرنه ورودی اضافه/خراب است.',
        '<code>build()</code> را صدا بزن و نتیجه را برگردان.'
      ],
      pseudo: `function serialize(root):
    tokens = []
    function walk(node):
        if node == null:
            tokens.append("#")
            return
        tokens.append(string(node.val))
        walk(node.left)
        walk(node.right)
    walk(root)
    return join(tokens, "\n")

function deserialize(data):
    if data == "": return null
    tokens = split(data, ",")
    index = 0                        // shared mutable counter
    function build():
        token = tokens[index]; index = index + 1
        if token == "#": return null
        node = new TreeNode(number(token))
        node.left = build()
        node.right = build()
        return node
    return build()`,
      js: `function serialize(root) {
  const tokens = [];
  function walk(node) {
    if (!node) { tokens.push('#'); return; }
    tokens.push(JSON.stringify(node.val));   // نوع مقدار حفظ شود
    walk(node.left);
    walk(node.right);
  }
  walk(root);
  return tokens.join('\\n');   // جداکننده newline: داخل توکن JSON هرگز literal نمی‌آید
}

function deserialize(data) {
  if (!data) return null;
  const tokens = data.split('\\n');
  let index = 0;
  function build() {
    const token = tokens[index++];
    if (token === undefined) throw new Error('ورودی ناقص است: توکن کم آمد');
    if (token === '#') return null;
    const node = { val: JSON.parse(token), left: null, right: null };
    node.left = build();
    node.right = build();
    return node;
  }
  const root = build();
  if (index !== tokens.length) throw new Error('ورودی خراب است: توکن اضافه مانده');
  return root;
}

const tree = {
  val: 1,
  left: { val: 2 },
  right: { val: 3, left: { val: 4 }, right: { val: 5 } },
};
const data = serialize(tree);
data;                          // '1\\n2\\n#\\n#\\n3\\n4\\n#\\n#\\n5\\n#\\n#'
const copy = deserialize(data);
copy.val;                      // 1
copy.right.left.val;           // 4
serialize(copy) === data;      // true
deserialize(serialize(null));  // null
serialize(null);               // '#'
deserialize(serialize({ val: 'a,b', left: { val: '#' } })).val;  // 'a,b'`,
      complexity: '<p>هر گره و هر اشاره‌گر تهی یک بار در serialize و یک بار در deserialize دیده می‌شود: زمان <code>O(n)</code> (با جمع کردن توکن‌ها در آرایه، نه الحاق مکرر رشته) و حافظه <code>O(n)</code> برای توکن‌ها، رشته و پشته‌ی بازگشت. اگر درخت خیلی کج باشد ممکن است پشته‌ی بازگشتی سرریز کند؛ نسخه‌ی تکرارشونده با پشته‌ی صریح هم ممکن است.</p>',
      trace: '<p>درخت <code>1(2, 3(4,5))</code>:</p><ul><li>walk: 1 ← چپ 2 ← تهی‌های 2 ← راست 3 ← چپ 4 ← تهی‌های 4 ← راست 5 ← تهی‌های 5.</li><li>توکن‌ها به ترتیب: <code>1, 2, #, #, 3, 4, #, #, 5, #, #</code> (در رشته‌ی نهایی با newline به هم وصل می‌شوند، چون کاما ممکن است داخل مقدار رشته‌ای باشد ولی newline literal داخل توکن JSON نمی‌آید).</li><li>بازسازی: 1 (گره)، بعد 2 (گره، دو فرزندش # #)، بعد 3 (گره)، 4 (گره، # #)، 5 (گره، # #) ← همان درخت.</li></ul>',
      pitfalls: [
        'فراموش کردن علامت تهی برای همه‌ی <code>null</code>ها ← ساختار درخت از رشته قابل بازیابی نیست.',
        'الحاق رشته در هر گام بازگشتی (<code>result += ...</code>) ← در بدترین حالت <code>O(n²)</code>؛ آرایه + <code>join</code> بهتر است.',
        'شمارنده‌ی <code>index</code> را به عنوان مقدار پاس بدهی نه مرجع؛ در جاوااسکریپت عدد اولیه کپی می‌شود و بازسازی به هم می‌ریزد. از متغیر بسته (closure) یا یک شیء <code>{ i: 0 }</code> استفاده کن.',
        'توکن خام برای مقدار عمومی امن نیست: رشته‌ی <code>\'abc\'</code> با <code>Number(token)</code> می‌شود <code>NaN</code>، <code>\'12\'</code> تغییر نوع می‌دهد، <code>\'#\'</code> با علامت تهی اشتباه گرفته می‌شود و کاما داخل مقدار توکن‌ها را می‌شکند. کد این صفحه برای همین هر مقدار را <code>JSON.stringify</code> می‌کند؛ محدودیتش این است که مقدار باید JSON‌پذیر باشد (undefined و تابع و BigInt نه). اگر صورت مسئله فقط اعداد متناهی تضمین می‌کند، توکن خام هم کافی است ولی آن دامنه را صریح بگو.',
        'برای BST می‌توان بدون علامت <code>#</code> و فقط با preorder سریال کرد (چون بازه‌ها مشخص‌اند)؛ برای درخت عمومی این کار کافی نیست.',
        'رشته‌ی خالی: <code>deserialize("")</code> باید <code>null</code> بدهد؛ <code>serialize(null)</code> در نسخه‌ی بالا <code>"#"</code> می‌دهد و برگرداندنش <code>null</code> است.'
      ],
      variants: [
        '<strong>Serialize/Deserialize BST:</strong> فقط preorder کافی است؛ در بازسازی، مقادیر کوچک‌تر از ریشه در بازه‌ی چپ و بقیه راست؛ <code>O(n)</code>.',
        '<strong>Level-order Serialization:</strong> BFS با <code>#</code>؛ برای درخت‌های خیلی پهن ممکن است رشته‌ی بزرگ‌تری بسازد.',
        '<strong>N-ary Tree Serialization:</strong> برای هر گره تعداد فرزندان یا علامت پایان را ذخیره کن.',
        '<strong>سؤال ظالمانه:</strong> «اگر بخواهیم چند درخت را در یک رشته پشت سر هم ذخیره کنیم؟» ← طول پیشوندی یا جداکننده‌ی درخت‌ها؛ «اگر بخواهی سریال‌سازی را در حافظه‌ی O(1) اضافه انجام دهی؟» ← با تغییر پشته/اشاره‌گر درخت (تکنیک ترفندی).'
      ]
    },
    {
      slug: 'trie',
      title: 'Trie (درخت پیشوندی) — insert، search و startsWith',
      en: 'Implement Trie (Prefix Tree)',
      lvl: 'mid',
      tags: ['trie', 'design', 'string', 'hash map'],
      time: 'O(L) per op',
      space: 'O(total chars)',
      short: 'ساختار داده‌ی درخت پیشوندی برای ذخیره و جست‌وجوی سریع واژه‌ها: درج، جست‌وجوی کامل و بررسی پیشوند.',
      problem: '<p>کلاس <code>Trie</code> را پیاده کن:</p><ul><li><code>insert(word)</code>: واژه را در تری درج کن.</li><li><code>search(word)</code>: اگر واژه دقیقاً در تری باشد <code>true</code>.</li><li><code>startsWith(prefix)</code>: اگر واژه‌ای در تری با این پیشوند شروع شود <code>true</code>.</li></ul><p>مثال: <code>insert("apple")</code>؛ <code>search("apple") → true</code>؛ <code>search("app") → false</code>؛ <code>startsWith("app") → true</code>.</p>',
      idea: '<p>تری یک درخت چندشاخه است که هر یال آن یک کاراکتر را نشان می‌دهد. از ریشه شروع می‌کنیم و برای هر کاراکتر واژه، اگر فرزند متناظرش نبود می‌سازیم و پایین می‌رویم. در پایان واژه، پرچم <code>isEnd</code> گره را <code>true</code> می‌کنیم. برای <code>search</code> و <code>startsWith</code> فقط باید مسیر کاراکترها را طی کنیم؛ تفاوتشان این است که <code>search</code> در پایان باید <code>isEnd</code> را چک کند ولی <code>startsWith</code> نه. چون هر فرزند را با <code>Map</code> از کاراکتر به گره نگه می‌داریم، هر عملیات به طول واژه <code>L</code> زمان می‌گیرد و مستقل از تعداد واژه‌هاست. حافظه <code>O(تعداد کل کاراکترهای درج‌شده)</code> است؛ پیشوندهای مشترک فقط یک بار ذخیره می‌شوند.</p>',
      steps: [
        'گره‌ی تری: <code>{ children: new Map(), isEnd: false }</code>؛ در سازنده‌ی <code>Trie</code> یک گره‌ی ریشه بساز.',
        '<code>insert(word)</code>: <code>node = root</code>؛ برای هر کاراکتر: اگر در <code>node.children</code> نبود یک گره‌ی جدید بساز و ست کن؛ <code>node = node.children.get(ch)</code>. در پایان <code>node.isEnd = true</code>.',
        '<code>search(word)</code>: مسیر را طی کن؛ اگر در هر گام فرزند نبود <code>false</code>؛ در پایان <code>node.isEnd</code> را برگردان.',
        '<code>startsWith(prefix)</code>: دقیقاً مثل search مسیر را طی کن ولی در پایان <code>true</code> برگردان (اگر مسیر کامل طی شد).',
        'اختیاری: <code>delete(word)</code> با علامت‌گذاری و هرس گره‌های بی‌استفاده.'
      ],
      pseudo: `class TrieNode:
    children = empty map               // char -> TrieNode
    isEnd = false

class Trie:
    root = new TrieNode()

    insert(word):
        node = root
        for ch in word:
            if ch is not in node.children:
                node.children[ch] = new TrieNode()
            node = node.children[ch]
        node.isEnd = true

    search(word):
        node = root
        for ch in word:
            if ch is not in node.children: return false
            node = node.children[ch]
        return node.isEnd

    startsWith(prefix):
        node = root
        for ch in prefix:
            if ch is not in node.children: return false
            node = node.children[ch]
        return true`,
      js: `class TrieNode {
  constructor() {
    this.children = new Map();         // char -> TrieNode
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
      node = node.children.get(ch);
    }
    node.isEnd = true;
  }

  search(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) return false;
      node = node.children.get(ch);
    }
    return node.isEnd;
  }

  startsWith(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node.children.has(ch)) return false;
      node = node.children.get(ch);
    }
    return true;
  }
}

const trie = new Trie();
trie.insert('apple');
trie.search('apple');      // true
trie.search('app');        // false
trie.startsWith('app');    // true
trie.insert('app');
trie.search('app');        // true
trie.startsWith('ap');     // true
trie.startsWith('banana'); // false`,
      complexity: '<p>هر عملیات به طول واژه/پیشوند <code>L</code> وابسته است: <code>O(L)</code> زمان (عملیات <code>Map</code> میانگین <code>O(1)</code>) و حافظه‌ی کل <code>O(T)</code> که T مجموع طول واژه‌های درج‌شده است (در بدترین حالت بدون پیشوند مشترک). این در مقایسه با هش‌مپ برای جست‌وجوی پیشوندی مزیت دارد: هش‌مپ برای <code>startsWith</code> باید همه‌ی کلیدها را بررسی کند (<code>O(تعداد کلیدها × L)</code>)، ولی تری فقط مسیر پیشوند را طی می‌کند.</p>',
      trace: '<p>درج <code>"apple"</code>: ریشه ← <code>a</code> ← <code>p</code> ← <code>p</code> ← <code>l</code> ← <code>e</code> با <code>isEnd=true</code>.</p><ul><li><code>search("apple")</code>: مسیر کامل طی می‌شود و گره‌ی آخر <code>isEnd</code> دارد ← <code>true</code>.</li><li><code>search("app")</code>: مسیر <code>a-p-p</code> وجود دارد ولی گره‌ی <code>p</code> دوم <code>isEnd=false</code> ← <code>false</code>.</li><li><code>startsWith("app")</code>: مسیر وجود دارد ← <code>true</code>.</li><li>بعد از <code>insert("app")</code>، گره‌ی <code>p</code> دوم <code>isEnd=true</code> می‌شود و <code>search("app")</code> دیگر <code>true</code> است.</li></ul>',
      pitfalls: [
        'فراموش کردن <code>isEnd</code> ← <code>search</code> و <code>startsWith</code> یکی می‌شوند و <code>search("app")</code> بعد از درج <code>apple</code> غلط <code>true</code> می‌دهد.',
        'استفاده از یک پرچم در ریشه یا گره‌های میانی به جای گره‌ی پایانی.',
        'در <code>insert</code> اگر <code>children.set</code> را در همه‌ی مسیرها صدا بزنی ← گره‌های قبلی را بازنویسی می‌کنی و واژه‌های قبلی از بین می‌روند؛ فقط وقتی نبود بساز.',
        '<code>Map</code> به جای <code>Object</code> برای فرزندان: دلیلش کلید <code>__proto__</code> نیست، چون کلید اینجا همیشه یک کاراکتر است و هیچ‌وقت آن رشته نمی‌شود؛ دلیل واقعی این است که <code>Map</code> برای کلید دلخواه یونیکد تمیزتر است، اندازه و پیمایش آماده دارد و با پراپرتی‌های ارثی شیء قاطی نمی‌شود.',
        'واژه‌ی خالی: <code>insert("")</code> ریشه را <code>isEnd</code> می‌کند؛ <code>search("")</code> بعد از آن درست است ولی <code>startsWith("")</code> همیشه <code>true</code> است.',
        'حذف (delete) را در صورت سؤال اضافه کن: <code>isEnd=false</code> و برگرداندن گره‌های بی‌فرزند به سمت بالا.'
      ],
      variants: [
        '<strong>Word Search II:</strong> تری از واژه‌ها بساز و در شبکه‌ی حروف با بازگشت به عقب (backtracking) جست‌وجو کن؛ هرس با تری سرعت را زیاد می‌کند.',
        '<strong>Add and Search Word (wildcard ".") :</strong> در <code>search</code> اگر کاراکتر <code>.</code> بود همه‌ی فرزندان را بازگشتی امتحان کن.',
        '<strong>Autocomplete / Top K Words in Trie:</strong> در هر گره چند واژه‌ی پرتکرار یا فهرست فرزندان را نگه دار.',
        '<strong>Longest Common Prefix:</strong> تا وقتی گره فقط یک فرزند دارد پایین برو (روی تری ساخته‌شده از واژه‌ها).',
        '<strong>Replace Words / Map Sum Pairs:</strong> کاربردهای تری در مصاحبه‌های طراحی.'
      ]
    }
  ]
});
