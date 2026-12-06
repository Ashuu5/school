// SCHOOLFIELD SAAS: GLASS PC HUB + CHROME HELLO ROBOT + INTERCOM CHAT + 6M PLAN + MEDIA + PASSWORD VAULT
(function () {
  const _hasSchoolParam = !!(new URLSearchParams(location.search).get('school') || '').trim();
  if (!sessionStorage.getItem('token') && !_hasSchoolParam) document.documentElement.classList.add('saas-preboot-landing');

  const PC_HUB_LOOKS = [
    { id: 'real-glass', name: '💎 Real Crystal Glass' },
    { id: 'liquid-chrome', name: '🪞 Liquid Chrome Gloss' },
    { id: 'royal-velvet', name: '👑 Royal Smoked Glass' },
    { id: 'aurora-pearl', name: '✨ Aurora Pearl Gloss' }
  ];
  const RESULT_DESIGNS = [
    { id: 'classic-royal', name: '👑 1. Royal Academic' },
    { id: 'modern-dashboard', name: '📊 2. Modern Scoreboard Card' },
    { id: 'board-transcript', name: '📜 3. Official Board Transcript' },
    { id: 'certificate-ribbon', name: '🏆 4. Gold Certificate Award' },
    { id: 'minimal-grid', name: '📄 5. Executive Swiss Minimal' }
  ];
  const VOUCHER_DESIGNS = [
    { id: 'classic-official', name: '🧾 1. Classic Official' },
    { id: 'modern-invoice', name: '💎 2. Modern Split Invoice' },
    { id: 'strip-express', name: '⚡ 3. Express Compact Slip' },
    { id: 'gold-challan', name: '🏆 4. Gold Framed Challan' },
    { id: 'corporate-clean', name: '📄 5. Corporate Monochrome' }
  ];
  const LOGIN_KEY_TYPES = [
    { id: 'cnic', label: '🇵🇰 Parent CNIC (13 Digits)' },
    { id: 'national_id', label: '🇦🇪 Emirates ID / Iqama / National ID' },
    { id: 'email', label: '📧 Parent Email Address' },
    { id: 'phone', label: '📱 Parent Mobile / Phone Number' },
    { id: 'family_id', label: '👨‍👩‍👧 Family ID / Guardian Code' }
  ];

  const FALLBACK_BOOT = {
    brandLogo: '/icon-192.png', free_trial_enabled: false, trial_hours: 24, demo_minutes: 60, activeSchoolsCount: 1, media: [],
    pricing: {
      PK_BOARDS: { label: 'Pakistan (Matric / FSc Boards)', country: 'PK', currency: 'Rs.', price: 4000, six_month_price: 21000, yearly_price: 40000, checkout_mode: 'manual' },
      PK_OLEVELS: { label: 'Cambridge O & A Levels', country: 'PK', currency: 'Rs.', price: 6000, six_month_price: 32000, yearly_price: 60000, checkout_mode: 'both' },
      US_K12: { label: 'USA (K-12 System)', country: 'US', currency: '$', price: 39, six_month_price: 210, yearly_price: 390, checkout_mode: 'both' },
      ME_INTL: { label: 'Middle East (UAE / KSA / Qatar)', country: 'ME', currency: 'AED', price: 149, six_month_price: 799, yearly_price: 1490, checkout_mode: 'both' },
      UK_GCSE: { label: 'United Kingdom (GCSE / A-Level)', country: 'UK', currency: '£', price: 35, six_month_price: 189, yearly_price: 350, checkout_mode: 'both' },
      IN_CBSE: { label: 'India (CBSE / ICSE)', country: 'IN', currency: '₹', price: 1999, six_month_price: 10999, yearly_price: 19990, checkout_mode: 'both' },
      CUSTOM: { label: 'Global / Custom Academy', country: 'INTL', currency: '$', price: 29, six_month_price: 159, yearly_price: 290, checkout_mode: 'both' }
    },
    templates: {
      PK_BOARDS: { country: 'PK', currency: 'Rs.', id_label: 'Parent CNIC', attendance_mode: 'daily', classes: ['Playgroup','Nursery','Prep','1','2','3','4','5','6','7','8','9','10','11','12'], exams: ['1st Term','2nd Term','3rd Term','Annual Board Exam'] },
      PK_OLEVELS: { country: 'PK', currency: 'Rs.', id_label: 'Parent CNIC / Family ID', attendance_mode: 'subject', classes: ['Pre-O','O-Level I','O-Level II','O-Level III','AS Level','A2 Level'], exams: ['1st Term','Mid-Term','Send-Up','CAIE O/A-Level'] },
      US_K12: { country: 'US', currency: '$', id_label: 'Parent Email / Family ID', attendance_mode: 'period', classes: ['Pre-K','Kindergarten','Grade 1','Grade 5','Grade 8','Grade 12'], exams: ['Quarter 1-4','Mid-Term','Final Exam','SAT/AP Prep'] },
      ME_INTL: { country: 'ME', currency: 'AED', id_label: 'Emirates ID / Iqama', attendance_mode: 'daily', classes: ['KG 1','KG 2','Grade 1','Grade 6','Grade 10','Grade 12'], exams: ['Term 1-3','Ministry Final Exam','EmSAT'] },
      UK_GCSE: { country: 'UK', currency: '£', id_label: 'Parent Phone / UPN', attendance_mode: 'period', classes: ['Reception','Year 1','Year 6','Year 11','Year 13'], exams: ['Autumn/Spring/Summer Term','GCSE / A-Level'] },
      IN_CBSE: { country: 'IN', currency: '₹', id_label: 'Parent Phone / Aadhaar', attendance_mode: 'daily', classes: ['Nursery','LKG','UKG','Class 1','Class 10','Class 12'], exams: ['Periodic Test','Half-Yearly','Annual','CBSE Board'] },
      CUSTOM: { country: 'INTL', currency: '$', id_label: 'Parent Family ID', attendance_mode: 'daily', classes: ['Grade 1','Grade 5','Grade 10','Grade 12'], exams: ['Term 1-2','Mid-Term','Final Exam'] }
    }
  };

  const TEMPLATE_PRINT_CSS = `
    .sh-dark-meta, .sh-dark-meta *, #print-result-area h2, #print-result-area h3, #print-result-area div, #print-result-area td, #print-result-area th { color: #0F172A !important; }
    .sh-dark-meta { font-weight: 700 !important; opacity: 1 !important; font-size: 14.5px !important; }
    .sh-auth-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin-top: 22px; padding: 0 14px; }
    .sh-auth-box { text-align: center; min-width: 145px; }
    .sh-auth-img { max-width: 125px; max-height: 68px; object-fit: contain; display: block; margin: 0 auto 4px; }
    .sh-auth-line { border-top: 1.5px solid #0F172A; padding-top: 4px; font-size: 11.5px; font-weight: 700; color: #0F172A !important; }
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
    .rtpl-board-transcript { border: 3px solid #1E293B; padding: 20px; background: #fff; }
    .rtpl-board-transcript .sh-rtpl-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; border: 1.5px solid #1E293B; padding: 10px 14px; margin-bottom: 14px; font-size: 13px; background: #F8FAFC; }
    .rtpl-board-transcript th { background: #1E293B !important; color: #fff !important; text-transform: uppercase; font-size: 11px; }
    .rtpl-certificate-ribbon { border: 4px double #C8A24A; box-shadow: 0 0 0 5px #FFFDF8, 0 0 0 7px #C8A24A; border-radius: 14px; padding: 22px; background: #FFFDF9; }
    .rtpl-certificate-ribbon .sh-ribbon-title { background: linear-gradient(90deg, #19472F, #C8A24A, #19472F); color: #fff !important; padding: 8px 18px; border-radius: 50px; display: inline-block; font-weight: 800; letter-spacing: 1px; margin: 8px 0; }
    .rtpl-certificate-ribbon .sh-grade-shield { display: inline-flex; align-items: center; justify-content: center; width: 60px; height: 60px; border-radius: 50%; border: 3px solid #C8A24A; background: #19472F; color: #F5DF98 !important; font-size: 20px; font-weight: 900; }
    .rtpl-certificate-ribbon th { background: #19472F !important; color: #F5DF98 !important; }
    .rtpl-minimal-grid { border: 1.5px solid #0F172A; padding: 18px; background: #fff; }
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
      #admin-pc-topbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; background: linear-gradient(135deg, rgba(255,255,255,0.16), rgba(0,0,0,0.18)), linear-gradient(135deg, var(--theme-light), var(--theme-dark)); color: #FBF7EE; border: 1.5px solid rgba(229,200,120,0.75); border-radius: 20px; padding: 12px 20px; margin-bottom: 16px; backdrop-filter: blur(16px); box-shadow: 0 14px 32px var(--theme-shadow), inset 0 1px 1px rgba(255,255,255,0.35); position: relative; z-index: 50; }
      .pc-theme-menu { position: absolute; right: 0; top: calc(100% + 8px); width: 220px; background: #FFFDF9; border: 1.5px solid #C8A24A; border-radius: 16px; padding: 8px; box-shadow: 0 18px 40px rgba(0,0,0,0.28); display: none; flex-direction: column; gap: 4px; max-height: 340px; overflow-y: auto; z-index: 99999; }
      .pc-theme-menu.open { display: flex; }
      .pc-hub-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(185px, 1fr)); gap: 16px; margin-bottom: 22px; }
      .pc-hub-card { position: relative; overflow: hidden; cursor: pointer; border-radius: 20px; padding: 20px 14px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px; transition: all .25s ease; background: linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.48) 55%, var(--theme-tint) 120%); backdrop-filter: blur(18px) saturate(180%); -webkit-backdrop-filter: blur(18px) saturate(180%); border: 1.5px solid rgba(255,255,255,0.92); box-shadow: 0 14px 30px rgba(15,23,42,0.08), inset 0 2px 2px rgba(255,255,255,0.95), inset 0 -2px 6px rgba(0,0,0,0.05); }
      .pc-hub-card::after { content: ""; position: absolute; top: -50%; left: -40%; width: 70%; height: 180%; background: linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.55) 50%, transparent 60%); transform: rotate(12deg); pointer-events: none; transition: left .4s ease; }
      .pc-hub-card:hover { transform: translateY(-4px) scale(1.015); border-color: #C8A24A; box-shadow: 0 20px 38px var(--theme-shadow), inset 0 2px 3px #fff; }
      .pc-hub-card:hover::after { left: 110%; }
      .pc-hub-icon { width: 52px; height: 52px; border-radius: 16px; background: linear-gradient(145deg, var(--theme-light), var(--theme-dark)); color: #FBF7EE; display: flex; align-items: center; justify-content: center; font-size: 24px; border: 1.5px solid rgba(229,200,120,0.8); box-shadow: 0 8px 18px var(--theme-shadow), inset 0 2px 2px rgba(255,255,255,0.35); }
      .pc-hub-title { font-weight: 700; font-size: 13.5px; color: var(--theme-text); }
      .pc-hub-badge { position: absolute; top: 10px; right: 10px; background: #dc2626; color: #fff; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 20px; }
      [data-pclook="liquid-chrome"] .pc-hub-card { background: linear-gradient(180deg, rgba(255,255,255,0.95) 0%, var(--theme-tint) 49%, rgba(255,255,255,0.82) 51%, #fff 100%) !important; border: 1.5px solid var(--gold-primary) !important; }
      [data-pclook="royal-velvet"] .pc-hub-card { background: linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(0,0,0,0.22) 100%), linear-gradient(145deg, var(--theme-light), var(--theme-dark)) !important; border: 1.5px solid rgba(229,200,120,0.65) !important; }
      [data-pclook="royal-velvet"] .pc-hub-title { color: #FBF7EE !important; }
      [data-pclook="royal-velvet"] .pc-hub-icon { background: rgba(255,255,255,0.14) !important; }
      [data-pclook="aurora-pearl"] .pc-hub-card { background: linear-gradient(135deg, rgba(255,255,255,0.92), var(--theme-tint) 70%, #FAF0DC 120%) !important; border: 1.5px solid rgba(255,255,255,0.95) !important; }
      .pc-uni-search-results { background: #FFFDF9; border: 1.5px solid #C8A24A; border-radius: 16px; padding: 14px; margin-bottom: 16px; box-shadow: 0 12px 30px rgba(0,0,0,0.10); }
      .scfg-pmode { min-width: 120px !important; } .scfg-pcur { min-width: 70px !important; } .scfg-pamt, .scfg-p6amt, .scfg-pyamt { min-width: 90px !important; }

      /* Persistent Mobile Notification Stack */
      #sh-notif-stack { position: fixed; top: 14px; right: 14px; z-index: 9999998; display: flex; flex-direction: column; gap: 10px; max-width: 340px; width: calc(100vw - 28px); pointer-events: none; }
      .sh-mob-notif { pointer-events: auto; background: linear-gradient(135deg, #0F172A, #1E293B); color: #F8FAFC; border: 1.5px solid #C8A24A; border-radius: 16px; padding: 12px 14px; box-shadow: 0 16px 36px rgba(0,0,0,0.35); display: flex; gap: 10px; align-items: flex-start; animation: saasFadeUp .25s ease; }
      .sh-mob-notif-close { width: 24px !important; height: 24px !important; min-width: 24px !important; padding: 0 !important; margin: 0 !important; border-radius: 50% !important; background: rgba(255,255,255,0.16) !important; border: none !important; color: #fff !important; font-size: 12px !important; flex-shrink: 0; }

      /* Landing + Sections */
      @keyframes saasFadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes saasFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
      @keyframes robotWave { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-6px) rotate(4deg); } }
      .saas-page { width: 100%; min-height: 100vh; position: relative; z-index: 2; background: radial-gradient(circle at 8% 8%, #DFF0E4 0%, transparent 38%), radial-gradient(circle at 92% 14%, #F3E8CE 0%, transparent 40%), #F7F1E3; animation: saasFadeUp .3s ease; }
      .saas-nav-wrap { position: sticky; top: 0; z-index: 999; background: rgba(255,253,248,0.93); backdrop-filter: blur(12px); border-bottom: 1px solid #EAE0C8; padding: 12px 26px; }
      .saas-nav-inner { max-width: 1420px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
      .saas-nav-links { display: flex; gap: 16px; align-items: center; font-size: 13px; font-weight: 700; color: #19472F; }
      .saas-nav-links a { color: #19472F; text-decoration: none; cursor: pointer; }
      @media (max-width: 960px) { .saas-nav-links { display: none; } .saas-nav-wrap { padding: 10px 14px; } }
      .saas-wrap { max-width: 1420px; margin: 0 auto; padding: 26px 24px 60px; }
      @media (max-width: 700px) { .saas-wrap { padding: 14px 12px 44px; } }
      .saas-logo-box { width: 46px; height: 46px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #fff; border: 2px solid #C8A24A; overflow: hidden; padding: 3px; animation: saasFloat 3.5s ease-in-out infinite; }
      .saas-logo-box img { width: 100%; height: 100%; object-fit: contain; border-radius: 50%; }
      .saas-hero { display: grid; grid-template-columns: 1.25fr 0.85fr; gap: 24px; align-items: stretch; margin-bottom: 30px; }
      @media (max-width: 980px) { .saas-hero { grid-template-columns: 1fr; } }
      .saas-panel { background: #FFFDF9; border: 1px solid #EAE0C8; border-radius: 24px; padding: 28px; box-shadow: 0 20px 46px rgba(19,52,35,0.08); }
      @media (max-width: 600px) { .saas-panel { padding: 18px; } }
      .saas-tag { display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 50px; background: #E1EFE4; border: 1px solid #C8A24A; color: #19472F; font-size: 12px; font-weight: 700; margin-bottom: 12px; }
      .saas-h1 { font-size: 34px; line-height: 1.18; font-weight: 800; color: #153324; margin-bottom: 10px; }
      @media (max-width: 700px) { .saas-h1 { font-size: 24px; } }
      .saas-demo-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 12px 0 18px; }
      @media (max-width: 540px) { .saas-demo-row { grid-template-columns: 1fr; } }
      .saas-demo-btn { padding: 13px 10px !important; border-radius: 15px !important; flex-direction: column; gap: 4px !important; font-size: 13px !important; }
      .saas-chip-list { display: flex; flex-wrap: wrap; gap: 7px; margin: 10px 0 12px; }
      .saas-chip { padding: 7px 13px; border-radius: 50px; border: 1.5px solid #DCD2BC; background: #fff; font-size: 12px; font-weight: 700; cursor: pointer; color: #153324; transition: all .2s; }
      .saas-chip.active { background: #19472F; color: #FBF7EE; border-color: #C8A24A; }
      .saas-spec-box { background: #FAF6EC; border: 1px solid #E2D9C2; border-radius: 16px; padding: 14px; font-size: 12.5px; color: #153324; }
      .saas-plan-box { background: linear-gradient(155deg, #19472F 0%, #0A2014 100%); color: #FBF7EE; border: 2px solid #C8A24A; border-radius: 24px; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 24px 52px rgba(19,52,35,0.24); }
      .saas-cycle-toggle { display: inline-flex; background: rgba(255,255,255,0.12); border: 1px solid rgba(229,200,120,0.45); border-radius: 50px; padding: 4px; gap: 4px; }
      .saas-cycle-btn { padding: 6px 12px !important; border-radius: 50px !important; font-size: 11.5px !important; background: transparent !important; border: none !important; box-shadow: none !important; color: #E2ECE6 !important; text-shadow: none !important; }
      .saas-cycle-btn.active { background: #C8A24A !important; color: #133423 !important; font-weight: 800 !important; }
      .saas-wa-notice { background: rgba(37,211,102,0.16); border: 1px solid #25D366; border-radius: 14px; padding: 10px 12px; font-size: 12px; color: #ECFDF5; margin: 10px 0 12px; line-height: 1.5; }
      .saas-wa-notice a { color: #86EFAC; font-weight: 800; }
      .pkg-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-bottom: 34px; }
      .pkg-card { background: #FFFDF9; border: 1.5px solid #EAE0C8; border-radius: 20px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 10px 26px rgba(19,52,35,0.06); }
      .showcase-box { background: #FFFDF9; border: 1.5px solid #EAE0C8; border-radius: 24px; padding: 26px; margin-bottom: 32px; box-shadow: 0 16px 38px rgba(19,52,35,0.07); }
      .frame-pc { max-width: 960px; margin: 0 auto; border: 8px solid #1E293B; border-radius: 18px; background: #0F172A; overflow: hidden; box-shadow: 0 24px 50px rgba(0,0,0,0.22); }
      .frame-pc-bar { background: #1E293B; padding: 8px 14px; display: flex; align-items: center; gap: 6px; }
      .frame-pc-dot { width: 10px; height: 10px; border-radius: 50%; background: #64748B; }
      .frame-mobile { max-width: 330px; margin: 0 auto; border: 10px solid #0F172A; border-radius: 34px; background: #0F172A; overflow: hidden; box-shadow: 0 24px 50px rgba(0,0,0,0.28); }
      .frame-mobile-notch { width: 110px; height: 18px; background: #0F172A; margin: 0 auto; border-radius: 0 0 12px 12px; }
      .media-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; padding: 16px; background: #F8FAFC; }
      .media-item { background: #fff; border: 1px solid #E2E8F0; border-radius: 14px; overflow: hidden; padding: 10px; text-align: center; }
      .media-item img, .media-item video, .media-item iframe { width: 100%; border-radius: 10px; max-height: 280px; object-fit: contain; background: #000; }
      .portal-funcs-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-bottom: 32px; }
      @media (max-width: 920px) { .portal-funcs-grid { grid-template-columns: 1fr; } }
      .portal-func-col { background: #FFFDF9; border: 1.5px solid #EAE0C8; border-radius: 22px; padding: 22px; box-shadow: 0 10px 26px rgba(19,52,35,0.05); }
      .portal-func-col ul { padding-left: 18px; margin: 10px 0 0; font-size: 13px; color: #334155; line-height: 1.75; }
      .contact-band { background: linear-gradient(135deg, #19472F, #0F2E1E); color: #FBF7EE; border: 2px solid #C8A24A; border-radius: 24px; padding: 28px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 18px; margin-bottom: 24px; }
      .contact-band h2 { color: #F5DF98 !important; margin: 0 0 6px !important; }

      /* Modern Glass Intercom Chat Interface (Replaces WhatsApp style!) */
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

      .chat-shell { display: grid; grid-template-columns: 295px 1fr; gap: 14px; height: 540px; }
      @media (max-width: 820px) { .chat-shell { grid-template-columns: 1fr; height: auto; } }
      .chat-sidebar { border: 1.5px solid #E2E8F0; border-radius: 18px; padding: 10px; background: #F8FAFC; overflow-y: auto; max-height: 540px; }
      .chat-contact { padding: 10px 12px; border-radius: 14px; cursor: pointer; margin-bottom: 6px; border: 1px solid #E2E8F0; background: #fff; display: flex; align-items: center; gap: 10px; transition: all .15s; }
      .chat-contact.active { background: #EEF2FF; border-color: #4F46E5; box-shadow: 0 4px 12px rgba(79,70,229,0.12); }
      .chat-avatar { width: 38px; height: 38px; border-radius: 12px; background: linear-gradient(135deg, #1E293B, #0F172A); color: #F5DF98; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px; flex-shrink: 0; border: 1px solid #C8A24A; }
      .chat-unread-pill { background: #EF4444; color: #fff; font-size: 11px; font-weight: 800; min-width: 22px; height: 22px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; padding: 0 5px; margin-left: auto; }
      .chat-window { display: flex; flex-direction: column; border: 1.5px solid #CBD5E1; border-radius: 18px; background: #FFFFFF; overflow: hidden; height: 540px; box-shadow: 0 12px 30px rgba(15,23,42,0.08); }
      .chat-win-head { padding: 13px 16px; background: linear-gradient(135deg, #0F172A, #1E293B); color: #F8FAFC; font-weight: 700; display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #C8A24A; }
      .chat-messages { flex: 1; padding: 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; background: linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%); }
      .chat-bubble { max-width: 78%; padding: 10px 14px; border-radius: 16px; font-size: 13.5px; line-height: 1.45; box-shadow: 0 4px 12px rgba(15,23,42,0.06); }
      .chat-bubble.mine { align-self: flex-end; background: linear-gradient(135deg, var(--theme-light), var(--theme-dark)); color: #FBF7EE; border-bottom-right-radius: 4px; }
      .chat-bubble.theirs { align-self: flex-start; background: #FFFFFF; border: 1px solid #E2E8F0; color: #0F172A; border-bottom-left-radius: 4px; }
      .chat-bubble.sys { align-self: center; background: #FEF2F2; border: 1px solid #FECACA; color: #991B1B; font-size: 12px; max-width: 92%; }
      .chat-meta { font-size: 10px; opacity: .78; margin-top: 4px; text-align: right; display: flex; justify-content: flex-end; gap: 4px; align-items: center; }
      .chat-tick-read { color: #38BDF8; font-weight: 900; }
      .chat-input-bar { display: flex; gap: 8px; padding: 10px 12px; background: #FFFFFF; border-top: 1px solid #E2E8F0; align-items: center; }

      /* Chrome Futuristic "HELLO" Robot Support Widget */
      #sh-robot-wrap { position: fixed; right: 18px; bottom: 18px; z-index: 99990; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
      .ep-robot-btn { width: 72px !important; height: 72px !important; padding: 0 !important; border-radius: 50% !important; background: radial-gradient(circle at 30% 25%, #FFFFFF, #CBD5E1 60%, #64748B) !important; border: 2.5px solid #C8A24A !important; box-shadow: 0 14px 32px rgba(15,23,42,0.35) !important; animation: robotWave 2.6s ease-in-out infinite; position: relative; }
      .ep-robot-badge { position: absolute; top: -4px; right: -4px; background: #EF4444; color: #fff; font-size: 11px; font-weight: 800; min-width: 22px; height: 22px; border-radius: 50%; display: none; align-items: center; justify-content: center; border: 2px solid #fff; }
      .ep-robot-drawer { width: 355px; max-width: calc(100vw - 24px); height: 470px; background: #FFFFFF; border: 2px solid #1E293B; border-radius: 22px; box-shadow: 0 24px 60px rgba(15,23,42,0.34); display: none; flex-direction: column; overflow: hidden; }
      .ep-robot-drawer.open { display: flex; animation: saasFadeUp .2s ease; }

      .sa-hero-head { background: linear-gradient(135deg, var(--theme-dark), var(--theme-mid)); color: #FBF7EE; border-radius: 18px; padding: 18px 22px; margin-bottom: 16px; border: 1.5px solid #C8A24A; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
      .sa-hero-head h2 { color: #F5DF98 !important; margin: 0 0 4px !important; }
      .demo-timer-bar, .default-board-bar { position: sticky; top: 0; z-index: 9998; margin-bottom: 14px; background: linear-gradient(90deg, var(--theme-dark), var(--theme-mid)); color: #FBF7EE; border: 1.5px solid var(--gold-primary); border-radius: 14px; padding: 10px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
    `;
    document.head.appendChild(st);
  }

  const COUNTRY_PRESETS_UI = [
    { code: 'ALL', label: '🌐 All Countries & Boards', defSys: 'PK_BOARDS' }, { code: 'PK', label: '🇵🇰 Pakistan', defSys: 'PK_BOARDS' },
    { code: 'US', label: '🇺🇸 United States', defSys: 'US_K12' }, { code: 'ME', label: '🇦🇪 Middle East (UAE/KSA)', defSys: 'ME_INTL' },
    { code: 'UK', label: '🇬🇧 United Kingdom', defSys: 'UK_GCSE' }, { code: 'IN', label: '🇮🇳 India', defSys: 'IN_CBSE' }, { code: 'INTL', label: '🌍 Global', defSys: 'CUSTOM' }
  ];
  const initC = localStorage.getItem('schoolhub_visitor_country') || 'ALL';
  window._saasState = { bootstrap: FALLBACK_BOOT, schoolMeta: null, selectedCountry: initC, selectedPreset: COUNTRY_PRESETS_UI.find(c => c.code === initC)?.defSys || 'PK_BOARDS', cycle: 'monthly', viewDevice: 'pc', alerts: { latestChatId: 0, latestCompId: 0, openCompCount: 0, latestSupportId: 0, latestBroadcastId: 0, unreadChats: 0, unreadSupport: 0 } };

  const getActiveCurrency = () => window._saasState.schoolMeta?.currency || window.schoolData?.currency || 'Rs.';
  const getActiveCountry = () => window._saasState.schoolMeta?.country || 'PK';
  const getActiveIdLabel = () => window._saasState.schoolMeta?.id_label || 'Parent CNIC';
  const getActiveKeyType = () => window._saasState.schoolMeta?.login_key_type || (getActiveCountry() === 'PK' ? 'cnic' : 'family_id');
  const getActiveAttMode = () => window._saasState.schoolMeta?.attendance_mode || 'daily';
  const getActivePeriodCount = () => window._saasState.schoolMeta?.period_count || 8;
  const getActiveResultTpl = () => window._saasState.schoolMeta?.result_template || 'classic-royal';
  const getActiveVoucherTpl = () => window._saasState.schoolMeta?.voucher_template || 'classic-official';
  const getActiveStamp = () => window._saasState.schoolMeta?.stamp_image || '';
  const getActiveSignature = () => window._saasState.schoolMeta?.signature_image || '';
  const getActivePcLook = () => localStorage.getItem('sh_pc_look_' + (getSchoolSlug() || 'default')) || window._saasState.schoolMeta?.pc_hub_look || 'real-glass';

  window.applyPcHubLook = l => { document.documentElement.setAttribute('data-pclook', l || 'real-glass'); localStorage.setItem('sh_pc_look_' + (getSchoolSlug() || 'default'), l || 'real-glass'); };
  function syncDynamicManifest(slug) { const l = document.querySelector('link[rel="manifest"]'); if (l) l.href = `/api/saas/manifest.json${slug ? `?school=${encodeURIComponent(slug)}` : ''}`; }
  async function fetchSaasBootstrap(force = false) {
    const sl = getSchoolSlug();
    if (!force && window._saasState.lastSlug === sl && window._saasState._loadedLive) return window._saasState.bootstrap;
    const d = await call('GET', '/saas/bootstrap' + (sl ? `?school=${encodeURIComponent(sl)}` : ''), undefined, true).catch(() => null);
    if (d) { window._saasState.bootstrap = d; window._saasState.lastSlug = sl; window._saasState._loadedLive = true; try { localStorage.setItem('schoolhub_boot_cache', JSON.stringify(d)); } catch (e) {} if (d.schoolMeta) applySchoolMetadata(d.schoolMeta); }
    return d || window._saasState.bootstrap;
  }
  function applySchoolMetadata(meta) {
    if (!meta) return;
    window._saasState.schoolMeta = meta; window.schoolData = { ...window.schoolData, ...meta }; syncDynamicManifest(meta.slug);
    applyPcHubLook(getActivePcLook());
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

  function showPersistentNotif(idKey, icon, title, body, onOpen) {
    let stack = document.getElementById('sh-notif-stack');
    if (!stack) { stack = document.createElement('div'); stack.id = 'sh-notif-stack'; stack.className = 'no-print'; document.body.appendChild(stack); }
    const ex = stack.querySelector(`[data-nkey="${idKey}"]`); if (ex) ex.remove();
    const el = document.createElement('div'); el.className = 'sh-mob-notif'; el.dataset.nkey = idKey;
    el.innerHTML = `<div style="font-size:22px;line-height:1;">${icon}</div><div style="flex:1;cursor:pointer;"><b style="font-size:13px;color:#F5DF98;display:block;">${esc(title)}</b><div style="font-size:12px;color:#E2E8F0;margin-top:2px;">${esc(body)}</div></div><button type="button" class="sh-mob-notif-close" onclick="this.parentElement.remove()">✕</button>`;
    if (onOpen) el.children[1].onclick = () => { el.remove(); onOpen(); };
    stack.appendChild(el);
  }

  // Chrome Futuristic "HELLO" Robot Support Widget
  function getVisitorKey() { let k = localStorage.getItem('sh_visitor_key'); if (!k) { k = 'vis_' + Math.random().toString(36).slice(2, 10); localStorage.setItem('sh_visitor_key', k); } return k; }
  let robotPoll = null;
  function syncRobotWidget() {
    const showForVisitor = shouldShowSaasLanding(), showForAdmin = token && sess && sess.role === 'Admin', ex = document.getElementById('sh-robot-wrap');
    if (!showForVisitor && !showForAdmin) { if (ex) ex.remove(); return; }
    if (ex) return;
    const wrap = document.createElement('div'); wrap.id = 'sh-robot-wrap'; wrap.className = 'no-print';
    wrap.innerHTML = `
      <div class="ep-robot-drawer" id="sh-robot-drawer">
        <div class="chat-win-head" style="padding:11px 14px;"><span>🤖 Live Support Desk</span><button type="button" class="gray btn-xs" onclick="document.getElementById('sh-robot-drawer').classList.remove('open')" style="padding:3px 8px!important;">✕</button></div>
        ${showForVisitor ? `<div style="padding:6px 10px;background:#fff;border-bottom:1px solid #E2E8F0;"><input id="vis-chat-name" class="custom-input m0" style="padding:6px 10px;font-size:12px;" value="${esc(localStorage.getItem('sh_vis_name') || '')}" placeholder="Your Name / WhatsApp (Optional)" onchange="localStorage.setItem('sh_vis_name',this.value)"></div>` : ''}
        <div class="chat-messages" id="robot-chat-msgs" style="padding:10px;">Loading...</div>
        <div class="chat-input-bar" style="padding:8px;"><input id="robot-chat-inp" class="custom-input m0" placeholder="Type a message..." onkeydown="if(event.key==='Enter')window._saasSendRobotSupport()"><button type="button" class="green btn-xs" onclick="window._saasSendRobotSupport()">➤</button></div>
      </div>
      <button type="button" class="ep-robot-btn" title="Live Chat Support" onclick="window._saasToggleRobotChat()">
        <span class="ep-robot-badge" id="ep-robot-badge"></span>
        <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
          <defs><linearGradient id="chr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="50%" stop-color="#CBD5E1"/><stop offset="100%" stop-color="#475569"/></linearGradient></defs>
          <rect x="17" y="10" width="46" height="28" rx="13" fill="url(#chr)" stroke="#1E293B" stroke-width="2"/>
          <rect x="23" y="15" width="34" height="17" rx="7" fill="#0F172A"/>
          <text x="40" y="27" text-anchor="middle" fill="#EC4899" font-family="monospace" font-size="10" font-weight="900" letter-spacing="1">HELLO</text>
          <circle cx="14" cy="24" r="4" fill="#EC4899"/><circle cx="66" cy="24" r="4" fill="#EC4899"/>
          <rect x="23" y="42" width="34" height="26" rx="10" fill="url(#chr)" stroke="#1E293B" stroke-width="2"/>
          <rect x="29" y="47" width="22" height="16" rx="5" fill="#FFFFFF" stroke="#10B981" stroke-width="1.5"/>
          <path d="M40 59 C34 54 34 49 38 49 C39.5 49 40 50.5 40 50.5 C40 50.5 40.5 49 42 49 C46 49 46 54 40 59 Z" fill="#EC4899"/>
          <path d="M21 48 L9 36" stroke="url(#chr)" stroke-width="6" stroke-linecap="round"/><circle cx="8" cy="34" r="4.5" fill="#1E293B"/>
          <path d="M59 48 L67 57" stroke="url(#chr)" stroke-width="6" stroke-linecap="round"/>
        </svg>
      </button>`;
    document.body.appendChild(wrap);
  }
  window._saasToggleRobotChat = () => {
    const dr = document.getElementById('sh-robot-drawer'); if (!dr) return; dr.classList.toggle('open');
    if (dr.classList.contains('open')) { const b = document.getElementById('ep-robot-badge'); if (b) b.style.display = 'none'; window._saasLoadRobotSupport(false); if (robotPoll) clearInterval(robotPoll); robotPoll = setInterval(() => { if (!document.getElementById('sh-robot-drawer')?.classList.contains('open')) { clearInterval(robotPoll); robotPoll = null; return; } window._saasLoadRobotSupport(true); }, 4000); }
  };
  window._saasLoadRobotSupport = async (silent = false) => {
    const box = document.getElementById('robot-chat-msgs'); if (!box) return;
    const isAdmin = token && sess && sess.role === 'Admin';
    const msgs = isAdmin ? await call('GET', '/saas/support-chat', undefined, true).catch(() => []) : await call('GET', `/saas/visitor-chat?visitor_key=${encodeURIComponent(getVisitorKey())}`, undefined, true).catch(() => []);
    box.innerHTML = msgs.length ? msgs.map(m => { const mine = isAdmin ? m.sender_role === 'Admin' : m.sender_role === 'Visitor', ticks = mine ? `<span class="${m.is_read ? 'chat-tick-read' : ''}">${m.is_read ? '✓✓' : '✓'}</span>` : ''; return `<div class="chat-bubble ${m.sender_role === 'System' ? 'sys' : (mine ? 'mine' : 'theirs')}"><div>${esc(m.message)}</div><div class="chat-meta">${esc(m.sender_name)} • ${esc((m.created_at || '').slice(11, 16))} ${ticks}</div></div>`; }).join('') : '<div class="msg info">HELLO! Ask us anything — live support replies directly here!</div>';
    if (!silent) box.scrollTop = box.scrollHeight;
  };
  window._saasSendRobotSupport = async () => { const inp = document.getElementById('robot-chat-inp'); if (!inp) return; const message = inp.value.trim(); if (!message) return; inp.value = ''; if (token && sess && sess.role === 'Admin') await call('POST', '/saas/support-chat', { message }); else await call('POST', '/saas/visitor-chat', { visitor_key: getVisitorKey(), visitor_name: document.getElementById('vis-chat-name')?.value?.trim() || 'Website Visitor', message }); window._saasLoadRobotSupport(false); };

  function transformResultAndVoucherLayouts() {
    const rTpl = getActiveResultTpl(), vTpl = getActiveVoucherTpl(), stamp = getActiveStamp(), sig = getActiveSignature();
    const authFooterHtml = (stamp || sig) ? `<div class="sh-auth-row">${sig ? `<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img" alt="Principal Signature"><div class="sh-auth-line">Principal</div></div>` : '<div></div>'}${stamp ? `<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img" alt="School Stamp"><div class="sh-auth-line">Official Stamp</div></div>` : '<div></div>'}</div>` : '';
    const resArea = document.getElementById('print-result-area');
    if (resArea) {
      RESULT_DESIGNS.forEach(t => resArea.classList.remove('rtpl-' + t.id)); resArea.classList.add('rtpl-' + rTpl);
      resArea.querySelectorAll('div, h3, span').forEach(n => { if (n.textContent && (n.textContent.includes('Class:') || n.textContent.includes('Name:'))) n.classList.add('sh-dark-meta'); });
      if (!resArea.dataset.shTransformed) {
        resArea.dataset.shTransformed = rTpl;
        const tbl = resArea.querySelector('table'), hdrDiv = resArea.children[1], metaDiv = resArea.children[2], totalRow = tbl ? tbl.querySelector('tr:last-child') : null, tds = totalRow ? totalRow.querySelectorAll('td') : [];
        if (rTpl === 'modern-dashboard' && hdrDiv && tbl) {
          const sn = hdrDiv.querySelector('h2')?.textContent || '', lg = hdrDiv.querySelector('img')?.src || '', nm = metaDiv?.children[1]?.textContent || '', cl = metaDiv?.children[2]?.textContent || '', ex = metaDiv?.children[0]?.textContent || '';
          hdrDiv.outerHTML = `<div class="sh-rtpl-banner"><div style="display:flex;align-items:center;gap:12px;">${lg ? `<img src="${lg}" style="width:52px;height:52px;background:#fff;border-radius:50%;padding:3px;">` : ''}<div><h2 style="margin:0;color:#fff!important;">${esc(sn)}</h2><div style="font-size:12px;opacity:.9;">${esc(ex)}</div></div></div><div style="text-align:right;"><b>${esc(nm)}</b><div style="font-size:12px;">${esc(cl)}</div></div></div><div class="sh-kpi-strip"><div class="sh-kpi-box"><small>Obtained</small><b>${esc(tds[1]?.textContent || '-')}</b></div><div class="sh-kpi-box"><small>Total Marks</small><b>${esc(tds[2]?.textContent || '-')}</b></div><div class="sh-kpi-box"><small>Percentage</small><b>${esc(tds[3]?.textContent || '-')}</b></div><div class="sh-kpi-box"><small>Grade</small><b>${esc(tds[4]?.textContent || '-')}</b></div></div>`;
          if (metaDiv) metaDiv.style.display = 'none';
        } else if (rTpl === 'board-transcript' && metaDiv) metaDiv.outerHTML = `<div class="sh-rtpl-grid"><div><b>${esc(metaDiv.children[1]?.textContent || '')}</b></div><div><b>${esc(metaDiv.children[2]?.textContent || '')}</b></div><div><b>Examination:</b> ${esc(metaDiv.children[0]?.textContent || '')}</div><div><b>Issue Date:</b> ${today()}</div></div>`;
        else if (rTpl === 'certificate-ribbon' && metaDiv) { metaDiv.insertAdjacentHTML('afterbegin', `<div class="sh-ribbon-title">OFFICIAL ACADEMIC ACHIEVEMENT</div><br>`); metaDiv.insertAdjacentHTML('beforeend', `<div style="margin-top:8px;"><span class="sh-grade-shield">${esc(tds[4]?.textContent || 'A')}</span></div>`); }
      }
      if (authFooterHtml && !resArea.querySelector('.sh-auth-row')) { const sb = resArea.querySelector('.share-bar'), tmp = document.createElement('div'); tmp.innerHTML = authFooterHtml; if (sb && sb.parentNode === resArea) resArea.insertBefore(tmp.firstChild, sb); else resArea.appendChild(tmp.firstChild); }
    }
    ['#print-area', '#print-diary-voucher', '#print-att-voucher', '#print-dt-v'].forEach(sel => {
      const el = document.querySelector(sel); if (!el) return;
      VOUCHER_DESIGNS.forEach(t => el.classList.remove('vtpl-' + t.id)); el.classList.add('vtpl-' + vTpl);
      const body = el.querySelector('.receipt-body');
      if (vTpl === 'modern-invoice' && body && !body.querySelector('.sh-v-total')) { const amtRow = Array.from(body.querySelectorAll('.receipt-row')).find(r => r.textContent.includes('Amount')); if (amtRow) body.insertAdjacentHTML('beforeend', `<div class="sh-v-total"><span>Total Paid</span><span>${esc(amtRow.lastElementChild?.textContent || '')}</span></div>`); }
      if (authFooterHtml && body && !el.querySelector('.sh-auth-row')) body.insertAdjacentHTML('beforeend', authFooterHtml);
    });
  }

  if (typeof window.printElement === 'function') {
    const _op = window.printElement;
    window.printElement = function (elementId, sizeOverride) {
      transformResultAndVoucherLayouts();
      const target = document.getElementById(elementId); let ts = null;
      if (target) { ts = document.createElement('style'); ts.textContent = TEMPLATE_PRINT_CSS; target.prepend(ts); }
      const res = _op(elementId, sizeOverride);
      setTimeout(() => { if (ts && ts.parentNode) ts.remove(); }, 600);
      return res;
    };
  }

  async function pollPortalAlerts() {
    if (!token || !sess) return;
    const d = await call('GET', '/saas/portal-alerts', undefined, true).catch(() => null); if (!d) return;
    const p = window._saasState.alerts;
    if (sess.role === 'SuperAdmin') {
      const rb = document.getElementById('sa-support-unread-badge'); if (rb) { rb.textContent = d.unreadSupport || ''; rb.style.display = d.unreadSupport ? 'inline-flex' : 'none'; }
      if (p._ready && d.latestSupportId > p.latestSupportId && d.latestMsg) showPersistentNotif('sa_sup_' + d.latestSupportId, '🤖', `Support Chat (${d.latestMsg.school_name})`, d.latestMsg.message, () => saTab('SaasSupportChats'));
    } else {
      const rb = document.getElementById('ep-robot-badge'); if (rb) { rb.textContent = d.unreadSupport || ''; rb.style.display = d.unreadSupport ? 'inline-flex' : 'none'; }
      const cb = document.getElementById('hub-badge-Chat'); if (cb) { cb.textContent = d.unreadChats || ''; cb.style.display = d.unreadChats ? 'inline-block' : 'none'; }
      const cpb = document.getElementById('hub-badge-Complaints'); if (cpb) { cpb.textContent = d.openCompCount || ''; cpb.style.display = d.openCompCount ? 'inline-block' : 'none'; }
      if (p._ready) {
        if (d.latestChatId > p.latestChatId) showPersistentNotif('chat_' + d.latestChatId, '💬', 'New Chat Message', d.latestAlertText || 'Unread message received', () => sess.role === 'Admin' ? aTab('Chat') : sess.role === 'Teacher' ? tTab('Chat') : window._saasParentTab('Chat'));
        if (d.latestCompId > p.latestCompId) showPersistentNotif('comp_' + d.latestCompId, '📢', 'New Complaint Update', d.latestCompText || 'Open Complaints tab', () => sess.role === 'Admin' ? aTab('Complaints') : window._saasParentTab('Complaints'));
        if (d.latestSupportId > p.latestSupportId) showPersistentNotif('sup_' + d.latestSupportId, '🤖', 'SuperAdmin Support Reply', 'Click to open Support Assistant', () => window._saasToggleRobotChat());
        if (d.latestBroadcastId > p.latestBroadcastId) showPersistentNotif('brd_' + d.latestBroadcastId, '📣', 'New School Notice', 'Check Messages & Documents', null);
      }
    }
    window._saasState.alerts = { ...d, _ready: true };
  }
  setInterval(pollPortalAlerts, 8000);

  let obsLock = false;
  function localizeVisibleUi() {
    if (obsLock) return;
    const cur = getActiveCurrency(), kt = getActiveKeyType(), idL = getActiveIdLabel();
    obsLock = true;
    try {
      const sc = document.getElementById('school-code'); if (sc && sc.parentElement) sc.parentElement.style.display = 'none';
      transformResultAndVoucherLayouts(); syncRobotWidget();
      if (sess && sess.role === 'Admin') document.body.classList.add('admin-pc-hub'); else document.body.classList.remove('admin-pc-hub');
      if (kt !== 'cnic') {
        ['#s-ci', '#ed-st-cnic', '#sa-s-cnic'].forEach(sel => { const i = document.querySelector(sel); if (i) { i.removeAttribute('maxlength'); i.removeAttribute('oninput'); i.removeAttribute('inputmode'); i.placeholder = `${idL} (Same for all siblings)`; } });
        const u = document.querySelector('#u'); if (u && $('#role')?.value === 'Parent') u.placeholder = idL;
      }
      if (cur !== 'Rs.') { const w = document.createTreeWalker(document.getElementById('app') || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue && n.nodeValue.includes('Rs. ')) n.nodeValue = n.nodeValue.replace(/Rs\.\s/g, cur + ' '); }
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

  window._saasTogglePcTheme = e => { e.stopPropagation(); const m = document.getElementById('pcThemeMenu'); if (m) m.classList.toggle('open'); };
  document.addEventListener('click', e => { const m = document.getElementById('pcThemeMenu'); if (m && !m.contains(e.target) && !e.target.closest('.pc-theme-btn')) m.classList.remove('open'); });

  function enhanceAllPortalsSidebars() {
    if (!sess) return;
    const sidebar = document.querySelector('.sidebar'), menu = document.querySelector('.sidebar-menu'); if (!sidebar || !menu) return;
    if (sess.role === 'Admin') {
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
        const curT = localStorage.getItem(getThemeKey()) || 'emerald', curL = getActivePcLook();
        const tb = document.createElement('div'); tb.id = 'admin-pc-topbar'; tb.className = 'no-print';
        tb.innerHTML = `<div style="display:flex;align-items:center;gap:12px;">${window.schoolData?.logo ? `<img src="${window.schoolData.logo}" style="width:42px;height:42px;border-radius:50%;object-fit:contain;background:#fff;padding:3px;border:1.5px solid #E5C878;">` : '🏫'}<div><b style="font-size:16px;color:#F5DF98;">${esc(window.schoolData?.name || 'School Admin')}</b><div style="font-size:11.5px;opacity:.9;">👑 ${esc(getActorName())}</div></div></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;position:relative;"><select class="custom-select m0" style="width:auto;padding:6px 28px 6px 10px;font-size:12px;" onchange="applyPcHubLook(this.value);call('PUT','/saas/school-appearance',{pc_hub_look:this.value},true).catch(()=>{});">${PC_HUB_LOOKS.map(l => `<option value="${l.id}" ${l.id === curL ? 'selected' : ''}>${l.name}</option>`).join('')}</select><button type="button" class="pc-theme-btn btn-xs" onclick="window._saasTogglePcTheme(event)">🎨 Theme ▾</button><div class="pc-theme-menu" id="pcThemeMenu">${(typeof THEME_LIST !== 'undefined' ? THEME_LIST : []).map(t => `<button type="button" class="theme-option ${curT === t.id ? 'active' : ''}" data-set-theme="${t.id}" onclick="applyTheme('${t.id}');document.getElementById('pcThemeMenu').classList.remove('open');"><span class="theme-dot" style="background:${t.grad};"></span>${t.name}</button>`).join('')}</div><button class="green btn-xs" onclick="aTab('Dashboard',document.querySelector('[data-saas-dash-tab]'))">🏠 All Modules</button><button class="gray btn-xs" onclick="logout()">Logout</button></div>`;
        main.insertBefore(tb, main.firstChild);
      }
    } else if (sess.role === 'Teacher' && !menu.querySelector('[data-saas-tchat="1"]')) {
      const el = document.createElement('div'); el.className = 'sidebar-item'; el.dataset.saasTchat = '1'; el.innerHTML = '💬 Admin Chat'; el.onclick = () => tTab('Chat', el); menu.appendChild(el);
    } else if (sess.role === 'Parent') {
      if (!menu.querySelector('[data-saas-pchat="1"]')) { const el = document.createElement('div'); el.className = 'sidebar-item'; el.dataset.saasPchat = '1'; el.innerHTML = '💬 Chat with Admin'; el.onclick = () => window._saasParentTab('Chat', el); menu.appendChild(el); }
      if (!menu.querySelector('[data-saas-pcomp="1"]')) { const el = document.createElement('div'); el.className = 'sidebar-item'; el.dataset.saasPcomp = '1'; el.innerHTML = '📢 Complaints'; el.onclick = () => window._saasParentTab('Complaints', el); menu.appendChild(el); }
    }
  }

  if (typeof window.adminPanel === 'function') { const _oa = window.adminPanel; window.adminPanel = async function () { await _oa(); enhanceAllPortalsSidebars(); pollPortalAlerts(); if (window.innerWidth >= 993) { const d = document.querySelector('[data-saas-dash-tab="1"]'); if (d) aTab('Dashboard', d); } }; }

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
      if (!demoTimerInt && exp) demoTimerInt = setInterval(() => { const el = document.getElementById('demo-countdown'), ce = Number(sessionStorage.getItem('demo_expires_at') || 0); if (!ce || !sess || sess.school !== 'demo') { clearInterval(demoTimerInt); demoTimerInt = null; return; } const df = ce - Date.now(); if (df <= 0) { clearInterval(demoTimerInt); demoTimerInt = null; token = null; sess = null; sessionStorage.clear(); showLogin(); return; } if (el) el.textContent = `${String(Math.floor(df / 60000)).padStart(2, '0')}:${String(Math.floor((df % 60000) / 1000)).padStart(2, '0')}`; }, 1000);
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

  // PC Admin Hub: Universal Search + Category Dropdown + Working Cards (NO inline JSON quotes!)
  window._saasUniversalSearch = async val => {
    const box = document.getElementById('pc-uni-search-res'); if (!box) return;
    const q = String(val || '').trim(); if (!q) { box.style.display = 'none'; box.innerHTML = ''; return; }
    const d = await call('GET', '/saas/admin-quick-search?q=' + encodeURIComponent(q), undefined, true).catch(() => null); if (!d) return;
    box.style.display = 'block';
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b>🔍 Search Results for "${esc(q)}"</b><button type="button" class="gray btn-xs" onclick="document.getElementById('pc-uni-search-res').style.display='none'">✕</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;"><div><small style="font-weight:800;color:var(--theme-mid);">🎓 STUDENTS (${d.students.length})</small>${d.students.slice(0, 8).map(s => `<div class="doc-card" style="padding:8px 10px;margin:4px 0;cursor:pointer;" onclick="openAdminStudentOptions(${s.id})"><div><b>${esc(s.name)}</b> (Class ${esc(s.class)})<br><small>Parent: ${esc(s.parent_name || '-')} • ${esc(s.cnic || '-')}</small></div><span class="badge ok">Manage →</span></div>`).join('') || '<div style="font-size:12px;color:#64748b;">No students</div>'}</div><div><small style="font-weight:800;color:var(--theme-mid);">👨‍🏫 TEACHERS (${d.teachers.length})</small>${d.teachers.slice(0, 8).map(t => `<div class="doc-card" style="padding:8px 10px;margin:4px 0;cursor:pointer;" onclick="viewTeacherActivity(${t.id})"><div><b>${esc(t.name)}</b><br><small>${esc(t.email)} • ${esc(t.phone || '-')}</small></div><span class="badge info">Activity →</span></div>`).join('') || '<div style="font-size:12px;color:#64748b;">No teachers</div>'}</div></div>`;
  };

  function getHubCardCategory(raw) {
    const l = raw.toLowerCase();
    if (l.includes('student') || l.includes('add') || l.includes('attendance') || l.includes('diary') || l.includes('locked')) return 'students';
    if (l.includes('teacher') || l.includes('salaries')) return 'teachers';
    if (l.includes('fee') || l.includes('accounts') || l.includes('profit')) return 'finance';
    if (l.includes('chat') || l.includes('complaint') || l.includes('message') || l.includes('notification') || l.includes('support')) return 'comm';
    if (l.includes('grading') || l.includes('class') || l.includes('subject') || l.includes('exam')) return 'academics';
    return 'settings';
  }
  window._saasFilterHubDropdown = cat => {
    document.querySelectorAll('#pc-hub-grid .pc-hub-card').forEach(c => { c.style.display = (!cat || cat === 'all' || c.dataset.cat === cat) ? 'flex' : 'none'; });
  };
  window._saasOpenHubCard = idx => {
    if (idx === -1) return aTab('Search');
    const items = Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item'));
    if (items[idx]) items[idx].click();
  };

  async function renderAdminGraphicalDashboard() {
    const b = $('#a-body'); b.innerHTML = '<div class="card">Loading Admin Hub...</div>';
    try {
      const [an, fin] = await Promise.all([call('GET', '/saas/admin-analytics'), call('GET', `/finance/yearly?year=${new Date().getFullYear()}`, undefined, true).catch(() => null)]);
      const cur = getActiveCurrency(), att = an.attendanceToday, fm = an.feesMonth, attPct = att.totalMarked ? Math.round((att.present / att.totalMarked) * 100) : 0, feePct = (fm.paidStudents + fm.unpaidStudents) ? Math.round((fm.paidStudents / (fm.paidStudents + fm.unpaidStudents)) * 100) : 0, maxCls = Math.max(1, ...(an.classBreakdown || []).map(x => x.count)), r = 44, c = 2 * Math.PI * r, pDash = (attPct / 100) * c, al = window._saasState.alerts;
      const allSidebar = Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item'));
      let cardsHtml = `<div class="pc-hub-card" data-cat="students" onclick="window._saasOpenHubCard(-1)"><div class="pc-hub-icon">🎓</div><div class="pc-hub-title">All Students (${an.totalStudents})</div></div>`;
      allSidebar.forEach((el, idx) => {
        if (el.dataset.saasDashTab === '1' || el.textContent.includes('Search Students')) return;
        const raw = el.textContent.trim(), parts = raw.split(' '), icon = parts[0] || '📌', label = parts.slice(1).join(' ') || raw, cat = getHubCardCategory(raw);
        const badgeHtml = raw.includes('Complaints') ? `<span class="pc-hub-badge" id="hub-badge-Complaints" style="display:${an.openComplaints ? 'inline-block' : 'none'}">${an.openComplaints || ''}</span>` : raw.includes('Parent & Staff Chat') ? `<span class="pc-hub-badge" id="hub-badge-Chat" style="display:${al.unreadChats ? 'inline-block' : 'none'}">${al.unreadChats || ''}</span>` : '';
        cardsHtml += `<div class="pc-hub-card" data-cat="${cat}" onclick="window._saasOpenHubCard(${idx})">${badgeHtml}<div class="pc-hub-icon">${esc(icon)}</div><div class="pc-hub-title">${esc(label)}</div></div>`;
      });
      b.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <h2 class="m0">🚀 School Command Hub & Analytics</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;flex:1;justify-content:flex-end;min-width:260px;">
              <input class="custom-input m0" style="max-width:340px;" placeholder="🔍 Search Students or Teachers..." oninput="window._saasUniversalSearch(this.value)">
              <select class="custom-select m0" style="width:auto;min-width:190px;" onchange="window._saasFilterHubDropdown(this.value)">
                <option value="all">🧩 All Modules</option><option value="students">🎓 Students & Attendance</option><option value="teachers">👨‍🏫 Teachers & Salaries</option><option value="finance">💰 Fees & Accounts</option><option value="academics">📚 Classes, Subjects & Exams</option><option value="comm">💬 Chat, Complaints & Docs</option><option value="settings">⚙️ Settings & App</option>
              </select>
            </div>
          </div>
          <div id="pc-uni-search-res" class="pc-uni-search-results" style="display:none;"></div>
          <div class="kpi-grid"><div class="kpi-card"><small>🎓 Students</small><b>${an.totalStudents}</b><small>${an.lockedCount} Locked</small></div><div class="kpi-card"><small>👨‍🏫 Teachers</small><b>${an.totalTeachers}</b><small>Att: ${esc(getActiveAttMode().toUpperCase())}</small></div><div class="kpi-card"><small>💵 ${esc(fm.month)} Fees</small><b style="color:#16a34a;">${esc(cur)} ${fm.totalCollected.toLocaleString()}</b><small>${fm.paidStudents} Paid / ${fm.unpaidStudents} Due</small></div><div class="kpi-card"><small>💰 Salaries Paid</small><b style="color:#d97706;">${esc(cur)} ${fm.salariesPaid.toLocaleString()}</b><small>Open Complaints: ${an.openComplaints}</small></div></div>
          <h3 style="margin:6px 0 12px;">🧩 School Modules</h3>
          <div class="pc-hub-grid" id="pc-hub-grid">${cardsHtml}</div>
          <div class="chart-grid"><div class="chart-card"><h3 style="margin-top:0;">🗓️ Today's Attendance</h3><div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;"><svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="#EAE0C8" stroke-width="13"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--theme-mid)" stroke-width="13" stroke-dasharray="${pDash} ${c}" transform="rotate(-90 55 55)" stroke-linecap="round"/><text x="55" y="60" text-anchor="middle" font-size="18" font-weight="800" fill="var(--theme-text)">${attPct}%</text></svg><div style="flex:1;min-width:130px;font-size:13px;"><div style="margin-bottom:5px;"><span class="badge ok">✅ Present: ${att.present}</span></div><div style="margin-bottom:5px;"><span class="badge lock">❌ Absent: ${att.absent}</span></div><div><span class="badge leave">🟡 Leave: ${att.leave}</span></div></div></div><div style="margin-top:12px;"><div class="bar-row-head"><span>💵 Fee Collection (${esc(fm.month)})</span><span>${feePct}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${feePct}%;background:linear-gradient(90deg,#16a34a,#10b981);"></div></div></div></div>
          <div class="chart-card"><h3 style="margin-top:0;">🏫 Students by Class</h3>${(an.classBreakdown || []).slice(0, 7).map(cb => `<div class="bar-row"><div class="bar-row-head"><span>Class ${esc(cb.class)}</span><span>${cb.count}</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.round((cb.count / maxCls) * 100)}%;"></div></div></div>`).join('') || '<div class="msg info">No students yet.</div>'}</div></div>
          ${fin && fin.months ? `<div class="chart-card"><h3 style="margin-top:0;">📈 Yearly Income vs Expense (${esc(fin.year)})</h3><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:8px;align-items:end;height:140px;padding-top:10px;">${(() => { const mx = Math.max(1, ...fin.months.map(m => Math.max(m.totalCollection, m.totalExpense))); return fin.months.map(m => `<div style="display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end;" title="${m.month}: Income ${cur} ${m.totalCollection} | Expense ${cur} ${m.totalExpense}"><div style="display:flex;gap:3px;align-items:flex-end;height:100px;"><div style="width:8px;height:${Math.round((m.totalCollection / mx) * 100)}%;background:#16a34a;border-radius:4px 4px 0 0;min-height:3px;"></div><div style="width:8px;height:${Math.round((m.totalExpense / mx) * 100)}%;background:#dc2626;border-radius:4px 4px 0 0;min-height:3px;"></div></div><small style="font-size:10px;margin-top:4px;font-weight:700;">${m.month.slice(0, 3)}</small></div>`).join(''); })()}</div><div style="display:flex;gap:14px;justify-content:center;font-size:12px;margin-top:8px;"><span>🟢 Income (${esc(cur)} ${fin.totals.totalCollection.toLocaleString()})</span><span>🔴 Expense (${esc(cur)} ${fin.totals.totalExpense.toLocaleString()})</span></div></div>` : ''}
        </div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load hub.</div>'; }
  }

  // Modern Glass Chat (Unread Top + Read Ticks ✓✓)
  let chatPollTimer = null, activeChatCtx = null;
  async function renderPortalChat(targetSelector) {
    const box = document.querySelector(targetSelector); if (!box) return;
    box.innerHTML = '<div class="card">Loading Chat...</div>';
    if (sess.role === 'Admin') {
      const data = await call('GET', '/saas/chat/contacts'); window._chatContacts = { parents: data.parents || [], teachers: data.teachers || [] };
      box.innerHTML = `<div class="card"><h2 style="margin-top:0;">💬 Live Chat (Unread Appear First)</h2><div class="chat-shell" id="sh-chat-box"><div class="chat-sidebar"><input id="chat-c-search" class="custom-input" placeholder="Search Parent / Child..." oninput="window._saasFilterChatContacts(this.value)" style="padding:8px 12px;font-size:12.5px;"><div id="chat-c-list"></div></div><div class="chat-window"><div class="chat-win-head" id="chat-head">Select a Parent or Teacher</div><div class="chat-messages" id="chat-msgs"><div class="msg info">Select a contact on the left!</div></div><div class="chat-input-bar"><input id="chat-txt" class="custom-input m0" placeholder="Type message..." onkeydown="if(event.key==='Enter')window._saasSendChat()"><button class="green btn-xs" onclick="window._saasSendChat()">Send ➤</button></div></div></div></div>`;
      window._saasFilterChatContacts('');
      if (data.parents?.length) window._saasOpenChatRoom('admin_parent', data.parents[0].parent_cnic, data.parents[0].parent_name, null, '');
      else if (data.teachers?.length) window._saasOpenChatRoom('admin_teacher', '', '', data.teachers[0].id, data.teachers[0].name);
    } else if (sess.role === 'Parent') {
      box.innerHTML = `<div class="card"><h2 style="margin-top:0;">💬 Live Chat with School Admin</h2><div class="chat-window" id="sh-chat-box" style="height:500px;"><div class="chat-win-head" id="chat-head">👑 School Admin Office <small>● Live</small></div><div class="chat-messages" id="chat-msgs">Loading...</div><div class="chat-input-bar"><input id="chat-txt" class="custom-input m0" placeholder="Write message to Admin..." onkeydown="if(event.key==='Enter')window._saasSendChat()"><button class="green btn-xs" onclick="window._saasSendChat()">Send ➤</button></div></div></div>`;
      window._saasOpenChatRoom('admin_parent', '', 'School Admin', null, '');
    } else {
      box.innerHTML = `<div class="card"><h2 style="margin-top:0;">💬 Live Chat with School Admin</h2><div class="chat-window" id="sh-chat-box" style="height:500px;"><div class="chat-win-head" id="chat-head">👑 School Admin Office <small>● Live</small></div><div class="chat-messages" id="chat-msgs">Loading...</div><div class="chat-input-bar"><input id="chat-txt" class="custom-input m0" placeholder="Write message to Admin..." onkeydown="if(event.key==='Enter')window._saasSendChat()"><button class="green btn-xs" onclick="window._saasSendChat()">Send ➤</button></div></div></div>`;
      window._saasOpenChatRoom('admin_teacher', '', '', sess.id, 'Admin');
    }
    if (chatPollTimer) clearInterval(chatPollTimer);
    chatPollTimer = setInterval(async () => { if (!document.getElementById('sh-chat-box')) { clearInterval(chatPollTimer); chatPollTimer = null; return; } if (activeChatCtx) await window._saasLoadChatThread(true); if (sess.role === 'Admin') { const d = await call('GET', '/saas/chat/contacts', undefined, true).catch(() => null); if (d) { window._chatContacts = { parents: d.parents || [], teachers: d.teachers || [] }; window._saasFilterChatContacts($('#chat-c-search')?.value || ''); } } }, 4000);
  }
  window._saasFilterChatContacts = q => {
    const listEl = document.getElementById('chat-c-list'); if (!listEl) return;
    const { parents = [], teachers = [] } = window._chatContacts || {}, lw = String(q || '').trim().toLowerCase();
    const fp = parents.filter(p => !lw || p.parent_name.toLowerCase().includes(lw) || p.parent_cnic.toLowerCase().includes(lw) || p.children.join(' ').toLowerCase().includes(lw)), ft = teachers.filter(t => !lw || t.name.toLowerCase().includes(lw));
    listEl.innerHTML = `<div style="font-size:11px;font-weight:800;color:#475569;margin:6px 0;">PARENTS (${fp.length})</div>` + (fp.map(p => `<div class="chat-contact ${activeChatCtx?.parent_cnic === p.parent_cnic ? 'active' : ''}" onclick="window._saasOpenChatRoom('admin_parent','${esc(p.parent_cnic)}','${esc(p.parent_name)}',null,'',this)"><div class="chat-avatar">${esc((p.parent_name || 'P')[0].toUpperCase())}</div><div style="flex:1;min-width:0;"><b>${esc(p.parent_name)}</b><br><small style="color:#64748b;">${esc(p.lastMsg ? p.lastMsg.slice(0, 28) : p.children.join(', '))}</small></div>${p.unread ? `<span class="chat-unread-pill">${p.unread}</span>` : ''}</div>`).join('') || '<small>No parents</small>') + `<div style="font-size:11px;font-weight:800;color:#475569;margin:10px 0 6px;">TEACHERS (${ft.length})</div>` + ft.map(t => `<div class="chat-contact ${activeChatCtx?.teacher_id === t.id ? 'active' : ''}" onclick="window._saasOpenChatRoom('admin_teacher','','',${t.id},'${esc(t.name)}',this)"><div class="chat-avatar">👨‍🏫</div><div style="flex:1;min-width:0;"><b>${esc(t.name)}</b><br><small style="color:#64748b;">${esc(t.lastMsg ? t.lastMsg.slice(0, 28) : t.email)}</small></div>${t.unread ? `<span class="chat-unread-pill">${t.unread}</span>` : ''}</div>`).join('');
  };
  window._saasOpenChatRoom = async (rt, pc, pn, tid, tn, el) => { if (el) { document.querySelectorAll('.chat-contact').forEach(c => c.classList.remove('active')); el.classList.add('active'); const p = el.querySelector('.chat-unread-pill'); if (p) p.remove(); } activeChatCtx = { room_type: rt, parent_cnic: pc, parent_name: pn, teacher_id: tid, teacher_name: tn }; const h = document.getElementById('chat-head'); if (h && sess.role === 'Admin') h.innerHTML = `<span>${rt === 'admin_parent' ? `👨‍👩‍👧 ${esc(pn)} (${esc(pc)})` : `👨‍🏫 ${esc(tn)}`}</span><small>● Live</small>`; await window._saasLoadChatThread(false); pollPortalAlerts(); };
  window._saasLoadChatThread = async (silent = false) => { if (!activeChatCtx) return; const box = document.getElementById('chat-msgs'); if (!box) return; const p = new URLSearchParams({ room_type: activeChatCtx.room_type }); if (activeChatCtx.parent_cnic) p.set('parent_cnic', activeChatCtx.parent_cnic); if (activeChatCtx.teacher_id) p.set('teacher_id', activeChatCtx.teacher_id); const msgs = await call('GET', '/saas/chat/messages?' + p, undefined, true).catch(() => []), atB = box.scrollHeight - box.scrollTop - box.clientHeight < 60; box.innerHTML = msgs.length ? msgs.map(m => { const mine = m.sender_role === sess.role; return `<div class="chat-bubble ${mine ? 'mine' : 'theirs'}"><div>${esc(m.message)}</div><div class="chat-meta">${esc(m.sender_name)} • ${esc((m.created_at || '').slice(11, 16))} ${mine ? `<span class="${m.is_read ? 'chat-tick-read' : ''}">${m.is_read ? '✓✓' : '✓'}</span>` : ''}</div></div>`; }).join('') : '<div class="msg info">Start conversation here...</div>'; if (!silent || atB) box.scrollTop = box.scrollHeight; };
  window._saasSendChat = async () => { const inp = document.getElementById('chat-txt'); if (!inp || !activeChatCtx) return; const msg = inp.value.trim(); if (!msg) return; inp.value = ''; await call('POST', '/saas/chat/messages', { ...activeChatCtx, message: msg }); window._saasLoadChatThread(false); };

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
      <h3>⚙️ Attendance System, Parent Key, Stamp, Principal Signature & Print Designs</h3>
      <div class="row theme-filter-bar">
        <div><label>🗓️ Attendance Mode</label><select id="sc-att-mode" class="custom-select" onchange="$('#sc-pcount-wrap').style.display=this.value==='period'?'block':'none'"><option value="daily" ${meta.attendance_mode === 'daily' ? 'selected' : ''}>🌞 1-Time Daily Attendance</option><option value="period" ${meta.attendance_mode === 'period' ? 'selected' : ''}>🕐 Period-Wise (Period 1..N)</option><option value="subject" ${meta.attendance_mode === 'subject' ? 'selected' : ''}>📘 Subject-Wise (Per Subject)</option></select></div>
        <div id="sc-pcount-wrap" style="display:${meta.attendance_mode === 'period' ? 'block' : 'none'};"><label>Periods / Day</label><input id="sc-pcount" type="number" class="custom-input" value="${meta.period_count || 8}" min="2" max="15"></div>
        <div><label>🔑 Parent Login Key Type</label><select id="sc-key-type" class="custom-select" onchange="const k=this.options[this.selectedIndex].text;if(!$('#sc-idlabel').dataset.ed)$('#sc-idlabel').value=k.replace(/^[^\\s]+\\s/,'');">${LOGIN_KEY_TYPES.map(k => `<option value="${k.id}" ${meta.login_key_type === k.id ? 'selected' : ''}>${k.label}</option>`).join('')}</select></div>
        <div><label>Parent Key Label</label><input id="sc-idlabel" class="custom-input" value="${esc(meta.id_label || 'Parent CNIC')}" oninput="this.dataset.ed='1'"></div>
      </div>
      <div class="row theme-filter-bar">
        <div><label>🎓 School Result Design (5 Layouts)</label><div style="display:flex;gap:6px;"><select id="sc-res-tpl" class="custom-select m0">${RESULT_DESIGNS.map(t => `<option value="${t.id}" ${meta.result_template === t.id ? 'selected' : ''}>${t.name}</option>`).join('')}</select><button type="button" class="btn-xs" onclick="window._saasPreviewResultDesign($('#sc-res-tpl').value)">👁️ Preview</button></div></div>
        <div><label>🧾 Voucher / Salary Slip Design (5 Layouts)</label><div style="display:flex;gap:6px;"><select id="sc-vou-tpl" class="custom-select m0">${VOUCHER_DESIGNS.map(t => `<option value="${t.id}" ${meta.voucher_template === t.id ? 'selected' : ''}>${t.name}</option>`).join('')}</select><button type="button" class="btn-xs" onclick="window._saasPreviewVoucherDesign($('#sc-vou-tpl').value)">👁️ Preview</button></div></div>
      </div>
      <div class="row theme-filter-bar">
        <div><label>🖋️ Official School Stamp Photo (Above Stamp Line)</label><div style="display:flex;gap:8px;align-items:center;"><input id="sc-stamp-file" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;">${meta.stamp_image ? `<img src="${meta.stamp_image}" style="height:40px;border:1px solid #C8A24A;border-radius:6px;background:#fff;padding:2px;"><button type="button" class="red btn-xs" onclick="window._saasClearStampOrSig('stamp')">✕</button>` : ''}</div></div>
        <div><label>✍️ Principal Signature Image (Above Signature Line)</label><div style="display:flex;gap:8px;align-items:center;"><input id="sc-sig-file" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;">${meta.signature_image ? `<img src="${meta.signature_image}" style="height:40px;border:1px solid #C8A24A;border-radius:6px;background:#fff;padding:2px;"><button type="button" class="red btn-xs" onclick="window._saasClearStampOrSig('sig')">✕</button>` : ''}</div></div>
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
    const stamp = getActiveStamp(), sig = getActiveSignature(), sn = window.schoolData?.name || 'SchoolField Academy', lg = window.schoolData?.logo || '/icon-192.png';
    const authFooter = (stamp || sig) ? `<div class="sh-auth-row">${sig ? `<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img"><div class="sh-auth-line">Principal</div></div>` : '<div></div>'}${stamp ? `<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img"><div class="sh-auth-line">Official Stamp</div></div>` : '<div></div>'}</div>` : '';
    const headerHtml = id === 'modern-dashboard' ? `<div class="sh-rtpl-banner"><div style="display:flex;align-items:center;gap:10px;"><img src="${lg}" style="width:48px;height:48px;background:#fff;border-radius:50%;padding:3px;"><div><h2 style="margin:0;color:#fff!important;">${esc(sn)}</h2><div style="font-size:12px;">1st Term Result</div></div></div><div style="text-align:right;"><b>Name: Ali Khan</b><div style="font-size:12px;">Class: 5</div></div></div><div class="sh-kpi-strip"><div class="sh-kpi-box"><small>Obtained</small><b>183</b></div><div class="sh-kpi-box"><small>Total</small><b>200</b></div><div class="sh-kpi-box"><small>Percentage</small><b>91.5%</b></div><div class="sh-kpi-box"><small>Grade</small><b>A+</b></div></div>`
      : id === 'board-transcript' ? `<div style="text-align:center;margin-bottom:10px;"><h2 style="margin:0;">${esc(sn)}</h2></div><div class="sh-rtpl-grid"><div><b>Name: Ali Khan</b></div><div><b>Class: 5</b></div><div><b>Exam: 1st Term</b></div><div><b>Date: ${today()}</b></div></div>`
      : id === 'certificate-ribbon' ? `<div style="text-align:center;margin-bottom:10px;"><img src="${lg}" style="width:54px;height:54px;border-radius:50%;"><h2 style="margin:4px 0;">${esc(sn)}</h2><div class="sh-ribbon-title">OFFICIAL ACADEMIC ACHIEVEMENT</div><div class="sh-dark-meta">Name: Ali Khan • Class: 5</div><div style="margin-top:6px;"><span class="sh-grade-shield">A+</span></div></div>`
      : `<div style="text-align:center;margin-bottom:10px;"><img src="${lg}" style="width:52px;height:52px;"><h2 style="margin:4px 0;">${esc(sn)}</h2><div class="sh-dark-meta">1st Term Result • Name: Ali Khan • Class: 5</div></div>`;
    openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;"><h3 class="m0">👁️ Preview Result Design</h3><select class="custom-select m0" style="width:auto;" onchange="window._saasPreviewResultDesign(this.value)">${RESULT_DESIGNS.map(t => `<option value="${t.id}" ${t.id === id ? 'selected' : ''}>${t.name}</option>`).join('')}</select></div><div class="rtpl-${id}" style="margin:10px 0;">${headerHtml}<table><tr><th>Subject</th><th>Gained</th><th>Total</th><th>%</th><th>Grade</th></tr><tr><td>English</td><td>88</td><td>100</td><td>88%</td><td>A</td></tr><tr><td>Maths</td><td>95</td><td>100</td><td>95%</td><td>A+</td></tr></table>${authFooter}</div><div style="display:flex;gap:8px;"><button class="green w-100" onclick="if($('#sc-res-tpl'))$('#sc-res-tpl').value='${id}';this.closest('.modal-overlay').remove();toast('Selected! Click Save All Settings.');">✅ Select This Design</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`, '620px');
  };

  window._saasPreviewVoucherDesign = id => {
    const stamp = getActiveStamp(), sig = getActiveSignature(), sn = window.schoolData?.name || 'SchoolField Academy', lg = window.schoolData?.logo || '/icon-192.png';
    const authFooter = (stamp || sig) ? `<div class="sh-auth-row">${sig ? `<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img"><div class="sh-auth-line">Principal</div></div>` : '<div></div>'}${stamp ? `<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img"><div class="sh-auth-line">Official Stamp</div></div>` : '<div></div>'}</div>` : '';
    openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;"><h3 class="m0">👁️ Preview Voucher Design</h3><select class="custom-select m0" style="width:auto;" onchange="window._saasPreviewVoucherDesign(this.value)">${VOUCHER_DESIGNS.map(t => `<option value="${t.id}" ${t.id === id ? 'selected' : ''}>${t.name}</option>`).join('')}</select></div><div class="vtpl-${id}" style="margin:10px 0;"><div class="receipt-box"><div class="receipt-header">${id === 'modern-invoice' ? `<div><h2>${esc(sn)}</h2><p>OFFICIAL FEE INVOICE</p></div><img src="${lg}">` : `<img src="${lg}"><h2>${esc(sn)}</h2><p>OFFICIAL FEE RECEIPT</p>`}</div><div class="receipt-body"><div class="receipt-row"><span>Student</span><span>Ali Khan (Class 5)</span></div><div class="receipt-row"><span>Month</span><span>December 2026</span></div><div class="receipt-row"><span>Amount</span><span>${esc(getActiveCurrency())} 4,500</span></div>${id === 'modern-invoice' ? `<div class="sh-v-total"><span>Total Paid</span><span>${esc(getActiveCurrency())} 4,500</span></div>` : ''}${authFooter}</div></div></div><div style="display:flex;gap:8px;"><button class="green w-100" onclick="if($('#sc-vou-tpl'))$('#sc-vou-tpl').value='${id}';this.closest('.modal-overlay').remove();toast('Selected! Click Save All Settings.');">✅ Select This Design</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`, '580px');
  };
  window._saasClearStampOrSig = async what => { await call('PUT', '/saas/school-appearance', what === 'stamp' ? { stamp_image: '' } : { signature_image: '' }); await fetchSaasBootstrap(true); toast('Removed'); $('#saas-country-card')?.remove(); injectCountryAttendanceAndTemplateSettings(); };

  window._saasSaveSchoolSystem = async () => {
    const apply_curriculum = !!$('#sc-apply-cur')?.checked, sf = $('#sc-stamp-file')?.files?.[0], sgf = $('#sc-sig-file')?.files?.[0];
    let stamp_image, signature_image;
    if (sf) { if (sf.size > 3 * 1024 * 1024) return toast('Stamp under 3MB', 'error'); stamp_image = await readLogoDataUrl(sf); }
    if (sgf) { if (sgf.size > 3 * 1024 * 1024) return toast('Signature under 3MB', 'error'); signature_image = await readLogoDataUrl(sgf); }
    await call('PUT', '/saas/school-appearance', { attendance_mode: $('#sc-att-mode').value, period_count: Number($('#sc-pcount')?.value) || 8, login_key_type: $('#sc-key-type').value, id_label: $('#sc-idlabel').value.trim(), result_template: $('#sc-res-tpl').value, voucher_template: $('#sc-vou-tpl').value, stamp_image, signature_image, currency: $('#sc-currency').value.trim(), system_type: $('#sc-sys-type').value, apply_curriculum });
    await fetchSaasBootstrap(true); if (apply_curriculum) await loadAllSubjects();
    toast('✅ All Settings Saved!'); if (apply_curriculum) adminPanel();
  };

  function calcAmtClient(p, cycle) {
    const base = Number(p?.price) || 4000;
    if (cycle === 'yearly') return Number(p?.yearly_price) || base * 10;
    if (cycle === '6months') return Number(p?.six_month_price) || Math.round(base * 5.2);
    return base;
  }

  function buildDynamicMethodsHtml(methods, priceObj, slug, refCode, cycle = 'monthly') {
    const amt = calcAmtClient(priceObj, cycle), mode = priceObj?.checkout_mode || 'both', cLabel = cycle === 'yearly' ? '1 Year' : (cycle === '6months' ? '6 Months' : '1 Month');
    let h = `<div class="msg info" style="font-size:13px;margin-bottom:10px;"><b>Payable Amount:</b> ${esc(priceObj?.currency || '$')} ${Number(amt).toLocaleString()} (${cLabel} • Mode: ${esc(mode.toUpperCase())})</div>`;
    if (mode !== 'manual') {
      const polarUrl = (cycle === 'yearly' ? priceObj?.polar_yearly_url : cycle === '6months' ? priceObj?.polar_6m_url : priceObj?.polar_url) || priceObj?.polar_url || '';
      const paddleUrl = (cycle === 'yearly' ? priceObj?.paddle_yearly_url : cycle === '6months' ? priceObj?.paddle_6m_url : priceObj?.paddle_url) || priceObj?.paddle_url || '';
      if (polarUrl) h += `<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 Auto Card Checkout (Polar.sh)</b><div style="font-size:12px;color:#64748b;margin:4px 0 8px;">Auto-activates & builds Android APK!</div><a href="${esc(polarUrl + (polarUrl.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(slug || '')}&metadata[ref_code]=${encodeURIComponent(refCode || '')}&metadata[billing_cycle]=${cycle}`)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically via Polar</a></div>`;
      if (paddleUrl) h += `<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 Auto Card / PayPal (Paddle)</b><div style="font-size:12px;color:#64748b;margin:4px 0 8px;">Instant automated checkout!</div><a href="${esc(paddleUrl)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically via Paddle</a></div>`;
    }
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
      const d = await call('GET', '/saas/school-billing-apk'), sc = d.school, p6 = calcAmtClient(d.pricing, '6months'), yPrice = calcAmtClient(d.pricing, 'yearly'), paidHistory = d.paidHistory || [];
      window._lastAdminBillingData = d;
      b.innerHTML = `<div class="card"><h2>📱 My School Android App (APK), QR Code & Subscription</h2><div class="stat-summary-bar"><div class="stat-chip"><small>Portal ID</small><b>${esc(sc.slug)}</b></div><div class="stat-chip"><small>Reference Code</small><b>${esc(sc.ref_code || sc.slug)}</b></div><div class="stat-chip"><small>Status</small><b>${esc(sc.plan_status)} (${esc(sc.plan_cycle || 'monthly')})</b></div><div class="stat-chip"><small>Valid Until</small><b>${esc((sc.next_due_date || sc.trial_ends_at || '-').slice(0, 10))}</b></div></div><div class="doc-card" style="border-color:var(--gold-primary);"><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;"><img src="${d.apk.qrPreviewUrl}" style="width:92px;height:92px;border-radius:10px;border:1.5px solid #C8A24A;background:#fff;padding:4px;"><div><b>📲 Android App: ${d.apk.status === 'ready' ? '<span class="badge ok">✅ Ready!</span>' : d.apk.status === 'building' ? '<span class="badge leave">⏳ Building...</span>' : '<span class="badge lock">🔒 Paid Only</span>'}</b><div style="font-size:12px;color:#64748b;margin-top:4px;">Portal Link: <b>${location.origin}/?school=${esc(sc.slug)}</b></div></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;">${d.apk.status === 'ready' ? `<a href="${d.apk.downloadUrl}" target="_blank" class="share-btn wa" style="text-decoration:none;">⬇️ Download .APK</a>` : ''}<a href="${d.apk.qrDownloadUrl}" download="${esc(sc.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ QR PNG</a><button class="gray btn-xs" onclick="aTab('AppBilling')">🔄 Refresh</button></div></div><h3 style="margin-top:18px;">📜 My Complete Paid History (${paidHistory.length})</h3><div class="table-wrap"><table><tr><th>Paid Date</th><th>Plan</th><th>Amount</th><th>Method</th><th>Ref</th><th>Valid Until</th><th>Receipt</th></tr>${paidHistory.map((p, i) => `<tr><td>${esc(p.paid_date)}</td><td><b>${esc(p.month)} ${esc(p.year)}</b></td><td><b>${esc(sc.currency)} ${p.amount}</b></td><td>${esc(p.method)}</td><td><small>${esc(p.note || '-')}</small></td><td>${esc(p.next_due_after || '-')}</td><td><button class="btn-xs" onclick="window._saasPrintSubInvoice(${i})">🧾 Receipt</button></td></tr>`).join('') || '<tr><td colspan="7">No approved payments yet.</td></tr>'}</table></div><h3 style="margin-top:18px;">💳 Renew / Upgrade Plan</h3><div class="row theme-filter-bar"><div><label>Select Plan</label><select id="app-bill-cycle" class="custom-select" onchange="window._saasRefreshAdminBillingBox()"><option value="monthly">1 Month — ${esc(d.pricing.currency)} ${d.pricing.price}</option><option value="6months">6 Months — ${esc(d.pricing.currency)} ${p6}</option><option value="yearly">1 Year — ${esc(d.pricing.currency)} ${yPrice}</option></select></div></div><div id="admin-pay-details-box">${buildDynamicMethodsHtml(d.methods, d.pricing, sc.slug, sc.ref_code || '', 'monthly')}</div><div class="doc-card" style="display:block;"><b>Submit Renewal Payment + Screenshot</b><div class="row theme-filter-bar" style="margin-top:10px;"><select id="pay-method" class="custom-select">${(d.methods || []).map(m => `<option>${esc(m.title)}</option>`).join('') || '<option>Transfer</option>'}</select><input id="pay-trx" class="custom-input" placeholder="Transaction ID / Reference #"><input id="pay-proof" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input" title="Payment Screenshot"><input id="pay-note" class="custom-input" placeholder="Sender Name / Note"></div><button class="green" onclick="window._saasSubmitPay()">📤 Submit Renewal</button></div><h3 style="margin-top:16px;">⏳ Renewal Requests (${d.requests.length})</h3><div class="table-wrap"><table><tr><th>Date</th><th>Plan</th><th>Method</th><th>Amount</th><th>Trx ID</th><th>Status</th></tr>${d.requests.map(r => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td>${esc(r.billing_cycle || 'monthly')}</td><td>${esc(r.method)}</td><td>${esc(r.currency)} ${r.amount}</td><td>${esc(r.trx_id)}</td><td><span class="badge ${r.status === 'approved' ? 'ok' : r.status === 'rejected' ? 'lock' : 'leave'}">${esc(r.status)}</span></td></tr>`).join('') || '<tr><td colspan="6">None</td></tr>'}</table></div></div>`;
    } catch (e) { b.innerHTML = '<div class="card msg error">Failed to load billing.</div>'; }
  }

  window._saasPrintSubInvoice = idx => {
    const d = window._lastAdminBillingData, p = d?.paidHistory?.[idx], sc = d?.school, logo = d?.brandLogo || '/icon-192.png';
    if (!p || !sc) return;
    openModalBox(`<div id="print-sub-inv" style="width:100%;display:flex;justify-content:center;"><div class="receipt-box" style="margin:0 auto!important;width:100%;max-width:460px;"><div class="receipt-watermark" style="background-image:url('${logo}')"></div><div class="receipt-header"><img src="${logo}" alt="SchoolField"><h2>SchoolField Cloud</h2><p>SUBSCRIPTION PAYMENT RECEIPT</p></div><div class="receipt-body"><div class="receipt-row"><span>School</span><span>${esc(sc.name)} (${esc(sc.slug)})</span></div><div class="receipt-row"><span>Plan</span><span>${esc(p.month)} ${esc(p.year)}</span></div><div class="receipt-row"><span>Amount</span><span>${esc(sc.currency)} ${p.amount}</span></div><div class="receipt-row"><span>Method</span><span>${esc(p.method)}</span></div><div class="receipt-row"><span>Paid Date</span><span>${esc(p.paid_date)}</span></div><div class="receipt-row"><span>Valid Until</span><span>${esc(p.next_due_after || '-')}</span></div><div class="receipt-row"><span>Reference</span><span>${esc(p.note || '-')}</span></div></div><div class="receipt-footer">Official SchoolField Cloud Subscription Receipt</div></div></div><div style="text-align:center;margin-top:14px;display:flex;gap:8px;justify-content:center;"><button class="green btn-xs" onclick="printElement('print-sub-inv')">🖨️ Print Receipt</button><button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`, '560px');
  };
  window._saasRefreshAdminBillingBox = () => { const d = window._lastAdminBillingData; if (d && $('#admin-pay-details-box')) $('#admin-pay-details-box').innerHTML = buildDynamicMethodsHtml(d.methods, d.pricing, d.school.slug, d.school.ref_code || '', $('#app-bill-cycle')?.value || 'monthly'); };
  window._saasSubmitPay = async () => {
    const method = $('#pay-method').value, trx_id = $('#pay-trx').value.trim(), file = $('#pay-proof')?.files?.[0], pmLow = method.toLowerCase(), isAuto = pmLow.includes('polar') || pmLow.includes('paddle') || pmLow.includes('card');
    if (!isAuto && !trx_id) return toast('Enter Transaction ID', 'error');
    if (!isAuto && !file) return toast('Payment Screenshot is required!', 'error');
    let proof_image = ''; if (file) { if (file.size > 3 * 1024 * 1024) return toast('Max 3MB', 'error'); proof_image = await readLogoDataUrl(file); }
    await call('POST', '/saas/payment-submit', { billing_cycle: $('#app-bill-cycle')?.value || 'monthly', method, trx_id, proof_image, note: $('#pay-note').value.trim() });
    toast('✅ Renewal Submitted!'); renderAdminAppBilling();
  };

  if (typeof window.loadNotifications === 'function') {
    window.loadNotifications = async function (append = false) {
      const d = $('#notif-date')?.value || '', offset = append ? (window._allNotifications?.length || 0) : 0;
      try { const res = await call('GET', `/saas/notifications-paged?offset=${offset}` + (d ? '&date=' + encodeURIComponent(d) : '')), rows = res.rows || []; window._allNotifications = append ? [...(window._allNotifications || []), ...rows] : rows; filterNotificationsUI(); const box = $('#notif-list'); if (box) box.innerHTML = `<div class="msg info" style="font-size:12px;margin-bottom:10px;">⚡ Logs older than <b>${res.retentionDays || 30} days</b> auto-clear. Use Export for backups!</div>` + box.innerHTML + (rows.length >= 40 ? `<div style="text-align:center;margin-top:10px;"><button class="gray btn-xs" onclick="loadNotifications(true)">⬇️ Load 40 Older</button></div>` : ''); } catch (e) {}
    };
  }

  // SuperAdmin Controls (Universal Search + Password Vault + Gateways + Media + Support Chats)
  function enhanceSuperAdmin() {
    if (!sess || sess.role !== 'SuperAdmin') return;
    const menu = document.querySelector('.sidebar-menu'); if (!menu) return;
    const addM = (attr, lbl, tab) => { if (!menu.querySelector(`[${attr}="1"]`)) { const b = document.createElement('div'); b.className = 'sidebar-item'; b.setAttribute(attr, '1'); b.innerHTML = lbl; b.onclick = () => saTab(tab, b); menu.insertBefore(b, menu.lastElementChild); } };
    addM('data-sa-search', '🔍 Global User & Pass Search', 'SaasSearch');
    addM('data-sa-overview', '🚀 Approvals & Records', 'SaasOverview');
    addM('data-sa-support', '🤖 Support Chats <span class="chat-unread-pill" id="sa-support-unread-badge" style="display:none;"></span>', 'SaasSupportChats');
    addM('data-sa-paycfg', '💳 Gateways & Country Modes', 'SaasPayments');
    addM('data-sa-media', '🎬 Landing Media (Video/Img)', 'SaasMedia');
    addM('data-sa-boards', '📚 Boards & Default Test', 'SaasBoards');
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
    if (['SaasSearch', 'SaasOverview', 'SaasSupportChats', 'SaasPayments', 'SaasMedia', 'SaasBoards'].includes(name)) {
      $$('.sidebar-item').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active');
      if (name === 'SaasSearch') return renderSaasGlobalSearch();
      if (name === 'SaasOverview') return renderSaasOverview();
      if (name === 'SaasSupportChats') return renderSaasSupportChats();
      if (name === 'SaasPayments') return renderSaasPaymentsConfig();
      if (name === 'SaasMedia') return renderSaasMediaManager();
      if (name === 'SaasBoards') return renderSaasBoardsAndDemo();
    }
    const r = await _origSaTab(name, el); setTimeout(enhanceSuperAdmin, 60); return r;
  };

  async function renderSaasGlobalSearch() {
    const b = $('#sa-body');
    b.innerHTML = `
      <div class="sa-hero-head"><div><h2>🔍 SuperAdmin Global Search & Password Recovery</h2><small>Search any School, Admin, Teacher, Parent or Student — View/Set Passwords & Login Keys</small></div></div>
      <div class="card">
        <div class="row theme-filter-bar"><input id="sa-glob-q" class="custom-input m0" placeholder="Type Name, Username, Phone, Email, CNIC, Ref Code or School Code..." oninput="window._saRunGlobalSearch(this.value)" ${typeof NA !== 'undefined' ? NA : ''}></div>
        <div id="sa-glob-res"><div class="msg info">Type anything above to search across all schools!</div></div>
      </div>`;
  }
  window._saRunGlobalSearch = async q => {
    const box = $('#sa-glob-res'); if (!box) return;
    if (!q || q.trim().length < 2) { box.innerHTML = '<div class="msg info">Type at least 2 characters...</div>'; return; }
    const d = await call('GET', '/saas/superadmin/global-search?q=' + encodeURIComponent(q.trim()), undefined, true).catch(() => null);
    if (!d) return;
    box.innerHTML = `
      <h3>🏫 Schools (${d.schools.length})</h3>
      <div class="table-wrap"><table><tr><th>School</th><th>Ref / Code</th><th>Phone / Email</th><th>Status</th><th>Action</th></tr>${d.schools.map(s => `<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.slug)} • ${esc(s.ref_code || '-')}</td><td>${esc(s.phone || '-')} • ${esc(s.email || '-')}</td><td>${esc(s.plan_status)} / ${esc(s.status)}</td><td><button class="green btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z</button></td></tr>`).join('') || '<tr><td colspan="5">None</td></tr>'}</table></div>
      <h3>👑 School Admins (${d.admins.length})</h3>
      <div class="table-wrap"><table><tr><th>School</th><th>Name</th><th>Username</th><th>Saved Password</th><th>Action</th></tr>${d.admins.map(a => `<tr><td>${esc(a.school_name)}</td><td><b>${esc(a.name)}</b></td><td><code>${esc(a.user)}</code></td><td>${a.pass_plain ? `<code>${esc(a.pass_plain)}</code>` : '<small style="color:#64748b;">Legacy Hash</small>'}</td><td><button class="btn-xs" onclick="window._saQuickSetPass(${a.school_id},'Admin',${a.id},'${esc(a.user)}')">🔑 Set/Reset Pass</button></td></tr>`).join('') || '<tr><td colspan="5">None</td></tr>'}</table></div>
      <h3>👨‍🏫 Teachers (${d.teachers.length})</h3>
      <div class="table-wrap"><table><tr><th>School</th><th>Name</th><th>Username</th><th>Phone</th><th>Saved Password</th><th>Action</th></tr>${d.teachers.map(t => `<tr><td>${esc(t.school_name)}</td><td><b>${esc(t.name)}</b></td><td><code>${esc(t.user)}</code></td><td>${esc(t.phone || '-')}</td><td>${t.pass_plain ? `<code>${esc(t.pass_plain)}</code>` : '<small style="color:#64748b;">Legacy Hash</small>'}</td><td><button class="btn-xs" onclick="window._saQuickSetPass(${t.school_id},'Teacher',${t.id},'${esc(t.user)}')">🔑 Set/Reset Pass</button></td></tr>`).join('') || '<tr><td colspan="6">None</td></tr>'}</table></div>
      <h3>🎓 Students & Parents (${d.students.length})</h3>
      <div class="table-wrap"><table><tr><th>School</th><th>Student (Class)</th><th>Parent</th><th>Parent Login Key (No Password)</th><th>Phone</th></tr>${d.students.map(s => `<tr><td>${esc(s.school_name)}</td><td><b>${esc(s.name)}</b> (${esc(s.class)})</td><td>${esc(s.parent_name || '-')}</td><td><code>${esc(s.login_key || '-')}</code></td><td>${esc(s.phone || '-')}</td></tr>`).join('') || '<tr><td colspan="5">None</td></tr>'}</table></div>`;
  };
  window._saQuickSetPass = (school_id, role, user_id, uname) => {
    promptModal(`Set Password — ${uname}`, `Enter new password for ${role} (${uname}):`, async np => {
      await call('POST', '/saas/superadmin/set-user-password', { school_id, role, user_id, new_pass: np });
      toast(`✅ Updated! New password: ${np}`);
      window._saRunGlobalSearch($('#sa-glob-q')?.value || uname);
    }, false);
  };

  async function renderSaasMediaManager() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Media...</div>';
    const media = await call('GET', '/saas/media');
    b.innerHTML = `<div class="sa-hero-head"><div><h2>🎬 Landing Page Videos & Images Manager</h2><small>Upload images or add videos with Name & View Type (PC View or Mobile View)</small></div></div><div class="card"><div class="row theme-filter-bar"><div><label>Title / Name</label><input id="md-title" class="custom-input" placeholder="e.g. Admin Dashboard Tour"></div><div><label>Media Type</label><select id="md-type" class="custom-select"><option value="image">🖼️ Image</option><option value="video">🎥 Video (MP4 / YouTube)</option></select></div><div><label>Device View</label><select id="md-view" class="custom-select"><option value="pc">🖥️ PC / Desktop View</option><option value="mobile">📱 Mobile App View</option></select></div></div><div class="row theme-filter-bar"><div><label>Video / Image URL (YouTube / MP4 / Image)</label><input id="md-url" class="custom-input" placeholder="https://youtube.com/... or https://.../video.mp4"></div><div><label>OR Upload File (Max 4MB)</label><input id="md-file" type="file" accept="image/*,video/mp4,video/webm" class="custom-input" style="padding:7px;"></div></div><input id="md-desc" class="custom-input" placeholder="Short description (optional)"><button class="green" onclick="window._saUploadMedia()">⬆️ Add to Landing Page</button><h3 style="margin-top:20px;">Uploaded Landing Media (${media.length})</h3><div class="table-wrap"><table><tr><th>Title</th><th>Type</th><th>View</th><th>Preview</th><th>Del</th></tr>${media.map(m => `<tr><td><b>${esc(m.title)}</b><br><small>${esc(m.description || '')}</small></td><td>${esc(m.media_type)}</td><td><span class="badge info">${m.view_type === 'mobile' ? '📱 Mobile' : '🖥️ PC'}</span></td><td>${m.media_type === 'image' ? `<img src="${esc(m.media_data || m.media_url)}" style="height:44px;border-radius:6px;">` : `<small>${esc(m.media_url || 'Uploaded Video')}</small>`}</td><td><button class="red btn-xs" onclick="window._saDelMedia(${m.id})">🗑️</button></td></tr>`).join('') || '<tr><td colspan="5">No media added yet.</td></tr>'}</table></div></div>`;
  }
  window._saUploadMedia = async () => { const title = $('#md-title').value.trim(), media_type = $('#md-type').value, view_type = $('#md-view').value, media_url = $('#md-url').value.trim(), description = $('#md-desc').value.trim(), file = $('#md-file')?.files?.[0]; if (!title) return toast('Enter Title', 'error'); let media_data = ''; if (file) { if (file.size > 4 * 1024 * 1024) return toast('Max 4MB', 'error'); media_data = await readLogoDataUrl(file); } if (!media_url && !media_data) return toast('Provide URL or file', 'error'); await call('POST', '/saas/superadmin/media', { title, media_type, view_type, media_url, media_data, description }); toast('✅ Added!'); renderSaasMediaManager(); };
  window._saDelMedia = async id => { await call('DELETE', '/saas/superadmin/media/' + id); toast('Deleted'); renderSaasMediaManager(); };

  async function renderSaasSupportChats() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Support Chats...</div>';
    const d = await call('GET', '/saas/support-chat'), threads = d.threads || []; window._saSupThreads = threads;
    b.innerHTML = `<div class="sa-hero-head"><div><h2>🤖 Support Desk (Schools & Landing Visitors)</h2><small>Unread messages at the top — SuperAdmin can delete chats with automatic Admin notification</small></div></div><div class="card"><div class="chat-shell" id="sa-chat-shell"><div class="chat-sidebar" id="sa-sup-list">${threads.map(t => `<div class="chat-contact" onclick="window._saOpenSupThread('${t.type}',${t.school_id || 0},'${esc(t.visitor_key || '')}','${esc(t.name)}',this)"><div class="chat-avatar">${t.type === 'visitor' ? '🌐' : esc(t.name[0].toUpperCase())}</div><div style="flex:1;min-width:0;"><b>${esc(t.name)}</b><br><small style="color:#64748b;">${esc(t.lastMsg ? t.lastMsg.slice(0, 26) : (t.slug || 'No messages'))}</small></div>${t.unread ? `<span class="chat-unread-pill">${t.unread}</span>` : ''}</div>`).join('') || '<div class="msg info">No chats yet.</div>'}</div><div class="chat-window"><div class="chat-win-head" id="sa-chat-head"><span>Select a School or Visitor</span></div><div class="chat-messages" id="sa-chat-msgs"><div class="msg info">Select a thread on the left!</div></div><div class="chat-input-bar"><input id="sa-chat-inp" class="custom-input m0" placeholder="Reply..." onkeydown="if(event.key==='Enter')window._saSendSupportMsg()"><button class="green btn-xs" onclick="window._saSendSupportMsg()">Send ➤</button></div></div></div></div>`;
    if (threads.length) { const f = threads[0]; window._saOpenSupThread(f.type, f.school_id || 0, f.visitor_key || '', f.name); }
  }
  window._saSupTarget = null;
  window._saOpenSupThread = async (type, sid, vk, name, el) => {
    window._saSupTarget = { type, sid, vk, name };
    if (el) { document.querySelectorAll('#sa-sup-list .chat-contact').forEach(c => c.classList.remove('active')); el.classList.add('active'); const p = el.querySelector('.chat-unread-pill'); if (p) p.remove(); }
    const head = $('#sa-chat-head'); if (head) head.innerHTML = `<span>${type === 'visitor' ? '🌐 ' : '🏫 '}${esc(name)}</span><button class="red btn-xs" onclick="window._saDeleteSupportChat()">🗑️ Delete Chat</button>`;
    const msgs = await call('GET', `/saas/support-chat?${type === 'visitor' ? `visitor_key=${encodeURIComponent(vk)}` : `school_id=${sid}`}`).catch(() => []), box = $('#sa-chat-msgs');
    if (box) { box.innerHTML = msgs.length ? msgs.map(m => { const mine = m.sender_role === 'SuperAdmin'; return `<div class="chat-bubble ${m.sender_role === 'System' ? 'sys' : (mine ? 'mine' : 'theirs')}"><div>${esc(m.message)}</div><div class="chat-meta">${esc(m.sender_name)} • ${esc((m.created_at || '').slice(11, 16))} ${mine ? `<span class="${m.is_read ? 'chat-tick-read' : ''}">${m.is_read ? '✓✓' : '✓'}</span>` : ''}</div></div>`; }).join('') : '<div class="msg info">No messages yet.</div>'; box.scrollTop = box.scrollHeight; }
    pollPortalAlerts();
  };
  window._saSendSupportMsg = async () => { const inp = $('#sa-chat-inp'), t = window._saSupTarget; if (!inp || !t) return; const message = inp.value.trim(); if (!message) return; inp.value = ''; await call('POST', '/saas/support-chat', t.type === 'visitor' ? { visitor_key: t.vk, message } : { school_id: t.sid, message }); window._saOpenSupThread(t.type, t.sid, t.vk, t.name); };
  window._saDeleteSupportChat = () => { const t = window._saSupTarget; if (!t) return; confirmModal('Delete Chat', `Delete chat for "${t.name}"?`, async () => { toast((await call('DELETE', `/saas/superadmin/support-chat?${t.type === 'visitor' ? `visitor_key=${encodeURIComponent(t.vk)}` : `school_id=${t.sid}`}`)).message); window._saOpenSupThread(t.type, t.sid, t.vk, t.name); }); };

  async function renderSaasOverview() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading SuperAdmin Control...</div>';
    const d = await call('GET', '/saas/superadmin/overview'); window._saOverviewData = d; const pendCount = d.pendingSignups.length + d.renewalRequests.length;
    b.innerHTML = `<div class="sa-hero-head"><div><h2>🛡️ SchoolField Executive Control</h2><small>Approvals, Subscriptions Ledger, Trials & Branded APKs</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="green btn-xs" onclick="saTab('SaasSearch')">🔍 Global Search & Passwords</button><button class="gray btn-xs" onclick="saTab('SaasPayments')">💳 Gateways</button></div></div><div class="card"><div class="stat-summary-bar"><div class="stat-chip"><small>⏳ Pending Approvals</small><b style="color:#d97706;">${pendCount}</b></div><div class="stat-chip"><small>💎 Paid Schools</small><b>${d.paidSchools.length}</b></div><div class="stat-chip"><small>📜 Subscription Payments</small><b>${(d.allPayments || []).length}</b></div><div class="stat-chip"><small>🕐 Trials</small><b>${d.trialSchools.length}</b></div></div><div class="tabs" id="sa-ov-tabs"><div class="tab active" onclick="window._saSwitchOv('pending',this)">⏳ Pending Approvals (${pendCount})</div><div class="tab" onclick="window._saSwitchOv('paid',this)">💎 Subscribed Schools (${d.paidSchools.length})</div><div class="tab" onclick="window._saSwitchOv('records',this)">📜 All Purchase Records (${(d.allPayments || []).length})</div><div class="tab" onclick="window._saSwitchOv('trial',this)">🕐 Trials (${d.trialSchools.length})</div></div><div id="sa-ov-body"></div></div>`;
    window._saSwitchOv('pending', document.querySelector('#sa-ov-tabs .tab'));
  }
  window._saViewProofImg = (imgData, title) => openModalBox(`<h3 style="margin-top:0;">🖼️ Payment Screenshot — ${esc(title)}</h3><div style="text-align:center;"><img src="${imgData}" style="max-width:100%;max-height:70vh;border-radius:10px;border:1px solid #ddd;"></div><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:12px;">Close</button>`, '620px');

  window._saSwitchOv = function (tab, el) {
    $$('#sa-ov-tabs .tab').forEach(t => t.classList.remove('active')); if (el) el.classList.add('active');
    const d = window._saOverviewData, box = $('#sa-ov-body'); if (!d || !box) return;
    if (tab === 'pending') {
      box.innerHTML = `<h3>🆕 New Signups Awaiting Verification (${d.pendingSignups.length})</h3><div class="table-wrap"><table><tr><th>Ref / Logo</th><th>School & Contact</th><th>Plan, Trx & Screenshot</th><th>Action</th></tr>${d.pendingSignups.map((p, i) => `<tr><td><b>${esc(p.ref_code)}</b><br>${p.logo ? `<img src="${p.logo}" style="width:42px;height:42px;object-fit:contain;border-radius:8px;border:1px solid #ddd;">` : '<small>No Logo</small>'}</td><td><b>${esc(p.name)}</b> (${esc(p.slug)})<br><small>Admin: ${esc(p.admin_user)} • 📞 ${esc(p.phone || '-')} • ✉️ ${esc(p.email || '-')}</small></td><td><span class="badge info">${esc(p.billing_cycle)}</span> <b>${esc(p.currency)} ${p.amount}</b><br><small>${esc(p.pay_method)} • <code>${esc(p.trx_id || '-')}</code></small>${p.proof_image ? `<br><button class="btn-xs" style="margin-top:4px;" onclick="window._saViewProofImg(window._saOverviewData.pendingSignups[${i}].proof_image,'${esc(p.name)}')">🖼️ Screenshot</button>` : ''}</td><td style="display:flex;gap:6px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saApproveSignup(${p.id})">✅ Verify & Build APK</button><button class="red btn-xs" onclick="window._saRejectSignup(${p.id})">✕</button></td></tr>`).join('') || '<tr><td colspan="4">No pending signups.</td></tr>'}</table></div>
      <h3 style="margin-top:18px;">💳 Renewal Requests (${d.renewalRequests.length})</h3><div class="table-wrap"><table><tr><th>Date</th><th>School</th><th>Plan</th><th>Amount, Trx & Screenshot</th><th>Action</th></tr>${d.renewalRequests.map((r, i) => `<tr><td>${esc((r.created_at || '').slice(0, 10))}</td><td><b>${esc(r.school_name)}</b></td><td>${esc(r.billing_cycle || 'monthly')}</td><td><b>${esc(r.currency)} ${r.amount}</b><br><small>${esc(r.method)} • <code>${esc(r.trx_id)}</code></small>${r.proof_image ? `<br><button class="btn-xs" style="margin-top:4px;" onclick="window._saViewProofImg(window._saOverviewData.renewalRequests[${i}].proof_image,'${esc(r.school_name)}')">🖼️ Screenshot</button>` : ''}</td><td><button class="green btn-xs" onclick="window._saApproveRenew(${r.id})">✅ Approve</button> <button class="red btn-xs" onclick="window._saRejectRenew(${r.id})">✕</button></td></tr>`).join('') || '<tr><td colspan="5">None</td></tr>'}</table></div>`;
    } else if (tab === 'paid') {
      box.innerHTML = `<div class="table-wrap"><table><tr><th>School</th><th>Region</th><th>Plan</th><th>Expiry</th><th>Status / APK</th><th>Actions</th></tr>${d.paidSchools.map(s => `<tr><td><b>${esc(s.name)}</b><br><small>${esc(s.slug)} • Ref: ${esc(s.ref_code || '-')} • 📞 ${esc(s.phone || '-')}</small></td><td>${esc(s.country || 'PK')} • ${esc(s.system_type || '')}</td><td><span class="badge info">${esc(s.plan_cycle || 'monthly')}</span> <b>${esc(s.currency || 'Rs.')} ${s.monthly_fee || 0}</b></td><td>Exp: <b>${esc(s.next_due_date || '-')}</b></td><td><span class="badge ${s.status === 'active' ? 'ok' : 'lock'}">${esc(s.status)}</span> <small>APK: ${esc(s.apk_status || 'none')}</small></td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z</button><button class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 APK</button><a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;">⬇️ QR</a><button class="${s.status === 'active' ? 'red' : 'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}')">${s.status === 'active' ? '🔒' : '🔓'}</button></td></tr>`).join('') || '<tr><td colspan="6">None</td></tr>'}</table></div>`;
    } else if (tab === 'records') {
      box.innerHTML = `<div class="table-wrap"><table><tr><th>Paid Date</th><th>School</th><th>Plan</th><th>Amount</th><th>Method</th><th>Ref / Trx</th><th>Valid Until</th></tr>${(d.allPayments || []).map(p => `<tr><td>${esc(p.paid_date)}</td><td><b>${esc(p.school_name)}</b></td><td>${esc(p.month)} ${esc(p.year)}</td><td><b>${p.amount}</b></td><td>${esc(p.method)}</td><td><small>${esc(p.note || '-')}</small></td><td><b>${esc(p.next_due_after || '-')}</b></td></tr>`).join('') || '<tr><td colspan="7">No records yet.</td></tr>'}</table></div>`;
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
    b.innerHTML = `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><div><h2 class="m0">📋 ${esc(s.name)}</h2><small>${esc(s.slug)} • Ref: ${esc(s.ref_code || '-')} • ${esc(s.system_type)} • 📞 ${esc(s.phone || '-')} • ✉️ ${esc(s.email || '-')}</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn-xs" onclick="downloadSchoolFullData(${s.id},'${esc(s.name)}')">📥 Full Backup</button><button class="green btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button><a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:8px 12px;">⬇️ QR</a><button class="gray btn-xs" onclick="renderSaasOverview()">← Back</button></div></div><div class="stat-summary-bar"><div class="stat-chip"><small>Admins</small><b>${d.admins.length}</b></div><div class="stat-chip"><small>Teachers</small><b>${d.teachers.length}</b></div><div class="stat-chip"><small>Students</small><b>${d.students.length}</b></div><div class="stat-chip"><small>Payments</small><b>${d.billingHistory.length}</b></div></div><h3>👑 Admins</h3><div class="table-wrap"><table><tr><th>Name</th><th>User</th><th>Saved Password</th><th>Action</th></tr>${d.admins.map(a => `<tr><td>${esc(a.name)}</td><td><code>${esc(a.user)}</code></td><td>${a.pass_plain ? `<code>${esc(a.pass_plain)}</code>` : '<small>Legacy</small>'}</td><td><button class="btn-xs" onclick="window._saQuickSetPass(${s.id},'Admin',${a.id},'${esc(a.user)}')">🔑 Set Pass</button></td></tr>`).join('') || '<tr><td colspan="4">None</td></tr>'}</table></div><h3>👨‍🏫 Teachers</h3><div class="table-wrap"><table><tr><th>Name</th><th>User</th><th>Phone</th><th>Saved Password</th><th>Action</th></tr>${d.teachers.map(t => `<tr><td>${esc(t.name)}</td><td><code>${esc(t.email)}</code></td><td>${esc(t.phone || '-')}</td><td>${t.pass_plain ? `<code>${esc(t.pass_plain)}</code>` : '<small>Legacy</small>'}</td><td><button class="btn-xs" onclick="window._saQuickSetPass(${s.id},'Teacher',${t.id},'${esc(t.email)}')">🔑 Set Pass</button></td></tr>`).join('') || '<tr><td colspan="5">None</td></tr>'}</table></div><h3>🎓 Students</h3><div class="table-wrap"><table><tr><th>Name</th><th>Parent</th><th>Class</th><th>Login Key</th></tr>${d.students.map(st => `<tr><td>${esc(st.name)}</td><td>${esc(st.parent_name || '-')}</td><td>${esc(st.class)}</td><td><code>${esc(st.cnic || '-')}</code></td></tr>`).join('') || '<tr><td colspan="4">None</td></tr>'}</table></div></div>`;
  };

  async function renderSaasPaymentsConfig() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading Gateways...</div>';
    const cfg = await call('GET', '/saas/superadmin/config'); window._saSaasCfg = cfg; const list = cfg.custom_payments || [];
    b.innerHTML = `<div class="sa-hero-head"><div><h2>💳 Foreign & Local Gateways + Country Modes</h2><small>Select Manual Only, Auto (Polar/Paddle) Only, or Both + Pick Exact Methods per Country</small></div><button class="green btn-xs" onclick="window._saOpenPayMethodModal(-1)">➕ Add Custom Gateway</button></div><div class="card"><div class="row theme-filter-bar"><div><label>Platform URL (Domain for APKs)</label><input id="scfg-url" class="custom-input" value="${esc(cfg.platform_url || location.origin)}"></div><div><label>Trial Hours</label><input id="scfg-trial" type="number" class="custom-input" value="${cfg.trial_hours || 24}"></div><div><label>Demo Timer (Min)</label><input id="scfg-demo" type="number" class="custom-input" value="${cfg.demo_minutes || 60}"></div><div><label>Log Retention (Days)</label><input id="scfg-logdays" type="number" class="custom-input" value="${cfg.log_retention_days || 30}"></div></div><div class="doc-card" style="background:#FAF5E8;border-color:var(--gold-primary);"><div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;"><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="scfg-freetrial" ${cfg.free_trial_enabled ? 'checked' : ''} onchange="window._saQuickToggleTrial(this.checked)"><span><b>24h Free Trial:</b> <span class="badge ${cfg.free_trial_enabled ? 'ok' : 'lock'}">${cfg.free_trial_enabled ? 'ON' : 'PAID ONLY'}</span></span></label><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="scfg-autolock" ${cfg.auto_lock_expired ? 'checked' : ''}> <span>Auto-Lock Expired Schools</span></label></div><button class="red btn-xs" onclick="window._saRunCleanup()">🧹 Run Cleanup</button></div><h3>🌐 All Gateways (EasyPaisa, JazzCash, Bank, Polar, Paddle, Binance, PayPal, Payoneer, Custom)</h3><div class="table-wrap"><table><tr><th>Gateway</th><th>Scope</th><th>Fields / Link</th><th>Status</th><th>Actions</th></tr>${list.map((m, idx) => `<tr><td><b>${esc(m.title)}</b></td><td><select class="custom-select m0" style="padding:5px 28px 5px 10px;font-size:12px;" onchange="window._saChangeScope(${idx},this.value)"><option value="PK" ${m.scope === 'PK' ? 'selected' : ''}>🇵🇰 Pakistan</option><option value="US" ${m.scope === 'US' ? 'selected' : ''}>🇺🇸 USA Only</option><option value="ME" ${m.scope === 'ME' ? 'selected' : ''}>🇦🇪 Middle East</option><option value="UK" ${m.scope === 'UK' ? 'selected' : ''}>🇬🇧 UK Only</option><option value="IN" ${m.scope === 'IN' ? 'selected' : ''}>🇮🇳 India Only</option><option value="GLOBAL" ${m.scope === 'GLOBAL' ? 'selected' : ''}>🌍 All Foreign</option><option value="ALL" ${m.scope === 'ALL' ? 'selected' : ''}>🌐 All Countries</option></select></td><td>${m.checkout_url ? `<div><small>🔗 ${esc(m.checkout_url)}</small></div>` : ''}${(m.fields || []).map(f => `<div style="font-size:12px;"><b>${esc(f.label)}:</b> <code>${esc(f.value)}</code></div>`).join('')}</td><td><button class="${m.enabled ? 'green' : 'gray'} btn-xs" onclick="window._saTogglePayMethod(${idx})">${m.enabled ? '✅ ON' : '⭕ OFF'}</button></td><td style="display:flex;gap:4px;"><button class="btn-xs" onclick="window._saOpenPayMethodModal(${idx})">✏️ Edit</button><button class="red btn-xs" onclick="window._saDelPayMethod(${idx})">🗑️</button></td></tr>`).join('')}</table></div><div class="row theme-filter-bar"><div><label>Polar Webhook Secret</label><input id="scfg-psec" type="password" class="custom-input" value="${esc(cfg.polar_webhook_secret || '')}" placeholder="whsec_..."></div><div><label>Paddle Webhook Secret</label><input id="scfg-padsec" type="password" class="custom-input" value="${esc(cfg.paddle_webhook_secret || '')}" placeholder="pdl_ntfset_..."></div></div><h3>💰 Country Pricing (1 Month, 6 Months, 1 Year) + Mode + Allowed Methods</h3><div class="table-wrap"><table><tr><th>Region & Allowed Gateways</th><th>Mode</th><th>Currency</th><th>1 Mo / 6 Mo / 1 Yr</th><th>Polar / Paddle Checkout Links</th></tr>${Object.entries(cfg.pricing).map(([k, p]) => {
      const am = Array.isArray(p.allowed_methods) ? p.allowed_methods : [];
      return `<tr><td><b>${esc(p.label)}</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">${list.filter(m => m.enabled).map(m => `<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;margin:0;"><input type="checkbox" class="scfg-am" data-key="${k}" value="${esc(m.id)}" ${(!am.length || am.includes(m.id)) ? 'checked' : ''}> ${esc(m.title.split(' ')[0])}</label>`).join('')}</div></td><td><select class="scfg-pmode custom-select m0" data-key="${k}" style="padding:6px 26px 6px 8px;font-size:12px;"><option value="manual" ${p.checkout_mode === 'manual' ? 'selected' : ''}>Manual Only</option><option value="auto" ${p.checkout_mode === 'auto' ? 'selected' : ''}>Auto Only</option><option value="both" ${(!p.checkout_mode || p.checkout_mode === 'both') ? 'selected' : ''}>Both</option></select></td><td><input class="scfg-pcur custom-input m0" data-key="${k}" value="${esc(p.currency)}"></td><td><input type="number" class="scfg-pamt custom-input m0" data-key="${k}" value="${p.price}" placeholder="1M" style="margin-bottom:4px!important;"><input type="number" class="scfg-p6amt custom-input m0" data-key="${k}" value="${p.six_month_price || Math.round(p.price * 5.2)}" placeholder="6M" style="margin-bottom:4px!important;"><input type="number" class="scfg-pyamt custom-input m0" data-key="${k}" value="${p.yearly_price || p.price * 10}" placeholder="1Y"></td><td><input class="scfg-purl custom-input m0" data-key="${k}" value="${esc(p.polar_url || '')}" placeholder="Polar 1M" style="margin-bottom:3px!important;"><input class="scfg-p6url custom-input m0" data-key="${k}" value="${esc(p.polar_6m_url || '')}" placeholder="Polar 6M" style="margin-bottom:3px!important;"><input class="scfg-pyurl custom-input m0" data-key="${k}" value="${esc(p.polar_yearly_url || '')}" placeholder="Polar 1Y" style="margin-bottom:3px!important;"><input class="scfg-padurl custom-input m0" data-key="${k}" value="${esc(p.paddle_url || '')}" placeholder="Paddle 1M" style="margin-bottom:3px!important;"><input class="scfg-pad6url custom-input m0" data-key="${k}" value="${esc(p.paddle_6m_url || '')}" placeholder="Paddle 6M" style="margin-bottom:3px!important;"><input class="scfg-padyurl custom-input m0" data-key="${k}" value="${esc(p.paddle_yearly_url || '')}" placeholder="Paddle 1Y"></td></tr>`;
    }).join('')}</table></div><button class="green w-100" onclick="window._saSaveSaasConfig()">💾 Save All Settings</button></div>`;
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
    const obj = { id: editIdx >= 0 ? cfg.custom_payments[editIdx].id : ('cp_' + Date.now()), scope: $('#pm-scope').value, gateway: title.toLowerCase().includes('polar') ? 'polar' : title.toLowerCase().includes('paddle') ? 'paddle' : 'custom', type: $('#pm-url').value.trim() ? 'checkout_link' : 'manual', title, checkout_url: $('#pm-url').value.trim(), fields, enabled: editIdx >= 0 ? cfg.custom_payments[editIdx].enabled : true };
    cfg.custom_payments = cfg.custom_payments || []; if (editIdx >= 0) cfg.custom_payments[editIdx] = obj; else cfg.custom_payments.push(obj);
    await call('PUT', '/saas/superadmin/config', cfg); $('.modal-overlay').remove(); toast('✅ Saved!'); renderSaasPaymentsConfig();
  };
  window._saSaveSaasConfig = async () => {
    const cfg = JSON.parse(JSON.stringify(window._saSaasCfg || {}));
    cfg.platform_url = $('#scfg-url').value.trim(); cfg.free_trial_enabled = !!$('#scfg-freetrial').checked; cfg.trial_hours = Number($('#scfg-trial').value) || 24; cfg.demo_minutes = Number($('#scfg-demo').value) || 60; cfg.log_retention_days = Number($('#scfg-logdays').value) || 30; cfg.auto_lock_expired = !!$('#scfg-autolock').checked; cfg.polar_webhook_secret = $('#scfg-psec').value.trim(); cfg.paddle_webhook_secret = $('#scfg-padsec').value.trim();
    $$('.scfg-pcur').forEach(inp => { const k = inp.dataset.key; if (cfg.pricing[k]) {
      cfg.pricing[k].checkout_mode = document.querySelector(`.scfg-pmode[data-key="${k}"]`).value; cfg.pricing[k].currency = inp.value.trim();
      cfg.pricing[k].price = Number(document.querySelector(`.scfg-pamt[data-key="${k}"]`).value) || 0;
      cfg.pricing[k].six_month_price = Number(document.querySelector(`.scfg-p6amt[data-key="${k}"]`).value) || 0;
      cfg.pricing[k].yearly_price = Number(document.querySelector(`.scfg-pyamt[data-key="${k}"]`).value) || 0;
      cfg.pricing[k].polar_url = document.querySelector(`.scfg-purl[data-key="${k}"]`).value.trim();
      cfg.pricing[k].polar_6m_url = document.querySelector(`.scfg-p6url[data-key="${k}"]`).value.trim();
      cfg.pricing[k].polar_yearly_url = document.querySelector(`.scfg-pyurl[data-key="${k}"]`).value.trim();
      cfg.pricing[k].paddle_url = document.querySelector(`.scfg-padurl[data-key="${k}"]`).value.trim();
      cfg.pricing[k].paddle_6m_url = document.querySelector(`.scfg-pad6url[data-key="${k}"]`).value.trim();
      cfg.pricing[k].paddle_yearly_url = document.querySelector(`.scfg-padyurl[data-key="${k}"]`).value.trim();
      cfg.pricing[k].allowed_methods = Array.from(document.querySelectorAll(`.scfg-am[data-key="${k}"]:checked`)).map(x => x.value);
    } });
    await call('PUT', '/saas/superadmin/config', cfg); toast('✅ Saved!');
  };
  window._saRunCleanup = async () => { toast('Cleaning...', 'info'); toast('✅ Done! ' + ((await call('POST', '/saas/superadmin/run-cleanup')).summary?.join(', ') || '')); };

  async function renderSaasBoardsAndDemo() {
    const b = $('#sa-body'); b.innerHTML = '<div class="card">Loading...</div>';
    const d = await call('GET', '/saas/superadmin/overview'), ds = d.demoStats, dr = d.demoRow;
    b.innerHTML = `<div class="card"><h2>🧪 Live Demo Monitor</h2><p>Students: <b>${ds.students}</b> • Teachers: <b>${ds.teachers}</b> • Records: <b>${ds.records}</b></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">${dr ? `<button class="green btn-xs" onclick="window._saInspectFullSchool(${dr.id})">📋 Inspect Demo</button>` : ''}<button class="red btn-xs" onclick="call('POST','/saas/superadmin/demo-reset').then(()=>{toast('Reset!');renderSaasBoardsAndDemo();})">🔄 Reset Demo</button></div><h2>📚 Test Any Country/Board Inside Default School</h2>${d.boards.map(bd => `<div class="doc-card" style="display:block;"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;"><b style="color:var(--theme-mid);">${esc(bd.label)}</b><span class="badge info">${esc(bd.currency)} • ${esc(bd.id_label)}</span></div><div style="font-size:12px;"><b>Classes:</b> ${esc(bd.classes.join(', '))}</div><div style="font-size:12px;margin-top:3px;"><b>Exams:</b> ${esc(bd.exams.slice(0, 8).join(', '))}...</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;"><button class="green btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Admin')">👑 Admin</button><button class="btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Teacher')">👨‍🏫 Teacher</button><button class="gray btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Parent')">👨‍👩‍👧 Parent</button></div></div>`).join('')}</div>`;
  }
  window._saTestDefaultPortal = async (system_type, role) => { toast(`Opening ${role} (${system_type})...`, 'info'); const r = await call('POST', '/saas/superadmin/test-default-portal', { system_type, role }); token = r.token; sess = { role: r.role, name: r.name, id: r.id, school: r.school || 'default' }; setSchoolSlug(sess.school); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess)); await loadBgLogo(); if (role !== 'Parent') await loadAllSubjects(); if (role === 'Admin') adminPanel(); else if (role === 'Teacher') teacherPanel(); else parentPanel(); showWelcomeAnimation(role, r.name); };

  // ====== FULL-WIDTH SAAS LANDING PAGE (ALL COUNTRIES + 6M PLAN + 3 PORTALS A-Z + PC/MOBILE MEDIA + CONTACT US) ======
  function shouldShowSaasLanding() { return !token && !(new URLSearchParams(location.search).get('school') || '').trim(); }
  function renderMediaEmbed(m) {
    const src = m.media_data || m.media_url || '';
    if (m.media_type === 'image') return `<img src="${esc(src)}" alt="${esc(m.title)}">`;
    if (src.includes('youtube.com/watch?v=')) return `<iframe height="220" src="https://www.youtube.com/embed/${esc(src.split('v=')[1].split('&')[0])}" frameborder="0" allowfullscreen></iframe>`;
    if (src.includes('youtu.be/')) return `<iframe height="220" src="https://www.youtube.com/embed/${esc(src.split('youtu.be/')[1].split('?')[0])}" frameborder="0" allowfullscreen></iframe>`;
    return `<video controls src="${esc(src)}"></video>`;
  }

  function paintSaasLanding(boot) {
    const appEl = document.getElementById('app'); if (!appEl) return;
    const pricing = boot?.pricing || FALLBACK_BOOT.pricing, curCountry = window._saasState.selectedCountry || 'ALL', activeKey = window._saasState.selectedPreset || 'PK_BOARDS', cycle = window._saasState.cycle || 'monthly', trialOn = !!boot?.free_trial_enabled, logoSrc = boot?.brandLogo || '/icon-192.png', media = boot?.media || [], vDev = window._saasState.viewDevice || 'pc';
    const devMedia = media.filter(m => m.view_type === vDev);
    const mediaHtml = devMedia.length ? `<div class="media-grid">${devMedia.map(m => `<div class="media-item">${renderMediaEmbed(m)}<b style="display:block;margin-top:8px;font-size:13.5px;color:#153324;">${esc(m.title)}</b>${m.description ? `<small style="color:#64748b;">${esc(m.description)}</small>` : ''}</div>`).join('')}</div>`
      : `<div style="padding:28px;text-align:center;background:#F8FAFC;color:#153324;"><b>${vDev === 'pc' ? '🖥️ PC & Laptop Real-Glass Card Hub' : '📱 Dedicated School Android .APK & Mobile View'}</b><p style="font-size:13px;color:#64748b;margin:6px 0 0;">Upload showcase screenshots & tour videos from SuperAdmin → Landing Media Manager!</p></div>`;

    appEl.innerHTML = `<div class="saas-page" id="saas-landing-page"><div class="saas-nav-wrap"><div class="saas-nav-inner"><div style="display:flex;align-items:center;gap:12px;"><div class="saas-logo-box"><img src="${esc(logoSrc)}" alt="SchoolField"></div><div><h2 class="m0" style="font-size:19px;color:#153324;">SchoolField Cloud</h2><small style="color:#68766B;font-weight:600;">Global School ERP + Branded Android App</small></div></div><div class="saas-nav-links"><a onclick="document.getElementById('sec-demo')?.scrollIntoView({behavior:'smooth'})">Live Demo</a><a onclick="document.getElementById('sec-packages')?.scrollIntoView({behavior:'smooth'})">Packages</a><a onclick="document.getElementById('sec-showcase')?.scrollIntoView({behavior:'smooth'})">PC & Mobile</a><a onclick="document.getElementById('sec-portals')?.scrollIntoView({behavior:'smooth'})">All Portals</a><a onclick="document.getElementById('sec-contact')?.scrollIntoView({behavior:'smooth'})">Contact Us</a></div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><select id="landing-country-sel" class="custom-select m0" style="width:auto;padding:8px 34px 8px 12px;font-size:12.5px;" onchange="window._saasSwitchCountry(this.value)">${COUNTRY_PRESETS_UI.map(c => `<option value="${c.code}" ${c.code === curCountry ? 'selected' : ''}>${c.label}</option>`).join('')}</select><button class="gray btn-xs" onclick="window._saasOpenCheckStatusModal()">🔍 Order Status</button><button class="gray btn-xs" onclick="window._saasOpenClientSignIn()">🔐 Client Login</button><button class="green btn-xs" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button></div></div></div>
      <div class="saas-wrap">
        <div class="saas-hero" id="sec-demo">
          <div class="saas-panel">
            <div class="saas-tag">✨ ${boot?.activeSchoolsCount || 1}+ Active Schools • Add Unlimited Classes, Subjects, Exams & Grading!</div>
            <div class="saas-h1">All-in-One School ERP & Branded Android App — Built for Every Country</div>
            <p style="color:#5B6B60;font-size:14.5px;margin-bottom:14px;">Dedicated cloud database per school, custom logo Android APK & QR Code, flexible Daily/Period/Subject attendance, 5 result & voucher templates with Principal Signature & School Stamp, live support & complete accounting ledger.</p>
            <div style="font-size:12px;font-weight:800;color:#19472F;">🧪 TRY 1-HOUR INTERACTIVE DEMO (CREATE STUDENTS, CHAT & TEST ALL 3 PORTALS):</div>
            <div class="saas-demo-row"><button class="saas-demo-btn" onclick="window._saasDemoLogin('Admin')"><span style="font-size:22px;">👑</span><span>Admin Demo</span></button><button class="saas-demo-btn" onclick="window._saasDemoLogin('Teacher')"><span style="font-size:22px;">👨‍🏫</span><span>Teacher Demo</span></button><button class="saas-demo-btn" onclick="window._saasDemoLogin('Parent')"><span style="font-size:22px;">👨‍👩‍👧</span><span>Parent Demo</span></button></div>
            <div><b style="font-size:13px;color:#153324;">🌐 Preview Any Country / Board Curriculum:</b><div class="saas-chip-list" id="saas-board-chips"></div><div class="saas-spec-box" id="saas-preset-preview"></div></div>
          </div>
          <div class="saas-plan-box" id="sec-pricing">
            <div><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><span style="font-size:12px;font-weight:700;color:#E5C878;text-transform:uppercase;">Selected Plan</span><div class="saas-cycle-toggle"><button type="button" class="saas-cycle-btn ${cycle === 'monthly' ? 'active' : ''}" onclick="window._saasSetCycle('monthly',this)">1 Mo</button><button type="button" class="saas-cycle-btn ${cycle === '6months' ? 'active' : ''}" onclick="window._saasSetCycle('6months',this)">6 Mo</button><button type="button" class="saas-cycle-btn ${cycle === 'yearly' ? 'active' : ''}" onclick="window._saasSetCycle('yearly',this)">1 Yr</button></div></div><div id="saas-price-display" style="font-size:34px;font-weight:800;color:#fff;margin:6px 0;"></div><div id="saas-plan-region-label" style="font-size:13px;color:#D2DDD6;margin-bottom:10px;"></div>
            <div class="saas-wa-notice">💬 <b>Package Payment Support:</b> Whenever you complete a package payment, please make sure to chat with our company WhatsApp at <a href="https://wa.me/923360905180" target="_blank" rel="noopener">+923360905180</a> for instant verification & app setup!</div></div>
            <div><button type="button" class="w-100" onclick="window._saasOpenRegisterModal('direct_buy')" style="background:linear-gradient(135deg,#E5C878,#C8A24A)!important;color:#133423!important;font-weight:800!important;margin-bottom:10px;">💎 Subscribe & Get Your App Now</button>${trialOn ? `<button type="button" class="gray w-100" onclick="window._saasOpenRegisterModal('trial')" style="margin-bottom:10px;">⏳ Start ${boot?.trial_hours || 24}-Hour Free Trial</button>` : ''}<div style="text-align:center;font-size:11.5px;color:#CBD5E1;">⚡ Instant Credentials & Reference Slip Included</div></div>
          </div>
        </div>

        <h2 style="text-align:center;margin:28px 0 14px;" id="sec-packages">🌍 All Countries & Boards Packages (${cycle === 'yearly' ? '1 Year' : cycle === '6months' ? '6 Months' : '1 Month'})</h2>
        <div class="pkg-grid">${Object.entries(pricing).map(([k, p]) => { const amt = calcAmtClient(p, cycle); return `<div class="pkg-card"><div><span class="badge info">${esc(p.country)} • ${esc((p.checkout_mode || 'both').toUpperCase())}</span><h3 style="margin:8px 0 4px;">${esc(p.label)}</h3><div style="font-size:26px;font-weight:800;color:#19472F;margin:8px 0;">${esc(p.currency)} ${Number(amt).toLocaleString()} <small style="font-size:12px;color:#64748b;">/${cycle === 'yearly' ? 'yr' : cycle === '6months' ? '6mo' : 'mo'}</small></div><div style="font-size:12px;color:#64748b;margin-bottom:12px;">Cloud DB • Android .APK • QR Code • All 3 Portals</div></div><button class="green w-100" onclick="window._saasState.selectedPreset='${k}';window._saasOpenRegisterModal('direct_buy')">Subscribe ${esc(p.country)} →</button></div>`; }).join('')}</div>

        <div class="showcase-box" id="sec-showcase">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;"><div><h2 class="m0">🖥️ PC & 📱 Mobile Interactive Showcase</h2><small style="color:#64748b;">Switch between Desktop Web Portal & Mobile Android App views</small></div><div style="display:flex;gap:8px;"><button class="${vDev === 'pc' ? 'green' : 'gray'} btn-xs" onclick="window._saasState.viewDevice='pc';window._saasRepaintLanding()">🖥️ PC View</button><button class="${vDev === 'mobile' ? 'green' : 'gray'} btn-xs" onclick="window._saasState.viewDevice='mobile';window._saasRepaintLanding()">📱 Mobile View</button></div></div>
          ${vDev === 'pc' ? `<div class="frame-pc"><div class="frame-pc-bar"><span class="frame-pc-dot"></span><span class="frame-pc-dot"></span><span class="frame-pc-dot"></span><small style="color:#94A3B8;margin-left:8px;">SchoolField Cloud — Desktop View</small></div>${mediaHtml}</div>` : `<div class="frame-mobile"><div class="frame-mobile-notch"></div>${mediaHtml}</div>`}
        </div>

        <h2 style="text-align:center;margin:28px 0 14px;" id="sec-portals">🧩 Complete A-to-Z Functions of All 3 Portals</h2>
        <div class="portal-funcs-grid">
          <div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👑 Admin Portal Functions</h3><ul><li><b>PC Glass Card Hub & Analytics:</b> Live attendance donut, class bars, fee progress & yearly income/expense charts.</li><li><b>Students & Admissions:</b> All Students view, Add & Bulk CSV Add, Promotion History, Portal Lock/Unlock.</li><li><b>3 Attendance Modes:</b> 1-Time Daily, Period-Wise (1..N), or Subject-Wise + Teacher Attendance.</li><li><b>Complete Finance & Payroll:</b> Fee Paid/Unpaid, 12-Month Grid, Teacher Salaries, Expenses, Extra Collections & Net Profit/Loss.</li><li><b>5 Result & 5 Voucher Designs:</b> Live preview, Principal Signature & School Stamp lines, A4/A5/Thermal Print + WhatsApp Share.</li><li><b>Full Control:</b> Custom Classes, Subjects, Exams, Grading Criteria, Live Parent/Teacher Chat, Complaints, Broadcast Messages & PDF/Word Docs, Audit Notifications, Excel/Word/TXT Exports & Branded Android .APK + QR.</li></ul></div>
          <div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👨‍🏫 Teacher Portal Functions</h3><ul><li><b>Smart Attendance:</b> Mark Daily, Period-Wise, or Subject-Wise attendance matching school policy (past-date Admin password lock).</li><li><b>Daily Diary & Assignments:</b> Write class diaries, give marked or unmarked assignments, and print Daily Diary Vouchers.</li><li><b>Daily Tests & Term Exams:</b> Enter subject marks with live auto Total & Percentage calculation + Admin lock protection on saved marks.</li><li><b>My Activity & Exports:</b> Full filterable history by date, class, student, or type + 1-click Excel/Word/TXT export & Test Vouchers.</li><li><b>Communication:</b> View Admin announcements/documents & live chat directly with School Admin.</li></ul></div>
          <div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👨‍👩‍👧 Parent Portal Functions</h3><ul><li><b>Multi-Child Family Login:</b> Single login key (CNIC, Emirates ID, Email, Phone, or Family ID) to manage all children in one account.</li><li><b>Fees & Receipts:</b> Full fee history, 12-month Paid/Pending grid, and printable official fee receipts.</li><li><b>Attendance & Diary:</b> Daily/Period attendance breakdown, daily homework diaries & assignments.</li><li><b>Exam Results & Vouchers:</b> Daily Test vouchers & official Term Result cards with grading criteria + WhatsApp/Facebook Share.</li><li><b>Communication & Complaints:</b> Live chat with School Admin, file & track Student Complaints with full details, & view notices/documents.</li></ul></div>
        </div>

        <div class="contact-band" id="sec-contact">
          <div><h2>📞 Contact Us & Priority Support</h2><p style="margin:0;font-size:13.5px;color:#E2ECE6;">Need custom onboarding, payment verification, or technical assistance? Reach us directly:</p><div style="margin-top:10px;font-size:13.5px;"><b>📱 WhatsApp:</b> <a href="https://wa.me/923360905180" target="_blank" style="color:#86EFAC;font-weight:800;">+923360905180</a> &nbsp;•&nbsp; <b>✉️ Email:</b> syedali55582@gmail.com</div></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;"><a href="https://wa.me/923360905180" target="_blank" class="share-btn wa" style="text-decoration:none;">💬 WhatsApp (+923360905180)</a><button class="green btn-xs" onclick="window._saasToggleRobotChat()">🤖 Live Support Chat</button></div>
        </div>
      </div></div><span onclick="showSuperAdminLogin()" style="position:fixed;bottom:8px;right:10px;opacity:.08;cursor:pointer;z-index:9999;">•</span>`;
    window._saasRenderCountryBoards(curCountry, activeKey); syncRobotWidget();
  }
  window._saasRepaintLanding = () => paintSaasLanding(window._saasState.bootstrap);

  async function renderSaasLandingIfNeeded(forceReload = false) {
    if (!shouldShowSaasLanding()) return;
    let cached = null; try { cached = JSON.parse(localStorage.getItem('schoolhub_boot_cache') || 'null'); } catch (e) {}
    if (!document.getElementById('saas-landing-page')) { paintSaasLanding(cached || FALLBACK_BOOT); document.documentElement.classList.remove('saas-preboot-landing'); }
    const boot = await fetchSaasBootstrap(forceReload || !window._saasState._loadedLive);
    if (boot && shouldShowSaasLanding()) paintSaasLanding(boot);
  }

  window._saasSwitchCountry = code => { window._saasState.selectedCountry = code; localStorage.setItem('schoolhub_visitor_country', code); const def = COUNTRY_PRESETS_UI.find(c => c.code === code)?.defSys || 'PK_BOARDS'; window._saasState.selectedPreset = def; window._saasRenderCountryBoards(code, def); };
  window._saasRenderCountryBoards = (cc, ak) => { const boot = window._saasState.bootstrap, pricing = boot?.pricing || FALLBACK_BOOT.pricing, templates = boot?.templates || FALLBACK_BOOT.templates, cb = document.getElementById('saas-board-chips'); if (cb) { let list = Object.entries(pricing); if (cc && cc !== 'ALL') { const f = list.filter(([k, p]) => cc === 'PK' ? k.startsWith('PK') : (cc === 'INTL' ? (k === 'CUSTOM' || k === 'PK_OLEVELS') : (p.country === cc || k === 'PK_OLEVELS'))); if (f.length) list = f; } cb.innerHTML = list.map(([k, p]) => `<span class="saas-chip ${k === ak ? 'active' : ''}" onclick="window._saasSelectPreset('${k}',this)">${esc(p.label)}</span>`).join(''); } window._saasRenderPresetPreview(ak, templates, pricing); };
  window._saasSetCycle = c => { window._saasState.cycle = c; paintSaasLanding(window._saasState.bootstrap); };
  window._saasSelectPreset = (k, el) => { window._saasState.selectedPreset = k; document.querySelectorAll('.saas-chip').forEach(c => c.classList.remove('active')); if (el) el.classList.add('active'); const b = window._saasState.bootstrap; window._saasRenderPresetPreview(k, b?.templates || FALLBACK_BOOT.templates, b?.pricing || FALLBACK_BOOT.pricing); };
  window._saasRenderPresetPreview = (k, tpls, pricing) => { const box = document.getElementById('saas-preset-preview'), pe = document.getElementById('saas-price-display'), re = document.getElementById('saas-plan-region-label'), t = tpls[k] || {}, p = pricing[k] || {}, cy = window._saasState.cycle || 'monthly', amt = calcAmtClient(p, cy); if (pe) pe.innerHTML = `${esc(p.currency || t.currency || '$')} ${Number(amt).toLocaleString()} <span style="font-size:14px;font-weight:500;color:#CBD5E1;">/ ${cy === 'yearly' ? 'year' : cy === '6months' ? '6 months' : 'month'}</span>`; if (re) re.textContent = p.label || k; if (box) box.innerHTML = `<div><b>Classes:</b> ${esc((t.classes || []).slice(0, 7).join(', '))}${(t.classes || []).length > 7 ? '...' : ''}</div><div style="margin-top:4px;"><b>Exams:</b> ${esc((t.exams || []).slice(0, 5).join(', '))}...</div><div style="margin-top:4px;"><b>Parent Key:</b> ${esc(t.id_label || 'Family ID')} • <b>Attendance:</b> ${esc((t.attendance_mode || 'daily').toUpperCase())} • <b>Currency:</b> ${esc(t.currency || '$')}</div><div style="margin-top:6px;color:#19472F;font-weight:700;">✏️ Add unlimited custom Classes, Subjects & Exams anytime!</div>`; };

  window._saasOpenClientSignIn = () => { const ls = localStorage.getItem('schoolhub_last_slug') || ''; openModalBox(`<h3 style="margin-top:0;">🔐 Client School Portal</h3><p style="font-size:12.5px;color:#64748b;">Enter your School Portal ID (or open your Android App):</p><input id="saas-client-slug" class="custom-input" autocomplete="off" value="${esc(ls && ls !== 'demo' ? ls : '')}" placeholder="School Portal ID (e.g. alfajar)"><button class="green w-100" onclick="const s=($('#saas-client-slug').value||'').trim().toLowerCase()||'default';setSchoolSlug(s);location.href='/?school='+encodeURIComponent(s);">Open Portal →</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`, '400px'); };
  window._saasOpenCheckStatusModal = (prefillRef = '') => openModalBox(`<h3 style="margin-top:0;">🔍 Check Subscription & Get App</h3><p style="font-size:12.5px;color:#64748b;">Enter Reference Code (e.g. SF-XXXX) or Portal ID & Admin Password:</p><input id="chk-ref" name="chk_ref_x" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" value="${esc(prefillRef)}" placeholder="Reference Code or Portal ID"><input id="chk-pass" name="chk_pw_x" type="password" class="custom-input" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Password"><button class="green w-100" onclick="window._saasRunStatusCheck()">Check Status →</button><div id="chk-result" style="margin-top:12px;"></div><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button>`, '440px');
  window._saasRunStatusCheck = async () => { const ref_or_slug = $('#chk-ref').value.trim(), admin_pass = $('#chk-pass').value, box = $('#chk-result'); if (!ref_or_slug || !admin_pass) return toast('Fill both fields', 'error'); try { const r = await call('POST', '/saas/check-signup-status', { ref_or_slug, admin_pass }); if (r.status === 'pending') box.innerHTML = `<div class="msg info">⏳ Reference <b>${esc(r.ref_code)}</b> (${esc(r.name)}) is under verification.</div>`; else if (r.status === 'rejected') box.innerHTML = `<div class="msg lock">❌ Request ${esc(r.ref_code)} was declined.</div>`; else box.innerHTML = `<div class="doc-card" style="display:block;border-color:#16a34a;"><b style="color:#16a34a;">✅ Verified & Active — ${esc(r.name)}</b><div style="font-size:12.5px;margin:8px 0;"><div><b>Portal URL:</b> <a href="${esc(r.portal_url)}" target="_blank">${esc(r.portal_url)}</a></div><div><b>Admin Username:</b> <code>${esc(r.admin_user)}</code></div><div><b>Ref Code:</b> <code>${esc(r.ref_code)}</code></div></div><div style="text-align:center;margin:10px 0;"><img src="${esc(r.qr_url)}" style="width:110px;height:110px;border:1px solid #C8A24A;border-radius:10px;padding:4px;background:#fff;"></div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;"><a href="${esc(r.portal_url)}" class="share-btn wa" style="text-decoration:none;">🔑 Login</a>${r.apk_ready ? `<a href="${esc(r.apk_url)}" target="_blank" class="share-btn copy" style="text-decoration:none;">⬇️ .APK</a>` : `<span class="badge leave">⏳ APK Building</span>`}<a href="${esc(r.qr_url)}?download=1" download="${esc(r.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ QR PNG</a></div></div>`; } catch (e) {} };
  window._saasDemoLogin = async role => { try { toast(`Launching 1-Hour ${role} Demo...`, 'info'); const r = await call('POST', '/saas/demo-login', { role }); token = r.token; sess = { role: r.role, name: r.name, id: r.id, school: 'demo' }; setSchoolSlug('demo'); sessionStorage.setItem('token', token); sessionStorage.setItem('sess', JSON.stringify(sess)); sessionStorage.setItem('demo_expires_at', String(r.demoExpiresAt || (Date.now() + 3600000))); await loadBgLogo(); if (role !== 'Parent') await loadAllSubjects(); if (role === 'Admin') adminPanel(); else if (role === 'Teacher') teacherPanel(); else parentPanel(); showWelcomeAnimation(role, r.name); } catch (e) {} };

  window._saasOpenRegisterModal = async (mode = 'direct_buy') => {
    const boot = await fetchSaasBootstrap(true); if (mode === 'trial' && !boot?.free_trial_enabled) mode = 'direct_buy';
    const pricing = boot?.pricing || FALLBACK_BOOT.pricing, sel = window._saasState.selectedPreset || 'PK_BOARDS', cycle = window._saasState.cycle || 'monthly', isBuy = mode === 'direct_buy';
    openModalBox(`<h3 style="margin-top:0;">${isBuy ? '💎 Subscribe & Create Your Branded App' : `⏳ Start ${boot?.trial_hours || 24}-Hour Free Trial`}</h3><div class="msg info" style="font-size:12px;">✨ Upload your school logo so your Android .APK builds with your branding!</div><div class="row" style="margin-bottom:0;"><div><label>Country & Board</label><select id="sreg-sys" class="custom-select" onchange="window._saasRefreshModalCheckout()">${Object.entries(pricing).map(([k, p]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}</select></div>${isBuy ? `<div><label>Billing Plan</label><select id="sreg-cycle" class="custom-select" onchange="window._saasRefreshModalCheckout()"><option value="monthly" ${cycle === 'monthly' ? 'selected' : ''}>1 Month Plan</option><option value="6months" ${cycle === '6months' ? 'selected' : ''}>6 Months Plan</option><option value="yearly" ${cycle === 'yearly' ? 'selected' : ''}>1 Year Plan</option></select></div>` : ''}</div><input id="sreg-name" class="custom-input" autocomplete="off" placeholder="School / Academy Name" oninput="if(!$('#sreg-slug').dataset.ed)$('#sreg-slug').value=this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')"><div class="row" style="margin-bottom:0;"><input id="sreg-slug" class="custom-input" autocomplete="off" placeholder="Portal ID (e.g. oakridge)" oninput="this.dataset.ed='1'"><div><label style="font-size:11px;margin-bottom:2px;">School Logo (App Icon)</label><input id="sreg-logo" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;"></div></div><div class="row" style="margin-bottom:0;"><input id="sreg-phone" class="custom-input" placeholder="WhatsApp / Phone"><input id="sreg-email" class="custom-input" placeholder="Admin Email"></div><input id="sreg-aname" class="custom-input" placeholder="Principal / Admin Full Name"><div class="row" style="margin-bottom:0;"><input id="sreg-auser" name="sr_u" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Username"><input id="sreg-apass" name="sr_p" type="password" class="custom-input" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Password (6+ chars)"></div>${isBuy ? `<div id="sreg-checkout-box" style="margin:10px 0;">Loading payment options...</div><div class="row" style="margin-bottom:0;"><select id="sreg-pay-method" class="custom-select" onchange="window._saasToggleProofReq()"><option>Transfer</option></select><input id="sreg-trx" class="custom-input" placeholder="Transaction ID / Reference #"></div><div id="sreg-proof-wrap"><label style="font-size:11.5px;">📸 Payment Screenshot (Required for Manual Payments):</label><input id="sreg-proof" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input" style="padding:7px;"></div>` : ''}<div id="sreg-err" style="display:none;background:#FEF2F2;color:#991B1B;border:1px solid #FECACA;padding:8px 12px;border-radius:10px;font-size:12.5px;margin-bottom:10px;"></div><button type="button" class="green w-100" onclick="window._saasSubmitRegister(this,'${mode}')">${isBuy ? '🔒 Submit for Verification & App Build' : '⏳ Launch Trial'}</button><button type="button" class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`, '560px');
    if (isBuy) window._saasRefreshModalCheckout();
  };
  window._saasToggleProofReq = () => { const pm = ($('#sreg-pay-method')?.value || '').toLowerCase(), w = $('#sreg-proof-wrap'); if (w) w.style.display = (pm.includes('polar') || pm.includes('paddle') || pm.includes('card')) ? 'none' : 'block'; };
  window._saasRefreshModalCheckout = async () => { const sys = $('#sreg-sys')?.value || 'PK_BOARDS', cycle = $('#sreg-cycle')?.value || 'monthly', box = $('#sreg-checkout-box'), selPay = $('#sreg-pay-method'); if (!box) return; const d = await call('GET', `/saas/checkout-methods?system_type=${encodeURIComponent(sys)}`, undefined, true).catch(() => null); if (d) { box.innerHTML = buildDynamicMethodsHtml(d.methods, d.pricing, $('#sreg-slug')?.value || '', '', cycle); if (selPay) { const opts = [...(d.methods || []).map(m => m.title)]; if (d.checkout_mode !== 'manual' && (d.pricing?.polar_url || d.pricing?.polar_6m_url || d.pricing?.polar_yearly_url)) opts.unshift('Card (Polar.sh Auto)'); if (d.checkout_mode !== 'manual' && (d.pricing?.paddle_url || d.pricing?.paddle_6m_url || d.pricing?.paddle_yearly_url)) opts.unshift('Card / PayPal (Paddle Auto)'); selPay.innerHTML = opts.map(o => `<option>${esc(o)}</option>`).join('') || '<option>Transfer</option>'; window._saasToggleProofReq(); } } };
  function readLogoDataUrl(file) { return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = e => res(e.target.result); fr.onerror = () => rej(new Error('Failed to read image')); fr.readAsDataURL(file); }); }

  window._saasDownloadSlip = (ref, slug, user, pass, url) => {
    const txt = `SCHOOLFIELD CLOUD - SUBSCRIPTION & LOGIN DETAILS\n================================================\nReference Code: ${ref}\nPortal ID:      ${slug}\nPortal URL:     ${url}\nAdmin Username: ${user}\nAdmin Password: ${pass}\n================================================\nKeep this file safe to check your activation status anytime!`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })); a.download = `SchoolField_${slug}_${ref}.txt`; document.body.appendChild(a); a.click(); a.remove();
  };

  window._saasSubmitRegister = async (btn, mode = 'direct_buy') => {
    const errBox = $('#sreg-err'), showErr = msg => { if (errBox) { errBox.style.display = 'block'; errBox.textContent = '⚠️ ' + msg; } toast(msg, 'error'); };
    if (errBox) errBox.style.display = 'none';
    try {
      const file = $('#sreg-logo')?.files?.[0], pFile = $('#sreg-proof')?.files?.[0]; let logo = '', proof_image = '';
      if (file) { if (file.size > 3 * 1024 * 1024) return showErr('Logo under 3MB'); logo = await readLogoDataUrl(file); }
      const pay_method = $('#sreg-pay-method')?.value || '', pmLow = pay_method.toLowerCase(), isAuto = pmLow.includes('polar') || pmLow.includes('paddle') || pmLow.includes('card');
      if (mode === 'direct_buy' && !isAuto && !pFile) return showErr('Payment Screenshot is required!');
      if (pFile) { if (pFile.size > 3 * 1024 * 1024) return showErr('Screenshot under 3MB'); proof_image = await readLogoDataUrl(pFile); }
      const payload = { mode, billing_cycle: $('#sreg-cycle')?.value || 'monthly', system_type: $('#sreg-sys').value, name: $('#sreg-name').value.trim(), slug: $('#sreg-slug').value.trim(), phone: $('#sreg-phone').value.trim(), email: $('#sreg-email').value.trim(), logo, proof_image, admin_name: $('#sreg-aname').value.trim(), admin_user: $('#sreg-auser').value.trim(), admin_pass: $('#sreg-apass').value, pay_method, trx_id: $('#sreg-trx')?.value.trim() || '' };
      if (!payload.name || !payload.slug || !payload.admin_user || payload.admin_pass.length < 6) return showErr('Fill School Name, Portal ID, Username & 6+ char Password');
      if (mode === 'direct_buy' && !isAuto && !payload.trx_id) return showErr('Enter Transaction ID / Reference #');
      btn.disabled = true; btn.textContent = '⏳ Securing Request...';
      const r = await call('POST', '/saas/register-school', payload);
      if (r.pendingVerification) {
        try { localStorage.setItem('sh_last_ref', r.ref_code); } catch (e) {}
        const payHref = r.checkout_url ? (r.checkout_url + (r.checkout_url.includes('?') ? '&' : '?') + `metadata[school_slug]=${encodeURIComponent(r.slug)}&metadata[ref_code]=${encodeURIComponent(r.ref_code)}&metadata[billing_cycle]=${r.billing_cycle}`) : '';
        openModalBox(`<div style="text-align:center;"><h2 style="color:#19472F;margin:0 0 8px;">⏳ Submitted for Payment Verification</h2><p style="font-size:13px;color:#64748b;">Save your Reference Code & Login details below! Please message WhatsApp <b>+923360905180</b> for priority activation.</p><div style="background:#FAF5E8;border:1.5px solid #C8A24A;border-radius:12px;padding:12px;margin:12px 0;font-size:13px;text-align:left;"><div><b>Reference Code:</b> <code>${esc(r.ref_code)}</code></div><div><b>Portal ID:</b> <code>${esc(r.slug)}</code></div><div><b>Admin Username:</b> <code>${esc(r.admin_user)}</code></div><div><b>Admin Password:</b> <code>${esc(r.admin_pass)}</code></div><div><b>Amount:</b> ${esc(r.currency)} ${r.amount} (${esc(r.billing_cycle)})</div></div><button class="btn-xs" style="margin-bottom:10px;" onclick="window._saasDownloadSlip('${esc(r.ref_code)}','${esc(r.slug)}','${esc(r.admin_user)}','${esc(r.admin_pass)}','${esc(r.portal_url)}')">⬇️ Download Login & Reference Slip (.txt)</button>${payHref ? `<br><a href="${esc(payHref)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💳 Complete Instant Checkout →</a>` : ''}<br><a href="https://wa.me/923360905180?text=${encodeURIComponent(`Hello SchoolField! I just paid for ${r.slug} (Ref: ${r.ref_code}). Please verify.`)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💬 Chat on WhatsApp (+923360905180)</a><button class="green w-100" onclick="window._saasOpenCheckStatusModal('${esc(r.ref_code)}')">🔍 Check Activation Status & Download App</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button></div>`, '480px');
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