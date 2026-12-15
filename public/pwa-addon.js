(function(){
  const escSafe = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let _deferredPrompt = null;

  function isStandalone() {
    return window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone === true || !!window.Android;
  }
  function isIos() {
    return /iPhone|iPad|iPod/i.test(navigator.userAgent || '') && !window.MSStream;
  }
  function isInApp() {
    return /FBAN|FBAV|Instagram|WhatsApp|Messenger|Line\/|MicroMessenger/i.test(navigator.userAgent || '');
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    _deferredPrompt = e;
  });
  window.addEventListener('appinstalled', () => {
    _deferredPrompt = null;
    document.getElementById('sf-login-install-btn')?.remove();
    if (typeof toast === 'function') toast('✅ App Installed!');
  });

  window._sfSimpleInstallApp = async () => {
    if (isInApp()) {
      openModalBox(`<h3 style="margin-top:0;">🌐 Open in Chrome / Safari</h3><p style="font-size:13px;color:#475569;">WhatsApp/Facebook in-app browser install support nahi karta. Neeche se link copy kar ke <b>Chrome</b> (Android) ya <b>Safari</b> (iPhone) mein kholein:</p><button type="button" class="green w-100" onclick="navigator.clipboard?.writeText(location.href);toast('Link copied!');">📋 Copy Link</button><button type="button" class="gray w-100" style="margin-top:8px;" onclick="this.closest('.modal-overlay').remove()">Close</button>`, '400px');
      return;
    }
    if (isIos()) {
      openModalBox(`<h3 style="margin-top:0;">🍎 Install on iPhone / iPad</h3><ol style="font-size:13.5px;line-height:1.7;padding-left:20px;"><li>Neeche Safari ke <b>Share (⬆️)</b> button par tap karein.</li><li><b>"Add to Home Screen"</b> select karein.</li><li>Top-right par <b>Add</b> dabayein!</li></ol><button type="button" class="green w-100" onclick="this.closest('.modal-overlay').remove()">Got It</button>`, '400px');
      return;
    }
    if (_deferredPrompt) {
      _deferredPrompt.prompt();
      await _deferredPrompt.userChoice.catch(() => {});
      _deferredPrompt = null;
      return;
    }
    openModalBox(`<h3 style="margin-top:0;">📲 Install School App</h3><p style="font-size:13px;color:#475569;">Browser ke top-right <b>⋮ Menu</b> (ya address bar ke Install icon) par click kar ke <b>"Install app" / "Add to Home screen"</b> par tap karein.</p><button type="button" class="green w-100" onclick="this.closest('.modal-overlay').remove()">OK</button>`, '400px');
  };

  function syncSchoolIosAndManifest() {
    const slug = (typeof getSchoolSlug === 'function' ? getSchoolSlug() : '') || new URLSearchParams(location.search).get('school') || '';
    if (!slug) return;
    const scName = window.schoolData?.name || slug;
    let m = document.querySelector('link[rel="manifest"]');
    if (m && !m.href.includes('/api/saas/manifest.json')) m.href = `/api/saas/manifest.json?school=${encodeURIComponent(slug)}`;
    let ati = document.querySelector('link[rel="apple-touch-icon"]');
    if (!ati) { ati = document.createElement('link'); ati.rel = 'apple-touch-icon'; document.head.appendChild(ati); }
    ati.href = `/api/pwa/icon/${encodeURIComponent(slug)}/180.png`;
    let mt = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (!mt) { mt = document.createElement('meta'); mt.name = 'apple-mobile-web-app-title'; document.head.appendChild(mt); }
    mt.content = String(scName).slice(0, 12);
    let mc = document.querySelector('meta[name="apple-mobile-web-app-capable"]');
    if (!mc) { mc = document.createElement('meta'); mc.name = 'apple-mobile-web-app-capable'; document.head.appendChild(mc); }
    mc.content = 'yes';
  }

  function injectInstallButtons() {
    syncSchoolIosAndManifest();
    if (isStandalone()) return;
    const slug = (typeof getSchoolSlug === 'function' ? getSchoolSlug() : '') || new URLSearchParams(location.search).get('school') || '';
    const lc = document.querySelector('.login-card');
    if (lc && slug && !document.getElementById('sf-login-install-btn')) {
      const btn = document.createElement('button');
      btn.id = 'sf-login-install-btn';
      btn.type = 'button';
      btn.className = 'green w-100';
      btn.style.marginTop = '10px';
      btn.innerHTML = `📲 Install ${escSafe((window.schoolData?.name || 'School').slice(0, 22))} App`;
      btn.onclick = () => window._sfSimpleInstallApp();
      lc.appendChild(btn);
    }
    const aBody = document.getElementById('a-body');
    if (aBody && aBody.textContent.includes('My School Android App') && !document.getElementById('sf-admin-install-btn')) {
      const card = Array.from(aBody.querySelectorAll('.doc-card')).find(c => c.textContent.includes('Android App:'));
      const btnWrap = card?.lastElementChild;
      if (btnWrap) {
        const b = document.createElement('button');
        b.id = 'sf-admin-install-btn';
        b.type = 'button';
        b.className = 'green btn-xs';
        b.textContent = '📲 Install Web App';
        b.onclick = () => window._sfSimpleInstallApp();
        btnWrap.prepend(b);
      }
    }
  }

  new MutationObserver(injectInstallButtons).observe(document.body, { childList: true, subtree: true });
  setTimeout(injectInstallButtons, 150);
})();