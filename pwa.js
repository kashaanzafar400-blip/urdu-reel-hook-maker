// HookBanao PWA: service worker registration + "App install karo" button.
(function () {
  'use strict';
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
  // Separate install accounting in Google Analytics (added 2026-12-22 at Kashan's request):
  // "app_install" = the app was installed, "app_launch" = opened from the home-screen app.
  function track(name) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, { event_category: 'pwa' }); } catch (e) {}
  }
  window.addEventListener('appinstalled', function () { track('app_install'); });
  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (standalone) {
    try {
      if (!sessionStorage.getItem('hb-app-launch-counted')) {
        sessionStorage.setItem('hb-app-launch-counted', '1');
        track('app_launch');
      }
    } catch (e) { track('app_launch'); }
    return; // already installed / running as app
  }
  var dismissedAt = 0;
  try { dismissedAt = +localStorage.getItem('hb-install-dismissed') || 0; } catch (e) {}
  if (Date.now() - dismissedAt < 14 * 24 * 60 * 60 * 1000) return;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  var deferred = null;
  var bar = null;
  var copied = false;
  try { copied = sessionStorage.getItem('hb-copied') === '1'; } catch (e) {}
  function showBar(onInstall) {
    if (bar) return;
    bar = document.createElement('div');
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'HookBanao app install');
    bar.style.cssText = 'animation:hb-slide-up .55s cubic-bezier(.2,1.4,.4,1) both;position:fixed;left:14px;right:14px;bottom:14px;z-index:60;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 16px;border-radius:20px;background:rgba(255,255,255,.92);backdrop-filter:blur(14px);border:1px solid rgba(124,58,237,.25);box-shadow:0 18px 45px rgba(190,24,93,.28);font-family:inherit;max-width:560px;margin:0 auto';
    bar.innerHTML =
      '<div style="flex:1;min-width:0"><b style="display:block;font-size:15px;color:#241036">📱 HookBanao App</b>' +
      '<span style="display:block;font-size:12.5px;font-weight:700;color:#6b5583">Phone par app ki tarah install karo, ek tap mein khulega</span></div>' +
      '<style>@keyframes hb-slide-up{from{transform:translateY(90px);opacity:0}to{transform:translateY(0);opacity:1}}@keyframes hb-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}#hb-install-btn{animation:hb-pulse 1.8s ease-in-out infinite}</style>' +
      '<button type="button" id="hb-install-btn" style="border:0;cursor:pointer;font:inherit;font-weight:900;color:#fff;background:linear-gradient(92deg,#ff7a18,#ff2e88 48%,#7c3aed);padding:12px 16px;border-radius:14px;white-space:nowrap">App install karo</button>' +
      '<button type="button" id="hb-install-x" aria-label="Band karo" style="border:0;cursor:pointer;background:transparent;font-size:18px;color:#6b5583;padding:6px">✕</button>';
    document.body.appendChild(bar); track('install_prompt_shown');
    document.getElementById('hb-install-btn').addEventListener('click', onInstall);
    document.getElementById('hb-install-x').addEventListener('click', function () {
      track('install_prompt_dismissed'); try { localStorage.setItem('hb-install-dismissed', String(Date.now())); } catch (e) {}
      bar.remove(); bar = null;
    });
  }
  function showInstallBar() {
    if (isIOS) {
      showBar(function () {
        alert('iPhone par install karne ke liye:\n\n1) Neeche Share (⬆️) button dabao\n2) "Add to Home Screen" chuno\n3) "Add" dabao\n\nHookBanao app ki tarah home screen par aa jayega.');
      });
      return;
    }
    if (!deferred) return;
    showBar(function () {
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted' && bar) { bar.remove(); bar = null; }
        deferred = null;
      });
    });
  }
  window.addEventListener('hb-copy', function () {
    copied = true;
    try { sessionStorage.setItem('hb-copied', '1'); } catch (e) {}
    showInstallBar();
  });
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (!copied) return;
    showInstallBar();
  });
  window.addEventListener('appinstalled', function () {
    if (bar) { bar.remove(); bar = null; }
  });
})();
