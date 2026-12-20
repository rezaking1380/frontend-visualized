/* الگوریتم‌های مصاحبه — دسته ۰۷: گراف‌ها، دسته ۰۸: بازگشت به عقب */
(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'graphs',
  icon: '🕸️',
  title: 'گراف‌ها',
  desc: 'از نمایش گراف و پیمایش BFS/DFS تا جزیره‌ها، کپی گراف، مرتب‌سازی توپولوژیک، کوتاه‌ترین مسیر (BFS و دایکسترا) و Union-Find. سؤال‌های گراف معمولاً با یک قالب ساده و تمیز حل می‌شوند؛ مهم این است که بفهمی کدام الگو را کجا بگذاری.',
  items: [
    {
      slug: 'graph-traversal',
      title: 'BFS و DFS روی گراف — پیمایش، مؤلفه‌های متصل',
      en: 'Graph BFS / DFS & Connected Components',
      lvl: 'mid',
      tags: ['graph', 'bfs', 'dfs'],
      time: 'O(V + E)',
      space: 'O(V + E)',
      short: 'گراف را با صف (BFS) یا پشته/بازگشت (DFS) بپیمای، مؤلفه‌های متصل را بشمار و پایه‌ی همه‌ی مسائل گراف را یاد بگیر.',
      problem: '<p>گرافی با لیست مجاورت <code>graph</code> داری؛ هر کلید یک گره و مقدارش فهرست همسایه‌های آن است. (۱) پیمایش BFS از یک گره‌ی شروع را برگردان؛ (۲) پیمایش DFS را برگردان؛ (۳) تعداد مؤلفه‌های متصل گراف <strong>بی‌جهت</strong> را بشمار (برای جهت‌دار، مؤلفه‌ی ضعیف و قوی تعریف جدا دارند و این کد هیچ‌کدام را نمی‌شمارد). برچسب گره‌ها را یکدست نگه دار؛ کد شمارش آن‌ها را به رشته تبدیل می‌کند تا کلید عددی شیء با همسایه‌ی عددی قاطی نشود.</p><p>مثال: <code>{A: [B, C], B: [A, D], C: [A, D], D: [B, C, E], E: [D]}</code>. BFS از <code>A</code> ← <code>[A, B, C, D, E]</code>.</p>',
      idea: '<p><strong>BFS</strong> از یک <strong>صف</strong> استفاده می‌کند: گره را از سر صف برمی‌داریم، به همسایه‌های دیده‌نشده‌اش اضافه می‌کنیم و آن‌ها را در صف می‌گذاریم. چون گره‌ها سطح‌به‌سطح کشف می‌شوند، BFS کوتاه‌ترین مسیر را در گراف بدون وزن پیدا می‌کند. <strong>DFS</strong> تا جای ممکن در یک مسیر جلو می‌رود و بعد برمی‌گردد؛ یا با بازگشت یا با پشته‌ی صریح. در هر دو باید مجموعه‌ی <code>visited</code> داشته باشیم تا در گراف‌های دارای چرخه هر گره یک بار دیده شود. برای شمردن مؤلفه‌های متصل، از هر گره‌ی دیده‌نشده یک پیمایش کامل انجام بده و شمارنده را یکی زیاد کن. پیمایش BFS و DFS برای گراف جهت‌دار و بی‌جهت یکی است و فقط لیست مجاورت فرق دارد؛ ولی شمارش مؤلفه با همین پیمایش فقط برای گراف بی‌جهت درست است. روی گراف جهت‌دار، خروجی نه مؤلفه‌ی ضعیف (weak) است نه قوی (strong): مثلاً <code>{A:[], B:[A]}</code> دو مؤلفه می‌دهد در حالی که ضعیف یکی است، و <code>{A:[B], B:[]}</code> یکی می‌دهد در حالی که قوی دو تاست. برای ضعیف، یال‌های معکوس را هم اضافه کن و بعد بشمار؛ برای قوی، Kosaraju یا Tarjan لازم است.</p>',
      steps: [
        '<strong>BFS:</strong> <code>visited = new Set([start])</code>، <code>queue = [start]</code>، <code>head = 0</code>؛ تا وقتی صف خالی نیست گره را بردار، به جواب اضافه کن و همسایه‌های دیده‌نشده را علامت بزن و در صف بگذار.',
        '<strong>DFS (حلقه‌ای):</strong> <code>visited = new Set()</code>، <code>stack = [start]</code>؛ تا وقتی پشته خالی نیست گره را pop کن؛ اگر دیده نشده بود علامت بزن، به جواب اضافه کن و همسایه‌ها را push کن.',
        '<strong>DFS (بازگشتی):</strong> گره را علامت بزن، به جواب اضافه کن و برای هر همسایه‌ی دیده‌نشده بازگشتی صدا بزن.',
        '<strong>مؤلفه‌ها:</strong> <code>count = 0</code>؛ برای هر گره‌ی گراف اگر در <code>visited</code> نبود، یک پیمایش کامل (BFS یا DFS) از آن انجام بده و <code>count++</code> کن.',
        'در پایان <code>count</code> را برگردان.'
      ],
      pseudo: `function bfs(graph, start, visited):
    visited.add(start)
    queue = [start]; head = 0
    order = []
    while head < length(queue):
        node = queue[head]; head = head + 1
        order.append(node)
        for next in graph[node]:
            if next is not in visited:
                visited.add(next)
                queue.append(next)
    return order

function dfsIterative(graph, start):
    visited = empty set
    stack = [start]
    order = []
    while stack is not empty:
        node = stack.pop()
        if node in visited: continue
        visited.add(node)
        order.append(node)
        for next in graph[node]:
            if next is not in visited:
                stack.push(next)
    return order

function countComponents(graph):
    visited = empty set
    count = 0
    for node in graph:
        if node is not in visited:
            count = count + 1
            bfs(graph, node, visited)       // updates the shared visited set
    return count`,
      js: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  let head = 0;
  const order = [];

  while (head < queue.length) {
    const node = queue[head++];
    order.push(node);
    for (const next of graph[node] || []) {
      if (!visited.has(next)) {
        visited.add(next);           // mark when enqueued
        queue.push(next);
      }
    }
  }
  return order;
}

function dfsIterative(graph, start) {
  const visited = new Set();
  const stack = [start];
  const order = [];
  while (stack.length) {
    const node = stack.pop();
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);
    for (const next of graph[node] || []) {
      if (!visited.has(next)) stack.push(next);
    }
  }
  return order;
}

function dfsRecursive(graph, node, visited = new Set(), order = []) {
  visited.add(node);
  order.push(node);
  for (const next of graph[node] || []) {
    if (!visited.has(next)) dfsRecursive(graph, next, visited, order);
  }
  return order;
}

// فقط برای گراف بی‌جهت: مؤلفه‌ی جهت‌دار (ضعیف/قوی) تعریف جدا دارد.
function countComponents(graph) {
  // برچسب‌ها را یکدست کن: کلید شیء همیشه رشته است، همسایه ممکن است عدد باشد.
  // گره‌ای که فقط همسایه است و کلید ندارد هم باید شمرده شود.
  const adj = new Map();
  const ensure = (node) => {
    const key = String(node);
    if (!adj.has(key)) adj.set(key, []);
    return key;
  };
  for (const [node, neighbors] of Object.entries(graph)) {
    const key = ensure(node);
    for (const next of neighbors || []) adj.get(key).push(ensure(next));
  }

  const visited = new Set();
  let count = 0;
  for (const node of adj.keys()) {
    if (visited.has(node)) continue;
    count++;
    const queue = [node];
    visited.add(node);
    let head = 0;
    while (head < queue.length) {
      const curr = queue[head++];
      for (const next of adj.get(curr)) {
        if (!visited.has(next)) { visited.add(next); queue.push(next); }
      }
    }
  }
  return count;
}

const g = { A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D'], D: ['B', 'C', 'E'], E: ['D'] };
bfs(g, 'A');                        // ['A', 'B', 'C', 'D', 'E']
dfsRecursive(g, 'A');               // ['A', 'B', 'D', 'C', 'E']
countComponents(g);                 // 1
countComponents({ A: ['B'], B: ['A'], C: ['D'], D: ['C'] });  // 2
countComponents({ 0: [1], 1: [0] });   // 1  (برچسب عددی یکدست می‌شود)`,
      complexity: '<p>با لیست مجاورت، هر گره یک بار دیده می‌شود و هر یال (در گراف بی‌جهت دو بار) بررسی می‌شود: زمان <code>O(V + E)</code> و حافظه <code>O(V + E)</code> برای لیست مجاورت به‌علاوه‌ی <code>O(V)</code> برای <code>visited</code> و صف/پشته. اگر گراف با ماتریس مجاورت ذخیره شود، حافظه <code>O(V²)</code> و زمان پیمایش <code>O(V²)</code> است؛ برای گراف‌های تُنُک (sparse) لیست مجاورت بهتر است.</p>',
      trace: '<p>گراف <code>A-B, A-C, B-D, C-D, D-E</code>:</p><ul><li>BFS از A: صف <code>[A]</code> ← A را بردار، B و C را اضافه کن ← <code>[A,B,C]</code> → B ← D اضافه ← <code>[A,B,C,D]</code> → C (D دیده شده) → D ← E اضافه → E. خروجی <code>[A,B,C,D,E]</code>.</li><li>DFS بازگشتی از A (همسایه‌ها به ترتیب): A ← B ← D ← C (همسایه‌های A و D دیده شده‌اند) ← E ← <code>[A,B,D,C,E]</code>.</li></ul>',
      pitfalls: [
        'فراموش کردن <code>visited</code> ← حلقه‌ی بی‌پایان در گراف دارای چرخه یا شمارش تکراری در گراف بی‌جهت (چون هر یال دو طرف دارد).',
        'در BFS علامت‌گذاری موقع push (نه موقع pop) ← جلوگیری از اضافه شدن یک گره چند بار به صف.',
        'در گراف‌های ناهمبند فقط از یک گره شروع کردن ← مؤلفه‌ها یا گره‌های دیگر را از دست می‌دهی؛ حلقه‌ی بیرونی روی همه‌ی گره‌ها بگذار.',
        'بازگشت عمیق روی گراف بزرگ (مثلاً یک خط هزارتایی) ← ممکن است پشته سرریز کند؛ نسخه‌ی حلقه‌ای با پشته‌ی صریح را بلد باش.',
        'فراموش کردن یال‌های دوطرفه در گراف بی‌جهت: <code>graph[u].push(v)</code> و <code>graph[v].push(u)</code>.',
        'انتخاب BFS یا DFS بدون توجه به مسئله: «کوتاه‌ترین مسیر بدون وزن» همیشه BFS، «پیمایش کامل و مسیرها» DFS راحت‌تر است. و شمارش مؤلفه را روی گراف جهت‌دار با همین کد انجام نده؛ اول مشخص کن مؤلفه‌ی ضعیف می‌خواهی یا قوی. برچسب عددی هم دام است: کلیدهای شیء در جاوااسکریپت رشته‌اند ولی همسایه‌ها ممکن است عدد باشند و <code>{0:[1], 1:[0]}</code> بدون یکدست‌سازی دو مؤلفه شمرده می‌شود؛ کد این صفحه برچسب‌ها را با <code>String(...)</code> یکدست می‌کند و گره‌هایی را که فقط همسایه‌اند و کلید ندارند هم حساب می‌کند.'
      ],
      variants: [
        '<strong>Number of Provinces / Connected Components:</strong> دقیقاً همین <code>countComponents</code> روی ماتریس مجاورت یا لیست مجاورت؛ با Union-Find هم حل می‌شود.',
        '<strong>Bipartite Graph:</strong> دو رنگ‌آمیزی با BFS؛ اگر یالی بین دو گره هم‌رنگ بود، گراف دوپاره نیست.',
        '<strong>Detect Cycle:</strong> در گراف جهت‌دار با DFS سه‌رنگ یا Kahn؛ در گراف بی‌جهت با DFS + والد یا Union-Find.',
        '<strong>Shortest Path in Unweighted Graph:</strong> BFS با ذخیره‌ی <code>dist[next] = dist[node] + 1</code>.',
        '<strong>Word Ladder / Open the Lock:</strong> گراف ضمنی که هر کلمه/حالت یک گره است و همسایه‌ها با یک تغییر حرف ساخته می‌شوند؛ BFS کوتاه‌ترین مسیر.',
        '<strong>Clone Graph / Number of Islands:</strong> الگوریتم‌های بعدی همین دسته.'
      ]
    },
    {
      slug: 'number-of-islands',
      title: 'Number of Islands — تعداد جزیره‌ها',
      en: 'Number of Islands',
      lvl: 'mid',
      tags: ['graph', 'grid', 'dfs', 'bfs'],
      time: 'O(R × C)',
      space: 'O(R × C)',
      short: 'در شبکه‌ای از خشکی (1) و آب (0)، تعداد جزیره‌ها (جزیره‌های متصل چهارجهته) را بشمار.',
      problem: '<p>شبکه‌ی دوبعدی <code>grid</code> از کاراکترهای <code>"1"</code> (خشکی) و <code>"0"</code> (آب) داری. جزیره مجموعه‌ای از خشکی‌هاست که از چهار طرف (بالا، پایین، چپ، راست) به هم متصل‌اند. تعداد جزیره‌ها را برگردان.</p><p>مثال: <code>[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]</code> ← <code>3</code> (همان شبکه‌ی trace و کد).</p>',
      idea: '<p>شبکه را مثل یک گراف ببین که هر خانه‌ی خشکی یک گره است و به همسایه‌های خشکی‌اش یال دارد. کافی است همه‌ی خانه‌ها را اسکن کنی؛ هر بار که به <code>"1"</code> رسیدی، یک جزیره‌ی جدید پیدا کرده‌ای، پس شمارنده را زیاد کن و با <strong>DFS یا BFS</strong> تمام خشکی‌های متصل به آن را «غرق» کن (به <code>"0"</code> تغییر بده یا در <code>visited</code> علامت بزن) تا دیگر در اسکن دوباره شمرده نشوند. هر خانه حداکثر یک بار وارد پیمایش می‌شود، پس زمان <code>O(R × C)</code> است. تغییر دادن شبکه‌ی ورودی ساده‌ترین راه است ولی اگر قرار است شبکه‌ی اصلی دست‌نخورده بماند، یک <code>Set</code> از کلیدهای <code>"r,c"</code> یا آرایه‌ی <code>visited</code> جداگانه بساز و در مصاحبه این را بگو.</p>',
      steps: [
        'اگر شبکه خالی بود صفر برگردان؛ تعداد سطرها <code>rows</code> و ستون‌ها <code>cols</code> را بگیر.',
        '<code>count = 0</code> و تابع <code>flood(r, c)</code> بنویس.',
        '<code>flood(r, c)</code>: اگر خارج از شبکه بود یا <code>grid[r][c] !== "1"</code> بود برگرد؛ وگرنه <code>grid[r][c] = "0"</code> بگذار و چهار جهت را بازگشتی صدا بزن (یا با پشته/صف).',
        'همه‌ی خانه‌ها را اسکن کن؛ اگر <code>grid[r][c] === "1"</code> بود <code>count++</code> و <code>flood(r, c)</code> را صدا بزن.',
        'در پایان <code>count</code> را برگردان.'
      ],
      pseudo: `function numIslands(grid):
    if grid is empty: return 0
    rows = length(grid); cols = length(grid[0])
    count = 0
    for r from 0 to rows - 1:
        for c from 0 to cols - 1:
            if grid[r][c] == "1":
                count = count + 1
                flood(grid, r, c, rows, cols)
    return count

function flood(grid, r, c, rows, cols):
    if r < 0 or r >= rows or c < 0 or c >= cols: return
    if grid[r][c] != "1": return
    grid[r][c] = "0"                 // sink the land (mark visited)
    flood(grid, r + 1, c, rows, cols)
    flood(grid, r - 1, c, rows, cols)
    flood(grid, r, c + 1, rows, cols)
    flood(grid, r, c - 1, rows, cols)`,
      js: `function numIslands(grid) {
  if (!grid.length || !grid[0].length) return 0;
  const rows = grid.length;
  const cols = grid[0].length;

  function flood(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (grid[r][c] !== '1') return;
    grid[r][c] = '0';                    // mark visited by sinking
    flood(r + 1, c);
    flood(r - 1, c);
    flood(r, c + 1);
    flood(r, c - 1);
  }

  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        flood(r, c);
      }
    }
  }
  return count;
}

const grid = [
  ['1', '1', '0', '0', '0'],
  ['1', '1', '0', '0', '0'],
  ['0', '0', '1', '0', '0'],
  ['0', '0', '0', '1', '1'],
];
numIslands(grid);        // 3
numIslands([['0']]);     // 0
numIslands([['1']]);     // 1`,
      complexity: '<p>هر خانه حداکثر یک بار به عنوان خشکی وارد <code>flood</code> می‌شود و اسکن هم <code>O(R × C)</code> است: زمان <code>O(R × C)</code>، حافظه‌ی کمکی <code>O(R × C)</code> برای پشته‌ی بازگشت در بدترین حالت (شبکه‌ی پر از خشکی). نسخه‌ی BFS با صف <code>O(R × C)</code> حافظه هم دارد ولی خطر سرریز پشته‌ی بازگشت را ندارد. اگر <code>visited</code> جداگانه بسازی، حافظه <code>O(R × C)</code> اضافه است.</p>',
      trace: '<p>شبکه‌ی نمونه:</p><ul><li>خانه‌ی <code>(0,0)="1"</code> ← <code>count=1</code>؛ <code>flood</code> خشکی‌های <code>(0,0),(0,1),(1,0),(1,1)</code> را صفر می‌کند.</li><li>اسکن ادامه می‌یابد تا <code>(2,2)="1"</code> ← <code>count=2</code>؛ تنها خودش صفر می‌شود.</li><li><code>(3,3)</code> و <code>(3,4)</code> خشکی متصل‌اند ← یک <code>flood</code> ← <code>count=3</code>. خروجی 3.</li></ul>',
      pitfalls: [
        'فراموش کردن علامت‌گذاری خشکی بازدیدشده ← هر همسایه دوباره شمرده می‌شود و بازگشت بی‌پایان می‌شود.',
        'بررسی نکردن مرزها قبل از دسترسی به <code>grid[r][c]</code> ← خطای <code>undefined</code>.',
        'جهت‌ها: سؤال‌های مختلف ۴جهته یا ۸جهته می‌خواهند؛ جهت‌های قطری را فقط اگر گفته شده اضافه کن (برای ۸جهته <code>dr = [-1,0,1]</code> و <code>dc = [-1,0,1]</code> به‌جز <code>(0,0)</code>).',
        'تغییر دادن شبکه‌ی ورودی: اگر مصاحبه‌گر بگوید «شبکه را خراب نکن»، باید <code>visited</code> جدا بگیرد یا کپی بسازی.',
        'شبکه‌ی خیلی بزرگ و DFS بازگشتی ← سرریز پشته؛ نسخه‌ی BFS با صف را بلد باش.',
        'شبکه‌ی تک‌بعدی یا خالی: <code>grid[0]</code> را بدون بررسی طول چک نکن.'
      ],
      variants: [
        '<strong>Max Area of Island:</strong> در <code>flood</code> تعداد خانه‌ها را برگردان و بیشینه‌ی مساحت‌ها را بگیر.',
        '<strong>Flood Fill:</strong> از یک خانه شروع کن و همه‌ی خانه‌های هم‌رنگ متصل را به رنگ جدید تغییر بده (مراقب رنگ یکسان باش).',
        '<strong>Surrounded Regions:</strong> از خشکی‌های مرزی شروع کن و هر چیزی که به مرز راه دارد را علامت بزن؛ بقیه را آب کن.',
        '<strong>Number of Closed Islands:</strong> اول خشکی‌های مرزی را غرق کن، بعد مثل همین مسئله بشمار.',
        '<strong>Word Search:</strong> همان شبکه با بازگشت به عقب (mark/unmark) به جای غرق کردن دائمی.',
        '<strong>Number of Provinces / Connected Components:</strong> نسخه‌ی غیرشبکه‌ای همین مسئله با Union-Find.'
      ]
    },
    {
      slug: 'clone-graph',
      title: 'Clone Graph — کپی عمیق گراف',
      en: 'Clone Graph',
      lvl: 'mid',
      tags: ['graph', 'dfs', 'hash map'],
      time: 'O(V + E)',
      space: 'O(V)',
      short: 'یک گراف متصل و بی‌جهت را طوری کپی کن که ساختار و یال‌ها دقیقاً یکی باشند و کپی ارجاع مستقلی داشته باشد.',
      problem: '<p>گرافی با گره‌هایی که هر گره مقدار <code>val</code> و فهرست <code>neighbors</code> دارد داده شده. یک <strong>کپی عمیق</strong> از گراف برگردان: گره‌های جدید با همان مقادیر و همان یال‌ها، بدون اینکه گره‌ای با گراف اصلی مشترک باشد.</p>',
      idea: '<p>مثل کپی کردن یک ساختار درختی عمل می‌کنیم، ولی گراف چرخه دارد؛ پس بدون «حافظه‌ی دیده‌ها» بی‌پایان جلو می‌رویم. یک <code>Map</code> از «گره‌ی اصلی ← کپی گره» نگه دار. تابع بازگشتی <code>clone(node)</code>: اگر <code>node</code> null بود null برگردان؛ اگر در <code>Map</code> بود همان کپی را برگردان (این خط چرخه‌ها را می‌شکند)؛ وگرنه کپی جدید با همان <code>val</code> بساز و <strong>قبل از بازگشت روی همسایه‌ها</strong> در <code>Map</code> ثبتش کن؛ بعد برای هر همسایه، کپی‌اش را با <code>clone</code> بگیر و به <code>copy.neighbors</code> اضافه کن. ثبت قبل از پیمایش همسایه‌ها مهم است تا در چرخه‌ها دوباره سراغ همان گره نیایی. نسخه‌ی BFS با صف هم همان <code>Map</code> را استفاده می‌کند و برای گراف‌های خیلی عمیق امن‌تر است.</p>',
      steps: [
        '<code>visited = new Map()</code> بساز (گره اصلی ← گره کپی).',
        'تابع <code>clone(node)</code>: اگر <code>node == null</code> ← <code>null</code>؛ اگر <code>visited.has(node)</code> ← <code>visited.get(node)</code>.',
        '<code>copy = { val: node.val, neighbors: [] }</code> بساز و <code>visited.set(node, copy)</code> کن.',
        'برای هر <code>next</code> در <code>node.neighbors</code>: <code>copy.neighbors.push(clone(next))</code>.',
        'در پایان <code>clone(root)</code> را برگردان.'
      ],
      pseudo: `function cloneGraph(node, visited):
    if node == null: return null
    if node in visited: return visited[node]
    copy = new Node(node.val)
    visited[node] = copy              // register BEFORE recursing
    for next in node.neighbors:
        copy.neighbors.append(cloneGraph(next, visited))
    return copy`,
      js: `function GraphNode(val, neighbors = []) {
  return { val, neighbors };
}

function cloneGraph(node) {
  const visited = new Map();
  function clone(curr) {
    if (!curr) return null;
    if (visited.has(curr)) return visited.get(curr);
    const copy = GraphNode(curr.val);
    visited.set(curr, copy);            // register before walking neighbors
    for (const next of curr.neighbors) {
      copy.neighbors.push(clone(next));
    }
    return copy;
  }
  return clone(node);
}

// graph: 1-2, 1-4, 2-3, 3-4
const n1 = GraphNode(1), n2 = GraphNode(2), n3 = GraphNode(3), n4 = GraphNode(4);
n1.neighbors = [n2, n4];
n2.neighbors = [n1, n3];
n3.neighbors = [n2, n4];
n4.neighbors = [n1, n3];

const copy = cloneGraph(n1);
copy === n1;                          // false (different references)
copy.val;                             // 1
copy.neighbors.length;                // 2
copy.neighbors[0].val;                // 2
copy.neighbors[0].neighbors[0] === copy;  // true (cycle preserved)
cloneGraph(null);                     // null

// نسخه‌ی BFS (بدون بازگشت)
function cloneGraphBFS(start) {
  if (!start) return null;
  const map = new Map();
  const rootCopy = GraphNode(start.val);
  map.set(start, rootCopy);
  const queue = [start];
  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    for (const next of curr.neighbors) {
      if (!map.has(next)) {
        map.set(next, GraphNode(next.val));
        queue.push(next);
      }
      map.get(curr).neighbors.push(map.get(next));
    }
  }
  return rootCopy;
}`,
      complexity: '<p>هر گره یک بار کپی می‌شود و هر یال (در گراف بی‌جهت دو بار) بررسی می‌شود: زمان <code>O(V + E)</code> و حافظه <code>O(V)</code> برای <code>Map</code> و صف/پشته (به علاوه‌ی خود گراف کپی <code>O(V + E)</code>). نسخه‌ی بازگشتی برای گراف خیلی عمیق ممکن است پشته را سرریز کند؛ نسخه‌ی BFS امن‌تر است.</p>',
      trace: '<p>گراف <code>1↔2</code>، <code>1↔4</code>، <code>2↔3</code>، <code>3↔4</code>:</p><ul><li><code>clone(1)</code>: کپی 1 ساخته و در Map ثبت می‌شود؛ همسایه‌های 1 یعنی 2 و 4 صدا زده می‌شوند.</li><li><code>clone(2)</code>: کپی 2؛ همسایه‌های 2 یعنی 1 (در Map هست ← همان کپی 1) و 3 (کپی 3).</li><li><code>clone(3)</code>: همسایه‌ها 2 (در Map) و 4 (کپی 4).</li><li><code>clone(4)</code>: همسایه‌های 1 و 3 هر دو در Map هستند (کپی‌ها ثبت شده‌اند) ← چرخه بسته می‌شود بدون بازگشت بی‌پایان.</li></ul>',
      pitfalls: [
        'ثبت کردن کپی در <code>Map</code> بعد از بازگشت روی همسایه‌ها ← در گراف دارای چرخه بی‌پایان می‌شود یا کپی‌های تکراری می‌سازد.',
        'استفاده از <code>Map</code> با کلید ارزش (<code>node.val</code>) به جای خود شیء گره؛ اگر مقادیر تکراری باشد خطا می‌دهد؛ در جاوااسکریپت <code>Map</code> با کلید شیء درست است.',
        'کپی گرفتن سطحی (<code>{...node}</code>) ← <code>neighbors</code> هنوز به گراف اصلی اشاره می‌کند؛ آرایه‌ی همسایه‌ها را جدید بساز.',
        'گراف خالی (<code>null</code>) ← خروجی <code>null</code>.',
        'فراموش کردن کپی کردن همه‌ی یال‌ها؛ برای هر همسایه باید هم یال رفت و هم یال برگشت (به‌طور طبیعی با پیمایش همه‌ی همسایه‌ها انجام می‌شود).'
      ],
      variants: [
        '<strong>Copy List with Random Pointer:</strong> با <code>Map</code> گره←کپی یا با درج گره‌های کپی بین گره‌های اصلی؛ <code>O(n)</code>.',
        '<strong>Deep Clone Object (فرانت‌اند):</strong> همان ایده با <code>WeakMap</code> برای اشیای چرخه‌ای و <code>Date/Map/Set</code>؛ ببین بانک مصاحبه‌ی فرانت‌اند.',
        '<strong>Serialize and Deserialize Graph:</strong> با BFS/DFS و شناسه‌ها؛ گراف را به رشته و برگشت تبدیل کن.',
        '<strong>Clone N-ary Tree:</strong> نسخه‌ی درختی بدون <code>Map</code> (چون چرخه ندارد) ولی با همان بازگشت.',
        '<strong>سؤال بعدی:</strong> «اگر گراف ناهمبند بود چه؟» ← این مسئله معمولاً یک گره‌ی شروع می‌دهد و گراف متصل است؛ برای همه‌ی مؤلفه‌ها باید تابع را برای هر گره‌ی دیده‌نشده هم صدا بزنی.'
      ]
    },
    {
      slug: 'course-schedule',
      title: 'Course Schedule — ترتیب دروس و مرتب‌سازی توپولوژیک',
      en: 'Course Schedule (Topological Sort / Cycle Detection)',
      lvl: 'mid',
      tags: ['graph', 'topological sort', 'kahn', 'cycle detection'],
      time: 'O(V + E)',
      space: 'O(V + E)',
      short: 'با پیش‌نیازهای دروس، تشخیص بده آیا می‌شود همه‌ی دروس را خواند یا نه (یعنی گراف جهت‌دار چرخه ندارد).',
      problem: '<p><code>numCourses</code> درس (شماره‌ی 0 تا <code>numCourses - 1</code>) و فهرست پیش‌نیازها داری؛ هر جفت <code>[a, b]</code> یعنی برای درس <code>a</code> باید اول درس <code>b</code> را بخوانی. آیا می‌توان همه‌ی دروس را خواند؟</p><p>مثال: <code>numCourses = 2</code>، <code>prerequisites = [[1, 0]]</code> ← <code>true</code> (اول 0 بعد 1). ولی <code>[[1, 0], [0, 1]]</code> ← <code>false</code> (چرخه).</p>',
      idea: '<p>این یک مسئله‌ی <strong>مرتب‌سازی توپولوژیک</strong> روی گراف جهت‌دار است: یال از پیش‌نیاز به درس بعدی (<code>b → a</code>). اگر گراف چرخه داشته باشد، هیچ ترتیبی برای خواندن همه‌ی دروس نیست. الگوریتم <strong>Kahn</strong> ساده‌ترین راه است: <code>indegree</code> هر گره را بشمار (تعداد پیش‌نیازها). همه‌ی گره‌های با <code>indegree = 0</code> (بدون پیش‌نیاز) را در صف بگذار. هر بار یکی را از صف بردار، آن را «خوانده‌شده» حساب کن و <code>indegree</code> همسایه‌هایش را یکی کم کن؛ هر همسایه‌ای که <code>indegree</code>اش صفر شد در صف بگذار. اگر در پایان تعداد گره‌های پردازش‌شده برابر <code>numCourses</code> بود، همه را می‌توان خواند؛ وگرنه گره‌های باقی‌مانده در چرخه‌اند و جواب <code>false</code>. راه دوم DFS سه‌رنگ است: 0 = دیده‌نشده، 1 = در حال بررسی (روی مسیر فعلی)، 2 = تمام‌شده؛ اگر در DFS به گره‌ای با رنگ 1 رسیدی، چرخه پیدا شده.</p>',
      steps: [
        '<code>graph = Array.from({ length: numCourses }, () => [])</code> و <code>indegree = new Array(numCourses).fill(0)</code> بساز.',
        'برای هر <code>[course, pre]</code>: <code>graph[pre].push(course)</code> و <code>indegree[course]++</code>.',
        'همه‌ی گره‌هایی که <code>indegree === 0</code> هستند را در صف بگذار؛ <code>taken = 0</code>.',
        'تا وقتی صف خالی نیست: گره را بردار، <code>taken++</code>؛ برای هر <code>next</code> در <code>graph[node]</code>: <code>indegree[next]--</code>؛ اگر صفر شد در صف بگذار.',
        'در پایان <code>taken === numCourses</code> را برگردان.'
      ],
      pseudo: `function canFinish(numCourses, prerequisites):
    graph = numCourses empty lists
    indegree = array of numCourses zeros
    for [course, pre] in prerequisites:
        graph[pre].append(course)
        indegree[course] = indegree[course] + 1
    queue = all nodes with indegree == 0
    taken = 0
    while queue is not empty:
        node = queue.removeFront()
        taken = taken + 1
        for next in graph[node]:
            indegree[next] = indegree[next] - 1
            if indegree[next] == 0:
                queue.addBack(next)
    return taken == numCourses`,
      js: `function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);

  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);            // pre -> course
    indegree[course]++;
  }

  const queue = [];
  for (let i = 0; i < numCourses; i++) {
    if (indegree[i] === 0) queue.push(i);
  }

  let head = 0;
  let taken = 0;
  while (head < queue.length) {
    const node = queue[head++];
    taken++;
    for (const next of graph[node]) {
      indegree[next]--;
      if (indegree[next] === 0) queue.push(next);
    }
  }
  return taken === numCourses;
}

canFinish(2, [[1, 0]]);              // true
canFinish(2, [[1, 0], [0, 1]]);      // false
canFinish(4, [[1, 0], [2, 0], [3, 1], [3, 2]]);  // true
canFinish(1, []);                    // true

// نسخه‌ی Course Schedule II: ترتیب دروس را برگردان
function findOrder(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    indegree[course]++;
  }
  const queue = [];
  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);
  const order = [];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    order.push(node);
    for (const next of graph[node]) {
      indegree[next]--;
      if (indegree[next] === 0) queue.push(next);
    }
  }
  return order.length === numCourses ? order : [];
}

findOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]]);  // [0, 1, 2, 3]`,
      complexity: '<p>ساختن گراف <code>O(V + E)</code>، هر گره و یال یک بار پردازش می‌شود: زمان <code>O(V + E)</code> (V تعداد دروس، E تعداد پیش‌نیازها) و حافظه <code>O(V + E)</code> برای گراف، <code>indegree</code> و صف. DFS سه‌رنگ هم همان <code>O(V + E)</code> زمان و حافظه دارد (با <code>O(V)</code> پشته‌ی بازگشت).</p>',
      trace: '<p><code>numCourses = 4</code>، پیش‌نیازها <code>[[1,0],[2,0],[3,1],[3,2]]</code>:</p><ul><li>یال‌ها: <code>0→1</code>، <code>0→2</code>، <code>1→3</code>، <code>2→3</code>؛ <code>indegree = [0, 1, 1, 2]</code>.</li><li>صف اولیه: <code>[0]</code>. بردار 0 ← <code>taken=1</code>؛ همسایه‌ها 1 و 2 صفر می‌شوند ← صف <code>[1,2]</code>.</li><li>بردار 1 ← <code>taken=2</code>؛ <code>indegree[3]=1</code>. بردار 2 ← <code>taken=3</code>؛ <code>indegree[3]=0</code> ← صف <code>[3]</code>.</li><li>بردار 3 ← <code>taken=4</code>. <code>4 === 4</code> ← <code>true</code>.</li></ul><p>در مثال چرخه‌ی <code>[[1,0],[0,1]]</code>: هیچ گرهی <code>indegree=0</code> ندارد، صف خالی است و <code>taken=0 ≠ 2</code> ← <code>false</code>.</p>',
      pitfalls: [
        'جهت یال را برعکس گرفتن (به جای پیش‌نیاز ← درس، درس ← پیش‌نیاز) ← <code>indegree</code>ها برعکس می‌شوند و ترتیب غلط درمی‌آید.',
        'فراموش کردن گره‌های بدون پیش‌نیاز در صف اولیه یا شمردن آن‌ها بدون پردازش همسایه‌ها.',
        'در DFS سه‌رنگ فراموش کردن تغییر رنگ به 2 بعد از پایان گره ← گره‌های درست را چرخه تشخیص می‌دهد؛ و علامت‌گذاری 1 فقط برای گره‌های روی مسیر فعلی است نه همه‌ی دیده‌شده‌ها.',
        'پیش‌نیاز تکراری در ورودی: در Kahn چون هم به گراف دو بار اضافه می‌شود و هم <code>indegree</code> دو بار زیاد می‌شود، درست کار می‌کند؛ ولی در DFS ممکن است هزینه‌ی اضافه داشته باشد.',
        'فراموش کردن حالت‌های <code>numCourses = 1</code> بدون پیش‌نیاز و ورودی خالی؛ کد بالا درست کار می‌کند.',
        'نکته‌ی بازگشتی: در Course Schedule II اگر چرخه باشد باید آرایه‌ی خالی برگردانی نه ترتیب ناقص.'
      ],
      variants: [
        '<strong>Course Schedule II:</strong> همان Kahn ولی ترتیب پردازش را در آرایه‌ی <code>order</code> جمع کن؛ اگر طولش کمتر از <code>numCourses</code> بود <code>[]</code>.',
        '<strong>Alien Dictionary:</strong> ترتیب حروف از واژه‌های مرتب‌شده؛ گراف جهت‌دار + topo sort؛ مراقب ورودی نامعتبر (پیشوند قبل از خودش) باش.',
        '<strong>Minimum Height Trees:</strong> حذف برگ‌ها لایه‌به‌لایه (BFS) تا ۱ یا ۲ گره بماند.',
        '<strong>Longest Path in a DAG / Parallel Courses:</strong> با topo sort و <code>dist[next] = max(dist[next], dist[node] + 1)</code>.',
        '<strong>Detect Cycle in Directed Graph:</strong> همان DFS سه‌رنگ یا Kahn؛ در گراف بی‌جهت از Union-Find یا DFS با والد استفاده کن.'
      ]
    },
    {
      slug: 'shortest-path',
      title: 'کوتاه‌ترین مسیر — BFS بدون وزن و Dijkstra با وزن',
      en: 'BFS Shortest Path & Dijkstra Algorithm',
      lvl: 'senior',
      tags: ['graph', 'bfs', 'dijkstra', 'priority queue'],
      aliases: ['دایجسترا', 'دیجسترا', 'دیکسترا'],
      time: 'O(V + E) / O((V + E) log V)',
      space: 'O(V + E)',
      short: 'فاصله‌ی کوتاه‌ترین مسیر از یک مبدأ را در گراف بدون وزن با BFS و در گراف با وزن مثبت با دایکسترا حساب کن.',
      problem: '<p>(۱) در گراف بدون وزن، کوتاه‌ترین فاصله (تعداد یال‌ها) از گره‌ی <code>source</code> تا بقیه‌ی گره‌ها را برگردان.</p><p>(۲) در گراف جهت‌دار با وزن‌های نامنفی، همان کار را با <strong>دایکسترا</strong> انجام بده. مثال: یال‌های <code>A→B (4)</code>، <code>A→C (2)</code>، <code>C→B (1)</code>، <code>B→D (5)</code>، <code>C→D (8)</code> ← فاصله‌ها از A: <code>A:0, C:2, B:3, D:8</code>.</p>',
      idea: '<p>در گراف <strong>بدون وزن</strong>، BFS به ترتیب سطح پیش می‌رود؛ پس اولین باری که گرهی را کشف می‌کنیم، کوتاه‌ترین فاصله‌اش را پیدا کرده‌ایم. کافی است کنار <code>dist</code> یک آرایه/نگاشت داشته باشیم و هنگام اضافه کردن همسایه، <code>dist[next] = dist[node] + 1</code> بگذاریم.</p><p>وقتی یال‌ها <strong>وزن</strong> دارند، BFS کافی نیست. <strong>دایکسترا</strong> مثل BFS حریصانه است ولی به جای صف معمولی از <strong>هیپ کمینه</strong> استفاده می‌کند تا همیشه گرهی را که کمترین فاصله‌ی موقت را دارد بردارد. وقتی گرهی از هیپ بیرون آمد، فاصله‌اش نهایی است (با فرض وزن‌های نامنفی). بعد برای هر همسایه «آرام‌سازی» انجام بده: اگر <code>dist[node] + weight &lt; dist[next]</code> بود، فاصله را به‌روز کن و جفت جدید را در هیپ بگذار. چون بدون decrease-key هستیم، ممکن است یک گره چند بار در هیپ باشد؛ ورودی‌های کهنه را با شرط <code>d &gt; dist[node]</code> رد کن. با گراف دارای وزن منفی، دایکسترا جواب غلط می‌دهد و باید از Bellman-Ford استفاده کنی.</p>',
      steps: [
        '<strong>BFS:</strong> <code>dist</code> را برای همه‌ی گره‌ها <code>Infinity</code> بگذار و <code>dist[source] = 0</code>؛ تا وقتی صف خالی نیست، همسایه‌هایی را که هنوز <code>Infinity</code>‌اند با <code>dist[node] + 1</code> به‌روز کن و در صف بگذار. دست‌نیافتنی‌ها در خروجی با <code>Infinity</code> می‌مانند.',
        '<strong>Dijkstra:</strong> <code>dist</code> را برای همه‌ی گره‌ها بی‌نهایت بگذار و <code>dist[source] = 0</code>؛ هیپ کمینه را با <code>(0, source)</code> پر کن.',
        'تا وقتی هیپ خالی نیست: <code>(d, node) = pop()</code>؛ اگر <code>d &gt; dist[node]</code> بود (ورودی کهنه) ادامه بده.',
        'برای هر یال <code>(next, weight)</code> از <code>node</code>: <code>newDist = d + weight</code>؛ اگر <code>newDist &lt; dist[next]</code> بود <code>dist[next] = newDist</code> و <code>(newDist, next)</code> را push کن.',
        'در پایان <code>dist</code> را برگردان (گره‌های دست‌نیافتنی بی‌نهایت می‌مانند).'
      ],
      pseudo: `function bfsShortestPath(graph, source):
    dist = map with source -> 0 (others missing / infinity)
    queue = [source]; head = 0
    while head < length(queue):
        node = queue[head]; head = head + 1
        for next in graph[node]:
            if next has no distance yet:
                dist[next] = dist[node] + 1
                queue.append(next)
    return dist

function dijkstra(graph, source):
    dist = map with every node -> infinity
    dist[source] = 0
    heap = min-heap of pairs (distance, node)
    heap.push((0, source))
    while heap is not empty:
        (d, node) = heap.pop()
        if d > dist[node]: continue        // stale entry
        for (next, weight) in graph[node]:
            newDist = d + weight
            if newDist < dist[next]:
                dist[next] = newDist
                heap.push((newDist, next))
    return dist`,
      js: `// 1) Unweighted graph: BFS
function bfsShortestPath(graph, source) {
  // همه‌ی گره‌ها از اول در خروجی‌اند؛ دست‌نیافتنی‌ها Infinity می‌مانند
  const dist = new Map();
  for (const node of Object.keys(graph)) dist.set(node, Infinity);
  dist.set(source, 0);
  const queue = [source];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    for (const next of graph[node] || []) {
      if (dist.get(next) === undefined || dist.get(next) === Infinity) {
        dist.set(next, dist.get(node) + 1);
        queue.push(next);
      }
    }
  }
  return dist;
}

// 2) Weighted graph (non-negative): Dijkstra with a binary min-heap
class MinHeap {
  constructor() { this.data = []; }
  size() { return this.data.length; }
  push(pair) {
    this.data.push(pair);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.data[p][0] <= this.data[i][0]) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }
  pop() {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length) {
      this.data[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = 2 * i + 2;
        let small = i;
        if (l < this.data.length && this.data[l][0] < this.data[small][0]) small = l;
        if (r < this.data.length && this.data[r][0] < this.data[small][0]) small = r;
        if (small === i) break;
        [this.data[i], this.data[small]] = [this.data[small], this.data[i]];
        i = small;
      }
    }
    return top;
  }
}

function dijkstra(graph, source) {
  const dist = new Map();
  for (const node of Object.keys(graph)) dist.set(node, Infinity);
  dist.set(source, 0);

  const heap = new MinHeap();
  heap.push([0, source]);

  while (heap.size() > 0) {
    const [d, node] = heap.pop();
    if (d > dist.get(node)) continue;        // stale entry
    for (const [next, weight] of graph[node] || []) {
      const newDist = d + weight;
      // گره sink ممکن است کلید نداشته باشد: dist.get(next) یعنی undefined
      if (newDist < (dist.get(next) ?? Infinity)) {
        dist.set(next, newDist);
        heap.push([newDist, next]);
      }
    }
  }
  return dist;
}

bfsShortestPath({ A: ['B', 'C'], B: ['A', 'D'], C: ['A', 'D'], D: ['B', 'C'] }, 'A');
// Map { 'A' => 0, 'B' => 1, 'C' => 1, 'D' => 2 }

const weighted = {
  A: [['B', 4], ['C', 2]],
  B: [['D', 5]],
  C: [['B', 1], ['D', 8]],
  D: [],
};
dijkstra(weighted, 'A');   // Map { A:0, B:3, C:2, D:8 }
dijkstra({ A: [['B', 5]] }, 'A');   // Map { A:0, B:5 }  (B کلید ندارد ولی گم نمی‌شود)
bfsShortestPath({ A: ['B'], B: [], C: [] }, 'A');
// Map { 'A' => 0, 'B' => 1, 'C' => Infinity }  (دست‌نیافتنی در خروجی هست)`,
      complexity: '<p><strong>BFS:</strong> زمان <code>O(V + E)</code> و حافظه <code>O(V + E)</code> (لیست مجاورت + صف + فاصله‌ها). <strong>Dijkstra با هیپ دودویی:</strong> هر یال یک بار (وقتی گره‌اش با فاصله‌ی نهایی از هیپ بیرون می‌آید) بررسی می‌شود و هر گره ممکن است با فاصله‌ای بهتر چند بار در هیپ قرار بگیرد؛ پس تعداد pushها <code>O(E)</code> و هر عملیات هیپ <code>O(log E)</code> است. زمان <code>O((V + E) log V)</code> و حافظه <code>O(V + E)</code>. با ماتریس مجاورت و پیاده‌سازی ساده‌ی بدون هیپ، دایکسترا <code>O(V²)</code> می‌شود که برای گراف‌های متراکم قابل قبول است.</p>',
      trace: '<p>Dijkstra روی گراف نمونه از A:</p><ul><li>هیپ <code>[(0,A)]</code>. بردار <code>(0,A)</code>: به B فاصله 4، به C فاصله 2 ← هیپ <code>[(2,C),(4,B)]</code>.</li><li>بردار <code>(2,C)</code>: به <code>B: 2+1=3 &lt; 4</code> به‌روز ← هیپ <code>[(3,B),(4,B)]</code>؛ به <code>D: 2+8=10</code> ← هیپ <code>[(3,B),(4,B),(10,D)]</code>.</li><li>بردار <code>(3,B)</code>: به <code>D: 3+5=8 &lt; 10</code> به‌روز ← هیپ <code>[(4,B),(8,D),(10,D)]</code>.</li><li>بردار <code>(4,B)</code>: <code>4 &gt; dist[B]=3</code> ← کهنه، رد. بردار <code>(8,D)</code> نهایی. بردار <code>(10,D)</code> کهنه رد.</li><li>فاصله‌ها: <code>A:0, C:2, B:3, D:8</code>.</li></ul>',
      pitfalls: [
        'استفاده از دایکسترا با یال منفی ← جواب غلط؛ در این حالت Bellman-Ford (<code>O(V·E)</code>) یا SPFA را نام ببر.',
        'فراموش کردن رد کردن ورودی‌های کهنه‌ی هیپ (<code>if (d &gt; dist[node]) continue</code>) ← کار اضافه، هرچند جواب نهایی درست می‌ماند؛ ولی بعضی نسخه‌ها بدون این شرط مسیر را دوبار باز می‌کنند.',
        'برای گراف بدون وزن استفاده از دایکسترا یا مرتب‌سازی ساده به جای BFS ← کندتر از لازم؛ BFS کافی است.',
        'گره sink که در لیست مجاورت کلید ندارد: اگر <code>dist</code> را فقط برای کلیدها مقداردهی کنی، مقایسه‌ی <code>newDist &lt; dist.get(next)</code> با <code>undefined</code> همیشه false می‌شود و آن گره بی‌صدا گم می‌شود؛ با <code>dist.get(next) ?? Infinity</code> مقایسه کن. در BFS هم همه‌ی گره‌ها را از اول با <code>Infinity</code> در خروجی بگذار تا دست‌نیافتنی‌ها دیده شوند، چون صورت مسئله فاصله‌ی «بقیه‌ی گره‌ها» را می‌خواهد.',
        'گراف جهت‌دار در برابر بی‌جهت: برای بی‌جهت هر یال را در هر دو جهت اضافه کن.',
        'عدم پشتیبانی از <code>decrease-key</code>: با متن ساده‌ی «push دوباره» کار می‌کند ولی اندازه‌ی هیپ می‌تواند تا <code>O(E)</code> برسد؛ در مصاحبه این را بگو.',
        'اگر خواستند خود مسیر را هم برگردانی: هنگام به‌روزرسانی <code>prev[next] = node</code> را ذخیره کن و از مقصد به عقب برگرد.'
      ],
      variants: [
        '<strong>Network Delay Time:</strong> دایکسترا از گره‌ی k و گرفتن بیشینه‌ی فاصله‌ها؛ اگر گرهی دست‌نیافتنی بود <code>-1</code>.',
        '<strong>Path With Minimum Effort / Shortest Path in Grid:</strong> گراف ضمنی روی خانه‌ها + دایکسترا یا BFS با جست‌وجوی دودویی روی جواب.',
        '<strong>Cheapest Flights Within K Stops:</strong> Bellman-Ford با K دور یا BFS لایه‌ای (دایکسترا با حالت اضافه‌ی تعداد پرواز).',
        '<strong>Word Ladder:</strong> BFS روی کلمه‌ها؛ کوتاه‌ترین تبدیل.',
        '<strong>0-1 BFS:</strong> یال‌های وزن 0 یا 1 با دِک (0 را جلو، 1 را عقب) در <code>O(V + E)</code>؛ مثال: Minimum Cost to Make at Least One Valid Path in a Grid.',
        '<strong>Floyd-Warshall:</strong> همه‌ی جفت‌ها در <code>O(V³)</code>؛ Bellman-Ford: تک‌مبدأ با وزن منفی در <code>O(V·E)</code>.'
      ]
    },
    {
      slug: 'union-find',
      title: 'Union-Find (DSU) — مجموعه‌های مجزا با مسیر فشرده و رتبه',
      en: 'Disjoint Set Union (Union-Find)',
      lvl: 'senior',
      tags: ['union find', 'dsu', 'graph', 'design'],
      time: 'O(α(n)) per op',
      space: 'O(n)',
      short: 'ساختار داده‌ای برای مدیریت مجموعه‌های مجزا: اتصال دو مجموعه و پرسیدن اینکه دو عضو در یک مجموعه‌اند یا نه؛ تقریباً در زمان ثابت.',
      problem: '<p>کلاس <code>DSU</code> (Disjoint Set Union) را پیاده کن:</p><ul><li><code>find(x)</code>: ریشه‌ی مجموعه‌ی عضو <code>x</code> را برگردان.</li><li><code>union(a, b)</code>: مجموعه‌های <code>a</code> و <code>b</code> را به هم وصل کن؛ اگر از قبل یکی بودند <code>false</code>، وگرنه <code>true</code>.</li><li><code>components()</code>: تعداد مجموعه‌های مجزا را برگردان.</li></ul><p>کاربردها: شمارش مؤلفه‌های متصل، تشخیص چرخه در گراف بی‌جهت، Kruskal، اتصال حساب‌ها، جزیره‌ها.</p>',
      idea: '<p>هر مجموعه را به صورت یک درخت نشان می‌دهیم: هر عضو <code>parent[x]</code> دارد و ریشه کسی است که <code>parent[x] = x</code>. <code>find</code> با دنبال کردن والدها تا رسیدن به ریشه جواب می‌دهد. برای <code>union</code> فقط کافی است ریشه‌ی یک مجموعه را والد ریشه‌ی دیگری کنیم. دو بهینه‌سازی حیاتی است: (۱) <strong>مسیر فشرده‌سازی (path compression)</strong>: در <code>find</code> هر گرهی که در مسیر است را مستقیم به ریشه وصل می‌کنیم؛ (۲) <strong>اتحاد بر اساس رتبه/اندازه</strong>: درخت کوچک‌تر را زیر درخت بزرگ‌تر می‌بریم تا ارتفاع درخت لاگاریتمی بماند. با این دو، هزینه‌ی هر عملیات به‌طور سرشکن (amortized) <code>O(α(n))</code> می‌شود که α تابع معکوس آکرمان است و برای هر n عملی عملاً کمتر از ۵ است؛ یعنی تقریباً <code>O(1)</code>. تعداد مؤلفه‌ها را با یک شمارنده نگه دار: اول <code>n</code>، هر اتحاد موفق یکی کم می‌کند.</p>',
      steps: [
        'در سازنده: <code>parent = Array.from({length: n}, (_, i) => i)</code>، <code>rank = new Array(n).fill(0)</code>، <code>count = n</code>.',
        '<code>find(x)</code>: اگر <code>parent[x] !== x</code> بود <code>parent[x] = find(parent[x])</code> (فشرده‌سازی مسیر)؛ در پایان <code>parent[x]</code> را برگردان.',
        '<code>union(a, b)</code>: <code>ra = find(a)</code>، <code>rb = find(b)</code>؛ اگر برابر بودند <code>false</code>.',
        'اگر <code>rank[ra] &lt; rank[rb]</code> بود جابه‌جا کن؛ <code>parent[rb] = ra</code>؛ اگر رتبه‌ها برابر بودند <code>rank[ra]++</code>؛ <code>count--</code>؛ <code>true</code> برگردان.',
        '<code>components()</code> همان <code>count</code> را برگردان.'
      ],
      pseudo: `class DSU:
    constructor(n):
        parent = [0, 1, 2, ..., n - 1]
        rank = array of n zeros
        count = n

    find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])       // path compression
        return parent[x]

    union(a, b):
        rootA = find(a)
        rootB = find(b)
        if rootA == rootB: return false
        if rank[rootA] < rank[rootB]:
            swap rootA, rootB
        parent[rootB] = rootA
        if rank[rootA] == rank[rootB]:
            rank[rootA] = rank[rootA] + 1
        count = count - 1
        return true

    components():
        return count`,
      js: `class DSU {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
    this.count = n;
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);   // path compression
    }
    return this.parent[x];
  }

  union(a, b) {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    if (this.rank[ra] === this.rank[rb]) this.rank[ra]++;
    this.count--;
    return true;
  }

  components() { return this.count; }
}

const dsu = new DSU(5);
dsu.union(0, 1);   // true
dsu.union(2, 3);   // true
dsu.union(1, 3);   // true
dsu.components();  // 2  ({0,1,2,3} and {4})
dsu.find(0) === dsu.find(3);   // true
dsu.union(0, 3);   // false (already connected)

// کاربرد: شمارش مؤلفه‌های متصل گراف
function countComponents(n, edges) {
  const dsu = new DSU(n);
  for (const [a, b] of edges) dsu.union(a, b);
  return dsu.components();
}
countComponents(5, [[0, 1], [1, 2], [3, 4]]);  // 2`,
      complexity: '<p>با path compression و union by rank، هر عملیات <code>find/union</code> به‌طور سرشکن <code>O(α(n))</code> است که عملاً ثابت در نظر گرفته می‌شود (و در بدترین حالت <code>O(log n)</code>). حافظه <code>O(n)</code> برای دو آرایه. بدون هر دو بهینه‌سازی، درخت‌ها می‌توانند زنجیره‌ای شوند و <code>find</code> در بدترین حالت <code>O(n)</code> شود؛ با فقط یکی از آن‌ها هزینه <code>O(log n)</code> می‌ماند.</p>',
      trace: '<p><code>n = 5</code>: <code>parent = [0,1,2,3,4]</code>، <code>rank = [0,0,0,0,0]</code>، <code>count=5</code>.</p><ul><li><code>union(0,1)</code>: ریشه‌ها 0 و 1؛ رتبه برابر ← <code>parent[1]=0</code>، <code>rank[0]=1</code>، <code>count=4</code>.</li><li><code>union(2,3)</code>: <code>parent[3]=2</code>، <code>rank[2]=1</code>، <code>count=3</code>.</li><li><code>union(1,3)</code>: <code>find(1)=0</code>، <code>find(3)=2</code>؛ رتبه‌ها 1 و 1 ← <code>parent[2]=0</code>، <code>rank[0]=2</code>، <code>count=2</code>.</li><li><code>find(3)</code>: مسیر <code>3→2→0</code>؛ فشرده‌سازی: <code>parent[3]=0</code>.</li></ul>',
      pitfalls: [
        'حذف هر دو بهینه‌سازی با هم ← درخت می‌تواند زنجیره‌ای و <code>find</code> در بدترین حالت <code>O(n)</code> شود. حذف فقط یکی فاجعه نیست: با union by rank تنها، ارتفاع درخت <code>O(log n)</code> می‌ماند و خطی نمی‌شود؛ با path compression تنها هم هزینه‌ی سرشکن <code>O(log n)</code> است. هر دو با هم <code>O(α(n))</code> می‌دهند.',
        'اتحاد بر اساس خود عضو نه ریشه (<code>parent[a] = b</code> بدون <code>find</code>) ← ساختار خراب می‌شود و ممکن است چرخه بسازد.',
        'کم کردن <code>count</code> وقتی دو گره از قبل در یک مجموعه‌اند ← شمارش مؤلفه‌ها غلط می‌شود؛ فقط در اتحاد موفق کم کن.',
        'بازگشت <code>find</code> روی <code>n</code> بزرگ: عمق بازگشت با union by rank حداکثر <code>O(log n)</code> است، ولی نسخه‌ی حلقه‌ای هم می‌توانی بنویسی (پیدا کردن ریشه، بعد فشرده کردن در مسیر برگشت).',
        'ایندکس‌ها: در مسائل واقعی گره‌ها ممکن است از ۱ شروع شوند یا رشته باشند؛ از <code>Map</code> یا نگاشت به <code>0..n-1</code> استفاده کن.',
        'برای تشخیص چرخه در گراف بی‌جهت: اگر <code>union(a, b)</code> مقدار <code>false</code> برگرداند، یال فعلی چرخه ساخته است.'
      ],
      variants: [
        '<strong>Redundant Connection:</strong> اولین یالی که دو سرش از قبل متصل‌اند همان یال اضافه‌ی چرخه است؛ <code>O(n α(n))</code>.',
        '<strong>Number of Provinces / Connected Components:</strong> اتحاد یال‌ها و <code>components()</code>.',
        '<strong>Accounts Merge:</strong> اتحاد ایمیل‌ها با یک شناسه‌ی مشترک و سپس گروه‌بندی؛ همراه با مرتب‌سازی.',
        '<strong>Kruskal MST:</strong> یال‌ها را بر اساس وزن مرتب کن و اگر اتحادشان موفق بود به درخت اضافه کن؛ <code>O(E log E)</code>.',
        '<strong>Earliest Time to Connect / Offline Queries:</strong> با مرتب‌سازی و DSU یا binary search روی زمان.',
        '<strong>Number of Islands II:</strong> افزودن تدریجی خشکی‌ها و شمردن جزیره‌ها با اتحاد همسایه‌ها.'
      ]
    }
  ]
});

(window.ALGO_CATS = window.ALGO_CATS || []).push({
  id: 'backtracking',
  icon: '🧩',
  title: 'بازگشت به عقب (Backtracking)',
  desc: 'الگوی «انتخاب کن، جلو برو، انتخاب را پس بگیر»: قالب عمومی + Subsets، Permutations، Combination Sum، پرانتزها، Word Search و N-Queens. اگر بتوانی درخت تصمیم را رسم کنی، کد تقریباً همیشه یک قالب ثابت دارد.',
  items: [
    {
      slug: 'backtracking-template',
      title: 'قالب عمومی Backtracking + Subsets — همه‌ی زیرمجموعه‌ها',
      en: 'Backtracking Template / Subsets',
      lvl: 'mid',
      tags: ['backtracking', 'recursion', 'subsets'],
      time: 'O(n · 2ⁿ)',
      space: 'O(n)',
      short: 'همه‌ی زیرمجموعه‌های یک آرایه‌ی بدون تکرار را برگردان و قالب عمومی بازگشت به عقب را یاد بگیر.',
      problem: '<p>آرایه‌ی <code>nums</code> از اعداد یکتا داری. همه‌ی زیرمجموعه‌های ممکن (مجموعه‌ی توانی) را برگردان؛ ترتیب مهم نیست.</p><p>مثال: <code>[1, 2, 3]</code> ← <code>[[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]</code> (۸ زیرمجموعه = 2³).</p>',
      idea: '<p>بازگشت به عقب یعنی کاوش یک <strong>درخت تصمیم</strong>: در هر گام یک انتخاب می‌کنی، جلو می‌روی، و بعد از برگشت انتخاب را «پس می‌گیری» تا انتخاب بعدی را امتحان کنی. قالب کلی سه خط دارد: <code>choose</code> (به مسیر اضافه کن)، <code>explore</code> (بازگشتی)، <code>un-choose</code> (از مسیر حذف کن). برای زیرمجموعه‌ها از یک اندیس شروع <code>start</code> استفاده می‌کنیم: هر زیرمجموعه با انتخاب اعضای صعودی اندیس ساخته می‌شود. در هر فراخوانی، مسیر فعلی خودش یک زیرمجموعه‌ی معتبر است؛ پس اول <code>path</code> را کپی و به جواب اضافه می‌کنیم، بعد در یک حلقه از <code>start</code> تا آخر هر عضو را انتخاب می‌کنیم، بازگشتی با <code>i + 1</code> می‌رویم و در پایان عضو را برمی‌داریم. نکته‌ی حیاتی: از <code>path</code> <strong>کپی</strong> بگیر، چون <code>path</code> بعداً تغییر می‌کند.</p>',
      steps: [
        '<code>result = []</code> و <code>path = []</code> بساز.',
        'تابع <code>backtrack(start)</code>: اول <code>result.push([...path])</code> (مسیر فعلی یک زیرمجموعه است).',
        'برای <code>i</code> از <code>start</code> تا <code>nums.length - 1</code>:',
        '<code>path.push(nums[i])</code> (انتخاب)، <code>backtrack(i + 1)</code> (کاوش با اعضای بعدی)، <code>path.pop()</code> (پس گرفتن انتخاب).',
        '<code>backtrack(0)</code> را صدا بزن و <code>result</code> را برگردان.'
      ],
      pseudo: `function subsets(nums):
    result = []
    path = []
    function backtrack(start):
        result.append(copy of path)         // current path is a valid subset
        for i from start to length(nums) - 1:
            path.append(nums[i])            // choose
            backtrack(i + 1)                // explore
            path.pop()                      // un-choose
    backtrack(0)
    return result`,
      js: `function subsets(nums) {
  const result = [];
  const path = [];

  function backtrack(start) {
    result.push([...path]);            // copy, not the reference
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);              // choose
      backtrack(i + 1);                // explore
      path.pop();                      // un-choose
    }
  }

  backtrack(0);
  return result;
}

subsets([1, 2, 3]);
// [[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]
subsets([]);      // [[]]
subsets([0]);     // [[], [0]]

// زیرمجموعه‌های با اندازه‌ی دقیق k (ترکیب‌ها)
function combine(n, k) {
  const result = [];
  const path = [];
  function backtrack(start) {
    if (path.length === k) { result.push([...path]); return; }
    for (let i = start; i <= n; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  }
  backtrack(1);
  return result;
}
combine(4, 2);    // [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]`,
      complexity: '<p>تعداد زیرمجموعه‌ها <code>2ⁿ</code> است و برای هر کدام یک کپی به طول حداکثر <code>n</code> می‌گیریم: زمان <code>O(n · 2ⁿ)</code>. حافظه‌ی کمکی <code>O(n)</code> برای عمق بازگشت و مسیر (به‌علاوه‌ی خروجی <code>O(n · 2ⁿ)</code>). تعداد گره‌های درخت تصمیم <code>2ⁿ</code> است و هر یال یک بار طی می‌شود.</p>',
      trace: '<p><code>[1,2,3]</code>:</p><ul><li><code>backtrack(0)</code>: <code>[]</code> ثبت می‌شود.</li><li>انتخاب 1 ← <code>backtrack(1)</code>: <code>[1]</code> ثبت؛ انتخاب 2 ← <code>[1,2]</code> ثبت؛ انتخاب 3 ← <code>[1,2,3]</code> ثبت؛ بعد از برگشت 3 و 2 pop می‌شوند (مسیر <code>[1]</code>)؛ انتخاب 3 ← <code>[1,3]</code> ثبت؛ pop ← <code>[]</code>.</li><li>انتخاب 2 ← <code>backtrack(2)</code>: <code>[2]</code> ثبت؛ انتخاب 3 ← <code>[2,3]</code> ثبت؛ popها ← <code>[]</code>.</li><li>انتخاب 3 ← <code>[3]</code> ثبت. خروجی ۸ مورد: <code>[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]</code>.</li></ul>',
      pitfalls: [
        '<code>result.push(path)</code> بدون کپی ← همه‌ی اعضای خروجی به یک آرایه‌ی خالی/آخر اشاره می‌کنند و جواب خراب می‌شود.',
        'فراموش کردن <code>path.pop()</code> بعد از بازگشتی ← مسیر بین شاخه‌ها آلوده می‌شود.',
        'انتخاب با <code>i</code> به جای <code>i + 1</code> در بازگشتی برای ترکیب‌ها/زیرمجموعه‌ها ← اعضای تکراری و ترتیب‌های اضافه تولید می‌شود. (برای جایگشت‌ها و جاهایی که می‌توان یک عضو را دوباره استفاده کرد، فرق دارد.)',
        'تکرار در ورودی: اگر آرایه تکراری داشت، اول مرتب کن و <code>if (i &gt; start &amp;&amp; nums[i] === nums[i-1]) continue</code> بگذار (Subsets II).',
        'هرس نکردن: اگر شرطی مثل مجموع یا طول داری، زودتر توقف/شکستن حلقه را فراموش نکن؛ مثلاً بعد از مرتب‌سازی اگر <code>nums[i] &gt; remaining</code> بود <code>break</code>.',
        'عمق بازگشت برای n بزرگ (مثلاً ۳۰) و تولید <code>2³⁰</code> زیرمجموعه ← هر الگوریتم نمایی برای ورودی بزرگ مناسب نیست؛ این را در مصاحبه بگو.'
      ],
      variants: [
        '<strong>Subsets II:</strong> با تکرارها؛ مرتب‌سازی + رد کردن هم‌مقدارها در همان سطح حلقه.',
        '<strong>Combination Sum:</strong> با هدف جمع؛ می‌توان یک عضو را چند بار برداشت؛ الگوریتم بعدی در همین دسته.',
        '<strong>Permutations:</strong> ترتیب مهم است؛ به جای <code>start</code> از آرایه‌ی <code>used</code> یا جابه‌جایی استفاده کن.',
        '<strong>Letter Combinations of a Phone Number:</strong> هر رقم فهرستی از حروف دارد؛ در هر سطح یکی از حروف را انتخاب کن.',
        '<strong>Palindrome Partitioning:</strong> هر برش که پالیندروم است انتخاب کن و بازگشتی ادامه بده.',
        '<strong>Restore IP Addresses:</strong> هر بخش ۱ تا ۳ رقم با اعتبار بازه‌ی 0-255 انتخاب کن.'
      ]
    },
    {
      slug: 'permutations',
      title: 'Permutations — همه‌ی جایگشت‌ها',
      en: 'Permutations',
      lvl: 'mid',
      tags: ['backtracking', 'permutations'],
      time: 'O(n · n!)',
      space: 'O(n)',
      short: 'همه‌ی ترتیب‌های ممکن اعضای یک آرایه‌ی یکتا را تولید کن.',
      problem: '<p>آرایه‌ی <code>nums</code> از اعداد یکتا داری. همه‌ی جایگشت‌های ممکن آن را برگردان.</p><p>مثال: <code>[1, 2, 3]</code> ← <code>[[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]</code> (۶ = 3! مورد).</p>',
      idea: '<p>در جایگشت برخلاف زیرمجموعه، <strong>ترتیب مهم است</strong> و هر عضو دقیقاً یک بار استفاده می‌شود. پس به جای <code>start</code>، یک آرایه‌ی <code>used</code> نگه می‌داریم: در هر سطح از بین اعضایی که هنوز استفاده نشده‌اند یکی را انتخاب می‌کنیم، علامت می‌زنیم، بازگشتی می‌رویم و بعد <code>used[i] = false</code> می‌کنیم. وقتی <code>path.length === nums.length</code> شد، یک جایگشت کامل داریم. راه دوم، جابه‌جایی درجا (swap) است: در اندیس <code>start</code> هر عضو از <code>start</code> تا آخر را منتقل کن و بعدی را حل کن؛ حافظه‌ی کمتری می‌خواهد ولی ترتیب خروجی متفاوت است.</p>',
      steps: [
        '<code>result = []</code>، <code>path = []</code>، <code>used = new Array(nums.length).fill(false)</code> بساز.',
        'اگر <code>path.length === nums.length</code> بود <code>result.push([...path])</code> و برگرد.',
        'برای <code>i</code> از 0 تا <code>nums.length - 1</code>: اگر <code>used[i]</code> بود ادامه بده.',
        '<code>used[i] = true</code>، <code>path.push(nums[i])</code>، بازگشتی، <code>path.pop()</code>، <code>used[i] = false</code>.',
        '<code>backtrack()</code> را صدا بزن و <code>result</code> را برگردان.'
      ],
      pseudo: `function permute(nums):
    result = []
    path = []
    used = array of length(nums) filled with false
    function backtrack():
        if length(path) == length(nums):
            result.append(copy of path)
            return
        for i from 0 to length(nums) - 1:
            if used[i]: continue
            used[i] = true
            path.append(nums[i])       // choose
            backtrack()                // explore
            path.pop()                 // un-choose
            used[i] = false
    backtrack()
    return result`,
      js: `function permute(nums) {
  const result = [];
  const path = [];
  const used = new Array(nums.length).fill(false);

  function backtrack() {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return result;
}

permute([1, 2, 3]);
// [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
permute([0, 1]);    // [[0,1],[1,0]]
permute([]);        // [[]]

// نسخه‌ی درجا با جابه‌جایی (بدون used)
function permuteSwap(nums) {
  const result = [];
  function backtrack(start) {
    if (start === nums.length) { result.push([...nums]); return; }
    for (let i = start; i < nums.length; i++) {
      [nums[start], nums[i]] = [nums[i], nums[start]];
      backtrack(start + 1);
      [nums[start], nums[i]] = [nums[i], nums[start]];
    }
  }
  backtrack(0);
  return result;
}

// Permutations II: با تکرارها (آرایه مرتب می‌شود)
function permuteUnique(nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const result = [];
  const path = [];
  const used = new Array(arr.length).fill(false);
  function backtrack() {
    if (path.length === arr.length) { result.push([...path]); return; }
    for (let i = 0; i < arr.length; i++) {
      if (used[i]) continue;
      if (i > 0 && arr[i] === arr[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(arr[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }
  backtrack();
  return result;
}
permuteUnique([1, 1, 2]);   // [[1,1,2],[1,2,1],[2,1,1]]`,
      complexity: '<p>تعداد جایگشت‌ها <code>n!</code> است و هر جایگشت با کپی <code>O(n)</code> ساخته می‌شود: زمان <code>O(n · n!)</code>. حافظه‌ی کمکی <code>O(n)</code> برای <code>path</code>، <code>used</code> و عمق بازگشت (به‌علاوه‌ی خروجی <code>O(n · n!)</code>). تعداد فراخوانی‌های بازگشتی هم مرتبه‌ی <code>e · n!</code> است (تقریباً ۳ برابر تعداد جواب‌ها).</p>',
      trace: '<p><code>[1,2,3]</code>:</p><ul><li>انتخاب 1 ← انتخاب 2 ← انتخاب 3 ← <code>[1,2,3]</code>؛ برگشت، انتخاب 3 ← انتخاب 2 ← <code>[1,3,2]</code>.</li><li>برگشت به سطح اول، انتخاب 2 ← <code>[2,1,3]</code>، <code>[2,3,1]</code>.</li><li>برگشت، انتخاب 3 ← <code>[3,1,2]</code>، <code>[3,2,1]</code>. جمعاً ۶ مورد.</li></ul>',
      pitfalls: [
        'فراموش کردن <code>used[i] = false</code> بعد از بازگشت ← در شاخه‌های بعدی عضو به اشتباه «استفاده‌شده» می‌ماند و جواب‌ها کم می‌شوند.',
        'برای جایگشت استفاده از <code>start</code> به جای <code>used</code> (یا برعکس، برای ترکیب‌ها از <code>used</code> بدون محدودیت ترتیب) ← جواب‌های تکراری یا ناقص.',
        'در Permutations II فراموش کردن شرط <code>!used[i - 1]</code> ← یا تکراری‌ها می‌مانند یا جایگشت‌های معتبر حذف می‌شوند. شرط کامل: <code>i &gt; 0 &amp;&amp; nums[i] === nums[i-1] &amp;&amp; !used[i-1]</code>.',
        'کپی نکردن مسیر در جواب ← همه‌ی آیتم‌ها به یک آرایه اشاره می‌کنند.',
        'نسخه‌ی swap: آرایه‌ی ورودی را در پایان به حالت اول برنگرداندن ← اگر تابع را روی همان آرایه دوباره صدا بزنی نتیجه فرق می‌کند (در کد بالا جابه‌جایی برگشتی انجام می‌شود).',
        'ورودی خالی: <code>[[]]</code> (یک جایگشت خالی) درست است؛ اگر <code>[]</code> برگرداندی قرارداد مسئله را چک کن.'
      ],
      variants: [
        '<strong>Permutations II:</strong> با عناصر تکراری؛ مرتب‌سازی + شرط <code>!used[i-1]</code>.',
        '<strong>Next Permutation:</strong> بدون تولید همه؛ الگوریتم درجای <code>O(n)</code>: پیدا کردن اولین افت از راست، جابه‌جایی با کوچک‌ترین بزرگ‌تر، معکوس کردن پسوند.',
        '<strong>Combinations:</strong> انتخاب <code>k</code> عضو بدون ترتیب؛ قالب <code>start</code> (ببین Subsets).',
        '<strong>String Permutations / Letter Case Permutation:</strong> همان الگو برای رشته‌ها یا حالت‌های حرف‌ها.',
        '<strong>Beautiful Arrangement / N-Queens:</strong> شمارش جایگشت‌های معتبر با شرط، با هرس زودهنگام.',
        '<strong>Unique Paths III / Hamiltonian Path:</strong> بازگشت روی شبکه/گراف با <code>visited</code> و پس گرفتن آن.'
      ]
    },
    {
      slug: 'combination-sum',
      title: 'Combination Sum — ترکیب‌هایی با مجموع هدف',
      en: 'Combination Sum',
      lvl: 'mid',
      tags: ['backtracking', 'combinations', 'pruning'],
      time: 'O(n^(T/M + 1))',
      space: 'O(T / M)',
      short: 'همه‌ی ترکیب‌های یکتا از اعداد (با امکان استفاده‌ی مکرر) که مجموعشان برابر هدف است را پیدا کن.',
      problem: '<p>آرایه‌ای از اعداد مثبت یکتا مثل <code>candidates</code> و عدد <code>target</code> داری. همه‌ی ترکیب‌های یکتا از اعضای آرایه را برگردان که مجموعشان <code>target</code> باشد. هر عدد می‌تواند بی‌نهایت بار استفاده شود. ترکیب‌ها نباید تکراری باشند (ترتیب اعضا مهم نیست).</p><p>مثال: <code>candidates = [2, 3, 6, 7]</code>، <code>target = 7</code> ← <code>[[2,2,3], [7]]</code>.</p>',
      idea: '<p>این هم همان قالب بازگشت به عقب است: <code>path</code> مجموع فعلی، و یک باقی‌مانده <code>remaining</code> نگه می‌داریم. چون ترتیب مهم نیست، با <code>start</code> جلو می‌رویم تا ترکیب‌های تکراری با ترتیب متفاوت نسازیم. نکته‌ی اول: چون می‌توان یک عدد را چند بار برداشت، در بازگشتی <code>i</code> را (نه <code>i + 1</code>) پاس می‌دهیم تا همان عدد دوباره قابل انتخاب باشد. نکته‌ی دوم: اگر آرایه را مرتب کنیم، هر بار که <code>candidates[i] &gt; remaining</code> شد می‌توانیم حلقه را <code>break</code> کنیم؛ بقیه‌ی اعضا هم بزرگ‌ترند و جواب نمی‌دهند. این «هرس» در مصاحبه امتیاز دارد. وقتی <code>remaining === 0</code> شد، مسیر یک ترکیب معتبر است.</p>',
      steps: [
        'آرایه‌ی <code>candidates</code> را صعودی مرتب کن؛ <code>result = []</code>، <code>path = []</code>.',
        'تابع <code>backtrack(start, remaining)</code>: اگر <code>remaining === 0</code> بود <code>result.push([...path])</code> و برگرد.',
        'برای <code>i</code> از <code>start</code> تا آخر: اگر <code>candidates[i] &gt; remaining</code> بود <code>break</code> (چون مرتب است).',
        '<code>path.push(candidates[i])</code>؛ <code>backtrack(i, remaining - candidates[i])</code> (توجه: همان <code>i</code> برای استفاده‌ی مجدد)؛ <code>path.pop()</code>.',
        '<code>backtrack(0, target)</code> را صدا بزن و <code>result</code> را برگردان.'
      ],
      pseudo: `function combinationSum(candidates, target):
    sort candidates ascending
    result = []
    path = []
    function backtrack(start, remaining):
        if remaining == 0:
            result.append(copy of path)
            return
        for i from start to length(candidates) - 1:
            if candidates[i] > remaining:
                break                        // sorted: no later value can fit
            path.append(candidates[i])       // choose
            backtrack(i, remaining - candidates[i])   // same i: reuse allowed
            path.pop()                       // un-choose
    backtrack(0, target)
    return result`,
      js: `function combinationSum(candidates, target) {
  const sorted = [...candidates].sort((a, b) => a - b);
  const result = [];
  const path = [];

  function backtrack(start, remaining) {
    if (remaining === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > remaining) break;       // pruning (array is sorted)
      path.push(sorted[i]);
      backtrack(i, remaining - sorted[i]);    // i, not i + 1: reuse allowed
      path.pop();
    }
  }

  backtrack(0, target);
  return result;
}

combinationSum([2, 3, 6, 7], 7);    // [[2,2,3], [7]]
combinationSum([2, 3, 5], 8);       // [[2,2,2,2], [2,3,3], [3,5]]
combinationSum([2], 1);             // []

// Combination Sum II: هر عدد یک بار، بدون ترکیب تکراری
function combinationSum2(candidates, target) {
  const arr = [...candidates].sort((a, b) => a - b);
  const result = [];
  const path = [];
  function backtrack(start, remaining) {
    if (remaining === 0) { result.push([...path]); return; }
    for (let i = start; i < arr.length; i++) {
      if (i > start && arr[i] === arr[i - 1]) continue;   // skip duplicates
      if (arr[i] > remaining) break;
      path.push(arr[i]);
      backtrack(i + 1, remaining - arr[i]);               // i + 1: use once
      path.pop();
    }
  }
  backtrack(0, target);
  return result;
}
combinationSum2([10, 1, 2, 7, 6, 1, 5], 8);
// [[1,1,6],[1,2,5],[1,7],[2,6]]  (one valid ordering)`,
      complexity: '<p>تعداد ترکیب‌ها وابسته به ورودی است؛ کران امن <code>O((T/M + 1) · n^(T/M + 1))</code> است که <code>n</code> تعداد کاندیدها، <code>T</code> مقدار هدف و <code>M</code> کوچک‌ترین عضو است: عمق درخت حداکثر <code>T/M</code> است و در هر گره حلقه‌ای تا <code>n</code> بار و کپی مسیر به طول حداکثر <code>T/M</code> داریم. ضریب <code>T/M</code> را حذف نکن: برای <code>n = 1</code> فرمول بدون آن <code>O(1)</code> می‌شود، در حالی که عمق و کپی‌ها واقعاً <code>Θ(T/M)</code>‌اند. عمق بازگشت <code>O(T/M)</code> و حافظه‌ی کمکی <code>O(T/M)</code> (به‌علاوه‌ی خروجی). مرتب‌سازی <code>O(n log n)</code>.</p>',
      trace: '<p><code>candidates = [2,3,6,7]</code> مرتب، <code>target = 7</code>:</p><ul><li><code>backtrack(start=0, rem=7)</code>: انتخاب 2 ← <code>rem=5</code>؛ انتخاب 2 ← <code>rem=3</code>؛ انتخاب 2 ← <code>rem=1</code> <code>2 &gt; 1</code> پس <code>break</code>) ← برگشت. حالا در <code>rem=3</code> انتخاب بعدی 3 ← <code>rem=0</code> ← <code>[2,2,3]</code> ثبت؛ برگشت و ادامه‌ی حلقه: <code>6 &gt; 3</code> پس <code>break</code>.</li><li>در <code>rem=5</code> انتخاب 3 ← <code>rem=2</code> (در سطح بعد <code>3 &gt; 2</code>، <code>break</code>) ← برگشت؛ <code>6 &gt; 5</code> پس <code>break</code>.</li><li>در <code>start=0</code> انتخاب 3 ← <code>rem=4</code>؛ از <code>start=1</code> فقط 3، 6، 7 بررسی می‌شوند (2 قبل از <code>start</code> است و دوباره انتخاب نمی‌شود تا ترکیب‌ها تکراری نشوند): انتخاب 3 ← <code>rem=1</code> (<code>break</code>)؛ <code>6 &gt; 4</code> پس <code>break</code>.</li><li>انتخاب 6 ← <code>rem=1</code> (<code>break</code>). انتخاب 7 ← <code>rem=0</code> ← <code>[7]</code> ثبت.</li><li>خروجی <code>[[2,2,3], [7]]</code>.</li></ul>',
      pitfalls: [
        'پاس دادن <code>i + 1</code> به جای <code>i</code> ← استفاده‌ی مکرر از یک عدد ممکن نمی‌شود (مثل <code>[2,2,3]</code>)؛ پاس دادن <code>0</code> ← ترکیب‌های تکراری با ترتیب‌های مختلف تولید می‌شود.',
        'استفاده از <code>break</code> بدون مرتب‌سازی آرایه ← ممکن است جواب‌های معتبر را از دست بدهی؛ فقط روی آرایه‌ی مرتب می‌توان <code>break</code> کرد.',
        'در Combination Sum II فراموش کردن شرط حذف تکراری‌ها (<code>i &gt; start &amp;&amp; arr[i] === arr[i-1]</code>)؛ یا استفاده از <code>i &gt; 0</code> به جای <code>i &gt; start</code> که جواب‌های معتبر را هم حذف می‌کند.',
        'کپی نکردن <code>path</code> هنگام ثبت جواب.',
        'اعداد صفر یا منفی: صورت مسئله‌ی کلاسیک فقط اعداد مثبت دارد؛ با صفر، حلقه‌ی بی‌پایان یا ترکیب‌های بی‌نهایت ممکن است (این را در مصاحبه بپرس).',
        'مقدار <code>remaining</code> منفی نمی‌شود چون قبل از انتخاب شرط <code>&gt; remaining</code> را چک می‌کنیم؛ در نسخه‌ی بدون break باید <code>remaining &lt; 0</code> را برگردانی.'
      ],
      variants: [
        '<strong>Combination Sum III:</strong> فقط اعداد 1 تا 9، دقیقاً k عدد و مجموع n؛ قالب <code>start</code> با شرط <code>path.length === k</code>.',
        '<strong>Combination Sum IV:</strong> ترتیب مهم است و فقط <em>تعداد</em> ترکیب‌ها خواسته می‌شود ← DP: <code>dp[i] = sum(dp[i - num])</code>؛ <code>O(target · n)</code>.',
        '<strong>Coin Change:</strong> کمترین تعداد سکه برای رسیدن به مقدار ← DP (نه بازگشت به عقب).',
        '<strong>Target Sum / Partition Equal Subset Sum:</strong> انتخاب مثبت/منفی یا تقسیم آرایه به دو بخش مساوی ← DP روی مجموع.',
        '<strong>Factor Combinations:</strong> عوامل یک عدد؛ همان الگو با شرط بخش‌پذیری.'
      ]
    },
    {
      slug: 'generate-parentheses',
      title: 'Generate Parentheses — تولید پرانتزهای معتبر',
      en: 'Generate Parentheses',
      lvl: 'mid',
      tags: ['backtracking', 'string', 'catalan'],
      time: 'O(Cₙ · n)',
      space: 'O(n)',
      short: 'همه‌ی رشته‌های پرانتزی معتبر با n جفت را تولید کن.',
      problem: '<p>عدد <code>n</code> داری. همه‌ی ترکیب‌های پرانتزی معتبر با <code>n</code> جفت پرانتز را برگردان.</p><p>مثال: <code>n = 2</code> ← <code>["(())", "()()"]</code>؛ <code>n = 3</code> ← پنج رشته: <code>"((()))"</code>، <code>"(()())"</code>، <code>"(())()"</code>، <code>"()(())"</code>، <code>"()()()"</code>.</p>',
      idea: '<p>به جای تولید همه‌ی رشته‌ها و بررسی اعتبارشان، درخت تصمیم را هرس می‌کنیم: در هر گام فقط انتخاب‌های «هنوز معتبر» را امتحان می‌کنیم. دو شمارنده <code>open</code> و <code>close</code> داریم (تعداد پرانتز باز و بسته‌ی استفاده‌شده). قواعد: (۱) تا وقتی <code>open &lt; n</code> می‌توانیم <code>(</code> اضافه کنیم؛ (۲) فقط وقتی <code>close &lt; open</code> می‌توانیم <code>)</code> اضافه کنیم (تا هیچ‌وقت تعداد بسته‌ها از بازها جلو نزند)؛ (۳) وقتی طول رشته به <code>2n</code> رسید، یک رشته‌ی معتبر کامل داریم. این «تولید فقط حالت‌های معتبر» باعث می‌شود تعداد برگ‌ها دقیقاً عدد کاتالان <code>Cₙ</code> باشد (۱، ۲، ۵، ۱۴، ۴۲، ...).</p>',
      steps: [
        '<code>result = []</code> بساز و <code>backtrack(open = 0, close = 0, path = "")</code> را صدا بزن.',
        'اگر <code>path.length === 2 * n</code> بود <code>result.push(path)</code> و برگرد.',
        'اگر <code>open &lt; n</code> بود <code>backtrack(open + 1, close, path + "(")</code> را صدا بزن.',
        'اگر <code>close &lt; open</code> بود <code>backtrack(open, close + 1, path + ")")</code> را صدا بزن.',
        'در پایان <code>result</code> را برگردان. (می‌توانی با آرایه‌ی <code>path</code> و push/pop هم پیاده کنی.)'
      ],
      pseudo: `function generateParenthesis(n):
    result = []
    function backtrack(open, close, path):
        if length(path) == 2 * n:
            result.append(path)
            return
        if open < n:
            backtrack(open + 1, close, path + "(")
        if close < open:
            backtrack(open, close + 1, path + ")")
    backtrack(0, 0, "")
    return result`,
      js: `function generateParenthesis(n) {
  const result = [];

  function backtrack(open, close, path) {
    if (path.length === 2 * n) {
      result.push(path);
      return;
    }
    if (open < n) backtrack(open + 1, close, path + '(');
    if (close < open) backtrack(open, close + 1, path + ')');
  }

  backtrack(0, 0, '');
  return result;
}

generateParenthesis(1);  // ['()']
generateParenthesis(2);  // ['(())', '()()']
generateParenthesis(3);
// ['((()))', '(()())', '(())()', '()(())', '()()()']
generateParenthesis(0);  // ['']`,
      complexity: '<p>تعداد جواب‌ها عدد کاتالان <code>Cₙ = (1/(n+1)) · C(2n, n)</code> است که به‌طور مجانبی <code>Θ(4ⁿ / n^(3/2))</code> رشد می‌کند. ساخت هر رشته <code>O(n)</code> است، پس زمان <code>O(Cₙ · n)</code> (در برخی تحلیل‌ها <code>O(4ⁿ / √n)</code>). حافظه‌ی کمکی <code>O(n)</code> برای عمق بازگشت و رشته‌ها (به‌علاوه‌ی خروجی).</p>',
      trace: '<p><code>n = 2</code>:</p><ul><li><code>backtrack(0,0,"")</code>: <code>open&lt;2</code> ← <code>"("</code> با <code>(1,0)</code>.</li><li><code>(1,0)</code>: <code>open&lt;2</code> ← <code>"(("</code> با <code>(2,0)</code>؛ <code>close&lt;open</code> ← <code>"()"</code> با <code>(1,1)</code>.</li><li><code>(2,0)</code>: فقط <code>close&lt;open</code> ← <code>"(()"</code> با <code>(2,1)</code> → <code>"(())"</code> کامل ← ثبت.</li><li><code>(1,1)</code>: فقط <code>open&lt;2</code> ← <code>"()("</code> با <code>(2,1)</code> → <code>"()()"</code> کامل ← ثبت.</li><li>خروجی <code>["(())", "()()"]</code>.</li></ul>',
      pitfalls: [
        'شرط <code>close &lt; open</code> را با <code>close &lt; n</code> اشتباه گرفتن ← رشته‌های نامعتبر مثل <code>")("</code> تولید می‌شود.',
        'شرط توقف را <code>open === n &amp;&amp; close === n</code> گذاشتن یا <code>path.length === 2n</code>؛ هر دو درست‌اند ولی طول ساده‌تر است.',
        'استفاده از <code>open &gt; n</code> به جای <code>open &lt; n</code> (برعکس) ← خروجی خالی یا نامعتبر.',
        'در نسخه‌ی «همه‌ی رشته‌ها را بساز و بعد فیلتر کن» تعداد <code>2^(2n)</code> رشته بررسی می‌شود که بسیار کندتر است؛ هرس بالا بهتر است.',
        'برای <code>n = 0</code> جواب <code>[""]</code> است نه <code>[]</code>؛ اگر صورت مسئله <code>n &gt;= 1</code> گفت فرقی نمی‌کند.',
        'در مصاحبه ممکن است بپرسند «چرا تعداد جواب‌ها عدد کاتالان است؟» جواب: تعداد مسیرهای معتبر از <code>(0,0)</code> به <code>(n,n)</code> بدون عبور از زیر خط <code>close = open</code>؛ فرمول کاتالان.'
      ],
      variants: [
        '<strong>Valid Parentheses:</strong> بررسی اعتبار یک رشته؛ با شمارنده یا پشته.',
        '<strong>Remove Invalid Parentheses / Longest Valid Parentheses:</strong> کمترین حذف یا بلندترین زیررشته‌ی معتبر؛ BFS/DFS یا DP.',
        '<strong>Generate All Valid Parentheses for Multiple Types:</strong> با شمارنده‌ی هر نوع و پشته/شرط‌های اضافه.',
        '<strong>Count Valid Parentheses (Catalan DP):</strong> <code>dp[i] = sum(dp[j] * dp[i-1-j])</code>؛ فقط تعداد، بدون تولید رشته‌ها.',
        '<strong>Letter Combinations of a Phone Number:</strong> همان قالب انتخاب‌های معتبر در هر سطح.'
      ]
    },
    {
      slug: 'word-search',
      title: 'Word Search — جست‌وجوی واژه در شبکه‌ی حروف',
      en: 'Word Search',
      lvl: 'mid',
      tags: ['backtracking', 'grid', 'dfs'],
      time: 'O(m · n · 4^L)',
      space: 'O(L)',
      short: 'در شبکه‌ای از حروف، بررسی کن آیا واژه‌ای با خانه‌های مجاور متصل (چهارجهته، بدون استفاده‌ی دوباره از خانه) وجود دارد یا نه.',
      problem: '<p>شبکه‌ی دوبعدی <code>board</code> از حروف و رشته‌ی <code>word</code> داری. اگر <code>word</code> را بتوان با پیمایش خانه‌های مجاور (افقی/عمودی) ساخت، به شرطی که هر خانه حداکثر یک بار استفاده شود، <code>true</code> برگردان.</p><p>مثال: شبکه‌ی <code>[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]</code>، <code>word = "ABCCED"</code> ← <code>true</code>؛ <code>"SEE"</code> ← <code>true</code>؛ <code>"ABCB"</code> ← <code>false</code>.</p>',
      idea: '<p>از هر خانه‌ای که حرف اول واژه را دارد می‌توان شروع کرد. تابع <code>search(r, c, k)</code> بررسی می‌کند آیا از خانه‌ی <code>(r, c)</code> می‌شود ادامه‌ی واژه از اندیس <code>k</code> را ساخت: اول اگر <code>k === word.length</code> بود <code>true</code>؛ اگر خانه خارج از شبکه بود یا حرفش با <code>word[k]</code> نمی‌خواند <code>false</code>. بعد خانه را در یک <code>Set</code> به اسم <code>visited</code> علامت می‌زنیم، چهار همسایه را با <code>k + 1</code> امتحان می‌کنیم، و مهم‌تر از همه <strong>بعد از جست‌وجو علامت را برمی‌داریم</strong>؛ چون این علامت موقت است و مسیرهای دیگر باید بتوانند از این خانه استفاده کنند. علامت‌گذاری با نوشتن <code>"#"</code> روی خود شبکه هم رایج است، ولی اگر <code>#</code> خودش حرفی از شبکه یا واژه باشد، خانه دوباره استفاده می‌شود و جواب غلط می‌گیری؛ <code>Set</code> این دام را ندارد و شبکه را هم دست‌نخورده می‌گذارد. این تفاوت اصلی با «Number of Islands» است: آنجا علامت‌گذاری دائمی است چون فقط می‌خواهیم مؤلفه را غرق کنیم؛ اینجا بازگشت به عقب لازم است.</p>',
      steps: [
        'اگر <code>word</code> خالی است <code>true</code> برگردان.',
        'برای هر خانه‌ی <code>(r, c)</code> شبکه: اگر <code>board[r][c] === word[0]</code> بود و <code>search(r, c, 0)</code> درست بود <code>true</code> برگردان.',
        '<code>search(r, c, k)</code>: اگر <code>k === word.length</code> بود <code>true</code>.',
        'اگر خارج از شبکه بود یا حرف فعلی با <code>word[k]</code> نمی‌خواند <code>false</code> برگردان.',
        'خانه را به <code>visited</code> اضافه کن؛ در چهار جهت <code>search(r+dr, c+dc, k+1)</code> را امتحان کن؛ بعد از برگشت، خانه را از <code>visited</code> حذف کن و نتیجه را برگردان.',
        'اگر هیچ جهتی جواب نداد <code>false</code> برگردان. اگر همه‌ی خانه‌های شروع تمام شدند <code>false</code> برگردان.'
      ],
      pseudo: `function exist(board, word):
    if length(word) == 0: return true      // even on an empty board
    rows = length(board); cols = length(board[0])
    visited = empty set
    function search(r, c, k):
        if k == length(word): return true
        if r < 0 or r >= rows or c < 0 or c >= cols: return false
        if board[r][c] != word[k]: return false
        if (r, c) in visited: return false
        add (r, c) to visited              // mark visited temporarily
        found = search(r + 1, c, k + 1) or
                search(r - 1, c, k + 1) or
                search(r, c + 1, k + 1) or
                search(r, c - 1, k + 1)
        remove (r, c) from visited         // restore (backtrack)
        return found
    for r from 0 to rows - 1:
        for c from 0 to cols - 1:
            if board[r][c] == word[0] and search(r, c, 0):
                return true
    return false`,
      js: `function exist(board, word) {
  if (word.length === 0) return true;        // حتی روی شبکه‌ی خالی
  if (!board.length || !board[0].length) return false;
  const rows = board.length;
  const cols = board[0].length;
  const visited = new Set();                 // کلید r * cols + c

  function search(r, c, k) {
    if (k === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (board[r][c] !== word[k]) return false;
    const key = r * cols + c;
    if (visited.has(key)) return false;

    visited.add(key);                        // mark visited (temporarily)
    const found =
      search(r + 1, c, k + 1) ||
      search(r - 1, c, k + 1) ||
      search(r, c + 1, k + 1) ||
      search(r, c - 1, k + 1);
    visited.delete(key);                     // restore: backtrack
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === word[0] && search(r, c, 0)) return true;
    }
  }
  return false;
}

const board = [
  ['A', 'B', 'C', 'E'],
  ['S', 'F', 'C', 'S'],
  ['A', 'D', 'E', 'E'],
];
exist(board, 'ABCCED');   // true
exist(board, 'SEE');      // true
exist(board, 'ABCB');     // false
exist([], '');            // true  (واژه‌ی خالی)
exist([['#', '#']], '###');  // false  (هر خانه فقط یک بار)`,
      complexity: '<p>در بدترین حالت از هر خانه شروع می‌کنیم و در هر گام حداکثر ۴ جهت را امتحان می‌کنیم: زمان <code>O(m · n · 4^L)</code> که L طول واژه است (عملاً کمتر چون شرط حرف و مرزها هرس می‌کند). حافظه‌ی کمکی <code>O(L)</code> برای عمق بازگشت. اگر شبکه‌ی بزرگ و واژه‌ی بلند باشد، این سقف نمایی است و در مصاحبه بهتر است بگویی انتظار بیشینه‌ی طول واژه محدود است یا از Trie برای چند واژه استفاده می‌شود.</p>',
      trace: '<p><code>word = "ABCCED"</code>:</p><ul><li>از <code>(0,0)="A"</code> شروع: <code>(0,1)="B"</code> ✓ ← <code>(0,2)="C"</code> ✓ ← <code>(1,2)="C"</code> ✓ ← <code>(2,2)="E"</code> ✓ ← <code>(2,1)="D"</code> ✓ ← طول ۶ شد ← <code>true</code>. خانه‌های طی‌شده موقتاً در <code>visited</code> علامت می‌خورند و بعد از هر برگشت علامتشان برداشته می‌شود.</li><li>برای <code>"ABCB"</code>: از <code>(0,0)</code> مسیر <code>A→B→C</code> فقط تا <code>(0,2)</code> می‌رود؛ همسایه‌های <code>(0,2)</code> یا <code>(1,2)="C"</code> است (حرف بعدی <code>B</code> نیست) یا <code>(0,1)="B"</code> که در <code>visited</code> است و نمی‌تواند دوباره استفاده شود. مسیر دوم <code>A→B→C</code> از راه <code>(1,2)</code> هم به بن‌بست می‌رسد: همسایه‌های <code>(1,2)</code> هیچ‌کدام <code>B</code> نیستند (<code>C</code>، <code>E</code>، <code>F</code>، <code>S</code>). از <code>(2,0)="A"</code> هم همسایه‌ی <code>B</code> وجود ندارد ← <code>false</code>.</li></ul>',
      pitfalls: [
        'فراموش کردن برگرداندن حرف بعد از <code>search</code> ← مسیرهای بعدی خانه‌های استفاده‌شده را از دست می‌دهند و جواب‌های درست <code>false</code> می‌شوند.',
        'افزودن <code>visited</code> جداگانه بدون پاک کردن بعد از بازگشت ← همان مشکل؛ یا برعکس، علامت دائمی مثل Number of Islands ← غلط.',
        'استفاده از خانه‌ی فعلی دوباره در همان مسیر: باید قبل از بازگشت به همسایه‌ها علامت بزنی (اگر بعد از فراخوانی‌ها علامت بزنی، برگشت به خود خانه ممکن می‌شود).',
        'بررسی نکردن مرزها یا خواندن <code>board[0].length</code> وقتی شبکه خالی است ← خطا.',
        'شرط <code>k + 1</code> در فراخوانی‌ها و <code>k === word.length</code> در ابتدا: اگر شرط پایه را بعد از بررسی حرف بگذاری، آخرین حرف دوباره چک می‌شود ولی معمولاً درست است؛ ترتیب را ثابت نگه دار.',
        'برای چندین واژه (Word Search II) اجرای جداگانه‌ی این تابع برای هر واژه کند است؛ از Trie + بازگشت استفاده کن.',
        'ورودی <code>word</code> خالی ← <code>true</code>، حتی روی شبکه‌ی خالی؛ برای همین این چک قبل از چک شبکه می‌آید (یا طبق قرارداد مصاحبه‌گر). علامت visited را هم با کاراکتری مثل <code>#</code> روی شبکه نزن، مگر مطمئن باشی آن کاراکتر در شبکه و واژه نیست؛ وگرنه خانه دوباره استفاده می‌شود (<code>exist([[\'#\',\'#\']], \'###\')</code> غلط <code>true</code> می‌داد).'
      ],
      variants: [
        '<strong>Word Search II:</strong> تری از واژه‌ها بساز و در یک پیمایش شبکه، از تری استفاده کن و واژه‌های پیدا‌شده را جمع کن؛ خانه‌ها را موقتاً علامت بزن و برگردان.',
        '<strong>Number of Islands:</strong> همان شبکه با علامت‌گذاری دائمی (بدون بازگشت) و شمارش مؤلفه‌ها.',
        '<strong>Surrounded Regions / Flood Fill:</strong> پیمایش شبکه با BFS/DFS؛ بدون نیاز به بازگشت به عقب.',
        '<strong>Unique Paths III:</strong> همه‌ی مسیرهایی که از خانه‌ی شروع به پایان می‌روند و همه‌ی خانه‌های غیرمانع را می‌پیمایند؛ قالب بازگشت با <code>visited</code> و شرط پایان.',
        '<strong>Robot Room Cleaner:</strong> بازگشت روی شبکه‌ی ناشناخته با تغییر جهت؛ سؤال سینیور.',
        '<strong>سؤال بعدی:</strong> «اگر واژه‌های زیادی داشتیم چه؟» ← Trie؛ «اگر حرکت قطری هم مجاز بود؟» ← جهت‌ها را به ۸ اضافه کن.'
      ]
    },
    {
      slug: 'n-queens',
      title: 'N-Queens — مسئله‌ی ملکه‌ها',
      en: 'N-Queens',
      lvl: 'senior',
      tags: ['backtracking', 'constraints', 'sets'],
      time: 'O(n!)',
      space: 'O(n²)',
      short: 'n ملکه را در صفحه‌ی n×n طوری بچین که هیچ دو ملکه‌ای یکدیگر را تهدید نکنند؛ همه‌ی چیدمان‌ها را برگردان.',
      problem: '<p>عدد <code>n</code> داری. همه‌ی چیدمان‌های ممکن <code>n</code> ملکه در صفحه‌ی <code>n × n</code> را برگردان، به‌طوری که هیچ دو ملکه‌ای در یک سطر، یک ستون یا یک قطر مشترک نباشند. هر جواب به صورت آرایه‌ای از رشته‌ها نمایش داده می‌شود (<code>"Q"</code> ملکه و <code>"."</code> خانه‌ی خالی).</p><p>مثال: <code>n = 4</code> ← دو جواب: <code>[[".Q..","...Q","Q...","..Q."], ["..Q.","Q...","...Q",".Q.."]]</code>.</p>',
      idea: '<p>اگر سطر به سطر جلو برویم، تعارض سطری خودبه‌خود حذف می‌شود؛ پس در هر سطر فقط باید ستون مناسب را انتخاب کنیم. برای بررسی سریع تعارض‌ها، سه مجموعه نگه می‌داریم: <code>cols</code> (ستون‌های استفاده‌شده)، <code>diag1</code> برای قطرهای <code>row - col</code> و <code>diag2</code> برای قطرهای <code>row + col</code>. چرا این دو عدد؟ خانه‌های روی یک قطر مورب یا اختلاف سطر و ستون یکسان دارند یا مجموعشان یکسان است. وقتی در سطر <code>row</code> و ستون <code>col</code> ملکه‌ای می‌گذاریم، آن سه مقدار را به مجموعه‌ها اضافه می‌کنیم، بازگشتی به سطر بعد می‌رویم، و بعد از برگشت آن‌ها را <strong>حذف</strong> می‌کنیم تا سطرهای بعدی بتوانند از آن‌ها استفاده کنند. وقتی <code>row === n</code> شد، صفحه‌ی فعلی یک جواب کامل است.</p>',
      steps: [
        '<code>result = []</code>، <code>cols = new Set()</code>، <code>diag1 = new Set()</code>، <code>diag2 = new Set()</code> و صفحه‌ی <code>board</code> به صورت <code>n</code> آرایه‌ی <code>n</code>تایی از <code>"."</code> بساز.',
        'تابع <code>backtrack(row)</code>: اگر <code>row === n</code> بود <code>result.push(board.map(r =&gt; r.join("")))</code> و برگرد.',
        'برای <code>col</code> از 0 تا <code>n - 1</code>: اگر <code>cols.has(col)</code> یا <code>diag1.has(row - col)</code> یا <code>diag2.has(row + col)</code> بود ادامه بده.',
        'ملکه را بگذار: <code>board[row][col] = "Q"</code>، سه مجموعه را پر کن، <code>backtrack(row + 1)</code> را صدا بزن.',
        'بازگشت: <code>board[row][col] = "."</code> و سه مقدار را از مجموعه‌ها حذف کن.',
        '<code>backtrack(0)</code> را صدا بزن و <code>result</code> را برگردان.'
      ],
      pseudo: `function solveNQueens(n):
    result = []
    cols = empty set
    diag1 = empty set                 // row - col
    diag2 = empty set                 // row + col
    board = n rows of n dots "."
    function backtrack(row):
        if row == n:
            result.append(board rows joined as strings)
            return
        for col from 0 to n - 1:
            if col in cols or (row - col) in diag1 or (row + col) in diag2:
                continue
            board[row][col] = "Q"
            cols.add(col); diag1.add(row - col); diag2.add(row + col)
            backtrack(row + 1)
            board[row][col] = "."
            cols.remove(col); diag1.remove(row - col); diag2.remove(row + col)
    backtrack(0)
    return result`,
      js: `function solveNQueens(n) {
  const result = [];
  const cols = new Set();
  const diag1 = new Set();             // row - col
  const diag2 = new Set();             // row + col
  const board = Array.from({ length: n }, () => new Array(n).fill('.'));

  function backtrack(row) {
    if (row === n) {
      result.push(board.map(r => r.join('')));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;
      board[row][col] = 'Q';
      cols.add(col);
      diag1.add(row - col);
      diag2.add(row + col);
      backtrack(row + 1);
      board[row][col] = '.';
      cols.delete(col);
      diag1.delete(row - col);
      diag2.delete(row + col);
    }
  }

  backtrack(0);
  return result;
}

solveNQueens(4);
// [ ['.Q..', '...Q', 'Q...', '..Q.'],
//   ['..Q.', 'Q...', '...Q', '.Q..'] ]
solveNQueens(1);   // [['Q']]
solveNQueens(2);   // []
solveNQueens(3);   // []
solveNQueens(5).length;   // 10`,
      complexity: '<p>درخت جست‌وجو در بدترین حالت شبیه جایگشت‌هاست، ولی کران صادقانه <code>O(n · n!)</code> است، چون در هر گره حلقه‌ی ستون‌ها تا <code>n</code> بار می‌چرخد؛ هرس قطرها در عمل تعداد را خیلی کم می‌کند (برای n=8 فقط ۹۲ جواب از ۴۰۳۲۰ جایگشت). ساختن رشته‌های خروجی هر جواب هم <code>O(n²)</code> است و اگر تعداد جواب‌ها را <code>S</code> بگیری، خروجی <code>O(S · n²)</code> می‌شود. حافظه‌ی کمکی بدون خروجی <code>O(n)</code> برای سه مجموعه و عمق بازگشت است، به‌علاوه‌ی برد <code>O(n²)</code>؛ با خروجی، همان <code>O(S · n²)</code> هم اضافه می‌شود. این قرارداد «با/بدون خروجی» را مثل بقیه‌ی backtrackingها صریح بگو.</p>',
      trace: '<p><code>n = 4</code>:</p><ul><li>سطر 0، ستون 0: <code>(0,0)</code>؛ در سطر 1 دو گزینه هست: <code>(1,2)</code> و <code>(1,3)</code>. هر دو به بن‌بست می‌رسند: بعد از <code>(1,2)</code> هیچ ستونی برای سطر 2 آزاد نیست و بعد از <code>(1,3)</code> فقط <code>(2,1)</code> ممکن است که سطر 3 را بی‌جواب می‌گذارد ← برگشت.</li><li>سطر 0، ستون 1: <code>(0,1)</code>؛ سطر 1 فقط ستون 3: <code>(1,3)</code>؛ سطر 2 فقط ستون 0: <code>(2,0)</code>؛ سطر 3 فقط ستون 2: <code>(3,2)</code> ← جواب <code>[".Q..","...Q","Q...","..Q."]</code>.</li><li>سطر 0، ستون 2 ← جواب قرینه <code>["..Q.","Q...","...Q",".Q.."]</code>. ستون 3 مثل ستون 0 به بن‌بست می‌خورد. پس ۲ جواب.</li></ul>',
      pitfalls: [
        'اشتباه گرفتن شناسه‌ی قطرها: خانه‌های یک قطر مورب یا اختلاف سطر و ستون یکسان دارند (<code>row - col</code>) یا مجموع سطر و ستون یکسان (<code>row + col</code>)؛ اگر این دو را یکی بگیری یا علامت را اشتباه بزنی، تعارض‌ها تشخیص داده نمی‌شوند.',
        'فراموش کردن پاک کردن مجموعه‌ها و صفحه بعد از بازگشت ← سطرهای بعدی محدودیت‌های اشتباه می‌گیرند.',
        'حلقه زدن روی ستون‌ها به جای سطرها و مدیریت تعارض سطر؛ هر دو درست است ولی اگر هم‌زمان هر دو را چک کنی کد پیچیده و کند می‌شود.',
        'برگشت ندادن <code>board[row][col]</code> به <code>"."</code> ← در جواب‌های بعدی ملکه‌های قبلی باقی می‌مانند.',
        'فقط شمردن جواب‌ها (N-Queens II) با همین قالب: به جای آرایه‌ی نتیجه فقط یک شمارنده زیاد کن؛ حافظه کمتر و سریع‌تر.',
        'برای n بزرگ (مثلاً n &ge; 12) تعداد جواب‌ها زیاد و اجرا کند می‌شود؛ در مصاحبه فقط الگوریتم و پیچیدگی مهم است، نه اجرای n بزرگ.'
      ],
      variants: [
        '<strong>N-Queens II:</strong> فقط تعداد چیدمان‌ها؛ شمارنده به جای آرایه‌ی جواب‌ها.',
        '<strong>Sudoku Solver:</strong> همان قالب با سه مجموعه‌ی سطر/ستون/خانه و انتخاب خانه‌ی خالی؛ هرس با «تنها گزینه‌ی ممکن».',
        '<strong>Word Search / Unique Paths III:</strong> بازگشت روی شبکه با علامت‌گذاری موقت.',
        '<strong>Permutations / Combinations:</strong> قالب‌های پایه‌ی همین دسته.',
        '<strong>N-Queens با بیت‌ماسک:</strong> برای سرعت بیشتر، سه مجموعه را با ماسک بیتی نگه دار: <code>cols</code>، <code>diag1</code>، <code>diag2</code> و جابه‌جایی بیتی؛ سؤال امتیازی در مصاحبه‌های سینیور.'
      ]
    }
  ]
});
