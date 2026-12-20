/* الگوریتم‌های مصاحبه — دسته ۰۹: برنامه‌ریزی پویا، دسته ۱۰: حریصانه، دسته ۱۱: بیت‌ها و ریاضی */
(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'dp',
  icon: '🧮',
  title: 'برنامه‌ریزی پویا (DP)',
  desc: 'از فیبوناچی تا کوله‌پشتی، LIS، LCS، Edit Distance و Word Break. برای هر مسئله دو نسخه می‌بینی: بالا به پایین با حافظه (memo) و پایین به بالا با جدول (tabulation)؛ و یاد می‌گیری چطور حالت، رابطه و ترتیب پر کردن جدول را پیدا کنی.',
  items: [
    {
      slug: 'dp-fib',
      title: 'مبانی DP با فیبوناچی (و Climbing Stairs)',
      en: 'Fibonacci / Climbing Stairs (Dynamic Programming Intro)',
      lvl: 'junior',
      tags: ['dynamic programming', 'memoization', 'tabulation'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'با فیبوناچی یاد بگیر DP چیست: زیرمسئله‌های هم‌پوشان، حافظه‌گذاری، جدول و بهینه‌سازی حافظه تا O(1).',
      problem: '<p><code>F(0) = 0</code>، <code>F(1) = 1</code> و برای <code>n &gt; 1</code>: <code>F(n) = F(n-1) + F(n-2)</code>. عدد فیبوناچی nاُم را حساب کن. همین رابطه، جواب مسئله‌ی <strong>Climbing Stairs</strong> هم هست: برای بالا رفتن از پله‌ای که n پله دارد، هر بار ۱ یا ۲ پله می‌توانی بروی؛ چند راه وجود دارد؟ (پاسخ <code>F(n+1)</code> است.)</p><p>مثال: <code>fib(10) = 55</code>؛ <code>climbStairs(3) = 3</code> (۱+۱+۱، ۱+۲، ۲+۱).</p>',
      idea: '<p>بازگشت ساده‌ی <code>fib(n) = fib(n-1) + fib(n-2)</code> زیرمسئله‌ها را بی‌نهایت بار دوباره حساب می‌کند و <code>O(2ⁿ)</code> می‌شود. اینجا دو ویژگی DP را می‌بینی: <strong>زیرساختار بهینه</strong> (جواب مسئله از جواب زیرمسئله‌ها ساخته می‌شود) و <strong>زیرمسئله‌های هم‌پوشان</strong> (یک زیرمسئله چند بار لازم می‌شود). راه اول <strong>memoization</strong> است: نتیجه‌ی هر <code>n</code> را بعد از حساب کردن در یک آرایه/نگاشت ذخیره کن تا دفعه‌ی بعد فوری برگردانی. راه دوم <strong>tabulation</strong> است: از پایه شروع کن و جدول را به ترتیب پر کن؛ <code>dp[i] = dp[i-1] + dp[i-2]</code>. چون هر خانه فقط به دو خانه‌ی قبلی نیاز دارد، می‌توانی دو متغیر نگه داری و حافظه را به <code>O(1)</code> برسانی.</p>',
      steps: [
        '<strong>حالت:</strong> <code>dp[i]</code> = جواب برای i (اینجا عدد فیبوناچی iاُم).',
        '<strong>پایه:</strong> <code>dp[0] = 0</code>، <code>dp[1] = 1</code>.',
        '<strong>انتقال:</strong> برای <code>i</code> از 2 تا n: <code>dp[i] = dp[i-1] + dp[i-2]</code>.',
        '<strong>بهینه‌سازی حافظه:</strong> فقط <code>prev2 = dp[i-2]</code> و <code>prev1 = dp[i-1]</code> را نگه دار؛ در هر گام <code>cur = prev1 + prev2</code>، بعد <code>prev2 = prev1</code> و <code>prev1 = cur</code>.',
        '<strong>Climbing Stairs:</strong> پایه‌ها <code>ways(1)=1</code>، <code>ways(2)=2</code> (و <code>ways(0)=1</code> برای حالت خالی) و انتقال <code>ways(i) = ways(i-1) + ways(i-2)</code>؛ در کد زیر برای کوتاهی اگر <code>n &lt;= 2</code> بود همان <code>n</code> برگردانده می‌شود.',
        'در پایان جواب را برگردان.'
      ],
      pseudo: `// 1) top-down memoization
function fibMemo(n, memo = empty map):
    if n <= 1: return n
    if n in memo: return memo[n]
    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo)
    return memo[n]

// 2) bottom-up tabulation with O(1) space
function fib(n):
    if n <= 1: return n
    prev2 = 0; prev1 = 1
    for i from 2 to n:
        cur = prev1 + prev2
        prev2 = prev1
        prev1 = cur
    return prev1

function climbStairs(n):
    if n <= 2: return n
    prev2 = 1; prev1 = 2
    for i from 3 to n:
        cur = prev1 + prev2
        prev2 = prev1; prev1 = cur
    return prev1`,
      js: `// 1) naive recursion: O(2^n) — do NOT do this in interviews
function fibNaive(n) {
  if (n <= 1) return n;
  return fibNaive(n - 1) + fibNaive(n - 2);
}

// 2) top-down with memoization: O(n) time, O(n) space
function fibMemo(n, memo = new Map()) {
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);
  const value = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, value);
  return value;
}

// 3) bottom-up table: O(n) time, O(n) space
function fibTable(n) {
  if (n <= 1) return n;
  const dp = [0, 1];
  for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}

// 4) bottom-up with two variables: O(n) time, O(1) space
function fib(n) {
  if (n <= 1) return n;
  let prev2 = 0;
  let prev1 = 1;
  for (let i = 2; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}

fib(10);            // 55
fibTable(10);       // 55
fibMemo(10);        // 55

function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1, prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}
climbStairs(3);     // 3
climbStairs(5);     // 8`,
      complexity: '<p>بازگشت خام <code>O(φⁿ)</code> زمان دارد (φ نسبت طلایی؛ معمولاً شل‌تر <code>O(2ⁿ)</code> گفته می‌شود) و <code>O(n)</code> پشته. با memoization یا جدول: <code>O(n)</code> زمان و <code>O(n)</code> حافظه. با نسخه‌ی دو متغیره: <code>O(n)</code> زمان و <code>O(1)</code> حافظه. در مصاحبه این سه سطح را نام ببر و بگو چرا نسخه‌ی خام کند است.</p>',
      trace: '<p>فیبوناچی از پایه: <code>F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8, F(7)=13, F(8)=21, F(9)=34, F(10)=55</code>.</p><p><code>fib(5)</code> با دو متغیر: <code>prev2=0, prev1=1</code> ← i=2: cur=1؛ i=3: cur=2؛ i=4: cur=3؛ i=5: cur=5 ← خروجی 5.</p>',
      pitfalls: [
        'استفاده از بازگشت خام در مصاحبه ← درخواست <code>fib(50)</code> عملاً هیچ‌وقت تمام نمی‌شود؛ حتماً memo یا جدول.',
        'فراموش کردن حالت‌های پایه (<code>n = 0</code> و <code>n = 1</code>) یا شرط منفی؛ در صورت مسئله معمولاً <code>n &gt;= 0</code> است.',
        'در memo با آرایه، چک <code>if (memo[n])</code> برای فیبوناچی جواب غلط نمی‌دهد، چون حالت‌های پایه قبل از memo بررسی می‌شوند و تنها مقدار صفر <code>fib(0)</code> است؛ حداکثر همان یک بار دوباره حساب می‌شود. با این حال سنتینل روشن (<code>-1</code> یا <code>null</code>) یا <code>Map</code> خواناتر است، مخصوصاً وقتی صفر جواب معتبر زیرمسئله‌های دیگر هم هست.',
        'مقدار اولیه‌ی <code>prev2/prev1</code> در نسخه‌ی <code>O(1)</code> را اشتباه گذاشتن؛ برای فیبوناچی <code>0,1</code> و برای climbing stairs <code>1,2</code>.',
        'عمق بازگشت در memo برای n خیلی بزرگ (مثلاً ۱۰⁵) ← ممکن است پشته سرریز کند؛ نسخه‌ی حلقه‌ای امن است.',
        'اعداد فیبوناچی از <code>n = 79</code> به بعد از محدوده‌ی دقیق <code>Number</code> جاوااسکریپت بیرون می‌زنند؛ اگر مسئله گفت «جواب در محدوده‌ی ۳۲بیتی» مشکلی نیست، وگرنه باید از <code>BigInt</code> یا ماژول استفاده کنی.'
      ],
      variants: [
        '<strong>Climbing Stairs:</strong> دقیقاً فیبوناچی با پایه‌های متفاوت؛ هر بار ۱ یا ۲ پله.',
        '<strong>Min Cost Climbing Stairs:</strong> <code>dp[i] = cost[i] + min(dp[i-1], dp[i-2])</code>.',
        '<strong>Tribonacci:</strong> سه جمله‌ی قبلی؛ همان الگو با سه متغیر.',
        '<strong>House Robber:</strong> انتخاب عضوهای غیرمجاور؛ الگوریتم بعدی در همین دسته.',
        '<strong>Decode Ways / Jump Game:</strong> شمارش راه‌ها روی رشته/آرایه با انتقال‌های شرطی.',
        '<strong>فیبوناچی با ضرب ماتریسی:</strong> <code>O(log n)</code>؛ برای مصاحبه‌ی سینیور به عنوان بهبود جالب.'
      ]
    },
    {
      slug: 'house-robber',
      title: 'House Robber — دزدی از خانه‌ها (انتخاب غیرمجاور)',
      en: 'House Robber',
      lvl: 'junior',
      tags: ['dynamic programming', '1d dp'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'از یک آرایه، بیشترین مجموع را با این شرط بردار که دو عضو مجاور هم انتخاب نشوند.',
      problem: '<p>در خیابانی <code>n</code> خانه با مبلغ <code>nums[i]</code> داری. نمی‌توانی از دو خانه‌ی مجاور هم‌زمان دزدی کنی (زنگ هشدار). بیشترین مبلغی که می‌توانی جمع کنی را برگردان.</p><p>مثال: <code>[2, 7, 9, 3, 1]</code> ← خانه‌های 0، 2 و 4 ← <code>2 + 9 + 1 = 12</code>.</p>',
      idea: '<p>برای هر خانه دو انتخاب داری: یا از آن دزدی نمی‌کنی (پس بهترین تا خانه‌ی قبلی را داری) یا دزدی می‌کنی (پس خانه‌ی قبلی ممنوع است و باید بهترین تا دو خانه‌ی قبل را بگیری). پس <code>dp[i] = max(dp[i-1], dp[i-2] + nums[i])</code>. این همان DP یک‌بعدی است که فقط به دو حالت قبل نیاز دارد؛ چون <code>dp[i-1]</code> و <code>dp[i-2]</code> را در دو متغیر نگه می‌داریم، حافظه <code>O(1)</code> می‌شود. دقت کن که این مسئله «پنجره‌ی لغزان ساده» نیست چون تصمیم‌های دورتر هم مهم‌اند؛ ولی «بهترین تا i-1» و «بهترین تا i-2» همه‌چیز را خلاصه می‌کنند.</p>',
      steps: [
        'اگر آرایه خالی بود صفر برگردان.',
        '<code>prev2 = 0</code> (بهترین جواب تا دو خانه قبل) و <code>prev1 = 0</code> (بهترین جواب تا خانه‌ی قبل) قرار بده.',
        'برای هر <code>money</code> در آرایه: <code>current = Math.max(prev1, prev2 + money)</code> (یا خانه را بردار یا نگیر).',
        '<code>prev2 = prev1</code> (به‌روزرسانی برای گام بعد) و <code>prev1 = current</code>.',
        'در پایان <code>prev1</code> را برگردان.'
      ],
      pseudo: `function rob(nums):
    prev2 = 0                        // best up to i - 2
    prev1 = 0                        // best up to i - 1
    for money in nums:
        current = max(prev1, prev2 + money)
        prev2 = prev1
        prev1 = current
    return prev1`,
      js: `function rob(nums) {
  let prev2 = 0;        // best using houses up to i - 2
  let prev1 = 0;        // best using houses up to i - 1
  for (const money of nums) {
    const current = Math.max(prev1, prev2 + money);
    prev2 = prev1;
    prev1 = current;
  }
  return prev1;
}

rob([2, 7, 9, 3, 1]);    // 12  (2 + 9 + 1)
rob([1, 2, 3, 1]);       // 4   (1 + 3)
rob([5]);                // 5
rob([]);                 // 0

// House Robber II: خانه‌ها دایره‌ای‌اند (خانه‌ی اول و آخر مجاورند)
function robCircular(nums) {
  if (nums.length === 1) return nums[0];
  const robRange = (arr) => {
    let prev2 = 0, prev1 = 0;
    for (const money of arr) {
      const current = Math.max(prev1, prev2 + money);
      prev2 = prev1;
      prev1 = current;
    }
    return prev1;
  };
  return Math.max(
    robRange(nums.slice(1)),              // skip first house
    robRange(nums.slice(0, -1))           // skip last house
  );
}
robCircular([2, 3, 2]);           // 3
robCircular([1, 2, 3, 1]);        // 4`,
      complexity: '<p>هر خانه یک بار دیده می‌شود و هر گام کار ثابت دارد: زمان <code>O(n)</code> و حافظه‌ی <code>O(1)</code> با دو متغیر. نسخه‌ی آرایه‌ای <code>dp</code> هم <code>O(n)</code> زمان و <code>O(n)</code> حافظه دارد. نسخه‌ی بازگشتی بدون حافظه <code>O(2ⁿ)</code> است، ولی با memo <code>O(n)</code> می‌شود.</p>',
      trace: '<p><code>[2, 7, 9, 3, 1]</code>:</p><ul><li>شروع: <code>prev2=0, prev1=0</code>.</li><li>2: <code>current = max(0, 0+2) = 2</code> ← <code>prev2=0, prev1=2</code>.</li><li>7: <code>max(2, 0+7) = 7</code> ← <code>prev2=2, prev1=7</code>.</li><li>9: <code>max(7, 2+9) = 11</code> ← <code>prev2=7, prev1=11</code>.</li><li>3: <code>max(11, 7+3) = 11</code> ← <code>prev2=11, prev1=11</code>.</li><li>1: <code>max(11, 11+1) = 12</code> ← خروجی 12.</li></ul>',
      pitfalls: [
        'فراموش کردن ذخیره‌ی مقدار قبلی <code>prev1</code> در <code>prev2</code> ← به‌روزرسانی‌ها غلط می‌شوند (باید هم‌زمان و با ترتیب درست باشد).',
        'مقداردهی اولیه‌ی <code>prev1 = nums[0]</code> و حلقه از اندیس 1: درست است ولی حالت آرایه‌ی خالی را باید جدا بررسی کنی؛ نسخه‌ی <code>0,0</code> از اول همه‌چیز را ساده می‌کند.',
        'اگر اعداد می‌توانند منفی باشند، صورت مسئله معمولاً می‌گوید «پول غیرمنفی» است؛ با منفی‌ها، «هیچ خانه‌ای را نبر» جواب 0 می‌دهد که در این مسئله مجاز است، پس کد بالا درست است.',
        'در House Robber II فراموش کردن حالت تک‌خانه‌ای؛ دایره‌ای بودن یعنی خانه‌ی اول و آخر مجاورند، پس دو حالت «اولی را نبر» و «آخری را نبر» را جدا حساب کن و برای یک خانه همان مبلغ را برگردان.',
        'در نسخه‌ی بازگشتی، ممکن است زیرمسئله‌ها دو بار حل شوند؛ از memo استفاده کن یا نسخه‌ی حلقه‌ای را بنویس.',
        'اشتباه گرفتن با «حداکثر مجموع زیرآرایه» (Kadane): اینجا اعضای مجاور ممنوع‌اند و انتخاب‌ها می‌توانند فاصله‌های بیشتر داشته باشند.'
      ],
      variants: [
        '<strong>House Robber II:</strong> خانه‌ها در حلقه‌اند؛ دو حالت «خانه‌ی اول را نبر» و «خانه‌ی آخر را نبر» را حساب کن و max بگیر.',
        '<strong>House Robber III:</strong> خانه‌ها روی درخت دودویی‌اند؛ برای هر گره زوج <code>[bestWithoutRob, bestWithRob]</code> برگردان: <code>with = val + leftWithout + rightWithout</code> و <code>without = max(leftWith, leftWithout) + max(rightWith, rightWithout)</code>.',
        '<strong>Delete and Earn:</strong> اعداد تکراری را جمع کن و به خانه‌های پشت سر هم تبدیل کن؛ بعد همان House Robber.',
        '<strong>Maximum Sum of Non-Adjacent Elements (Circular):</strong> همان دو حالت دایره‌ای.',
        '<strong>سؤال بعدی:</strong> «اگر بخواهی بگویی کدام خانه‌ها انتخاب شده‌اند؟» ← آرایه‌ی <code>take</code> و تصمیم‌ها را نگه دار و از انتها بازسازی کن.'
      ]
    },
    {
      slug: 'coin-change',
      title: 'Coin Change — کمترین تعداد سکه',
      en: 'Coin Change',
      lvl: 'mid',
      tags: ['dynamic programming', 'unbounded knapsack'],
      time: 'O(amount × n)',
      space: 'O(amount)',
      short: 'با سکه‌های موجود (هر تعداد نامحدود)، کمترین تعداد سکه برای رسیدن به مبلغ target را پیدا کن.',
      problem: '<p>آرایه‌ی <code>coins</code> با سکه‌های با ارزش‌های مختلف و عدد <code>amount</code> داری. کمترین تعداد سکه‌ای که مجموعشان دقیقاً <code>amount</code> می‌شود را برگردان. استفاده از هر سکه نامحدود است. اگر با هیچ ترکیبی نمی‌شود، <code>-1</code> برگردان.</p><p>مثال: <code>coins = [1, 2, 5]</code>، <code>amount = 11</code> ← <code>3</code> (5 + 5 + 1).</p>',
      idea: '<p>تعریف حالت: <code>dp[x]</code> = کمترین تعداد سکه برای ساختن مبلغ <code>x</code>. پایه: <code>dp[0] = 0</code>. برای رسیدن به x، آخرین سکه می‌تواند هر کدام از <code>coins</code> باشد؛ اگر سکه‌ی <code>c</code> را برداریم، به <code>dp[x - c] + 1</code> نیاز داریم. پس <code>dp[x] = min(dp[x - c] + 1)</code> برای همه‌ی <code>c &lt;= x</code>. ترتیب پر کردن جدول: x از 1 تا amount (صعودی) چون هر dp[x] به مبالغ کوچک‌تر وابسته است. برای مبالغ غیرقابل‌ساخت، <code>Infinity</code> می‌گذاریم و در پایان اگر بی‌نهایت ماند <code>-1</code> برمی‌گردانیم. توجه: حریصانه (برداشتن بزرگ‌ترین سکه) اینجا کار نمی‌کند؛ مثلاً با سکه‌های <code>[1, 3, 4]</code> و مبلغ 6، حریصانه 4+1+1 (سه سکه) می‌دهد ولی بهینه 3+3 (دو سکه) است.</p>',
      steps: [
        'آرایه‌ی <code>dp</code> به طول <code>amount + 1</code> با مقدار <code>Infinity</code> بساز و <code>dp[0] = 0</code> بگذار.',
        'برای <code>x</code> از 1 تا <code>amount</code>:',
        'برای هر <code>coin</code> در <code>coins</code>: اگر <code>coin &lt;= x</code> و <code>dp[x - coin] + 1 &lt; dp[x]</code> بود، <code>dp[x] = dp[x - coin] + 1</code>.',
        'در پایان اگر <code>dp[amount] === Infinity</code> بود <code>-1</code>، وگرنه <code>dp[amount]</code> را برگردان.'
      ],
      pseudo: `function coinChange(coins, amount):
    dp = array of (amount + 1) filled with infinity
    dp[0] = 0
    for x from 1 to amount:
        for coin in coins:
            if coin <= x and dp[x - coin] + 1 < dp[x]:
                dp[x] = dp[x - coin] + 1
    if dp[amount] == infinity: return -1
    return dp[amount]`,
      js: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let x = 1; x <= amount; x++) {
    for (const coin of coins) {
      if (coin <= x) {
        dp[x] = Math.min(dp[x], dp[x - coin] + 1);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

coinChange([1, 2, 5], 11);   // 3  (5 + 5 + 1)
coinChange([2], 3);          // -1
coinChange([1], 0);          // 0
coinChange([1, 3, 4], 6);    // 2  (3 + 3) — greedy would give 3

// Coin Change II: تعداد ترکیب‌های ممکن (نه کمترین تعداد)
function change(amount, coins) {
  const dp = new Array(amount + 1).fill(0);
  dp[0] = 1;
  for (const coin of coins) {              // coin outer loop
    for (let x = coin; x <= amount; x++) { // amount inner loop (ascending)
      dp[x] += dp[x - coin];
    }
  }
  return dp[amount];
}
change(5, [1, 2, 5]);   // 4  ([5], [2,2,1], [2,1,1,1], [1,1,1,1,1])`,
      complexity: '<p>برای هر مبلغ ۱ تا amount همه‌ی سکه‌ها بررسی می‌شوند: زمان <code>O(amount × n)</code> (n تعداد سکه‌ها) و حافظه <code>O(amount)</code>. این الگوریتم شبه‌چندجمله‌ای (pseudo-polynomial) است؛ یعنی به بزرگی عدد amount وابسته است نه فقط تعداد بیت‌های آن. برای Coin Change II همان پیچیدگی زمانی است ولی تعداد ترکیب‌ها را می‌دهد.</p>',
      trace: '<p><code>coins = [1, 2, 5]</code>، <code>amount = 11</code>:</p><ul><li><code>dp[0]=0</code>. <code>dp[1]=1</code> (سکه 1)؛ <code>dp[2]=1</code> (سکه 2)؛ <code>dp[3]=2</code> (2+1)؛ <code>dp[4]=2</code> (2+2)؛ <code>dp[5]=1</code> (5).</li><li><code>dp[6]=2</code> (5+1)؛ <code>dp[7]=2</code> (5+2)؛ <code>dp[8]=3</code> (5+2+1)؛ <code>dp[9]=3</code> (5+2+2)؛ <code>dp[10]=2</code> (5+5).</li><li><code>dp[11] = min(dp[10]+1, dp[9]+1, dp[6]+1) = min(3, 4, 3) = 3</code>: 5+5+1.</li></ul>',
      pitfalls: [
        'مقدار اولیه‌ی جدول: <code>Infinity</code> یا یک عدد بزرگ (مثل <code>amount + 1</code>) بگذار؛ با صفر گذاشتن، مبالغ غیرقابل‌ساخت صفر می‌شوند و جواب غلط می‌دهی.',
        'فراموش کردن <code>dp[0] = 0</code>.',
        'برگرداندن <code>dp[amount]</code> وقتی <code>Infinity</code> است؛ باید <code>-1</code> برگردانی.',
        'استفاده از الگوریتم حریصانه ← با سکه‌های غیراستاندارد مثل <code>[1, 3, 4]</code> جواب غلط می‌دهد.',
        'در Coin Change II ترتیب حلقه‌ها مهم است: حلقه‌ی بیرونی روی سکه‌ها و داخلی روی مبلغ (صعودی) تعداد <em>ترکیب‌ها</em> را می‌شمارد؛ برعکس آن (مبلغ بیرونی، سکه داخلی) تعداد <em>جایگشت‌ها</em> / ترکیب‌های ترتیب‌دار را می‌دهد.',
        'حالت <code>amount = 0</code> ← جواب 0 (نه -1)؛ و <code>coins</code> خالی ← -1 برای مبلغ مثبت.'
      ],
      variants: [
        '<strong>Coin Change II (Number of Ways):</strong> بشمار چند ترکیب؛ حلقه‌ی سکه بیرونی.',
        '<strong>Combination Sum IV:</strong> ترتیب مهم است (جایگشت‌ها)؛ <code>dp[x] = sum(dp[x - num])</code> برای همه‌ی nums.',
        '<strong>Perfect Squares:</strong> سکه‌ها مربع‌های کامل هستند؛ همان DP یا BFS روی مبلغ‌ها.',
        '<strong>Minimum Cost For Tickets:</strong> سه نوع بلیط ۱/۷/۳۰ روزه؛ <code>dp[i] = min(cost1 + dp[i-1], cost7 + dp[i-7], cost30 + dp[i-30])</code>.',
        '<strong>Word Break / Partition Equal Subset Sum:</strong> الگوهای دیگر با حالت روی «مبلغ» (مجموع).'
      ]
    },
    {
      slug: 'lis',
      title: 'Longest Increasing Subsequence — بلندترین زیردنباله‌ی صعودی',
      en: 'Longest Increasing Subsequence (LIS)',
      lvl: 'mid',
      tags: ['dynamic programming', 'binary search', 'patience sorting'],
      time: 'O(n²) / O(n log n)',
      space: 'O(n)',
      short: 'طول بلندترین زیردنباله‌ای (نه لزوماً پیوسته) را پیدا کن که اکیداً صعودی است؛ با DP و بعد با جست‌وجوی دودویی.',
      problem: '<p>آرایه‌ی <code>nums</code> داری. طول بلندترین <strong>زیردنباله</strong>ی اکیداً صعودی (strictly increasing subsequence) را برگردان. زیردنباله باید ترتیب اعضای آرایه را حفظ کند ولی لازم نیست اعضا پشت سر هم باشند.</p><p>مثال: <code>[10, 9, 2, 5, 3, 7, 101, 18]</code> ← طول <code>4</code> برای <code>[2, 3, 7, 101]</code> یا <code>[2, 3, 7, 18]</code>.</p>',
      idea: '<p><strong>راه اول (DP، <code>O(n²)</code>):</strong> <code>dp[i]</code> = طول بلندترین زیردنباله‌ی صعودی که به <code>nums[i]</code> ختم می‌شود. پایه <code>dp[i] = 1</code>. برای هر <code>j &lt; i</code> اگر <code>nums[j] &lt; nums[i]</code> بود، <code>dp[i] = max(dp[i], dp[j] + 1)</code>. جواب بیشینه‌ی <code>dp</code> است.</p><p><strong>راه دوم (صبر و جست‌وجوی دودویی، <code>O(n log n)</code>):</strong> آرایه‌ی <code>tails</code> را نگه دار که <code>tails[k]</code> کوچک‌ترین عددی است که می‌تواند آخرین عضو یک زیردنباله‌ی صعودی به طول <code>k + 1</code> باشد. برای هر عدد جدید <code>x</code>، اولین جایگاه در <code>tails</code> که مقدارش <code>&gt;= x</code> است را با جست‌وجوی دودویی پیدا کن؛ اگر چنین جایگاهی بود <code>x</code> را همان‌جا بگذار (بهبود انتهای آن طول) و اگر نبود <code>x</code> را به آخر اضافه کن (یک طول جدید). <code>tails</code> همیشه صعودی است و طولش جواب است. نکته: <code>tails</code> خودش لزوماً یک LIS نیست؛ فقط طول درست را می‌دهد. برای اکیداً صعودی از lower_bound (اولین <code>&gt;=</code>) و برای ناصعودی (non-decreasing) از upper_bound (اولین <code>&gt;</code>) استفاده کن.</p>',
      steps: [
        '<strong>DP:</strong> <code>dp = new Array(n).fill(1)</code>؛ برای <code>i</code> از 1 تا n-1: برای <code>j</code> از 0 تا i-1 اگر <code>nums[j] &lt; nums[i]</code> بود <code>dp[i] = max(dp[i], dp[j] + 1)</code>. جواب <code>max(dp)</code>.',
        '<strong>Binary search:</strong> <code>tails = []</code>؛ برای هر <code>x</code> در nums:',
        'با جست‌وجوی دودویی اولین اندیس <code>lo</code> را پیدا کن که <code>tails[lo] &gt;= x</code> (اگر همه کوچک‌تر بودند <code>lo = tails.length</code>).',
        'اگر <code>lo === tails.length</code> بود <code>tails.push(x)</code>؛ وگرنه <code>tails[lo] = x</code>.',
        'در پایان <code>tails.length</code> را برگردان.'
      ],
      pseudo: `// 1) O(n^2) DP
function lengthOfLIS(nums):
    n = length(nums)
    if n == 0: return 0
    dp = array of n ones
    best = 1
    for i from 1 to n - 1:
        for j from 0 to i - 1:
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
        best = max(best, dp[i])
    return best

// 2) O(n log n) patience sorting + binary search
function lengthOfLISFast(nums):
    tails = []
    for x in nums:
        lo = 0; hi = length(tails)
        while lo < hi:
            mid = lo + floor((hi - lo) / 2)
            if tails[mid] < x: lo = mid + 1
            else: hi = mid
        if lo == length(tails): tails.append(x)
        else: tails[lo] = x
    return length(tails)`,
      js: `// 1) O(n^2) DP
function lengthOfLIS(nums) {
  const n = nums.length;
  if (n === 0) return 0;
  const dp = new Array(n).fill(1);
  let best = 1;
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
    best = Math.max(best, dp[i]);
  }
  return best;
}

// 2) O(n log n): patience sorting with binary search
function lengthOfLISFast(nums) {
  const tails = [];
  for (const x of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo) / 2);
      if (tails[mid] < x) lo = mid + 1;      // lower_bound: first >= x
      else hi = mid;
    }
    if (lo === tails.length) tails.push(x);
    else tails[lo] = x;
  }
  return tails.length;
}

lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]);      // 4
lengthOfLISFast([10, 9, 2, 5, 3, 7, 101, 18]);   // 4
lengthOfLIS([7, 7, 7, 7]);                       // 1  (strictly increasing)
lengthOfLISFast([7, 7, 7, 7]);                   // 1
lengthOfLIS([]);                                  // 0
lengthOfLIS([0, 1, 0, 3, 2, 3]);                 // 4  ([0,1,2,3])`,
      complexity: '<p>راه DP دو حلقه‌ی تودرتو دارد: زمان <code>O(n²)</code> و حافظه <code>O(n)</code>. راه صبر/دودویی برای هر عضو یک جست‌وجوی دودویی روی <code>tails</code> انجام می‌دهد: زمان <code>O(n log n)</code> و حافظه <code>O(n)</code>. زیردنباله‌ی پیوسته (subarray) با یک عبور <code>O(n)</code> حل می‌شود و با این مسئله فرق دارد.</p>',
      trace: '<p><code>[10, 9, 2, 5, 3, 7, 101, 18]</code> با روش دودویی:</p><ul><li>10 ← <code>[10]</code>. 9: اولین <code>&gt;=9</code> اندیس 0 ← <code>[9]</code>. 2 ← <code>[2]</code>.</li><li>5: <code>[2,5]</code>. 3: اولین <code>&gt;=3</code> اندیس 1 ← <code>[2,3]</code>. 7: <code>[2,3,7]</code>.</li><li>101: <code>[2,3,7,101]</code>. 18: اولین <code>&gt;=18</code> اندیس 3 ← <code>[2,3,7,18]</code>.</li><li>طول <code>tails</code> برابر 4 است.</li></ul>',
      pitfalls: [
        'اشتباه گرفتن زیردنباله (subsequence) با زیرآرایه‌ی پیوسته (subarray): «بلندترین زیرآرایه‌ی صعودی» با یک شمارنده‌ی ساده حل می‌شود، ولی LIS اعضای غیرمجاور را هم می‌پذیرد.',
        'در نسخه‌ی دودویی، برای اکیداً صعودی باید اولین <code>tails[mid] &gt;= x</code> را پیدا کنی (lower_bound). اگر <code>&gt;</code> بگذاری، دنباله‌ی ناصعودی (با تکرار) می‌شماری و برای ورودی مثل <code>[7,7,7]</code> جواب ۳ می‌دهی.',
        'فکر کردن اینکه <code>tails</code> خودش یک LIS است؛ نه، <code>tails</code> فقط «بهترین انتهای هر طول» را نگه می‌دارد. برای بازسازی LIS باید اندیس‌های قبلی (<code>prev</code>) را هم ذخیره کنی یا از راه <code>O(n²)</code> با <code>prev</code> استفاده کنی.',
        'آرایه‌ی خالی ← جواب 0 (کد DP باید قبل از <code>dp[0]</code> بررسی کند).',
        'در DP، شرط <code>nums[j] &lt; nums[i]</code> را با <code>&lt;=</code> اشتباه نکن (LIS ناصعودی/ضعیف تعریف متفاوتی دارد).',
        'سرعت: در مصاحبه اول <code>O(n²)</code> را بنویس و بعد <code>O(n log n)</code> را ارائه بده؛ پیاده‌سازی دودویی را تمرین کن تا اشتباه مرزها پیش نیاید.'
      ],
      variants: [
        '<strong>Longest Continuous Increasing Subsequence:</strong> زیرآرایه‌ی پیوسته؛ یک عبور و شمارنده‌ی طول فعلی.',
        '<strong>Russian Doll Envelopes:</strong> مرتب‌سازی بر اساس عرض صعودی و برای عرض مساوی ارتفاع نزولی، بعد LIS روی ارتفاع‌ها؛ <code>O(n log n)</code>.',
        '<strong>Longest Arithmetic Subsequence:</strong> DP با نقشه‌ی تفاضل‌ها؛ <code>O(n²)</code>.',
        '<strong>Number of Longest Increasing Subsequences:</strong> در DP <code>count[i]</code> را با <code>dp[i]</code> به‌روز کن.',
        '<strong>Maximum Length of Pair Chain:</strong> حریصانه با مرتب‌سازی بر اساس انتهای جفت (مثل Activity Selection) یا DP.',
        '<strong>LIS با بازسازی:</strong> در DP یک آرایه‌ی <code>prev</code> نگه دار و از آخرین اندیس به عقب برگرد.'
      ]
    },
    {
      slug: 'lcs',
      title: 'Longest Common Subsequence — بلندترین زیردنباله‌ی مشترک',
      en: 'Longest Common Subsequence (LCS)',
      lvl: 'mid',
      tags: ['dynamic programming', '2d dp', 'strings'],
      time: 'O(m × n)',
      space: 'O(m × n)',
      short: 'طول بلندترین زیردنباله‌ای را پیدا کن که در دو رشته مشترک است (لزوماً پیوسته نیست).',
      problem: '<p>دو رشته‌ی <code>text1</code> و <code>text2</code> داری. طول بلندترین <strong>زیردنباله‌ی مشترک</strong> آن‌ها را برگردان. زیردنباله از حذف بعضی کاراکترها بدون تغییر ترتیب بقیه به دست می‌آید.</p><p>مثال: <code>"abcde"</code> و <code>"ace"</code> ← <code>3</code> (<code>"ace"</code>)؛ <code>"abc"</code> و <code>"abc"</code> ← <code>3</code>؛ <code>"abc"</code> و <code>"def"</code> ← <code>0</code>.</p>',
      idea: '<p>جدول دو‌بعدی <code>dp[i][j]</code> = طول LCS برای پیشوند <code>text1[0..i-1]</code> و <code>text2[0..j-1]</code>. اگر آخرین کاراکترها برابر بودند (<code>text1[i-1] === text2[j-1]</code>)، آن‌ها را به جواب می‌افزاییم: <code>dp[i][j] = 1 + dp[i-1][j-1]</code>. اگر برابر نبودند، دست‌کم یکی از این دو کاراکتر در LCS نیست؛ پس بهترین حالت بین حذف کاراکتر آخر از text1 و حذف آن از text2: <code>dp[i][j] = max(dp[i-1][j], dp[i][j-1])</code>. ردیف صفر و ستون صفر صفر هستند (پیشوند خالی LCS صفر دارد). جواب <code>dp[m][n]</code> است. برای بازسازی خود LCS، از گوشه‌ی پایین‌راست به عقب برگرد: اگر کاراکترها برابر بودند آن را بردار و قطری برو؛ وگرنه به سمت مقدار بزرگ‌تر برو. با نگه داشتن دو ردیف، حافظه به <code>O(min(m, n))</code> کاهش می‌یابد.</p>',
      steps: [
        '<code>m = text1.length</code>، <code>n = text2.length</code>؛ جدول <code>dp</code> با ابعاد <code>(m + 1) × (n + 1)</code> از صفر بساز.',
        'برای <code>i</code> از 1 تا m و <code>j</code> از 1 تا n:',
        'اگر <code>text1[i-1] === text2[j-1]</code> بود <code>dp[i][j] = dp[i-1][j-1] + 1</code>.',
        'وگرنه <code>dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1])</code>.',
        'در پایان <code>dp[m][n]</code> را برگردان.'
      ],
      pseudo: `function longestCommonSubsequence(text1, text2):
    m = length(text1); n = length(text2)
    dp = table of (m + 1) rows and (n + 1) columns filled with zeros
    for i from 1 to m:
        for j from 1 to n:
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
      js: `function longestCommonSubsequence(text1, text2) {
  const m = text1.length;
  const n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[m][n];
}

longestCommonSubsequence('abcde', 'ace');  // 3
longestCommonSubsequence('abc', 'abc');    // 3
longestCommonSubsequence('abc', 'def');    // 0
longestCommonSubsequence('', 'abc');       // 0

// نسخه‌ی O(min(m, n)) حافظه
function lcsRowOptimized(a, b) {
  if (a.length < b.length) [a, b] = [b, a];   // b is the shorter one
  let prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const cur = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) {
      cur[j] = a[i - 1] === b[j - 1]
        ? prev[j - 1] + 1
        : Math.max(prev[j], cur[j - 1]);
    }
    prev = cur;
  }
  return prev[b.length];
}
lcsRowOptimized('abcde', 'ace');   // 3

// بازسازی خود LCS
function buildLCS(text1, text2) {
  const dp = Array.from({ length: text1.length + 1 }, () =>
    new Array(text2.length + 1).fill(0));
  for (let i = 1; i <= text1.length; i++) {
    for (let j = 1; j <= text2.length; j++) {
      dp[i][j] = text1[i - 1] === text2[j - 1]
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  let i = text1.length, j = text2.length;
  const chars = [];
  while (i > 0 && j > 0) {
    if (text1[i - 1] === text2[j - 1]) {
      chars.push(text1[i - 1]); i--; j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
  }
  return chars.reverse().join('');
}
buildLCS('abcde', 'ace');   // 'ace'`,
      complexity: '<p>جدول <code>(m + 1) × (n + 1)</code> پر می‌شود و هر خانه کار ثابت دارد: زمان <code>O(m × n)</code> و حافظه <code>O(m × n)</code>. با نگه داشتن فقط دو ردیف، حافظه به <code>O(min(m, n))</code> می‌رسد (کد دوم). این الگو برای Edit Distance و Longest Common Substring هم استفاده می‌شود.</p>',
      trace: '<p>برای <code>text1 = "abc"</code> و <code>text2 = "ac"</code>، جدول <code>dp</code>:</p><div class="table-wrap"><table><thead><tr><th></th><th>""</th><th>a</th><th>c</th></tr></thead><tbody><tr><td>""</td><td>0</td><td>0</td><td>0</td></tr><tr><td>a</td><td>0</td><td>1</td><td>1</td></tr><tr><td>b</td><td>0</td><td>1</td><td>1</td></tr><tr><td>c</td><td>0</td><td>1</td><td>2</td></tr></tbody></table></div><p>خروجی <code>dp[3][2] = 2</code> (<code>"ac"</code>).</p>',
      pitfalls: [
        'قاطی کردن LCS (زیردنباله، غیرپیوسته) با Longest Common Substring (زیررشته‌ی پیوسته): برای دومی <code>dp[i][j] = (chars equal) ? dp[i-1][j-1] + 1 : 0</code> و جواب بیشینه‌ی جدول است.',
        'اشتباه در اندیس‌گذاری: جدول <code>(m+1)×(n+1)</code> و مقایسه‌ی <code>text1[i-1]</code> با <code>text2[j-1]</code>؛ اگر از <code>dp[i][j]</code> با رشته‌های ۰پایه استفاده کنی، در i=0 یا j=0 خطا می‌خوری.',
        'در حالت نابرابری، فراموش کردن یکی از دو گزینه‌ی <code>dp[i-1][j]</code> یا <code>dp[i][j-1]</code>.',
        'در بازسازی، جهت‌ها را اشتباه رفتن یا فراموش کردن <code>reverse</code> در انتها ← رشته‌ی برعکس.',
        'در نسخه‌ی بهینه‌سازی حافظه، به <code>prev[j-1]</code> (ردیف قبل) نیاز داری نه <code>cur[j-1]</code>؛ جابه‌جا کردن این دو کلاسیک‌ترین باگ این کد است.',
        'رشته‌های خالی: جواب 0؛ و اگر یکی از ورودی‌ها خیلی بزرگ باشد <code>O(mn)</code> حافظه مشکل می‌سازد؛ نسخه‌ی دو‌ردیفی را ارائه بده.'
      ],
      variants: [
        '<strong>Longest Common Substring:</strong> پیوسته؛ خانه‌ی نامطابق صفر می‌شود و جواب بیشینه‌ی جدول است (نه خانه‌ی آخر).',
        '<strong>Edit Distance:</strong> تبدیل رشته‌ها با درج/حذف/جایگزینی؛ جدول و پایه‌های متفاوت (الگوریتم بعدی).',
        '<strong>Shortest Common Supersequence:</strong> طول = <code>m + n - LCS</code>؛ خود رشته با پیمایش معکوس جدول ساخته می‌شود.',
        '<strong>Delete Operation for Two Strings:</strong> کمترین حذف = <code>m + n - 2 × LCS</code>.',
        '<strong>Uncrossed Lines / Maximum Length of Repeated Subarray:</strong> همان LCS روی دو آرایه.',
        '<strong>Different Subsequences / Distinct Subsequences:</strong> شمارش با DP مشابه.'
      ]
    },
    {
      slug: 'edit-distance',
      title: 'Edit Distance — کمترین ویرایش برای تبدیل دو رشته',
      en: 'Edit Distance (Levenshtein Distance)',
      lvl: 'senior',
      tags: ['dynamic programming', '2d dp', 'strings'],
      time: 'O(m × n)',
      space: 'O(m × n) / O(min(m, n))',
      short: 'کمترین تعداد عملیات درج، حذف و جایگزینی برای تبدیل word1 به word2 را حساب کن.',
      problem: '<p>دو رشته‌ی <code>word1</code> و <code>word2</code> داری. کمترین تعداد عملیات لازم برای تبدیل <code>word1</code> به <code>word2</code> را برگردان. سه عملیات مجاز است: درج یک کاراکتر، حذف یک کاراکتر، جایگزینی یک کاراکتر با کاراکتر دیگر.</p><p>مثال: <code>"horse" → "ros"</code> ← <code>3</code>؛ <code>"intention" → "execution"</code> ← <code>5</code>.</p>',
      idea: '<p>حالت: <code>dp[i][j]</code> = کمترین ویرایش برای تبدیل پیشوند <code>word1[0..i-1]</code> به <code>word2[0..j-1]</code>. پایه‌ها: تبدیل رشته‌ی خالی به رشته‌ی jحرفی نیاز به j درج دارد (<code>dp[0][j] = j</code>) و برعکس (<code>dp[i][0] = i</code>). اگر کاراکترهای آخر برابر باشند، لازم نیست کاری کنیم: <code>dp[i][j] = dp[i-1][j-1]</code>. اگر برابر نباشند، سه انتخاب داریم و یکی را با کمترین هزینه برمی‌داریم: (۱) <strong>جایگزینی</strong> کاراکتر آخر: <code>dp[i-1][j-1] + 1</code>؛ (۲) <strong>حذف</strong> از word1: <code>dp[i-1][j] + 1</code>؛ (۳) <strong>درج</strong> در word1 (یعنی جواب برای word1 با پیشوند j-1): <code>dp[i][j-1] + 1</code>. جواب <code>dp[m][n]</code>. دقت کن وقتی کاراکترها برابرند، «نمی‌کنیم» همیشه بهتر یا مساوی بقیه است؛ ولی وقتی نابرابرند، سه گزینه‌ی بالا را min بگیر. مثل LCS می‌توان با دو ردیف حافظه را به <code>O(min(m, n))</code> رساند.</p>',
      steps: [
        '<code>m = word1.length</code>، <code>n = word2.length</code>؛ جدول <code>dp</code> با ابعاد <code>(m + 1) × (n + 1)</code> بساز.',
        'ردیف صفر: <code>dp[0][j] = j</code>؛ ستون صفر: <code>dp[i][0] = i</code>.',
        'برای <code>i</code> از 1 تا m و <code>j</code> از 1 تا n:',
        'اگر <code>word1[i-1] === word2[j-1]</code> بود <code>dp[i][j] = dp[i-1][j-1]</code>؛ وگرنه <code>dp[i][j] = 1 + Math.min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])</code>.',
        'در پایان <code>dp[m][n]</code> را برگردان.'
      ],
      pseudo: `function minDistance(word1, word2):
    m = length(word1); n = length(word2)
    dp = table of (m + 1) rows and (n + 1) columns
    for i from 0 to m: dp[i][0] = i
    for j from 0 to n: dp[0][j] = j
    for i from 1 to m:
        for j from 1 to n:
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j - 1],    // replace
                                   dp[i - 1][j],        // delete
                                   dp[i][j - 1])        // insert
    return dp[m][n]`,
      js: `function minDistance(word1, word2) {
  const m = word1.length;
  const n = word2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j - 1],     // replace
          dp[i - 1][j],         // delete from word1
          dp[i][j - 1]          // insert into word1
        );
      }
    }
  }
  return dp[m][n];
}

minDistance('horse', 'ros');          // 3
minDistance('intention', 'execution'); // 5
minDistance('', 'abc');               // 3
minDistance('abc', '');               // 3
minDistance('same', 'same');           // 0

// نسخه‌ی O(min(m, n)) حافظه (دو ردیف)
function minDistanceOptimized(word1, word2) {
  if (word1.length < word2.length) [word1, word2] = [word2, word1];
  const n = word2.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= word1.length; i++) {
    const cur = new Array(n + 1);
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) cur[j] = prev[j - 1];
      else cur[j] = 1 + Math.min(prev[j - 1], prev[j], cur[j - 1]);
    }
    prev = cur;
  }
  return prev[n];
}
minDistanceOptimized('horse', 'ros');   // 3`,
      complexity: '<p>جدول <code>(m + 1) × (n + 1)</code> و کار ثابت در هر خانه: زمان <code>O(m × n)</code> و حافظه <code>O(m × n)</code>؛ با دو ردیف <code>O(min(m, n))</code> حافظه (کد دوم). اگر فقط درج و حذف مجاز بود (بدون جایگزینی)، جواب <code>m + n - 2 × LCS</code> می‌شد.</p>',
      trace: '<p><code>"cat" → "cut"</code> (جایگزینی a با u):</p><div class="table-wrap"><table><thead><tr><th></th><th>""</th><th>c</th><th>u</th><th>t</th></tr></thead><tbody><tr><td>""</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><td>c</td><td>1</td><td>0</td><td>1</td><td>2</td></tr><tr><td>a</td><td>2</td><td>1</td><td>1</td><td>2</td></tr><tr><td>t</td><td>3</td><td>2</td><td>2</td><td>1</td></tr></tbody></table></div><p>خروجی <code>dp[3][3] = 1</code>.</p>',
      pitfalls: [
        'قاطی کردن سه عملیات در حالت نابرابر: min از سه مقدار <code>dp[i-1][j-1]</code>، <code>dp[i-1][j]</code> و <code>dp[i][j-1]</code>؛ جا انداختن «جایگزینی» یا اشتباه نسبت دادن حذف/درج.',
        'در حالت برابری کاراکترها استفاده از min سه‌گانه به جای کپی قطری: جواب درست می‌ماند ولی ممکن است کندتر/پیچیده‌تر شود؛ کپی قطری همیشه بهینه است.',
        'پایه‌های اشتباه: <code>dp[i][0] = i</code> و <code>dp[0][j] = j</code> را از قلم انداختن یا صفر گذاشتن.',
        'اشتباه اندیس‌گذاری مثل LCS: <code>word1[i-1]</code> با <code>word2[j-1]</code>.',
        'در نسخه‌ی یک‌ردیفی حافظه، <code>prev[j]</code> را قبل از به‌روزرسانی با <code>cur[j-1]</code> گم نکن؛ یک متغیر موقت <code>diagonal = prev[j-1]</code> قبل از بازنویسی نگه دار.',
        'مسئله‌ی «One Edit Distance» فقط یک ویرایش را بررسی می‌کند (handle با دو اشاره‌گر <code>O(n)</code>)؛ آن را با Edit Distance عمومی قاطی نکن.',
        'امکان جابه‌جایی دو کاراکتر مجاور (transposition) در Levenshtein استاندارد نیست؛ اگر مسئله اجازه داد (Damerau-Levenshtein)، انتقال فرق می‌کند.'
      ],
      variants: [
        '<strong>One Edit Distance:</strong> آیا تبدیل با دقیقاً یک ویرایش ممکن است؟ دو اشاره‌گر و شمارش اختلاف‌ها؛ <code>O(n)</code>.',
        '<strong>Delete Operation for Two Strings:</strong> فقط حذف: <code>m + n - 2 × LCS</code>.',
        '<strong>Longest Common Subsequence:</strong> جدول مشابه با حالت‌های ساده‌تر.',
        '<strong>Wildcard Matching / Regular Expression Matching:</strong> DP روی دو رشته با قواعد خاص (الگو).',
        '<strong>Distinct Subsequences / Longest Palindromic Subsequence:</strong> الگوهای دیگر روی رشته با جدول دو‌بعدی.',
        '<strong>سؤال بعدی مصاحبه‌گر:</strong> «اگر بخواهی خود عملیات‌ها را هم برگردانی؟» ← در هر خانه تصمیم (قطری/بالا/چپ) را ذخیره کن و از <code>(m, n)</code> به عقب برگرد.'
      ]
    },
    {
      slug: 'knapsack',
      title: '0/1 Knapsack — کوله‌پشتی (و Subset Sum / Partition)',
      en: '0/1 Knapsack / Subset Sum / Partition Equal Subset Sum',
      lvl: 'mid',
      tags: ['dynamic programming', 'knapsack', 'subset sum'],
      time: 'O(n × W)',
      space: 'O(W)',
      short: 'با ظرفیت محدود W، اعضایی را انتخاب کن که بیشترین ارزش را بدهند (هر عضو حداکثر یک بار). همین الگو Subset Sum و تقسیم آرایه را هم حل می‌کند.',
      problem: '<p><strong>0/1 Knapsack:</strong> <code>n</code> شیء با وزن‌های <code>weights</code> و ارزش‌های <code>values</code> و ظرفیت <code>W</code> داری. از هر شیء حداکثر یک بار می‌توانی بردارد. بیشترین ارزشی که در کوله جا می‌شود را برگردان.</p><p>مثال: <code>weights = [1, 3, 4, 5]</code>، <code>values = [1, 4, 5, 7]</code>، <code>W = 7</code> ← انتخاب شیءهای وزن 3 و 4 ← ارزش <code>9</code>.</p><p><strong>Partition Equal Subset Sum:</strong> آیا می‌شود آرایه را به دو زیرمجموعه با مجموع مساوی تقسیم کرد؟ ← اگر مجموع زوج باشد، Subset Sum با هدف <code>total / 2</code>.</p>',
      idea: '<p><strong>نسخه‌ی دو‌بعدی:</strong> <code>dp[i][w]</code> = بیشترین ارزش با استفاده از i شیء اول و ظرفیت w. برای شیء iام دو انتخاب داریم: برنداریم (<code>dp[i-1][w]</code>) یا برداریم (اگر وزنی جا شود: <code>values[i-1] + dp[i-1][w - weights[i-1]]</code>). بیشینه‌ی این دو. جواب <code>dp[n][W]</code>.</p><p><strong>نسخه‌ی یک‌بعدی (بهینه):</strong> آرایه‌ی <code>dp[w]</code> = بیشترین ارزش برای ظرفیت w. برای هر شیء، ظرفیت <code>w</code> را از <code>W</code> <strong>به طرف پایین</strong> تا <code>weight</code> طی کن و <code>dp[w] = max(dp[w], dp[w - weight] + value)</code>. چرا نزولی؟ چون <code>dp[w - weight]</code> باید از ردیف قبلی (بدون شیء فعلی) باشد؛ اگر صعودی بروی، ممکن است یک شیء را چند بار برداشته باشی (که برای کوله‌پشتی نامحدود درست است، نه 0/1).</p>',
      steps: [
        '<strong>کوله 0/1:</strong> <code>dp</code> به طول <code>W + 1</code> از صفرها.',
        'برای هر شیء <code>(weight, value)</code>:',
        'برای <code>w</code> از <code>W</code> تا <code>weight</code> (نزولی): <code>dp[w] = Math.max(dp[w], dp[w - weight] + value)</code>.',
        'در پایان <code>dp[W]</code> را برگردان.',
        '<strong>Subset Sum:</strong> همان حلقه با آرایه‌ی بولین <code>dp</code>؛ <code>dp[0] = true</code>؛ برای هر عدد <code>num</code> و <code>w</code> از <code>target</code> تا <code>num</code>: <code>dp[w] = dp[w] || dp[w - num]</code>. جواب <code>dp[target]</code>.'
      ],
      pseudo: `function knapsack(weights, values, W):
    dp = array of (W + 1) zeros
    for i from 0 to length(weights) - 1:
        weight = weights[i]; value = values[i]
        for w from W down to weight:          // descending: each item once
            dp[w] = max(dp[w], dp[w - weight] + value)
    return dp[W]

function canPartition(nums):
    total = sum of nums
    if total is odd: return false
    target = total / 2
    dp = array of (target + 1) filled with false
    dp[0] = true
    for num in nums:
        for w from target down to num:
            if dp[w - num]: dp[w] = true
    return dp[target]`,
      js: `function knapsack(weights, values, W) {
  const dp = new Array(W + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const weight = weights[i];
    const value = values[i];
    for (let w = W; w >= weight; w--) {      // descending => each item once
      dp[w] = Math.max(dp[w], dp[w - weight] + value);
    }
  }
  return dp[W];
}

knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7);   // 9  (items 3 + 4)
knapsack([2, 2, 3, 3], [2, 2, 4, 4], 5);   // 6  (وزن‌های 2 + 3، ارزش‌های 2 + 4)
knapsack([1, 2, 3], [10, 20, 30], 0);      // 0

// Subset Sum: آیا زیرمجموعه‌ای با مجموع target هست؟
function subsetSum(nums, target) {
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let w = target; w >= num; w--) {
      if (dp[w - num]) dp[w] = true;
    }
  }
  return dp[target];
}
subsetSum([3, 34, 4, 12, 5, 2], 9);   // true  (4 + 5)
subsetSum([3, 34, 4, 12, 5, 2], 30);  // false

// Partition Equal Subset Sum
function canPartition(nums) {
  const total = nums.reduce((sum, x) => sum + x, 0);
  if (total % 2 !== 0) return false;
  return subsetSum(nums, total / 2);
}
canPartition([1, 5, 11, 5]);   // true  (1+5+5 = 11)
canPartition([1, 2, 3, 5]);    // false

// Unbounded Knapsack (هر شیء بی‌نهایت بار): حلقه‌ی w صعودی
function unboundedKnapsack(weights, values, W) {
  const dp = new Array(W + 1).fill(0);
  for (let w = 1; w <= W; w++) {
    for (let i = 0; i < weights.length; i++) {
      if (weights[i] <= w) {
        dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
      }
    }
  }
  return dp[W];
}
unboundedKnapsack([1, 3, 4], [10, 40, 50], 8);  // 100`,
      complexity: '<p>کوله 0/1 و Subset Sum: زمان <code>O(n × W)</code> (n تعداد اعضا، W ظرفیت/هدف) و حافظه <code>O(W)</code> با آرایه‌ی یک‌بعدی (نسخه‌ی دو‌بعدی <code>O(n × W)</code> حافظه). این پیچیدگی «شبه‌چندجمله‌ای» است؛ اگر W خیلی بزرگ و n کوچک باشد، عددی به اندازه‌ی W مهم است. Subset Sum با bitset (در جاوااسکریپت با اعداد بیتی یا <code>BigInt</code>) می‌تواند سریع‌تر شود، ولی در مصاحبه همان DP استاندارد کافی است.</p>',
      trace: '<p><code>weights = [1,3,4,5]</code>، <code>values = [1,4,5,7]</code>، <code>W = 7</code> (آرایه‌ی <code>dp</code> از 0 تا 7):</p><ul><li>شیء (1,1): <code>dp = [0,1,1,1,1,1,1,1]</code>.</li><li>شیء (3,4): <code>dp[7]=max(1, dp[4]+4=5)=5</code>؛ <code>dp[6]=max(1, dp[3]+4=5)=5</code>؛ <code>dp[5]=5</code>؛ <code>dp[4]=5</code>؛ <code>dp[3]=max(1, dp[0]+4)=4</code> ← <code>[0,1,1,4,5,5,5,5]</code>.</li><li>شیء (4,5): <code>dp[7]=max(5, dp[3]+5=9)=9</code>؛ <code>dp[6]=max(5, dp[2]+5=6)=6</code>؛ <code>dp[5]=max(5, dp[1]+5=6)=6</code>؛ <code>dp[4]=max(5, dp[0]+5)=5</code> ← <code>[0,1,1,4,5,6,6,9]</code>.</li><li>شیء (5,7): <code>dp[7]=max(9, dp[2]+7=8)=9</code>؛ <code>dp[6]=max(6, dp[1]+7=8)=8</code>؛ <code>dp[5]=max(6, dp[0]+7)=7</code> ← خروجی <code>dp[7] = 9</code>.</li></ul>',
      pitfalls: [
        'در کوله 0/1 حلقه‌ی <code>w</code> را صعودی نوشتن ← یک شیء چند بار استفاده می‌شود (جواب کوله‌پشتی نامحدود). برای هر شیء یک بار، همیشه از <code>W</code> به پایین.',
        'قاطی کردن «یک‌بعدی روی ظرفیت» با «یک‌بعدی روی اشیاء»: <code>dp[w]</code> فقط وقتی درست است که در هر تکرار شیء، <code>w</code> نزولی باشد.',
        'در Subset Sum استفاده از <code>dp[w] = dp[w - num]</code> بدون <code>|| dp[w]</code> ← مقادیر قبلی از دست می‌روند؛ یا باید اول شرط <code>if (dp[w - num])</code> را چک کنی (کد بالا) یا <code>dp[w] = dp[w] || dp[w - num]</code> بنویسی.',
        'وزن‌های صفر یا منفی: صورت مسئله‌ی کلاسیک وزن مثبت دارد؛ با صفر، حلقه‌ی نیازی به مراقبت دارد.',
        'در Partition، فرد بودن مجموع را اول چک کن؛ وگرنه هدف اعشاری می‌شود.',
        'همیشه بین «وزن» و «ارزش» در آرایه‌ها جابه‌جا نشوی؛ نام‌گذاری گویا کمک می‌کند.',
        'کوله‌پشتی کسری (fractional) با حریصانه (مرتب بر اساس ارزش/وزن) حل می‌شود؛ آن را با 0/1 قاطی نکن.'
      ],
      variants: [
        '<strong>Unbounded Knapsack:</strong> هر شیء بی‌نهایت بار؛ حلقه‌ی <code>w</code> صعودی (یا حلقه‌ی بیرونی روی ظرفیت و داخلی روی اشیاء).',
        '<strong>Partition Equal Subset Sum:</strong> Subset Sum با مجموع نصف؛ <code>O(n × total)</code>.',
        '<strong>Target Sum:</strong> انتخاب + یا - برای هر عدد تا به target برسی؛ تبدیل به Subset Sum با <code>(total + target) / 2</code> اگر زوج و در بازه باشد.',
        '<strong>Coin Change:</strong> کوله‌پشتی نامحدود با «کمترین تعداد»؛ حلقه‌ی صعودی.',
        '<strong>Count of Subsets with Given Sum:</strong> به جای بولین، تعداد را جمع کن: <code>dp[w] += dp[w - num]</code> (با آفست برای صفرها).',
        '<strong>سؤال بعدی:</strong> «اگر بخواهی خود آیتم‌های انتخاب‌شده را برگردانی؟» ← جدول دو‌بعدی یا <code>take[i][w]</code> را نگه دار و از <code>(n, W)</code> به عقب بازسازی کن.'
      ]
    },
    {
      slug: 'word-break',
      title: 'Word Break — شکستن رشته به واژه‌های دیکشنری',
      en: 'Word Break',
      lvl: 'mid',
      tags: ['dynamic programming', 'strings', 'hash set'],
      time: 'O(n · L²)',
      space: 'O(n)',
      short: 'بررسی کن آیا می‌شود رشته را به دنباله‌ای از واژه‌های موجود در دیکشنری تقسیم کرد یا نه.',
      problem: '<p>رشته‌ی <code>s</code> و فهرست واژه‌های <code>wordDict</code> داری. اگر بتوان <code>s</code> را به یک یا چند واژه از دیکشنری (با استفاده‌ی چندباره از واژه‌ها) تقسیم کرد <code>true</code> برگردان.</p><p>مثال: <code>"leetcode"</code>، <code>["leet","code"]</code> ← <code>true</code>. <code>"applepenapple"</code>، <code>["apple","pen"]</code> ← <code>true</code>. <code>"catsandog"</code>، <code>["cats","dog","sand","and","cat"]</code> ← <code>false</code>.</p>',
      idea: '<p><code>dp[i]</code> = آیا می‌شود پیشوند <code>s[0..i-1]</code> را به واژه‌ها تقسیم کرد. پایه <code>dp[0] = true</code> (رشته‌ی خالی همیشه قابل تقسیم است). برای هر <code>i</code> از 1 تا n، همه‌ی نقاط برش <code>j</code> از 0 تا i-1 را امتحان کن: اگر <code>dp[j]</code> درست بود و <code>s.slice(j, i)</code> در دیکشنری بود، <code>dp[i] = true</code> و از حلقه‌ی داخلی بیرون بیا. دیکشنری را به <code>Set</code> تبدیل کن تا جست‌وجو <code>O(1)</code> باشد. برای سریع‌تر شدن، طول بیشینه‌ی واژه‌های دیکشنری را حساب کن و <code>j</code> را فقط تا <code>i - maxLen</code> عقب ببر (کوتاه‌تر از آن هیچ واژه‌ای نیست). اگر خواستند همه‌ی جمله‌های ممکن (Word Break II)، همان DP + بازگشت به عقب با memo.</p>',
      steps: [
        '<code>dict = new Set(wordDict)</code> بساز؛ رشته‌ی خالی (<code>n = 0</code>) همیشه قابل تشکیل است و <code>true</code> برمی‌گرداند.',
        '<code>n = s.length</code>؛ آرایه‌ی <code>dp</code> به طول <code>n + 1</code> از <code>false</code> و <code>dp[0] = true</code>.',
        'برای <code>i</code> از 1 تا n:',
        'برای <code>j</code> از <code>max(0, i - maxLen)</code> تا i-1 (maxLen طول بلندترین واژه): اگر <code>dp[j]</code> درست است و <code>dict.has(s.slice(j, i))</code> بود، <code>dp[i] = true</code> بگذار و <code>break</code>.',
        'در پایان <code>dp[n]</code> را برگردان.'
      ],
      pseudo: `function wordBreak(s, wordDict):
    dict = set of wordDict
    n = length(s)
    dp = array of (n + 1) filled with false
    dp[0] = true
    for i from 1 to n:
        for j from 0 to i - 1:
            if dp[j] and s[j .. i - 1] is in dict:
                dp[i] = true
                break
    return dp[n]`,
      js: `function wordBreak(s, wordDict) {
  const dict = new Set(wordDict);
  const maxLen = wordDict.reduce((m, w) => Math.max(m, w.length), 0);
  const n = s.length;
  const dp = new Array(n + 1).fill(false);
  dp[0] = true;

  for (let i = 1; i <= n; i++) {
    // j را به طول بلندترین واژه محدود کن: برش بلندتر از آن هیچ‌وقت در dict نیست
    for (let j = Math.max(0, i - maxLen); j < i; j++) {
      if (dp[j] && dict.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[n];
}

wordBreak('leetcode', ['leet', 'code']);              // true
wordBreak('applepenapple', ['apple', 'pen']);          // true
wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']);  // false
wordBreak('', ['a']);                                 // true
wordBreak('a', []);                                   // false

// Word Break II: همه‌ی جمله‌های ممکن (DP + backtracking + memo)
function wordBreakAll(s, wordDict) {
  const dict = new Set(wordDict);
  const memo = new Map();
  function build(start) {
    if (start === s.length) return [''];
    if (memo.has(start)) return memo.get(start);
    const sentences = [];
    for (let end = start + 1; end <= s.length; end++) {
      const word = s.slice(start, end);
      if (!dict.has(word)) continue;
      for (const rest of build(end)) {
        sentences.push(rest ? word + ' ' + rest : word);
      }
    }
    memo.set(start, sentences);
    return sentences;
  }
  return build(0);
}
wordBreakAll('catsanddog', ['cat', 'cats', 'and', 'sand', 'dog']);
// ['cat sand dog', 'cats and dog']`,
      complexity: '<p>اگر <code>L</code> طول بلندترین واژه‌ی دیکشنری باشد، کد <code>j</code> را به <code>i - L</code> محدود می‌کند، پس برای هر <code>i</code> حداکثر <code>L</code> بررسی داریم و هر بررسی (<code>s.slice(j, i)</code> و هش آن) تا <code>O(L)</code> هزینه دارد: زمان <code>O(n · L²)</code>. بدون این محدودسازی بدترین حالت <code>O(n³)</code> بود. دقت کن <code>O(n · L)</code> ادعای درستی نیست، چون هزینه‌ی slice و هش خود زیررشته هم باید حساب شود. حافظه <code>O(n)</code> برای <code>dp</code> به‌علاوه‌ی <code>O(total words)</code> برای <code>Set</code>. Word Break II در بدترین حالت همه‌ی جملات ممکن را تولید می‌کند (نمایی) و memo جلوی تکرار را می‌گیرد.</p>',
      trace: '<p><code>s = "leetcode"</code>، <code>dict = {"leet", "code"}</code>:</p><ul><li><code>dp[0]=true</code>.</li><li><code>i=1..3</code>: هیچ برشی <code>j</code> با <code>dp[j]=true</code> واژه نمی‌دهد ← <code>dp[1..3]=false</code>.</li><li><code>i=4</code>: <code>j=0</code> ← <code>dp[0]</code> و <code>"leet"</code> در دیکشنری ← <code>dp[4]=true</code>.</li><li><code>i=5..7</code>: از <code>j=4</code> زیررشته‌های <code>"l"</code>، <code>"le"</code>، <code>"lee"</code> واژه نیستند ← <code>false</code>.</li><li><code>i=8</code>: <code>j=4</code> ← <code>dp[4]=true</code> و <code>"code"</code> در دیکشنری ← <code>dp[8]=true</code>. خروجی <code>true</code>.</li></ul>',
      pitfalls: [
        'فراموش کردن <code>dp[0] = true</code> ← هیچ تقسیمی شروع نمی‌شود.',
        'اندیس‌های برش: زیررشته‌ی <code>s.slice(j, i)</code> معادل <code>s[j..i-1]</code> است؛ اگر <code>j</code> را از 1 شروع کنی قسمت اول را از دست می‌دهی.',
        'استفاده از <code>includes</code> روی آرایه به جای <code>Set</code> ← کندتر؛ دیکشنری را <code>Set</code> کن.',
        'استفاده از آرای عمومی (<code>dp[i]</code> را از قبل صفر/غلط) و فراموش کردن <code>break</code> که فقط سرعت را بهتر می‌کند؛ بدون آن هم درست است.',
        'رشته‌ی خالی ← <code>true</code> طبق <code>dp[0]</code>؛ اگر قرارداد مسئله چیز دیگری گفت، بررسی کن.',
        'واژه‌ی خالی در دیکشنری ← حلقه‌های بی‌فایده؛ صورت مسئله معمولاً واژه‌ی خالی ندارد.',
        'در Word Break II فقط DP کافی نیست؛ باید ترکیب‌ها را با بازگشت تولید کنی و memo کنی تا از تکرار جلوگیری شود.'
      ],
      variants: [
        '<strong>Word Break II:</strong> همه‌ی جمله‌ها؛ DP + بازگشت با memo.',
        '<strong>Concatenated Words:</strong> واژه‌هایی که از اتصال دو واژه‌ی دیگر ساخته می‌شوند؛ مرتب‌سازی بر اساس طول و Word Break.',
        '<strong>Palindrome Partitioning:</strong> برش‌هایی که هر تکه پالیندروم است؛ جدول پالیندروم + بازگشت.',
        '<strong>Word Ladder:</strong> کوتاه‌ترین مسیر تبدیل واژه‌ها با BFS (گراف ضمنی).',
        '<strong>Segment String با هزینه (Minimum Cost):</strong> DP با min به جای boolean.',
        '<strong>سؤال بعدی:</strong> «اگر دیکشنری خیلی بزرگ بود چه؟» ← Trie برای جست‌وجوی پیشوندی + محدود کردن طول واژه‌ها؛ «اگر فقط زیررشته‌های مجاز (با ستاره) بود؟» ← DP با الگو.'
      ]
    }
  ]
});

(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'greedy',
  icon: '🎯',
  title: 'الگوریتم‌های حریصانه (Greedy)',
  desc: 'الگوریتم‌های حریصانه در هر گام بهترین انتخاب محلی را می‌کنند. باید بدانی چه زمانی این کار درست است (اثبات تبادل) و کِی جواب نمی‌دهد و باید سراغ DP بروی. این دسته کوتاه است ولی سؤال‌هایش پرتکرارند.',
  items: [
    {
      slug: 'activity-selection',
      title: 'Activity Selection / Non-overlapping Intervals — انتخاب بازه‌های سازگار',
      en: 'Activity Selection / Non-overlapping Intervals',
      lvl: 'junior',
      tags: ['greedy', 'sorting', 'intervals'],
      time: 'O(n log n)',
      space: 'O(n)',
      short: 'از بین بازه‌ها بیشترین تعداد بازه‌ی بدون هم‌پوشانی را انتخاب کن؛ با مرتب‌سازی بر اساس زمان پایان.',
      problem: '<p>فهرستی از بازه‌های <code>[start, end]</code> داری. بیشترین تعداد بازه‌ای را انتخاب کن که هیچ دو تایی با هم تداخل نداشته باشند (بازه‌هایی که فقط در یک نقطه به هم می‌رسند مثل <code>[1,2]</code> و <code>[2,3]</code> سازگار حساب می‌شوند).</p><p>مثال: <code>[[1,2], [2,3], [3,4], [1,3]]</code> ← <code>3</code> (<code>[1,2]، [2,3]، [3,4]</code>).</p>',
      idea: '<p>کدام بازه را اول برداریم؟ اگر همیشه بازه‌ای را انتخاب کنیم که <strong>زودتر تمام می‌شود</strong>، بیشترین زمان باقی‌مانده را برای بقیه‌ی بازه‌ها می‌خریم. این انتخاب حریصانه اثبات تبادلی دارد: فرض کن جواب بهینه‌ای هست که اولین بازه‌اش با بازه‌ی «زودترین پایان» فرق دارد؛ می‌توان اولین بازه‌ی آن بهینه را با زودترین بازه عوض کرد بدون اینکه جواب بدتر شود (چون زودتر تمام می‌شود و با هیچ‌کدام از بازه‌های بعدی تداخل پیدا نمی‌کند). پس مرتب‌سازی بر اساس <code>end</code> صعودی و سپس یک عبور خطی: اگر شروع بازه‌ی فعلی از پایان آخرین بازه‌ی انتخابی بزرگ‌تر یا مساوی بود، انتخابش کن. این همان مسئله‌ی «حداقل تعداد حذف برای بدون تداخل» است: جواب = <code>n - maxKept</code>.</p>',
      steps: [
        'بازه‌ها را بر اساس <code>end</code> صعودی مرتب کن (در تساوی، بر اساس <code>start</code>).',
        '<code>count = 0</code> و <code>lastEnd = -Infinity</code> بگذار.',
        'برای هر <code>[start, end]</code>: اگر <code>start &gt;= lastEnd</code> بود، بازه را انتخاب کن: <code>count++</code>، <code>lastEnd = end</code>.',
        'در پایان <code>count</code> را برگردان (حداکثر تعداد بازه‌های سازگار).'
      ],
      pseudo: `function maxActivities(intervals):
    sort intervals by end ascending (tie: by start ascending)
    count = 0
    lastEnd = -infinity
    for [start, end] in intervals:
        if start >= lastEnd:
            count = count + 1
            lastEnd = end
    return count`,
      js: `function maxActivities(intervals) {
  const sorted = intervals
    .map(([start, end]) => [start, end])
    .sort((a, b) => a[1] - b[1] || a[0] - b[0]);

  let count = 0;
  let lastEnd = -Infinity;
  for (const [start, end] of sorted) {
    if (start >= lastEnd) {
      count++;
      lastEnd = end;
    }
  }
  return count;
}

maxActivities([[1, 2], [2, 3], [3, 4], [1, 3]]);   // 3
maxActivities([[1, 10], [2, 3], [4, 5], [6, 7]]);  // 3  ([2,3],[4,5],[6,7])
maxActivities([]);                                  // 0

// حداقل تعداد حذف برای غیرهم‌پوشان شدن بازه‌ها
function eraseOverlapIntervals(intervals) {
  return intervals.length - maxActivities(intervals);
}
eraseOverlapIntervals([[1, 2], [2, 3], [3, 4], [1, 3]]);  // 1`,
      complexity: '<p>مرتب‌سازی <code>O(n log n)</code> و عبور <code>O(n)</code>: زمان <code>O(n log n)</code>. کد بالا برای دست‌نخورده ماندن ورودی یک کپی می‌گیرد، پس حافظه <code>O(n)</code> است. حتی اگر روی خود ورودی مرتب کنی، «مرتب‌سازی درجا یعنی حافظه‌ی کمکی <code>O(1)</code>» در جاوااسکریپت تضمین‌شده نیست: TimSort در V8 تا <code>O(n)</code> حافظه‌ی موقت می‌خواهد؛ پس حافظه‌ی کمکی را <code>O(n)</code> در بدترین حالت اعلام کن، مگر مرتب‌سازی واقعاً درجا پیاده کرده باشی. راه DP وزنی (هر بازه وزن داشته باشد) با مرتب‌سازی و binary search + DP حل می‌شود.</p>',
      trace: '<p><code>[[1,2], [2,3], [3,4], [1,3]]</code> مرتب بر اساس پایان: <code>[1,2]</code>، <code>[2,3]</code>، <code>[1,3]</code>، <code>[3,4]</code>.</p><ul><li><code>[1,2]</code>: <code>1 &gt;= -∞</code> ← انتخاب، <code>lastEnd=2</code>، <code>count=1</code>.</li><li><code>[2,3]</code>: <code>2 &gt;= 2</code> ← انتخاب، <code>lastEnd=3</code>، <code>count=2</code>.</li><li><code>[1,3]</code>: <code>1 &lt; 3</code> ← رد.</li><li><code>[3,4]</code>: <code>3 &gt;= 3</code> ← انتخاب، <code>count=3</code>.</li></ul>',
      pitfalls: [
        'مرتب‌سازی بر اساس <code>start</code> به جای <code>end</code> ← انتخاب‌های نادرست؛ مثال <code>[[1,10],[2,3],[4,5]]</code> اگر اول <code>[1,10]</code> را برداری فقط ۱ می‌گیری ولی جواب ۲ است.',
        'شرط سازگاری: برای بازه‌های «تماس‌دار» مثل <code>[1,2]</code> و <code>[2,3]</code> اینجا <code>start &gt;= lastEnd</code> درست است؛ اگر مسئله بگوید «تماس هم تداخل است» از <code>&gt;</code> استفاده کن.',
        'نگاه داشتن <code>lastEnd</code> به‌روز نشده یا مقایسه با <code>start</code> آخرین بازه به جای پایان آن.',
        'قاطی کردن با Merge Intervals: آنجا هدف ادغام بازه‌های هم‌پوشان است؛ اینجا انتخاب بیشترین بازه‌ی جدا.',
        'الگوریتم حریصانه برای «بازه‌های وزنی» (هر بازه ارزش داشته باشد) جواب نمی‌دهد؛ آنجا DP با مرتب‌سازی و <code>p(i)</code> (آخرین بازه‌ی سازگار قبل از i) لازم است.'
      ],
      variants: [
        '<strong>Non-overlapping Intervals / Min Removals:</strong> <code>n - maxActivities</code>.',
        '<strong>Meeting Rooms II:</strong> حداقل تعداد اتاق = بیشترین هم‌پوشانی هم‌زمان؛ با مرتب‌سازی شروع‌ها و پایان‌ها و دو اشاره‌گر یا هیپ کمینه.',
        '<strong>Minimum Number of Arrows to Burst Balloons:</strong> مرتب‌سازی بر اساس پایان؛ اگر شروع بالن بعدی بعد از پایان فعلی بود، یک تیر جدید لازم است.',
        '<strong>Merge Intervals:</strong> مرتب‌سازی بر اساس شروع و ادغام بازه‌های هم‌پوشان.',
        '<strong>Video Stitching / Minimum Taps to Water:</strong> حریصانه‌ی پرشی؛ در هر گام دورترین پوشش ممکن را بردار.',
        '<strong>Job Sequencing with Deadlines:</strong> مرتب‌سازی بر اساس سود نزولی و انتخاب با DSU/آرایه‌ی جای خالی.'
      ]
    },
    {
      slug: 'jump-game',
      title: 'Jump Game — بازی پرش (و کمترین پرش)',
      en: 'Jump Game / Jump Game II',
      lvl: 'mid',
      tags: ['greedy', 'array'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'از اندیس ۰ با پرش‌های حداکثر nums[i] شروع کن؛ آیا می‌توانی به آخر برسی؟ و اگر خواستند، کمترین تعداد پرش را حساب کن.',
      problem: '<p><strong>Jump Game:</strong> آرایه‌ی <code>nums</code> که <code>nums[i]</code> بیشترین طول پرش از اندیس i است. از اندیس 0 شروع می‌کنی. آیا می‌شود به آخرین اندیس رسید؟</p><p>مثال: <code>[2, 3, 1, 1, 4]</code> ← <code>true</code> (0→1→4)؛ <code>[3, 2, 1, 0, 4]</code> ← <code>false</code> (هر چقدر هم جلو بروی به اندیس ۳ با مقدار صفر گیر می‌کنی).</p><p><strong>Jump Game II:</strong> کمترین تعداد پرش برای رسیدن به آخر. برای <code>[2,3,1,1,4]</code> ← <code>2</code> (0→1→4).</p>',
      idea: '<p><strong>Jump Game:</strong> به جای امتحان کردن همه‌ی مسیرها (بازگشت نمایی یا DP <code>O(n²)</code>)، فقط دورترین اندیسی که تا الان می‌توانی برسی را نگه دار: <code>farthest</code>. اگر تا اندیس <code>i</code> که رسیده‌ای (یعنی <code>i &lt;= farthest</code>)، می‌توانی تا <code>i + nums[i]</code> بروی؛ <code>farthest = max(farthest, i + nums[i])</code>. اگر <code>farthest</code> از آخرین اندیس گذشت، جواب بله است. اگر در جایی <code>i &gt; farthest</code> شد (به اندیسی رسیدی که از دورترین دست‌نیافتنی است)، آن‌جا شکست می‌خوری. این یک حریصانه‌ی «دورترین پوشش» است.</p><p><strong>Jump Game II:</strong> همان ایده را لایه‌به‌لایه (مثل BFS) انجام بده: در هر «پرش»، دورترین نقطه‌ای که با یک پرش اضافه می‌توانی برسی را حساب کن. متغیر <code>currentEnd</code> انتهای محدوده‌ی پرش فعلی و <code>farthest</code> دورترین جای قابل دسترس است؛ وقتی <code>i</code> به <code>currentEnd</code> رسید، یعنی باید یک پرش دیگر بکنی (<code>jumps++</code>) و <code>currentEnd = farthest</code>.</p>',
      steps: [
        '<strong>Jump Game:</strong> <code>farthest = 0</code>؛ برای <code>i</code> از 0 تا آخر: اگر <code>i &gt; farthest</code> بود <code>false</code> برگردان؛ <code>farthest = max(farthest, i + nums[i])</code>؛ اگر <code>farthest &gt;= n - 1</code> بود <code>true</code> برگردان.',
        'در پایان <code>true</code> (یا <code>farthest &gt;= n - 1</code>).',
        '<strong>Jump Game II:</strong> <code>jumps = 0</code>، <code>currentEnd = 0</code>، <code>farthest = 0</code>؛ برای <code>i</code> از 0 تا <code>n - 2</code>: <code>farthest = max(farthest, i + nums[i])</code>؛ اگر <code>i === currentEnd</code> بود <code>jumps++</code>، <code>currentEnd = farthest</code>، و اگر <code>currentEnd &gt;= n - 1</code> بود <code>break</code>. در پایان <code>jumps</code>.'
      ],
      pseudo: `function canJump(nums):
    farthest = 0
    for i from 0 to length(nums) - 1:
        if i > farthest: return false
        farthest = max(farthest, i + nums[i])
        if farthest >= length(nums) - 1: return true
    return true

function jump(nums):                  // minimum jumps
    jumps = 0
    currentEnd = 0
    farthest = 0
    for i from 0 to length(nums) - 2:
        farthest = max(farthest, i + nums[i])
        if i == currentEnd:
            jumps = jumps + 1
            currentEnd = farthest
            if currentEnd >= length(nums) - 1: break
    return jumps`,
      js: `function canJump(nums) {
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false;          // this index is unreachable
    farthest = Math.max(farthest, i + nums[i]);
    if (farthest >= nums.length - 1) return true;
  }
  return true;
}

canJump([2, 3, 1, 1, 4]);   // true
canJump([3, 2, 1, 0, 4]);   // false
canJump([0]);                // true
canJump([0, 1]);             // false

function jump(nums) {
  let jumps = 0;
  let currentEnd = 0;
  let farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;
      if (currentEnd >= nums.length - 1) break;
    }
  }
  return jumps;
}

jump([2, 3, 1, 1, 4]);   // 2  (0 -> 1 -> 4)
jump([2, 3, 0, 1, 4]);   // 2
jump([0]);                // 0
// پیش‌شرط jump: رسیدن به آخر ممکن است (صورت مسئله‌ی استاندارد)؛
// روی [0, 1] بدون این پیش‌شرط، 1 برمی‌گرداند که غلط است، نه بی‌نهایت`,
      complexity: '<p>یک عبور روی آرایه: زمان <code>O(n)</code> و حافظه‌ی <code>O(1)</code> برای هر دو. راه DP از انتها <code>O(n²)</code> و راه بازگشت نمایی است. BFS لایه‌ای روی پرش‌ها هم <code>O(n²)</code> در بدترین حالت می‌شود؛ حریصانه‌ی بالا <code>O(n)</code> است.</p>',
      trace: '<p><strong>canJump</strong> روی <code>[2,3,1,1,4]</code>:</p><ul><li><code>i=0</code>: <code>i &lt;= farthest=0</code>؛ <code>farthest = max(0, 0+2) = 2</code>.</li><li><code>i=1</code>: <code>1 &lt;= 2</code>؛ <code>farthest = max(2, 1+3) = 4</code> ← <code>4 &gt;= 4</code> ← <code>true</code>.</li></ul><p><strong>canJump</strong> روی <code>[3,2,1,0,4]</code>: <code>i=0</code> ← farthest 3؛ <code>i=1</code> ← 3؛ <code>i=2</code> ← 3؛ <code>i=3</code> ← 3؛ <code>i=4</code>: <code>4 &gt; 3</code> ← <code>false</code>.</p><p><strong>jump</strong> روی <code>[2,3,1,1,4]</code>: <code>i=0</code>: farthest=2؛ <code>i=currentEnd=0</code> ← <code>jumps=1, currentEnd=2</code>. <code>i=1</code>: farthest=max(2,4)=4. <code>i=2=currentEnd</code> ← <code>jumps=2, currentEnd=4</code>؛ <code>currentEnd &gt;= n - 1</code> ← توقف ← خروجی 2.</p>',
      pitfalls: [
        'در Jump Game شرط <code>i &gt; farthest</code> را اول حلقه نگذاشتن ← ممکن است از اندیسی که دست‌نیافتنی است هم پرش کنی و جواب غلط <code>true</code> بدهی.',
        'مقایسه‌ی <code>farthest &gt;= n - 1</code> به جای <code>&gt; n - 1</code> (اندیس آخر خودش هم قابل قبول است).',
        'آرایه‌ی تک‌عضوی <code>[0]</code> ← از قبل در آخر هستی ← <code>true</code> (و <code>jump = 0</code>).',
        'در Jump Game II، حلقه را تا <code>n - 1</code> به جای <code>n - 2</code> بردن ← ممکن است یک پرش اضافه بشماری (چون <code>currentEnd</code> به آخر می‌رسد و بعد یک بار دیگر شرط صادق می‌شود).',
        'پیش‌شرط Jump Game II این است که رسیدن به آخر ممکن باشد (صورت مسئله‌ی استاندارد همین را تضمین می‌کند)؛ این پیش‌شرط را صریح بگو، چون روی ورودی دست‌نیافتنی مثل <code>[0,1]</code> تابع بی‌نهایت نمی‌شود بلکه عدد ظاهراً معتبر ولی غلط <code>1</code> برمی‌گرداند. اگر تضمین نبود، اول با <code>canJump</code> چک کن یا وقتی <code>farthest</code> از <code>currentEnd</code> جلوتر نرفت <code>-1</code> برگردان. آرایه‌ی خالی هم قرارداد جدا می‌خواهد: <code>canJump([])</code> در کد فعلی <code>true</code> می‌دهد؛ اگر مصاحبه‌گر چیز دیگری خواست همان‌جا مشخص کن.',
        'قاطی کردن با «کمترین تعداد پرش» و «حداکثر پوشش»: هر دو حریصانه‌اند ولی شمارش پرش‌ها با لایه‌بندی <code>currentEnd</code> انجام می‌شود.'
      ],
      variants: [
        '<strong>Jump Game III:</strong> از اندیس start با پرش‌های ±nums[i] می‌توانی به هر اندیسی برسی؟ با BFS/DFS و <code>visited</code> (مقادیر می‌توانند منفی باشند).',
        '<strong>Jump Game IV:</strong> از i می‌توانی به i±1 یا هر اندیس با مقدار مساوی بروی؛ BFS با گروه‌بندی اندیس‌ها بر اساس مقدار.',
        '<strong>Jump Game VII:</strong> رشته‌ی 0/1 و بازه‌ی پرش [minJump, maxJump]؛ BFS/DP با پنجره‌ی پیشوندی.',
        '<strong>Minimum Number of Taps to Open to Water a Garden:</strong> حریصانه‌ی پرشی: در هر نقطه دورترین پوشش را انتخاب کن.',
        '<strong>Video Stitching:</strong> همان حریصانه‌ی پرشی روی بازه‌های ویدیو.'
      ]
    },
    {
      slug: 'gas-station',
      title: 'Gas Station — پمپ بنزین (دور کامل)',
      en: 'Gas Station',
      lvl: 'mid',
      tags: ['greedy', 'array'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'در هر ایستگاه gas[i] بنزین می‌گیری و cost[i] خرج رفتن به ایستگاه بعد است؛ اندیس شروع مناسب برای یک دور کامل را پیدا کن.',
      problem: '<p>n ایستگاه در یک حلقه داری. <code>gas[i]</code> بنزینی است که در ایستگاه i می‌گیری و <code>cost[i]</code> بنزین لازم برای رفتن از ایستگاه i به i+1 است. با باک خالی از یک ایستگاه شروع می‌کنی. اگر بتوانی یک دور کامل بزنی و به ایستگاه شروع برگردی، آن اندیس را برگردان؛ در غیر این صورت <code>-1</code>. صورت مسئله‌ی کلاسیک (LeetCode) تضمین می‌کند جواب اگر باشد یکتاست؛ این قید ورودی است، نه قضیه‌ی عمومی: با <code>gas = [1,1]</code> و <code>cost = [1,1]</code> هر دو شروع معتبرند و الگوریتم یکی از آن‌ها (اولی) را برمی‌گرداند.</p><p>مثال: <code>gas = [1,2,3,4,5]</code>، <code>cost = [3,4,5,1,2]</code> ← <code>3</code>.</p>',
      idea: '<p>دو مشاهده‌ی کلیدی: (۱) اگر مجموع <code>gas</code> کمتر از مجموع <code>cost</code> باشد، هیچ دور کاملی ممکن نیست (بنزین کل کم است) ← <code>-1</code>. (۲) اگر از ایستگاه <code>i</code> شروع کنیم و در جایی باک منفی شود، آن‌گاه <strong>هیچ ایستگاهی بین i و آن نقطه هم نمی‌تواند شروع معتبر باشد</strong>؛ چون از هر کدام از آن‌ها شروع می‌کردیم، در همان مسیر با کمبود بنزین بیشتری روبه‌رو می‌شدیم (بنزین کمتری داشتیم). پس می‌توانیم همه‌ی آن‌ها را رد کنیم و از ایستگاه بعدی شروع کنیم. با یک عبور، <code>tank</code> را به‌روز می‌کنیم؛ اگر منفی شد <code>start = i + 1</code> و <code>tank = 0</code>. در پایان، اگر مجموع کل کافی بود، <code>start</code> جواب است.</p>',
      steps: [
        '<code>total = 0</code>، <code>tank = 0</code>، <code>start = 0</code> بگذار.',
        'برای <code>i</code> از 0 تا n-1: <code>diff = gas[i] - cost[i]</code>؛ <code>total += diff</code>؛ <code>tank += diff</code>.',
        'اگر <code>tank &lt; 0</code> بود: <code>start = i + 1</code> و <code>tank = 0</code> (از این‌جا به بعد دوباره حساب کن).',
        'در پایان اگر <code>total &lt; 0</code> بود <code>-1</code>، وگرنه <code>start</code> را برگردان.'
      ],
      pseudo: `function canCompleteCircuit(gas, cost):
    total = 0
    tank = 0
    start = 0
    for i from 0 to length(gas) - 1:
        diff = gas[i] - cost[i]
        total = total + diff
        tank = tank + diff
        if tank < 0:
            start = i + 1
            tank = 0
    if total < 0: return -1
    return start`,
      js: `function canCompleteCircuit(gas, cost) {
  let total = 0;
  let tank = 0;
  let start = 0;

  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff;
    tank += diff;
    if (tank < 0) {                 // cannot reach i + 1 from current start
      start = i + 1;                // no station up to i can be the answer
      tank = 0;
    }
  }
  return total < 0 ? -1 : start;
}

canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]);   // 3
canCompleteCircuit([2, 3, 4], [3, 4, 3]);               // -1
canCompleteCircuit([5], [4]);                           // 0
canCompleteCircuit([5], [6]);                           // -1`,
      complexity: '<p>یک عبور روی آرایه: زمان <code>O(n)</code> و حافظه‌ی <code>O(1)</code>. راه خام از هر ایستگاه شروع کردن و شبیه‌سازی دور کامل <code>O(n²)</code> است.</p>',
      trace: '<p><code>gas = [1,2,3,4,5]</code>، <code>cost = [3,4,5,1,2]</code>:</p><ul><li><code>i=0</code>: <code>diff = 1 - 3 = -2</code>؛ <code>total=-2</code>، <code>tank=-2 &lt; 0</code> ← <code>start=1</code>، <code>tank=0</code>.</li><li><code>i=1</code>: <code>2-4=-2</code>؛ <code>total=-4</code>؛ <code>tank=-2 &lt; 0</code> ← <code>start=2</code>، <code>tank=0</code>.</li><li><code>i=2</code>: <code>3-5=-2</code>؛ <code>total=-6</code>؛ <code>tank&lt;0</code> ← <code>start=3</code>، <code>tank=0</code>.</li><li><code>i=3</code>: <code>4-1=3</code>؛ <code>total=-3</code>؛ <code>tank=3</code>.</li><li><code>i=4</code>: <code>5-2=3</code>؛ <code>total=0</code>؛ <code>tank=6</code>. <code>total &gt;= 0</code> ← خروجی <code>3</code>.</li></ul>',
      pitfalls: [
        'برگرداندن <code>start</code> بدون بررسی <code>total &lt; 0</code>؛ اگر بنزین کل کم باشد، <code>start</code> ممکن است عددی مثل n (بیرون از بازه) شود.',
        'فراموش کردن صفر کردن <code>tank</code> بعد از شکست ← محاسبه‌ی بعدی آلوده می‌شود.',
        'فکر کردن اینکه وقتی باک منفی شد فقط باید یک ایستگاه جلو رفت؛ در واقع همه‌ی ایستگاه‌های بین start تا i رد می‌شوند و باید از i+1 شروع کرد.',
        'در صورت مسئله‌ی غیرحلقه‌ای یا با ظرفیت باک محدود، این حریصانه کافی نیست؛ آنجا DP/بازه‌ای لازم است (Gas Station با ظرفیت باک محدود: سؤال سینیور).',
        'حالت تک‌ایستگاه: <code>gas[0] &gt;= cost[0]</code> ← 0، وگرنه -1.',
        'استفاده از <code>Math.max</code>؟ نه؛ جمع ساده‌ی diff‌ها دقیق‌تر است.'
      ],
      variants: [
        '<strong>Maximum Sum Circular Subarray:</strong> حداکثر مجموع زیرآرایه‌ی دوری: یا Kadane معمولی یا <code>total - minSubarray</code> (به‌جز حالت همه منفی).',
        '<strong>Minimum Number of Refueling Stops:</strong> حریصانه با هیپ بیشینه: هر جا لازم شد از بیشترین سوخت‌های دیده‌شده استفاده کن.',
        '<strong>Lemonade Change / Gas Station variants:</strong> حریصانه‌ی ساده با شمارش اسکناس‌ها.',
        '<strong>Circular Tour در گراف:</strong> نسخه‌ی گراف/جاده‌ای همین مسئله با دایجسترا و محدودیت باک.',
        '<strong>سؤال بعدی:</strong> «چطور درستی الگوریتم را ثابت می‌کنی؟» ← دو نکته: اگر جمع کل <code>gas - cost</code> منفی باشد هیچ شروعی ممکن نیست؛ و اگر از یک شروع در ایستگاه <code>i</code> باک منفی شد، هیچ ایستگاهی بین شروع فعلی و <code>i</code> هم جواب نیست، چون از هرکدامشان با باک کمتر یا مساوی به همان نقطه می‌رسی؛ پس شروع بعدی <code>i + 1</code> است. یکتایی جواب را ثابت نکن، چون عموماً درست نیست و فقط قید صورت مسئله‌ی کلاسیک است.'
      ]
    }
  ]
});

(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'bits-math',
  icon: '🔢',
  title: 'بیت‌ها و ریاضی',
  desc: 'عملیات بیتی پرکاربرد (XOR، شمارش بیت، توان دو)، GCD و غربال اعداد اول، توان سریع و جذر صحیح. سؤال‌های کوتاهی که اگر الگو را بدانی در چند دقیقه حل می‌شوند و امتیاز خوبی دارند.',
  items: [
    {
      slug: 'bit-tricks',
      title: 'عملیات بیتی پرکاربرد — Single Number، شمارش بیت، توان دو، عدد گم‌شده',
      en: 'Bit Manipulation Essentials',
      lvl: 'mid',
      tags: ['bit manipulation', 'xor', 'array'],
      time: 'O(n) / O(log n)',
      space: 'O(1)',
      short: 'چهار مسئله‌ی کلاسیک بیتی که همه با ویژگی‌های XOR و AND/NAND حل می‌شوند.',
      problem: '<p>(۱) <strong>Single Number:</strong> هر عدد در آرایه دو بار ظاهر شده به‌جز یکی؛ آن عدد یکتا را پیدا کن. مثال: <code>[4,1,2,1,2]</code> ← <code>4</code>.</p><p>(۲) <strong>Counting Bits:</strong> برای هر <code>i</code> از 0 تا n، تعداد بیت‌های 1 در نمایش دودویی i را برگردان. مثال <code>n=5</code> ← <code>[0,1,1,2,1,2]</code>.</p><p>(۳) <strong>Power of Two:</strong> آیا n توانی از ۲ است؟ مثال: 16 ← <code>true</code>، 18 ← <code>false</code>.</p><p>(۴) <strong>Missing Number:</strong> آرایه‌ی n عدد یکتا از 0 تا n که یک عدد جا افتاده؛ آن را پیدا کن. مثال: <code>[0,1,3]</code> ← <code>2</code>.</p>',
      idea: '<p>سه ابزار اصلی: (۱) <strong>XOR</strong> خاصیت‌های <code>a ^ a = 0</code> و <code>a ^ 0 = a</code> دارد و جابه‌جایی‌پذیر است؛ پس اگر همه‌ی اعضا را XOR کنی، اعداد تکراری حذف می‌شوند و تنها عدد یکتا می‌ماند. (۲) <strong><code>n &amp; (n - 1)</code></strong> پایین‌ترین بیت 1 را پاک می‌کند؛ برای شمارش بیت‌های 1 در یک عدد می‌توانی آن‌قدر این کار را تکرار کنی تا صفر شود. همچنین عددی توان دو است اگر مثبت باشد و <code>n &amp; (n - 1) === 0</code> (دقیقاً یک بیت 1 دارد). (۳) <strong>جمع/شمارش بیت‌ها با DP:</strong> <code>bits[i] = bits[i &gt;&gt; 1] + (i &amp; 1)</code>؛ چون با حذف آخرین بیت (تقسیم بر 2)، تعداد بیت‌های 1 یکی کم می‌شود و آخرین بیت هم <code>i &amp; 1</code> است. (۴) <strong>عدد گم‌شده:</strong> XOR همه‌ی اعداد 0 تا n با XOR همه‌ی اعضای آرایه؛ اعداد مشترک حذف می‌شوند و جواب می‌ماند. راه دیگر: مجموع 0 تا n منهای مجموع آرایه.</p>',
      steps: [
        '<strong>Single Number:</strong> <code>result = 0</code>؛ برای هر عدد <code>result ^= num</code>؛ در پایان <code>result</code>.',
        '<strong>Counting Bits:</strong> <code>bits = new Array(n + 1).fill(0)</code>؛ برای <code>i</code> از 1 تا n: <code>bits[i] = bits[i &gt;&gt; 1] + (i &amp; 1)</code>.',
        '<strong>Power of Two:</strong> <code>return n &gt; 0 &amp;&amp; (n &amp; (n - 1)) === 0</code>.',
        '<strong>Missing Number:</strong> <code>xor = 0</code>؛ برای <code>i</code> از 0 تا n: <code>xor ^= i</code>؛ برای هر <code>num</code> در آرایه: <code>xor ^= num</code>؛ <code>return xor</code>.'
      ],
      pseudo: `function singleNumber(nums):
    result = 0
    for num in nums: result = result XOR num
    return result

function countBits(n):
    bits = array of (n + 1) zeros
    for i from 1 to n:
        bits[i] = bits[i >> 1] + (i & 1)
    return bits

function isPowerOfTwo(n):
    return n > 0 and (n AND (n - 1)) == 0

function missingNumber(nums):
    result = 0
    for i from 0 to length(nums): result = result XOR i
    for num in nums: result = result XOR num
    return result`,
      js: `// 1) Single Number — every element appears twice except one
function singleNumber(nums) {
  // دامنه: اعداد صحیح ۳۲بیتی علامت‌دار؛ XOR بیت‌های بالاتر را دور می‌ریزد
  let result = 0;
  for (const num of nums) {
    if (!Number.isInteger(num) || num < -(2 ** 31) || num > 2 ** 31 - 1) {
      throw new RangeError('singleNumber فقط برای اعداد صحیح ۳۲بیتی است');
    }
    result ^= num;      // x ^ x = 0, x ^ 0 = x
  }
  return result;
}
singleNumber([4, 1, 2, 1, 2]);   // 4
singleNumber([2, 2, 1]);         // 1
singleNumber([1]);               // 1

// 2) Counting Bits — bits count for every number 0..n
function countBits(n) {
  const bits = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    bits[i] = bits[i >> 1] + (i & 1);
  }
  return bits;
}
countBits(5);    // [0, 1, 1, 2, 1, 2]
countBits(2);    // [0, 1, 1]

// 3) Power of Two — دامنه: اعداد صحیح ۳۲بیتی؛ بیرون از آن خطا می‌دهد
function isPowerOfTwo(n) {
  if (!Number.isInteger(n) || n > 2 ** 31 - 1) {
    throw new RangeError('isPowerOfTwo فقط برای اعداد صحیح تا 2^31 - 1 است');
  }
  return n > 0 && (n & (n - 1)) === 0;
}
isPowerOfTwo(16);   // true   (10000 & 01111 = 0)
isPowerOfTwo(18);   // false
isPowerOfTwo(0);    // false
isPowerOfTwo(1);    // true   (2^0)

// 4) Missing Number in 0..n
function missingNumber(nums) {
  let result = nums.length;               // start with n
  for (let i = 0; i < nums.length; i++) {
    result ^= i ^ nums[i];
  }
  return result;
}
missingNumber([0, 1, 3]);   // 2
missingNumber([3, 0, 1]);   // 2
missingNumber([0]);         // 1

// Hamming weight (number of 1 bits) with n & (n - 1)
function hammingWeight(n) {
  // دامنه: 0 تا 2^32 - 1؛ بالاتر از آن بیت‌ها دور ریخته می‌شوند
  if (!Number.isInteger(n) || n < 0 || n > 2 ** 32 - 1) {
    throw new RangeError('hammingWeight فقط برای 0 تا 2^32 - 1 است');
  }
  let count = 0;
  while (n !== 0) {
    n = n & (n - 1);             // clear the lowest set bit
    count++;
  }
  return count;
}
hammingWeight(11);   // 3  (1011)`,
      complexity: '<p>Single Number: زمان <code>O(n)</code> و حافظه <code>O(1)</code> (راه هش‌مپ هم <code>O(n)</code> است ولی حافظه‌ی <code>O(n)</code> می‌خواهد). Counting Bits: <code>O(n)</code> زمان و <code>O(n)</code> حافظه برای خروجی. Power of Two و Missing Number: <code>O(1)</code> و <code>O(n)</code> با حافظه‌ی <code>O(1)</code>. Hamming Weight: <code>O(تعداد بیت‌های 1)</code> که حداکثر ۳۲ است.</p>',
      trace: '<p><strong>Single Number</strong> روی <code>[4,1,2,1,2]</code>: <code>0^4=4</code>؛ <code>4^1=5</code>؛ <code>5^2=7</code>؛ <code>7^1=6</code>؛ <code>6^2=4</code> ← خروجی 4.</p><p><strong>Counting Bits</strong> برای n=5: <code>bits[0]=0</code>؛ <code>bits[1]=bits[0]+1=1</code>؛ <code>bits[2]=bits[1]+0=1</code>؛ <code>bits[3]=bits[1]+1=2</code>؛ <code>bits[4]=bits[2]+0=1</code>؛ <code>bits[5]=bits[2]+1=2</code> ← <code>[0,1,1,2,1,2]</code>.</p><p><strong>Missing Number</strong> روی <code>[0,1,3]</code>: <code>result=3</code> (n)؛ <code>i=0: 3^0^0=3</code>؛ <code>i=1: 3^1^1=3</code>؛ <code>i=2: 3^2^3 = 2</code> ← خروجی 2.</p>',
      pitfalls: [
        'دامنه‌ی همه‌ی این ترفندها اعداد ۳۲بیتی است، چون عملگرهای بیتی جاوااسکریپت اول عدد را به int32 تبدیل می‌کنند و بیت‌های بالاتر از ۳۲ دور ریخته می‌شوند: <code>isPowerOfTwo(3 * 2**32)</code> غلط <code>true</code> می‌دهد، <code>singleNumber([2**31])</code> مقدار <code>-2147483648</code> برمی‌گرداند و <code>hammingWeight(2**32 + 1)</code> به جای 2 مقدار 1 می‌دهد. <code>&gt;&gt;&gt; 0</code> این را درست نمی‌کند، چون بیت‌های دورریخته‌شده برنمی‌گردند؛ یا دامنه‌ی ۳۲بیتی را صریح اعلام و با guard رد کن (مثل کد)، یا نسخه‌ی <code>BigInt</code> بنویس.',
        '<code>n &amp; (n - 1)</code> برای <code>n = 0</code> هم صفر می‌دهد؛ به همین دلیل شرط <code>n &gt; 0</code> در Power of Two را حذف نکن، وگرنه صفر اشتباه «توان دو» شمرده می‌شود.',
        'در Single Number اگر هر عدد سه بار تکرار شود (Single Number II)، XOR ساده کار نمی‌کند؛ باید تعداد بیت‌های هر موقعیت را mod 3 بشماری.',
        'در Missing Number فراموش کردن عدد n در XOR (چون بازه 0 تا n است) یا جمع زدن اشتباه؛ راه مجموع: <code>n*(n+1)/2 - sum(nums)</code>.',
        'اعداد منفی در شمارش بیت‌ها؛ صورت مسئله معمولاً n غیرمنفی است وگرنه باید تعریف ۳۲بیتی (two complement) را در نظر بگیری.',
        'در Single Number III (دو عدد یکتا) XOR کل فقط a^b را می‌دهد؛ باید با <code>x &amp; -x</code> یک بیت متمایز را برداری و آرایه را به دو گروه تقسیم کنی.'
      ],
      variants: [
        '<strong>Single Number II:</strong> هر عضو ۳ بار به‌جز یکی؛ بیت‌به‌بیت mod 3 (یا روش DP با دو متغیر <code>ones/twos</code>).',
        '<strong>Single Number III:</strong> دو عدد یکتا؛ XOR کل + جدا کردن با پایین‌ترین بیت 1 (<code>diff &amp; -diff</code>).',
        '<strong>Reverse Bits:</strong> ۳۲ بیت عدد را برعکس کن؛ حلقه‌ی ۳۲ گامی با <code>result = (result &lt;&lt; 1) | (n &amp; 1)</code>.',
        '<strong>Number of 1 Bits:</strong> همان <code>n &amp;= n - 1</code>؛ Hamming Weight.',
        '<strong>Subsets با بیت‌ماسک:</strong> هر عدد 0 تا <code>2ⁿ - 1</code> یک زیرمجموعه را نشان می‌دهد؛ برای n کوچک جایگزین بازگشت است.',
        '<strong>XOR کاربردها:</strong> رمزنگاری ساده (XOR دو بار = خودش)، پیدا کردن عدد متفاوت، parity، Fenwick/prefix XOR.'
      ]
    },
    {
      slug: 'gcd-sieve',
      title: 'GCD و اعداد اول — الگوریتم اقلیدس و غربال اراتوستن',
      en: 'GCD (Euclidean Algorithm) & Sieve of Eratosthenes',
      lvl: 'junior',
      tags: ['math', 'gcd', 'prime numbers', 'sieve'],
      time: 'O(log min(a,b)) / O(n log log n)',
      space: 'O(1) / O(n)',
      short: 'بزرگ‌ترین مقسوم‌علیه مشترک با الگوریتم اقلیدس و شمارش اعداد اول تا n با غربال اراتوستن.',
      problem: '<p>(۱) <strong>GCD:</strong> بزرگ‌ترین مقسوم‌علیه مشترک دو عدد <code>a</code> و <code>b</code> را پیدا کن. مثال: <code>gcd(48, 18) = 6</code>.</p><p>(۲) <strong>Count Primes:</strong> تعداد اعداد اول کمتر از <code>n</code> را برگردان. مثال: <code>n = 10</code> ← <code>4</code> (2، 3، 5، 7).</p><p>(۳) <strong>GCD of Strings:</strong> بزرگ‌ترین رشته‌ای که با تکرارش هر دو رشته ساخته می‌شوند. مثال <code>"ABCABC"</code> و <code>"ABC"</code> ← <code>"ABC"</code>.</p>',
      idea: '<p><strong>الگوریتم اقلیدس:</strong> <code>gcd(a, b) = gcd(b, a mod b)</code> و پایه <code>gcd(a, 0) = a</code>. چون باقی‌مانده‌ها به سرعت کوچک می‌شوند (حداقل نصف می‌شوند در هر دو گام)، تعداد گام‌ها <code>O(log min(a, b))</code> است. برای اعداد منفی، قدر مطلق بگیر. <strong>LCM</strong> از رابطه‌ی <code>a × b / gcd(a, b)</code> به دست می‌آید (برای جلوگیری از سرریز: <code>(a / gcd(a, b)) * b</code>).</p><p><strong>غربال اراتوستن:</strong> آرایه‌ی بولین <code>isPrime</code> به طول n (همه true، بعد 0 و 1 را false کن). برای <code>i</code> از 2 تا <code>sqrt(n)</code>: اگر <code>isPrime[i]</code> بود، همه‌ی مضرب‌های <code>i</code> از <code>i*i</code> به بعد را false کن. چرا از <code>i*i</code>؟ چون مضرب‌های کوچک‌تر (مثل <code>2i</code>) قبلاً با اعداد اول کوچک‌تر خط خورده‌اند. در پایان تعداد trueها جواب است. با علامت زدن از <code>i*i</code>، پیچیدگی <code>O(n log log n)</code> است.</p>',
      steps: [
        '<strong>gcd:</strong> تا وقتی <code>b !== 0</code>: <code>[a, b] = [b, a % b]</code>؛ در پایان <code>Math.abs(a)</code> را برگردان (یا <code>a</code> اگر ورودی مثبت است).',
        '<strong>gcdArray:</strong> از اول تا آخر <code>g = gcd(g, nums[i])</code>؛ اگر g به 1 رسید می‌توانی زودتر تمام کنی.',
        '<strong>countPrimes:</strong> اگر <code>n &lt;= 2</code> بود 0 برگردان؛ <code>isPrime = new Array(n).fill(true)</code>؛ <code>isPrime[0] = isPrime[1] = false</code>.',
        'برای <code>i</code> از 2 تا <code>i * i &lt; n</code>: اگر <code>isPrime[i]</code> بود، برای <code>j</code> از <code>i * i</code> تا n گام <code>i</code>: <code>isPrime[j] = false</code>.',
        'تعداد <code>true</code>ها را بشمار و برگردان.'
      ],
      pseudo: `function gcd(a, b):
    a = abs(a); b = abs(b)
    while b != 0:
        temp = b
        b = a mod b
        a = temp
    return a

function countPrimes(n):
    if n <= 2: return 0
    isPrime = array of n filled with true
    isPrime[0] = false; isPrime[1] = false
    for i from 2 while i * i < n:
        if isPrime[i]:
            for j from i * i to n - 1 step i:
                isPrime[j] = false
    count = 0
    for i from 2 to n - 1:
        if isPrime[i]: count = count + 1
    return count`,
      js: `function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

gcd(48, 18);   // 6
gcd(17, 13);   // 1
gcd(0, 5);     // 5

const lcm = (a, b) => (a === 0 || b === 0 ? 0 : Math.abs(a / gcd(a, b) * b));
lcm(4, 6);     // 12
lcm(0, 0);     // 0  (بدون guard، تقسیم بر gcd صفر NaN می‌داد)

function gcdArray(nums) {
  return nums.reduce((g, x) => gcd(g, x), 0);
}
gcdArray([12, 18, 24]);   // 6

function countPrimes(n) {
  if (n <= 2) return 0;
  const isPrime = new Array(n).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;
  for (let i = 2; i * i < n; i++) {
    if (!isPrime[i]) continue;
    for (let j = i * i; j < n; j += i) {
      isPrime[j] = false;
    }
  }
  let count = 0;
  for (let i = 2; i < n; i++) if (isPrime[i]) count++;
  return count;
}

countPrimes(10);    // 4  (2, 3, 5, 7)
countPrimes(0);     // 0
countPrimes(2);     // 0  (primes < 2)
countPrimes(20);    // 8

// GCD of Strings (LeetCode 1071)
function gcdOfStrings(str1, str2) {
  if (str1 + str2 !== str2 + str1) return '';
  const len = gcd(str1.length, str2.length);
  return str1.slice(0, len);
}
gcdOfStrings('ABCABC', 'ABC');   // 'ABC'
gcdOfStrings('ABABAB', 'ABAB');  // 'AB'
gcdOfStrings('LEET', 'CODE');    // ''`,
      complexity: '<p><strong>GCD:</strong> زمان <code>O(log min(a, b))</code> و حافظه <code>O(1)</code> (نسخه‌ی بازگشتی <code>O(log)</code> پشته). <strong>غربال:</strong> زمان <code>O(n log log n)</code> و حافظه <code>O(n)</code>. <strong>GCD array:</strong> <code>O(n log V)</code> که V بزرگ‌ترین عدد است. <strong>GCD of Strings:</strong> الحاق رشته‌ها <code>O(n + m)</code> و <code>gcd</code> روی طول‌ها؛ کل <code>O(n + m)</code>.</p>',
      trace: '<p><strong>gcd(48, 18):</strong> <code>48 % 18 = 12</code> ← <code>(18, 12)</code>؛ <code>18 % 12 = 6</code> ← <code>(12, 6)</code>؛ <code>12 % 6 = 0</code> ← <code>(6, 0)</code> ← خروجی <code>6</code>.</p><p><strong>countPrimes(10):</strong> <code>isPrime = [F,F,T,T,T,T,T,T,T,T]</code>؛ <code>i=2</code>: <code>i*i=4 &lt; 10</code> ← <code>j=4,6,8</code> false؛ <code>i=3</code>: <code>9 &lt; 10</code> ← <code>j=9</code> false؛ <code>i=4</code>: <code>16 ≥ 10</code> ← توقف. trueها: 2، 3، 5، 7 ← <code>4</code>.</p>',
      pitfalls: [
        'در غربال از <code>j = 2 * i</code> شروع کردن هم درست کار می‌کند ولی کمی کندتر است؛ از <code>i * i</code> شروع کن. شرط حلقه‌ی بیرونی <code>i * i &lt; n</code> کافی است (لازم نیست تا n بروی).',
        'فراموش کردن <code>isPrime[0] = isPrime[1] = false</code> ← 0 و 1 را اول می‌شمارد.',
        'در GCD اعداد منفی: <code>a % b</code> در جاوااسکریپت علامت دلخواه می‌دهد؛ <code>Math.abs</code> ورودی‌ها را امن می‌کند. حالت <code>gcd(0, 0) = 0</code>.',
        '<code>lcm = a * b / gcd</code> برای اعداد بزرگ ممکن است سرریز کند؛ اول تقسیم کن: <code>(a / gcd) * b</code>. حالت صفر را هم جدا هندل کن: <code>lcm(0, 0)</code> بدون guard تقسیم بر صفر و <code>NaN</code> می‌دهد؛ قرارداد رایج برگرداندن 0 است.',
        'در GCD of Strings فراموش کردن شرط <code>str1 + str2 === str2 + str1</code> ← ممکن است طول درست باشد ولی رشته‌ها الگوی مشترک نداشته باشند.',
        'شرط <code>n &lt;= 2</code> در countPrimes: تعداد اعداد اول کمتر از 2 صفر و کمتر از 3 یک است (2)؛ حواست به «کمتر از n» در برابر «تا n» باشد.',
        'غربال برای n خیلی بزرگ (مثلاً ۱۰⁹) حافظه‌ی زیادی می‌گیرد؛ آنجا غربال قطعه‌ای یا آزمون تقسیم تا جذر را مطرح کن.'
      ],
      variants: [
        '<strong>GCD of Strings:</strong> اگر <code>a + b === b + a</code> بود، جواب <code>a.slice(0, gcd(a.length, b.length))</code> است.',
        '<strong>LCM:</strong> <code>a / gcd(a, b) * b</code>؛ برای چند عدد به صورت تدریجی حساب کن.',
        '<strong>Prime Factorization:</strong> تقسیم مکرر بر 2 و بعد اعداد فرد تا جذر؛ <code>O(sqrt(n))</code>.',
        '<strong>Sieve with smallest prime factor:</strong> برای عامل‌سازی سریع چندین عدد؛ آرایه‌ی SPF.',
        '<strong>Extended Euclidean:</strong> ضرایب بزو (<code>ax + by = gcd</code>)؛ پایه‌ی معکوس ضرب مدولی.',
        '<strong>Count Primes در بازه [L, R]:</strong> غربال قطعه‌ای با اعداد اول تا <code>sqrt(R)</code>.'
      ]
    },
    {
      slug: 'pow-fast',
      title: 'توان سریع و جذر صحیح — Pow(x, n) و Sqrt(x)',
      en: 'Pow(x, n) & Sqrt(x)',
      lvl: 'mid',
      tags: ['math', 'binary exponentiation', 'binary search'],
      time: 'O(log n) / O(log x)',
      space: 'O(1)',
      short: 'توان x به n را در O(log n) با مربع‌سازی دودویی حساب کن و جذر صحیح floor(sqrt(x)) را با جست‌وجوی دودویی پیدا کن.',
      problem: '<p>(۱) <strong>Pow(x, n):</strong> <code>x</code> به توان <code>n</code> را حساب کن، که n می‌تواند منفی باشد. بدون استفاده از تابع توان آماده و در <code>O(log n)</code>. مثال: <code>2^10 = 1024</code>، <code>2^-2 = 0.25</code>.</p><p>(۲) <strong>Sqrt(x):</strong> جذر صحیح <code>floor(sqrt(x))</code> را برای <code>x &gt;= 0</code> برگردان. مثال: <code>sqrt(8) = 2</code>، <code>sqrt(9) = 3</code>.</p>',
      idea: '<p><strong>توان سریع (Binary Exponentiation):</strong> اگر n زوج باشد، <code>x^n = (x^(n/2))²</code>؛ اگر فرد باشد، <code>x^n = x × x^(n-1)</code>. با این کار تعداد ضرب‌ها از n به <code>O(log n)</code> می‌رسد. نسخه‌ی حلقه‌ای: <code>result = 1</code>، <code>base = x</code>، <code>exp = |n|</code>؛ تا وقتی <code>exp &gt; 0</code>: اگر بیت آخر exp یک بود <code>result *= base</code>؛ <code>base *= base</code>؛ <code>exp = floor(exp / 2)</code>. در پایان اگر n منفی بود <code>1 / result</code>. (اگر می‌خواهی <code>x^0 = 1</code> و <code>0^0 = 1</code> را هم پوشش بدهی، همین نتیجه است.)</p><p><strong>جذر صحیح:</strong> بازه‌ی جست‌وجو <code>[0, x]</code>؛ میانه <code>mid</code> را امتحان کن: اگر <code>mid * mid &lt;= x</code> بود، <code>mid</code> کاندید است و به راست برو (<code>lo = mid + 1</code>)؛ وگرنه <code>hi = mid - 1</code>. آخرین کاندید جواب است. روش دوم، نیوتون <code>r = (r + x / r) / 2</code> تا همگرایی؛ و روش سوم <code>Math.floor(Math.sqrt(x))</code> که در مصاحبه‌ی الگوریتمی معمولاً قبول نیست (باید الگوریتم را نشان بدهی).</p>',
      steps: [
        '<strong>Pow:</strong> <code>exp = Math.abs(n)</code>، <code>base = x</code>، <code>result = 1</code>.',
        'تا وقتی <code>exp &gt; 0</code>: اگر <code>exp % 2 === 1</code> بود <code>result *= base</code>؛ <code>base *= base</code>؛ <code>exp = Math.floor(exp / 2)</code>.',
        'در پایان <code>n &lt; 0 ? 1 / result : result</code> را برگردان.',
        '<strong>Sqrt:</strong> <code>lo = 0</code>، <code>hi = x</code>، <code>ans = 0</code>؛ تا وقتی <code>lo &lt;= hi</code>: <code>mid = Math.floor((lo + hi) / 2)</code>؛ اگر <code>mid * mid &lt;= x</code> بود <code>ans = mid</code> و <code>lo = mid + 1</code>؛ وگرنه <code>hi = mid - 1</code>.',
        'در پایان <code>ans</code> را برگردان.'
      ],
      pseudo: `function myPow(x, n):
    exp = abs(n)
    base = x
    result = 1
    while exp > 0:
        if exp mod 2 == 1:
            result = result * base
        base = base * base
        exp = floor(exp / 2)
    if n < 0: return 1 / result
    return result

function mySqrt(x):
    lo = 0; hi = x; ans = 0
    while lo <= hi:
        mid = floor((lo + hi) / 2)
        if mid * mid <= x:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
      js: `function myPow(x, n) {
  if (!Number.isInteger(n)) throw new RangeError('توان باید عدد صحیح باشد');
  let exp = Math.abs(n);
  let base = x;
  let result = 1;
  while (exp > 0) {
    if (exp % 2 === 1) result *= base;
    base *= base;
    exp = Math.floor(exp / 2);
  }
  return n < 0 ? 1 / result : result;
}

myPow(2, 10);    // 1024
myPow(2, -2);    // 0.25
myPow(2.1, 3);   // 9.261
myPow(5, 0);     // 1

// recursive version (handles negative exponent via exp = |n|)
function powRec(x, n) {
  if (!Number.isInteger(n)) throw new RangeError('توان باید عدد صحیح باشد');
  const exp = Math.abs(n);
  if (exp === 0) return 1;
  const half = powRec(x, Math.floor(exp / 2));
  const value = exp % 2 === 0 ? half * half : half * half * x;
  return n < 0 ? 1 / value : value;
}
powRec(2, 10);   // 1024
powRec(2, -2);   // 0.25

function mySqrt(x) {
  if (!Number.isInteger(x) || x < 0) throw new RangeError('mySqrt فقط برای عدد صحیح نامنفی است');
  let lo = 0;
  let hi = x;
  let ans = 0;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (mid * mid <= x) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

mySqrt(8);    // 2
mySqrt(9);    // 3
mySqrt(0);    // 0
mySqrt(1);    // 1
mySqrt(2147395599);  // 46339

// Newton method for sqrt
function mySqrtNewton(x) {
  if (!Number.isInteger(x) || x < 0) throw new RangeError('mySqrtNewton فقط برای عدد صحیح نامنفی است');
  if (x < 2) return x;
  let r = x;
  while (r * r > x) r = Math.floor((r + Math.floor(x / r)) / 2);
  return r;
}
mySqrtNewton(8);   // 2`,
      complexity: '<p><strong>myPow:</strong> هر گام exp را نصف می‌کند: زمان <code>O(log |n|)</code> و حافظه‌ی <code>O(1)</code> (نسخه‌ی بازگشتی <code>O(log n)</code> پشته). راه ساده‌ی ضرب n باره <code>O(n)</code> است و برای n منفی/بزرگ مناسب نیست. <strong>mySqrt:</strong> جست‌وجوی دودویی روی بازه‌ی <code>[0, x]</code>: زمان <code>O(log x)</code> و حافظه <code>O(1)</code>؛ نیوتون معمولاً چند گام و همگرایی درجه دو دارد.</p>',
      trace: '<p><strong>myPow(2, 10):</strong> <code>result=1, base=2, exp=10</code>.</p><ul><li>exp=10 زوج ← base=4، exp=5.</li><li>exp=5 فرد ← result=4، base=16، exp=2.</li><li>exp=2 زوج ← base=256، exp=1.</li><li>exp=1 فرد ← result=4×256=1024، base=65536، exp=0 ← خروجی 1024.</li></ul><p><strong>mySqrt(8):</strong> <code>lo=0, hi=8</code>؛ mid=4 → <code>16&gt;8</code> ← hi=3؛ mid=1 → <code>1≤8</code> ← ans=1, lo=2؛ mid=2 → <code>4≤8</code> ← ans=2, lo=3؛ mid=3 → <code>9&gt;8</code> ← hi=2 ← توقف ← خروجی 2.</p>',
      pitfalls: [
        'توان منفی: <code>n = -2</code> باید <code>1 / result</code> برگرداند؛ فراموش کردن این شاخه خروجی بزرگ می‌دهد.',
        'در محاسبه‌ی <code>exp = Math.abs(n)</code> با n خیلی منفی در زبان‌های ۳۲بیتی سرریز می‌شود؛ در جاوااسکریپت اعداد اعشاری ۵۳بیتی هستند و برای ورودی‌های متعارف مشکلی نیست.',
        'در جذر، شرط <code>mid * mid &lt;= x</code> با <code>mid * mid &lt; x</code> اشتباه نشود؛ برای مربع کامل باید خود mid جواب باشد.',
        'در زبان‌هایی که سرریز عدد صحیح دارند، <code>mid * mid</code> ممکن است سرریز کند؛ از <code>mid &lt;= x / mid</code> استفاده کن.',
        'پیش‌شرط‌ها را اعمال کن، وگرنه جواب ظاهراً معقول ولی غلط می‌گیری: <code>myPow(2, 0.5)</code> بدون guard مقدار 1 می‌داد و <code>mySqrt(-4)</code> مقدار 0 در حالی که نسخه‌ی نیوتون <code>-4</code> برمی‌گرداند. کد این صفحه برای توان غیرصحیح و جذر منفی/غیرصحیح خطا می‌دهد. حالت <code>x = 0</code> در mySqrt هم درست است: حلقه با <code>lo=0, hi=0</code> یک بار اجرا می‌شود و <code>ans=0</code> برمی‌گرداند.',
        'برای توان با اعداد خیلی بزرگ یا مبنای اعشاری، دقت <code>Number</code> محدود است؛ در صورت مسئله‌های واقعی از <code>BigInt</code> یا محاسبه‌ی ماژولار استفاده کن.',
        'در myPow(1, n) یا myPow(-1, n) کد بالا سریع و درست است؛ ولی myPow(0, -1) تعریف‌نشده (تقسیم بر صفر) است؛ صورت مسئله معمولاً n منفی با x=0 را نمی‌دهد.'
      ],
      variants: [
        '<strong>Super Pow / Pow(x, n) mod m:</strong> نسخه‌ی ماژولار: در هر ضرب <code>% m</code> بزن و نما را به صورت آرایه‌ی رقم‌ها (n خیلی بزرگ) با <code>result = result^10 × x^(digit)</code> حساب کن.',
        '<strong>Sqrt(x) با نیوتون:</strong> <code>r = (r + x / r) / 2</code> تا <code>r * r &lt;= x</code>؛ همگرایی سریع‌تر از دودویی.',
        '<strong>Valid Perfect Square:</strong> با جست‌وجوی دودویی یا <code>isqrt</code> ببین مربع کامل است.',
        '<strong>Fast Fibonacci با ماتریس:</strong> <code>[[1,1],[1,0]]^n</code> با همان مربع‌سازی دودویی در <code>O(log n)</code>.',
        '<strong>Count Good Numbers:</strong> توان‌های 5 و 4 با نماهای بزرگ و mod؛ همان تکنیک.',
        '<strong>سؤال بعدی:</strong> «اگر n خیلی بزرگ (مثلاً ۱۰¹⁸) بود؟» ← <code>Math.abs</code> و <code>exp % 2</code> در جاوااسکریپت تا <code>2^53</code> دقیق‌اند؛ فراتر از آن باید <code>BigInt</code> یا نمای آرایه‌ای/رقمی با <code>% m</code> استفاده کنی.'
      ]
    }
  ]
});
