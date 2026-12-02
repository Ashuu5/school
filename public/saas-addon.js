// ============================================================
// SCHOOLFIELD GLOBAL SAAS + DEMO + LAUNCH KIT + ORIGINAL THEMES
// ============================================================
(function () {
  // Minimal Scoped CSS ONLY for SaaS Landing, Checkbox Fix, Demo Timer & Sidebar Search
  // (Does NOT alter your original 11 Themes or Admin Dashboard look!)
  if (!document.getElementById('saas-clean-style')) {
    const st = document.createElement('style');
    st.id = 'saas-clean-style';
    st.textContent = `
      input[type="checkbox"], input[type="radio"] {
        width: 18px !important; min-width: 18px !important; height: 18px !important;
        padding: 0 !important; margin: 0 !important; flex: 0 0 auto !important;
        border-radius: 5px !important; -webkit-appearance: checkbox !important;
        appearance: auto !important; box-shadow: none !important; background: transparent !important;
      }
      .sidebar-search-wrap { padding: 10px 14px 4px; position: relative; }
      .sidebar-search-input {
        width: 100%; padding: 9px 30px 9px 32px !important; margin-bottom: 0 !important;
        border-radius: 50px !important; background: rgba(255,255,255,0.14) !important;
        border: 1px solid rgba(229,200,120,0.48) !important; color: #FBF7EE !important;
        font-size: 12.5px !important; font-weight: 600 !important;
      }
      .sidebar-search-input::placeholder { color: rgba(251,247,238,0.72) !important; }
      .sidebar-search-icon { position: absolute; left: 24px; top: 19px; font-size: 13px; pointer-events: none; }
      .sidebar-search-clear {
        position: absolute !important; right: 20px !important; top: 15px !important;
        width: 22px !important; height: 22px !important; padding: 0 !important; margin: 0 !important;
        border-radius: 50% !important; background: rgba(255,255,255,0.2) !important;
        border: none !important; color: #fff !important; font-size: 11px !important; display: none;
      }
      .sidebar-no-match { text-align: center; color: rgba(251,247,238,0.75); font-size: 12px; padding: 12px; }

      /* Professional SaaS Landing Page */
      @keyframes saasFadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes saasFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

      .saas-page {
        min-height: 100vh; padding: 22px 18px 56px; position: relative; z-index: 2;
        background: radial-gradient(circle at 15% 10%, #E1EFE4 0%, transparent 40%), radial-gradient(circle at 88% 88%, #EFE5CC 0%, transparent 45%), #F7F1E3;
        animation: saasFadeUp .45s ease;
      }
      .saas-container { max-width: 1180px; margin: 0 auto; }
      .saas-nav {
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;
        background: #FFFDF8; border: 1px solid #EAE0C8; border-radius: 18px; padding: 14px 20px;
        box-shadow: 0 10px 26px rgba(19,52,35,0.06); margin-bottom: 24px;
      }
      .saas-logo-box {
        width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px;
        background: linear-gradient(145deg, #2D6D4B, #133423); border: 1.5px solid #C8A24A; color: #fff;
        animation: saasFloat 3.5s ease-in-out infinite;
      }
      .saas-hero {
        display: grid; grid-template-columns: 1.25fr 0.95fr; gap: 22px; align-items: stretch;
      }
      @media (max-width: 920px) { .saas-hero { grid-template-columns: 1fr; } }
      .saas-panel {
        background: #FFFDF9; border: 1px solid #EAE0C8; border-radius: 24px; padding: 30px;
        box-shadow: 0 18px 44px rgba(19,52,35,0.08);
      }
      @media (max-width: 600px) { .saas-panel { padding: 20px; } }
      .saas-tag {
        display: inline-flex; align-items: center; gap: 6px; padding: 5px 14px; border-radius: 50px;
        background: #E1EFE4; border: 1px solid #C8A24A; color: #19472F; font-size: 12px; font-weight: 700; margin-bottom: 14px;
      }
      .saas-h1 { font-size: 32px; line-height: 1.22; font-weight: 800; color: #153324; margin-bottom: 12px; }
      @media (max-width: 600px) { .saas-h1 { font-size: 24px; } }
      .saas-demo-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 14px 0 20px; }
      @media (max-width: 540px) { .saas-demo-row { grid-template-columns: 1fr; } }
      .saas-demo-btn { padding: 13px 10px !important; border-radius: 14px !important; flex-direction: column; gap: 4px !important; font-size: 13px !important; }
      .saas-chip-list { display: flex; flex-wrap: wrap; gap: 7px; margin: 10px 0 12px; }
      .saas-chip {
        padding: 7px 12px; border-radius: 50px; border: 1.5px solid #DCD2BC; background: #fff;
        font-size: 12px; font-weight: 700; cursor: pointer; color: #153324; transition: all .2s;
      }
      .saas-chip.active { background: #19472F; color: #FBF7EE; border-color: #C8A24A; }
      .saas-spec-box {
        background: #FAF6EC; border: 1px solid #E2D9C2; border-radius: 14px; padding: 14px; font-size: 12.5px; color: #153324;
      }
      .saas-plan-box {
        background: linear-gradient(155deg, #19472F 0%, #0D2619 100%); color: #FBF7EE;
        border: 1.5px solid #C8A24A; border-radius: 24px; padding: 28px; display: flex; flex-direction: column; justify-content: space-between;
        box-shadow: 0 20px 46px rgba(19,52,35,0.22);
      }
      .saas-cycle-toggle {
        display: inline-flex; background: rgba(255,255,255,0.12); border: 1px solid rgba(229,200,120,0.45);
        border-radius: 50px; padding: 4px; gap: 4px; margin-bottom: 16px;
      }
      .saas-cycle-btn {
        padding: 6px 14px !important; border-radius: 50px !important; font-size: 12px !important;
        background: transparent !important; border: none !important; box-shadow: none !important; color: #E2ECE6 !important; text-shadow: none !important;
      }
      .saas-cycle-btn.active {
        background: #C8A24A !important; color: #133423 !important; font-weight: 800 !important;
      }
      .saas-feature-ul { list-style: none; padding: 0; margin: 14px 0 20px; font-size: 13px; color: #E2ECE6; }
      .saas-feature-ul li { margin-bottom: 8px; display: flex; align-items: center; gap: 8px; }
      .demo-timer-bar {
        position: sticky; top: 0; z-index: 9998; margin-bottom: 14px;
        background: linear-gradient(90deg, var(--theme-dark), var(--theme-mid));
        color: #FBF7EE; border: 1.5px solid var(--gold-primary); border-radius: 14px;
        padding: 10px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
      }
      .trial-banner {
        background: linear-gradient(135deg, #FFFBEB, var(--theme-tint)); border: 1.5px solid var(--gold-primary);
        border-radius: 14px; padding: 12px 16px; margin-bottom: 14px; color: #153324;
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
      }
    `;
    document.head.appendChild(st);
  }

  window._saasState = { bootstrap: null, schoolMeta: null, selectedPreset: 'PK_BOARDS', cycle: 'monthly' };

  function getActiveCurrency() { return (window._saasState.schoolMeta && window._saasState.schoolMeta.currency) || (window.schoolData && window.schoolData.currency) || 'Rs.'; }
  function getActiveCountry() { return (window._saasState.schoolMeta && window._saasState.schoolMeta.country) || 'PK'; }
  function getActiveIdLabel() { return (window._saasState.schoolMeta && window._saasState.schoolMeta.id_label) || 'Parent CNIC'; }

  function syncDynamicManifest(slug) {
    const link = document.querySelector('link[rel="manifest"]');
    if (link) link.href = `/api/saas/manifest.json${slug ? `?school=${encodeURIComponent(slug)}` : ''}`;
  }

  async function fetchSaasBootstrap(force = false) {
    const sl = getSchoolSlug();
    if (!force && window._saasState.bootstrap && window._saasState.lastSlug === sl) return window._saasState.bootstrap;
    const d = await call('GET', '/saas/bootstrap' + (sl ? `?school=${encodeURIComponent(sl)}` : ''), undefined, true).catch(() => null);
    if (d) {
      window._saasState.bootstrap = d; window._saasState.lastSlug = sl;
      if (d.schoolMeta) applySchoolMetadata(d.schoolMeta);
    }
    return d;
  }

  function applySchoolMetadata(meta) {
    if (!meta) return;
    window._saasState.schoolMeta = meta;
    window.schoolData = { ...window.schoolData, ...meta };
    syncDynamicManifest(meta.slug);

    const tpl = window._saasState.bootstrap?.templates?.[meta.system_type];
    if (tpl && Array.isArray(tpl.classes) && typeof CLASSES !== 'undefined' && meta.system_type !== 'PK_BOARDS') {
      CLASSES.length = 0; CLASSES.push(...tpl.classes);
    }
    const exams = (Array.isArray(meta.exams) && meta.exams.length) ? meta.exams : (tpl?.exams || []);
    if (exams.length && typeof EXAM_OPTIONS !== 'undefined') {
      EXAM_OPTIONS.length = 0; EXAM_OPTIONS.push(...exams);
    }
  }

  if (typeof window.loadBgLogo === 'function') {
    const _origLoadBg = window.loadBgLogo;
    window.loadBgLogo = async function () { const s = await _origLoadBg(); await fetchSaasBootstrap(true); return s; };
  }

  // Hide #school-code inside any specific school portal / APK
  function hideSchoolLoadInPortals() {
    const inp = document.getElementById('school-code');
    if (inp && inp.parentElement) inp.parentElement.style.display = 'none';
  }

  let obsLock = false;
  function localizeVisibleUi() {
    if (obsLock) return;
    const cur = getActiveCurrency(), country = getActiveCountry(), idLabel = getActiveIdLabel();
    obsLock = true;
    try {
      hideSchoolLoadInPortals();
      if (country !== 'PK') {
        ['#s-ci', '#ed-st-cnic', '#sa-s-cnic'].forEach(sel => {
          const inp = document.querySelector(sel);
          if (inp) { inp.removeAttribute('maxlength'); inp.removeAttribute('oninput'); inp.removeAttribute('inputmode'); inp.placeholder = idLabel; }
        });
        const uInp = document.querySelector('#u');
        if (uInp && $('#role')?.value === 'Parent') uInp.placeholder = idLabel;
      }
      if (cur !== 'Rs.') {
        const walker = document.createTreeWalker(document.getElementById('app') || document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          if (node.nodeValue && node.nodeValue.includes('Rs. ')) node.nodeValue = node.nodeValue.replace(/Rs\.\s/g, cur + ' ');
        }
      }
    } finally { obsLock = false; }
  }

  // Fix Expense / Collection Delete Notification
  function patchFinanceDelete() {
    if (window._finDeletePatched || typeof window._finDeleteItem !== 'function') return;
    window._finDeletePatched = true;
    window._finDeleteItem = function (kind, id) {
      const d = window._finMonthlyData;
      const list = kind === 'expense' ? (d?.expenses || []) : (d?.extraCollections || []);
      const item = list.find(x => String(x.id) === String(id));
      const cur = getActiveCurrency();
      const desc = item ? `"${item.title}" [${item.category}] — ${cur} ${item.amount} (${item.date})` : `#${id}`;
      confirmModal('Delete Record', `Delete ${desc}?`, async () => {
        await call('DELETE', `/finance/${kind}/${id}`);
        await logNotif(`Admin ${getActorName()} deleted ${kind === 'expense' ? 'Expense' : 'Extra Collection'}: ${desc}`);
        toast('Deleted!');
        if (typeof window._finReload === 'function') window._finReload();
      });
    };
  }

  // Admin Sidebar Search
  const MENU_ALIASES = {
    search: 'student admission profile roll cnic', add: 'new student admission bulk',
    attendance: 'present absent leave daily', diary: 'homework daily task',
    teachers: 'staff faculty add edit', salaries: 'payroll pay slip teacher',
    fee: 'dues challan receipt unpaid paid invoice', finance: 'accounts profit loss expense collection cash',
    messages: 'notice announcement pdf syllabus word document', grading: 'gpa marks percentage result policy',
    locked: 'blocked restricted defaulter', notifications: 'logs history audit deleted edited',
    classes: 'grade section promote', subjects: 'course curriculum books',
    support: 'help ticket whatsapp', app: 'apk billing upgrade pay download qr',
    settings: 'logo password country currency'
  };

  window.filterAdminSidebar = function (val) {
    const inp = $('#admin-menu-search'), clr = $('#admin-menu-clear');
    if (inp && inp.value !== val) inp.value = val;
    const q = String(val || '').trim().toLowerCase();
    if (clr) clr.style.display = q ? 'inline-flex' : 'none';
    const menu = document.querySelector('.sidebar-menu');
    if (!menu) return;
    let vis = 0;
    menu.querySelectorAll('.sidebar-item').forEach(item => {
      const txt = item.textContent.toLowerCase();
      let aliasHit = false;
      for (const [k, words] of Object.entries(MENU_ALIASES)) { if (txt.includes(k) && words.includes(q)) { aliasHit = true; break; } }
      const ok = !q || txt.includes(q) || aliasHit;
      item.style.display = ok ? 'flex' : 'none';
      if (ok) vis++;
    });
    let empty = menu.querySelector('.sidebar-no-match');
    if (!vis) {
      if (!empty) { empty = document.createElement('div'); empty.className = 'sidebar-no-match'; empty.textContent = 'No matching function found'; menu.appendChild(empty); }
    } else if (empty) empty.remove();
  };

  window.openFirstMatchedAdminTab = function () {
    const first = Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item')).find(x => x.style.display !== 'none');
    if (first) first.click();
  };

  function enhanceAdminSidebar() {
    if (!sess || sess.role !== 'Admin') return;
    const sidebar = document.querySelector('.sidebar'), menu = document.querySelector('.sidebar-menu');
    if (!sidebar || !menu) return;
    if (!sidebar.querySelector('.sidebar-search-wrap')) {
      const sw = document.createElement('div');
      sw.className = 'sidebar-search-wrap';
      sw.innerHTML = `<span class="sidebar-search-icon">🔍</span><input id="admin-menu-search" class="sidebar-search-input" placeholder="Search functions..." oninput="filterAdminSidebar(this.value)" onkeydown="if(event.key==='Enter')openFirstMatchedAdminTab()"><button type="button" id="admin-menu-clear" class="sidebar-search-clear" onclick="filterAdminSidebar('')">✕</button>`;
      sidebar.insertBefore(sw, menu);
    }
    if (!menu.querySelector('[data-saas-app-tab="1"]')) {
      const item = document.createElement('div');
      item.className = 'sidebar-item'; item.dataset.saasAppTab = '1'; item.innerHTML = '📱 App & Subscription';
      item.onclick = function () { aTab('AppBilling', item); };
      const settingsItem = Array.from(menu.querySelectorAll('.sidebar-item')).find(x => x.textContent.includes('Settings'));
      if (settingsItem) menu.insertBefore(item, settingsItem); else menu.appendChild(item);
    }
  }

  let demoTimerInt = null;
  function renderDemoOrTrialBars() {
    if (!token || !sess) return;
    const main = document.querySelector('.main-content');
    if (!main) return;
    if (sess.school === 'demo') {
      const exp = Number(sessionStorage.getItem('demo_expires_at') || 0);
      if (exp && !document.getElementById('demo-timer-bar')) {
        const bar = document.createElement('div');
        bar.id = 'demo-timer-bar'; bar.className = 'demo-timer-bar no-print';
        bar.innerHTML = `
          <div><b>🧪 LIVE DEMO</b> — <span id="demo-countdown" style="color:#F5DF98;font-weight:800;">60:00</span> left <small style="display:block;opacity:.85;">Create students, teachers & test all 3 portals!</small></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Admin')">👑 Admin</button>
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Teacher')">👨‍🏫 Teacher</button>
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Parent')">👨‍👩‍👧 Parent</button>
            <button class="green btn-xs" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button>
          </div>`;
        main.insertBefore(bar, main.firstChild);
      }
      if (!demoTimerInt && exp) {
        demoTimerInt = setInterval(() => {
          const el = document.getElementById('demo-countdown');
          const curExp = Number(sessionStorage.getItem('demo_expires_at') || 0);
          if (!curExp || !sess || sess.school !== 'demo') { clearInterval(demoTimerInt); demoTimerInt = null; return; }
          const diff = curExp - Date.now();
          if (diff <= 0) {
            clearInterval(demoTimerInt); demoTimerInt = null; token = null; sess = null; sessionStorage.clear(); showLogin();
            openModalBox(`<div style="text-align:center;"><h2>⏱️ 1-Hour Demo Ended</h2><p style="color:#64748b;">Subscribe now to get your dedicated School Portal, Android APK & QR Code!</p><button class="green w-100" onclick="this.closest('.modal-overlay').remove();window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button></div>`, '400px');
            return;
          }
          if (el) el.textContent = `${String(Math.floor(diff / 60000)).padStart(2, '0')}:${String(Math.floor((diff % 60000) / 1000)).padStart(2, '0')}`;
        }, 1000);
      }
    }
    const meta = window._saasState.schoolMeta;
    if (sess.role === 'Admin' && meta && meta.plan_status === 'trial' && meta.trial_ends_at && !document.getElementById('trial-top-banner')) {
      const hrsLeft = Math.max(0, Math.ceil((new Date(meta.trial_ends_at).getTime() - Date.now()) / 3600000));
      const tb = document.createElement('div');
      tb.id = 'trial-top-banner'; tb.className = 'trial-banner no-print';
      tb.innerHTML = `<div><b>⏳ 24h Trial Active</b> — <b>${hrsLeft} hour(s)</b> left. Subscribe to unlock your custom <b>Android APK & QR Code</b>!</div><button class="green btn-xs" onclick="aTab('AppBilling',document.querySelector('[data-saas-app-tab]'))">💎 Subscribe & Get APK</button>`;
      main.insertBefore(tb, main.firstChild);
    }
  }

  const _origCall = window.call;
  window.call = async function (m, u, b, s) {
    if (sess && sess.school === 'demo' && (u === '/admins/me/password' || (u.startsWith('/admins/') && m === 'DELETE'))) {
      toast('Protected in Live Demo!', 'info'); throw { error: 'Demo protected' };
    }
    return _origCall(m, u, b, s);
  };

  const _origATab = window.aTab;
  window.aTab = async function (name, el) {
    if (name === 'AppBilling') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); return renderAdminAppBilling(); }
    const res = await _origATab(name, el);
    if (name === 'Settings') injectCountrySettings();
    return res;
  };

  async function injectCountrySettings() {
    const card = document.querySelector('#a-body .card');
    if (!card || card.querySelector('#saas-country-card')) return;
    await fetchSaasBootstrap();
    const meta = window._saasState.schoolMeta || {};
    const div = document.createElement('div');
    div.id = 'saas-country-card';
    div.style.cssText = 'margin-top:26px;padding-top:20px;border-top:1.5px dashed #C8A24A;';
    div.innerHTML = `
      <h3>🌍 Country, Currency & Education System</h3>
      <div class="row theme-filter-bar" style="align-items:center;">
        <div><label>Education System / Board</label><select id="sc-sys-type" class="custom-select">
          <option value="PK_BOARDS" ${meta.system_type === 'PK_BOARDS' ? 'selected' : ''}>🇵🇰 Pakistan (Matric / FSc Boards)</option>
          <option value="PK_OLEVELS" ${meta.system_type === 'PK_OLEVELS' ? 'selected' : ''}>🎓 Cambridge O / A Levels</option>
          <option value="US_K12" ${meta.system_type === 'US_K12' ? 'selected' : ''}>🇺🇸 USA (K-12 System)</option>
          <option value="ME_INTL" ${meta.system_type === 'ME_INTL' ? 'selected' : ''}>🇦🇪 Middle East (UAE / KSA)</option>
          <option value="UK_GCSE" ${meta.system_type === 'UK_GCSE' ? 'selected' : ''}>🇬🇧 United Kingdom (GCSE)</option>
          <option value="IN_CBSE" ${meta.system_type === 'IN_CBSE' ? 'selected' : ''}>🇮🇳 India (CBSE / ICSE)</option>
          <option value="CUSTOM" ${meta.system_type === 'CUSTOM' ? 'selected' : ''}>⚙️ Custom Curriculum</option>
        </select></div>
        <div><label>Currency Symbol</label><input id="sc-currency" class="custom-input" value="${esc(meta.currency || 'Rs.')}"></div>
        <div><label>Parent Login ID Label</label><input id="sc-idlabel" class="custom-input" value="${esc(meta.id_label || 'Parent CNIC')}"></div>
        <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
          <input type="checkbox" id="sc-apply-cur"> <span>Reset & Apply Classes / Subjects / Exams</span>
        </label>
      </div>
      <button class="green" onclick="window._saasSaveSchoolSystem()">💾 Save Region & Curriculum</button>
    `;
    card.appendChild(div);
  }

  window._saasSaveSchoolSystem = async function () {
    const currency = $('#sc-currency').value.trim(), id_label = $('#sc-idlabel').value.trim();
    const system_type = $('#sc-sys-type').value, apply_curriculum = !!$('#sc-apply-cur')?.checked;
    await call('PUT', '/saas/school-appearance', { currency, id_label, system_type, apply_curriculum });
    await fetchSaasBootstrap(true);
    if (apply_curriculum) await loadAllSubjects();
    toast('✅ Region Settings Saved!');
    if (apply_curriculum) adminPanel();
  };

  function buildPaymentDetailsHtml(isPk, pk, gl, priceObj, slug, cycle = 'monthly') {
    const isYr = cycle === 'yearly';
    const amt = isYr ? (priceObj?.yearly_price || (priceObj?.price || 0) * 10) : (priceObj?.price || 0);
    const polarUrl = (isYr ? priceObj?.polar_yearly_url : priceObj?.polar_url) || priceObj?.polar_url || gl?.polar_checkout_url || '';
    const polarWithMeta = polarUrl ? (polarUrl + (polarUrl.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(slug || '')}&metadata[billing_cycle]=${cycle}`) : '';
    let h = '';
    if (polarWithMeta) {
      h += `<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 Instant Auto Card Checkout (Polar.sh — No Screenshot Needed)</b><div style="font-size:12px;color:#64748b;margin:4px 0 8px;">Activates portal & builds Android APK + QR automatically!</div><a href="${esc(polarWithMeta)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically (${esc(priceObj.currency)} ${amt} / ${isYr ? 'Year' : 'Month'})</a></div>`;
    }
    if (isPk && pk) {
      h += `<div class="doc-card" style="display:block;"><b>🇵🇰 Payment Details (${esc(priceObj.currency)} ${amt} / ${isYr ? 'Year' : 'Month'})</b><div style="font-size:12.5px;margin-top:6px;line-height:1.7;">
        ${pk.easypaisa_number ? `<div>• <b>EasyPaisa:</b> <code>${esc(pk.easypaisa_number)}</code></div>` : ''}
        ${pk.jazzcash_number ? `<div>• <b>JazzCash:</b> <code>${esc(pk.jazzcash_number)}</code></div>` : ''}
        ${pk.bank_account ? `<div>• <b>${esc(pk.bank_name || 'Bank Al-Habib')} (${esc(pk.bank_title || '')}):</b> <code>${esc(pk.bank_account)}</code></div>` : ''}
        <small style="color:#64748b;">${esc(pk.instructions || '')}</small></div></div>`;
    } else if (gl) {
      h += `<div class="doc-card" style="display:block;"><b>🌍 International Payment (${esc(priceObj.currency)} ${amt} / ${isYr ? 'Year' : 'Month'})</b><div style="font-size:12.5px;margin-top:6px;line-height:1.7;">
        ${gl.binance_pay_id ? `<div>• <b>🟡 Binance Pay ID:</b> <code>${esc(gl.binance_pay_id)}</code></div>` : ''}
        ${gl.binance_usdt_address ? `<div>• <b>🟡 Binance ${esc(gl.binance_network || 'USDT')}:</b> <code>${esc(gl.binance_usdt_address)}</code></div>` : ''}
        ${gl.payoneer_email ? `<div>• <b>🌐 Payoneer Email:</b> <code>${esc(gl.payoneer_email)}</code></div>` : ''}
        ${gl.intl_iban ? `<div>• <b>🏦 ${esc(gl.intl_bank_name || 'Bank IBAN')}:</b> <code>${esc(gl.intl_iban)}</code> ${gl.intl_swift ? `(SWIFT: ${esc(gl.intl_swift)})` : ''}</div>` : ''}
        <small style="color:#64748b;">${esc(gl.instructions || '')}</small></div></div>`;
    }
    return h;
  }

  async function renderAdminAppBilling() {
    const b = $('#a-body'); b.innerHTML = '<div class="card">Loading App & Subscription...</div>';
    try {
      const d = await call('GET', '/saas/school-billing-apk');
      const sc = d.school, isPk = sc.country === 'PK';
      const yPrice = d.pricing.yearly_price || (d.pricing.price * 10);
      b.innerHTML = `
        <div class="card">
          <h2>📱 My School Android App (APK), QR Code & Subscription</h2>
          <div class="stat-summary-bar">
            <div class="stat-chip"><small>School Code</small><b>${esc(sc.slug)}</b></div>
            <div class="stat-chip"><small>Plan Status</small><b style="text-transform:uppercase;">${esc(sc.plan_status)} (${esc(sc.plan_cycle || 'monthly')})</b></div>
            <div class="stat-chip"><small>Monthly / Yearly</small><b>${esc(d.pricing.currency)} ${d.pricing.price} / ${yPrice}</b></div>
            <div class="stat-chip"><small>Next Due / Trial End</small><b>${esc((sc.next_due_date || sc.trial_ends_at || '-').slice(0, 10))}</b></div>
          </div>

          <div class="doc-card" style="border-color:var(--gold-primary);">
            <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
              <img src="${d.apk.qrPreviewUrl}" alt="App QR" style="width:92px;height:92px;border-radius:10px;border:1.5px solid #C8A24A;background:#fff;padding:4px;">
              <div>
                <b style="font-size:15px;">📲 Android App (.APK):
                  ${d.apk.status === 'ready' ? '<span class="badge ok">✅ Ready to Download!</span>' : d.apk.status === 'building' ? '<span class="badge leave">⏳ Building (~3 mins)...</span>' : '<span class="badge lock">🔒 Subscribe to Unlock</span>'}
                </b>
                <div style="font-size:12px;color:#64748b;margin-top:4px;">Private Portal Link: <b>${location.origin}/?school=${esc(sc.slug)}</b></div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${d.apk.status === 'ready' ? `<a href="${d.apk.downloadUrl}" target="_blank" class="share-btn wa" style="text-decoration:none;">⬇️ Download .APK</a>` : ''}
              <a href="${d.apk.qrDownloadUrl}" download="${esc(sc.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ Download QR PNG</a>
              <button class="gray btn-xs" onclick="aTab('AppBilling')">🔄 Refresh</button>
            </div>
          </div>

          <h3 style="margin-top:18px;">💳 Subscribe / Renew Plan</h3>
          <div class="row theme-filter-bar">
            <div><label>Select Plan Duration</label><select id="app-bill-cycle" class="custom-select" onchange="window._saasRefreshAdminBillingBox()">
              <option value="monthly">1 Month — ${esc(d.pricing.currency)} ${d.pricing.price}</option>
              <option value="yearly">1 Year (Save 2 Months) — ${esc(d.pricing.currency)} ${yPrice}</option>
            </select></div>
          </div>
          <div id="admin-pay-details-box">${buildPaymentDetailsHtml(isPk, d.payments.pk, d.payments.global, d.pricing, sc.slug, 'monthly')}</div>

          <div class="doc-card" style="display:block;">
            <b>Submit Payment Reference</b>
            <div class="row theme-filter-bar" style="margin-top:10px;">
              <select id="pay-method" class="custom-select">${isPk ? '<option>EasyPaisa</option><option>Bank Al-Habib</option><option>JazzCash</option><option>Binance Pay</option>' : '<option>Binance Pay / USDT</option><option>Payoneer</option><option>International Bank Wire</option>'}</select>
              <input id="pay-amount" type="number" class="custom-input" value="${d.pricing.price}" placeholder="Amount">
              <input id="pay-trx" class="custom-input" placeholder="Transaction ID / Hash">
              <input id="pay-note" class="custom-input" placeholder="Sender Name / Note">
            </div>
            <button class="green" onclick="window._saasSubmitPay('${esc(d.pricing.currency)}')">📤 Submit Payment & Unlock APK</button>
          </div>

          <h3 style="margin-top:16px;">📜 Payment History</h3>
          <div class="table-wrap"><table><tr><th>Date</th><th>Plan</th><th>Method</th><th>Amount</th><th>Trx ID</th><th>Status</th></tr>
            ${d.requests.map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.billing_cycle || 'monthly')}</td><td>${esc(r.method)}</td><td>${esc(r.currency)} ${r.amount}</td><td>${esc(r.trx_id)}</td><td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="6">No requests yet.</td></tr>'}
          </table></div>
        </div>`;
      window._lastAdminBillingData = d;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load billing.</div>'; }
  }

  window._saasRefreshAdminBillingBox = function () {
    const d = window._lastAdminBillingData;
    if (!d) return;
    const cycle = $('#app-bill-cycle')?.value || 'monthly';
    const isPk = d.school.country === 'PK';
    const amt = cycle === 'yearly' ? (d.pricing.yearly_price || d.pricing.price * 10) : d.pricing.price;
    if ($('#pay-amount')) $('#pay-amount').value = amt;
    if ($('#admin-pay-details-box')) $('#admin-pay-details-box').innerHTML = buildPaymentDetailsHtml(isPk, d.payments.pk, d.payments.global, d.pricing, d.school.slug, cycle);
  };

  window._saasSubmitPay = async function (currency) {
    const billing_cycle = $('#app-bill-cycle')?.value || 'monthly';
    const method = $('#pay-method').value, amount = $('#pay-amount').value, trx_id = $('#pay-trx').value.trim(), note = $('#pay-note').value.trim();
    if (!trx_id) return toast('Enter Transaction ID / Hash', 'error');
    await call('POST', '/saas/payment-submit', { billing_cycle, method, amount, currency, trx_id, note });
    toast('✅ Payment Submitted! Approval par APK auto build ho jayegi.');
    renderAdminAppBilling();
  };

  if (typeof window.loadNotifications === 'function') {
    window.loadNotifications = async function (append = false) {
      const d = $('#notif-date')?.value || '', offset = append ? (window._allNotifications?.length || 0) : 0;
      try {
        const res = await call('GET', `/saas/notifications-paged?offset=${offset}` + (d ? '&date=' + encodeURIComponent(d) : ''));
        const rows = res.rows || [];
        window._allNotifications = append ? [...(window._allNotifications || []), ...rows] : rows;
        filterNotificationsUI();
        const box = $('#notif-list');
        if (box) {
          const info = `<div class="msg info" style="font-size:12px;margin-bottom:10px;">⚡ Server Speed Mode: Logs older than <b>${res.retentionDays || 30} days</b> auto-clear. Use <b>📥 Export Logs</b> anytime to keep permanent backup!</div>`;
          const moreBtn = rows.length >= 40 ? `<div style="text-align:center;margin-top:10px;"><button class="gray btn-xs" onclick="loadNotifications(true)">⬇️ Load 40 Older Logs</button></div>` : '';
          box.innerHTML = info + box.innerHTML + moreBtn;
        }
      } catch (e) {}
    };
  }

  // ============ SUPERADMIN: SEGMENTED SUBSCRIBERS, TRIALS, DEMO, BOARDS & PAYMENTS ============
  function enhanceSuperAdmin() {
    if (!sess || sess.role !== 'SuperAdmin') return;
    const menu = document.querySelector('.sidebar-menu');
    if (!menu) return;

    const addMenu = (attr, label, tabName) => {
      if (!menu.querySelector(`[${attr}="1"]`)) {
        const btn = document.createElement('div');
        btn.className = 'sidebar-item'; btn.setAttribute(attr, '1'); btn.innerHTML = label;
        btn.onclick = () => saTab(tabName, btn);
        menu.insertBefore(btn, menu.lastElementChild);
      }
    };
    addMenu('data-sa-overview', '📊 Subscribers, Trials & Demo', 'SaasOverview');
    addMenu('data-sa-boards', '📚 All Boards & Curriculums', 'SaasBoards');
    addMenu('data-sa-pay', '✅ Pending Approvals', 'PayApprovals');
    addMenu('data-sa-saas', '🌍 SaaS & Payments Control', 'SaasControl');

    document.querySelectorAll('#sa-body table tr').forEach(tr => {
      const delBtn = tr.querySelector('button[onclick*="toggleSchoolStatus"]');
      if (delBtn && !tr.querySelector('[data-sa-apk-btn="1"]')) {
        const m = (delBtn.getAttribute('onclick') || '').match(/toggleSchoolStatus\((\d+)/);
        if (m) {
          const apkBtn = document.createElement('button');
          apkBtn.className = 'btn-xs'; apkBtn.dataset.saApkBtn = '1'; apkBtn.textContent = '📱 Build APK';
          apkBtn.onclick = async () => {
            toast('Triggering GitHub APK Build...', 'info');
            try { const r = await call('POST', `/saas/superadmin/school/${m[1]}/build-apk`); toast(r.message || 'APK Building!'); } catch (e) {}
          };
          delBtn.parentElement.appendChild(apkBtn);
        }
      }
    });
  }

  const _origSaTab = window.saTab;
  window.saTab = async function (name, el) {
    if (['SaasOverview', 'SaasBoards', 'SaasControl', 'PayApprovals'].includes(name)) {
      $$('.sidebar-item').forEach(t => t.classList.remove('active'));
      if (el) el.classList.add('active');
      if (name === 'SaasOverview') return renderSaasOverview();
      if (name === 'SaasBoards') return renderSaasBoardsInspector();
      if (name === 'SaasControl') return renderSaasControlCenter();
      if (name === 'PayApprovals') return renderPayApprovals();
    }
    const r = await _origSaTab(name, el);
    setTimeout(enhanceSuperAdmin, 60);
    return r;
  };

  async function renderSaasOverview() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading SaaS Overview...</div>';
    const d = await call('GET', '/saas/superadmin/overview');
    window._saOverviewData = d;
    b.innerHTML = `
      <div class="card">
        <h2>📊 Subscribers, Trials & Live Demo Monitor</h2>
        <div class="stat-summary-bar">
          <div class="stat-chip"><small>💎 Paid / Subscribed</small><b>${d.paidSchools.length}</b></div>
          <div class="stat-chip"><small>⏳ 24h Trial Schools</small><b>${d.trialSchools.length}</b></div>
          <div class="stat-chip"><small>🧪 Demo Students / Teachers</small><b>${d.demoStats.students} / ${d.demoStats.teachers}</b></div>
          <div class="stat-chip"><small>⏳ Pending Approvals</small><b style="color:#d97706;">${d.payments.filter(p => p.status === 'pending').length}</b></div>
        </div>

        <div class="tabs" id="sa-ov-tabs">
          <div class="tab active" onclick="window._saSwitchOv('paid',this)">💎 Paid / Subscribed (${d.paidSchools.length})</div>
          <div class="tab" onclick="window._saSwitchOv('trial',this)">⏳ Trial Schools (${d.trialSchools.length})</div>
          <div class="tab" onclick="window._saSwitchOv('demo',this)">🧪 Demo Activity</div>
        </div>
        <div id="sa-ov-body"></div>
      </div>`;
    window._saSwitchOv('paid', document.querySelector('#sa-ov-tabs .tab'));
  }

  window._saSwitchOv = function (tab, el) {
    $$('#sa-ov-tabs .tab').forEach(t => t.classList.remove('active'));
    if (el) el.classList.add('active');
    const d = window._saOverviewData, box = $('#sa-ov-body');
    if (!d || !box) return;

    if (tab === 'paid') {
      box.innerHTML = `<div class="table-wrap"><table>
        <tr><th>School</th><th>Country / Board</th><th>Plan & Price</th><th>Due / Expiry</th><th>Status / APK</th><th>A-to-Z Record & Actions</th></tr>
        ${d.paidSchools.map(s => `<tr>
          <td><b>${esc(s.name)}</b><br><small>${esc(s.slug)} • 📞 ${esc(s.phone || '-')} • ✉️ ${esc(s.email || '-')}</small></td>
          <td>${esc(s.country || 'PK')}<br><small>${esc(s.system_type || 'PK_BOARDS')}</small></td>
          <td><span class="badge info">${esc(s.plan_cycle || 'monthly')}</span><br><b>${esc(s.currency || 'Rs.')} ${s.monthly_fee || 0}</b></td>
          <td>Last: ${esc(s.last_paid_date || '-')}<br><b>Exp: ${esc(s.next_due_date || '-')}</b></td>
          <td><span class="badge ${s.status === 'active' ? 'ok' : 'lock'}">${esc(s.plan_status)} / ${esc(s.status)}</span><br><small>APK: ${esc(s.apk_status || 'none')}</small></td>
          <td style="display:flex;gap:4px;flex-wrap:wrap;">
            <button class="green btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z Record</button>
            <button class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button>
            <a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;">⬇️ QR</a>
            <button class="${s.status === 'active' ? 'red' : 'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}')">${s.status === 'active' ? '🔒' : '🔓'}</button>
          </td>
        </tr>`).join('') || '<tr><td colspan="6">No subscribed schools yet.</td></tr>'}
      </table></div>`;
    } else if (tab === 'trial') {
      box.innerHTML = `<div class="table-wrap"><table>
        <tr><th>School</th><th>Country / Board</th><th>Contact</th><th>Trial Expires</th><th>Status</th><th>Actions</th></tr>
        ${d.trialSchools.map(s => `<tr>
          <td><b>${esc(s.name)}</b><br><small>${esc(s.slug)}</small></td>
          <td>${esc(s.country || 'PK')} • ${esc(s.system_type || '')}</td>
          <td>📞 ${esc(s.phone || '-')}<br>✉️ ${esc(s.email || '-')}</td>
          <td><b>${esc((s.trial_ends_at || '-').replace('T', ' ').slice(0, 16))}</b></td>
          <td><span class="badge ${s.status === 'active' ? 'leave' : 'lock'}">${esc(s.status)}</span></td>
          <td style="display:flex;gap:4px;flex-wrap:wrap;">
            <button class="green btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z Record</button>
            <button class="${s.status === 'active' ? 'red' : 'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}')">${s.status === 'active' ? '🔒 Lock' : '🔓 Unlock'}</button>
            <button class="red btn-xs" onclick="deleteSchoolFromSuperAdmin(${s.id},'${esc(s.name)}','')">🗑️</button>
          </td>
        </tr>`).join('') || '<tr><td colspan="6">No active trial schools.</td></tr>'}
      </table></div>`;
    } else {
      const ds = d.demoStats, dr = d.demoRow;
      const lr = Number(ds.lastReset) ? new Date(Number(ds.lastReset)).toLocaleString() : 'Never';
      box.innerHTML = `
        <div class="doc-card" style="display:block;">
          <h3>🧪 Live Demo School Monitor</h3>
          <p>Students in Demo: <b>${ds.students}</b> • Teachers in Demo: <b>${ds.teachers}</b> • Records: <b>${ds.records}</b></p>
          <p>Last Clean Reset: <b>${esc(lr)}</b> (Auto-resets every 1 hour or if overloaded)</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            ${dr ? `<button class="green btn-xs" onclick="window._saInspectFullSchool(${dr.id})">📋 Inspect Demo Data</button>` : ''}
            <button class="red btn-xs" onclick="window._saResetDemoNow()">🔄 Reset Demo Data Now</button>
          </div>
        </div>`;
    }
  };

  window._saResetDemoNow = async function () {
    const r = await call('POST', '/saas/superadmin/demo-reset');
    toast(r.message || 'Demo Reset!');
    renderSaasOverview();
  };

  window._saBuildApkQuick = async function (id) {
    toast('Starting GitHub APK Build...', 'info');
    try { const r = await call('POST', `/saas/superadmin/school/${id}/build-apk`); toast(r.message || 'Started!'); } catch (e) {}
  };

  window._saInspectFullSchool = async function (id) {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Full A-to-Z School Record...</div>';
    const d = await call('GET', `/saas/superadmin/school/${id}/full-record`);
    const s = d.school;
    b.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div><h2 class="m0">📋 A-to-Z Record — ${esc(s.name)}</h2><small>${esc(s.slug)} • ${esc(s.system_type)} • 📞 ${esc(s.phone || '-')} • ✉️ ${esc(s.email || '-')}</small></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-xs" onclick="downloadSchoolFullData(${s.id},'${esc(s.name)}')">📥 Export Full Backup</button>
            <button class="green btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button>
            <a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:8px 12px;">⬇️ Download QR</a>
            <button class="gray btn-xs" onclick="renderSaasOverview()">← Back</button>
          </div>
        </div>
        <div class="stat-summary-bar">
          <div class="stat-chip"><small>Admins</small><b>${d.admins.length}</b></div>
          <div class="stat-chip"><small>Teachers</small><b>${d.teachers.length}</b></div>
          <div class="stat-chip"><small>Students</small><b>${d.students.length}</b></div>
          <div class="stat-chip"><small>Fee Receipts</small><b>${d.fees.length}</b></div>
          <div class="stat-chip"><small>Plan / Cycle</small><b>${esc(s.plan_status)} (${esc(s.plan_cycle || 'monthly')})</b></div>
          <div class="stat-chip"><small>Expiry Date</small><b>${esc((s.next_due_date || s.trial_ends_at || '-').slice(0, 10))}</b></div>
        </div>

        <h3>👑 Admins (${d.admins.length})</h3>
        <div class="table-wrap"><table><tr><th>Name</th><th>Username</th><th>Status</th></tr>
          ${d.admins.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.user)}</td><td>${esc(a.status)}</td></tr>`).join('') || '<tr><td colspan="3">None</td></tr>'}
        </table></div>

        <h3>👨‍🏫 Teachers (${d.teachers.length})</h3>
        <div class="table-wrap"><table><tr><th>Name</th><th>Username</th><th>Phone</th><th>Joined</th></tr>
          ${d.teachers.map(t => `<tr><td>${esc(t.name)}</td><td>${esc(t.email)}</td><td>${esc(t.phone || '-')}</td><td>${esc(t.joining_date || '-')}</td></tr>`).join('') || '<tr><td colspan="4">None</td></tr>'}
        </table></div>

        <h3>🎓 Students (${d.students.length})</h3>
        <div class="table-wrap"><table><tr><th>Name</th><th>Parent</th><th>Class</th><th>ID/CNIC</th><th>Phone</th><th>Portal</th></tr>
          ${d.students.map(st => `<tr><td>${esc(st.name)}</td><td>${esc(st.parent_name || '-')}</td><td>${esc(st.class)}</td><td>${esc(st.cnic || '-')}</td><td>${esc(st.phone || '-')}</td><td>${st.portalLocked ? 'Locked' : 'Active'}</td></tr>`).join('') || '<tr><td colspan="6">None</td></tr>'}
        </table></div>

        <h3>💳 Subscription Billing History (${d.billingHistory.length})</h3>
        <div class="table-wrap"><table><tr><th>Date</th><th>Plan</th><th>Amount</th><th>Method</th><th>Next Due</th></tr>
          ${d.billingHistory.map(p => `<tr><td>${esc(p.paid_date)}</td><td>${esc(p.month)} ${esc(p.year)}</td><td>${esc(s.currency || '')} ${p.amount}</td><td>${esc(p.method)}</td><td>${esc(p.next_due_after || '-')}</td></tr>`).join('') || '<tr><td colspan="5">No payments yet</td></tr>'}
        </table></div>
      </div>`;
  };

  async function renderSaasBoardsInspector() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Boards & Curriculums...</div>';
    const d = await call('GET', '/saas/superadmin/overview');
    b.innerHTML = `
      <div class="card">
        <h2>📚 All Countries, Boards & Curriculums Inspector (${d.boards.length})</h2>
        <p style="font-size:13px;color:#64748b;margin-bottom:14px;">Inspect classes, subjects, exam structures & grading policies for every country and board available on your platform:</p>
        ${d.boards.map(bd => `
          <div class="doc-card" style="display:block;">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
              <b style="font-size:15px;color:var(--theme-mid);">${esc(bd.label)}</b>
              <span class="badge info">Currency: ${esc(bd.currency)} • ID: ${esc(bd.id_label)} • Weekend: ${esc(bd.weekend_days)}</span>
            </div>
            <div style="font-size:12.5px;margin-bottom:4px;"><b>Classes:</b> ${esc(bd.classes.join(', '))}</div>
            <div style="font-size:12.5px;margin-bottom:6px;"><b>Exams:</b> ${esc(bd.exams.join(', '))}</div>
            <div style="font-size:12.5px;margin-bottom:6px;"><b>Grading:</b> ${bd.grading.map(g => `<span class="badge ok" style="margin:2px;">${esc(g.grade)} (${g.min}-${g.max}%)</span>`).join('')}</div>
            ${bd.sampleSubjects ? `<details style="font-size:12px;margin-top:6px;"><summary style="cursor:pointer;font-weight:700;">📖 View Class-wise Subjects</summary><div style="margin-top:6px;">${Object.entries(bd.sampleSubjects).map(([cl, subs]) => `<div><b>${esc(cl)}:</b> ${esc(subs.join(', '))}</div>`).join('')}</div></details>` : ''}
          </div>
        `).join('')}
      </div>`;
  }

  async function renderSaasControlCenter() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading SaaS Settings...</div>';
    const cfg = await call('GET', '/saas/superadmin/config');
    window._saSaasCfg = cfg;
    b.innerHTML = `
      <div class="card">
        <h2>🌍 Global SaaS, Trial Mode & Payment Gateways Control</h2>
        <div class="row theme-filter-bar">
          <div><label>Platform Domain / URL (for APKs & QR)</label><input id="scfg-url" class="custom-input" value="${esc(cfg.platform_url || location.origin)}"></div>
          <div><label>Trial Duration (Hours)</label><input id="scfg-trial" type="number" class="custom-input" value="${cfg.trial_hours || 24}"></div>
          <div><label>Demo Timer (Minutes)</label><input id="scfg-demo" type="number" class="custom-input" value="${cfg.demo_minutes || 60}"></div>
          <div><label>Delete Expired Trials After (Days)</label><input id="scfg-deldays" type="number" class="custom-input" value="${cfg.trial_delete_after_days || 3}"></div>
          <div><label>Log Retention (Days)</label><input id="scfg-logdays" type="number" class="custom-input" value="${cfg.log_retention_days || 30}"></div>
        </div>
        <div style="display:flex;gap:18px;flex-wrap:wrap;margin-bottom:16px;align-items:center;">
          <label style="display:flex;align-items:center;gap:8px;margin:0;"><input type="checkbox" id="scfg-freetrial" ${cfg.free_trial_enabled !== false ? 'checked' : ''}> Enable Free 24h Trial Option (Uncheck for Paid-Only)</label>
          <label style="display:flex;align-items:center;gap:8px;margin:0;"><input type="checkbox" id="scfg-autolock" ${cfg.auto_lock_expired ? 'checked' : ''}> Auto-Lock Expired Trials & Subscriptions</label>
          <button class="red btn-xs" onclick="window._saRunCleanup()">🧹 Run Cleanup Now</button>
        </div>

        <h3>🇵🇰 Pakistan Payment Accounts</h3>
        <div class="row theme-filter-bar">
          <div><label>EasyPaisa Number</label><input id="scfg-ep" class="custom-input" value="${esc(cfg.payments.pk.easypaisa_number || '')}"></div>
          <div><label>JazzCash Number</label><input id="scfg-jc" class="custom-input" value="${esc(cfg.payments.pk.jazzcash_number || '')}"></div>
          <div><label>Bank Name</label><input id="scfg-bn" class="custom-input" value="${esc(cfg.payments.pk.bank_name || '')}"></div>
          <div><label>Account Title</label><input id="scfg-bt" class="custom-input" value="${esc(cfg.payments.pk.bank_title || '')}"></div>
          <div><label>Account # / IBAN</label><input id="scfg-ba" class="custom-input" value="${esc(cfg.payments.pk.bank_account || '')}"></div>
        </div>
        <input id="scfg-pk-inst" class="custom-input" value="${esc(cfg.payments.pk.instructions || '')}" placeholder="Pakistan Payment Instructions">

        <h3>🌍 Foreign Payments (Polar.sh + Binance Pay + Payoneer + Bank Wire)</h3>
        <div class="row theme-filter-bar">
          <div><label>Polar.sh Auto Card Checkout URL</label><input id="scfg-polar" class="custom-input" value="${esc(cfg.payments.global.polar_checkout_url || '')}" placeholder="https://buy.polar.sh/..."></div>
          <div><label>Polar Webhook Secret</label><input id="scfg-psec" type="password" class="custom-input" value="${esc(cfg.polar_webhook_secret || '')}" placeholder="whsec_..."></div>
          <div><label>🟡 Binance Pay ID</label><input id="scfg-bpid" class="custom-input" value="${esc(cfg.payments.global.binance_pay_id || '')}"></div>
          <div><label>🟡 Binance USDT Address (TRC20/BEP20)</label><input id="scfg-busdt" class="custom-input" value="${esc(cfg.payments.global.binance_usdt_address || '')}"></div>
          <div><label>🟡 Binance Network</label><input id="scfg-bnet" class="custom-input" value="${esc(cfg.payments.global.binance_network || 'USDT (TRC20 / BEP20)')}"></div>
          <div><label>🌐 Payoneer Email</label><input id="scfg-payo" class="custom-input" value="${esc(cfg.payments.global.payoneer_email || '')}"></div>
          <div><label>🏦 International Bank Name</label><input id="scfg-ibn" class="custom-input" value="${esc(cfg.payments.global.intl_bank_name || '')}"></div>
          <div><label>🏦 International IBAN</label><input id="scfg-iban" class="custom-input" value="${esc(cfg.payments.global.intl_iban || '')}"></div>
          <div><label>🏦 SWIFT / BIC Code</label><input id="scfg-swift" class="custom-input" value="${esc(cfg.payments.global.intl_swift || '')}"></div>
        </div>
        <input id="scfg-gl-inst" class="custom-input" value="${esc(cfg.payments.global.instructions || '')}" placeholder="Global Payment Instructions">
        <div class="msg info" style="font-size:12px;">Polar.sh Webhook URL: <b>${location.origin}/api/saas/webhook/polar</b></div>

        <h3>💰 Region-Wise Monthly & Yearly Pricing</h3>
        <div class="table-wrap"><table><tr><th>Region</th><th>Currency</th><th>Monthly Price</th><th>Yearly Price</th><th>Polar Monthly URL</th><th>Polar Yearly URL</th></tr>
          ${Object.entries(cfg.pricing).map(([k, p]) => `<tr>
            <td><b>${esc(p.label)}</b></td>
            <td><input class="scfg-pcur custom-input m0" data-key="${k}" value="${esc(p.currency)}"></td>
            <td><input type="number" class="scfg-pamt custom-input m0" data-key="${k}" value="${p.price}"></td>
            <td><input type="number" class="scfg-pyamt custom-input m0" data-key="${k}" value="${p.yearly_price || p.price * 10}"></td>
            <td><input class="scfg-purl custom-input m0" data-key="${k}" value="${esc(p.polar_url || '')}" placeholder="https://buy.polar.sh/..."></td>
            <td><input class="scfg-pyurl custom-input m0" data-key="${k}" value="${esc(p.polar_yearly_url || '')}" placeholder="https://buy.polar.sh/..."></td>
          </tr>`).join('')}
        </table></div>
        <button class="green w-100" onclick="window._saSaveSaasConfig()">💾 Save All Global SaaS Settings</button>
      </div>`;
  }

  window._saSaveSaasConfig = async function () {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    cfg.platform_url = $('#scfg-url').value.trim();
    cfg.free_trial_enabled = !!$('#scfg-freetrial').checked;
    cfg.trial_hours = Number($('#scfg-trial').value) || 24;
    cfg.demo_minutes = Number($('#scfg-demo').value) || 60;
    cfg.trial_delete_after_days = Number($('#scfg-deldays').value) || 3;
    cfg.log_retention_days = Number($('#scfg-logdays').value) || 30;
    cfg.auto_lock_expired = !!$('#scfg-autolock').checked;
    cfg.polar_webhook_secret = $('#scfg-psec').value.trim();
    cfg.payments.pk = {
      easypaisa_name: 'EasyPaisa', easypaisa_number: $('#scfg-ep').value.trim(),
      jazzcash_number: $('#scfg-jc').value.trim(), bank_name: $('#scfg-bn').value.trim(),
      bank_title: $('#scfg-bt').value.trim(), bank_account: $('#scfg-ba').value.trim(),
      instructions: $('#scfg-pk-inst').value.trim()
    };
    cfg.payments.global = {
      polar_checkout_url: $('#scfg-polar').value.trim(),
      binance_pay_id: $('#scfg-bpid').value.trim(), binance_usdt_address: $('#scfg-busdt').value.trim(),
      binance_network: $('#scfg-bnet').value.trim(), payoneer_email: $('#scfg-payo').value.trim(),
      intl_bank_name: $('#scfg-ibn').value.trim(), intl_iban: $('#scfg-iban').value.trim(),
      intl_swift: $('#scfg-swift').value.trim(), instructions: $('#scfg-gl-inst').value.trim()
    };
    $$('.scfg-pcur').forEach(inp => {
      const k = inp.dataset.key;
      if (cfg.pricing[k]) {
        cfg.pricing[k].currency = inp.value.trim();
        cfg.pricing[k].price = Number(document.querySelector(`.scfg-pamt[data-key="${k}"]`).value) || 0;
        cfg.pricing[k].yearly_price = Number(document.querySelector(`.scfg-pyamt[data-key="${k}"]`).value) || 0;
        cfg.pricing[k].polar_url = document.querySelector(`.scfg-purl[data-key="${k}"]`).value.trim();
        cfg.pricing[k].polar_yearly_url = document.querySelector(`.scfg-pyurl[data-key="${k}"]`).value.trim();
      }
    });
    await call('PUT', '/saas/superadmin/config', cfg);
    toast('✅ Global SaaS Settings Saved!');
  };

  window._saRunCleanup = async function () { toast('Running cleanup...', 'info'); const r = await call('POST', '/saas/superadmin/run-cleanup'); toast('✅ Cleanup Complete! ' + (r.summary?.join(', ') || 'All clean')); };

  async function renderPayApprovals() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Approvals...</div>';
    const rows = await call('GET', '/saas/superadmin/payments');
    b.innerHTML = `<div class="card"><h2>✅ Payment Approvals & Auto APK Delivery (${rows.length})</h2>
      <div class="table-wrap"><table><tr><th>Date</th><th>School</th><th>Plan</th><th>Method</th><th>Amount</th><th>Trx ID / Note</th><th>Status</th><th>Action</th></tr>
        ${rows.map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td><b>${esc(r.school_name)}</b><br><small>${esc(r.school_slug)} (${esc(r.country)})</small></td><td><span class="badge info">${esc(r.billing_cycle || 'monthly')}</span></td><td>${esc(r.method)}</td><td><b>${esc(r.currency)} ${r.amount}</b></td><td><code>${esc(r.trx_id)}</code><br><small>${esc(r.note || '')}</small></td><td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td><td>${r.status === 'pending' ? `<button class="green btn-xs" onclick="window._saApprovePay(${r.id})">✅ Approve & APK</button> <button class="red btn-xs" onclick="window._saRejectPay(${r.id})">✕</button>` : '-'}</td></tr>`).join('') || '<tr><td colspan="8">No requests yet.</td></tr>'}
      </table></div></div>`;
  }

  window._saApprovePay = async id => { toast('Approving & Building APK...', 'info'); const r = await call('POST', `/saas/superadmin/payments/${id}/approve`); toast(r.message || 'Approved!'); renderPayApprovals(); };
  window._saRejectPay = async id => { await call('POST', `/saas/superadmin/payments/${id}/reject`); toast('Rejected'); renderPayApprovals(); };

  // ============ CLEAN PROFESSIONAL SAAS LANDING PAGE (NO THEME BTN, NO SCHOOL CODE LOAD BOX, NO LOCAL WALLET NUMBERS) ============
  function shouldShowSaasLanding() {
    if (token) return false;
    const u = new URLSearchParams(location.search).get('school');
    return !u || !u.trim();
  }

  async function renderSaasLandingIfNeeded() {
    if (!shouldShowSaasLanding()) return;
    const appEl = document.getElementById('app');
    if (!appEl || appEl.querySelector('#saas-landing-page')) return;
    const boot = await fetchSaasBootstrap();
    const pricing = boot?.pricing || {}, templates = boot?.templates || {};
    const activeKey = window._saasState.selectedPreset || 'PK_BOARDS';
    const cycle = window._saasState.cycle || 'monthly';
    const trialOn = boot?.free_trial_enabled !== false;

    appEl.innerHTML = `
      <div class="saas-page" id="saas-landing-page">
        <div class="saas-container">
          <div class="saas-nav">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="saas-logo-box">🏫</div>
              <div>
                <h2 class="m0" style="font-size:19px;color:#153324;">SchoolField Cloud</h2>
                <small style="color:#68766B;font-weight:600;">Global School Management ERP + Branded Android App</small>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button class="gray btn-xs" onclick="window._saasOpenClientSignIn()">🔐 Client Portal Sign In</button>
              ${trialOn ? `<button class="gray btn-xs" onclick="window._saasOpenRegisterModal('trial')">⏳ ${boot?.trial_hours || 24}h Free Trial</button>` : ''}
              <button class="green btn-xs" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Get Started / Subscribe</button>
            </div>
          </div>

          <div class="saas-hero">
            <div class="saas-panel">
              <div class="saas-tag">🌍 Built for Global Schools, Colleges & Academies</div>
              <div class="saas-h1">Launch Your School Portal & Branded Android App in Minutes</div>
              <p style="color:#5B6B60;font-size:14.5px;margin-bottom:14px;">
                Dedicated isolated cloud database, automated fee & payroll ledger, results & attendance, plus your own downloadable Android App & QR Code — tailored to your country's curriculum.
              </p>

              <div style="font-size:12px;font-weight:800;color:#19472F;">🧪 TRY 1-HOUR INTERACTIVE DEMO (CREATE STUDENTS, TEACHERS & TEST ALL 3 PORTALS):</div>
              <div class="saas-demo-row">
                <button class="saas-demo-btn" onclick="window._saasDemoLogin('Admin')"><span style="font-size:21px;">👑</span><span>Admin Demo</span></button>
                <button class="saas-demo-btn" onclick="window._saasDemoLogin('Teacher')"><span style="font-size:21px;">👨‍🏫</span><span>Teacher Demo</span></button>
                <button class="saas-demo-btn" onclick="window._saasDemoLogin('Parent')"><span style="font-size:21px;">👨‍👩‍👧</span><span>Parent Demo</span></button>
              </div>

              <div>
                <b style="font-size:13px;color:#153324;">🌐 Select Region / Board to Preview System:</b>
                <div class="saas-chip-list">
                  ${Object.entries(pricing).map(([k, p]) => `<span class="saas-chip ${k === activeKey ? 'active' : ''}" onclick="window._saasSelectPreset('${k}',this)">${esc(p.label)}</span>`).join('')}
                </div>
                <div class="saas-spec-box" id="saas-preset-preview"></div>
              </div>
            </div>

            <div class="saas-plan-box">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                  <span style="font-size:12px;font-weight:700;color:#E5C878;text-transform:uppercase;letter-spacing:1px;">Enterprise School Plan</span>
                  <div class="saas-cycle-toggle">
                    <button type="button" class="saas-cycle-btn ${cycle === 'monthly' ? 'active' : ''}" onclick="window._saasSetCycle('monthly',this)">Monthly</button>
                    <button type="button" class="saas-cycle-btn ${cycle === 'yearly' ? 'active' : ''}" onclick="window._saasSetCycle('yearly',this)">Yearly (2 Mo Free)</button>
                  </div>
                </div>
                <div id="saas-price-display" style="font-size:34px;font-weight:800;color:#fff;margin:8px 0;"></div>
                <div id="saas-plan-region-label" style="font-size:13px;color:#D2DDD6;margin-bottom:14px;"></div>

                <ul class="saas-feature-ul">
                  <li>✅ Dedicated Isolated Cloud Database per School</li>
                  <li>✅ Custom Branded Android APK + Downloadable QR Code</li>
                  <li>✅ Admin, Teacher & Parent Portals Included</li>
                  <li>✅ Automated Fees, Payroll, Profit/Loss & Exam Reports</li>
                  <li>✅ Print A4 / A5 / Thermal Receipts & WhatsApp Share</li>
                  <li>✅ Region-Matched Classes, Subjects, Currency & Grading</li>
                </ul>
              </div>

              <div>
                <button type="button" class="w-100" onclick="window._saasOpenRegisterModal('direct_buy')" style="background:linear-gradient(135deg,#E5C878,#C8A24A)!important;color:#133423!important;font-weight:800!important;margin-bottom:10px;">💎 Subscribe & Get Your App Now</button>
                ${trialOn ? `<button type="button" class="gray w-100" onclick="window._saasOpenRegisterModal('trial')" style="margin-bottom:12px;">⏳ Start ${boot?.trial_hours || 24}-Hour Free Trial</button>` : ''}
                <div style="text-align:center;font-size:11.5px;color:#CBD5E1;">
                  🔒 256-Bit SSL Encrypted • Global Cards, Crypto & Wire Supported
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <span onclick="showSuperAdminLogin()" style="position:fixed;bottom:8px;right:10px;opacity:.08;cursor:pointer;z-index:9999;">•</span>
    `;
    window._saasRenderPresetPreview(activeKey, templates, pricing);
  }

  window._saasSetCycle = function (c, btn) {
    window._saasState.cycle = c;
    document.querySelectorAll('.saas-cycle-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const boot = window._saasState.bootstrap;
    window._saasRenderPresetPreview(window._saasState.selectedPreset, boot?.templates || {}, boot?.pricing || {});
  };

  window._saasSelectPreset = function (key, el) {
    window._saasState.selectedPreset = key;
    document.querySelectorAll('.saas-chip').forEach(c => c.classList.remove('active'));
    if (el) el.classList.add('active');
    const boot = window._saasState.bootstrap;
    window._saasRenderPresetPreview(key, boot?.templates || {}, boot?.pricing || {});
  };

  window._saasRenderPresetPreview = function (key, templates, pricing) {
    const box = document.getElementById('saas-preset-preview');
    const priceEl = document.getElementById('saas-price-display');
    const regEl = document.getElementById('saas-plan-region-label');
    const t = templates[key] || {}, p = pricing[key] || {};
    const cycle = window._saasState.cycle || 'monthly';
    const amt = cycle === 'yearly' ? (p.yearly_price || (p.price || 0) * 10) : (p.price || 0);
    if (priceEl) priceEl.innerHTML = `${esc(p.currency || t.currency || '$')} ${Number(amt).toLocaleString()} <span style="font-size:14px;font-weight:500;color:#CBD5E1;">/ ${cycle === 'yearly' ? 'year' : 'month'}</span>`;
    if (regEl) regEl.textContent = p.label || key;
    if (box) {
      box.innerHTML = `
        <div><b>Classes:</b> ${esc((t.classes || []).slice(0, 7).join(', '))}${(t.classes || []).length > 7 ? '...' : ''}</div>
        <div style="margin-top:4px;"><b>Exams:</b> ${esc((t.exams || []).slice(0, 4).join(', '))}</div>
        <div style="margin-top:4px;"><b>Parent ID:</b> ${esc(t.id_label || 'ID')} • <b>Currency:</b> ${esc(t.currency || '$')}</div>
      `;
    }
  };

  // Clean Client Sign In Modal (Only if someone didn't bookmark their school URL)
  window._saasOpenClientSignIn = function () {
    const lastSlug = localStorage.getItem('schoolhub_last_slug') || '';
    openModalBox(`
      <h3 style="margin-top:0;">🔐 Client School Portal</h3>
      <p style="font-size:12.5px;color:#64748b;">Enter your assigned School Portal ID (or open your school's direct link / Android App):</p>
      <input id="saas-client-slug" class="custom-input" value="${esc(lastSlug && lastSlug !== 'demo' ? lastSlug : '')}" placeholder="Enter School Portal ID (e.g. alfajar)">
      <button class="green w-100" onclick="const s=($('#saas-client-slug').value||'').trim().toLowerCase()||'default';setSchoolSlug(s);location.href='/?school='+encodeURIComponent(s);">Open My School Portal →</button>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>
    `, '400px');
  };

  window._saasDemoLogin = async function (role) {
    try {
      toast(`Launching 1-Hour ${role} Demo...`, 'info');
      const r = await call('POST', '/saas/demo-login', { role });
      token = r.token; sess = { role: r.role, name: r.name, id: r.id, school: 'demo' };
      setSchoolSlug('demo'); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess));
      sessionStorage.setItem('demo_expires_at', String(r.demoExpiresAt || (Date.now() + 3600000)));
      await loadBgLogo(); if (role !== 'Parent') await loadAllSubjects();
      if (role === 'Admin') adminPanel(); else if (role === 'Teacher') teacherPanel(); else parentPanel();
      showWelcomeAnimation(role, r.name);
    } catch (e) {}
  };

  window._saasOpenRegisterModal = async function (mode = 'direct_buy') {
    const boot = window._saasState.bootstrap || (await fetchSaasBootstrap());
    if (mode === 'trial' && boot?.free_trial_enabled === false) mode = 'direct_buy';
    const pricing = boot?.pricing || {}, sel = window._saasState.selectedPreset || 'PK_BOARDS';
    const cycle = window._saasState.cycle || 'monthly';
    const isBuy = mode === 'direct_buy';

    openModalBox(`
      <h3 style="margin-top:0;">${isBuy ? '💎 Subscribe & Launch Your School + App' : `⏳ Start ${boot?.trial_hours || 24}-Hour Free Trial`}</h3>
      <div class="row" style="margin-bottom:0;">
        <div><label>Country & Board</label><select id="sreg-sys" class="custom-select" onchange="window._saasRefreshModalCheckout()">
          ${Object.entries(pricing).map(([k, p]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}
        </select></div>
        ${isBuy ? `<div><label>Billing Plan</label><select id="sreg-cycle" class="custom-select" onchange="window._saasRefreshModalCheckout()">
          <option value="monthly" ${cycle === 'monthly' ? 'selected' : ''}>1 Month Plan</option>
          <option value="yearly" ${cycle === 'yearly' ? 'selected' : ''}>1 Year Plan (Save 2 Months)</option>
        </select></div>` : ''}
      </div>
      <input id="sreg-name" class="custom-input" placeholder="School / Academy Name" oninput="if(!$('#sreg-slug').dataset.ed)$('#sreg-slug').value=this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')">
      <div class="row" style="margin-bottom:0;">
        <input id="sreg-slug" class="custom-input" placeholder="Portal ID (e.g. oakridge)" oninput="this.dataset.ed='1'">
        <input id="sreg-cur" class="custom-input" value="${esc(pricing[sel]?.currency || 'Rs.')}" placeholder="Currency">
      </div>
      <div class="row" style="margin-bottom:0;">
        <input id="sreg-phone" class="custom-input" placeholder="WhatsApp / Phone">
        <input id="sreg-email" class="custom-input" placeholder="Admin Email">
      </div>
      <input id="sreg-aname" class="custom-input" placeholder="Principal / Admin Full Name">
      <div class="row" style="margin-bottom:0;">
        <input id="sreg-auser" class="custom-input" placeholder="Admin Username">
        <input id="sreg-apass" type="password" class="custom-input" placeholder="Admin Password (6+ chars)">
      </div>
      ${isBuy ? `
        <div id="sreg-checkout-box" style="margin:10px 0;">Loading payment options...</div>
        <div class="row" style="margin-bottom:0;">
          <select id="sreg-pay-method" class="custom-select"><option>EasyPaisa</option><option>Bank Al-Habib</option><option>Binance Pay / USDT</option><option>Payoneer</option><option>International Bank</option><option>Card (Polar.sh)</option></select>
          <input id="sreg-trx" class="custom-input" placeholder="Transaction ID / Reference #">
        </div>
      ` : ''}
      <button class="green w-100" onclick="window._saasSubmitRegister(this,'${mode}')">${isBuy ? '💎 Complete Subscription & Get Credentials + App' : '⏳ Launch Free Trial'}</button>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>
    `, '560px');
    if (isBuy) window._saasRefreshModalCheckout();
  };

  window._saasRefreshModalCheckout = async function () {
    const sys = $('#sreg-sys')?.value || 'PK_BOARDS';
    const cycle = $('#sreg-cycle')?.value || 'monthly';
    const boot = window._saasState.bootstrap;
    const p = boot?.pricing?.[sys];
    if (p && $('#sreg-cur')) $('#sreg-cur').value = p.currency;
    const box = $('#sreg-checkout-box');
    if (!box) return;
    const d = await call('GET', `/saas/checkout-methods?system_type=${encodeURIComponent(sys)}`, undefined, true).catch(() => null);
    if (d) box.innerHTML = buildPaymentDetailsHtml(d.isPk, d.pk, d.global, d.pricing, $('#sreg-slug')?.value || '', cycle);
  };

  window._saasSubmitRegister = async function (btn, mode = 'direct_buy') {
    const payload = {
      mode,
      billing_cycle: $('#sreg-cycle')?.value || 'monthly',
      system_type: $('#sreg-sys').value, name: $('#sreg-name').value.trim(), slug: $('#sreg-slug').value.trim(),
      currency: $('#sreg-cur').value.trim(), phone: $('#sreg-phone').value.trim(), email: $('#sreg-email').value.trim(),
      admin_name: $('#sreg-aname').value.trim(), admin_user: $('#sreg-auser').value.trim(), admin_pass: $('#sreg-apass').value,
      pay_method: $('#sreg-pay-method')?.value || '', trx_id: $('#sreg-trx')?.value.trim() || ''
    };
    if (!payload.name || !payload.slug || !payload.admin_user || payload.admin_pass.length < 6) {
      return toast('Fill School Name, Portal ID, Username & 6+ char Password', 'error');
    }
    if (mode === 'direct_buy' && !payload.trx_id && !payload.pay_method.includes('Polar')) {
      return toast('Enter Transaction ID / Reference #', 'error');
    }
    btn.disabled = true; btn.textContent = '⏳ Provisioning Cloud Portal...';
    try {
      const r = await call('POST', '/saas/register-school', payload);
      token = r.token; sess = { role: 'Admin', name: r.name, id: r.id, school: r.school };
      setSchoolSlug(r.school); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess));
      await loadBgLogo(); await loadAllSubjects(); adminPanel();

      // Show Professional Launch Kit (Credentials + Portal URL + APK + Downloadable QR Code)
      const credsTxt = `School: ${payload.name}\nPortal URL: ${r.portal_url}\nAdmin Username: ${r.credentials.user}\nAdmin Password: ${r.credentials.pass}\nAndroid APK Link: ${r.apk_url}`;
      openModalBox(`
        <div style="text-align:center;">
          <h2 style="margin:0 0 6px;color:#19472F;">🎉 Your School Portal Is Ready!</h2>
          <p style="font-size:13px;color:#64748b;margin-bottom:14px;">Save your official Admin login credentials, Android App & QR Code below:</p>
          <div style="background:#FAF5E8;border:1.5px solid #C8A24A;border-radius:14px;padding:14px;text-align:left;font-size:13px;margin-bottom:14px;">
            <div><b>🏫 Portal URL:</b> <a href="${esc(r.portal_url)}" target="_blank">${esc(r.portal_url)}</a></div>
            <div><b>👑 Admin Username:</b> <code>${esc(r.credentials.user)}</code></div>
            <div><b>🔑 Admin Password:</b> <code>${esc(r.credentials.pass)}</code></div>
            <div><b>📊 Status:</b> <span class="badge info">${esc(r.plan_status)} (${esc(r.plan_cycle)})</span></div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:14px;">
            <img src="${esc(r.qr_url)}" style="width:130px;height:130px;border-radius:12px;border:1.5px solid #C8A24A;background:#fff;padding:6px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
              <a href="${esc(r.qr_url)}?download=1" download="${esc(r.school)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ Download QR PNG</a>
              <button class="gray btn-xs" onclick="navigator.clipboard.writeText(${JSON.stringify(credsTxt)});toast('Credentials Copied!');">📋 Copy Credentials</button>
            </div>
          </div>
          <button class="green w-100" onclick="this.closest('.modal-overlay').remove();aTab('AppBilling',document.querySelector('[data-saas-app-tab]'));">📱 Go to App (.APK) & Billing</button>
        </div>
      `, '480px');
    } catch (e) {
      btn.disabled = false;
      btn.textContent = mode === 'direct_buy' ? '💎 Complete Subscription & Get Credentials + App' : '⏳ Launch Free Trial';
    }
  };

  if (typeof window.showLogin === 'function') {
    const _origShowLogin = window.showLogin;
    window.showLogin = async function () {
      if (shouldShowSaasLanding()) { loadUserTheme(); return renderSaasLandingIfNeeded(); }
      await _origShowLogin(); await fetchSaasBootstrap(true); localizeVisibleUi();
    };
  }

  new MutationObserver(() => {
    patchFinanceDelete(); enhanceAdminSidebar(); enhanceSuperAdmin(); renderDemoOrTrialBars(); localizeVisibleUi();
    if (shouldShowSaasLanding() && document.querySelector('.login-card') && !document.getElementById('saas-landing-page')) renderSaasLandingIfNeeded();
  }).observe(document.body, { childList: true, subtree: true });

  setTimeout(async () => {
    await fetchSaasBootstrap(); patchFinanceDelete(); enhanceAdminSidebar(); enhanceSuperAdmin(); renderDemoOrTrialBars(); localizeVisibleUi();
    if (shouldShowSaasLanding()) renderSaasLandingIfNeeded();
  }, 50);
})();