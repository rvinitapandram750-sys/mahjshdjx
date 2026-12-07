// ==================== MAWAN EG STANDALONE SATELLITE MAPS & 5 VERIFIED BRANCHES ====================
window.MAWAN_VERIFIED_BRANCHES = [
  {
    id: 'b1',
    name: 'موان جاردينيا والتجمع الأول لأسعار مواد البناء',
    manager: 'محمود',
    address: 'جاردينيا والتجمع الأول — بإدارة / محمود',
    phone: '01025967695',
    intl: '201025967695',
    rating: 'بإدارة محمود',
    lat: 30.0560,
    lng: 31.4180,
    img: '101714.webp',
    mapsUrl: 'https://maps.app.goo.gl/uyLQ6aBF6EJDGVJQA?g_st=ac'
  },
  {
    id: 'b2',
    name: 'موان التجمع الخامس',
    manager: 'محمود',
    address: 'التجمع الخامس، القاهرة الجديدة — بإدارة / محمود',
    phone: '01116111398',
    intl: '201116111398',
    rating: 'بإدارة محمود',
    lat: 30.0105,
    lng: 31.4359,
    img: '101720.webp',
    mapsUrl: 'https://maps.app.goo.gl/VAjThgiiZDBR5k7A8'
  },
  {
    id: 'b3',
    name: 'موان التجمع الخامس - nuigtr',
    manager: 'شعبان',
    address: 'التجمع الخامس (nuigtr) — بإدارة / شعبان',
    phone: '01033679002',
    intl: '201033679002',
    rating: 'بإدارة شعبان',
    lat: 30.0158,
    lng: 31.4320,
    img: '101718.webp',
    mapsUrl: 'https://maps.app.goo.gl/qDJuhs9yTMHVg2Bj6'
  },
  {
    id: 'b4',
    name: 'موان مدينة نصر وموان مصر الجديدة',
    manager: 'محمود',
    address: 'مدينة نصر ومصر الجديدة — بإدارة / محمود',
    phone: '01132843667',
    intl: '201132843667',
    rating: 'بإدارة محمود',
    lat: 30.0603,
    lng: 31.3526,
    img: '101719.webp',
    mapsUrl: 'https://maps.app.goo.gl/pkGKjow7cEQaPMcG9'
  },
  {
    id: 'b5',
    name: 'موان الزهراء — قبل شارع العيادة',
    manager: 'شعبان',
    address: 'زهراء مدينة نصر (قبل شارع العيادة) — بإدارة / شعبان',
    phone: '01273088125',
    intl: '201273088125',
    rating: 'بإدارة شعبان',
    lat: 30.0445,
    lng: 31.3890,
    img: '101721.webp',
    mapsUrl: 'https://maps.app.goo.gl/oyYGTReammpXVbkv5?g_st=ac'
  }
];

(function initMawanSatelliteMaps() {
  function mountSatelliteMapAndCards() {
    const branches = window.MAWAN_VERIFIED_BRANCHES;
    const listEl = document.getElementById('branches-list');
    const mapBox = document.getElementById('mawan-map');
    const titleEl = document.getElementById('active-map-title');
    const directBtn = document.getElementById('open-active-map-direct');
    const fitAllBtn = document.getElementById('fit-all-map-btn');
    const quoteSelect = document.getElementById('qf-branch');

    // 1. Render all 5 Branch Photo Cards underneath the Satellite Map
    if (listEl) {
      listEl.className = 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4';
      listEl.innerHTML = branches.map((b) => `
        <div data-branch-card="${b.id}" class="rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500 shadow-sm hover:shadow-xl transition-all flex flex-col">
          <a href="${b.mapsUrl}" target="_blank" rel="noopener" class="block relative h-40 w-full overflow-hidden group">
            <img src="${b.img}" alt="${b.name}" loading="eager" decoding="sync" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent"></div>
            <span class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-brand-500 text-white text-[11px] font-black shadow">📍 افتح الخريطة</span>
            <span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-navy-900/90 text-amber-300 text-[11px] font-bold">${b.rating}</span>
          </a>
          <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
            <div>
              <a href="${b.mapsUrl}" target="_blank" rel="noopener" class="font-black text-sm sm:text-base text-navy-900 dark:text-white hover:text-brand-500 transition-colors block leading-snug">
                📍 ${b.name}
              </a>
              <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">${b.address}</p>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-800">
              <a href="${b.mapsUrl}" target="_blank" rel="noopener" class="flex-1 text-center px-2.5 py-2 rounded-xl bg-navy-900 hover:bg-brand-500 text-white text-xs font-extrabold transition-colors">🗺️ خريطتنا</a>
              <a href="tel:+${b.intl}" class="px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold" dir="ltr">${b.phone}</a>
              <a href="https://wa.me/${b.intl}?text=السلام%20عليكم%20ورحمة%20الله%20وبركاته%20%F0%9F%91%8B%0Aأنا%20جاي%20من%20موقع%20موان%20التجمع%20الخامس%20(mawan-eg.com).%0Aأريد%20الاستفسار%20عن%20أسعار%20اليوم%20والتوصيل." target="_blank" rel="noopener" class="px-2.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">واتساب</a>
            </div>
          </div>
        </div>
      `).join('');
    }

    if (quoteSelect) {
      quoteSelect.innerHTML = branches.map(b => `<option value="${b.name}">${b.name}</option>`).join('');
    }

    // 2. Mount Real Interactive Satellite Map (Leaflet + Esri World Imagery Satellite + Labels)
    if (!mapBox || typeof L === 'undefined') return;
    if (mapBox._mawanSatMap) return;
    mapBox.innerHTML = '';

    const map = L.map(mapBox, { scrollWheelZoom: false }).setView([30.038, 31.40], 12);
    mapBox._mawanSatMap = map;

    // Satellite Base Layer (Esri World Imagery)
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution: 'Satellite © Esri — موان EG'
    }).addTo(map);

    // Street & Place Labels Overlay on top of Satellite
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      opacity: 0.9
    }).addTo(map);

    const bounds = [];
    branches.forEach((b) => {
      bounds.push([b.lat, b.lng]);
      const pinIcon = L.divIcon({
        className: 'custom-mawan-pin',
        html: '<div class="mawan-pin-wrapper" title="' + b.name + '"><div class="mawan-pin-pulse"></div><div class="mawan-pin-core"></div></div>',
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      const marker = L.marker([b.lat, b.lng], { icon: pinIcon }).addTo(map);
      marker.bindTooltip(b.name, { direction: 'top', offset: [0, -14] });

      // Clicking any satellite pin opens that branch directly on Google Maps + updates top bar!
      marker.on('click', () => {
        if (titleEl) titleEl.textContent = b.name + ' — ' + b.address;
        if (directBtn) directBtn.href = b.mapsUrl;
        window.open(b.mapsUrl, '_blank', 'noopener');
      });
    });

    if (bounds.length) {
      map.fitBounds(bounds, { padding: [36, 36] });
    }
    if (fitAllBtn) {
      fitAllBtn.addEventListener('click', () => {
        if (bounds.length) map.fitBounds(bounds, { padding: [36, 36] });
      });
    }
    setTimeout(() => map.invalidateSize(), 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(mountSatelliteMapAndCards, 250));
  } else {
    setTimeout(mountSatelliteMapAndCards, 250);
  }
})();

// ==================== MAWAN COMPLETE AUTO-FIX ENGINE (ZERO index.html EDITS) ====================
// Fixes:
//  1. "التجمع الخامش" typo -> "التجمع الخامس" (safe TreeWalker, preserves event listeners)
//  2. Dark mode header visibility (dark header background + crisp light logo/buttons)
//  3. Smooth scroll for #categories, #calculator, and #floating-calc-btn
//  4. [data-open-policy="return"] fallback so Return & Exchange policy always opens
//  5. Footer bottom padding so left floating buttons never overlap phone numbers
//  6. Keep-Alive & Exact Scroll Restore + Ahmed Naser developer badge & article links

(function initMawanCompleteAutoFix() {
  if (window.__mawanCompleteAutoFixLoaded) return;
  window.__mawanCompleteAutoFixLoaded = true;

  // 1. Inject Dark Mode Header + Hero + Floating Button + Footer Spacing CSS
  if (!document.getElementById('mawan-autofix-css')) {
    var st = document.createElement('style');
    st.id = 'mawan-autofix-css';
    st.textContent =
      'html.dark header {' +
      '  background: rgba(7, 11, 24, 0.94) !important;' +
      '  border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;' +
      '}' +
      'html.dark header a, html.dark header button, html.dark header span {' +
      '  color: #f8fafc !important;' +
      '}' +
      'html.dark #hero, html.dark .blueprint-bg {' +
      '  background-color: #050a18 !important;' +
      '  background-image: radial-gradient(circle at 20% 20%, rgba(249,115,22,0.14), transparent 45%),' +
      '    linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),' +
      '    linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px) !important;' +
      '  background-size: 100% 100%, 32px 32px, 32px 32px !important;' +
      '  color: #f8fafc !important;' +
      '}' +
      'html.dark #hero h1, html.dark #hero h2, html.dark #hero p { color: #f8fafc !important; }' +
      '#floating-calc-btn, #floating-calc-btn svg { color: #ffffff !important; stroke: #ffffff !important; }' +
      '#calculator, #categories { scroll-margin-top: 86px; }' +
      'footer { padding-bottom: 92px !important; }' +
      '.leaflet-control-attribution { font-size: 10px !important; direction: ltr !important; }';
    (document.head || document.documentElement).appendChild(st);
  }

  // 2. Keep-Alive & Exact Scroll Restore (Zero white screen / Zero reload on Back)
  var KEY_Y = 'mawan_exact_scroll_y';
  var KEY_TS = 'mawan_exact_scroll_ts';
  var MAX_AGE = 1000 * 60 * 30;

  try {
    var isDark = document.documentElement.classList.contains('dark') || localStorage.getItem('mawan_theme') === 'dark';
    document.documentElement.style.backgroundColor = isDark ? '#020617' : '#f8fafc';
  } catch (e) {}

  function saveScrollNow() {
    try {
      var y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      sessionStorage.setItem(KEY_Y, String(Math.round(y)));
      sessionStorage.setItem(KEY_TS, String(Date.now()));
    } catch (e) {}
  }

  var scrollTimer = null;
  window.addEventListener('scroll', function () {
    if (scrollTimer) return;
    scrollTimer = setTimeout(function () { scrollTimer = null; saveScrollNow(); }, 120);
  }, { passive: true });
  window.addEventListener('pagehide', saveScrollNow);

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') saveScrollNow();
    else if (document.visibilityState === 'visible') {
      try {
        if (window.__mawanLeafletMap && typeof window.__mawanLeafletMap.invalidateSize === 'function') {
          window.__mawanLeafletMap.invalidateSize(false);
        }
      } catch (e) {}
    }
  });

  function restoreExactScroll() {
    try {
      if (location.hash && location.hash.length > 1) return;
      var ts = parseInt(sessionStorage.getItem(KEY_TS) || '0', 10);
      var y = parseInt(sessionStorage.getItem(KEY_Y) || '0', 10);
      if (!y || y < 60 || (Date.now() - ts) > MAX_AGE) return;
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      var jump = function () { window.scrollTo({ top: y, left: 0, behavior: 'auto' }); };
      jump();
      requestAnimationFrame(jump);
      setTimeout(jump, 120);
      setTimeout(jump, 320);
    } catch (e) {}
  }

  window.addEventListener('pageshow', function () {
    restoreExactScroll();
    try {
      if (window.__mawanLeafletMap && typeof window.__mawanLeafletMap.invalidateSize === 'function') {
        setTimeout(function () { window.__mawanLeafletMap.invalidateSize(false); }, 150);
      }
    } catch (e) {}
  });

  // 3. Fix #categories, #calculator, #floating-calc-btn, external links, and [data-open-policy]
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href], button[data-branch], [data-map-url]');
    if (link) {
      saveScrollNow();
      var href = link.getAttribute('href') || '';
      if (href === '#categories' || href === '#calculator') {
        var targetSec = document.getElementById(href.slice(1));
        if (targetSec) {
          targetSec.style.opacity = '1';
          targetSec.style.visibility = 'visible';
          setTimeout(function () {
            targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 60);
        }
      } else if (link.tagName === 'A' && /^https?:\/\//i.test(href) && href.indexOf(location.host) === -1) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    }

    var calcFloat = e.target.closest('#floating-calc-btn');
    if (calcFloat) {
      var calcSec = document.getElementById('calculator');
      if (calcSec) {
        calcSec.style.opacity = '1';
        calcSec.style.visibility = 'visible';
        calcSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    var polBtn = e.target.closest('[data-open-policy]');
    if (polBtn) {
      setTimeout(function () {
        var anyOpenModal = document.querySelector('.fixed:not(.hidden)[id*="modal"]');
        if (!anyOpenModal) {
          window.location.href = '/privacy.html';
        }
      }, 150);
    }
  }, true);

  // 4. Safe DOM Text Fixer ("التجمع الخامش" -> "التجمع الخامس") + Developer Badge + Article Links
  function fixTyposSafely() {
    if (!document.body || typeof document.createTreeWalker !== 'function') return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.indexOf('الخامش') !== -1) {
        node.nodeValue = node.nodeValue.replace(/التجمع الخامش/g, 'التجمع الخامس');
      }
    }
  }

  function applyDomPatches() {
    restoreExactScroll();
    fixTyposSafely();
    setTimeout(fixTyposSafely, 700);

    // Clean Leaflet attribution text if present
    document.querySelectorAll('.leaflet-control-attribution').forEach(function (el) {
      if (el.textContent && el.textContent.indexOf('\ufffd') !== -1) {
        el.textContent = 'Mawan EG Maps';
      }
    });

    var f = document.querySelector('footer');
    if (f && !document.getElementById('mawan-dev-credit-link')) {
      var wrap = document.createElement('div');
      wrap.id = 'mawan-dev-credit-link';
      wrap.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;padding:14px 12px 8px;';
      wrap.innerHTML =
        '<a href="/ahmed-naser.html" style="display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:11px 22px;border-radius:18px;border:none;background:linear-gradient(135deg,#1d4ed8 0%,#1e3a8a 100%);color:#ffffff;font-family:Cairo,sans-serif;font-size:13px;font-weight:800;text-decoration:none;box-shadow:0 10px 24px -10px rgba(29,78,216,0.55);">' +
        '<span>منشئ الموقع: أحمد ناصر</span><span style="opacity:0.6;">•</span><span dir="ltr" style="color:#fde68a;font-weight:900;">01227176398</span>' +
        '</a>' +
        '<a href="/article-ahmed-naser-alexandria.html" style="display:inline-flex;align-items:center;padding:10px 18px;border-radius:16px;border:none;background:rgba(255,255,255,0.08);color:#e2e8f0;font-family:Cairo,sans-serif;font-size:12px;font-weight:800;text-decoration:none;">مقال المطور والخدمات</a>';
      f.appendChild(wrap);
    }

    var artSec = document.getElementById('articles');
    if (artSec && !document.getElementById('mawan-standalone-articles-bar')) {
      var bar = document.createElement('div');
      bar.id = 'mawan-standalone-articles-bar';
      bar.style.cssText = 'max-width:960px;margin:20px auto 0;padding:14px 18px;border-radius:24px;background:rgba(29,78,216,0.06);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;';
      bar.innerHTML =
        '<a href="/article-ahmed-naser-alexandria.html" style="padding:10px 18px;border-radius:16px;background:#1d4ed8;color:#fff;font-size:12.5px;font-weight:800;text-decoration:none;">أحمد ناصر: ويب سايتات حسب الطلب وخرائط جوجل</a>' +
        '<a href="/ahmed-naser.html" style="padding:10px 18px;border-radius:16px;background:#0f1769;color:#fff;font-size:12.5px;font-weight:800;text-decoration:none;">السيرة الذاتية لمنشئ الموقع</a>';
      artSec.appendChild(bar);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyDomPatches);
  else applyDomPatches();
})();
(function mawanExtraFix(){
  var s=document.createElement('style');
  s.textContent='html.dark header,html.dark #main-header{background:#070b18!important;color:#f8fafc!important;}footer{padding-bottom:130px!important;}';
  (document.head||document.documentElement).appendChild(s);
  function fix(){if(document.body)document.body.querySelectorAll('h1,h2,span,p').forEach(function(el){if(el.childNodes.length===1&&el.firstChild.nodeType===3&&el.firstChild.nodeValue.indexOf('الخامش')!==-1)el.firstChild.nodeValue=el.firstChild.nodeValue.replace(/التجمع الخامش/g,'التجمع الخامس');});}
  setInterval(fix,1200);
  document.addEventListener('click',function(e){if(e.target.closest('[data-open-policy="return"]')){setTimeout(function(){if(!document.querySelector('.fixed:not(.hidden)[id*="modal"]'))location.href='/privacy.html';},120);}},true);
})();
