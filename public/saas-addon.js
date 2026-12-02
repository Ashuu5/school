// ============================================================
// SCHOOLHUB GLOBAL SAAS + EXPENSIVE MIRROR GLASS UI + AUTO APK
// ============================================================
(function () {
  const LOOK_LIST = [
    { id: 'mirror-crystal', name: '💎 Crystal Platinum Mirror' },
    { id: 'mirror-obsidian', name: '🪞 Obsidian Chrome Mirror' },
    { id: 'mirror-emerald', name: '👑 Royal Emerald Mirror' },
    { id: 'mirror-sapphire', name: '🌌 Midnight Sapphire Mirror' }
  ];

  // 1. Expensive Mirror Glass CSS + Checkbox Fix + Sidebar Search + Animated Landing
  if (!document.getElementById('saas-glossy-style')) {
    const st = document.createElement('style');
    st.id = 'saas-glossy-style';
    st.textContent = `
      /* Fix giant checkbox pill from style.css */
      input[type="checkbox"], input[type="radio"] {
        width: 18px !important; min-width: 18px !important; height: 18px !important;
        padding: 0 !important; margin: 0 !important; flex: 0 0 auto !important;
        border-radius: 5px !important; -webkit-appearance: checkbox !important;
        appearance: auto !important; box-shadow: none !important; background: transparent !important;
      }

      /* ====== BASE MIRROR CRYSTAL DESIGN (LIGHT LUXURY MIRROR) ====== */
      body {
        background:
          radial-gradient(circle at 12% 8%, rgba(255,255,255,0.95) 0%, transparent 45%),
          radial-gradient(circle at 88% 12%, var(--theme-tint) 0%, transparent 48%),
          radial-gradient(circle at 50% 95%, rgba(200,162,74,0.16) 0%, transparent 50%),
          linear-gradient(135deg, #EEF2F5 0%, #F7F8FA 48%, #E9EEF2 100%) !important;
        background-attachment: fixed !important;
      }

      /* Specular Mirror Glass Cards */
      .card, .sh-modal-card {
        position: relative;
        background:
          linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.58) 48%, rgba(255,255,255,0.78) 100%) !important;
        backdrop-filter: blur(22px) saturate(180%) !important;
        -webkit-backdrop-filter: blur(22px) saturate(180%) !important;
        border: 1px solid rgba(255,255,255,0.92) !important;
        box-shadow:
          0 20px 50px rgba(15,23,42,0.10),
          0 2px 8px rgba(15,23,42,0.04),
          inset 0 2px 2px rgba(255,255,255,0.98),
          inset 0 -2px 6px rgba(15,23,42,0.04) !important;
        overflow: hidden;
      }
      .card::before {
        content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
        background: linear-gradient(90deg, transparent, var(--theme-light), var(--gold-primary), var(--theme-light), transparent);
      }
      .card::after {
        content: ""; position: absolute; top: -60%; left: -30%; width: 70%; height: 140%;
        background: linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%);
        pointer-events: none;
      }

      /* Mirror Stat Tiles */
      .stat-chip {
        position: relative; overflow: hidden;
        background: linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 100%) !important;
        backdrop-filter: blur(14px);
        border: 1px solid rgba(255,255,255,0.95) !important;
        box-shadow: 0 12px 26px rgba(15,23,42,0.08), inset 0 2px 1px #fff !important;
      }
      .theme-filter-bar {
        background: linear-gradient(145deg, rgba(255,255,255,0.82), rgba(255,255,255,0.55)) !important;
        border: 1px solid rgba(255,255,255,0.9) !important;
        box-shadow: 0 10px 24px rgba(15,23,42,0.06), inset 0 1px 0 #fff !important;
      }
      th {
        background:
          linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 48%, rgba(0,0,0,0.16) 52%, rgba(0,0,0,0.24) 100%),
          linear-gradient(135deg, var(--theme-light) 0%, var(--theme-dark) 100%) !important;
        color: #FBF7EE !important;
        border-bottom: 2px solid var(--gold-primary) !important;
      }

      /* ====== LOOK 2: OBSIDIAN CHROME MIRROR (DARK EXECUTIVE) ====== */
      [data-look="mirror-obsidian"] { --theme-text: #F8FAFC; --theme-muted: #94A3B8; }
      body[data-look="mirror-obsidian"] {
        background:
          radial-gradient(circle at 18% 12%, rgba(200,162,74,0.20) 0%, transparent 40%),
          radial-gradient(circle at 82% 85%, var(--theme-glow) 0%, transparent 45%),
          linear-gradient(155deg, #070A0E 0%, #0F1722 50%, #05070A 100%) !important;
        color: #F8FAFC !important;
      }
      [data-look="mirror-obsidian"] .card,
      [data-look="mirror-obsidian"] .sh-modal-card {
        background: linear-gradient(145deg, rgba(30,41,59,0.72) 0%, rgba(15,23,42,0.86) 50%, rgba(2,6,23,0.92) 100%) !important;
        border: 1px solid rgba(255,255,255,0.16) !important;
        box-shadow: 0 24px 60px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.22) !important;
        color: #F8FAFC !important;
      }
      [data-look="mirror-obsidian"] .card::after {
        background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,0.07) 50%, transparent 58%);
      }
      [data-look="mirror-obsidian"] .stat-chip,
      [data-look="mirror-obsidian"] .theme-filter-bar,
      [data-look="mirror-obsidian"] .doc-card {
        background: linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02)) !important;
        border: 1px solid rgba(255,255,255,0.14) !important; color: #F8FAFC !important;
      }
      [data-look="mirror-obsidian"] .table-wrap,
      [data-look="mirror-obsidian"] table,
      [data-look="mirror-obsidian"] td {
        background: rgba(9,13,22,0.85) !important; color: #E2E8F0 !important;
        border-color: rgba(255,255,255,0.08) !important;
      }
      [data-look="mirror-obsidian"] h1, [data-look="mirror-obsidian"] h2, [data-look="mirror-obsidian"] h3, [data-look="mirror-obsidian"] .stat-chip b {
        color: #F5DF98 !important;
      }
      [data-look="mirror-obsidian"] input:not([type="checkbox"]), [data-look="mirror-obsidian"] select, [data-look="mirror-obsidian"] textarea {
        background: rgba(15,23,42,0.9) !important; color: #F8FAFC !important; border-color: rgba(255,255,255,0.22) !important;
      }

      /* ====== LOOK 3: ROYAL EMERALD MIRROR (SMOKED RICH MIRROR) ====== */
      [data-look="mirror-emerald"] { --theme-text: #ECFDF5; --theme-muted: #A7F3D0; }
      body[data-look="mirror-emerald"] {
        background:
          radial-gradient(circle at 20% 15%, rgba(52,211,153,0.22) 0%, transparent 45%),
          radial-gradient(circle at 80% 85%, rgba(200,162,74,0.22) 0%, transparent 45%),
          linear-gradient(155deg, #061A12 0%, #0D3324 52%, #04120C 100%) !important;
        color: #ECFDF5 !important;
      }
      [data-look="mirror-emerald"] .card, [data-look="mirror-emerald"] .sh-modal-card {
        background: linear-gradient(145deg, rgba(16,66,46,0.72) 0%, rgba(7,34,23,0.88) 100%) !important;
        border: 1px solid rgba(229,200,120,0.38) !important;
        box-shadow: 0 24px 60px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.2) !important;
        color: #ECFDF5 !important;
      }
      [data-look="mirror-emerald"] .stat-chip, [data-look="mirror-emerald"] .theme-filter-bar, [data-look="mirror-emerald"] .doc-card {
        background: rgba(255,255,255,0.08) !important; border: 1px solid rgba(229,200,120,0.28) !important; color: #ECFDF5 !important;
      }
      [data-look="mirror-emerald"] .table-wrap, [data-look="mirror-emerald"] table, [data-look="mirror-emerald"] td {
        background: rgba(5,24,16,0.88) !important; color: #ECFDF5 !important; border-color: rgba(255,255,255,0.08) !important;
      }
      [data-look="mirror-emerald"] h1, [data-look="mirror-emerald"] h2, [data-look="mirror-emerald"] h3, [data-look="mirror-emerald"] .stat-chip b { color: #F5DF98 !important; }
      [data-look="mirror-emerald"] input:not([type="checkbox"]), [data-look="mirror-emerald"] select, [data-look="mirror-emerald"] textarea {
        background: rgba(6,28,19,0.92) !important; color: #ECFDF5 !important; border-color: rgba(229,200,120,0.35) !important;
      }

      /* ====== LOOK 4: MIDNIGHT SAPPHIRE MIRROR ====== */
      [data-look="mirror-sapphire"] { --theme-text: #F1F5F9; --theme-muted: #93C5FD; }
      body[data-look="mirror-sapphire"] {
        background:
          radial-gradient(circle at 18% 12%, rgba(96,165,250,0.24) 0%, transparent 45%),
          radial-gradient(circle at 82% 85%, rgba(200,162,74,0.20) 0%, transparent 45%),
          linear-gradient(155deg, #070E1F 0%, #0F2147 52%, #050914 100%) !important;
        color: #F1F5F9 !important;
      }
      [data-look="mirror-sapphire"] .card, [data-look="mirror-sapphire"] .sh-modal-card {
        background: linear-gradient(145deg, rgba(30,58,138,0.45) 0%, rgba(15,23,42,0.88) 100%) !important;
        border: 1px solid rgba(147,197,253,0.30) !important;
        box-shadow: 0 24px 60px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.22) !important;
        color: #F1F5F9 !important;
      }
      [data-look="mirror-sapphire"] .stat-chip, [data-look="mirror-sapphire"] .theme-filter-bar, [data-look="mirror-sapphire"] .doc-card {
        background: rgba(255,255,255,0.08) !important; border: 1px solid rgba(147,197,253,0.24) !important; color: #F1F5F9 !important;
      }
      [data-look="mirror-sapphire"] .table-wrap, [data-look="mirror-sapphire"] table, [data-look="mirror-sapphire"] td {
        background: rgba(8,16,38,0.88) !important; color: #E2E8F0 !important; border-color: rgba(255,255,255,0.08) !important;
      }
      [data-look="mirror-sapphire"] h1, [data-look="mirror-sapphire"] h2, [data-look="mirror-sapphire"] h3, [data-look="mirror-sapphire"] .stat-chip b { color: #F5DF98 !important; }
      [data-look="mirror-sapphire"] input:not([type="checkbox"]), [data-look="mirror-sapphire"] select, [data-look="mirror-sapphire"] textarea {
        background: rgba(11,22,52,0.92) !important; color: #F8FAFC !important; border-color: rgba(147,197,253,0.35) !important;
      }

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
      @keyframes saasFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }
      @keyframes saasFadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes saasShine { 0% { transform: translateX(-120%); } 100% { transform: translateX(220%); } }

      .saas-shell { max-width: 1220px; margin: 0 auto; padding: 24px 18px 60px; position: relative; z-index: 2; animation: saasFadeUp .5s ease; }
      .saas-topbar {
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;
        margin-bottom: 24px; padding: 12px 18px; border-radius: 20px;
        background: linear-gradient(135deg, rgba(255,255,255,0.85), rgba(255,255,255,0.55));
        backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,0.95);
        box-shadow: 0 12px 30px rgba(15,23,42,0.08);
      }
      .saas-brand { display: flex; align-items: center; gap: 12px; }
      .saas-brand-badge {
        width: 46px; height: 46px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 22px;
        background: linear-gradient(145deg, var(--theme-light), var(--theme-dark)); border: 1.5px solid var(--gold-primary);
        color: #FBF7EE; box-shadow: 0 8px 20px var(--theme-shadow); animation: saasFloat 3.6s ease-in-out infinite;
      }
      .saas-grid { display: grid; grid-template-columns: 1.35fr 0.95fr; gap: 22px; align-items: start; }
      @media (max-width: 960px) { .saas-grid { grid-template-columns: 1fr; } }
      .saas-hero-card {
        position: relative; overflow: hidden;
        background: linear-gradient(145deg, rgba(255,255,255,0.92), rgba(255,255,255,0.62));
        backdrop-filter: blur(22px); border: 1px solid rgba(255,255,255,0.95);
        border-radius: 26px; padding: 28px;
        box-shadow: 0 24px 54px rgba(15,23,42,0.10), inset 0 2px 2px #fff;
      }
      .saas-pill {
        display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 50px;
        background: var(--theme-tint); border: 1px solid var(--gold-primary); color: var(--theme-mid);
        font-size: 12px; font-weight: 700; margin-bottom: 14px;
      }
      .saas-hero-title { font-size: 31px; line-height: 1.22; font-weight: 800; margin-bottom: 12px; color: var(--theme-text); }
      @media (max-width: 600px) { .saas-hero-title { font-size: 23px; } .saas-hero-card { padding: 18px; } }
      .saas-demo-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 14px 0 18px; }
      @media (max-width: 540px) { .saas-demo-strip { grid-template-columns: 1fr; } }
      .saas-demo-btn { padding: 13px 12px !important; border-radius: 16px !important; font-size: 13px !important; flex-direction: column; gap: 4px !important; overflow: hidden; }
      .saas-demo-btn::after {
        content: ""; position: absolute; top: 0; left: 0; width: 40%; height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
        animation: saasShine 3.8s infinite;
      }
      .saas-country-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0; }
      .saas-country-chip {
        padding: 7px 12px; border-radius: 50px; border: 1px solid #DCD4C0; background: rgba(255,255,255,0.9);
        font-size: 12px; font-weight: 700; cursor: pointer; transition: all .2s ease; color: #1E293B;
      }
      .saas-country-chip.active {
        background: linear-gradient(135deg, var(--theme-light), var(--theme-mid)); color: #FBF7EE;
        border-color: var(--gold-primary); box-shadow: 0 4px 12px var(--theme-shadow);
      }
      .saas-preview-box {
        background: rgba(255,255,255,0.86); border: 1px solid rgba(200,162,74,0.35);
        border-radius: 16px; padding: 14px; font-size: 12.5px; margin-top: 10px; color: #1E293B;
      }
      .pay-badge-grid { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
      .pay-badge-pill {
        padding: 5px 10px; border-radius: 50px; background: rgba(255,255,255,0.9);
        border: 1px solid #DCD4C0; font-size: 11.5px; font-weight: 700; color: #1E293B;
      }
      .demo-timer-bar {
        position: sticky; top: 0; z-index: 9998; margin-bottom: 14px;
        background: linear-gradient(90deg, var(--theme-dark), var(--theme-mid));
        color: #FBF7EE; border: 1.5px solid var(--gold-primary); border-radius: 16px;
        padding: 10px 16px; display: flex; justify-content: space-between; align-items: center;
        flex-wrap: wrap; gap: 10px; box-shadow: 0 10px 26px var(--theme-shadow);
      }
      .trial-banner {
        background: linear-gradient(135deg, #FFFBEB, var(--theme-tint)); border: 1.5px solid var(--gold-primary);
        border-radius: 16px; padding: 12px 16px; margin-bottom: 14px; color: #1E293B;
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
      }
    `;
    document.head.appendChild(st);
  }

  window._saasState = { bootstrap: null, schoolMeta: null, selectedPreset: 'PK_BOARDS' };

  function getActiveCurrency() { return (window._saasState.schoolMeta && window._saasState.schoolMeta.currency) || (window.schoolData && window.schoolData.currency) || 'Rs.'; }
  function getActiveCountry() { return (window._saasState.schoolMeta && window._saasState.schoolMeta.country) || 'PK'; }
  function getActiveIdLabel() { return (window._saasState.schoolMeta && window._saasState.schoolMeta.id_label) || 'Parent CNIC'; }

  window.applyDashboardLook = function (lookId) {
    const l = lookId || 'mirror-crystal';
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
    const savedLook = localStorage.getItem('schoolhub_look_' + (meta.slug || 'default')) || meta.look_style || 'mirror-crystal';
    applyDashboardLook(savedLook);
    if (meta.theme_id && !localStorage.getItem(getThemeKey())) applyTheme(meta.theme_id);
  }

  if (typeof window.loadBgLogo === 'function') {
    const _origLoadBg = window.loadBgLogo;
    window.loadBgLogo = async function () { const s = await _origLoadBg(); await fetchSaasBootstrap(true); return s; };
  }

  let obsLock = false;
  function localizeVisibleUi() {
    if (obsLock) return;
    const cur = getActiveCurrency(), country = getActiveCountry(), idLabel = getActiveIdLabel();
    obsLock = true;
    try {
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
    attendance: 'present absent leave daily', diary: 'homework daily task',
    teachers: 'staff faculty add edit', salaries: 'payroll pay slip teacher',
    fee: 'dues challan receipt unpaid paid invoice', finance: 'accounts profit loss expense collection cash',
    messages: 'notice announcement pdf syllabus word document', grading: 'gpa marks percentage result policy',
    locked: 'blocked restricted defaulter', notifications: 'logs history audit deleted edited',
    classes: 'grade section promote', subjects: 'course curriculum books',
    support: 'help ticket whatsapp', app: 'apk billing upgrade pay download',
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
          <div><b>🧪 LIVE DEMO</b> — <span id="demo-countdown" style="color:#F5DF98;font-weight:800;">60:00</span> left <small style="display:block;opacity:.85;">Create students, teachers & switch portals freely!</small></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Admin')">👑 Admin</button>
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Teacher')">👨‍🏫 Teacher</button>
            <button class="gray btn-xs" onclick="window._saasDemoLogin('Parent')">👨‍👩‍👧 Parent</button>
            <button class="green btn-xs" onclick="window._saasOpenRegisterModal('trial')">🚀 Launch School</button>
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
            openModalBox(`<div style="text-align:center;"><h2>⏱️ 1-Hour Demo Ended</h2><p style="color:#64748b;">Launch your own school portal & custom Android APK now!</p><button class="green w-100" onclick="this.closest('.modal-overlay').remove();window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button></div>`, '400px');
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
      tb.innerHTML = `<div><b>⏳ Trial Active</b> — <b>${hrsLeft} hour(s)</b> left. Subscribe to unlock your custom <b>Android APK</b>!</div><button class="green btn-xs" onclick="aTab('AppBilling',document.querySelector('[data-saas-app-tab]'))">💎 Subscribe & Get APK</button>`;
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
    if (name === 'Settings') injectLookAndCountrySettings();
    return res;
  };

  async function injectLookAndCountrySettings() {
    const card = document.querySelector('#a-body .card');
    if (!card || card.querySelector('#saas-look-card')) return;
    await fetchSaasBootstrap();
    const meta = window._saasState.schoolMeta || {};
    const curLook = localStorage.getItem('schoolhub_look_' + (getSchoolSlug() || 'default')) || meta.look_style || 'mirror-crystal';
    const curTheme = localStorage.getItem(getThemeKey()) || meta.theme_id || 'emerald';
    const div = document.createElement('div');
    div.id = 'saas-look-card';
    div.style.cssText = 'margin-top:26px;padding-top:20px;border-top:1.5px dashed #C8A24A;';
    div.innerHTML = `
      <h3>🪞 Mirror Dashboard Look, Theme & Country System</h3>
      <div class="row theme-filter-bar">
        <div><label>School Color Theme</label><select id="sc-def-theme" class="custom-select" onchange="applyTheme(this.value)">${THEME_LIST.map(t => `<option value="${t.id}" ${t.id === curTheme ? 'selected' : ''}>${t.name}</option>`).join('')}</select></div>
        <div><label>Mirror Dashboard Look</label><select id="sc-def-look" class="custom-select" onchange="applyDashboardLook(this.value)">${LOOK_LIST.map(l => `<option value="${l.id}" ${l.id === curLook ? 'selected' : ''}>${l.name}</option>`).join('')}</select></div>
        <div><label>Currency Symbol</label><input id="sc-currency" class="custom-input" value="${esc(meta.currency || 'Rs.')}"></div>
        <div><label>Parent Login ID Label</label><input id="sc-idlabel" class="custom-input" value="${esc(meta.id_label || 'Parent CNIC')}"></div>
      </div>
      <div class="row theme-filter-bar" style="align-items:center;">
        <div><label>Education System Template</label><select id="sc-sys-type" class="custom-select">
          <option value="PK_BOARDS" ${meta.system_type === 'PK_BOARDS' ? 'selected' : ''}>🇵🇰 Pakistan (Matric / FSc Boards)</option>
          <option value="PK_OLEVELS" ${meta.system_type === 'PK_OLEVELS' ? 'selected' : ''}>🎓 Cambridge O / A Levels</option>
          <option value="US_K12" ${meta.system_type === 'US_K12' ? 'selected' : ''}>🇺🇸 USA (K-12 System)</option>
          <option value="ME_INTL" ${meta.system_type === 'ME_INTL' ? 'selected' : ''}>🇦🇪 Middle East (UAE / KSA)</option>
          <option value="UK_GCSE" ${meta.system_type === 'UK_GCSE' ? 'selected' : ''}>🇬🇧 United Kingdom (GCSE)</option>
          <option value="IN_CBSE" ${meta.system_type === 'IN_CBSE' ? 'selected' : ''}>🇮🇳 India (CBSE / ICSE)</option>
          <option value="CUSTOM" ${meta.system_type === 'CUSTOM' ? 'selected' : ''}>⚙️ Custom Curriculum</option>
        </select></div>
        <label style="display:flex;align-items:center;gap:10px;margin:0;cursor:pointer;">
          <input type="checkbox" id="sc-apply-cur"> <span>Reset & Apply Selected System Classes / Subjects / Exams</span>
        </label>
      </div>
      <button class="green" onclick="window._saasSaveSchoolAppearance()">💾 Save Mirror Look & Region System</button>
    `;
    card.appendChild(div);
  }

  window._saasSaveSchoolAppearance = async function () {
    const theme_id = $('#sc-def-theme').value, look_style = $('#sc-def-look').value;
    const currency = $('#sc-currency').value.trim(), id_label = $('#sc-idlabel').value.trim();
    const system_type = $('#sc-sys-type').value, apply_curriculum = !!$('#sc-apply-cur')?.checked;
    await call('PUT', '/saas/school-appearance', { theme_id, look_style, currency, id_label, system_type, apply_curriculum });
    applyTheme(theme_id); applyDashboardLook(look_style); await fetchSaasBootstrap(true);
    if (apply_curriculum) await loadAllSubjects();
    toast('✅ Mirror Look & System Saved!');
    if (apply_curriculum) adminPanel();
  };

  function buildPaymentDetailsHtml(isPk, pk, gl, priceObj, slug) {
    const polarUrl = priceObj?.polar_url || gl?.polar_checkout_url || '';
    const polarWithMeta = polarUrl ? (polarUrl + (polarUrl.includes('?') ? '&' : '?') + 'metadata[school_slug]=' + encodeURIComponent(slug || '')) : '';
    let h = '';
    if (polarWithMeta) {
      h += `<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 Instant Auto Checkout (Visa / Mastercard / Apple Pay via Polar.sh)</b><div style="font-size:12px;color:#64748b;margin:4px 0 8px;">Auto-activates & builds your APK immediately!</div><a href="${esc(polarWithMeta)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically (${esc(priceObj.currency)} ${priceObj.price})</a></div>`;
    }
    if (isPk && pk) {
      h += `<div class="doc-card" style="display:block;"><b>🇵🇰 Pakistan Accounts (EasyPaisa / Bank)</b><div style="font-size:12.5px;margin-top:6px;line-height:1.7;">
        ${pk.easypaisa_number ? `<div>• <b>EasyPaisa:</b> <code>${esc(pk.easypaisa_number)}</code></div>` : ''}
        ${pk.jazzcash_number ? `<div>• <b>JazzCash:</b> <code>${esc(pk.jazzcash_number)}</code></div>` : ''}
        ${pk.bank_account ? `<div>• <b>${esc(pk.bank_name || 'Bank Al-Habib')} (${esc(pk.bank_title || '')}):</b> <code>${esc(pk.bank_account)}</code></div>` : ''}
        <small style="color:#64748b;">${esc(pk.instructions || '')}</small></div></div>`;
    } else if (gl) {
      h += `<div class="doc-card" style="display:block;"><b>🌍 Binance Pay / Payoneer / International Bank</b><div style="font-size:12.5px;margin-top:6px;line-height:1.7;">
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
      b.innerHTML = `
        <div class="card">
          <h2>📱 My School Android App (APK) & Subscription</h2>
          <div class="stat-summary-bar">
            <div class="stat-chip"><small>School Code</small><b>${esc(sc.slug)}</b></div>
            <div class="stat-chip"><small>Plan Status</small><b style="text-transform:uppercase;">${esc(sc.plan_status)}</b></div>
            <div class="stat-chip"><small>Monthly Fee</small><b>${esc(d.pricing.currency)} ${d.pricing.price}</b></div>
            <div class="stat-chip"><small>Due / Trial End</small><b>${esc((sc.next_due_date || sc.trial_ends_at || '-').slice(0, 10))}</b></div>
          </div>

          <div class="doc-card" style="border-color:var(--gold-primary);">
            <div>
              <b style="font-size:15px;">📲 Android App (.APK):
                ${d.apk.status === 'ready' ? '<span class="badge ok">✅ Ready to Download!</span>' : d.apk.status === 'building' ? '<span class="badge leave">⏳ Building (~3 mins)...</span>' : '<span class="badge lock">🔒 Subscribe to Unlock</span>'}
              </b>
              <div style="font-size:12px;color:var(--theme-muted);margin-top:4px;">Portal Link: <b>${location.origin}/?school=${esc(sc.slug)}</b></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${d.apk.status === 'ready' ? `<a href="${d.apk.downloadUrl}" target="_blank" class="share-btn wa" style="text-decoration:none;">⬇️ Download .APK</a>` : ''}
              ${d.apk.qrUrl ? `<a href="${d.apk.qrUrl}" target="_blank" class="share-btn copy" style="text-decoration:none;">📷 QR Code</a>` : ''}
              <button class="gray btn-xs" onclick="aTab('AppBilling')">🔄 Refresh</button>
            </div>
          </div>

          <h3 style="margin-top:18px;">💳 Pay / Renew Subscription</h3>
          ${buildPaymentDetailsHtml(isPk, d.payments.pk, d.payments.global, d.pricing, sc.slug)}

          <div class="doc-card" style="display:block;">
            <b>Submit Payment Reference (EasyPaisa / Bank / Binance / Payoneer)</b>
            <div class="row theme-filter-bar" style="margin-top:10px;">
              <select id="pay-method" class="custom-select">${isPk ? '<option>EasyPaisa</option><option>Bank Al-Habib</option><option>JazzCash</option><option>Binance Pay</option>' : '<option>Binance Pay / USDT</option><option>Payoneer</option><option>International Bank Wire</option>'}</select>
              <input id="pay-amount" type="number" class="custom-input" value="${d.pricing.price}" placeholder="Amount">
              <input id="pay-trx" class="custom-input" placeholder="Transaction ID / Hash">
              <input id="pay-note" class="custom-input" placeholder="Sender Name / Note">
            </div>
            <button class="green" onclick="window._saasSubmitPay('${esc(d.pricing.currency)}')">📤 Submit Payment & Unlock APK</button>
          </div>

          <h3 style="margin-top:16px;">📜 Payment Requests</h3>
          <div class="table-wrap"><table><tr><th>Date</th><th>Method</th><th>Amount</th><th>Trx ID</th><th>Status</th></tr>
            ${d.requests.map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.method)}</td><td>${esc(r.currency)} ${r.amount}</td><td>${esc(r.trx_id)}</td><td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="5">No requests yet.</td></tr>'}
          </table></div>
        </div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load billing.</div>'; }
  }

  window._saasSubmitPay = async function (currency) {
    const method = $('#pay-method').value, amount = $('#pay-amount').value, trx_id = $('#pay-trx').value.trim(), note = $('#pay-note').value.trim();
    if (!trx_id) return toast('Enter Transaction ID / Hash', 'error');
    await call('POST', '/saas/payment-submit', { method, amount, currency, trx_id, note });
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
          const info = `<div class="msg info" style="font-size:12px;margin-bottom:10px;">⚡ Server Speed Mode: Logs older than <b>${res.retentionDays || 30} days</b> auto-clear. Use <b>📥 Export Logs</b> anytime to save permanent backup!</div>`;
          const moreBtn = rows.length >= 40 ? `<div style="text-align:center;margin-top:10px;"><button class="gray btn-xs" onclick="loadNotifications(true)">⬇️ Load 40 Older Logs</button></div>` : '';
          box.innerHTML = info + box.innerHTML + moreBtn;
        }
      } catch (e) {}
    };
  }

  // SuperAdmin Controls (EasyPaisa, Bank Al-Habib, Binance, Payoneer, Polar, IBAN)
  function enhanceSuperAdmin() {
    if (!sess || sess.role !== 'SuperAdmin') return;
    const menu = document.querySelector('.sidebar-menu');
    if (!menu) return;
    if (!menu.querySelector('[data-sa-saas="1"]')) {
      const cBtn = document.createElement('div');
      cBtn.className = 'sidebar-item'; cBtn.dataset.saSaas = '1'; cBtn.innerHTML = '🌍 SaaS & Payments Control';
      cBtn.onclick = () => saTab('SaasControl', cBtn);
      menu.insertBefore(cBtn, menu.lastElementChild);

      const pBtn = document.createElement('div');
      pBtn.className = 'sidebar-item'; pBtn.dataset.saPay = '1'; pBtn.innerHTML = '✅ Pending Approvals';
      pBtn.onclick = () => saTab('PayApprovals', pBtn);
      menu.insertBefore(pBtn, cBtn);
    }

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
    if (name === 'SaasControl') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); return renderSaasControlCenter(); }
    if (name === 'PayApprovals') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); return renderPayApprovals(); }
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
          <div><label>Platform Domain / URL (for APKs)</label><input id="scfg-url" class="custom-input" value="${esc(cfg.platform_url || location.origin)}"></div>
          <div><label>Trial Hours (e.g. 24 / 48)</label><input id="scfg-trial" type="number" class="custom-input" value="${cfg.trial_hours || 48}"></div>
          <div><label>Demo Timer (Minutes)</label><input id="scfg-demo" type="number" class="custom-input" value="${cfg.demo_minutes || 60}"></div>
          <div><label>Delete Expired Unpaid Trials (Days)</label><input id="scfg-deldays" type="number" class="custom-input" value="${cfg.trial_delete_after_days || 3}"></div>
          <div><label>Log Retention (Days)</label><input id="scfg-logdays" type="number" class="custom-input" value="${cfg.log_retention_days || 30}"></div>
        </div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:16px;align-items:center;">
          <label style="display:flex;align-items:center;gap:8px;margin:0;"><input type="checkbox" id="scfg-autolock" ${cfg.auto_lock_expired ? 'checked' : ''}> Auto-Lock Expired Trials & Overdue Schools</label>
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
          <div><label>Polar.sh Auto Card Checkout Link</label><input id="scfg-polar" class="custom-input" value="${esc(cfg.payments.global.polar_checkout_url || '')}" placeholder="https://buy.polar.sh/..."></div>
          <div><label>Polar Webhook Secret</label><input id="scfg-psec" type="password" class="custom-input" value="${esc(cfg.polar_webhook_secret || '')}" placeholder="whsec_..."></div>
          <div><label>🟡 Binance Pay ID</label><input id="scfg-bpid" class="custom-input" value="${esc(cfg.payments.global.binance_pay_id || '')}" placeholder="e.g. 123456789"></div>
          <div><label>🟡 Binance USDT Address (TRC20/BEP20)</label><input id="scfg-busdt" class="custom-input" value="${esc(cfg.payments.global.binance_usdt_address || '')}" placeholder="T..."></div>
          <div><label>🟡 Binance Network Label</label><input id="scfg-bnet" class="custom-input" value="${esc(cfg.payments.global.binance_network || 'USDT (TRC20 / BEP20)')}"></div>
          <div><label>🌐 Payoneer Email</label><input id="scfg-payo" class="custom-input" value="${esc(cfg.payments.global.payoneer_email || '')}" placeholder="you@email.com"></div>
          <div><label>🏦 International Bank / SWIFT Name</label><input id="scfg-ibn" class="custom-input" value="${esc(cfg.payments.global.intl_bank_name || '')}"></div>
          <div><label>🏦 International IBAN</label><input id="scfg-iban" class="custom-input" value="${esc(cfg.payments.global.intl_iban || '')}"></div>
          <div><label>🏦 SWIFT / BIC Code</label><input id="scfg-swift" class="custom-input" value="${esc(cfg.payments.global.intl_swift || '')}"></div>
        </div>
        <input id="scfg-gl-inst" class="custom-input" value="${esc(cfg.payments.global.instructions || '')}" placeholder="Global Payment Instructions">
        <div class="msg info" style="font-size:12px;">Polar.sh Webhook URL: <b>${location.origin}/api/saas/webhook/polar</b></div>

        <h3>💰 Region-Wise Pricing & Specific Polar Links</h3>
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
      easypaisa_name: 'EasyPaisa', easypaisa_number: $('#scfg-ep').value.trim(),
      jazzcash_number: $('#scfg-jc').value.trim(), bank_name: $('#scfg-bn').value.trim(),
      bank_title: $('#scfg-bt').value.trim(), bank_account: $('#scfg-ba').value.trim(),
      instructions: $('#scfg-pk-inst').value.trim()
    };
    cfg.payments.global = {
      polar_checkout_url: $('#scfg-polar').value.trim(),
      binance_pay_id: $('#scfg-bpid').value.trim(),
      binance_usdt_address: $('#scfg-busdt').value.trim(),
      binance_network: $('#scfg-bnet').value.trim(),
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

  window._saRunCleanup = async function () { toast('Running cleanup...', 'info'); const r = await call('POST', '/saas/superadmin/run-cleanup'); toast('✅ Cleanup Complete! ' + (r.summary?.join(', ') || 'All clean')); };

  async function renderPayApprovals() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Approvals...</div>';
    const rows = await call('GET', '/saas/superadmin/payments');
    b.innerHTML = `<div class="card"><h2>✅ Payment Approvals & Auto APK Delivery (${rows.length})</h2>
      <div class="table-wrap"><table><tr><th>Date</th><th>School</th><th>Method</th><th>Amount</th><th>Trx ID / Note</th><th>Status</th><th>Action</th></tr>
        ${rows.map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td><b>${esc(r.school_name)}</b><br><small>${esc(r.school_slug)} (${esc(r.country)})</small></td><td>${esc(r.method)}</td><td><b>${esc(r.currency)} ${r.amount}</b></td><td><code>${esc(r.trx_id)}</code><br><small>${esc(r.note || '')}</small></td><td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td><td>${r.status === 'pending' ? `<button class="green btn-xs" onclick="window._saApprovePay(${r.id})">✅ Approve & APK</button> <button class="red btn-xs" onclick="window._saRejectPay(${r.id})">✕</button>` : '-'}</td></tr>`).join('') || '<tr><td colspan="7">No requests yet.</td></tr>'}
      </table></div></div>`;
  }

  window._saApprovePay = async id => { toast('Approving & Building APK...', 'info'); const r = await call('POST', `/saas/superadmin/payments/${id}/approve`); toast(r.message || 'Approved!'); renderPayApprovals(); };
  window._saRejectPay = async id => { await call('POST', `/saas/superadmin/payments/${id}/reject`); toast('Rejected'); renderPayApprovals(); };

  // Main URL Landing (Clean Executive Mirror Design, NO floating Theme overlap, NO exposed numbers)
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
    const pricing = boot?.pricing || {}, templates = boot?.templates || {}, caps = boot?.paymentCapabilities || {};
    const activeKey = window._saasState.selectedPreset || 'PK_BOARDS';
    const lastSlug = localStorage.getItem('schoolhub_last_slug') || '';

    appEl.innerHTML = `
      <div class="saas-shell" id="saas-landing-shell">
        <div class="saas-topbar">
          <div class="saas-brand">
            <div class="saas-brand-badge">🏫</div>
            <div>
              <h2 class="m0" style="font-size:19px;">SchoolHub Global</h2>
              <small style="color:var(--theme-muted);font-weight:600;">Cloud School ERP + Branded Android App</small>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button class="gray btn-xs" onclick="window._saasOpenDefaultLogin()">🔐 Main School Login</button>
            <button class="gray btn-xs" onclick="window._saasOpenRegisterModal('trial')">⏳ ${boot?.trial_hours || 48}h Free Trial</button>
            <button class="green btn-xs" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button>
          </div>
        </div>

        <div class="saas-grid">
          <div class="saas-hero-card">
            <div class="saas-pill">✨ Multi-Country • Auto Cloud DB • Branded Android APK</div>
            <div class="saas-hero-title">Run Your School Anywhere in the World — With Your Own Branded App</div>
            <p style="color:var(--theme-muted);font-size:14px;margin-bottom:14px;">
              Choose your country & education system (Pakistan Boards, Cambridge O/A-Levels, USA K-12, Middle East UAE/KSA, UK, India) — classes, subjects, currency & exams adapt automatically.
            </p>

            <div style="font-size:12px;font-weight:800;color:var(--theme-mid);">🧪 TRY 1-HOUR FREE LIVE DEMO (CREATE STUDENTS, TEACHERS & TEST ALL 3 PORTALS):</div>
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
            <h2 style="margin-bottom:14px;">🔐 School Portal Access</h2>
            <p style="font-size:12.5px;color:var(--theme-muted);margin-bottom:12px;">Enter your School Code (or leave blank for main school):</p>
            <div style="display:flex;gap:8px;margin-bottom:12px;">
              <input id="saas-go-slug" class="custom-input m0" value="${esc(lastSlug && lastSlug !== 'demo' ? lastSlug : '')}" placeholder="School Code (optional)">
              <button type="button" class="green" style="width:auto;" onclick="window._saasGoToSchool()">Login</button>
            </div>
            <button type="button" class="w-100" onclick="window._saasOpenRegisterModal('direct_buy')" style="margin-bottom:8px;">💎 Buy Subscription & Get Android APK</button>
            <button type="button" class="gray w-100" onclick="window._saasOpenRegisterModal('trial')" style="margin-bottom:14px;">🚀 Start ${boot?.trial_hours || 48}h Free Trial</button>
            <div style="background:rgba(255,255,255,0.65);border:1px solid #E2D9C2;border-radius:14px;padding:12px;text-align:left;font-size:12px;">
              <b>💳 Accepted Global & Local Payments:</b>
              <div class="pay-badge-grid">
                ${caps.polar ? '<span class="pay-badge-pill">💳 Visa / Mastercard / Apple Pay</span>' : ''}
                ${caps.binance ? '<span class="pay-badge-pill">🟡 Binance Pay / USDT</span>' : ''}
                ${caps.payoneer ? '<span class="pay-badge-pill">🌐 Payoneer</span>' : ''}
                ${caps.intlBank ? '<span class="pay-badge-pill">🏦 International Bank</span>' : ''}
                ${caps.easypaisa || caps.jazzcash ? '<span class="pay-badge-pill">🇵🇰 EasyPaisa / JazzCash</span>' : ''}
                ${caps.pkBank ? '<span class="pay-badge-pill">🏦 Local Bank Transfer</span>' : ''}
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
    const t = templates[key] || {}, p = pricing[key] || {};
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
    const sl = ($('#saas-go-slug')?.value || '').trim().toLowerCase() || 'default';
    setSchoolSlug(sl);
    location.href = `/?school=${encodeURIComponent(sl)}`;
  };
  window._saasOpenDefaultLogin = function () { setSchoolSlug('default'); location.href = '/?school=default'; };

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

  window._saasOpenRegisterModal = async function (mode = 'trial') {
    const boot = window._saasState.bootstrap || (await fetchSaasBootstrap());
    const pricing = boot?.pricing || {}, sel = window._saasState.selectedPreset || 'PK_BOARDS';
    const isBuy = mode === 'direct_buy';
    openModalBox(`
      <h3 style="margin-top:0;">${isBuy ? '💎 Subscribe & Launch Your School + APK' : `🚀 Launch Your School (${boot?.trial_hours || 48}h Free Trial)`}</h3>
      <label>Country & Education System</label>
      <select id="sreg-sys" class="custom-select" onchange="window._saasRefreshModalCheckout()">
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
      ${isBuy ? `
        <div id="sreg-checkout-box" style="margin:10px 0;">Loading payment options...</div>
        <div class="row" style="margin-bottom:0;">
          <select id="sreg-pay-method" class="custom-select"><option>EasyPaisa</option><option>Bank Al-Habib</option><option>Binance Pay / USDT</option><option>Payoneer</option><option>Card (Polar.sh)</option></select>
          <input id="sreg-trx" class="custom-input" placeholder="Transaction ID / Hash (if manual)">
        </div>
      ` : ''}
      <button class="green w-100" onclick="window._saasSubmitRegister(this,'${mode}')">${isBuy ? '💎 Create School & Submit Payment' : '✨ Start Free Trial Now'}</button>
      <button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>
    `, '540px');
    if (isBuy) window._saasRefreshModalCheckout();
  };

  window._saasRefreshModalCheckout = async function () {
    const sys = $('#sreg-sys')?.value || 'PK_BOARDS';
    const boot = window._saasState.bootstrap;
    const p = boot?.pricing?.[sys];
    if (p && $('#sreg-cur')) $('#sreg-cur').value = p.currency;
    const box = $('#sreg-checkout-box');
    if (!box) return;
    const d = await call('GET', `/saas/checkout-methods?system_type=${encodeURIComponent(sys)}`, undefined, true).catch(() => null);
    if (d) box.innerHTML = buildPaymentDetailsHtml(d.isPk, d.pk, d.global, d.pricing, $('#sreg-slug')?.value || '');
  };

  window._saasSubmitRegister = async function (btn, mode = 'trial') {
    const payload = {
      mode,
      system_type: $('#sreg-sys').value, name: $('#sreg-name').value.trim(), slug: $('#sreg-slug').value.trim(),
      currency: $('#sreg-cur').value.trim(), phone: $('#sreg-phone').value.trim(), email: $('#sreg-email').value.trim(),
      theme_id: $('#sreg-theme').value, look_style: $('#sreg-look').value,
      admin_name: $('#sreg-aname').value.trim(), admin_user: $('#sreg-auser').value.trim(), admin_pass: $('#sreg-apass').value,
      pay_method: $('#sreg-pay-method')?.value || '', trx_id: $('#sreg-trx')?.value.trim() || ''
    };
    if (!payload.name || !payload.slug || !payload.admin_user || payload.admin_pass.length < 6) {
      return toast('Fill School Name, Code, Username & 6+ char Password', 'error');
    }
    btn.disabled = true; btn.textContent = '⏳ Creating Portal & Database...';
    try {
      const r = await call('POST', '/saas/register-school', payload);
      $('.modal-overlay')?.remove();
      token = r.token; sess = { role: 'Admin', name: r.name, id: r.id, school: r.school };
      setSchoolSlug(r.school); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess));
      await loadBgLogo(); await loadAllSubjects(); adminPanel(); showWelcomeAnimation('Admin', r.name);
      toast(mode === 'direct_buy' ? '🎉 School Created! Once payment is approved, APK builds automatically.' : '🎉 Welcome! Your Free Trial is live!');
    } catch (e) { btn.disabled = false; btn.textContent = mode === 'direct_buy' ? '💎 Create School & Submit Payment' : '✨ Start Free Trial Now'; }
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
    if (shouldShowSaasLanding() && document.querySelector('.login-card') && !document.getElementById('saas-landing-shell')) renderSaasLandingIfNeeded();
  }).observe(document.body, { childList: true, subtree: true });

  setTimeout(async () => {
    await fetchSaasBootstrap(); patchFinanceDelete(); enhanceAdminSidebar(); enhanceSuperAdmin(); renderDemoOrTrialBars(); localizeVisibleUi();
    if (shouldShowSaasLanding()) renderSaasLandingIfNeeded();
  }, 50);
})();