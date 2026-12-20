/* الگوریتم‌های مصاحبه — دسته ۰۳: هش، شمارش و طراحی داده، دسته ۰۴: جست‌وجو، مرتب‌سازی و هیپ */
(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'hash-design',
  icon: '🔑',
  title: 'هش، شمارش و طراحی داده',
  desc: 'مسائلی که با «حافظه‌ی دیده‌ها» و شمارش حل می‌شوند: جمع پیشوندی، دنباله‌ی متوالی، K عنصر پرتکرار و طراحی کش LRU. اینجا همیشه باید بتوانی توضیح بدهی چرا هش‌مپ انتخاب کردی و هزینه‌ی حافظه‌اش چیست.',
  items: [
    {
      slug: 'subarray-sum-k',
      title: 'Subarray Sum Equals K — زیرآرایه با مجموع K',
      en: 'Subarray Sum Equals K',
      lvl: 'mid',
      tags: ['prefix sum', 'hash map', 'array'],
      time: 'O(n)',
      space: 'O(n)',
      short: 'تعداد زیرآرایه‌های پیوسته‌ای را بشمار که مجموع اعضایشان دقیقاً K است؛ اعداد می‌توانند منفی باشند.',
      problem: '<p>آرایه‌ی <code>nums</code> (اعداد صحیح، شامل منفی) و عدد <code>k</code> داری. تعداد زیرآرایه‌های پیوسته‌ای که مجموعشان <strong>دقیقاً برابر k</strong> است را برگردان.</p><p>مثال: <code>nums = [1, 1, 1]</code>، <code>k = 2</code> ← خروجی <code>2</code> (زیرآرایه‌های <code>[1,1]</code> در اندیس‌های ۰-۱ و ۱-۲).</p>',
      idea: '<p>مجموع هر زیرآرایه‌ی <code>[i..j]</code> را می‌توان از جمع پیشوندی گرفت: <code>prefix[j] - prefix[i-1]</code>. پس برای هر گام <code>j</code> می‌خواهیم تعداد اندیس‌های قبلی مثل <code>i</code> را بدانیم که <code>prefix[i] = prefix[j] - k</code>. اگر در حین عبور، جمع‌های پیشوندی دیده‌شده را با تعداد تکرارشان در یک <code>Map</code> نگه داریم، هر بار فقط <code>seen[sum - k]</code> را به جواب اضافه می‌کنیم. نکته‌ی مهم: مقدار <code>0: 1</code> را از اول در <code>Map</code> می‌گذاریم تا زیرآرایه‌هایی که از خود اندیس ۰ شروع می‌شوند هم حساب شوند. چون اعداد منفی داریم، پنجره‌ی لغزان اینجا کار نمی‌کند (جمع با جلو رفتن یکنواخت زیاد نمی‌شود).</p>',
      steps: [
        '<code>seen = new Map([[0, 1]])</code> (جمع پیشوندی ← تعداد تکرار)، <code>sum = 0</code>، <code>count = 0</code>.',
        'برای هر عدد آرایه: <code>sum += num</code>.',
        'جواب را با <code>seen.get(sum - k) || 0</code> زیاد کن: تعداد زیرآرایه‌هایی که به اینجا ختم می‌شوند و جمعشان k است.',
        'شمارش جمع فعلی را در <code>seen</code> یکی زیاد کن (اگر نبود یک بگذار).',
        'در پایان <code>count</code> را برگردان.'
      ],
      pseudo: `function subarraySum(nums, k):
    n = length(nums)
    count = 0
    sum = 0
    seen = empty map
    seen[0] = 1                       // empty prefix
    for i from 0 to n - 1:
        sum = sum + nums[i]
        count = count + seen.get(sum - k, 0)
        seen[sum] = seen.get(sum, 0) + 1
    return count`,
      js: `function subarraySum(nums, k) {
  let count = 0;
  let sum = 0;
  const seen = new Map([[0, 1]]);    // prefix sum -> frequency

  for (const num of nums) {
    sum += num;
    count += seen.get(sum - k) || 0;
    seen.set(sum, (seen.get(sum) || 0) + 1);
  }
  return count;
}

subarraySum([1, 1, 1], 2);          // 2
subarraySum([1, 2, 3], 3);          // 2  ([3], [1,2])
subarraySum([-1, -1, 1], 0);        // 1  ([-1,1])`,
      complexity: '<p>یک عبور روی آرایه و عملیات <code>O(1)</code> میانگین روی <code>Map</code>: زمان <code>O(n)</code> و حافظه <code>O(n)</code> (در بدترین حالت همه‌ی جمع‌های پیشوندی متمایزند). راه دو حلقه‌ای <code>O(n²)</code> است؛ دقت کن prefix sum + binary search اینجا راه‌حل نیست: جمع‌های پیشوندی مرتب نیستند و مرتب‌کردنشان قید ترتیب اندیس‌ها را از بین می‌برد و جفت‌های نامعتبر می‌شمارد (مثلاً <code>nums=[1,-1]</code> و <code>k=1</code> جواب درست 1 است، ولی پیشوندهای مرتب‌شده‌ی <code>[0,0,1]</code> دو جفت می‌شمارند).</p>',
      trace: '<p><code>nums = [1, 1, 1]</code>، <code>k = 2</code>، <code>seen = {0: 1}</code>:</p><ul><li><code>num = 1</code>: <code>sum = 1</code>؛ <code>seen[1-2] = seen[-1]</code> نیست ← count=0؛ <code>seen = {0:1, 1:1}</code>.</li><li><code>num = 1</code>: <code>sum = 2</code>؛ <code>seen[0] = 1</code> ← count=1؛ <code>seen = {0:1, 1:1, 2:1}</code>.</li><li><code>num = 1</code>: <code>sum = 3</code>؛ <code>seen[1] = 1</code> ← count=2؛ <code>seen = {0:1, 1:1, 2:1, 3:1}</code>.</li><li>خروجی 2.</li></ul>',
      pitfalls: [
        'فراموش کردن <code>seen[0] = 1</code>: زیرآرایه‌هایی را که از ابتدای آرایه شروع می‌شوند (مثل <code>[1, 2]</code> با جمع 3 در مثال دوم) از دست می‌دهی.',
        'استفاده از پنجره‌ی لغزان: با وجود اعداد منفی، جمع پنجره با بزرگ شدن یکنواخت زیاد نمی‌شود و شرط shrink معتبر نیست.',
        'اضافه کردن شمارش جمع فعلی به <code>seen</code> قبل از محاسبه‌ی <code>seen[sum - k]</code> ← وقتی <code>k = 0</code> است خود زیرآرایه‌ی خالی را هم می‌شمارد؛ ترتیب را رعایت کن.',
        'مقداردهی <code>seen</code> با شیء ساده به جای <code>Map</code> وقتی کلیدها ممکن است با نام پراپرتی‌های داخلی <code>Object</code> تداخل کنند.',
        'در صورت مسئله‌های بزرگ، تعداد زیرآرایه‌ها می‌تواند <code>O(n²)</code> شود و در جاوااسکریپت از <code>Number.MAX_SAFE_INTEGER</code> بگذرد؛ اگر مسئله گفت «جواب تضمین می‌شود در محدوده‌ی ۳۲بیتی است» مشکلی نیست.'
      ],
      variants: [
        '<strong>Longest Subarray with Sum k:</strong> به جای تعداد، <em>اولین</em> اندیسی که هر جمع دیده شده را در <code>Map</code> نگه دار و طول را کم کن.',
        '<strong>Subarray Sums Divisible by K:</strong> باقیمانده‌ی جمع پیشوندی نسبت به k را در <code>Map</code> بشمار؛ دقت کن در جاوااسکریپت <code>-1 % 3</code> برابر <code>-1</code> است و باید <code>(r + k) % k</code> بگیری.',
        '<strong>Subarray Product Less Than K:</strong> برای حاصل‌ضرب مثبت‌ها از پنجره‌ی لغزان استفاده کن.',
        '<strong>Count Subarrays with Given XOR:</strong> جمع پیشوندی را با XOR عوض کن: <code>seen[xor ^ k]</code>.'
      ]
    },
    {
      slug: 'longest-consecutive',
      title: 'Longest Consecutive Sequence — بلندترین دنباله‌ی متوالی',
      en: 'Longest Consecutive Sequence',
      lvl: 'mid',
      tags: ['hash set', 'array'],
      time: 'O(n)',
      space: 'O(n)',
      short: 'طول بلندترین دنباله‌ی اعداد متوالی (مثل 1,2,3,4) را در آرایه‌ی نامرتب پیدا کن؛ در زمان خطی.',
      problem: '<p>آرایه‌ی نامرتب <code>nums</code> از اعداد صحیح داری. طول بلندترین دنباله‌ی اعداد متوالی را برگردان. ترتیب اعضا در آرایه مهم نیست و اعداد می‌توانند تکراری باشند.</p><p>مثال: <code>[100, 4, 200, 1, 3, 2]</code> ← دنباله‌ی <code>[1, 2, 3, 4]</code> با طول <code>4</code>.</p>',
      idea: '<p>راه ساده مرتب‌سازی و شمردن است، <code>O(n log n)</code>؛ ولی <code>O(n)</code> خواسته شده. همه‌ی اعداد را در یک <code>Set</code> بریز تا عضویت در <code>O(1)</code> باشد. برای هر عدد <code>x</code>، فقط اگر <code>x - 1</code> در مجموعه <em>نبود</em>، <code>x</code> شروع یک دنباله است؛ آن‌گاه <code>x, x+1, x+2, ...</code> را تا وقتی در مجموعه‌اند بشمار. چرا <code>O(n)</code> است؟ هر عدد حداکثر یک بار به عنوان عضو یک دنباله شمرده می‌شود؛ چون از وسط دنباله شروع نمی‌کنیم، هر عضو فقط در یک شمارش شرکت می‌کند.</p>',
      steps: [
        'همه‌ی اعداد را به یک <code>Set</code> تبدیل کن.',
        '<code>best = 0</code> بگذار. برای هر <code>num</code> در مجموعه:',
        'اگر <code>num - 1</code> در مجموعه <strong>هست</strong>، این عدد شروع دنباله نیست؛ رد شو.',
        'وگرنه <code>x = num</code>، <code>len = 1</code> و تا وقتی <code>x + 1</code> در مجموعه است <code>x++</code> و <code>len++</code> کن.',
        '<code>best = max(best, len)</code>. در پایان <code>best</code> را برگردان.'
      ],
      pseudo: `function longestConsecutive(nums):
    set = set of all numbers in nums
    best = 0
    for num in set:
        if (num - 1) is in set:
            continue                  // not the start of a sequence
        length = 1
        current = num
        while (current + 1) is in set:
            current = current + 1
            length = length + 1
        best = max(best, length)
    return best`,
      js: `function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;

  for (const num of set) {
    if (set.has(num - 1)) continue;          // start only at sequence heads
    let length = 1;
    let current = num;
    while (set.has(current + 1)) {
      current++;
      length++;
    }
    best = Math.max(best, length);
  }
  return best;
}

longestConsecutive([100, 4, 200, 1, 3, 2]);  // 4
longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]);  // 9
longestConsecutive([]);                      // 0`,
      complexity: '<p>ساختن <code>Set</code> <code>O(n)</code> و حلقه‌ی <code>while</code> در مجموع <code>O(n)</code> است (هر عضو حداکثر یک بار به عنوان «ادامه» دیده می‌شود): زمان <code>O(n)</code> میانگین و حافظه <code>O(n)</code>. راه مرتب‌سازی <code>O(n log n)</code> است و اگر <code>O(n log n)</code> پذیرفته باشد کوتاه‌تر است، ولی اینجا هدف <code>O(n)</code> است.</p>',
      trace: '<p><code>[100, 4, 200, 1, 3, 2]</code>، مجموعه <code>{1, 2, 3, 4, 100, 200}</code>:</p><ul><li><code>100</code>: <code>99</code> نیست ← شروع دنباله؛ 101 نیست ← طول 1.</li><li><code>4</code>: <code>3</code> هست ← رد. <code>200</code>: شروع ← طول 1.</li><li><code>1</code>: <code>0</code> نیست ← شروع؛ 2، 3، 4 هست ← طول 4 ← <code>best = 4</code>.</li><li><code>3</code> و <code>2</code>: <code>2</code> و <code>1</code> در مجموعه هستند ← رد. خروجی 4.</li></ul>',
      pitfalls: [
        'شروع کردن شمارش از هر عدد بدون شرط <code>num - 1</code> ← در بدترین حالت <code>O(n²)</code> (مثلاً دنباله‌ی 1 تا n).',
        'مرتب‌سازی و شمردن بدون حذف تکراری‌ها: باید <code>num === prev</code> را رد کنی وگرنه دنباله را اشتباه قطع می‌کنی.',
        'آرایه‌ی خالی یا یک‌عضوی: کد بالا 0 و 1 برمی‌گرداند که درست است.',
        'اعداد بزرگ منفی/مثبت: <code>Set</code> با همه‌ی اعداد صحیح کار می‌کند، محدودیت خاصی ندارد.',
        'در صورت مسئله ممکن است مرتب بودن آرایه یا محدودیت اعداد گفته شده باشد؛ آن را در جوابت لحاظ کن.'
      ],
      variants: [
        '<strong>اگر خود دنباله خواسته شود:</strong> در حلقه‌ی داخلی اعضا را هم در یک آرایه جمع کن و بهترین را نگه دار.',
        '<strong>اگر آرایه مرتب بود:</strong> یک عبور ساده با شمارنده‌ی طول کافی است؛ <code>O(n)</code> و <code>O(1)</code>.',
        '<strong>Longest Arithmetic Subsequence:</strong> جمع تفاضل ثابت است و با DP و آرایه‌ی <code>Map</code>ها حل می‌شود؛ <code>O(n²)</code>.',
        '<strong>Consecutive Numbers در SQL یا بازه‌ها:</strong> همان ایده‌ی «سر دنباله را پیدا کن و جلو برو» روی ساختار داده‌ی دیگر.'
      ]
    },
    {
      slug: 'top-k-frequent',
      title: 'Top K Frequent Elements — K عنصر پرتکرار',
      en: 'Top K Frequent Elements',
      lvl: 'mid',
      tags: ['bucket sort', 'hash map', 'heap'],
      time: 'O(n)',
      space: 'O(n)',
      short: 'آرایه‌ای از اعداد و عدد k داری؛ k عددی را برگردان که بیشترین تکرار را دارند.',
      problem: '<p>آرایه‌ی <code>nums</code> و عدد <code>k</code> داری. <code>k</code> عنصری را برگردان که بیشترین فراوانی را دارند. ترتیب خروجی مهم نیست و جواب یکتاست (اگر نبود، با مصاحبه‌گر قرارداد بگذار).</p><p>مثال: <code>nums = [1,1,1,2,2,3]</code>، <code>k = 2</code> ← <code>[1, 2]</code>.</p>',
      idea: '<p>اول فراوانی هر عدد را با <code>Map</code> بشمار، <code>O(n)</code>. حالا باید k عنصر با بزرگ‌ترین شمارش را برداری. سه راه: (۱) مرتب‌سازی بر اساس فراوانی <code>O(n log n)</code>؛ (۲) هیپ کمینه به اندازه‌ی k که <code>O(n log k)</code> است؛ (۳) چون فراوانی‌ها عدد صحیح بین ۱ تا n هستند، <strong>مرتب‌سازی سطلی (bucket sort)</strong>: <code>bucket[c]</code> فهرست اعدادی است که c بار تکرار شده‌اند. از بزرگ‌ترین سطل به کوچک‌ترین برو و k عنصر بردار. این راه <code>O(n)</code> زمان و <code>O(n)</code> حافظه دارد و در مصاحبه امتیاز ویژه دارد؛ فقط باید بتوانی توضیح بدهی چرا مرتب‌سازی سطلی در این مسئله‌ی خاص خطی است (دامنه‌ی فراوانی‌ها محدود به n است).</p>',
      steps: [
        'یک <code>Map</code> بساز و فراوانی هر عدد را بشمار.',
        'آرایه‌ای از سطل‌ها به طول <code>nums.length + 1</code> بساز (سطل <code>c</code> برای فراوانی c).',
        'برای هر <code>[num, count]</code> در <code>Map</code>، <code>num</code> را به <code>buckets[count]</code> اضافه کن.',
        'از <code>count = buckets.length - 1</code> تا 1 پایین بیا و عضوهای هر سطل را به جواب اضافه کن.',
        'به محض اینکه طول جواب به k رسید، جواب را برگردان.'
      ],
      pseudo: `function topKFrequent(nums, k):
    freq = empty map
    for num in nums:
        freq[num] = freq.get(num, 0) + 1
    buckets = array of (length(nums) + 1) empty lists
    for (num, count) in freq:
        buckets[count].append(num)
    result = []
    for count from length(buckets) - 1 down to 1:
        for num in buckets[count]:
            result.append(num)
            if length(result) == k:
                return result
    return result`,
      js: `function topKFrequent(nums, k) {
  const freq = new Map();
  for (const num of nums) freq.set(num, (freq.get(num) || 0) + 1);

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq) buckets[count].push(num);

  const result = [];
  for (let count = buckets.length - 1; count >= 1 && result.length < k; count--) {
    for (const num of buckets[count]) {
      result.push(num);
      if (result.length === k) return result;
    }
  }
  return result;
}

topKFrequent([1, 1, 1, 2, 2, 3], 2);       // [1, 2]
topKFrequent([1], 1);                       // [1]
topKFrequent([4, 4, 4, 2, 2, 9], 2);       // [4, 2]`,
      complexity: '<p>شمارش <code>O(n)</code>، ساختن سطل‌ها <code>O(n)</code> و پیمایش نزولی سطل‌ها <code>O(n)</code>: زمان <code>O(n)</code> و حافظه <code>O(n)</code>. راه هیپ <code>O(n log k)</code> و راه مرتب‌سازی <code>O(n log n)</code> است؛ اگر مصاحبه‌گر گفت «حافظه‌ی کمتر» یا «داده‌ی ورودی جریانی است»، هیپ کمینه‌ی k عنصری جواب بهتری است چون فقط k عنصر را نگه می‌دارد.</p>',
      trace: '<p><code>nums = [1,1,1,2,2,3]</code>، <code>k = 2</code>:</p><ul><li><code>freq = {1:3, 2:2, 3:1}</code>.</li><li><code>buckets[3] = [1]</code>، <code>buckets[2] = [2]</code>، <code>buckets[1] = [3]</code>.</li><li>پیمایش نزولی: از سطل 3 عدد 1، از سطل 2 عدد 2 ← طول جواب 2 = k ← خروجی <code>[1, 2]</code>.</li></ul>',
      pitfalls: [
        'مرتب کردن <code>Map</code> مستقیم؛ یا به آرایه تبدیل کن یا سطل بساز.',
        'اندازه‌ی سطل‌ها: بزرگ‌ترین فراوانی می‌تواند <code>nums.length</code> باشد؛ آرایه‌ی <code>n + 1</code> سطل بساز.',
        'فراموش کردن شرط توقف وقتی k کمتر از تعداد عناصر یک سطل است.',
        'اگر k برابر تعداد عناصر یکتا باشد، همه باید برگردند؛ شرط حلقه‌ی بالا این را پوشش می‌دهد.',
        'برای «Top K Frequent Words» تساوی فراوانی‌ها باید بر اساس ترتیب الفبایی شکسته شود؛ آنجا هیپ با مقایسه‌گر سفارشی یا مرتب‌سازی لازم است.'
      ],
      variants: [
        '<strong>Kth Largest Element in an Array:</strong> با Quickselect <code>O(n)</code> میانگین یا با هیپ <code>O(n log k)</code>؛ ببین الگوریتم Heap.',
        '<strong>Sort Characters By Frequency:</strong> همان شمارش + سطل‌ها؛ خروجی رشته است نه آرایه.',
        '<strong>Top K Frequent Words:</strong> هیپ یا مرتب‌سازی با کلید <code>(count desc, word asc)</code>؛ در جاوااسکریپت <code>localeCompare</code> را در نظر بگیر.',
        '<strong>K Most Frequent in a Stream:</strong> تقریباً با هیپ + شمارش یا ساختارهای سنگین‌تر مثل Count-Min Sketch (در مصاحبه‌ی سینیور به عنوان ایده مطرح می‌شود).'
      ]
    },
    {
      slug: 'lru-cache',
      title: 'LRU Cache — کش با حذف کم‌استفاده‌ترین',
      en: 'LRU Cache',
      lvl: 'senior',
      tags: ['design', 'linked list', 'hash map'],
      time: 'O(1) per op',
      space: 'O(capacity)',
      short: 'ساختار داده‌ای طراحی کن که get و put را در O(1) انجام دهد و وقتی ظرفیت پر شد، قدیمی‌ترین (کم‌استفاده‌ترین) عضو را حذف کند.',
      problem: '<p>یک کلاس <code>LRUCache</code> با ظرفیت <code>capacity</code> طراحی کن:</p><ul><li><code>get(key)</code>: اگر کلید در کش بود، مقدارش را برگردان و آن را «اخیراً استفاده‌شده» کن؛ وگرنه <code>-1</code> برگردان.</li><li><code>put(key, value)</code>: اگر کلید وجود داشت مقدارش را به‌روز کن و اخیراً استفاده‌شده کن؛ اگر نبود اضافه کن. اگر تعداد اعضا از ظرفیت بیشتر شد، کم‌استفاده‌ترین عضو (LRU) را حذف کن.</li></ul><p>مثال با ظرفیت 2: <code>put(1,1)</code>، <code>put(2,2)</code>، <code>get(1) → 1</code>، <code>put(3,3)</code> (کلید 2 حذف می‌شود)، <code>get(2) → -1</code>.</p>',
      idea: '<p>برای <code>O(1)</code> بودن <code>get</code> باید با <strong>جدول هش</strong> (کلید ← گره) جست‌وجو کنیم. برای <code>O(1)</code> بودن «حذف کم‌استفاده‌ترین» و «انتقال به تازه‌ترین» باید ترتیب استفاده را هم نگه داریم؛ یک <strong>لیست پیوندی دوطرفه</strong> این کار را می‌کند: سر لیست تازه‌ترین (MRU) و دم لیست قدیمی‌ترین (LRU) است. هر گره می‌داند <code>prev</code> و <code>next</code> کجاست، پس حذف و درج در هر جای لیست با تغییر چند اشاره‌گر <code>O(1)</code> است. برای سادگی پیاده‌سازی، دو گره‌ی نگهبان (sentinel) سر و دم می‌گذاریم تا حالت‌های خالی/یک‌عضوی ساده شوند. در جاوااسکریپت کلاس <code>Map</code> ترتیب درج را نگه می‌دارد و خودش حذف و درج مجدد را <code>O(1)</code> انجام می‌دهد؛ ولی در مصاحبه‌ی طراحی داده معمولاً باید ایده‌ی «هش‌مپ + لیست پیوندی دوطرفه» را توضیح بدهی، چون زبان‌های دیگر چنین امکانی ندارند.</p>',
      steps: [
        '<code>map = new Map()</code> بساز که کلیدها را به مقدار نگاشت می‌کند؛ <code>Map</code> ترتیب درج را نگه می‌دارد: قدیمی‌ترین کلید اول است.',
        '<code>get(key)</code>: اگر <code>map.has(key)</code> نبود <code>-1</code> برگردان. وگرنه مقدار را بردار، کلید را حذف کن و دوباره <code>map.set(key, value)</code> کن تا به انتهای ترتیب (تازه‌ترین) برود، و مقدار را برگردان.',
        '<code>put(key, value)</code>: اگر کلید از قبل بود اول <code>map.delete(key)</code> کن؛ بعد <code>map.set(key, value)</code> تا کلید تازه‌ترین شود.',
        'اگر <code>map.size &gt; capacity</code> شد، اولین کلید <code>map.keys().next().value</code> (کم‌استفاده‌ترین، LRU) را حذف کن.',
        'نسخه‌ی کلاسیک هش‌مپ + لیست پیوندی دوطرفه هم در ادامه‌ی کد جاوااسکریپت (<code>LRUCacheDLL</code>) آمده است؛ الگوریتم همان است ولی برای هر عملیات گره‌ها را جابه‌جا می‌کند.'
      ],
      pseudo: `class LRUCache:
    constructor(capacity):
        this.capacity = capacity
        this.map = empty map                 // key -> value, insertion order = recency

    get(key):
        if key is not in this.map: return -1
        value = this.map.get(key)
        this.map.delete(key)                 // remove ...
        this.map.set(key, value)             // ... and re-insert as newest
        return value

    put(key, value):
        if key is in this.map:
            this.map.delete(key)             // remove old position
        this.map.set(key, value)             // newest goes to the end
        if this.map.size > this.capacity:
            oldest = first key in this.map   // least recently used
            this.map.delete(oldest)`,
      js: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();              // insertion order = recency order
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key);              // remove ...
    this.map.set(key, value);          // ... and re-insert as newest
    return value;
  }

  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);         // evict least recently used
    }
  }
}

const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
cache.get(1);     // 1  (1 is now most recently used)
cache.put(3, 3);  // evicts key 2
cache.get(2);     // -1
cache.get(3);     // 3

// --- نسخه‌ی کلاسیک مصاحبه: hash map + doubly linked list ---
class Node {
  constructor(key = null, value = null) {
    this.key = key; this.value = value;
    this.prev = null; this.next = null;
  }
}

class LRUCacheDLL {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
    this.head = new Node();            // sentinel: most recently used side
    this.tail = new Node();            // sentinel: least recently used side
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }
  _insertFront(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }
  _moveToFront(node) { this._remove(node); this._insertFront(node); }
  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;
    this._moveToFront(node);
    return node.value;
  }
  put(key, value) {
    const existing = this.map.get(key);
    if (existing) {
      existing.value = value;
      this._moveToFront(existing);
      return;
    }
    const node = new Node(key, value);
    this.map.set(key, node);
    this._insertFront(node);
    if (this.map.size > this.capacity) {
      const lru = this.tail.prev;
      this._remove(lru);
      this.map.delete(lru.key);
    }
  }
}`,
      complexity: '<p>جدول هش و حذف/درج در لیست پیوندی دوطرفه هر دو <code>O(1)</code> هستند؛ پس <code>get</code> و <code>put</code> هر کدام <code>O(1)</code> زمان و حافظه <code>O(capacity)</code> دارند. نسخه‌ی <code>Map</code> جاوااسکریپت از همین ویژگی ترتیب درج استفاده می‌کند و در عمل <code>O(1)</code> است، ولی اگر مصاحبه‌گر «زبان‌آگنوستیک» توضیح بخواهد، نسخه‌ی هش‌مپ + لیست پیوندی دوطرفه را بگو.</p>',
      trace: '<p>ظرفیت 2:</p><ul><li><code>put(1,1)</code> ← <code>[1]</code> (تازه‌ترین سمت چپ).</li><li><code>put(2,2)</code> ← <code>[2,1]</code>.</li><li><code>get(1)</code> ← <code>1</code>؛ کلید 1 به سر (تازه‌ترین) منتقل می‌شود ← <code>[1,2]</code>.</li><li><code>put(3,3)</code> ← <code>[3,1,2]</code> و ظرفیت پر است ← دم (2) حذف می‌شود ← <code>[3,1]</code>.</li><li><code>get(2)</code> ← <code>-1</code>. <code>get(3)</code> ← 3.</li></ul>',
      pitfalls: [
        'به‌روزرسانی کلید موجود بدون <code>moveToFront</code> ← ترتیب استفاده غلط می‌شود و بعداً عضو اشتباهی حذف می‌شود.',
        'فراموش کردن <code>map.delete(lru.key)</code> هنگام حذف از لیست ← نشت حافظه و جواب غلط در <code>get</code>.',
        'ظرفیت صفر یا منفی: در صورت مسئله معمولاً <code>capacity &gt;= 1</code> است، ولی اگر نبود <code>put</code> نباید چیزی ذخیره کند.',
        'در نسخه‌ی <code>Map</code>، <code>put</code> روی کلید موجود باید اول <code>delete</code> و بعد <code>set</code> کند تا به انتهای ترتیب (تازه‌ترین) برود؛ اگر فقط <code>set</code> کنی، ترتیب قبلی حفظ می‌شود و در نتیجه حذف کم‌استفاده‌ترین اشتباه انجام می‌شود.',
        'استفاده از <code>shift()</code> یا <code>splice()</code> روی آرایه به جای لیست پیوندی ← <code>O(n)</code> در هر حذف.'
      ],
      variants: [
        '<strong>LFU Cache:</strong> حذف کم‌تکرارترین؛ به ساختارهای بیشتری مثل هیپ یا مجموعه‌ای از لیست‌ها بر اساس شمارنده نیاز دارد.',
        '<strong>LRU با TTL:</strong> زمان انقضا را کنار گره ذخیره کن و در <code>get</code> بررسی کن.',
        '<strong>LRU در React:</strong> برای کش کردن نتایج fetch یا محاسبات سنگین در حافظه‌ی مرورگر؛ در جاوااسکریپت با همان کلاس <code>Map</code> کافی است.',
        '<strong>سؤال بعدی:</strong> «اگر چند thread هم‌زمان می‌نویسند چه؟» ← قفل یا نسخه‌ی thread-safe؛ «اگر داده‌ها بزرگ‌تر از حافظه بود؟» ← LRU تقریبی یا کش دو سطحی (حافظه + دیسک).'
      ]
    }
  ]
});

(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'search-sort',
  icon: '🔍',
  title: 'جست‌وجو، مرتب‌سازی و هیپ',
  desc: 'جست‌وجوی دودویی (ساده و روی آرایه‌ی چرخیده)، مرتب‌سازی‌های پایه و ادغامی و سریع، Quickselect برای Kاُم و ساختار هیپ. پیچیدگی‌ها و trade-offها را باید روان توضیح بدهی.',
  items: [
    {
      slug: 'binary-search',
      title: 'Binary Search — جست‌وجوی دودویی',
      en: 'Binary Search',
      lvl: 'junior',
      tags: ['binary search', 'sorted array'],
      time: 'O(log n)',
      space: 'O(1)',
      short: 'در آرایه‌ی مرتب، در هر گام نیمی از فضای جست‌وجو را دور بریز تا در O(log n) به هدف برسی.',
      problem: '<p>آرایه‌ی <code>nums</code> که صعودی مرتب است و عدد <code>target</code> داری. اگر هدف در آرایه بود اندیسش را برگردان وگرنه <code>-1</code>. اگر چند بار تکرار شده، صورت مسئله معمولاً پیدا کردن هر کدام را قبول می‌کند.</p><p>مثال: <code>nums = [-1, 0, 3, 5, 9, 12]</code>، <code>target = 9</code> ← <code>4</code>.</p>',
      idea: '<p>چون آرایه مرتب است، مقدار وسط را با هدف مقایسه می‌کنیم: اگر برابر بود جواب همان است؛ اگر وسط از هدف بزرگ‌تر بود، هدف نمی‌تواند در نیمه‌ی راست باشد؛ وگرنه در نیمه‌ی چپ جست‌وجو می‌کنیم. هر گام اندازه‌ی فضای جست‌وجو نصف می‌شود، پس تعداد گام‌ها حداکثر <code>log₂(n)</code> است. برای جلوگیری از اشتباه در مرزها، از بازه‌ی نیمه‌باز <code>[lo, hi)</code> استفاده کن: <code>hi = nums.length</code> و شرط <code>lo &lt; hi</code>. میانه را با <code>lo + Math.floor((hi - lo) / 2)</code> حساب کن تا در زبان‌هایی که عدد صحیح سرریز می‌کند هم امن باشد.</p>',
      steps: [
        '<code>lo = 0</code> و <code>hi = nums.length</code> بگذار (بازه‌ی <code>[lo, hi)</code>).',
        'تا وقتی <code>lo &lt; hi</code>: <code>mid = lo + Math.floor((hi - lo) / 2)</code> را حساب کن.',
        'اگر <code>nums[mid] === target</code> بود، <code>mid</code> را برگردان.',
        'اگر <code>nums[mid] &lt; target</code> بود، <code>lo = mid + 1</code>؛ وگرنه <code>hi = mid</code>.',
        'اگر حلقه تمام شد و پیدا نشد، <code>-1</code> برگردان.'
      ],
      pseudo: `function binarySearch(nums, target):
    lo = 0
    hi = length(nums)                  // half-open interval [lo, hi)
    while lo < hi:
        mid = lo + floor((hi - lo) / 2)
        if nums[mid] == target:
            return mid
        else if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return -1`,
      js: `function binarySearch(nums, target) {
  let lo = 0;
  let hi = nums.length;                // [lo, hi)
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return -1;
}

binarySearch([-1, 0, 3, 5, 9, 12], 9);   // 4
binarySearch([-1, 0, 3, 5, 9, 12], 2);   // -1
binarySearch([], 1);                      // -1

// lower_bound: اولین اندیسی که عدد >= target است
function lowerBound(nums, target) {
  let lo = 0, hi = nums.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
      complexity: '<p>هر گام طول بازه را نصف می‌کند: زمان <code>O(log n)</code> و حافظه‌ی <code>O(1)</code> برای نسخه‌ی حلقه‌ای (نسخه‌ی بازگشتی <code>O(log n)</code> حافظه‌ی پشته دارد). جست‌وجوی خطی <code>O(n)</code> است؛ اگر آرایه نامرتب بود و فقط یک جست‌وجو داری، مرتب‌سازی <code>O(n log n)</code> صرفه ندارد و جست‌وجوی خطی بهتر است.</p>',
      trace: '<p><code>nums = [-1, 0, 3, 5, 9, 12]</code>، <code>target = 9</code>:</p><ul><li><code>lo=0, hi=6</code> ← <code>mid=3</code>، <code>nums[3]=5 &lt; 9</code> ← <code>lo=4</code>.</li><li><code>lo=4, hi=6</code> ← <code>mid=5</code>، <code>nums[5]=12 &gt; 9</code> ← <code>hi=5</code>.</li><li><code>lo=4, hi=5</code> ← <code>mid=4</code>، <code>nums[4]=9</code> ← خروجی <code>4</code>.</li></ul>',
      pitfalls: [
        'حلقه‌ی بی‌پایان: وقتی از بازه‌ی بسته‌ی <code>[lo, hi]</code> استفاده می‌کنی باید <code>lo = mid + 1</code> و <code>hi = mid - 1</code> بگذاری؛ اگر <code>lo = mid</code> بگذاری و <code>mid</code> برابر <code>lo</code> بماند گیر می‌کنی. یکی از دو قالب (بسته یا نیمه‌باز) را انتخاب کن و پایبند بمان.',
        'فراموش کردن <code>+ 1</code> یا <code>- 1</code> در به‌روزرسانی مرزها ← حلقه‌ی بی‌پایان یا رد شدن از جواب.',
        'ورودی نامرتب: جست‌وجوی دودویی روی آرایه‌ی نامرتب جواب غلط می‌دهد؛ مرتب بودن را در سؤال تأیید کن.',
        'مقدار تکراری: اگر اولین یا آخرین جایگاه خواسته شد، بعد از پیدا کردن باید به چپ/راست ادامه بدهی (lower/upper bound).',
        'محاسبه‌ی میانه با <code>(lo + hi) / 2</code> بدون <code>floor</code> ← اندیس اعشاری و خطا؛ در زبان‌های دیگر هم ممکن است سرریز کند.'
      ],
      variants: [
        '<strong>First / Last Position:</strong> lower bound و upper bound: اولین <code>mid</code> با <code>nums[mid] &gt;= target</code> و اولین <code>mid</code> با <code>nums[mid] &gt; target</code>؛ تفاضلشان تعداد تکرارهاست.',
        '<strong>Search in Rotated Sorted Array:</strong> تعیین نیمه‌ی مرتب در هر گام؛ الگوریتم بعدی.',
        '<strong>Binary Search on Answer:</strong> وقتی جواب یک عدد است و شرط «آیا با x می‌شود؟» یکنواخت است (مثل Koko Eating Bananas، Split Array Largest Sum، Capacity to Ship Packages) دامنه را دودویی نصف کن.',
        '<strong>Sqrt(x):</strong> جواب صحیح <code>floor(sqrt(x))</code> را با جست‌وجوی دودویی روی <code>[0, x]</code> یا روش نیوتون پیدا کن.'
      ]
    },
    {
      slug: 'binary-search-rotated',
      title: 'Search in Rotated Sorted Array — جست‌وجو در آرایه‌ی چرخیده',
      en: 'Search in Rotated Sorted Array',
      lvl: 'mid',
      tags: ['binary search', 'rotated array'],
      time: 'O(log n)',
      space: 'O(1)',
      short: 'آرایه‌ی مرتبی را در یک نقطه چرخانده‌اند؛ هدف را در O(log n) پیدا کن. یک بار بچرخانده شده و اعداد یکتا هستند.',
      problem: '<p>آرایه‌ی <code>nums</code> که صعودی مرتب بوده و بعد در یک نقطه‌ی نامعلوم به راست چرخیده است (مثلاً <code>[0,1,2,4,5,6,7]</code> ← <code>[4,5,6,7,0,1,2]</code>). عدد <code>target</code> را در آن پیدا کن و اندیسش را برگردان، وگرنه <code>-1</code>. فرض کن اعداد یکتا هستند.</p><p>مثال: <code>nums = [4,5,6,7,0,1,2]</code>، <code>target = 0</code> ← <code>4</code>.</p>',
      idea: '<p>در هر گام، وقتی عضو وسط (<code>mid</code>) را نگاه می‌کنیم، <strong>دست‌کم یکی از دو نیمه‌ی چپ یا راست مرتب است</strong>. معیار تشخیص: اگر <code>nums[lo] &lt;= nums[mid]</code>، نیمه‌ی چپ مرتب است؛ وگرنه نیمه‌ی راست مرتب است. بعد بررسی می‌کنیم هدف در محدوده‌ی همان نیمه‌ی مرتب هست یا نه: اگر بود، جست‌وجو را در آن نیمه ادامه می‌دهیم؛ اگر نبود، ناچاراً در نیمه‌ی دیگر است. این کار در هر گام یک نیمه را حذف می‌کند، پس مثل جست‌وجوی دودویی <code>O(log n)</code> است.</p>',
      steps: [
        '<code>lo = 0</code>، <code>hi = n - 1</code> بگذار.',
        'تا وقتی <code>lo &lt;= hi</code>: <code>mid = lo + Math.floor((hi - lo) / 2)</code>.',
        'اگر <code>nums[mid] === target</code> بود <code>mid</code> را برگردان.',
        'اگر <code>nums[lo] &lt;= nums[mid]</code> (نیمه‌ی چپ مرتب): اگر <code>nums[lo] &lt;= target &lt; nums[mid]</code> بود <code>hi = mid - 1</code>، وگرنه <code>lo = mid + 1</code>.',
        'وگرنه (نیمه‌ی راست مرتب): اگر <code>nums[mid] &lt; target &lt;= nums[hi]</code> بود <code>lo = mid + 1</code>، وگرنه <code>hi = mid - 1</code>.',
        'اگر حلقه تمام شد، <code>-1</code> برگردان.'
      ],
      pseudo: `function searchRotated(nums, target):
    lo = 0
    hi = length(nums) - 1
    while lo <= hi:
        mid = lo + floor((hi - lo) / 2)
        if nums[mid] == target: return mid
        if nums[lo] <= nums[mid]:                    // left half sorted
            if nums[lo] <= target and target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                                        // right half sorted
            if nums[mid] < target and target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
      js: `function searchRotated(nums, target) {
  let lo = 0;
  let hi = nums.length - 1;

  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;

    if (nums[lo] <= nums[mid]) {                 // left half is sorted
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {                                     // right half is sorted
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}

searchRotated([4, 5, 6, 7, 0, 1, 2], 0);   // 4
searchRotated([4, 5, 6, 7, 0, 1, 2], 3);   // -1
searchRotated([1], 0);                      // -1`,
      complexity: '<p>در هر گام نصف بازه حذف می‌شود: زمان <code>O(log n)</code> و حافظه‌ی <code>O(1)</code>. جست‌وجوی خطی <code>O(n)</code> است؛ اگر آرایه <code>k</code> بار چرخیده باشد باز هم همین روش کار می‌کند (یکی از نیمه‌ها همیشه مرتب است).</p>',
      trace: '<p><code>nums = [4,5,6,7,0,1,2]</code>، <code>target = 0</code>:</p><ul><li><code>lo=0, hi=6, mid=3</code> ← <code>nums[3]=7</code>، برابر نیست. <code>nums[0]=4 &lt;= 7</code> ← چپ مرتب است؛ <code>0</code> در <code>[4, 7)</code> نیست ← <code>lo=4</code>.</li><li><code>lo=4, hi=6, mid=5</code> ← <code>nums[5]=1 &gt; 0</code>. <code>nums[4]=0 &lt;= 1</code> ← چپ مرتب است؛ <code>0</code> در <code>[0, 1)</code> هست ← <code>hi=4</code>.</li><li><code>lo=4, hi=4, mid=4</code> ← <code>nums[4]=0</code> ← خروجی <code>4</code>.</li></ul>',
      pitfalls: [
        'شرط <code>&lt;=</code> در <code>nums[lo] &lt;= nums[mid]</code>: اگر <code>&lt;</code> بگذاری وقتی <code>lo == mid</code> ممکن است نیمه را اشتباه تشخیص بدهی.',
        'بازه‌ی مقایسه‌ی هدف را دقیق بنویس: <code>nums[lo] &lt;= target &lt; nums[mid]</code> و قرینه‌اش <code>nums[mid] &lt; target &lt;= nums[hi]</code>؛ اشتباه در یکی از این نامساوی‌ها رایج‌ترین باگ این مسئله است.',
        'اعداد تکراری: اگر آرایه تکراری داشته باشد، پیدا کردن نیمه‌ی مرتب قطعی نیست و باید وقتی <code>nums[lo] == nums[mid] == nums[hi]</code> بود مرزها را یکی جلو/عقب ببری؛ در بدترین حالت <code>O(n)</code> می‌شود.',
        'برای پیدا کردن <strong>کمینه</strong> در آرایه‌ی چرخیده، الگوریتم کمی فرق دارد: <code>nums[mid] &gt; nums[hi]</code> ← کمینه سمت راست است؛ وگرنه سمت چپ (با احتساب خود mid).',
        'اگر آرایه‌ی چرخیده‌ی مرتب باشد ولی هدف تکراری باشد، صورت مسئله معمولاً «یکتا» را تصریح می‌کند؛ به آن دقت کن.'
      ],
      variants: [
        '<strong>Find Minimum in Rotated Sorted Array:</strong> همان مقایسه با انتهای بازه: اگر <code>nums[mid] &gt; nums[hi]</code> کمینه در راست است، وگرنه در چپ.',
        '<strong>Search in Rotated Sorted Array II (با تکراری‌ها):</strong> در حالت برابری سه سر، <code>lo++</code> و <code>hi--</code>؛ در بدترین حالت <code>O(n)</code>.',
        '<strong>Find Peak Element:</strong> با مقایسه‌ی <code>nums[mid]</code> و <code>nums[mid+1]</code> به سمت صعودی برو؛ <code>O(log n)</code>.',
        '<strong>سؤال بعدی:</strong> «اگر آرایه دو بار چرخیده بود؟» ← همان روش باز هم کار می‌کند چون نیمی از آرایه همیشه مرتب است؛ «اگر بخواهی همه‌ی اندیس‌های هدف را برگردانی؟» ← بعد از پیدا کردن، دو طرف را خطی پویش کن (یا با تکراری‌ها بازه‌ی مرزها را پیدا کن).'
      ]
    },
    {
      slug: 'basic-sorts',
      title: 'Bubble، Selection و Insertion Sort — مرتب‌سازی‌های پایه',
      en: 'Bubble / Selection / Insertion Sort',
      lvl: 'junior',
      tags: ['sorting', 'basics'],
      time: 'O(n²)',
      space: 'O(n) (copy)',
      short: 'سه مرتب‌سازی ساده‌ی درجا: حبابی، انتخابی و درجی؛ تفاوت‌ها، پایداری و اینکه هر کدام کجا خوب‌اند.',
      problem: '<p>آرایه‌ای از اعداد را بدون استفاده از تابع مرتب‌سازی آماده، صعودی مرتب کن.</p><ul><li><strong>Bubble Sort:</strong> در هر دور، عضوهای مجاور را مقایسه و جابه‌جا کن تا بزرگ‌ترین به انتها برود.</li><li><strong>Selection Sort:</strong> در هر دور، کوچک‌ترین عضو باقی‌مانده را پیدا کن و به ابتدای بخش مرتب‌نشده بیاور.</li><li><strong>Insertion Sort:</strong> عضوها را یکی‌یکی بردار و در جای درست در بخش مرتب‌شده‌ی سمت چپ قرار بده.</li></ul>',
      idea: '<p>هر سه الگوریتم با <code>O(n²)</code> مرتب می‌کنند ولی شخصیت متفاوتی دارند. <strong>حبابی</strong> پایدار است و با یک پرچم «جابه‌جایی شد؟» روی ورودی مرتب <code>O(n)</code> می‌شود، اما جابه‌جایی‌های زیادی دارد. <strong>انتخابی</strong> همیشه <code>O(n²)</code> است (حتی روی ورودی مرتب) ولی تعداد جابه‌جایی‌هایش حداکثر <code>n - 1</code> است و پایدار نیست. <strong>درجی</strong> پایدار و در بهترین حالت (ورودی تقریباً مرتب) <code>O(n)</code> است؛ به همین دلیل کتابخانه‌های واقعی (مثل TimSort در V8) برای زیرآرایه‌های کوچک از insertion sort استفاده می‌کنند. در مصاحبه اگر گفتند «ساده‌ترین مرتب‌سازی» یا «بهترین برای آرایه‌ی کوچک/تقریباً مرتب»، درجی معمولاً بهترین انتخاب است.</p>',
      steps: [
        '<strong>حبابی:</strong> برای <code>i</code> از 0 تا <code>n-2</code>، برای <code>j</code> از 0 تا <code>n-2-i</code>: اگر <code>a[j] &gt; a[j+1]</code> بود جابه‌جا کن. اگر در یک دور جابه‌جایی نشد، متوقف شو.',
        '<strong>انتخابی:</strong> برای <code>i</code> از 0 تا <code>n-2</code>: <code>minIdx = i</code>؛ برای <code>j</code> از <code>i+1</code> تا آخر اگر <code>a[j] &lt; a[minIdx]</code> بود <code>minIdx = j</code>؛ بعد <code>a[i]</code> و <code>a[minIdx]</code> را جابه‌جا کن.',
        '<strong>درجی:</strong> برای <code>i</code> از 1 تا آخر: <code>key = a[i]</code>، <code>j = i - 1</code>؛ تا وقتی <code>j &gt;= 0</code> و <code>a[j] &gt; key</code> بود <code>a[j+1] = a[j]</code> و <code>j--</code>؛ بعد <code>a[j+1] = key</code>.'
      ],
      pseudo: `// 1) Bubble Sort — stable, O(n) on already sorted with flag
function bubbleSort(a):
    a = copy of a            // input is not mutated; sorted copy is returned
    n = length(a)
    for i from 0 to n - 2:
        swapped = false
        for j from 0 to n - 2 - i:
            if a[j] > a[j + 1]:
                swap a[j], a[j + 1]
                swapped = true
        if not swapped: break

// 2) Selection Sort — unstable, at most n - 1 swaps
function selectionSort(a):
    a = copy of a
    n = length(a)
    for i from 0 to n - 2:
        minIdx = i
        for j from i + 1 to n - 1:
            if a[j] < a[minIdx]:
                minIdx = j
        swap a[i], a[minIdx]

// 3) Insertion Sort — stable, O(n) on nearly sorted input
function insertionSort(a):
    a = copy of a
    for i from 1 to length(a) - 1:
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j = j - 1
        a[j + 1] = key`,
      js: `function bubbleSort(a) {
  const arr = [...a];
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;              // already sorted
  }
  return arr;
}

function selectionSort(a) {
  const arr = [...a];
  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}

function insertionSort(a) {
  const arr = [...a];
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}

bubbleSort([5, 1, 4, 2, 8]);       // [1, 2, 4, 5, 8]
selectionSort([5, 1, 4, 2, 8]);    // [1, 2, 4, 5, 8]
insertionSort([5, 1, 4, 2, 8]);    // [1, 2, 4, 5, 8]`,
      complexity: '<div class="table-wrap"><table><thead><tr><th>الگوریتم</th><th>بهترین</th><th>میانگین</th><th>بدترین</th><th>حافظه</th><th>پایدار؟</th><th>نکته</th></tr></thead><tbody><tr><td>Bubble</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>بله</td><td>با پرچم روی ورودی مرتب خطی می‌شود؛ در عمل کم استفاده است.</td></tr><tr><td>Selection</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>خیر</td><td>حداکثر <code>n-1</code> جابه‌جایی؛ خوب وقتی جابه‌جایی گران است.</td></tr><tr><td>Insertion</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>بله</td><td>برای آرایه‌ی کوچک یا تقریباً مرتب بهترین انتخاب است.</td></tr></tbody></table></div><p>«پایدار» یعنی اعضای با کلید برابر ترتیب نسبی‌شان حفظ می‌شود. خود الگوریتم‌ها درجا هستند و حافظه‌ی اضافه‌شان <code>O(1)</code> است، ولی پیاده‌سازی این صفحه اول از ورودی کپی می‌گیرد و کپی مرتب‌شده را برمی‌گرداند تا آرایه‌ی اصلی دست‌نخورده بماند؛ پس حافظه‌ی واقعی این کد <code>O(n)</code> است. جدول، حافظه‌ی خود الگوریتم را نشان می‌دهد.</p>',
      trace: '<p><code>[5, 1, 4, 2, 8]</code> با Insertion Sort:</p><ul><li><code>key=1</code>: <code>[1, 5, 4, 2, 8]</code>.</li><li><code>key=4</code>: <code>[1, 4, 5, 2, 8]</code>.</li><li><code>key=2</code>: <code>[1, 2, 4, 5, 8]</code>.</li><li><code>key=8</code>: تغییری لازم نیست ← خروجی <code>[1, 2, 4, 5, 8]</code>.</li></ul>',
      pitfalls: [
        'محدوده‌ی حلقه‌ی حبابی: <code>j</code> تا <code>n - 2 - i</code> است، نه <code>n - 1</code>؛ وگرنه <code>a[j+1]</code> از آرایه بیرون می‌زند.',
        'درجی: جابه‌جا کردن آرایه بدون نگه داشتن <code>key</code> ← مقدار از دست می‌رود؛ اول <code>key</code> را ذخیره کن و در پایان <code>a[j+1] = key</code>.',
        'درجی: شرط <code>j &gt;= 0</code> باید اول بیاید تا <code>a[j]</code> روی اندیس منفی خوانده نشود (کوتاه‌سازی مدار).',
        'قرارداد این صفحه: هر سه تابع از ورودی کپی می‌گیرند و آرایه‌ی مرتب‌شده‌ی جدید برمی‌گردانند (ورودی تغییر نمی‌کند) و برای همین حافظه‌شان <code>O(n)</code> است، هرچند خود الگوریتم‌ها درجا و <code>O(1)</code>‌اند. در مصاحبه همین قرارداد را صریح بگو. آخرین نسخه‌ی نمایشی با <code>arr.sort()</code> در عمل از TimSort استفاده می‌کند که پایدار و <code>O(n log n)</code> است.',
        'برای اشیاء یا اعداد اعشاری، مقایسه‌گر را درست بنویس (مثلاً به جای <code>&gt;</code> از مقایسه‌ی کلید استفاده کن).'
      ],
      variants: [
        '<strong>Merge Sort / Quick Sort:</strong> برای <code>O(n log n)</code> به الگوریتم‌های بعدی نگاه کن؛ در مصاحبه‌ی واقعی معمولاً این دو خواسته می‌شوند.',
        '<strong>Insertion Sort روی لیست پیوندی:</strong> با درج گره‌ها در جای درست، بدون جابه‌جایی؛ <code>O(n²)</code> ولی درجا.',
        '<strong>Binary Insertion Sort:</strong> جای درج را با جست‌وجوی دودویی پیدا کن؛ تعداد مقایسه‌ها <code>O(n log n)</code> می‌شود ولی جابه‌جایی‌ها همچنان <code>O(n²)</code>.',
        '<strong>سؤال بعدی:</strong> «کدام پایدار است؟» ← حبابی و درجی؛ «کدام کمترین جابه‌جایی را دارد؟» ← انتخابی؛ «کدام برای داده‌ی تقریباً مرتب؟» ← درجی.'
      ]
    },
    {
      slug: 'merge-sort',
      title: 'Merge Sort — مرتب‌سازی ادغامی',
      en: 'Merge Sort',
      lvl: 'mid',
      tags: ['sorting', 'divide and conquer', 'recursion'],
      time: 'O(n log n)',
      space: 'O(n)',
      short: 'آرایه را تا تکه‌های تک‌عضوی بشکن، بعد تکه‌های مرتب را با هم ادغام کن. پایدار و با بدترین حالت تضمینی O(n log n).',
      problem: '<p>یک آرایه را با الگوریتم مرتب‌سازی ادغامی (Merge Sort) صعودی مرتب کن. همین الگو پایه‌ی «ادغام دو آرایه‌ی مرتب»، «شمارش وارونگی‌ها» و «مرتب‌سازی لیست پیوندی» است.</p>',
      idea: '<p>تقسیم و غلبه (divide and conquer): آرایه را از وسط به دو نیمه تقسیم کن، هر نیمه را بازگشتی مرتب کن (تا به آرایه‌ی یک‌عضوی برسی که خودش مرتب است)، بعد دو نیمه‌ی مرتب را در یک عبور با دو اشاره‌گر ادغام کن. هزینه‌ی هر سطح ادغام <code>O(n)</code> است و عمق تقسیم <code>O(log n)</code>، پس کل <code>O(n log n)</code> در همه‌ی حالت‌ها. پایدار است اگر هنگام مساوی بودن، عضو نیمه‌ی چپ را اول برداریم. عیب اصلی: نیاز به آرایه‌ی کمکی <code>O(n)</code> دارد (merge sort روی لیست پیوندی می‌تواند بدون حافظه‌ی اضافه‌ی قابل توجه انجام شود).</p>',
      steps: [
        'حالت پایه: اگر آرایه طول کمتر از 2 دارد، همان را برگردان.',
        '<code>mid = Math.floor(arr.length / 2)</code>؛ نیمه‌ی چپ <code>arr.slice(0, mid)</code> و نیمه‌ی راست <code>arr.slice(mid)</code> را بساز.',
        'هر نیمه را بازگشتی <code>mergeSort</code> کن.',
        'دو نیمه‌ی مرتب را با <code>merge(left, right)</code> ادغام کن: هر بار عضو کوچک‌تر سر دو اشاره‌گر را بردار؛ در تساوی، عضو چپ را بردار تا پایدار بماند.',
        'باقی‌مانده‌ی هر نیمه را به انتهای خروجی اضافه کن و خروجی را برگردان.'
      ],
      pseudo: `function mergeSort(arr):
    if length(arr) <= 1: return arr
    mid = floor(length(arr) / 2)
    left = mergeSort(arr[0 .. mid - 1])
    right = mergeSort(arr[mid .. length(arr) - 1])
    return merge(left, right)

function merge(left, right):
    result = []
    i = 0; j = 0
    while i < length(left) and j < length(right):
        if left[i] <= right[j]:           // <= keeps it stable
            result.append(left[i]); i = i + 1
        else:
            result.append(right[j]); j = j + 1
    while i < length(left):
        result.append(left[i]); i = i + 1
    while j < length(right):
        result.append(right[j]); j = j + 1
    return result`,
      js: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);   // <= makes it stable
    else result.push(right[j++]);
  }
  while (i < left.length) result.push(left[i++]);
  while (j < right.length) result.push(right[j++]);
  return result;
}

mergeSort([5, 2, 4, 7, 1, 3, 2, 6]);  // [1, 2, 2, 3, 4, 5, 6, 7]
merge([1, 3, 5], [2, 4, 6]);            // [1, 2, 3, 4, 5, 6]`,
      complexity: '<p>در هر سطح، کل عناصر یک بار در ادغام‌ها شرکت می‌کنند (<code>O(n)</code>) و تعداد سطح‌ها <code>log₂ n</code> است: زمان <code>O(n log n)</code> در بهترین، میانگین و بدترین حالت. حافظه‌ی کمکی <code>O(n)</code> برای آرایه‌های موقت ادغام (به‌علاوه <code>O(log n)</code> پشته‌ی بازگشت). روی لیست پیوندی می‌توان ادغام را با تغییر اشاره‌گرها انجام داد و حافظه‌ی اضافه را به <code>O(log n)</code> فقط برای بازگشت رساند.</p>',
      trace: '<p><code>[5, 2, 4, 7, 1, 3, 2, 6]</code>:</p><ul><li>تقسیم تا تک‌عضوی‌ها: <code>[5] [2] [4] [7] [1] [3] [2] [6]</code>.</li><li>ادغام جفتی: <code>[2,5] [4,7] [1,3] [2,6]</code>.</li><li>سطح بعد: <code>[2,4,5,7]</code> و <code>[1,2,3,6]</code>.</li><li>ادغام نهایی با دو اشاره‌گر: 1، 2 (از چپ)، 2 (از راست)، 3، 4، 5، 6، 7.</li></ul>',
      pitfalls: [
        'فراموش کردن کپی کردن باقی‌مانده‌ی یکی از دو نیمه بعد از حلقه‌ی اصلی.',
        'استفاده از <code>&lt;</code> به جای <code>&lt;=</code> در مقایسه ← ناپایدار شدن؛ در تساوی باید عضو نیمه‌ی چپ اول بیاید.',
        'ساختن آرایه‌های کمکی در هر بار ادغام و نگرانی از حافظه؛ در مصاحبه می‌توانی نسخه‌ی با یک بافر کمکی مشترک را هم نام ببری تا تخصیص‌های تکراری کم شود، ولی آن بافر همچنان <code>Θ(n)</code> است و merge sort روی آرایه درجا (in-place) نیست؛ نسخه‌ی خوانای بالا کافی است.',
        'تقسیم نادرست هنگام طول فرد: <code>mid = floor(len / 2)</code> و <code>slice(mid)</code> درست است؛ <code>len/2</code> بدون <code>floor</code> ممکن است در زبان‌های دیگر خطا بدهد.',
        'در مصاحبه نپرسیدن «آیا می‌توانم حافظه‌ی اضافه استفاده کنم؟»؛ merge sort به <code>O(n)</code> حافظه نیاز دارد و این trade-off با quick sort است.'
      ],
      variants: [
        '<strong>Merge Two Sorted Arrays:</strong> همین تابع <code>merge</code>؛ <code>O(n + m)</code> زمان و حافظه.',
        '<strong>Count Inversions:</strong> در حین ادغام، وقتی عضو راست کوچک‌تر از عضو چپ است، <code>left.length - i</code> وارونگی جدید است؛ <code>O(n log n)</code>.',
        '<strong>Sort a Linked List:</strong> وسط لیست را با slow/fast پیدا کن، بشکن و ادغام کن؛ <code>O(n log n)</code> و بدون حافظه‌ی اضافه‌ی آرایه.',
        '<strong>External Sort / K-way Merge:</strong> ادغام K لیست مرتب با هیپ کمینه؛ <code>O(N log k)</code>.'
      ]
    },
    {
      slug: 'quick-sort',
      title: 'Quick Sort — مرتب‌سازی سریع',
      en: 'Quick Sort',
      lvl: 'mid',
      tags: ['sorting', 'divide and conquer', 'partition'],
      time: 'O(n log n) avg',
      space: 'O(log n) expected',
      short: 'یک عضو را به عنوان محور (pivot) بردار، کوچک‌ترها را چپ و بزرگ‌ترها را راست بگذار، بعد دو طرف را بازگشتی مرتب کن. درجا و در عمل سریع.',
      problem: '<p>آرایه را با Quicksort مرتب کن. بعد نشان بده چطور با تغییر کوچکی در همان ایده، مسئله‌ی «پیدا کردن Kاُمین عضو بزرگ» (Quickselect) در <code>O(n)</code> میانگین حل می‌شود.</p>',
      idea: '<p>یک عضو را به عنوان محور انتخاب می‌کنیم و آرایه را طوری جابه‌جا می‌کنیم که همه‌ی اعضای کوچک‌تر از محور سمت چپ، محور در جای نهایی خودش و بزرگ‌ترها سمت راست باشند (عمل <code>partition</code>). بعد همین کار را بازگشتی برای دو طرف انجام می‌دهیم. برخلاف merge sort که اول می‌شکند بعد ادغام می‌کند، quicksort اول محور را سر جای نهایی می‌نشاند و بعد طرفین را مرتب می‌کند. اگر محور بد انتخاب شود پیچیدگی بدترین حالت <code>O(n²)</code> می‌شود؛ محور تصادفی برای مقادیر متمایز این احتمال را ناچیز می‌کند، ولی روی آرایه‌ی پرتکرار به‌تنهایی کافی نیست: با partition معمولیِ Lomuto، آرایه‌ی همه‌مساوی قطعی <code>Θ(n²)</code> زمان و <code>Θ(n)</code> عمق پشته می‌دهد و سرریز می‌کند. برای همین کد این صفحه از <strong>partition سه‌بخشی</strong> (Dutch National Flag) استفاده می‌کند: سه ناحیه‌ی کوچک‌تر، برابر و بزرگ‌تر از محور؛ ناحیه‌ی برابر دیگر بازگشتی مرتب نمی‌شود و آرایه‌ی همه‌مساوی در یک عبور تمام می‌شود. quicksort پایدار نیست و درجا کار می‌کند؛ حافظه‌ی پشته در حالت مورد انتظار <code>O(log n)</code> و در بدترین حالت <code>O(n)</code> است.</p>',
      steps: [
        'حالت پایه: اگر <code>lo &gt;= hi</code> بود، برگرد.',
        'یک اندیس تصادفی بین <code>lo</code> و <code>hi</code> انتخاب کن و عضو آن را با <code>arr[hi]</code> جابه‌جا کن تا محور، آخرین عضو باشد.',
        '<code>[lt, gt] = partition(arr, lo, hi)</code> سه‌بخشی: محور را تصادفی انتخاب کن؛ <code>lt = lo</code>، <code>i = lo</code>، <code>gt = hi</code>؛ تا وقتی <code>i &lt;= gt</code>: اگر <code>arr[i] &lt; pivot</code> بود با <code>arr[lt]</code> جابه‌جا کن و هر دو را جلو ببر؛ اگر بزرگ‌تر بود با <code>arr[gt]</code> جابه‌جا کن و <code>gt--</code> (بدون جلو بردن <code>i</code>)؛ اگر برابر بود فقط <code>i++</code>. در پایان بازه‌ی <code>lt..gt</code> همه برابر محور و سر جای نهایی‌اند.',
        'بازگشتی: <code>quickSort(arr, lo, lt - 1)</code> و <code>quickSort(arr, gt + 1, hi)</code>. ناحیه‌ی برابر محور در جای نهایی است و دوباره مرتب نمی‌شود.',
        'در پایان آرایه مرتب است.'
      ],
      pseudo: `function quickSort(arr, lo, hi):
    if lo >= hi: return
    [lt, gt] = partition(arr, lo, hi) // arr[lt..gt] all equal pivot, final place
    quickSort(arr, lo, lt - 1)
    quickSort(arr, gt + 1, hi)

function partition(arr, lo, hi):      // three-way (Dutch National Flag)
    pivot = arr[random integer in [lo, hi]]
    lt = lo; i = lo; gt = hi
    while i <= gt:
        if arr[i] < pivot:
            swap arr[lt], arr[i]; lt = lt + 1; i = i + 1
        else if arr[i] > pivot:
            swap arr[i], arr[gt]; gt = gt - 1   // do not advance i
        else:
            i = i + 1
    return [lt, gt]`,
      js: `function quickSort(arr, lo = 0, hi = arr.length - 1) {
  if (lo >= hi) return arr;
  const [lt, gt] = partition(arr, lo, hi);
  quickSort(arr, lo, lt - 1);
  quickSort(arr, gt + 1, hi);
  return arr;
}

// partition سه‌بخشی: [lt, gt] ناحیه‌ی برابر محور است و دیگر مرتب نمی‌شود؛
// روی آرایه‌ی همه‌مساوی کل بازه در یک عبور تمام می‌شود (نه Θ(n²) و سرریز پشته).
function partition(arr, lo, hi) {
  const pivot = arr[lo + Math.floor(Math.random() * (hi - lo + 1))];
  let lt = lo, i = lo, gt = hi;
  while (i <= gt) {
    if (arr[i] < pivot) {
      [arr[lt], arr[i]] = [arr[i], arr[lt]];
      lt++; i++;
    } else if (arr[i] > pivot) {
      [arr[i], arr[gt]] = [arr[gt], arr[i]];
      gt--;                    // i جلو نمی‌رود: عضو تازه هنوز بررسی نشده
    } else {
      i++;
    }
  }
  return [lt, gt];
}

quickSort([7, 2, 1, 6, 8, 5, 3, 4]);   // [1, 2, 3, 4, 5, 6, 7, 8]
quickSort([]);                          // []
quickSort([1]);                         // [1]
quickSort([7, 7, 7, 7]);                // [7, 7, 7, 7]  (یک عبور، بدون بازگشت)`,
      complexity: '<p>میانگین <code>O(n log n)</code> (هر تقسیم متعادل، عمق <code>O(log n)</code> و کار <code>O(n)</code> در هر سطح)؛ بدترین حالت <code>O(n²)</code> وقتی محور همیشه کوچک‌ترین یا بزرگ‌ترین عضو باشد (مثلاً آرایه‌ی مرتب با محور انتهایی). با محور تصادفی و مقادیر متمایز، احتمال بدترین حالت ناچیز و زمان مورد انتظار <code>O(n log n)</code> است؛ این ادعا بدون partition سه‌بخشی برای ورودی پرتکرار برقرار نیست و آرایه‌ی همه‌مساوی با Lomuto قطعی <code>Θ(n²)</code> می‌شود، ولی با سه‌بخشی همان ورودی <code>O(n)</code> است. حافظه‌ی کمکی پشته در حالت مورد انتظار <code>O(log n)</code> و در بدترین حالت <code>O(n)</code> است (با بازگشت روی نیمه‌ی کوچک‌تر اول می‌توان بدترین حافظه را هم <code>O(log n)</code> کرد). quicksort ناپایدار است.</p>',
      trace: '<p><code>[7, 2, 1, 6, 8, 5, 3, 4]</code>، فرض کن محور 4 انتخاب شده؛ <code>lt=0</code>، <code>i=0</code>، <code>gt=7</code>:</p><ul><li><code>7 &gt; 4</code> ← جابه‌جا با <code>arr[gt]</code> ← <code>[4, 2, 1, 6, 8, 5, 3, 7]</code>، <code>gt=6</code>؛ حالا <code>arr[0]=4</code> برابر محور است ← <code>i=1</code>.</li><li><code>2 &lt; 4</code> و <code>1 &lt; 4</code> به ناحیه‌ی چپ می‌روند ← <code>[2, 1, 4, 6, 8, 5, 3, 7]</code>، <code>lt=2</code>، <code>i=3</code>.</li><li><code>6 &gt; 4</code> ← جابه‌جا با <code>arr[6]=3</code> ← <code>[2, 1, 4, 3, 8, 5, 6, 7]</code>، <code>gt=5</code>؛ <code>3 &lt; 4</code> ← <code>[2, 1, 3, 4, 8, 5, 6, 7]</code>، <code>lt=3</code>، <code>i=4</code>.</li><li><code>8 &gt; 4</code> و <code>5 &gt; 4</code> به راست رانده می‌شوند تا <code>gt=3</code> و <code>i=4 &gt; gt</code>؛ ناحیه‌ی برابر فقط اندیس 3 است و 4 سر جای نهایی است.</li><li>بعد بازگشتی چپ <code>[2,1,3]</code> و راست <code>[8,5,6,7]</code> مرتب می‌شوند. روی آرایه‌ی همه‌مساوی، کل بازه در همین یک عبور ناحیه‌ی برابر می‌شود و بازگشتی در کار نیست.</li></ul>',
      pitfalls: [
        'انتخاب محور همیشه اولین یا آخرین عضو روی ورودی مرتب یا معکوس ← <code>O(n²)</code> و احتمال پشته‌ی عمیق؛ محور تصادفی یا «میانه‌ی سه عضو» را در مصاحبه نام ببر.',
        'در partition سه‌بخشی، بعد از جابه‌جایی با <code>arr[gt]</code> نباید <code>i</code> را جلو ببری، چون عضو تازه‌آمده هنوز بررسی نشده است؛ و بازگشت نباید وارد ناحیه‌ی برابر <code>lt..gt</code> شود.',
        'بازگشتی روی بازه‌ای که ناحیه‌ی برابر را هم شامل شود ← کار تکراری یا حلقه‌ی بی‌پایان؛ مرزها <code>lt - 1</code> و <code>gt + 1</code>‌اند.',
        'در مصاحبه، پایدار نبودن quicksort و اینکه <code>Array.prototype.sort</code> در جاوااسکریپت پایدار و معمولاً TimSort است را بدان (برای توضیح trade-offها).',
        'حساسیت به تکراری‌های زیاد: نسخه‌ی Lomuto روی آرایه‌ی همه‌مساوی قطعی <code>Θ(n²)</code> زمان و <code>Θ(n)</code> پشته می‌دهد و با محور تصادفی هم درست نمی‌شود؛ برای همین این صفحه partition سه‌بخشی دارد. در مصاحبه همین را بگو: محور تصادفی برای مقادیر متمایز، سه‌بخشی برای تکراری‌ها.'
      ],
      variants: [
        '<strong>Quickselect:</strong> فقط در نیمه‌ای که Kاُمین عضو را دارد ادامه بده؛ <code>O(n)</code> میانگین؛ الگوریتم بعدی.',
        '<strong>Three-way Partition:</strong> سه ناحیه‌ی <code>&lt; pivot</code>، <code>== pivot</code> و <code>&gt; pivot</code>؛ برای آرایه‌های پرتکرار عالی است.',
        '<strong>Tail Call Optimization:</strong> اول نیمه‌ی کوچک‌تر را بازگشتی کن و نیمه‌ی بزرگ‌تر را با حلقه ادامه بده تا عمق پشته حداکثر <code>O(log n)</code> شود.',
        '<strong>سؤال بعدی:</strong> «چرا quicksort در عمل از merge sort سریع‌تر است؟» ← دسترسی دنباله‌ای به حافظه (cache locality) و درجا بودن، با اینکه بدترین حالت بدتری دارد.'
      ]
    },
    {
      slug: 'quickselect',
      title: 'Quickselect — Kاُمین عضو بزرگ',
      en: 'Kth Largest Element in an Array (Quickselect)',
      lvl: 'mid',
      tags: ['quickselect', 'partition', 'heap'],
      time: 'O(n) avg',
      space: 'O(n) (copy)',
      short: 'Kاُمین عضو بزرگ (یا کوچک) آرایه را بدون مرتب‌سازی کامل، در O(n) میانگین پیدا کن.',
      problem: '<p>آرایه‌ی <code>nums</code> و عدد <code>k</code> داری. <code>k</code>اُمین عضو بزرگ را برگردان (k از ۱ شروع می‌شود). مثلاً در <code>[3,2,1,5,6,4]</code> با <code>k = 2</code> جواب <code>5</code> است (مرتب نزولی: 6، 5، ...).</p>',
      idea: '<p>مرتب‌سازی کامل <code>O(n log n)</code> است ولی ما فقط یک عضو را می‌خواهیم. در <code>partition</code> کوئیک‌سورت، محور بعد از پارتیشن در <em>جای نهایی</em> خودش در آرایه‌ی مرتب قرار می‌گیرد. اگر جای محور برابر جایگاه هدف باشد، جواب همان است؛ اگر محور بزرگ‌تر از هدف باشد فقط در سمت چپ ادامه می‌دهیم؛ وگرنه فقط سمت راست. چون هر بار فقط یک طرف را دنبال می‌کنیم، مجموع کار <code>n + n/2 + n/4 + ...</code> می‌شود <code>O(n)</code> در حالت مورد انتظار. Kاُمین عضو بزرگ معادل اندیس <code>n - k</code> در آرایه‌ی صعودی است. با محور تصادفی و مقادیر متمایز انتظار زمانی <code>O(n)</code> است و بدترین حالت <code>O(n²)</code>؛ روی ورودی پرتکرار، partition سه‌بخشی لازم است، وگرنه آرایه‌ی همه‌مساوی قطعی <code>Θ(n²)</code> می‌شود. کد این صفحه از ورودی کپی می‌گیرد تا آن را تغییر ندهد، پس حافظه‌اش <code>O(n)</code> است؛ نسخه‌ی درجا روی خود آرایه <code>O(1)</code> حافظه‌ی اضافه دارد.</p>',
      steps: [
        'جایگاه هدف در آرایه‌ی مرتب صعودی را حساب کن: <code>target = nums.length - k</code>.',
        '<code>lo = 0</code>، <code>hi = n - 1</code>.',
        'اول گارد بگذار: اگر <code>k</code> بین 1 و <code>n</code> نبود خطا بده، وگرنه حلقه هیچ‌وقت تمام نمی‌شود. بعد در حلقه: <code>[lt, gt] = partition(arr, lo, hi)</code> سه‌بخشی با محور تصادفی، روی کپی ورودی.',
        'اگر <code>target</code> داخل ناحیه‌ی برابر <code>lt..gt</code> بود، <code>arr[target]</code> جواب است.',
        'اگر <code>target &gt; gt</code> بود <code>lo = gt + 1</code>؛ وگرنه <code>hi = lt - 1</code>.',
        'همان <code>partition</code> را از Quick Sort داری؛ می‌توانی آن را تابع جدا بنویسی.'
      ],
      pseudo: `function quickSelect(nums, k):          // k-th largest, 1-indexed
    if k < 1 or k > length(nums): throw error
    arr = copy of nums                  // input is not mutated: O(n) space
    target = length(arr) - k            // index in ascending order
    lo = 0
    hi = length(arr) - 1
    while true:
        [lt, gt] = partition(arr, lo, hi)  // three-way: arr[lt..gt] == pivot
        if target < lt: hi = lt - 1
        else if target > gt: lo = gt + 1
        else: return arr[target]`,
      js: `function findKthLargest(nums, k) {
  if (!Number.isInteger(k) || k < 1 || k > nums.length) {
    throw new RangeError('k باید بین 1 و طول آرایه باشد');
  }
  const arr = [...nums];   // کپی: ورودی تغییر نمی‌کند، پس حافظه O(n) است
  const target = arr.length - k;       // k-th largest = (n-k)-th smallest

  let lo = 0;
  let hi = arr.length - 1;

  while (true) {
    const [lt, gt] = partition(arr, lo, hi);
    if (target < lt) hi = lt - 1;
    else if (target > gt) lo = gt + 1;
    else return arr[target];   // target داخل ناحیه‌ی برابر محور است
  }
}

// partition سه‌بخشی (همان Quick Sort): روی همه‌مساوی در یک عبور تمام می‌شود.
function partition(arr, lo, hi) {
  const pivot = arr[lo + Math.floor(Math.random() * (hi - lo + 1))];
  let lt = lo, i = lo, gt = hi;
  while (i <= gt) {
    if (arr[i] < pivot) {
      [arr[lt], arr[i]] = [arr[i], arr[lt]];
      lt++; i++;
    } else if (arr[i] > pivot) {
      [arr[i], arr[gt]] = [arr[gt], arr[i]];
      gt--;
    } else {
      i++;
    }
  }
  return [lt, gt];
}

findKthLargest([3, 2, 1, 5, 6, 4], 2);   // 5
findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4);  // 4
findKthLargest([1], 1);                   // 1
findKthLargest([7, 7, 7], 1);             // 7  (یک عبور، نه Θ(n²))

// راه دوم: هیپ کمینه به اندازه‌ی k (پیاده‌سازی کامل MinHeap در الگوریتم Heap همین دسته)`,
      complexity: '<p>میانگین <code>O(n)</code> با محور تصادفی (هر سطح نصف اندازه‌ی قبلی را نگه می‌دارد و فقط یک طرف دنبال می‌شود)، بدترین حالت <code>O(n²)</code>. حافظه‌ی این پیاده‌سازی <code>O(n)</code> است، چون از ورودی کپی می‌گیرد تا آن را تغییر ندهد؛ خود حلقه تکرارشونده است و اگر روی خود آرایه کار کنی حافظه‌ی اضافه <code>O(1)</code> می‌شود. روی ورودی همه‌مساوی با partition سه‌بخشی همان عبور اول جواب را می‌دهد؛ بدون آن قطعی <code>Θ(n²)</code> بود. راه هیپ کمینه‌ی k عنصری <code>O(n log k)</code> زمان و <code>O(k)</code> حافظه دارد و برای داده‌ی جریانی (stream) بهتر است؛ راه مرتب‌سازی <code>O(n log n)</code> ساده‌ترین ولی کندترین است.</p>',
      trace: '<p><code>[3,2,1,5,6,4]</code>، <code>k = 2</code> ← <code>target = 6 - 2 = 4</code> (اندیس ۴ در آرایه‌ی صعودی).</p><ul><li>فرض کن محور 4 انتخاب شود: partition سه‌بخشی آرایه را به <code>[3,2,1,4,5,6]</code> می‌رساند و ناحیه‌ی برابر <code>lt = gt = 3</code> است. چون <code>target = 4 &gt; gt</code> ← <code>lo = 4</code>.</li><li>در بازه‌ی <code>[4..5]</code> یعنی <code>[5,6]</code>، فرض کن محور 6 باشد: ناحیه‌ی برابر <code>lt = gt = 5</code>؛ <code>target &lt; lt</code> ← <code>hi = 4</code>.</li><li>حالا فقط اندیس 4 مانده و <code>arr[4] = 5</code> ← خروجی <code>5</code>. روی آرایه‌ی همه‌مساوی، همان partition اول کل بازه را ناحیه‌ی برابر می‌کند و جواب همان‌جا پیدا می‌شود.</li></ul>',
      pitfalls: [
        'اشتباه گرفتن kاُمین بزرگ با kاُمین کوچک: <code>target = n - k</code> برای بزرگ (با k از ۱) و <code>k - 1</code> برای کوچک.',
        'فراموش کردن محور تصادفی ← روی ورودی مرتب یا معکوس <code>O(n²)</code> می‌شود.',
        'استفاده از بازگشت برای هر دو طرف (مثل quicksort) ← <code>O(n log n)</code> می‌شود و خاصیت Quickselect از دست می‌رود؛ فقط یک طرف را ادامه بده.',
        'مقایسه‌ی نادرست در <code>partition</code>: برای Kاُمین بزرگ با پارتیشن صعودی، شرط <code>arr[j] &lt; pivot</code> درست است و بعد با <code>target</code> مقایسه می‌شود.',
        'تکراری‌های زیاد: بدون partition سه‌بخشی، آرایه‌ی همه‌مساوی با <code>k = 1</code> قطعی <code>Θ(n²)</code> است و محور تصادفی هم نجاتش نمی‌دهد؛ کد این صفحه سه‌بخشی است. گارد <code>k</code> را هم فراموش نکن: <code>k</code> بیرون از <code>1..n</code> بدون گارد یعنی حلقه‌ی بی‌نهایت.'
      ],
      variants: [
        '<strong>Kth Largest in a Stream:</strong> هیپ کمینه به اندازه‌ی k نگه دار؛ هر عدد جدید را اضافه کن و اگر اندازه از k بیشتر شد، سر هیپ (کوچک‌ترینِ بین k بزرگ‌ترین) را حذف کن؛ سر هیپ همان kاُمین بزرگ است و هر عدد <code>O(log k)</code> هزینه دارد.',
        '<strong>K Closest Points to Origin:</strong> هیپ یا Quickselect با معیار فاصله؛ <code>O(n)</code> میانگین.',
        '<strong>Find Median from Data Stream:</strong> دو هیپ (بیشینه برای نیمه‌ی کوچک و کمینه برای نیمه‌ی بزرگ) با تعادل اندازه؛ <code>O(log n)</code> برای هر درج.',
        '<strong>Top K Frequent Elements:</strong> با Quickselect روی آرایه‌ی <code>[value, count]</code> یا bucket sort؛ ببین الگوریتم Top K.'
      ]
    },
    {
      slug: 'heap',
      title: 'Heap و Priority Queue — هیپ و صف اولویت',
      en: 'Binary Heap / Priority Queue',
      lvl: 'senior',
      tags: ['heap', 'priority queue', 'design'],
      time: 'O(log n) push/pop',
      space: 'O(n)',
      short: 'پیاده‌سازی کامل هیپ کمینه با push، pop، peek و heapify؛ پایه‌ی مسائلی مثل K بزرگ‌ترین‌ها، Median از جریان داده و Dijkstra.',
      problem: '<p>یک صف اولویت (Priority Queue) با هیپ کمینه طراحی کن که این عملیات را پشتیبانی کند: <code>push(value)</code>، <code>pop()</code> (حذف و برگرداندن کوچک‌ترین)، <code>peek()</code> (دیدن کوچک‌ترین بدون حذف)، <code>size()</code> و ساخت هیپ از آرایه‌ی اولیه در <code>O(n)</code>.</p><p>کاربردها: K بزرگ‌ترین عناصر، ادغام K لیست مرتب، میانه‌ی جریان داده، Dijkstra و زمان‌بندی وظایف.</p>',
      idea: '<p>هیپ دودویی یک درخت دودویی کامل است که در آن هر گره از فرزندانش کوچک‌تر یا مساوی است (هیپ کمینه). آن را در آرایه ذخیره می‌کنیم: فرزندان گره <code>i</code> در اندیس‌های <code>2i+1</code> و <code>2i+2</code> و والدش در <code>floor((i-1)/2)</code> است. پس آرایه‌ی ساده هم ساختار درخت را نگه می‌دارد. <code>push</code> عضو را ته آرایه می‌گذارد و با «بالا بردن» (sift up) تا جای درست می‌آورد. <code>pop</code> عضو آخر را جای ریشه می‌گذارد و با «پایین بردن» (sift down) تا جای درست پایین می‌برد. چون ارتفاع درخت <code>log n</code> است هر دو عملیات <code>O(log n)</code>. ساختن هیپ از یک آرایه‌ی نامرتب با sift down از میانه به اول فقط <code>O(n)</code> است (نه <code>O(n log n)</code>)، چون بیشتر گره‌ها نزدیک برگ‌ها هستند.</p>',
      steps: [
        'کلاس <code>MinHeap</code> با آرایه‌ی داخلی <code>data</code> و یک <code>compare</code> اختیاری بساز؛ پیش‌فرض <code>(a, b) =&gt; a - b</code> برای اعداد است. برای جفت یا شیء حتماً comparator بده، وگرنه مقایسه‌ی مستقیم آرایه‌ها در جاوااسکریپت رشته‌ای می‌شود و ترتیب غلط درمی‌آید.',
        '<code>push</code>: عضو را به انتهای آرایه اضافه کن و تا وقتی از والدش کوچک‌تر است با والد جابه‌جا کن (sift up).',
        '<code>pop</code>: اگر خالی بود <code>null</code> برگردان؛ ریشه را نگه دار؛ آخرین عضو را به ریشه بیاور و آرایه را کوچک کن؛ بعد sift down کن.',
        '<code>siftDown(i)</code>: بین خود گره و دو فرزندش کوچک‌ترین را پیدا کن؛ اگر خودش کوچک‌ترین بود تمام؛ وگرنه جابه‌جا کن و ادامه بده.',
        '<code>heapify(arr)</code>: برای <code>i</code> از <code>floor(n/2)-1</code> تا 0، <code>siftDown(i)</code> را اجرا کن؛ <code>O(n)</code>.',
        '<code>peek()</code> همان <code>data[0]</code> است و <code>size()</code> همان <code>data.length</code>.'
      ],
      pseudo: `class MinHeap:
    data = []
    compare = (a, b) -> a - b    // default: numbers; pass your own for pairs/objects

    size(): return length(data)
    peek(): return data[0] if data is not empty else null

    push(value):
        data.append(value)
        i = length(data) - 1
        while i > 0:
            parent = floor((i - 1) / 2)
            if compare(data[parent], data[i]) <= 0: break
            swap data[parent], data[i]
            i = parent

    pop():
        if length(data) == 0: return null
        top = data[0]
        last = data.pop()
        if length(data) > 0:
            data[0] = last
            siftDown(0)
        return top

    siftDown(i):
        n = length(data)
        while true:
            left = 2 * i + 1
            right = 2 * i + 2
            smallest = i
            if left < n and compare(data[left], data[smallest]) < 0: smallest = left
            if right < n and compare(data[right], data[smallest]) < 0: smallest = right
            if smallest == i: break
            swap data[i], data[smallest]
            i = smallest

    heapify(arr):
        data = copy of arr
        for i from floor(length(data) / 2) - 1 down to 0:
            siftDown(i)`,
      js: `class MinHeap {
  // compare پیش‌فرض برای اعداد است؛ برای جفت/شیء comparator بده،
  // وگرنه مقایسه‌ی مستقیم آرایه‌ها رشته‌ای می‌شود و ترتیب غلط درمی‌آید.
  constructor(items = [], compare = (a, b) => a - b) {
    this.compare = compare;
    this.data = [...items];
    for (let i = Math.floor(this.data.length / 2) - 1; i >= 0; i--) {
      this._siftDown(i);
    }
  }

  size() { return this.data.length; }
  peek() { return this.data.length ? this.data[0] : null; }

  push(value) {
    this.data.push(value);
    let i = this.data.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.compare(this.data[parent], this.data[i]) <= 0) break;
      [this.data[parent], this.data[i]] = [this.data[i], this.data[parent]];
      i = parent;
    }
  }

  pop() {
    if (this.data.length === 0) return null;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      this._siftDown(0);
    }
    return top;
  }

  _siftDown(i) {
    const n = this.data.length;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;
      if (left < n && this.compare(this.data[left], this.data[smallest]) < 0) smallest = left;
      if (right < n && this.compare(this.data[right], this.data[smallest]) < 0) smallest = right;
      if (smallest === i) break;
      [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
      i = smallest;
    }
  }
}

const h = new MinHeap([5, 3, 8, 1]);
h.peek();          // 1
h.pop();           // 1
h.pop();           // 3
h.push(0);
h.pop();           // 0
h.size();          // 2

// K بزرگ‌ترین عناصر با هیپ کمینه به اندازه‌ی k
function kLargest(nums, k) {
  const heap = new MinHeap();
  for (const n of nums) {
    heap.push(n);
    if (heap.size() > k) heap.pop();
  }
  return heap.data.slice().sort((a, b) => b - a);   // optional: sorted desc
}

kLargest([3, 1, 5, 12, 2, 11], 3);   // [12, 11, 5]

// جفت (فاصله، گره) برای Dijkstra: comparator روی فاصله لازم است
const pq = new MinHeap([], (a, b) => a[0] - b[0]);
pq.push([10, 'a']); pq.push([2, 'b']); pq.push([3, 'c']);
pq.pop();   // [2, 'b']
pq.pop();   // [3, 'c']
pq.pop();   // [10, 'a']`,
      complexity: '<p><code>push</code> و <code>pop</code> هر کدام <code>O(log n)</code> (ارتفاع درخت)، <code>peek</code> و <code>size</code> <code>O(1)</code>، ساختن هیپ از آرایه <code>O(n)</code> و حافظه‌ی کل <code>O(n)</code>. <strong>Heap Sort</strong> با هیپ بیشینه درجا: ساخت هیپ <code>O(n)</code>، بعد <code>n</code> بار جابه‌جایی ریشه با آخر و sift down ← <code>O(n log n)</code> در همه‌ی حالت‌ها و <code>O(1)</code> حافظه، ولی ناپایدار. K بزرگ‌ترین با هیپ کمینه‌ی k عنصری <code>O(n log k)</code> زمان و <code>O(k)</code> حافظه دارد.</p>',
      trace: '<p>هیپ کمینه با درج 5، 3، 8، 1:</p><ul><li><code>push(5)</code> ← <code>[5]</code>.</li><li><code>push(3)</code>: <code>[5,3]</code>؛ <code>3 &lt; 5</code> ← جابه‌جا ← <code>[3,5]</code>.</li><li><code>push(8)</code> ← <code>[3,5,8]</code>؛ والد اندیس 2 گره‌ی اندیس 0 با مقدار 3 است و از 8 کوچک‌تر است، توقف.</li><li><code>push(1)</code> ← <code>[3,5,8,1]</code>؛ والد <code>5 &gt; 1</code> ← جابه‌جا ← <code>[3,1,8,5]</code>؛ والد <code>3 &gt; 1</code> ← جابه‌جا ← <code>[1,3,8,5]</code>.</li><li><code>pop()</code>: 1 برمی‌گردد؛ آخرین (5) به ریشه می‌آید ← <code>[5,3,8]</code>؛ sift down: کوچک‌ترین فرزند 3 ← <code>[3,5,8]</code>.</li></ul>',
      pitfalls: [
        'فراموش کردن sift down بعد از pop ← هیپ خراب می‌شود و popهای بعدی غلط می‌شوند.',
        'استفاده از <code>shift()</code> برای حذف ریشه در آرایه ← <code>O(n)</code> در هر بار؛ ریشه را با آخرین عضو عوض کن و <code>pop()</code> کن.',
        'اشتباه در فرمول فرزندان: <code>2i+1</code> و <code>2i+2</code> (نه <code>2i</code> و <code>2i+1</code> که برای هیپ ۱پایه است).',
        'ساختن هیپ با <code>n</code> بار <code>push</code> <code>O(n log n)</code> است؛ برای <code>heapify</code> از sift down از میانه به اول استفاده کن تا <code>O(n)</code> شود.',
        'برای K بزرگ‌ترین‌ها از هیپ کمینه به اندازه‌ی k استفاده کن (ریشه کوچک‌ترینِ بین k بزرگ‌ترین است)؛ هیپ بیشینه روی همه‌ی عناصر حافظه‌ی <code>O(n)</code> می‌گیرد.',
        'جاوااسکریپت Priority Queue بومی ندارد؛ در مصاحبه اگر گفتی «از heap استفاده می‌کنم» باید بتوانی همین کلاس را سریع بنویسی. برای عضو غیرعددی (جفت فاصله و گره در Dijkstra، شیء وظیفه و غیره) comparator بده؛ مقایسه‌ی پیش‌فرض فقط اعداد را درست مرتب می‌کند و روی آرایه‌ها به مقایسه‌ی رشته‌ای تبدیل می‌شود (<code>[10,\'a\']</code> قبل از <code>[2,\'b\']</code> می‌آید).'
      ],
      variants: [
        '<strong>Kth Largest / Top K Frequent:</strong> با هیپ کمینه به اندازه‌ی k؛ <code>O(n log k)</code>.',
        '<strong>Merge K Sorted Lists:</strong> اول عضو هر لیست را در هیپ کمینه بریز و هر بار کوچک‌ترین را بردار و عضو بعدی همان لیست را اضافه کن؛ <code>O(N log k)</code>.',
        '<strong>Find Median from Data Stream:</strong> دو هیپ: بیشینه برای نیمه‌ی کوچک و کمینه برای نیمه‌ی بزرگ؛ اختلاف اندازه حداکثر ۱؛ میانه از ریشه‌ها به دست می‌آید.',
        '<strong>Dijkstra:</strong> هیپ کمینه از جفت <code>[فاصله, گره]</code> با comparator روی فاصله: <code>new MinHeap([], (a, b) =&gt; a[0] - b[0])</code>؛ بدون comparator ترتیب غلط می‌شود. به الگوریتم کوتاه‌ترین مسیر نگاه کن.',
        '<strong>Heap Sort:</strong> نسخه‌ی مرتب‌سازی درجا با هیپ بیشینه؛ در مصاحبه به عنوان «مرتب‌سازی با تضمین O(n log n) و حافظه‌ی O(1)» مطرح می‌شود، هرچند در عمل merge/quick سریع‌ترند.'
      ]
    }
  ]
});
