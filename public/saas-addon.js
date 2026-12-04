// SCHOOLFIELD GLOBAL SAAS + PC CARDS + 5 WHOLE DESIGNS + ROBOT CHAT
(function () {
  const _hasSchoolParam = !!(new URLSearchParams(location.search).get('school') || '').trim();
  if (!sessionStorage.getItem('token') && !_hasSchoolParam) document.documentElement.classList.add('saas-preboot-landing');

  const RESULT_DESIGNS = [
    { id: 'classic-royal', name: '👑 1. Royal Academic (Classic)', desc: 'Centered Logo, Clean Marks Table & Grade Policy' },
    { id: 'modern-dashboard', name: '📊 2. Modern Scoreboard Card', desc: 'Top Split Banner + 4 KPI Score Cards + Striped Table' },
    { id: 'board-transcript', name: '📜 3. Official Board Transcript', desc: '2-Column Formal Metadata Grid + Official Mark Sheet' },
    { id: 'certificate-ribbon', name: '🏆 4. Gold Certificate Award', desc: 'Gold Certificate Frame + Ribbon Banner + Grade Shield' },
    { id: 'minimal-grid', name: '📄 5. Executive Swiss Minimal', desc: 'High-Contrast Monochrome Ink-Saver Report' }
  ];
  const VOUCHER_DESIGNS = [
    { id: 'classic-official', name: '🧾 1. Classic Official Voucher', desc: 'Signature Emerald Header & Dashed Rows' },
    { id: 'modern-invoice', name: '💎 2. Modern Split Invoice', desc: 'Split Header + Highlighted Total Amount Box' },
    { id: 'strip-express', name: '⚡ 3. Express Compact Slip', desc: 'Compact Dashed Express Receipt' },
    { id: 'gold-challan', name: '🏆 4. Gold Framed Challan', desc: 'Double Gold Frame + Shaded Summary Band' },
    { id: 'corporate-clean', name: '📄 5. Corporate Monochrome', desc: 'Crisp Black/Slate Ink-Saver Layout' }
  ];
  const LOGIN_KEY_TYPES = [
    { id: 'cnic', label: '🇵🇰 Parent CNIC (13 Digits)' },
    { id: 'national_id', label: '🇦🇪 Emirates ID / Iqama / National ID' },
    { id: 'email', label: '📧 Parent Email Address' },
    { id: 'phone', label: '📱 Parent Mobile / Phone Number' },
    { id: 'family_id', label: '👨‍👩‍👧 Family ID / Guardian Code' }
  ];

  const TEMPLATE_PRINT_CSS = `
    .sh-dark-meta, .sh-dark-meta *, #print-result-area h2, #print-result-area h3, #print-result-area div, #print-result-area td, #print-result-area th { color: #0F172A !important; }
    .sh-dark-meta { font-weight: 700 !important; opacity: 1 !important; font-size: 14.5px !important; }
    .sh-stamp-wrap { display: flex; justify-content: flex-end; margin-top: 14px; padding-right: 10px; }
    .sh-stamp-img { max-width: 120px; max-height: 76px; object-fit: contain; opacity: 0.94; }
    .receipt-box { margin: 0 auto !important; }
    .sh-rtpl-banner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding: 14px 18px; border-radius: 14px; margin-bottom: 14px; }
    .sh-kpi-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }
    .sh-kpi-box { padding: 10px; border-radius: 10px; text-align: center; border: 1px solid #CBD5E1; background: #F8FAFC; }
    .sh-kpi-box small { display: block; font-size: 10.5px; text-transform: uppercase; color: #475569 !important; font-weight: 700; }
    .sh-kpi-box b { font-size: 16px; color: #0F172A !important; }
    .rtpl-modern-dashboard { border: 2px solid #19472F; border-radius: 18px; padding: 18px; background: #fff; }
    .rtpl-modern-dashboard .sh-rtpl-banner { background: #19472F; color: #fff !important; }
    .rtpl-modern-dashboard .sh-rtpl-banner * { color: #fff !important; }
    .rtpl-modern-dashboard th { background: #19472F !important; color: #fff !important; }
    .rtpl-modern-dashboard tr:nth-child(even) td { background: #F0F7F2 !important; }
    .rtpl-board-transcript { border: 3px solid #1E293B; padding: 20px; background: #fff; border-radius: 2px; }
    .rtpl-board-transcript .sh-rtpl-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; border: 1.5px solid #1E293B; padding: 10px 14px; margin-bottom: 14px; font-size: 13px; background: #F8FAFC; }
    .rtpl-board-transcript th { background: #1E293B !important; color: #fff !important; text-transform: uppercase; font-size: 11px; }
    .rtpl-certificate-ribbon { border: 4px double #C8A24A; box-shadow: 0 0 0 5px #FFFDF8, 0 0 0 7px #C8A24A; border-radius: 14px; padding: 22px; background: #FFFDF9; }
    .rtpl-certificate-ribbon .sh-ribbon-title { background: linear-gradient(90deg, #19472F, #C8A24A, #19472F); color: #fff !important; padding: 8px 18px; border-radius: 50px; display: inline-block; font-weight: 800; letter-spacing: 1px; margin: 8px 0; }
    .rtpl-certificate-ribbon .sh-grade-shield { display: inline-flex; align-items: center; justify-content: center; width: 62px; height: 62px; border-radius: 50%; border: 3px solid #C8A24A; background: #19472F; color: #F5DF98 !important; font-size: 20px; font-weight: 900; }
    .rtpl-certificate-ribbon th { background: #19472F !important; color: #F5DF98 !important; }
    .rtpl-minimal-grid { border: 1.5px solid #0F172A; padding: 18px; background: #fff; border-radius: 4px; }
    .rtpl-minimal-grid th { background: #F1F5F9 !important; color: #0F172A !important; border-bottom: 2px solid #0F172A !important; }
    .vtpl-modern-invoice .receipt-box { border: 2px solid #19472F !important; border-radius: 18px !important; }
    .vtpl-modern-invoice .receipt-header { background: #fff !important; color: #19472F !important; border-top: 8px solid #19472F; border-bottom: 2px solid #C8A24A !important; text-align: left !important; display: flex; justify-content: space-between; align-items: center; padding: 16px 20px !important; }
    .vtpl-modern-invoice .receipt-header h2, .vtpl-modern-invoice .receipt-header p { color: #19472F !important; }
    .vtpl-modern-invoice .sh-v-total { background: #EEF6F0; border: 1.5px solid #19472F; border-radius: 12px; padding: 10px 14px; display: flex; justify-content: space-between; font-weight: 800; font-size: 16px; color: #19472F; margin-top: 10px; }
    .vtpl-strip-express .receipt-box { border: 2px dashed #334155 !important; border-radius: 6px !important; box-shadow: none !important; }
    .vtpl-strip-express .receipt-header { padding: 12px !important; background: #0F172A !important; }
    .vtpl-gold-challan .receipt-box { border: 3px double #C8A24A !important; box-shadow: 0 0 0 4px #FFFDF8, 0 0 0 6px #C8A24A !important; }
    .vtpl-gold-challan .receipt-row:nth-child(odd) { background: #FAF6EC; padding: 8px; border-radius: 6px; }
    .vtpl-corporate-clean .receipt-box { border: 1.5px solid #0F172A !important; border-radius: 4px !important; box-shadow: none !important; }
    .vtpl-corporate-clean .receipt-header { background: #fff !important; color: #0F172A !important; border-bottom: 2px solid #0F172A !important; }
    .vtpl-corporate-clean .receipt-header h2, .vtpl-corporate-clean .receipt-header p { color: #0F172A !important; }
  `;

  if (!document.getElementById('saas-clean-style')) {
    const st = document.createElement('style'); st.id = 'saas-clean-style';
    st.textContent = `
      html.saas-preboot-landing .login-wrapper, html.saas-preboot-landing .login-theme-wrap, #sh-owner-support { display: none !important; }
      .custom-toast { z-index: 9999999 !important; }
      input[type="checkbox"], input[type="radio"] { width: 18px !important; min-width: 18px !important; height: 18px !important; padding: 0 !important; margin: 0 !important; flex: 0 0 auto !important; border-radius: 5px !important; -webkit-appearance: checkbox !important; appearance: auto !important; box-shadow: none !important; background: transparent !important; }
      ${TEMPLATE_PRINT_CSS}
      @media (min-width: 993px) {
        body.admin-pc-hub .sidebar { display: none !important; }
        body.admin-pc-hub .app-container { display: block !important; max-width: 1440px; padding: 16px 24px 60px; }
        body.admin-pc-hub .main-content { width: 100%; }
      }
      @media (max-width: 992px) { #admin-pc-topbar { display: none !important; } }
      #admin-pc-topbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; background: linear-gradient(135deg, var(--theme-light), var(--theme-dark)); color: #FBF7EE; border: 1.5px solid #C8A24A; border-radius: 18px; padding: 12px 20px; margin-bottom: 18px; box-shadow: 0 12px 28px var(--theme-shadow); }
      .pc-hub-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 14px; margin-bottom: 22px; }
      .pc-hub-card { background: linear-gradient(160deg, #fff 0%, var(--theme-tint) 140%); border: 1.5px solid var(--border-cream); border-radius: 18px; padding: 18px 14px; text-align: center; cursor: pointer; position: relative; box-shadow: 0 8px 20px rgba(0,0,0,0.05); transition: all .2s ease; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .pc-hub-card:hover { transform: translateY(-3px); border-color: var(--gold-primary); box-shadow: 0 14px 28px var(--theme-shadow); }
      .pc-hub-icon { width: 48px; height: 48px; border-radius: 14px; background: linear-gradient(145deg, var(--theme-light), var(--theme-dark)); color: #FBF7EE; display: flex; align-items: center; justify-content: center; font-size: 22px; border: 1.5px solid #C8A24A; }
      .pc-hub-title { font-weight: 700; font-size: 13.5px; color: var(--theme-text); }
      .pc-hub-badge { position: absolute; top: 10px; right: 10px; background: #dc2626; color: #fff; font-size: 11px; font-weight: 800; padding: 2px 7px; border-radius: 20px; }
      @keyframes saasFadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes saasFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
      @keyframes robotBob { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-6px) rotate(3deg); } }
      .saas-page { width: 100%; min-height: 100vh; position: relative; z-index: 2; background: radial-gradient(circle at 8% 8%, #DFF0E4 0%, transparent 38%), radial-gradient(circle at 92% 14%, #F3E8CE 0%, transparent 40%), #F7F1E3; animation: saasFadeUp .35s ease; }
      .saas-nav-wrap { position: sticky; top: 0; z-index: 999; background: rgba(255,253,248,0.93); backdrop-filter: blur(12px); border-bottom: 1px solid #EAE0C8; padding: 12px 28px; }
      .saas-nav-inner { max-width: 1420px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
      .saas-nav-links { display: flex; gap: 18px; align-items: center; font-size: 13.5px; font-weight: 600; color: #19472F; }
      .saas-nav-links a { color: #19472F; text-decoration: none; cursor: pointer; }
      @media (max-width: 900px) { .saas-nav-links { display: none; } .saas-nav-wrap { padding: 10px 14px; } }
      .saas-wrap { max-width: 1420px; margin: 0 auto; padding: 28px 26px 54px; }
      @media (max-width: 700px) { .saas-wrap { padding: 16px 12px 40px; } }
      .saas-logo-box { width: 46px; height: 46px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #fff; border: 2px solid #C8A24A; overflow: hidden; padding: 3px; animation: saasFloat 3.5s ease-in-out infinite; }
      .saas-logo-box img { width: 100%; height: 100%; object-fit: contain; border-radius: 50%; }
      .saas-hero { display: grid; grid-template-columns: 1.3fr 0.85fr; gap: 26px; align-items: stretch; margin-bottom: 32px; }
      @media (max-width: 980px) { .saas-hero { grid-template-columns: 1fr; } }
      .saas-panel { background: #FFFDF9; border: 1px solid #EAE0C8; border-radius: 24px; padding: 30px; box-shadow: 0 20px 46px rgba(19,52,35,0.08); }
      @media (max-width: 600px) { .saas-panel { padding: 18px; } }
      .saas-tag { display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 50px; background: #E1EFE4; border: 1px solid #C8A24A; color: #19472F; font-size: 12px; font-weight: 700; margin-bottom: 12px; }
      .saas-h1 { font-size: 35px; line-height: 1.18; font-weight: 800; color: #153324; margin-bottom: 12px; }
      @media (max-width: 700px) { .saas-h1 { font-size: 24px; } }
      .saas-trust-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 14px 0; }
      @media (max-width: 700px) { .saas-trust-strip { grid-template-columns: repeat(2, 1fr); } }
      .saas-trust-item { background: #FAF6EC; border: 1px solid #E2D9C2; border-radius: 14px; padding: 10px 12px; text-align: center; }
      .saas-trust-item b { display: block; font-size: 14.5px; color: #19472F; }
      .saas-trust-item small { font-size: 11px; color: #68766B; font-weight: 600; }
      .saas-demo-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 12px 0 18px; }
      @media (max-width: 540px) { .saas-demo-row { grid-template-columns: 1fr; } }
      .saas-demo-btn { padding: 13px 10px !important; border-radius: 15px !important; flex-direction: column; gap: 4px !important; font-size: 13px !important; }
      .saas-chip-list { display: flex; flex-wrap: wrap; gap: 7px; margin: 10px 0 12px; }
      .saas-chip { padding: 7px 13px; border-radius: 50px; border: 1.5px solid #DCD2BC; background: #fff; font-size: 12px; font-weight: 700; cursor: pointer; color: #153324; transition: all .2s; }
      .saas-chip.active { background: #19472F; color: #FBF7EE; border-color: #C8A24A; }
      .saas-spec-box { background: #FAF6EC; border: 1px solid #E2D9C2; border-radius: 16px; padding: 14px; font-size: 12.5px; color: #153324; }
      .saas-plan-box { background: linear-gradient(155deg, #19472F 0%, #0A2014 100%); color: #FBF7EE; border: 2px solid #C8A24A; border-radius: 24px; padding: 26px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 24px 52px rgba(19,52,35,0.24); }
      .saas-cycle-toggle { display: inline-flex; background: rgba(255,255,255,0.12); border: 1px solid rgba(229,200,120,0.45); border-radius: 50px; padding: 4px; gap: 4px; }
      .saas-cycle-btn { padding: 6px 14px !important; border-radius: 50px !important; font-size: 12px !important; background: transparent !important; border: none !important; box-shadow: none !important; color: #E2ECE6 !important; text-shadow: none !important; }
      .saas-cycle-btn.active { background: #C8A24A !important; color: #133423 !important; font-weight: 800 !important; }
      .saas-feature-ul { list-style: none; padding: 0; margin: 12px 0 16px; font-size: 13px; color: #E2ECE6; }
      .saas-feature-ul li { margin-bottom: 7px; display: flex; align-items: center; gap: 8px; }
      .saas-wa-notice { background: rgba(37,211,102,0.15); border: 1px solid #25D366; border-radius: 14px; padding: 10px 12px; font-size: 12px; color: #ECFDF5; margin-bottom: 12px; line-height: 1.5; }
      .saas-wa-notice a { color: #86EFAC; font-weight: 800; }
      .saas-bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-bottom: 30px; }
      @media (max-width: 900px) { .saas-bento { grid-template-columns: repeat(2, 1fr); } }
      @media (max-width: 600px) { .saas-bento { grid-template-columns: 1fr; } }
      .saas-bento-card { background: #FFFDF9; border: 1px solid #EAE0C8; border-radius: 20px; padding: 20px; box-shadow: 0 10px 28px rgba(19,52,35,0.05); }
      .saas-bento-icon { width: 42px; height: 42px; border-radius: 12px; background: #E1EFE4; color: #19472F; display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 10px; }
      .saas-footer { border-top: 1px solid #E2D9C2; padding-top: 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 13px; color: #68766B; }
      .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 14px; margin-bottom: 18px; }
      .kpi-card { background: linear-gradient(155deg, #fff 0%, var(--theme-tint) 140%); border: 1.5px solid var(--border-cream); border-radius: 16px; padding: 14px 16px; }
      .kpi-card small { font-size: 11px; font-weight: 700; color: var(--theme-muted); text-transform: uppercase; }
      .kpi-card b { display: block; font-size: 22px; color: var(--theme-mid); margin: 3px 0; }
      .chart-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-bottom: 18px; }
      .chart-card { background: #fff; border: 1.5px solid var(--border-cream); border-radius: 18px; padding: 16px; }
      .bar-row { margin-bottom: 9px; }
      .bar-row-head { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; margin-bottom: 3px; }
      .bar-track { width: 100%; height: 10px; background: #EFECE3; border-radius: 20px; overflow: hidden; }
      .bar-fill { height: 100%; border-radius: 20px; background: linear-gradient(90deg, var(--theme-light), var(--theme-mid)); }
      .chat-shell { display: grid; grid-template-columns: 280px 1fr; gap: 14px; height: 520px; }
      @media (max-width: 820px) { .chat-shell { grid-template-columns: 1fr; height: auto; } }
      .chat-sidebar { border: 1.5px solid var(--border-cream); border-radius: 16px; padding: 12px; background: #FAF8F2; overflow-y: auto; max-height: 520px; }
      .chat-contact { padding: 10px 12px; border-radius: 12px; cursor: pointer; margin-bottom: 6px; border: 1px solid transparent; background: #fff; display: flex; align-items: center; gap: 10px; }
      .chat-contact.active { background: var(--theme-tint); border-color: var(--theme-mid); }
      .chat-avatar { width: 34px; height: 34px; border-radius: 50%; background: var(--theme-mid); color: #FBF7EE; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 13px; flex-shrink: 0; }
      .chat-window { display: flex; flex-direction: column; border: 1.5px solid var(--border-cream); border-radius: 16px; background: #fff; overflow: hidden; height: 520px; }
      .chat-win-head { padding: 12px 16px; background: linear-gradient(90deg, var(--theme-mid), var(--theme-dark)); color: #FBF7EE; font-weight: 700; display: flex; align-items: center; justify-content: space-between; }
      .chat-messages { flex: 1; padding: 14px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; background: #F5F2EB; }
      .chat-bubble { max-width: 76%; padding: 9px 13px; border-radius: 15px; font-size: 13.5px; line-height: 1.45; }
      .chat-bubble.mine { align-self: flex-end; background: var(--theme-mid); color: #FBF7EE; border-bottom-right-radius: 4px; }
      .chat-bubble.theirs { align-self: flex-start; background: #fff; border: 1px solid var(--border-cream); color: #1E293B; border-bottom-left-radius: 4px; }
      .chat-bubble.sys { align-self: center; background: #FEF2F2; border: 1px solid #FECACA; color: #991B1B; font-size: 12px; max-width: 92%; }
      .chat-meta { font-size: 10px; opacity: .75; margin-top: 3px; text-align: right; }
      .chat-input-bar { display: flex; gap: 8px; padding: 10px; border-top: 1px solid var(--border-cream); background: #fff; align-items: center; }
      #admin-robot-wrap { position: fixed; right: 20px; bottom: 20px; z-index: 99990; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
      .robot-fab { width: 62px !important; height: 62px !important; padding: 0 !important; border-radius: 50% !important; background: linear-gradient(145deg, var(--theme-light), var(--theme-dark)) !important; border: 2.5px solid #E5C878 !important; box-shadow: 0 12px 28px rgba(0,0,0,0.30) !important; animation: robotBob 2.4s ease-in-out infinite; }
      .robot-drawer { width: 340px; max-width: calc(100vw - 28px); height: 420px; background: #FFFDF9; border: 2px solid #C8A24A; border-radius: 20px; box-shadow: 0 22px 54px rgba(0,0,0,0.32); display: none; flex-direction: column; overflow: hidden; }
      .robot-drawer.open { display: flex; animation: saasFadeUp .2s ease; }
      .sa-hero-head { background: linear-gradient(135deg, var(--theme-dark), var(--theme-mid)); color: #FBF7EE; border-radius: 18px; padding: 18px 22px; margin-bottom: 16px; border: 1.5px solid #C8A24A; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
      .sa-hero-head h2 { color: #F5DF98 !important; margin: 0 0 4px !important; }
      .demo-timer-bar, .default-board-bar { position: sticky; top: 0; z-index: 9998; margin-bottom: 14px; background: linear-gradient(90deg, var(--theme-dark), var(--theme-mid)); color: #FBF7EE; border: 1.5px solid var(--gold-primary); border-radius: 14px; padding: 10px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
      .trial-banner { background: linear-gradient(135deg, #FFFBEB, var(--theme-tint)); border: 1.5px solid var(--gold-primary); border-radius: 14px; padding: 12px 16px; margin-bottom: 14px; color: #153324; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
    `;
    document.head.appendChild(st);
  }

  const COUNTRY_PRESETS_UI = [
    { code: 'ALL', label: '🌐 All Countries & Boards', defSys: 'PK_BOARDS' }, { code: 'PK', label: '🇵🇰 Pakistan', defSys: 'PK_BOARDS' },
    { code: 'US', label: '🇺🇸 United States', defSys: 'US_K12' }, { code: 'ME', label: '🇦🇪 Middle East (UAE / KSA / Qatar)', defSys: 'ME_INTL' },
    { code: 'UK', label: '🇬🇧 United Kingdom', defSys: 'UK_GCSE' }, { code: 'IN', label: '🇮🇳 India', defSys: 'IN_CBSE' }, { code: 'INTL', label: '🌍 Other Countries (Global)', defSys: 'CUSTOM' }
  ];
  const initC = localStorage.getItem('schoolhub_visitor_country') || 'ALL';
  window._saasState = { bootstrap: null, schoolMeta: null, selectedCountry: initC, selectedPreset: COUNTRY_PRESETS_UI.find(c => c.code === initC)?.defSys || 'PK_BOARDS', cycle: 'monthly', alerts: { latestChatId: 0, latestCompId: 0, openCompCount: 0, latestSupportId: 0, latestBroadcastId: 0 } };

  const getActiveCurrency = () => window._saasState.schoolMeta?.currency || window.schoolData?.currency || 'Rs.';
  const getActiveCountry = () => window._saasState.schoolMeta?.country || 'PK';
  const getActiveIdLabel = () => window._saasState.schoolMeta?.id_label || 'Parent CNIC';
  const getActiveKeyType = () => window._saasState.schoolMeta?.login_key_type || (getActiveCountry() === 'PK' ? 'cnic' : 'family_id');
  const getActiveAttMode = () => window._saasState.schoolMeta?.attendance_mode || 'daily';
  const getActivePeriodCount = () => window._saasState.schoolMeta?.period_count || 8;
  const getActiveResultTpl = () => window._saasState.schoolMeta?.result_template || 'classic-royal';
  const getActiveVoucherTpl = () => window._saasState.schoolMeta?.voucher_template || 'classic-official';
  const getActiveStamp = () => window._saasState.schoolMeta?.stamp_image || '';

  function syncDynamicManifest(slug) { const l = document.querySelector('link[rel="manifest"]'); if (l) l.href = `/api/saas/manifest.json${slug ? `?school=${encodeURIComponent(slug)}` : ''}`; }
  async function fetchSaasBootstrap(force = false) {
    const sl = getSchoolSlug();
    if (!force && window._saasState.bootstrap && window._saasState.lastSlug === sl) return window._saasState.bootstrap;
    const d = await call('GET', '/saas/bootstrap' + (sl ? `?school=${encodeURIComponent(sl)}` : ''), undefined, true).catch(() => null);
    if (d) {
      window._saasState.bootstrap = d; window._saasState.lastSlug = sl;
      try { localStorage.setItem('schoolhub_boot_cache', JSON.stringify({ pricing: d.pricing, templates: d.templates, brandLogo: d.brandLogo, free_trial_enabled: d.free_trial_enabled, trial_hours: d.trial_hours })); } catch (e) {}
      if (d.schoolMeta) applySchoolMetadata(d.schoolMeta);
    }
    return d;
  }
  function applySchoolMetadata(meta) {
    if (!meta) return;
    window._saasState.schoolMeta = meta; window.schoolData = { ...window.schoolData, ...meta }; syncDynamicManifest(meta.slug);
    const tpl = window._saasState.bootstrap?.templates?.[meta.system_type];
    if (tpl && Array.isArray(tpl.classes) && typeof CLASSES !== 'undefined' && meta.system_type !== 'PK_BOARDS') { CLASSES.length = 0; CLASSES.push(...tpl.classes); }
    const exams = (Array.isArray(meta.exams) && meta.exams.length) ? meta.exams : (tpl?.exams || []);
    if (exams.length && typeof EXAM_OPTIONS !== 'undefined') { EXAM_OPTIONS.length = 0; EXAM_OPTIONS.push(...exams); }
  }
  if (typeof window.loadBgLogo === 'function') { const _o = window.loadBgLogo; window.loadBgLogo = async function () { const s = await _o(); await fetchSaasBootstrap(true); return s; }; }

  const navStack = []; let isPopping = false;
  function pushNav(fn) { if (isPopping) return; navStack.push(fn); if (navStack.length > 25) navStack.shift(); try { history.pushState({ shStep: navStack.length }, ''); } catch (e) {} }
  try { history.replaceState({ shBase: true }, ''); history.pushState({ shAnchor: true }, ''); } catch (e) {}
  window.addEventListener('popstate', () => {
    const m = document.querySelector('.modal-overlay'); if (m) { m.remove(); try { history.pushState({ shAnchor: true }, ''); } catch (e) {} return; }
    if (navStack.length > 1) { navStack.pop(); const p = navStack[navStack.length - 1]; if (typeof p === 'function') { isPopping = true; try { p(); } finally { isPopping = false; } } return; }
    try { history.pushState({ shAnchor: true }, ''); } catch (e) {}
  });
  if (typeof window.openModalBox === 'function') { const _om = window.openModalBox; window.openModalBox = function (h, w, b) { try { history.pushState({ shModal: true }, ''); } catch (e) {} return _om(h, w, b); }; }
  if (typeof window.setRole === 'function') { const _os = window.setRole; window.setRole = function (r) { _os(r); const u = document.querySelector('#u'); if (u && r === 'Parent') u.placeholder = getActiveKeyType() === 'cnic' ? '3520112345671' : getActiveIdLabel(); }; }

  // Cute Animated Robot Support Chat (Admin ONLY -> SuperAdmin)
  let robotPoll = null;
  function syncAdminRobotSupport() {
    const ex = document.getElementById('admin-robot-wrap');
    if (!token || !sess || sess.role !== 'Admin') { if (ex) ex.remove(); return; }
    if (ex) return;
    const wrap = document.createElement('div'); wrap.id = 'admin-robot-wrap'; wrap.className = 'no-print';
    wrap.innerHTML = `<div class="robot-drawer" id="admin-robot-drawer"><div class="chat-win-head" style="padding:10px 14px;"><span>🤖 Live Support Chat</span><button type="button" class="gray btn-xs" onclick="document.getElementById('admin-robot-drawer').classList.remove('open')" style="padding:3px 8px!important;">✕</button></div><div class="chat-messages" id="robot-chat-msgs" style="padding:10px;">Loading...</div><div class="chat-input-bar" style="padding:8px;"><input id="robot-chat-inp" class="custom-input m0" placeholder="Message SuperAdmin..." onkeydown="if(event.key==='Enter')window._saasSendRobotSupport()"><button type="button" class="green btn-xs" onclick="window._saasSendRobotSupport()">➤</button></div></div><button type="button" class="robot-fab" title="Support Chat" onclick="window._saasToggleRobotChat()"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FBF7EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="4"/><path d="M12 2v4"/><circle cx="12" cy="2" r="1.4" fill="#E5C878"/><circle cx="9" cy="14" r="1.6" fill="#E5C878"/><circle cx="15" cy="14" r="1.6" fill="#E5C878"/><path d="M9 17.5h6"/></svg></button>`;
    document.body.appendChild(wrap);
  }
  window._saasToggleRobotChat = () => {
    const dr = document.getElementById('admin-robot-drawer'); if (!dr) return;
    dr.classList.toggle('open');
    if (dr.classList.contains('open')) {
      window._saasLoadRobotSupport(false);
      if (robotPoll) clearInterval(robotPoll);
      robotPoll = setInterval(() => { if (!document.getElementById('admin-robot-drawer')?.classList.contains('open')) { clearInterval(robotPoll); robotPoll = null; return; } window._saasLoadRobotSupport(true); }, 4500);
    }
  };
  window._saasLoadRobotSupport = async (silent = false) => {
    const box = document.getElementById('robot-chat-msgs'); if (!box) return;
    const msgs = await call('GET', '/saas/support-chat', undefined, true).catch(() => []);
    box.innerHTML = msgs.length ? msgs.map(m => `<div class="chat-bubble ${m.sender_role === 'System' ? 'sys' : (m.sender_role === 'Admin' ? 'mine' : 'theirs')}"><div>${esc(m.message)}</div><div class="chat-meta">${esc(m.sender_name)} • ${esc((m.created_at || '').slice(11, 16))}</div></div>`).join('') : '<div class="msg info">Ask us anything — live support is saved here!</div>';
    if (!silent) box.scrollTop = box.scrollHeight;
  };
  window._saasSendRobotSupport = async () => { const inp = document.getElementById('robot-chat-inp'); if (!inp) return; const msg = inp.value.trim(); if (!msg) return; inp.value = ''; await call('POST', '/saas/support-chat', { message: msg }); window._saasLoadRobotSupport(false); };

  // Transform Whole Result & Voucher Layouts + Official Stamp + Crisp Dark Class 5 (Zero Authorized Signature Text!)
  function transformResultAndVoucherLayouts() {
    const rTpl = getActiveResultTpl(), vTpl = getActiveVoucherTpl(), stamp = getActiveStamp();
    const resArea = document.getElementById('print-result-area');
    if (resArea) {
      RESULT_DESIGNS.forEach(t => resArea.classList.remove('rtpl-' + t.id));
      resArea.classList.add('rtpl-' + rTpl);
      resArea.querySelectorAll('div, h3, span').forEach(n => { if (n.textContent && (n.textContent.includes('Class:') || n.textContent.includes('Name:'))) n.classList.add('sh-dark-meta'); });
      if (!resArea.dataset.shTransformed) {
        resArea.dataset.shTransformed = rTpl;
        const tbl = resArea.querySelector('table'), hdrDiv = resArea.children[1], metaDiv = resArea.children[2];
        const totalRow = tbl ? tbl.querySelector('tr:last-child') : null, tds = totalRow ? totalRow.querySelectorAll('td') : [];
        if (rTpl === 'modern-dashboard' && hdrDiv && tbl) {
          const sn = hdrDiv.querySelector('h2')?.textContent || '', lg = hdrDiv.querySelector('img')?.src || '';
          const nm = metaDiv?.children[1]?.textContent || '', cl = metaDiv?.children[2]?.textContent || '', ex = metaDiv?.children[0]?.textContent || '';
          hdrDiv.outerHTML = `<div class="sh-rtpl-banner"><div style="display:flex;align-items:center;gap:12px;">${lg ? `<img src="${lg}" style="width:52px;height:52px;background:#fff;border-radius:50%;padding:3px;">` : ''}<div><h2 style="margin:0;color:#fff!important;">${esc(sn)}</h2><div style="font-size:12px;opacity:.9;">${esc(ex)}</div></div></div><div style="text-align:right;"><b>${esc(nm)}</b><div style="font-size:12px;">${esc(cl)}</div></div></div><div class="sh-kpi-strip"><div class="sh-kpi-box"><small>Obtained</small><b>${esc(tds[1]?.textContent || '-')}</b></div><div class="sh-kpi-box"><small>Total Marks</small><b>${esc(tds[2]?.textContent || '-')}</b></div><div class="sh-kpi-box"><small>Percentage</small><b>${esc(tds[3]?.textContent || '-')}</b></div><div class="sh-kpi-box"><small>Grade</small><b>${esc(tds[4]?.textContent || '-')}</b></div></div>`;
          if (metaDiv) metaDiv.style.display = 'none';
        } else if (rTpl === 'board-transcript' && metaDiv) {
          const nm = metaDiv.children[1]?.textContent || '', cl = metaDiv.children[2]?.textContent || '', ex = metaDiv.children[0]?.textContent || '';
          metaDiv.outerHTML = `<div class="sh-rtpl-grid"><div><b>${esc(nm)}</b></div><div><b>${esc(cl)}</b></div><div><b>Examination:</b> ${esc(ex)}</div><div><b>Issue Date:</b> ${today()}</div></div>`;
        } else if (rTpl === 'certificate-ribbon' && metaDiv) {
          const gr = tds[4]?.textContent || 'A';
          metaDiv.insertAdjacentHTML('afterbegin', `<div class="sh-ribbon-title">OFFICIAL ACADEMIC ACHIEVEMENT</div><br>`);
          metaDiv.insertAdjacentHTML('beforeend', `<div style="margin-top:8px;"><span class="sh-grade-shield">${esc(gr)}</span></div>`);
        }
      }
      if (stamp && !resArea.querySelector('.sh-stamp-wrap')) {
        const sb = resArea.querySelector('.share-bar'), sw = document.createElement('div');
        sw.className = 'sh-stamp-wrap'; sw.innerHTML = `<img src="${stamp}" class="sh-stamp-img" alt="School Stamp">`;
        if (sb && sb.parentNode === resArea) resArea.insertBefore(sw, sb); else resArea.appendChild(sw);
      }
    }
    ['#print-area', '#print-diary-voucher', '#print-att-voucher', '#print-dt-v'].forEach(sel => {
      const el = document.querySelector(sel); if (!el) return;
      VOUCHER_DESIGNS.forEach(t => el.classList.remove('vtpl-' + t.id));
      el.classList.add('vtpl-' + vTpl);
      const body = el.querySelector('.receipt-body');
      if (vTpl === 'modern-invoice' && body && !body.querySelector('.sh-v-total')) {
        const amtRow = Array.from(body.querySelectorAll('.receipt-row')).find(r => r.textContent.includes('Amount'));
        if (amtRow) body.insertAdjacentHTML('beforeend', `<div class="sh-v-total"><span>Total Paid</span><span>${esc(amtRow.lastElementChild?.textContent || '')}</span></div>`);
      }
      if (stamp && body && !el.querySelector('.sh-stamp-wrap')) body.insertAdjacentHTML('beforeend', `<div class="sh-stamp-wrap"><img src="${stamp}" class="sh-stamp-img" alt="School Stamp"></div>`);
    });
  }

  if (typeof window.printElement === 'function') {
    const _origPrint = window.printElement;
    window.printElement = function (elementId, sizeOverride) {
      transformResultAndVoucherLayouts();
      const target = document.getElementById(elementId); let tempStyle = null;
      if (target) { tempStyle = document.createElement('style'); tempStyle.textContent = TEMPLATE_PRINT_CSS; target.prepend(tempStyle); }
      const res = _origPrint(elementId, sizeOverride);
      setTimeout(() => { if (tempStyle && tempStyle.parentNode) tempStyle.remove(); }, 600);
      return res;
    };
  }

  // Live Notifications Polling (Chat, Complaints, Support, Broadcasts)
  async function pollPortalAlerts() {
    if (!token || !sess || sess.role === 'SuperAdmin') return;
    const d = await call('GET', '/saas/portal-alerts', undefined, true).catch(() => null); if (!d) return;
    const p = window._saasState.alerts;
    if (p._ready) {
      if (d.latestChatId > p.latestChatId) toast('💬 New chat message received!', 'info');
      if (d.latestCompId > p.latestCompId) toast('📢 New complaint update!', 'info');
      if (d.latestSupportId > p.latestSupportId) toast('🤖 SuperAdmin replied in Support Chat!', 'info');
      if (d.latestBroadcastId > p.latestBroadcastId) toast('📢 New School Announcement posted!', 'info');
    }
    window._saasState.alerts = { ...d, _ready: true };
    const cb = document.getElementById('hub-badge-Complaints');
    if (cb) { cb.textContent = d.openCompCount || ''; cb.style.display = d.openCompCount ? 'inline-block' : 'none'; }
  }
  setInterval(pollPortalAlerts, 10000);

  let obsLock = false;
  function localizeVisibleUi() {
    if (obsLock) return;
    const cur = getActiveCurrency(), keyType = getActiveKeyType(), idLabel = getActiveIdLabel();
    obsLock = true;
    try {
      const scInp = document.getElementById('school-code'); if (scInp && scInp.parentElement) scInp.parentElement.style.display = 'none';
      transformResultAndVoucherLayouts(); syncAdminRobotSupport();
      if (sess && sess.role === 'Admin') document.body.classList.add('admin-pc-hub'); else document.body.classList.remove('admin-pc-hub');
      if (keyType !== 'cnic') {
        ['#s-ci', '#ed-st-cnic', '#sa-s-cnic'].forEach(sel => { const inp = document.querySelector(sel); if (inp) { inp.removeAttribute('maxlength'); inp.removeAttribute('oninput'); inp.removeAttribute('inputmode'); inp.placeholder = `${idLabel} (Same for all siblings)`; } });
        const uInp = document.querySelector('#u'); if (uInp && $('#role')?.value === 'Parent') uInp.placeholder = idLabel;
      }
      if (cur !== 'Rs.') {
        const w = document.createTreeWalker(document.getElementById('app') || document.body, NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) if (n.nodeValue && n.nodeValue.includes('Rs. ')) n.nodeValue = n.nodeValue.replace(/Rs\.\s/g, cur + ' ');
      }
    } finally { obsLock = false; }
  }

  function patchFinanceDelete() {
    if (window._finDeletePatched || typeof window._finDeleteItem !== 'function') return;
    window._finDeletePatched = true;
    window._finDeleteItem = function (kind, id) {
      const d = window._finMonthlyData, item = (kind === 'expense' ? (d?.expenses || []) : (d?.extraCollections || [])).find(x => String(x.id) === String(id)), cur = getActiveCurrency();
      const desc = item ? `"${item.title}" [${item.category}] — ${cur} ${item.amount} (${item.date})` : `#${id}`;
      confirmModal('Delete Record', `Delete ${desc}?`, async () => { await call('DELETE', `/finance/${kind}/${id}`); await logNotif(`Admin ${getActorName()} deleted ${kind === 'expense' ? 'Expense' : 'Extra Collection'}: ${desc}`); toast('Deleted!'); if (typeof window._finReload === 'function') window._finReload(); });
    };
  }

  const MENU_ALIASES = { dashboard: 'analytics chart graph stats hub', search: 'student admission profile roll cnic', add: 'new student admission bulk', attendance: 'present absent leave daily period subject', diary: 'homework daily task', teachers: 'staff faculty add edit', salaries: 'payroll pay slip teacher', fee: 'dues challan receipt unpaid paid invoice', finance: 'accounts profit loss expense collection cash', messages: 'notice announcement pdf syllabus word document', grading: 'gpa marks percentage result policy', chat: 'message parent teacher conversation', complaints: 'issue report discipline notice', locked: 'blocked restricted defaulter', notifications: 'logs history audit deleted edited', classes: 'grade section promote', subjects: 'course curriculum books', exams: 'term test quiz assessment', support: 'help ticket', app: 'apk billing upgrade pay download qr history', settings: 'logo stamp password country template voucher' };
  window.filterAdminSidebar = val => {
    const q = String(val || '').trim().toLowerCase();
    document.querySelectorAll('#pc-hub-grid .pc-hub-card, .sidebar-menu .sidebar-item').forEach(item => {
      const txt = item.textContent.toLowerCase(); let ah = false;
      for (const [k, w] of Object.entries(MENU_ALIASES)) if (txt.includes(k) && w.includes(q)) { ah = true; break; }
      item.style.display = (!q || txt.includes(q) || ah) ? 'flex' : 'none';
    });
  };
  window.openFirstMatchedAdminTab = () => { const f = Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item')).find(x => x.style.display !== 'none'); if (f) f.click(); };

  function enhanceAllPortalsSidebars() {
    if (!sess) return;
    const sidebar = document.querySelector('.sidebar'), menu = document.querySelector('.sidebar-menu'); if (!sidebar || !menu) return;
    if (sess.role === 'Admin') {
      if (!sidebar.querySelector('.sidebar-search-wrap')) { const sw = document.createElement('div'); sw.className = 'sidebar-search-wrap'; sw.innerHTML = `<span class="sidebar-search-icon">🔍</span><input id="admin-menu-search" class="sidebar-search-input" placeholder="Search functions..." oninput="filterAdminSidebar(this.value)" onkeydown="if(event.key==='Enter')openFirstMatchedAdminTab()">`; sidebar.insertBefore(sw, menu); }
      const addA = (attr, html, tab, beforeEl) => { if (!menu.querySelector(`[${attr}="1"]`)) { const el = document.createElement('div'); el.className = 'sidebar-item'; el.setAttribute(attr, '1'); el.innerHTML = html; el.onclick = () => aTab(tab, el); if (beforeEl) menu.insertBefore(el, beforeEl); else menu.appendChild(el); } };
      addA('data-saas-dash-tab', '🏠 Admin Hub & Charts', 'Dashboard', menu.firstChild);
      const msgEl = Array.from(menu.querySelectorAll('.sidebar-item')).find(x => x.textContent.includes('Messages'));
      addA('data-saas-chat-tab', '💬 Parent & Staff Chat', 'Chat', msgEl);
      addA('data-saas-comp-tab', '📢 Student Complaints', 'Complaints', msgEl);
      const subEl = Array.from(menu.querySelectorAll('.sidebar-item')).find(x => x.textContent.includes('Subjects'));
      addA('data-saas-exams-tab', '📝 Manage Exams', 'ExamsManage', subEl ? subEl.nextSibling : null);
      const setEl = Array.from(menu.querySelectorAll('.sidebar-item')).find(x => x.textContent.includes('Settings'));
      addA('data-saas-app-tab', '📱 App, QR & Payments', 'AppBilling', setEl);

      const main = document.querySelector('.main-content');
      if (main && !document.getElementById('admin-pc-topbar')) {
        const tb = document.createElement('div'); tb.id = 'admin-pc-topbar'; tb.className = 'no-print';
        tb.innerHTML = `<div style="display:flex;align-items:center;gap:12px;">${window.schoolData?.logo ? `<img src="${window.schoolData.logo}" style="width:42px;height:42px;border-radius:50%;object-fit:contain;background:#fff;padding:3px;border:1.5px solid #E5C878;">` : '🏫'}<div><b style="font-size:16px;color:#F5DF98;">${esc(window.schoolData?.name || 'School Admin')}</b><div style="font-size:11.5px;opacity:.9;">👑 ${esc(getActorName())}</div></div></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><button class="green btn-xs" onclick="aTab('Dashboard',document.querySelector('[data-saas-dash-tab]'))">🏠 All Modules Hub</button>${typeof sidebarThemeControlHtml === 'function' ? sidebarThemeControlHtml() : ''}<button class="gray btn-xs" onclick="logout()">Logout</button></div>`;
        main.insertBefore(tb, main.firstChild);
      }
    } else if (sess.role === 'Teacher' && !menu.querySelector('[data-saas-tchat="1"]')) {
      const el = document.createElement('div'); el.className = 'sidebar-item'; el.dataset.saasTchat = '1'; el.innerHTML = '💬 Admin Chat'; el.onclick = () => tTab('Chat', el); menu.appendChild(el);
    } else if (sess.role === 'Parent') {
      if (!menu.querySelector('[data-saas-pchat="1"]')) { const el = document.createElement('div'); el.className = 'sidebar-item'; el.dataset.saasPchat = '1'; el.innerHTML = '💬 Chat with Admin'; el.onclick = () => window._saasParentTab('Chat', el); menu.appendChild(el); }
      if (!menu.querySelector('[data-saas-pcomp="1"]')) { const el = document.createElement('div'); el.className = 'sidebar-item'; el.dataset.saasPcomp = '1'; el.innerHTML = '📢 Complaints'; el.onclick = () => window._saasParentTab('Complaints', el); menu.appendChild(el); }
    }
  }

  if (typeof window.adminPanel === 'function') {
    const _oa = window.adminPanel;
    window.adminPanel = async function () { await _oa(); enhanceAllPortalsSidebars(); pollPortalAlerts(); const d = document.querySelector('[data-saas-dash-tab="1"]'); if (d) aTab('Dashboard', d); };
  }

  let demoTimerInt = null;
  function renderTopBars() {
    if (!token || !sess) return;
    const main = document.querySelector('.main-content'); if (!main) return;
    const anchor = document.getElementById('admin-pc-topbar')?.nextSibling || main.firstChild;
    if (sess.role === 'Admin' && (sess.school === 'default' || getSchoolSlug() === 'default') && !document.getElementById('default-board-bar')) {
      const meta = window._saasState.schoolMeta || {}, bar = document.createElement('div'); bar.id = 'default-board-bar'; bar.className = 'default-board-bar no-print';
      bar.innerHTML = `<div style="font-size:12.5px;"><b>🏫 Master School Tester</b></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><select id="def-quick-sys" class="custom-select m0" style="width:auto;padding:6px 32px 6px 12px;font-size:12.5px;"><option value="PK_BOARDS" ${meta.system_type === 'PK_BOARDS' ? 'selected' : ''}>🇵🇰 Pakistan (Matric/FSc)</option><option value="PK_OLEVELS" ${meta.system_type === 'PK_OLEVELS' ? 'selected' : ''}>🎓 Cambridge O/A-Levels</option><option value="US_K12" ${meta.system_type === 'US_K12' ? 'selected' : ''}>🇺🇸 USA (K-12)</option><option value="ME_INTL" ${meta.system_type === 'ME_INTL' ? 'selected' : ''}>🇦🇪 Middle East (UAE/KSA)</option><option value="UK_GCSE" ${meta.system_type === 'UK_GCSE' ? 'selected' : ''}>🇬🇧 UK (GCSE)</option><option value="IN_CBSE" ${meta.system_type === 'IN_CBSE' ? 'selected' : ''}>🇮🇳 India (CBSE)</option><option value="CUSTOM" ${meta.system_type === 'CUSTOM' ? 'selected' : ''}>🌍 Custom</option></select><button class="green btn-xs" onclick="window._saasQuickSwitchDefaultSys()">⚡ Apply Board</button></div>`;
      main.insertBefore(bar, anchor);
    }
    if (sess.school === 'demo') {
      const exp = Number(sessionStorage.getItem('demo_expires_at') || 0);
      if (exp && !document.getElementById('demo-timer-bar')) {
        const bar = document.createElement('div'); bar.id = 'demo-timer-bar'; bar.className = 'demo-timer-bar no-print';
        bar.innerHTML = `<div><b>🧪 LIVE DEMO</b> — <span id="demo-countdown" style="color:#F5DF98;font-weight:800;">60:00</span> left</div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="gray btn-xs" onclick="window._saasDemoLogin('Admin')">👑 Admin</button><button class="gray btn-xs" onclick="window._saasDemoLogin('Teacher')">👨‍🏫 Teacher</button><button class="gray btn-xs" onclick="window._saasDemoLogin('Parent')">👨‍👩‍👧 Parent</button><button class="green btn-xs" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button></div>`;
        main.insertBefore(bar, anchor);
      }
      if (!demoTimerInt && exp) {
        demoTimerInt = setInterval(() => { const el = document.getElementById('demo-countdown'), ce = Number(sessionStorage.getItem('demo_expires_at') || 0); if (!ce || !sess || sess.school !== 'demo') { clearInterval(demoTimerInt); demoTimerInt = null; return; } const df = ce - Date.now(); if (df <= 0) { clearInterval(demoTimerInt); demoTimerInt = null; token = null; sess = null; sessionStorage.clear(); showLogin(); return; } if (el) el.textContent = `${String(Math.floor(df / 60000)).padStart(2, '0')}:${String(Math.floor((df % 60000) / 1000)).padStart(2, '0')}`; }, 1000);
      }
    }
  }
  window._saasQuickSwitchDefaultSys = async () => { const sys = $('#def-quick-sys')?.value; if (!sys) return; toast('Switching...', 'info'); await call('PUT', '/saas/school-appearance', { system_type: sys, apply_curriculum: true }); await fetchSaasBootstrap(true); await loadAllSubjects(); toast('✅ Applied!'); adminPanel(); };

  const _origCall = window.call;
  window.call = async function (m, u, b, s) { if (sess && sess.school === 'demo' && (u === '/admins/me/password' || (u.startsWith('/admins/') && m === 'DELETE'))) { toast('Protected in Demo!', 'info'); throw { error: 'Demo protected' }; } return _origCall(m, u, b, s); };

  function getAttOptionsForSchoolMode(c) {
    const mode = getActiveAttMode(); if (mode === 'daily') return [];
    if (mode === 'period') return Array.from({ length: getActivePeriodCount() }, (_, i) => ({ value: `Period ${i + 1}`, label: `🕐 Period ${i + 1}` }));
    const cs = (window.customSubjects?.custom || []).filter(s => s.class === c).map(s => s.subject), list = cs.length ? cs : (['Playgroup', 'Nursery', 'Prep'].includes(c) ? ['English', 'Urdu', 'Maths', 'Drawing'] : ['English', 'Mathematics', 'Science', 'Computer', 'Physics', 'Chemistry', 'Biology']);
    return list.map(s => ({ value: `Subject: ${s}`, label: `📘 ${s}` }));
  }
  function injectAttendanceModeControl() {
    if (!sess || sess.role !== 'Teacher') return;
    const attC = document.getElementById('att-c'), attList = document.getElementById('att-list'); if (!attC || !attList || document.getElementById('att-mode-wrap')) return;
    const bar = attC.closest('.theme-filter-bar'); if (!bar) return;
    const mode = getActiveAttMode(), wrap = document.createElement('div'); wrap.id = 'att-mode-wrap';
    if (mode === 'daily') wrap.innerHTML = `<input type="hidden" id="att-period-sel" value=""><div class="badge ok" style="padding:10px 14px;">🌞 1-Time Daily Mode</div>`;
    else wrap.innerHTML = `<select id="att-period-sel" class="custom-select m0" onchange="loadAtt()">${getAttOptionsForSchoolMode(attC.value).map(o => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join('')}</select>`;
    bar.appendChild(wrap);
    attC.addEventListener('change', () => { const ps = document.getElementById('att-period-sel'); if (ps && ps.tagName === 'SELECT') ps.innerHTML = getAttOptionsForSchoolMode(attC.value).map(o => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join(''); });
  }
  if (typeof window.loadAtt === 'function') {
    window.loadAtt = async function () {
      injectAttendanceModeControl();
      const c = $('#att-c')?.value, dt = $('#dt')?.value, pSub = $('#att-period-sel')?.value || ''; if (!c || !dt) return;
      const [sts, allEx] = await Promise.all([call('GET', '/students?class=' + encodeURIComponent(c)), call('GET', `/records?type=attendance&date=${dt}&class=${encodeURIComponent(c)}`)]);
      const ex = allEx.filter(e => (e.subject || '') === pSub); window._prevAttMap = {}; ex.forEach(e => { window._prevAttMap[String(e.student_id)] = e.data.status; });
      $('#att-list').innerHTML = sts.length ? `<div class="msg info" style="font-size:12px;margin-bottom:10px;">Active Mode: <b>${pSub ? esc(pSub) : '🌞 1-Time Daily'}</b> — Class <b>${esc(c)}</b></div><div class="table-wrap"><table><tr><th>Roll</th><th>Name</th><th>Attendance</th></tr>${sts.map(s => { const r = ex.find(e => String(e.student_id) === String(s.id)); if (r) { const st = r.data.status, sh = st === 'Present' ? 'P' : st === 'Absent' ? 'A' : 'L'; return `<tr class="att-saved-row"><td>${esc(s.roll || '-')}</td><td><b>${esc(s.name)}</b><span class="att-saved-tick">✓</span></td><td><div style="display:flex;gap:8px;align-items:center;" class="att-row-ctrl" data-sid="${s.id}" data-status="${st}" data-saved="1" data-unlocked="0"><span class="att-btn ${sh} sel" onclick="unlockSavedAtt(this,${s.id},'${esc(s.name)}','${st}')">${sh}</span><button type="button" class="gray" onclick="unlockSavedAtt(this,${s.id},'${esc(s.name)}','${st}')" style="width:auto;padding:4px 9px;font-size:11px;margin:0;">✏️</button></div></td></tr>`; } return `<tr><td>${esc(s.roll || '-')}</td><td><b>${esc(s.name)}</b></td><td><div style="display:flex;gap:6px;" class="att-row-ctrl" data-sid="${s.id}" data-status="" data-saved="0" data-unlocked="0"><div class="att-btn P" onclick="selAtt(this,'Present')">P</div><div class="att-btn A" onclick="selAtt(this,'Absent')">A</div><div class="att-btn L" onclick="selAtt(this,'Leave')">L</div></div></td></tr>`; }).join('')}</table></div><button onclick="saveAtt()" style="margin-top:10px">💾 Save Attendance</button>` : '<div class="msg">No students</div>';
    };
    window.saveAtt = async function () {
      const c = $('#att-c').value, dt = $('#dt').value, pSub = $('#att-period-sel')?.value || '', sts = await call('GET', '/students?class=' + encodeURIComponent(c));
      const rows = [], uc = []; let ap = null;
      $$('#att-list .att-row-ctrl').forEach(ctrl => { const sid = +ctrl.dataset.sid, st = ctrl.dataset.status, isS = ctrl.dataset.saved === '1', isU = ctrl.dataset.unlocked === '1'; if (!st || (isS && !isU)) return; if (ctrl.dataset.adminPass) ap = ctrl.dataset.adminPass; const s = sts.find(x => String(x.id) === String(sid)); if (s) { rows.push({ type: 'attendance', date: dt, class: c, subject: pSub || null, student_id: s.id, student_name: s.name, data: { status: st } }); if (isU) uc.push(`${s.name} (${window._prevAttMap[String(s.id)]} → ${st})`); } });
      if (!rows.length) return toast('Select attendance first!', 'error');
      if (!ap && dt < today()) { ap = await verifyAdminPasswordPrompt('⚠️ Previous date requires Admin password:'); if (!ap) return; }
      if (uc.length && !ap) { ap = await verifyAdminPasswordPrompt('⚠️ Admin password required:'); if (!ap) return; }
      await call('POST', '/records', { items: rows, adminPassword: ap || undefined });
      if (uc.length) await logNotif(`Teacher ${getActorName()} changed Attendance (${c}${pSub ? ', ' + pSub : ''}, ${dt}) — ${uc.join(', ')}`);
      toast(`Saved (${rows.length})!`); loadAtt();
    };
  }

  async function renderAdminGraphicalDashboard() {
    const b = $('#a-body'); b.innerHTML = '<div class="card">Loading Admin Hub...</div>';
    try {
      const [an, fin] = await Promise.all([call('GET', '/saas/admin-analytics'), call('GET', `/finance/yearly?year=${new Date().getFullYear()}`, undefined, true).catch(() => null)]);
      const cur = getActiveCurrency(), att = an.attendanceToday, fm = an.feesMonth, attPct = att.totalMarked ? Math.round((att.present / att.totalMarked) * 100) : 0, feePct = (fm.paidStudents + fm.unpaidStudents) ? Math.round((fm.paidStudents / (fm.paidStudents + fm.unpaidStudents)) * 100) : 0, maxCls = Math.max(1, ...(an.classBreakdown || []).map(x => x.count)), r = 44, c = 2 * Math.PI * r, pDash = (attPct / 100) * c;
      const sidebarItems = Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item')).filter(x => x.dataset.saasDashTab !== '1');
      const cardsHtml = sidebarItems.map((el, idx) => { const raw = el.textContent.trim(), parts = raw.split(' '), icon = parts[0] || '📌', label = parts.slice(1).join(' ') || raw; return `<div class="pc-hub-card" onclick="document.querySelectorAll('.sidebar-menu .sidebar-item')[${idx + 1}]?.click()">${raw.includes('Complaints') && an.openComplaints ? `<span class="pc-hub-badge" id="hub-badge-Complaints">${an.openComplaints}</span>` : ''}<div class="pc-hub-icon">${esc(icon)}</div><div class="pc-hub-title">${esc(label)}</div></div>`; }).join('');
      b.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><h2 class="m0">🚀 School Command Hub & Analytics</h2><input class="custom-input m0" style="max-width:280px;" placeholder="🔍 Quick search modules..." oninput="filterAdminSidebar(this.value)"></div>
          <div class="kpi-grid"><div class="kpi-card"><small>🎓 Students</small><b>${an.totalStudents}</b><small>${an.lockedCount} Locked</small></div><div class="kpi-card"><small>👨‍🏫 Teachers</small><b>${an.totalTeachers}</b><small>Att: ${esc(getActiveAttMode().toUpperCase())}</small></div><div class="kpi-card"><small>💵 ${esc(fm.month)} Fees</small><b style="color:#16a34a;">${esc(cur)} ${fm.totalCollected.toLocaleString()}</b><small>${fm.paidStudents} Paid / ${fm.unpaidStudents} Due</small></div><div class="kpi-card"><small>💰 Salaries Paid</small><b style="color:#d97706;">${esc(cur)} ${fm.salariesPaid.toLocaleString()}</b><small>Complaints: ${an.openComplaints}</small></div></div>
          <h3 style="margin:6px 0 12px;">🧩 All School Modules</h3>
          <div class="pc-hub-grid" id="pc-hub-grid">${cardsHtml}</div>
          <div class="chart-grid"><div class="chart-card"><h3 style="margin-top:0;">🗓️ Today's Attendance</h3><div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;"><svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="#EAE0C8" stroke-width="13"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--theme-mid)" stroke-width="13" stroke-dasharray="${pDash} ${c}" transform="rotate(-90 55 55)" stroke-linecap="round"/><text x="55" y="60" text-anchor="middle" font-size="18" font-weight="800" fill="var(--theme-text)">${attPct}%</text></svg><div style="flex:1;min-width:130px;font-size:13px;"><div style="margin-bottom:5px;"><span class="badge ok">✅ Present: ${att.present}</span></div><div style="margin-bottom:5px;"><span class="badge lock">❌ Absent: ${att.absent}</span></div><div><span class="badge leave">🟡 Leave: ${att.leave}</span></div></div></div><div style="margin-top:12px;"><div class="bar-row-head"><span>💵 Fee Collection (${esc(fm.month)})</span><span>${feePct}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${feePct}%;background:linear-gradient(90deg,#16a34a,#10b981);"></div></div></div></div>
          <div class="chart-card"><h3 style="margin-top:0;">🏫 Students by Class</h3>${(an.classBreakdown || []).slice(0, 7).map(cb => `<div class="bar-row"><div class="bar-row-head"><span>Class ${esc(cb.class)}</span><span>${cb.count}</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.round((cb.count / maxCls) * 100)}%;"></div></div></div>`).join('') || '<div class="msg info">No students yet.</div>'}</div></div>
          ${fin && fin.months ? `<div class="chart-card"><h3 style="margin-top:0;">📈 Yearly Income vs Expense (${esc(fin.year)})</h3><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:8px;align-items:end;height:140px;padding-top:10px;">${(() => { const mx = Math.max(1, ...fin.months.map(m => Math.max(m.totalCollection, m.totalExpense))); return fin.months.map(m => `<div style="display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end;" title="${m.month}: Income ${cur} ${m.totalCollection} | Expense ${cur} ${m.totalExpense}"><div style="display:flex;gap:3px;align-items:flex-end;height:100px;"><div style="width:8px;height:${Math.round((m.totalCollection / mx) * 100)}%;background:#16a34a;border-radius:4px 4px 0 0;min-height:3px;"></div><div style="width:8px;height:${Math.round((m.totalExpense / mx) * 100)}%;background:#dc2626;border-radius:4px 4px 0 0;min-height:3px;"></div></div><small style="font-size:10px;margin-top:4px;font-weight:700;">${m.month.slice(0, 3)}</small></div>`).join(''); })()}</div><div style="display:flex;gap:14px;justify-content:center;font-size:12px;margin-top:8px;"><span>🟢 Income (${esc(cur)} ${fin.totals.totalCollection.toLocaleString()})</span><span>🔴 Expense (${esc(cur)} ${fin.totals.totalExpense.toLocaleString()})</span></div></div>` : ''}
        </div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load hub.</div>'; }
  }

  let chatPollTimer = null, activeChatCtx = null;
  async function renderPortalChat(targetSelector) {
    const box = document.querySelector(targetSelector); if (!box) return;
    box.innerHTML = '<div class="card">Loading Chat...</div>';
    if (sess.role === 'Admin') {
      const data = await call('GET', '/saas/chat/contacts'); window._chatContacts = { parents: data.parents || [], teachers: data.teachers || [] };
      box.innerHTML = `<div class="card"><h2 style="margin-top:0;">💬 Live Chat — Select Parent or Teacher</h2><div class="chat-shell" id="sh-chat-box"><div class="chat-sidebar"><input id="chat-c-search" class="custom-input" placeholder="Search Parent / Child..." oninput="window._saasFilterChatContacts(this.value)" style="padding:8px 12px;font-size:12.5px;"><div id="chat-c-list"></div></div><div class="chat-window"><div class="chat-win-head" id="chat-head">Select a Parent or Teacher</div><div class="chat-messages" id="chat-msgs"><div class="msg info">Select a contact on the left!</div></div><div class="chat-input-bar"><input id="chat-txt" class="custom-input m0" placeholder="Type message..." onkeydown="if(event.key==='Enter')window._saasSendChat()"><button class="green btn-xs" onclick="window._saasSendChat()">Send ➤</button></div></div></div></div>`;
      window._saasFilterChatContacts('');
      if (data.parents?.length) window._saasOpenChatRoom('admin_parent', data.parents[0].parent_cnic, data.parents[0].parent_name, null, '');
    } else if (sess.role === 'Parent') {
      box.innerHTML = `<div class="card"><h2 style="margin-top:0;">💬 Live Chat with School Admin</h2><div class="chat-window" id="sh-chat-box" style="height:480px;"><div class="chat-win-head" id="chat-head">👑 School Admin Office <small>● Live</small></div><div class="chat-messages" id="chat-msgs">Loading...</div><div class="chat-input-bar"><input id="chat-txt" class="custom-input m0" placeholder="Write message to Admin..." onkeydown="if(event.key==='Enter')window._saasSendChat()"><button class="green btn-xs" onclick="window._saasSendChat()">Send ➤</button></div></div></div>`;
      window._saasOpenChatRoom('admin_parent', '', 'School Admin', null, '');
    } else {
      box.innerHTML = `<div class="card"><h2 style="margin-top:0;">💬 Live Chat with School Admin</h2><div class="chat-window" id="sh-chat-box" style="height:480px;"><div class="chat-win-head" id="chat-head">👑 School Admin Office <small>● Live</small></div><div class="chat-messages" id="chat-msgs">Loading...</div><div class="chat-input-bar"><input id="chat-txt" class="custom-input m0" placeholder="Write message to Admin..." onkeydown="if(event.key==='Enter')window._saasSendChat()"><button class="green btn-xs" onclick="window._saasSendChat()">Send ➤</button></div></div></div>`;
      window._saasOpenChatRoom('admin_teacher', '', '', sess.id, 'Admin');
    }
    if (chatPollTimer) clearInterval(chatPollTimer);
    chatPollTimer = setInterval(() => { if (!document.getElementById('sh-chat-box')) { clearInterval(chatPollTimer); chatPollTimer = null; return; } if (activeChatCtx) window._saasLoadChatThread(true); }, 4000);
  }
  window._saasFilterChatContacts = q => {
    const listEl = document.getElementById('chat-c-list'); if (!listEl) return;
    const { parents = [], teachers = [] } = window._chatContacts || {}, lw = String(q || '').trim().toLowerCase();
    const fp = parents.filter(p => !lw || p.parent_name.toLowerCase().includes(lw) || p.parent_cnic.toLowerCase().includes(lw) || p.children.join(' ').toLowerCase().includes(lw));
    const ft = teachers.filter(t => !lw || t.name.toLowerCase().includes(lw));
    listEl.innerHTML = `<div style="font-size:11px;font-weight:800;color:var(--theme-muted);margin:6px 0;">PARENTS (${fp.length})</div>` + (fp.map(p => `<div class="chat-contact" onclick="window._saasOpenChatRoom('admin_parent','${esc(p.parent_cnic)}','${esc(p.parent_name)}',null,'',this)"><div class="chat-avatar">${esc((p.parent_name || 'P')[0].toUpperCase())}</div><div style="min-width:0;"><b>${esc(p.parent_name)}</b><br><small style="color:var(--theme-muted);">${esc(p.children.join(', '))}</small></div></div>`).join('') || '<small>No parents</small>') + `<div style="font-size:11px;font-weight:800;color:var(--theme-muted);margin:10px 0 6px;">TEACHERS (${ft.length})</div>` + ft.map(t => `<div class="chat-contact" onclick="window._saasOpenChatRoom('admin_teacher','','',${t.id},'${esc(t.name)}',this)"><div class="chat-avatar">👨‍🏫</div><div><b>${esc(t.name)}</b><br><small style="color:var(--theme-muted);">${esc(t.email)}</small></div></div>`).join('');
  };
  window._saasOpenChatRoom = (rt, pc, pn, tid, tn, el) => { if (el) { document.querySelectorAll('.chat-contact').forEach(c => c.classList.remove('active')); el.classList.add('active'); } activeChatCtx = { room_type: rt, parent_cnic: pc, parent_name: pn, teacher_id: tid, teacher_name: tn }; const h = document.getElementById('chat-head'); if (h && sess.role === 'Admin') h.innerHTML = `<span>${rt === 'admin_parent' ? `👨‍👩‍👧 ${esc(pn)} (${esc(pc)})` : `👨‍🏫 ${esc(tn)}`}</span><small>● Live</small>`; window._saasLoadChatThread(false); };
  window._saasLoadChatThread = async (silent = false) => { if (!activeChatCtx) return; const box = document.getElementById('chat-msgs'); if (!box) return; const p = new URLSearchParams({ room_type: activeChatCtx.room_type }); if (activeChatCtx.parent_cnic) p.set('parent_cnic', activeChatCtx.parent_cnic); if (activeChatCtx.teacher_id) p.set('teacher_id', activeChatCtx.teacher_id); const msgs = await call('GET', '/saas/chat/messages?' + p, undefined, true).catch(() => []), atB = box.scrollHeight - box.scrollTop - box.clientHeight < 60; box.innerHTML = msgs.length ? msgs.map(m => `<div class="chat-bubble ${m.sender_role === sess.role ? 'mine' : 'theirs'}"><div>${esc(m.message)}</div><div class="chat-meta">${esc(m.sender_name)} • ${esc((m.created_at || '').slice(11, 16))}</div></div>`).join('') : '<div class="msg info">Start conversation here...</div>'; if (!silent || atB) box.scrollTop = box.scrollHeight; };
  window._saasSendChat = async () => { const inp = document.getElementById('chat-txt'); if (!inp || !activeChatCtx) return; const msg = inp.value.trim(); if (!msg) return; inp.value = ''; const box = document.getElementById('chat-msgs'); if (box) { box.insertAdjacentHTML('beforeend', `<div class="chat-bubble mine"><div>${esc(msg)}</div><div class="chat-meta">Sending...</div></div>`); box.scrollTop = box.scrollHeight; } await call('POST', '/saas/chat/messages', { ...activeChatCtx, message: msg }); window._saasLoadChatThread(false); };

  async function renderPortalComplaints(targetSelector) {
    const box = document.querySelector(targetSelector); if (!box) return; box.innerHTML = '<div class="card">Loading Complaints...</div>';
    const [complaints, students] = await Promise.all([call('GET', '/saas/complaints'), call('GET', '/students')]); window._saasComplaintsCache = complaints; const isAdmin = sess.role === 'Admin';
    box.innerHTML = `<div class="card"><h2 style="margin-top:0;">📢 ${isAdmin ? 'Student Complaints & Conduct Reports' : 'My Complaints & School Reports'}</h2><div class="doc-card" style="display:block;background:#FAF8F2;"><b>➕ ${isAdmin ? 'File Complaint About a Student' : 'Submit a Complaint About Your Child'}</b><div class="row theme-filter-bar" style="margin-top:10px;"><div><label>Select Student</label><select id="cmp-stu" class="custom-select">${students.map(s => `<option value="${s.id}">${esc(s.name)} — Class ${esc(s.class)}${s.roll ? ` (Roll: ${esc(s.roll)})` : ''} | Parent: ${esc(s.parent_name || '-')}</option>`).join('')}</select></div><div><label>Category</label><select id="cmp-cat" class="custom-select"><option>Academics</option><option>Discipline</option><option>Attendance</option><option>Fee / Billing</option><option>Transport</option><option>Staff</option><option>Other</option></select></div><div><label>Priority</label><select id="cmp-pri" class="custom-select"><option>Normal</option><option>Urgent</option></select></div></div><input id="cmp-sub" class="custom-input" placeholder="Complaint Subject / Title"><textarea id="cmp-desc" class="custom-input" rows="2" placeholder="Write complete details..."></textarea><button class="green" onclick="window._saasSubmitComplaint('${targetSelector}')">📤 Submit Complaint</button></div><h3 style="margin-top:18px;">📋 All Complaints (${complaints.length})</h3>${complaints.length ? complaints.map(c => `<div class="doc-card" style="display:block;border-left:4px solid ${c.status === 'Resolved' ? '#16a34a' : c.priority === 'Urgent' ? '#dc2626' : '#d97706'};"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;"><div><span class="badge ${c.filed_by_role === 'Admin' ? 'info' : 'leave'}">By: ${esc(c.filed_by_role)} (${esc(c.filed_by_name)})</span> <span class="badge ${c.status === 'Resolved' ? 'ok' : 'lock'}">${esc(c.status)}</span> <span class="badge info">${esc(c.category)} • ${esc(c.priority)}</span></div><small style="color:#64748b;">${esc((c.created_at || '').replace('T', ' ').slice(0, 16))}</small></div><div style="background:#FAF6EC;border:1px solid #EAE0C8;border-radius:10px;padding:8px 12px;font-size:12.5px;margin-bottom:8px;">🎓 <b>Student:</b> ${esc(c.student_name)} | <b>Class:</b> ${esc(c.student_class)}${c.student_roll ? ` | <b>Roll:</b> ${esc(c.student_roll)}` : ''} | <b>Parent:</b> ${esc(c.parent_name || '-')} (${esc(c.parent_cnic || '-')})</div><b style="font-size:14.5px;">${esc(c.subject)}</b><p style="margin:4px 0 8px;font-size:13.5px;">${esc(c.description)}</p>${c.response ? `<div style="background:#EEF6F0;padding:8px 12px;border-radius:8px;font-size:13px;"><b>🛡️ Response (${esc(c.responded_by || 'Admin')}):</b> ${esc(c.response)}</div>` : ''}${isAdmin ? `<div style="margin-top:10px;display:flex;gap:8px;"><button class="green btn-xs" onclick="window._saasReplyComplaint(${c.id},'${targetSelector}')">💬 Reply / Resolve</button><button class="red btn-xs" onclick="window._saasDelComplaint(${c.id},'${targetSelector}')">🗑️ Delete</button></div>` : ''}</div>`).join('') : '<div class="msg info">No complaints yet.</div>'}</div>`;
  }
  window._saasSubmitComplaint = async t => { const student_id = $('#cmp-stu')?.value, category = $('#cmp-cat')?.value, priority = $('#cmp-pri')?.value, subject = $('#cmp-sub')?.value.trim(), description = $('#cmp-desc')?.value.trim(); if (!student_id || !subject || !description) return toast('Fill all fields', 'error'); await call('POST', '/saas/complaints', { student_id, category, priority, subject, description }); toast('✅ Submitted!'); renderPortalComplaints(t); };
  window._saasReplyComplaint = (id, t) => { const c = (window._saasComplaintsCache || []).find(x => x.id === id); if (c) openModalBox(`<h3 style="margin-top:0;">💬 Reply — ${esc(c.student_name)}</h3><p style="font-size:12.5px;color:#64748b;">${esc(c.subject)}</p><select id="cmp-ed-st" class="custom-select"><option ${c.status === 'Open' ? 'selected' : ''}>Open</option><option ${c.status === 'In Review' ? 'selected' : ''}>In Review</option><option ${c.status === 'Resolved' ? 'selected' : ''}>Resolved</option></select><textarea id="cmp-ed-resp" class="custom-input" rows="3" placeholder="Official response...">${esc(c.response || '')}</textarea><button class="green w-100" onclick="window._saasSaveComplaintReply(${id},'${t}')">💾 Save</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>`, '440px'); };
  window._saasSaveComplaintReply = async (id, t) => { await call('PUT', `/saas/complaints/${id}`, { status: $('#cmp-ed-st').value, response: $('#cmp-ed-resp').value.trim() }); $('.modal-overlay').remove(); toast('Updated!'); renderPortalComplaints(t); };
  window._saasDelComplaint = (id, t) => confirmModal('Delete', 'Delete complaint?', async () => { await call('DELETE', `/saas/complaints/${id}`); toast('Deleted'); renderPortalComplaints(t); });

  window._saasParentTab = (name, el) => { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); if (name === 'Chat') return renderPortalChat('#p-body'); if (name === 'Complaints') return renderPortalComplaints('#p-body'); };
  if (typeof window.tTab === 'function') { const _ot = window.tTab; window.tTab = async function (name, el) { pushNav(() => window.tTab(name)); if (name === 'Chat') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); return renderPortalChat('#t-body'); } return _ot(name, el); }; }
  if (typeof window.openStudentProfile === 'function') { const _op = window.openStudentProfile; window.openStudentProfile = async function (id, role, defTab) { pushNav(() => window.openStudentProfile(id, role, defTab)); return _op(id, role, defTab); }; }

  const _origATab = window.aTab;
  window.aTab = async function (name, el) {
    pushNav(() => window.aTab(name));
    if (name === 'Dashboard') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); return renderAdminGraphicalDashboard(); }
    const backBarHtml = `<div class="no-print sh-pc-back" style="margin-bottom:10px;"><button type="button" class="gray btn-xs" onclick="aTab('Dashboard',document.querySelector('[data-saas-dash-tab]'))">← Back to All Admin Modules</button></div>`;
    if (name === 'Chat') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); await renderPortalChat('#a-body'); $('#a-body').insertAdjacentHTML('afterbegin', backBarHtml); return; }
    if (name === 'Complaints') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); await renderPortalComplaints('#a-body'); $('#a-body').insertAdjacentHTML('afterbegin', backBarHtml); return; }
    if (name === 'ExamsManage') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); await renderAdminExamsManager(); $('#a-body').insertAdjacentHTML('afterbegin', backBarHtml); return; }
    if (name === 'AppBilling') { $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active'); await renderAdminAppBilling(); $('#a-body').insertAdjacentHTML('afterbegin', backBarHtml); return; }
    const res = await _origATab(name, el);
    if (sess && sess.role === 'Admin' && $('#a-body') && !$('#a-body .sh-pc-back')) $('#a-body').insertAdjacentHTML('afterbegin', backBarHtml);
    if (name === 'Settings') injectCountryAttendanceAndTemplateSettings();
    if (name === 'Add') injectSiblingFamilyTip('#a-body .card');
    if (name === 'Classes' || name === 'Subjects') injectCustomHintBanner('#a-body .card');
    return res;
  };

  function injectSiblingFamilyTip(sel) { const c = document.querySelector(sel); if (!c || c.querySelector('.saas-sibling-tip')) return; c.insertBefore(Object.assign(document.createElement('div'), { className: 'msg info saas-sibling-tip', style: 'font-size:12.5px;margin-bottom:12px;', innerHTML: `👨‍👩‍👧 <b>Multi-Child Family Login (${esc(getActiveIdLabel())}):</b> Enter the <b>SAME ${esc(getActiveIdLabel())}</b> for all siblings so the parent accesses all their children from one login!` }), c.children[1] || null); }
  function injectCustomHintBanner(sel) { const c = document.querySelector(sel); if (!c || c.querySelector('.saas-custom-hint')) return; c.insertBefore(Object.assign(document.createElement('div'), { className: 'msg info saas-custom-hint', style: 'font-size:12.5px;margin-bottom:12px;', innerHTML: '✨ <b>Full Flexibility:</b> Add, rename, or remove your own <b>Classes, Subjects, Exams & Grading</b> anytime!' }), c.children[1] || null); }

  async function renderAdminExamsManager() {
    await fetchSaasBootstrap(true);
    const list = (typeof EXAM_OPTIONS !== 'undefined' && EXAM_OPTIONS.length) ? [...EXAM_OPTIONS] : ['1st Term', '2nd Term', '3rd Term'];
    $('#a-body').innerHTML = `<div class="card"><h2>📝 Manage Exams / Assessments</h2><div class="msg info" style="font-size:12.5px;margin-bottom:12px;">✨ Add or remove custom Exam / Term names for your school!</div><div class="row theme-filter-bar"><input id="ex-new-name" class="custom-input" placeholder="New Exam Name (e.g. Mid-Term / CAIE Mock)"><button class="green btn-xs" onclick="window._saasAddCustomExam()">➕ Add Exam</button></div><div style="display:flex;flex-wrap:wrap;gap:10px;">${list.map((ex, i) => `<div class="badge info" style="display:flex;gap:8px;align-items:center;padding:8px 14px;"><span>${esc(ex)}</span><button class="red" onclick="window._saasDelCustomExam(${i})" style="padding:2px 9px;font-size:11px;width:auto;">✕</button></div>`).join('')}</div></div>`;
  }
  window._saasAddCustomExam = async () => { const v = ($('#ex-new-name')?.value || '').trim(); if (!v) return toast('Enter name', 'error'); if (EXAM_OPTIONS.includes(v)) return toast('Exists!', 'error'); EXAM_OPTIONS.push(v); await call('PUT', '/saas/school-appearance', { exams: [...EXAM_OPTIONS] }); await fetchSaasBootstrap(true); toast('✅ Added!'); renderAdminExamsManager(); };
  window._saasDelCustomExam = async i => { if (EXAM_OPTIONS.length <= 1) return toast('Keep at least 1', 'error'); EXAM_OPTIONS.splice(i, 1); await call('PUT', '/saas/school-appearance', { exams: [...EXAM_OPTIONS] }); await fetchSaasBootstrap(true); toast('Removed'); renderAdminExamsManager(); };

  async function injectCountryAttendanceAndTemplateSettings() {
    const card = document.querySelector('#a-body .card'); if (!card || card.querySelector('#saas-country-card')) return;
    await fetchSaasBootstrap(true);
    const meta = window._saasState.schoolMeta || {}, div = document.createElement('div');
    div.id = 'saas-country-card'; div.style.cssText = 'margin-top:26px;padding-top:20px;border-top:1.5px dashed #C8A24A;';
    div.innerHTML = `
      <h3>⚙️ Attendance System, Parent Login Key, Official Stamp & Print Designs</h3>
      <div class="row theme-filter-bar">
        <div><label>🗓️ School Attendance Mode</label><select id="sc-att-mode" class="custom-select" onchange="$('#sc-pcount-wrap').style.display=this.value==='period'?'block':'none'"><option value="daily" ${meta.attendance_mode === 'daily' ? 'selected' : ''}>🌞 1-Time Daily Attendance</option><option value="period" ${meta.attendance_mode === 'period' ? 'selected' : ''}>🕐 Period-Wise (Period 1..N)</option><option value="subject" ${meta.attendance_mode === 'subject' ? 'selected' : ''}>📘 Subject-Wise (Per Subject)</option></select></div>
        <div id="sc-pcount-wrap" style="display:${meta.attendance_mode === 'period' ? 'block' : 'none'};"><label>Periods / Day</label><input id="sc-pcount" type="number" class="custom-input" value="${meta.period_count || 8}" min="2" max="15"></div>
        <div><label>🔑 Parent Login Key Type</label><select id="sc-key-type" class="custom-select" onchange="const k=this.options[this.selectedIndex].text;if(!$('#sc-idlabel').dataset.ed)$('#sc-idlabel').value=k.replace(/^[^\\s]+\\s/,'');">${LOGIN_KEY_TYPES.map(k => `<option value="${k.id}" ${meta.login_key_type === k.id ? 'selected' : ''}>${k.label}</option>`).join('')}</select></div>
        <div><label>Parent Key Label</label><input id="sc-idlabel" class="custom-input" value="${esc(meta.id_label || 'Parent CNIC')}" oninput="this.dataset.ed='1'"></div>
      </div>
      <div class="row theme-filter-bar">
        <div><label>🎓 School Result Design (5 Layouts)</label><div style="display:flex;gap:6px;"><select id="sc-res-tpl" class="custom-select m0">${RESULT_DESIGNS.map(t => `<option value="${t.id}" ${meta.result_template === t.id ? 'selected' : ''}>${t.name}</option>`).join('')}</select><button type="button" class="btn-xs" onclick="window._saasPreviewResultDesign($('#sc-res-tpl').value)">👁️ Preview</button></div></div>
        <div><label>🧾 Voucher / Salary Slip Design (5 Layouts)</label><div style="display:flex;gap:6px;"><select id="sc-vou-tpl" class="custom-select m0">${VOUCHER_DESIGNS.map(t => `<option value="${t.id}" ${meta.voucher_template === t.id ? 'selected' : ''}>${t.name}</option>`).join('')}</select><button type="button" class="btn-xs" onclick="window._saasPreviewVoucherDesign($('#sc-vou-tpl').value)">👁️ Preview</button></div></div>
        <div><label>🖋️ Official School Stamp Photo (Bottom of Results)</label><div style="display:flex;gap:8px;align-items:center;"><input id="sc-stamp-file" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;">${meta.stamp_image ? `<img src="${meta.stamp_image}" style="height:40px;border:1px solid #C8A24A;border-radius:6px;background:#fff;padding:2px;"><button type="button" class="red btn-xs" onclick="window._saasClearStamp()">✕</button>` : ''}</div></div>
      </div>
      <div class="row theme-filter-bar" style="align-items:center;">
        <div><label>🌍 Country / Education System</label><select id="sc-sys-type" class="custom-select"><option value="PK_BOARDS" ${meta.system_type === 'PK_BOARDS' ? 'selected' : ''}>🇵🇰 Pakistan (Matric/FSc)</option><option value="PK_OLEVELS" ${meta.system_type === 'PK_OLEVELS' ? 'selected' : ''}>🎓 Cambridge O/A-Levels</option><option value="US_K12" ${meta.system_type === 'US_K12' ? 'selected' : ''}>🇺🇸 USA (K-12)</option><option value="ME_INTL" ${meta.system_type === 'ME_INTL' ? 'selected' : ''}>🇦🇪 Middle East (UAE/KSA)</option><option value="UK_GCSE" ${meta.system_type === 'UK_GCSE' ? 'selected' : ''}>🇬🇧 UK (GCSE)</option><option value="IN_CBSE" ${meta.system_type === 'IN_CBSE' ? 'selected' : ''}>🇮🇳 India (CBSE)</option><option value="CUSTOM" ${meta.system_type === 'CUSTOM' ? 'selected' : ''}>🌍 Custom</option></select></div>
        <div><label>Currency</label><input id="sc-currency" class="custom-input" value="${esc(meta.currency || 'Rs.')}"></div>
        <label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="sc-apply-cur"> <span>Apply System Classes / Subjects / Exams</span></label>
      </div>
      <button class="green" onclick="window._saasSaveSchoolSystem()">💾 Save All Settings</button>`;
    card.appendChild(div);
  }

  window._saasPreviewResultDesign = id => {
    const stamp = getActiveStamp(), sn = window.schoolData?.name || 'SchoolField Academy', lg = window.schoolData?.logo || '/icon-192.png';
    const headerHtml = id === 'modern-dashboard' ? `<div class="sh-rtpl-banner"><div style="display:flex;align-items:center;gap:10px;"><img src="${lg}" style="width:48px;height:48px;background:#fff;border-radius:50%;padding:3px;"><div><h2 style="margin:0;color:#fff!important;">${esc(sn)}</h2><div style="font-size:12px;">1st Term Result</div></div></div><div style="text-align:right;"><b>Name: Ali Khan</b><div style="font-size:12px;">Class: 5</div></div></div><div class="sh-kpi-strip"><div class="sh-kpi-box"><small>Obtained</small><b>183</b></div><div class="sh-kpi-box"><small>Total</small><b>200</b></div><div class="sh-kpi-box"><small>Percentage</small><b>91.5%</b></div><div class="sh-kpi-box"><small>Grade</small><b>A+</b></div></div>`
      : id === 'board-transcript' ? `<div style="text-align:center;margin-bottom:10px;"><h2 style="margin:0;">${esc(sn)}</h2></div><div class="sh-rtpl-grid"><div><b>Name: Ali Khan</b></div><div><b>Class: 5</b></div><div><b>Exam: 1st Term</b></div><div><b>Date: ${today()}</b></div></div>`
      : id === 'certificate-ribbon' ? `<div style="text-align:center;margin-bottom:10px;"><img src="${lg}" style="width:54px;height:54px;border-radius:50%;"><h2 style="margin:4px 0;">${esc(sn)}</h2><div class="sh-ribbon-title">OFFICIAL ACADEMIC ACHIEVEMENT</div><div class="sh-dark-meta">Name: Ali Khan • Class: 5</div><div style="margin-top:6px;"><span class="sh-grade-shield">A+</span></div></div>`
      : `<div style="text-align:center;margin-bottom:10px;"><img src="${lg}" style="width:52px;height:52px;"><h2 style="margin:4px 0;">${esc(sn)}</h2><div class="sh-dark-meta">1st Term Result • Name: Ali Khan • Class: 5</div></div>`;
    openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;"><h3 class="m0">👁️ Preview Result Design</h3><select class="custom-select m0" style="width:auto;" onchange="window._saasPreviewResultDesign(this.value)">${RESULT_DESIGNS.map(t => `<option value="${t.id}" ${t.id === id ? 'selected' : ''}>${t.name}</option>`).join('')}</select></div><div class="rtpl-${id}" style="margin:10px 0;">${headerHtml}<table><tr><th>Subject</th><th>Gained</th><th>Total</th><th>%</th><th>Grade</th></tr><tr><td>English</td><td>88</td><td>100</td><td>88%</td><td>A</td></tr><tr><td>Maths</td><td>95</td><td>100</td><td>95%</td><td>A+</td></tr></table>${stamp ? `<div class="sh-stamp-wrap"><img src="${stamp}" class="sh-stamp-img"></div>` : ''}</div><div style="display:flex;gap:8px;"><button class="green w-100" onclick="if($('#sc-res-tpl'))$('#sc-res-tpl').value='${id}';this.closest('.modal-overlay').remove();toast('Selected! Click Save All Settings.');">✅ Select This Design</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`, '620px');
  };

  window._saasPreviewVoucherDesign = id => {
    const stamp = getActiveStamp(), sn = window.schoolData?.name || 'SchoolField Academy', lg = window.schoolData?.logo || '/icon-192.png';
    openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;"><h3 class="m0">👁️ Preview Voucher Design</h3><select class="custom-select m0" style="width:auto;" onchange="window._saasPreviewVoucherDesign(this.value)">${VOUCHER_DESIGNS.map(t => `<option value="${t.id}" ${t.id === id ? 'selected' : ''}>${t.name}</option>`).join('')}</select></div><div class="vtpl-${id}" style="margin:10px 0;"><div class="receipt-box"><div class="receipt-header">${id === 'modern-invoice' ? `<div><h2>${esc(sn)}</h2><p>OFFICIAL FEE INVOICE</p></div><img src="${lg}">` : `<img src="${lg}"><h2>${esc(sn)}</h2><p>OFFICIAL FEE RECEIPT</p>`}</div><div class="receipt-body"><div class="receipt-row"><span>Student</span><span>Ali Khan (Class 5)</span></div><div class="receipt-row"><span>Month</span><span>December 2026</span></div><div class="receipt-row"><span>Amount</span><span>${esc(getActiveCurrency())} 4,500</span></div>${id === 'modern-invoice' ? `<div class="sh-v-total"><span>Total Paid</span><span>${esc(getActiveCurrency())} 4,500</span></div>` : ''}${stamp ? `<div class="sh-stamp-wrap"><img src="${stamp}" class="sh-stamp-img"></div>` : ''}</div></div></div><div style="display:flex;gap:8px;"><button class="green w-100" onclick="if($('#sc-vou-tpl'))$('#sc-vou-tpl').value='${id}';this.closest('.modal-overlay').remove();toast('Selected! Click Save All Settings.');">✅ Select This Design</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`, '580px');
  };
  window._saasClearStamp = async () => { await call('PUT', '/saas/school-appearance', { stamp_image: '' }); await fetchSaasBootstrap(true); toast('Stamp Removed'); $('#saas-country-card')?.remove(); injectCountryAttendanceAndTemplateSettings(); };

  window._saasSaveSchoolSystem = async () => {
    const apply_curriculum = !!$('#sc-apply-cur')?.checked, file = $('#sc-stamp-file')?.files?.[0]; let stamp_image;
    if (file) { if (file.size > 2 * 1024 * 1024) return toast('Stamp must be under 2MB', 'error'); stamp_image = await readLogoDataUrl(file); }
    await call('PUT', '/saas/school-appearance', { attendance_mode: $('#sc-att-mode').value, period_count: Number($('#sc-pcount')?.value) || 8, login_key_type: $('#sc-key-type').value, id_label: $('#sc-idlabel').value.trim(), result_template: $('#sc-res-tpl').value, voucher_template: $('#sc-vou-tpl').value, stamp_image, currency: $('#sc-currency').value.trim(), system_type: $('#sc-sys-type').value, apply_curriculum });
    await fetchSaasBootstrap(true); if (apply_curriculum) await loadAllSubjects();
    toast('✅ All Settings Saved!'); if (apply_curriculum) adminPanel();
  };

  function buildDynamicMethodsHtml(methods, priceObj, slug, refCode, cycle = 'monthly') {
    const isYr = cycle === 'yearly', amt = isYr ? (priceObj?.yearly_price || (priceObj?.price || 0) * 10) : (priceObj?.price || 0), polarUrl = (isYr ? priceObj?.polar_yearly_url : priceObj?.polar_url) || priceObj?.polar_url || '';
    let h = `<div class="msg info" style="font-size:13px;margin-bottom:10px;"><b>Payable Amount:</b> ${esc(priceObj?.currency || '$')} ${Number(amt).toLocaleString()} (${isYr ? '1 Year Plan' : '1 Month Plan'})</div>`;
    if (polarUrl) h += `<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 Instant Auto Checkout (Polar.sh)</b><div style="font-size:12px;color:#64748b;margin:4px 0 8px;">Auto-activates & builds Android APK!</div><a href="${esc(polarUrl + (polarUrl.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(slug || '')}&metadata[ref_code]=${encodeURIComponent(refCode || '')}&metadata[billing_cycle]=${cycle}`)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically Now</a></div>`;
    (methods || []).forEach(m => {
      const fields = Array.isArray(m.fields) ? m.fields : [];
      if (m.checkout_url) h += `<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 ${esc(m.title)}</b>${fields.map(f => `<div style="font-size:12px;"><b>${esc(f.label)}:</b> ${esc(f.value)}</div>`).join('')}<a href="${esc(m.checkout_url + (m.checkout_url.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(slug || '')}&metadata[ref_code]=${encodeURIComponent(refCode || '')}&metadata[billing_cycle]=${cycle}`)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;margin-top:6px;">Pay via ${esc(m.title)} →</a></div>`;
      else h += `<div class="doc-card" style="display:block;"><b>🏦 ${esc(m.title)}</b>${fields.map(f => `<div style="font-size:12.5px;margin-top:3px;"><b>${esc(f.label)}:</b> <code>${esc(f.value)}</code></div>`).join('')}</div>`;
    });
    h += `<div class="msg info" style="font-size:12px;background:#EEF6F0;border:1px solid #16a34a;">💬 <b>Important:</b> After completing any package payment, please make sure to chat with our company WhatsApp at <a href="https://wa.me/923360905180" target="_blank" style="color:#19472F;font-weight:800;">+923360905180</a> for instant priority verification.</div>`;
    return h;
  }

  async function renderAdminAppBilling() {
    const b = $('#a-body'); b.innerHTML = '<div class="card">Loading App & Payment History...</div>';
    try {
      const d = await call('GET', '/saas/school-billing-apk'), sc = d.school, yPrice = d.pricing.yearly_price || (d.pricing.price * 10), paidHistory = d.paidHistory || [];
      window._lastAdminBillingData = d;
      b.innerHTML = `<div class="card"><h2>📱 My School Android App (APK), QR Code & Subscription</h2><div class="stat-summary-bar"><div class="stat-chip"><small>Portal ID</small><b>${esc(sc.slug)}</b></div><div class="stat-chip"><small>Status</small><b>${esc(sc.plan_status)} (${esc(sc.plan_cycle || 'monthly')})</b></div><div class="stat-chip"><small>Monthly / Yearly</small><b>${esc(d.pricing.currency)} ${d.pricing.price} / ${yPrice}</b></div><div class="stat-chip"><small>Valid Until</small><b>${esc((sc.next_due_date || sc.trial_ends_at || '-').slice(0, 10))}</b></div></div><div class="doc-card" style="border-color:var(--gold-primary);"><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;"><img src="${d.apk.qrPreviewUrl}" style="width:92px;height:92px;border-radius:10px;border:1.5px solid #C8A24A;background:#fff;padding:4px;"><div><b>📲 Android App: ${d.apk.status === 'ready' ? '<span class="badge ok">✅ Ready!</span>' : d.apk.status === 'building' ? '<span class="badge leave">⏳ Building...</span>' : '<span class="badge lock">🔒 Paid Only</span>'}</b><div style="font-size:12px;color:#64748b;margin-top:4px;">Portal Link: <b>${location.origin}/?school=${esc(sc.slug)}</b></div></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;">${d.apk.status === 'ready' ? `<a href="${d.apk.downloadUrl}" target="_blank" class="share-btn wa" style="text-decoration:none;">⬇️ Download .APK</a>` : ''}<a href="${d.apk.qrDownloadUrl}" download="${esc(sc.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ QR PNG</a><button class="gray btn-xs" onclick="aTab('AppBilling')">🔄 Refresh</button></div></div><h3 style="margin-top:18px;">📜 My Complete Paid History (${paidHistory.length})</h3><div class="table-wrap"><table><tr><th>Paid Date</th><th>Plan</th><th>Amount</th><th>Method</th><th>Ref</th><th>Valid Until</th><th>Receipt</th></tr>${paidHistory.map((p, i) => `<tr><td>${esc(p.paid_date)}</td><td><b>${esc(p.month)} ${esc(p.year)}</b></td><td><b>${esc(sc.currency)} ${p.amount}</b></td><td>${esc(p.method)}</td><td><small>${esc(p.note || '-')}</small></td><td>${esc(p.next_due_after || '-')}</td><td><button class="btn-xs" onclick="window._saasPrintSubInvoice(${i})">🧾 Receipt</button></td></tr>`).join('') || '<tr><td colspan="7">No approved payments yet.</td></tr>'}</table></div><h3 style="margin-top:18px;">💳 Renew / Upgrade Plan</h3><div class="row theme-filter-bar"><div><label>Select Plan</label><select id="app-bill-cycle" class="custom-select" onchange="window._saasRefreshAdminBillingBox()"><option value="monthly">1 Month — ${esc(d.pricing.currency)} ${d.pricing.price}</option><option value="yearly">1 Year — ${esc(d.pricing.currency)} ${yPrice}</option></select></div></div><div id="admin-pay-details-box">${buildDynamicMethodsHtml(d.methods, d.pricing, sc.slug, '', 'monthly')}</div><div class="doc-card" style="display:block;"><b>Submit Renewal Payment + Screenshot</b><div class="row theme-filter-bar" style="margin-top:10px;"><select id="pay-method" class="custom-select">${(d.methods || []).map(m => `<option>${esc(m.title)}</option>`).join('') || '<option>Transfer</option>'}</select><input id="pay-trx" class="custom-input" placeholder="Transaction ID / Reference #"><input id="pay-proof" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input" title="Payment Screenshot"><input id="pay-note" class="custom-input" placeholder="Sender Name / Note"></div><button class="green" onclick="window._saasSubmitPay()">📤 Submit Renewal</button></div><h3 style="margin-top:16px;">⏳ Renewal Requests (${d.requests.length})</h3><div class="table-wrap"><table><tr><th>Date</th><th>Plan</th><th>Method</th><th>Amount</th><th>Trx ID</th><th>Status</th></tr>${d.requests.map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.billing_cycle || 'monthly')}</td><td>${esc(r.method)}</td><td>${esc(r.currency)} ${r.amount}</td><td>${esc(r.trx_id)}</td><td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="6">None</td></tr>'}</table></div></div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load billing.</div>'; }
  }

  window._saasPrintSubInvoice = idx => {
    const d = window._lastAdminBillingData, p = d?.paidHistory?.[idx], sc = d?.school, logo = d?.brandLogo || '/icon-192.png';
    if (!p || !sc) return;
    openModalBox(`<div id="print-sub-inv" style="width:100%;display:flex;justify-content:center;"><div class="receipt-box" style="margin:0 auto!important;width:100%;max-width:460px;"><div class="receipt-watermark" style="background-image:url('${logo}')"></div><div class="receipt-header"><img src="${logo}" alt="SchoolField"><h2>SchoolField Cloud</h2><p>SUBSCRIPTION PAYMENT RECEIPT</p></div><div class="receipt-body"><div class="receipt-row"><span>School</span><span>${esc(sc.name)} (${esc(sc.slug)})</span></div><div class="receipt-row"><span>Plan</span><span>${esc(p.month)} ${esc(p.year)}</span></div><div class="receipt-row"><span>Amount</span><span>${esc(sc.currency)} ${p.amount}</span></div><div class="receipt-row"><span>Method</span><span>${esc(p.method)}</span></div><div class="receipt-row"><span>Paid Date</span><span>${esc(p.paid_date)}</span></div><div class="receipt-row"><span>Valid Until</span><span>${esc(p.next_due_after || '-')}</span></div><div class="receipt-row"><span>Reference</span><span>${esc(p.note || '-')}</span></div></div><div class="receipt-footer">Official SchoolField Cloud Subscription Receipt</div></div></div><div style="text-align:center;margin-top:14px;display:flex;gap:8px;justify-content:center;"><button class="green btn-xs" onclick="printElement('print-sub-inv')">🖨️ Print Receipt</button><button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`, '560px');
  };
  window._saasRefreshAdminBillingBox = () => { const d = window._lastAdminBillingData; if (d && $('#admin-pay-details-box')) $('#admin-pay-details-box').innerHTML = buildDynamicMethodsHtml(d.methods, d.pricing, d.school.slug, '', $('#app-bill-cycle')?.value || 'monthly'); };
  window._saasSubmitPay = async () => {
    const method = $('#pay-method').value, trx_id = $('#pay-trx').value.trim(), file = $('#pay-proof')?.files?.[0], pmLow = method.toLowerCase(), isAuto = pmLow.includes('polar') || pmLow.includes('paddle') || pmLow.includes('card');
    if (!isAuto && !trx_id) return toast('Enter Transaction ID', 'error');
    if (!isAuto && !file) return toast('Payment Screenshot is required!', 'error');
    let proof_image = ''; if (file) { if (file.size > 2 * 1024 * 1024) return toast('Max 2MB', 'error'); proof_image = await readLogoDataUrl(file); }
    await call('POST', '/saas/payment-submit', { billing_cycle: $('#app-bill-cycle')?.value || 'monthly', method, trx_id, proof_image, note: $('#pay-note').value.trim() });
    toast('✅ Renewal Submitted!'); renderAdminAppBilling();
  };

  if (typeof window.loadNotifications === 'function') {
    window.loadNotifications = async function (append = false) {
      const d = $('#notif-date')?.value || '', offset = append ? (window._allNotifications?.length || 0) : 0;
      try { const res = await call('GET', `/saas/notifications-paged?offset=${offset}` + (d ? '&date=' + encodeURIComponent(d) : '')), rows = res.rows || []; window._allNotifications = append ? [...(window._allNotifications || []), ...rows] : rows; filterNotificationsUI(); const box = $('#notif-list'); if (box) box.innerHTML = `<div class="msg info" style="font-size:12px;margin-bottom:10px;">⚡ Logs older than <b>${res.retentionDays || 30} days</b> auto-clear. Use Export for backups!</div>` + box.innerHTML + (rows.length >= 40 ? `<div style="text-align:center;margin-top:10px;"><button class="gray btn-xs" onclick="loadNotifications(true)">⬇️ Load 40 Older</button></div>` : ''); } catch (e) {}
    };
  }

  function enhanceSuperAdmin() {
    if (!sess || sess.role !== 'SuperAdmin') return;
    const menu = document.querySelector('.sidebar-menu'); if (!menu) return;
    const addM = (attr, lbl, tab) => { if (!menu.querySelector(`[${attr}="1"]`)) { const b = document.createElement('div'); b.className = 'sidebar-item'; b.setAttribute(attr, '1'); b.innerHTML = lbl; b.onclick = () => saTab(tab, b); menu.insertBefore(b, menu.lastElementChild); } };
    addM('data-sa-overview', '🚀 Approvals & Subscribers', 'SaasOverview');
    addM('data-sa-support', '🤖 School Support Chats', 'SaasSupportChats');
    addM('data-sa-paycfg', '💳 Foreign & Local Gateways', 'SaasPayments');
    addM('data-sa-boards', '📚 All Boards & Default Test', 'SaasBoards');
    document.querySelectorAll('#sa-body table tr').forEach(tr => {
      const delBtn = tr.querySelector('button[onclick*="toggleSchoolStatus"]');
      if (delBtn && !tr.querySelector('[data-sa-apk-btn="1"]')) {
        const m = (delBtn.getAttribute('onclick') || '').match(/toggleSchoolStatus\((\d+)/);
        if (m) { const ab = document.createElement('button'); ab.className = 'btn-xs'; ab.dataset.saApkBtn = '1'; ab.textContent = '📱 Build APK'; ab.onclick = async () => { toast('Starting APK...', 'info'); try { toast((await call('POST', `/saas/superadmin/school/${m[1]}/build-apk`)).message); } catch (e) {} }; delBtn.parentElement.appendChild(ab); }
      }
    });
  }

  const _origSaTab = window.saTab;
  window.saTab = async function (name, el) {
    pushNav(() => window.saTab(name));
    if (['SaasOverview', 'SaasSupportChats', 'SaasPayments', 'SaasBoards'].includes(name)) {
      $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active');
      if (name === 'SaasOverview') return renderSaasOverview();
      if (name === 'SaasSupportChats') return renderSaasSupportChats();
      if (name === 'SaasPayments') return renderSaasPaymentsConfig();
      if (name === 'SaasBoards') return renderSaasBoardsAndDemo();
    }
    const r = await _origSaTab(name, el); setTimeout(enhanceSuperAdmin, 60); return r;
  };

  async function renderSaasSupportChats() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading School Support Chats...</div>';
    const d = await call('GET', '/saas/support-chat'), schools = d.schools || [], counts = d.counts || [];
    b.innerHTML = `<div class="sa-hero-head"><div><h2>🤖 School Admin Support Chats</h2><small>Live chat with any school admin — SuperAdmin can delete chats with automatic Admin notification</small></div></div><div class="card"><div class="chat-shell" id="sa-chat-shell"><div class="chat-sidebar">${schools.map(s => { const c = counts.find(x => x.school_id === s.id)?.c || 0; return `<div class="chat-contact" onclick="window._saOpenSupportSchool(${s.id},'${esc(s.name)}',this)"><div class="chat-avatar">${esc(s.name[0].toUpperCase())}</div><div style="flex:1;min-width:0;"><b>${esc(s.name)}</b><br><small>${esc(s.slug)} • ${c} msgs</small></div></div>`; }).join('')}</div><div class="chat-window"><div class="chat-win-head" id="sa-chat-head"><span>Select a School</span></div><div class="chat-messages" id="sa-chat-msgs"><div class="msg info">Select a school on the left to chat!</div></div><div class="chat-input-bar"><input id="sa-chat-inp" class="custom-input m0" placeholder="Reply to school admin..." onkeydown="if(event.key==='Enter')window._saSendSupportMsg()"><button class="green btn-xs" onclick="window._saSendSupportMsg()">Send ➤</button></div></div></div></div>`;
    if (schools.length) window._saOpenSupportSchool(schools[0].id, schools[0].name);
  }
  window._saActiveSupportSid = null;
  window._saOpenSupportSchool = async (sid, name, el) => {
    window._saActiveSupportSid = sid;
    if (el) { document.querySelectorAll('#sa-chat-shell .chat-contact').forEach(c => c.classList.remove('active')); el.classList.add('active'); }
    const head = $('#sa-chat-head'); if (head) head.innerHTML = `<span>🏫 ${esc(name)}</span><button class="red btn-xs" onclick="window._saDeleteSupportChat(${sid},'${esc(name)}')">🗑️ Delete Chat</button>`;
    const msgs = await call('GET', `/saas/support-chat?school_id=${sid}`).catch(() => []), box = $('#sa-chat-msgs');
    if (box) { box.innerHTML = msgs.length ? msgs.map(m => `<div class="chat-bubble ${m.sender_role === 'System' ? 'sys' : (m.sender_role === 'SuperAdmin' ? 'mine' : 'theirs')}"><div>${esc(m.message)}</div><div class="chat-meta">${esc(m.sender_name)} • ${esc((m.created_at || '').slice(11, 16))}</div></div>`).join('') : '<div class="msg info">No support messages yet.</div>'; box.scrollTop = box.scrollHeight; }
  };
  window._saSendSupportMsg = async () => { const inp = $('#sa-chat-inp'), sid = window._saActiveSupportSid; if (!inp || !sid) return; const message = inp.value.trim(); if (!message) return; inp.value = ''; await call('POST', '/saas/support-chat', { school_id: sid, message }); window._saOpenSupportSchool(sid, $('#sa-chat-head span')?.textContent?.replace('🏫 ', '') || 'School'); };
  window._saDeleteSupportChat = (sid, name) => confirmModal('Delete Support Chat', `Clear all support chat messages for "${name}"? Their Admin will be notified automatically.`, async () => { toast((await call('DELETE', `/saas/superadmin/support-chat/${sid}`)).message); window._saOpenSupportSchool(sid, name); });

  async function renderSaasOverview() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading SuperAdmin Control...</div>';
    const d = await call('GET', '/saas/superadmin/overview'); window._saOverviewData = d; const pendCount = d.pendingSignups.length + d.renewalRequests.length;
    b.innerHTML = `<div class="sa-hero-head"><div><h2>🛡️ SchoolField Executive Control</h2><small>Manage Verified Subscriptions, Trials, Screenshots & Automated APKs</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="green btn-xs" onclick="saTab('SaasPayments')">💳 Gateways</button><button class="gray btn-xs" onclick="saTab('SaasSupportChats')">🤖 Support Chats</button></div></div><div class="card"><div class="stat-summary-bar"><div class="stat-chip"><small>⏳ Pending Approvals</small><b style="color:#d97706;">${pendCount}</b></div><div class="stat-chip"><small>💎 Paid Schools</small><b>${d.paidSchools.length}</b></div><div class="stat-chip"><small>🕐 Trials</small><b>${d.trialSchools.length}</b></div><div class="stat-chip"><small>🧪 Demo Students / Teachers</small><b>${d.demoStats.students} / ${d.demoStats.teachers}</b></div></div><div class="tabs" id="sa-ov-tabs"><div class="tab active" onclick="window._saSwitchOv('pending',this)">⏳ Pending Approvals (${pendCount})</div><div class="tab" onclick="window._saSwitchOv('paid',this)">💎 Paid Schools (${d.paidSchools.length})</div><div class="tab" onclick="window._saSwitchOv('trial',this)">🕐 Trials (${d.trialSchools.length})</div></div><div id="sa-ov-body"></div></div>`;
    window._saSwitchOv('pending', document.querySelector('#sa-ov-tabs .tab'));
  }
  window._saViewProofImg = (imgData, title) => openModalBox(`<h3 style="margin-top:0;">🖼️ Payment Screenshot — ${esc(title)}</h3><div style="text-align:center;"><img src="${imgData}" style="max-width:100%;max-height:70vh;border-radius:10px;border:1px solid #ddd;"></div><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:12px;">Close</button>`, '620px');

  window._saSwitchOv = function (tab, el) {
    $$('#sa-ov-tabs .tab').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active');
    const d = window._saOverviewData, box = $('#sa-ov-body'); if (!d || !box) return;
    if (tab === 'pending') {
      box.innerHTML = `<h3>🆕 New Signups Awaiting Verification (${d.pendingSignups.length})</h3><div class="table-wrap"><table><tr><th>Ref / Logo</th><th>School & Contact</th><th>Plan, Trx & Screenshot</th><th>Action</th></tr>${d.pendingSignups.map((p, i) => `<tr><td><b>${esc(p.ref_code)}</b><br>${p.logo ? `<img src="${p.logo}" style="width:42px;height:42px;object-fit:contain;border-radius:8px;border:1px solid #ddd;">` : '<small>No Logo</small>'}</td><td><b>${esc(p.name)}</b> (${esc(p.slug)})<br><small>Admin: ${esc(p.admin_user)} • 📞 ${esc(p.phone || '-')} • ✉️ ${esc(p.email || '-')}</small></td><td><span class="badge info">${esc(p.billing_cycle)}</span> <b>${esc(p.currency)} ${p.amount}</b><br><small>${esc(p.pay_method)} • <code>${esc(p.trx_id || '-')}</code></small>${p.proof_image ? `<br><button class="btn-xs" style="margin-top:4px;" onclick="window._saViewProofImg(window._saOverviewData.pendingSignups[${i}].proof_image,'${esc(p.name)}')">🖼️ View Screenshot</button>` : ''}</td><td style="display:flex;gap:6px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saApproveSignup(${p.id})">✅ Verify & Build APK</button><button class="red btn-xs" onclick="window._saRejectSignup(${p.id})">✕</button></td></tr>`).join('') || '<tr><td colspan="4">No pending signups.</td></tr>'}</table></div>
      <h3 style="margin-top:18px;">💳 Renewal Requests (${d.renewalRequests.length})</h3><div class="table-wrap"><table><tr><th>Date</th><th>School</th><th>Plan</th><th>Amount, Trx & Screenshot</th><th>Action</th></tr>${d.renewalRequests.map((r, i) => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td><b>${esc(r.school_name)}</b></td><td>${esc(r.billing_cycle || 'monthly')}</td><td><b>${esc(r.currency)} ${r.amount}</b><br><small>${esc(r.method)} • <code>${esc(r.trx_id)}</code></small>${r.proof_image ? `<br><button class="btn-xs" style="margin-top:4px;" onclick="window._saViewProofImg(window._saOverviewData.renewalRequests[${i}].proof_image,'${esc(r.school_name)}')">🖼️ View Screenshot</button>` : ''}</td><td><button class="green btn-xs" onclick="window._saApproveRenew(${r.id})">✅ Approve</button> <button class="red btn-xs" onclick="window._saRejectRenew(${r.id})">✕</button></td></tr>`).join('') || '<tr><td colspan="5">None</td></tr>'}</table></div>`;
    } else if (tab === 'paid') {
      box.innerHTML = `<div class="table-wrap"><table><tr><th>School</th><th>Region</th><th>Plan</th><th>Expiry</th><th>Status / APK</th><th>Actions</th></tr>${d.paidSchools.map(s => `<tr><td><b>${esc(s.name)}</b><br><small>${esc(s.slug)} • 📞 ${esc(s.phone || '-')}</small></td><td>${esc(s.country || 'PK')} • ${esc(s.system_type || '')}</td><td><span class="badge info">${esc(s.plan_cycle || 'monthly')}</span> <b>${esc(s.currency || 'Rs.')} ${s.monthly_fee || 0}</b></td><td>Exp: <b>${esc(s.next_due_date || '-')}</b></td><td><span class="badge ${s.status === 'active' ? 'ok' : 'lock'}">${esc(s.status)}</span> <small>APK: ${esc(s.apk_status || 'none')}</small></td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z</button><button class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 APK</button><a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;">⬇️ QR</a><button class="${s.status === 'active' ? 'red' : 'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}')">${s.status === 'active' ? '🔒' : '🔓'}</button></td></tr>`).join('') || '<tr><td colspan="6">None</td></tr>'}</table></div>`;
    } else {
      box.innerHTML = `<div class="table-wrap"><table><tr><th>School</th><th>Contact</th><th>Trial Expires</th><th>Status</th><th>Actions</th></tr>${d.trialSchools.map(s => `<tr><td><b>${esc(s.name)}</b> (${esc(s.slug)})</td><td>📞 ${esc(s.phone || '-')} • ✉️ ${esc(s.email || '-')}</td><td>${esc((s.trial_ends_at || '-').replace('T', ' ').slice(0, 16))}</td><td><span class="badge ${s.status === 'active' ? 'leave' : 'lock'}">${esc(s.status)}</span></td><td><button class="green btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z</button> <button class="red btn-xs" onclick="deleteSchoolFromSuperAdmin(${s.id},'${esc(s.name)}','')">🗑️</button></td></tr>`).join('') || '<tr><td colspan="5">None</td></tr>'}</table></div>`;
    }
  };

  window._saApproveSignup = async id => { toast('Creating DB & APK...', 'info'); toast((await call('POST', `/saas/superadmin/pending-signup/${id}/approve`)).message); renderSaasOverview(); };
  window._saRejectSignup = async id => { await call('POST', `/saas/superadmin/pending-signup/${id}/reject`); toast('Rejected'); renderSaasOverview(); };
  window._saApproveRenew = async id => { toast('Approving...', 'info'); toast((await call('POST', `/saas/superadmin/payments/${id}/approve`)).message); renderSaasOverview(); };
  window._saRejectRenew = async id => { await call('POST', `/saas/superadmin/payments/${id}/reject`); toast('Rejected'); renderSaasOverview(); };
  window._saBuildApkQuick = async id => { toast('Starting APK...', 'info'); try { toast((await call('POST', `/saas/superadmin/school/${id}/build-apk`)).message); } catch (e) {} };
  window._saInspectFullSchool = async id => {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading A-Z Record...</div>';
    const d = await call('GET', `/saas/superadmin/school/${id}/full-record`), s = d.school;
    b.innerHTML = `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><div><h2 class="m0">📋 ${esc(s.name)}</h2><small>${esc(s.slug)} • ${esc(s.system_type)} • 📞 ${esc(s.phone || '-')} • ✉️ ${esc(s.email || '-')}</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn-xs" onclick="downloadSchoolFullData(${s.id},'${esc(s.name)}')">📥 Full Backup</button><button class="green btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button><a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:8px 12px;">⬇️ QR</a><button class="gray btn-xs" onclick="renderSaasOverview()">← Back</button></div></div><div class="stat-summary-bar"><div class="stat-chip"><small>Admins</small><b>${d.admins.length}</b></div><div class="stat-chip"><small>Teachers</small><b>${d.teachers.length}</b></div><div class="stat-chip"><small>Students</small><b>${d.students.length}</b></div><div class="stat-chip"><small>Payments</small><b>${d.billingHistory.length}</b></div></div><h3>👑 Admins</h3><div class="table-wrap"><table><tr><th>Name</th><th>User</th><th>Status</th></tr>${d.admins.map(a => `<tr><td>${esc(a.name)}</td><td>${esc(a.user)}</td><td>${esc(a.status)}</td></tr>`).join('') || '<tr><td colspan="3">None</td></tr>'}</table></div><h3>👨‍🏫 Teachers</h3><div class="table-wrap"><table><tr><th>Name</th><th>User</th><th>Phone</th></tr>${d.teachers.map(t => `<tr><td>${esc(t.name)}</td><td>${esc(t.email)}</td><td>${esc(t.phone || '-')}</td></tr>`).join('') || '<tr><td colspan="3">None</td></tr>'}</table></div><h3>🎓 Students</h3><div class="table-wrap"><table><tr><th>Name</th><th>Parent</th><th>Class</th><th>Key/ID</th></tr>${d.students.map(st => `<tr><td>${esc(st.name)}</td><td>${esc(st.parent_name || '-')}</td><td>${esc(st.class)}</td><td>${esc(st.cnic || '-')}</td></tr>`).join('') || '<tr><td colspan="4">None</td></tr>'}</table></div></div>`;
  };

  async function renderSaasPaymentsConfig() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Gateways...</div>';
    const cfg = await call('GET', '/saas/superadmin/config'); window._saSaasCfg = cfg; const list = cfg.custom_payments || [];
    b.innerHTML = `<div class="sa-hero-head"><div><h2>💳 Foreign & Local Payment Gateways</h2><small>Toggle Polar.sh, Paddle, Binance, PayPal, Card, Payoneer or EasyPaisa/Bank by Country</small></div><button class="green btn-xs" onclick="window._saOpenPayMethodModal(-1)">➕ Add Custom Gateway</button></div><div class="card"><div class="row theme-filter-bar"><div><label>Platform URL (Domain for APKs)</label><input id="scfg-url" class="custom-input" value="${esc(cfg.platform_url || location.origin)}"></div><div><label>Trial Hours</label><input id="scfg-trial" type="number" class="custom-input" value="${cfg.trial_hours || 24}"></div><div><label>Demo Timer (Min)</label><input id="scfg-demo" type="number" class="custom-input" value="${cfg.demo_minutes || 60}"></div><div><label>Log Retention (Days)</label><input id="scfg-logdays" type="number" class="custom-input" value="${cfg.log_retention_days || 30}"></div></div><div class="doc-card" style="background:#FAF5E8;border-color:var(--gold-primary);"><div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;"><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="scfg-freetrial" ${cfg.free_trial_enabled ? 'checked' : ''} onchange="window._saQuickToggleTrial(this.checked)"><span><b>24h Free Trial:</b> <span class="badge ${cfg.free_trial_enabled ? 'ok' : 'lock'}">${cfg.free_trial_enabled ? 'ON' : 'PAID ONLY'}</span></span></label><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="scfg-autolock" ${cfg.auto_lock_expired ? 'checked' : ''}> <span>Auto-Lock Expired Schools</span></label></div><button class="red btn-xs" onclick="window._saRunCleanup()">🧹 Run Cleanup</button></div><h3>🌐 Payment Gateways & Country Controls</h3><div class="table-wrap"><table><tr><th>Gateway / Method</th><th>Country Scope</th><th>Fields / Link</th><th>Status</th><th>Actions</th></tr>${list.map((m, idx) => `<tr><td><b>${esc(m.title)}</b></td><td><select class="custom-select m0" style="padding:5px 28px 5px 10px;font-size:12px;" onchange="window._saChangeScope(${idx},this.value)"><option value="PK" ${m.scope === 'PK' ? 'selected' : ''}>🇵🇰 Pakistan</option><option value="US" ${m.scope === 'US' ? 'selected' : ''}>🇺🇸 USA Only</option><option value="ME" ${m.scope === 'ME' ? 'selected' : ''}>🇦🇪 Middle East</option><option value="UK" ${m.scope === 'UK' ? 'selected' : ''}>🇬🇧 UK Only</option><option value="IN" ${m.scope === 'IN' ? 'selected' : ''}>🇮🇳 India Only</option><option value="GLOBAL" ${m.scope === 'GLOBAL' ? 'selected' : ''}>🌍 All Foreign</option><option value="ALL" ${m.scope === 'ALL' ? 'selected' : ''}>🌐 All Countries</option></select></td><td>${m.checkout_url ? `<div><small>🔗 ${esc(m.checkout_url)}</small></div>` : ''}${(m.fields || []).map(f => `<div style="font-size:12px;"><b>${esc(f.label)}:</b> <code>${esc(f.value)}</code></div>`).join('')}</td><td><button class="${m.enabled ? 'green' : 'gray'} btn-xs" onclick="window._saTogglePayMethod(${idx})">${m.enabled ? '✅ ON' : '⭕ OFF'}</button></td><td style="display:flex;gap:4px;"><button class="btn-xs" onclick="window._saOpenPayMethodModal(${idx})">✏️ Edit</button><button class="red btn-xs" onclick="window._saDelPayMethod(${idx})">🗑️</button></td></tr>`).join('')}</table></div><h3>🔐 Polar.sh Webhook Secret</h3><input id="scfg-psec" type="password" class="custom-input" value="${esc(cfg.polar_webhook_secret || '')}" placeholder="whsec_... (Webhook: ${location.origin}/api/saas/webhook/polar)"><h3>💰 Country / Board Monthly & Yearly Pricing</h3><div class="table-wrap"><table><tr><th>Region</th><th>Currency</th><th>Monthly</th><th>Yearly</th><th>Polar Monthly</th><th>Polar Yearly</th></tr>${Object.entries(cfg.pricing).map(([k, p]) => `<tr><td><b>${esc(p.label)}</b></td><td><input class="scfg-pcur custom-input m0" data-key="${k}" value="${esc(p.currency)}"></td><td><input type="number" class="scfg-pamt custom-input m0" data-key="${k}" value="${p.price}"></td><td><input type="number" class="scfg-pyamt custom-input m0" data-key="${k}" value="${p.yearly_price || p.price * 10}"></td><td><input class="scfg-purl custom-input m0" data-key="${k}" value="${esc(p.polar_url || '')}" placeholder="https://..."></td><td><input class="scfg-pyurl custom-input m0" data-key="${k}" value="${esc(p.polar_yearly_url || '')}" placeholder="https://..."></td></tr>`).join('')}</table></div><button class="green w-100" onclick="window._saSaveSaasConfig()">💾 Save All Settings</button></div>`;
  }
  window._saQuickToggleTrial = async isOn => { const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {})); cfg.free_trial_enabled = !!isOn; await call('PUT', '/saas/superadmin/config', cfg); toast(isOn ? '✅ Free Trial ON!' : '🔒 Paid Only!'); renderSaasPaymentsConfig(); };
  window._saChangeScope = async (idx, val) => { const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {})); if (cfg.custom_payments[idx]) { cfg.custom_payments[idx].scope = val; await call('PUT', '/saas/superadmin/config', cfg); window._saSaasCfg = cfg; toast('Updated!'); } };
  window._saTogglePayMethod = async idx => { const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {})); if (cfg.custom_payments[idx]) cfg.custom_payments[idx].enabled = !cfg.custom_payments[idx].enabled; await call('PUT', '/saas/superadmin/config', cfg); renderSaasPaymentsConfig(); };
  window._saDelPayMethod = async idx => { const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {})); cfg.custom_payments.splice(idx, 1); await call('PUT', '/saas/superadmin/config', cfg); renderSaasPaymentsConfig(); };
  window._saOpenPayMethodModal = (editIdx = -1) => {
    const cfg = window._saSaasCfg || {}, ex = editIdx >= 0 ? (cfg.custom_payments || [])[editIdx] : null, fields = ex && Array.isArray(ex.fields) && ex.fields.length ? ex.fields : [{ label: 'Account / Pay ID', value: '' }];
    openModalBox(`<h3 style="margin-top:0;">${ex ? '✏️ Edit Gateway' : '➕ Add Payment Method'}</h3><label>Country Scope</label><select id="pm-scope" class="custom-select"><option value="PK" ${ex?.scope === 'PK' ? 'selected' : ''}>🇵🇰 Pakistan</option><option value="US" ${ex?.scope === 'US' ? 'selected' : ''}>🇺🇸 USA Only</option><option value="ME" ${ex?.scope === 'ME' ? 'selected' : ''}>🇦🇪 Middle East</option><option value="UK" ${ex?.scope === 'UK' ? 'selected' : ''}>🇬🇧 UK Only</option><option value="IN" ${ex?.scope === 'IN' ? 'selected' : ''}>🇮🇳 India Only</option><option value="GLOBAL" ${ex?.scope === 'GLOBAL' ? 'selected' : ''}>🌍 All Foreign</option><option value="ALL" ${ex?.scope === 'ALL' ? 'selected' : ''}>🌐 All Countries</option></select><label>Title</label><input id="pm-title" class="custom-input" value="${esc(ex?.title || '')}" placeholder="e.g. Polar.sh, Paddle, Binance Pay, PayPal"><label>Checkout Link (Optional)</label><input id="pm-url" class="custom-input" value="${esc(ex?.checkout_url || '')}" placeholder="https://..."><div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;"><label class="m0">Custom Fields</label><button type="button" class="btn-xs" onclick="window._saAddCustomFieldRow()">➕ Add Field</button></div><div id="pm-fields-wrap">${fields.map(f => `<div class="pm-field-row" style="display:flex;gap:6px;margin-bottom:6px;align-items:center;"><input class="pm-flbl custom-input m0" value="${esc(f.label)}" placeholder="Label"><input class="pm-fval custom-input m0" value="${esc(f.value)}" placeholder="Value"><button type="button" class="red btn-xs" onclick="this.parentElement.remove()">✕</button></div>`).join('')}</div><button class="green w-100" style="margin-top:10px;" onclick="window._saSavePayMethod(${editIdx})">💾 Save</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>`, '520px');
  };
  window._saAddCustomFieldRow = () => { const w = $('#pm-fields-wrap'); if (w) w.insertAdjacentHTML('beforeend', `<div class="pm-field-row" style="display:flex;gap:6px;margin-bottom:6px;align-items:center;"><input class="pm-flbl custom-input m0" placeholder="Label"><input class="pm-fval custom-input m0" placeholder="Value"><button type="button" class="red btn-xs" onclick="this.parentElement.remove()">✕</button></div>`); };
  window._saSavePayMethod = async editIdx => {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {})), title = $('#pm-title').value.trim(); if (!title) return toast('Title required', 'error');
    const fields = []; $$('.pm-field-row').forEach(r => { const l = r.querySelector('.pm-flbl')?.value.trim(), v = r.querySelector('.pm-fval')?.value.trim(); if (l || v) fields.push({ label: l || 'Details', value: v || '' }); });
    const obj = { id: editIdx >= 0 ? cfg.custom_payments[editIdx].id : ('cp_' + Date.now()), scope: $('#pm-scope').value, type: $('#pm-url').value.trim() ? 'checkout_link' : 'manual', title, checkout_url: $('#pm-url').value.trim(), fields, enabled: editIdx >= 0 ? cfg.custom_payments[editIdx].enabled : true };
    cfg.custom_payments = cfg.custom_payments || []; if (editIdx >= 0) cfg.custom_payments[editIdx] = obj; else cfg.custom_payments.push(obj);
    await call('PUT', '/saas/superadmin/config', cfg); $('.modal-overlay').remove(); toast('✅ Saved!'); renderSaasPaymentsConfig();
  };
  window._saSaveSaasConfig = async () => {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    cfg.platform_url = $('#scfg-url').value.trim(); cfg.free_trial_enabled = !!$('#scfg-freetrial').checked; cfg.trial_hours = Number($('#scfg-trial').value) || 24; cfg.demo_minutes = Number($('#scfg-demo').value) || 60; cfg.log_retention_days = Number($('#scfg-logdays').value) || 30; cfg.auto_lock_expired = !!$('#scfg-autolock').checked; cfg.polar_webhook_secret = $('#scfg-psec').value.trim();
    $$('.scfg-pcur').forEach(inp => { const k = inp.dataset.key; if (cfg.pricing[k]) { cfg.pricing[k].currency = inp.value.trim(); cfg.pricing[k].price = Number(document.querySelector(`.scfg-pamt[data-key="${k}"]`).value) || 0; cfg.pricing[k].yearly_price = Number(document.querySelector(`.scfg-pyamt[data-key="${k}"]`).value) || 0; cfg.pricing[k].polar_url = document.querySelector(`.scfg-purl[data-key="${k}"]`).value.trim(); cfg.pricing[k].polar_yearly_url = document.querySelector(`.scfg-pyurl[data-key="${k}"]`).value.trim(); } });
    await call('PUT', '/saas/superadmin/config', cfg); toast('✅ Saved!');
  };
  window._saRunCleanup = async () => { toast('Cleaning...', 'info'); toast('✅ Done! ' + ((await call('POST', '/saas/superadmin/run-cleanup')).summary?.join(', ') || '')); };

  async function renderSaasBoardsAndDemo() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading...</div>';
    const d = await call('GET', '/saas/superadmin/overview'), ds = d.demoStats, dr = d.demoRow;
    b.innerHTML = `<div class="card"><h2>🧪 Live Demo Monitor</h2><p>Students: <b>${ds.students}</b> • Teachers: <b>${ds.teachers}</b> • Records: <b>${ds.records}</b></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">${dr ? `<button class="green btn-xs" onclick="window._saInspectFullSchool(${dr.id})">📋 Inspect Demo</button>` : ''}<button class="red btn-xs" onclick="call('POST','/saas/superadmin/demo-reset').then(()=>{toast('Reset!');renderSaasBoardsAndDemo();})">🔄 Reset Demo</button></div><h2>📚 Test Any Country/Board Inside Default School</h2>${d.boards.map(bd => `<div class="doc-card" style="display:block;"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;"><b style="color:var(--theme-mid);">${esc(bd.label)}</b><span class="badge info">${esc(bd.currency)} • ${esc(bd.id_label)}</span></div><div style="font-size:12px;"><b>Classes:</b> ${esc(bd.classes.join(', '))}</div><div style="font-size:12px;margin-top:3px;"><b>Exams:</b> ${esc(bd.exams.slice(0, 8).join(', '))}...</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;"><button class="green btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Admin')">👑 Admin</button><button class="btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Teacher')">👨‍🏫 Teacher</button><button class="gray btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Parent')">👨‍👩‍👧 Parent</button></div></div>`).join('')}</div>`;
  }
  window._saTestDefaultPortal = async (system_type, role) => { toast(`Opening ${role} (${system_type})...`, 'info'); const r = await call('POST', '/saas/superadmin/test-default-portal', { system_type, role }); token = r.token; sess = { role: r.role, name: r.name, id: r.id, school: r.school || 'default' }; setSchoolSlug(sess.school); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess)); await loadBgLogo(); if (role !== 'Parent') await loadAllSubjects(); if (role === 'Admin') adminPanel(); else if (role === 'Teacher') teacherPanel(); else parentPanel(); showWelcomeAnimation(role, r.name); };

  function shouldShowSaasLanding() { return !token && !(new URLSearchParams(location.search).get('school') || '').trim(); }
  function paintSaasLanding(boot) {
    const appEl = document.getElementById('app'); if (!appEl) return;
    const pricing = boot?.pricing || {}, curCountry = window._saasState.selectedCountry || 'ALL', activeKey = window._saasState.selectedPreset || 'PK_BOARDS', cycle = window._saasState.cycle || 'monthly', trialOn = !!boot?.free_trial_enabled, logoSrc = boot?.brandLogo || '/icon-192.png';
    appEl.innerHTML = `<div class="saas-page" id="saas-landing-page"><div class="saas-nav-wrap"><div class="saas-nav-inner"><div style="display:flex;align-items:center;gap:12px;"><div class="saas-logo-box"><img src="${esc(logoSrc)}" alt="SchoolField"></div><div><h2 class="m0" style="font-size:19px;color:#153324;">SchoolField Cloud</h2><small style="color:#68766B;font-weight:600;">Global School ERP + Branded Android App</small></div></div><div class="saas-nav-links"><a onclick="document.getElementById('sec-demo')?.scrollIntoView({behavior:'smooth'})">Live Demo</a><a onclick="document.getElementById('sec-features')?.scrollIntoView({behavior:'smooth'})">Features</a><a onclick="document.getElementById('sec-curriculum')?.scrollIntoView({behavior:'smooth'})">Curriculums</a><a onclick="document.getElementById('sec-pricing')?.scrollIntoView({behavior:'smooth'})">Pricing</a></div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><select id="landing-country-sel" class="custom-select m0" style="width:auto;padding:8px 34px 8px 12px;font-size:12.5px;" onchange="window._saasSwitchCountry(this.value)">${COUNTRY_PRESETS_UI.map(c => `<option value="${c.code}" ${c.code === curCountry ? 'selected' : ''}>${c.label}</option>`).join('')}</select><button class="gray btn-xs" onclick="window._saasOpenCheckStatusModal()">🔍 Order Status</button><button class="gray btn-xs" onclick="window._saasOpenClientSignIn()">🔐 Client Login</button><button class="green btn-xs" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button></div></div></div><div class="saas-wrap"><div class="saas-hero" id="sec-demo"><div class="saas-panel"><div class="saas-tag">✨ You can add your own Classes, Subjects, Exams & Grading anytime!</div><div class="saas-h1">All-in-One School ERP & Branded Android App — Built for Every Country</div><p style="color:#5B6B60;font-size:15px;margin-bottom:14px;">Dedicated isolated cloud database, custom logo Android APK & QR Code, 1-time Daily or Period/Subject attendance, 5 result & voucher templates, live Admin-Parent chat & complaints.</p><div class="saas-trust-strip"><div class="saas-trust-item"><b>100% Isolated</b><small>Dedicated Cloud DB</small></div><div class="saas-trust-item"><b>Auto .APK + QR</b><small>With Your Logo</small></div><div class="saas-trust-item"><b>5 Print Designs</b><small>Results & Vouchers</small></div><div class="saas-trust-item"><b>3 Live Portals</b><small>Admin • Teacher • Parent</small></div></div><div style="font-size:12px;font-weight:800;color:#19472F;">🧪 TRY 1-HOUR INTERACTIVE DEMO (CREATE STUDENTS, CHAT & TEST ALL 3 PORTALS):</div><div class="saas-demo-row"><button class="saas-demo-btn" onclick="window._saasDemoLogin('Admin')"><span style="font-size:22px;">👑</span><span>Admin Demo</span></button><button class="saas-demo-btn" onclick="window._saasDemoLogin('Teacher')"><span style="font-size:22px;">👨‍🏫</span><span>Teacher Demo</span></button><button class="saas-demo-btn" onclick="window._saasDemoLogin('Parent')"><span style="font-size:22px;">👨‍👩‍👧</span><span>Parent Demo</span></button></div><div id="sec-curriculum"><b style="font-size:13px;color:#153324;">🌐 Available Countries & Boards (Click to Preview):</b><div class="saas-chip-list" id="saas-board-chips"></div><div class="saas-spec-box" id="saas-preset-preview"></div></div></div><div class="saas-plan-box" id="sec-pricing"><div><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><span style="font-size:12px;font-weight:700;color:#E5C878;text-transform:uppercase;letter-spacing:1px;">Enterprise School Plan</span><div class="saas-cycle-toggle"><button type="button" class="saas-cycle-btn ${cycle === 'monthly' ? 'active' : ''}" onclick="window._saasSetCycle('monthly',this)">Monthly</button><button type="button" class="saas-cycle-btn ${cycle === 'yearly' ? 'active' : ''}" onclick="window._saasSetCycle('yearly',this)">Yearly (2 Mo Free)</button></div></div><div id="saas-price-display" style="font-size:36px;font-weight:800;color:#fff;margin:8px 0;"></div><div id="saas-plan-region-label" style="font-size:13.5px;color:#D2DDD6;margin-bottom:12px;"></div><ul class="saas-feature-ul"><li>✅ Dedicated Cloud Database & Branded Portal</li><li>✅ Custom Android .APK Built With Your School Logo</li><li>✅ Downloadable QR Code for Parents & Staff</li><li>✅ Graphical Admin Analytics & Profit/Loss Ledger</li><li>✅ Daily, Period-Wise or Subject-Wise Attendance</li><li>✅ Live Admin ↔ Parent Chat & Student Complaints</li><li>✅ 5 Result & Voucher Print Designs + School Stamp</li></ul><div class="saas-wa-notice">💬 <b>Package Payment Support:</b> Whenever you complete a package payment, please make sure to chat with our company WhatsApp at <a href="https://wa.me/923360905180" target="_blank" rel="noopener">+923360905180</a> for instant verification & priority activation!</div></div><div><button type="button" class="w-100" onclick="window._saasOpenRegisterModal('direct_buy')" style="background:linear-gradient(135deg,#E5C878,#C8A24A)!important;color:#133423!important;font-weight:800!important;margin-bottom:10px;">💎 Subscribe & Get Your App Now</button>${trialOn ? `<button type="button" class="gray w-100" onclick="window._saasOpenRegisterModal('trial')" style="margin-bottom:10px;">⏳ Start ${boot?.trial_hours || 24}-Hour Free Trial</button>` : ''}<div style="text-align:center;font-size:11.5px;color:#CBD5E1;">🔒 Verified Activation • Multi-Currency Global Checkout</div></div></div></div><div class="saas-bento" id="sec-features"><div class="saas-bento-card"><div class="saas-bento-icon">📊</div><h3 style="margin:0 0 6px;">Graphical Analytics</h3><p style="margin:0;color:#5B6B60;font-size:13px;">Real-time attendance rings, class bars, fee progress & yearly profit charts.</p></div><div class="saas-bento-card"><div class="saas-bento-icon">📱</div><h3 style="margin:0 0 6px;">Your Branded Android App</h3><p style="margin:0;color:#5B6B60;font-size:13px;">Automated APK built with your school's own name, logo & downloadable QR.</p></div><div class="saas-bento-card"><div class="saas-bento-icon">💬</div><h3 style="margin:0 0 6px;">Live Chat & Complaints</h3><p style="margin:0;color:#5B6B60;font-size:13px;">Direct messenger between Admin & Parents plus detailed student complaint tracking.</p></div><div class="saas-bento-card"><div class="saas-bento-icon">🗓️</div><h3 style="margin:0 0 6px;">Flexible Attendance</h3><p style="margin:0;color:#5B6B60;font-size:13px;">Switch between 1-time Daily, Period-wise, or Subject-wise with zero conflict.</p></div><div class="saas-bento-card"><div class="saas-bento-icon">🎨</div><h3 style="margin:0 0 6px;">5 Result & Voucher Designs</h3><p style="margin:0;color:#5B6B60;font-size:13px;">Preview & choose separate layouts for Results and Vouchers + Official School Stamp.</p></div><div class="saas-bento-card"><div class="saas-bento-icon">👨‍👩‍👧</div><h3 style="margin:0 0 6px;">Global Family Login Key</h3><p style="margin:0;color:#5B6B60;font-size:13px;">Select CNIC, Emirates ID, Parent Email, Phone, or Family ID for your country.</p></div></div><div class="saas-footer"><div>© ${new Date().getFullYear()} <b>SchoolField Cloud</b> — Global Multi-Tenant School Management SaaS</div><div>256-Bit SSL • Isolated Cloud DBs • WhatsApp: <a href="https://wa.me/923360905180" target="_blank">+923360905180</a></div></div></div></div><span onclick="showSuperAdminLogin()" style="position:fixed;bottom:8px;right:10px;opacity:.08;cursor:pointer;z-index:9999;">•</span>`;
    window._saasRenderCountryBoards(curCountry, activeKey);
  }

  async function renderSaasLandingIfNeeded(forceReload = false) {
    if (!shouldShowSaasLanding()) return;
    document.documentElement.classList.remove('saas-preboot-landing');
    let cached = null; try { cached = JSON.parse(localStorage.getItem('schoolhub_boot_cache') || 'null'); } catch (e) {}
    if (cached && !document.getElementById('saas-landing-page')) { window._saasState.bootstrap = cached; paintSaasLanding(cached); }
    const boot = await fetchSaasBootstrap(forceReload || !window._saasState.bootstrap);
    if (boot && shouldShowSaasLanding()) paintSaasLanding(boot);
  }

  window._saasSwitchCountry = code => { window._saasState.selectedCountry = code; localStorage.setItem('schoolhub_visitor_country', code); const def = COUNTRY_PRESETS_UI.find(c => c.code === code)?.defSys || 'PK_BOARDS'; window._saasState.selectedPreset = def; window._saasRenderCountryBoards(code, def); };
  window._saasRenderCountryBoards = (cc, ak) => { const boot = window._saasState.bootstrap, pricing = boot?.pricing || {}, templates = boot?.templates || {}, cb = document.getElementById('saas-board-chips'); if (cb) { let list = Object.entries(pricing); if (cc && cc !== 'ALL') { const f = list.filter(([k, p]) => cc === 'PK' ? k.startsWith('PK') : (cc === 'INTL' ? (k === 'CUSTOM' || k === 'PK_OLEVELS') : (p.country === cc || k === 'PK_OLEVELS'))); if (f.length) list = f; } cb.innerHTML = list.map(([k, p]) => `<span class="saas-chip ${k === ak ? 'active' : ''}" onclick="window._saasSelectPreset('${k}',this)">${esc(p.label)}</span>`).join(''); } window._saasRenderPresetPreview(ak, templates, pricing); };
  window._saasSetCycle = (c, btn) => { window._saasState.cycle = c; document.querySelectorAll('.saas-cycle-btn').forEach(b => b.classList.remove('active')); if (btn) btn.classList.add('active'); const b = window._saasState.bootstrap; window._saasRenderPresetPreview(window._saasState.selectedPreset, b?.templates || {}, b?.pricing || {}); };
  window._saasSelectPreset = (k, el) => { window._saasState.selectedPreset = k; document.querySelectorAll('.saas-chip').forEach(c => c.classList.remove('active')); if (el) el.classList.add('active'); const b = window._saasState.bootstrap; window._saasRenderPresetPreview(k, b?.templates || {}, b?.pricing || {}); };
  window._saasRenderPresetPreview = (k, tpls, pricing) => { const box = document.getElementById('saas-preset-preview'), pe = document.getElementById('saas-price-display'), re = document.getElementById('saas-plan-region-label'), t = tpls[k] || {}, p = pricing[k] || {}, cy = window._saasState.cycle || 'monthly', amt = cy === 'yearly' ? (p.yearly_price || (p.price || 0) * 10) : (p.price || 0); if (pe) pe.innerHTML = `${esc(p.currency || t.currency || '$')} ${Number(amt).toLocaleString()} <span style="font-size:14px;font-weight:500;color:#CBD5E1;">/ ${cy === 'yearly' ? 'year' : 'month'}</span>`; if (re) re.textContent = p.label || k; if (box) box.innerHTML = `<div><b>Classes:</b> ${esc((t.classes || []).slice(0, 7).join(', '))}${(t.classes || []).length > 7 ? '...' : ''}</div><div style="margin-top:4px;"><b>Exams:</b> ${esc((t.exams || []).slice(0, 5).join(', '))}...</div><div style="margin-top:4px;"><b>Parent Key:</b> ${esc(t.id_label || 'Family ID')} • <b>Attendance:</b> ${esc((t.attendance_mode || 'daily').toUpperCase())} • <b>Currency:</b> ${esc(t.currency || '$')}</div><div style="margin-top:6px;color:#19472F;font-weight:700;">✏️ You can add your own custom Classes, Subjects & Exams anytime!</div>`; };

  window._saasOpenClientSignIn = () => { const ls = localStorage.getItem('schoolhub_last_slug') || ''; openModalBox(`<h3 style="margin-top:0;">🔐 Client School Portal</h3><p style="font-size:12.5px;color:#64748b;">Enter your School Portal ID (or open your Android App):</p><input id="saas-client-slug" class="custom-input" value="${esc(ls && ls !== 'demo' ? ls : '')}" placeholder="School Portal ID (e.g. alfajar)"><button class="green w-100" onclick="const s=($('#saas-client-slug').value||'').trim().toLowerCase()||'default';setSchoolSlug(s);location.href='/?school='+encodeURIComponent(s);">Open Portal →</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`, '400px'); };
  window._saasOpenCheckStatusModal = (prefillRef = '') => openModalBox(`<h3 style="margin-top:0;">🔍 Check Subscription & Get App</h3><p style="font-size:12.5px;color:#64748b;">Enter Reference Code (e.g. SF-XXXX) or Portal ID & Admin Password:</p><input id="chk-ref" class="custom-input" value="${esc(prefillRef)}" placeholder="Reference Code or Portal ID"><input id="chk-pass" type="password" class="custom-input" placeholder="Admin Password"><button class="green w-100" onclick="window._saasRunStatusCheck()">Check Status →</button><div id="chk-result" style="margin-top:12px;"></div><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button>`, '440px');
  window._saasRunStatusCheck = async () => { const ref_or_slug = $('#chk-ref').value.trim(), admin_pass = $('#chk-pass').value, box = $('#chk-result'); if (!ref_or_slug || !admin_pass) return toast('Fill both fields', 'error'); try { const r = await call('POST', '/saas/check-signup-status', { ref_or_slug, admin_pass }); if (r.status === 'pending') box.innerHTML = `<div class="msg info">⏳ Reference <b>${esc(r.ref_code)}</b> (${esc(r.name)}) is under verification.</div>`; else if (r.status === 'rejected') box.innerHTML = `<div class="msg lock">❌ Request ${esc(r.ref_code)} was declined.</div>`; else box.innerHTML = `<div class="doc-card" style="display:block;border-color:#16a34a;"><b style="color:#16a34a;">✅ Verified & Active — ${esc(r.name)}</b><div style="font-size:12.5px;margin:8px 0;"><div><b>Portal URL:</b> <a href="${esc(r.portal_url)}" target="_blank">${esc(r.portal_url)}</a></div><div><b>Admin Username:</b> <code>${esc(r.admin_user)}</code></div></div><div style="text-align:center;margin:10px 0;"><img src="${esc(r.qr_url)}" style="width:110px;height:110px;border:1px solid #C8A24A;border-radius:10px;padding:4px;background:#fff;"></div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;"><a href="${esc(r.portal_url)}" class="share-btn wa" style="text-decoration:none;">🔑 Login</a>${r.apk_ready ? `<a href="${esc(r.apk_url)}" target="_blank" class="share-btn copy" style="text-decoration:none;">⬇️ .APK</a>` : `<span class="badge leave">⏳ APK Building</span>`}<a href="${esc(r.qr_url)}?download=1" download="${esc(r.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ QR PNG</a></div></div>`; } catch (e) {} };

  window._saasDemoLogin = async role => { try { toast(`Launching 1-Hour ${role} Demo...`, 'info'); const r = await call('POST', '/saas/demo-login', { role }); token = r.token; sess = { role: r.role, name: r.name, id: r.id, school: 'demo' }; setSchoolSlug('demo'); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess)); sessionStorage.setItem('demo_expires_at', String(r.demoExpiresAt || (Date.now() + 3600000))); await loadBgLogo(); if (role !== 'Parent') await loadAllSubjects(); if (role === 'Admin') adminPanel(); else if (role === 'Teacher') teacherPanel(); else parentPanel(); showWelcomeAnimation(role, r.name); } catch (e) {} };

  window._saasOpenRegisterModal = async (mode = 'direct_buy') => {
    const boot = await fetchSaasBootstrap(true); if (mode === 'trial' && !boot?.free_trial_enabled) mode = 'direct_buy';
    const pricing = boot?.pricing || {}, sel = window._saasState.selectedPreset || 'PK_BOARDS', cycle = window._saasState.cycle || 'monthly', isBuy = mode === 'direct_buy';
    openModalBox(`<h3 style="margin-top:0;">${isBuy ? '💎 Subscribe & Create Your Branded App' : `⏳ Start ${boot?.trial_hours || 24}-Hour Free Trial`}</h3><div class="msg info" style="font-size:12px;">✨ Upload your school logo so your custom Android .APK builds with your branding!</div><div class="row" style="margin-bottom:0;"><div><label>Country & Board</label><select id="sreg-sys" class="custom-select" onchange="window._saasRefreshModalCheckout()">${Object.entries(pricing).map(([k, p]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}</select></div>${isBuy ? `<div><label>Billing Plan</label><select id="sreg-cycle" class="custom-select" onchange="window._saasRefreshModalCheckout()"><option value="monthly" ${cycle === 'monthly' ? 'selected' : ''}>1 Month Plan</option><option value="yearly" ${cycle === 'yearly' ? 'selected' : ''}>1 Year Plan</option></select></div>` : ''}</div><input id="sreg-name" class="custom-input" placeholder="School / Academy Name" oninput="if(!$('#sreg-slug').dataset.ed)$('#sreg-slug').value=this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')"><div class="row" style="margin-bottom:0;"><input id="sreg-slug" class="custom-input" placeholder="Portal ID (e.g. oakridge)" oninput="this.dataset.ed='1'"><div><label style="font-size:11px;margin-bottom:2px;">School Logo (App Icon)</label><input id="sreg-logo" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;"></div></div><div class="row" style="margin-bottom:0;"><input id="sreg-phone" class="custom-input" placeholder="WhatsApp / Phone"><input id="sreg-email" class="custom-input" placeholder="Admin Email"></div><input id="sreg-aname" class="custom-input" placeholder="Principal / Admin Full Name"><div class="row" style="margin-bottom:0;"><input id="sreg-auser" class="custom-input" placeholder="Admin Username"><input id="sreg-apass" type="password" class="custom-input" placeholder="Admin Password (6+ chars)"></div>${isBuy ? `<div id="sreg-checkout-box" style="margin:10px 0;">Loading payment options...</div><div class="row" style="margin-bottom:0;"><select id="sreg-pay-method" class="custom-select" onchange="window._saasToggleProofReq()"><option>Transfer</option></select><input id="sreg-trx" class="custom-input" placeholder="Transaction ID / Reference #"></div><div id="sreg-proof-wrap"><label style="font-size:11.5px;">📸 Payment Screenshot (Required for Binance / EasyPaisa / JazzCash / Bank):</label><input id="sreg-proof" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input" style="padding:7px;"></div>` : ''}<div id="sreg-err" style="display:none;background:#FEF2F2;color:#991B1B;border:1px solid #FECACA;padding:8px 12px;border-radius:10px;font-size:12.5px;margin-bottom:10px;"></div><button type="button" class="green w-100" onclick="window._saasSubmitRegister(this,'${mode}')">${isBuy ? '🔒 Submit for Verification & App Build' : '⏳ Launch Trial'}</button><button type="button" class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`, '560px');
    if (isBuy) window._saasRefreshModalCheckout();
  };
  window._saasToggleProofReq = () => { const pm = ($('#sreg-pay-method')?.value || '').toLowerCase(), w = $('#sreg-proof-wrap'); if (w) w.style.display = (pm.includes('polar') || pm.includes('paddle') || pm.includes('card')) ? 'none' : 'block'; };
  window._saasRefreshModalCheckout = async () => { const sys = $('#sreg-sys')?.value || 'PK_BOARDS', cycle = $('#sreg-cycle')?.value || 'monthly', box = $('#sreg-checkout-box'), selPay = $('#sreg-pay-method'); if (!box) return; const d = await call('GET', `/saas/checkout-methods?system_type=${encodeURIComponent(sys)}`, undefined, true).catch(() => null); if (d) { box.innerHTML = buildDynamicMethodsHtml(d.methods, d.pricing, $('#sreg-slug')?.value || '', '', cycle); if (selPay) { const opts = [...(d.methods || []).map(m => m.title)]; if (d.pricing?.polar_url || d.pricing?.polar_yearly_url) opts.unshift('Card (Polar.sh Auto)'); selPay.innerHTML = opts.map(o => `<option>${esc(o)}</option>`).join('') || '<option>Transfer</option>'; window._saasToggleProofReq(); } } };
  function readLogoDataUrl(file) { return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = e => res(e.target.result); fr.onerror = () => rej(new Error('Failed to read image')); fr.readAsDataURL(file); }); }

  window._saasSubmitRegister = async (btn, mode = 'direct_buy') => {
    const errBox = $('#sreg-err'), showErr = msg => { if (errBox) { errBox.style.display = 'block'; errBox.textContent = '⚠️ ' + msg; } toast(msg, 'error'); };
    if (errBox) errBox.style.display = 'none';
    try {
      const file = $('#sreg-logo')?.files?.[0], pFile = $('#sreg-proof')?.files?.[0]; let logo = '', proof_image = '';
      if (file) { if (file.size > 2 * 1024 * 1024) return showErr('Logo must be under 2MB'); logo = await readLogoDataUrl(file); }
      const pay_method = $('#sreg-pay-method')?.value || '', pmLow = pay_method.toLowerCase(), isAuto = pmLow.includes('polar') || pmLow.includes('paddle') || pmLow.includes('card');
      if (mode === 'direct_buy' && !isAuto && !pFile) return showErr('Payment Screenshot is required for Binance / EasyPaisa / JazzCash / Bank!');
      if (pFile) { if (pFile.size > 2 * 1024 * 1024) return showErr('Screenshot max 2MB'); proof_image = await readLogoDataUrl(pFile); }
      const payload = { mode, billing_cycle: $('#sreg-cycle')?.value || 'monthly', system_type: $('#sreg-sys').value, name: $('#sreg-name').value.trim(), slug: $('#sreg-slug').value.trim(), phone: $('#sreg-phone').value.trim(), email: $('#sreg-email').value.trim(), logo, proof_image, admin_name: $('#sreg-aname').value.trim(), admin_user: $('#sreg-auser').value.trim(), admin_pass: $('#sreg-apass').value, pay_method, trx_id: $('#sreg-trx')?.value.trim() || '' };
      if (!payload.name || !payload.slug || !payload.admin_user || payload.admin_pass.length < 6) return showErr('Fill School Name, Portal ID, Username & 6+ char Password');
      if (mode === 'direct_buy' && !isAuto && !payload.trx_id) return showErr('Enter Transaction ID / Reference #');
      btn.disabled = true; btn.textContent = '⏳ Securing Request...';
      const r = await call('POST', '/saas/register-school', payload);
      if (r.pendingVerification) {
        const payHref = r.checkout_url ? (r.checkout_url + (r.checkout_url.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(r.slug)}&metadata[ref_code]=${encodeURIComponent(r.ref_code)}&metadata[billing_cycle]=${r.billing_cycle}`) : '';
        openModalBox(`<div style="text-align:center;"><h2 style="color:#19472F;margin:0 0 8px;">⏳ Submitted for Payment Verification</h2><p style="font-size:13px;color:#64748b;">Your Cloud Portal & Branded Android APK unlock once verified. Please message our WhatsApp <b>+923360905180</b> for priority activation.</p><div style="background:#FAF5E8;border:1.5px solid #C8A24A;border-radius:12px;padding:12px;margin:12px 0;font-size:13px;"><div><b>Reference Code:</b> <code>${esc(r.ref_code)}</code></div><div><b>Portal ID:</b> <code>${esc(r.slug)}</code></div><div><b>Amount:</b> ${esc(r.currency)} ${r.amount} (${esc(r.billing_cycle)})</div></div>${payHref ? `<a href="${esc(payHref)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💳 Complete Instant Checkout →</a>` : ''}<a href="https://wa.me/923360905180?text=${encodeURIComponent(`Hello SchoolField! I just paid for ${r.slug} (Ref: ${r.ref_code}). Please verify.`)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💬 Chat on WhatsApp (+923360905180)</a><button class="green w-100" onclick="window._saasOpenCheckStatusModal('${esc(r.ref_code)}')">🔍 Check Activation Status & Download App</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button></div>`, '460px');
        return;
      }
      $('.modal-overlay')?.remove(); token = r.token; sess = { role: 'Admin', name: r.name, id: r.id, school: r.school };
      setSchoolSlug(r.school); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess));
      await loadBgLogo(); await loadAllSubjects(); adminPanel(); showWelcomeAnimation('Admin', r.name); toast('🎉 Trial Active!');
    } catch (e) { showErr((e && e.error) || (e && e.message) || 'Submission failed'); btn.disabled = false; btn.textContent = mode === 'direct_buy' ? '🔒 Submit for Verification & App Build' : '⏳ Launch Trial'; }
  };

  const _origShowLogin = window.showLogin;
  window.showLogin = async function () {
    if (shouldShowSaasLanding()) { loadUserTheme(); return renderSaasLandingIfNeeded(true); }
    document.documentElement.classList.remove('saas-preboot-landing');
    if (typeof _origShowLogin === 'function') await _origShowLogin();
    await fetchSaasBootstrap(true); localizeVisibleUi();
  };

  new MutationObserver(() => {
    patchFinanceDelete(); enhanceAllPortalsSidebars(); enhanceSuperAdmin(); renderTopBars(); localizeVisibleUi(); injectAttendanceModeControl();
    if (shouldShowSaasLanding() && document.querySelector('.login-card') && !document.getElementById('saas-landing-page')) renderSaasLandingIfNeeded();
  }).observe(document.body, { childList: true, subtree: true });

  if (shouldShowSaasLanding()) renderSaasLandingIfNeeded(true);
  else {
    document.documentElement.classList.remove('saas-preboot-landing');
    setTimeout(async () => { await fetchSaasBootstrap(true); patchFinanceDelete(); enhanceAllPortalsSidebars(); enhanceSuperAdmin(); renderTopBars(); localizeVisibleUi(); injectAttendanceModeControl(); pollPortalAlerts(); }, 40);
  }
})();