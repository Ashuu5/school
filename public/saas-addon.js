// ============================================================
// SCHOOLHUB GLOBAL SAAS + GLOSSY DASHBOARD + AUTO APK ADDON
// ============================================================
(function () {
  const LOOK_LIST = [
    { id: 'glossy-3d', name: '💎 Glossy 3D Luxury' },
    { id: 'aurora-glass', name: '✨ Aurora Glass' },
    { id: 'royal-satin', name: '👑 Royal Satin' },
    { id: 'obsidian-gold', name: '🖤 Dark Obsidian Gold' }
  ];

  // 1. Inject Full Glossy Dashboard + Animated SaaS Landing + Sidebar Search CSS
  if (!document.getElementById('saas-glossy-style')) {
    const st = document.createElement('style');
    st.id = 'saas-glossy-style';
    st.textContent = `
      body {
        background:
          radial-gradient(circle at 12% 10%, var(--theme-tint) 0%, transparent 45%),
          radial-gradient(circle at 88% 85%, var(--theme-tint) 0%, transparent 45%),
          var(--bg-cream) !important;
      }
      .card {
        position: relative;
        background: linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(255,253,248,0.88) 55%, var(--theme-tint) 145%) !important;
        border: 1.5px solid rgba(200,162,74,0.45) !important;
        box-shadow: 0 14px 34px rgba(15,24,20,0.08), inset 0 2px 1px rgba(255,255,255,0.95) !important;
        overflow: hidden;
      }
      .card::before {
        content: ""; position: absolute; top: 0; left: 0; right: 0; height: 4px;
        background: linear-gradient(90deg, var(--theme-light), var(--gold-primary), var(--theme-mid));
      }
      th {
        background: linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(0,0,0,0.14) 100%), linear-gradient(135deg, var(--theme-light) 0%, var(--theme-mid) 100%) !important;
        color: #FBF7EE !important;
        border-bottom: 2px solid var(--gold-primary) !important;
      }
      .stat-chip {
        background: linear-gradient(160deg, rgba(255,255,255,0.96) 0%, var(--theme-tint) 100%) !important;
        border: 1.5px solid rgba(200,162,74,0.45) !important;
        box-shadow: 0 8px 18px rgba(0,0,0,0.06), inset 0 2px 0 #fff !important;
      }
      [data-look="aurora-glass"] .card {
        background: rgba(255,255,255,0.72) !important;
        backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
        border: 1.5px solid rgba(255,255,255,0.85) !important;
      }
      [data-look="royal-satin"] .card {
        background: linear-gradient(145deg, var(--theme-tint) 0%, #fff 55%, var(--theme-tint) 100%) !important;
        border: 2px solid var(--gold-primary) !important;
      }
      [data-look="royal-satin"] .card > h2:first-child {
        background: linear-gradient(90deg, var(--theme-mid), var(--theme-light));
        color: #FBF7EE !important; padding: 10px 16px; border-radius: 12px;
        border-bottom: 2px solid var(--gold-primary);
      }
      [data-look="obsidian-gold"] { --theme-text: #F6F1E4; --theme-muted: #C8D0C9; }
      body[data-look="obsidian-gold"] {
        background: radial-gradient(circle at 20% 20%, var(--theme-glow) 0%, transparent 45%), linear-gradient(160deg, #0D1411 0%, var(--theme-deep) 65%, #070B09 100%) !important;
        color: #F6F1E4 !important;
      }
      [data-look="obsidian-gold"] .card, [data-look="obsidian-gold"] .sh-modal-card {
        background: linear-gradient(145deg, var(--theme-dark) 0%, #101914 100%) !important;
        border: 1.5px solid rgba(200,162,74,0.5) !important; color: #F6F1E4 !important;
      }
      [data-look="obsidian-gold"] .table-wrap, [data-look="obsidian-gold"] table, [data-look="obsidian-gold"] td {
        background: rgba(12,20,16,0.85) !important; color: #F3EEE2 !important;
      }
      [data-look="obsidian-gold"] .theme-filter-bar, [data-look="obsidian-gold"] .stat-chip, [data-look="obsidian-gold"] .doc-card {
        background: rgba(255,255,255,0.08) !important; color: #F6F1E4 !important;
      }
      [data-look="obsidian-gold"] .stat-chip b, [data-look="obsidian-gold"] h1, [data-look="obsidian-gold"] h2, [data-look="obsidian-gold"] h3 { color: var(--gold-soft) !important; }

      /* Sidebar Search */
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

      /* Animated SaaS Landing */
      @keyframes saasFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
      @keyframes saasFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes saasPulseGlow { 0%,100% { box-shadow: 0 0 0 0 var(--theme-glow); } 50% { box-shadow: 0 0 22px 2px var(--theme-glow); } }

      .saas-shell { max-width: 1220px; margin: 0 auto; padding: 28px 18px 60px; position: relative; z-index: 2; animation: saasFadeUp .55s ease; }
      .saas-topbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 24px; }
      .saas-brand { display: flex; align-items: center; gap: 12px; }
      .saas-brand-badge {
        width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 24px;
        background: linear-gradient(145deg, var(--theme-light), var(--theme-dark)); border: 1.5px solid var(--gold-primary);
        color: #FBF7EE; box-shadow: 0 8px 20px var(--theme-shadow); animation: saasFloat 3.6s ease-in-out infinite;
      }
      .saas-grid { display: grid; grid-template-columns: 1.35fr 0.95fr; gap: 22px; align-items: start; }
      @media (max-width: 960px) { .saas-grid { grid-template-columns: 1fr; } }
      .saas-hero-card {
        background: linear-gradient(145deg, rgba(255,255,255,0.95), var(--theme-tint) 135%);
        border: 1.5px solid rgba(200,162,74,0.5); border-radius: 26px; padding: 30px;
        box-shadow: 0 22px 48px rgba(15,24,20,0.10), inset 0 2px 1px #fff;
      }
      .saas-pill {
        display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 50px;
        background: var(--theme-tint); border: 1px solid var(--gold-primary); color: var(--theme-mid);
        font-size: 12px; font-weight: 700; margin-bottom: 14px;
      }
      .saas-hero-title { font-size: 32px; line-height: 1.22; font-weight: 800; margin-bottom: 12px; color: var(--theme-text); }
      @media (max-width: 600px) { .saas-hero-title { font-size: 24px; } .saas-hero-card { padding: 20px; } }
      .saas-demo-strip {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 18px 0;
      }
      @media (max-width: 540px) { .saas-demo-strip { grid-template-columns: 1fr; } }
      .saas-demo-btn {
        padding: 13px 12px !important; border-radius: 16px !important; font-size: 13px !important;
        flex-direction: column; gap: 4px !important; animation: saasPulseGlow 2.8s infinite;
      }
      .saas-country-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
      .saas-country-chip {
        padding: 7px 12px; border-radius: 50px; border: 1.5px solid #E2D9C2; background: #fff;
        font-size: 12px; font-weight: 700; cursor: pointer; transition: all .2s ease; color: var(--theme-text);
      }
      .saas-country-chip.active {
        background: linear-gradient(135deg, var(--theme-light), var(--theme-mid)); color: #FBF7EE;
        border-color: var(--gold-primary); box-shadow: 0 4px 12px var(--theme-shadow);
      }
      .saas-preview-box {
        background: rgba(255,255,255,0.85); border: 1.5px solid #EAE0C8; border-radius: 16px;
        padding: 14px; font-size: 12.5px; margin-top: 10px;
      }
      .demo-timer-bar {
        position: sticky; top: 0; z-index: 9998; margin-bottom: 14px;
        background: linear-gradient(90deg, var(--theme-dark), var(--theme-mid));
        color: #FBF7EE; border: 1.5px solid var(--gold-primary); border-radius: 16px;
        padding: 10px 16px; display: flex; justify-content: space-between; align-items: center;
        flex-wrap: wrap; gap: 10px; box-shadow: 0 8px 22px var(--theme-shadow);
      }
      .trial-banner {
        background: linear-gradient(135deg, #FFFBEB, var(--theme-tint)); border: 1.5px solid var(--gold-primary);
        border-radius: 16px; padding: 12px 16px; margin-bottom: 14px;
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
      }
    `;
    document.head.appendChild(st);
  }

  window._saasState = { bootstrap: null, schoolMeta: null, selectedPreset: 'PK_BOARDS' };

  function getActiveCurrency() {
    return (window._saasState.schoolMeta && window._saasState.schoolMeta.currency) ||
      (window.schoolData && window.schoolData.currency) || 'Rs.';
  }
  function getActiveCountry() {
    return (window._saasState.schoolMeta && window._saasState.schoolMeta.country) || 'PK';
  }
  function getActiveIdLabel() {
    return (window._saasState.schoolMeta && window._saasState.schoolMeta.id_label) || 'Parent CNIC';
  }

  window.applyDashboardLook = function (lookId) {
    const l = lookId || 'glossy-3d';
    document.documentElement.setAttribute('data-look', l);
    document.body.setAttribute('data-look', l);
    localStorage.setItem('schoolhub_look_' + (getSchoolSlug() || 'default'), l);
  };

  function syncDynamicManifest(slug) {
    const link = document.querySelector('link[rel="manifest"]');
    if (link) link.href = `/api/saas/manifest.json${slug ? `?school=${encodeURIComponent(slug)}` : ''}`;
  }

  async function fetchSaasBootstrap(force = false) {
    const sl = getSchoolSlug();
    if (!force && window._saasState.bootstrap && window._saasState.lastSlug === sl) return window._saasState.bootstrap;
    const d = await call('GET', '/saas/bootstrap' + (sl ? `?school=${encodeURIComponent(sl)}` : ''), undefined, true).catch(() => null);
    if (d) {
      window._saasState.bootstrap = d;
      window._saasState.lastSlug = sl;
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
    if (tpl && Array.isArray(tpl.classes) && typeof CLASSES !== 'undefined') {
      if (meta.system_type !== 'PK_BOARDS') {
        CLASSES.length = 0;
        CLASSES.push(...tpl.classes);
      }
    }
    const exams = (Array.isArray(meta.exams) && meta.exams.length) ? meta.exams : (tpl?.exams || []);
    if (exams.length && typeof EXAM_OPTIONS !== 'undefined') {
      EXAM_OPTIONS.length = 0;
      EXAM_OPTIONS.push(...exams);
    }
    const savedLook = localStorage.getItem('schoolhub_look_' + (meta.slug || 'default')) || meta.look_style || 'glossy-3d';
    applyDashboardLook(savedLook);
    if (meta.theme_id && !localStorage.getItem(getThemeKey())) {
      applyTheme(meta.theme_id);
    }
  }

  // Hook loadBgLogo to also pull country/currency/look metadata
  if (typeof window.loadBgLogo === 'function') {
    const _origLoadBg = window.loadBgLogo;
    window.loadBgLogo = async function () {
      const s = await _origLoadBg();
      await fetchSaasBootstrap(true);
      return s;
    };
  }

  // 2. Dynamic Currency, Guardian ID Label & CNIC Flex Observer (Non-invasive)
  let obsLock = false;
  function localizeVisibleUi() {
    if (obsLock) return;
    const cur = getActiveCurrency();
    const country = getActiveCountry();
    const idLabel = getActiveIdLabel();
    obsLock = true;
    try {
      if (country !== 'PK') {
        ['#s-ci', '#ed-st-cnic', '#sa-s-cnic'].forEach(sel => {
          const inp = document.querySelector(sel);
          if (inp) {
            inp.removeAttribute('maxlength');
            inp.removeAttribute('oninput');
            inp.removeAttribute('inputmode');
            inp.placeholder = idLabel;
          }
        });
        const uInp = document.querySelector('#u');
        if (uInp && $('#role')?.value === 'Parent') uInp.placeholder = idLabel;
      }
      if (cur !== 'Rs.') {
        const walker = document.createTreeWalker(document.getElementById('app') || document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          if (node.nodeValue && node.nodeValue.includes('Rs. ')) {
            node.nodeValue = node.nodeValue.replace(/Rs\.\s/g, cur + ' ');
          }
        }
      }
    } finally {
      obsLock = false;
    }
  }

  // 3. Fix Finance Delete Notification (Show Name, Category, Amount instead of #ID)
  function patchFinanceDelete() {
    if (window._finDeletePatched) return;
    if (typeof window._finDeleteItem === 'function') {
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
  }

  // 4. Admin Left Sidebar Search Bar + Apps/Billing Tab
  const MENU_ALIASES = {
    search: 'student admission profile roll cnic',
    add: 'new student admission bulk',
    attendance: 'present absent leave daily',
    diary: 'homework daily task',
    teachers: 'staff faculty add edit',
    salaries: 'payroll pay slip teacher',
    fee: 'dues challan receipt unpaid paid invoice',
    finance: 'accounts profit loss expense collection cash',
    messages: 'notice announcement pdf syllabus word document',
    grading: 'gpa marks percentage result policy',
    locked: 'blocked restricted defaulter',
    notifications: 'logs history audit deleted edited',
    classes: 'grade section promote',
    subjects: 'course curriculum books',
    support: 'help ticket whatsapp',
    app: 'apk billing upgrade pay download',
    settings: 'logo password theme look country currency'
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
      for (const [k, words] of Object.entries(MENU_ALIASES)) {
        if (txt.includes(k) && words.includes(q)) { aliasHit = true; break; }
      }
      const ok = !q || txt.includes(q) || aliasHit;
      item.style.display = ok ? 'flex' : 'none';
      if (ok) vis++;
    });
    let empty = menu.querySelector('.sidebar-no-match');
    if (!vis) {
      if (!empty) {
        empty = document.createElement('div');
        empty.className = 'sidebar-no-match';
        empty.textContent = 'No matching function found';
        menu.appendChild(empty);
      }
    } else if (empty) empty.remove();
  };

  window.openFirstMatchedAdminTab = function () {
    const first = Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item')).find(x => x.style.display !== 'none');
    if (first) first.click();
  };

  function enhanceAdminSidebar() {
    if (!sess || sess.role !== 'Admin') return;
    const sidebar = document.querySelector('.sidebar');
    const menu = document.querySelector('.sidebar-menu');
    if (!sidebar || !menu) return;

    if (!sidebar.querySelector('.sidebar-search-wrap')) {
      const sw = document.createElement('div');
      sw.className = 'sidebar-search-wrap';
      sw.innerHTML = `<span class="sidebar-search-icon">🔍</span><input id="admin-menu-search" class="sidebar-search-input" placeholder="Search functions..." oninput="filterAdminSidebar(this.value)" onkeydown="if(event.key==='Enter')openFirstMatchedAdminTab()"><button type="button" id="admin-menu-clear" class="sidebar-search-clear" onclick="filterAdminSidebar('')">✕</button>`;
      sidebar.insertBefore(sw, menu);
    }

    if (!menu.querySelector('[data-saas-app-tab="1"]')) {
      const item = document.createElement('div');
      item.className = 'sidebar-item';
      item.dataset.saasAppTab = '1';
      item.innerHTML = '📱 App & Subscription';
      item.onclick = function () { aTab('AppBilling', item); };
      const settingsItem = Array.from(menu.querySelectorAll('.sidebar-item')).find(x => x.textContent.includes('Settings'));
      if (settingsItem) menu.insertBefore(item, settingsItem);
      else menu.appendChild(item);
    }
  }

  // 5. Demo Timer Bar + Trial Countdown Banner
  let demoTimerInt = null;
  function renderDemoOrTrialBars() {
    if (!token || !sess) return;
    const main = document.querySelector('.main-content');
    if (!main) return;

    if (sess.school === 'demo') {
      const exp = Number(sessionStorage.getItem('demo_expires_at') || 0);
      if (exp && !document.getElementById('demo-timer-bar')) {
        const bar = document.createElement('div');
        bar.id = 'demo-timer-bar';
        bar.className = 'demo-timer-bar no-print';
        bar.innerHTML = `
          <div>
            <b>🧪 LIVE DEMO MODE</b> — <span id="demo-countdown" style="color:#F5DF98;font-weight:800;">60:00</span> left
            <div style="font-size:11.5px;opacity:.85;">Create students, teachers, fees & switch portals live!</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Admin')">👑 Admin</button>
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Teacher')">👨‍🏫 Teacher</button>
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Parent')">👨‍👩‍👧 Parent</button>
            <button class="green btn-xs" onclick="window._saasOpenRegisterModal()">🚀 Get My Own School</button>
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
            clearInterval(demoTimerInt); demoTimerInt = null;
            token = null; sess = null; sessionStorage.clear();
            showLogin();
            openModalBox(`<div style="text-align:center;"><h2>⏱️ 1-Hour Demo Ended</h2><p style="color:#64748b;">Ready to launch your own school with custom branding & Android APK?</p><button class="green w-100" onclick="this.closest('.modal-overlay').remove();window._saasOpenRegisterModal()">🚀 Create My School</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button></div>`, '400px');
            return;
          }
          const m = String(Math.floor(diff / 60000)).padStart(2, '0');
          const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
          if (el) el.textContent = `${m}:${s}`;
        }, 1000);
      }
    }

    const meta = window._saasState.schoolMeta;
    if (sess.role === 'Admin' && meta && meta.plan_status === 'trial' && meta.trial_ends_at && !document.getElementById('trial-top-banner')) {
      const hrsLeft = Math.max(0, Math.ceil((new Date(meta.trial_ends_at).getTime() - Date.now()) / 3600000));
      const tb = document.createElement('div');
      tb.id = 'trial-top-banner';
      tb.className = 'trial-banner no-print';
      tb.innerHTML = `
        <div><b>⏳ Free Trial Active</b> — <b>${hrsLeft} hour(s)</b> remaining. Subscribe to unlock your custom <b>Android APK</b> & keep your portal active!</div>
        <button class="green btn-xs" onclick="aTab('AppBilling',document.querySelector('[data-saas-app-tab]'))">📱 Upgrade & Get APK</button>`;
      main.insertBefore(tb, main.firstChild);
    }
  }

  // Guard destructive actions during Demo
  const _origCall = window.call;
  window.call = async function (m, u, b, s) {
    if (sess && sess.school === 'demo') {
      if (u === '/admins/me/password' || (u.startsWith('/admins/') && m === 'DELETE')) {
        toast('Password change / Admin delete is disabled in Live Demo!', 'info');
        throw { error: 'Demo protected' };
      }
    }
    return _origCall(m, u, b, s);
  };

  // 6. Override Admin Settings & Add "App & Subscription" Tab + Paged Notifications
  const _origATab = window.aTab;
  window.aTab = async function (name, el) {
    if (name === 'AppBilling') {
      $$('.sidebar-item').forEach(t => t.classList.remove('active'));
      if (el) el.classList.add('active');
      return renderAdminAppBilling();
    }
    const res = await _origATab(name, el);
    if (name === 'Settings') injectLookAndCountrySettings();
    return res;
  };

  async function injectLookAndCountrySettings() {
    const card = document.querySelector('#a-body .card');
    if (!card || card.querySelector('#saas-look-card')) return;
    await fetchSaasBootstrap();
    const meta = window._saasState.schoolMeta || {};
    const curLook = localStorage.getItem('schoolhub_look_' + (getSchoolSlug() || 'default')) || meta.look_style || 'glossy-3d';
    const curTheme = localStorage.getItem(getThemeKey()) || meta.theme_id || 'emerald';
    const div = document.createElement('div');
    div.id = 'saas-look-card';
    div.style.cssText = 'margin-top:26px;padding-top:20px;border-top:1.5px dashed #E2D9C2;';
    div.innerHTML = `
      <h3>🎨 Dashboard Look, Theme & Country Education System</h3>
      <div class="row theme-filter-bar">
        <div>
          <label>School Color Theme</label>
          <select id="sc-def-theme" class="custom-select" onchange="applyTheme(this.value)">
            ${THEME_LIST.map(t => `<option value="${t.id}" ${t.id === curTheme ? 'selected' : ''}>${t.name}</option>`).join('')}
          </select>
        </div>
        <div>
          <label>Full Dashboard Glossy Look</label>
          <select id="sc-def-look" class="custom-select" onchange="applyDashboardLook(this.value)">
            ${LOOK_LIST.map(l => `<option value="${l.id}" ${l.id === curLook ? 'selected' : ''}>${l.name}</option>`).join('')}
          </select>
        </div>
        <div>
          <label>Currency Symbol</label>
          <input id="sc-currency" class="custom-input" value="${esc(meta.currency || 'Rs.')}" placeholder="Rs. / $ / AED / £">
        </div>
        <div>
          <label>Parent Login ID Label</label>
          <input id="sc-idlabel" class="custom-input" value="${esc(meta.id_label || 'Parent CNIC')}" placeholder="CNIC / Emirates ID / Email">
        </div>
      </div>
      <div class="row theme-filter-bar">
        <div>
          <label>Education System Template</label>
          <select id="sc-sys-type" class="custom-select">
            <option value="PK_BOARDS" ${meta.system_type === 'PK_BOARDS' ? 'selected' : ''}>🇵🇰 Pakistan (Matric / FSc Boards)</option>
            <option value="PK_OLEVELS" ${meta.system_type === 'PK_OLEVELS' ? 'selected' : ''}>🎓 Cambridge O / A Levels</option>
            <option value="US_K12" ${meta.system_type === 'US_K12' ? 'selected' : ''}>🇺🇸 USA (K-12 System)</option>
            <option value="ME_INTL" ${meta.system_type === 'ME_INTL' ? 'selected' : ''}>🇦🇪 Middle East (UAE / KSA)</option>
            <option value="UK_GCSE" ${meta.system_type === 'UK_GCSE' ? 'selected' : ''}>🇬🇧 United Kingdom (GCSE)</option>
            <option value="IN_CBSE" ${meta.system_type === 'IN_CBSE' ? 'selected' : ''}>🇮🇳 India (CBSE / ICSE)</option>
            <option value="CUSTOM" ${meta.system_type === 'CUSTOM' ? 'selected' : ''}>⚙️ Custom Curriculum</option>
          </select>
        </div>
        <label style="display:flex;align-items:center;gap:8px;margin-top:20px;">
          <input type="checkbox" id="sc-apply-cur"> Reset & Apply Selected System Classes/Subjects/Exams
        </label>
      </div>
      <button class="green" onclick="window._saasSaveSchoolAppearance()">💾 Save Look & Region System</button>
    `;
    card.appendChild(div);
  }

  window._saasSaveSchoolAppearance = async function () {
    const theme_id = $('#sc-def-theme').value;
    const look_style = $('#sc-def-look').value;
    const currency = $('#sc-currency').value.trim();
    const id_label = $('#sc-idlabel').value.trim();
    const system_type = $('#sc-sys-type').value;
    const apply_curriculum = !!$('#sc-apply-cur')?.checked;
    await call('PUT', '/saas/school-appearance', { theme_id, look_style, currency, id_label, system_type, apply_curriculum });
    applyTheme(theme_id);
    applyDashboardLook(look_style);
    await fetchSaasBootstrap(true);
    if (apply_curriculum) await loadAllSubjects();
    toast('✅ Appearance & System Saved!');
    if (apply_curriculum) adminPanel();
  };

  async function renderAdminAppBilling() {
    const b = $('#a-body'); b.innerHTML = '<div class="card">Loading App & Billing...</div>';
    try {
      const d = await call('GET', '/saas/school-billing-apk');
      const sc = d.school, pk = d.payments.pk, gl = d.payments.global;
      const isPk = sc.country === 'PK';
      const polarUrl = d.pricing.polar_url || gl.polar_checkout_url || '';
      const polarWithMeta = polarUrl ? (polarUrl + (polarUrl.includes('?') ? '&' : '?') + 'metadata[school_slug]=' + encodeURIComponent(sc.slug)) : '';

      b.innerHTML = `
        <div class="card">
          <h2>📱 My School Android App (APK) & Subscription</h2>
          <div class="stat-summary-bar">
            <div class="stat-chip"><small>School Code</small><b>${esc(sc.slug)}</b></div>
            <div class="stat-chip"><small>Plan Status</small><b style="text-transform:uppercase;">${esc(sc.plan_status)}</b></div>
            <div class="stat-chip"><small>Monthly Fee</small><b>${esc(d.pricing.currency)} ${d.pricing.price}</b></div>
            <div class="stat-chip"><small>Next Due / Trial End</small><b>${esc((sc.next_due_date || sc.trial_ends_at || '-').slice(0, 10))}</b></div>
          </div>

          <div class="doc-card" style="background:linear-gradient(135deg,#EEF6F0,#FFFBEB);border-color:var(--gold-primary);">
            <div>
              <b style="font-size:15.5px;">📲 Android App (.APK) Status:
                ${d.apk.status === 'ready' ? '<span class="badge ok">✅ Ready to Download!</span>' : d.apk.status === 'building' ? '<span class="badge leave">⏳ Building (~3 mins)...</span>' : '<span class="badge lock">🔒 Unlocks on Subscription</span>'}
              </b>
              <div style="font-size:12.5px;color:#64748b;margin-top:4px;">Direct Portal Link: <b>${location.origin}/?school=${esc(sc.slug)}</b></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${d.apk.status === 'ready' ? `<a href="${d.apk.downloadUrl}" target="_blank" class="share-btn wa" style="text-decoration:none;">⬇️ Download .APK</a>` : ''}
              ${d.apk.qrUrl ? `<a href="${d.apk.qrUrl}" target="_blank" class="share-btn copy" style="text-decoration:none;">📷 View QR Code</a>` : ''}
              <button class="gray btn-xs" onclick="aTab('AppBilling')">🔄 Refresh Status</button>
            </div>
          </div>

          <h3 style="margin-top:20px;">💳 Pay / Renew Subscription</h3>
          ${polarWithMeta ? `
            <div class="doc-card" style="display:block;border-color:#16a34a;">
              <b>🌍 Instant Auto Checkout (Visa / Mastercard / Apple Pay via Polar.sh)</b>
              <p style="font-size:12.5px;color:#64748b;margin:6px 0 10px;">No screenshot needed! Payment hote hi aapka portal & APK automatically active ho jayega.</p>
              <a href="${esc(polarWithMeta)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically Now (${esc(d.pricing.currency)} ${d.pricing.price})</a>
            </div>
          ` : ''}

          <div class="doc-card" style="display:block;">
            <b>${isPk ? '🇵🇰 Pakistan Payment Accounts' : '🌍 International Bank / Payoneer Transfer'}</b>
            <div style="font-size:13px;margin:8px 0;line-height:1.8;">
              ${isPk ? `
                ${pk.easypaisa_number ? `<div>• <b>${esc(pk.easypaisa_name || 'EasyPaisa')}:</b> <code>${esc(pk.easypaisa_number)}</code></div>` : ''}
                ${pk.jazzcash_number ? `<div>• <b>JazzCash:</b> <code>${esc(pk.jazzcash_number)}</code></div>` : ''}
                ${pk.bank_account ? `<div>• <b>${esc(pk.bank_name || 'Bank Al-Habib')} (${esc(pk.bank_title || '')}):</b> <code>${esc(pk.bank_account)}</code></div>` : ''}
                <small style="color:#64748b;">${esc(pk.instructions || '')}</small>
              ` : `
                ${gl.payoneer_email ? `<div>• <b>Payoneer:</b> <code>${esc(gl.payoneer_email)}</code></div>` : ''}
                ${gl.intl_iban ? `<div>• <b>${esc(gl.intl_bank_name || 'Bank IBAN')}:</b> <code>${esc(gl.intl_iban)}</code> ${gl.intl_swift ? `(SWIFT: ${esc(gl.intl_swift)})` : ''}</div>` : ''}
                <small style="color:#64748b;">${esc(gl.instructions || '')}</small>
              `}
            </div>
            <div class="row theme-filter-bar" style="margin-top:10px;">
              <input id="pay-method" class="custom-input" value="${isPk ? 'EasyPaisa / Bank Al-Habib' : 'Payoneer / Bank Wire'}" placeholder="Method">
              <input id="pay-amount" type="number" class="custom-input" value="${d.pricing.price}" placeholder="Amount">
              <input id="pay-trx" class="custom-input" placeholder="Transaction ID / Reference #">
              <input id="pay-note" class="custom-input" placeholder="Sender Name / Note">
            </div>
            <button class="green" onclick="window._saasSubmitPay('${esc(d.pricing.currency)}')">📤 Submit Payment for Approval & Auto APK</button>
          </div>

          <h3 style="margin-top:18px;">📜 My Payment Requests</h3>
          <div class="table-wrap"><table><tr><th>Date</th><th>Method</th><th>Amount</th><th>Trx ID</th><th>Status</th></tr>
            ${d.requests.map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.method)}</td><td>${esc(r.currency)} ${r.amount}</td><td>${esc(r.trx_id)}</td><td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="5">No requests submitted yet.</td></tr>'}
          </table></div>
        </div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load billing details.</div>'; }
  }

  window._saasSubmitPay = async function (currency) {
    const method = $('#pay-method').value.trim();
    const amount = $('#pay-amount').value;
    const trx_id = $('#pay-trx').value.trim();
    const note = $('#pay-note').value.trim();
    if (!trx_id) return toast('Enter Transaction ID', 'error');
    await call('POST', '/saas/payment-submit', { method, amount, currency, trx_id, note });
    toast('✅ Payment Submitted! Admin approval par APK auto build ho jayegi.');
    renderAdminAppBilling();
  };

  // Override Notifications loader with Fast 40-item Paged Loader + Retention Notice
  if (typeof window.loadNotifications === 'function') {
    window.loadNotifications = async function (append = false) {
      const d = $('#notif-date')?.value || '';
      const offset = append ? (window._allNotifications?.length || 0) : 0;
      try {
        const res = await call('GET', `/saas/notifications-paged?offset=${offset}` + (d ? '&date=' + encodeURIComponent(d) : ''));
        const rows = res.rows || [];
        window._allNotifications = append ? [...(window._allNotifications || []), ...rows] : rows;
        filterNotificationsUI();
        const box = $('#notif-list');
        if (box) {
          const info = `<div class="msg info" style="font-size:12px;margin-bottom:10px;">⚡ Server Speed Protection: Logs older than <b>${res.retentionDays || 30} days</b> auto-clear. Use <b>📥 Export Logs</b> anytime to keep permanent records!</div>`;
          const moreBtn = rows.length >= 40 ? `<div style="text-align:center;margin-top:10px;"><button class="gray btn-xs" onclick="loadNotifications(true)">⬇️ Load 40 Older Logs</button></div>` : '';
          box.innerHTML = info + box.innerHTML + moreBtn;
        }
      } catch (e) {}
    };
  }

  // 7. SuperAdmin SaaS Control Center + Approvals + 1-Click APK Build
  function enhanceSuperAdmin() {
    if (!sess || sess.role !== 'SuperAdmin') return;
    const menu = document.querySelector('.sidebar-menu');
    if (!menu) return;
    if (!menu.querySelector('[data-sa-saas="1"]')) {
      const cBtn = document.createElement('div');
      cBtn.className = 'sidebar-item';
      cBtn.dataset.saSaas = '1';
      cBtn.innerHTML = '🌍 SaaS & Payments Control';
      cBtn.onclick = () => saTab('SaasControl', cBtn);
      menu.insertBefore(cBtn, menu.lastElementChild);

      const pBtn = document.createElement('div');
      pBtn.className = 'sidebar-item';
      pBtn.dataset.saPay = '1';
      pBtn.innerHTML = '✅ Pending Approvals';
      pBtn.onclick = () => saTab('PayApprovals', pBtn);
      menu.insertBefore(pBtn, cBtn);
    }

    // Add "📱 APK" button to every school row if missing
    document.querySelectorAll('#sa-body table tr').forEach(tr => {
      const delBtn = tr.querySelector('button[onclick*="toggleSchoolStatus"]');
      if (delBtn && !tr.querySelector('[data-sa-apk-btn="1"]')) {
        const m = (delBtn.getAttribute('onclick') || '').match(/toggleSchoolStatus\((\d+)/);
        if (m) {
          const apkBtn = document.createElement('button');
          apkBtn.className = 'btn-xs';
          apkBtn.dataset.saApkBtn = '1';
          apkBtn.textContent = '📱 Build APK';
          apkBtn.onclick = async () => {
            toast('Triggering GitHub APK Build...', 'info');
            try {
              const r = await call('POST', `/saas/superadmin/school/${m[1]}/build-apk`);
              toast(r.message || 'APK Building!');
            } catch (e) {}
          };
          delBtn.parentElement.appendChild(apkBtn);
        }
      }
    });
  }

  const _origSaTab = window.saTab;
  window.saTab = async function (name, el) {
    if (name === 'SaasControl') {
      $$('.sidebar-item').forEach(t => t.classList.remove('active'));
      if (el) el.classList.add('active');
      return renderSaasControlCenter();
    }
    if (name === 'PayApprovals') {
      $$('.sidebar-item').forEach(t => t.classList.remove('active'));
      if (el) el.classList.add('active');
      return renderPayApprovals();
    }
    const r = await _origSaTab(name, el);
    setTimeout(enhanceSuperAdmin, 60);
    return r;
  };

  async function renderSaasControlCenter() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading SaaS Settings...</div>';
    const cfg = await call('GET', '/saas/superadmin/config');
    window._saSaasCfg = cfg;
    b.innerHTML = `
      <div class="card">
        <h2>🌍 Global SaaS, Domain & Payment Gateways Control</h2>
        <div class="row theme-filter-bar">
          <div><label>Platform Domain / URL (for APKs & Links)</label><input id="scfg-url" class="custom-input" value="${esc(cfg.platform_url || location.origin)}" placeholder="https://yourdomain.com"></div>
          <div><label>Free Trial Hours (e.g. 24 or 48)</label><input id="scfg-trial" type="number" class="custom-input" value="${cfg.trial_hours || 48}"></div>
          <div><label>Demo Timer (Minutes)</label><input id="scfg-demo" type="number" class="custom-input" value="${cfg.demo_minutes || 60}"></div>
          <div><label>Delete Expired Unpaid Trials (Days)</label><input id="scfg-deldays" type="number" class="custom-input" value="${cfg.trial_delete_after_days || 3}"></div>
          <div><label>Notification Retention (Days)</label><input id="scfg-logdays" type="number" class="custom-input" value="${cfg.log_retention_days || 30}"></div>
        </div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:16px;align-items:center;">
          <label style="display:flex;align-items:center;gap:8px;margin:0;"><input type="checkbox" id="scfg-autolock" ${cfg.auto_lock_expired ? 'checked' : ''}> Auto-Lock Expired Trials & Overdue Schools</label>
          <button class="red btn-xs" onclick="window._saRunCleanup()">🧹 Run Cleanup Now (Demo / Expired Trials / Old Logs)</button>
        </div>

        <h3>🇵🇰 Pakistan Payment Accounts</h3>
        <div class="row theme-filter-bar">
          <div><label>EasyPaisa Number</label><input id="scfg-ep" class="custom-input" value="${esc(cfg.payments.pk.easypaisa_number || '')}"></div>
          <div><label>JazzCash Number (Optional)</label><input id="scfg-jc" class="custom-input" value="${esc(cfg.payments.pk.jazzcash_number || '')}"></div>
          <div><label>Bank Name</label><input id="scfg-bn" class="custom-input" value="${esc(cfg.payments.pk.bank_name || '')}"></div>
          <div><label>Account Title</label><input id="scfg-bt" class="custom-input" value="${esc(cfg.payments.pk.bank_title || '')}"></div>
          <div><label>Account # / IBAN</label><input id="scfg-ba" class="custom-input" value="${esc(cfg.payments.pk.bank_account || '')}"></div>
        </div>
        <input id="scfg-pk-inst" class="custom-input" value="${esc(cfg.payments.pk.instructions || '')}" placeholder="Pakistan Payment Instructions">

        <h3>🌍 International (USA / Middle East / UK — Polar.sh + Payoneer + Wire)</h3>
        <div class="row theme-filter-bar">
          <div><label>Default Polar.sh Checkout Link (Auto Card)</label><input id="scfg-polar" class="custom-input" value="${esc(cfg.payments.global.polar_checkout_url || '')}" placeholder="https://buy.polar.sh/..."></div>
          <div><label>Polar Webhook Secret (Optional)</label><input id="scfg-psec" type="password" class="custom-input" value="${esc(cfg.polar_webhook_secret || '')}" placeholder="whsec_..."></div>
          <div><label>Payoneer Email (Manual Option)</label><input id="scfg-payo" class="custom-input" value="${esc(cfg.payments.global.payoneer_email || '')}" placeholder="you@email.com"></div>
          <div><label>International Bank / SWIFT</label><input id="scfg-ibn" class="custom-input" value="${esc(cfg.payments.global.intl_bank_name || '')}"></div>
          <div><label>International IBAN</label><input id="scfg-iban" class="custom-input" value="${esc(cfg.payments.global.intl_iban || '')}"></div>
          <div><label>SWIFT / BIC Code</label><input id="scfg-swift" class="custom-input" value="${esc(cfg.payments.global.intl_swift || '')}"></div>
        </div>
        <input id="scfg-gl-inst" class="custom-input" value="${esc(cfg.payments.global.instructions || '')}" placeholder="Global Payment Instructions">
        <div class="msg info" style="font-size:12px;">Polar.sh Webhook URL: <b>${location.origin}/api/saas/webhook/polar</b></div>

        <h3>💰 Region-Wise Pricing & Per-Region Polar Links</h3>
        <div class="table-wrap"><table><tr><th>Region</th><th>Currency</th><th>Monthly Price</th><th>Specific Polar Checkout URL (Optional)</th></tr>
          ${Object.entries(cfg.pricing).map(([k, p]) => `<tr>
            <td><b>${esc(p.label)}</b><br><small>${esc(k)}</small></td>
            <td><input class="scfg-pcur custom-input m0" data-key="${k}" value="${esc(p.currency)}"></td>
            <td><input type="number" class="scfg-pamt custom-input m0" data-key="${k}" value="${p.price}"></td>
            <td><input class="scfg-purl custom-input m0" data-key="${k}" value="${esc(p.polar_url || '')}" placeholder="https://buy.polar.sh/..."></td>
          </tr>`).join('')}
        </table></div>

        <button class="green w-100" onclick="window._saSaveSaasConfig()">💾 Save All Global SaaS Settings</button>
      </div>`;
  }

  window._saSaveSaasConfig = async function () {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    cfg.platform_url = $('#scfg-url').value.trim();
    cfg.trial_hours = Number($('#scfg-trial').value) || 48;
    cfg.demo_minutes = Number($('#scfg-demo').value) || 60;
    cfg.trial_delete_after_days = Number($('#scfg-deldays').value) || 3;
    cfg.log_retention_days = Number($('#scfg-logdays').value) || 30;
    cfg.auto_lock_expired = !!$('#scfg-autolock').checked;
    cfg.polar_webhook_secret = $('#scfg-psec').value.trim();
    cfg.payments.pk = {
      easypaisa_name: 'EasyPaisa',
      easypaisa_number: $('#scfg-ep').value.trim(),
      jazzcash_number: $('#scfg-jc').value.trim(),
      bank_name: $('#scfg-bn').value.trim(),
      bank_title: $('#scfg-bt').value.trim(),
      bank_account: $('#scfg-ba').value.trim(),
      instructions: $('#scfg-pk-inst').value.trim()
    };
    cfg.payments.global = {
      polar_checkout_url: $('#scfg-polar').value.trim(),
      payoneer_email: $('#scfg-payo').value.trim(),
      intl_bank_name: $('#scfg-ibn').value.trim(),
      intl_iban: $('#scfg-iban').value.trim(),
      intl_swift: $('#scfg-swift').value.trim(),
      instructions: $('#scfg-gl-inst').value.trim()
    };
    $$('.scfg-pcur').forEach(inp => {
      const k = inp.dataset.key;
      if (cfg.pricing[k]) {
        cfg.pricing[k].currency = inp.value.trim();
        cfg.pricing[k].price = Number(document.querySelector(`.scfg-pamt[data-key="${k}"]`).value) || 0;
        cfg.pricing[k].polar_url = document.querySelector(`.scfg-purl[data-key="${k}"]`).value.trim();
      }
    });
    await call('PUT', '/saas/superadmin/config', cfg);
    toast('✅ Global SaaS Settings Saved!');
  };

  window._saRunCleanup = async function () {
    toast('Running maintenance...', 'info');
    const r = await call('POST', '/saas/superadmin/run-cleanup');
    toast('✅ Cleanup Complete! ' + (r.summary?.join(', ') || 'All clean'));
  };

  async function renderPayApprovals() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Payment Approvals...</div>';
    const rows = await call('GET', '/saas/superadmin/payments');
    b.innerHTML = `
      <div class="card">
        <h2>✅ Payment Approvals & Auto APK Delivery (${rows.length})</h2>
        <div class="table-wrap"><table><tr><th>Date</th><th>School</th><th>Method</th><th>Amount</th><th>Trx ID / Note</th><th>Status</th><th>Action</th></tr>
          ${rows.map(r => `<tr>
            <td>${esc((r.created_at || '').slice(0, 10))}</td>
            <td><b>${esc(r.school_name)}</b><br><small>${esc(r.school_slug)} (${esc(r.country)})</small></td>
            <td>${esc(r.method)}</td>
            <td><b>${esc(r.currency)} ${r.amount}</b></td>
            <td><code>${esc(r.trx_id)}</code><br><small>${esc(r.note || '')}</small></td>
            <td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td>
            <td style="display:flex;gap:6px;flex-wrap:wrap;">
              ${r.status === 'pending' ? `<button class="green btn-xs" onclick="window._saApprovePay(${r.id})">✅ Approve & Build APK</button><button class="red btn-xs" onclick="window._saRejectPay(${r.id})">✕</button>` : '-'}
            </td>
          </tr>`).join('') || '<tr><td colspan="7">No payment requests yet.</td></tr>'}
        </table></div>
      </div>`;
  }

  window._saApprovePay = async id => {
    toast('Approving & Starting APK Build...', 'info');
    const r = await call('POST', `/saas/superadmin/payments/${id}/approve`);
    toast(r.message || 'Approved!');
    renderPayApprovals();
  };
  window._saRejectPay = async id => {
    await call('POST', `/saas/superadmin/payments/${id}/reject`);
    toast('Rejected');
    renderPayApprovals();
  };

  // 8. Stunning Animated SaaS Landing on Main URL (when no ?school= param)
  function shouldShowSaasLanding() {
    if (token) return false;
    const u = new URLSearchParams(location.search).get('school');
    return !u || !u.trim();
  }

  async function renderSaasLandingIfNeeded() {
    if (!shouldShowSaasLanding()) return;
    const appEl = document.getElementById('app');
    if (!appEl || appEl.querySelector('#saas-landing-shell')) return;
    const boot = await fetchSaasBootstrap();
    const pricing = boot?.pricing || {};
    const templates = boot?.templates || {};
    const pk = boot?.payments?.pk || {};
    const gl = boot?.payments?.global || {};
    const activeKey = window._saasState.selectedPreset || 'PK_BOARDS';

    appEl.innerHTML = `
      <div class="login-theme-wrap">${typeof sidebarThemeControlHtml === 'function' ? sidebarThemeControlHtml() : ''}</div>
      <div class="saas-shell" id="saas-landing-shell">
        <div class="saas-topbar">
          <div class="saas-brand">
            <div class="saas-brand-badge">🏫</div>
            <div>
              <h2 class="m0" style="font-size:20px;">SchoolHub Global</h2>
              <small style="color:var(--theme-muted);font-weight:600;">All-in-One Cloud School ERP + Branded Android App</small>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="gray btn-xs" onclick="window._saasOpenDefaultLogin()">🔐 School Login</button>
            <button class="green btn-xs" onclick="window._saasOpenRegisterModal()">🚀 Start ${boot?.trial_hours || 48}h Free Trial</button>
          </div>
        </div>

        <div class="saas-grid">
          <div class="saas-hero-card">
            <div class="saas-pill">✨ Multi-Country • Auto Turso DB • Branded Android APK</div>
            <div class="saas-hero-title">Run Your School Anywhere in the World — With Your Own Branded App</div>
            <p style="color:var(--theme-muted);font-size:14px;margin-bottom:14px;">
              Select your country & curriculum (Pakistan Boards, Cambridge O/A-Levels, USA K-12, Middle East UAE/KSA, UK, India) — classes, subjects, currency & exams adapt automatically.
            </p>

            <div style="font-size:12.5px;font-weight:800;color:var(--theme-mid);">🧪 TRY 1-HOUR FREE LIVE DEMO (CREATE STUDENTS, TEACHERS & TEST ALL 3 PORTALS):</div>
            <div class="saas-demo-strip">
              <button class="saas-demo-btn" onclick="window._saasDemoLogin('Admin')"><span style="font-size:22px;">👑</span><span>Admin Demo</span></button>
              <button class="saas-demo-btn" onclick="window._saasDemoLogin('Teacher')"><span style="font-size:22px;">👨‍🏫</span><span>Teacher Demo</span></button>
              <button class="saas-demo-btn" onclick="window._saasDemoLogin('Parent')"><span style="font-size:22px;">👨‍👩‍👧</span><span>Parent Demo</span></button>
            </div>

            <div style="margin-top:16px;">
              <b style="font-size:13px;">🌍 Preview Education System by Country / Board:</b>
              <div class="saas-country-chips" id="saas-country-chips">
                ${Object.entries(pricing).map(([k, p]) => `<span class="saas-country-chip ${k === activeKey ? 'active' : ''}" onclick="window._saasSelectPreset('${k}',this)">${esc(p.label)}</span>`).join('')}
              </div>
              <div class="saas-preview-box" id="saas-preset-preview"></div>
            </div>
          </div>

          <div class="login-card" style="max-width:100%;">
            <h2 style="margin-bottom:18px;">🔐 Existing School Login</h2>
            <p style="font-size:12.5px;color:var(--theme-muted);margin-bottom:14px;">Enter your School Code to open your school's portal, or launch a new school in 30 seconds.</p>
            <div style="display:flex;gap:8px;margin-bottom:14px;">
              <input id="saas-go-slug" class="custom-input m0" placeholder="School Code (e.g. alfajar, default)">
              <button type="button" class="green" style="width:auto;" onclick="window._saasGoToSchool()">Open</button>
            </div>
            <button type="button" class="w-100" onclick="window._saasOpenRegisterModal()" style="margin-bottom:14px;">🚀 Register New School (${boot?.trial_hours || 48}h Trial)</button>
            <div style="background:#FAF5E8;border:1px solid #EAE0C8;border-radius:14px;padding:12px;text-align:left;font-size:12px;">
              <b>💳 Supported Global & Local Payments:</b>
              <div style="margin-top:6px;color:#475569;">
                ${gl.polar_checkout_url ? '• 🌍 Cards / Apple Pay (Auto Instant Activation)<br>' : ''}
                ${pk.easypaisa_number ? `• 🇵🇰 EasyPaisa: <b>${esc(pk.easypaisa_number)}</b><br>` : ''}
                ${pk.bank_account ? `• 🏦 ${esc(pk.bank_name || 'Bank Al-Habib')}: <b>${esc(pk.bank_account)}</b>` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
      <span onclick="showSuperAdminLogin()" style="position:fixed;bottom:8px;right:10px;opacity:.08;cursor:pointer;z-index:9999;">•</span>
    `;
    window._saasRenderPresetPreview(activeKey, templates, pricing);
  }

  window._saasSelectPreset = function (key, el) {
    window._saasState.selectedPreset = key;
    document.querySelectorAll('.saas-country-chip').forEach(c => c.classList.remove('active'));
    if (el) el.classList.add('active');
    const boot = window._saasState.bootstrap;
    window._saasRenderPresetPreview(key, boot?.templates || {}, boot?.pricing || {});
  };

  window._saasRenderPresetPreview = function (key, templates, pricing) {
    const box = document.getElementById('saas-preset-preview');
    if (!box) return;
    const t = templates[key] || {};
    const p = pricing[key] || {};
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
        <b>${esc(p.label || key)}</b>
        <span class="badge ok">${esc(p.currency || t.currency || '$')} ${p.price || 0} / ${esc(p.period || 'month')}</span>
      </div>
      <div><b>Classes:</b> ${esc((t.classes || []).slice(0, 6).join(', '))}${(t.classes || []).length > 6 ? '...' : ''}</div>
      <div><b>Exams:</b> ${esc((t.exams || []).slice(0, 4).join(', '))}</div>
      <div><b>Parent Login ID:</b> ${esc(t.id_label || 'ID')} • <b>Currency:</b> ${esc(t.currency || '$')}</div>
    `;
  };

  window._saasGoToSchool = function () {
    const sl = ($('#saas-go-slug')?.value || '').trim().toLowerCase();
    if (!sl) return toast('Enter School Code', 'error');
    setSchoolSlug(sl);
    location.href = `/?school=${encodeURIComponent(sl)}`;
  };

  window._saasOpenDefaultLogin = function () {
    setSchoolSlug('default');
    location.href = '/?school=default';
  };

  window._saasDemoLogin = async function (role) {
    try {
      toast(`Launching 1-Hour ${role} Demo...`, 'info');
      const r = await call('POST', '/saas/demo-login', { role });
      token = r.token;
      sess = { role: r.role, name: r.name, id: r.id, school: 'demo' };
      setSchoolSlug('demo');
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('sess', JSON.stringify(sess));
      sessionStorage.setItem('demo_expires_at', String(r.demoExpiresAt || (Date.now() + 3600000)));
      await loadBgLogo();
      if (role !== 'Parent') await loadAllSubjects();
      if (role === 'Admin') adminPanel();
      else if (role === 'Teacher') teacherPanel();
      else parentPanel();
      showWelcomeAnimation(role, r.name);
    } catch (e) {}
  };

  window._saasOpenRegisterModal = function () {
    const boot = window._saasState.bootstrap;
    const pricing = boot?.pricing || {};
    const sel = window._saasState.selectedPreset || 'PK_BOARDS';
    openModalBox(`
      <h3 style="margin-top:0;">🚀 Launch Your School (${boot?.trial_hours || 48}h Free Trial)</h3>
      <label>Country & Education System</label>
      <select id="sreg-sys" class="custom-select" onchange="const b=window._saasState.bootstrap;const p=b?.pricing?.[this.value];if(p&&$('#sreg-cur'))$('#sreg-cur').value=p.currency;">
        ${Object.entries(pricing).map(([k, p]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(p.label)} — ${esc(p.currency)} ${p.price}/${esc(p.period)}</option>`).join('')}
      </select>
      <input id="sreg-name" class="custom-input" placeholder="School / Academy Name" oninput="if(!$('#sreg-slug').dataset.ed)$('#sreg-slug').value=this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')">
      <div class="row" style="margin-bottom:0;">
        <input id="sreg-slug" class="custom-input" placeholder="School Code (e.g. alfajar)" oninput="this.dataset.ed='1'">
        <input id="sreg-cur" class="custom-input" value="${esc(pricing[sel]?.currency || 'Rs.')}" placeholder="Currency">
      </div>
      <div class="row" style="margin-bottom:0;">
        <input id="sreg-phone" class="custom-input" placeholder="WhatsApp / Phone">
        <input id="sreg-email" class="custom-input" placeholder="Email">
      </div>
      <div class="row" style="margin-bottom:0;">
        <select id="sreg-theme" class="custom-select">${THEME_LIST.map(t => `<option value="${t.id}">${t.name}</option>`).join('')}</select>
        <select id="sreg-look" class="custom-select">${LOOK_LIST.map(l => `<option value="${l.id}">${l.name}</option>`).join('')}</select>
      </div>
      <input id="sreg-aname" class="custom-input" placeholder="Principal / Admin Full Name">
      <div class="row" style="margin-bottom:0;">
        <input id="sreg-auser" class="custom-input" placeholder="Admin Username">
        <input id="sreg-apass" type="password" class="custom-input" placeholder="Password (min 6 chars)">
      </div>
      <button class="green w-100" onclick="window._saasSubmitRegister(this)">✨ Create My School Portal Now</button>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>
    `, '520px');
  };

  window._saasSubmitRegister = async function (btn) {
    const payload = {
      system_type: $('#sreg-sys').value,
      name: $('#sreg-name').value.trim(),
      slug: $('#sreg-slug').value.trim(),
      currency: $('#sreg-cur').value.trim(),
      phone: $('#sreg-phone').value.trim(),
      email: $('#sreg-email').value.trim(),
      theme_id: $('#sreg-theme').value,
      look_style: $('#sreg-look').value,
      admin_name: $('#sreg-aname').value.trim(),
      admin_user: $('#sreg-auser').value.trim(),
      admin_pass: $('#sreg-apass').value
    };
    if (!payload.name || !payload.slug || !payload.admin_user || payload.admin_pass.length < 6) {
      return toast('Fill School Name, Code, Username & 6+ char Password', 'error');
    }
    btn.disabled = true; btn.textContent = '⏳ Creating Database & Curriculum...';
    try {
      const r = await call('POST', '/saas/register-school', payload);
      $('.modal-overlay')?.remove();
      token = r.token;
      sess = { role: 'Admin', name: r.name, id: r.id, school: r.school };
      setSchoolSlug(r.school);
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('sess', JSON.stringify(sess));
      await loadBgLogo();
      await loadAllSubjects();
      adminPanel();
      showWelcomeAnimation('Admin', r.name);
      toast('🎉 Welcome! Your school portal is live!');
    } catch (e) {
      btn.disabled = false; btn.textContent = '✨ Create My School Portal Now';
    }
  };

  // Override showLogin so Main URL shows SaaS Landing
  if (typeof window.showLogin === 'function') {
    const _origShowLogin = window.showLogin;
    window.showLogin = async function () {
      if (shouldShowSaasLanding()) {
        loadUserTheme();
        return renderSaasLandingIfNeeded();
      }
      await _origShowLogin();
      await fetchSaasBootstrap(true);
      localizeVisibleUi();
    };
  }

  // Global DOM Observer for Sidebar Search, Demo Timer, Finance Fix & Currency Localization
  new MutationObserver(() => {
    patchFinanceDelete();
    enhanceAdminSidebar();
    enhanceSuperAdmin();
    renderDemoOrTrialBars();
    localizeVisibleUi();
    if (shouldShowSaasLanding() && document.querySelector('.login-card') && !document.getElementById('saas-landing-shell')) {
      renderSaasLandingIfNeeded();
    }
  }).observe(document.body, { childList: true, subtree: true });

  // Initial run if page already painted
  setTimeout(async () => {
    await fetchSaasBootstrap();
    patchFinanceDelete();
    enhanceAdminSidebar();
    enhanceSuperAdmin();
    renderDemoOrTrialBars();
    localizeVisibleUi();
    if (shouldShowSaasLanding()) renderSaasLandingIfNeeded();
  }, 50);
})();