// Mawan EG Admin & Owner Panel (Lazy-Loaded ONLY for Owner/Manager — 0 KB cost for regular visitors!)
(function () {
  const ctx = window.__mawanCtx;
  if (!ctx) return;
  const {
    state, PRODUCTS, ARTICLES, fbDb, showToast, openModal, closeModal,
    syncLiveToFirebase, renderProducts, renderArticles, isPrimaryOwner,
    copyTextSafe, getExtraAdmins, saveExtraAdmins,
    applySitePalette, applySiteLayout, applySiteAnim
  } = ctx;

    (function initExtraAdminsUI() {
      // Sync extra admins from Firebase Firestore so added admins work on any device
      setTimeout(() => {
        try {
          if (typeof fbDb !== 'undefined' && fbDb) {
            fbDb.collection('mawan_live').doc('extra_admins').onSnapshot(doc => {
              if (doc.exists && doc.data() && doc.data().admins) {
                saveExtraAdmins(doc.data().admins);
              }
            });
          }
        } catch (e) {}
      }, 1500);

      function renderAdminsList() {
        const listEl = document.getElementById('owner-admins-list');
        if (!listEl) return;
        const ex = getExtraAdmins();
        const entries = Object.entries(ex);
        if (!entries.length) {
          listEl.innerHTML = '<div class="text-slate-400 text-center py-2">لا يوجد أدمن إضافيون حالياً.</div>';
          return;
        }
        listEl.innerHTML = entries.map(([em, info]) => `
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="font-black text-navy-900 dark:text-white truncate" dir="ltr">${em}</div>
              <div class="text-[11px] text-slate-500" dir="ltr">🛡️ مدير (بدون صلاحية المقالات/GitHub) • Pass: ${info.password}</div>
            </div>
            <button type="button" data-del-admin="${em}" class="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-500 font-extrabold hover:bg-rose-500/25 shrink-0">حذف</button>
          </div>
        `).join('');
      }

      document.getElementById('bar-admins-btn')?.addEventListener('click', () => {
        if (!isPrimaryOwner()) { showToast('هذه الصفحة متاحة للمالك فقط 🔒', 'error'); return; }
        document.getElementById('owner-fab-menu')?.classList.add('hidden');
        renderAdminsList();
        openModal('owner-admins-modal');
      });

      document.getElementById('owner-add-admin-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const em = (document.getElementById('oaa-admin-email')?.value || '').trim().toLowerCase();
        const pw = (document.getElementById('oaa-admin-pass')?.value || '').trim();
        if (!em || !em.includes('@') || pw.length < 6) {
          showToast('أدخل جيميلاً صحيحاً وباسورد 6 أحرف فأكثر', 'error');
          return;
        }
        const ex = getExtraAdmins();
        ex[em] = { email: em, password: pw, role: 'manager', addedAt: Date.now() };
        saveExtraAdmins(ex);
        // Also register in local accounts store so login works seamlessly
        try {
          const accs = JSON.parse(localStorage.getItem('mawan_registered_accounts_v1') || '{}');
          accs[em] = { fullName: 'إدارة موان', email: em, password: pw, isAdmin: true, updatedAt: Date.now() };
          localStorage.setItem('mawan_registered_accounts_v1', JSON.stringify(accs));
        } catch (err) {}
        try {
          if (typeof fbDb !== 'undefined' && fbDb) {
            await fbDb.collection('mawan_live').doc('extra_admins').set({ admins: ex }, { merge: true });
          }
        } catch (err) {}
        e.target.reset();
        renderAdminsList();
        showToast(`✓ تمت إضافة ${em} كأدمن بكلمة المرور المحددة!`, 'success');
      });

      document.getElementById('owner-admins-list')?.addEventListener('click', async (e) => {
        const del = e.target.closest('[data-del-admin]');
        if (!del) return;
        const em = del.dataset.delAdmin;
        const ex = getExtraAdmins();
        delete ex[em];
        saveExtraAdmins(ex);
        try {
          if (typeof fbDb !== 'undefined' && fbDb) {
            await fbDb.collection('mawan_live').doc('extra_admins').set({ admins: ex });
          }
        } catch (err) {}
        renderAdminsList();
        showToast(`تم حذف الأدمن ${em}`, 'info');
      });
    })();

    
    // ==================== DESIGN STUDIO + 25-CHAR SECRET SITEMAP MANAGER ====================
    (function initDesignStudioAndSitemap() {
      document.querySelectorAll('[data-set-layout]').forEach(btn => {
        btn.addEventListener('click', () => applySiteLayout(btn.dataset.setLayout, true));
      });
      document.querySelectorAll('[data-set-anim]').forEach(btn => {
        btn.addEventListener('click', () => applySiteAnim(btn.dataset.setAnim, true));
      });
      document.getElementById('design-publish-fb-btn')?.addEventListener('click', async () => {
        const payload = {
          palette: localStorage.getItem('mawan_site_palette') || 'orange-white',
          layout: localStorage.getItem('mawan_site_layout') || 'classic',
          anim: localStorage.getItem('mawan_site_anim') || 'smooth'
        };
        try {
          if (typeof fbDb !== 'undefined' && fbDb) {
            await fbDb.collection('mawan_live').doc('design_system').set(payload, { merge: true });
          }
        } catch (e) {}
        closeModal('owner-theme-modal');
        showToast('☁️ تم نشر التصميم الجديد لجميع زوار الموقع!', 'success');
      });
      setTimeout(() => {
        try {
          if (typeof fbDb !== 'undefined' && fbDb) {
            fbDb.collection('mawan_live').doc('design_system').onSnapshot(doc => {
              if (doc.exists && doc.data()) {
                const d = doc.data();
                if (d.palette) applySitePalette(d.palette, false);
                if (d.layout) applySiteLayout(d.layout, false);
                if (d.anim) applySiteAnim(d.anim, false);
              }
            });
          }
        } catch (e) {}
      }, 1500);

      // Sitemap.xml Manager (Unlocked ONLY with 25-char SHA-256 verified Secret Code!)
      const EXPECTED_HASH = '7f4480d1f94b55682d69b0856c820850e68f97e081355c0b2a4ce0db91e78f5c';
      async function sha256Hex(str) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      async function loadCurrentSitemap() {
        const box = document.getElementById('sm-xml-preview');
        if (!box) return;
        try {
          const r = await fetch('/sitemap.xml');
          if (r.ok) { box.value = await r.text(); return; }
        } catch (e) {}
        box.value = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://mawan-eg.com/</loc><lastmod>2026-12-06</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n</urlset>';
      }
      document.getElementById('bar-sitemap-btn')?.addEventListener('click', () => {
        if (!isPrimaryOwner()) { showToast('بوابة المقالات وsitemap.xml متاحة للمالك فقط 🔒', 'error'); return; }
        document.getElementById('owner-fab-menu')?.classList.add('hidden');
        document.getElementById('sm-gh-repo').value = localStorage.getItem('mawan_gh_repo') || 'rvinitapandram750-sys/mahjshdjx';
        const savedTok = localStorage.getItem('mawan_gh_token') || '';
        document.getElementById('sm-gh-token').value = savedTok;
        const det = document.getElementById('sm-gh-details');
        const pill = document.getElementById('sm-gh-status-pill');
        if (det) det.open = !savedTok;
        if (pill) {
          pill.textContent = savedTok ? 'محفوظ وجاهز ✅' : 'أدخل التوكن مرة واحدة';
          pill.className = savedTok ? 'px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 text-[10px]' : 'px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-600 text-[10px]';
        }
        openModal('owner-sitemap-modal');
      });
      document.getElementById('sm-unlock-btn')?.addEventListener('click', async () => {
        if (!isPrimaryOwner()) { showToast('للمالك فقط 🔒', 'error'); return; }
        const val = (document.getElementById('sm-secret-input')?.value || '').trim();
        const h = await sha256Hex(val);
        if (h === EXPECTED_HASH) {
          document.getElementById('sm-gate-box')?.classList.add('hidden');
          document.getElementById('sm-editor-box')?.classList.remove('hidden');
          await loadCurrentSitemap();
          showToast('🔓 تم التحقق من الكود السري وفتح بوابة المالك!', 'success');
        } else {
          showToast('❌ الكود السري غير صحيح — تأكد من الـ 25 رمزاً.', 'error');
        }
      });

      // Switch between Article Publisher, Sitemap XML, and Site Diagnostics tabs
      const tabArtBtn = document.getElementById('sm-tab-article-btn');
      const tabXmlBtn = document.getElementById('sm-tab-xml-btn');
      const tabDiagBtn = document.getElementById('sm-tab-diag-btn');
      const panelArt = document.getElementById('sm-panel-article');
      const panelXml = document.getElementById('sm-panel-xml');
      const panelDiag = document.getElementById('sm-panel-diag');
      function switchOwnerTab(active) {
        panelArt?.classList.toggle('hidden', active !== 'art');
        panelXml?.classList.toggle('hidden', active !== 'xml');
        panelDiag?.classList.toggle('hidden', active !== 'diag');
        if (tabArtBtn) tabArtBtn.className = active === 'art' ? 'py-2 px-1 rounded-lg bg-brand-500 text-white font-black' : 'py-2 px-1 rounded-lg text-slate-600 dark:text-slate-300 font-black';
        if (tabXmlBtn) tabXmlBtn.className = active === 'xml' ? 'py-2 px-1 rounded-lg bg-brand-500 text-white font-black' : 'py-2 px-1 rounded-lg text-slate-600 dark:text-slate-300 font-black';
        if (tabDiagBtn) tabDiagBtn.className = active === 'diag' ? 'py-2 px-1 rounded-lg bg-sky-600 text-white font-black' : 'py-2 px-1 rounded-lg text-slate-600 dark:text-slate-300 font-black';
      }
      tabArtBtn?.addEventListener('click', () => switchOwnerTab('art'));
      tabXmlBtn?.addEventListener('click', () => switchOwnerTab('xml'));
      tabDiagBtn?.addEventListener('click', () => switchOwnerTab('diag'));

      document.getElementById('sm-run-diag-btn')?.addEventListener('click', async () => {
        if (!isPrimaryOwner()) return;
        const outEl = document.getElementById('sm-diag-results');
        if (!outEl) return;
        outEl.classList.remove('hidden');
        outEl.innerHTML = '<div class="text-sky-400">⏳ جاري فحص كل الزراير والصور والصفحات...</div>';
        const logs = [];
        const addLog = (ok, msg) => logs.push(`<div class="${ok ? 'text-emerald-400' : 'text-rose-400'}">${ok ? '✅' : '❌'} ${msg}</div>`);

        // 1. Check modal close buttons
        const brokenCloses = [];
        document.querySelectorAll('[data-close-modal]').forEach(el => {
          const t = el.getAttribute('data-close-modal');
          if (t && !document.getElementById(t)) brokenCloses.push(t);
        });
        addLog(brokenCloses.length === 0, brokenCloses.length === 0 ? 'جميع أزرار إغلاق النوافذ سليمة' : `أزرار إغلاق مفقودة: ${brokenCloses.join(', ')}`);

        // 2. Check buttons without text/aria-label or empty href="#"
        let emptyHref = 0;
        document.querySelectorAll('a[href]').forEach(a => {
          const h = (a.getAttribute('href') || '').trim();
          if (h === '' || h === '#!') emptyHref++;
        });
        addLog(emptyHref === 0, emptyHref === 0 ? 'جميع الروابط (a[href]) صالحة' : `يوجد ${emptyHref} رابط فارغ`);

        // 3. Check all loaded images
        const brokenImgs = [];
        document.querySelectorAll('img').forEach(img => {
          if (img.complete && img.naturalWidth === 0) brokenImgs.push(img.getAttribute('src') || img.alt || 'صورة');
        });
        addLog(brokenImgs.length === 0, brokenImgs.length === 0 ? `جميع الصور (${document.querySelectorAll('img').length} صورة) تعمل بنجاح` : `صور لم تتحمل: ${brokenImgs.slice(0, 5).join(', ')}`);

        // 4. Check internal pages (404 check)
        const internalUrls = new Set(['/about.html', '/privacy.html', '/sitemap.xml', '/favicon-48.png']);
        document.querySelectorAll('a[href]').forEach(a => {
          const h = (a.getAttribute('href') || '').trim();
          if (h.startsWith('/') && !h.startsWith('//') && h.length > 1) internalUrls.add(h.split('#')[0]);
          else if (/^[a-zA-Z0-9_-]+\.html$/.test(h)) internalUrls.add('/' + h);
        });
        const brokenPages = [];
        for (const u of Array.from(internalUrls).slice(0, 20)) {
          try {
            const r = await fetch(u, { method: 'HEAD' });
            if (!r.ok) brokenPages.push(`${u} (${r.status})`);
          } catch (e) {
            brokenPages.push(`${u} (تعذر الوصول)`);
          }
        }
        addLog(brokenPages.length === 0, brokenPages.length === 0 ? `تم فحص ${Math.min(internalUrls.size, 20)} صفحة وملف داخلي — لا يوجد أي خطأ 404` : `صفحات غير موجودة: ${brokenPages.join(' | ')}`);

        // 5. Check Firebase, Lucide & GitHub config
        addLog(typeof fbDb !== 'undefined' && Boolean(fbDb), (typeof fbDb !== 'undefined' && fbDb) ? 'اتصال Firebase Firestore يعمل' : 'Firebase غير متصل');
        addLog(typeof lucide !== 'undefined', typeof lucide !== 'undefined' ? 'مكتبة الأيقونات (Lucide) تعمل' : 'مكتبة الأيقونات لم تتحمل');
        const ghRepo = (document.getElementById('sm-gh-repo')?.value || '').trim();
        const ghTok = (document.getElementById('sm-gh-token')?.value || '').trim();
        addLog(Boolean(ghRepo && ghTok), (ghRepo && ghTok) ? `ربط GitHub جاهز (${ghRepo})` : 'أدخل GitHub Token في الخانة أعلاه لإتمام الربط المباشر');

        outEl.innerHTML = logs.join('');
      });

      // AI Article Generator (calls /api/ai with instant structured Egyptian Arabic fallback)
      document.getElementById('sm-ai-gen-btn')?.addEventListener('click', async () => {
        const title = (document.getElementById('sm-art-title')?.value || '').trim();
        const bodyEl = document.getElementById('sm-art-body');
        if (!title) { showToast('اكتب عنوان المقال أولاً ثم اضغط توليد', 'error'); return; }
        const btn = document.getElementById('sm-ai-gen-btn');
        const orig = btn.textContent;
        btn.disabled = true; btn.textContent = '⏳ جاري كتابة المقال...';
        let generated = '';
        try {
          const res = await fetch('/api/ai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              prompt: `اكتب مقالاً احترافياً باللغة العربية الفصحى المبسطة لموقع موان لمواد البناء بالتجمع الخامس (mawan-eg.com) بعنوان: "${title}".\nالشروط: ابدأ السطور الرئيسية بـ # للعناوين، اذكر التوريد لمناطق التجمع الخامس (بيت الوطن، اللوتس، الأندلس، النرجس، جاردينيا، التجمع الأول)، ولا تضع أسعاراً ثابتة بل وجّه للتواصل اليومي، واختم بـ 3 أسئلة شائعة وإجاباتها.`
            })
          });
          if (res.ok) {
            const data = await res.json();
            if (data && data.reply && !/permission denied/i.test(data.reply)) generated = data.reply;
          }
        } catch (e) {}
        if (!generated) {
          generated = `# ${title}

يُعد موضوع ${title} من أكثر ما يبحث عنه أصحاب المشروعات والمهندسون والمقاولون في القاهرة الجديدة والتجمع الخامس لضمان أعلى جودة في التشوينات وسرعة التوريد لمواقع التنفيذ.

# مميزات التوريد المباشر من موان التجمع الخامس
نوفر في موان لمواد البناء توريداً يومياً مباشراً من المحاجر والكسارات المعتمدة إلى جميع أحياء التجمع الخامس (بيت الوطن، اللوتس، الأندلس، النرجس، جاردينيا، التجمع الأول، ومدينة نصر) بسيارات قلاب ومجهزة بمختلف الحمولات.

# معايير الجودة والالتزام بالمواصفات الهندسية
تخضع جميع الخامات لدينا (الرمل الخشن والناعم، الزلط الفينو والسن بمقاساته 1 و2 و6، والأسمنت والطوب) لفحص دقيق للنظافة وخلوها من الشوائب والأملاح بما يطابق اشتراطات الاستشاريين.

# الأسئلة الشائعة حول ${title}
س: هل الأسعار ثابتة يومياً؟
ج: تتحرك أسعار مواد البناء يومياً حسب تكلفة النقل والكمية المطلوبة ومكان الموقع، لذلك نقدم تسعيرة لحظية محدثة فور التواصل عبر الواتساب أو الهاتف.

س: ما هي مدة التوصيل داخل التجمع الخامس؟
ج: يتم التنسيق والتوريد الفوري في نفس اليوم أو حسب الجدول الزمني لموقعك بالتواصل المباشر مع إدارة الفروع.`;
        }
        if (bodyEl) bodyEl.value = generated;
        const slugEl = document.getElementById('sm-art-slug');
        if (slugEl && !slugEl.value.trim()) slugEl.value = `article-mawan-${Date.now().toString(36)}.html`;
        btn.disabled = false; btn.textContent = orig;
        showToast('✨ تم توليد المقال جاهزاً للنشر — راجعه واضغط نشر الآن!', 'success');
      });

      document.getElementById('sm-copy-gemini-prompt-btn')?.addEventListener('click', () => {
        const title = (document.getElementById('sm-art-title')?.value || 'مواد البناء في التجمع الخامس').trim();
        const prompt = `اكتب مقالاً طويلاً متوافقاً مع SEO باللغة العربية لموقع موان لمواد البناء (mawan-eg.com) بعنوان: "${title}".\n- ابدأ العناوين الفرعية بعلامة #\n- اذكر التوصيل لأحياء التجمع الخامس (بيت الوطن، اللوتس، الأندلس، النرجس، جاردينيا، التجمع الأول)\n- بدون أسعار ثابتة\n- اختم بـ 3 أسئلة شائعة وإجاباتها.`;
        copyTextSafe(prompt);
        window.open('https://gemini.google.com/', '_blank', 'noopener');
      });

      // Auto-suggest slug from title if slug is empty
      document.getElementById('sm-art-title')?.addEventListener('blur', () => {
        const slugEl = document.getElementById('sm-art-slug');
        if (slugEl && !slugEl.value.trim()) {
          slugEl.value = `article-mawan-${Date.now().toString(36)}.html`;
        }
      });

      async function fetchWithTimeout(url, opts = {}, ms = 15000) {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), ms);
        try {
          return await fetch(url, { ...opts, signal: ctrl.signal });
        } finally {
          clearTimeout(tid);
        }
      }
      async function ghPutFile(repo, token, path, content, message) {
        const apiUrl = `https://api.github.com/repos/${repo}/contents/${path}`;
        const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' };
        let sha = undefined;
        try {
          const gRes = await fetchWithTimeout(apiUrl, { headers }, 12000);
          if (gRes.ok) { const gj = await gRes.json(); sha = gj.sha; }
        } catch (e) {}
        const b64 = btoa(unescape(encodeURIComponent(content)));
        return fetchWithTimeout(apiUrl, { method: 'PUT', headers, body: JSON.stringify({ message, content: b64, sha }) }, 15000);
      }

      function buildMawanArticleHtml(title, slug, rawBody) {
        const today = new Date().toISOString().slice(0, 10);
        const safeTitle = title.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const lines = rawBody.split(/\n+/).map(s => s.trim()).filter(Boolean);
        const descText = (lines[0] || safeTitle).replace(/"/g, '&quot;').slice(0, 155);
        const bodyHtml = lines.map(line => {
          const esc = line.replace(/</g, '&lt;').replace(/>/g, '&gt;');
          if (esc.startsWith('#')) {
            return `<h2 class="text-xl font-black text-navy-900 mt-6 mb-2">${esc.replace(/^#+\s*/, '')}</h2>`;
          }
          return `<p class="text-slate-700 leading-8 mb-4">${esc}</p>`;
        }).join('\n        ');

        return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle} | موان التجمع الخامس</title>
  <meta name="description" content="${descText}" />
  <link rel="canonical" href="https://mawan-eg.com/${slug}" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />
  <link rel="icon" href="/favicon.ico" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',sans-serif;background:#f8fafc;color:#0f172a}</style>
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "datePublished": today,
    "dateModified": today,
    "author": { "@type": "Organization", "name": "موان لمواد البناء - التجمع الخامس" },
    "publisher": { "@type": "Organization", "name": "موان EG", "url": "https://mawan-eg.com" }
  })}</script>
</head>
<body class="min-h-screen flex flex-col">
  <header class="bg-slate-900 text-white py-4 px-4 shadow">
    <div class="max-w-4xl mx-auto flex items-center justify-between gap-3">
      <a href="/" class="text-lg font-black text-orange-400">موان التجمع الخامس | mawan-eg.com</a>
      <a href="/" class="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-black">🏠 الرئيسية</a>
    </div>
  </header>
  <main class="max-w-4xl mx-auto w-full flex-1 px-4 py-8">
    <article class="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10">
      <div class="text-xs font-bold text-orange-600 mb-2">📅 نُشر في ${today} • التجمع الخامس والقاهرة الجديدة</div>
      <h1 class="text-2xl md:text-3xl font-black text-slate-900 mb-6 leading-snug">${safeTitle}</h1>
      <div class="prose max-w-none text-base">
        ${bodyHtml}
      </div>
      <div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
        <span>✍️ <b>إعداد ومراجعة:</b> فريق موان الهندسي — التجمع الخامس</span>
        <span>🛡️ <b>مصدر رسمي:</b> <a href="/about.html" class="text-orange-600 font-bold">عن موان</a> • <a href="/privacy.html" class="text-orange-600 font-bold">سياسة الخصوصية</a></span>
      </div>
      <div class="mt-6 p-5 rounded-2xl bg-orange-50 border border-orange-200 space-y-3">
        <div class="font-black text-slate-900">📞 اطلب تسعيرة اليوم والتوصيل الفوري لموقعك:</div>
        <div class="grid sm:grid-cols-3 gap-2 text-xs font-black">
          <a href="https://wa.me/201025967695" class="py-3 px-4 rounded-xl bg-emerald-600 text-white text-center">واتساب محمود (جاردينيا والتجمع الأول)</a>
          <a href="https://wa.me/201116111398" class="py-3 px-4 rounded-xl bg-orange-600 text-white text-center">واتساب محمود (التجمع الخامس)</a>
          <a href="https://wa.me/201033679002" class="py-3 px-4 rounded-xl bg-slate-900 text-white text-center">واتساب شعبان (التجمع الخامس)</a>
        </div>
      </div>
    </article>
  </main>
  <footer class="bg-slate-900 text-slate-400 text-center py-4 text-xs">جميع الحقوق محفوظة © موان لمواد البناء — التجمع الخامس | <a href="/about.html" class="text-orange-400">من نحن</a> • <a href="/privacy.html" class="text-orange-400">الخصوصية</a></footer>
</body>
</html>`;
      }

      let lastPublishedUrl = '';
      document.getElementById('sm-publish-article-btn')?.addEventListener('click', async () => {
        if (!isPrimaryOwner()) return;
        const repo = (document.getElementById('sm-gh-repo')?.value || 'rvinitapandram750-sys/mahjshdjx').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/^\/+|\/+$/g, '');
        const token = (document.getElementById('sm-gh-token')?.value || '').trim();
        const title = (document.getElementById('sm-art-title')?.value || '').trim();
        let slug = (document.getElementById('sm-art-slug')?.value || '').trim().replace(/^\/+/, '').replace(/\s+/g, '-');
        const body = (document.getElementById('sm-art-body')?.value || '').trim();
        if (!repo || !token) { showToast('أدخل اسم المستودع (owner/repo) والتوكن أولاً', 'error'); return; }
        if (!title || !body) { showToast('اكتب عنوان المقال ونصه أولاً', 'error'); return; }
        if (!slug) slug = `article-mawan-${Date.now().toString(36)}.html`;
        if (!slug.endsWith('.html')) slug += '.html';
        document.getElementById('sm-art-slug').value = slug;
        localStorage.setItem('mawan_gh_repo', repo);
        localStorage.setItem('mawan_gh_token', token);

        const btn = document.getElementById('sm-publish-article-btn');
        const origTxt = btn.textContent;
        btn.disabled = true; btn.textContent = '⏳ جاري الرفع على GitHub وتحديث sitemap.xml...';
        try {
          btn.textContent = '⏳ (1/2) جاري رفع صفحة المقال على GitHub...';
          const html = buildMawanArticleHtml(title, slug, body);
          const artRes = await ghPutFile(repo, token, slug, html, `Publish article: ${slug}`);
          if (!artRes.ok) {
            const errTxt = artRes.status === 401 ? 'التوكن منتهي أو غير صحيح (401) — اعمل Token جديد من GitHub' : `فشل الرفع على GitHub (${artRes.status})`;
            throw new Error(errTxt);
          }

          btn.textContent = '⏳ (2/2) جاري تحديث sitemap.xml...';
          const box = document.getElementById('sm-xml-preview');
          const fullUrl = `https://mawan-eg.com/${slug}`;
          const today = new Date().toISOString().slice(0, 10);
          const line = `  <url><loc>${fullUrl}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.90</priority></url>`;
          if (box && !box.value.includes(fullUrl)) {
            box.value = box.value.includes('</urlset>') ? box.value.replace('</urlset>', line + '\n</urlset>') : (box.value + '\n' + line);
          }
          const smRes = await ghPutFile(repo, token, 'sitemap.xml', box ? box.value : '', `Update sitemap.xml with ${slug}`);
          if (!smRes.ok) throw new Error(`تم رفع المقال لكن تعذّر تحديث sitemap.xml (${smRes.status})`);

          // Add article card to live site (non-blocking Firebase sync so button NEVER hangs!)
          if (document.getElementById('sm-art-add-home')?.checked) {
            const excerpt = body.split(/\n+/)[0]?.slice(0, 140) || title;
            ARTICLES.unshift({
              id: `art-${Date.now()}`,
              group: 'تأسيس',
              title,
              category: 'أدلة موان التجمع الخامس',
              readTime: '3 دقائق',
              img: '101714.webp',
              excerpt,
              summary: excerpt,
              url: `/${slug}`,
              content: body
            });
            try { renderArticles(); } catch (e) {}
            try { syncLiveToFirebase(false).catch(() => {}); } catch (e) {}
          }

          lastPublishedUrl = fullUrl;
          document.getElementById('sm-published-url').textContent = fullUrl;
          document.getElementById('sm-publish-success')?.classList.remove('hidden');
          showToast('🚀 تم نشر المقال + تحديث sitemap.xml على GitHub بنجاح!', 'success');
        } catch (err) {
          const msg = err?.name === 'AbortError' ? 'انتهت مهلة الاتصال بـ GitHub — تأكد من الإنترنت وحاول مرة أخرى' : (err.message || 'تأكد من التوكن وصلاحية repo على GitHub');
          showToast(msg, 'error');
        } finally {
          btn.disabled = false; btn.textContent = origTxt;
        }
      });

      document.getElementById('sm-gsc-inspect-btn')?.addEventListener('click', () => {
        if (lastPublishedUrl) copyTextSafe(lastPublishedUrl);
        window.open('https://search.google.com/search-console', '_blank', 'noopener');
      });

      document.getElementById('sm-add-url-btn')?.addEventListener('click', () => {
        const inp = document.getElementById('sm-new-url');
        const box = document.getElementById('sm-xml-preview');
        let slug = (inp?.value || '').trim().replace(/^\/+/, '');
        if (!slug || !box) return;
        const fullUrl = slug.startsWith('http') ? slug : `https://mawan-eg.com/${slug}`;
        const today = new Date().toISOString().slice(0, 10);
        const line = `  <url><loc>${fullUrl}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.90</priority></url>`;
        box.value = box.value.includes('</urlset>') ? box.value.replace('</urlset>', line + '\n</urlset>') : (box.value + '\n' + line);
        inp.value = '';
        showToast('✓ تمت إضافة الرابط داخل sitemap.xml', 'success');
      });
      document.getElementById('sm-refresh-dates-btn')?.addEventListener('click', () => {
        const box = document.getElementById('sm-xml-preview');
        if (!box) return;
        const today = new Date().toISOString().slice(0, 10);
        box.value = box.value.replace(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
        showToast(`📅 تم تحديث كل التواريخ إلى ${today}`, 'success');
      });
      document.getElementById('sm-copy-btn')?.addEventListener('click', () => {
        copyTextSafe(document.getElementById('sm-xml-preview')?.value || '');
      });
      document.getElementById('sm-download-btn')?.addEventListener('click', () => {
        const blob = new Blob([document.getElementById('sm-xml-preview')?.value || ''], { type: 'application/xml' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'sitemap.xml'; a.click();
      });
      document.getElementById('sm-gh-push-btn')?.addEventListener('click', async () => {
        const repo = (document.getElementById('sm-gh-repo')?.value || 'rvinitapandram750-sys/mahjshdjx').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/^\/+|\/+$/g, '');
        const token = (document.getElementById('sm-gh-token')?.value || '').trim();
        const content = document.getElementById('sm-xml-preview')?.value || '';
        if (!repo || !token) { showToast('أدخل اسم المستودع والتوكن أولاً', 'error'); return; }
        localStorage.setItem('mawan_gh_repo', repo);
        localStorage.setItem('mawan_gh_token', token);
        try {
          const pRes = await ghPutFile(repo, token, 'sitemap.xml', content, 'Update sitemap.xml from Mawan Admin');
          if (pRes.ok) showToast('🚀 تم رفع sitemap.xml إلى GitHub مباشرة!', 'success');
          else showToast('تعذّر الرفع على GitHub — تأكد من التوكن وصلاحية repo', 'error');
        } catch (err) { showToast('خطأ في الاتصال بـ GitHub API', 'error'); }
      });
    })();


})();
