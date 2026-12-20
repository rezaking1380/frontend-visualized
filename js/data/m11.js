(window.COURSE_MODULES = window.COURSE_MODULES || []).push({
  id: 'tooling',
  num: '۱۱',
  title: 'ابزارها و کیفیت کد',
  desc: 'Git حرفه‌ای، npm و اکوسیستم، باندلرها و Vite، لینتر و فرمتر، و تست نرم‌افزار؛ ابزارهایی که سرعت تیم را چند برابر می‌کنند.',
  lessons: [
    {
      id: 'git',
      title: 'Git حرفه‌ای',
      mins: '۱۰',
      lvl: 'junior',
      summary: 'کامیت، برنچ، merge و rebase، حل تعارض، pull request تمیز، بازگردانی خطاها و کار تیمی بدون دردسر.',
      tags: ['git', 'branch', 'merge', 'rebase', 'pull request', 'version control'],
      sections: [
        {
          t: 'مدل ذهنی Git',
          h: '<p>Git تاریخچه‌ی پروژه را به‌صورت یک گراف از کامیت‌ها نگه می‌دارد. هر کامیت یک عکس فوری (snapshot) از کل پروژه است که به کامیت قبلی اشاره دارد؛ برنچ هم فقط یک برچسب متحرک به یک کامیت است.</p>' +
            '<pre data-lang="bash"><code>git status                     # چه چیزهایی تغییر کرده؟\ngit diff                       # تغییرات چیست؟\ngit add -p                     # انتخاب تکه‌ای از تغییرات برای کامیت\ngit commit -m "feat: add cart total"   # ثبت با پیام معنادار\n\ngit log --oneline --graph --all  # دیدن گراف تاریخچه\ngit switch -c feature/cart       # ساخت و رفتن به برنچ جدید\ngit switch main &amp;&amp; git merge feature/cart\n\ngit fetch origin &amp;&amp; git pull --rebase   # به‌روزرسانی بدون merge commit اضافه</code></pre>' +
            '<p><strong>سه ناحیه‌ی Git:</strong> Working Directory (فایل‌های تو)، Staging Area (آنچه با add انتخاب کردی) و Repository (تاریخچه‌ی ثبت‌شده). این جداسازی اجازه می‌دهد تغییرات مرتبط را جدا و تمیز کامیت کنی.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>پیام کامیت خوب</b><p>«چه چیزی و چرا»، نه «چطور». الگوی Conventional Commits رایج است: <code>feat:</code>، <code>fix:</code>، <code>refactor:</code>، <code>docs:</code>، <code>test:</code>، <code>chore:</code>. مثال: <code>fix(cart): prevent negative quantity on manual input</code>.</p></div></div>'
        },
        {
          t: 'برنچینگ، Merge و Rebase',
          h: '<pre data-lang="bash"><code># ۱) روی برنچ خودت از main جدید کار کن\ngit switch main\ngit pull --ff-only\ngit switch -c feat/search\ngit rebase main          # یا: git merge main\n\n# ۲) کار و کامیت‌های کوچک\ngit add .\ngit commit -m "feat(search): debounce input"\n\n# ۳) ارسال و بازکردن Pull Request\ngit push -u origin feat/search\n\n# ۴) اگر main جلو رفت، برنچ را به‌روز کن\ngit fetch origin\ngit rebase origin/main\n# در صورت تعارض: فایل‌ها را اصلاح کن، بعد:\ngit add .\ngit rebase --continue</code></pre>' +
            '<div class="table-wrap"><table><thead><tr><th></th><th>merge</th><th>rebase</th></tr></thead><tbody>' +
            '<tr><td>تاریخچه</td><td>یک merge commit اضافه می‌شود</td><td>خطی و مرتب</td></tr>' +
            '<tr><td>تغییر تاریخچه</td><td>خیر</td><td>بله — هرگز روی برنچ مشترک (main) rebase نکن</td></tr>' +
            '<tr><td>بهترین کاربرد</td><td>ادغام نهایی PR در main</td><td>به‌روزرسانی برنچ شخصی از main یا تمیز کردن کامیت‌ها</td></tr>' +
            '</tbody></table></div>' +
            '<h3>حل تعارض (Conflict)</h3>' +
            '<p>وقتی دو شاخه یک خط را متفاوت تغییر داده باشند، Git علامت می‌زند:</p>' +
            '<pre data-lang="text"><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD\nconst timeout = 5000;\n=======\nconst timeout = 8000;\n&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/config</code></pre>' +
            '<p>فایل را ویرایش کن، نسخه‌ی درست (یا ترکیبی) را بگذار، علامت‌ها را پاک کن، سپس <code>git add</code> و ادامه. قبل از rebase سنگین، یک برنچ پشتیبان بگیر تا همیشه راه برگشت داشته باشی.</p>'
        },
        {
          t: 'بازگردانی، Pull Request و نکات حرفه‌ای',
          h: '<pre data-lang="bash"><code># تغییرات ذخیره‌نشده را موقتاً کنار بگذار\ngit stash push -m "wip: cart"\ngit stash pop\n\n# برگرداندن تغییرات یک فایل به آخرین کامیت\ngit restore src/cart.ts\n\n# حذف کامل یک کامیت اخیر ولی نگه داشتن تغییرات در staging\ngit reset --soft HEAD~1\n\n# برگرداندن کامیتی که قبلاً push شده (امن برای شاخه‌های مشترک)\ngit revert abc123\n\n# چه کسی این خط را نوشته و چرا؟\ngit blame src/api.ts\ngit log -p -S "fetchProducts"   # کدام کامیت این رشته را آورد\n\ngit cherry-pick abc123          # آوردن یک کامیت خاص به برنچ فعلی</code></pre>' +
            '<ul>' +
            '<li><strong>Pull Request کوچک:</strong> کمتر از ۴۰۰ خط تغییر، توضیح کوتاه از «چه» و «چرا»، لینک به تسک، اسکرین‌شات برای تغییرات UI و چک‌لیست تست.</li>' +
            '<li><strong>قبل از ارسال:</strong> <code>git diff main...HEAD</code> را خودت مرور کن؛ خطای تایپ و فایل اضافه را همان‌جا بگیر.</li>' +
            '<li><strong>.gitignore:</strong> node_modules، فایل‌های env و build را هرگز کامیت نکن. اگر رمز یا کلیدی کامیت شد، فوراً باطلش کن؛ حذف از تاریخچه کافی نیست.</li>' +
            '<li><strong>امنیت:</strong> از <code>git push --force</code> روی برنچ مشترک پرهیز کن؛ برای برنچ شخصی بعد از rebase از <code>--force-with-lease</code> استفاده کن.</li>' +
            '<li><strong>Merge یا Squash؟</strong> تیمی که کامیت‌های تمیز می‌خواهد PR را squash می‌کند؛ اگر می‌خواهید تاریخچه‌ی تک‌تک کامیت‌ها بماند merge commit. قانون تیم را رعایت کن.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>سبک زندگی حرفه‌ای</b><p>Commitهای کوچک و مکرر، شاخه‌های کوتاه‌عمر، و pull مکرر از main. هر چه از main دورتر شوی، حل تعارض سخت‌تر و PR بزرگ‌تر می‌شود.</p></div></div>'
        }
      ],
      demo: 'git-branch',
      demoNote: 'مرحله‌به‌مرحله ساخت برنچ، کامیت‌ها و merge را ببین.',
      quiz: {
        q: 'کدام دستور برای بازگرداندن یک کامیت push شده روی main امن‌تر است؟',
        opts: ['git reset --hard', 'git revert', 'git push --force', 'git clean -fd'],
        a: 1,
        why: 'git revert کامیت جدیدی می‌سازد که اثر کامیت قبلی را برمی‌گرداند و تاریخچه‌ی مشترک را تغییر نمی‌دهد؛ reset و force روی شاخه‌ی مشترک خطرناک‌اند.'
      }
    },
    {
      id: 'npm-ecosystem',
      title: 'npm، سمانتیک ورژن و اکوسیستم',
      mins: '۸',
      lvl: 'junior',
      summary: 'package.json، قفل‌ها، SemVer، تفاوت dependencyها، اسکریپت‌ها، npx و مدیریت امن وابستگی‌ها.',
      tags: ['npm', 'package.json', 'semver', 'pnpm', 'dependencies', 'supply chain'],
      sections: [
        {
          t: 'package.json و فایل قفل',
          h: '<pre data-lang="json"><code>{\n  "name": "my-shop",\n  "version": "1.4.2",\n  "type": "module",\n  "scripts": {\n    "dev": "vite",\n    "build": "tsc --noEmit &amp;&amp; vite build",\n    "test": "vitest run",\n    "lint": "eslint .",\n    "preview": "vite preview"\n  },\n  "dependencies": {\n    "react": "^19.0.0",\n    "react-dom": "^19.0.0"\n  },\n  "devDependencies": {\n    "typescript": "~7.1.0",\n    "vite": "^8.0.0"\n  }\n}</code></pre>' +
            '<ul>' +
            '<li><strong>dependencies:</strong> کد لازم برای اجرای برنامه در production (React، کتابخانه‌ی فرم، روتر).</li>' +
            '<li><strong>devDependencies:</strong> ابزارهای ساخت و تست (TypeScript، Vite، ESLint، Vitest).</li>' +
            '<li><strong>peerDependencies:</strong> برای کتابخانه‌ها؛ می‌گوید «من با این نسخه از React کار می‌کنم، خودت نصبش کن».</li>' +
            '<li><strong>package-lock.json / pnpm-lock.yaml:</strong> نسخه‌ی دقیق کل درخت وابستگی‌ها را قفل می‌کند. همیشه کامیتش کن تا همه (و CI) دقیقاً همان نسخه‌ها را نصب کنند.</li>' +
            '</ul>' +
            '<div class="callout"><span class="ci">💡</span><div><b>SemVer</b><p>نسخه سه بخش است: <code>MAJOR.MINOR.PATCH</code>. MAJOR برای تغییر ناسازگار، MINOR برای قابلیت جدید سازگار، PATCH برای رفع باگ. در package.json: <code>^1.4.2</code> یعنی تا قبل از 2.0.0 مجاز است؛ <code>~1.4.2</code> فقط تا قبل از 1.5.0؛ بدون علامت یعنی دقیقاً همان نسخه. <strong>استثنای مهم نسخه‌های 0.x:</strong> در <code>^0.2.3</code> فقط patch مجاز است (تا قبل از 0.3.0)، چون در SemVer قبل از 1.0.0 تغییر minor هم می‌تواند ناسازگار باشد؛ و <code>^0.0.3</code> عملاً فقط خود 0.0.3 را می‌پذیرد.</p></div></div>'
        },
        {
          t: 'نصب، اسکریپت‌ها و ابزارها',
          h: '<pre data-lang="bash"><code>npm install                     # نصب؛ می‌تواند package.json و lockfile را به‌روز کند\nnpm install -D vitest           # به‌عنوان devDependency\nnpm install react@18.3.1        # نسخه دقیق\nnpm ci                          # نصب تمیز و قطعی دقیقاً از lockfile (بدون تغییر آن)\nnpm outdated                    # چه وابستگی‌هایی قدیمی شده‌اند؟\nnpm audit                       # بررسی آسیب‌پذیری‌های شناخته‌شده\nnpx create-vite@latest app      # اجرای ابزار بدون نصب دائمی\n\nnpm run dev                     # اجرای اسکریپت‌ها با npm run</code></pre>' +
            '<p><strong>npm، pnpm یا yarn؟</strong> npm پیش‌فرض و کافی است. pnpm با ذخیره‌سازی مشترک و نصب سریع‌تر، حافظه‌ی کمتری مصرف می‌کند و مناسب monorepo است. مهم این است که تیم روی یک ابزار و یک lockfile بماند.</p>' +
            '<ul>' +
            '<li>در CI به‌جای <code>npm install</code> از <code>npm ci</code> استفاده کن: <code>ci</code> پوشه‌ی <code>node_modules</code> را پاک و دقیقاً همان نسخه‌های lockfile را نصب می‌کند و lockfile و <code>package.json</code> را تغییر نمی‌دهد؛ اگر این دو با هم ناسازگار باشند خطا می‌دهد. در مقابل <code>npm install</code> برای توسعه و افزودن/به‌روزرسانی وابستگی است و می‌تواند lockfile را بازنویسی کند.</li>' +
            '<li>وابستگی‌های غیرضروری را سبک نگه دار؛ هر پکیج سطح حمله و هزینه‌ی نگه‌داری دارد. قبل از افزودن، به اندازه، به‌روز بودن و تعداد نگه‌دارنده نگاه کن.</li>' +
            '<li>قبل از آپدیت عمده‌ی MAJOR، changelog را بخوان و روی برنچ جدا تست کن.</li>' +
            '<li>برای کتابخانه‌های حیاتی، نسخه را دقیق قفل کن یا از lockfile مطمئن شو.</li>' +
            '</ul>'
        },
        {
          t: 'امنیت زنجیره‌ی تأمین و مونوریپو',
          h: '<ul>' +
            '<li><strong>Supply Chain:</strong> حمله‌های زنجیره‌ی تأمین (پکیج مخرب در npm) واقعی‌اند. به وابستگی‌های ناشناخته و نسخه‌های تازه‌منتشرشده شک کن؛ <code>npm audit signatures</code> و lockfile را جدی بگیر.</li>' +
            '<li><strong>اسکریپت‌های نصب:</strong> <code>npm ci --ignore-scripts</code> یا تنظیمات مشابه در محیط‌های حساس تا کد نصب اجرا نشود.</li>' +
            '<li><strong>Dependabot / Renovate:</strong> به‌روزرسانی‌های امنیتی را خودکار کن؛ دستی به‌روز نگه داشتن ده‌ها پکیج دوام نمی‌آورد.</li>' +
            '<li><strong>Monorepo:</strong> با workspaces در npm/pnpm یا ابزارهایی مثل Nx و Turborepo می‌توانی چند اپ و پکیج مشترک را با هم مدیریت کنی: <code>packages/ui</code>، <code>apps/web</code>، <code>apps/admin</code>. فقط وقتی سراغش برو که واقعاً کد مشترک بین چند اپ داری.</li>' +
            '</ul>' +
            '<div class="callout warn"><span class="ci">⚠️</span><div><b>چک‌لیست وابستگی جدید</b><p>آیا واقعاً لازم است؟ حجمش چقدر است؟ چند وقت است منتشر شده؟ نگه‌دارنده فعال دارد؟ لایسنسش چیست؟ اگر در ۵ دقیقه خودت می‌توانی بنویسی، شاید نباید پکیج اضافه کرد.</p></div></div>'
        }
      ],
      quiz: {
        q: 'تفاوت ^1.4.2 و ~1.4.2 در package.json چیست؟',
        opts: ['هیچ تفاوتی ندارند', '^ اجازه‌ی آپدیت مینور و پچ را می‌دهد؛ ~ فقط پچ را', '~ اجازه‌ی آپدیت مینور را می‌دهد؛ ^ فقط پچ را', 'هر دو فقط نسخه‌ی دقیق را می‌پذیرند'],
        a: 1,
        why: 'با ^1.4.2 نسخه‌ها تا قبل از 2.0.0 (مثلاً 1.9.0) مجازند؛ با ~1.4.2 فقط تا قبل از 1.5.0 (مثلاً 1.4.9).'
      }
    },
    {
      id: 'bundlers-vite',
      title: 'باندلرها و Vite',
      mins: '۹',
      lvl: 'mid',
      summary: 'چرا باندلر لازم است؟ Dev Server و HMR، تفاوت dev و build، تقسیم کد، درخت‌تکانی (tree shaking) و پیکربندی Vite.',
      tags: ['vite', 'webpack', 'bundler', 'hmr', 'rolldown', 'oxc', 'build'],
      sections: [
        {
          t: 'باندلر چه کاری می‌کند؟',
          h: '<p>مرورگر ماژول‌های ES را می‌فهمد، پس چرا باندلر لازم داریم؟ چون در پروژه‌ی واقعی:</p>' +
            '<ul>' +
            '<li>صدها فایل ماژول با import دارند و مرورگر برای هر کدام یک درخواست می‌زند (در HTTP/1.1 فاجعه).</li>' +
            '<li>از TypeScript، JSX، SCSS و ... استفاده می‌کنیم که مرورگر نمی‌فهمد.</li>' +
            '<li>کتابخانه‌های npm از فرمت‌های مختلف (CommonJS، UMD) آمده‌اند.</li>' +
            '<li>می‌خواهیم کد را فشرده (minify)، تقسیم (code split) و نسخه‌دار (hash) کنیم.</li>' +
            '</ul>' +
            '<p><strong>وظایف باندلر:</strong> دنبال کردن گراف import، تبدیل (transpile)، ترکیب و فشرده‌سازی، حذف کد بی‌استفاده (tree shaking)، تقسیم بسته‌ها و تولید نام‌های هش‌دار برای کش طولانی.</p>'
        },
        {
          t: 'Vite: تجربه‌ی توسعه‌ی سریع',
          h: '<p>Vite در حالت توسعه کد منبع اپ را از پیش به یک باندل بزرگ تبدیل نمی‌کند؛ ماژول‌ها را با ESM بومی به مرورگر می‌دهد و هر فایل را هنگام درخواست تبدیل می‌کند (وابستگی‌های npm برای سرعت، از پیش بهینه‌سازی می‌شوند). برای همین سرور توسعه سریع بالا می‌آید و HMR (به‌روزرسانی داغ) تقریباً فوری است؛ باندل کامل کارِ زمان build است.</p>' +
            '<p><strong>تفاوت نسخه‌ها مهم است:</strong> تا Vite 7 موتور توسعه و بهینه‌سازی وابستگی‌ها esbuild و موتور build تولیدی Rollup بود. از <strong>Vite 8</strong> هر دو مسیر روی <strong>Rolldown</strong> (باندلر Rust با API سازگار با Rollup) و ابزارهای <strong>Oxc</strong> یکپارچه شده‌اند؛ به همین دلیل در پیکربندی Vite 8 به‌جای <code>build.rollupOptions</code> باید <code>build.rolldownOptions</code> بنویسی و شکل object قدیمی <code>manualChunks</code> دیگر پشتیبانی نمی‌شود (جایگزینش گروه‌های <code>codeSplitting</code> است). اگر پروژه‌ات هنوز روی Vite 7 یا قدیمی‌تر است، مثال‌های Rollup و <code>manualChunks</code> همان نسخه را در مستندات همان نسخه ببین و آن‌ها را عیناً به Vite 8 منتقل نکن.</p>' +
            '<pre data-lang="js"><code>// vite.config.ts — Vite 8\nimport { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react";\nimport { fileURLToPath, URL } from "node:url";\n\nexport default defineConfig({\n  plugins: [react()],\n  resolve: {\n    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },\n  },\n  server: {\n    port: 3000,\n    proxy: {\n      "/api": { target: "http://localhost:8080", changeOrigin: true },\n    },\n  },\n  build: {\n    sourcemap: true,\n    // Vite 8: rolldownOptions (نه rollupOptions قدیمی)\n    // و codeSplitting.groups به‌جای manualChunks به شکل object\n    rolldownOptions: {\n      output: {\n        codeSplitting: {\n          groups: [\n            {\n              name: "vendor",\n              test: /node_modules[\\/](react|react-dom)[\\/]/,\n            },\n          ],\n        },\n      },\n    },\n  },\n});</code></pre>' +
            '<div class="table-wrap"><table><thead><tr><th></th><th>حالت dev</th><th>حالت build</th></tr></thead><tbody>' +
            '<tr><td>باندل</td><td>کد منبع بدون باندل کامل؛ ESM بومی و تبدیل هنگام درخواست (وابستگی‌ها از پیش بهینه می‌شوند)</td><td>در Vite 8 با Rolldown: بسته‌های بهینه و تقسیم‌شده (در Vite 7 و قبل‌تر: Rollup)</td></tr>' +
            '<tr><td>سرعت</td><td>بالا، استارت سریع</td><td>بسته به اندازه‌ی پروژه؛ از چند ثانیه تا چند دقیقه</td></tr>' +
            '<tr><td>فشرده‌سازی</td><td>خیر</td><td>minify + hash + split</td></tr>' +
            '<tr><td>HMR</td><td>بله</td><td>—</td></tr>' +
            '</tbody></table></div>' +
            '<p><strong>webpack</strong> هنوز در پروژه‌های قدیمی رایج است و انعطاف زیادی دارد، ولی پیکربندی‌اش معمولاً پیچیده‌تر و شروع توسعه‌اش کندتر است. <strong>esbuild</strong> (با Go) و <strong>SWC</strong>، <strong>Oxc</strong> و <strong>Rolldown</strong> (با Rust) موتورهای بومی سریع این اکوسیستم‌اند؛ Vite 8 روی Rolldown/Oxc بنا شده است.</p>'
        },
        {
          t: 'خروجی build، متغیرهای محیطی و تحلیل بسته',
          h: '<pre data-lang="bash"><code>npm run build       # خروجی در dist/\nnpm run preview     # سرو کردن خروجی build برای تست محلی</code></pre>' +
            '<pre data-lang="text"><code>dist/\n  index.html\n  assets/\n    index-a1b2c3d4.js        # کد تغییرپذیر اپ\n    vendor-9f8e7d6c.js       # کتابخانه‌های کم‌تغییر\n    index-5f6e7d8c.css</code></pre>' +
            '<ul>' +
            '<li>نام فایل‌ها با هش محتوا ساخته می‌شود؛ یعنی می‌توانی برای همیشه کششان کنی (فصل کش و CDN را ببین).</li>' +
            '<li><strong>Source map:</strong> خطای production را به کد اصلی نگاشت می‌کند؛ خوب است در سرویس مانیتورینگ آپلود شود، ولی در فایل عمومی ممکن است کد منبع را لو بدهد.</li>' +
            '<li><strong>متغیرهای محیطی:</strong> در Vite فقط متغیرهایی که با <code>VITE_</code> شروع شوند در سمت کلاینت قابل دسترسی‌اند: <code>import.meta.env.VITE_API_URL</code>. هر چیزی که در کد فرانت می‌گذاری برای کاربر قابل دیدن است — راز واقعی را اینجا نگذار.</li>' +
            '<li><strong>تحلیل حجم:</strong> با یک ابزار تحلیل باندل سازگار با نسخه‌ی Vite پروژه‌ات (یا ابزارهای DevTools) ببین کدام پکیج بسته را سنگین کرده؛ قبل از نصب پلاگین، سازگاری‌اش با Vite 8 و Rolldown را بررسی کن. گاهی یک کتابخانه‌ی ۱۰۰ کیلوبایتی فقط برای یک تابع وارد شده.</li>' +
            '<li><strong>Dynamic import:</strong> با <code>import()</code> مسیرها و کامپوننت‌های سنگین جدا می‌شوند و بسته‌ی اولیه کوچک می‌ماند.</li>' +
            '<li><strong>اهداف مدرن:</strong> هدف build را روی مرورگرهای مدرن (ES2020+) بگذار؛ ترنسپایل زیاد قدیمی کد و حجم را بی‌دلیل زیاد می‌کند.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>تمرین</b><p>یک پروژه‌ی React با Vite بساز، یک کتابخانه‌ی سنگین (مثل کتابخانه‌ی نمودار) اضافه کن، حجم بسته را قبل و بعد از lazy loading بسنج و تفاوت را در خروجی build ببین.</p></div></div>'
        }
      ],
      quiz: {
        q: 'چرا سرور توسعه‌ی Vite از webpack سنتی سریع‌تر است؟',
        opts: ['کد را کامل باندل و فشرده می‌کند', 'در حالت توسعه کد را باندل نمی‌کند و با ESM بومی مرورگر، فایل‌ها را هنگام درخواست تبدیل می‌کند', 'از JavaScript استفاده نمی‌کند', 'کد را روی سرور اجرا می‌کند'],
        a: 1,
        why: 'Vite فقط ماژول‌های درخواست‌شده را در لحظه (on-demand) تبدیل می‌کند و باندل کامل را به زمان build واگذار می‌کند.'
      }
    },
    {
      id: 'linting-quality',
      title: 'کیفیت کد: ESLint، Prettier و هوک‌ها',
      mins: '۸',
      lvl: 'mid',
      summary: 'قوانین خودکار، فرمت یکدست، تایپ‌چک در CI، pre-commit hooks و بازبینی کد مؤثر؛ کیفیت را خودکار کن.',
      tags: ['eslint', 'prettier', 'husky', 'lint-staged', 'ci', 'code review'],
      sections: [
        {
          t: 'چرا ابزار خودکار؟',
          h: '<p>در بازبینی کد، بحث سر «نقطه‌ویرگول» و «طول خط» اتلاف وقت است. ابزارها این چیزهای مکانیکی را خودکار می‌کنند تا تیم روی منطق، معماری و دسترس‌پذیری تمرکز کند.</p>' +
            '<ul>' +
            '<li><strong>ESLint:</strong> خطاهای منطقی و الگوهای بد را پیدا می‌کند (متغیر بی‌استفاده، import تکراری، خطر هوک‌ها، any در TS).</li>' +
            '<li><strong>Prettier:</strong> فرمت کد را یکدست می‌کند؛ بحث سلیقه‌ای را تمام می‌کند.</li>' +
            '<li><strong>tsc --noEmit:</strong> بررسی تایپ‌ها.</li>' +
            '<li><strong>Stylelint:</strong> برای CSS در پروژه‌های بزرگ.</li>' +
            '</ul>' +
            '<pre data-lang="js"><code>// eslint.config.js (فرمت flat — نسخه‌های جدید)\nimport js from "@eslint/js";\nimport tseslint from "typescript-eslint";\nimport reactHooks from "eslint-plugin-react-hooks";\nimport prettier from "eslint-config-prettier";\n\nexport default tseslint.config(\n  { ignores: ["dist", "node_modules"] },\n  js.configs.recommended,\n  ...tseslint.configs.recommended,\n  {\n    plugins: { "react-hooks": reactHooks },\n    rules: {\n      "react-hooks/rules-of-hooks": "error",\n      "react-hooks/exhaustive-deps": "warn",\n      "@typescript-eslint/no-explicit-any": "warn",\n      "no-console": ["warn", { allow: ["warn", "error"] }],\n    },\n  },\n  prettier\n);</code></pre>' +
            '<p><strong>نکته:</strong> <code>eslint-config-prettier</code> قوانین فرمت‌دهی ESLint را خاموش می‌کند تا با Prettier تضاد نداشته باشند.</p>'
        },
        {
          t: 'هوک‌ها: قبل از کامیت و push',
          h: '<pre data-lang="bash"><code>npm i -D husky lint-staged\nnpx husky init\n\n# .husky/pre-commit\nnpx lint-staged</code></pre>' +
            '<pre data-lang="json"><code>// package.json\n"lint-staged": {\n  "*.{ts,tsx}": ["eslint --fix", "prettier --write"],\n  "*.{css,md,json}": ["prettier --write"]\n}</code></pre>' +
            '<p>با pre-commit فقط فایل‌های تغییرکرده بررسی می‌شوند (سریع). برای commit message هم می‌توانی commitlint بگذاری تا پیام‌ها استاندارد Conventional Commits باشند.</p>' +
            '<p><strong>CI (ادغام پیوسته):</strong> هر pull request باید خودکار اجرا کند:</p>' +
            '<pre data-lang="yaml"><code># .github/workflows/ci.yml\nname: CI\non: [push, pull_request]\njobs:\n  check:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v5\n      - uses: actions/setup-node@v5\n        with: { node-version: 24, cache: npm }\n      - run: npm ci\n      - run: npm run lint\n      - run: npm run typecheck\n      - run: npm run test -- --run\n      - run: npm run build</code></pre>' +
            '<p>اینجا مکانیک CI و بازبینی کد مرجع است؛ راه‌اندازی کامل خط لوله، انتشار و زیرساخت را در <strong>فصل DevOps</strong> ادامه می‌دهیم.</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>هوک‌ها را دور نزن</b><p>اگر در تیم کسی با <code>--no-verify</code> کامیت می‌کند، CI جلوی merge را می‌گیرد. قانون طلایی: روی برنچ اصلی فقط کد سبز CI وارد شود.</p></div></div>'
        },
        {
          t: 'بازبینی کد مؤثر',
          h: '<p>بازبینی کد (Code Review) یکی از قوی‌ترین ابزارهای رشد تیم است. هم به‌عنوان نویسنده و هم بازبین اصولی دارد:</p>' +
            '<h3>به‌عنوان نویسنده</h3>' +
            '<ul>' +
            '<li>PR را کوچک نگه دار (کمتر از ۴۰۰ خط) و توضیح بده چه تغییری، چرا و چطور تست شده.</li>' +
            '<li>خودت اول PR را مرور کن؛ کامنت‌های خودت را همان‌جا رفع کن.</li>' +
            '<li>سؤال بپرس، دفاع نکن. هدف بهتر شدن کد است نه برنده شدن بحث.</li>' +
            '</ul>' +
            '<h3>به‌عنوان بازبین</h3>' +
            '<ul>' +
            '<li>روی درستی منطق، لبه‌ها (edge cases)، امنیت، دسترس‌پذیری و خوانایی تمرکز کن؛ نه سلیقه‌ی شخصی.</li>' +
            '<li>کامنت را دسته‌بندی کن: «مشکل (blocker)»، «پیشنهاد»، «سؤال» یا «جزئی (nit)». </li>' +
            '<li>به راه‌حل‌های خوب هم اشاره کن؛ بازخورد مثبت مهم است.</li>' +
            '<li>سریع جواب بده؛ PR بازمانده، هزینه‌ی merge را زیاد می‌کند.</li>' +
            '<li>هر چیزی که قابل خودکارسازی است (فرمت، lint، تست ساده) را به ابزار بسپار نه به کامنت.</li>' +
            '</ul>' +
            '<div class="callout tip"><span class="ci">💡</span><div><b>برای سطح سینیور</b><p>سؤال «چطور کیفیت کد را در تیم تضمین می‌کنی؟» جواب خوب: لایه‌ای فکر کن — ابزار خودکار (lint/format/types) + تست‌ها + CI + بازبینی کد + مستندسازی تصمیم‌ها + گفت‌وگوی منظم درباره‌ی معماری.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام مورد را بهتر است به ابزار خودکار بسپاریم نه بازبینی کد دستی؟',
        opts: ['طراحی معماری کامپوننت', 'فرمت‌دهی و خطاهای ساده‌ی lint مثل متغیر بی‌استفاده', 'ارزیابی تجربه‌ی کاربری', 'انتخاب کتابخانه'],
        a: 1,
        why: 'موارد مکانیکی و قابل تشخیص خودکار باید توسط Prettier/ESLint/CI گرفته شوند تا بازبینی کد روی تصمیم‌های مهم‌تر تمرکز کند.'
      }
    },
    {
      id: 'testing',
      title: 'تست نرم‌افزار: واحد، یکپارچه و E2E',
      mins: '۱۰',
      lvl: 'mid',
      summary: 'هرم تست، Vitest و Testing Library، تست کامپوننت با رفتار کاربر، Playwright برای E2E و نوشتن تست‌هایی که واقعاً ارزش دارند.',
      tags: ['testing', 'vitest', 'testing library', 'playwright', 'e2e', 'mocking'],
      sections: [
        {
          t: 'هرم تست و ذهنیت درست',
          h: '<p>تست یعنی اطمینان از این‌که کد در برابر تغییرات آینده و حالت‌های لبه درست کار می‌کند. سه لایه‌ی اصلی:</p>' +
            '<div class="table-wrap"><table><thead><tr><th>نوع</th><th>سرعت</th><th>چه چیزی را می‌سنجد</th><th>ابزار رایج</th></tr></thead><tbody>' +
            '<tr><td>واحد (Unit)</td><td>میلی‌ثانیه</td><td>یک تابع یا ماژول در انزوا (format price، reducer، اعتبارسنجی)</td><td>Vitest / Jest</td></tr>' +
            '<tr><td>یکپارچه (Integration)</td><td>صدها میلی‌ثانیه</td><td>چند بخش با هم: کامپوننت + هوک + API mock</td><td>Vitest + Testing Library</td></tr>' +
            '<tr><td>انتها به انتها (E2E)</td><td>ثانیه‌ها</td><td>مسیر واقعی کاربر در مرورگر واقعی (ورود، خرید)</td><td>Playwright / Cypress</td></tr>' +
            '</tbody></table></div>' +
            '<p>هرم سنتی می‌گوید تعداد تست‌ها از پایین به بالا کم شود. در عمل امروز، «هرم تست فرانت‌اند»: تست‌های یکپارچه‌ی کامپوننت‌ها بیشترین ارزش را دارند (نه تست‌های واحد بی‌شمار برای هر جزئیات داخلی).</p>' +
            '<div class="callout"><span class="ci">💡</span><div><b>تست رفتار، نه پیاده‌سازی</b><p>تستی بنویس که با تغییر refactor نشکند. «کاربر دکمه را می‌بیند، کلیک می‌کند، پیام موفقیت ظاهر می‌شود» بهتر از «isOpen برابر true شد» است.</p></div></div>'
        },
        {
          t: 'تست واحد و کامپوننت با Vitest',
          h: '<pre data-lang="ts"><code>// price.test.ts\nimport { describe, it, expect } from "vitest";\nimport { formatPrice, applyDiscount } from "./price";\n\ndescribe("formatPrice", () =&gt; {\n  it("عدد را با جداکننده‌ی فارسی نمایش می‌دهد", () =&gt; {\n    expect(formatPrice(1200000)).toBe("۱٬۲۰۰٬۰۰۰ تومان");\n  });\n  it("برای مقدار منفی خطا می‌دهد", () =&gt; {\n    expect(() =&gt; formatPrice(-1)).toThrow();\n  });\n});\n\ndescribe("applyDiscount", () =&gt; {\n  it.each([\n    [100, 10, 90],\n    [200, 50, 100],\n    [50, 0, 50],\n  ])("قیمت %i با تخفیف %i می‌شود %i", (price, pct, expected) =&gt; {\n    expect(applyDiscount(price, pct)).toBe(expected);\n  });\n});</code></pre>' +
            '<pre data-lang="tsx"><code>// Cart.test.tsx — تست کامپوننت مثل کاربر واقعی\nimport { render, screen } from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\nimport { describe, it, expect, vi } from "vitest";\nimport { Cart } from "./Cart";\n\nit("با کلیک روی حذف، آیتم از لیست حذف می‌شود", async () =&gt; {\n  const user = userEvent.setup();\n  render(&lt;Cart initialItems={[{ id: "1", name: "کتاب", price: 120 }]} /&gt;);\n\n  expect(screen.getByText("کتاب")).toBeInTheDocument();\n  await user.click(screen.getByRole("button", { name: /حذف کتاب/ }));\n  expect(screen.queryByText("کتاب")).not.toBeInTheDocument();\n  expect(screen.getByText("سبد خرید خالی است")).toBeInTheDocument();\n});</code></pre>' +
            '<ul>' +
            '<li>با <code>getByRole</code> و نام قابل دسترس جستجو کن؛ اینطور تست هم‌زمان دسترس‌پذیری را هم می‌سنجد.</li>' +
            '<li>برای رویدادها از <code>userEvent</code> استفاده کن (شبیه کاربر واقعی‌تر از <code>fireEvent</code>).</li>' +
            '<li>API را با <code>vi.fn()</code> یا <code>msw</code> (Mock Service Worker) شبیه‌سازی کن؛ MSW در سطح شبکه جواب می‌دهد و کد اپ را دست‌نخورده نگه می‌دارد.</li>' +
            '<li>هوک‌های کاستوم را با <code>renderHook</code> تست کن.</li>' +
            '<li>هر تست باید مستقل باشد و به ترتیب اجرا وابسته نباشد.</li>' +
            '</ul>'
        },
        {
          t: 'E2E با Playwright و تست‌های ارزشمند',
          h: '<pre data-lang="ts"><code>// e2e/checkout.spec.ts\nimport { test, expect } from "@playwright/test";\n\ntest("کاربر می‌تواند محصول را به سبد اضافه کند", async ({ page }) =&gt; {\n  await page.goto("/products");\n  await page.getByRole("button", { name: "افزودن کتاب" }).click();\n  await expect(page.getByTestId("cart-count")).toHaveText("۱");\n\n  await page.getByRole("link", { name: "سبد خرید" }).click();\n  await expect(page.getByText("کتاب")).toBeVisible();\n});</code></pre>' +
            '<ul>' +
            '<li>E2E را برای مسیرهای حیاتی کسب‌وکار بنویس: ورود، ثبت‌نام، جستجو، خرید، پرداخت. نه برای هر دکمه.</li>' +
            '<li>Playwright چندمرورگری است (Chromium/Firefox/WebKit) و برای آماده شدن المان‌ها auto-wait دارد؛ انتخاب بین آن و Cypress را با نیاز تیم و تجربه‌ی واقعی بسنج، نه با ادعای سرعت مطلق.</li>' +
            '<li>تست‌های E2E را در CI روی هر PR یا حداقل قبل از انتشار اجرا کن؛ تست ناپایدار (flaky) را همان روز درست کن یا حذف کن.</li>' +
            '<li>trace و اسکرین‌شات شکست‌ها را ذخیره کن تا دیباگ راحت باشد.</li>' +
            '</ul>' +
            '<h3>چه چیزی را تست نکنیم؟</h3>' +
            '<p>جزئیات پیاده‌سازی، کتابخانه‌های بیرونی، و حالت‌هایی که منطق مهمی ندارند. پوشش ۱۰۰٪ هدف نیست؛ هدف اطمینان از رفتارهای مهم است. برای منطق پیچیده (محاسبه‌ی قیمت، دسترسی‌ها، تاریخ‌ها) تست دقیق بنویس؛ برای صفحه‌ی معرفی ساده وقت تلف نکن.</p>' +
            '<div class="callout tip"><span class="ci">🛠</span><div><b>الگوی AAA</b><p>هر تست سه بخش روشن داشته باشد: Arrange (آماده‌سازی)، Act (انجام کار)، Assert (بررسی نتیجه). یک تست = یک رفتار. اگر توضیح تست طولانی شد، احتمالاً دارد چند چیز را می‌سنجد.</p></div></div>'
        }
      ],
      quiz: {
        q: 'کدام تست با تغییر نام متغیرهای داخلی کامپوننت نباید بشکند؟',
        opts: ['تستی که state داخلی را با دسترسی مستقیم بررسی می‌کند', 'تستی که دکمه را با نقش و نام قابل دسترس پیدا می‌کند، کلیک می‌کند و پیام روی صفحه را بررسی می‌کند', 'تستی که کلاس CSS دقیق را چک می‌کند', 'تستی که snapshot از state و ساختار داخلی کامپوننت (نه خروجی قابل مشاهده برای کاربر) را مقایسه می‌کند'],
        a: 1,
        why: 'تست رفتار کاربر به پیاده‌سازی داخلی وابسته نیست و با refactorهای سالم (مثل تغییر نام متغیر داخلی) نمی‌شکند؛ تست‌هایی که به state داخلی، کلاس دقیق یا snapshot ساختار داخلی گره خورده‌اند با چنین تغییرهایی می‌شکنند، حتی وقتی رفتار کاربر هیچ تغییری نکرده است.'
      }
    }
  ]
});
