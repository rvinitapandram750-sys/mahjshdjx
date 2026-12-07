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

// Auto-connect Ahmed Naser CV & new article into index.html with ZERO edits to index.html
(function connectAhmedNaserAndArticle() {
  function run() {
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
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();

// Auto-load mawan-keepalive.js (Zero-reload & Exact Scroll Restore)
(function loadMawanKeepAlive() {
  if (document.getElementById('mawan-keepalive-script')) return;
  var s = document.createElement('script');
  s.id = 'mawan-keepalive-script';
  s.src = 'mawan-keepalive.js?v=20261207ka';
  s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();
