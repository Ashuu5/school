// ============================================================
// SCHOOLFIELD GLOBAL SAAS + PERIOD ATTENDANCE + FAMILY ID LOGIN
// ============================================================
(function () {
  if (!document.getElementById('saas-clean-style')) {
    const st = document.createElement('style');
    st.id = 'saas-clean-style';
    st.textContent = `
      .custom-toast { z-index: 9999999 !important; }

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

      @keyframes saasFadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes saasFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

      .saas-page {
        min-height: 100vh; padding: 20px 16px 56px; position: relative; z-index: 2;
        background: radial-gradient(circle at 15% 10%, #E1EFE4 0%, transparent 40%), radial-gradient(circle at 88% 88%, #EFE5CC 0%, transparent 45%), #F7F1E3;
        animation: saasFadeUp .4s ease;
      }
      .saas-container { max-width: 1180px; margin: 0 auto; }
      .saas-nav {
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;
        background: #FFFDF8; border: 1px solid #EAE0C8; border-radius: 18px; padding: 13px 18px;
        box-shadow: 0 10px 26px rgba(19,52,35,0.06); margin-bottom: 22px;
      }
      .saas-logo-box {
        width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px;
        background: #fff; border: 2px solid #C8A24A; overflow: hidden; padding: 3px;
        box-shadow: 0 4px 12px rgba(19,52,35,0.12); animation: saasFloat 3.5s ease-in-out infinite;
      }
      .saas-logo-box img { width: 100%; height: 100%; object-fit: contain; border-radius: 50%; }
      .saas-hero { display: grid; grid-template-columns: 1.25fr 0.95fr; gap: 22px; align-items: stretch; }
      @media (max-width: 920px) { .saas-hero { grid-template-columns: 1fr; } }
      .saas-panel { background: #FFFDF9; border: 1px solid #EAE0C8; border-radius: 24px; padding: 28px; box-shadow: 0 18px 44px rgba(19,52,35,0.08); }
      @media (max-width: 600px) { .saas-panel { padding: 18px; } }
      .saas-tag {
        display: inline-flex; align-items: center; gap: 6px; padding: 5px 14px; border-radius: 50px;
        background: #E1EFE4; border: 1px solid #C8A24A; color: #19472F; font-size: 12px; font-weight: 700; margin-bottom: 12px;
      }
      .saas-h1 { font-size: 31px; line-height: 1.22; font-weight: 800; color: #153324; margin-bottom: 10px; }
      @media (max-width: 600px) { .saas-h1 { font-size: 23px; } }
      .saas-demo-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 12px 0 18px; }
      @media (max-width: 540px) { .saas-demo-row { grid-template-columns: 1fr; } }
      .saas-demo-btn { padding: 13px 10px !important; border-radius: 14px !important; flex-direction: column; gap: 4px !important; font-size: 13px !important; }
      .saas-chip-list { display: flex; flex-wrap: wrap; gap: 7px; margin: 10px 0 12px; }
      .saas-chip {
        padding: 7px 12px; border-radius: 50px; border: 1.5px solid #DCD2BC; background: #fff;
        font-size: 12px; font-weight: 700; cursor: pointer; color: #153324; transition: all .2s;
      }
      .saas-chip.active { background: #19472F; color: #FBF7EE; border-color: #C8A24A; }
      .saas-spec-box { background: #FAF6EC; border: 1px solid #E2D9C2; border-radius: 14px; padding: 14px; font-size: 12.5px; color: #153324; }
      .saas-plan-box {
        background: linear-gradient(155deg, #19472F 0%, #0D2619 100%); color: #FBF7EE;
        border: 1.5px solid #C8A24A; border-radius: 24px; padding: 26px; display: flex; flex-direction: column; justify-content: space-between;
        box-shadow: 0 20px 46px rgba(19,52,35,0.22);
      }
      .saas-cycle-toggle { display: inline-flex; background: rgba(255,255,255,0.12); border: 1px solid rgba(229,200,120,0.45); border-radius: 50px; padding: 4px; gap: 4px; }
      .saas-cycle-btn {
        padding: 6px 14px !important; border-radius: 50px !important; font-size: 12px !important;
        background: transparent !important; border: none !important; box-shadow: none !important; color: #E2ECE6 !important; text-shadow: none !important;
      }
      .saas-cycle-btn.active { background: #C8A24A !important; color: #133423 !important; font-weight: 800 !important; }
      .saas-feature-ul { list-style: none; padding: 0; margin: 14px 0 18px; font-size: 13px; color: #E2ECE6; }
      .saas-feature-ul li { margin-bottom: 8px; display: flex; align-items: center; gap: 8px; }
      .demo-timer-bar, .default-board-bar {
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

  const COUNTRY_PRESETS_UI = [
    { code: 'ALL', label: '🌐 All Countries & Boards', defSys: 'PK_BOARDS' },
    { code: 'PK', label: '🇵🇰 Pakistan', defSys: 'PK_BOARDS' },
    { code: 'US', label: '🇺🇸 United States', defSys: 'US_K12' },
    { code: 'ME', label: '🇦🇪 Middle East (UAE / KSA / Qatar)', defSys: 'ME_INTL' },
    { code: 'UK', label: '🇬🇧 United Kingdom', defSys: 'UK_GCSE' },
    { code: 'IN', label: '🇮🇳 India', defSys: 'IN_CBSE' },
    { code: 'INTL', label: '🌍 Other Countries (Global)', defSys: 'CUSTOM' }
  ];

  const initC = localStorage.getItem('schoolhub_visitor_country') || 'ALL';
  const initSys = COUNTRY_PRESETS_UI.find(c => c.code === initC)?.defSys || 'PK_BOARDS';
  window._saasState = { bootstrap: null, schoolMeta: null, selectedCountry: initC, selectedPreset: initSys, cycle: 'monthly' };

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

  // Browser Back Button History Fix
  const navStack = [];
  let isPopping = false;
  function pushNav(actionFn) {
    if (isPopping) return;
    navStack.push(actionFn);
    if (navStack.length > 25) navStack.shift();
    try { history.pushState({ shStep: navStack.length }, ''); } catch (e) {}
  }

  try { history.replaceState({ shBase: true }, ''); history.pushState({ shAnchor: true }, ''); } catch (e) {}
  window.addEventListener('popstate', () => {
    const modal = document.querySelector('.modal-overlay');
    if (modal) { modal.remove(); try { history.pushState({ shAnchor: true }, ''); } catch (e) {} return; }
    if (navStack.length > 1) {
      navStack.pop();
      const prev = navStack[navStack.length - 1];
      if (typeof prev === 'function') { isPopping = true; try { prev(); } finally { isPopping = false; } }
      return;
    }
    try { history.pushState({ shAnchor: true }, ''); } catch (e) {}
  });

  if (typeof window.openModalBox === 'function') {
    const _origModal = window.openModalBox;
    window.openModalBox = function (html, maxW, bg) {
      try { history.pushState({ shModal: true }, ''); } catch (e) {}
      return _origModal(html, maxW, bg);
    };
  }

  // Override setRole so Parent login placeholder matches the Country's Family/Guardian ID label!
  if (typeof window.setRole === 'function') {
    const _origSetRole = window.setRole;
    window.setRole = function (r) {
      _origSetRole(r);
      const u = document.querySelector('#u');
      if (u && r === 'Parent') {
        u.placeholder = getActiveCountry() === 'PK' ? '3520112345671' : getActiveIdLabel();
      }
    };
  }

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
          if (inp) {
            inp.removeAttribute('maxlength');
            inp.removeAttribute('oninput');
            inp.removeAttribute('inputmode');
            inp.placeholder = `${idLabel} (Same for all siblings)`;
          }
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

  const MENU_ALIASES = {
    search: 'student admission profile roll cnic', add: 'new student admission bulk',
    attendance: 'present absent leave daily period subject', diary: 'homework daily task',
    teachers: 'staff faculty add edit', salaries: 'payroll pay slip teacher',
    fee: 'dues challan receipt unpaid paid invoice', finance: 'accounts profit loss expense collection cash',
    messages: 'notice announcement pdf syllabus word document', grading: 'gpa marks percentage result policy',
    locked: 'blocked restricted defaulter', notifications: 'logs history audit deleted edited',
    classes: 'grade section promote', subjects: 'course curriculum books', exams: 'term test quiz assessment',
    support: 'help ticket whatsapp', app: 'apk billing upgrade pay download qr history',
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
    if (!menu.querySelector('[data-saas-exams-tab="1"]')) {
      const exItem = document.createElement('div');
      exItem.className = 'sidebar-item'; exItem.dataset.saasExamsTab = '1'; exItem.innerHTML = '📝 Manage Exams';
      exItem.onclick = function () { aTab('ExamsManage', exItem); };
      const subItem = Array.from(menu.querySelectorAll('.sidebar-item')).find(x => x.textContent.includes('Subjects'));
      if (subItem && subItem.nextSibling) menu.insertBefore(exItem, subItem.nextSibling); else menu.appendChild(exItem);
    }
    if (!menu.querySelector('[data-saas-app-tab="1"]')) {
      const item = document.createElement('div');
      item.className = 'sidebar-item'; item.dataset.saasAppTab = '1'; item.innerHTML = '📱 App, QR & Payments';
      item.onclick = function () { aTab('AppBilling', item); };
      const settingsItem = Array.from(menu.querySelectorAll('.sidebar-item')).find(x => x.textContent.includes('Settings'));
      if (settingsItem) menu.insertBefore(item, settingsItem); else menu.appendChild(item);
    }
  }

  let demoTimerInt = null;
  function renderTopBars() {
    if (!token || !sess) return;
    const main = document.querySelector('.main-content');
    if (!main) return;

    if (sess.role === 'Admin' && (sess.school === 'default' || getSchoolSlug() === 'default') && !document.getElementById('default-board-bar')) {
      const meta = window._saasState.schoolMeta || {};
      const bar = document.createElement('div');
      bar.id = 'default-board-bar'; bar.className = 'default-board-bar no-print';
      bar.innerHTML = `
        <div style="font-size:12.5px;"><b>🏫 Master School Tester</b> — Test any Country/Board inside default school</div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <select id="def-quick-sys" class="custom-select m0" style="width:auto;padding:6px 32px 6px 12px;font-size:12.5px;">
            <option value="PK_BOARDS" ${meta.system_type === 'PK_BOARDS' ? 'selected' : ''}>🇵🇰 Pakistan (Matric/FSc)</option>
            <option value="PK_OLEVELS" ${meta.system_type === 'PK_OLEVELS' ? 'selected' : ''}>🎓 Cambridge O/A-Levels</option>
            <option value="US_K12" ${meta.system_type === 'US_K12' ? 'selected' : ''}>🇺🇸 USA (K-12)</option>
            <option value="ME_INTL" ${meta.system_type === 'ME_INTL' ? 'selected' : ''}>🇦🇪 Middle East (UAE/KSA)</option>
            <option value="UK_GCSE" ${meta.system_type === 'UK_GCSE' ? 'selected' : ''}>🇬🇧 UK (GCSE)</option>
            <option value="IN_CBSE" ${meta.system_type === 'IN_CBSE' ? 'selected' : ''}>🇮🇳 India (CBSE)</option>
            <option value="CUSTOM" ${meta.system_type === 'CUSTOM' ? 'selected' : ''}>🌍 Custom System</option>
          </select>
          <button class="green btn-xs" onclick="window._saasQuickSwitchDefaultSys()">⚡ Apply Board</button>
        </div>`;
      main.insertBefore(bar, main.firstChild);
    }

    if (sess.school === 'demo') {
      const exp = Number(sessionStorage.getItem('demo_expires_at') || 0);
      if (exp && !document.getElementById('demo-timer-bar')) {
        const bar = document.createElement('div');
        bar.id = 'demo-timer-bar'; bar.className = 'demo-timer-bar no-print';
        bar.innerHTML = `
          <div><b>🧪 LIVE DEMO</b> — <span id="demo-countdown" style="color:#F5DF98;font-weight:800;">60:00</span> left <small style="display:block;opacity:.85;">Create students, teachers & switch all 3 portals!</small></div>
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
          const el = document.getElementById('demo-countdown'), curExp = Number(sessionStorage.getItem('demo_expires_at') || 0);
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

  window._saasQuickSwitchDefaultSys = async function () {
    const sys = $('#def-quick-sys')?.value;
    if (!sys) return;
    toast('Switching Board & Curriculum...', 'info');
    await call('PUT', '/saas/school-appearance', { system_type: sys, apply_curriculum: true });
    await fetchSaasBootstrap(true);
    await loadAllSubjects();
    toast('✅ Board & Curriculum Applied!');
    adminPanel();
  };

  const _origCall = window.call;
  window.call = async function (m, u, b, s) {
    if (sess && sess.school === 'demo' && (u === '/admins/me/password' || (u.startsWith('/admins/') && m === 'DELETE'))) {
      toast('Protected in Live Demo!', 'info'); throw { error: 'Demo protected' };
    }
    return _origCall(m, u, b, s);
  };

  // ====== DAILY + PERIOD/SUBJECT-WISE ATTENDANCE FOR TEACHER ======
  function getPeriodOptionsForClass(c) {
    const subs = (typeof window.customSubjects === 'object') ? [] : [];
    const customSubs = (window.customSubjects?.custom || []).filter(s => s.class === c).map(s => s.subject);
    const defaultSubs = ['Playgroup', 'Nursery', 'Prep'].includes(c) ? ['English', 'Urdu', 'Maths', 'Drawing']
      : ['1', '2', '3'].includes(c) ? ['English', 'Urdu', 'Maths', 'GK', 'Islamiat', 'Computer']
      : ['4', '5'].includes(c) ? ['English', 'Urdu', 'Maths', 'Islamiat', 'Science', 'Social Studies', 'Computer']
      : ['6', '7'].includes(c) ? ['English', 'Urdu', 'Maths', 'Islamiat', 'Science', 'History', 'Geography', 'Computer']
      : ['English', 'Mathematics', 'Science', 'Computer', 'Physics', 'Chemistry', 'Biology'];
    const allSubs = customSubs.length ? customSubs : defaultSubs;
    const periods = Array.from({ length: 8 }, (_, i) => `Period ${i + 1}`);
    return [...allSubs, ...periods];
  }

  function injectPeriodSelectorIntoTeacherAtt() {
    if (!sess || sess.role !== 'Teacher') return;
    const attC = document.getElementById('att-c');
    const attList = document.getElementById('att-list');
    if (!attC || !attList || document.getElementById('att-period-sel')) return;
    const bar = attC.closest('.theme-filter-bar');
    if (!bar) return;

    const wrap = document.createElement('div');
    const opts = getPeriodOptionsForClass(attC.value);
    wrap.innerHTML = `<select id="att-period-sel" class="custom-select m0" onchange="loadAtt()">
      <option value="">🌞 Full Day (Daily Attendance)</option>
      ${opts.map(o => `<option value="${esc(o)}">📘 ${esc(o)} (Period/Subject)</option>`).join('')}
    </select>`;
    bar.appendChild(wrap);

    attC.addEventListener('change', () => {
      const ps = document.getElementById('att-period-sel');
      if (ps) {
        const cur = ps.value;
        const newOpts = getPeriodOptionsForClass(attC.value);
        ps.innerHTML = `<option value="">🌞 Full Day (Daily Attendance)</option>` + newOpts.map(o => `<option value="${esc(o)}">📘 ${esc(o)} (Period/Subject)</option>`).join('');
        if (newOpts.includes(cur)) ps.value = cur;
      }
    });
  }

  if (typeof window.loadAtt === 'function') {
    window.loadAtt = async function () {
      injectPeriodSelectorIntoTeacherAtt();
      const c = $('#att-c')?.value, dt = $('#dt')?.value, pSub = $('#att-period-sel')?.value || '';
      if (!c || !dt) return;
      const [sts, allEx] = await Promise.all([
        call('GET', '/students?class=' + encodeURIComponent(c)),
        call('GET', `/records?type=attendance&date=${dt}&class=${encodeURIComponent(c)}`)
      ]);
      const ex = allEx.filter(e => (e.subject || '') === pSub);
      window._prevAttMap = {};
      ex.forEach(e => { window._prevAttMap[String(e.student_id)] = e.data.status; });
      $('#att-list').innerHTML = sts.length ? `
        <div class="msg info" style="font-size:12px;margin-bottom:10px;">Marking: <b>${pSub ? `📘 ${esc(pSub)}` : '🌞 Full Day (Daily Attendance)'}</b> for Class <b>${esc(c)}</b> (${dt})</div>
        <div class="table-wrap"><table><tr><th>Roll</th><th>Name</th><th>Attendance</th></tr>${sts.map(s => {
          const r = ex.find(e => String(e.student_id) === String(s.id));
          if (r) {
            const st = r.data.status, sh = st === 'Present' ? 'P' : st === 'Absent' ? 'A' : 'L';
            return `<tr class="att-saved-row"><td>${esc(s.roll || '-')}</td><td><b>${esc(s.name)}</b><span class="att-saved-tick">✓ Marked</span></td><td><div style="display:flex;gap:8px;align-items:center;" class="att-row-ctrl" data-sid="${s.id}" data-status="${st}" data-saved="1" data-unlocked="0"><span class="att-btn ${sh} sel" title="Click to Edit (Admin Pass)" onclick="unlockSavedAtt(this,${s.id},'${esc(s.name)}','${st}')">${sh}</span><button type="button" class="gray" onclick="unlockSavedAtt(this,${s.id},'${esc(s.name)}','${st}')" style="width:auto;padding:4px 9px;font-size:11px;margin:0;">✏️</button></div></td></tr>`;
          }
          return `<tr><td>${esc(s.roll || '-')}</td><td><b>${esc(s.name)}</b></td><td><div style="display:flex;gap:6px;" class="att-row-ctrl" data-sid="${s.id}" data-status="" data-saved="0" data-unlocked="0"><div class="att-btn P" onclick="selAtt(this,'Present')">P</div><div class="att-btn A" onclick="selAtt(this,'Absent')">A</div><div class="att-btn L" onclick="selAtt(this,'Leave')">L</div></div></td></tr>`;
        }).join('')}</table></div><button onclick="saveAtt()" style="margin-top:10px">💾 Save ${pSub ? esc(pSub) : 'Daily'} Attendance</button>` : '<div class="msg">No students</div>';
    };

    window.saveAtt = async function () {
      const c = $('#att-c').value, dt = $('#dt').value, pSub = $('#att-period-sel')?.value || '';
      const sts = await call('GET', '/students?class=' + encodeURIComponent(c));
      const rows = [], uc = [];
      let ap = null;
      $$('#att-list .att-row-ctrl').forEach(ctrl => {
        const sid = +ctrl.dataset.sid, st = ctrl.dataset.status, isS = ctrl.dataset.saved === '1', isU = ctrl.dataset.unlocked === '1';
        if (!st || (isS && !isU)) return;
        if (ctrl.dataset.adminPass) ap = ctrl.dataset.adminPass;
        const s = sts.find(x => String(x.id) === String(sid));
        if (s) {
          rows.push({ type: 'attendance', date: dt, class: c, subject: pSub || null, student_id: s.id, student_name: s.name, data: { status: st } });
          if (isU) uc.push(`${s.name} (${window._prevAttMap[String(s.id)]} → ${st})`);
        }
      });
      if (!rows.length) return toast('Select attendance first!', 'error');
      if (!ap && dt < today()) { ap = await verifyAdminPasswordPrompt('⚠️ Previous date requires Admin password:'); if (!ap) return; }
      if (uc.length && !ap) { ap = await verifyAdminPasswordPrompt('⚠️ Admin password required:'); if (!ap) return; }
      await call('POST', '/records', { items: rows, adminPassword: ap || undefined });
      if (uc.length) await logNotif(`Teacher ${getActorName()} [Admin Password Used] changed Attendance (${c}${pSub ? ', ' + pSub : ''}, ${dt}) — ${uc.join(', ')}`);
      else if (dt < today()) await logNotif(`Teacher ${getActorName()} [Admin Password Used] marked Attendance (${c}${pSub ? ', ' + pSub : ''}, ${dt})`);
      toast(`Saved (${rows.length})!`);
      loadAtt();
    };
  }

  // Show Subject / Period column in Admin Daily Attendance + Student Daily Attendance!
  if (typeof window.loadAdminAttendance === 'function') {
    const _origAdminAtt = window.loadAdminAttendance;
    window.loadAdminAttendance = async function () {
      await _origAdminAtt();
      const recs = window._adminAttRecs || [];
      const tbl = document.querySelector('#ad-list table');
      if (!tbl || !recs.length) return;
      const rows = tbl.querySelectorAll('tr');
      if (rows[0]) {
        const th = document.createElement('th'); th.textContent = 'Period / Subject';
        rows[0].appendChild(th);
      }
      recs.forEach((r, i) => {
        if (rows[i + 1]) {
          const td = document.createElement('td');
          td.innerHTML = r.subject ? `<span class="badge info">📘 ${esc(r.subject)}</span>` : '<span class="badge ok">🌞 Full Day</span>';
          rows[i + 1].appendChild(td);
        }
      });
    };
  }

  if (typeof window.viewDailyAttendance === 'function') {
    const _origViewDaily = window.viewDailyAttendance;
    window.viewDailyAttendance = async function (ym, sid) {
      await _origViewDaily(ym, sid);
      const d = await call('GET', '/students/' + sid, undefined, true).catch(() => null);
      const fc = $('#f-class')?.value || '';
      const ar = (d?.records || []).filter(r => r.type === 'attendance' && (!fc || r.class === fc) && r.date.startsWith(ym));
      const tbl = document.querySelector('#prof-body table');
      if (!tbl || !ar.length) return;
      const rows = tbl.querySelectorAll('tr');
      if (rows[0]) { const th = document.createElement('th'); th.textContent = 'Period / Subject'; rows[0].appendChild(th); }
      ar.forEach((r, i) => {
        if (rows[i + 1]) {
          const td = document.createElement('td');
          td.innerHTML = r.subject ? `<span class="badge info">📘 ${esc(r.subject)}</span>` : '<span class="badge ok">🌞 Full Day</span>';
          rows[i + 1].appendChild(td);
        }
      });
    };
  }

  if (typeof window.tTab === 'function') {
    const _origTTab = window.tTab;
    window.tTab = async function (name, el) { pushNav(() => window.tTab(name)); return _origTTab(name, el); };
  }
  if (typeof window.openStudentProfile === 'function') {
    const _origProf = window.openStudentProfile;
    window.openStudentProfile = async function (id, role, defTab) { pushNav(() => window.openStudentProfile(id, role, defTab)); return _origProf(id, role, defTab); };
  }

  const _origATab = window.aTab;
  window.aTab = async function (name, el) {
    pushNav(() => window.aTab(name));
    if (name === 'ExamsManage') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); return renderAdminExamsManager(); }
    if (name === 'AppBilling') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); return renderAdminAppBilling(); }
    const res = await _origATab(name, el);
    if (name === 'Settings') injectCountrySettings();
    if (name === 'Add') injectSiblingFamilyTip('#a-body .card');
    if (name === 'Classes' || name === 'Subjects') injectCustomHintBanner('#a-body .card');
    return res;
  };

  function injectSiblingFamilyTip(sel) {
    const card = document.querySelector(sel);
    if (!card || card.querySelector('.saas-sibling-tip')) return;
    const idLabel = getActiveIdLabel();
    const tip = document.createElement('div');
    tip.className = 'msg info saas-sibling-tip'; tip.style.cssText = 'font-size:12.5px;margin-bottom:12px;';
    tip.innerHTML = `👨‍👩‍👧 <b>Multi-Child Family Login (${esc(idLabel)}):</b> Enter the <b>SAME ${esc(idLabel)}</b> for all siblings of one family so the parent can view all their children (2, 3, 5+) from a single login!`;
    card.insertBefore(tip, card.children[1] || null);
  }

  function injectCustomHintBanner(sel) {
    const card = document.querySelector(sel);
    if (!card || card.querySelector('.saas-custom-hint')) return;
    const msg = document.createElement('div');
    msg.className = 'msg info saas-custom-hint'; msg.style.cssText = 'font-size:12.5px;margin-bottom:12px;';
    msg.innerHTML = '✨ <b>Full Flexibility:</b> You can freely add, rename, or remove your own <b>Classes, Subjects, Exams & Grading Criteria</b> anytime to match any international or local board!';
    card.insertBefore(msg, card.children[1] || null);
  }

  async function renderAdminExamsManager() {
    await fetchSaasBootstrap(true);
    const list = (typeof EXAM_OPTIONS !== 'undefined' && EXAM_OPTIONS.length) ? [...EXAM_OPTIONS] : ['1st Term', '2nd Term', '3rd Term'];
    $('#a-body').innerHTML = `
      <div class="card">
        <h2>📝 Manage Exams / Assessments</h2>
        <div class="msg info" style="font-size:12.5px;margin-bottom:12px;">✨ Add, edit or remove any custom Exam / Term / Quiz names (e.g. Send-Up, Mock Exam, Quarter 1, SAT Prep) for your school!</div>
        <div class="row theme-filter-bar">
          <input id="ex-new-name" class="custom-input" placeholder="New Exam / Term Name (e.g. Mid-Term / CAIE Mock)">
          <button class="green btn-xs" onclick="window._saasAddCustomExam()">➕ Add Exam</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          ${list.map((ex, i) => `<div class="badge info" style="display:flex;gap:8px;align-items:center;padding:8px 14px;">
            <span>${esc(ex)}</span>
            <button class="red" onclick="window._saasDelCustomExam(${i})" style="padding:2px 9px;font-size:11px;width:auto;">✕</button>
          </div>`).join('')}
        </div>
      </div>`;
  }

  window._saasAddCustomExam = async function () {
    const val = ($('#ex-new-name')?.value || '').trim();
    if (!val) return toast('Enter exam name', 'error');
    if (EXAM_OPTIONS.includes(val)) return toast('Already exists!', 'error');
    EXAM_OPTIONS.push(val);
    await call('PUT', '/saas/school-appearance', { exams: [...EXAM_OPTIONS] });
    await fetchSaasBootstrap(true);
    toast('✅ Exam Added!'); renderAdminExamsManager();
  };

  window._saasDelCustomExam = async function (idx) {
    if (EXAM_OPTIONS.length <= 1) return toast('Keep at least 1 exam', 'error');
    EXAM_OPTIONS.splice(idx, 1);
    await call('PUT', '/saas/school-appearance', { exams: [...EXAM_OPTIONS] });
    await fetchSaasBootstrap(true);
    toast('Removed!'); renderAdminExamsManager();
  };

  async function injectCountrySettings() {
    const card = document.querySelector('#a-body .card');
    if (!card || card.querySelector('#saas-country-card')) return;
    await fetchSaasBootstrap();
    const meta = window._saasState.schoolMeta || {};
    const div = document.createElement('div');
    div.id = 'saas-country-card'; div.style.cssText = 'margin-top:26px;padding-top:20px;border-top:1.5px dashed #C8A24A;';
    div.innerHTML = `
      <h3>🌍 Country, Currency & Education System</h3>
      <div class="msg info" style="font-size:12px;">✨ You can customize Classes, Subjects, Exams & Grading anytime from the left sidebar!</div>
      <div class="row theme-filter-bar" style="align-items:center;">
        <div><label>Education System / Board</label><select id="sc-sys-type" class="custom-select">
          <option value="PK_BOARDS" ${meta.system_type === 'PK_BOARDS' ? 'selected' : ''}>🇵🇰 Pakistan (Matric / FSc Boards)</option>
          <option value="PK_OLEVELS" ${meta.system_type === 'PK_OLEVELS' ? 'selected' : ''}>🎓 Cambridge O / A Levels</option>
          <option value="US_K12" ${meta.system_type === 'US_K12' ? 'selected' : ''}>🇺🇸 USA (K-12 System)</option>
          <option value="ME_INTL" ${meta.system_type === 'ME_INTL' ? 'selected' : ''}>🇦🇪 Middle East (UAE / KSA)</option>
          <option value="UK_GCSE" ${meta.system_type === 'UK_GCSE' ? 'selected' : ''}>🇬🇧 United Kingdom (GCSE)</option>
          <option value="IN_CBSE" ${meta.system_type === 'IN_CBSE' ? 'selected' : ''}>🇮🇳 India (CBSE / ICSE)</option>
          <option value="CUSTOM" ${meta.system_type === 'CUSTOM' ? 'selected' : ''}>🌍 Custom Curriculum</option>
        </select></div>
        <div><label>Currency Symbol</label><input id="sc-currency" class="custom-input" value="${esc(meta.currency || 'Rs.')}"></div>
        <div><label>Parent Family Login ID Label</label><input id="sc-idlabel" class="custom-input" value="${esc(meta.id_label || 'Parent CNIC')}"></div>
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

  function buildDynamicMethodsHtml(methods, priceObj, slug, refCode, cycle = 'monthly') {
    const isYr = cycle === 'yearly';
    const amt = isYr ? (priceObj?.yearly_price || (priceObj?.price || 0) * 10) : (priceObj?.price || 0);
    const polarUrl = (isYr ? priceObj?.polar_yearly_url : priceObj?.polar_url) || priceObj?.polar_url || '';
    let h = `<div class="msg info" style="font-size:13px;margin-bottom:10px;"><b>Payable Amount:</b> ${esc(priceObj?.currency || '$')} ${Number(amt).toLocaleString()} (${isYr ? '1 Year Plan' : '1 Month Plan'})</div>`;

    if (polarUrl) {
      const pUrl = polarUrl + (polarUrl.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(slug || '')}&metadata[ref_code]=${encodeURIComponent(refCode || '')}&metadata[billing_cycle]=${cycle}`;
      h += `<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 Instant Card Checkout (Visa / Mastercard / Apple Pay)</b><div style="font-size:12px;color:#64748b;margin:4px 0 8px;">Auto-verifies payment, provisions portal & builds Android APK!</div><a href="${esc(pUrl)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically Now</a></div>`;
    }

    (methods || []).forEach(m => {
      const fields = Array.isArray(m.fields) ? m.fields : (m.account_value ? [{ label: m.account_label || 'Account', value: m.account_value }] : []);
      if (m.checkout_url) {
        const cUrl = m.checkout_url + (m.checkout_url.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(slug || '')}&metadata[ref_code]=${encodeURIComponent(refCode || '')}&metadata[billing_cycle]=${cycle}`;
        h += `<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 ${esc(m.title)}</b>${fields.map(f => `<div style="font-size:12px;"><b>${esc(f.label)}:</b> ${esc(f.value)}</div>`).join('')}<a href="${esc(cUrl)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;margin-top:6px;">Pay via ${esc(m.title)} →</a></div>`;
      } else {
        h += `<div class="doc-card" style="display:block;"><b>🏦 ${esc(m.title)}</b>${fields.map(f => `<div style="font-size:12.5px;margin-top:3px;"><b>${esc(f.label)}:</b> <code>${esc(f.value)}</code></div>`).join('')}</div>`;
      }
    });
    if (!polarUrl && (!methods || !methods.length)) {
      h += `<div class="msg lock">No payment methods configured for this region yet. Contact Support.</div>`;
    }
    return h;
  }

  async function renderAdminAppBilling() {
    const b = $('#a-body'); b.innerHTML = '<div class="card">Loading App & Payment History...</div>';
    try {
      const d = await call('GET', '/saas/school-billing-apk');
      const sc = d.school, yPrice = d.pricing.yearly_price || (d.pricing.price * 10);
      const paidHistory = d.paidHistory || [];
      window._lastAdminBillingData = d;
      b.innerHTML = `
        <div class="card">
          <h2>📱 My School Android App (APK), QR Code & Subscription</h2>
          <div class="stat-summary-bar">
            <div class="stat-chip"><small>Portal ID</small><b>${esc(sc.slug)}</b></div>
            <div class="stat-chip"><small>Plan Status</small><b style="text-transform:uppercase;">${esc(sc.plan_status)} (${esc(sc.plan_cycle || 'monthly')})</b></div>
            <div class="stat-chip"><small>Monthly / Yearly</small><b>${esc(d.pricing.currency)} ${d.pricing.price} / ${yPrice}</b></div>
            <div class="stat-chip"><small>Expiry / Due Date</small><b>${esc((sc.next_due_date || sc.trial_ends_at || '-').slice(0, 10))}</b></div>
          </div>

          <div class="doc-card" style="border-color:var(--gold-primary);">
            <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
              <img src="${d.apk.qrPreviewUrl}" alt="App QR" style="width:92px;height:92px;border-radius:10px;border:1.5px solid #C8A24A;background:#fff;padding:4px;">
              <div>
                <b style="font-size:15px;">📲 Android App (.APK):
                  ${d.apk.status === 'ready' ? '<span class="badge ok">✅ Ready to Download!</span>' : d.apk.status === 'building' ? '<span class="badge leave">⏳ Building (~3 mins)...</span>' : '<span class="badge lock">🔒 Unlocks on Paid Plan</span>'}
                </b>
                <div style="font-size:12px;color:#64748b;margin-top:4px;">Portal Link: <b>${location.origin}/?school=${esc(sc.slug)}</b></div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${d.apk.status === 'ready' ? `<a href="${d.apk.downloadUrl}" target="_blank" class="share-btn wa" style="text-decoration:none;">⬇️ Download .APK</a>` : ''}
              <a href="${d.apk.qrDownloadUrl}" download="${esc(sc.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ Download QR PNG</a>
              <button class="gray btn-xs" onclick="aTab('AppBilling')">🔄 Refresh</button>
            </div>
          </div>

          <h3 style="margin-top:18px;">📜 My Complete Paid Payment History (${paidHistory.length})</h3>
          <div class="table-wrap"><table><tr><th>Paid Date</th><th>Plan / Cycle</th><th>Amount</th><th>Method</th><th>Reference</th><th>Valid Until</th><th>Invoice</th></tr>
            ${paidHistory.map((p, idx) => `<tr>
              <td>${esc(p.paid_date)}</td>
              <td><b>${esc(p.month)} ${esc(p.year)}</b></td>
              <td><b>${esc(sc.currency)} ${p.amount}</b></td>
              <td>${esc(p.method)}</td>
              <td><small>${esc(p.note || '-')}</small></td>
              <td>${esc(p.next_due_after || '-')}</td>
              <td><button class="btn-xs" onclick="window._saasPrintSubInvoice(${idx})">🧾 Receipt</button></td>
            </tr>`).join('') || '<tr><td colspan="7">No approved payments yet.</td></tr>'}
          </table></div>

          <h3 style="margin-top:18px;">💳 Renew / Upgrade Subscription</h3>
          <div class="row theme-filter-bar">
            <div><label>Select Plan Duration</label><select id="app-bill-cycle" class="custom-select" onchange="window._saasRefreshAdminBillingBox()">
              <option value="monthly">1 Month — ${esc(d.pricing.currency)} ${d.pricing.price}</option>
              <option value="yearly">1 Year — ${esc(d.pricing.currency)} ${yPrice}</option>
            </select></div>
          </div>
          <div id="admin-pay-details-box">${buildDynamicMethodsHtml(d.methods, d.pricing, sc.slug, '', 'monthly')}</div>

          <div class="doc-card" style="display:block;">
            <b>Submit Renewal Reference</b>
            <div class="row theme-filter-bar" style="margin-top:10px;">
              <select id="pay-method" class="custom-select">${(d.methods || []).map(m => `<option>${esc(m.title)}</option>`).join('') || '<option>Transfer</option>'}</select>
              <input id="pay-trx" class="custom-input" placeholder="Transaction ID / Reference #">
              <input id="pay-note" class="custom-input" placeholder="Sender Name / Note">
            </div>
            <button class="green" onclick="window._saasSubmitPay()">📤 Submit Renewal Payment</button>
          </div>

          <h3 style="margin-top:16px;">⏳ Submitted Renewal Requests (${d.requests.length})</h3>
          <div class="table-wrap"><table><tr><th>Date</th><th>Plan</th><th>Method</th><th>Amount</th><th>Trx ID</th><th>Status</th></tr>
            ${d.requests.map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.billing_cycle || 'monthly')}</td><td>${esc(r.method)}</td><td>${esc(r.currency)} ${r.amount}</td><td>${esc(r.trx_id)}</td><td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="6">No renewal requests yet.</td></tr>'}
          </table></div>
        </div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load billing.</div>'; }
  }

  window._saasPrintSubInvoice = function (idx) {
    const d = window._lastAdminBillingData, p = d?.paidHistory?.[idx], sc = d?.school;
    if (!p || !sc) return;
    openModalBox(`
      <div id="print-sub-inv"><div class="receipt-box m0">
        <div class="receipt-header"><h2>SchoolField Cloud</h2><p>SUBSCRIPTION PAYMENT RECEIPT</p></div>
        <div class="receipt-body">
          <div class="receipt-row"><span>School</span><span>${esc(sc.name)} (${esc(sc.slug)})</span></div>
          <div class="receipt-row"><span>Plan</span><span>${esc(p.month)} ${esc(p.year)}</span></div>
          <div class="receipt-row"><span>Amount</span><span>${esc(sc.currency)} ${p.amount}</span></div>
          <div class="receipt-row"><span>Method</span><span>${esc(p.method)}</span></div>
          <div class="receipt-row"><span>Paid Date</span><span>${esc(p.paid_date)}</span></div>
          <div class="receipt-row"><span>Valid Until</span><span>${esc(p.next_due_after || '-')}</span></div>
          <div class="receipt-row"><span>Reference</span><span>${esc(p.note || '-')}</span></div>
        </div>
        <div class="receipt-footer">Official Cloud Subscription Receipt</div>
      </div></div>
      <div style="text-align:center;margin-top:12px;display:flex;gap:8px;justify-content:center;">
        <button class="green btn-xs" onclick="printElement('print-sub-inv')">🖨️ Print</button>
        <button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button>
      </div>
    `, '540px');
  };

  window._saasRefreshAdminBillingBox = function () {
    const d = window._lastAdminBillingData; if (!d) return;
    const cycle = $('#app-bill-cycle')?.value || 'monthly';
    if ($('#admin-pay-details-box')) $('#admin-pay-details-box').innerHTML = buildDynamicMethodsHtml(d.methods, d.pricing, d.school.slug, '', cycle);
  };

  window._saasSubmitPay = async function () {
    const billing_cycle = $('#app-bill-cycle')?.value || 'monthly';
    const method = $('#pay-method').value, trx_id = $('#pay-trx').value.trim(), note = $('#pay-note').value.trim();
    if (!trx_id) return toast('Enter Transaction ID', 'error');
    await call('POST', '/saas/payment-submit', { billing_cycle, method, trx_id, note });
    toast('✅ Payment Submitted!'); renderAdminAppBilling();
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
          const info = `<div class="msg info" style="font-size:12px;margin-bottom:10px;">⚡ Server Speed Mode: Logs older than <b>${res.retentionDays || 30} days</b> auto-clear. Use <b>📥 Export Logs</b> anytime for permanent backup!</div>`;
          const moreBtn = rows.length >= 40 ? `<div style="text-align:center;margin-top:10px;"><button class="gray btn-xs" onclick="loadNotifications(true)">⬇️ Load 40 Older Logs</button></div>` : '';
          box.innerHTML = info + box.innerHTML + moreBtn;
        }
      } catch (e) {}
    };
  }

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
    addMenu('data-sa-overview', '🚀 Approvals & Subscribers', 'SaasOverview');
    addMenu('data-sa-paycfg', '💳 Custom Payments & Trial', 'SaasPayments');
    addMenu('data-sa-boards', '📚 All Boards & Default Test', 'SaasBoards');

    document.querySelectorAll('#sa-body table tr').forEach(tr => {
      const delBtn = tr.querySelector('button[onclick*="toggleSchoolStatus"]');
      if (delBtn && !tr.querySelector('[data-sa-apk-btn="1"]')) {
        const m = (delBtn.getAttribute('onclick') || '').match(/toggleSchoolStatus\((\d+)/);
        if (m) {
          const apkBtn = document.createElement('button');
          apkBtn.className = 'btn-xs'; apkBtn.dataset.saApkBtn = '1'; apkBtn.textContent = '📱 Build APK';
          apkBtn.onclick = async () => {
            toast('Triggering APK Build...', 'info');
            try { const r = await call('POST', `/saas/superadmin/school/${m[1]}/build-apk`); toast(r.message || 'Building!'); } catch (e) {}
          };
          delBtn.parentElement.appendChild(apkBtn);
        }
      }
    });
  }

  const _origSaTab = window.saTab;
  window.saTab = async function (name, el) {
    pushNav(() => window.saTab(name));
    if (['SaasOverview', 'SaasPayments', 'SaasBoards'].includes(name)) {
      $$('.sidebar-item').forEach(t => t.classList.remove('active'));
      if (el) el.classList.add('active');
      if (name === 'SaasOverview') return renderSaasOverview();
      if (name === 'SaasPayments') return renderSaasPaymentsConfig();
      if (name === 'SaasBoards') return renderSaasBoardsAndDemo();
    }
    const r = await _origSaTab(name, el);
    setTimeout(enhanceSuperAdmin, 60);
    return r;
  };

  async function renderSaasOverview() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Approvals & Subscribers...</div>';
    const d = await call('GET', '/saas/superadmin/overview');
    window._saOverviewData = d;
    const pendCount = d.pendingSignups.length + d.renewalRequests.length;
    b.innerHTML = `
      <div class="card">
        <h2>🚀 Approvals, Subscribers & Trials</h2>
        <div class="stat-summary-bar">
          <div class="stat-chip"><small>⏳ Pending Verifications</small><b style="color:#d97706;">${pendCount}</b></div>
          <div class="stat-chip"><small>💎 Paid Schools</small><b>${d.paidSchools.length}</b></div>
          <div class="stat-chip"><small>🕐 Trial Schools</small><b>${d.trialSchools.length}</b></div>
          <div class="stat-chip"><small>🧪 Demo Students / Teachers</small><b>${d.demoStats.students} / ${d.demoStats.teachers}</b></div>
        </div>
        <div class="tabs" id="sa-ov-tabs">
          <div class="tab active" onclick="window._saSwitchOv('pending',this)">⏳ Pending Approvals (${pendCount})</div>
          <div class="tab" onclick="window._saSwitchOv('paid',this)">💎 Paid / Active (${d.paidSchools.length})</div>
          <div class="tab" onclick="window._saSwitchOv('trial',this)">🕐 Trials (${d.trialSchools.length})</div>
        </div>
        <div id="sa-ov-body"></div>
      </div>`;
    window._saSwitchOv('pending', document.querySelector('#sa-ov-tabs .tab'));
  }

  window._saSwitchOv = function (tab, el) {
    $$('#sa-ov-tabs .tab').forEach(t => t.classList.remove('active'));
    if (el) el.classList.add('active');
    const d = window._saOverviewData, box = $('#sa-ov-body');
    if (!d || !box) return;

    if (tab === 'pending') {
      box.innerHTML = `
        <h3>🆕 New School Signups Awaiting Verification (${d.pendingSignups.length})</h3>
        <div class="table-wrap"><table><tr><th>Ref / Logo</th><th>School & Contact</th><th>Plan & Trx ID</th><th>Action</th></tr>
          ${d.pendingSignups.map(p => `<tr>
            <td><b>${esc(p.ref_code)}</b><br>${p.logo ? `<img src="${p.logo}" style="width:42px;height:42px;object-fit:contain;border-radius:8px;border:1px solid #ddd;">` : '<small>No Logo</small>'}</td>
            <td><b>${esc(p.name)}</b> (${esc(p.slug)})<br><small>Admin: ${esc(p.admin_user)} • 📞 ${esc(p.phone || '-')} • ✉️ ${esc(p.email || '-')}</small></td>
            <td><span class="badge info">${esc(p.billing_cycle)}</span> <b>${esc(p.currency)} ${p.amount}</b><br><small>${esc(p.pay_method)} • Trx: <code>${esc(p.trx_id || '-')}</code></small></td>
            <td style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="green btn-xs" onclick="window._saApproveSignup(${p.id})">✅ Verify, Create DB & Build APK</button>
              <button class="red btn-xs" onclick="window._saRejectSignup(${p.id})">✕ Reject</button>
            </td>
          </tr>`).join('') || '<tr><td colspan="4">No pending school signups.</td></tr>'}
        </table></div>
        <h3 style="margin-top:18px;">💳 Existing School Renewal Requests (${d.renewalRequests.length})</h3>
        <div class="table-wrap"><table><tr><th>Date</th><th>School</th><th>Plan</th><th>Amount & Trx</th><th>Action</th></tr>
          ${d.renewalRequests.map(r => `<tr>
            <td>${esc((r.created_at || '').slice(0, 10))}</td>
            <td><b>${esc(r.school_name)}</b> (${esc(r.school_slug)})</td>
            <td>${esc(r.billing_cycle || 'monthly')}</td>
            <td><b>${esc(r.currency)} ${r.amount}</b><br><small>${esc(r.method)} • <code>${esc(r.trx_id)}</code></small></td>
            <td><button class="green btn-xs" onclick="window._saApproveRenew(${r.id})">✅ Approve & APK</button> <button class="red btn-xs" onclick="window._saRejectRenew(${r.id})">✕</button></td>
          </tr>`).join('') || '<tr><td colspan="5">No pending renewals.</td></tr>'}
        </table></div>`;
    } else if (tab === 'paid') {
      box.innerHTML = `<div class="table-wrap"><table><tr><th>School</th><th>Country / Board</th><th>Plan & Price</th><th>Due / Expiry</th><th>Status / APK</th><th>A-Z Actions</th></tr>
        ${d.paidSchools.map(s => `<tr>
          <td><b>${esc(s.name)}</b><br><small>${esc(s.slug)} • 📞 ${esc(s.phone || '-')}</small></td>
          <td>${esc(s.country || 'PK')} • ${esc(s.system_type || '')}</td>
          <td><span class="badge info">${esc(s.plan_cycle || 'monthly')}</span> <b>${esc(s.currency || 'Rs.')} ${s.monthly_fee || 0}</b></td>
          <td>Last: ${esc(s.last_paid_date || '-')}<br><b>Exp: ${esc(s.next_due_date || '-')}</b></td>
          <td><span class="badge ${s.status === 'active' ? 'ok' : 'lock'}">${esc(s.status)}</span> <small>APK: ${esc(s.apk_status || 'none')}</small></td>
          <td style="display:flex;gap:4px;flex-wrap:wrap;">
            <button class="green btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z Record</button>
            <button class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 APK</button>
            <a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;">⬇️ QR</a>
            <button class="${s.status === 'active' ? 'red' : 'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}')">${s.status === 'active' ? '🔒' : '🔓'}</button>
          </td>
        </tr>`).join('') || '<tr><td colspan="6">No subscribed schools yet.</td></tr>'}
      </table></div>`;
    } else {
      box.innerHTML = `<div class="table-wrap"><table><tr><th>School</th><th>Contact</th><th>Trial Expires</th><th>Status</th><th>Actions</th></tr>
        ${d.trialSchools.map(s => `<tr>
          <td><b>${esc(s.name)}</b> (${esc(s.slug)})</td>
          <td>📞 ${esc(s.phone || '-')} • ✉️ ${esc(s.email || '-')}</td>
          <td>${esc((s.trial_ends_at || '-').replace('T', ' ').slice(0, 16))}</td>
          <td><span class="badge ${s.status === 'active' ? 'leave' : 'lock'}">${esc(s.status)}</span></td>
          <td><button class="green btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z</button> <button class="red btn-xs" onclick="deleteSchoolFromSuperAdmin(${s.id},'${esc(s.name)}','')">🗑️</button></td>
        </tr>`).join('') || '<tr><td colspan="5">No active trials.</td></tr>'}
      </table></div>`;
    }
  };

  window._saApproveSignup = async id => { toast('Creating Turso DB & Triggering APK...', 'info'); const r = await call('POST', `/saas/superadmin/pending-signup/${id}/approve`); toast(r.message || 'Approved!'); renderSaasOverview(); };
  window._saRejectSignup = async id => { await call('POST', `/saas/superadmin/pending-signup/${id}/reject`); toast('Rejected'); renderSaasOverview(); };
  window._saApproveRenew = async id => { toast('Approving...', 'info'); const r = await call('POST', `/saas/superadmin/payments/${id}/approve`); toast(r.message || 'Approved!'); renderSaasOverview(); };
  window._saRejectRenew = async id => { await call('POST', `/saas/superadmin/payments/${id}/reject`); toast('Rejected'); renderSaasOverview(); };
  window._saBuildApkQuick = async id => { toast('Starting APK Build...', 'info'); try { const r = await call('POST', `/saas/superadmin/school/${id}/build-apk`); toast(r.message || 'Started!'); } catch (e) {} };

  window._saInspectFullSchool = async function (id) {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Full A-Z Record...</div>';
    const d = await call('GET', `/saas/superadmin/school/${id}/full-record`), s = d.school;
    b.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div><h2 class="m0">📋 A-Z Record — ${esc(s.name)}</h2><small>${esc(s.slug)} • ${esc(s.system_type)} • 📞 ${esc(s.phone || '-')} • ✉️ ${esc(s.email || '-')}</small></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-xs" onclick="downloadSchoolFullData(${s.id},'${esc(s.name)}')">📥 Full Backup</button>
            <button class="green btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button>
            <a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:8px 12px;">⬇️ QR</a>
            <button class="gray btn-xs" onclick="renderSaasOverview()">← Back</button>
          </div>
        </div>
        <div class="stat-summary-bar">
          <div class="stat-chip"><small>Admins</small><b>${d.admins.length}</b></div>
          <div class="stat-chip"><small>Teachers</small><b>${d.teachers.length}</b></div>
          <div class="stat-chip"><small>Students</small><b>${d.students.length}</b></div>
          <div class="stat-chip"><small>Fee Receipts</small><b>${d.fees.length}</b></div>
          <div class="stat-chip"><small>Expiry</small><b>${esc((s.next_due_date || s.trial_ends_at || '-').slice(0, 10))}</b></div>
        </div>
        <h3>👑 Admins (${d.admins.length})</h3>
        <div class="table-wrap"><table><tr><th>Name</th><th>Username</th><th>Status</th></tr>${d.admins.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.user)}</td><td>${esc(a.status)}</td></tr>`).join('') || '<tr><td colspan="3">None</td></tr>'}</table></div>
        <h3>👨‍🏫 Teachers (${d.teachers.length})</h3>
        <div class="table-wrap"><table><tr><th>Name</th><th>Username</th><th>Phone</th></tr>${d.teachers.map(t => `<tr><td>${esc(t.name)}</td><td>${esc(t.email)}</td><td>${esc(t.phone || '-')}</td></tr>`).join('') || '<tr><td colspan="3">None</td></tr>'}</table></div>
        <h3>🎓 Students (${d.students.length})</h3>
        <div class="table-wrap"><table><tr><th>Name</th><th>Parent</th><th>Class</th><th>Family ID/CNIC</th><th>Phone</th></tr>${d.students.map(st => `<tr><td>${esc(st.name)}</td><td>${esc(st.parent_name || '-')}</td><td>${esc(st.class)}</td><td>${esc(st.cnic || '-')}</td><td>${esc(st.phone || '-')}</td></tr>`).join('') || '<tr><td colspan="5">None</td></tr>'}</table></div>
        <h3>💳 Subscription Billing History (${d.billingHistory.length})</h3>
        <div class="table-wrap"><table><tr><th>Date</th><th>Plan</th><th>Amount</th><th>Method</th><th>Ref</th><th>Next Due</th></tr>${d.billingHistory.map(p => `<tr><td>${esc(p.paid_date)}</td><td>${esc(p.month)} ${esc(p.year)}</td><td>${esc(s.currency || '')} ${p.amount}</td><td>${esc(p.method)}</td><td>${esc(p.note || '-')}</td><td>${esc(p.next_due_after || '-')}</td></tr>`).join('') || '<tr><td colspan="6">No payments yet</td></tr>'}</table></div>
      </div>`;
  };

  async function renderSaasPaymentsConfig() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Payment Controls...</div>';
    const cfg = await call('GET', '/saas/superadmin/config');
    window._saSaasCfg = cfg;
    const list = cfg.custom_payments || [];
    b.innerHTML = `
      <div class="card">
        <h2>💳 Custom Payment Options, Trial Switch & Country Pricing</h2>
        <div class="row theme-filter-bar">
          <div><label>Platform URL (Domain for APKs & QR)</label><input id="scfg-url" class="custom-input" value="${esc(cfg.platform_url || location.origin)}"></div>
          <div><label>Trial Duration (Hours)</label><input id="scfg-trial" type="number" class="custom-input" value="${cfg.trial_hours || 24}"></div>
          <div><label>Demo Timer (Minutes)</label><input id="scfg-demo" type="number" class="custom-input" value="${cfg.demo_minutes || 60}"></div>
          <div><label>Log Retention (Days)</label><input id="scfg-logdays" type="number" class="custom-input" value="${cfg.log_retention_days || 30}"></div>
        </div>

        <div class="doc-card" style="background:#FAF5E8;border-color:var(--gold-primary);">
          <div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;">
            <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
              <input type="checkbox" id="scfg-freetrial" ${cfg.free_trial_enabled ? 'checked' : ''} onchange="window._saQuickToggleTrial(this.checked)">
              <span><b>24h Free Trial Mode:</b> <span class="badge ${cfg.free_trial_enabled ? 'ok' : 'lock'}">${cfg.free_trial_enabled ? 'FREE TRIAL ON' : 'PAID ONLY (OFF)'}</span></span>
            </label>
            <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
              <input type="checkbox" id="scfg-autolock" ${cfg.auto_lock_expired ? 'checked' : ''}> <span>Auto-Lock Expired Schools</span>
            </label>
          </div>
          <button class="red btn-xs" onclick="window._saRunCleanup()">🧹 Run Cleanup</button>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin:16px 0 10px;">
          <h3 class="m0">🏦 Editable Payment Methods (Country-Specific & Custom Fields)</h3>
          <button class="green btn-xs" onclick="window._saOpenPayMethodModal(-1)">➕ Add Payment Method (Any Country)</button>
        </div>
        <div class="table-wrap"><table><tr><th>Country / Scope</th><th>Method Title</th><th>Custom Fields / Link</th><th>Status</th><th>Actions</th></tr>
          ${list.map((m, idx) => {
            const fields = Array.isArray(m.fields) ? m.fields : [];
            return `<tr>
              <td><span class="badge info">${esc(m.scope)}</span></td>
              <td><b>${esc(m.title)}</b></td>
              <td>${m.checkout_url ? `<div><small>🔗 ${esc(m.checkout_url)}</small></div>` : ''}${fields.map(f => `<div style="font-size:12px;"><b>${esc(f.label)}:</b> <code>${esc(f.value)}</code></div>`).join('')}</td>
              <td><span class="badge ${m.enabled ? 'ok' : 'lock'}">${m.enabled ? 'Active' : 'Hidden'}</span></td>
              <td style="display:flex;gap:4px;flex-wrap:wrap;">
                <button class="btn-xs" onclick="window._saOpenPayMethodModal(${idx})">✏️ Edit</button>
                <button class="gray btn-xs" onclick="window._saTogglePayMethod(${idx})">${m.enabled ? 'Hide' : 'Show'}</button>
                <button class="red btn-xs" onclick="window._saDelPayMethod(${idx})">🗑️</button>
              </td>
            </tr>`;
          }).join('') || '<tr><td colspan="5">No payment methods yet.</td></tr>'}
        </table></div>

        <h3>🔐 Polar.sh Webhook Secret (Optional Auto Card Verification)</h3>
        <input id="scfg-psec" type="password" class="custom-input" value="${esc(cfg.polar_webhook_secret || '')}" placeholder="whsec_... (Webhook URL: ${location.origin}/api/saas/webhook/polar)">

        <h3>💰 Country / Board Monthly & Yearly Pricing</h3>
        <div class="table-wrap"><table><tr><th>Region</th><th>Currency</th><th>Monthly</th><th>Yearly</th><th>Polar Monthly Link</th><th>Polar Yearly Link</th></tr>
          ${Object.entries(cfg.pricing).map(([k, p]) => `<tr>
            <td><b>${esc(p.label)}</b></td>
            <td><input class="scfg-pcur custom-input m0" data-key="${k}" value="${esc(p.currency)}"></td>
            <td><input type="number" class="scfg-pamt custom-input m0" data-key="${k}" value="${p.price}"></td>
            <td><input type="number" class="scfg-pyamt custom-input m0" data-key="${k}" value="${p.yearly_price || p.price * 10}"></td>
            <td><input class="scfg-purl custom-input m0" data-key="${k}" value="${esc(p.polar_url || '')}" placeholder="https://buy.polar.sh/..."></td>
            <td><input class="scfg-pyurl custom-input m0" data-key="${k}" value="${esc(p.polar_yearly_url || '')}" placeholder="https://buy.polar.sh/..."></td>
          </tr>`).join('')}
        </table></div>
        <button class="green w-100" onclick="window._saSaveSaasConfig()">💾 Save All Settings</button>
      </div>`;
  }

  window._saQuickToggleTrial = async function (isOn) {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    cfg.free_trial_enabled = !!isOn;
    await call('PUT', '/saas/superadmin/config', cfg);
    toast(isOn ? '✅ 24h Free Trial Enabled!' : '🔒 Free Trial Turned OFF (Paid Only)');
    renderSaasPaymentsConfig();
  };

  window._saOpenPayMethodModal = function (editIdx = -1) {
    const cfg = window._saSaasCfg || {};
    const existing = editIdx >= 0 ? (cfg.custom_payments || [])[editIdx] : null;
    const fields = existing && Array.isArray(existing.fields) && existing.fields.length ? existing.fields : [{ label: 'Account / Pay ID', value: '' }];
    openModalBox(`
      <h3 style="margin-top:0;">${existing ? '✏️ Edit Payment Option' : '➕ Add Payment Option'}</h3>
      <label>Country / Region Visibility</label>
      <select id="pm-scope" class="custom-select">
        <option value="PK" ${existing?.scope === 'PK' ? 'selected' : ''}>🇵🇰 Pakistan (PK)</option>
        <option value="US" ${existing?.scope === 'US' ? 'selected' : ''}>🇺🇸 USA Only (US)</option>
        <option value="ME" ${existing?.scope === 'ME' ? 'selected' : ''}>🇦🇪 Middle East Only (ME)</option>
        <option value="UK" ${existing?.scope === 'UK' ? 'selected' : ''}>🇬🇧 United Kingdom Only (UK)</option>
        <option value="IN" ${existing?.scope === 'IN' ? 'selected' : ''}>🇮🇳 India Only (IN)</option>
        <option value="GLOBAL" ${existing?.scope === 'GLOBAL' ? 'selected' : ''}>🌍 All International (Non-PK)</option>
        <option value="ALL" ${existing?.scope === 'ALL' ? 'selected' : ''}>🌐 All Countries Worldwide</option>
      </select>
      <label>Method Title</label>
      <input id="pm-title" class="custom-input" value="${esc(existing?.title || '')}" placeholder="e.g. Bank Al-Habib, Binance Pay, Payoneer, Wise">
      <label>Direct Checkout URL (Optional — for Polar / Stripe / PayFast links)</label>
      <input id="pm-url" class="custom-input" value="${esc(existing?.checkout_url || '')}" placeholder="https://...">

      <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;">
        <label class="m0">Custom Fields (IBAN, SWIFT, Title, Network, etc.)</label>
        <button type="button" class="btn-xs" onclick="window._saAddCustomFieldRow()">➕ Add Field</button>
      </div>
      <div id="pm-fields-wrap">
        ${fields.map(f => `<div class="pm-field-row" style="display:flex;gap:6px;margin-bottom:6px;align-items:center;">
          <input class="pm-flbl custom-input m0" value="${esc(f.label)}" placeholder="Field Name (e.g. IBAN)">
          <input class="pm-fval custom-input m0" value="${esc(f.value)}" placeholder="Value (e.g. PK12...)">
          <button type="button" class="red btn-xs" onclick="this.parentElement.remove()">✕</button>
        </div>`).join('')}
      </div>
      <button class="green w-100" style="margin-top:10px;" onclick="window._saSavePayMethod(${editIdx})">💾 Save Payment Option</button>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>
    `, '520px');
  };

  window._saAddCustomFieldRow = function () {
    const wrap = $('#pm-fields-wrap'); if (!wrap) return;
    const row = document.createElement('div');
    row.className = 'pm-field-row'; row.style.cssText = 'display:flex;gap:6px;margin-bottom:6px;align-items:center;';
    row.innerHTML = `<input class="pm-flbl custom-input m0" placeholder="Field Name (e.g. SWIFT / Title)"><input class="pm-fval custom-input m0" placeholder="Value"><button type="button" class="red btn-xs" onclick="this.parentElement.remove()">✕</button>`;
    wrap.appendChild(row);
  };

  window._saSavePayMethod = async function (editIdx) {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    const title = $('#pm-title').value.trim();
    if (!title) return toast('Method Title required', 'error');
    const fields = [];
    $$('.pm-field-row').forEach(r => {
      const lbl = r.querySelector('.pm-flbl')?.value.trim(), val = r.querySelector('.pm-fval')?.value.trim();
      if (lbl || val) fields.push({ label: lbl || 'Details', value: val || '' });
    });
    const obj = {
      id: editIdx >= 0 ? cfg.custom_payments[editIdx].id : ('cp_' + Date.now()),
      scope: $('#pm-scope').value, type: $('#pm-url').value.trim() ? 'checkout_link' : 'manual',
      title, checkout_url: $('#pm-url').value.trim(), fields,
      enabled: editIdx >= 0 ? cfg.custom_payments[editIdx].enabled : true
    };
    cfg.custom_payments = cfg.custom_payments || [];
    if (editIdx >= 0) cfg.custom_payments[editIdx] = obj; else cfg.custom_payments.push(obj);
    await call('PUT', '/saas/superadmin/config', cfg);
    $('.modal-overlay').remove(); toast('✅ Payment Option Saved!'); renderSaasPaymentsConfig();
  };

  window._saTogglePayMethod = async idx => {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    if (cfg.custom_payments[idx]) cfg.custom_payments[idx].enabled = !cfg.custom_payments[idx].enabled;
    await call('PUT', '/saas/superadmin/config', cfg); renderSaasPaymentsConfig();
  };
  window._saDelPayMethod = async idx => {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    cfg.custom_payments.splice(idx, 1);
    await call('PUT', '/saas/superadmin/config', cfg); renderSaasPaymentsConfig();
  };

  window._saSaveSaasConfig = async function () {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    cfg.platform_url = $('#scfg-url').value.trim();
    cfg.free_trial_enabled = !!$('#scfg-freetrial').checked;
    cfg.trial_hours = Number($('#scfg-trial').value) || 24;
    cfg.demo_minutes = Number($('#scfg-demo').value) || 60;
    cfg.log_retention_days = Number($('#scfg-logdays').value) || 30;
    cfg.auto_lock_expired = !!$('#scfg-autolock').checked;
    cfg.polar_webhook_secret = $('#scfg-psec').value.trim();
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
    await call('PUT', '/saas/superadmin/config', cfg); toast('✅ Settings Saved!');
  };
  window._saRunCleanup = async () => { toast('Running cleanup...', 'info'); const r = await call('POST', '/saas/superadmin/run-cleanup'); toast('✅ Clean! ' + (r.summary?.join(', ') || '')); };

  async function renderSaasBoardsAndDemo() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Boards & Tester...</div>';
    const d = await call('GET', '/saas/superadmin/overview');
    const ds = d.demoStats, dr = d.demoRow;
    b.innerHTML = `
      <div class="card">
        <h2>🧪 Live Demo Monitor</h2>
        <p>Demo Students: <b>${ds.students}</b> • Teachers: <b>${ds.teachers}</b> • Records: <b>${ds.records}</b></p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
          ${dr ? `<button class="green btn-xs" onclick="window._saInspectFullSchool(${dr.id})">📋 Inspect Demo Data</button>` : ''}
          <button class="red btn-xs" onclick="call('POST','/saas/superadmin/demo-reset').then(()=>{toast('Reset!');renderSaasBoardsAndDemo();})">🔄 Reset Demo Now</button>
        </div>

        <h2>📚 All Countries & Boards — Test Any Portal in Your Default School</h2>
        <p style="font-size:12.5px;color:#64748b;margin-bottom:12px;">Click Admin, Teacher, or Parent on any Country/Board below to open your <b>Default School</b> configured with that Country's Classes, Subjects, Currency, Family ID & Exams!</p>
        ${d.boards.map(bd => `<div class="doc-card" style="display:block;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
            <b style="color:var(--theme-mid);">${esc(bd.label)}</b>
            <span class="badge info">${esc(bd.currency)} • ${esc(bd.id_label)} • Weekend: ${esc(bd.weekend_days)}</span>
          </div>
          <div style="font-size:12px;"><b>Classes:</b> ${esc(bd.classes.join(', '))}</div>
          <div style="font-size:12px;margin-top:3px;"><b>Exams:</b> ${esc(bd.exams.join(', '))}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
            <button class="green btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Admin')">👑 Open Admin</button>
            <button class="btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Teacher')">👨‍🏫 Open Teacher</button>
            <button class="gray btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Parent')">👨‍👩‍👧 Open Parent</button>
          </div>
        </div>`).join('')}
      </div>`;
  }

  window._saTestDefaultPortal = async function (system_type, role) {
    toast(`Opening ${role} portal (${system_type}) in Default School...`, 'info');
    try {
      const r = await call('POST', '/saas/superadmin/test-default-portal', { system_type, role });
      token = r.token; sess = { role: r.role, name: r.name, id: r.id, school: r.school || 'default' };
      setSchoolSlug(sess.school); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess));
      await loadBgLogo();
      if (role !== 'Parent') await loadAllSubjects();
      if (role === 'Admin') adminPanel(); else if (role === 'Teacher') teacherPanel(); else parentPanel();
      showWelcomeAnimation(role, r.name);
    } catch (e) {}
  };

  function shouldShowSaasLanding() {
    if (token) return false;
    const u = new URLSearchParams(location.search).get('school');
    return !u || !u.trim();
  }

  async function renderSaasLandingIfNeeded() {
    if (!shouldShowSaasLanding()) return;
    const appEl = document.getElementById('app');
    if (!appEl || appEl.querySelector('#saas-landing-page')) return;
    const boot = await fetchSaasBootstrap(true);
    const pricing = boot?.pricing || {};
    const curCountry = window._saasState.selectedCountry || 'ALL';
    const activeKey = window._saasState.selectedPreset || 'PK_BOARDS';
    const cycle = window._saasState.cycle || 'monthly';
    const trialOn = !!boot?.free_trial_enabled;
    const logoSrc = boot?.brandLogo || '/icon-192.png';

    appEl.innerHTML = `
      <div class="saas-page" id="saas-landing-page">
        <div class="saas-container">
          <div class="saas-nav">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="saas-logo-box"><img src="${esc(logoSrc)}" alt="SchoolField"></div>
              <div>
                <h2 class="m0" style="font-size:19px;color:#153324;">SchoolField Cloud</h2>
                <small style="color:#68766B;font-weight:600;">Global School ERP + Branded Android App</small>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select id="landing-country-sel" class="custom-select m0" style="width:auto;padding:8px 34px 8px 12px;font-size:12.5px;" onchange="window._saasSwitchCountry(this.value)">
                ${COUNTRY_PRESETS_UI.map(c => `<option value="${c.code}" ${c.code === curCountry ? 'selected' : ''}>${c.label}</option>`).join('')}
              </select>
              <button class="gray btn-xs" onclick="window._saasOpenCheckStatusModal()">🔍 Order Status</button>
              <button class="gray btn-xs" onclick="window._saasOpenClientSignIn()">🔐 Client Login</button>
              <button class="green btn-xs" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button>
            </div>
          </div>

          <div class="saas-hero">
            <div class="saas-panel">
              <div class="saas-tag">✨ You can add your own Classes, Subjects, Exams & Grading anytime!</div>
              <div class="saas-h1">Your School Portal & Branded Android App — Tailored to Your Country</div>
              <p style="color:#5B6B60;font-size:14px;margin-bottom:14px;">
                Every school gets an isolated cloud database, custom logo Android APK & QR Code, daily or period-wise attendance, multi-child family login, and region-matched fees & results.
              </p>

              <div style="font-size:12px;font-weight:800;color:#19472F;">🧪 TRY 1-HOUR INTERACTIVE DEMO (CREATE STUDENTS, TEACHERS & TEST ALL 3 PORTALS):</div>
              <div class="saas-demo-row">
                <button class="saas-demo-btn" onclick="window._saasDemoLogin('Admin')"><span style="font-size:21px;">👑</span><span>Admin Demo</span></button>
                <button class="saas-demo-btn" onclick="window._saasDemoLogin('Teacher')"><span style="font-size:21px;">👨‍🏫</span><span>Teacher Demo</span></button>
                <button class="saas-demo-btn" onclick="window._saasDemoLogin('Parent')"><span style="font-size:21px;">👨‍👩‍👧</span><span>Parent Demo</span></button>
              </div>

              <div>
                <b style="font-size:13px;color:#153324;">🌐 Available Countries & Boards (Click to Preview):</b>
                <div class="saas-chip-list" id="saas-board-chips"></div>
                <div class="saas-spec-box" id="saas-preset-preview"></div>
              </div>
            </div>

            <div class="saas-plan-box">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                  <span style="font-size:12px;font-weight:700;color:#E5C878;text-transform:uppercase;letter-spacing:1px;">School Plan</span>
                  <div class="saas-cycle-toggle">
                    <button type="button" class="saas-cycle-btn ${cycle === 'monthly' ? 'active' : ''}" onclick="window._saasSetCycle('monthly',this)">Monthly</button>
                    <button type="button" class="saas-cycle-btn ${cycle === 'yearly' ? 'active' : ''}" onclick="window._saasSetCycle('yearly',this)">Yearly (Save 2 Mo)</button>
                  </div>
                </div>
                <div id="saas-price-display" style="font-size:34px;font-weight:800;color:#fff;margin:8px 0;"></div>
                <div id="saas-plan-region-label" style="font-size:13px;color:#D2DDD6;margin-bottom:14px;"></div>

                <ul class="saas-feature-ul">
                  <li>✅ Dedicated Cloud Database & Branded Portal</li>
                  <li>✅ Custom Android .APK Built With Your School Logo</li>
                  <li>✅ Downloadable QR Code for Parents & Teachers</li>
                  <li>✅ Daily + Period/Subject-Wise Attendance Support</li>
                  <li>✅ Single Family Login for All Siblings (Global IDs)</li>
                  <li>✅ Add Unlimited Custom Classes, Subjects & Exams</li>
                </ul>
              </div>

              <div>
                <button type="button" class="w-100" onclick="window._saasOpenRegisterModal('direct_buy')" style="background:linear-gradient(135deg,#E5C878,#C8A24A)!important;color:#133423!important;font-weight:800!important;margin-bottom:10px;">💎 Subscribe & Get Your App Now</button>
                ${trialOn ? `<button type="button" class="gray w-100" onclick="window._saasOpenRegisterModal('trial')" style="margin-bottom:10px;">⏳ Start ${boot?.trial_hours || 24}-Hour Free Trial</button>` : ''}
                <div style="text-align:center;font-size:11.5px;color:#CBD5E1;">
                  🔒 256-Bit SSL Encrypted • Country-Specific Pricing & Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <span onclick="showSuperAdminLogin()" style="position:fixed;bottom:8px;right:10px;opacity:.08;cursor:pointer;z-index:9999;">•</span>
    `;
    window._saasRenderCountryBoards(curCountry, activeKey);
  }

  window._saasSwitchCountry = function (code) {
    window._saasState.selectedCountry = code;
    localStorage.setItem('schoolhub_visitor_country', code);
    const def = COUNTRY_PRESETS_UI.find(c => c.code === code)?.defSys || 'PK_BOARDS';
    window._saasState.selectedPreset = def;
    window._saasRenderCountryBoards(code, def);
  };

  window._saasRenderCountryBoards = function (countryCode, activeKey) {
    const boot = window._saasState.bootstrap, pricing = boot?.pricing || {}, templates = boot?.templates || {};
    const chipsBox = document.getElementById('saas-board-chips');
    if (chipsBox) {
      let list = Object.entries(pricing);
      if (countryCode && countryCode !== 'ALL') {
        const filtered = list.filter(([k, p]) => countryCode === 'PK' ? k.startsWith('PK') : (countryCode === 'INTL' ? (k === 'CUSTOM' || k === 'PK_OLEVELS') : (p.country === countryCode || k === 'PK_OLEVELS')));
        if (filtered.length) list = filtered;
      }
      chipsBox.innerHTML = list.map(([k, p]) => `<span class="saas-chip ${k === activeKey ? 'active' : ''}" onclick="window._saasSelectPreset('${k}',this)">${esc(p.label)}</span>`).join('');
    }
    window._saasRenderPresetPreview(activeKey, templates, pricing);
  };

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
    const box = document.getElementById('saas-preset-preview'), priceEl = document.getElementById('saas-price-display'), regEl = document.getElementById('saas-plan-region-label');
    const t = templates[key] || {}, p = pricing[key] || {}, cycle = window._saasState.cycle || 'monthly';
    const amt = cycle === 'yearly' ? (p.yearly_price || (p.price || 0) * 10) : (p.price || 0);
    if (priceEl) priceEl.innerHTML = `${esc(p.currency || t.currency || '$')} ${Number(amt).toLocaleString()} <span style="font-size:14px;font-weight:500;color:#CBD5E1;">/ ${cycle === 'yearly' ? 'year' : 'month'}</span>`;
    if (regEl) regEl.textContent = p.label || key;
    if (box) {
      box.innerHTML = `
        <div><b>Classes:</b> ${esc((t.classes || []).slice(0, 7).join(', '))}${(t.classes || []).length > 7 ? '...' : ''}</div>
        <div style="margin-top:4px;"><b>Exams:</b> ${esc((t.exams || []).slice(0, 4).join(', '))}</div>
        <div style="margin-top:4px;"><b>Parent Family ID:</b> ${esc(t.id_label || 'Family ID')} • <b>Currency:</b> ${esc(t.currency || '$')}</div>
        <div style="margin-top:6px;color:#19472F;font-weight:700;">✏️ You can add your own custom Classes, Subjects & Exams anytime!</div>
      `;
    }
  };

  window._saasOpenClientSignIn = function () {
    const lastSlug = localStorage.getItem('schoolhub_last_slug') || '';
    openModalBox(`
      <h3 style="margin-top:0;">🔐 Client School Portal</h3>
      <p style="font-size:12.5px;color:#64748b;">Enter your assigned School Portal ID (or open your school's Android App):</p>
      <input id="saas-client-slug" class="custom-input" value="${esc(lastSlug && lastSlug !== 'demo' ? lastSlug : '')}" placeholder="School Portal ID (e.g. alfajar)">
      <button class="green w-100" onclick="const s=($('#saas-client-slug').value||'').trim().toLowerCase()||'default';setSchoolSlug(s);location.href='/?school='+encodeURIComponent(s);">Open Portal →</button>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>
    `, '400px');
  };

  window._saasOpenCheckStatusModal = function (prefillRef = '') {
    openModalBox(`
      <h3 style="margin-top:0;">🔍 Check Subscription & Get App</h3>
      <p style="font-size:12.5px;color:#64748b;">Enter your Reference Code (e.g. SF-XXXX) or Portal ID and your Admin Password:</p>
      <input id="chk-ref" class="custom-input" value="${esc(prefillRef)}" placeholder="Reference Code or Portal ID">
      <input id="chk-pass" type="password" class="custom-input" placeholder="Your Admin Password">
      <button class="green w-100" onclick="window._saasRunStatusCheck()">Check Status →</button>
      <div id="chk-result" style="margin-top:12px;"></div>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button>
    `, '440px');
  };

  window._saasRunStatusCheck = async function () {
    const ref_or_slug = $('#chk-ref').value.trim(), admin_pass = $('#chk-pass').value, box = $('#chk-result');
    if (!ref_or_slug || !admin_pass) return toast('Fill both fields', 'error');
    try {
      const r = await call('POST', '/saas/check-signup-status', { ref_or_slug, admin_pass });
      if (r.status === 'pending') {
        box.innerHTML = `<div class="msg info">⏳ Reference <b>${esc(r.ref_code)}</b> (${esc(r.name)}) is under payment verification. Please check again shortly!</div>`;
      } else if (r.status === 'rejected') {
        box.innerHTML = `<div class="msg lock">❌ Request ${esc(r.ref_code)} was declined. Please contact support.</div>`;
      } else {
        box.innerHTML = `
          <div class="doc-card" style="display:block;border-color:#16a34a;">
            <b style="color:#16a34a;">✅ Verified & Active — ${esc(r.name)}</b>
            <div style="font-size:12.5px;margin:8px 0;">
              <div><b>Portal URL:</b> <a href="${esc(r.portal_url)}" target="_blank">${esc(r.portal_url)}</a></div>
              <div><b>Admin Username:</b> <code>${esc(r.admin_user)}</code></div>
              <div><b>Plan:</b> ${esc(r.plan_cycle)}</div>
            </div>
            <div style="text-align:center;margin:10px 0;">
              <img src="${esc(r.qr_url)}" style="width:110px;height:110px;border:1px solid #C8A24A;border-radius:10px;padding:4px;background:#fff;">
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
              <a href="${esc(r.portal_url)}" class="share-btn wa" style="text-decoration:none;">🔑 Login Now</a>
              ${r.apk_ready ? `<a href="${esc(r.apk_url)}" target="_blank" class="share-btn copy" style="text-decoration:none;">⬇️ Download .APK</a>` : `<span class="badge leave">⏳ APK Building (~3m)</span>`}
              <a href="${esc(r.qr_url)}?download=1" download="${esc(r.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ QR PNG</a>
            </div>
          </div>`;
      }
    } catch (e) {}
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
    const boot = await fetchSaasBootstrap(true);
    if (mode === 'trial' && !boot?.free_trial_enabled) mode = 'direct_buy';
    const pricing = boot?.pricing || {}, sel = window._saasState.selectedPreset || 'PK_BOARDS', cycle = window._saasState.cycle || 'monthly';
    const isBuy = mode === 'direct_buy';

    openModalBox(`
      <h3 style="margin-top:0;">${isBuy ? '💎 Subscribe & Create Your Branded App' : `⏳ Start ${boot?.trial_hours || 24}-Hour Free Trial`}</h3>
      <div class="msg info" style="font-size:12px;">✨ Upload your school logo so your custom Android .APK builds with your branding!</div>
      <div class="row" style="margin-bottom:0;">
        <div><label>Country & Board</label><select id="sreg-sys" class="custom-select" onchange="window._saasRefreshModalCheckout()">
          ${Object.entries(pricing).map(([k, p]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}
        </select></div>
        ${isBuy ? `<div><label>Billing Plan</label><select id="sreg-cycle" class="custom-select" onchange="window._saasRefreshModalCheckout()">
          <option value="monthly" ${cycle === 'monthly' ? 'selected' : ''}>1 Month Plan</option>
          <option value="yearly" ${cycle === 'yearly' ? 'selected' : ''}>1 Year Plan</option>
        </select></div>` : ''}
      </div>
      <input id="sreg-name" class="custom-input" placeholder="School / Academy Name" oninput="if(!$('#sreg-slug').dataset.ed)$('#sreg-slug').value=this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')">
      <div class="row" style="margin-bottom:0;">
        <input id="sreg-slug" class="custom-input" placeholder="Portal ID (e.g. oakridge)" oninput="this.dataset.ed='1'">
        <div><label style="font-size:11px;margin-bottom:2px;">School Logo (for App Icon)</label><input id="sreg-logo" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;"></div>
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
          <select id="sreg-pay-method" class="custom-select"><option>Transfer</option></select>
          <input id="sreg-trx" class="custom-input" placeholder="Transaction ID / Reference #">
        </div>
      ` : ''}
      <div id="sreg-err" style="display:none;background:#FEF2F2;color:#991B1B;border:1px solid #FECACA;padding:8px 12px;border-radius:10px;font-size:12.5px;margin-bottom:10px;"></div>
      <button type="button" class="green w-100" onclick="window._saasSubmitRegister(this,'${mode}')">${isBuy ? '🔒 Submit for Verification & App Build' : '⏳ Launch Trial'}</button>
      <button type="button" class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>
    `, '560px');
    if (isBuy) window._saasRefreshModalCheckout();
  };

  window._saasRefreshModalCheckout = async function () {
    const sys = $('#sreg-sys')?.value || 'PK_BOARDS', cycle = $('#sreg-cycle')?.value || 'monthly';
    const box = $('#sreg-checkout-box'), selPay = $('#sreg-pay-method');
    if (!box) return;
    const d = await call('GET', `/saas/checkout-methods?system_type=${encodeURIComponent(sys)}`, undefined, true).catch(() => null);
    if (d) {
      box.innerHTML = buildDynamicMethodsHtml(d.methods, d.pricing, $('#sreg-slug')?.value || '', '', cycle);
      if (selPay) {
        const opts = [...(d.methods || []).map(m => m.title)];
        if (d.pricing?.polar_url || d.pricing?.polar_yearly_url) opts.unshift('Card (Polar.sh Auto)');
        selPay.innerHTML = opts.map(o => `<option>${esc(o)}</option>`).join('') || '<option>Transfer</option>';
      }
    }
  };

  function readLogoDataUrl(file) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = e => res(e.target.result);
      fr.onerror = () => rej(new Error('Failed to read logo'));
      fr.readAsDataURL(file);
    });
  }

  window._saasSubmitRegister = async function (btn, mode = 'direct_buy') {
    const errBox = $('#sreg-err');
    const showErr = msg => {
      if (errBox) { errBox.style.display = 'block'; errBox.textContent = '⚠️ ' + msg; }
      toast(msg, 'error');
    };
    if (errBox) errBox.style.display = 'none';

    try {
      const file = $('#sreg-logo')?.files?.[0];
      let logo = '';
      if (file) {
        if (file.size > 2 * 1024 * 1024) return showErr('Logo must be under 2MB');
        logo = await readLogoDataUrl(file);
      }
      const payload = {
        mode, billing_cycle: $('#sreg-cycle')?.value || 'monthly',
        system_type: $('#sreg-sys').value, name: $('#sreg-name').value.trim(), slug: $('#sreg-slug').value.trim(),
        phone: $('#sreg-phone').value.trim(), email: $('#sreg-email').value.trim(), logo,
        admin_name: $('#sreg-aname').value.trim(), admin_user: $('#sreg-auser').value.trim(), admin_pass: $('#sreg-apass').value,
        pay_method: $('#sreg-pay-method')?.value || '', trx_id: $('#sreg-trx')?.value.trim() || ''
      };
      if (!payload.name || !payload.slug || !payload.admin_user || payload.admin_pass.length < 6) {
        return showErr('Fill School Name, Portal ID, Admin Username & 6+ char Password');
      }
      const isCard = payload.pay_method.toLowerCase().includes('polar') || payload.pay_method.toLowerCase().includes('card');
      if (mode === 'direct_buy' && !isCard && !payload.trx_id) {
        return showErr('Please enter your Payment Transaction ID / Reference #');
      }

      btn.disabled = true; btn.textContent = '⏳ Securing Request...';
      const r = await call('POST', '/saas/register-school', payload);
      if (r.pendingVerification) {
        openModalBox(`
          <div style="text-align:center;">
            <h2 style="color:#19472F;margin:0 0 8px;">⏳ Submitted for Payment Verification</h2>
            <p style="font-size:13px;color:#64748b;">Your Cloud Database, Portal & Branded Android APK unlock immediately once payment is verified.</p>
            <div style="background:#FAF5E8;border:1.5px solid #C8A24A;border-radius:12px;padding:12px;margin:12px 0;font-size:13px;">
              <div><b>Reference Code:</b> <code>${esc(r.ref_code)}</code></div>
              <div><b>Portal ID:</b> <code>${esc(r.slug)}</code></div>
              <div><b>Amount:</b> ${esc(r.currency)} ${r.amount} (${esc(r.billing_cycle)})</div>
            </div>
            ${r.polar_url ? `<a href="${esc(r.polar_url + (r.polar_url.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(r.slug)}&metadata[ref_code]=${encodeURIComponent(r.ref_code)}&metadata[billing_cycle]=${r.billing_cycle}`)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💳 Complete Instant Card Payment →</a>` : ''}
            <button class="green w-100" onclick="window._saasOpenCheckStatusModal('${esc(r.ref_code)}')">🔍 Check Activation Status & Download App</button>
            <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button>
          </div>
        `, '460px');
        return;
      }
      $('.modal-overlay')?.remove();
      token = r.token; sess = { role: 'Admin', name: r.name, id: r.id, school: r.school };
      setSchoolSlug(r.school); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess));
      await loadBgLogo(); await loadAllSubjects(); adminPanel(); showWelcomeAnimation('Admin', r.name);
      toast('🎉 Trial Active!');
    } catch (e) {
      showErr((e && e.error) || (e && e.message) || 'Submission failed, please check inputs');
      btn.disabled = false;
      btn.textContent = mode === 'direct_buy' ? '🔒 Submit for Verification & App Build' : '⏳ Launch Trial';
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
    patchFinanceDelete(); enhanceAdminSidebar(); enhanceSuperAdmin(); renderTopBars(); localizeVisibleUi(); injectPeriodSelectorIntoTeacherAtt();
    if (shouldShowSaasLanding() && document.querySelector('.login-card') && !document.getElementById('saas-landing-page')) renderSaasLandingIfNeeded();
  }).observe(document.body, { childList: true, subtree: true });

  setTimeout(async () => {
    await fetchSaasBootstrap(true); patchFinanceDelete(); enhanceAdminSidebar(); enhanceSuperAdmin(); renderTopBars(); localizeVisibleUi(); injectPeriodSelectorIntoTeacherAtt();
    if (shouldShowSaasLanding()) renderSaasLandingIfNeeded();
  }, 50);
})()