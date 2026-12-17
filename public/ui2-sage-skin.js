(function () {
  try {
    const LOOK_ID = 'sage-clinical';
    const LOOK_LABEL = '🌿 Modern Sage Pill';
    const ALL_LOOKS = [
      { id: 'sage-clinical', name: '🌿 Modern Sage Pill' },
      { id: 'real-glass', name: '💎 Real Crystal Glass' },
      { id: 'liquid-chrome', name: '🪞 Liquid Chrome Gloss' },
      { id: 'royal-velvet', name: '👑 Royal Smoked Glass' },
      { id: 'aurora-pearl', name: '✨ Aurora Pearl Gloss' }
    ];
    const mqDesktop = window.matchMedia('(min-width: 1024px)');

    if (!document.getElementById('ui2-sage-skin-css')) {
      const st = document.createElement('style');
      st.id = 'ui2-sage-skin-css';
      st.textContent = `
@media (min-width: 1024px) {
  html[data-pclook="${LOOK_ID}"] body {
    background: #E3EAE4 !important;
    background-image: none !important;
    color: #18221D !important;
    font-family: 'Inter', system-ui, -apple-system, sans-serif !important;
    -webkit-font-smoothing: antialiased;
  }

  /* 1. Curved Folder-Tab Header Bar (#admin-pc-topbar, #sa-pc-topbar) */
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar {
    background: var(--theme-dark, #465E54) !important;
    background-image: none !important;
    border: none !important;
    border-radius: 22px !important;
    padding: 8px 16px 0 12px !important;
    align-items: flex-end !important;
    box-shadow: 0 6px 20px rgba(24, 34, 29, 0.08) !important;
    backdrop-filter: none !important;
    margin-bottom: 16px !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar > div:first-child,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar > div:first-child {
    background: #E3EAE4 !important;
    color: #18221D !important;
    padding: 10px 20px 12px !important;
    border-radius: 18px 18px 0 0 !important;
    box-shadow: none !important;
    position: relative;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar > div:first-child b,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar > div:first-child b {
    color: #18221D !important;
    font-size: 16px !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar > div:first-child div,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar > div:first-child div {
    color: #55665D !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar > div:last-child,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar > div:last-child {
    padding-bottom: 10px !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar button,
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar select,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar button,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar select,
  html[data-pclook="${LOOK_ID}"] #ui2-sidebar-look {
    background: #FFFFFF !important;
    background-color: #FFFFFF !important;
    background-image: none !important;
    color: #1A2922 !important;
    border: 1px solid rgba(24, 34, 29, 0.12) !important;
    border-radius: 999px !important;
    padding: 7px 14px !important;
    font-weight: 600 !important;
    font-size: 12px !important;
    box-shadow: 0 2px 6px rgba(24, 34, 29, 0.06) !important;
    text-shadow: none !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar select,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar select,
  html[data-pclook="${LOOK_ID}"] #ui2-sidebar-look {
    padding-right: 28px !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar button.green,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar button.green {
    background: var(--theme-mid, #243E33) !important;
    color: #FFFFFF !important;
    border-color: transparent !important;
  }
  .ui2-sidebar-look-wrap {
    margin-top: 8px;
    display: flex;
    justify-content: center;
  }

  /* 2. Teacher & Parent Sidebar Rail (matches sage topbar) */
  html[data-pclook="${LOOK_ID}"] .sidebar {
    background: var(--theme-dark, #465E54) !important;
    background-image: none !important;
    border-right: 1px solid #C8D4CC !important;
    box-shadow: none !important;
  }
  html[data-pclook="${LOOK_ID}"] .sidebar-item {
    border-radius: 999px !important;
    margin: 3px 10px !important;
    padding: 9px 14px !important;
    font-size: 13px !important;
    font-weight: 600 !important;
    color: #E8EFEA !important;
  }
  html[data-pclook="${LOOK_ID}"] .sidebar-item.active {
    background: #FFFFFF !important;
    color: #18221D !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.10) !important;
  }

  /* 3. Global Cards & Sections (every feature) */
  html[data-pclook="${LOOK_ID}"] .card,
  html[data-pclook="${LOOK_ID}"] .sh-modal-card {
    background: #F5F8F6 !important;
    background-image: none !important;
    border: 1px solid #CFDAD2 !important;
    border-radius: 22px !important;
    box-shadow: 0 6px 22px rgba(24, 34, 29, 0.05) !important;
    color: #18221D !important;
  }
  html[data-pclook="${LOOK_ID}"] .card h2,
  html[data-pclook="${LOOK_ID}"] .card h3,
  html[data-pclook="${LOOK_ID}"] .card h4 {
    color: #18221D !important;
    letter-spacing: -0.01em;
  }
  html[data-pclook="${LOOK_ID}"] .sa-hero-head {
    background: var(--theme-dark, #465E54) !important;
    background-image: none !important;
    border: none !important;
    border-radius: 20px !important;
    color: #FFFFFF !important;
    box-shadow: 0 6px 20px rgba(24, 34, 29, 0.08) !important;
  }
  html[data-pclook="${LOOK_ID}"] .sa-hero-head h2 { color: #FFFFFF !important; }

  /* 4. KPI Stat Strip & Chips */
  html[data-pclook="${LOOK_ID}"] .kpi-card,
  html[data-pclook="${LOOK_ID}"] .stat-chip {
    background: #FFFFFF !important;
    background-image: none !important;
    border: 1px solid #D5E0D8 !important;
    border-radius: 18px !important;
    box-shadow: 0 2px 8px rgba(24, 34, 29, 0.04) !important;
  }
  html[data-pclook="${LOOK_ID}"] .kpi-card small,
  html[data-pclook="${LOOK_ID}"] .stat-chip small {
    color: #64746B !important;
    font-weight: 600 !important;
  }
  html[data-pclook="${LOOK_ID}"] .kpi-card b,
  html[data-pclook="${LOOK_ID}"] .stat-chip b {
    color: #18221D !important;
    font-variant-numeric: tabular-nums;
  }

  /* 5. Hub Cards */
  html[data-pclook="${LOOK_ID}"] .pc-hub-card {
    background: #FFFFFF !important;
    background-image: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border: 1px solid #D5E0D8 !important;
    border-radius: 18px !important;
    box-shadow: 0 2px 10px rgba(24, 34, 29, 0.04) !important;
    padding: 18px 14px !important;
  }
  html[data-pclook="${LOOK_ID}"] .pc-hub-card::after { display: none !important; }
  html[data-pclook="${LOOK_ID}"] .pc-hub-card:hover {
    border-color: #6FA38B !important;
    box-shadow: 0 8px 22px rgba(24, 34, 29, 0.08) !important;
  }
  html[data-pclook="${LOOK_ID}"] .pc-hub-icon {
    background: #E8F0EB !important;
    background-image: none !important;
    color: var(--theme-mid, #233D32) !important;
    border: 1px solid #CEDCD3 !important;
    border-radius: 14px !important;
    box-shadow: none !important;
  }
  html[data-pclook="${LOOK_ID}"] .pc-hub-title {
    color: #18221D !important;
    font-weight: 600 !important;
  }

  /* 6. Global Pill Buttons Across Every Feature */
  html[data-pclook="${LOOK_ID}"] button:not(.pw-eye-btn):not(.ep-robot-btn):not(.sh-mob-notif-close):not(.sf-wa-icon-btn):not(.sf-wa-send-btn):not(.sf-msg-del):not(.sf-att-item):not(.theme-option),
  html[data-pclook="${LOOK_ID}"] .btn-export,
  html[data-pclook="${LOOK_ID}"] .share-btn {
    border-radius: 999px !important;
    background: var(--theme-mid, #243E33) !important;
    background-image: none !important;
    color: #FFFFFF !important;
    border: 1px solid transparent !important;
    box-shadow: 0 2px 6px rgba(24, 34, 29, 0.08) !important;
    text-shadow: none !important;
    font-weight: 600 !important;
  }
  html[data-pclook="${LOOK_ID}"] button.gray,
  html[data-pclook="${LOOK_ID}"] button.btn-xs:not(.green):not(.red):not(.blue) {
    background: #FFFFFF !important;
    color: #1D2B24 !important;
    border: 1px solid #CFDAD2 !important;
    box-shadow: 0 1px 4px rgba(24, 34, 29, 0.05) !important;
  }
  html[data-pclook="${LOOK_ID}"] button.green,
  html[data-pclook="${LOOK_ID}"] .share-btn.wa {
    background: var(--theme-mid, #243E33) !important;
    color: #FFFFFF !important;
  }
  html[data-pclook="${LOOK_ID}"] button.red {
    background: #FDF2F2 !important;
    color: #B91C1C !important;
    border: 1px solid #FECACA !important;
    box-shadow: none !important;
  }
  html[data-pclook="${LOOK_ID}"] button.blue {
    background: #EFF6FF !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE !important;
    box-shadow: none !important;
  }

  /* 7. Pills, Badges, Tabs & Attendance Controls */
  html[data-pclook="${LOOK_ID}"] .tabs { gap: 6px !important; border-bottom: none !important; }
  html[data-pclook="${LOOK_ID}"] .tabs .tab {
    background: #FFFFFF !important;
    border: 1px solid #CFDAD2 !important;
    border-radius: 999px !important;
    color: #24382F !important;
    padding: 7px 16px !important;
    font-weight: 600 !important;
  }
  html[data-pclook="${LOOK_ID}"] .tabs .tab.active {
    background: var(--theme-mid, #243E33) !important;
    color: #FFFFFF !important;
    border-color: transparent !important;
  }
  html[data-pclook="${LOOK_ID}"] .badge { border-radius: 999px !important; font-weight: 700 !important; }
  html[data-pclook="${LOOK_ID}"] .badge.ok { background: #D7F3E3 !important; color: #166534 !important; border: 1px solid #A7E3C1 !important; }
  html[data-pclook="${LOOK_ID}"] .badge.lock { background: #FEE2E2 !important; color: #991B1B !important; border: 1px solid #FECACA !important; }
  html[data-pclook="${LOOK_ID}"] .badge.leave { background: #FEF3C7 !important; color: #92400E !important; border: 1px solid #FDE68A !important; }
  html[data-pclook="${LOOK_ID}"] .badge.info { background: #E6EFE9 !important; color: #243E33 !important; border: 1px solid #CFDAD2 !important; }
  html[data-pclook="${LOOK_ID}"] .att-btn { border-radius: 999px !important; }

  /* 8. Filter Bars, Inputs, Selects & Search */
  html[data-pclook="${LOOK_ID}"] .theme-filter-bar,
  html[data-pclook="${LOOK_ID}"] .top-notice-banner,
  html[data-pclook="${LOOK_ID}"] .msg.info {
    background: #EBF1EC !important;
    background-image: none !important;
    border: 1px solid #CFDAD2 !important;
    border-radius: 16px !important;
    color: #1D2B24 !important;
  }
  html[data-pclook="${LOOK_ID}"] .custom-input,
  html[data-pclook="${LOOK_ID}"] .custom-select {
    background: #FFFFFF !important;
    border: 1px solid #CFDAD2 !important;
    border-radius: 14px !important;
    color: #18221D !important;
  }
  html[data-pclook="${LOOK_ID}"] input[placeholder*="Search"] {
    border-radius: 999px !important;
  }

  /* 9. Charts, Activity Cards, Doc Cards, Chat & Tables */
  html[data-pclook="${LOOK_ID}"] .chart-card,
  html[data-pclook="${LOOK_ID}"] .doc-card,
  html[data-pclook="${LOOK_ID}"] .sf-cls-section,
  html[data-pclook="${LOOK_ID}"] .sf-act-card,
  html[data-pclook="${LOOK_ID}"] .pc-uni-search-results,
  html[data-pclook="${LOOK_ID}"] .chat-window,
  html[data-pclook="${LOOK_ID}"] .chat-sidebar {
    background: #FFFFFF !important;
    border: 1px solid #D5E0D8 !important;
    border-radius: 20px !important;
    box-shadow: 0 2px 10px rgba(24, 34, 29, 0.04) !important;
  }
  html[data-pclook="${LOOK_ID}"] .sf-act-card,
  html[data-pclook="${LOOK_ID}"] .chat-sidebar {
    background: #F6F9F7 !important;
  }
  html[data-pclook="${LOOK_ID}"] .sf-act-row,
  html[data-pclook="${LOOK_ID}"] .chat-contact {
    background: #FFFFFF !important;
    border: 1px solid #DCE5DF !important;
    border-radius: 14px !important;
  }
  html[data-pclook="${LOOK_ID}"] .chat-win-head {
    background: var(--theme-dark, #465E54) !important;
    border-bottom: 1px solid #CFDAD2 !important;
  }
  html[data-pclook="${LOOK_ID}"] .chat-messages {
    background: #EFF4F0 !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-online-users-box {
    background: #F3F8F5 !important;
    border: 1px solid #BDD2C5 !important;
    border-radius: 16px !important;
  }
  html[data-pclook="${LOOK_ID}"] .bar-track { background: #E4ECE6 !important; }
  html[data-pclook="${LOOK_ID}"] .bar-fill { background: #5B9F80 !important; }

  html[data-pclook="${LOOK_ID}"] .table-wrap {
    border: 1px solid #D5E0D8 !important;
    border-radius: 16px !important;
    background: #FFFFFF !important;
    overflow: hidden;
  }
  html[data-pclook="${LOOK_ID}"] table th {
    background: #F1F6F3 !important;
    color: #243E33 !important;
    border-color: #E1EAE4 !important;
    font-weight: 700 !important;
  }
  html[data-pclook="${LOOK_ID}"] table td {
    border-color: #E8EFEA !important;
    color: #18221D !important;
  }
  html[data-pclook="${LOOK_ID}"] .pc-theme-menu {
    background: #FFFFFF !important;
    border: 1px solid #CFDAD2 !important;
    border-radius: 18px !important;
    box-shadow: 0 14px 32px rgba(24, 34, 29, 0.14) !important;
  }

  /* 10. Parent Portal Child Cards, Fee Pills & Notices */
  html[data-pclook="${LOOK_ID}"] #p-body .card div[onclick*="openStudentProfile"] {
    background: #FFFFFF !important;
    background-image: none !important;
    border: 1px solid #D5E0D8 !important;
    border-radius: 20px !important;
    box-shadow: 0 2px 10px rgba(24, 34, 29, 0.04) !important;
  }
  html[data-pclook="${LOOK_ID}"] #p-body .card div[onclick*="openStudentProfile"] > div:last-child {
    background: var(--theme-mid, #243E33) !important;
    background-image: none !important;
  }
  html[data-pclook="${LOOK_ID}"] .top-notice-msg {
    background: #FFFFFF !important;
    border: 1px solid #D5E0D8 !important;
    border-radius: 14px !important;
  }
  html[data-pclook="${LOOK_ID}"] .month-fee-pill {
    border-radius: 14px !important;
  }
}
}
`;
      document.head.appendChild(st);
    }

    function getLookKey() {
      const slug = (typeof getSchoolSlug === 'function' ? getSchoolSlug() : '') || 'default';
      return 'sh_pc_look_' + slug;
    }

    function setLookValue(val) {
      const v = val || LOOK_ID;
      if (typeof window.applyPcHubLook === 'function') window.applyPcHubLook(v);
      else {
        document.documentElement.setAttribute('data-pclook', v);
        localStorage.setItem(getLookKey(), v);
      }
      document.querySelectorAll('#admin-pc-topbar select, #sa-pc-topbar select, #ui2-sidebar-look').forEach(s => { s.value = v; });
    }

    function syncLookDropdownAndDefault() {
      if (!mqDesktop.matches) return;
      const key = getLookKey();
      const oneTimeKey = 'ui2_sage_defaulted_v1';
      if (!localStorage.getItem(oneTimeKey)) {
        localStorage.setItem(oneTimeKey, '1');
        setLookValue(LOOK_ID);
      }
      const saved = localStorage.getItem(key);
      if (!saved) setLookValue(LOOK_ID);
      const curLook = localStorage.getItem(key) || document.documentElement.getAttribute('data-pclook') || LOOK_ID;
      if (document.documentElement.getAttribute('data-pclook') !== curLook) {
        document.documentElement.setAttribute('data-pclook', curLook);
      }

      // 1) Admin & SuperAdmin topbar selects
      document.querySelectorAll('#admin-pc-topbar select, #sa-pc-topbar select').forEach(sel => {
        if (!Array.from(sel.options).some(o => o.value === LOOK_ID)) {
          const opt = document.createElement('option');
          opt.value = LOOK_ID;
          opt.textContent = LOOK_LABEL;
          sel.insertBefore(opt, sel.firstChild);
        }
        if (sel.value !== curLook && Array.from(sel.options).some(o => o.value === curLook)) {
          sel.value = curLook;
        }
      });

      // 2) Teacher & Parent sidebar look selector
      const sbHdr = document.querySelector('.sidebar .sidebar-header');
      if (sbHdr && !document.getElementById('ui2-sidebar-look')) {
        const wrap = document.createElement('div');
        wrap.className = 'ui2-sidebar-look-wrap';
        const sel = document.createElement('select');
        sel.id = 'ui2-sidebar-look';
        sel.className = 'custom-select m0';
        sel.style.width = 'auto';
        sel.innerHTML = ALL_LOOKS.map(l => `<option value="${l.id}">${l.name}</option>`).join('');
        sel.value = curLook;
        sel.onchange = e => setLookValue(e.target.value);
        wrap.appendChild(sel);
        sbHdr.appendChild(wrap);
      }
    }

    const appEl = document.getElementById('app');
    let rafId = 0;
    if (appEl) {
      new MutationObserver(() => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => { rafId = 0; syncLookDropdownAndDefault(); });
      }).observe(appEl, { childList: true, subtree: true });
    }
    syncLookDropdownAndDefault();
  } catch (e) {}
})();