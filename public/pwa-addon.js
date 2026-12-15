(function(){
  const esc = window.esc || (s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])));

  function isStandaloneApp() {
    return window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone === true || !!window.Android;
  }

  function isInAppBrowser() {
    const ua = navigator.userAgent || '';
    return /FBAN|FBAV|Instagram|WhatsApp|Messenger|Line\/|MicroMessenger/i.test(ua);
  }

  function isIosSafari() {
    return /iPhone|iPad|iPod/i.test(navigator.userAgent || '') && !window.MSStream;
  }

  // ---- CLIENT-SIDE PADDED PNG ICON GENERATOR (NO SHARP NEEDED) ----
  async function generatePaddedIconsFromDataUrl(srcDataUrl, padPct = 0.8) {
    const makePng = (img, size, innerRatio, bgColor = '#FFFFFF') => {
      const cv = document.createElement('canvas');
      cv.width = size; cv.height = size;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, size, size);
      const maxDim = Math.round(size * innerRatio);
      const scale = Math.min(maxDim / img.width, maxDim / img.height);
      const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
      ctx.drawImage(img, Math.round((size - w) / 2), Math.round((size - h) / 2), w, h);
      return cv.toDataURL('image/png');
    };
    return await new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve({
        icon_192: makePng(img, 192, 0.9),
        icon_512: makePng(img, 512, 0.9),
        icon_maskable_512: makePng(img, 512, padPct, '#F7F1E3'),
        icon_apple_180: makePng(img, 180, 0.9)
      });
      img.onerror = () => reject(new Error('Could not decode logo image'));
      img.src = srcDataUrl;
    });
  }

  // ---- APPLY PER-SCHOOL MANIFEST & IPHONE TAGS EARLY ----
  let _pwaBootInfo = null;
  function applyPwaHeadTags(pwa) {
    if (!pwa) return;
    _pwaBootInfo = pwa;
    window._sfPwaInfo = pwa;
    const slug = (typeof getSchoolSlug === 'function' ? getSchoolSlug() : '') || window.__SF_PATH_SLUG__ || '';
    const existingManifest = document.querySelector('link[rel="manifest"]');
    if (!pwa.pwa_enabled || !slug) {
      if (existingManifest) existingManifest.remove();
      return;
    }
    if (existingManifest) existingManifest.href = `/api/manifest?slug=${encodeURIComponent(slug)}`;
    else {
      const l = document.createElement('link');
      l.rel = 'manifest';
      l.href = `/api/manifest?slug=${encodeURIComponent(slug)}`;
      document.head.appendChild(l);
    }
    const ensureMeta = (name, content) => {
      let m = document.querySelector(`meta[name="${name}"]`);
      if (!m) { m = document.createElement('meta'); m.name = name; document.head.appendChild(m); }
      m.content = content;
    };
    ensureMeta('apple-mobile-web-app-capable', 'yes');
    ensureMeta('apple-mobile-web-app-title', pwa.short_name || 'SchoolField');
    ensureMeta('apple-mobile-web-app-status-bar-style', 'default');
    ensureMeta('theme-color', pwa.theme_color || '#19472F');
    let ati = document.querySelector('link[rel="apple-touch-icon"]');
    if (!ati) { ati = document.createElement('link'); ati.rel = 'apple-touch-icon'; document.head.appendChild(ati); }
    ati.href = `/api/pwa/icon/${encodeURIComponent(slug)}/180.png`;
  }

  // Intercept bootstrap fetch responses silently so pwa tags + banners work immediately
  const _origFetch = window.fetch;
  window.fetch = async function (...args) {
    const res = await _origFetch.apply(this, args);
    try {
      const url = String(args[0]?.url || args[0] || '');
      if (url.includes('/api/saas/bootstrap')) {
        const clone = res.clone();
        clone.json().then(d => { if (d?.pwa) { applyPwaHeadTags(d.pwa); showInAppOrDomainBanner(d.pwa); } }).catch(() => {});
      }
    } catch (e) {}
    return res;
  };

  // ---- INSTALL PROMPT & IN-APP BROWSER BANNER ----
  let _deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    _deferredPrompt = e;
    document.querySelectorAll('[data-pwa-install-btn="1"]').forEach(b => { b.style.display = 'inline-flex'; });
  });
  window.addEventListener('appinstalled', () => {
    _deferredPrompt = null;
    document.querySelectorAll('[data-pwa-install-btn="1"]').forEach(b => { b.style.display = 'none'; });
    toast('✅ App Installed!');
  });

  window._pwaTriggerInstall = async () => {
    if (isIosSafari()) {
      openModalBox(`<h3 style="margin-top:0;">📱 Install on iPhone / iPad</h3><ol style="font-size:13.5px;line-height:1.7;padding-left:20px;"><li>Neeche Safari ke <b>Share (⬆️)</b> button par tap karein.</li><li>Scroll kar ke <b>"Add to Home Screen"</b> par tap karein.</li><li>Top-right par <b>Add</b> dabayein — aap ke school ka icon home screen par aa jayega!</li></ol><button class="green w-100" onclick="this.closest('.modal-overlay').remove()">Got It</button>`, '420px');
      return;
    }
    if (_deferredPrompt) {
      _deferredPrompt.prompt();
      await _deferredPrompt.userChoice.catch(() => {});
      _deferredPrompt = null;
      return;
    }
    openModalBox(`<h3 style="margin-top:0;">📲 Install School App (PWA)</h3><p style="font-size:13px;color:#475569;">Chrome browser ke top-right <b>⋮ Menu</b> par tap kar ke <b>"Install app"</b> ya <b>"Add to Home screen"</b> select karein.</p><button class="green w-100" onclick="this.closest('.modal-overlay').remove()">OK</button>`, '420px');
  };

  function showInAppOrDomainBanner(pwa) {
    if (!pwa) return;
    if (isInAppBrowser() && !document.getElementById('sf-inapp-banner')) {
      const b = document.createElement('div');
      b.id = 'sf-inapp-banner';
      b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:999999;background:#19472F;color:#FBF7EE;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-bottom:2px solid #C8A24A;font-size:12.5px;';
      b.innerHTML = `<span>⚠️ <b>Open this page in Chrome / Safari to install</b> the school app properly.</span><div style="display:flex;gap:6px;"><button type="button" class="green btn-xs" onclick="navigator.clipboard?.writeText(location.href);toast('Link copied! Paste in Chrome/Safari.');">📋 Copy Link</button><button type="button" class="gray btn-xs" onclick="this.parentElement.parentElement.remove()">✕</button></div>`;
      document.body.prepend(b);
    }
    const base = pwa.primary_base_url || '';
    if (base && !base.includes(location.host) && !localStorage.getItem('sf_dom_banner_dismissed_' + base) && !document.getElementById('sf-domain-banner')) {
      const slug = (typeof getSchoolSlug === 'function' ? getSchoolSlug() : '') || '';
      const target = pwa.portalUrl || (slug ? `${base}/?school=${encodeURIComponent(slug)}` : base);
      const db = document.createElement('div');
      db.id = 'sf-domain-banner';
      db.style.cssText = 'background:#FEF3C7;color:#78350F;border-bottom:1.5px solid #F59E0B;padding:9px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;z-index:99998;position:relative;';
      db.innerHTML = `<span>🌐 <b>New Address:</b> We have a new address! Please open <a href="${esc(target)}" style="font-weight:800;color:#19472F;">${esc(target)}</a> and install again. <small>(Naye link par khol kar dubara install karein.)</small></span><button type="button" class="gray btn-xs" onclick="localStorage.setItem('sf_dom_banner_dismissed_${esc(base)}','1');this.parentElement.remove()">✕</button>`;
      document.body.prepend(db);
    }
  }

  // ---- PUBLIC /<slug>/install PAGE RENDERER ----
  async function renderPublicInstallPageIfNeeded() {
    const isInst = window.__SF_INSTALL_PAGE__ || /^\/[^/]+\/install\/?$/i.test(location.pathname);
    if (!isInst || document.getElementById('sf-public-install-page')) return;
    const slug = window.__SF_PATH_SLUG__ || location.pathname.split('/').filter(Boolean)[0] || '';
    if (!slug) return;
    const app = document.getElementById('app');
    if (!app) return;
    const boot = await call('GET', `/saas/bootstrap?school=${encodeURIComponent(slug)}`, undefined, true).catch(() => null);
    const pwa = boot?.pwa || {};
    const meta = boot?.schoolMeta || { name: slug };
    if (pwa.pwa_enabled === false) {
      app.innerHTML = `<div class="login-wrapper"><div class="login-card"><h2>404 — App Install Disabled</h2><p>PWA install is disabled for this school.</p><a href="${esc(pwa.portalUrl || '/')}" class="green btn-xs" style="text-decoration:none;">Open Website →</a></div></div>`;
      return;
    }
    const instUrl = pwa.installUrl || location.href;
    const portUrl = pwa.portalUrl || `${location.origin}/?school=${encodeURIComponent(slug)}`;
    const qrUrl = `/api/pwa/qr/${encodeURIComponent(slug)}`;
    const waText = `Assalam-o-Alaikum! Install ${meta.name} App (Android / iPhone): ${instUrl}`;
    app.innerHTML = `<div id="sf-public-install-page" class="saas-page" style="padding:24px 14px;"><div style="max-width:640px;margin:0 auto;"><div class="saas-panel" style="text-align:center;">
      <img src="/api/pwa/icon/${encodeURIComponent(slug)}/192.png" style="width:84px;height:84px;border-radius:20px;border:2px solid #C8A24A;background:#fff;padding:4px;margin-bottom:10px;">
      <h2 style="margin:0 0 4px;">${esc(meta.name)}</h2>
      <div class="badge ok" style="margin-bottom:14px;">⭐ Recommended: Instant Web App (Android & iPhone)</div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0;">
        <button type="button" class="green" data-pwa-install-btn="1" onclick="window._pwaTriggerInstall()" style="width:auto;padding:12px 22px;">📲 Install School App Now</button>
        <a href="${esc(portUrl)}" class="gray" style="text-decoration:none;padding:12px 18px;border-radius:12px;font-weight:700;">🌐 Open Portal</a>
        <a href="https://wa.me/?text=${encodeURIComponent(waText)}" target="_blank" class="share-btn wa" style="text-decoration:none;">💬 Share on WhatsApp</a>
      </div>
      <div style="margin:16px 0;"><img src="${esc(qrUrl)}" style="width:170px;height:170px;border:2px solid #C8A24A;border-radius:14px;background:#fff;padding:6px;"><br><a href="${esc(qrUrl)}?download=1" download="${esc(slug)}-pwa-qr.png" class="btn-xs" style="text-decoration:none;display:inline-block;margin-top:8px;">⬇️ Download QR PNG</a></div>
      <div style="text-align:left;background:#FAF8F2;border:1.5px solid #E2D9C2;border-radius:14px;padding:14px;font-size:13px;line-height:1.65;margin-top:14px;">
        <b>🤖 Android (Chrome):</b> Tap <b>Install School App</b> above (or Chrome ⋮ Menu → <i>Install app</i>).<br>
        <small style="color:#475569;">Android par upar Install button dabayein ya Chrome menu se Install App select karein.</small><hr style="border:none;border-top:1px dashed #DCD2BC;margin:10px 0;">
        <b>🍎 iPhone / iPad (Safari):</b> Tap <b>Share (⬆️)</b> at the bottom → select <b>Add to Home Screen</b> → tap <b>Add</b>.<br>
        <small style="color:#475569;">iPhone Safari mein neeche Share (⬆️) button daba kar <b>Add to Home Screen</b> select karein.</small>
      </div>
      ${pwa.apk_enabled ? `<div style="margin-top:14px;padding:12px;border-radius:12px;background:#EEF6F0;border:1px solid #BBF7D0;"><b>📦 Android APK Option Enabled:</b> <a href="/api/apk/${encodeURIComponent(slug)}" target="_blank" class="btn-xs" style="text-decoration:none;margin-left:8px;">⬇️ Download .APK</a></div>` : ''}
    </div></div></div>`;
  }

  // ---- SUPERADMIN DISTRIBUTION + DOMAIN + LIVE QR/LINKS PAGE ----
  function injectSuperAdminDistTab() {
    const sObj = typeof sess !== 'undefined' ? sess : window.sess;
    if (!sObj || sObj.role !== 'SuperAdmin') return;
    const menu = document.querySelector('.sidebar-menu');
    if (menu && !menu.querySelector('[data-sa-pwa-dist="1"]')) {
      const b = document.createElement('div');
      b.className = 'sidebar-item';
      b.setAttribute('data-sa-pwa-dist', '1');
      b.innerHTML = '📦 PWA & APK Switches';
      b.onclick = () => window.saTab('PwaDistribution', b);
      menu.insertBefore(b, menu.lastElementChild);
    }
    const hubGrid = document.querySelector('#sa-body .pc-hub-grid');
    if (hubGrid && !hubGrid.querySelector('[data-hub-pwa-dist="1"]') && !Array.from(hubGrid.querySelectorAll('.pc-hub-title')).some(t => t.textContent.includes('PWA & APK Switches'))) {
      const c = document.createElement('div');
      c.className = 'pc-hub-card';
      c.setAttribute('data-hub-pwa-dist', '1');
      c.innerHTML = `<div class="pc-hub-icon">📦</div><div class="pc-hub-title">PWA &amp; APK Switches</div>`;
      c.onclick = () => window.saTab('PwaDistribution', document.querySelector('[data-sa-pwa-dist="1"]'));
      hubGrid.appendChild(c);
    }
  }
    const hubGrid = document.querySelector('#sa-body .pc-hub-grid');
    if (hubGrid && !hubGrid.querySelector('[data-hub-pwa-dist="1"]')) {
      const c = document.createElement('div');
      c.className = 'pc-hub-card';
      c.setAttribute('data-hub-pwa-dist', '1');
      c.innerHTML = `<div class="pc-hub-icon">📦</div><div class="pc-hub-title">PWA &amp; APK Switches</div>`;
      c.onclick = () => window.saTab('PwaDistribution', document.querySelector('[data-sa-pwa-dist="1"]'));
      hubGrid.appendChild(c);
    }
  }

  const _prevSaTab = window.saTab;
  if (typeof _prevSaTab === 'function') {
    window.saTab = async function (name, el, _isAuto) {
      if (name === 'PwaDistribution') {
        document.querySelectorAll('.sidebar-item').forEach(t => t.classList.remove('active'));
        if (el) el.classList.add('active');
        await renderSuperAdminDistPage();
        const body = document.getElementById('sa-body');
        if (body && !body.querySelector('.sa-pc-back')) {
          body.insertAdjacentHTML('afterbegin', `<div class="no-print sa-pc-back" style="margin-bottom:10px;"><button type="button" class="gray btn-xs" onclick="saTab('SaasHub',document.querySelector('[data-sa-dash-tab]'))">← Back to All SuperAdmin Modules</button></div>`);
        }
        return;
      }
      const r = await _prevSaTab(name, el, _isAuto);
      setTimeout(injectSuperAdminDistTab, 40);
      return r;
    };
  }

  async function renderSuperAdminDistPage() {
    const b = document.getElementById('sa-body');
    if (!b) return;
    b.innerHTML = '<div class="card">Loading Distribution & Domain Control...</div>';
    try {
      const d = await call('GET', '/pwa/superadmin/distribution?_t=' + Date.now());
      window._pwaDistData = d;
      const def = d.defaults || { default_pwa_enabled: true, default_apk_enabled: false, primary_domain: '', url_style: 'query', min_app_version: '1.0.0' };
      b.innerHTML = `
        <div class="sa-hero-head">
          <div><h2>📦 PWA, GitHub APK & Domain Control</h2><small>Switch PWA/APK per school, configure Primary Domain, generate school icons & inspect audit logs</small></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn-xs" onclick="window._pwaBackfillAllIcons()">🎨 Generate Missing Icons</button><button type="button" class="gray btn-xs" onclick="saTab('PwaDistribution')">🔄 Refresh</button></div>
        </div>
        <div class="card">
          <h3 style="margin-top:0;">🌐 Domain & Distribution Defaults (New Schools)</h3>
          <div class="msg info" style="font-size:12.5px;margin-bottom:10px;">Active Base URL: <b>${esc(d.effective_base_url)}</b> ${d.env_public_base_url ? `(ENV: <code>${esc(d.env_public_base_url)}</code>)` : '(Change Primary Domain below when you connect your custom domain — all school links & QRs update instantly!)'}</div>
          <div class="row theme-filter-bar">
            <div><label>Primary Domain (e.g. schoolfield.com)</label><input id="pwa-prim-dom" class="custom-input" value="${esc(def.primary_domain || '')}" placeholder="Leave empty to use current host"></div>
            <div><label>School URL Style</label><select id="pwa-url-style" class="custom-select"><option value="query" ${def.url_style==='query'?'selected':''}>Default (?school=slug)</option><option value="path" ${def.url_style==='path'?'selected':''}>Path (/slug)</option><option value="subdomain" ${def.url_style==='subdomain'?'selected':''}>Subdomain (slug.domain.com)</option></select></div>
            <div><label>Min App Version</label><input id="pwa-min-ver" class="custom-input" value="${esc(def.min_app_version || '1.0.0')}"></div>
            <div style="display:flex;align-items:flex-end;"><button type="button" class="green btn-xs" onclick="window._pwaSaveDomainSettings()">💾 Save Domain Settings</button></div>
          </div>
          <div class="doc-card" style="background:#FAF8F2;border-color:#C8A24A;">
            <div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;">
              <div><b>📱 Default PWA (New Schools):</b> <span class="badge ${def.default_pwa_enabled ? 'ok' : 'lock'}">${def.default_pwa_enabled ? 'ON' : 'OFF'}</span> <button type="button" class="btn-xs" style="margin-left:6px;" onclick="window._pwaToggleDefault('default_pwa_enabled',${!def.default_pwa_enabled})">${def.default_pwa_enabled ? 'Turn OFF' : 'Turn ON'}</button></div>
              <div><b>🤖 Default APK (New Schools):</b> <span class="badge ${def.default_apk_enabled ? 'ok' : 'lock'}">${def.default_apk_enabled ? 'ON' : 'OFF'}</span> <button type="button" class="btn-xs" style="margin-left:6px;" onclick="window._pwaToggleDefault('default_apk_enabled',${!def.default_apk_enabled})">${def.default_apk_enabled ? 'Turn OFF' : 'Turn ON'}</button></div>
            </div>
          </div>

          <h3 style="margin-top:18px;">🏫 Per-School PWA, APK, Links & QR (${d.schools.length})</h3>
          <div class="table-wrap">
            <table>
              <tr><th>School & Links</th><th>PWA Switch</th><th>APK Switch</th><th>APK Build & QR</th></tr>
              ${d.schools.map(s => {
                const eff = s.effective, bst = eff.apk_build_status || 'none', u = s.urls || {};
                return `<tr>
                  <td><b>${esc(s.name)}</b> <span class="badge ${s.has_icons?'ok':'leave'}">${s.has_icons?'Icons OK':'Fallback Icon'}</span><br><small>Slug: <code>${esc(s.slug)}</code> • <a href="${esc(u.portalUrl)}" target="_blank">Portal</a>${eff.pwa_enabled ? ` • <a href="${esc(u.installUrl)}" target="_blank">PWA Install</a>` : ''}</small></td>
                  <td>
                    <span class="badge ${eff.pwa_enabled ? 'ok' : 'lock'}">${eff.pwa_enabled ? 'ON' : 'OFF'}</span> <small>(${eff.pwa_inherited ? 'Inherited' : 'Override'})</small>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
                      <button type="button" class="${eff.pwa_enabled ? 'red' : 'green'} btn-xs" onclick="window._pwaSetSchoolSwitch(${s.id},'${esc(s.slug)}','pwa_enabled',${!eff.pwa_enabled})">${eff.pwa_enabled ? 'OFF' : 'ON'}</button>
                      ${!eff.pwa_inherited ? `<button type="button" class="gray btn-xs" onclick="window._pwaSetSchoolSwitch(${s.id},'${esc(s.slug)}','pwa_enabled','inherit')">Inherit</button>` : ''}
                    </div>
                  </td>
                  <td>
                    <span class="badge ${eff.apk_enabled ? 'ok' : 'lock'}">${eff.apk_enabled ? 'ON' : 'OFF'}</span> <small>(${eff.apk_inherited ? 'Inherited' : 'Override'})</small>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
                      <button type="button" class="${eff.apk_enabled ? 'red' : 'green'} btn-xs" onclick="window._pwaSetSchoolSwitch(${s.id},'${esc(s.slug)}','apk_enabled',${!eff.apk_enabled})">${eff.apk_enabled ? 'OFF' : 'ON'}</button>
                      ${!eff.apk_inherited ? `<button type="button" class="gray btn-xs" onclick="window._pwaSetSchoolSwitch(${s.id},'${esc(s.slug)}','apk_enabled','inherit')">Inherit</button>` : ''}
                    </div>
                  </td>
                  <td>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;">
                      ${eff.pwa_enabled ? `<a href="${esc(u.pwaQrUrl)}?download=1" download="${esc(s.slug)}-pwa-qr.png" class="btn-xs" style="text-decoration:none;">⬇️ PWA QR</a>` : ''}
                      ${eff.apk_enabled
                        ? `<span class="badge ${bst === 'ready' ? 'ok' : bst === 'failed' ? 'lock' : 'leave'}">${esc(bst.toUpperCase())}</span>
                           <button type="button" class="green btn-xs" onclick="window._pwaBuildApk(${s.id})">${bst === 'failed' ? '🔄 Retry' : '🔨 Build APK'}</button>
                           <button type="button" class="gray btn-xs" onclick="window._pwaCheckApkStatus(${s.id})">↻</button>
                           ${bst === 'ready' ? `<button type="button" class="btn-xs" onclick="window._pwaOpenSignedApk('${esc(s.slug)}')">⬇️ APK</button>` : ''}`
                        : `<span class="badge lock">APK OFF</span>`}
                    </div>
                  </td>
                </tr>`;
              }).join('')}
            </table>
          </div>

          <h3 style="margin-top:20px;">📜 Distribution Audit Log (${d.audits.length})</h3>
          <div class="table-wrap" style="max-height:240px;overflow-y:auto;">
            <table>
              <tr><th>When</th><th>Actor</th><th>Target</th><th>Field</th><th>Old → New</th></tr>
              ${d.audits.map(a => `<tr><td><small>${esc((a.created_at || '').replace('T', ' ').slice(0, 19))}</small></td><td><b>${esc(a.actor)}</b></td><td>${esc(a.school_slug || a.target_scope)}</td><td><code>${esc(a.field)}</code></td><td>${esc(a.old_value)} → <b>${esc(a.new_value)}</b></td></tr>`).join('') || '<tr><td colspan="5">No changes yet.</td></tr>'}
            </table>
          </div>
        </div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load distribution panel.</div>'; }
  }

  window._pwaSaveDomainSettings = () => {
    confirmModal('Save Domain Settings', 'Update Primary Domain, URL Style & Min App Version?', async () => {
      await call('PUT', '/pwa/superadmin/distribution-defaults', {
        primary_domain: document.getElementById('pwa-prim-dom').value.trim(),
        url_style: document.getElementById('pwa-url-style').value,
        min_app_version: document.getElementById('pwa-min-ver').value.trim() || '1.0.0'
      });
      toast('✅ Domain settings saved! All school links & QRs updated.');
      renderSuperAdminDistPage();
    }, 'Save');
  };

  window._pwaBackfillAllIcons = async () => {
    const schools = window._pwaDistData?.schools || [];
    const missing = schools.filter(s => !s.has_icons);
    if (!missing.length) return toast('All schools already have icons!', 'info');
    toast(`Generating padded icons for ${missing.length} school(s)...`, 'info');
    let ok = 0;
    for (const s of missing) {
      try {
        const sc = await call('GET', `/school?school=${encodeURIComponent(s.slug)}`, undefined, true);
        if (sc?.logo && sc.logo.startsWith('data:image')) {
          const icons = await generatePaddedIconsFromDataUrl(sc.logo);
          await call('PUT', '/pwa/school-icons', { school_id: s.id, ...icons, pwa_short_name: (s.name || '').slice(0, 12) }, true);
          ok++;
        }
      } catch (e) {}
    }
    toast(`✅ Generated padded icons for ${ok} school(s)!`);
    renderSuperAdminDistPage();
  };

  window._pwaToggleDefault = (field, val) => {
    confirmModal('Confirm Default Change', `Change global "${field}" for NEW schools to ${val ? 'ON' : 'OFF'}?`, async () => {
      await call('PUT', '/pwa/superadmin/distribution-defaults', { [field]: val });
      toast('Distribution default updated!');
      renderSuperAdminDistPage();
    }, 'Confirm');
  };
  window._pwaSetSchoolSwitch = (sid, slug, field, val) => {
    const desc = val === 'inherit' ? 'Inherit Global Default' : (val ? 'ON' : 'OFF');
    confirmModal('Confirm Switch Change', `Set ${field} for "${slug}" to ${desc}?`, async () => {
      await call('PUT', `/pwa/superadmin/school/${sid}/distribution`, { [field]: val });
      toast('Updated & logged!');
      renderSuperAdminDistPage();
    }, 'Confirm');
  };
  window._pwaBuildApk = async sid => {
    toast('Triggering APK build...', 'info');
    try { const r = await call('POST', `/pwa/superadmin/school/${sid}/build-apk`, {}); toast(r.message || 'Build queued!'); } catch (e) {}
    renderSuperAdminDistPage();
  };
  window._pwaCheckApkStatus = async sid => {
    const r = await call('GET', `/pwa/superadmin/school/${sid}/apk-status`);
    toast(`Status: ${String(r.status || 'none').toUpperCase()}`, 'info');
    renderSuperAdminDistPage();
  };
  window._pwaOpenSignedApk = async slug => {
    const r = await call('GET', `/pwa/signed-apk-url/${encodeURIComponent(slug)}`);
    if (r?.url) window.open(r.url, '_blank', 'noopener');
  };

  // ---- SCHOOL ADMIN BILLING/APP PANEL: INJECT DOMAIN-PROOF PWA INSTALL LINK + QR ----
  function enhanceAdminAndSignupPwaUi() {
    const bd = window._lastAdminBillingData;
    const aBody = document.getElementById('a-body');
    if (bd && aBody && aBody.textContent.includes('My School Android App')) {
      const pwa = bd.pwa || {}, eff = bd.distribution || { pwa_enabled: true, apk_enabled: true };
      if (!eff.apk_enabled) {
        aBody.querySelectorAll('a[href*="/api/apk/"]').forEach(a => { a.style.display = 'none'; });
        const card = Array.from(aBody.querySelectorAll('.doc-card')).find(c => c.textContent.includes('Android App:'));
        if (card && !card.dataset.pwaApkOffMsg) {
          card.dataset.pwaApkOffMsg = '1';
          const bTag = card.querySelector('b');
          if (bTag) bTag.innerHTML = '📲 Android APK: <span class="badge lock">Disabled by Platform</span>';
        }
      }
      if (eff.pwa_enabled && !document.getElementById('sf-admin-pwa-card')) {
        const targetCard = Array.from(aBody.querySelectorAll('.doc-card')).find(c => c.textContent.includes('Android App:')) || aBody.querySelector('.card');
        if (targetCard) {
          const pwaBox = document.createElement('div');
          pwaBox.id = 'sf-admin-pwa-card';
          pwaBox.className = 'doc-card';
          pwaBox.style.cssText = 'border-color:#16a34a;background:#EEF6F0;margin:10px 0;';
          const instUrl = pwa.installUrl || `${location.origin}/${encodeURIComponent(bd.school.slug)}/install`;
          const portUrl = pwa.portalUrl || `${location.origin}/?school=${encodeURIComponent(bd.school.slug)}`;
          const qrUrl = pwa.pwaQrUrl || `/api/pwa/qr/${encodeURIComponent(bd.school.slug)}`;
          pwaBox.innerHTML = `<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;"><img src="${esc(qrUrl)}" style="width:86px;height:86px;border-radius:10px;border:1.5px solid #16a34a;background:#fff;padding:4px;"><div><b>🌐 Branded School PWA App (Android & iPhone) <span class="badge ok">✅ Active</span></b><div style="font-size:12px;margin-top:4px;"><b>Portal Link:</b> <a href="${esc(portUrl)}" target="_blank">${esc(portUrl)}</a></div><div style="font-size:12px;"><b>Install Page:</b> <a href="${esc(instUrl)}" target="_blank">${esc(instUrl)}</a></div></div></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="green btn-xs" onclick="window._pwaTriggerInstall()">📲 Install App</button><a href="${esc(qrUrl)}?download=1" download="${esc(bd.school.slug)}-pwa-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ PWA QR</a><button type="button" class="btn-xs" onclick="navigator.clipboard?.writeText('${esc(instUrl)}');toast('Install link copied!');">📋 Copy Link</button></div>`;
          targetCard.insertAdjacentElement('afterend', pwaBox);
        }
      }
    }

    // Signup Check Result: show PWA Install Link + QR & hide APK if disabled
    const st = window._lastApprovedSignup, chk = document.getElementById('chk-result');
    if (st && chk && !chk.dataset.pwaDone) {
      chk.dataset.pwaDone = '1';
      if (st.apk_enabled === false) {
        chk.querySelectorAll('a[href*="/api/apk/"], .badge.leave').forEach(el => { if (el.textContent.includes('APK')) el.style.display = 'none'; });
      }
      if (st.pwa_enabled !== false && st.pwa_install_url) {
        chk.insertAdjacentHTML('beforeend', `<div class="doc-card" style="display:block;border-color:#16a34a;background:#EEF6F0;margin-top:10px;"><b>📲 Install School PWA (Android & iPhone)</b><div style="font-size:12px;margin:4px 0;"><a href="${esc(st.pwa_install_url)}" target="_blank">${esc(st.pwa_install_url)}</a></div><a href="${esc(st.pwa_qr_url)}?download=1" download="${esc(st.slug)}-pwa-qr.png" class="btn-xs" style="text-decoration:none;">⬇️ PWA QR PNG</a></div>`);
      }
    }

    // Inject discrete "📲 Install App" button on login card when PWA is enabled and not standalone
    const lc = document.querySelector('.login-card');
    if (lc && !isStandaloneApp() && _pwaBootInfo?.pwa_enabled !== false && !document.getElementById('sf-login-install-btn')) {
      const btn = document.createElement('button');
      btn.id = 'sf-login-install-btn';
      btn.type = 'button';
      btn.className = 'green w-100';
      btn.style.marginTop = '10px';
      btn.textContent = '📲 Install School App (Android / iPhone)';
      btn.onclick = () => window._pwaTriggerInstall();
      lc.appendChild(btn);
    }
  }

  // ---- AUTO-UPDATE PADDED ICONS WHEN ADMIN SAVES SETTINGS LOGO ----
  const _origCallPwa = window.call;
  if (typeof _origCallPwa === 'function') {
    window.call = async function (m, u, b, s) {
      const r = await _origCallPwa(m, u, b, s);
      if (m === 'POST' && String(u) === '/school' && b?.logo && b.logo.startsWith('data:image')) {
        generatePaddedIconsFromDataUrl(b.logo).then(icons => _origCallPwa('PUT', '/pwa/school-icons', { ...icons, pwa_short_name: (b.name || '').slice(0, 12) }, true)).catch(() => {});
      }
      return r;
    };
  }

  new MutationObserver(() => {
    injectSuperAdminDistTab();
    enhanceAdminAndSignupPwaUi();
    renderPublicInstallPageIfNeeded();
  }).observe(document.body, { childList: true, subtree: true });

  setTimeout(renderPublicInstallPageIfNeeded, 50);
})();