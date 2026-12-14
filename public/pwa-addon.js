(function(){
  const esc = window.esc || (s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])));

  function injectSuperAdminDistTab() {
    if (!window.sess || window.sess.role !== 'SuperAdmin') return;
    const menu = document.querySelector('.sidebar-menu');
    if (!menu || menu.querySelector('[data-sa-pwa-dist="1"]')) return;
    const b = document.createElement('div');
    b.className = 'sidebar-item';
    b.setAttribute('data-sa-pwa-dist', '1');
    b.innerHTML = '📦 PWA & APK Switches';
    b.onclick = () => window.saTab('PwaDistribution', b);
    menu.insertBefore(b, menu.lastElementChild);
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
    b.innerHTML = '<div class="card">Loading Distribution Settings & Audit Log...</div>';
    try {
      const d = await call('GET', '/pwa/superadmin/distribution?_t=' + Date.now());
      window._pwaDistData = d;
      const def = d.defaults || { default_pwa_enabled: true, default_apk_enabled: false };
      b.innerHTML = `
        <div class="sa-hero-head">
          <div><h2>📦 PWA & GitHub APK Distribution Control</h2><small>Global Defaults for New Schools, Per-School Overrides, On-Demand APK Build & Audit Log</small></div>
          <button type="button" class="gray btn-xs" onclick="saTab('PwaDistribution')">🔄 Refresh</button>
        </div>
        <div class="card">
          <h3 style="margin-top:0;">🌐 Distribution Defaults (For Newly Registered Schools)</h3>
          <div class="msg info" style="font-size:12.5px;margin-bottom:12px;">Existing schools keep their current setting unless overridden below. New schools inherit these defaults automatically.</div>
          <div class="doc-card" style="background:#FAF8F2;border-color:#C8A24A;">
            <div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;">
              <div><b>📱 Default PWA for New Schools:</b> <span class="badge ${def.default_pwa_enabled ? 'ok' : 'lock'}">${def.default_pwa_enabled ? 'ON' : 'OFF'}</span> <button type="button" class="btn-xs" style="margin-left:6px;" onclick="window._pwaToggleDefault('default_pwa_enabled',${!def.default_pwa_enabled})">${def.default_pwa_enabled ? 'Turn OFF' : 'Turn ON'}</button></div>
              <div><b>🤖 Default APK for New Schools:</b> <span class="badge ${def.default_apk_enabled ? 'ok' : 'lock'}">${def.default_apk_enabled ? 'ON' : 'OFF'}</span> <button type="button" class="btn-xs" style="margin-left:6px;" onclick="window._pwaToggleDefault('default_apk_enabled',${!def.default_apk_enabled})">${def.default_apk_enabled ? 'Turn OFF' : 'Turn ON'}</button></div>
            </div>
          </div>

          <h3 style="margin-top:18px;">🏫 Per-School PWA & APK Switches (${d.schools.length})</h3>
          <div class="table-wrap">
            <table>
              <tr><th>School</th><th>PWA Status</th><th>APK Status</th><th>APK Build & Download</th></tr>
              ${d.schools.map(s => {
                const eff = s.effective;
                const bst = eff.apk_build_status || 'none';
                return `<tr>
                  <td><b>${esc(s.name)}</b><br><small>Slug: <code>${esc(s.slug)}</code> • ${esc(s.status)}</small></td>
                  <td>
                    <span class="badge ${eff.pwa_enabled ? 'ok' : 'lock'}">${eff.pwa_enabled ? 'ON' : 'OFF'}</span>
                    <small style="color:#64748b;">(${eff.pwa_inherited ? 'Inherited' : 'Overridden'})</small><br>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
                      <button type="button" class="${eff.pwa_enabled ? 'red' : 'green'} btn-xs" onclick="window._pwaSetSchoolSwitch(${s.id},'${esc(s.slug)}','pwa_enabled',${!eff.pwa_enabled})">${eff.pwa_enabled ? 'Turn OFF' : 'Turn ON'}</button>
                      ${!eff.pwa_inherited ? `<button type="button" class="gray btn-xs" onclick="window._pwaSetSchoolSwitch(${s.id},'${esc(s.slug)}','pwa_enabled','inherit')">Inherit</button>` : ''}
                    </div>
                  </td>
                  <td>
                    <span class="badge ${eff.apk_enabled ? 'ok' : 'lock'}">${eff.apk_enabled ? 'ON' : 'OFF'}</span>
                    <small style="color:#64748b;">(${eff.apk_inherited ? 'Inherited' : 'Overridden'})</small><br>
                    <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
                      <button type="button" class="${eff.apk_enabled ? 'red' : 'green'} btn-xs" onclick="window._pwaSetSchoolSwitch(${s.id},'${esc(s.slug)}','apk_enabled',${!eff.apk_enabled})">${eff.apk_enabled ? 'Turn OFF' : 'Turn ON'}</button>
                      ${!eff.apk_inherited ? `<button type="button" class="gray btn-xs" onclick="window._pwaSetSchoolSwitch(${s.id},'${esc(s.slug)}','apk_enabled','inherit')">Inherit</button>` : ''}
                    </div>
                  </td>
                  <td>
                    ${eff.apk_enabled
                      ? `<span class="badge ${bst === 'ready' ? 'ok' : bst === 'failed' ? 'lock' : 'leave'}">${esc(bst.toUpperCase())}</span>
                         <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
                           <button type="button" class="green btn-xs" onclick="window._pwaBuildApk(${s.id})">${bst === 'failed' ? '🔄 Retry APK' : '🔨 Build APK'}</button>
                           <button type="button" class="gray btn-xs" onclick="window._pwaCheckApkStatus(${s.id})">↻ Status</button>
                           ${bst === 'ready' ? `<button type="button" class="btn-xs" onclick="window._pwaOpenSignedApk('${esc(s.slug)}')">⬇️ APK</button>` : ''}
                         </div>`
                      : `<span class="badge lock">APK OFF</span><br><small style="color:#64748b;">Already-built APKs keep working; downloads & builds blocked.</small>`}
                  </td>
                </tr>`;
              }).join('')}
            </table>
          </div>

          <h3 style="margin-top:20px;">📜 Distribution Audit Log (${d.audits.length})</h3>
          <div class="table-wrap" style="max-height:260px;overflow-y:auto;">
            <table>
              <tr><th>When</th><th>Actor</th><th>Target</th><th>Field</th><th>Old → New</th></tr>
              ${d.audits.map(a => `<tr><td><small>${esc((a.created_at || '').replace('T', ' ').slice(0, 19))}</small></td><td><b>${esc(a.actor)}</b></td><td>${esc(a.school_slug || a.target_scope)}</td><td><code>${esc(a.field)}</code></td><td>${esc(a.old_value)} → <b>${esc(a.new_value)}</b></td></tr>`).join('') || '<tr><td colspan="5">No distribution changes yet.</td></tr>'}
            </table>
          </div>
        </div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load distribution panel.</div>'; }
  }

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
    try {
      const r = await call('POST', `/pwa/superadmin/school/${sid}/build-apk`, {});
      toast(r.message || 'Build queued!');
      renderSuperAdminDistPage();
    } catch (e) { renderSuperAdminDistPage(); }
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

  function gateAdminAndSignupApkUi() {
    const bd = window._lastAdminBillingData;
    if (bd && bd.distribution && bd.distribution.apk_enabled === false) {
      const aBody = document.getElementById('a-body');
      if (aBody) {
        aBody.querySelectorAll('a[href*="/api/apk/"]').forEach(a => { a.style.display = 'none'; });
        const card = Array.from(aBody.querySelectorAll('.doc-card')).find(c => c.textContent.includes('Android App:'));
        if (card && !card.dataset.pwaApkOffMsg) {
          card.dataset.pwaApkOffMsg = '1';
          const bTag = card.querySelector('b');
          if (bTag) bTag.innerHTML = '📲 Android APK: <span class="badge lock">Disabled by Platform</span>';
        }
      }
    }
    const st = window._lastApprovedSignup, chk = document.getElementById('chk-result');
    if (st && st.apk_enabled === false && chk && !chk.dataset.pwaApkOff) {
      chk.dataset.pwaApkOff = '1';
      chk.querySelectorAll('a[href*="/api/apk/"], .badge.leave').forEach(el => { if (el.textContent.includes('APK')) el.style.display = 'none'; });
    }
  }

  new MutationObserver(() => {
    injectSuperAdminDistTab();
    gateAdminAndSignupApkUi();
  }).observe(document.body, { childList: true, subtree: true });
})();