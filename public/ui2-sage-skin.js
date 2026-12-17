(function () {
  try {
    const LOOK_ID = 'sage-clinical';
    const LOOK_LABEL = '🌿 Modern Sage Pill';
    const mqDesktop = window.matchMedia('(min-width: 1024px)');

    if (!document.getElementById('ui2-sage-skin-css')) {
      const st = document.createElement('style');
      st.id = 'ui2-sage-skin-css';
      st.textContent = `
@media (min-width: 1024px) {
  html[data-pclook="${LOOK_ID}"] body {
    background: linear-gradient(180deg, #E3EBE5 0%, #EDF2EE 100%) !important;
    background-attachment: fixed !important;
    color: #18221D !important;
  }

  /* Curved folder-tab style topbar + floating white pills */
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar {
    background: var(--theme-dark, #3F5A4F) !important;
    background-image: none !important;
    border: none !important;
    border-radius: 22px !important;
    padding: 10px 16px !important;
    box-shadow: 0 8px 24px rgba(24, 34, 29, 0.10) !important;
    backdrop-filter: none !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar > div:first-child,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar > div:first-child {
    background: #F4F7F4 !important;
    color: #18221D !important;
    padding: 7px 16px !important;
    border-radius: 16px !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar > div:first-child b,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar > div:first-child b {
    color: #18221D !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar > div:first-child div,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar > div:first-child div {
    color: #55665D !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar button,
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar select,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar button,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar select {
    background: #FFFFFF !important;
    background-color: #FFFFFF !important;
    background-image: none !important;
    color: #1A2922 !important;
    border: 1px solid rgba(24, 34, 29, 0.10) !important;
    border-radius: 999px !important;
    padding: 7px 14px !important;
    font-weight: 600 !important;
    font-size: 12px !important;
    box-shadow: 0 2px 6px rgba(24, 34, 29, 0.06) !important;
    text-shadow: none !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar select,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar select {
    padding-right: 28px !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-pc-topbar button.green,
  html[data-pclook="${LOOK_ID}"] #sa-pc-topbar button.green {
    background: var(--theme-mid, #233D32) !important;
    color: #FFFFFF !important;
    border-color: transparent !important;
  }

  /* Main container & crisp white cards */
  html[data-pclook="${LOOK_ID}"] .card,
  html[data-pclook="${LOOK_ID}"] .sa-hero-head {
    background: #F6F9F7 !important;
    background-image: none !important;
    border: 1px solid #D6E0D9 !important;
    border-radius: 24px !important;
    box-shadow: 0 10px 30px rgba(24, 34, 29, 0.05) !important;
    color: #18221D !important;
  }
  html[data-pclook="${LOOK_ID}"] .sa-hero-head {
    background: var(--theme-dark, #3F5A4F) !important;
    color: #F4F7F4 !important;
    border: none !important;
  }
  html[data-pclook="${LOOK_ID}"] .sa-hero-head h2 { color: #FFFFFF !important; }

  /* Stat / KPI cards */
  html[data-pclook="${LOOK_ID}"] .kpi-card,
  html[data-pclook="${LOOK_ID}"] .stat-chip {
    background: #FFFFFF !important;
    background-image: none !important;
    border: 1px solid #DCE5DF !important;
    border-radius: 18px !important;
    box-shadow: 0 2px 10px rgba(24, 34, 29, 0.04) !important;
  }
  html[data-pclook="${LOOK_ID}"] .kpi-card small,
  html[data-pclook="${LOOK_ID}"] .stat-chip small {
    color: #63736A !important;
    font-weight: 600 !important;
  }
  html[data-pclook="${LOOK_ID}"] .kpi-card b,
  html[data-pclook="${LOOK_ID}"] .stat-chip b {
    color: #18221D !important;
    font-variant-numeric: tabular-nums;
  }

  /* Module hub cards (clean minimal white + soft sage icon tile) */
  html[data-pclook="${LOOK_ID}"] .pc-hub-card {
    background: #FFFFFF !important;
    background-image: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border: 1px solid #DCE5DF !important;
    border-radius: 18px !important;
    box-shadow: 0 3px 12px rgba(24, 34, 29, 0.04) !important;
    padding: 18px 14px !important;
  }
  html[data-pclook="${LOOK_ID}"] .pc-hub-card::after { display: none !important; }
  html[data-pclook="${LOOK_ID}"] .pc-hub-card:hover {
    border-color: #7BA892 !important;
    box-shadow: 0 10px 24px rgba(24, 34, 29, 0.08) !important;
  }
  html[data-pclook="${LOOK_ID}"] .pc-hub-icon {
    background: #E8F0EB !important;
    background-image: none !important;
    color: var(--theme-mid, #234134) !important;
    border: 1px solid #D0DDD4 !important;
    border-radius: 14px !important;
    box-shadow: none !important;
  }
  html[data-pclook="${LOOK_ID}"] .pc-hub-title {
    color: #1C2B24 !important;
    font-weight: 600 !important;
  }

  /* Chart widgets, banners & doc cards */
  html[data-pclook="${LOOK_ID}"] .chart-card,
  html[data-pclook="${LOOK_ID}"] .doc-card,
  html[data-pclook="${LOOK_ID}"] .pc-uni-search-results {
    background: #FFFFFF !important;
    border: 1px solid #DCE5DF !important;
    border-radius: 18px !important;
    box-shadow: 0 2px 12px rgba(24, 34, 29, 0.04) !important;
  }
  html[data-pclook="${LOOK_ID}"] #admin-online-users-box {
    background: #F4F9F6 !important;
    border: 1px solid #BBD2C5 !important;
    border-radius: 16px !important;
  }
  html[data-pclook="${LOOK_ID}"] .theme-filter-bar {
    background: #EFF4F0 !important;
    background-image: none !important;
    border: 1px solid #D5E0D8 !important;
    border-radius: 16px !important;
  }

  /* Pill tabs, inputs & progress bars */
  html[data-pclook="${LOOK_ID}"] .tabs {
    gap: 6px;
    border-bottom: none !important;
  }
  html[data-pclook="${LOOK_ID}"] .tabs .tab {
    background: #FFFFFF !important;
    border: 1px solid #D5E0D8 !important;
    border-radius: 999px !important;
    color: #2B3B33 !important;
    padding: 7px 16px !important;
    font-weight: 600 !important;
  }
  html[data-pclook="${LOOK_ID}"] .tabs .tab.active {
    background: var(--theme-mid, #233D32) !important;
    color: #FFFFFF !important;
    border-color: transparent !important;
  }
  html[data-pclook="${LOOK_ID}"] .custom-input,
  html[data-pclook="${LOOK_ID}"] .custom-select {
    background: #FFFFFF !important;
    border: 1px solid #D2DDD6 !important;
    border-radius: 14px !important;
    color: #18221D !important;
  }
  html[data-pclook="${LOOK_ID}"] input[placeholder*="Search"] {
    border-radius: 999px !important;
  }
  html[data-pclook="${LOOK_ID}"] .bar-track {
    background: #E5ECE7 !important;
  }
  html[data-pclook="${LOOK_ID}"] .bar-fill {
    background: var(--theme-light, #5B9F80) !important;
  }

  /* Clean minimal tables */
  html[data-pclook="${LOOK_ID}"] .table-wrap {
    border: 1px solid #DCE5DF !important;
    border-radius: 16px !important;
    background: #FFFFFF !important;
  }
  html[data-pclook="${LOOK_ID}"] table th {
    background: #F1F6F3 !important;
    color: #233D32 !important;
    border-color: #E2EAE5 !important;
  }
  html[data-pclook="${LOOK_ID}"] table td {
    border-color: #E8EFEA !important;
    color: #1D2B24 !important;
  }

  /* Dropdown menus */
  html[data-pclook="${LOOK_ID}"] .pc-theme-menu {
    background: #FFFFFF !important;
    border: 1px solid #D2DDD6 !important;
    border-radius: 16px !important;
    box-shadow: 0 14px 32px rgba(24, 34, 29, 0.14) !important;
  }
}
`;
      document.head.appendChild(st);
    }

    function getLookKey() {
      const slug = (typeof getSchoolSlug === 'function' ? getSchoolSlug() : '') || 'default';
      return 'sh_pc_look_' + slug;
    }

    function syncLookDropdownAndDefault() {
      if (!mqDesktop.matches) return;
      const key = getLookKey();
      const saved = localStorage.getItem(key);
      if (!saved) {
        if (typeof window.applyPcHubLook === 'function') window.applyPcHubLook(LOOK_ID);
        else {
          document.documentElement.setAttribute('data-pclook', LOOK_ID);
          localStorage.setItem(key, LOOK_ID);
        }
      }
      const curLook = localStorage.getItem(key) || document.documentElement.getAttribute('data-pclook') || LOOK_ID;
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