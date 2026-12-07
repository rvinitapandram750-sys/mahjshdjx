// ==================== MAWAN ZERO-RELOAD & EXACT SCROLL RESTORE (STANDALONE) ====================
// Prevents white-screen flashes, keeps index.html loaded in memory, and returns visitors
// to the exact scroll position after visiting Google Maps, branches, or external links.

(function initMawanKeepAlive() {
  if (window.__mawanKeepAliveLoaded) return;
  window.__mawanKeepAliveLoaded = true;

  var KEY_Y = 'mawan_exact_scroll_y';
  var KEY_TS = 'mawan_exact_scroll_ts';
  var MAX_AGE_MS = 1000 * 60 * 30; // 30 minutes

  // 1. Prevent white screen flash on load / back navigation by matching background immediately
  try {
    var isDark = document.documentElement.classList.contains('dark') ||
      localStorage.getItem('mawan_theme') === 'dark';
    document.documentElement.style.backgroundColor = isDark ? '#020617' : '#f8fafc';
  } catch (e) {}

  // 2. Save exact scroll position continuously & right before leaving any link
  var saveTimer = null;
  function saveScrollNow() {
    try {
      var y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      sessionStorage.setItem(KEY_Y, String(Math.round(y)));
      sessionStorage.setItem(KEY_TS, String(Date.now()));
    } catch (e) {}
  }

  window.addEventListener('scroll', function () {
    if (saveTimer) return;
    saveTimer = setTimeout(function () {
      saveTimer = null;
      saveScrollNow();
    }, 120);
  }, { passive: true });

  window.addEventListener('pagehide', saveScrollNow);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      saveScrollNow();
    } else if (document.visibilityState === 'visible') {
      // Refresh map tiles silently without reloading page
      try {
        if (window.__mawanLeafletMap && typeof window.__mawanLeafletMap.invalidateSize === 'function') {
          window.__mawanLeafletMap.invalidateSize(false);
        }
      } catch (e) {}
    }
  });

  // 3. Keep index.html alive in memory when opening Google Maps / WhatsApp / external links
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href], button[data-branch], [data-map-url]');
    if (!link) return;
    saveScrollNow();

    if (link.tagName === 'A') {
      var href = link.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href) && href.indexOf(location.host) === -1) {
        // Open external links (Google Maps, WhatsApp) in a separate tab so main site never unloads or flashes white
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    }
  }, true);

  // 4. Restore exact scroll spot on Back / Return (and override browser jump-to-top)
  function restoreExactScroll() {
    try {
      if (location.hash && location.hash.length > 1) return;
      var ts = parseInt(sessionStorage.getItem(KEY_TS) || '0', 10);
      var y = parseInt(sessionStorage.getItem(KEY_Y) || '0', 10);
      if (!y || y < 60 || (Date.now() - ts) > MAX_AGE_MS) return;

      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }

      var jump = function () {
        window.scrollTo({ top: y, left: 0, behavior: 'auto' });
      };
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreExactScroll);
  } else {
    restoreExactScroll();
  }
})();
