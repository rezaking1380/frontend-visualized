/* الگوریتم‌های مصاحبه — دسته ۰۱: آرایه‌ها و رشته‌ها، دسته ۰۲: دو اشاره‌گر و پنجره‌ی لغزان */
(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'arrays',
  icon: '📦',
  title: 'آرایه‌ها و رشته‌ها',
  desc: 'پرتکرارترین الگوهای مصاحبه روی آرایه و رشته: هش‌مپ، شمارش، جمع پیشوندی، کادین و ادغام بازه‌ها. اگر فقط وقت یک دسته را داری، این دسته را کامل مسلط شو.',
  items: [
    {
      slug: 'two-sum',
      title: 'Two Sum — دو عدد با مجموع هدف',
      en: 'Two Sum',
      lvl: 'junior',
      tags: ['hash map', 'array'],
      time: 'O(n)',
      space: 'O(n)',
      short: 'در آرایه‌ای از اعداد، دو عضو پیدا کن که مجموعشان برابر هدف است و اندیس‌شان را برگردان.',
      problem: '<p>یک آرایه از اعداد صحیح <code>nums</code> و یک عدد <code>target</code> داری. اندیس دو عدد از آرایه را برگردان که مجموعشان برابر <code>target</code> باشد. فرض کن دقیقاً یک جواب وجود دارد و نمی‌توانی از یک عضو دو بار استفاده کنی. ترتیب خروجی مهم نیست.</p><p>مثال: <code>nums = [2, 7, 11, 15]</code> و <code>target = 9</code> ← خروجی <code>[0, 1]</code> چون <code>2 + 7 = 9</code>.</p>',
      idea: '<p>راه‌حل خام دو حلقه‌ی تودرتو است: هر جفت را امتحان کن، <code>O(n²)</code>. برای سریع‌تر شدن، در یک عبور روی آرایه هر عدد <code>x</code> را می‌بینی و فقط یک سؤال می‌پرسی: «آیا <code>target - x</code> را قبلاً دیده‌ام؟» اگر جواب بله بود، اندیسی که ذخیره کرده‌ای و اندیس فعلی جواب‌اند. برای همین یک <strong>هش‌مپ</strong> از «مقدار ← اندیس» می‌سازی. این «حافظه‌ی دیده‌ها» هزینه‌ی <code>O(n)</code> حافظه دارد ولی زمان را از <code>O(n²)</code> به <code>O(n)</code> می‌آورد؛ نمونه‌ی کلاسیک معاوضه‌ی حافظه با زمان.</p>',
      steps: [
        'یک <code>Map</code> خالی به اسم <code>seen</code> بساز که مقدار هر عدد را به اندیسش نگاشت می‌کند.',
        'آرایه را از چپ به راست با اندیس <code>i</code> طی کن.',
        'عدد مکمل <code>need = target - nums[i]</code> را حساب کن.',
        'اگر <code>seen</code> شامل <code>need</code> بود، همان لحظه <code>[seen.get(need), i]</code> را برگردان.',
        'اگر نبود، <code>nums[i]</code> را با اندیس <code>i</code> در <code>seen</code> ذخیره کن و به عضو بعد برو.',
        'اگر حلقه تمام شد و جفتی پیدا نشد، آرایه‌ی خالی برگردان (یا با مصاحبه‌گر قرارداد کن).'
      ],
      pseudo: `function twoSum(nums, target):
    seen = empty map                  // value -> index
    for i from 0 to length(nums) - 1:
        need = target - nums[i]
        if need is in seen:
            return [seen[need], i]
        seen[nums[i]] = i             // store AFTER the check
    return []                         // no pair found`,
      js: `function twoSum(nums, target) {
  const seen = new Map();            // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

twoSum([2, 7, 11, 15], 9);   // [0, 1]
twoSum([3, 2, 4], 6);        // [1, 2]
twoSum([3, 3], 6);           // [0, 1]`,
      complexity: '<p>هر عضو آرایه یک بار دیده می‌شود و هر عملیات <code>Map</code> به‌طور میانگین <code>O(1)</code> است؛ پس زمان <code>O(n)</code> و حافظه‌ی کمکی <code>O(n)</code> (بدترین حالت، وقتی جواب دو عضو آخر باشد). راه‌حل دو حلقه‌ای <code>O(n²)</code> زمان و <code>O(1)</code> حافظه دارد؛ در مصاحبه اول آن را نام ببر و بعد بهینه کن.</p>',
      trace: '<p><code>nums = [2, 7, 11, 15]</code>، <code>target = 9</code>:</p><ol><li><code>i = 0</code>، عدد 2، مکمل 7؛ در <code>seen</code> نیست ← <code>seen = {2: 0}</code>.</li><li><code>i = 1</code>، عدد 7، مکمل 2؛ در <code>seen</code> هست (اندیس 0) ← خروجی <code>[0, 1]</code>.</li></ol>',
      pitfalls: [
        'ذخیره‌ی عدد در <code>seen</code> قبل از بررسی مکمل: برای <code>nums = [3, 3]</code> و <code>target = 6</code> ممکن است همان اندیس را دو بار استفاده کنی. همیشه اول بپرس، بعد ذخیره کن.',
        'مقدار صفر یا <code>undefined</code> را با شرط truthy بررسی کنی؛ از <code>seen.has(need)</code> استفاده کن نه <code>if (seen.get(need))</code>.',
        'فراموش کردن حالت بدون جواب؛ قرارداد خروجی (آرایه‌ی خالی یا <code>null</code>) را از اول با مصاحبه‌گر روشن کن.',
        'اعداد بزرگ‌تر از <code>2^53</code> در جاوااسکریپت دقتشان را از دست می‌دهند (<code>number</code> امن نیست)؛ اگر مسئله اجازه داد از <code>BigInt</code> استفاده کن.',
        'عجله در کد زدن بدون گفتن صورت مسئله؛ حالت «دقیقاً یک جواب» را بلند تأیید کن.'
      ],
      variants: [
        '<strong>Two Sum II (آرایه‌ی مرتب):</strong> با دو اشاره‌گر در <code>O(n)</code> زمان و <code>O(1)</code> حافظه حل می‌شود؛ به‌جای هش‌مپ از چپ و راست جمع کن.',
        '<strong>3Sum / 4Sum:</strong> مسئله را به «یک عدد ثابت کن + Two Sum مرتب» تبدیل می‌کند؛ ببین الگوریتم 3Sum.',
        '<strong>Two Sum در BST:</strong> پیمایش درون‌مرتب BST را به آرایه‌ی مرتب تبدیل می‌کند و بعد دو اشاره‌گر.',
        '<strong>سؤال ظالمانه‌ی بعدی:</strong> «اگر آرایه مرتب باشد ولی حافظه‌ی اضافه نداشته باشی؟» ← دو اشاره‌گر. «اگر بخواهی همه‌ی جفت‌ها را برگردانی؟» ← ترتیب و حذف تکراری‌ها مهم می‌شود.'
      ]
    },
    {
      slug: 'best-time-stock',
      title: 'Best Time to Buy and Sell Stock — بیشترین سود یک معامله',
      en: 'Best Time to Buy and Sell Stock',
      lvl: 'junior',
      tags: ['greedy', 'array', 'one pass'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'قیمت روزهای یک سهم را داری؛ با یک بار خرید و یک بار فروش (خرید قبل از فروش) بیشترین سود را حساب کن.',
      problem: '<p>آرایه‌ی <code>prices</code> قیمت یک سهم در روزهای متوالی است. یک روز برای خرید و یک روز <em>بعد</em> از آن برای فروش انتخاب کن تا بیشترین سود به دست بیاید. اگر نمی‌توانی سودی بکنی، صفر برگردان.</p><p>مثال: <code>prices = [7, 1, 5, 3, 6, 4]</code> ← خرید روز دوم به قیمت 1 و فروش روز پنجم به قیمت 6 ← سود 5.</p>',
      idea: '<p>برای هر روز فروش، بهترین خرید، ارزان‌ترین قیمت <em>قبل از آن روز</em> است. پس یک بار از چپ به راست حرکت می‌کنیم و دو مقدار را نگه می‌داریم: <code>minPrice</code> (کمترین قیمتی که تا حالا دیده‌ایم) و <code>best</code> (بیشترین سود تا این لحظه). هر روز سود فرضی «قیمت امروز منهای minPrice» را حساب می‌کنیم و بعد minPrice را به‌روز می‌کنیم. این الگو «بهترین حالت تا این لحظه» یا prefix best است و در خیلی از مسائل مشابه تکرار می‌شود.</p>',
      steps: [
        'اگر آرایه کمتر از دو عضو دارد، صفر برگردان.',
        '<code>minPrice = prices[0]</code> و <code>best = 0</code> قرار بده.',
        'از اندیس 1 تا آخر آرایه را طی کن.',
        'اگر قیمت امروز از <code>minPrice</code> کمتر بود، آن را به‌روز کن (<code>minPrice = price</code>).',
        'وگرنه سود <code>price - minPrice</code> را حساب کن و اگر از <code>best</code> بیشتر بود، <code>best</code> را به‌روز کن.',
        'در پایان <code>best</code> را برگردان.'
      ],
      pseudo: `function maxProfit(prices):
    if length(prices) < 2: return 0
    minPrice = prices[0]
    best = 0
    for i from 1 to length(prices) - 1:
        price = prices[i]
        if price < minPrice:
            minPrice = price
        else:
            best = max(best, price - minPrice)
    return best`,
      js: `function maxProfit(prices) {
  if (prices.length < 2) return 0;
  let minPrice = prices[0];
  let best = 0;
  for (let i = 1; i < prices.length; i++) {
    const price = prices[i];
    if (price < minPrice) {
      minPrice = price;             // cheaper buying day found
    } else {
      best = Math.max(best, price - minPrice);
    }
  }
  return best;
}

maxProfit([7, 1, 5, 3, 6, 4]);  // 5
maxProfit([7, 6, 4, 3, 1]);     // 0`,
      complexity: '<p>یک عبور روی آرایه با کار ثابت در هر گام: زمان <code>O(n)</code> و حافظه‌ی کمکی <code>O(1)</code>. راه‌حل خام دو حلقه‌ای <code>O(n²)</code> است؛ اگر مصاحبه‌گر راه‌حل بهینه خواست، همین یک عبور کافی است.</p>',
      trace: '<p><code>prices = [7, 1, 5, 3, 6, 4]</code>:</p><ul><li>شروع: <code>minPrice = 7, best = 0</code>.</li><li>قیمت <code>1 &lt; 7</code> ← <code>minPrice = 1</code>.</li><li>5: سود 4 ← <code>best = 4</code>. قیمت 3: سود 2 (بهتر نشد).</li><li>6: سود 5 ← <code>best = 5</code>. قیمت 4: سود 3.</li><li>خروجی 5.</li></ul>',
      pitfalls: [
        'ترتیب به‌روزرسانی: فرم استاندارد این است که اول سود را با <code>minPrice</code> قبلی حساب کنی و بعد <code>minPrice</code> را به‌روز کنی؛ این سود هم‌روز یا منفی نمی‌سازد، چون سود امروز با کمینه‌ی روزهای قبل سنجیده می‌شود و <code>best</code> از صفر شروع می‌شود. خطر واقعی برعکس است: اگر اول <code>minPrice</code> را با قیمت امروز به‌روز کنی و بعد سود بگیری، خرید و فروش هم‌روز (سود صفر) وارد حساب می‌شود.',
        'مقدار اولیه‌ی <code>best</code> را صفر نگذاری و به جای آن منفی بی‌نهایت بگذاری؛ در این مسئله چون «نمی‌توانی سود کنی» صفر است، صفر درست است، ولی دلیلش را بگو.',
        'آرایه‌ی خالی یا یک‌عضوی؛ دسترسی به <code>prices[0]</code> بدون بررسی.',
        'قیمت‌های منفی یا اعشاری؛ در جاوااسکریپت محاسبه‌ی پول با اعشار خطای دقت دارد (اگر مسئله واقعی بود، از سنت صحیح استفاده کن).'
      ],
      variants: [
        '<strong>چند تراکنش (Best Time to Buy and Sell Stock II):</strong> هر صعود متوالی را جمع کن: اگر <code>prices[i] &gt; prices[i-1]</code> بود، اختلاف را به سود اضافه کن؛ <code>O(n)</code> و <code>O(1)</code>.',
        '<strong>با کارمزد یا با محدودیت cooldown:</strong> دیگر حریصانه‌ی ساده جواب نمی‌دهد و باید DP روی حالت‌های «دارم/ندارم» بنویسی.',
        '<strong>حداکثر دو تراکنش:</strong> DP با چهار حالت یا الگوریتم چهار متغیر جلو/عقب.',
        '<strong>سؤال بعدی مصاحبه‌گر:</strong> «اگر به جای قیمت، سود روزانه داده شود چه؟» ← همان جمع صعودها. «اگر بخواهی روزهای خرید و فروش را هم برگردانی؟» ← اندیس‌ها را هم نگه دار.'
      ]
    },
    {
      slug: 'valid-anagram',
      title: 'Valid Anagram — آناگرام معتبر',
      en: 'Valid Anagram',
      lvl: 'junior',
      tags: ['string', 'hash map', 'counting'],
      time: 'O(n)',
      space: 'O(1) / O(k)',
      short: 'بررسی کن دو رشته دقیقاً همان حروف را با همان تعداد دارند یا نه (جابه‌جایی حروف مهم نیست).',
      problem: '<p>دو رشته <code>s</code> و <code>t</code> داری. اگر بتوان با جابه‌جا کردن حروف <code>s</code>، رشته‌ی <code>t</code> را ساخت، <code>true</code> برگردان. یعنی هر حرف در دو رشته باید دقیقاً به یک تعداد تکرار شده باشد.</p><p>مثال: <code>s = "anagram"</code> و <code>t = "nagaram"</code> ← <code>true</code>. ولی <code>s = "rat"</code> و <code>t = "car"</code> ← <code>false</code>.</p>',
      idea: '<p>سه راه‌حل رایج است: (۱) هر دو رشته را مرتب کن و مقایسه کن، <code>O(n log n)</code>؛ (۲) حروف یکی را بشمار و در دیگری کم کن، <code>O(n)</code>؛ (۳) برای حروف انگلیسی کوچک، یک آرایه‌ی ۲۶تایی شمارنده بساز. راه‌حل شمارشی هم سریع‌تر است و هم در مصاحبه نشان می‌دهد تفاوت «شمارش» و «مرتب‌سازی» را می‌دانی. اول طول‌ها را مقایسه کن؛ اگر مساوی نبودند، جواب فوراً <code>false</code> است.</p>',
      steps: [
        'اگر <code>s.length !== t.length</code> بود، <code>false</code> برگردان.',
        'یک <code>Map</code> خالی برای شمارش بساز.',
        'برای هر حرف در <code>s</code>، شمارنده‌اش را یکی زیاد کن.',
        'برای هر حرف در <code>t</code>: اگر شمارنده صفر یا ناموجود بود <code>false</code> برگردان؛ وگرنه یکی کم کن.',
        'اگر همه‌ی حروف <code>t</code> بدون خطا کم شدند، <code>true</code> برگردان.'
      ],
      pseudo: `function isAnagram(s, t):
    if length(s) != length(t): return false
    counts = empty map                 // char -> count
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in t:
        if counts.get(ch, 0) == 0: return false
        counts[ch] = counts[ch] - 1
    return true`,
      js: `function isAnagram(s, t) {
  // نرمال‌سازی یونیکد اول از همه: «آ» و «آ» (الف + مد) باید یکی حساب شوند
  s = s.normalize('NFC');
  t = t.normalize('NFC');
  if ([...s].length !== [...t].length) return false;
  const counts = new Map();
  for (const ch of s) counts.set(ch, (counts.get(ch) || 0) + 1);
  for (const ch of t) {
    const c = counts.get(ch) || 0;
    if (c === 0) return false;
    counts.set(ch, c - 1);
  }
  return true;
}

isAnagram('anagram', 'nagaram');  // true
isAnagram('rat', 'car');          // false

// نسخه‌ی مرتب‌سازی (کوتاه‌تر ولی کندتر)
const isAnagramSort = (s, t) => {
  s = s.normalize('NFC');
  t = t.normalize('NFC');
  return [...s].length === [...t].length &&
    [...s].sort().join('') === [...t].sort().join('');
};`,
      complexity: '<p>زمان <code>O(n)</code> چون هر رشته یک بار طی می‌شود و عملیات <code>Map</code> میانگین <code>O(1)</code> است (برای الفبای ثابت انگلیسی، حافظه عملاً <code>O(1)</code>؛ برای یونیکد <code>O(k)</code> که k تعداد حروف متمایز است). نسخه‌ی مرتب‌سازی <code>O(n log n)</code> زمان دارد و کوتاه‌تر است، ولی اگر مصاحبه‌گر دنبال بهینه‌بودن باشد، شمارش را توضیح بده.</p>',
      trace: '<p><code>s = "anagram"</code>، <code>t = "nagaram"</code>: شمارش <code>s</code> ← <code>{a:3, n:1, g:1, r:1, m:1}</code>. عبور روی <code>t</code>: n و a و g و a و r و a و m همه شمارنده‌ی مثبت دارند و در پایان به صفر می‌رسند ← <code>true</code>.</p>',
      pitfalls: [
        'چک طول قبل از نرمال‌سازی یونیکد: «آ» یک code point است ولی «آ» (الف + مد) دو تا؛ اگر اول طول خام را مقایسه کنی، آناگرام درست را رد می‌کنی. اول هر دو رشته را با <code>normalize(\'NFC\')</code> یکدست کن، بعد طول و شمارش را چک کن — این برای هر دو نسخه‌ی شمارشی و مرتب‌سازی لازم است.',
        'استفاده از <code>counts[ch]--</code> وقتی مقدار <code>undefined</code> است (در جاوااسکریپت <code>NaN</code> می‌شود)؛ همیشه مقدار پیش‌فرض صفر بگذار.',
        'مقایسه‌ی <code>s.split("").sort()</code> با <code>t.split("").sort()</code> درست است ولی <code>sort()</code> روی آرایه‌ی رشته‌ای بر اساس کد UTF-16 مرتب می‌کند؛ برای حروف فارسی یا ایموجی هم درست کار می‌کند ولی کاراکترهای ترکیبی (مثل آ با الف + مد) باید نرمال‌سازی شوند.',
        'اگر مسئله گفت «فقط حروف کوچک انگلیسی»، آرایه‌ی ۲۶تایی با <code>charCodeAt(i) - 97</code> سریع‌تر و ساده‌تر است؛ اگر یونیکد بود، از <code>Map</code> استفاده کن.',
        'فراموش کردن حالت دو رشته‌ی خالی ← <code>true</code>.'
      ],
      variants: [
        '<strong>Group Anagrams:</strong> همین امضا (رشته‌ی مرتب‌شده یا آرایه‌ی شمارش) را کلید گروه‌بندی کن.',
        '<strong>Find All Anagrams in a String:</strong> پنجره‌ی لغزان با شمارش حروف؛ کلید ثابت بماند.',
        '<strong>Palindromic Anagram:</strong> حداکثر یک حرف باید شمارش فرد داشته باشد.',
        '<strong>Anagram با یونیکد:</strong> <code>Map</code> جلوی اشکالات آرایه‌ی ۲۶تایی را می‌گیرد؛ در مصاحبه بگو چرا <code>Map</code> را انتخاب کردی.'
      ]
    },
    {
      slug: 'group-anagrams',
      title: 'Group Anagrams — گروه‌بندی آناگرام‌ها',
      en: 'Group Anagrams',
      lvl: 'mid',
      tags: ['hash map', 'string', 'sorting'],
      time: 'O(n · k log k)',
      space: 'O(n · k)',
      short: 'آرایه‌ای از رشته‌ها را طوری گروه‌بندی کن که هر گروه شامل آناگرام‌های هم باشند.',
      problem: '<p>آرایه‌ای از رشته‌ها مثل <code>["eat", "tea", "tan", "ate", "nat", "bat"]</code> داری. رشته‌هایی را که آناگرام هم‌اند در یک گروه بگذار و آرایه‌ای از گروه‌ها برگردان. ترتیب گروه‌ها و اعضای هر گروه مهم نیست.</p><p>خروجی نمونه: <code>[["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]</code>.</p>',
      idea: '<p>دو رشته آناگرام‌اند اگر بعد از مرتب‌سازی حروفشان یکسان باشند. پس «رشته‌ی مرتب‌شده» یک <strong>کلید</strong> طبیعی است: هش‌مپی از کلید ← فهرست کلمات بساز. این تکنیک «نرمال‌سازی + هش‌مپ» در خیلی از مسائل گروه‌بندی تکرار می‌شود. اگر طول کلمه‌ها <code>k</code> باشد، مرتب‌سازی هر کلمه <code>O(k log k)</code> است؛ راه بهینه‌تر برای الفبای ثابت، ساختن کلید از شمارش حروف در <code>O(k)</code> است.</p>',
      steps: [
        'یک <code>Map</code> به اسم <code>groups</code> بساز.',
        'برای هر کلمه در آرایه: کپی حروف آن را مرتب کن تا کلید به دست بیاید (یا آرایه‌ی شمارش ۲۶تایی بساز).',
        'اگر کلید در <code>groups</code> نبود، یک آرایه‌ی خالی برایش بساز.',
        'کلمه را به آرایه‌ی آن کلید اضافه کن.',
        'در پایان مقدارهای <code>groups</code> را به‌صورت آرایه برگردان.'
      ],
      pseudo: `function groupAnagrams(words):
    groups = empty map                 // key -> list of words
    for word in words:
        key = sortCharacters(word)     // e.g. "eat" -> "aet"
        if key is not in groups:
            groups[key] = empty list
        groups[key].append(word)
    return all values in groups`,
      js: `function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join('');   // O(k log k)
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']);
// [ ['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat'] ]

// کلید O(k) با شمارش حروف (برای حروف کوچک انگلیسی)
function countKey(word) {
  const counts = new Array(26).fill(0);
  for (const ch of word) {
    const i = ch.charCodeAt(0) - 97;
    if (i < 0 || i > 25) throw new Error('countKey فقط برای حروف کوچک a تا z است: ' + word);
    counts[i]++;
  }
  return counts.join('#');           // جداکننده مهم است
}`,
      complexity: '<p>اگر <code>n</code> تعداد کلمه‌ها و <code>k</code> طول هر کلمه باشد: زمان <code>O(n · k log k)</code> با کلید مرتب‌شده و <code>O(n · k)</code> با کلید شمارشی. حافظه <code>O(n · k)</code> برای نگه‌داشتن کلمه‌ها در خروجی و کلیدها. در مصاحبه بگو شمارش کلید را در <code>O(k)</code> می‌سازد و اگر الفبا بزرگ یا یونیکد بود، همچنان از <code>Map</code> استفاده می‌کنی.</p>',
      trace: '<p><code>["eat","tea","tan","ate","nat","bat"]</code>:</p><ul><li><code>eat → aet</code>، <code>tea → aet</code>، <code>ate → aet</code> پس یک گروه.</li><li><code>tan → ant</code>، <code>nat → ant</code> گروه دوم.</li><li><code>bat → abt</code> گروه سوم.</li></ul>',
      pitfalls: [
        'مقایسه‌ی دو کلمه با هم به جای ساختن کلید؛ راه درست نرمال‌سازی هر کلمه و استفاده از هش‌مپ است.',
        'در کلید شمارشی بدون جداکننده: <code>[1, 11]</code> و <code>[11, 1]</code> به <code>"111"</code> تبدیل می‌شوند؛ از <code>#</code> یا آرایه‌ی ثابت استفاده کن.',
        'کلید شمارشی <code>countKey</code> فقط برای حروف کوچک <code>a</code> تا <code>z</code> معتبر است؛ بیرون از این پیش‌شرط بی‌صدا جواب غلط می‌دهد (مثلاً <code>countKey(\'Eat\')</code> با <code>countKey(\'at\')</code> یکی می‌شود، چون <code>\'E\'</code> اندیس منفی می‌سازد و نادیده گرفته می‌شود). یا مثل کد بالا guard و خطا بگذار، یا برای ورودی عمومی از کلید مرتب‌شده با <code>Map</code> استفاده کن. رشته‌ی خالی هم ممکن است بیاید؛ کلیدش <code>""</code> است و مشکلی ندارد.',
        'کلید مرتب‌شده را برای همه‌ی رشته‌ها با هم نمی‌سازیم؛ هر کلمه کلید جدا دارد.',
        'در صورت نیاز به ترتیب خروجی مشخص، ترتیب درج در <code>Map</code> را حفظ کن یا در پایان مرتب کن.'
      ],
      variants: [
        '<strong>Group by custom rule:</strong> هر تابع نرمال‌سازی (مثلاً «حروف صدا را حذف کن») می‌تواند کلید باشد.',
        '<strong>Valid Anagram:</strong> همان مقایسه‌ی دو کلمه با شمارش.',
        '<strong>Group Anagrams با یونیکد:</strong> <code>Map</code> روی کاراکترها و کلید مرتب‌شده‌ی <code>Array.from(word).sort()</code>.',
        '<strong>سؤال بعدی:</strong> «اگر بخواهی گروه‌ها را به ترتیب بسازی؟» ← کلیدها را بر اساس اولین ظهور مرتب کن یا از <code>Map</code> استفاده کن که ترتیب درج را نگه می‌دارد.'
      ]
    },
    {
      slug: 'product-except-self',
      title: 'Product of Array Except Self — ضرب همه جز خودش',
      en: 'Product of Array Except Self',
      lvl: 'mid',
      tags: ['prefix', 'suffix', 'array'],
      time: 'O(n)',
      space: 'O(1) extra',
      short: 'برای هر عضو آرایه، حاصل‌ضرب همه‌ی اعضای دیگر را بدون استفاده از عمل تقسیم حساب کن.',
      problem: '<p>آرایه‌ی <code>nums</code> از اعداد صحیح داری. آرایه‌ی <code>ans</code> را برگردان که <code>ans[i]</code> برابر حاصل‌ضرب همه‌ی اعضای <code>nums</code> به‌جز <code>nums[i]</code> باشد. حل در <code>O(n)</code> و <strong>بدون عمل تقسیم</strong> (چون ممکن است عدد صفر داشته باشیم) خواسته می‌شود. حافظه‌ی خروجی جزو محدودیت حافظه حساب نمی‌شود.</p><p>مثال: <code>[1, 2, 3, 4]</code> ← <code>[24, 12, 8, 6]</code>.</p>',
      idea: '<p>حاصل‌ضرب همه جز <code>i</code> دو بخش دارد: حاصل‌ضرب همه‌ی اعضای <em>قبل از i</em> (پیشوند) و حاصل‌ضرب همه‌ی اعضای <em>بعد از i</em> (پسوند). اگر برای هر <code>i</code> این دو ضرب را داشته باشیم جواب همان حاصل‌ضرب آن‌هاست. یک بار از چپ به راست محصولات پیشوندی را در آرایه‌ی جواب می‌نویسیم و یک بار از راست به چپ پسوند را در یک متغیر نگه می‌داریم و ضرب می‌کنیم. نکته‌ی قشنگ: بدون آرایه‌ی کمکی، فقط با یک متغیر <code>suffix</code>، حافظه‌ی اضافه <code>O(1)</code> می‌شود.</p>',
      steps: [
        'آرایه‌ی جواب <code>ans</code> به طول <code>n</code> و مقدار اولیه‌ی 1 بساز.',
        '<code>prefix = 1</code> قرار بده. از چپ به راست: <code>ans[i] = prefix</code>، سپس <code>prefix *= nums[i]</code>.',
        'بعد <code>suffix = 1</code> قرار بده. از راست به چپ: <code>ans[i] *= suffix</code>، سپس <code>suffix *= nums[i]</code>.',
        '<code>ans</code> را برگردان.'
      ],
      pseudo: `function productExceptSelf(nums):
    n = length(nums)
    ans = array of n ones
    prefix = 1
    for i from 0 to n - 1:
        ans[i] = prefix
        prefix = prefix * nums[i]
    suffix = 1
    for i from n - 1 down to 0:
        ans[i] = ans[i] * suffix
        suffix = suffix * nums[i]
    return ans`,
      js: `function productExceptSelf(nums) {
  const n = nums.length;
  const ans = new Array(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    ans[i] = prefix;              // product of everything before i
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    ans[i] *= suffix;             // times product of everything after i
    suffix *= nums[i];
  }
  return ans;
}

productExceptSelf([1, 2, 3, 4]);   // [24, 12, 8, 6]
productExceptSelf([-1, 1, 0, -3, 3]); // [0, 0, 9, 0, 0]`,
      complexity: '<p>دو عبور خطی: زمان <code>O(n)</code>. حافظه‌ی کمکی فقط چند متغیر است، <code>O(1)</code> (آرایه‌ی خروجی <code>O(n)</code> است ولی معمولاً جزو حافظه‌ی اضافه شمرده نمی‌شود؛ در مصاحبه همین را بگو). راه‌حل با تقسیم هم <code>O(n)</code> است ولی با صفرها اشتباه می‌شود یا نیاز به شمارش صفر دارد.</p>',
      trace: '<p><code>nums = [1, 2, 3, 4]</code>:</p><ul><li>پیشوند: <code>ans = [1, 1, 2, 6]</code>.</li><li>پسوند از راست: <code>i=3 → ans[3]=6×1=6</code>، <code>i=2 → 2×4=8</code>، <code>i=1 → 1×12=12</code>، <code>i=0 → 1×24=24</code>.</li><li>خروجی <code>[24, 12, 8, 6]</code>.</li></ul>',
      pitfalls: [
        'استفاده از تقسیم: با صفر کار نمی‌کند و در مصاحبه هم گفته شده «بدون تقسیم».',
        'مقدار اولیه‌ی <code>ans</code> را صفر گذاشتن یا فراموش کردن <code>prefix *= nums[i]</code> بعد از نوشتن <code>ans[i]</code> ترتیب را به هم می‌زند.',
        'در نسخه‌ی دو حلقه‌ای، <code>i</code> را از صفر تا <code>n-1</code> و <code>j</code> را با شرط <code>j !== i</code> نوشتن، <code>O(n²)</code> می‌شود؛ راه بهینه را توضیح بده.',
        'سرریز عدد: در جاوااسکریپت ضرب اعداد بزرگ‌تر از <code>2^53</code> دقت را از دست می‌دهد؛ در صورت مسئله معمولاً گفته می‌شود جواب در محدوده‌ی ۳۲بیتی جا می‌شود.',
        'دستکاری آرایه‌ی ورودی؛ راه‌حل بالا آرایه‌ی ورودی را تغییر نمی‌دهد.'
      ],
      variants: [
        '<strong>با تقسیم و شمارش صفرها:</strong> تعداد صفرها را بشمار؛ اگر صفر نداشت تقسیم کن، اگر یک صفر داشت جوابش ضرب بقیه است، اگر بیش از یک صفر بود همه‌ی جواب‌ها صفرند.',
        '<strong>Maximum Product of Three Numbers:</strong> بعد از مرتب‌سازی، یا سه بزرگ‌ترین را ضرب کن یا بزرگ‌ترین و دو کوچک‌ترین (منفی‌ها).',
        '<strong>Product of Last K Numbers:</strong> آرایه‌ی پیشوند حاصل‌ضرب نگه دار و هر بار که صفر آمد آن را reset کن (فهرست را از بعد از صفر از نو شروع کن)؛ حاصل‌ضرب k تای آخر نسبت دو پیشوند است، مگر اینکه در k تای آخر صفر بوده باشد که جواب صفر است. راه لگاریتم یا معکوس‌ها با صفر و عدد منفی و دقت عدد صحیح گمراه‌کننده و شکننده است.',
        '<strong>سؤال بعدی:</strong> «اگر عمل تقسیم مجاز بود، کدام حالت‌ها دردسر داشت؟» ← صفرها و دقت اعشار.'
      ]
    },
    {
      slug: 'max-subarray',
      title: 'Maximum Subarray — بیشترین مجموع زیرآرایه (Kadane)',
      en: 'Maximum Subarray (Kadane Algorithm)',
      lvl: 'mid',
      tags: ['kadane', 'dp', 'array'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'در آرایه‌ای از اعداد مثبت و منفی، زیرآرایه‌ی پیوسته‌ای با بیشترین مجموع را پیدا کن و مجموعش را برگردان.',
      problem: '<p>آرایه‌ی غیرخالی <code>nums</code> داری. زیرآرایه‌ی پیوسته (حداقل یک عضو) با بیشترین مجموع را پیدا کن و مجموع آن را برگردان. آرایه می‌تواند همه منفی باشد.</p><p>مثال: <code>[-2, 1, -3, 4, -1, 2, 1, -5, 4]</code> ← زیرآرایه‌ی <code>[4, -1, 2, 1]</code> با مجموع 6.</p>',
      idea: '<p>الگوریتم کادین یک ایده‌ی ساده دارد: در هر لحظه، یا «عدد فعلی» را به زیرآرایه‌ی فعلی اضافه می‌کنیم یا از همین عدد شروع می‌کنیم. اگر مجموع زیرآرایه‌ی فعلی منفی شده باشد، ادامه دادنش فقط ضرر را بیشتر می‌کند؛ پس آن را دور می‌ریزیم و از عدد فعلی شروع می‌کنیم. این همان برنامه‌ریزی پویا است: <code>cur = max(nums[i], cur + nums[i])</code> و جواب <code>max(best, cur)</code> در طول مسیر. نکته‌ی مهم: راه‌حل بهینه فقط به «بیشترین مجموع» نیاز دارد، نه به شروع و پایان زیرآرایه.</p>',
      steps: [
        '<code>cur = nums[0]</code> و <code>best = nums[0]</code> قرار بده (نه صفر؛ چون آرایه می‌تواند همه منفی باشد).',
        'از اندیس 1 تا آخر آرایه را طی کن.',
        'مقدار <code>cur = max(nums[i], cur + nums[i])</code> را حساب کن: ادامه بده یا از نو شروع کن.',
        'اگر <code>cur &gt; best</code> بود، <code>best = cur</code> بگذار.',
        'در پایان <code>best</code> را برگردان.'
      ],
      pseudo: `function maxSubarray(nums):
    best = nums[0]
    cur = nums[0]
    for i from 1 to length(nums) - 1:
        cur = max(nums[i], cur + nums[i])
        best = max(best, cur)
    return best`,
      js: `function maxSubarray(nums) {
  let best = nums[0];
  let cur = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}

maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]);  // 6
maxSubarray([-3, -1, -2]);                     // -1
maxSubarray([5, 4, -1, 7, 8]);                 // 23`,
      complexity: '<p>یک عبور با دو متغیر: زمان <code>O(n)</code> و حافظه‌ی <code>O(1)</code>. راه‌حل تقسیم و غلبه (divide and conquer) هم <code>O(n log n)</code> دارد که معمولاً به عنوان «رویکرد دوم» پرسیده می‌شود؛ راه‌حل کادین بهینه‌تر است.</p>',
      trace: '<p><code>[-2, 1, -3, 4, -1, 2, 1, -5, 4]</code>:</p><ul><li><code>best = -2, cur = -2</code>.</li><li>1: <code>cur = max(1, -1) = 1</code> ← <code>best = 1</code>.</li><li>-3: <code>cur = max(-3, -2) = -2</code>.</li><li>4: <code>cur = max(4, 2) = 4</code> ← <code>best = 4</code>.</li><li>-1 → 3، 2 → 5، 1 → 6 ← <code>best = 6</code>. بقیه بهتر نمی‌شوند و خروجی 6 است.</li></ul>',
      pitfalls: [
        'مقدار اولیه‌ی <code>best = 0</code> یا <code>cur = 0</code>: برای <code>[-3, -1, -2]</code> جواب غلط 0 می‌دهد، در حالی که زیرآرایه‌ی خالی مجاز نیست.',
        'فراموش کردن حالت آرایه‌ی خالی یا تک‌عضوی (در صورت مسئله‌ی اصلی آرایه غیرخالی است).',
        'اشتباه گرفتن زیرآرایه‌ی پیوسته با زیرمجموعه (subsequence)؛ در زیرآرایه اعضا باید پشت سر هم باشند.',
        'اگر خواستند اندیس شروع و پایان را برگردانند، دو متغیر <code>start</code> و <code>tempStart</code> را هم نگه دار؛ در نسخه‌ی ساده بالا فقط مجموع را برمی‌گردانیم.',
        'در نسخه‌ی تقسیم و غلبه: جواب می‌تواند کاملاً در نیمه‌ی چپ، کاملاً در نیمه‌ی راست یا از وسط رد شود؛ هر سه را حساب کن.'
      ],
      variants: [
        '<strong>بازیابی زیرآرایه:</strong> وقتی <code>cur</code> را از «عدد فعلی» شروع می‌کنی، <code>tempStart = i</code> بگذار؛ وقتی <code>cur &gt; best</code> شد، <code>start = tempStart</code> و <code>end = i</code>.',
        '<strong>Maximum Product Subarray:</strong> به‌خاطر منفی‌ها باید هم‌زمان بزرگ‌ترین و کوچک‌ترین حاصل‌ضرب تا اینجا را نگه داری.',
        '<strong>Circular Subarray:</strong> یا جواب در سقف کادین است یا در <code>total - minSubarray</code> (به‌جز حالتی که همه منفی‌اند).',
        '<strong>Subarray Sum Equals K:</strong> وقتی «دقیقاً K» خواسته شد، کادین کافی نیست و باید جمع پیشوندی + هش‌مپ بزنی.'
      ]
    },
    {
      slug: 'merge-intervals',
      title: 'Merge Intervals — ادغام بازه‌ها',
      en: 'Merge Intervals',
      lvl: 'mid',
      tags: ['sorting', 'intervals', 'array'],
      time: 'O(n log n)',
      space: 'O(n)',
      short: 'بازه‌های هم‌پوشان را با هم ادغام کن و فهرست بازه‌های جدا از هم را برگردان.',
      problem: '<p>آرایه‌ای از بازه‌ها مثل <code>[[1,3], [2,6], [8,10], [15,18]]</code> داری. هر بازه <code>[start, end]</code> است. بازه‌هایی که هم‌پوشانی دارند (یا فقط با هم تماس دارند) را ادغام کن و آرایه‌ی مرتب از بازه‌های غیرهم‌پوشان را برگردان.</p><p>خروجی نمونه: <code>[[1,6], [8,10], [15,18]]</code>.</p>',
      idea: '<p>اگر بازه‌ها بر اساس نقطه‌ی شروع مرتب باشند، ادغام یک عبور ساده است: بازه‌ی فعلی یا از آخرین بازه‌ی خروجی جداست (شروعش از پایان قبلی بزرگ‌تر است) یا با آن هم‌پوشانی دارد (پس پایانش را با پایان قبلی <code>max</code> می‌گیریم). مرتب‌سازی کل کار است: <code>O(n log n)</code>. این الگو پایه‌ی همه‌ی مسائل «بازه‌ای» است: Insert Interval، Meeting Rooms، Non-overlapping Intervals و ... .</p>',
      steps: [
        'یک کپی از بازه‌ها بگیر و بر اساس <code>start</code> صعودی مرتب کن (آرایه‌ی ورودی را دست‌نخورده بگذار).',
        'آرایه‌ی خروجی <code>result</code> را خالی شروع کن.',
        'برای هر بازه <code>[start, end]</code>: اگر <code>result</code> خالی است یا <code>start &gt; result.last[1]</code> بود، بازه را جدا اضافه کن.',
        'وگرنه با بازه‌ی آخر ادغام کن: <code>result.last[1] = max(result.last[1], end)</code>.',
        'در پایان <code>result</code> را برگردان.'
      ],
      pseudo: `function mergeIntervals(intervals):
    sort intervals by start ascending
    result = []
    for each [start, end] in intervals:
        if result is empty or start > result.last.end:
            result.append([start, end])
        else:
            result.last.end = max(result.last.end, end)
    return result`,
      js: `function mergeIntervals(intervals) {
  const sorted = intervals
    .map(([s, e]) => [s, e])
    .sort((a, b) => a[0] - b[0]);

  const result = [];
  for (const [start, end] of sorted) {
    const last = result[result.length - 1];
    if (!last || start > last[1]) {
      result.push([start, end]);          // disjoint interval
    } else {
      last[1] = Math.max(last[1], end);   // overlap: extend
    }
  }
  return result;
}

mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]);
// [[1, 6], [8, 10], [15, 18]]
mergeIntervals([[1, 4], [4, 5]]);  // [[1, 5]]  (touching counts as overlap)`,
      complexity: '<p>مرتب‌سازی <code>O(n log n)</code> و عبور ادغام <code>O(n)</code>؛ پس زمان کل <code>O(n log n)</code> و حافظه <code>O(n)</code> برای کپی و خروجی. اگر بازه‌ها از قبل مرتب بودند، <code>O(n)</code> زمان و بدون کپی.</p>',
      trace: '<p><code>[[1,3], [2,6], [8,10], [15,18]]</code> (مرتب‌شده):</p><ul><li><code>[1,3]</code> ← <code>result = [[1,3]]</code>.</li><li><code>[2,6]</code>: چون <code>2 ≤ 3</code> ادغام ← <code>[[1,6]]</code>.</li><li><code>[8,10]</code>: <code>8 &gt; 6</code> ← جدا اضافه.</li><li><code>[15,18]</code>: <code>15 &gt; 10</code> ← جدا اضافه.</li></ul>',
      pitfalls: [
        'مرتب نکردن بر اساس شروع: بدون آن ادغام درست درنمی‌آید.',
        'در نظر نگرفتن بازه‌های تماس‌دار مثل <code>[1,4]</code> و <code>[4,5]</code>: شرط را <code>start &gt; last.end</code> بگذار نه <code>&gt;=</code> تا ادغام شوند (مگر مسئله خلافش را گفته باشد).',
        'تغییر دادن آرایه‌ی ورودی با <code>intervals.sort()</code>؛ در مصاحبه معمولاً کپی گرفتن امتیاز مثبت دارد.',
        'بازه‌های آشیانه‌ای مثل <code>[1,10]</code> و <code>[2,3]</code>: با <code>max(last[1], end)</code> درست می‌شود، نه جایگزینی کورکورانه‌ی پایان.',
        'آرایه‌ی خالی یا یک بازه؛ هر دو با همین کد درست کار می‌کنند.'
      ],
      variants: [
        '<strong>Insert Interval:</strong> بازه‌های غیرهم‌پوشان مرتب داده شده‌اند و یک بازه‌ی جدید باید درج و ادغام شود؛ <code>O(n)</code> بدون مرتب‌سازی مجدد.',
        '<strong>Meeting Rooms II:</strong> حداقل تعداد اتاق لازم = بیشترین هم‌پوشانی هم‌زمان؛ با جدا کردن شروع‌ها و پایان‌ها و دو اشاره‌گر، یا با هیپ کمینه، یا با sweep line.',
        '<strong>Non-overlapping Intervals:</strong> حریصانه بر اساس پایان مرتب کن و بیشترین بازه‌های سازگار را انتخاب کن (ببین الگوریتم Activity Selection).',
        '<strong>Interval List Intersections:</strong> دو فهرست مرتب را با دو اشاره‌گر طی کن و <strong>اشتراک</strong> هر جفت هم‌پوشان را بردار: شروع اشتراک بیشینه‌ی دو شروع و پایانش کمینه‌ی دو پایان است؛ بعد بازه‌ای را جلو ببر که زودتر تمام می‌شود.'
      ]
    },
    {
      slug: 'rotate-array',
      title: 'Rotate Array — چرخش آرایه',
      en: 'Rotate Array',
      lvl: 'junior',
      tags: ['array', 'two pointers', 'reverse'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'آرایه را k گام به راست بچرخان؛ ترجیحاً در جا و بدون آرایه‌ی کمکی اضافه.',
      problem: '<p>آرایه‌ی <code>nums</code> و عدد <code>k</code> داده شده. آرایه را <code>k</code> گام به راست بچرخان: هر عضو <code>k</code> خانه به راست می‌رود و عضوهایی که از انتها بیرون می‌زنند به ابتدا برمی‌گردند.</p><p>مثال: <code>nums = [1,2,3,4,5,6,7]</code>، <code>k = 3</code> ← <code>[5,6,7,1,2,3,4]</code>.</p>',
      idea: '<p>چرخش راست به اندازه‌ی <code>k</code> یعنی دو برش: آخرین <code>k</code> عضو جلو می‌آیند و بقیه عقب می‌روند. اگر حافظه‌ی اضافه آزاد باشد، <code>nums.slice(n-k).concat(nums.slice(0, n-k))</code> کافی است. برای حل در جا، ترفند «سه بار معکوس کردن» را به خاطر بسپار: کل آرایه را معکوس کن، بعد <code>k</code> عضو اول را معکوس کن، بعد بقیه را. این الگو در چرخش رشته، چرخش ماتریس و Reverse Words هم به کار می‌آید.</p>',
      steps: [
        '<code>n = nums.length</code> و <code>k = k % n</code> قرار بده تا <code>k</code> بزرگ‌تر از طول آرایه هم درست کار کند.',
        'تابع کمکی <code>reverse(arr, l, r)</code> بنویس که بازه‌ی <code>l</code> تا <code>r</code> را با دو اشاره‌گر در جا معکوس می‌کند.',
        'کل آرایه را معکوس کن: <code>reverse(nums, 0, n - 1)</code>.',
        'بخش اول یعنی <code>k</code> عضو اول را معکوس کن: <code>reverse(nums, 0, k - 1)</code>.',
        'بخش دوم یعنی از <code>k</code> تا آخر را معکوس کن: <code>reverse(nums, k, n - 1)</code>.'
      ],
      pseudo: `function rotate(nums, k):
    n = length(nums)
    if n == 0: return
    k = k mod n
    reverse(nums, 0, n - 1)
    reverse(nums, 0, k - 1)
    reverse(nums, k, n - 1)

function reverse(arr, left, right):
    while left < right:
        swap arr[left], arr[right]
        left = left + 1
        right = right - 1`,
      js: `function rotate(nums, k) {
  const n = nums.length;
  if (n === 0) return;
  k = ((k % n) + n) % n;   // k منفی هم درست کار کند (چرخش به چپ)
  if (k === 0) return;

  const reverse = (arr, l, r) => {
    while (l < r) {
      [arr[l], arr[r]] = [arr[r], arr[l]];
      l++;
      r--;
    }
  };

  reverse(nums, 0, n - 1);
  reverse(nums, 0, k - 1);
  reverse(nums, k, n - 1);
}

const arr = [1, 2, 3, 4, 5, 6, 7];
rotate(arr, 3);            // arr = [5, 6, 7, 1, 2, 3, 4]
rotate([1, 2], 5);         // [2, 1]  (k % 2 = 1)
const arr2 = [1, 2, 3];
rotate(arr2, -1);          // arr2 = [2, 3, 1]  (چرخش به چپ)`,
      complexity: '<p>هر عضو حداکثر دو بار جابه‌جا می‌شود (در معکوس‌ها): زمان <code>O(n)</code> و حافظه‌ی کمکی <code>O(1)</code>. راه‌حل ساده‌ی <code>nums.unshift(nums.pop())</code> در هر گام <code>O(n)</code> است و <code>O(n·k)</code> می‌شود؛ از آن استفاده نکن.</p>',
      trace: '<p><code>[1,2,3,4,5,6,7]</code>، <code>k = 3</code>:</p><ul><li>معکوس کل ← <code>[7,6,5,4,3,2,1]</code>.</li><li>معکوس ۳ عضو اول ← <code>[5,6,7,4,3,2,1]</code>.</li><li>معکوس بقیه (از اندیس 3) ← <code>[5,6,7,1,2,3,4]</code>.</li></ul>',
      pitfalls: [
        'mod نگرفتن <code>k</code> وقتی <code>k</code> از طول آرایه بزرگ‌تر است (مثلاً <code>k = 10</code> روی آرایه‌ی ۷تایی) و فراموش کردن <code>k</code> منفی: <code>k % n</code> در جاوااسکریپت برای k منفی، منفی برمی‌گرداند و آرایه خراب می‌شود (<code>rotate([1,2,3], -1)</code> عضو <code>undefined</code> می‌سازد)؛ از <code>k = ((k % n) + n) % n</code> استفاده کن تا چرخش به چپ هم درست شود.',
        'آرایه‌ی خالی (<code>n = 0</code>) که در <code>k % n</code> خروجی <code>NaN</code> می‌دهد؛ اول بررسی کن.',
        'اشتباه در مرز معکوس‌ها: بخش اول <code>0..k-1</code> و بخش دوم <code>k..n-1</code>.',
        'فراموش کردن اینکه این مسئله آرایه را «در جا» تغییر می‌دهد و مقداری برنمی‌گرداند؛ قرارداد خروجی را با مصاحبه‌گر چک کن.',
        'اگر چرخش به چپ خواسته شد، کافی است <code>k = n - (k % n)</code> بگذاری یا دو بخش را جابه‌جا کنی.'
      ],
      variants: [
        '<strong>چرخش به چپ:</strong> همان الگوریتم با <code>k = (n - k % n) % n</code>.',
        '<strong>Reverse Words in a String / Reverse String:</strong> معکوس کردن کل و بعد معکوس کردن هر کلمه یا بخش؛ همان ترفند سه‌مرحله‌ای.',
        '<strong>Rotate Image (ماتریس):</strong> اول ترانهاده (transpose) بعد معکوس کردن هر سطر؛ <code>O(n²)</code> زمان و <code>O(1)</code> حافظه.',
        '<strong>Right Rotate a Linked List:</strong> طول را حساب کن، حلقه را ببند و از جای مناسب باز کن؛ <code>O(n)</code>.'
      ]
    }
  ]
});

(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'two-pointers',
  icon: '👉',
  title: 'دو اشاره‌گر و پنجره‌ی لغزان',
  desc: 'الگوهایی که آرایه یا رشته را در O(n) می‌پیمایند: دو اشاره‌گر هم‌جهت یا مخالف، و پنجره‌ی لغزان با شمارش. این‌ها پرتکرارترین الگوهای مصاحبه‌های فرانت‌اند و فول‌استک‌اند.',
  items: [
    {
      slug: 'valid-palindrome',
      title: 'Valid Palindrome — بررسی پالیندروم',
      en: 'Valid Palindrome',
      lvl: 'junior',
      tags: ['string', 'two pointers'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'بررسی کن رشته بعد از حذف کاراکترهای غیرحرفی و نادیده گرفتن بزرگی و کوچکی حروف، از دو طرف یکسان خوانده می‌شود یا نه.',
      problem: '<p>رشته‌ای مثل <code>"A man, a plan, a canal: Panama"</code> داری. اگر فقط حروف و اعداد را در نظر بگیری و بزرگی/کوچکی حروف مهم نباشد، آیا رشته پالیندروم است؟ (از دو طرف یکسان خوانده می‌شود.) رشته‌ی خالی هم پالیندروم محسوب می‌شود.</p><p>مثال: <code>"race a car"</code> ← <code>false</code>، <code>" " </code> ← <code>true</code>.</p>',
      idea: '<p>ساده‌ترین راه، ساختن رشته‌ی تمیز و بررسی معکوس آن است؛ ولی هم حافظه‌ی اضافه می‌گیرد هم دو عبور دارد. با دو اشاره‌گر از دو سر رشته شروع می‌کنیم: اشاره‌گر چپ را جلو می‌بریم تا به حرف یا عدد برسد، اشاره‌گر راست را عقب می‌آوریم تا به حرف یا عدد برسد، بعد آن دو را مقایسه می‌کنیم. اگر نابرابر بودند <code>false</code>، وگرنه هر دو را یک قدم به هم نزدیک می‌کنیم. وقتی اشاره‌گرها از هم گذشتند، همه‌چیز جفت بوده و جواب <code>true</code> است.</p>',
      steps: [
        '<code>left = 0</code> و <code>right = s.length - 1</code> قرار بده.',
        'تا وقتی <code>left &lt; right</code> است، در حلقه بمان.',
        'اگر <code>s[left]</code> حرف یا عدد نبود، <code>left++</code> کن و ادامه بده.',
        'اگر <code>s[right]</code> حرف یا عدد نبود، <code>right--</code> کن و ادامه بده.',
        'اگر حروف کوچک‌شده‌ی دو طرف برابر نبودند، <code>false</code> برگردان.',
        'هر دو اشاره‌گر را به هم نزدیک کن. در پایان حلقه <code>true</code> برگردان.'
      ],
      pseudo: `function isPalindrome(s):
    left = 0
    right = length(s) - 1
    while left < right:
        if s[left] is not alphanumeric:
            left = left + 1
            continue
        if s[right] is not alphanumeric:
            right = right - 1
            continue
        if lower(s[left]) != lower(s[right]):
            return false
        left = left + 1
        right = right - 1
    return true`,
      js: `function isAlnum(ch) {
  const c = ch.charCodeAt(0);
  return (c >= 48 && c <= 57) ||       // 0-9
         (c >= 65 && c <= 90) ||       // A-Z
         (c >= 97 && c <= 122);        // a-z
}

function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    if (!isAlnum(s[left])) { left++; continue; }
    if (!isAlnum(s[right])) { right--; continue; }
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
}

isPalindrome('A man, a plan, a canal: Panama');  // true
isPalindrome('race a car');                      // false
isPalindrome(' ');                               // true`,
      complexity: '<p>هر اشاره‌گر در مجموع حداکثر <code>n</code> قدم جابه‌جا می‌شود: زمان <code>O(n)</code> و حافظه‌ی کمکی <code>O(1)</code>. نسخه‌ی «رشته‌ی تمیز + معکوس» هم <code>O(n)</code> زمان دارد ولی <code>O(n)</code> حافظه می‌گیرد؛ نسخه‌ی دو اشاره‌گر امتیاز بیشتری دارد.</p>',
      trace: '<p><code>"A man, a plan, a canal: Panama"</code>: چپ روی <code>A</code> می‌ماند و راست از انتها روی <code>a</code>؛ <code>a == a</code> ✓. بعد <code>m</code> با <code>m</code> ✓، کاما و فاصله رد می‌شوند، تا وسط که به هم می‌رسند ← <code>true</code>. در <code>"race a car"</code>: <code>r</code> با <code>r</code>، <code>a</code> با <code>a</code>، <code>c</code> با <code>c</code>، بعد <code>e</code> با <code>a</code> ← <code>false</code>.</p>',
      pitfalls: [
        'چک نکردن «حرف یا عدد بودن» برای هر دو سر؛ در غیر این صورت فاصله و کاما باعث جواب غلط می‌شوند.',
        'مقایسه بدون <code>toLowerCase()</code> ← <code>"Aa"</code> پالیندروم است ولی کد بدون آن <code>false</code> می‌دهد.',
        'استفاده از <code>while (left &lt;= right)</code> بی‌اشکال است ولی در حالت وسط رشته فقط یک مقایسه‌ی اضافه انجام می‌شود؛ <code>left &lt; right</code> تمیزتر است.',
        'تابع <code>isAlnum</code> بالا فقط حروف و ارقام انگلیسی (ASCII) را می‌شناسد؛ اگر ورودی می‌تواند فارسی یا یونیکد باشد، بررسی «حرف یا عدد بودن» را با کلاس‌های یونیکد در عبارت منظم (با پرچم <code>u</code>) یا مقایسه‌ی کدپوینت‌ها انجام بده.',
        'حذف کاراکترهای تمیزکاری‌شده با حلقه‌ی while بدون <code>continue</code> ممکن است باعث بررسی دوباره‌ی همان اندیس یا بیرون‌زدن از بازه شود.'
      ],
      variants: [
        '<strong>Valid Palindrome II:</strong> مجاز به حذف حداکثر یک کاراکتر؛ وقتی اولین نابرابری پیدا شد، یا <code>left+1..right</code> را بررسی کن یا <code>left..right-1</code> را؛ <code>O(n)</code>.',
        '<strong>Palindrome Number:</strong> بدون تبدیل به رشته: نصف عدد را معکوس کن و با نصف دیگر مقایسه کن؛ اعداد منفی پالیندروم نیستند.',
        '<strong>Longest Palindromic Substring:</strong> مرکز هر پالیندروم (فرد یا زوج) را گسترش بده؛ <code>O(n²)</code> یا الگوریتم Manacher <code>O(n)</code>.',
        '<strong>سؤال بعدی مصاحبه‌گر:</strong> «اگر اجازه‌ی تغییر یا حافظه‌ی اضافه نداشتی چه؟» ← همان دو اشاره‌گر؛ «اگر رشته خیلی بزرگ بود و روی دیسک بود؟» ← خواندن از دو سر با بافر.'
      ]
    },
    {
      slug: 'two-sum-sorted',
      title: 'Two Sum II — آرایه‌ی مرتب',
      en: 'Two Sum II - Input Array Is Sorted',
      lvl: 'junior',
      tags: ['two pointers', 'sorted array'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'در آرایه‌ی مرتب، دو عدد با مجموع هدف پیدا کن؛ با دو اشاره‌گر و بدون هش‌مپ.',
      problem: '<p>آرایه‌ی <code>numbers</code> که <strong>صعودی مرتب</strong> است و عدد <code>target</code> داری. دو اندیس پیدا کن (با شمارش از ۱) که مجموع مقادیرشان برابر <code>target</code> است. فرض کن دقیقاً یک جواب وجود دارد و نمی‌توانی از یک عضو دو بار استفاده کنی.</p><p>مثال: <code>numbers = [2, 7, 11, 15]</code>، <code>target = 9</code> ← <code>[1, 2]</code>.</p>',
      idea: '<p>چون آرایه مرتب است، اگر مجموع دو سر آرایه از هدف بزرگ‌تر بود، هیچ جفتی با عدد سمت راست نمی‌تواند جواب باشد (چون همه‌ی اعداد سمت چپ کوچک‌ترند)؛ پس اشاره‌گر راست را عقب می‌بریم. اگر مجموع کوچک‌تر بود، عدد سمت چپ با هیچ عددی در سمت راست جواب نمی‌دهد؛ پس اشاره‌گر چپ را جلو می‌بریم. هر گام یک حالت را قطعی حذف می‌کند؛ پس <code>O(n)</code> زمان و <code>O(1)</code> حافظه. این همان چیزی است که در Two Sum نامرتب نمی‌شد و مجبور بودیم هش‌مپ بزنیم.</p>',
      steps: [
        '<code>left = 0</code> و <code>right = numbers.length - 1</code> قرار بده.',
        'تا وقتی <code>left &lt; right</code> است: <code>sum = numbers[left] + numbers[right]</code> را حساب کن.',
        'اگر <code>sum === target</code> بود، <code>[left + 1, right + 1]</code> را برگردان (اندیس‌ها از ۱).',
        'اگر <code>sum &lt; target</code> بود، <code>left++</code>؛ وگرنه <code>right--</code>.',
        'اگر حلقه تمام شد، جوابی نبود (خروجی خالی یا با قرارداد مصاحبه‌گر).'
      ],
      pseudo: `function twoSumSorted(numbers, target):
    left = 0
    right = length(numbers) - 1
    while left < right:
        sum = numbers[left] + numbers[right]
        if sum == target:
            return [left + 1, right + 1]    // 1-indexed
        else if sum < target:
            left = left + 1
        else:
            right = right - 1
    return []`,
      js: `function twoSumSorted(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++;
    else right--;
  }
  return [];
}

twoSumSorted([2, 7, 11, 15], 9);   // [1, 2]
twoSumSorted([2, 3, 4], 6);        // [1, 3]
twoSumSorted([-1, 0], -1);         // [1, 2]`,
      complexity: '<p>هر گام یکی از دو اشاره‌گر را جابه‌جا می‌کند و مجموع جابه‌جایی‌ها حداکثر <code>n</code> است: زمان <code>O(n)</code> و حافظه‌ی <code>O(1)</code>. راه‌حل هش‌مپ هم <code>O(n)</code> است ولی حافظه‌ی <code>O(n)</code> می‌خواهد و از مرتب بودن آرایه استفاده نمی‌کند.</p>',
      trace: '<p><code>[2, 7, 11, 15]</code>، <code>target = 9</code>: <code>left=0, right=3</code> ← مجموع <code>2+15=17 &gt; 9</code> ← <code>right--</code>؛ مجموع <code>2+11=13 &gt; 9</code> ← <code>right--</code>؛ مجموع <code>2+7=9</code> ← خروجی <code>[1, 2]</code>.</p>',
      pitfalls: [
        'خروجی ۰پایه در برابر ۱پایه: در این مسئله‌ی معروف اندیس‌ها از ۱ هستند؛ اگر صورت مسئله خلافش را گفت، <code>+1</code> را بردار.',
        'فرض مرتب بودن آرایه؛ اگر آرایه نامرتب است این الگو جواب نمی‌دهد و باید هش‌مپ بزنی (یا اول مرتب کنی، ولی اندیس اصلی گم می‌شود).',
        'اعداد منفی و صفر: الگوریتم برای آن‌ها هم درست کار می‌کند، پس محدودیت را اشتباه نکن.',
        'جابه‌جا کردن هر دو اشاره‌گر با هم یا کم کردن <code>right</code> وقتی باید <code>left</code> زیاد شود ← حلقه‌ی بی‌پایان یا جواب غلط.',
        'اگر جوابی وجود نداشت، قرارداد خروجی را بگو و بی‌نهایت حلقه نکن.'
      ],
      variants: [
        '<strong>Two Sum نامرتب:</strong> هش‌مپ؛ ببین الگوریتم Two Sum.',
        '<strong>3Sum:</strong> برای هر عدد یک بار Two Sum مرتب روی بقیه اجرا کن؛ <code>O(n²)</code>.',
        '<strong>Two Sum III (ساختار داده):</strong> با هش‌مپ اضافه و جست‌وجو کن؛ جست‌وجو <code>O(n)</code> یا با نگه‌داشتن آرایه‌ی مرتب و دو اشاره‌گر.',
        '<strong>Difference Equals Target:</strong> دو اشاره‌گر با شرط <code>nums[r] - nums[l]</code>؛ همان منطق حذف حالت‌ها.'
      ]
    },
    {
      slug: 'three-sum',
      title: '3Sum — سه عدد با مجموع صفر',
      en: '3Sum',
      lvl: 'mid',
      tags: ['two pointers', 'sorting', 'array'],
      time: 'O(n²)',
      space: 'O(n) (copy)',
      short: 'همه‌ی سه‌تایی‌های یکتا در آرایه پیدا کن که مجموعشان صفر است؛ جواب نباید سه‌تایی تکراری داشته باشد.',
      problem: '<p>آرایه‌ی <code>nums</code> از اعداد صحیح داری. همه‌ی سه‌تایی‌های <code>[nums[i], nums[j], nums[k]]</code> با <code>i &lt; j &lt; k</code> را پیدا کن که <code>nums[i] + nums[j] + nums[k] == 0</code>. مجموعه‌ی جواب‌ها نباید سه‌تایی تکراری داشته باشد.</p><p>مثال: <code>[-1, 0, 1, 2, -1, -4]</code> ← <code>[[-1, -1, 2], [-1, 0, 1]]</code>.</p>',
      idea: '<p>سه حلقه‌ی تودرتو <code>O(n³)</code> است. آرایه را مرتب می‌کنیم؛ بعد هر عضو <code>i</code> را «عدد اول» می‌گیریم و برای بقیه‌ی آرایه (که مرتب است) مسئله‌ی Two Sum را با دو اشاره‌گر حل می‌کنیم. پس <code>O(n²)</code> می‌شود. دو نکته‌ی حیاتی: (۱) بعد از پیدا کردن جواب، اشاره‌گرها را جابه‌جا کن تا حلقه بی‌پایان نشود؛ (۲) عددهای تکراری را رد کن تا جواب تکراری تولید نشود. مرتب‌سازی هم به دو اشاره‌گر کمک می‌کند و هم حذف تکراری‌ها را راحت می‌کند.</p>',
      steps: [
        'یک کپی از آرایه را صعودی مرتب کن (یا اگر اجازه داری همان را).',
        'برای <code>i</code> از 0 تا <code>n - 3</code>: اگر <code>i &gt; 0</code> و <code>nums[i] === nums[i-1]</code> بود، از این عدد صرف‌نظر کن (تکراری).',
        '<code>left = i + 1</code> و <code>right = n - 1</code> بگذار.',
        'تا <code>left &lt; right</code>: <code>sum = nums[i] + nums[left] + nums[right]</code> را حساب کن.',
        'اگر <code>sum === 0</code> بود سه‌تایی را اضافه کن، بعد <code>left</code> را جلو ببر تا عدد تکراری رد شود و <code>right</code> را عقب بیاور تا تکراری رد شود، سپس هر دو را یک قدم به هم نزدیک کن.',
        'اگر <code>sum &lt; 0</code> بود <code>left++</code>؛ اگر <code>sum &gt; 0</code> بود <code>right--</code>.'
      ],
      pseudo: `function threeSum(nums):
    sort nums ascending
    result = []
    n = length(nums)
    for i from 0 to n - 3:
        if i > 0 and nums[i] == nums[i - 1]: continue
        left = i + 1
        right = n - 1
        while left < right:
            sum = nums[i] + nums[left] + nums[right]
            if sum == 0:
                result.append([nums[i], nums[left], nums[right]])
                while left < right and nums[left] == nums[left + 1]:
                    left = left + 1
                while left < right and nums[right] == nums[right - 1]:
                    right = right - 1
                left = left + 1
                right = right - 1
            else if sum < 0:
                left = left + 1
            else:
                right = right - 1
    return result`,
      js: `function threeSum(nums) {
  const a = [...nums].sort((x, y) => x - y);
  const result = [];
  const n = a.length;

  for (let i = 0; i < n - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue;     // skip duplicate first
    if (a[i] > 0) break;                          // no zero sum from positives
    let left = i + 1;
    let right = n - 1;

    while (left < right) {
      const sum = a[i] + a[left] + a[right];
      if (sum === 0) {
        result.push([a[i], a[left], a[right]]);
        while (left < right && a[left] === a[left + 1]) left++;
        while (left < right && a[right] === a[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return result;
}

threeSum([-1, 0, 1, 2, -1, -4]);  // [[-1, -1, 2], [-1, 0, 1]]
threeSum([0, 0, 0, 0]);            // [[0, 0, 0]]`,
      complexity: '<p>مرتب‌سازی <code>O(n log n)</code> و حلقه‌ی بیرونی با دو اشاره‌گر <code>O(n²)</code>؛ پس زمان <code>O(n²)</code>. حافظه‌ی این پیاده‌سازی <code>O(n)</code> است، چون اول از ورودی کپی می‌گیرد (<code>[...nums]</code>) تا آن را تغییر ندهد و خود مرتب‌سازی هم در V8 (TimSort) تا <code>O(n)</code> حافظه‌ی موقت می‌خواهد؛ خروجی هم جدا حساب می‌شود. فقط اگر روی خود ورودی مرتب کنی و مرتب‌سازی را درجا فرض کنی، حافظه‌ی اضافه‌ی خود الگوریتم دو اشاره‌گر <code>O(1)</code> است — در مصاحبه همین تفکیک را بگو، نه «O(1)» مطلق.</p>',
      trace: '<p>آرایه‌ی مرتب: <code>[-4, -1, -1, 0, 1, 2]</code>.</p><ul><li><code>i = 0</code> (عدد -4): <code>left=1, right=5</code> ← <code>-4 + (-1) + 2 = -3 &lt; 0</code> ← <code>left++</code> ... تا آخر جوابی نمی‌دهد.</li><li><code>i = 1</code> (عدد -1): <code>left=2, right=5</code> ← <code>-1 + -1 + 2 = 0</code> ← <code>[-1,-1,2]</code>؛ <code>left++</code> و <code>right--</code>. حالا <code>left=3, right=4</code> ← <code>-1 + 0 + 1 = 0</code> ← <code>[-1,0,1]</code>.</li><li><code>i = 2</code> (عدد -1): تکراری، رد می‌شود. بقیه هم <code>i = 3</code> (0) که <code>left/right</code> جمع مثبت می‌دهند و ...</li></ul><p>خروجی دو سه‌تایی یکتاست.</p>',
      pitfalls: [
        'فراموش کردن <code>left++</code> و <code>right--</code> بعد از پیدا کردن جواب ← حلقه‌ی بی‌پایان.',
        'رد نکردن تکراری‌ها (هم برای <code>i</code>، هم برای <code>left</code> و <code>right</code>) ← سه‌تایی‌های تکراری در خروجی.',
        'اگر <code>sum === 0</code> و <code>left</code> و <code>right</code> به هم نرسیده باشند، حلقه‌های skip باید شرط <code>left &lt; right</code> داشته باشند تا از بازه بیرون نزنند.',
        'مرتب کردن مستقیم <code>nums</code> بدون کپی: در مصاحبه بپرس «می‌توانم آرایه را تغییر دهم؟»؛ اگر خروجی جواب‌هاست مشکلی نیست، ولی تغییر ورودی را بگو.',
        'بهینه‌ی اضافه: وقتی <code>nums[i] &gt; 0</code> است می‌توان حلقه را شکست چون هر سه عدد مثبت می‌شوند و جمع صفر نمی‌شود.',
        'برای ۴ عدد و بیشتر، پیچیدگی نمایی می‌شود؛ 4Sum با همین ایده + یک حلقه‌ی اضافه <code>O(n³)</code> است.'
      ],
      variants: [
        '<strong>3Sum Closest:</strong> مثل همین دو اشاره‌گر، ولی وقتی جواب دقیق نبود نزدیک‌ترین مجموع را نگه دار; <code>O(n²)</code>.',
        '<strong>3Sum Smaller:</strong> تعداد سه‌تایی‌هایی که مجموعشان کمتر از هدف است؛ وقتی <code>sum &lt; target</code> بود، <code>right - left</code> سه‌تایی را یک‌جا حساب کن.',
        '<strong>4Sum:</strong> دو حلقه‌ی بیرونی + دو اشاره‌گر؛ <code>O(n³)</code> (یا <code>O(n²)</code> میانگین با هش‌مپ و O(n²) حافظه).',
        '<strong>Triangle Number:</strong> سه اشاره‌گر؛ اگر دو ضلع کوچک از بزرگ‌تر بیشتر بود، همه‌ی ترکیب‌های بین آن‌ها معتبرند.'
      ]
    },
    {
      slug: 'container-water',
      title: 'Container With Most Water — بیشترین حجم آب',
      en: 'Container With Most Water',
      lvl: 'mid',
      tags: ['two pointers', 'greedy'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'بین دیوارهای آرایه‌ی ارتفاع، دو دیوار انتخاب کن که با فاصله‌شان بیشترین ظرف آب را بسازند.',
      problem: '<p>آرایه‌ی <code>height</code> از ارتفاع دیوارها داری. دو دیوار <code>i</code> و <code>j</code> را انتخاب کن؛ ظرفی که می‌سازند حجم آب <code>min(height[i], height[j]) × (j - i)</code> دارد. بیشترین حجم ممکن را برگردان.</p><p>مثال: <code>[1,8,6,2,5,4,8,3,7]</code> ← دیوارهای اندیس 1 (ارتفاع 8) و 8 (ارتفاع 7) ← <code>7 × 7 = 49</code>.</p>',
      idea: '<p>عرض در ابتدا بزرگ‌ترین حالت است (دو سر آرایه). با کاهش عرض، برای بهتر شدن مساحت باید ارتفاع کمینه بزرگ‌تر شود. دیوار کوتاه‌تر را حرکت بده: اگر دیوار سمت چپ کوتاه‌تر است، با نگه داشتن آن و حرکت دادن سمت راست، ارتفاع کمینه هرگز از همین دیوار کوتاه‌تر بیشتر نمی‌شود و عرض هم کم می‌شود؛ پس هیچ جفت بهتری با آن دیوار وجود ندارد. پس دیوار کوتاه‌تر را حرکت می‌دهیم، به این امید که جایگزین بلندتری پیدا کند و ارتفاع کمینه بالا برود. این «حذف قطعی حالت‌های بدتر» پایه‌ی الگوریتم حریصانه است.</p>',
      steps: [
        '<code>left = 0</code>، <code>right = n - 1</code> و <code>best = 0</code> بگذار.',
        'تا وقتی <code>left &lt; right</code>: ارتفاع کمینه را حساب کن، مساحت را با عرض فعلی به دست آور و <code>best</code> را به‌روز کن.',
        'اگر <code>height[left] &lt; height[right]</code> بود، <code>left++</code>؛ وگرنه <code>right--</code>.',
        'در پایان <code>best</code> را برگردان.'
      ],
      pseudo: `function maxArea(height):
    left = 0
    right = length(height) - 1
    best = 0
    while left < right:
        width = right - left
        area = min(height[left], height[right]) * width
        best = max(best, area)
        if height[left] < height[right]:
            left = left + 1
        else:
            right = right - 1
    return best`,
      js: `function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    const width = right - left;
    const area = Math.min(height[left], height[right]) * width;
    best = Math.max(best, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}

maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]);  // 49
maxArea([1, 1]);                        // 1`,
      complexity: '<p>هر گام یک اشاره‌گر را جابه‌جا می‌کند و حداکثر <code>n</code> گام است: زمان <code>O(n)</code> و حافظه‌ی <code>O(1)</code>. راه‌حل دو حلقه‌ای <code>O(n²)</code> است و در مصاحبه اول آن را نام ببر و بعد این حریصانه را توضیح بده.</p>',
      trace: '<p><code>[1,8,6,2,5,4,8,3,7]</code>: در ابتدا <code>min(1,7) × (8 - 0) = 8</code>؛ چون <code>1 &lt; 7</code> چپ جلو می‌رود. حالا <code>8</code> و <code>7</code> با عرض 7 ← <code>7 × 7 = 49</code>؛ چون <code>7 &lt; 8</code> راست عقب می‌آید. ادامه می‌دهد ولی از 49 بیشتر نمی‌شود (مثلاً دو <code>8</code> در اندیس‌های 1 و 6 با عرض 5 فقط <code>8 × 5 = 40</code> می‌دهند).</p>',
      pitfalls: [
        'جابه‌جا کردن اشاره‌گر دیوار بلندتر (منطق برعکس) ← ممکن است جواب بهینه از دست برود.',
        'محاسبه‌ی مساحت با ارتفاع بیشتر به جای ارتفاع کمینه؛ آب از کوتاه‌ترین دیوار سرریز می‌شود.',
        'اشتباه در عرض: <code>right - left</code> نه <code>right - left + 1</code> (ستون‌ها بین دیوارها هستند).',
        'آرایه‌ی کمتر از دو عضو ← <code>best = 0</code> درست برمی‌گردد.',
        'خط‌های با ارتفاع صفر: مشکلی ایجاد نمی‌کنند ولی ممکن است اشاره‌گرها سریع‌تر حرکت کنند.'
      ],
      variants: [
        '<strong>Trapping Rain Water:</strong> این بار آب داخل هر ستون را جمع می‌زنی، نه فقط یک ظرف؛ با همان دو اشاره‌گر و نگه‌داشتن بیشینه‌ی چپ و راست.',
        '<strong>Largest Rectangle in Histogram:</strong> بیشترین مستطیل زیر ستون‌ها؛ با پشته‌ی یکنواخت <code>O(n)</code>، با دو مرز قبلی و بعدی بزرگ‌تر.',
        '<strong>Two Sum II:</strong> همان ایده‌ی دو اشاره‌گر روی تابع جمع به‌جای مساحت.',
        '<strong>سؤال بعدی:</strong> «اگر بخواهی اندیس‌های دو دیوار را هم برگردانی؟» ← در لحظه‌ی به‌روزرسانی <code>best</code>، <code>left</code> و <code>right</code> را ذخیره کن.'
      ]
    },
    {
      slug: 'trapping-rain-water',
      title: 'Trapping Rain Water — جمع آب باران',
      en: 'Trapping Rain Water',
      lvl: 'senior',
      tags: ['two pointers', 'prefix', 'array'],
      time: 'O(n)',
      space: 'O(1)',
      short: 'بین ستون‌های آرایه‌ی ارتفاع، بعد از باران چقدر آب جمع می‌شود؟',
      problem: '<p>آرایه‌ی <code>height</code> ارتفاع ستون‌ها را نشان می‌دهد؛ عرض هر ستون 1 است. بعد از باران، آب در گودی‌ها جمع می‌شود. کل واحدهای آب جمع‌شده را برگردان.</p><p>مثال: <code>[0,1,0,2,1,0,1,3,2,1,2,1]</code> ← خروجی <code>6</code>.</p>',
      idea: '<p>آبی که بالای ستون <code>i</code> می‌ایستد برابر است با <code>min(maxLeft, maxRight) - height[i]</code> که <code>maxLeft</code> بلندترین ستون سمت چپ و <code>maxRight</code> بلندترین ستون سمت راست است (اگر منفی شد، صفر). راه ساده: دو آرایه‌ی پیشوندی و پسوندی از بیشینه‌ها بساز، <code>O(n)</code> زمان و <code>O(n)</code> حافظه. راه بهینه با دو اشاره‌گر: تا وقتی چپ و راست به هم نرسیده‌اند، سمت کوتاه‌تر تعیین‌کننده است. اگر <code>height[left] &lt; height[right]</code> باشد، آب بالای <code>left</code> فقط به <code>leftMax</code> بستگی دارد؛ پس آب آن را حساب کن و جلو برو. دقت کن از خود این نامساوی نتیجه نمی‌شود که <code>rightMax &gt;= leftMax</code>؛ درستی از invariant الگوریتم می‌آید: <code>leftMax</code> و <code>rightMax</code> بیشینه‌ی بخش‌های دیده‌شده‌اند و هر بار سمت کوتاه‌تر پردازش می‌شود، پس وقتی نوبت <code>left</code> است، مرز سمت راستِ واقعی دست‌کم به بلندی <code>height[right]</code> و در نتیجه دست‌کم به بلندی <code>leftMax</code> است؛ یعنی عامل محدودکننده همان <code>leftMax</code> است. برای راست هم قرینه‌ی آن. این ترفند حافظه را به <code>O(1)</code> می‌رساند.</p>',
      steps: [
        '<code>left = 0</code>، <code>right = n - 1</code>، <code>leftMax = 0</code>، <code>rightMax = 0</code> و <code>water = 0</code> بگذار.',
        'تا وقتی <code>left &lt; right</code>: اگر <code>height[left] &lt; height[right]</code> بود:',
        '<code>leftMax = max(leftMax, height[left])</code>؛ <code>water += leftMax - height[left]</code>؛ <code>left++</code>.',
        'وگرنه: <code>rightMax = max(rightMax, height[right])</code>؛ <code>water += rightMax - height[right]</code>؛ <code>right--</code>.',
        'در پایان <code>water</code> را برگردان.'
      ],
      pseudo: `function trap(height):
    left = 0
    right = length(height) - 1
    leftMax = 0
    rightMax = 0
    water = 0
    while left < right:
        if height[left] < height[right]:
            leftMax = max(leftMax, height[left])
            water = water + (leftMax - height[left])
            left = left + 1
        else:
            rightMax = max(rightMax, height[right])
            water = water + (rightMax - height[right])
            right = right - 1
    return water`,
      js: `function trap(height) {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }
  return water;
}

trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]);  // 6
trap([4, 2, 0, 3, 2, 5]);                    // 9`,
      complexity: '<p>دو اشاره‌گر هر عضو را یک بار می‌بینند: زمان <code>O(n)</code> و حافظه‌ی <code>O(1)</code>. نسخه‌ی پیشوند/پسوند <code>O(n)</code> زمان و <code>O(n)</code> حافظه دارد و برای توضیح در مصاحبه ساده‌تر است؛ اول آن را بگو بعد نسخه‌ی دو اشاره‌گر را به عنوان بهینه‌سازی حافظه ارائه بده.</p>',
      trace: '<p><code>[0,1,0,2,1,0,1,3,2,1,2,1]</code>: آب روی اندیس ۲ (ارتفاع 0، بین 1 و 2) ← 1 واحد؛ روی اندیس ۴ (1، بین 2 و 3) ← 1؛ اندیس ۵ (0، بین 2 و 3) ← 2؛ اندیس ۶ (1) ← 1؛ اندیس ۹ (1، بین 3 و 2) ← 1؛ جمع = <code>1+1+2+1+1 = 6</code>.</p>',
      pitfalls: [
        'به‌روز نکردن <code>leftMax/rightMax</code> قبل از حساب آب؛ اگر بعد از آن حساب کنی مقدار منفی می‌شود.',
        'برعکس کردن شرط <code>height[left] &lt; height[right]</code> باعث می‌شود آب با مرز اشتباه حساب شود.',
        'فراموش کردن برابری ارتفاع‌ها: در حالت تساوی هر کدام را حرکت بدهی اشکالی ندارد.',
        'استفاده از آرایه‌ی کمکی بدون نیاز وقتی مصاحبه‌گر حافظه‌ی <code>O(1)</code> خواسته است.',
        'ستون‌های دو سر هرگز آب نگه نمی‌دارند (چون مرزی بیرون ندارند) و الگوریتم بالا هم برایشان چیزی اضافه نمی‌کند.'
      ],
      variants: [
        '<strong>نسخه‌ی پیشوند/پسوند:</strong> <code>leftMax[i]</code> و <code>rightMax[i]</code> را بساز، بعد <code>sum(min(leftMax[i], rightMax[i]) - height[i])</code> برای <code>max(0, ...)</code>.',
        '<strong>Trapping Rain Water II (دوبعدی):</strong> با هیپ کمینه از مرزها شروع کن و از کوتاه‌ترین مرز به داخل آب حساب کن؛ <code>O(m·n log(m·n))</code>.',
        '<strong>Container With Most Water:</strong> همان دو اشاره‌گر ولی هدف بیشترین مساحت یک ظرف است، نه جمع آب.',
        '<strong>سؤال بعدی:</strong> «اگر ارتفاع‌ها اعشاری بودند؟» ← همان کد با اعداد اعشاری کار می‌کند؛ «اگر ستون‌ها عرض متفاوت داشتند؟» ← باید مساحت هر ستون را جدا حساب کنی.'
      ]
    },
    {
      slug: 'longest-substring',
      title: 'Longest Substring Without Repeating Characters — بلندترین زیررشته‌ی بدون تکرار',
      en: 'Longest Substring Without Repeating Characters',
      lvl: 'mid',
      tags: ['sliding window', 'hash map', 'string'],
      time: 'O(n)',
      space: 'O(min(n, k))',
      short: 'طول بلندترین زیررشته‌ی پیوسته‌ای را پیدا کن که هیچ حرفی در آن دو بار تکرار نشده باشد.',
      problem: '<p>رشته‌ی <code>s</code> داری. طول بلندترین زیررشته‌ی پیوسته (substring) را برگردان که در آن هیچ کاراکتری دو بار ظاهر نشده باشد.</p><p>مثال: <code>"abcabcbb"</code> ← <code>3</code> (زیررشته‌ی <code>"abc"</code>)؛ <code>"pwwkew"</code> ← <code>3</code> (<code>"wke"</code>)؛ <code>""</code> ← <code>0</code>.</p>',
      idea: '<p>پنجره‌ی لغزان: یک پنجره‌ی <code>[left, right]</code> نگه می‌داریم که همیشه بدون تکرار است. هر بار <code>right</code> را جلو می‌بریم و کاراکتر جدید را اضافه می‌کنیم. اگر این کاراکتر قبلاً با اندیس <code>last</code> در پنجره بوده، پنجره را از سمت چپ جمع می‌کنیم تا <code>left = last + 1</code> شود (نه بیشتر؛ یعنی <code>left = max(left, last + 1)</code>). بعد طول فعلی <code>right - left + 1</code> را با بیشترین مقدار مقایسه می‌کنیم. هر اشاره‌گر فقط جلو می‌رود، پس زمان خطی است. اگر به جای اندیس آخر فقط یک <code>Set</code> نگه داری، با <code>while</code> عضو تکراری را از چپ حذف می‌کنی؛ آن هم <code>O(n)</code> است ولی نسخه‌ی <code>Map</code> اندکی تمیزتر و سریع‌تر است.</p>',
      steps: [
        '<code>lastSeen = new Map()</code> (کاراکتر ← آخرین اندیس)، <code>left = 0</code>، <code>best = 0</code>.',
        'برای <code>right</code> از 0 تا آخر رشته:',
        'اگر <code>lastSeen</code> شامل <code>s[right]</code> بود و اندیسش <code>&gt;= left</code> بود، <code>left = lastSeen.get(s[right]) + 1</code>.',
        '<code>lastSeen.set(s[right], right)</code> و به‌روزرسانی <code>best = max(best, right - left + 1)</code>.',
        'در پایان <code>best</code> را برگردان.'
      ],
      pseudo: `function lengthOfLongestSubstring(s):
    lastSeen = empty map              // char -> last index
    left = 0
    best = 0
    for right from 0 to length(s) - 1:
        ch = s[right]
        if ch in lastSeen and lastSeen[ch] >= left:
            left = lastSeen[ch] + 1
        lastSeen[ch] = right
        best = max(best, right - left + 1)
    return best`,
      js: `function lengthOfLongestSubstring(s) {
  const chars = [...s];   // code point، نه code unit: ایموجی یک کاراکتر حساب شود
  const lastSeen = new Map();
  let left = 0;
  let best = 0;

  for (let right = 0; right < chars.length; right++) {
    const ch = chars[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

lengthOfLongestSubstring('abcabcbb');  // 3
lengthOfLongestSubstring('bbbbb');     // 1
lengthOfLongestSubstring('pwwkew');    // 3
lengthOfLongestSubstring('');          // 0
lengthOfLongestSubstring('a😀b');       // 3  (طول برحسب code point)`,
      complexity: '<p><code>right</code> یک بار همه‌ی اندیس‌ها را می‌بیند و <code>left</code> هرگز عقب نمی‌رود: زمان <code>O(n)</code>. حافظه <code>O(min(n, k))</code> که k اندازه‌ی الفبای مجاز است (در بدترین حالت <code>O(n)</code>). نسخه‌ی Set با حلقه‌ی while هم <code>O(n)</code> است چون هر کاراکتر حداکثر یک بار از Set حذف می‌شود.</p>',
      trace: '<p><code>"abcabcbb"</code>:</p><ul><li><code>a</code>: <code>left=0</code>، طول 1 ← best=1.</li><li><code>b</code>: طول 2 ← best=2. <code>c</code>: طول 3 ← best=3.</li><li><code>a</code> در اندیس 3: آخرین بار در 0 که <code>&gt;= left</code> است ← <code>left=1</code>، طول 3.</li><li>ادامه: هر بار با تکرار، پنجره جمع می‌شود و طول از 3 بیشتر نمی‌شود ← خروجی 3.</li></ul>',
      pitfalls: [
        'قطع نکردن <code>left</code> با <code>max(left, last + 1)</code>: اگر تکراری قبل از پنجره باشد، نباید <code>left</code> را عقب ببری؛ شرط <code>lastSeen.get(ch) &gt;= left</code> همین را تضمین می‌کند.',
        'به‌روزرسانی <code>best</code> قبل از اصلاح <code>left</code> ← طول تکراری حساب می‌شود.',
        'اشتباه گرفتن زیررشته (پیوسته) با زیرمجموعه (subsequence)؛ اینجا باید پیوسته باشد. طول هم برحسب code point حساب می‌شود، نه code unit: با پیمایش <code>s[right]</code> رشته‌ی <code>\'a😀b\'</code> طول 4 می‌داد، چون ایموجی دو code unit است؛ برای همین کد روی <code>[...s]</code> کار می‌کند.',
        'رشته‌ی خالی ← <code>best = 0</code> درست است.',
        'برای مصاحبه‌ی بعدی، سؤال «کوتاه‌ترین» یا «با حداکثر K کاراکتر متمایز» با همین اسکلت پنجره حل می‌شود ولی شرط جمع‌کردن پنجره فرق می‌کند.'
      ],
      variants: [
        '<strong>Longest Substring with At Most K Distinct:</strong> پنجره را نگه دار تا تعداد کلیدهای <code>Map</code> از K بیشتر نشود؛ با <code>while</code> از چپ جمع کن.',
        '<strong>Longest Repeating Character Replacement:</strong> پنجره‌ی معتبر وقتی <code>windowLength - maxFrequency &lt;= k</code> باشد.',
        '<strong>Permutation in String:</strong> پنجره‌ی ثابت به طول <code>s1</code> و مقایسه‌ی شمارش حروف.',
        '<strong>Minimum Window Substring:</strong> برعکس: کوچک‌ترین پنجره‌ای که همه‌ی حروف هدف را دارد؛ همان پنجره‌ی لغزان با شمارش نیازها.'
      ]
    },
    {
      slug: 'min-window-substring',
      title: 'Minimum Window Substring — کوچک‌ترین پنجره‌ی شامل هدف',
      en: 'Minimum Window Substring',
      lvl: 'senior',
      tags: ['sliding window', 'hash map', 'string'],
      time: 'O(n + m)',
      space: 'O(m)',
      short: 'کوچک‌ترین زیررشته‌ی s را پیدا کن که همه‌ی کاراکترهای t (با همان تعداد تکرار) را داشته باشد.',
      problem: '<p>دو رشته <code>s</code> و <code>t</code> داری. کوچک‌ترین زیررشته‌ی پیوسته‌ی <code>s</code> را پیدا کن که شامل همه‌ی کاراکترهای <code>t</code> با همان تعداد باشد. اگر چنین زیررشته‌ای نبود، رشته‌ی خالی برگردان.</p><p>مثال: <code>s = "ADOBECODEBANC"</code>، <code>t = "ABC"</code> ← <code>"BANC"</code>.</p>',
      idea: '<p>این مسئله «پنجره‌ی لغزان با شرط پوشش» است. یک <code>Map</code> از شمارش موردنیاز هر کاراکتر <code>t</code> می‌سازیم و با شمارنده‌ی <code>have</code> تعداد کاراکترهایی که به تعداد کافی در پنجره داریم را نگه می‌داریم. <code>right</code> را جلو می‌بریم تا پنجره معتبر شود (<code>have === required</code>)؛ بعد تا وقتی معتبر است، از چپ کوچک می‌کنیم و بهترین طول را ثبت می‌کنیم. هر بار که از چپ حذف می‌کنیم و شمارش آن کاراکتر از کافی به کم می‌رسد، <code>have</code> کم می‌شود و حلقه‌ی جمع‌کردن متوقف می‌شود. هر دو اشاره‌گر فقط جلو می‌روند، پس <code>O(n + m)</code>.</p>',
      steps: [
        'اول <code>S = [...s]</code> و <code>T = [...t]</code> بگیر تا پیمایش برحسب code point باشد، نه code unit (وگرنه کاراکتر astral مثل ایموجی با <code>s[right]</code> نصف می‌شود و جواب خالی می‌گیری). اگر <code>T</code> خالی یا بلندتر از <code>S</code> بود، رشته‌ی خالی برگردان.',
        '<code>need = Map</code> شمارش کاراکترهای <code>t</code>، <code>required = need.size</code>، <code>have = 0</code>، <code>left = 0</code>، <code>bestLen = Infinity</code>، <code>bestLeft = -1</code>.',
        'برای <code>right</code> از 0 تا آخر <code>s</code>: اگر <code>s[right]</code> در <code>need</code> بود، شمارشش را کم کن؛ اگر به صفر رسید <code>have++</code> کن.',
        'تا وقتی <code>have === required</code>: اگر طول پنجره از <code>bestLen</code> کمتر بود، آن را ثبت کن؛ سپس <code>s[left]</code> را از پنجره کم کن (اگر در <code>need</code> بود، اگر شمارشش صفر بود <code>have--</code>، سپس شمارشش را یکی زیاد کن) و <code>left++</code>.',
        'در پایان اگر <code>bestLeft === -1</code> بود رشته‌ی خالی، وگرنه <code>S.slice(bestLeft, bestLeft + bestLen).join(\'\')</code> را برگردان.'
      ],
      pseudo: `function minWindow(s, t):
    if length(t) == 0 or length(t) > length(s): return ""
    need = count of each char in t
    required = number of distinct chars in need
    have = 0
    left = 0
    bestLen = infinity
    bestLeft = -1
    for right from 0 to length(s) - 1:
        ch = s[right]
        if ch is in need:
            need[ch] = need[ch] - 1
            if need[ch] == 0: have = have + 1
        while have == required:
            if right - left + 1 < bestLen:
                bestLen = right - left + 1
                bestLeft = left
            leftCh = s[left]
            if leftCh is in need:
                if need[leftCh] == 0: have = have - 1
                need[leftCh] = need[leftCh] + 1
            left = left + 1
    if bestLeft == -1: return ""
    return substring of s from bestLeft to bestLeft + bestLen - 1`,
      js: `function minWindow(s, t) {
  const S = [...s];   // code point، نه code unit: کاراکتر astral مثل ایموجی گم نشود
  const T = [...t];
  if (T.length === 0 || T.length > S.length) return '';

  const need = new Map();
  for (const ch of T) need.set(ch, (need.get(ch) || 0) + 1);
  const required = need.size;

  let have = 0;
  let left = 0;
  let bestLen = Infinity;
  let bestLeft = -1;

  for (let right = 0; right < S.length; right++) {
    const ch = S[right];
    if (need.has(ch)) {
      need.set(ch, need.get(ch) - 1);
      if (need.get(ch) === 0) have++;
    }

    while (have === required) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestLeft = left;
      }
      const leftCh = S[left];
      if (need.has(leftCh)) {
        if (need.get(leftCh) === 0) have--;
        need.set(leftCh, need.get(leftCh) + 1);
      }
      left++;
    }
  }
  return bestLeft === -1 ? '' : S.slice(bestLeft, bestLeft + bestLen).join('');
}

minWindow('ADOBECODEBANC', 'ABC');  // 'BANC'
minWindow('a', 'a');                 // 'a'
minWindow('a', 'aa');                // ''
minWindow('a😀b', '😀');              // '😀'`,
      complexity: '<p>هر کاراکتر <code>s</code> حداکثر یک بار وارد پنجره و یک بار خارج می‌شود: زمان <code>O(n + m)</code> (n طول s و m طول t) و حافظه <code>O(m)</code> برای <code>need</code> (تعداد کاراکترهای متمایز t). اگر الفبا ثابت باشد حافظه <code>O(1)</code>.</p>',
      trace: '<p><code>s = "ADOBECODEBANC"</code>، <code>t = "ABC"</code>، <code>need = {A:1, B:1, C:1}</code>:</p><ul><li><code>right = 5</code> (<code>C</code>): پنجره‌ی <code>"ADOBEC"</code> کامل می‌شود (<code>have = 3</code>)؛ طول 6 با <code>bestLeft = 0</code> ثبت می‌شود. با حذف <code>A</code> از چپ، <code>have = 2</code> و پنجره نامعتبر می‌شود (<code>left = 1</code>).</li><li>از <code>right = 6</code> تا <code>right = 9</code> پنجره هنوز <code>A</code> ندارد و نامعتبر می‌ماند؛ shrinkی رخ نمی‌دهد و <code>left = 1</code> ثابت است. مثلاً در <code>right = 9</code> پنجره‌ی <code>1..9</code> یعنی <code>"DOBECODEB"</code> است که A ندارد، پس کامل نیست.</li><li><code>right = 10</code> (<code>A</code>): پنجره‌ی <code>1..10</code> با طول 10 کامل می‌شود؛ shrink از چپ شروع می‌شود و تا <code>left = 6</code> جلو می‌رود: با حذف <code>D</code>، <code>O</code>، <code>B</code>، <code>E</code> طول 6 دوباره ثبت می‌شود (بهتر از 6 قبلی نیست) و با حذف <code>C</code> در <code>left = 5</code> پنجره نامعتبر و shrink متوقف می‌شود.</li><li><code>right = 12</code> (<code>C</code>): پنجره‌ی <code>6..12</code> طول 7 دارد؛ با حذف <code>O</code>، <code>D</code> و <code>E</code>، پنجره‌ی <code>"BANC"</code> (اندیس‌های 9 تا 12) با طول 4 ثبت می‌شود. جمع‌کردن از چپ دیگر پنجره‌ی کوتاه‌تری نمی‌سازد ← خروجی <code>"BANC"</code>.</li></ul>',
      pitfalls: [
        'منفی شدن <code>have</code> یا زیاد شدن اشتباهی آن: وقتی شمارش به صفر رسید <code>have++</code>، و هنگام خروج از پنجره اگر شمارش صفر بود <code>have--</code>.',
        'ترتیب اشتباه در حلقه‌ی <code>while</code>: اول بهترین طول را ثبت کن، بعد از چپ حذف کن.',
        'فراموش کردن <code>bestLeft</code>؛ فقط <code>bestLen</code> کافی نیست چون باید خود رشته برگردد.',
        '<code>t</code> می‌تواند کاراکتر تکراری داشته باشد (مثل <code>"aa"</code>)؛ به همین دلیل <code>required</code> تعداد کاراکترهای متمایز است نه طول t.',
        '<code>t</code> خالی ← قرارداد: رشته‌ی خالی؛ در صورت مسئله‌ی اصلی <code>t</code> غیرخالی است ولی بررسی امن است.',
        'استفاده از <code>slice</code> در هر گام و مقایسه‌ی رشته‌ها ← <code>O(n²)</code>؛ به جای آن طول و اندیس را نگه دار.'
      ],
      variants: [
        '<strong>Smallest Substring Containing All Characters:</strong> نسخه‌ی تکراری‌نداشتن <code>t</code> با همان منطق.',
        '<strong>Permutation in String:</strong> پنجره‌ی ثابت به طول <code>t</code> و مقایسه‌ی شمارش‌ها (یا <code>matches</code>).',
        '<strong>Longest Substring with At Most K Distinct:</strong> برعکس؛ پنجره را بزرگ کن تا شرط بشکند و بعد از چپ جمع کن.',
        '<strong>Smallest Range Covering Elements from K Lists:</strong> نسخه‌ی چندلیستی با هیپ کمینه.'
      ]
    }
  ]
});
