(function(){
const _bootSchoolSlug=(new URLSearchParams(location.search).get('school')||(location.pathname.match(/^\/(?:school|api\/saas\/pwa)\/([^/?#]+)/i)||[])[1]||'').trim().toLowerCase();
const _sfIsStand=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
if(!window.Android&&!_sfIsStand&&/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)&&_bootSchoolSlug&&_bootSchoolSlug!=='demo'&&!/^\/school\//i.test(location.pathname)){
  const u=new URL(location.href);u.pathname=`/school/${encodeURIComponent(_bootSchoolSlug)}/`;u.searchParams.delete('school');location.replace(u.toString());return;
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window._sfDeferredInstall=e;if(window._sfRenderTopInstallBar)window._sfRenderTopInstallBar();});
if('serviceWorker'in navigator&&!window.Android){
  const _swSc=_bootSchoolSlug&&_bootSchoolSlug!=='demo'&&/^\/school\//i.test(location.pathname)?`/school/${encodeURIComponent(_bootSchoolSlug)}/`:'/';
  const _swUr=_swSc==='/'?'/api/saas/app-sw.js':`${_swSc}sw.js`;
  navigator.serviceWorker.getRegistration(_swSc).then(r=>{if(!r)navigator.serviceWorker.register(_swUr,{scope:_swSc}).catch(()=>{});}).catch(()=>{});
}const _hasSchoolParam=!!_bootSchoolSlug;
if(!sessionStorage.getItem('token')&&!_hasSchoolParam)document.documentElement.classList.add('saas-preboot-landing');
const OFFICIAL_LOCK_TEXT='🔒 This School Portal is temporarily suspended by SchoolField Cloud Administration. Please contact SchoolField Billing & Support (WhatsApp: +923360905180) to restore access.';
const formatOfficialLockMsg=m=>/school portal is locked by super admin/i.test(String(m||''))?OFFICIAL_LOCK_TEXT:String(m||'');

const PC_HUB_LOOKS=[{id:'real-glass',name:'💎 Real Crystal Glass'},{id:'liquid-chrome',name:'🪞 Liquid Chrome Gloss'},{id:'royal-velvet',name:'👑 Royal Smoked Glass'},{id:'aurora-pearl',name:'✨ Aurora Pearl Gloss'}];const RESULT_DESIGNS=[{id:'classic-royal',name:'👑 1. Royal Academic'},{id:'modern-dashboard',name:'📊 2. Modern Scoreboard Card'},{id:'board-transcript',name:'📜 3. Official Board Transcript'},{id:'certificate-ribbon',name:'🏆 4. Gold Certificate Award'},{id:'minimal-grid',name:'📄 5. Executive Swiss Minimal'}];
const VOUCHER_DESIGNS=[{id:'classic-official',name:'🧾 1. Classic Official'},{id:'modern-invoice',name:'💎 2. Modern Split Invoice'},{id:'strip-express',name:'⚡ 3. Express Compact Slip'},{id:'gold-challan',name:'🏆 4. Gold Framed Challan'},{id:'corporate-clean',name:'📄 5. Corporate Monochrome'}];
const LOGIN_KEY_TYPES=[{id:'cnic',label:'🇵🇰 Parent CNIC (13 Digits)'},{id:'national_id',label:'🇦🇪 Emirates ID / Iqama / National ID'},{id:'email',label:'📧 Parent Email Address'},{id:'phone',label:'📱 Parent Mobile / Phone Number'},{id:'family_id',label:'👨‍👩‍👧 Family ID / Guardian Code'}];
const BULK_COUNTRY_TEMPLATES={
  PK_BOARDS:{label:'🇵🇰 Pakistan (CNIC 13-Digits)',idHeader:'Parent CNIC',rows:[['Zain Ali','Tariq Ali','5','101','3520112345671','03001234567','2026-04-01'],['Hira Fatima','Salman Raza','5','102','3520112345672','03019876543','2026-04-01']]},
  PK_OLEVELS:{label:'🎓 Cambridge O-Levels (CNIC/Family ID)',idHeader:'Parent CNIC or Family ID',rows:[['Hamza Tariq','Tariq Mahmood','O-Level I','201','3520112345671','03211234567','2026-04-01'],['Ayesha Khan','Imran Khan','O-Level II','202','3520112345672','03331234567','2026-04-01']]},
  US_K12:{label:'🇺🇸 USA K-12 (Parent Email)',idHeader:'Parent Email',rows:[['Liam Carter','Daniel Carter','Grade 5','101','carter.family@mail.com','+15552345678','2026-04-01'],['Emma Brooks','Sarah Brooks','Grade 8','102','brooks.home@mail.com','+15559876543','2026-04-01']]},
  ME_INTL:{label:'🇦🇪 Middle East UAE/KSA (Emirates ID/Iqama)',idHeader:'Emirates ID or Iqama',rows:[['Omar Al Mansoor','Rashid Al Mansoor','Grade 4','101','784-1990-1234567-1','+971501234567','2026-04-01'],['Layla Hassan','Hassan Ali','Grade 7','102','784-1992-7654321-2','+971559876543','2026-04-01']]},
  UK_GCSE:{label:'🇬🇧 UK GCSE/A-Level (Phone/UPN)',idHeader:'Parent Phone or UPN',rows:[['Oliver Smith','James Smith','Year 7','101','07700900123','07700900123','2026-04-01'],['Amelia Taylor','Claire Taylor','Year 10','102','07700900456','07700900456','2026-04-01']]},
  IN_CBSE:{label:'🇮🇳 India CBSE/ICSE (Phone/Aadhaar)',idHeader:'Parent Phone or Aadhaar',rows:[['Aarav Sharma','Rajesh Sharma','Class 6','101','9876543210','9876543210','2026-04-01'],['Ananya Verma','Priya Verma','Class 10','102','9812345678','9812345678','2026-04-01']]},
  CUSTOM:{label:'🌍 Global / Custom (Family ID)',idHeader:'Parent Family ID',rows:[['Noah Bennett','Mark Bennett','Grade 5','101','FAM-5001','+447911123456','2026-04-01'],['Mia Lopez','Elena Lopez','Grade 9','102','FAM-5002','+447911654321','2026-04-01']]}
};
const SCHOOLFIELD_STAMP_SVG=`<svg width="118" height="118" viewBox="0 0 140 140" style="display:block;margin:0 auto 4px;transform:rotate(-8deg);opacity:.92;" xmlns="http://www.w3.org/2000/svg"><defs><path id="sfTopArc" d="M 24,70 A 46,46 0 1,1 116,70"/><path id="sfBotArc" d="M 118,74 A 48,48 0 1,1 22,74"/></defs><circle cx="70" cy="70" r="64" fill="rgba(25,71,47,0.04)" stroke="#19472F" stroke-width="3.5"/><circle cx="70" cy="70" r="57" fill="none" stroke="#19472F" stroke-width="1.2" stroke-dasharray="3 2"/><circle cx="70" cy="70" r="35" fill="none" stroke="#19472F" stroke-width="1.5"/><text fill="#19472F" font-family="Georgia,serif" font-size="11.5" font-weight="900" letter-spacing="1.6"><textPath href="#sfTopArc" startOffset="50%" text-anchor="middle">★ SCHOOLFIELD ★</textPath></text><text fill="#19472F" font-family="Arial,sans-serif" font-size="8.8" font-weight="800" letter-spacing="1.4"><textPath href="#sfBotArc" startOffset="50%" text-anchor="middle">GLOBAL CLOUD ERP</textPath></text><rect x="14" y="57" width="112" height="26" rx="5" fill="#FFFDF9" stroke="#19472F" stroke-width="2.2"/><text x="70" y="70" text-anchor="middle" fill="#19472F" font-family="Arial,sans-serif" font-size="10.5" font-weight="900" letter-spacing="1.4">PAID &amp; VERIFIED</text><text x="70" y="79" text-anchor="middle" fill="#9A7222" font-family="Arial,sans-serif" font-size="6.8" font-weight="800" letter-spacing="1">OFFICIAL STAMP</text></svg>`;
const FALLBACK_BOOT={brandLogo:'/icon-192.png',free_trial_enabled:false,trial_hours:24,demo_minutes:60,activeSchoolsCount:1,media:[],pricing:{PK_BOARDS:{label:'Pakistan (Matric / FSc Boards)',country:'PK',currency:'Rs.',price:4000,six_month_price:21000,yearly_price:40000,checkout_mode:'manual'},PK_OLEVELS:{label:'Cambridge O & A Levels',country:'PK',currency:'Rs.',price:6000,six_month_price:32000,yearly_price:60000,checkout_mode:'both'},US_K12:{label:'USA (K-12 System)',country:'US',currency:'$',price:39,six_month_price:210,yearly_price:390,checkout_mode:'both'},ME_INTL:{label:'Middle East (UAE, KSA, Qatar, Kuwait, Oman, Bahrain, Jordan, Egypt)',country:'ME',currency:'$',price:39,six_month_price:210,yearly_price:390,checkout_mode:'both'},UK_GCSE:{label:'United Kingdom (GCSE / A-Level)',country:'UK',currency:'£',price:35,six_month_price:189,yearly_price:350,checkout_mode:'both'},IN_CBSE:{label:'India (CBSE / ICSE)',country:'IN',currency:'₹',price:1999,six_month_price:10999,yearly_price:19990,checkout_mode:'both'},CUSTOM:{label:'Global / Custom Academy',country:'INTL',currency:'$',price:29,six_month_price:159,yearly_price:290,checkout_mode:'both'}},templates:{PK_BOARDS:{country:'PK',currency:'Rs.',id_label:'Parent CNIC',attendance_mode:'daily',classes:['Playgroup','Nursery','Prep','1','2','3','4','5','6','7','8','9','10','11','12'],exams:['1st Term','2nd Term','3rd Term','Annual Board Exam']},PK_OLEVELS:{country:'PK',currency:'Rs.',id_label:'Parent CNIC / Family ID',attendance_mode:'subject',classes:['Playgroup','Nursery','Prep','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Pre-O','O-Level I','O-Level II','O-Level III'],exams:['1st Term','Mid-Term','Send-Up','CAIE O-Level']},US_K12:{country:'US',currency:'$',id_label:'Parent Email / Family ID',attendance_mode:'period',classes:['Pre-K','Kindergarten','Grade 1','Grade 5','Grade 8','Grade 12'],exams:['Quarter 1-4','Mid-Term','Final Exam','SAT/AP Prep']},ME_INTL:{country:'ME',currency:'$',id_label:'Emirates ID / Iqama',attendance_mode:'daily',classes:['KG 1','KG 2','Grade 1','Grade 6','Grade 10','Grade 12'],exams:['Term 1-3','Ministry Final Exam','EmSAT']},UK_GCSE:{country:'UK',currency:'£',id_label:'Parent Phone / UPN',attendance_mode:'period',classes:['Reception','Year 1','Year 6','Year 11','Year 13'],exams:['Autumn/Spring/Summer Term','GCSE / A-Level']},IN_CBSE:{country:'IN',currency:'₹',id_label:'Parent Phone / Aadhaar',attendance_mode:'daily',classes:['Nursery','LKG','UKG','Class 1','Class 10','Class 12'],exams:['Periodic Test','Half-Yearly','Annual','CBSE Board']},CUSTOM:{country:'INTL',currency:'$',id_label:'Parent Family ID',attendance_mode:'daily',classes:['Grade 1','Grade 5','Grade 10','Grade 12'],exams:['Term 1-2','Mid-Term','Final Exam']}}};
const TEMPLATE_PRINT_CSS=`.sh-dark-meta,.sh-dark-meta *,#print-result-area h2,#print-result-area h3,#print-result-area div,#print-result-area td,#print-result-area th{color:#0F172A!important;}.sh-dark-meta{font-weight:700!important;opacity:1!important;font-size:14.5px!important;}.sh-auth-row{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-top:22px;padding:0 14px;}.sh-auth-box{text-align:center;min-width:145px;}.sh-auth-img{max-width:125px;max-height:68px;object-fit:contain;display:block;margin:0 auto 4px;}.sh-auth-line{border-top:1.5px solid #0F172A;padding-top:4px;font-size:11.5px;font-weight:700;color:#0F172A!important;}.receipt-box{margin:0 auto!important;}.sh-rtpl-banner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:14px 18px;border-radius:14px;margin-bottom:14px;}.sh-kpi-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px;}.sh-kpi-box{padding:10px;border-radius:10px;text-align:center;border:1px solid #CBD5E1;background:#F8FAFC;}.sh-kpi-box small{display:block;font-size:10.5px;text-transform:uppercase;color:#475569!important;font-weight:700;}.sh-kpi-box b{font-size:16px;color:#0F172A!important;}.rtpl-modern-dashboard{border:2px solid #19472F;border-radius:18px;padding:18px;background:#fff;}.rtpl-modern-dashboard .sh-rtpl-banner{background:#19472F;color:#fff!important;}.rtpl-modern-dashboard .sh-rtpl-banner *{color:#fff!important;}.rtpl-modern-dashboard th{background:#19472F!important;color:#fff!important;}.rtpl-modern-dashboard tr:nth-child(even) td{background:#F0F7F2!important;}.rtpl-board-transcript{border:3px solid #1E293B;padding:20px;background:#fff;}.rtpl-board-transcript .sh-rtpl-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;border:1.5px solid #1E293B;padding:10px 14px;margin-bottom:14px;font-size:13px;background:#F8FAFC;}.rtpl-board-transcript th{background:#1E293B!important;color:#fff!important;text-transform:uppercase;font-size:11px;}.rtpl-certificate-ribbon{border:4px double #C8A24A;box-shadow:0 0 0 5px #FFFDF8,0 0 0 7px #C8A24A;border-radius:14px;padding:22px;background:#FFFDF9;}.rtpl-certificate-ribbon .sh-ribbon-title{background:linear-gradient(90deg,#19472F,#C8A24A,#19472F);color:#fff!important;padding:8px 18px;border-radius:50px;display:inline-block;font-weight:800;letter-spacing:1px;margin:8px 0;}.rtpl-certificate-ribbon .sh-grade-shield{display:inline-flex;align-items:center;justify-content:center;width:60px;height:60px;border-radius:50%;border:3px solid #C8A24A;background:#19472F;color:#F5DF98!important;font-size:20px;font-weight:900;}.rtpl-certificate-ribbon th{background:#19472F!important;color:#F5DF98!important;}.rtpl-minimal-grid{border:1.5px solid #0F172A;padding:18px;background:#fff;}.rtpl-minimal-grid th{background:#F1F5F9!important;color:#0F172A!important;border-bottom:2px solid #0F172A!important;}.vtpl-modern-invoice .receipt-box{border:2px solid #19472F!important;border-radius:18px!important;}.vtpl-modern-invoice .receipt-header{background:#fff!important;color:#19472F!important;border-top:8px solid #19472F;border-bottom:2px solid #C8A24A!important;text-align:left!important;display:flex;justify-content:space-between;align-items:center;padding:16px 20px!important;}.vtpl-modern-invoice .receipt-header h2,.vtpl-modern-invoice .receipt-header p{color:#19472F!important;}.vtpl-modern-invoice .sh-v-total{background:#EEF6F0;border:1.5px solid #19472F;border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;font-weight:800;font-size:16px;color:#19472F;margin-top:10px;}.vtpl-strip-express .receipt-box{border:2px dashed #334155!important;border-radius:6px!important;box-shadow:none!important;}.vtpl-strip-express .receipt-header{padding:12px!important;background:#0F172A!important;}.vtpl-gold-challan .receipt-box{border:3px double #C8A24A!important;box-shadow:0 0 0 4px #FFFDF8,0 0 0 6px #C8A24A!important;}.vtpl-gold-challan .receipt-row:nth-child(odd){background:#FAF6EC;padding:8px;border-radius:6px;}.vtpl-corporate-clean .receipt-box{border:1.5px solid #0F172A!important;border-radius:4px!important;box-shadow:none!important;}.vtpl-corporate-clean .receipt-header{background:#fff!important;color:#0F172A!important;border-bottom:2px solid #0F172A!important;}.vtpl-corporate-clean .receipt-header h2,.vtpl-corporate-clean .receipt-header p{color:#0F172A!important;}@media print{.sh-auth-row,.sh-kpi-strip{page-break-inside:avoid!important;break-inside:avoid!important;}#print-result-area{padding:8px!important;}#print-result-area .sh-auth-row{margin-top:8px!important;}#print-result-area .sh-auth-img{max-height:44px!important;max-width:95px!important;}#print-result-area table th,#print-result-area table td{padding:3px 5px!important;font-size:11px!important;}#print-result-area .sh-rtpl-banner{padding:8px 12px!important;margin-bottom:8px!important;}#print-result-area .sh-kpi-strip{margin-bottom:8px!important;gap:6px!important;}#print-result-area .sh-kpi-box{padding:5px!important;}body.sf-sz-58mm .sh-auth-row,body.sf-sz-80mm .sh-auth-row{gap:6px!important;padding:0 2px!important;margin-top:6px!important;}body.sf-sz-58mm .sh-auth-box,body.sf-sz-80mm .sh-auth-box{min-width:0!important;flex:1!important;}body.sf-sz-58mm .sh-auth-img{max-width:58px!important;max-height:34px!important;}body.sf-sz-80mm .sh-auth-img{max-width:74px!important;max-height:42px!important;}body.sf-sz-58mm .sh-auth-line{font-size:8.5px!important;}body.sf-sz-58mm #print-result-area table th,body.sf-sz-58mm #print-result-area table td{font-size:8.5px!important;padding:2px!important;}}`;

if(!document.getElementById('saas-clean-style')){
  const st=document.createElement('style');st.id='saas-clean-style';
  st.textContent=`.sidebar-item,.pc-hub-card{position:relative!important;}a.sf-nt-a{position:absolute!important;inset:0!important;z-index:3!important;background:transparent!important;text-decoration:none!important;display:block!important;cursor:pointer!important;}html.saas-preboot-landing .login-wrapper,html.saas-preboot-landing .login-theme-wrap,#sh-owner-support{display:none!important;}.custom-toast{z-index:9999999!important;}input[type="checkbox"],input[type="radio"]{width:18px!important;min-width:18px!important;height:18px!important;padding:0!important;margin:0!important;flex:0 0 auto!important;border-radius:5px!important;-webkit-appearance:checkbox!important;appearance:auto!important;box-shadow:none!important;background:transparent!important;}${TEMPLATE_PRINT_CSS}@media(min-width:993px){body.admin-pc-hub .sidebar,body.sa-pc-hub .sidebar{display:none!important;}body.admin-pc-hub .app-container,body.sa-pc-hub .app-container{display:block!important;max-width:1440px;padding:16px 24px 60px;}body.admin-pc-hub .main-content,body.sa-pc-hub .main-content{width:100%;}}@media(max-width:992px){#admin-pc-topbar,#sa-pc-topbar,.sa-pc-back,[data-sa-dash-tab="1"]{display:none!important;}}#admin-pc-topbar,#sa-pc-topbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;background:linear-gradient(135deg,rgba(255,255,255,0.16),rgba(0,0,0,0.18)),linear-gradient(135deg,var(--theme-light),var(--theme-dark));color:#FBF7EE;border:1.5px solid rgba(229,200,120,0.75);border-radius:20px;padding:12px 20px;margin-bottom:16px;backdrop-filter:blur(16px);box-shadow:0 14px 32px var(--theme-shadow),inset 0 1px 1px rgba(255,255,255,0.35);position:relative;z-index:50;}.pc-theme-menu{position:absolute;right:0;top:calc(100% + 8px);width:220px;background:#FFFDF9;border:1.5px solid #C8A24A;border-radius:16px;padding:8px;box-shadow:0 18px 40px rgba(0,0,0,0.28);display:none;flex-direction:column;gap:4px;max-height:340px;overflow-y:auto;z-index:99999;}.pc-theme-menu.open{display:flex;}.pc-hub-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:16px;margin-bottom:22px;}.pc-hub-card{position:relative;overflow:hidden;cursor:pointer;border-radius:20px;padding:20px 14px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;transition:all .25s ease;background:linear-gradient(145deg,rgba(255,255,255,0.88) 0%,rgba(255,255,255,0.48) 55%,var(--theme-tint) 120%);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);border:1.5px solid rgba(255,255,255,0.92);box-shadow:0 14px 30px rgba(15,23,42,0.08),inset 0 2px 2px rgba(255,255,255,0.95),inset 0 -2px 6px rgba(0,0,0,0.05);}.pc-hub-card::after{content:"";position:absolute;top:-50%;left:-40%;width:70%;height:180%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,0.55) 50%,transparent 60%);transform:rotate(12deg);pointer-events:none;transition:left .4s ease;}.pc-hub-card:hover{transform:translateY(-4px) scale(1.015);border-color:#C8A24A;box-shadow:0 20px 38px var(--theme-shadow),inset 0 2px 3px #fff;}.pc-hub-card:hover::after{left:110%;}.pc-hub-icon{width:52px;height:52px;border-radius:16px;background:linear-gradient(145deg,var(--theme-light),var(--theme-dark));color:#FBF7EE;display:flex;align-items:center;justify-content:center;font-size:24px;border:1.5px solid rgba(229,200,120,0.8);box-shadow:0 8px 18px var(--theme-shadow),inset 0 2px 2px rgba(255,255,255,0.35);}.pc-hub-title{font-weight:700;font-size:13.5px;color:var(--theme-text);}.pc-hub-badge{position:absolute;top:10px;right:10px;background:#dc2626;color:#fff;font-size:11px;font-weight:800;padding:2px 8px;border-radius:20px;}[data-pclook="liquid-chrome"] .pc-hub-card{background:linear-gradient(180deg,rgba(255,255,255,0.95) 0%,var(--theme-tint) 49%,rgba(255,255,255,0.82) 51%,#fff 100%)!important;border:1.5px solid var(--gold-primary)!important;}[data-pclook="royal-velvet"] .pc-hub-card{background:linear-gradient(145deg,rgba(255,255,255,0.16) 0%,rgba(0,0,0,0.22) 100%),linear-gradient(145deg,var(--theme-light),var(--theme-dark))!important;border:1.5px solid rgba(229,200,120,0.65)!important;}[data-pclook="royal-velvet"] .pc-hub-title{color:#FBF7EE!important;}[data-pclook="royal-velvet"] .pc-hub-icon{background:rgba(255,255,255,0.14)!important;}[data-pclook="aurora-pearl"] .pc-hub-card{background:linear-gradient(135deg,rgba(255,255,255,0.92),var(--theme-tint) 70%,#FAF0DC 120%)!important;border:1.5px solid rgba(255,255,255,0.95)!important;}.pc-uni-search-results{background:#FFFDF9;border:1.5px solid #C8A24A;border-radius:16px;padding:14px;margin-bottom:16px;box-shadow:0 12px 30px rgba(0,0,0,0.10);}.scfg-pmode{min-width:110px!important;}.scfg-pcur{min-width:95px!important;}.scfg-pamt,.scfg-p6amt,.scfg-pyamt{min-width:85px!important;}#sh-notif-stack{position:fixed;top:14px;right:14px;z-index:9999998;display:flex;flex-direction:column;gap:10px;max-width:340px;width:calc(100vw - 28px);pointer-events:none;}.sh-mob-notif{pointer-events:auto;background:linear-gradient(135deg,#0F172A,#1E293B);color:#F8FAFC;border:1.5px solid #C8A24A;border-radius:16px;padding:12px 14px;box-shadow:0 16px 36px rgba(0,0,0,0.35);display:flex;gap:10px;align-items:flex-start;animation:saasFadeUp .25s ease;}.sh-mob-notif-close{width:24px!important;height:24px!important;min-width:24px!important;padding:0!important;margin:0!important;border-radius:50%!important;background:rgba(255,255,255,0.16)!important;border:none!important;color:#fff!important;font-size:12px!important;flex-shrink:0;}@keyframes saasFadeUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}@keyframes sfModalPop{from{opacity:0;transform:scale(0.92) translateY(18px);}to{opacity:1;transform:scale(1) translateY(0);}}.sf-sales-modal-anim{animation:sfModalPop .32s cubic-bezier(.22,1,.36,1);}#saas-landing-page .saas-nav-wrap button.sf-sales-top-btn{background:linear-gradient(135deg,#F5DF98,#C8A24A)!important;color:#133423!important;border:1.5px solid #9A7222!important;font-weight:800!important;box-shadow:0 4px 14px rgba(200,162,74,0.35)!important;}@keyframes robotWave{0%,100%{transform:translateY(0) rotate(0deg);}50%{transform:translateY(-6px) rotate(4deg);}}.saas-page{width:100%;min-height:100vh;position:relative;z-index:2;background:radial-gradient(circle at 8% 8%,#DFF0E4 0%,transparent 38%),radial-gradient(circle at 92% 14%,#F3E8CE 0%,transparent 40%),#F7F1E3;}.saas-nav-wrap{position:sticky;top:0;z-index:999;background:rgba(255,253,248,0.92);backdrop-filter:blur(14px);border-bottom:1px solid rgba(200,162,74,0.35);padding:10px 22px;}.saas-nav-inner{max-width:1440px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;}.saas-nav-links,.saas-nav-right{display:flex;gap:7px;align-items:center;flex-wrap:wrap;}@media(max-width:1160px){.saas-nav-links{display:none;}.saas-nav-wrap{padding:10px 14px;}}#saas-landing-page .saas-nav-wrap .saas-simple-cap,#saas-landing-page .saas-nav-wrap button.saas-simple-cap,#saas-landing-page .saas-nav-wrap a.saas-simple-cap,#saas-landing-page .saas-nav-wrap select.saas-simple-cap{padding:7px 14px!important;border-radius:50px!important;border:1.5px solid #DCD2BC!important;background:#FFFFFF!important;background-color:#FFFFFF!important;background-image:none!important;color:#153324!important;font-size:12px!important;font-weight:700!important;text-decoration:none!important;cursor:pointer!important;transition:all .2s ease!important;box-shadow:none!important;text-shadow:none!important;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;display:inline-flex!important;align-items:center!important;gap:5px!important;line-height:1.25!important;}#saas-landing-page .saas-nav-wrap select.saas-simple-cap{padding-right:30px!important;}#saas-landing-page .saas-nav-wrap .saas-simple-cap:hover{border-color:#C8A24A!important;background:#FAF6EC!important;background-color:#FAF6EC!important;}.saas-wrap{max-width:1420px;margin:0 auto;padding:26px 24px 60px;}@media(max-width:700px){.saas-wrap{padding:14px 12px 44px;}}.saas-logo-box{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;border:2px solid #C8A24A;overflow:hidden;padding:3px;}.saas-logo-box img{width:100%;height:100%;object-fit:contain;border-radius:50%;}.saas-hero{display:grid;grid-template-columns:1.25fr 0.85fr;gap:24px;align-items:stretch;margin-bottom:30px;}@media(max-width:980px){.saas-hero{grid-template-columns:1fr;}}.saas-panel{background:#FFFDF9;border:1px solid #EAE0C8;border-radius:24px;padding:28px;box-shadow:0 20px 46px rgba(19,52,35,0.08);}@media(max-width:600px){.saas-panel{padding:18px;}}.saas-tag{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:50px;background:#E1EFE4;border:1px solid #C8A24A;color:#19472F;font-size:12px;font-weight:700;margin-bottom:12px;}.saas-h1{font-size:34px;line-height:1.18;font-weight:800;color:#153324;margin-bottom:10px;}@media(max-width:700px){.saas-h1{font-size:24px;}}.saas-demo-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0 18px;}@media(max-width:540px){.saas-demo-row{grid-template-columns:1fr;}}.saas-demo-btn{padding:13px 10px!important;border-radius:15px!important;flex-direction:column;gap:4px!important;font-size:13px!important;}.saas-chip-list{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 12px;}.saas-chip{padding:7px 13px;border-radius:50px;border:1.5px solid #DCD2BC;background:#fff;font-size:12px;font-weight:700;cursor:pointer;color:#153324;transition:all .2s;}.saas-chip.active{background:#19472F;color:#FBF7EE;border-color:#C8A24A;}.saas-spec-box{background:#FAF6EC;border:1px solid #E2D9C2;border-radius:16px;padding:14px;font-size:12.5px;color:#153324;}.saas-plan-box{background:linear-gradient(155deg,#19472F 0%,#0A2014 100%);color:#FBF7EE;border:2px solid #C8A24A;border-radius:24px;padding:24px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 24px 52px rgba(19,52,35,0.24);}.saas-plan-details{background:rgba(255,255,255,0.09);border:1px solid rgba(229,200,120,0.4);border-radius:14px;padding:11px 13px;font-size:12px;color:#F1F5F9;line-height:1.6;margin-bottom:10px;}.saas-cycle-toggle{display:inline-flex;background:rgba(255,255,255,0.12);border:1px solid rgba(229,200,120,0.45);border-radius:50px;padding:4px;gap:4px;}#saas-landing-page .saas-plan-box .saas-cycle-toggle button.saas-cycle-btn{padding:6px 13px!important;border-radius:50px!important;font-size:11.5px!important;background:transparent!important;background-image:none!important;background-color:transparent!important;border:1px solid transparent!important;box-shadow:none!important;color:#CBD5E1!important;text-shadow:none!important;opacity:.78!important;}#saas-landing-page .saas-plan-box .saas-cycle-toggle button.saas-cycle-btn.active{background:linear-gradient(135deg,#F5DF98,#C8A24A)!important;background-color:#E5C878!important;color:#0A2014!important;border:1px solid #FFFDF9!important;font-weight:900!important;opacity:1!important;box-shadow:0 4px 12px rgba(0,0,0,0.28)!important;}.saas-wa-notice{background:rgba(37,211,102,0.16);border:1px solid #25D366;border-radius:14px;padding:10px 12px;font-size:12px;color:#ECFDF5;margin:8px 0 12px;line-height:1.5;}.saas-wa-notice a{color:#86EFAC;font-weight:800;}.pkg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-bottom:34px;}.pkg-card{background:#FFFDF9;border:1.5px solid #EAE0C8;border-radius:20px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 10px 26px rgba(19,52,35,0.06);}.showcase-box{background:#FFFDF9;border:1.5px solid #EAE0C8;border-radius:24px;padding:26px;margin-bottom:32px;box-shadow:0 16px 38px rgba(19,52,35,0.07);}.frame-pc{max-width:960px;margin:0 auto;border:8px solid #1E293B;border-radius:18px;background:#0F172A;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,0.22);}.frame-pc-bar{background:#1E293B;padding:8px 14px;display:flex;align-items:center;gap:6px;}.frame-pc-dot{width:10px;height:10px;border-radius:50%;background:#64748B;}.frame-mobile{max-width:330px;margin:0 auto;border:10px solid #0F172A;border-radius:34px;background:#0F172A;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,0.28);}.frame-mobile-notch{width:110px;height:18px;background:#0F172A;margin:0 auto;border-radius:0 0 12px 12px;}.media-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;padding:16px;background:#F8FAFC;}.media-item{background:#fff;border:1px solid #E2E8F0;border-radius:14px;overflow:hidden;padding:10px;text-align:center;}.media-item img,.media-item video,.media-item iframe{width:100%;border-radius:10px;max-height:280px;object-fit:contain;background:#000;}.portal-funcs-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:32px;}@media(max-width:920px){.portal-funcs-grid{grid-template-columns:1fr;}}.portal-func-col{background:#FFFDF9;border:1.5px solid #EAE0C8;border-radius:22px;padding:22px;box-shadow:0 10px 26px rgba(19,52,35,0.05);}.portal-func-col ul{padding-left:18px;margin:10px 0 0;font-size:13px;color:#334155;line-height:1.75;}.contact-band{background:linear-gradient(135deg,#19472F,#0F2E1E);color:#FBF7EE;border:2px solid #C8A24A;border-radius:24px;padding:28px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:18px;margin-bottom:24px;}.contact-band h2{color:#F5DF98!important;margin:0 0 6px!important;}.saas-footer{background:#0F2E1E;color:#CBD5E1;border-radius:20px;padding:22px 26px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;font-size:12.5px;border:1px solid #C8A24A;}.saas-footer a{color:#F5DF98;cursor:pointer;text-decoration:none;font-weight:700;}.kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:14px;margin-bottom:18px;}.kpi-card{background:linear-gradient(155deg,#fff 0%,var(--theme-tint) 140%);border:1.5px solid var(--border-cream);border-radius:16px;padding:14px 16px;}.kpi-card small{font-size:11px;font-weight:700;color:var(--theme-muted);text-transform:uppercase;}.kpi-card b{display:block;font-size:22px;color:var(--theme-mid);margin:3px 0;}.chart-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:18px;}.chart-card{background:#fff;border:1.5px solid var(--border-cream);border-radius:18px;padding:16px;}.bar-row{margin-bottom:9px;}.bar-row-head{display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:3px;}.bar-track{width:100%;height:10px;background:#EFECE3;border-radius:20px;overflow:hidden;}.bar-fill{height:100%;border-radius:20px;background:linear-gradient(90deg,var(--theme-light),var(--theme-mid));}.chat-shell{display:grid;grid-template-columns:295px 1fr;gap:14px;height:540px;}@media(max-width:820px){.chat-shell{grid-template-columns:1fr;height:auto;}}.chat-sidebar{border:1.5px solid #E2E8F0;border-radius:18px;padding:10px;background:#F8FAFC;overflow-y:auto;max-height:540px;}.chat-contact{padding:10px 12px;border-radius:14px;cursor:pointer;margin-bottom:6px;border:1px solid #E2E8F0;background:#fff;display:flex;align-items:center;gap:10px;transition:all .15s;}.chat-contact.active{background:#EEF2FF;border-color:#4F46E5;box-shadow:0 4px 12px rgba(79,70,229,0.12);}.chat-avatar{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#1E293B,#0F172A);color:#F5DF98;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;flex-shrink:0;border:1px solid #C8A24A;}.chat-unread-pill{background:#EF4444;color:#fff;font-size:11px;font-weight:800;min-width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;padding:0 5px;margin-left:auto;}.chat-window{display:flex;flex-direction:column;border:1.5px solid #CBD5E1;border-radius:18px;background:#FFFFFF;overflow:hidden;height:540px;box-shadow:0 12px 30px rgba(15,23,42,0.08);}.chat-win-head{padding:13px 16px;background:linear-gradient(135deg,#0F172A,#1E293B);color:#F8FAFC;font-weight:700;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;border-bottom:2px solid #C8A24A;}.chat-messages{flex:1;padding:16px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;background:linear-gradient(180deg,#F8FAFC 0%,#F1F5F9 100%);}.chat-bubble{max-width:78%;padding:10px 14px;border-radius:16px;font-size:13.5px;line-height:1.45;box-shadow:0 4px 12px rgba(15,23,42,0.06);}.chat-bubble.mine{align-self:flex-end;background:linear-gradient(135deg,var(--theme-light),var(--theme-dark));color:#FBF7EE;border-bottom-right-radius:4px;}.chat-bubble.theirs{align-self:flex-start;background:#FFFFFF;border:1px solid #E2E8F0;color:#0F172A;border-bottom-left-radius:4px;}.chat-bubble.sys{align-self:center;background:#FEF2F2;border:1px solid #FECACA;color:#991B1B;font-size:12px;max-width:92%;}.chat-meta{font-size:10px;opacity:.78;margin-top:4px;text-align:right;display:flex;justify-content:flex-end;gap:4px;align-items:center;}.chat-tick-read{color:#38BDF8;font-weight:900;}.chat-input-bar{display:flex;gap:8px;padding:10px 12px;background:#FFFFFF;border-top:1px solid #E2E8F0;align-items:center;}#sh-robot-wrap{position:fixed;right:18px;bottom:18px;z-index:99990;display:flex;flex-direction:column;align-items:flex-end;gap:10px;}.ep-robot-btn{width:72px!important;height:72px!important;padding:0!important;border-radius:50%!important;background:radial-gradient(circle at 30% 25%,#FFFFFF,#CBD5E1 60%,#64748B)!important;border:2.5px solid #C8A24A!important;box-shadow:0 14px 32px rgba(15,23,42,0.35)!important;animation:robotWave 2.6s ease-in-out infinite;position:relative;}.ep-robot-badge{position:absolute;top:-4px;right:-4px;background:#EF4444;color:#fff;font-size:11px;font-weight:800;min-width:22px;height:22px;border-radius:50%;display:none;align-items:center;justify-content:center;border:2px solid #fff;}.ep-robot-drawer{width:355px;max-width:calc(100vw - 24px);height:470px;background:#FFFFFF;border:2px solid #1E293B;border-radius:22px;box-shadow:0 24px 60px rgba(15,23,42,0.34);display:none;flex-direction:column;overflow:hidden;}.ep-robot-drawer.open{display:flex;animation:saasFadeUp .2s ease;}.sa-hero-head{background:linear-gradient(135deg,var(--theme-dark),var(--theme-mid));color:#FBF7EE;border-radius:18px;padding:18px 22px;margin-bottom:16px;border:1.5px solid #C8A24A;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;}.sa-hero-head h2{color:#F5DF98!important;margin:0 0 4px!important;}.demo-timer-bar,.default-board-bar{position:sticky;top:0;z-index:9998;margin-bottom:14px;background:linear-gradient(90deg,var(--theme-dark),var(--theme-mid));color:#FBF7EE;border:1.5px solid var(--gold-primary);border-radius:14px;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;}#sf-celeb-overlay{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at center,rgba(15,46,30,0.82),rgba(8,22,14,0.92));backdrop-filter:blur(8px);overflow:hidden;animation:saasFadeUp .3s ease;}.sf-petal{position:fixed;top:-40px;font-size:26px;pointer-events:none;z-index:2147483647;animation:sfPetalFall linear forwards;}@keyframes sfPetalFall{0%{transform:translateY(-40px) rotate(0deg) scale(0.9);opacity:0;}12%{opacity:1;}100%{transform:translateY(108vh) rotate(540deg) scale(1.1);opacity:0.2;}}.sf-celeb-card{position:relative;z-index:2147483647;background:linear-gradient(145deg,#FFFDF9,#FAF3DF);border:2.5px solid #C8A24A;border-radius:26px;padding:30px 26px;max-width:440px;width:90%;text-align:center;box-shadow:0 28px 70px rgba(0,0,0,0.45);}.sf-cls-section{background:#FFFDF9;border:1.5px solid #C8A24A;border-radius:18px;padding:14px;margin-bottom:16px;box-shadow:0 8px 22px rgba(19,52,35,0.06);}.sf-cls-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-bottom:10px;margin-bottom:10px;border-bottom:1.5px dashed #E2D9C2;}.sf-act-grid{display:grid;grid-template-columns:1fr;gap:12px;}@media(min-width:960px){.sf-act-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}.sf-act-card{background:#FAF8F2;border:1.5px solid #E2D9C2;border-radius:14px;padding:12px;}.sf-act-row{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 9px;border-radius:9px;background:#fff;border:1px solid #EAE0C8;margin-top:6px;font-size:12.5px;}.sf-mark-row{flex-direction:column;align-items:stretch;gap:6px;}.sf-mark-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;width:100%;}.sf-mark-pills{display:flex;flex-wrap:wrap;gap:5px;width:100%;}.sf-mark-pill{display:inline-flex;align-items:center;gap:4px;white-space:nowrap;background:#EEF6F0;border:1px solid #BBF7D0;border-radius:7px;padding:3px 8px;font-size:11.5px;color:#153324;}.sf-12m-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;}@media(max-width:560px){.sf-12m-grid{grid-template-columns:repeat(3,1fr);}}.sf-12m-box{border:1.5px solid #E2D9C2;border-radius:11px;padding:8px 7px;background:#FAF8F2;cursor:pointer;text-align:center;transition:all .15s;}.sf-12m-box.paid{background:#EEF6F0;border-color:#16a34a;}.sf-12m-box.unpaid:hover{border-color:#C8A24A;}.sf-12m-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#153324;}.sf-12m-cnt{background:#19472F;color:#fff;font-size:10px;font-weight:800;padding:1px 6px;border-radius:10px;}.sf-12m-amt{font-size:11.5px;font-weight:800;margin-top:4px;color:#14532d;}.sf-12m-box.unpaid .sf-12m-amt{color:#64748b;font-weight:600;}.sf-att-wrap{position:relative;display:inline-flex;align-items:center;}.sf-att-menu{position:absolute;bottom:calc(100% + 10px);left:0;background:#FFFDF9;border:1.5px solid #C8A24A;border-radius:18px;padding:12px 14px;display:none;gap:16px;box-shadow:0 16px 36px rgba(15,23,42,0.24);z-index:99999;}.sf-att-menu.open{display:flex;animation:saasFadeUp .15s ease;}.sf-att-item{display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer;font-size:11.5px;font-weight:700;color:#1E293B;background:transparent!important;border:none!important;padding:0!important;margin:0!important;width:auto!important;min-width:0!important;box-shadow:none!important;}.sf-att-ico{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(0,0,0,0.18);}.sf-wa-icon-btn{width:34px!important;height:34px!important;min-width:34px!important;padding:0!important;margin:0!important;border-radius:50%!important;background:#F1F5F9!important;border:1px solid #CBD5E1!important;color:#475569!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-shadow:none!important;flex-shrink:0;}.sf-wa-send-btn{width:36px!important;height:36px!important;min-width:36px!important;padding:0!important;margin:0!important;border-radius:50%!important;background:#00A884!important;border:none!important;color:#fff!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 4px 10px rgba(0,168,132,0.35)!important;flex-shrink:0;}.sf-rec-bar{display:none;align-items:center;gap:8px;flex:1;background:#FEF2F2;border:1px solid #FECACA;border-radius:20px;padding:4px 10px;font-size:12px;font-weight:700;color:#991B1B;}.sf-msg-del{background:transparent!important;border:none!important;padding:0 3px!important;margin:0 0 0 4px!important;width:auto!important;min-width:0!important;height:auto!important;font-size:11px!important;opacity:.72;cursor:pointer;color:inherit!important;box-shadow:none!important;}.sf-p-tip-wrap{position:relative;display:inline-flex;align-items:center;gap:8px;cursor:pointer;}.sf-p-tip{position:absolute;top:calc(100% + 6px);left:0;min-width:220px;max-width:290px;background:#FFFDF9;color:#0F172A;border:1.5px solid #C8A24A;border-radius:12px;padding:8px 10px;box-shadow:0 12px 28px rgba(15,23,42,0.28);font-size:12px;line-height:1.45;display:none;z-index:99999;pointer-events:none;}.sf-p-tip-wrap:hover>.sf-p-tip,.sf-p-tip-wrap.open>.sf-p-tip{display:block;}`;

  document.head.appendChild(st);
}

const COUNTRY_PRESETS_UI=[{code:'ALL',label:'🌐 All Countries',defSys:'PK_BOARDS'},{code:'PK',label:'🇵🇰 Pakistan',defSys:'PK_BOARDS'},{code:'US',label:'🇺🇸 USA',defSys:'US_K12'},{code:'ME',label:'🇦🇪 Middle East',defSys:'ME_INTL'},{code:'UK',label:'🇬🇧 UK',defSys:'UK_GCSE'},{code:'IN',label:'🇮🇳 India',defSys:'IN_CBSE'},{code:'INTL',label:'🌍 Global',defSys:'CUSTOM'}];
const initC=localStorage.getItem('schoolhub_visitor_country')||'ALL';
window._saasState={bootstrap:FALLBACK_BOOT,schoolMeta:null,selectedCountry:initC,selectedPreset:COUNTRY_PRESETS_UI.find(c=>c.code===initC)?.defSys||'PK_BOARDS',cycle:'monthly',viewDevice:'pc',saSelectedSchoolId:0,alerts:{latestChatId:0,latestCompId:0,openCompCount:0,latestSupportId:0,latestBroadcastId:0,latestSignupId:0,latestRenewalId:0,unreadChats:0,unreadSupport:0}};

const sfLocalDt=window.sfLocalDt||((v,t)=>{const r=String(v||'').trim();if(!r)return'-';if(/^\d{4}-\d{2}-\d{2}$/.test(r))return t?'-':r;const d=new Date(r.includes('T')?(/(Z|[+-]\d{2}:?\d{2})$/i.test(r)?r:r+'Z'):r.replace(' ','T')+'Z');if(isNaN(d.getTime()))return r.replace('T',' ').slice(0,16);const dt=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),tm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');return t?tm:`${dt} ${tm}`;});
const getActiveCurrency=()=>window._saasState.schoolMeta?.currency||window.schoolData?.currency||'Rs.';
const getActiveCountry=()=>window._saasState.schoolMeta?.country||'PK';
const getActiveIdLabel=()=>window._saasState.schoolMeta?.id_label||'Parent CNIC';
const getActiveKeyType=()=>window._saasState.schoolMeta?.login_key_type||(getActiveCountry()==='PK'?'cnic':'family_id');const getActiveAttMode=()=>window._saasState.schoolMeta?.attendance_mode||'daily';
const getActivePeriodCount=()=>window._saasState.schoolMeta?.period_count||8;
const getActiveResultTpl=()=>window._saasState.schoolMeta?.result_template||'classic-royal';
const getActiveVoucherTpl=()=>window._saasState.schoolMeta?.voucher_template||'classic-official';
const getActiveStamp=()=>window._saasState.schoolMeta?.stamp_image||'';
const getActiveSignature=()=>window._saasState.schoolMeta?.signature_image||'';
const getActivePcLook=()=>localStorage.getItem('sh_pc_look_'+(getSchoolSlug()||'default'))||window._saasState.schoolMeta?.pc_hub_look||'real-glass';
window.applyPcHubLook=l=>{document.documentElement.setAttribute('data-pclook',l||'real-glass');localStorage.setItem('sh_pc_look_'+(getSchoolSlug()||'default'),l||'real-glass');};
function syncDynamicManifest(slug,v=''){
  const sl=slug?String(slug).trim().toLowerCase():'';
  const vq=v?`&v=${encodeURIComponent(v)}`:'';
  const mfUrl=`/api/saas/manifest.json${sl?`?school=${encodeURIComponent(sl)}${vq}`:(v?`?v=${encodeURIComponent(v)}`:'')}`;
  let l=document.querySelector('link[rel="manifest"]');
  if(l){const nl=l.cloneNode(true);nl.href=mfUrl;l.replaceWith(nl);}
  else{l=document.createElement('link');l.rel='manifest';l.href=mfUrl;document.head.appendChild(l);}
  const iconHref=sl?`/api/saas/pwa-icon/${encodeURIComponent(sl)}/192.png${v?`?v=${encodeURIComponent(v)}`:''}`:'/icon-192.png'; let ic=document.querySelector('link[rel="icon"]');
  if(!ic){ic=document.createElement('link');ic.rel='icon';document.head.appendChild(ic);}
  ic.href=iconHref;
  let ap=document.querySelector('link[rel="apple-touch-icon"]');
  if(!ap){ap=document.createElement('link');ap.rel='apple-touch-icon';document.head.appendChild(ap);}
  ap.href=iconHref;
}
if(_bootSchoolSlug)syncDynamicManifest(_bootSchoolSlug);
async function checkApkAutoUpdate(ver){if(!ver)return;const prev=localStorage.getItem('sh_app_ver');localStorage.setItem('sh_app_ver',ver);if(prev&&prev!==ver&&sessionStorage.getItem('sh_ver_reloaded')!==ver){sessionStorage.setItem('sh_ver_reloaded',ver);try{if('caches'in window){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));}}catch(e){}location.reload();}}
async function fetchSaasBootstrap(force=false){
  const sl=getSchoolSlug();
  if(!force&&window._saasState.lastSlug===sl&&window._saasState._loadedLive)return window._saasState.bootstrap;
  const d=await call('GET','/saas/bootstrap'+(sl?`?school=${encodeURIComponent(sl)}`:''),undefined,true).catch(()=>null);
  if(d){if(d.app_version)checkApkAutoUpdate(d.app_version);window._saasState.bootstrap=d;window._saasState.lastSlug=sl;window._saasState._loadedLive=true;try{localStorage.setItem('schoolhub_boot_cache',JSON.stringify(d));}catch(e){}if(d.schoolMeta)applySchoolMetadata(d.schoolMeta);}
  return d||window._saasState.bootstrap;
}
window._saasCelebrate=(mode='flowers',title='Welcome to SchoolField!',subtitle='Everything is ready for you.')=>{
  document.getElementById('sf-celeb-overlay')?.remove();
  const ov=document.createElement('div');ov.id='sf-celeb-overlay';
  const icons=mode==='verified'?['🎉','✨','🏆','💎','🌟','🎊']:['🌸','🌺','🌼','🌷','💐','✨'];
  for(let i=0;i<36;i++){
    const p=document.createElement('div');p.className='sf-petal';p.textContent=icons[i%icons.length];
    p.style.left=(Math.random()*98)+'vw';
    p.style.animationDuration=(2.8+Math.random()*2.6)+'s';
    p.style.animationDelay=(Math.random()*1.2)+'s';
    p.style.fontSize=(20+Math.floor(Math.random()*16))+'px';
    ov.appendChild(p);
  }
  const card=document.createElement('div');card.className='sf-celeb-card';
  card.innerHTML=`<div style="font-size:52px;line-height:1;margin-bottom:10px;">${mode==='verified'?'🏆✨':'🌸💐'}</div><h2 style="margin:0 0 8px;color:#19472F;font-size:22px;">${esc(title)}</h2><p style="margin:0 0 16px;color:#334155;font-size:14px;line-height:1.5;">${esc(subtitle)}</p><button type="button" class="green" style="width:100%;" onclick="document.getElementById('sf-celeb-overlay')?.remove()">🚀 Continue to Portal</button>`;
  ov.appendChild(card);document.body.appendChild(ov);
  setTimeout(()=>document.getElementById('sf-celeb-overlay')?.remove(),4800);
};
function applySchoolMetadata(meta){
  if(!meta)return;
  window._saasState.schoolMeta=meta;window.schoolData={...window.schoolData,...meta};if(meta.name)document.title=meta.name;
  const tb=document.getElementById('admin-pc-topbar');
  if(tb){const nb=tb.querySelector('b');if(nb&&meta.name)nb.textContent=meta.name;const im=tb.querySelector('img');if(im&&meta.logo)im.src=meta.logo;}
  const sbH=document.querySelector('.sidebar-header h2');if(sbH&&meta.name)sbH.textContent=meta.name;
  const sbI=document.querySelector('.sidebar-header img');if(sbI&&meta.logo)sbI.src=meta.logo;
  if(meta.logo&&document.getElementById('bg-logo'))document.getElementById('bg-logo').style.backgroundImage=`url(${meta.logo})`;if(token&&sess&&sess.role==='Admin'&&localStorage.getItem('sh_just_verified_slug')===meta.slug){localStorage.removeItem('sh_just_verified_slug');setTimeout(()=>window._saasCelebrate('verified',`🎉 Payment Verified — ${meta.name}!`,`Your SchoolField Cloud portal is officially active!`),500);}if(token&&sess&&sess.role==='Admin'&&localStorage.getItem('sh_just_verified_slug')===meta.slug){localStorage.removeItem('sh_just_verified_slug');setTimeout(()=>window._saasCelebrate('verified',`🎉 Payment Verified — ${meta.name}!`,`Your SchoolField Cloud portal is officially active!`),500);}syncDynamicManifest(meta.slug,meta.logo_hash||'');applyPcHubLook(getActivePcLook());
  const tpl=window._saasState.bootstrap?.templates?.[meta.system_type];
  if(typeof syncClasses==='function')syncClasses();
  else if(tpl&&Array.isArray(tpl.classes)&&typeof CLASSES!=='undefined'){CLASSES.length=0;CLASSES.push(...tpl.classes);}
  const exams=(Array.isArray(meta.exams)&&meta.exams.length)?meta.exams:(tpl?.exams||[]);
  if(exams.length&&typeof EXAM_OPTIONS!=='undefined'){EXAM_OPTIONS.length=0;EXAM_OPTIONS.push(...exams);}
}
if(typeof window.loadBgLogo==='function'){const _o=window.loadBgLogo;window.loadBgLogo=async function(){const s=await _o();await fetchSaasBootstrap(true);return s;};}

function urlBase64ToUint8Array(b64){const p='='.repeat((4-b64.length%4)%4),r=atob((b64+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0));}
const isNotifDisabled=()=>localStorage.getItem('sh_notif_disabled')==='1';
const getNotifLabel=()=>isNotifDisabled()?'🔕 Alerts: OFF':'🔔 Alerts: ON';
function refreshNotifButtons(){const off=isNotifDisabled(),lbl=getNotifLabel();document.querySelectorAll('[data-saas-notif-btn="1"]').forEach(b=>{if(b.textContent!==lbl)b.textContent=lbl;if(b.tagName==='BUTTON'){b.classList.toggle('red',off);b.classList.toggle('green',!off);b.classList.remove('gray');}});}
async function subscribePushInBackground(silent=true){
  try{
    if(isNotifDisabled()||!token||!sess)return;
    try{if(window.Android?.registerPush)window.Android.registerPush(sess.role,sess.school||'default',String(sess.cnic||sess.id||sess.user||''));}catch(e){}
    if(!('Notification'in window)||Notification.permission!=='granted'||!('serviceWorker'in navigator)||!('PushManager'in window))return;
    const reg=await navigator.serviceWorker.register('/api/saas/push-sw.js',{scope:'/api/saas/push/'});await navigator.serviceWorker.ready;
    const vk=await call('GET','/saas/push/vapid-key',undefined,true).catch(()=>null);if(!vk?.publicKey)return;
    let sub=await reg.pushManager.getSubscription();
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:urlBase64ToUint8Array(vk.publicKey)});
    const portal_url=sess.school&&sess.school!=='default'?`/?school=${encodeURIComponent(sess.school)}`:'/';
    await call('POST','/saas/push/subscribe',{subscription:sub.toJSON?sub.toJSON():sub,portal_url},true);
  }catch(e){if(!silent)toast('Push setup: '+(e.message||'Check browser settings'),'info');}
}
window._saasEnableNotifications=async()=>{
  if(!isNotifDisabled()){
    localStorage.setItem('sh_notif_disabled','1');refreshNotifButtons();document.getElementById('sh-notif-stack')?.remove();
    try{let ep='';if('serviceWorker'in navigator){const reg=await navigator.serviceWorker.getRegistration('/api/saas/push/');const sub=await reg?.pushManager?.getSubscription();if(sub){ep=sub.endpoint;await sub.unsubscribe().catch(()=>{});}}if(token)await call('POST','/saas/push/unsubscribe',{endpoint:ep},true).catch(()=>{});}catch(e){}
    return toast('🔕 Notifications Turned OFF!');
  }
  localStorage.removeItem('sh_notif_disabled');
  if('Notification'in window&&Notification.permission==='default'){const perm=await Notification.requestPermission().catch(()=>'denied');if(perm==='denied')toast('Browser OS push blocked — In-App & APK Alerts Enabled!','info');}
  refreshNotifButtons();await subscribePushInBackground(true);
  showOsNotification('🔔 SchoolField Alerts ON','You will receive portal & chat notifications!','sf_test_notif');
  toast('🔔 Notifications Turned ON!');
};
async function showOsNotification(title,body,tagKey,iconOverride=''){
  if(isNotifDisabled())return;
  const isSup=String(tagKey||'').startsWith('sup_')||String(tagKey||'').startsWith('sa_')||sess?.role==='SuperAdmin'||!sess?.school||sess.school==='default';
  const vq=window._saasState?.schoolMeta?.logo_hash?`?v=${encodeURIComponent(window._saasState.schoolMeta.logo_hash)}`:'';
  const ic=iconOverride||(isSup?'/icon-192.png':`/api/saas/pwa-icon/${encodeURIComponent(sess.school)}/192.png${vq}`);
  const fullIc=ic.startsWith('http')?ic:(location.origin+ic);
  try{
    if(window.Android?.showNotificationWithIcon)window.Android.showNotificationWithIcon(title,body,fullIc);
    else if(window.Android?.showNotification){
      if(window.Android.showNotification.length>=3)window.Android.showNotification(title,body,fullIc);
      else window.Android.showNotification(title,body);
    }
  }catch(e){try{window.Android?.showNotification?.(title,body);}catch(e2){}}
  try{
    if(!('Notification'in window)||Notification.permission!=='granted')return;
    if('serviceWorker'in navigator){const reg=await navigator.serviceWorker.getRegistration('/api/saas/push/');if(reg){await reg.showNotification(title,{body,icon:ic,badge:ic,vibrate:[200,100,200],tag:tagKey,renotify:true});return;}}
    new Notification(title,{body,icon:ic,tag:tagKey});
  }catch(e){}
}

const navStack=[];let isPopping=false;
function pushNav(fn){if(isPopping)return;navStack.push(fn);if(navStack.length>25)navStack.shift();try{history.pushState({shStep:navStack.length},'');}catch(e){}}
try{history.replaceState({shBase:true},'');history.pushState({shAnchor:true},'');}catch(e){}
window.addEventListener('popstate',()=>{const m=document.querySelector('.modal-overlay');if(m){m.remove();try{history.pushState({shAnchor:true},'');}catch(e){}return;}if(navStack.length>1){navStack.pop();const p=navStack[navStack.length-1];if(typeof p==='function'){isPopping=true;try{p();}finally{isPopping=false;}}return;}try{history.pushState({shAnchor:true},'');}catch(e){}});
if(typeof window.openModalBox==='function'){const _om=window.openModalBox;window.openModalBox=function(h,w,b){try{history.pushState({shModal:true},'');}catch(e){}return _om(h,w,b);};}
if(typeof window.setRole==='function'){const _os=window.setRole;window.setRole=function(r){_os(r);const u=document.querySelector('#u');if(u&&r==='Parent')u.placeholder=getActiveKeyType()==='cnic'?'3520112345671':getActiveIdLabel();};}
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter')return;
  const t=e.target;if(!t||t.tagName!=='INPUT')return;
  if(t.id==='school-code'){e.preventDefault();if(typeof loadBgLogo==='function')loadBgLogo();return;}
  if(t.matches('#u,#p')||t.closest('.login-card')){
    e.preventDefault();
    const btn=document.querySelector('.login-card button[onclick*="login"],#login-btn,button[onclick="login()"]');
    if(btn)btn.click();else if(typeof window.login==='function')window.login();
  }
});

function playAlertTone(){try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;const cx=new Ctx(),o=cx.createOscillator(),g=cx.createGain();o.type='sine';o.frequency.value=880;g.gain.setValueAtTime(0.06,cx.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,cx.currentTime+0.25);o.connect(g);g.connect(cx.destination);o.start();o.stop(cx.currentTime+0.25);}catch(e){}}
function showPersistentNotif(idKey,icon,title,body,onOpen,notifImgUrl=''){
  if(isNotifDisabled())return;
  let stack=document.getElementById('sh-notif-stack');
  if(!stack){stack=document.createElement('div');stack.id='sh-notif-stack';stack.className='no-print';document.body.appendChild(stack);}
  const ex=stack.querySelector(`[data-nkey="${idKey}"]`);if(ex)ex.remove();
  const isSup=String(idKey||'').startsWith('sup_')||String(idKey||'').startsWith('sa_')||sess?.role==='SuperAdmin'||!sess?.school||sess.school==='default';
  const vq=window._saasState?.schoolMeta?.logo_hash?`?v=${encodeURIComponent(window._saasState.schoolMeta.logo_hash)}`:'';
  const imgSrc=notifImgUrl||(isSup?'/icon-192.png':`/api/saas/pwa-icon/${encodeURIComponent(sess.school)}/192.png${vq}`);
  const el=document.createElement('div');el.className='sh-mob-notif';el.dataset.nkey=idKey;
  el.innerHTML=`<img src="${esc(imgSrc)}" style="width:34px;height:34px;border-radius:9px;background:#fff;padding:2px;object-fit:contain;flex-shrink:0;" onerror="this.style.display='none'"><div style="flex:1;cursor:pointer;"><b style="font-size:13px;color:#F5DF98;display:block;">${esc(title)}</b><div style="font-size:12px;color:#E2E8F0;margin-top:2px;">${esc(body)}</div></div><button type="button" class="sh-mob-notif-close" onclick="this.parentElement.remove()">✕</button>`;
  if(onOpen)el.children[1].onclick=()=>{el.remove();onOpen();};
  stack.appendChild(el);
  try{if(navigator.vibrate)navigator.vibrate([200,100,200]);}catch(e){}
  playAlertTone();showOsNotification(`${icon} ${title}`,body,idKey,imgSrc);
}

function getVisitorKey(){let k=localStorage.getItem('sh_visitor_key');if(!k){k='vis_'+Math.random().toString(36).slice(2,10);localStorage.setItem('sh_visitor_key',k);}return k;}
let robotPoll=null;
function sfClampBox(el,w,h,l,t){return{l:Math.max(8,Math.min(Math.max(8,window.innerWidth-w-8),l)),t:Math.max(8,Math.min(Math.max(8,window.innerHeight-h-8),t))};}
function sfMakeDraggable(el,handle,storageKey){
  handle.style.touchAction='none';handle.style.cursor='grab';
  let drag=null;
  handle.style.userSelect='none';
  handle.addEventListener('pointerdown',e=>{
    const hit=e.target.closest('button,input,select');
    if((e.button&&e.button!==0)||(hit&&hit!==handle))return;
    const r=el.getBoundingClientRect();
    drag={sx:e.clientX,sy:e.clientY,ol:r.left,ot:r.top,w:r.width,h:r.height,moved:false};
    handle.style.cursor='grabbing';
  });
  window.addEventListener('pointermove',e=>{
    if(!drag)return;
    const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
    if(!drag.moved&&Math.hypot(dx,dy)>6)drag.moved=true;
    if(drag.moved){
      const p=sfClampBox(el,drag.w,drag.h,drag.ol+dx,drag.ot+dy);
      el.style.position='fixed';el.style.left=p.l+'px';el.style.top=p.t+'px';el.style.right='auto';el.style.bottom='auto';
    }
  });
  window.addEventListener('pointerup',()=>{
    if(!drag)return;
    handle.style.cursor='grab';
    if(drag.moved){
      window._sfRobotDraggedAt=Date.now();
      const r=el.getBoundingClientRect(),p=sfClampBox(el,r.width,r.height,r.left,r.top);
      el.style.left=p.l+'px';el.style.top=p.t+'px';
      if(storageKey)try{localStorage.setItem(storageKey,JSON.stringify(p));}catch(e){}
    }
    drag=null;
  });
}
function sfPositionSupportDrawer(){
  const dr=document.getElementById('sh-robot-drawer'),btn=document.querySelector('.ep-robot-btn');
  if(!dr||!btn)return;
  dr.style.position='fixed';dr.style.right='auto';dr.style.bottom='auto';dr.style.zIndex='99995';
  const dw=Math.min(355,window.innerWidth-16),dh=Math.min(470,window.innerHeight-20);
  dr.style.width=dw+'px';dr.style.height=dh+'px';
  try{
    const sv=JSON.parse(localStorage.getItem('sh_drawer_pos')||'null');
    if(sv&&typeof sv.l==='number'&&typeof sv.t==='number'){const p=sfClampBox(dr,dw,dh,sv.l,sv.t);dr.style.left=p.l+'px';dr.style.top=p.t+'px';return;}
  }catch(e){}
  const br=btn.getBoundingClientRect();
  const idealL=br.left+br.width-dw;
  const idealT=(br.top>=dh+18)?(br.top-dh-10):(br.bottom+10);
  const p=sfClampBox(dr,dw,dh,idealL,idealT);
  dr.style.left=p.l+'px';dr.style.top=p.t+'px';
}
window._sfChatImgScale=1;
window._sfSetChatZoom=delta=>{
  const im=document.getElementById('sf-chat-zimg');if(!im)return;
  window._sfChatImgScale=delta===0?1:Math.max(0.5,Math.min(3.2,Number((window._sfChatImgScale+delta).toFixed(2))));
  im.style.transform=`scale(${window._sfChatImgScale})`;
};
window._sfDownloadChatImg=src=>{
  if(window.Android?.saveBase64File){window.Android.saveBase64File(`SchoolField_Chat_${Date.now()}.jpg`,'image/jpeg',src);return;}
  try{const a=document.createElement('a');a.href=src;a.download=`SchoolField_Chat_${Date.now()}.jpg`;document.body.appendChild(a);a.click();a.remove();toast('⬇️ Image saved!');}
  catch(e){if(window.Android?.shareImage)window.Android.shareImage(src,'SchoolField Image');}
};
window._saasZoomChatImg=src=>{
  window._sfChatImgScale=1;window._sfLastZoomSrc=src;
  openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:10px;"><h3 class="m0">🖼️ Image Preview</h3><div style="display:flex;gap:5px;flex-wrap:wrap;"><button type="button" class="btn-xs" onclick="window._sfSetChatZoom(0.4)">🔍+</button><button type="button" class="btn-xs" onclick="window._sfSetChatZoom(-0.4)">🔍−</button><button type="button" class="gray btn-xs" onclick="window._sfSetChatZoom(0)">100%</button><button type="button" class="green btn-xs" onclick="window._sfDownloadChatImg(window._sfLastZoomSrc)">⬇️ Download</button>${window.Android?.shareImage?`<button type="button" class="btn-xs" onclick="window.Android.shareImage(window._sfLastZoomSrc,'SchoolField Image')">📤 Share</button>`:''}<button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕</button></div></div><div style="overflow:auto;max-height:70vh;background:#0F172A;border-radius:12px;padding:12px;text-align:center;"><img id="sf-chat-zimg" src="${esc(src)}" style="max-width:100%;max-height:66vh;object-fit:contain;transition:transform .2s ease;transform-origin:center center;cursor:zoom-in;" onclick="window._sfSetChatZoom(window._sfChatImgScale>1?0:0.8)"></div>`,'720px');
};
const SF_WA_CLIP_SVG=`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`;
const SF_WA_SEND_SVG=`<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>`;
const SF_WA_ATT_PHOTO_SVG=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5" fill="#fff"/><polyline points="21 15 16 10 5 21"/></svg>`;
const SF_WA_ATT_AUDIO_SVG=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;

function sfBuildAttInputBar(prefix,sendFnStr){
  return `<input id="${prefix}-img-file" type="file" accept="image/*" style="display:none;" onchange="window._sfPickChatImg(this,p=>${sendFnStr}(p))"><input id="${prefix}-aud-file" type="file" accept="audio/*" capture="microphone" style="display:none;" onchange="window._sfPickChatAud(this,p=>${sendFnStr}(p))"><div class="sf-att-wrap"><div class="sf-att-menu" id="${prefix}-att-menu"><button type="button" class="sf-att-item" onclick="$('#${prefix}-att-menu').classList.remove('open');$('#${prefix}-img-file').click()"><div class="sf-att-ico" style="background:linear-gradient(135deg,#7F66FF,#5E47E5);">${SF_WA_ATT_PHOTO_SVG}</div><span>Photos</span></button><button type="button" class="sf-att-item" onclick="$('#${prefix}-att-menu').classList.remove('open');window._sfStartVoiceRec('${prefix}',p=>${sendFnStr}(p))"><div class="sf-att-ico" style="background:linear-gradient(135deg,#FF8A00,#EA580C);">${SF_WA_ATT_AUDIO_SVG}</div><span>Audio</span></button></div><button type="button" class="sf-wa-icon-btn" title="Attach Photo or Audio" onclick="event.stopPropagation();document.querySelectorAll('.sf-att-menu').forEach(m=>{if(m.id!=='${prefix}-att-menu')m.classList.remove('open');});$('#${prefix}-att-menu').classList.toggle('open')">${SF_WA_CLIP_SVG}</button></div><div class="sf-rec-bar" id="${prefix}-rec-bar"><span style="color:#dc2626;">●</span> <span id="${prefix}-rec-tm">0:00</span><span style="flex:1;font-weight:500;">Recording...</span><button type="button" class="gray btn-xs" style="padding:3px 8px!important;" onclick="window._sfStopVoiceRec(false)">✕</button><button type="button" class="sf-wa-send-btn" style="width:28px!important;height:28px!important;min-width:28px!important;" onclick="window._sfStopVoiceRec(true)">${SF_WA_SEND_SVG}</button></div><input id="${prefix}-chat-inp" class="custom-input m0" placeholder="Message..." onkeydown="if(event.key==='Enter')${sendFnStr}()"><button type="button" id="${prefix}-send-btn" class="sf-wa-send-btn" title="Send" onclick="${sendFnStr}()">${SF_WA_SEND_SVG}</button>`;
}
document.addEventListener('click',e=>{if(!e.target.closest('.sf-att-wrap'))document.querySelectorAll('.sf-att-menu.open').forEach(m=>m.classList.remove('open'));});

function sfRenderSupBubble(m){
  let media='';
  if(m.media_type==='image'&&m.media_data)media+=`<img src="${esc(m.media_data)}" style="max-width:210px;max-height:220px;border-radius:10px;display:block;cursor:zoom-in;margin-bottom:4px;" onclick="window._saasZoomChatImg(this.src)">`;
  if(m.media_type==='audio'&&m.media_data)media+=`<audio controls preload="metadata" src="${esc(m.media_data)}" style="max-width:225px;height:36px;display:block;margin-bottom:4px;"></audio>`;
  return media+(m.message?`<div>${esc(m.message)}</div>`:'');
}
async function sfCompressChatImg(file){
  if(!file)return '';
  if(file.size>4*1024*1024)throw new Error('Max 4MB image allowed');
  const raw=await readLogoDataUrl(file);
  return await new Promise(res=>{
    const img=new Image();
    img.onload=()=>{
      const maxD=850;let w=img.width,h=img.height;
      if(w>maxD||h>maxD){if(w>h){h=Math.round(h*maxD/w);w=maxD;}else{w=Math.round(w*maxD/h);h=maxD;}}
      const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(img,0,0,w,h);
      const out=cv.toDataURL('image/jpeg',0.72);res(out.length<raw.length?out:raw);
    };
    img.onerror=()=>res(raw);img.src=raw;
  });
}
window._sfSupRecState=null;
window._sfStartVoiceRec=async(prefix,onSend)=>{
  if(window._sfSupRecState)window._sfStopVoiceRec(false);
  if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined')return toast('Voice recording not supported here','error');
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const chunks=[],rec=new MediaRecorder(stream),rb=$(`#${prefix}-rec-bar`),inp=$(`#${prefix}-chat-inp`),sb=$(`#${prefix}-send-btn`),tmEl=$(`#${prefix}-rec-tm`);
    let sec=0;
    if(rb)rb.style.display='flex';if(inp)inp.style.display='none';if(sb)sb.style.display='none';if(tmEl)tmEl.textContent='0:00';
    const tm=setInterval(()=>{sec++;if(tmEl)tmEl.textContent=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;},1000);
    const maxT=setTimeout(()=>window._sfStopVoiceRec(true),55000);
    window._sfSupRecState={rec,stream,tm,maxT,prefix,sendIt:false};
    rec.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};
    rec.onstop=async()=>{
      const st=window._sfSupRecState;clearInterval(tm);clearTimeout(maxT);window._sfSupRecState=null;
      stream.getTracks().forEach(t=>t.stop());
      if(rb)rb.style.display='none';if(inp)inp.style.display='';if(sb)sb.style.display='';
      if(!st?.sendIt)return;
      const blob=new Blob(chunks,{type:rec.mimeType||'audio/webm'});
      if(blob.size<400)return;
      const b64=await new Promise(r=>{const fr=new FileReader();fr.onload=e=>r(e.target.result);fr.readAsDataURL(blob);});
      await onSend({message:'',media_type:'audio',media_data:b64});
    };
    rec.start();
  }catch(e){
    const rb=$(`#${prefix}-rec-bar`),inp=$(`#${prefix}-chat-inp`),sb=$(`#${prefix}-send-btn`);
    if(rb){
      rb.dataset.origHtml=rb.dataset.origHtml||rb.innerHTML;
      rb.style.display='flex';if(inp)inp.style.display='none';if(sb)sb.style.display='none';
      rb.innerHTML=`<label for="${prefix}-aud-file" class="green btn-xs" style="margin:0;cursor:pointer;flex:1;text-align:center;">🎙️ Tap to Record / Pick Audio</label><button type="button" class="gray btn-xs" style="padding:3px 8px!important;" onclick="const r=$('#${prefix}-rec-bar');r.style.display='none';if(r.dataset.origHtml)r.innerHTML=r.dataset.origHtml;$('#${prefix}-chat-inp').style.display='';$('#${prefix}-send-btn').style.display='';">✕</button>`;
    }else toast('Microphone permission denied','error');
  }
};
window._sfPickChatAud=async(inp,onSend)=>{
  const f=inp.files?.[0];inp.value='';if(!f)return;
  if(f.size>2.5*1024*1024)return toast('Audio clip max 2.5MB','error');
  const b64=await readLogoDataUrl(f);
  await onSend({message:'',media_type:'audio',media_data:b64});
const rb=document.getElementById(inp.id.replace('-aud-file','-rec-bar'));
  if(rb){rb.style.display='none';if(rb.dataset.origHtml)rb.innerHTML=rb.dataset.origHtml;}
  const px=inp.id.replace('-aud-file','');if($(`#${px}-chat-inp`))$(`#${px}-chat-inp`).style.display='';if($(`#${px}-send-btn`))$(`#${px}-send-btn`).style.display='';
};
window._sfStopVoiceRec=(sendIt=true)=>{
  const st=window._sfSupRecState;if(!st)return;
  st.sendIt=!!sendIt;
  try{st.rec.stop();}catch(e){clearInterval(st.tm);clearTimeout(st.maxT);st.stream?.getTracks().forEach(t=>t.stop());window._sfSupRecState=null;}
};
window._sfPickChatImg=async(inp,onSend)=>{
  const f=inp.files?.[0];inp.value='';if(!f)return;
  try{const b64=await sfCompressChatImg(f);await onSend({message:'',media_type:'image',media_data:b64});}catch(e){toast(e.message||'Image failed','error');}
};
window._sfPromptMsgDelete=(urlBase,btn,canEveryone,sigBoxSel='')=>{
  window._sfPendingDelRun=async scope=>{
    document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());
    btn.closest('.chat-bubble')?.remove();
    const box=sigBoxSel?$(sigBoxSel):null;if(box)box.dataset.sfMsgSig='';
    try{await call('DELETE',`${urlBase}?scope=${scope}`,undefined,true);}catch(e){}
  };
  openModalBox(`<h3 style="margin-top:0;">🗑️ Delete Message</h3><p style="font-size:12.5px;color:#64748b;">Choose how you want to delete this message:</p><div style="display:flex;flex-direction:column;gap:8px;"><button type="button" class="btn-xs" onclick="window._sfPendingDelRun('me')">🗑️ Delete for Me</button>${canEveryone?`<button type="button" class="red btn-xs" onclick="window._sfPendingDelRun('everyone')">🚫 Delete for Everyone</button>`:''}<button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Cancel</button></div>`,'340px');
};
window._sfDelSupMsg=(id,btn,isSa=false,canEveryone=false)=>window._sfPromptMsgDelete(`/saas/support-chat/${id}`,btn,canEveryone,isSa?'#sa-chat-msgs':'#robot-chat-msgs');
window._sfDelSchoolChatMsg=(id,btn,canEveryone=false)=>window._sfPromptMsgDelete(`/saas/chat/messages/${id}`,btn,canEveryone,'#chat-msgs');

function syncRobotWidget(){
  const showForVisitor=shouldShowSaasLanding(),showForAdmin=token&&sess&&sess.role==='Admin',ex=document.getElementById('sh-robot-wrap');
  if(!showForVisitor&&!showForAdmin){if(ex)ex.remove();return;}
  if(ex)return;
  const wrap=document.createElement('div');wrap.id='sh-robot-wrap';wrap.className='no-print';
  wrap.innerHTML=`<div class="ep-robot-drawer" id="sh-robot-drawer"><div class="chat-win-head" id="sh-drawer-drag-head" style="padding:11px 14px;"><span>🤖 Live Support Desk <small style="font-weight:400;opacity:.75;">(Drag)</small></span><button type="button" class="gray btn-xs" onclick="document.getElementById('sh-robot-drawer').classList.remove('open')" style="padding:3px 8px!important;">✕</button></div>${showForVisitor?`<div style="padding:6px 10px;background:#fff;border-bottom:1px solid #E2E8F0;"><input id="vis-chat-name" class="custom-input m0" style="padding:6px 10px;font-size:12px;" value="${esc(localStorage.getItem('sh_vis_name')||'')}" placeholder="Your Name / WhatsApp (Optional)" onchange="localStorage.setItem('sh_vis_name',this.value)"></div>`:''}<div class="chat-messages" id="robot-chat-msgs" style="padding:10px;">Loading...</div><div class="chat-input-bar" style="padding:8px;gap:6px;">${sfBuildAttInputBar('robot','window._saasSendRobotSupport')}</div></div><button type="button" class="ep-robot-btn" title="Drag to Move • Click for Support" onclick="if(Date.now()-(window._sfRobotDraggedAt||0)<250)return;window._saasToggleRobotChat()"><span class="ep-robot-badge" id="ep-robot-badge"></span><svg width="56" height="56" viewBox="0 0 80 80" fill="none"><defs><linearGradient id="chr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="50%" stop-color="#CBD5E1"/><stop offset="100%" stop-color="#475569"/></linearGradient></defs><rect x="17" y="10" width="46" height="28" rx="13" fill="url(#chr)" stroke="#1E293B" stroke-width="2"/><rect x="23" y="15" width="34" height="17" rx="7" fill="#0F172A"/><text x="40" y="27" text-anchor="middle" fill="#EC4899" font-family="monospace" font-size="10" font-weight="900" letter-spacing="1">HELLO</text><circle cx="14" cy="24" r="4" fill="#EC4899"/><circle cx="66" cy="24" r="4" fill="#EC4899"/><rect x="23" y="42" width="34" height="26" rx="10" fill="url(#chr)" stroke="#1E293B" stroke-width="2"/><rect x="29" y="47" width="22" height="16" rx="5" fill="#FFFFFF" stroke="#10B981" stroke-width="1.5"/><path d="M40 59 C34 54 34 49 38 49 C39.5 49 40 50.5 40 50.5 C40.5 49 42 49 42 49 C46 49 46 54 40 59 Z" fill="#EC4899"/><path d="M21 48 L9 36" stroke="url(#chr)" stroke-width="6" stroke-linecap="round"/><circle cx="8" cy="34" r="4.5" fill="#1E293B"/><path d="M59 48 L67 57" stroke="url(#chr)" stroke-width="6" stroke-linecap="round"/></svg></button>`;
  document.body.appendChild(wrap);
  try{const sv=JSON.parse(localStorage.getItem('sh_robot_pos')||'null');if(sv&&typeof sv.l==='number'){const p=sfClampBox(wrap,72,72,sv.l,sv.t);wrap.style.left=p.l+'px';wrap.style.top=p.t+'px';wrap.style.right='auto';wrap.style.bottom='auto';}}catch(e){}
  const rBtn=wrap.querySelector('.ep-robot-btn'),dr=document.getElementById('sh-robot-drawer'),dh=document.getElementById('sh-drawer-drag-head');
  if(rBtn)sfMakeDraggable(wrap,rBtn,'sh_robot_pos');
  if(dr&&dh)sfMakeDraggable(dr,dh,'sh_drawer_pos');
  window.addEventListener('resize',()=>{
    if(wrap.style.left&&wrap.style.left!=='auto'){const r=wrap.getBoundingClientRect(),p=sfClampBox(wrap,72,72,r.left,r.top);wrap.style.left=p.l+'px';wrap.style.top=p.t+'px';}
    if(dr.classList.contains('open'))sfPositionSupportDrawer();
  });
}
window._saasToggleRobotChat=()=>{const dr=document.getElementById('sh-robot-drawer');if(!dr)return;dr.classList.toggle('open');if(dr.classList.contains('open')){sfPositionSupportDrawer();const b=document.getElementById('ep-robot-badge');if(b)b.style.display='none';window._saasLoadRobotSupport(false);if(robotPoll)clearInterval(robotPoll);robotPoll=setInterval(()=>{if(document.hidden)return;if(!document.getElementById('sh-robot-drawer')?.classList.contains('open')){clearInterval(robotPoll);robotPoll=null;return;}window._saasLoadRobotSupport(true);},2500);}};
window._saasLoadRobotSupport=async(silent=false)=>{
  const box=document.getElementById('robot-chat-msgs');if(!box)return;
  const isAdmin=token&&sess&&sess.role==='Admin';
  const msgs=isAdmin?await call('GET','/saas/support-chat',undefined,true).catch(()=>[]):await call('GET',`/saas/visitor-chat?visitor_key=${encodeURIComponent(getVisitorKey())}`,undefined,true).catch(()=>[]);
  const sig=msgs.map(m=>`${m.id}:${m.is_read?1:0}`).join(',');
  if(silent&&box.dataset.sfMsgSig===sig)return;
  box.dataset.sfMsgSig=sig;
  box.innerHTML=msgs.length?msgs.map(m=>{const mine=isAdmin?m.sender_role==='Admin':m.sender_role==='Visitor',ticks=mine?`<span class="${m.is_read?'chat-tick-read':''}">${m.is_read?'✓✓':'✓'}</span>`:'',del=isAdmin?`<button type="button" class="sf-msg-del" title="Delete" onclick="window._sfDelSupMsg(${m.id},this,false,${mine})">🗑️</button>`:'';return `<div class="chat-bubble ${m.sender_role==='System'?'sys':(mine?'mine':'theirs')}">${sfRenderSupBubble(m)}<div class="chat-meta">${esc(m.sender_name)} • ${esc(sfLocalDt(m.created_at,true))} ${ticks}${del}</div></div>`;}).join(''):'<div class="msg info">HELLO! Ask us anything — send text, photos or voice messages!</div>';
  box.scrollTop=box.scrollHeight;
};
window._saasSendRobotSupport=async(mediaObj=null)=>{
  const inp=document.getElementById('robot-chat-inp'),message=mediaObj?.message!==undefined?mediaObj.message:(inp?.value?.trim()||'');
  if(!message&&!mediaObj?.media_data)return;
  if(!mediaObj&&inp)inp.value='';
  const payload={message,media_type:mediaObj?.media_type||'',media_data:mediaObj?.media_data||''},box=document.getElementById('robot-chat-msgs');
  if(box){
    box.querySelector('.msg.info')?.remove();
    box.insertAdjacentHTML('beforeend',`<div class="chat-bubble mine">${sfRenderSupBubble(payload)}<div class="chat-meta">You • now 🕒</div></div>`);
    box.scrollTop=box.scrollHeight;box.dataset.sfMsgSig='';
  }
  try{
    if(token&&sess&&sess.role==='Admin')await call('POST','/saas/support-chat',payload,true);
    else await call('POST','/saas/visitor-chat',{visitor_key:getVisitorKey(),visitor_name:document.getElementById('vis-chat-name')?.value?.trim()||'Website Visitor',...payload},true);
    window._saasLoadRobotSupport(true);
  }catch(e){toast(e?.error||'Failed to send','error');}
};
function transformResultAndVoucherLayouts(){
  const rTpl=getActiveResultTpl(),vTpl=getActiveVoucherTpl(),stamp=getActiveStamp(),sig=getActiveSignature();
  const authFooterHtml=(stamp||sig)?`<div class="sh-auth-row">${sig?`<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img" alt="Principal Signature"><div class="sh-auth-line">Principal</div></div>`:'<div></div>'}${stamp?`<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img" alt="School Stamp"><div class="sh-auth-line">Official Stamp</div></div>`:'<div></div>'}</div>`:'';
  const resArea=document.getElementById('print-result-area');
  if(resArea){
    RESULT_DESIGNS.forEach(t=>resArea.classList.remove('rtpl-'+t.id));resArea.classList.add('rtpl-'+rTpl);
    resArea.querySelectorAll('div,h3,span').forEach(n=>{if(n.textContent&&(n.textContent.includes('Class:')||n.textContent.includes('Name:')))n.classList.add('sh-dark-meta');});
    if(!resArea.dataset.shTransformed){
      resArea.dataset.shTransformed=rTpl;
      const tbl=resArea.querySelector('table'),hdrDiv=resArea.children[1],metaDiv=resArea.children[2],totalRow=tbl?tbl.querySelector('tr:last-child'):null,tds=totalRow?totalRow.querySelectorAll('td'):[];
      if(rTpl==='modern-dashboard'&&hdrDiv&&tbl){
        const sn=hdrDiv.querySelector('h2')?.textContent||'',lg=hdrDiv.querySelector('img')?.src||'',nm=metaDiv?.children[1]?.textContent||'',cl=metaDiv?.children[2]?.textContent||'',ex=metaDiv?.children[0]?.textContent||'';
        hdrDiv.outerHTML=`<div class="sh-rtpl-banner"><div style="display:flex;align-items:center;gap:12px;">${lg?`<img src="${lg}" style="width:52px;height:52px;background:#fff;border-radius:50%;padding:3px;">`:''}<div><h2 style="margin:0;color:#fff!important;">${esc(sn)}</h2><div style="font-size:12px;opacity:.9;">${esc(ex)}</div></div></div><div style="text-align:right;"><b>${esc(nm)}</b><div style="font-size:12px;">${esc(cl)}</div></div></div><div class="sh-kpi-strip"><div class="sh-kpi-box"><small>Obtained</small><b>${esc(tds[1]?.textContent||'-')}</b></div><div class="sh-kpi-box"><small>Total Marks</small><b>${esc(tds[2]?.textContent||'-')}</b></div><div class="sh-kpi-box"><small>Percentage</small><b>${esc(tds[3]?.textContent||'-')}</b></div><div class="sh-kpi-box"><small>Grade</small><b>${esc(tds[4]?.textContent||'-')}</b></div></div>`;
        if(metaDiv)metaDiv.style.display='none';
      }else if(rTpl==='board-transcript'&&metaDiv)metaDiv.outerHTML=`<div class="sh-rtpl-grid"><div><b>${esc(metaDiv.children[1]?.textContent||'')}</b></div><div><b>${esc(metaDiv.children[2]?.textContent||'')}</b></div><div><b>Examination:</b> ${esc(metaDiv.children[0]?.textContent||'')}</div><div><b>Issue Date:</b> ${today()}</div></div>`;
      else if(rTpl==='certificate-ribbon'&&metaDiv){metaDiv.insertAdjacentHTML('afterbegin',`<div class="sh-ribbon-title">OFFICIAL ACADEMIC ACHIEVEMENT</div><br>`);metaDiv.insertAdjacentHTML('beforeend',`<div style="margin-top:8px;"><span class="sh-grade-shield">${esc(tds[4]?.textContent||'A')}</span></div>`);}
    }
    if(authFooterHtml&&!resArea.querySelector('.sh-auth-row')){const sb=resArea.querySelector('.share-bar'),tmp=document.createElement('div');tmp.innerHTML=authFooterHtml;if(sb&&sb.parentNode===resArea)resArea.insertBefore(tmp.firstChild,sb);else resArea.appendChild(tmp.firstChild);}
  }
  ['#print-area','#print-diary-voucher','#print-att-voucher','#print-dt-v'].forEach(sel=>{
    const el=document.querySelector(sel);if(!el)return;
    VOUCHER_DESIGNS.forEach(t=>el.classList.remove('vtpl-'+t.id));el.classList.add('vtpl-'+vTpl);
    const body=el.querySelector('.receipt-body');
    if(vTpl==='modern-invoice'&&body&&!body.querySelector('.sh-v-total')){const amtRow=Array.from(body.querySelectorAll('.receipt-row')).find(r=>r.textContent.includes('Amount'));if(amtRow)body.insertAdjacentHTML('beforeend',`<div class="sh-v-total"><span>Total Paid</span><span>${esc(amtRow.lastElementChild?.textContent||'')}</span></div>`);}
    if(authFooterHtml&&body&&!el.querySelector('.sh-auth-row'))body.insertAdjacentHTML('beforeend',authFooterHtml);
  });
}

if(typeof window.printElement==='function'){const _op=window.printElement;window.printElement=function(elementId,sizeOverride){transformResultAndVoucherLayouts();const target=document.getElementById(elementId);let ts=null;if(target){ts=document.createElement('style');ts.textContent=TEMPLATE_PRINT_CSS;target.prepend(ts);}const res=_op(elementId,sizeOverride);setTimeout(()=>{if(ts&&ts.parentNode)ts.remove();},600);return res;};}

async function pollPortalAlerts(){
  if(!token||!sess||document.hidden)return;
  const d=await call('GET','/saas/portal-alerts',undefined,true).catch(()=>null);if(!d)return;
  const p=window._saasState.alerts;
  if(sess.role==='SuperAdmin'){
    const rb=document.getElementById('sa-support-unread-badge');if(rb){rb.textContent=d.unreadSupport||'';rb.style.display=d.unreadSupport?'inline-flex':'none';}
    const ab=document.getElementById('sa-approvals-badge');if(ab){ab.textContent=d.pendingApprovals||'';ab.style.display=d.pendingApprovals?'inline-flex':'none';}
    const hsb=document.getElementById('hub-badge-SaSupport');if(hsb){hsb.textContent=d.unreadSupport||'';hsb.style.display=d.unreadSupport?'inline-block':'none';}
    const hab=document.getElementById('hub-badge-SaApprovals');if(hab){hab.textContent=d.pendingApprovals||'';hab.style.display=d.pendingApprovals?'inline-block':'none';}
    if(p._ready){
      if(d.latestSupportId>p.latestSupportId&&d.latestMsg){const lm=d.latestMsg,scSl=lm.school_slug,scImg=(scSl&&scSl!=='visitor'&&scSl!=='default')?`/api/saas/pwa-icon/${encodeURIComponent(scSl)}/192.png`:'/icon-192.png';showPersistentNotif('sa_sup_'+d.latestSupportId,'🤖',`Support Chat (${lm.school_name})`,lm.message,async()=>{await saTab('SaasSupportChats');window._saOpenSupThread(Number(lm.school_id)>0?'school':'visitor',Number(lm.school_id)||0,lm.visitor_key||'',lm.school_name||lm.sender_name||'Chat');},scImg);}
      if(d.latestSignupId>p.latestSignupId)showPersistentNotif('sa_sgn_'+d.latestSignupId,'🆕','New School Signup Approval',d.latestSignupText||'Click to verify & activate',()=>saTab('SaasOverview'));
      if(d.latestRenewalId>p.latestRenewalId)showPersistentNotif('sa_ren_'+d.latestRenewalId,'💳','New Subscription Renewal',d.latestRenewalText||'Click to review & approve',()=>saTab('SaasOverview'));
    }
  }else{
    const setB=(id,val,mode='inline-flex')=>{const el=document.getElementById(id);if(el){el.textContent=val||'';el.style.display=val?mode:'none';}};
    setB('ep-robot-badge',d.unreadSupport);
    setB('hub-badge-Chat',d.unreadChats,'inline-block');
    setB('hub-badge-Complaints',d.openCompCount,'inline-block');
    setB('adm-chat-menu-badge',d.unreadChats);
    setB('adm-comp-menu-badge',d.openCompCount);
    setB('hub-badge-Notifications',d.unreadNotifications,'inline-block');
    setB('tch-chat-menu-badge',d.unreadChats);
    setB('par-chat-menu-badge',d.unreadChats);
    setB('par-comp-menu-badge',d.openCompCount);
    window._saasPaintOnlineAndExpiry=alData=>{
      const ob=document.getElementById('admin-online-users-box'),eb=document.getElementById('admin-expiry-banner');
      if(eb&&sess.role==='Admin'&&alData?.expiryDaysLeft!==null&&alData?.expiryDaysLeft!==undefined&&alData.expiryDaysLeft<=5){
        const dl=Number(alData.expiryDaysLeft);
        eb.innerHTML=`<div class="msg lock" style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;"><span>${dl>=0?`⚠️ <b>Plan Expiring in ${dl} Day(s)!</b> (Due: ${esc(alData.nextDueDate)})`:`🚨 <b>Plan EXPIRED ${Math.abs(dl)} Day(s) Ago!</b> Auto-lock in ${Math.max(0,5+dl)} day(s)!`}</span><button type="button" class="green btn-xs" onclick="aTab('AppBilling')">💳 Renew Now →</button></div>`;
      }
      if(ob&&sess.role==='Admin'&&Array.isArray(alData?.onlineUsers)){
        const nowMs=Date.now(),onlineCnt=alData.onlineUsers.filter(u=>(nowMs-new Date(u.last_seen).getTime())<95000).length;
        ob.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;"><b>🟢 Online Now (${onlineCnt}) • Active Last 24h (${alData.onlineUsers.length})</b><small style="color:#475569;">Live</small></div>`+(alData.onlineUsers.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;">${alData.onlineUsers.slice(0,25).map(u=>{const isOn=(nowMs-new Date(u.last_seen).getTime())<95000,tm=new Date(u.last_seen).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});return `<span class="badge ${isOn?'ok':'info'}" style="font-size:11.5px;">${isOn?'🟢':'🕒'} <b>${esc(u.name)}</b> (${esc(u.role)}) • ${tm}</span>`;}).join('')}</div>`:'<small style="color:#64748b;">No Parents or Teachers online yet.</small>');
      }
    };
    window._saasPaintOnlineAndExpiry(d);
   if(p._ready){
      const scNm=window.schoolData?.name||'School Portal';
      if(d.latestChatId>p.latestChatId){const cm=d.latestChatMeta;showPersistentNotif('chat_'+d.latestChatId,'💬',scNm+' — New Chat',d.latestAlertText||'Unread message received',async()=>{if(sess.role==='Admin'){await aTab('Chat');if(cm)window._saasOpenChatRoom(cm.room_type,cm.parent_cnic||'',cm.parent_name||cm.sender_name||'',cm.teacher_id||null,cm.teacher_name||cm.sender_name||'');}else if(sess.role==='Teacher')tTab('Chat');else window._saasParentTab('Chat');});}
      if(d.latestCompId>p.latestCompId)showPersistentNotif('comp_'+d.latestCompId,'📢',scNm+' — Complaint Update',d.latestCompText||'Open Complaints tab',()=>sess.role==='Admin'?aTab('Complaints'):window._saasParentTab('Complaints'));
      if(d.latestSupportId>p.latestSupportId)showPersistentNotif('sup_'+d.latestSupportId,'🤖','SchoolField Support','New reply from SchoolField Support',()=>window._saasToggleRobotChat(),'/icon-192.png');
      if(d.latestBroadcastId>p.latestBroadcastId)showPersistentNotif('brd_'+d.latestBroadcastId,'📣',scNm+' — School Notice','Check Messages & Documents',null);
    }
  }
  const saChanged=d.sa_sig&&window._saasState.lastSaSig&&d.sa_sig!==window._saasState.lastSaSig;
  const metaChanged=d.school_sig&&window._saasState.lastSchoolSig&&d.school_sig!==window._saasState.lastSchoolSig;
  const dataChanged=d.data_sig&&window._saasState.lastDataSig&&d.data_sig!==window._saasState.lastDataSig;
  if(metaChanged){
    try{localStorage.removeItem('schoolhub_boot_cache');}catch(e){}
    await fetchSaasBootstrap(true);
    if(typeof loadBgLogo==='function')await loadBgLogo().catch(()=>{});
    if(sess.role!=='Parent'&&typeof loadAllSubjects==='function')await loadAllSubjects().catch(()=>{});
    localizeVisibleUi();
  }
  if(saChanged||metaChanged||dataChanged)window._sfRefreshActiveView(metaChanged);
  if(d.sa_sig)window._saasState.lastSaSig=d.sa_sig;
  if(d.school_sig)window._saasState.lastSchoolSig=d.school_sig;
  if(d.data_sig)window._saasState.lastDataSig=d.data_sig;
  window._saasState.alerts={...d,_ready:true};
}
window._sfCanAutoRefreshView=()=>{
  if(document.querySelector('.modal-overlay,#sf-saveas-overlay,#sf-celeb-overlay'))return false;
  const ae=document.activeElement;
  if(ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return false;
  return true;
};
window.refreshLiveClassDropdowns=()=>{
  if(typeof CLASSES==='undefined')return;
  const opts=CLASSES.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join(''),allOpts=`<option value="">All Classes</option>`+opts;
  ['#s-c','#ed-st-class','#sub-class','#att-c','#d-c','#t-c','#as-c','#bp-from-cls'].forEach(sel=>{const el=document.querySelector(sel);if(!el)return;const pv=el.value;el.innerHTML=opts;if(CLASSES.includes(pv))el.value=pv;});
  ['#search-class','#ad-class','#ady-class','#fs-class','#ta-class','#my-class'].forEach(sel=>{const el=document.querySelector(sel);if(!el)return;const pv=el.value;el.innerHTML=allOpts;if(!pv||CLASSES.includes(pv))el.value=pv;});
  const al=document.getElementById('sf-bulk-allowed-list');if(al)al.textContent=CLASSES.join(', ');
};
window._sfRefreshActiveView=async(metaChanged=false)=>{
  if(!token||!sess)return;
  if(!window._sfCanAutoRefreshView()){window._sfPendingLiveRefresh=true;return;}
  window._sfPendingLiveRefresh=false;
  if(sess.role!=='Parent'&&typeof loadAllSubjects==='function')await loadAllSubjects().catch(()=>{});
  if(sess.role==='Admin'){
    if(metaChanged&&window._saasRefreshAdminHqUI)window._saasRefreshAdminHqUI(true);
    const t=window._saasCurrentATab;
    if(t==='Classes'&&typeof loadClassListForAdmin==='function')await loadClassListForAdmin();
    window._sfTchActRows=null;window._sfStuGridCache=null;window._saasAllTeachersCache=null;
    if(t==='Dashboard')await renderAdminGraphicalDashboard();
    else if(t==='Search'&&typeof searchStudents==='function')await searchStudents();
    else if(t==='Attendance'&&typeof loadAdminAttendance==='function')await loadAdminAttendance();
    else if(t==='Diary'&&typeof loadAdminDiary==='function')await loadAdminDiary();
    else if(t==='Teachers'&&typeof loadTeachers==='function')await loadTeachers();
    else if(t==='TeacherAttendance'){if($('#ta-daily-list')&&typeof loadDailyTeacherAtt==='function')await loadDailyTeacherAtt();else if($('#ta-mon-list')&&typeof loadMonthlyTeacherAtt==='function')await loadMonthlyTeacherAtt();}
    else if(t==='TeacherSalaries'&&typeof loadSpecificTeacherSalaries==='function')await loadSpecificTeacherSalaries();
    else if(t==='FeeStatus'&&typeof loadFeeStatusData==='function')await loadFeeStatusData();
    else if(t==='MessagesDocs'&&typeof loadAdminMessagesDocs==='function')await loadAdminMessagesDocs();
    else if(t==='Admins'&&typeof loadAdmins==='function')await loadAdmins();
    else if(t==='LockedPortals'&&typeof loadLockedPortals==='function')await loadLockedPortals();
    else if(t==='Notifications'&&typeof loadNotifications==='function')await loadNotifications(false);
    else if(t==='Classes'&&typeof loadClassListForAdmin==='function')await loadClassListForAdmin();
    else if(t==='Subjects'&&typeof loadSubjectListForAdmin==='function')await loadSubjectListForAdmin();
    else if(t==='ExamsManage')await renderAdminExamsManager();
    else if(t==='TeacherActivity')await renderAdminActivityCards(true);
    else if(t==='DownloadHistory')await renderAdminDownloadHistory(false);
    else if(t==='AppBilling')await renderAdminAppBilling();
    else if(t==='Complaints')await renderPortalComplaints('#a-body');
    else if(t==='Finance'&&typeof window._finReload==='function')window._finReload();
  }else if(sess.role==='Teacher'){
    if(typeof loadTopNoticeBanner==='function')loadTopNoticeBanner('#t-top-notices',"tTab('MessagesDocs',document.querySelectorAll('.sidebar-item')[6])");
    const t=window._saasCurrentTTab;
    if(t==='MyActivity'&&typeof loadMyActivity==='function'){window._sfTchActRows=null;await loadMyActivity();}
    else if(t==='MessagesDocs'&&typeof renderPortalMessagesDocs==='function')await renderPortalMessagesDocs($('#t-body'));
  }else if(sess.role==='Parent'){
    if(typeof loadTopNoticeBanner==='function')loadTopNoticeBanner('#p-top-notices',"parentMessagesDocs(document.querySelectorAll('.sidebar-item')[1])");
    if(window._saasCurrentPTab==='Complaints')await renderPortalComplaints('#p-body');
    else if(window._saasCurrentPTab==='MessagesDocs'&&typeof renderPortalMessagesDocs==='function')await renderPortalMessagesDocs($('#p-body'));
    else if($('#prof-tabs .tab.active')&&typeof profileTab==='function'&&!$('#fee-amount,#ed-fee-amount'))await profileTab(window.currentTabType,$('#prof-tabs .tab.active'));
    else if(!$('#prof-body')&&!$('#sh-chat-box')&&typeof parentPanel==='function')await parentPanel();
  }else if(sess.role==='SuperAdmin'){
    const t=window._saasCurrentSaTab||'SaasHub';
    if(t==='SaasHub')await renderSuperAdminCardHub();
    else if(t==='SaasOverview')await renderSaasOverview($('.tabs#sa-ov-tabs .tab.active')?.textContent?.includes('Pending')?'pending':$('.tabs#sa-ov-tabs .tab.active')?.textContent?.includes('Schools')?'paid':undefined);
    else if(t==='SaasSalesTeam')await renderSaasSalesTeam();
    else if(t==='SaasProfitLoss')await renderSaasProfitLoss();
    else if(t==='SaasMedia')await renderSaasMediaManager();
    else if(t==='SaasBranches')await renderSaasBranchesManager();
    else if(t==='SaasClasses')await renderSaasClassManager();
    else if(t==='Schools'&&typeof saTab==='function')await saTab('Schools');
  }
};
setInterval(()=>{if(!document.hidden&&!window._sfPollBusy){window._sfPollBusy=true;Promise.resolve(pollPortalAlerts()).finally(()=>{window._sfPollBusy=false;});if(window._sfPendingLiveRefresh)window._sfRefreshActiveView();}},1000);
window.addEventListener('focus',()=>{pollPortalAlerts();if(window._sfPendingLiveRefresh)window._sfRefreshActiveView();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pollPortalAlerts();});
const _sfBc=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('schoolfield_live_sync'):null;
if(_sfBc){_sfBc.onmessage=ev=>{if(ev?.data?.type==='sync'){try{localStorage.removeItem('schoolhub_boot_cache');}catch(e){}pollPortalAlerts();}else if(ev?.data?.type==='sf_req_sess'&&token&&sess){_sfBc.postMessage({type:'sf_give_sess',token,sess});}};}
window._sfPrepTabHandoff=()=>{if(token&&sess)try{localStorage.setItem('sf_tab_handoff',JSON.stringify({token,sess,ts:Date.now()}));}catch(e){}};
function sfResolveElTab(el){
  if(!el)return null;
  if(el.dataset.finTab==='1')return{tab:'Finance'};
  if(el.dataset.saasDashTab==='1')return{tab:'Dashboard'};
  if(el.dataset.saasChatTab==='1'||el.dataset.saasTchat==='1'||el.dataset.saasPchat==='1')return{tab:'Chat'};
  if(el.dataset.saasCompTab==='1'||el.dataset.saasPcomp==='1')return{tab:'Complaints'};
  if(el.dataset.saasBulkpromoTab==='1')return{tab:'BulkPromote'};
  if(el.dataset.saasExamsTab==='1')return{tab:'ExamsManage'};
  if(el.dataset.saasActTab==='1')return{tab:'TeacherActivity'};
  if(el.dataset.saasDlhTab==='1')return{tab:'DownloadHistory'};
  if(el.dataset.saasAppTab==='1')return{tab:'AppBilling'};
  if(el.dataset.saDashTab==='1')return{tab:'SaasHub'};
  if(el.dataset.saSearch==='1')return{tab:'SaasSearch'};
  if(el.dataset.saOverview==='1')return{tab:'SaasOverview'};
  if(el.dataset.saData==='1')return{tab:'SaasDataManager'};
  if(el.dataset.saSupport==='1')return{tab:'SaasSupportChats'};
  if(el.dataset.saPaycfg==='1')return{tab:'SaasPayments'};
  if(el.dataset.saMedia==='1')return{tab:'SaasMedia'};
  if(el.dataset.saBoards==='1')return{tab:'SaasBoards'};
  if(el.dataset.saSales==='1')return{tab:'SaasSalesTeam'};
  if(el.dataset.saPnl==='1')return{tab:'SaasProfitLoss'};
  const oc=el.getAttribute('onclick')||'';
  let m=oc.match(/(?:aTab|tTab|saTab)\(['"]([^'"]+)['"]/);if(m)return{tab:m[1]};
  if(oc.includes('parentMessagesDocs'))return{tab:'MessagesDocs'};
  if(oc.includes('parentPanel'))return{tab:'Home'};
  m=oc.match(/openStudentProfile\((\d+)/);if(m)return{tab:'Student',sid:m[1]};
  m=oc.match(/_saasOpenHubCard\((-?\d+)\)/);
  if(m){const idx=Number(m[1]);if(idx===-1)return{tab:'Search'};const items=Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item'));return sfResolveElTab(items[idx]);}
  return null;
}
window._sfFindSidebarEl=tab=>Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item')).find(x=>sfResolveElTab(x)?.tab===tab)||null;
function sfEnableRightClickNewTab(){
  if(!token||!sess)return;
  document.querySelectorAll('.sidebar-menu .sidebar-item, .pc-hub-card, #p-body [onclick*="openStudentProfile("]').forEach(el=>{
    if(el.dataset.saasNotifBtn==='1'||el.querySelector('a.sf-nt-a'))return;
    if((el.textContent||'').toLowerCase().includes('logout'))return;
    const info=sfResolveElTab(el);if(!info||!info.tab)return;
    const u=new URL(location.href);u.searchParams.set('tab',info.tab);if(info.sid)u.searchParams.set('sid',info.sid);else u.searchParams.delete('sid');
    if(getComputedStyle(el).position==='static')el.style.position='relative';
    const a=document.createElement('a');a.className='sf-nt-a';a.href=u.toString();a.tabIndex=-1;
    a.addEventListener('contextmenu',()=>window._sfPrepTabHandoff());
    a.addEventListener('mousedown',e=>{if(e.button===1||e.button===2)window._sfPrepTabHandoff();});
    a.addEventListener('auxclick',()=>window._sfPrepTabHandoff());
    a.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey){window._sfPrepTabHandoff();return;}
      e.preventDefault();e.stopPropagation();
      el.click();
    });
    el.appendChild(a);
  });
}

let obsLock=false;
function localizeVisibleUi(){
  if(obsLock)return;
  const cur=getActiveCurrency(),kt=getActiveKeyType(),idL=getActiveIdLabel();obsLock=true;
  try{
    const sc=document.getElementById('school-code');if(sc&&sc.parentElement)sc.parentElement.style.display='none';
    transformResultAndVoucherLayouts();syncRobotWidget();
    if(sess&&sess.role==='Admin')document.body.classList.add('admin-pc-hub');else document.body.classList.remove('admin-pc-hub');
    if(sess&&sess.role==='SuperAdmin')document.body.classList.add('sa-pc-hub');else document.body.classList.remove('sa-pc-hub');
    if(!token){window._saHubOpenedOnce=false;window._saManualTab=false;}
    if(kt!=='cnic'){['#s-ci','#ed-st-cnic','#sa-s-cnic'].forEach(sel=>{const i=document.querySelector(sel);if(i){i.removeAttribute('maxlength');i.removeAttribute('oninput');i.removeAttribute('inputmode');i.placeholder=`${idL} (Same for all siblings)`;}});const u=document.querySelector('#u');if(u&&$('#role')?.value==='Parent')u.placeholder=idL;}
    else{['#s-ci','#ed-st-cnic','#sa-s-cnic'].forEach(sel=>{const i=document.querySelector(sel);if(i&&i.dataset.pk13!=='1'){i.dataset.pk13='1';i.maxLength=13;i.inputMode='numeric';i.placeholder='13-Digit Parent CNIC (no dashes)';i.addEventListener('input',()=>{i.value=i.value.replace(/\D/g,'').slice(0,13);});}});const u=document.querySelector('#u');if(u&&$('#role')?.value==='Parent'){u.maxLength=13;u.inputMode='numeric';u.placeholder='13-Digit Parent CNIC (e.g. 3520112345671)';if(u.dataset.pk13!=='1'){u.dataset.pk13='1';u.addEventListener('input',()=>{if($('#role')?.value==='Parent')u.value=u.value.replace(/\D/g,'').slice(0,13);});}}}
    const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
    const onLand=shouldShowSaasLanding();
    while((n=w.nextNode())){
      if(n.nodeValue){
        if(/school portal is locked by super admin/i.test(n.nodeValue))n.nodeValue=formatOfficialLockMsg(n.nodeValue);
        if(!onLand&&sess?.role!=='SuperAdmin'&&cur!=='Rs.'&&n.nodeValue.includes('Rs. ')&&n.parentElement?.closest('#app')&&!n.parentElement?.closest('#saas-landing-page'))n.nodeValue=n.nodeValue.replace(/Rs\.\s/g,cur+' ');
      }
    }
  }finally{obsLock=false;}
}

function patchFinanceDelete(){
  if(window._finDeletePatched||typeof window._finDeleteItem!=='function')return;
  window._finDeletePatched=true;
  window._finDeleteItem=function(kind,id){
    const d=window._finMonthlyData,item=(kind==='expense'?(d?.expenses||[]):(d?.extraCollections||[])).find(x=>String(x.id)===String(id)),cur=getActiveCurrency();
    const desc=item?`"${item.title}" [${item.category}] — ${cur} ${item.amount} (${item.date})`:`#${id}`;
    confirmModal('Delete Record',`Delete ${desc}?`,async()=>{await call('DELETE',`/finance/${kind}/${id}`);await logNotif(`Admin ${getActorName()} deleted ${kind==='expense'?'Expense':'Extra Collection'}: ${desc}`);toast('Deleted!');if(typeof window._finReload==='function')window._finReload();});
  };
}
window._saasTogglePcTheme=(e,menuId='pcThemeMenu')=>{e.stopPropagation();const m=document.getElementById(menuId);if(m)m.classList.toggle('open');};
document.addEventListener('click',e=>{document.querySelectorAll('.pc-theme-menu').forEach(m=>{if(!m.contains(e.target)&&!e.target.closest('.pc-theme-btn'))m.classList.remove('open');});});
function addSidebarNotifBtn(menu){if(!menu||menu.querySelector('[data-saas-notif-btn="1"]'))return;const el=document.createElement('div');el.className='sidebar-item';el.dataset.saasNotifBtn='1';el.textContent=getNotifLabel();el.onclick=()=>window._saasEnableNotifications();menu.appendChild(el);}

function enhanceAllPortalsSidebars(){
  if(!sess)return;
  const sidebar=document.querySelector('.sidebar'),menu=document.querySelector('.sidebar-menu');if(!sidebar||!menu)return;
  if(sess.role==='Admin'){
    const addA=(attr,html,tab,beforeEl)=>{if(!menu.querySelector(`[${attr}="1"]`)){const el=document.createElement('div');el.className='sidebar-item';el.setAttribute(attr,'1');el.innerHTML=html;el.onclick=()=>aTab(tab,el);if(beforeEl)menu.insertBefore(el,beforeEl);else menu.appendChild(el);}};
    addA('data-saas-dash-tab','🏠 Admin Hub & Charts','Dashboard',menu.firstChild);
    const _addStMenu=Array.from(menu.querySelectorAll('.sidebar-item')).find(x=>x.textContent.includes('Add Student'));
    addA('data-saas-bulkpromo-tab','⬆️ Bulk Promote / Demote','BulkPromote',_addStMenu?_addStMenu.nextSibling:null);
    addA('data-saas-ppins-tab','🔑 Parent PINs','ParentPins',_addStMenu?_addStMenu.nextSibling:null);
    if(window._saasHqCtx?.enabled)addA('data-saas-hq-tab','🏢 All Branches Summary','HQReport',_addStMenu?_addStMenu.nextSibling:null);
    const msgEl=Array.from(menu.querySelectorAll('.sidebar-item')).find(x=>x.textContent.includes('Messages'));
    addA('data-saas-chat-tab','💬 Parent & Staff Chat <span class="chat-unread-pill" id="adm-chat-menu-badge" style="display:none;"></span>','Chat',msgEl);
    addA('data-saas-comp-tab','📢 Student Complaints <span class="chat-unread-pill" id="adm-comp-menu-badge" style="display:none;"></span>','Complaints',msgEl);
    const subEl=Array.from(menu.querySelectorAll('.sidebar-item')).find(x=>x.textContent.includes('Subjects'));
    addA('data-saas-exams-tab','📝 Manage Exams','ExamsManage',subEl?subEl.nextSibling:null);
addA('data-saas-act-tab','📋 Teacher Activity & Marks','TeacherActivity',subEl?subEl.nextSibling:null);
    const setEl=Array.from(menu.querySelectorAll('.sidebar-item')).find(x=>x.textContent.includes('Settings'));
    addA('data-saas-dlh-tab','📥 Download History','DownloadHistory',setEl);
    addA('data-saas-app-tab','📱 App, QR & Payments','AppBilling',setEl);
    addSidebarNotifBtn(menu);
    const main=document.querySelector('.main-content');
    if(main&&!document.getElementById('admin-pc-topbar')){
      const curT=localStorage.getItem(getThemeKey())||'emerald',curL=getActivePcLook(),tb=document.createElement('div');tb.id='admin-pc-topbar';tb.className='no-print';
      tb.innerHTML=`<div style="display:flex;align-items:center;gap:12px;">${window.schoolData?.logo?`<img src="${window.schoolData.logo}" style="width:42px;height:42px;border-radius:50%;object-fit:contain;background:#fff;padding:3px;border:1.5px solid #E5C878;">`:'🏫'}<div><b style="font-size:16px;color:#F5DF98;">${esc(window.schoolData?.name||'School Admin')}</b><div style="font-size:11.5px;opacity:.9;">👑 ${esc(getActorName())}</div></div></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;position:relative;"><button type="button" class="btn-xs" data-saas-notif-btn="1" onclick="window._saasEnableNotifications()">${getNotifLabel()}</button><select class="custom-select m0" style="width:auto;padding:6px 28px 6px 10px;font-size:12px;" onchange="applyPcHubLook(this.value);call('PUT','/saas/school-appearance',{pc_hub_look:this.value},true).catch(()=>{});">${PC_HUB_LOOKS.map(l=>`<option value="${l.id}" ${l.id===curL?'selected':''}>${l.name}</option>`).join('')}</select><button type="button" class="pc-theme-btn btn-xs" onclick="window._saasTogglePcTheme(event,'pcThemeMenu')">🎨 Theme ▾</button><div class="pc-theme-menu" id="pcThemeMenu">${(typeof THEME_LIST!=='undefined'?THEME_LIST:[]).map(t=>`<button type="button" class="theme-option ${curT===t.id?'active':''}" data-set-theme="${t.id}" onclick="applyTheme('${t.id}');document.getElementById('pcThemeMenu').classList.remove('open');"><span class="theme-dot" style="background:${t.grad};"></span>${t.name}</button>`).join('')}</div><button class="green btn-xs" onclick="aTab('Dashboard',document.querySelector('[data-saas-dash-tab]'))">🏠 All Modules</button><button class="gray btn-xs" onclick="logout()">Logout</button></div>`;
      main.insertBefore(tb,main.firstChild);
    }
    if(window._saasHqCtx?.enabled&&window._saasHqFetchedToken===token)window._saasPaintHqControls(window._saasHqCtx);
    else if(window._saasHqFetchedToken!==token)window._saasRefreshAdminHqUI(false);
  }else if(sess.role==='Teacher'){
    if(!menu.querySelector('[data-saas-tchat="1"]')){const el=document.createElement('div');el.className='sidebar-item';el.dataset.saasTchat='1';el.innerHTML='💬 Admin Chat <span class="chat-unread-pill" id="tch-chat-menu-badge" style="display:none;"></span>';el.onclick=()=>tTab('Chat',el);menu.appendChild(el);}
    addSidebarNotifBtn(menu);
  }else if(sess.role==='Parent'){
    if(!menu.querySelector('[data-saas-pchat="1"]')){const el=document.createElement('div');el.className='sidebar-item';el.dataset.saasPchat='1';el.innerHTML='💬 Chat with Admin <span class="chat-unread-pill" id="par-chat-menu-badge" style="display:none;"></span>';el.onclick=()=>window._saasParentTab('Chat',el);menu.appendChild(el);}
    if(!menu.querySelector('[data-saas-pcomp="1"]')){const el=document.createElement('div');el.className='sidebar-item';el.dataset.saasPcomp='1';el.innerHTML='📢 Complaints <span class="chat-unread-pill" id="par-comp-menu-badge" style="display:none;"></span>';el.onclick=()=>window._saasParentTab('Complaints',el);menu.appendChild(el);}
    addSidebarNotifBtn(menu);
  }
  refreshNotifButtons();
}

async function autoDownloadMonthlyNotifications(){
  try{
    if(!token||!sess||sess.role!=='Admin'||sess.school==='demo')return;
    const now=new Date();if(now.getDate()!==1)return;
    const ym=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`,k='sf_notif_1st_dl_'+(sess.school||'default');
    if(localStorage.getItem(k)===ym)return;
    const res=await call('GET','/saas/notifications-export',undefined,true).catch(()=>null),rows=res?.rows||[];
    localStorage.setItem(k,ym);if(!rows.length)return;
    const MONTHS_DL=['January','February','March','April','May','June','July','August','September','October','November','December'];
    const pIdx=(now.getMonth()+11)%12,logMonth=MONTHS_DL[pIdx],logYear=now.getMonth()===0?now.getFullYear()-1:now.getFullYear();
    const sfUnesc=v=>String(v||'').replace(/&amp;/gi,'&').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/&quot;/gi,'"').replace(/&#39;|&#039;/gi,"'");
    const sn=sfUnesc(window.schoolData?.name||'SchoolField'),fname=`${sn.replace(/[^a-z0-9]+/gi,'_')}_Notification_Logs_${logMonth}_${logYear}_AUTO.xls`;
    const html=`<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table border="1"><tr><th>#</th><th>Date & Time</th><th>Actor</th><th>Full Details</th></tr>${rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.date||'-')}</td><td><b>${esc(sfUnesc(r.actor_name||'-'))}</b></td><td>${esc(sfUnesc(r.message||''))}</td></tr>`).join('')}</table></body></html>`;
    const blob=new Blob(['\uFEFF',html],{type:'application/vnd.ms-excel'});
    if(window.Android?.saveBase64File){
      const fr=new FileReader();
      fr.onloadend=()=>{try{window.Android.saveBase64File(fname,'application/vnd.ms-excel',fr.result);}catch(e){}};
      fr.readAsDataURL(blob);
    }else{
      window._sfBypassDlPrompt=true;
      const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>{window._sfBypassDlPrompt=false;},300);
    }
    if(window._sfLogDownload)window._sfLogDownload(fname,'Downloads/SchoolField/Notifications',blob.size,'AUTO',true);
    toast(`📥 1st of Month [AUTO]: ${logMonth} Notifications Downloaded in Excel!`);
    setTimeout(()=>openModalBox('<h3 style="margin-top:0;">📥 1st of Month Notifications Backup Ready</h3><p style="font-size:13px;color:#334155;"><b>'+esc(logMonth)+' '+logYear+'</b> notifications have been automatically downloaded in <b>Excel (.XLS)</b>. Do you also want to download in <b>Word</b> or <b>Notepad</b>?</p><div style="display:flex;flex-direction:column;gap:8px;"><button type="button" class="btn-xs" onclick="window._saasExportAllNotifications(\'word\')">📄 Download Word (.DOC)</button><button type="button" class="btn-xs" onclick="window._saasExportAllNotifications(\'txt\')">📝 Download Notepad (.TXT)</button><button type="button" class="green btn-xs" onclick="window._saasExportAllNotifications(\'word\');setTimeout(()=>window._saasExportAllNotifications(\'txt\'),500)">⬇️ Download Both (Word + Notepad)</button><button type="button" class="gray btn-xs" onclick="this.closest(\'.modal-overlay\').remove()">Close</button></div>','430px'),600);
  }catch(e){}
}const _origAdminPanelFn=window.adminPanel;
if(typeof _origAdminPanelFn==='function'){window.adminPanel=async function(){await _origAdminPanelFn();enhanceAllPortalsSidebars();pollPortalAlerts();subscribePushInBackground(true);autoDownloadMonthlyNotifications();const sp=new URLSearchParams(location.search),cr=sp.get('chat_room'),ut=sp.get('tab');if(cr){await aTab('Chat');window._saasOpenChatRoom(cr,sp.get('chat_cnic')||'', '',sp.get('chat_tid')?Number(sp.get('chat_tid')):null,'');}else if(!ut&&window.innerWidth>=993){const d=document.querySelector('[data-saas-dash-tab="1"]');if(d)aTab('Dashboard',d);}};}
if(typeof window.teacherPanel==='function'){const _otP=window.teacherPanel;window.teacherPanel=async function(){await _otP();enhanceAllPortalsSidebars();pollPortalAlerts();subscribePushInBackground(true);};}
window._saasOpenParentFirstSetupModal=(userKey,info,schoolSlug='')=>{
  const hasPh=!!info?.hasPhone,idL=info?.idLabel||'Parent ID';
  openModalBox(`<div>
    <h3 style="margin-top:0;color:#19472F;">🔐 First-Time Parent Portal Activation</h3>
    <div class="msg info" style="font-size:12.5px;margin-bottom:10px;">
      Verify your identity once to set your private <b>Password / 6-Digit PIN</b> for <b>${esc(idL)}: <code>${esc(userKey)}</code></b>.
    </div>
    ${hasPh?`<label style="font-size:12px;">1. Registered Phone ke Aakhri 4 Digits *</label><input id="pfs-ph4" class="custom-input" maxlength="4" inputmode="numeric" placeholder="e.g. 5671" oninput="this.value=this.value.replace(/\\D/g,'').slice(0,4)">`:''}
    <label style="font-size:12px;">${hasPh?'2.':'1.'} Bacche ka First Name, Roll No, ya Joining Date *</label>
    <input id="pfs-ver" class="custom-input" autocomplete="off" placeholder="e.g. Zain (or Roll No / YYYY-MM-DD)">
    <label style="font-size:12px;">${hasPh?'3.':'2.'} Set Your New PIN / Password (Min 6 chars) *</label>
    <input id="pfs-pw1" type="password" class="custom-input" autocomplete="new-password" placeholder="e.g. 6-digit PIN or Password">
    <input id="pfs-pw2" type="password" class="custom-input" autocomplete="new-password" placeholder="Confirm PIN / Password">
    <button type="button" class="green w-100" onclick="window._saasSubmitParentFirstSetup('${esc(userKey)}','${esc(schoolSlug)}',${hasPh})">✅ Verify &amp; Activate My Portal</button>
    <button type="button" class="gray w-100" style="margin-top:6px;" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
  </div>`,'430px');
};
window._saasSubmitParentFirstSetup=async(userKey,schoolSlug,hasPh)=>{
  const phone_last4=hasPh?($('#pfs-ph4')?.value||'').trim():'',verify_detail=($('#pfs-ver')?.value||'').trim(),pw1=$('#pfs-pw1')?.value||'',pw2=$('#pfs-pw2')?.value||'';
  if(hasPh&&phone_last4.length!==4)return toast('Enter last 4 digits of registered phone!','error');
  if(!verify_detail)return toast('Enter Child First Name / Roll No / Joining Date!','error');
  if(pw1.length<6)return toast('PIN / Password must be at least 6 characters!','error');
  if(pw1!==pw2)return toast('Passwords do not match!','error');
  const r=await call('POST','/saas/parent-first-setup',{user:userKey,phone_last4,verify_detail,new_pass:pw1,school:schoolSlug||getSchoolSlug()});
  $('.modal-overlay')?.remove();
  token=r.token;sess={role:'Parent',name:r.name,user:userKey,id:r.id,school:r.school||schoolSlug||getSchoolSlug()};
  if(sess.school)setSchoolSlug(sess.school);
  sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));
  loadUserTheme();await loadBgLogo();parentPanel();showWelcomeAnimation('Parent',r.name||userKey);
  toast('🔐 Parent PIN Set & Portal Activated!');
};

window._saasInjectParentSecurityBar=async()=>{
  if(!sess||sess.role!=='Parent'||!document.getElementById('p-body')||document.getElementById('p-sec-bar'))return;
  const info=await call('GET','/saas/parent/security',undefined,true).catch(()=>({active_sessions:1}));
  const bar=document.createElement('div');bar.id='p-sec-bar';bar.className='doc-card';
  bar.style.cssText='background:linear-gradient(135deg,#FAF6EC,#EEF6F0);border-color:#C8A24A;margin-bottom:14px;';
  bar.innerHTML=`<div style="font-size:12.5px;"><b>🔐 Account Security</b> • Active Devices: <b>${info.active_sessions||1}</b>${info.last_login_at?` • Last Login: <b>${esc(sfLocalDt(info.last_login_at))}</b> (${esc(info.last_login_device||'-')})`:''}</div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" class="btn-xs" onclick="window._saasOpenChangeParentPinModal()">🔑 Change PIN</button><button type="button" class="red btn-xs" onclick="window._saasParentLogoutAllDevices()">🚪 Logout Other Devices</button></div>`;
  $('#p-body').insertBefore(bar,$('#p-body').firstChild);
};
window._saasOpenChangeParentPinModal=()=>{
  openModalBox(`<h3 style="margin-top:0;">🔑 Change My Parent PIN / Password</h3><input id="pcp-cur" type="password" class="custom-input" autocomplete="new-password" placeholder="Current PIN / Password"><input id="pcp-n1" type="password" class="custom-input" autocomplete="new-password" placeholder="New PIN / Password (min 6 chars)"><input id="pcp-n2" type="password" class="custom-input" autocomplete="new-password" placeholder="Confirm New PIN"><button type="button" class="green w-100" onclick="window._saasSaveParentPinChange()">💾 Update PIN</button><button type="button" class="gray w-100" style="margin-top:6px;" onclick="this.closest('.modal-overlay').remove()">Cancel</button>`,'400px');
};
window._saasSaveParentPinChange=async()=>{
  const current_pass=$('#pcp-cur')?.value||'',n1=$('#pcp-n1')?.value||'',n2=$('#pcp-n2')?.value||'';
  if(n1.length<6)return toast('Min 6 characters','error');if(n1!==n2)return toast('Do not match!','error');
  const r=await call('POST','/saas/parent/change-pin',{current_pass,new_pass:n1});
  $('.modal-overlay')?.remove();toast(r.message||'Updated!');
};
window._saasParentLogoutAllDevices=()=>confirmModal('Logout All Other Devices','Kick out all other phones/browsers logged into your Parent Portal?',async()=>{
  const r=await call('POST','/saas/parent/logout-all',{});
  toast(r.message||'Logged out!');document.getElementById('p-sec-bar')?.remove();window._saasInjectParentSecurityBar();
},'Yes, Logout All');

window._saasPaintHqControls=hq=>{
  const menu=document.querySelector('.sidebar-menu'),oldSw=document.getElementById('hq-branch-switcher-wrap'),oldBar=document.getElementById('hq-active-branch-bar');
  if(!hq?.enabled){
    if(oldSw)oldSw.remove();
    if(oldBar)oldBar.remove();
    document.querySelector('[data-saas-hq-tab="1"]')?.remove();
    return;
  }
  if(menu&&!menu.querySelector('[data-saas-hq-tab="1"]')){
    const el=document.createElement('div');el.className='sidebar-item';el.dataset.saasHqTab='1';el.innerHTML='🏢 All Branches Summary';el.onclick=()=>aTab('HQReport',el);
    menu.insertBefore(el,menu.children[2]||null);
  }
  const hqSig=JSON.stringify({c:hq.current_school_id,b:(hq.branches||[]).map(x=>`${x.id}:${x.branch_name}:${x.status}`)});
  const isChild=Number(hq.current_school_id)!==Number(hq.origin_school_id);
  const curBr=(hq.branches||[]).find(x=>Number(x.id)===Number(hq.current_school_id));
  const opts=(hq.branches||[]).map(b=>`<option value="${b.id}" ${Number(b.id)===Number(hq.current_school_id)?'selected':''}>${b.is_main?'🏢 Main: ':'↳ '}${esc(b.branch_name||b.name)}${b.status==='locked'?' (Locked)':''}</option>`).join('');
  const tb=document.getElementById('admin-pc-topbar');
  if(tb&&tb.children[1]&&(!oldSw||oldSw.dataset.hqSig!==hqSig)&&!(oldSw&&oldSw.contains(document.activeElement))){
    if(oldSw)oldSw.remove();
    const w=document.createElement('div');w.id='hq-branch-switcher-wrap';w.dataset.hqSig=hqSig;w.style.cssText='display:inline-flex;gap:6px;align-items:center;flex-wrap:wrap;';
    w.innerHTML=`<select class="custom-select m0" style="width:auto;padding:6px 28px 6px 10px;font-size:12px;border-color:#E5C878!important;" onchange="window._saasSwitchHqBranch(this.value)">${opts}</select>${isChild?`<button type="button" class="btn-xs" style="background:#E5C878!important;color:#133423!important;" onclick="window._saasSwitchHqBranch(${hq.origin_school_id})">🔙 Main Campus</button>`:''}<button type="button" class="green btn-xs" onclick="aTab('HQReport',document.querySelector('[data-saas-hq-tab]'))">📊 All Branches</button>`;
    tb.children[1].insertBefore(w,tb.children[1].firstChild);
  }
  const mainEl=document.querySelector('.main-content');
  if(mainEl&&isChild){
    if(!oldBar||oldBar.dataset.hqSig!==hqSig){
      if(oldBar)oldBar.remove();
      const bar=document.createElement('div');bar.id='hq-active-branch-bar';bar.dataset.hqSig=hqSig;bar.className='no-print';
      bar.style.cssText='display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:linear-gradient(90deg,#19472F,#0F2E1E);color:#FBF7EE;border:1.5px solid #C8A24A;border-radius:14px;padding:10px 14px;margin-bottom:12px;';
      bar.innerHTML=`<div style="font-size:13px;">🏢 <b>Viewing Branch:</b> <span style="color:#F5DF98;">${esc(curBr?.branch_name||curBr?.name||'Branch')}</span></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn-xs" style="background:#E5C878!important;color:#133423!important;" onclick="window._saasSwitchHqBranch(${hq.origin_school_id})">🔙 Back to Main Campus</button><button type="button" class="green btn-xs" onclick="aTab('HQReport',document.querySelector('[data-saas-hq-tab]'))">📊 All Branches Summary</button></div>`;
      const anchor=document.getElementById('admin-pc-topbar')?.nextSibling||mainEl.firstChild;
      mainEl.insertBefore(bar,anchor);
    }
  }else if(oldBar)oldBar.remove();
};
window._saasRefreshAdminHqUI=async(force=false)=>{
  if(!token||!sess||sess.role!=='Admin'||window._saasHqBusy)return;
  if(!force&&window._saasHqFetchedToken===token&&window._saasHqCtx){window._saasPaintHqControls(window._saasHqCtx);return;}
  window._saasHqBusy=true;
  try{
    const hq=await call('GET','/saas/hq/context',undefined,true).catch(()=>({enabled:false,branches:[]}));
    window._saasHqCtx=hq;window._saasHqFetchedToken=token;
    window._saasPaintHqControls(hq);
  }finally{window._saasHqBusy=false;}
};
window._saasSwitchHqBranch=async bid=>{
  try{
    toast('Switching branch...','info');
    const r=await call('POST','/saas/hq/switch-branch',{branch_id:Number(bid)});
    token=r.token;sess={role:'Admin',name:r.name,id:r.id,school:r.school,user:sess?.user||'admin'};
    setSchoolSlug(r.school);sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));
    window._saasHqCtx=null;window._saasHqFetchedToken='';
    try{localStorage.removeItem('schoolhub_boot_cache');}catch(e){}
    await fetchSaasBootstrap(true);await loadBgLogo();await loadAllSubjects();
    await window.adminPanel();await window._saasRefreshAdminHqUI(true);
    toast(`🏢 Switched to ${r.branch_name}!`);
  }catch(e){window._saasRefreshAdminHqUI(true);}
};
window._saasRenderAdminHqReport=async()=>{
  const b=$('#a-body');if(!b)return;
  const MONTHS_H=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const mo=$('#hq-rep-m')?.value||MONTHS_H[new Date().getMonth()],yr=$('#hq-rep-y')?.value||String(new Date().getFullYear());
  b.innerHTML='<div class="card">Loading Multi-Branch Financial Summary...</div>';
  try{
    const d=await call('GET',`/saas/hq/finance-report?month=${encodeURIComponent(mo)}&year=${encodeURIComponent(yr)}`),t=d.totals,cur=d.currency||'Rs.';
    b.innerHTML=`<div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <h2 class="m0">🏢 Multi-Branch Financial &amp; Operations Summary (${esc(d.month)} ${esc(d.year)})</h2>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <select id="hq-rep-m" class="custom-select m0" style="width:auto;" onchange="window._saasRenderAdminHqReport()">${MONTHS_H.map(m=>`<option ${m===d.month?'selected':''}>${m}</option>`).join('')}</select>
          <input id="hq-rep-y" type="number" class="custom-input m0" style="width:90px;" value="${esc(d.year)}" onchange="window._saasRenderAdminHqReport()">
        </div>
      </div>
      <div class="stat-summary-bar">
        <div class="stat-chip"><small>🏢 Campuses</small><b>${d.branches.length}</b></div>
        <div class="stat-chip"><small>🎓 Total Students</small><b>${t.students}</b></div>
        <div class="stat-chip"><small>👨‍🏫 Total Teachers</small><b>${t.teachers}</b></div>
        <div class="stat-chip"><small>💵 Combined Collection</small><b style="color:#16a34a;">${esc(cur)} ${t.totalIncome.toLocaleString()}</b></div>
        <div class="stat-chip"><small>💸 Combined Expenses</small><b style="color:#dc2626;">${esc(cur)} ${t.totalExpense.toLocaleString()}</b></div>
        <div class="stat-chip" style="border:2px solid ${t.netProfit>=0?'#16a34a':'#dc2626'};"><small>📈 Combined Net Profit</small><b style="color:${t.netProfit>=0?'#16a34a':'#dc2626'};">${esc(cur)} ${t.netProfit.toLocaleString()}</b></div>
      </div>
      <div class="table-wrap"><table>
        <tr><th>Branch</th><th>Students</th><th>Teachers</th><th>Student Fees</th><th>Extra Income</th><th>Total Income</th><th>Salaries</th><th>Other Exp</th><th>Net Profit / Loss</th><th>Switch</th></tr>
        ${d.branches.map(br=>`<tr>
          <td><b>${esc(br.branch_name)}</b> ${br.is_main?'<span class="badge ok">Main</span>':''}<br><small>${esc(br.name)} (${esc(br.slug)})</small></td>
          <td><b>${br.students}</b></td><td>${br.teachers}</td>
          <td>${esc(br.currency)} ${br.fees.toLocaleString()}</td>
          <td>${esc(br.currency)} ${br.extra.toLocaleString()}</td>
          <td><b style="color:#16a34a;">${esc(br.currency)} ${br.totalIncome.toLocaleString()}</b></td>
          <td>${esc(br.currency)} ${br.salaries.toLocaleString()}</td>
          <td>${esc(br.currency)} ${br.expenses.toLocaleString()}</td>
          <td><span class="badge ${br.netProfit>=0?'ok':'lock'}">${esc(br.currency)} ${br.netProfit.toLocaleString()}</span></td>
          <td><button type="button" class="green btn-xs" onclick="window._saasSwitchHqBranch(${br.id})">🚀 Open</button></td>
        </tr>`).join('')}
      </table></div>
    </div>`;
  }catch(e){b.innerHTML=`<div class="card msg lock">${esc(e?.error||'Multi-Branch HQ access is disabled.')}</div>`;}
};
window._saasOpenAdminParentPins=async()=>{
  if(!document.getElementById('adm-pp-box'))return aTab('ParentPins',document.querySelector('[data-saas-ppins-tab="1"]'));
  const d=await call('GET','/saas/admin-parent-accounts'),list=d.parents||[];window._admParentVaultList=list;
  window._saasRenderAdminParentPins('');
};
window._saasRenderAdminParentPins=q=>{
  const box=document.getElementById('adm-pp-box');if(!box)return;
  const lw=String(q||'').trim().toLowerCase(),list=(window._admParentVaultList||[]).filter(p=>!lw||`${p.parent_name} ${p.login_key} ${p.phone} ${p.pass_plain} ${p.children.map(c=>c.name).join(' ')}`.toLowerCase().includes(lw));
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h2 class="m0">🔑 Parent Portal Passwords / PINs (${list.length})</h2><button type="button" class="btn-xs" onclick="window._saasOpenAdminParentPins()">🔄 Refresh</button></div><input class="custom-input" value="${esc(q)}" placeholder="🔍 Search Parent Name, Student, Phone or ID..." oninput="window._saasRenderAdminParentPins(this.value)"><div class="table-wrap" style="max-height:60vh;overflow-y:auto;"><table><tr><th>Parent &amp; Children</th><th>Login ID &amp; Phone</th><th>Saved PIN / Password</th><th>Last Login</th><th>Security Actions</th></tr>${list.map(p=>{const waD=String(p.phone||'').replace(/\D/g,'').replace(/^0/,'92');const waMsg=`Assalam-o-Alaikum ${p.parent_name}! Your ${window.schoolData?.name||'School'} Parent Portal Login:\nPortal: ${location.origin}/?school=${getSchoolSlug()}\nLogin ID: ${p.login_key}\nPIN/Password: ${p.pass_plain||'(First-time login par khud set karein)'}`;return `<tr><td><b>${esc(p.parent_name)}</b><br><small style="color:#475569;">${p.children.map(c=>`🎓 ${esc(c.name)} (${esc(c.class)})`).join(', ')}</small></td><td><code>${esc(p.login_key)}</code><br><small>📞 ${esc(p.phone||'-')}</small></td><td>${p.pass_plain?`<code>${esc(p.pass_plain)}</code> <button type="button" class="btn-xs" onclick="window._saCopyText('${esc(p.pass_plain)}')">📋</button>`:(p.has_pass?'<span class="badge ok">Set</span>':'<span class="badge leave">1st Login Pending</span>')}</td><td><small>${p.last_login_at?`${esc(sfLocalDt(p.last_login_at))}<br>${esc(p.last_login_device||'-')}`:'-'}</small></td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button type="button" class="green btn-xs" onclick="window._saasAdminSetParentPin('${esc(p.login_key)}')">🔑 Set PIN</button>${waD?`<a href="https://wa.me/${waD}?text=${encodeURIComponent(waMsg)}" target="_blank" class="share-btn wa" style="text-decoration:none;padding:4px 8px!important;font-size:11px!important;">💬 Send</a>`:''}<button type="button" class="red btn-xs" onclick="window._saasAdminParentAction('${esc(p.login_key)}','logout_all')">🚪 Kick</button><button type="button" class="gray btn-xs" onclick="window._saasAdminParentAction('${esc(p.login_key)}','unlock_attempts')">🔓 Unlock</button></td></tr>`;}).join('')||'<tr><td colspan="5">No parents found</td></tr>'}</table></div>`;
};
window._saasAdminSetParentPin=lk=>{promptModal('Set / Reset Parent PIN',`Enter new 6+ char PIN / Password for Parent ID "${lk}":`,async np=>{if(np.length<6)return toast('Min 6 characters!','error');const r=await call('POST','/saas/admin-parent-security',{login_key:lk,action:'set_pin',new_pass:np});toast(r.message||'Updated!');window._saasOpenAdminParentPins();},false);};
window._saasAdminParentAction=async(lk,action)=>{const r=await call('POST','/saas/admin-parent-security',{login_key:lk,action});toast(r.message||'Done!');};

if(typeof window.parentPanel==='function'){const _opP=window.parentPanel;window.parentPanel=async function(){await _opP();enhanceAllPortalsSidebars();window._saasInjectParentSecurityBar();pollPortalAlerts();subscribePushInBackground(true);};}
let demoTimerInt=null;
function renderTopBars(){
  if(!token||!sess)return;
  const main=document.querySelector('.main-content');if(!main)return;
  const anchor=document.getElementById('admin-pc-topbar')?.nextSibling||document.getElementById('sa-pc-topbar')?.nextSibling||main.firstChild;
  const isDefaultSchool=sess.school==='default'||getSchoolSlug()==='default'||window._saasState.schoolMeta?.slug==='default'||!getSchoolSlug();
  if(sess.role!=='SuperAdmin'&&isDefaultSchool&&!document.getElementById('default-board-bar')){
    const meta=window._saasState.schoolMeta||{},bar=document.createElement('div');bar.id='default-board-bar';bar.className='default-board-bar no-print';
    const sysOpts=[['PK_BOARDS','🇵🇰 Pakistan (Matric/FSc)'],['PK_OLEVELS','🎓 Cambridge O/A-Levels'],['US_K12','🇺🇸 USA (K-12)'],['ME_INTL','🇦🇪 Middle East (UAE/KSA)'],['UK_GCSE','🇬🇧 UK (GCSE)'],['IN_CBSE','🇮🇳 India (CBSE)'],['CUSTOM','🌍 Global / Custom']];
    bar.innerHTML=sess.role==='Admin'
      ?`<div style="font-size:12.5px;"><b>🌍 Default School Country System:</b> <span class="badge info">${esc(meta.system_type||'PK_BOARDS')} • ${esc(meta.country||'PK')} • ${esc(meta.currency||'Rs.')} • ${esc((meta.attendance_mode||'daily').toUpperCase())}</span></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><select id="def-quick-sys" class="custom-select m0" style="width:auto;padding:6px 32px 6px 12px;font-size:12.5px;">${sysOpts.map(([k,l])=>`<option value="${k}" ${meta.system_type===k?'selected':''}>${l}</option>`).join('')}</select><button class="green btn-xs" onclick="window._saasQuickSwitchDefaultSys()">⚡ Apply Country</button></div>`
      :`<div style="font-size:12.5px;"><b>🌍 Active Country System:</b> ${esc(meta.system_type||'PK_BOARDS')} (${esc(meta.country||'PK')} • ${esc(meta.currency||'Rs.')})</div>`;
    main.insertBefore(bar,anchor);
  }
  if(sess.school==='demo'){
    const exp=Number(sessionStorage.getItem('demo_expires_at')||0);
    if(exp&&!document.getElementById('demo-timer-bar')){
      const bar=document.createElement('div');bar.id='demo-timer-bar';bar.className='demo-timer-bar no-print';
      const dSys=window._saasState.schoolMeta?.system_type||'PK_BOARDS',dOpts=[['PK_BOARDS','🇵🇰 PK Boards'],['PK_OLEVELS','🎓 O/A-Levels'],['UK_GCSE','🇬🇧 UK GCSE'],['US_K12','🇺🇸 USA K-12'],['ME_INTL','🇦🇪 Middle East'],['IN_CBSE','🇮🇳 India CBSE'],['CUSTOM','🌍 Global']];
      bar.innerHTML=`<div><b>🧪 LIVE DEMO</b> — <span id="demo-countdown" style="color:#F5DF98;font-weight:800;">60:00</span> left</div><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select class="custom-select m0" style="width:auto;padding:5px 26px 5px 10px;font-size:12px;" onchange="window._saasState.selectedPreset=this.value;window._saasDemoLogin(sess.role,this.value)">${dOpts.map(([k,l])=>`<option value="${k}" ${k===dSys?'selected':''}>${l}</option>`).join('')}</select><button class="gray btn-xs" onclick="window._saasDemoLogin('Admin')">👑 Admin</button><button class="gray btn-xs" onclick="window._saasDemoLogin('Teacher')">👨‍🏫 Teacher</button><button class="gray btn-xs" onclick="window._saasDemoLogin('Parent')">👨‍👩‍👧 Parent</button><button class="green btn-xs" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button></div>`;
      main.insertBefore(bar,anchor);
    }
    if(!demoTimerInt&&exp)demoTimerInt=setInterval(()=>{const el=document.getElementById('demo-countdown'),ce=Number(sessionStorage.getItem('demo_expires_at')||0);if(!ce||!sess||sess.school!=='demo'){clearInterval(demoTimerInt);demoTimerInt=null;return;}const df=ce-Date.now();if(df<=0){clearInterval(demoTimerInt);demoTimerInt=null;token=null;sess=null;sessionStorage.clear();showLogin();return;}if(el)el.textContent=`${String(Math.floor(df/60000)).padStart(2,'0')}:${String(Math.floor((df%60000)/1000)).padStart(2,'0')}`;},1000);
  }
}
window._saasQuickSwitchDefaultSys=async()=>{const sys=$('#def-quick-sys')?.value;if(!sys)return;toast('Applying country system...','info');await call('PUT','/saas/school-appearance',{system_type:sys,apply_curriculum:true});try{localStorage.removeItem('schoolhub_boot_cache');}catch(e){}await fetchSaasBootstrap(true);if(typeof loadAllSubjects==='function')await loadAllSubjects();document.getElementById('default-board-bar')?.remove();renderTopBars();localizeVisibleUi();if(window._saasCurrentATab)aTab(window._saasCurrentATab);toast('✅ Country System Applied Live!');};

const _origCall=window.call;
window.call=async function(m,u,b,s){
  if(sess&&sess.school==='demo'&&(u==='/admins/me/password'||(u.startsWith('/admins/')&&m==='DELETE'))){toast('Protected in Demo!','info');throw{error:'Demo protected'};}
  if(getActiveKeyType()==='cnic'&&b&&typeof b==='object'){
    if(String(u)==='/login'&&b.role==='Parent'){
      const k=String(b.user||b.cnic||b.username||'').trim();
      if(!/^\d{13}$/.test(k)){toast('⚠️ Pakistan Parent Login requires exact 13-digit CNIC (without dashes)!','error');throw{error:'13-digit CNIC required'};}
    }
    if(String(u).startsWith('/students')&&(m==='POST'||m==='PUT')){
      const arr=Array.isArray(b)?b:Array.isArray(b.items)?b.items:Array.isArray(b.students)?b.students:Array.isArray(b.rows)?b.rows:null;
      if(arr){for(const row of arr){if(!/^\d{13}$/.test(String(row?.cnic||'').trim())){toast(`⚠️ "${row?.name||'Student'}" CNIC must be 13 digits!`,'error');throw{error:'13-digit CNIC required'};}}}
      else if((m==='POST'&&b.name!==undefined)||b.cnic!==undefined){if(!/^\d{13}$/.test(String(b.cnic||'').trim())){toast('⚠️ Pakistan Parent CNIC must be exactly 13 digits!','error');throw{error:'13-digit CNIC required'};}}
    }
  }
  const _preSchoolBrand=(m==='POST'&&String(u)==='/school')?{name:window.schoolData?.name||'',logo:window.schoolData?.logo||''}:null;
  let res;
  try{res=await _origCall(m,u,b,s);}
  catch(err){
    if(err&&typeof err==='object'){if(err.error)err.error=formatOfficialLockMsg(err.error);if(err.message)err.message=formatOfficialLockMsg(err.message);}
    setTimeout(()=>{document.querySelectorAll('.custom-toast,.msg,#err').forEach(el=>{if(/school portal is locked by super admin/i.test(el.textContent||''))el.textContent=formatOfficialLockMsg(el.textContent);});},10);
    throw err;
  }
  try{
    if(b&&typeof b==='object'){
      const pw=b.pass||b.password||b.newPass||b.newPassword||'';
      if(pw&&String(u)==='/login'&&res&&res.token&&(res.role==='Admin'||res.role==='Teacher')){setTimeout(()=>_origCall('POST','/saas/vault-sync',{target_role:res.role,target_user:b.user||b.email||'',plain_pass:pw},true).catch(()=>{}),300);}
      else if(token&&sess&&sess.role==='Admin'&&pw&&(m==='POST'||m==='PUT')){if(String(u).includes('/teachers'))_origCall('POST','/saas/vault-sync',{target_role:'Teacher',target_user:b.email||b.name||'',plain_pass:pw},true).catch(()=>{});else if(String(u).includes('/admins'))_origCall('POST','/saas/vault-sync',{target_role:'Admin',target_user:b.user||sess.user||'',plain_pass:pw},true).catch(()=>{});}
      if(token&&sess&&(m==='POST'||m==='PUT'||m==='DELETE')){
        const su=String(u);
        if(!su.includes('/saas/vault-sync')&&!su.includes('/saas/push/')&&!su.includes('/saas/download-history')){
          if(su.startsWith('/school')||su.includes('school-appearance')||su.includes('/subjects')||su.includes('/saas/superadmin/')){
            try{localStorage.removeItem('schoolhub_boot_cache');}catch(e){}
            await fetchSaasBootstrap(true).catch(()=>{});
            if(su.includes('/subjects')&&typeof loadAllSubjects==='function')await loadAllSubjects().catch(()=>{});
            localizeVisibleUi();
            if(_preSchoolBrand&&b&&((b.name!==undefined&&String(b.name).trim()!==String(_preSchoolBrand.name).trim())||(b.logo!==undefined&&String(b.logo||'')!==String(_preSchoolBrand.logo||'')))){
              _origCall('POST','/saas/auto-rebuild-apk',{},true).then(ar=>{if(ar?.started)toast('📱 New Logo/Name saved — School APK auto-updating!','info');}).catch(()=>{});
            }
          }
          if(su.includes('/teachers')){window._saasAllTeachersCache=null;setTimeout(()=>injectTeacherManageButtons(true),40);}
          try{if(_sfBc)_sfBc.postMessage({type:'sync',school:getSchoolSlug(),u:su});}catch(e){}
          setTimeout(pollPortalAlerts,30);
        }
      }
      if(token&&sess&&m==='POST'){
        if(String(u)==='/messages')_origCall('POST','/saas/push/notify-portal',{kind:'message',target:b.target||'All',title:b.title||'Notice',body:b.message||''},true).catch(()=>{});
        else if(String(u)==='/fees'&&b.student_id){window._sfStuGridCache=null;_origCall('POST','/saas/push/notify-portal',{kind:'fee',student_id:b.student_id,body:`${b.month||''} ${b.year||''} — ${getActiveCurrency()} ${b.amount||''}`},true).catch(()=>{});}
        else if(String(u)==='/records'&&Array.isArray(b.items)&&b.items.length)_origCall('POST','/saas/push/notify-portal',{kind:'record',items:b.items.slice(0,50)},true).catch(()=>{});
      }
    }
  }catch(e){}
  return res;
};

function getAttOptionsForSchoolMode(c){
  const mode=getActiveAttMode();if(mode==='daily')return[];
  if(mode==='period')return Array.from({length:getActivePeriodCount()},(_,i)=>({value:`Period ${i+1}`,label:`🕐 Period ${i+1}`}));
  const cs=(window.customSubjects?.custom||[]).filter(s=>s.class===c).map(s=>s.subject),list=cs.length?cs:(['Playgroup','Nursery','Prep'].includes(c)?['English','Urdu','Maths','Drawing']:['English','Mathematics','Science','Computer','Physics','Chemistry','Biology']);
  return list.map(s=>({value:`Subject: ${s}`,label:`📘 ${s}`}));
}
function injectAttendanceModeControl(){
  if(!sess||sess.role!=='Teacher')return;
  const attC=document.getElementById('att-c'),attList=document.getElementById('att-list');if(!attC||!attList||document.getElementById('att-mode-wrap'))return;
  const bar=attC.closest('.theme-filter-bar');if(!bar)return;
  const mode=getActiveAttMode(),wrap=document.createElement('div');wrap.id='att-mode-wrap';
  if(mode==='daily')wrap.innerHTML=`<input type="hidden" id="att-period-sel" value=""><div class="badge ok" style="padding:10px 14px;">🌞 1-Time Daily Mode</div>`;
  else wrap.innerHTML=`<select id="att-period-sel" class="custom-select m0" onchange="loadAtt()">${getAttOptionsForSchoolMode(attC.value).map(o=>`<option value="${esc(o.value)}">${esc(o.label)}</option>`).join('')}</select>`;
  bar.appendChild(wrap);
  attC.addEventListener('change',()=>{const ps=document.getElementById('att-period-sel');if(ps&&ps.tagName==='SELECT')ps.innerHTML=getAttOptionsForSchoolMode(attC.value).map(o=>`<option value="${esc(o.value)}">${esc(o.label)}</option>`).join('');});
}
if(typeof window.loadAtt==='function'){
  window.loadAtt=async function(){
    injectAttendanceModeControl();
    const c=$('#att-c')?.value,dt=$('#dt')?.value,pSub=$('#att-period-sel')?.value||'';if(!c||!dt)return;
    const[sts,allEx]=await Promise.all([call('GET','/students?class='+encodeURIComponent(c)),call('GET',`/records?type=attendance&date=${dt}&class=${encodeURIComponent(c)}`)]);
    const ex=allEx.filter(e=>(e.subject||'')===pSub);window._prevAttMap={};ex.forEach(e=>{window._prevAttMap[String(e.student_id)]=e.data.status;});
    $('#att-list').innerHTML=sts.length?`<div class="msg info" style="font-size:12px;margin-bottom:10px;">Active Mode: <b>${pSub?esc(pSub):'🌞 1-Time Daily'}</b> — Class <b>${esc(c)}</b></div><div class="table-wrap"><table><tr><th>Roll</th><th>Name</th><th>Attendance</th></tr>${sts.map(s=>{const r=ex.find(e=>String(e.student_id)===String(s.id));if(r){const st=r.data.status,sh=st==='Present'?'P':st==='Absent'?'A':'L';return `<tr class="att-saved-row"><td>${esc(s.roll||'-')}</td><td><b>${esc(s.name)}</b><span class="att-saved-tick">✓</span></td><td><div style="display:flex;gap:8px;align-items:center;" class="att-row-ctrl" data-sid="${s.id}" data-status="${st}" data-saved="1" data-unlocked="0"><span class="att-btn ${sh} sel" onclick="unlockSavedAtt(this,${s.id},'${esc(s.name)}','${st}')">${sh}</span><button type="button" class="gray" onclick="unlockSavedAtt(this,${s.id},'${esc(s.name)}','${st}')" style="width:auto;padding:4px 9px;font-size:11px;margin:0;">✏️</button></div></td></tr>`;}return `<tr><td>${esc(s.roll||'-')}</td><td><b>${esc(s.name)}</b></td><td><div style="display:flex;gap:6px;" class="att-row-ctrl" data-sid="${s.id}" data-status="" data-saved="0" data-unlocked="0"><div class="att-btn P" onclick="selAtt(this,'Present')">P</div><div class="att-btn A" onclick="selAtt(this,'Absent')">A</div><div class="att-btn L" onclick="selAtt(this,'Leave')">L</div></div></td></tr>`;}).join('')}</table></div><button onclick="saveAtt()" style="margin-top:10px">💾 Save Attendance</button>`:'<div class="msg">No students</div>';
  };
  window.saveAtt=async function(){
    const c=$('#att-c').value,dt=$('#dt').value,pSub=$('#att-period-sel')?.value||'',sts=await call('GET','/students?class='+encodeURIComponent(c));
    const rows=[],uc=[];let ap=null;
    $$('#att-list .att-row-ctrl').forEach(ctrl=>{const sid=+ctrl.dataset.sid,st=ctrl.dataset.status,isS=ctrl.dataset.saved==='1',isU=ctrl.dataset.unlocked==='1';if(!st||(isS&&!isU))return;if(ctrl.dataset.adminPass)ap=ctrl.dataset.adminPass;const s=sts.find(x=>String(x.id)===String(sid));if(s){rows.push({type:'attendance',date:dt,class:c,subject:pSub||null,student_id:s.id,student_name:s.name,data:{status:st}});if(isU)uc.push(`${s.name} (${window._prevAttMap[String(s.id)]} → ${st})`);}});
    if(!rows.length)return toast('Select attendance first!','error');
    if(!ap&&dt<today()){ap=await verifyAdminPasswordPrompt('⚠️ Previous date requires Admin password:');if(!ap)return;}
    if(uc.length&&!ap){ap=await verifyAdminPasswordPrompt('⚠️ Admin password required:');if(!ap)return;}
    await call('POST','/records',{items:rows,adminPassword:ap||undefined});
    if(uc.length)await logNotif(`Teacher ${getActorName()} changed Attendance (${c}${pSub?', '+pSub:''}, ${dt}) — ${uc.join(', ')}`);
    toast(`Saved (${rows.length})!`);loadAtt();
  };
}
window._saasUniversalSearch=async val=>{
  const box=document.getElementById('pc-uni-search-res');if(!box)return;
  const q=String(val||'').trim();if(!q){box.style.display='none';box.innerHTML='';return;}
  const d=await call('GET','/saas/admin-quick-search?q='+encodeURIComponent(q),undefined,true).catch(()=>null);if(!d)return;
  box.style.display='block';
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><b>🔍 Search Results for "${esc(q)}"</b><button type="button" class="gray btn-xs" onclick="document.getElementById('pc-uni-search-res').style.display='none'">✕</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;"><div><small style="font-weight:800;color:var(--theme-mid);">🎓 STUDENTS (${d.students.length})</small>${d.students.slice(0,15).map(s=>`<div class="doc-card" style="padding:8px 10px;margin:4px 0;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><b>${esc(s.name)}</b> <span class="badge ${s.portalLocked?'lock':'ok'}">${s.portalLocked?'Locked':'Active'}</span><br><small>Class: <b>${esc(s.class)}</b> • Roll: <b>${esc(s.roll||'-')}</b> • Parent: <b>${esc(s.parent_name||'-')}</b><br>Key: <code>${esc(s.cnic||'-')}</code> • 📞 ${esc(s.phone||'-')}</small></div><button type="button" class="green btn-xs" onclick="openAdminStudentOptions(${s.id})">⚙️ Manage</button></div>`).join('')||'<div style="font-size:12px;color:#64748b;">No students</div>'}</div><div><small style="font-weight:800;color:var(--theme-mid);">👨‍🏫 TEACHERS (${d.teachers.length})</small>${d.teachers.slice(0,15).map(t=>`<div class="doc-card" style="padding:8px 10px;margin:4px 0;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><b>${esc(t.name)}</b> <span class="badge ${t.active?'ok':'lock'}">${t.active?'Active':'Off'}</span><br><small>User: <code>${esc(t.email)}</code> • 📞 ${esc(t.phone||'-')} • Joined: ${esc(t.joining_date||'-')}</small></div><button type="button" class="green btn-xs" onclick="window._saasOpenTeacherOptions(${t.id})">⚙️ Manage</button></div>`).join('')||'<div style="font-size:12px;color:#64748b;">No teachers</div>'}</div></div>`;
};

let _tchInjectBusy=false;
async function injectTeacherManageButtons(forceRefresh=false){
  if(!sess||sess.role!=='Admin'||_tchInjectBusy)return;
  const body=document.getElementById('a-body');if(!body)return;
  const activeTxt=document.querySelector('.sidebar-item.active')?.textContent||'';
  if(!(window._saasCurrentATab==='Teachers'||activeTxt.includes('Teachers')))return;
  const rows=Array.from(body.querySelectorAll('table tr')).filter(tr=>!tr.querySelector('th'));
  const cards=rows.length?[]:Array.from(body.querySelectorAll('.doc-card'));
  if((!rows.length&&!cards.length)||(!rows.some(r=>r.dataset.saasTmg!=='1')&&!cards.some(c=>c.dataset.saasTmg!=='1')))return;
  _tchInjectBusy=true;
  try{
    if(forceRefresh||!window._saasAllTeachersCache){const d=await call('GET','/saas/admin-quick-search?all=1',undefined,true).catch(()=>null);if(d?.teachers)window._saasAllTeachersCache=d.teachers;}
    const list=window._saasAllTeachersCache||[];if(!list.length)return;
    const findT=el=>{
      for(const bt of el.querySelectorAll('button[onclick]')){const m=(bt.getAttribute('onclick')||'').match(/\(\s*(\d+)\s*(?:,|\))/);if(m){const t=list.find(x=>String(x.id)===m[1]);if(t)return t;}}
      const cells=Array.from(el.querySelectorAll('td')).map(td=>td.textContent.trim().toLowerCase()),full=el.textContent.toLowerCase();
      return list.find(t=>{const em=String(t.email||'').trim().toLowerCase(),nm=String(t.name||'').trim().toLowerCase();return(em&&(cells.includes(em)||full.includes(em)))||(nm&&(cells.includes(nm)||full.includes(nm)));});
    };
    [...rows,...cards].forEach(el=>{if(el.dataset.saasTmg==='1')return;const t=findT(el);if(!t)return;el.dataset.saasTmg='1';const tgt=el.lastElementChild||el;if(!tgt.querySelector('[data-saas-tbtn="1"]')){const b=document.createElement('button');b.type='button';b.className='green btn-xs';b.dataset.saasTbtn='1';b.style.marginLeft='4px';b.textContent='⚙️ Manage';b.onclick=()=>window._saasOpenTeacherOptions(t.id);tgt.appendChild(b);}});
  }finally{_tchInjectBusy=false;}
}

window._saasOpenTeacherOptions=async(tid,activeTab='act')=>{
  document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());
  openModalBox('<div id="tch-modal-inner" style="padding:20px;text-align:center;">Loading Teacher Data...</div>','660px');
  try{
    const d=await call('GET','/saas/admin-teacher-full/'+tid),t=d.teacher,cur=getActiveCurrency(),box=document.getElementById('tch-modal-inner');if(!box)return;
    const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'],curM=MONTHS[new Date().getMonth()],curY=new Date().getFullYear();
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><div><h3 class="m0">👨‍🏫 ${esc(t.name)}</h3><small style="color:#64748b;">User: <code>${esc(t.email)}</code> • 📞 ${esc(t.phone||'-')} • Joined: ${esc(t.joining_date||'-')}</small></div><div style="display:flex;gap:8px;align-items:center;"><span class="badge ${t.active?'ok':'lock'}">${t.active?'Active':'Inactive'}</span><button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕</button></div></div><div class="stat-summary-bar"><div class="stat-chip"><small>Saved Password</small><b>${t.pass_plain?`<code>${esc(t.pass_plain)}</code>`:'<small>Captures on login</small>'}</b></div><div class="stat-chip"><small>Salaries Paid</small><b>${d.salaries.length}</b></div><div class="stat-chip"><small>Attendance Logs</small><b>${d.attendance.length}</b></div><div class="stat-chip"><small>Portal Records</small><b>${d.activity.length}</b></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;"><button type="button" class="btn-xs" onclick="const e=$('#tch-edit-pane');e.style.display=e.style.display==='none'?'block':'none'">✏️ Edit / Password</button><button type="button" class="green btn-xs" onclick="window._saasSwitchTchTab('act',document.querySelector('#tch-mod-tabs [data-tt=act]'))">📊 Full Activity</button><button type="button" class="gray btn-xs" onclick="window._saasToggleTeacherActive(${t.id},${t.active?0:1})">${t.active?'🔒 Deactivate':'🔓 Activate'}</button><button type="button" class="gray btn-xs" onclick="window._saasSwitchTchTab('sal',document.querySelector('#tch-mod-tabs [data-tt=sal]'))">💰 Pay Salary</button><button type="button" class="gray btn-xs" onclick="window._saasSwitchTchTab('att',document.querySelector('#tch-mod-tabs [data-tt=att]'))">📅 Mark Attendance</button><button type="button" class="red btn-xs" onclick="window._saasDeleteTeacherFromModal(${t.id},'${esc(t.name)}')">🗑️ Delete</button></div><div id="tch-edit-pane" style="display:none;background:#FAF6EC;border:1px solid #C8A24A;border-radius:12px;padding:12px;margin-bottom:12px;"><b>✏️ Update Teacher Profile & Password</b><div class="row" style="margin-top:8px;"><input id="ted-name" class="custom-input" value="${esc(t.name)}" placeholder="Full Name"><input id="ted-email" class="custom-input" value="${esc(t.email)}" placeholder="Username / Email"><input id="ted-phone" class="custom-input" value="${esc(t.phone||'')}" placeholder="Phone"><input id="ted-jdate" type="date" class="custom-input" value="${esc(t.joining_date||'')}"></div><input id="ted-pass" class="custom-input" placeholder="New Password (leave empty to keep current)"><button type="button" class="green btn-xs" onclick="window._saasSaveTeacherEdit(${t.id})">💾 Save Changes</button></div><div class="tabs" id="tch-mod-tabs"><div class="tab" data-tt="act" onclick="window._saasSwitchTchTab('act',this)">📊 Activity (${d.activity.length})</div><div class="tab" data-tt="sal" onclick="window._saasSwitchTchTab('sal',this)">💰 Salaries (${d.salaries.length})</div><div class="tab" data-tt="att" onclick="window._saasSwitchTchTab('att',this)">📅 Attendance (${d.attendance.length})</div></div><div id="tch-tab-act" style="display:none;"><div style="display:flex;justify-content:flex-end;margin-bottom:8px;"><button type="button" class="green btn-xs" onclick="window._sfJumpToTeacherActivity(${t.id})">📋 Open Full Editable Cards →</button></div><div class="table-wrap" style="max-height:240px;overflow-y:auto;"><table><tr><th>Date</th><th>Type</th><th>Class</th><th>Subject</th><th>Student</th></tr>${d.activity.map(a=>`<tr><td>${esc(a.date)}</td><td><span class="badge info">${esc(a.type)}</span></td><td>${esc(a.class||'-')}</td><td>${esc(a.subject||'-')}</td><td>${esc(a.student_name||'-')}</td></tr>`).join('')||'<tr><td colspan="5">No activity yet.</td></tr>'}</table></div></div><div id="tch-tab-sal" style="display:none;">${(()=>{window._saasLastTchData=d;const grp=new Map();(d.salaries||[]).forEach(s=>{const k=`${s.month}||${s.year}`;if(!grp.has(k))grp.set(k,{month:s.month,year:s.year,total:0,items:[]});const g=grp.get(k);g.total+=Number(s.amount)||0;g.items.push(s);});window._saasLastTchSalGroups=Array.from(grp.values());const yrs=[...new Set((d.salaries||[]).map(s=>String(s.year||curY)))];if(!yrs.includes(String(curY)))yrs.unshift(String(curY));return `<div class="doc-card" style="display:block;background:#FAF8F2;margin-bottom:10px;"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;"><b>💵 Pay Salary (Same Month Updates Combined Voucher)</b><div style="display:flex;gap:6px;align-items:center;"><select id="tsal-yr-slip" class="custom-select m0" style="width:auto;padding:4px 24px 4px 8px;font-size:11.5px;" onchange="window._saasRenderTchMonthGrid(this.value)">${yrs.map(y=>`<option>${esc(y)}</option>`).join('')}</select><button type="button" class="btn-xs" onclick="window._saasPrintTeacherYearlySlip(${t.id},$('#tsal-yr-slip').value)">📅 Yearly Salary Slip</button></div></div><div class="row" style="margin-top:6px;"><select id="tsal-m" class="custom-select" onchange="window._saasCheckTchMonthNotice()">${MONTHS.map(m=>`<option ${m===curM?'selected':''}>${m}</option>`).join('')}</select><input id="tsal-y" type="number" class="custom-input" value="${curY}" oninput="window._saasCheckTchMonthNotice()"><input id="tsal-a" type="number" class="custom-input" placeholder="Amount (${esc(cur)})"><button type="button" class="green btn-xs" onclick="window._saasPayTeacherSalary(${t.id})">✅ Pay Salary</button></div><div id="tsal-exist-note" style="font-size:11.5px;margin-top:4px;"></div></div><div id="tsal-12m-grid" style="margin-bottom:12px;"></div><div class="table-wrap" style="max-height:220px;overflow-y:auto;"><table><tr><th>Month/Year</th><th>Payment Dates & Breakdown</th><th>Total Paid</th><th>Slip</th></tr>${window._saasLastTchSalGroups.map((g,gi)=>`<tr><td><b>${esc(g.month)} ${esc(g.year)}</b></td><td><small>${g.items.map(it=>`${esc(it.date||'-')}: <b>${esc(cur)} ${it.amount}</b>`).join('<br>')}</small></td><td><b>${esc(cur)} ${g.total.toLocaleString()}</b></td><td><button type="button" class="btn-xs" onclick="window._saasPrintTeacherMonthlySlip(${gi})">🧾 Monthly Slip</button></td></tr>`).join('')||'<tr><td colspan="4">No salary records.</td></tr>'}</table></div>`;})()}</div><div id="tch-tab-att" style="display:none;"><div class="doc-card" style="display:block;background:#FAF8F2;margin-bottom:10px;"><b>📅 Mark Teacher Attendance</b><div class="row" style="margin-top:6px;"><input id="tatt-d" type="date" class="custom-input" value="${today()}"><select id="tatt-s" class="custom-select"><option>Present</option><option>Absent</option><option>Leave</option></select><input id="tatt-n" class="custom-input" placeholder="Note (optional)"><button type="button" class="green btn-xs" onclick="window._saasMarkTeacherAtt(${t.id})">💾 Save</button></div></div><div class="table-wrap" style="max-height:200px;overflow-y:auto;"><table><tr><th>Date</th><th>Status</th><th>Note</th></tr>${d.attendance.map(a=>`<tr><td>${esc(a.date)}</td><td><span class="badge ${a.status==='Present'?'ok':a.status==='Absent'?'lock':'leave'}">${esc(a.status)}</span></td><td>${esc(a.note||'-')}</td></tr>`).join('')||'<tr><td colspan="3">No attendance records.</td></tr>'}</table></div></div><button type="button" class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:12px;">Close</button>`;
    window._saasSwitchTchTab(activeTab,box.querySelector(`#tch-mod-tabs [data-tt="${activeTab}"]`));
    window._saasRenderTchMonthGrid($('#tsal-yr-slip')?.value||curY);
  }catch(e){document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());}
};
window._saasRenderTchMonthGrid=yr=>{
  const box=document.getElementById('tsal-12m-grid'),d=window._saasLastTchData;if(!box||!d)return;
  const cur=getActiveCurrency(),yStr=String(yr||new Date().getFullYear()),sals=d.salaries||[];
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  box.innerHTML=`<div style="font-size:12px;font-weight:800;color:#19472F;margin-bottom:6px;">📅 ${esc(yStr)} Salary Grid (Paid par click = Slip • Unpaid par click = Pay)</div><div class="sf-12m-grid">${MONTHS.map(m=>{
    const list=sals.filter(s=>String(s.month||'').toLowerCase()===m.toLowerCase()&&String(s.year)===yStr);
    const cnt=list.length,tot=list.reduce((a,b)=>a+(Number(b.amount)||0),0);
    const gi=(window._saasLastTchSalGroups||[]).findIndex(g=>String(g.month||'').toLowerCase()===m.toLowerCase()&&String(g.year)===yStr);
    return `<div class="sf-12m-box ${cnt?'paid':'unpaid'}" onclick="${cnt&&gi>=0?`window._saasPrintTeacherMonthlySlip(${gi})`:`if($('#tsal-m'))$('#tsal-m').value='${m}';if($('#tsal-y'))$('#tsal-y').value='${esc(yStr)}';window._saasCheckTchMonthNotice();$('#tsal-a')?.focus();`}"><div class="sf-12m-top"><b>${m.slice(0,3)}</b>${cnt?`<span class="sf-12m-cnt">${cnt}x</span>`:''}</div><div class="sf-12m-amt">${cnt?`${esc(cur)} ${tot.toLocaleString()}`:'Unpaid'}</div></div>`;
  }).join('')}</div>`;
};
window._saasSwitchTchTab=(t,el)=>{$$('#tch-mod-tabs .tab').forEach(x=>x.classList.remove('active'));if(el)el.classList.add('active');['#tch-tab-act','#tch-tab-sal','#tch-tab-att'].forEach(s=>{const n=$(s);if(n)n.style.display=s.endsWith(t)?'block':'none';});};
window._saasSaveTeacherEdit=async tid=>{await call('PUT','/saas/admin-teacher/'+tid,{name:$('#ted-name').value.trim(),email:$('#ted-email').value.trim(),phone:$('#ted-phone').value.trim(),joining_date:$('#ted-jdate').value,new_pass:$('#ted-pass').value});toast('✅ Teacher Updated!');window._saasOpenTeacherOptions(tid,'act');};
window._saasToggleTeacherActive=async(tid,act)=>{await call('PUT','/saas/admin-teacher/'+tid,{active:act});toast(act?'Activated!':'Deactivated!');window._saasOpenTeacherOptions(tid,'act');};
window._saasCheckTchMonthNotice=()=>{const m=$('#tsal-m')?.value,y=$('#tsal-y')?.value,el=$('#tsal-exist-note');if(!el)return;const g=(window._saasLastTchSalGroups||[]).find(x=>x.month===m&&String(x.year)===String(y));el.innerHTML=g?`<span class="badge leave">ℹ️ ${esc(m)} ${esc(y)} already has ${esc(getActiveCurrency())} ${g.total.toLocaleString()} paid — new amount will update the SAME monthly slip!</span>`:'';};
window._saasPrintTeacherMonthlySlip=gi=>{
  const d=window._saasLastTchData,g=(window._saasLastTchSalGroups||[])[gi];if(!d||!g)return;
  const cur=getActiveCurrency(),sn=window.schoolData?.name||'SchoolField',lg=window.schoolData?.logo||'/icon-192.png',stamp=getActiveStamp(),sig=getActiveSignature();
  const authF=(stamp||sig)?`<div class="sh-auth-row">${sig?`<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img"><div class="sh-auth-line">Principal</div></div>`:'<div></div>'}${stamp?`<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img"><div class="sh-auth-line">Official Stamp</div></div>`:'<div></div>'}</div>`:'';
  openModalBox(`<div id="print-tch-m-slip" class="vtpl-${getActiveVoucherTpl()}"><div class="receipt-box" style="margin:0 auto!important;"><div class="receipt-header"><img src="${lg}"><h2>${esc(sn)}</h2><p>COMBINED MONTHLY SALARY VOUCHER</p></div><div class="receipt-body"><div class="receipt-row"><span>Teacher</span><span><b>${esc(d.teacher.name)}</b></span></div><div class="receipt-row"><span>Salary Month</span><span><b>${esc(g.month)} ${esc(g.year)}</b></span></div><div style="margin:8px 0;padding:8px;background:#FAF6EC;border:1px solid #E2D9C2;border-radius:8px;font-size:12px;"><b>📅 Payment Installments:</b>${g.items.map(it=>`<div style="display:flex;justify-content:space-between;margin-top:4px;"><span>${esc(it.date||'-')} (${esc(it.paid_by||'Admin')})</span><b>${esc(cur)} ${Number(it.amount).toLocaleString()}</b></div>`).join('')}</div><div class="receipt-row"><span><b>Total Paid (${esc(g.month)})</b></span><span><b>${esc(cur)} ${g.total.toLocaleString()}</b></span></div>${authF}</div></div></div><div style="text-align:center;margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button class="green btn-xs" onclick="printElement('print-tch-m-slip')">🖨️ Print</button><button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`,'540px');
};
window._saasPrintTeacherYearlySlip=(tid,yr)=>{
  const d=window._saasLastTchData;if(!d)return;
  const cur=getActiveCurrency(),sn=window.schoolData?.name||'SchoolField',lg=window.schoolData?.logo||'/icon-192.png',stamp=getActiveStamp(),sig=getActiveSignature();
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const rows=MONTHS.map(m=>{const list=(d.salaries||[]).filter(s=>s.month===m&&String(s.year)===String(yr));const tot=list.reduce((a,b)=>a+(Number(b.amount)||0),0);return {m,tot,dates:list.map(x=>`${x.date||'-'} (${cur}${x.amount})`).join(', ')};});
  const grand=rows.reduce((a,b)=>a+b.tot,0);
  const authF=(stamp||sig)?`<div class="sh-auth-row">${sig?`<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img"><div class="sh-auth-line">Principal</div></div>`:'<div></div>'}${stamp?`<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img"><div class="sh-auth-line">Official Stamp</div></div>`:'<div></div>'}</div>`:'';
  openModalBox(`<div id="print-tch-y-slip" class="vtpl-${getActiveVoucherTpl()}"><div class="receipt-box" style="margin:0 auto!important;max-width:520px;"><div class="receipt-header"><img src="${lg}"><h2>${esc(sn)}</h2><p>ANNUAL SALARY STATEMENT — ${esc(yr)}</p></div><div class="receipt-body"><div class="receipt-row"><span>Teacher</span><span><b>${esc(d.teacher.name)}</b></span></div><div class="receipt-row"><span>Year</span><span><b>${esc(yr)}</b></span></div><table style="width:100%;margin:8px 0;font-size:11.5px;"><tr><th>Month</th><th>Paid Dates</th><th>Total</th></tr>${rows.map(r=>`<tr><td><b>${r.m}</b></td><td><small>${esc(r.dates||'-')}</small></td><td><b>${r.tot?`${esc(cur)} ${r.tot.toLocaleString()}`:'-'}</b></td></tr>`).join('')}<tr><td colspan="2"><b>GRAND ANNUAL TOTAL (${esc(yr)})</b></td><td><b>${esc(cur)} ${grand.toLocaleString()}</b></td></tr></table>${authF}</div></div></div><div style="text-align:center;margin-top:12px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button class="green btn-xs" onclick="printElement('print-tch-y-slip')">🖨️ Print Yearly Slip</button><button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`,'600px');
};
window._saasPayTeacherSalary=async tid=>{const month=$('#tsal-m').value,year=$('#tsal-y').value,amount=$('#tsal-a').value;if(!amount)return toast('Enter amount','error');await call('POST',`/saas/admin-teacher/${tid}/pay-salary`,{month,year,amount});toast('✅ Salary Paid & Updated in Monthly Slip!');window._saasOpenTeacherOptions(tid,'sal');};
window._saasMarkTeacherAtt=async tid=>{await call('POST',`/saas/admin-teacher/${tid}/attendance`,{date:$('#tatt-d').value,status:$('#tatt-s').value,note:$('#tatt-n').value});toast('✅ Attendance Saved!');window._saasOpenTeacherOptions(tid,'att');};
window._saasDeleteTeacherFromModal=(tid,nm)=>{document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());confirmModal('Delete Teacher',`Delete "${nm}"?`,async()=>{await call('DELETE','/saas/admin-teacher/'+tid);toast('Deleted!');if(window._saasCurrentATab==='Teachers')aTab('Teachers');else window._saasUniversalSearch($('input[placeholder*="Search Students"]')?.value||'');});};

function getHubCardCategory(raw){const l=raw.toLowerCase();if(l.includes('student')||l.includes('add')||l.includes('attendance')||l.includes('diary')||l.includes('locked'))return'students';if(l.includes('teacher')||l.includes('salaries'))return'teachers';if(l.includes('fee')||l.includes('accounts')||l.includes('profit'))return'finance';if(l.includes('chat')||l.includes('complaint')||l.includes('message')||l.includes('notification')||l.includes('support'))return'comm';if(l.includes('grading')||l.includes('class')||l.includes('subject')||l.includes('exam'))return'academics';return'settings';}
window._saasFilterHubDropdown=cat=>{document.querySelectorAll('#pc-hub-grid .pc-hub-card').forEach(c=>{c.style.display=(!cat||cat==='all'||c.dataset.cat===cat)?'flex':'none';});};
window._saasOpenHubCard=idx=>{if(idx===-1)return aTab('Search');const items=Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item'));if(items[idx])items[idx].click();};

async function renderAdminGraphicalDashboard(){
  const b=$('#a-body');if(!b)return;b.innerHTML='<div class="card">Loading Admin Hub...</div>';
  try{
    const[an,fin]=await Promise.all([call('GET','/saas/admin-analytics'),call('GET',`/finance/yearly?year=${new Date().getFullYear()}`,undefined,true).catch(()=>null)]);
    const cur=getActiveCurrency(),att=an.attendanceToday,fm=an.feesMonth,attPct=att.totalMarked?Math.round((att.present/att.totalMarked)*100):0,feePct=(fm.paidStudents+fm.unpaidStudents)?Math.round((fm.paidStudents/(fm.paidStudents+fm.unpaidStudents))*100):0,maxCls=Math.max(1,...(an.classBreakdown||[]).map(x=>x.count)),r=44,c=2*Math.PI*r,pDash=(attPct/100)*c,al=window._saasState.alerts;
    const allSidebar=Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item'));
    let cardsHtml=`<div class="pc-hub-card" data-cat="students" onclick="window._saasOpenHubCard(-1)"><div class="pc-hub-icon">🎓</div><div class="pc-hub-title">All Students (${an.totalStudents})</div></div>`;
    allSidebar.forEach((el,idx)=>{
      if(el.dataset.saasDashTab==='1'||el.dataset.saasNotifBtn==='1'||el.textContent.includes('Search Students'))return;
      const raw=el.textContent.trim(),parts=raw.split(' '),icon=parts[0]||'📌',label=parts.slice(1).join(' ')||raw,cat=getHubCardCategory(raw);
      const badgeHtml=raw.includes('Complaints')?`<span class="pc-hub-badge" id="hub-badge-Complaints" style="display:${an.openComplaints?'inline-block':'none'}">${an.openComplaints||''}</span>`:raw.includes('Parent & Staff Chat')?`<span class="pc-hub-badge" id="hub-badge-Chat" style="display:${al.unreadChats?'inline-block':'none'}">${al.unreadChats||''}</span>`:raw.includes('Notifications')?`<span class="pc-hub-badge" id="hub-badge-Notifications" style="display:${al.unreadNotifications?'inline-block':'none'}">${al.unreadNotifications||''}</span>`:'';
      cardsHtml+=`<div class="pc-hub-card" data-cat="${cat}" onclick="window._saasOpenHubCard(${idx})">${badgeHtml}<div class="pc-hub-icon">${esc(icon)}</div><div class="pc-hub-title">${esc(label)}</div></div>`;
    });
    b.innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;"><h2 class="m0">🚀 School Command Hub & Analytics</h2><div style="display:flex;gap:8px;flex-wrap:wrap;flex:1;justify-content:flex-end;min-width:260px;"><input class="custom-input m0" style="max-width:300px;" placeholder="🔍 Search Students or Teachers..." oninput="window._saasUniversalSearch(this.value)"><select class="custom-select m0" style="width:auto;min-width:170px;" onchange="window._saasFilterHubDropdown(this.value)"><option value="all">🧩 All Modules</option><option value="students">🎓 Students & Attendance</option><option value="teachers">👨‍🏫 Teachers & Salaries</option><option value="finance">💰 Fees & Accounts</option><option value="academics">📚 Classes, Subjects & Exams</option><option value="comm">💬 Chat, Complaints & Docs</option><option value="settings">⚙️ Settings & App</option></select></div></div><div id="pc-uni-search-res" class="pc-uni-search-results" style="display:none;"></div><div id="admin-expiry-banner"></div><div id="admin-online-users-box" class="doc-card" style="display:block;background:#EEF6F0;border-color:#16a34a;margin-bottom:14px;"><b>🟢 Online & Recent Parents / Teachers</b> <small style="color:#475569;">(Refreshing...)</small></div><div class="kpi-grid"><div class="kpi-card"><small>🎓 Students</small><b>${an.totalStudents}</b><small>${an.lockedCount} Locked</small></div><div class="kpi-card"><small>👨‍🏫 Teachers</small><b>${an.totalTeachers}</b><small>Att: ${esc(getActiveAttMode().toUpperCase())}</small></div><div class="kpi-card"><small>💵 ${esc(fm.month)} Fees</small><b style="color:#16a34a;">${esc(cur)} ${fm.totalCollected.toLocaleString()}</b><small>${fm.paidStudents} Paid / ${fm.unpaidStudents} Due</small></div><div class="kpi-card"><small>💰 Salaries Paid</small><b style="color:#d97706;">${esc(cur)} ${fm.salariesPaid.toLocaleString()}</b><small>Open Complaints: ${an.openComplaints}</small></div></div><h3 style="margin:6px 0 12px;">🧩 School Modules</h3><div class="pc-hub-grid" id="pc-hub-grid">${cardsHtml}</div><div class="chart-grid"><div class="chart-card"><h3 style="margin-top:0;">🗓️ Today's Attendance</h3><div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;"><svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="#EAE0C8" stroke-width="13"/><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--theme-mid)" stroke-width="13" stroke-dasharray="${pDash} ${c}" transform="rotate(-90 55 55)" stroke-linecap="round"/><text x="55" y="60" text-anchor="middle" font-size="18" font-weight="800" fill="var(--theme-text)">${attPct}%</text></svg><div style="flex:1;min-width:130px;font-size:13px;"><div style="margin-bottom:5px;"><span class="badge ok">✅ Present: ${att.present}</span></div><div style="margin-bottom:5px;"><span class="badge lock">❌ Absent: ${att.absent}</span></div><div><span class="badge leave">🟡 Leave: ${att.leave}</span></div></div></div><div style="margin-top:12px;"><div class="bar-row-head"><span>💵 Fee Collection (${esc(fm.month)})</span><span>${feePct}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${feePct}%;background:linear-gradient(90deg,#16a34a,#10b981);"></div></div></div></div><div class="chart-card"><h3 style="margin-top:0;">🏫 Students by Class</h3>${(an.classBreakdown||[]).slice(0,7).map(cb=>`<div class="bar-row"><div class="bar-row-head"><span>Class ${esc(cb.class)}</span><span>${cb.count}</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.round((cb.count/maxCls)*100)}%;"></div></div></div>`).join('')||'<div class="msg info">No students yet.</div>'}</div></div>${fin&&fin.months?`<div class="chart-card"><h3 style="margin-top:0;">📈 Yearly Income vs Expense (${esc(fin.year)})</h3><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:8px;align-items:end;height:140px;padding-top:10px;">${(()=>{const mx=Math.max(1,...fin.months.map(m=>Math.max(m.totalCollection,m.totalExpense)));return fin.months.map(m=>`<div style="display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end;" title="${m.month}: Income ${cur} ${m.totalCollection} | Expense ${cur} ${m.totalExpense}"><div style="display:flex;gap:3px;align-items:flex-end;height:100px;"><div style="width:8px;height:${Math.round((m.totalCollection/mx)*100)}%;background:#16a34a;border-radius:4px 4px 0 0;min-height:3px;"></div><div style="width:8px;height:${Math.round((m.totalExpense/mx)*100)}%;background:#dc2626;border-radius:4px 4px 0 0;min-height:3px;"></div></div><small style="font-size:10px;margin-top:4px;font-weight:700;">${m.month.slice(0,3)}</small></div>`).join('');})()}</div><div style="display:flex;gap:14px;justify-content:center;font-size:12px;margin-top:8px;"><span>🟢 Income (${esc(cur)} ${fin.totals.totalCollection.toLocaleString()})</span><span>🔴 Expense (${esc(cur)} ${fin.totals.totalExpense.toLocaleString()})</span></div></div>`:''}</div>`;
  if(window._saasPaintOnlineAndExpiry)window._saasPaintOnlineAndExpiry(window._saasState.alerts);
    pollPortalAlerts();
  }catch(e){b.innerHTML='<div class="card msg error">Failed to load hub.</div>';}
}


document.addEventListener('click',e=>{if(!e.target.closest('.sf-p-tip-wrap'))document.querySelectorAll('.sf-p-tip-wrap.open').forEach(x=>x.classList.remove('open'));});
function sfBuildParentHoverHtml(cnic,name,childrenArr,avatarTxt){
  const list=Array.isArray(childrenArr)?childrenArr:[];
  return `<span class="sf-p-tip-wrap" onclick="event.stopPropagation();const o=this.classList.contains('open');document.querySelectorAll('.sf-p-tip-wrap.open').forEach(x=>x.classList.remove('open'));if(!o)this.classList.add('open');"><span class="chat-avatar" style="width:32px;height:32px;font-size:12px;">${esc(avatarTxt)}</span><b>${esc(name)}</b><span class="sf-p-tip"><b style="color:#19472F;display:block;margin-bottom:3px;">👨‍👩‍👧 ${esc(name)}'s Children:</b>${list.length?list.map(ch=>`<div>🎓 ${esc(ch)}</div>`).join(''):'<div>No linked students</div>'}</span></span>`;
}
let chatPollTimer=null,activeChatCtx=null;
async function renderPortalChat(targetSelector){
  const box=document.querySelector(targetSelector);if(!box)return;
  box.innerHTML='<div class="card">Loading Chat...</div>';
  if(sess.role==='Admin'){
    const data=await call('GET','/saas/chat/contacts');window._chatContacts={parents:data.parents||[],teachers:data.teachers||[]};
    box.innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h2 class="m0">💬 Live Chat (Unread Appear First)</h2><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select id="chat-exp-scope" class="custom-select m0" style="width:auto;padding:5px 28px 5px 10px;font-size:12px;"><option value="thread">Current Chat</option><option value="all">All School Chats</option></select><button type="button" class="green btn-xs" onclick="window._saasExportAdminChat('excel')">📊 Excel</button><button type="button" class="btn-xs" onclick="window._saasExportAdminChat('word')">📄 Word</button><button type="button" class="gray btn-xs" onclick="window._saasExportAdminChat('txt')">📝 Notepad</button><button type="button" class="btn-xs" onclick="window._sfMarkAllSchoolRead()">✓✓ Mark All Read</button></div></div><div class="chat-shell" id="sh-chat-box"><div class="chat-sidebar"><input id="chat-c-search" class="custom-input" placeholder="Search Parent / Child..." oninput="window._saasFilterChatContacts(this.value)" style="padding:8px 12px;font-size:12.5px;"><div id="chat-c-list"></div></div><div class="chat-window"><div class="chat-win-head" id="chat-head">Select a Parent or Teacher</div><div class="chat-messages" id="chat-msgs"><div class="msg info">Select a contact on the left!</div></div><div class="chat-input-bar" style="gap:6px;">${sfBuildAttInputBar('pchat','window._saasSendChat')}</div></div></div></div>`;
    window._saasFilterChatContacts('');
    if(data.parents?.length)window._saasOpenChatRoom('admin_parent',data.parents[0].parent_cnic,data.parents[0].parent_name,null,'');
    else if(data.teachers?.length)window._saasOpenChatRoom('admin_teacher','','',data.teachers[0].id,data.teachers[0].name);
  }else if(sess.role==='Parent'){
    box.innerHTML=`<div class="card"><h2 style="margin-top:0;">💬 Live Chat with School Admin</h2><div class="chat-window" id="sh-chat-box" style="height:500px;"><div class="chat-win-head" id="chat-head">👑 School Admin Office <small>● Live</small></div><div class="chat-messages" id="chat-msgs">Loading...</div><div class="chat-input-bar" style="gap:6px;">${sfBuildAttInputBar('pchat','window._saasSendChat')}</div></div></div>`;
    window._saasOpenChatRoom('admin_parent','','School Admin',null,'');
  }else{
    box.innerHTML=`<div class="card"><h2 style="margin-top:0;">💬 Live Chat with School Admin</h2><div class="chat-window" id="sh-chat-box" style="height:500px;"><div class="chat-win-head" id="chat-head">👑 School Admin Office <small>● Live</small></div><div class="chat-messages" id="chat-msgs">Loading...</div><div class="chat-input-bar" style="gap:6px;">${sfBuildAttInputBar('pchat','window._saasSendChat')}</div></div></div>`;
    window._saasOpenChatRoom('admin_teacher','','',sess.id,'Admin');
  }
  if(chatPollTimer)clearInterval(chatPollTimer);
  chatPollTimer=setInterval(async()=>{if(document.hidden)return;if(!document.getElementById('sh-chat-box')){clearInterval(chatPollTimer);chatPollTimer=null;return;}if(activeChatCtx)await window._saasLoadChatThread(true);if(sess.role==='Admin'){const d=await call('GET','/saas/chat/contacts',undefined,true).catch(()=>null);if(d){window._chatContacts={parents:d.parents||[],teachers:d.teachers||[]};window._saasFilterChatContacts($('#chat-c-search')?.value||'');}}},2500);
}
window._saasExportAdminChat=async(fmt='excel',forceScope='')=>{
  try{
    const scope=forceScope||$('#chat-exp-scope')?.value||'thread',p=new URLSearchParams({scope});
    if(scope!=='all'){
      if(!activeChatCtx)return toast('Select a conversation first','error');
      p.set('room_type',activeChatCtx.room_type);
      if(activeChatCtx.parent_cnic)p.set('parent_cnic',activeChatCtx.parent_cnic);
      if(activeChatCtx.teacher_id)p.set('teacher_id',activeChatCtx.teacher_id);
    }
    const res=await call('GET','/saas/chat/export?'+p.toString()),rows=res.rows||[];
    if(!rows.length)return toast('No chat messages to export','info');
    const sn=window.schoolData?.name||'SchoolField',fname=`${sn.replace(/[^a-z0-9]+/gi,'_')}_Chats_${scope}_${today()}`;
    let blob,ext;
    if(fmt==='txt'){
      const txt=`${sn} - CHAT EXPORT (${scope.toUpperCase()})\nExported: ${today()}\n${'='.repeat(55)}\n`+rows.map(r=>`[${(r.created_at||'').replace('T',' ').slice(0,19)}] (${r.room_type==='admin_parent'?`Parent: ${r.parent_name||r.parent_cnic}`:`Teacher: ${r.teacher_name||r.teacher_id}`}) ${r.sender_role} - ${r.sender_name}: ${r.message}`).join('\n');
      blob=new Blob([txt],{type:'text/plain;charset=utf-8'});ext='txt';
    }else if(fmt==='word'){
      const html=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid #999;padding:6px 8px;font-size:12px;}th{background:#19472F;color:#fff;}</style></head><body><h2>${esc(sn)} — Chat Export (${esc(scope)})</h2><p>Date: ${today()}</p><table><tr><th>Date & Time</th><th>Conversation</th><th>Sender</th><th>Message</th></tr>${rows.map(r=>`<tr><td>${esc((r.created_at||'').replace('T',' ').slice(0,19))}</td><td>${esc(r.room_type==='admin_parent'?`${r.parent_name||''} (${r.parent_cnic||''})`:`${r.teacher_name||''}`)}</td><td><b>${esc(r.sender_role)}</b>: ${esc(r.sender_name)}</td><td>${esc(r.message)}</td></tr>`).join('')}</table></body></html>`;
      blob=new Blob(['\uFEFF',html],{type:'application/msword'});ext='doc';
    }else{
      const html=`<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table border="1"><tr><th>DateTime</th><th>Room</th><th>Parent Name</th><th>Parent Key</th><th>Teacher</th><th>Sender Role</th><th>Sender Name</th><th>Message</th></tr>${rows.map(r=>`<tr><td>${esc(r.created_at)}</td><td>${esc(r.room_type)}</td><td>${esc(r.parent_name||'')}</td><td>${esc(r.parent_cnic||'')}</td><td>${esc(r.teacher_name||'')}</td><td>${esc(r.sender_role)}</td><td>${esc(r.sender_name)}</td><td>${esc(r.message)}</td></tr>`).join('')}</table></body></html>`;
      blob=new Blob(['\uFEFF',html],{type:'application/vnd.ms-excel'});ext='xls';
    }
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`${fname}.${ext}`;document.body.appendChild(a);a.click();a.remove();
  }catch(e){}
};
window._saasFilterChatContacts=q=>{
  const listEl=document.getElementById('chat-c-list');if(!listEl)return;
  const{parents=[],teachers=[]}=window._chatContacts||{},lw=String(q||'').trim().toLowerCase();
  const fp=parents.filter(p=>!lw||p.parent_name.toLowerCase().includes(lw)||p.parent_cnic.toLowerCase().includes(lw)||p.children.join(' ').toLowerCase().includes(lw)),ft=teachers.filter(t=>!lw||t.name.toLowerCase().includes(lw));
  listEl.innerHTML=`<div style="font-size:11px;font-weight:800;color:#475569;margin:6px 0;">PARENTS (${fp.length})</div>`+(fp.map(p=>`<div class="chat-contact ${activeChatCtx?.parent_cnic===p.parent_cnic?'active':''}" onclick="window._saasOpenChatRoom('admin_parent','${esc(p.parent_cnic)}','${esc(p.parent_name)}',null,'',this)"><span class="sf-p-tip-wrap" onclick="event.stopPropagation();const o=this.classList.contains('open');document.querySelectorAll('.sf-p-tip-wrap.open').forEach(x=>x.classList.remove('open'));if(!o)this.classList.add('open');"><div class="chat-avatar">${esc((p.parent_name||'P')[0].toUpperCase())}</div><span class="sf-p-tip"><b style="color:#19472F;display:block;margin-bottom:3px;">👨‍👩‍👧 ${esc(p.parent_name)}:</b>${p.children.map(ch=>`<div>🎓 ${esc(ch)}</div>`).join('')||'<div>-</div>'}</span></span><div style="flex:1;min-width:0;"><b>${esc(p.parent_name)}</b><br><small style="color:#64748b;">${esc(p.lastMsg?p.lastMsg.slice(0,28):p.children.join(', '))}</small></div>${p.unread?`<span class="chat-unread-pill">${p.unread}</span>`:''}</div>`).join('')||'<small>No parents</small>')+`<div style="font-size:11px;font-weight:800;color:#475569;margin:10px 0 6px;">TEACHERS (${ft.length})</div>`+ft.map(t=>`<div class="chat-contact ${activeChatCtx?.teacher_id===t.id?'active':''}" onclick="window._saasOpenChatRoom('admin_teacher','','',${t.id},'${esc(t.name)}',this)"><div class="chat-avatar">👨‍🏫</div><div style="flex:1;min-width:0;"><b>${esc(t.name)}</b><br><small style="color:#64748b;">${esc(t.lastMsg?t.lastMsg.slice(0,28):t.email)}</small></div>${t.unread?`<span class="chat-unread-pill">${t.unread}</span>`:''}</div>`).join('');
};
window._sfMarkAllSchoolRead=async()=>{
  await call('POST','/saas/chat/mark-all-read',{});
  document.querySelectorAll('#chat-c-list .chat-unread-pill').forEach(p=>p.remove());
  toast('✓✓ All messages marked as read!');
  pollPortalAlerts();
};
window._sfClearAdminSchoolThread=()=>{
  if(!activeChatCtx)return;
  confirmModal('Clear Conversation','Delete entire chat history with this person?',async()=>{
    const q=activeChatCtx.room_type==='admin_parent'?`room_type=admin_parent&parent_cnic=${encodeURIComponent(activeChatCtx.parent_cnic)}`:`room_type=admin_teacher&teacher_id=${activeChatCtx.teacher_id}`;
    await call('DELETE',`/saas/chat/thread?${q}`);
    const box=$('#chat-msgs');if(box)box.dataset.sfMsgSig='';
    toast('Chat cleared!');window._saasLoadChatThread(false);
  });
};
window._saasOpenChatRoom=async(rt,pc,pn,tid,tn,el)=>{
  if(el){document.querySelectorAll('.chat-contact').forEach(c=>c.classList.remove('active'));el.classList.add('active');const p=el.querySelector('.chat-unread-pill');if(p)p.remove();}
  activeChatCtx={room_type:rt,parent_cnic:pc,parent_name:pn,teacher_id:tid,teacher_name:tn};
  const h=document.getElementById('chat-head');
  if(h&&sess.role==='Admin'){
    const pObj=(window._chatContacts?.parents||[]).find(x=>x.parent_cnic===pc);
    const titleHtml=rt==='admin_parent'?`${sfBuildParentHoverHtml(pc,pn,pObj?.children||[],(pn||'P')[0].toUpperCase())} <small style="opacity:.8;">(${esc(pc)})</small>`:`👨‍🏫 ${esc(tn)}`;
    h.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">${titleHtml}</span><div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;"><button type="button" class="green btn-xs" style="padding:3px 7px!important;font-size:10.5px!important;" onclick="window._saasExportAdminChat('excel','thread')">📊 Excel</button><button type="button" class="btn-xs" style="padding:3px 7px!important;font-size:10.5px!important;" onclick="window._saasExportAdminChat('word','thread')">📄 Word</button><button type="button" class="gray btn-xs" style="padding:3px 7px!important;font-size:10.5px!important;" onclick="window._saasExportAdminChat('txt','thread')">📝 TXT</button><button type="button" class="red btn-xs" style="padding:3px 7px!important;font-size:10.5px!important;" onclick="window._sfClearAdminSchoolThread()">🗑️ Clear</button></div>`;
  }
  const box=document.getElementById('chat-msgs');if(box)box.dataset.sfMsgSig='';
  await window._saasLoadChatThread(false);pollPortalAlerts();
};
window._saasLoadChatThread=async(silent=false)=>{
  if(!activeChatCtx)return;const box=document.getElementById('chat-msgs');if(!box)return;
  const p=new URLSearchParams({room_type:activeChatCtx.room_type});if(activeChatCtx.parent_cnic)p.set('parent_cnic',activeChatCtx.parent_cnic);if(activeChatCtx.teacher_id)p.set('teacher_id',activeChatCtx.teacher_id);
  const msgs=await call('GET','/saas/chat/messages?'+p,undefined,true).catch(()=>[]);
  const sig=`${activeChatCtx.room_type}:${activeChatCtx.parent_cnic}:${activeChatCtx.teacher_id}|`+msgs.map(m=>`${m.id}:${m.is_read?1:0}`).join(',');
  if(silent&&box.dataset.sfMsgSig===sig)return;
  box.dataset.sfMsgSig=sig;
  const atB=box.scrollHeight-box.scrollTop-box.clientHeight<60;
  box.innerHTML=msgs.length?msgs.map(m=>{const mine=m.sender_role===sess.role,canEv=sess.role==='Admin'||mine;return `<div class="chat-bubble ${mine?'mine':'theirs'}">${sfRenderSupBubble(m)}<div class="chat-meta">${esc(m.sender_name)} • ${esc(sfLocalDt(m.created_at,true))} ${mine?`<span class="${m.is_read?'chat-tick-read':''}">${m.is_read?'✓✓':'✓'}</span>`:''}<button type="button" class="sf-msg-del" title="Delete" onclick="window._sfDelSchoolChatMsg(${m.id},this,${canEv})">🗑️</button></div></div>`;}).join(''):'<div class="msg info">Start conversation here...</div>';
  if(!silent||atB)box.scrollTop=box.scrollHeight;
};
window._saasSendChat=async(mediaObj=null)=>{
  if(!activeChatCtx)return;
  const inp=document.getElementById('pchat-chat-inp'),msg=mediaObj?.message!==undefined?mediaObj.message:(inp?.value?.trim()||'');
  if(!msg&&!mediaObj?.media_data)return;
  if(!mediaObj&&inp)inp.value='';
  const payload={...activeChatCtx,message:msg,media_type:mediaObj?.media_type||'',media_data:mediaObj?.media_data||''},box=document.getElementById('chat-msgs');
  if(box){
    box.querySelector('.msg.info')?.remove();
    box.insertAdjacentHTML('beforeend',`<div class="chat-bubble mine">${sfRenderSupBubble(payload)}<div class="chat-meta">You • now 🕒</div></div>`);
    box.scrollTop=box.scrollHeight;box.dataset.sfMsgSig='';
  }
  try{await call('POST','/saas/chat/messages',payload,true);window._saasLoadChatThread(true);}catch(e){toast(e?.error||'Failed to send','error');}
};

async function renderPortalComplaints(targetSelector){
  const box=document.querySelector(targetSelector);if(!box)return;box.innerHTML='<div class="card">Loading Complaints...</div>';
  const[complaints,students]=await Promise.all([call('GET','/saas/complaints'),call('GET','/students')]);window._saasComplaintsCache=complaints;const isAdmin=sess.role==='Admin';
  box.innerHTML=`<div class="card"><h2 style="margin-top:0;">📢 ${isAdmin?'Student Complaints & Conduct Reports':'My Complaints & School Reports'}</h2><div class="doc-card" style="display:block;background:#FAF8F2;"><b>➕ ${isAdmin?'File Complaint About a Student':'Submit a Complaint About Your Child'}</b><div class="row theme-filter-bar" style="margin-top:10px;"><div><label>Select Student</label><select id="cmp-stu" class="custom-select">${students.map(s=>`<option value="${s.id}">${esc(s.name)} — Class ${esc(s.class)}${s.roll?` (Roll: ${esc(s.roll)})`:''} | Parent: ${esc(s.parent_name||'-')}</option>`).join('')}</select></div><div><label>Category</label><select id="cmp-cat" class="custom-select"><option>Academics</option><option>Discipline</option><option>Attendance</option><option>Fee / Billing</option><option>Transport</option><option>Staff</option><option>Other</option></select></div><div><label>Priority</label><select id="cmp-pri" class="custom-select"><option>Normal</option><option>Urgent</option></select></div></div><input id="cmp-sub" class="custom-input" placeholder="Complaint Subject / Title"><textarea id="cmp-desc" class="custom-input" rows="2" placeholder="Write complete details..."></textarea><button class="green" onclick="window._saasSubmitComplaint('${targetSelector}')">📤 Submit Complaint</button></div><h3 style="margin-top:18px;">📋 All Complaints (${complaints.length})</h3>${complaints.length?complaints.map(c=>{const isUnr=isAdmin?!c.admin_read:!c.parent_read;return `<div class="doc-card" id="cmp-card-${c.id}" style="display:block;border-left:4px solid ${isUnr?'#dc2626':(c.status==='Resolved'?'#16a34a':c.priority==='Urgent'?'#dc2626':'#d97706')};"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;"><div>${isUnr?`<span class="badge lock" id="cmp-unr-${c.id}">🆕 Unread</span> `:''}<span class="badge ${c.filed_by_role==='Admin'?'info':'leave'}">By: ${esc(c.filed_by_role)} (${esc(c.filed_by_name)})</span> <span class="badge ${c.status==='Resolved'?'ok':'lock'}">${esc(c.status)}</span> <span class="badge info">${esc(c.category)} • ${esc(c.priority)}</span></div><div style="display:flex;gap:6px;align-items:center;"><small style="color:#64748b;">${esc(sfLocalDt(c.created_at))}</small><button type="button" class="btn-xs" onclick="window._sfOpenComplaintCard(${c.id},this)">${isUnr?'👁️ Open & Read':'👁️ View'}</button></div></div><div><b style="font-size:14.5px;">${esc(c.subject)}</b> — <small>🎓 ${esc(c.student_name)} (Class ${esc(c.student_class)})</small></div><div id="cmp-body-${c.id}" style="display:${isUnr?'none':'block'};margin-top:8px;"><div style="background:#FAF6EC;border:1px solid #EAE0C8;border-radius:10px;padding:8px 12px;font-size:12.5px;margin-bottom:8px;">🎓 <b>Student:</b> ${esc(c.student_name)} | <b>Class:</b> ${esc(c.student_class)}${c.student_roll?` | <b>Roll:</b> ${esc(c.student_roll)}`:''} | <b>Parent:</b> ${esc(c.parent_name||'-')} (${esc(c.parent_cnic||'-')})</div><p style="margin:4px 0 8px;font-size:13.5px;">${esc(c.description)}</p>${c.response?`<div style="background:#EEF6F0;padding:8px 12px;border-radius:8px;font-size:13px;"><b>🛡️ Response (${esc(c.responded_by||'Admin')}):</b> ${esc(c.response)}</div>`:''}${isAdmin?`<div style="margin-top:10px;display:flex;gap:8px;"><button class="green btn-xs" onclick="window._saasReplyComplaint(${c.id},'${targetSelector}')">💬 Reply / Resolve</button><button class="red btn-xs" onclick="window._saasDelComplaint(${c.id},'${targetSelector}')">🗑️ Delete</button></div>`:''}</div></div>`;}).join(''):'<div class="msg info">No complaints yet.</div>'}</div>`;
}
window._sfOpenComplaintCard=async(id,btn)=>{
  const body=document.getElementById(`cmp-body-${id}`);if(!body)return;
  const opening=body.style.display==='none';
  body.style.display=opening?'block':'none';
  if(btn)btn.textContent=opening?'▾ Hide':'👁️ View';
  const unr=document.getElementById(`cmp-unr-${id}`);
  if(unr){
    unr.remove();
    const card=document.getElementById(`cmp-card-${id}`);if(card)card.style.borderLeftColor='#16a34a';
    await call('POST',`/saas/complaints/${id}/read`,{},true).catch(()=>{});
    pollPortalAlerts();
  }
};
window._saasSubmitComplaint=async t=>{const student_id=$('#cmp-stu')?.value,category=$('#cmp-cat')?.value,priority=$('#cmp-pri')?.value,subject=$('#cmp-sub')?.value.trim(),description=$('#cmp-desc')?.value.trim();if(!student_id||!subject||!description)return toast('Fill all fields','error');await call('POST','/saas/complaints',{student_id,category,priority,subject,description});toast('✅ Submitted!');renderPortalComplaints(t);};
window._saasReplyComplaint=(id,t)=>{const c=(window._saasComplaintsCache||[]).find(x=>x.id===id);if(c)openModalBox(`<h3 style="margin-top:0;">💬 Reply — ${esc(c.student_name)}</h3><p style="font-size:12.5px;color:#64748b;">${esc(c.subject)}</p><select id="cmp-ed-st" class="custom-select"><option ${c.status==='Open'?'selected':''}>Open</option><option ${c.status==='In Review'?'selected':''}>In Review</option><option ${c.status==='Resolved'?'selected':''}>Resolved</option></select><textarea id="cmp-ed-resp" class="custom-input" rows="3" placeholder="Official response...">${esc(c.response||'')}</textarea><button class="green w-100" onclick="window._saasSaveComplaintReply(${id},'${t}')">💾 Save</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>`,'440px');};
window._saasSaveComplaintReply=async(id,t)=>{await call('PUT',`/saas/complaints/${id}`,{status:$('#cmp-ed-st').value,response:$('#cmp-ed-resp').value.trim()});$('.modal-overlay').remove();toast('Updated!');renderPortalComplaints(t);};
window._saasDelComplaint=(id,t)=>confirmModal('Delete','Delete complaint?',async()=>{await call('DELETE',`/saas/complaints/${id}`);toast('Deleted');renderPortalComplaints(t);});

window._saasParentTab=(name,el)=>{window._saasCurrentPTab=name;$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');if(name==='Chat')return renderPortalChat('#p-body');if(name==='Complaints')return renderPortalComplaints('#p-body');};
if(typeof window.parentMessagesDocs==='function'){const _opmd=window.parentMessagesDocs;window.parentMessagesDocs=async function(el){window._saasCurrentPTab='MessagesDocs';return _opmd(el);};}
if(typeof window.tTab==='function'){const _ot=window.tTab;window.tTab=async function(name,el){window._saasCurrentTTab=name;pushNav(()=>window.tTab(name));window._sfTchActRows=null;if(name==='Chat'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');return renderPortalChat('#t-body');}const r=await _ot(name,el);setTimeout(enhanceTeacherClassCards,40);return r;};}
if(typeof window.openStudentProfile==='function'){const _op=window.openStudentProfile;window.openStudentProfile=async function(id,role,defTab){window._sfActiveFeeSid=id;window._sfStuGridCache=null;pushNav(()=>window.openStudentProfile(id,role,defTab));const r=await _op(id,role,defTab);setTimeout(enhanceStudentFeeGrid,80);return r;};}
if(typeof window.openAdminStudentOptions==='function'&&!window._sfStuOptWrapped){window._sfStuOptWrapped=true;const _oas=window.openAdminStudentOptions;window.openAdminStudentOptions=async function(id){window._sfActiveFeeSid=id;window._sfStuGridCache=null;const r=await _oas(id);setTimeout(enhanceStudentFeeGrid,80);return r;};}

const _origATab=window.aTab;
window.aTab=async function(name,el){
  window._saasCurrentATab=name;pushNav(()=>window.aTab(name));
  if(sess&&sess.role==='Admin'&&!document.getElementById('a-body')){
    if(typeof _origAdminPanelFn==='function')await _origAdminPanelFn();
    else if(typeof window.adminPanel==='function')await window.adminPanel();
    enhanceAllPortalsSidebars();
  }
  if(name==='Dashboard'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');return renderAdminGraphicalDashboard();}
  const backBarHtml=`<div class="no-print sh-pc-back" style="margin-bottom:10px;"><button type="button" class="gray btn-xs" onclick="aTab('Dashboard',document.querySelector('[data-saas-dash-tab]'))">← Back to All Admin Modules</button></div>`;
  if(name==='Chat'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');await renderPortalChat('#a-body');$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);return;}
  if(name==='Complaints'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');await renderPortalComplaints('#a-body');$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);return;}
  if(name==='BulkPromote'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');await renderAdminBulkPromote();$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);return;}
  if(name==='ParentPins'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');$('#a-body').innerHTML='<div class="card"><div id="adm-pp-box" style="padding:10px;text-align:center;">Loading Parent Passwords...</div></div>';$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);await window._saasOpenAdminParentPins();return;}
  if(name==='HQReport'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');await window._saasRenderAdminHqReport();$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);return;}
  if(name==='ExamsManage'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');await renderAdminExamsManager();$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);return;}
if(name==='TeacherActivity'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');await renderAdminActivityCards();$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);return;}
  if(name==='DownloadHistory'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');renderAdminDownloadHistory();$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);return;}
  if(name==='AppBilling'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');await renderAdminAppBilling();$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);return;}
  if(name==='Notifications'){const nb=document.getElementById('hub-badge-Notifications');if(nb){nb.textContent='';nb.style.display='none';}if(window._saasState?.alerts)window._saasState.alerts.unreadNotifications=0;}
  const res=await _origATab(name,el);
  if(sess&&sess.role==='Admin'&&$('#a-body')&&!$('#a-body .sh-pc-back'))$('#a-body').insertAdjacentHTML('afterbegin',backBarHtml);
  if(name==='Settings')injectCountryAttendanceAndTemplateSettings();
  if(name==='Add'){injectSiblingFamilyTip('#a-body .card');setTimeout(()=>{injectBulkStudentCountryHelper();window._sfRenderAddStudentLimitBar?.();},50);}
  if(name==='Classes'||name==='Subjects')injectCustomHintBanner('#a-body .card');
  if(name==='Teachers')setTimeout(()=>injectTeacherManageButtons(true),60);
  window._sfTchActRows=null;setTimeout(()=>enhanceTeacherClassCards(true),60);
  return res;
};

window._sfRenderAddStudentLimitBar=async()=>{
  const c=document.querySelector('#a-body .card');if(!c||c.querySelector('#sf-add-limit-bar'))return;
  try{
    const d=await call('GET','/saas/school-billing-apk',undefined,true);if(!d?.school)return;
    const sc=d.school,mx=Number(sc.max_students)||0,cnt=Number(sc.student_count)||0,full=mx>0&&cnt>=mx;
    const el=document.createElement('div');el.id='sf-add-limit-bar';el.className=`msg ${full?'lock':'info'}`;el.style.cssText='font-size:12.5px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;';
    el.innerHTML=`<span>🎓 <b>Student Plan Usage:</b> <b>${cnt}</b> / <b>${mx>0?mx:'Unlimited'}</b> ${sc.tier_name?`(${esc(sc.tier_name)})`:''}${full?' — <b>Limit Full! Upgrade plan in App &amp; Billing.</b>':''}</span>${full?`<button type="button" class="green btn-xs" onclick="aTab('AppBilling')">💳 Upgrade Plan →</button>`:''}`;
    c.insertBefore(el,c.children[1]||null);
  }catch(e){}
};
function injectSiblingFamilyTip(sel){const c=document.querySelector(sel);if(!c||c.querySelector('.saas-sibling-tip'))return;c.insertBefore(Object.assign(document.createElement('div'),{className:'msg info saas-sibling-tip',style:'font-size:12.5px;margin-bottom:12px;',innerHTML:`👨‍👩‍👧 <b>Multi-Child Family Login (${esc(getActiveIdLabel())}):</b> Enter the <b>SAME ${esc(getActiveIdLabel())}</b> for all siblings so the parent accesses all their children from one login!`}),c.children[1]||null);}
function injectCustomHintBanner(sel){const c=document.querySelector(sel);if(!c||c.querySelector('.saas-custom-hint'))return;c.insertBefore(Object.assign(document.createElement('div'),{className:'msg info saas-custom-hint',style:'font-size:12.5px;margin-bottom:12px;',innerHTML:'✨ <b>Full Flexibility:</b> Add, rename, or remove your own <b>Classes, Subjects, Exams & Grading</b> anytime!'}),c.children[1]||null);}

function parseCsvLines(txt){
  const out=[];
  for(const raw of String(txt||'').replace(/^\uFEFF/,'').split(/\r?\n/)){
    const line=raw.trim();if(!line)continue;
    const cols=[];let cur='',inQ=false;
    for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'){if(inQ&&line[i+1]==='"'){cur+='"';i++;}else inQ=!inQ;}else if(ch===','&&!inQ){cols.push(cur.trim());cur='';}else cur+=ch;}
    cols.push(cur.trim());
    if(cols.length>=2&&!/^(student\s*name|name)$/i.test(cols[0]))out.push(cols.join(', '));
  }
  return out;
}
function injectBulkStudentCountryHelper(){
  const body=document.getElementById('a-body');if(!body||document.getElementById('sf-bulk-helper'))return;
  const sys=window._saasState.schoolMeta?.system_type||'PK_BOARDS',isDef=(getSchoolSlug()||'default')==='default',ta=body.querySelector('textarea'),targetParent=ta?ta.parentElement:(body.querySelector('.card:last-of-type')||body.querySelector('.card'));
  if(!targetParent)return;
  const tplEntries=isDef?Object.entries(BULK_COUNTRY_TEMPLATES):[[sys,BULK_COUNTRY_TEMPLATES[sys]||BULK_COUNTRY_TEMPLATES.PK_BOARDS]];
  const box=document.createElement('div');box.id='sf-bulk-helper';
  box.style.cssText='background:#FAF6EC;border:1.5px solid #C8A24A;border-radius:14px;padding:12px 14px;margin:10px 0 12px;';
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;"><b>🌍 Bulk Student Template, File Upload &amp; Format Checker</b>${isDef?`<select id="sf-bulk-sys" class="custom-select m0" style="width:auto;padding:5px 28px 5px 10px;font-size:12px;" onchange="window._saasRenderBulkTplPreview(this.value)">${tplEntries.map(([k,v])=>`<option value="${k}" ${k===sys?'selected':''}>${esc(v.label)}</option>`).join('')}</select>`:`<input type="hidden" id="sf-bulk-sys" value="${esc(sys)}"><span class="badge ok">${esc((BULK_COUNTRY_TEMPLATES[sys]||BULK_COUNTRY_TEMPLATES.PK_BOARDS).label)}</span>`}</div><div id="sf-bulk-tpl-info" style="font-size:12px;color:#1E293B;line-height:1.55;"></div><div style="font-size:11.5px;margin-top:6px;"><b>✅ Allowed Exact Classes:</b> <span id="sf-bulk-allowed-list" style="color:#19472F;font-weight:800;">${esc(CLASSES.join(', '))}</span></div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;"><button type="button" class="btn-xs" onclick="window._saasDownloadBulkExcel()">📊 Excel Template (.xls)</button><button type="button" class="blue btn-xs" onclick="window._saasDownloadBulkWord()">📄 Word Template (.doc)</button><button type="button" class="gray btn-xs" onclick="window._saasDownloadBulkCsv()">⬇️ CSV</button><button type="button" class="gray btn-xs" onclick="window._saasFillBulkSample()">📋 Sample</button><label style="display:inline-flex;align-items:center;gap:6px;margin:0;cursor:pointer;background:#fff;border:1px solid #C8A24A;border-radius:10px;padding:5px 10px;font-size:12px;font-weight:700;"><span>📂 Upload Excel / Word / CSV</span><input type="file" accept=".xls,.xlsx,.csv,.txt,.doc,.docx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv,text/plain,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" style="display:none;" onchange="window._saasHandleBulkFile(this)"></label><button type="button" class="green btn-xs" onclick="window._saasRenderBulkCheckResult(window._saasValidateBulkText($('#bulk-data')?.value||''))">🔍 Check Format / File</button></div>`;
  if(ta)targetParent.insertBefore(box,ta);else targetParent.appendChild(box);
  window._saasRenderBulkTplPreview(sys);
}
window._saasSendClassUpgradeReq=async()=>{const picked=Array.from(document.querySelectorAll('.cu-chk:checked')).map(x=>x.value),extra=($('#cu-custom')?.value||'').split(',').map(x=>x.trim()).filter(Boolean),requested_classes=[...new Set([...picked,...extra])].join(', ');if(!requested_classes)return toast('Select or enter at least 1 class!','error');await call('POST','/saas/class-upgrade-requests',{requested_classes,note:$('#cu-note')?.value||''});toast('✅ Upgrade Request Sent to SuperAdmin!');loadClassListForAdmin();};
window._saasPayClassUpgrade=async id=>{const trx_id=$(`#cu-trx-${id}`)?.value?.trim(),f=$(`#cu-prf-${id}`)?.files?.[0];if(!trx_id||!f)return toast('Enter Trx ID & Screenshot!','error');const proof_image=await readLogoDataUrl(f);await call('POST',`/saas/class-upgrade-requests/${id}/pay`,{trx_id,proof_image});toast('✅ Payment Submitted!');loadClassListForAdmin();};
window._saasValidateBulkText=txt=>{
  const normC=s=>String(s||'').trim().replace(/\s+/g,' '),sys=window._saasState?.schoolMeta?.system_type||'PK_BOARDS',kt=getActiveKeyType(),idL=getActiveIdLabel(),lookup=new Map(CLASSES.map(c=>[normC(c).toLowerCase(),c]));
  const rawLines=String(txt||'').replace(/^\uFEFF/,'').split(/\r?\n/),validRows=[],errors=[];let lineNo=0;
  for(const raw of rawLines){
    lineNo++;const line=raw.trim();if(!line)continue;
    const cols=[];let cur='',inQ=false;
    for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'){if(inQ&&line[i+1]==='"'){cur+='"';i++;}else inQ=!inQ;}else if(ch===','&&!inQ){cols.push(cur.trim());cur='';}else cur+=ch;}
    cols.push(cur.trim());
    if(lineNo===1&&/^(student\s*name|name)$/i.test(cols[0]))continue;
    if(cols.length<5){errors.push({line:lineNo,raw:line.slice(0,45),msg:`Need 5+ columns (found ${cols.length})`});continue;}
    const[sName,pName,rawCls,roll,rawKey,phone='',jd='']=cols;
    if(!sName||!pName){errors.push({line:lineNo,raw:sName||line.slice(0,30),msg:'Student Name & Parent Name required'});continue;}
    const matchedCls=lookup.get(normC(rawCls).toLowerCase());
    if(!matchedCls){errors.push({line:lineNo,raw:sName,msg:`Invalid Class "${rawCls}" for ${sys}. Allowed: ${CLASSES.join(', ')}`});continue;}
    const cleanKey=kt==='cnic'?String(rawKey||'').replace(/\s+/g,''):String(rawKey||'').trim();
    if(kt==='cnic'&&!/^\d{13}$/.test(cleanKey)){errors.push({line:lineNo,raw:sName,msg:`Invalid ${idL} "${rawKey}" (Pakistan requires exact 13 digits)`});continue;}
    if(kt==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanKey)){errors.push({line:lineNo,raw:sName,msg:`Invalid ${idL} "${rawKey}" (Valid email required)`});continue;}
    if(kt==='phone'&&cleanKey.replace(/\D/g,'').length<7){errors.push({line:lineNo,raw:sName,msg:`Invalid ${idL} "${rawKey}"`});continue;}
    if(!cleanKey){errors.push({line:lineNo,raw:sName,msg:`${idL} required`});continue;}
    if(jd&&!/^\d{4}-\d{2}-\d{2}$/.test(jd)){errors.push({line:lineNo,raw:sName,msg:`Invalid Joining Date "${jd}" (YYYY-MM-DD)`});continue;}
    validRows.push({name:sName,parent_name:pName,class:matchedCls,roll,cnic:cleanKey,phone,joining_date:jd||today()});
  }
  return{sys,validRows,errors,total:validRows.length+errors.length};
};
window._saasRenderBulkCheckResult=res=>{
  let box=document.getElementById('sf-bulk-check-res');
  if(!box){const ta=document.querySelector('#a-body textarea');if(!ta)return;box=document.createElement('div');box.id='sf-bulk-check-res';ta.parentElement.insertBefore(box,ta.nextSibling);}
  if(!res.total){box.innerHTML='<div class="msg info">Paste lines in Notepad box or upload CSV/TXT first.</div>';return;}
  box.innerHTML=`<div class="doc-card" style="display:block;margin:8px 0;border-color:${res.errors.length?'#dc2626':'#16a34a'};background:${res.errors.length?'#FEF2F2':'#EEF6F0'};"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;"><b>${res.errors.length?'⚠️ Format Errors Found':'✅ 100% Valid Format — Ready for Bulk Add!'} (${esc(res.sys)})</b><div><span class="badge ok">✅ Valid: ${res.validRows.length}</span> <span class="badge ${res.errors.length?'lock':'ok'}">❌ Errors: ${res.errors.length}</span></div></div>${res.errors.length?`<div class="table-wrap" style="max-height:170px;overflow-y:auto;margin-top:8px;"><table><tr><th>Line</th><th>Student</th><th>Error</th></tr>${res.errors.map(e=>`<tr><td><b>#${e.line}</b></td><td>${esc(e.raw)}</td><td style="color:#b91c1c;">${esc(e.msg)}</td></tr>`).join('')}</table></div>`:''}</div>`;
};
window._saasRenderBulkTplPreview=sys=>{
  const info=document.getElementById('sf-bulk-tpl-info');if(!info)return;
  const tpl=BULK_COUNTRY_TEMPLATES[sys]||BULK_COUNTRY_TEMPLATES.PK_BOARDS;
  info.innerHTML=`<div><b>📄 Supported File Formats:</b> <code>.CSV</code> (Comma-Separated Values) or <code>.TXT</code> (UTF-8 from Excel / Google Sheets)</div><div style="margin-top:4px;"><b>🧩 Column Sequence:</b> <code>Name, Parent Name, Class, Roll, ${esc(tpl.idHeader)}, Phone, Joining Date (YYYY-MM-DD)</code></div><div style="margin-top:6px;background:#fff;border:1px solid #E2D9C2;border-radius:8px;padding:6px 10px;font-family:monospace;font-size:11.5px;overflow-x:auto;">${tpl.rows.map(r=>esc(r.join(', '))).join('<br>')}</div>`;
};
window._saasDownloadBulkCsv=()=>{
  const sys=$('#sf-bulk-sys')?.value||window._saasState.schoolMeta?.system_type||'PK_BOARDS',tpl=BULK_COUNTRY_TEMPLATES[sys]||BULK_COUNTRY_TEMPLATES.PK_BOARDS;
  const csv=[`Name,Parent Name,Class,Roll,${tpl.idHeader},Phone,Joining Date`,...tpl.rows.map(r=>r.map(x=>`"${x}"`).join(','))].join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=`SchoolField_Bulk_Students_${sys}.csv`;document.body.appendChild(a);a.click();a.remove();
};
window._saasDownloadBulkExcel=()=>{
  const sys=$('#sf-bulk-sys')?.value||window._saasState.schoolMeta?.system_type||'PK_BOARDS',tpl=BULK_COUNTRY_TEMPLATES[sys]||BULK_COUNTRY_TEMPLATES.PK_BOARDS;
  const sn=window.schoolData?.name||'SchoolField Cloud',curSys=window._saasState.schoolMeta?.system_type||'PK_BOARDS';
  const allowedList=(sys===curSys&&typeof CLASSES!=='undefined'&&CLASSES.length)?CLASSES:(window._saasState.bootstrap?.templates?.[sys]?.classes||[]);
  const headers=['Student Name','Parent Name','Class','Roll No (Optional)',tpl.idHeader,'Phone (Optional)','Joining Date (YYYY-MM-DD)'];
  const xlsXml=`<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Bulk Students</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->`;
  const tdStyle=`padding:7px 10px;border:1px solid #DCD2BC;font-size:10.5pt;mso-number-format:'\\@';`;
  const blankRow=`<tr>${headers.map(()=>`<td bgcolor="#FFFFFF" style="background-color:#FFFFFF;height:22px;${tdStyle}"></td>`).join('')}</tr>`;
  const html=`\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8">${xlsXml}<style>body{font-family:Calibri,Arial,sans-serif;}table{border-collapse:collapse;}</style></head><body><table border="1" cellspacing="0" cellpadding="6"><tr><td colspan="7" align="center" bgcolor="#19472F" style="background-color:#19472F;color:#F5DF98;font-size:15pt;font-weight:bold;padding:10px;text-align:center;"><font color="#F5DF98"><b>${esc(sn)} — Bulk Student Upload Template</b></font></td></tr><tr><td colspan="7" bgcolor="#FAF5E8" style="background-color:#FAF5E8;font-size:10.5pt;padding:6px 10px;border:1px solid #C8A24A;"><b>🌍 Country System:</b> ${esc(tpl.label)}</td></tr><tr><td colspan="7" bgcolor="#EEF6F0" style="background-color:#EEF6F0;font-size:10.5pt;padding:6px 10px;border:1px solid #C8A24A;"><b>✅ Exact Allowed Classes:</b> ${esc(allowedList.join(', '))}</td></tr><tr><td colspan="7" bgcolor="#FAF5E8" style="background-color:#FAF5E8;font-size:10pt;padding:6px 10px;border:1px solid #C8A24A;"><b>🔑 Parent ID (${esc(tpl.idHeader)}):</b> Same key for siblings &nbsp;|&nbsp; <b>📝 Note:</b> Replace/delete sample rows below, save as <b>.xls</b> or <b>.xlsx</b>, and upload on Add Student page.</td></tr><tr>${headers.map(h=>`<th bgcolor="#19472F" style="background-color:#19472F;color:#FFFFFF;padding:8px 10px;border:1px solid #C8A24A;text-align:left;font-size:11pt;font-weight:bold;"><font color="#FFFFFF"><b>${esc(h)}</b></font></th>`).join('')}</tr>${tpl.rows.map((r,i)=>{const bg=i%2===0?'#FFFFFF':'#FAF6EC';return `<tr bgcolor="${bg}">${r.map(c=>`<td bgcolor="${bg}" style="background-color:${bg};color:#111111;${tdStyle}">${esc(c)}</td>`).join('')}</tr>`;}).join('')}${blankRow.repeat(5)}</table></body></html>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'application/vnd.ms-excel'}));a.download=`SchoolField_Bulk_Students_${sys}.xls`;document.body.appendChild(a);a.click();a.remove();
};
window._saasDownloadBulkWord=()=>{
  const sys=$('#sf-bulk-sys')?.value||window._saasState.schoolMeta?.system_type||'PK_BOARDS',tpl=BULK_COUNTRY_TEMPLATES[sys]||BULK_COUNTRY_TEMPLATES.PK_BOARDS;
  const sn=window.schoolData?.name||'SchoolField Cloud',curSys=window._saasState.schoolMeta?.system_type||'PK_BOARDS';
  const allowedList=(sys===curSys&&typeof CLASSES!=='undefined'&&CLASSES.length)?CLASSES:(window._saasState.bootstrap?.templates?.[sys]?.classes||[]);
  const headers=['Student Name','Parent Name','Class','Roll No (Optional)',tpl.idHeader,'Phone (Optional)','Joining Date (YYYY-MM-DD)'];
  const blankRow=`<tr>${headers.map(()=>'<td style="height:24px;"></td>').join('')}</tr>`;
  const html=`\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>@page{size:A4 landscape;margin:10mm;}body{font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#111;}table{border-collapse:collapse;width:100%;margin-top:10px;}th{background:#19472F;color:#fff;padding:8px;border:1px solid #C8A24A;text-align:left;font-size:10.5pt;}td{padding:7px 8px;border:1px solid #94A3B8;font-size:10.5pt;}.box{background:#FAF6EC;border:1px solid #C8A24A;padding:10px 12px;margin-bottom:10px;font-size:10pt;}</style></head><body><h2 style="margin:0 0 4px;color:#19472F;">${esc(sn)} — Bulk Student Upload Template</h2><div class="box"><div><b>🌍 Country System:</b> ${esc(tpl.label)}</div><div><b>✅ Exact Allowed Classes:</b> ${esc(allowedList.join(', '))}</div><div><b>🔑 Parent ID Format (${esc(tpl.idHeader)}):</b> Same key for all siblings in one family.</div><div><b>📝 Instructions:</b> Fill rows in the table below (replace or delete sample rows), save as <b>.doc</b> or <b>.docx</b>, and upload on the Add Student page.</div></div><table><thead><tr>${headers.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tpl.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}${blankRow.repeat(5)}</tbody></table></body></html>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'application/msword'}));a.download=`SchoolField_Bulk_Students_${sys}.doc`;document.body.appendChild(a);a.click();a.remove();
};
window._saasFillBulkSample=()=>{
  const sys=$('#sf-bulk-sys')?.value||window._saasState.schoolMeta?.system_type||'PK_BOARDS',tpl=BULK_COUNTRY_TEMPLATES[sys]||BULK_COUNTRY_TEMPLATES.PK_BOARDS;
  const ta=document.querySelector('#a-body textarea');if(!ta)return toast('Bulk textarea not found','error');
  ta.value=tpl.rows.map(r=>r.join(', ')).join('\n');ta.dispatchEvent(new Event('input',{bubbles:true}));toast('✅ Sample rows pasted into Bulk Add box!');
};
async function sfReadZipMap(file,wantNames){
  const buf=new Uint8Array(await file.arrayBuffer()),dv=new DataView(buf.buffer),want=new Set(wantNames.map(x=>x.toLowerCase())),out={};
  let eocd=-1;for(let i=buf.length-22;i>=Math.max(0,buf.length-65557);i--){if(dv.getUint32(i,true)===0x06054b50){eocd=i;break;}}
  if(eocd<0)throw new Error('Invalid .docx / .xlsx archive');
  let pos=dv.getUint32(eocd+16,true);const count=dv.getUint16(eocd+10,true);
  for(let i=0;i<count;i++){
    if(dv.getUint32(pos,true)!==0x02014b50)break;
    const meth=dv.getUint16(pos+10,true),cSz=dv.getUint32(pos+20,true),nL=dv.getUint16(pos+28,true),eL=dv.getUint16(pos+30,true),cmL=dv.getUint16(pos+32,true),lOff=dv.getUint32(pos+42,true);
    const nm=new TextDecoder().decode(buf.subarray(pos+46,pos+46+nL));pos+=46+nL+eL+cmL;
    if(want.has(nm.toLowerCase())){
      const lhN=dv.getUint16(lOff+26,true),lhE=dv.getUint16(lOff+28,true),comp=buf.subarray(lOff+30+lhN+lhE,lOff+30+lhN+lhE+cSz);
      if(meth===0)out[nm.toLowerCase()]=new TextDecoder().decode(comp);
      else if(meth===8){if(typeof DecompressionStream==='undefined')throw new Error('Browser does not support unzip — save as .xls, .doc, or .csv');out[nm.toLowerCase()]=await new Response(new Blob([comp]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();}
    }
  }
  return out;
}
function sfCellsToBulkLine(cells){return cells.map(c=>/,|"/.test(c)?`"${c.replace(/"/g,'""')}"`:c).join(', ');}
function sfDecodeMhtml(raw){
  if(!/Content-Transfer-Encoding:\s*quoted-printable/i.test(raw))return raw;
  const hIdx=raw.search(/<html[\s>]/i);if(hIdx>=0)raw=raw.slice(hIdx);
  return raw.replace(/=\r?\n/g,'').replace(/=([0-9A-F]{2})/gi,(_,h)=>String.fromCharCode(parseInt(h,16)));
}
function sfColRefToIdx(ref){let n=0;for(const ch of String(ref||'').replace(/[^A-Z]/gi,'').toUpperCase())n=n*26+(ch.charCodeAt(0)-64);return Math.max(0,n-1);}
async function sfParseBulkXlsx(file){
  const files=await sfReadZipMap(file,['xl/sharedstrings.xml','xl/worksheets/sheet1.xml']);
  const sheetXml=files['xl/worksheets/sheet1.xml'];if(!sheetXml)throw new Error('sheet1.xml not found in .xlsx');
  const ss=[];
  if(files['xl/sharedstrings.xml']){
    const sDoc=new DOMParser().parseFromString(files['xl/sharedstrings.xml'],'application/xml');
    for(const si of Array.from(sDoc.getElementsByTagNameNS('*','si'))){ss.push(Array.from(si.getElementsByTagNameNS('*','t')).map(t=>t.textContent||'').join(''));}
  }
  const doc=new DOMParser().parseFromString(sheetXml,'application/xml'),out=[];
  for(const row of Array.from(doc.getElementsByTagNameNS('*','row'))){
    const cells=[];
    for(const c of Array.from(row.getElementsByTagNameNS('*','c'))){
      const idx=sfColRefToIdx(c.getAttribute('r')),tp=c.getAttribute('t')||'';
      while(cells.length<=idx)cells.push('');
      let val='';
      if(tp==='s'){val=ss[parseInt(c.getElementsByTagNameNS('*','v')[0]?.textContent||'-1',10)]||'';}
      else if(tp==='inlineStr'){val=Array.from(c.getElementsByTagNameNS('*','t')).map(t=>t.textContent||'').join('');}
      else{val=c.getElementsByTagNameNS('*','v')[0]?.textContent||'';}
      val=String(val).replace(/\s+/g,' ').trim();
      if(idx===6&&/^\d{5}(\.\d+)?$/.test(val)){const n=Math.floor(Number(val));if(n>=40000&&n<=60000)val=new Date(Date.UTC(1899,11,30)+n*86400000).toISOString().slice(0,10);}
      cells[idx]=val;
    }
    if(cells.length<5||cells.every(x=>!x)||/^(student\s*name|name)$/i.test(cells[0]))continue;
    out.push(sfCellsToBulkLine(cells.slice(0,7)));
  }
  return out;
}
async function sfParseBulkWordOrHtml(file){
  if(/\.docx$/i.test(file.name)){
    const files=await sfReadZipMap(file,['word/document.xml']),xml=files['word/document.xml'];
    if(!xml)throw new Error('word/document.xml not found in .docx');
    const doc=new DOMParser().parseFromString(xml,'application/xml'),tbls=Array.from(doc.getElementsByTagNameNS('*','tbl')),out=[];
    for(const tbl of tbls){
      for(const tr of Array.from(tbl.getElementsByTagNameNS('*','tr'))){
        const cells=Array.from(tr.getElementsByTagNameNS('*','tc')).map(tc=>Array.from(tc.getElementsByTagNameNS('*','t')).map(t=>t.textContent||'').join('').replace(/\s+/g,' ').trim());
        if(cells.length<5||cells.every(c=>!c)||/^(student\s*name|name)$/i.test(cells[0]))continue;
        out.push(sfCellsToBulkLine(cells));
      }
    }
    if(out.length)return out;
    const paras=Array.from(doc.getElementsByTagNameNS('*','p')).map(p=>Array.from(p.getElementsByTagNameNS('*','t')).map(t=>t.textContent||'').join('')).join('\n');
    return parseCsvLines(paras);
  }
  let raw=sfDecodeMhtml(await file.text());
  if(/<table[\s>]/i.test(raw)){
    const doc=new DOMParser().parseFromString(raw,'text/html'),out=[];
    for(const tr of Array.from(doc.querySelectorAll('tr'))){
      const cells=Array.from(tr.querySelectorAll('td,th')).map(td=>td.textContent.replace(/\s+/g,' ').trim());
      if(cells.length<5||cells.every(c=>!c)||/^(student\s*name|name)$/i.test(cells[0]))continue;
      out.push(sfCellsToBulkLine(cells));
    }
    if(out.length)return out;
  }
  return parseCsvLines(raw);
}
window._saasHandleBulkFile=async inp=>{
  const f=inp.files?.[0];if(!f)return;
  if(!/\.(csv|txt|doc|docx|xls|xlsx)$/i.test(f.name)){inp.value='';return toast('Upload .XLS, .XLSX, .DOC, .DOCX, .CSV or .TXT file','error');}
  let lines=[];
  try{
    if(/\.xlsx$/i.test(f.name))lines=await sfParseBulkXlsx(f);
    else if(/\.(doc|docx|xls)$/i.test(f.name))lines=await sfParseBulkWordOrHtml(f);
    else lines=parseCsvLines(await f.text());
  }catch(e){inp.value='';return toast(e.message||'Failed to read file','error');}
  if(!lines.length){inp.value='';return toast('No valid student rows found in file!','error');}
  const ta=document.querySelector('#a-body textarea');if(!ta)return toast('Bulk textarea not found','error');
  ta.value=lines.join('\n');ta.dispatchEvent(new Event('input',{bubbles:true}));ta.dispatchEvent(new Event('change',{bubbles:true}));
  if(window._saasRenderBulkCheckResult)window._saasRenderBulkCheckResult(window._saasValidateBulkText(ta.value));
  inp.value='';toast(`✅ Loaded & checked ${lines.length} row(s) from ${f.name}!`);
};function getSaasGradingList(){return Array.isArray(window.schoolData?.grading)&&window.schoolData.grading.length?window.schoolData.grading:[{min:90,max:100,grade:'A+',color:'#16a34a'},{min:80,max:89,grade:'A',color:'#10b981'},{min:70,max:79,grade:'B',color:'#3b82f6'},{min:60,max:69,grade:'C',color:'#f59e0b'},{min:50,max:59,grade:'D',color:'#f97316'},{min:0,max:49,grade:'F',color:'#dc2626'}];}
function calcSaasGrade(pct){return getSaasGradingList().find(g=>pct>=Number(g.min)&&pct<=Number(g.max))||{grade:pct>=50?'Pass':'F',color:pct>=50?'#16a34a':'#dc2626'};}

async function renderAdminBulkPromote(){
  const b=$('#a-body');if(!b)return;
  b.innerHTML='<div class="card">Loading Classes &amp; Students...</div>';
  try{
    if(typeof loadAllSubjects==='function')await loadAllSubjects().catch(()=>{});
    const clsList=[...CLASSES];
    if(!clsList.length){b.innerHTML='<div class="card msg info">No classes available. Add classes first!</div>';return;}
    const defFrom=clsList[0];
    b.innerHTML=`<div class="card">
      <h2 style="margin-top:0;">⬆️ Bulk Student Promotion, Demotion &amp; Failed</h2>
      <div class="msg info" style="font-size:12.5px;margin-bottom:12px;">
        ✅ Purani classes ke saare Results, Attendance, Diary &amp; Fees <b>100% mehfooz</b> rehte hain. Failed students ka pichle saal ka exam record bhi safe rehta hai!
      </div>
      <div class="row theme-filter-bar">
        <div><label>1. Select Class</label><select id="bp-from-cls" class="custom-select" onchange="window._sfLoadBulkPromoList()">${clsList.map(c=>`<option value="${esc(c)}" ${c===defFrom?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
        <div><label>2. Action</label><select id="bp-status" class="custom-select" onchange="window._sfOnPromoActionChange(this.value)"><option value="Promoted">⬆️ Promote (Pass)</option><option value="Demoted">⬇️ Demote (Previous Class)</option><option value="Failed (Repeated)">🔄 Failed (Repeat Same Class)</option></select></div>
        <div><label>3. Target Class</label><select id="bp-to-cls" class="custom-select" onchange="window._sfOnPromoTargetChange(this.value)"></select></div>
        <div><label>4. Date</label><input type="date" id="bp-date" class="custom-input" value="${today()}"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <label style="display:inline-flex;align-items:center;gap:6px;margin:0;cursor:pointer;font-weight:700;"><input type="checkbox" id="bp-sel-all" onchange="window._sfToggleAllBulkPromo(this.checked)"> <span>Select All</span></label>
          <input id="bp-q" class="custom-input m0" style="max-width:220px;padding:7px 12px;" placeholder="🔍 Filter student..." oninput="window._sfRenderBulkPromoRows()">
        </div>
        <button type="button" id="bp-save-btn" class="green btn-xs" onclick="window._sfSubmitBulkPromote()">✅ Save Selected (0)</button>
      </div>
      <div id="bp-list-wrap">Loading students...</div>
    </div>`;
    await window._sfLoadBulkPromoList();
  }catch(e){b.innerHTML='<div class="card msg error">Failed to load classes.</div>';}
}
window._sfSyncBulkTargetDropdown=(preferStatus='')=>{
  const fromCls=$('#bp-from-cls')?.value||'',toSel=$('#bp-to-cls'),stSel=$('#bp-status');if(!toSel||!stSel)return;
  const idx=CLASSES.indexOf(fromCls),nextCls=idx>=0?CLASSES.slice(idx+1):[],prevCls=idx>0?CLASSES.slice(0,idx):[];
  let html='';
  if(nextCls.length)html+=`<optgroup label="⬆️ Promote (Next Classes)">${nextCls.map(c=>`<option value="${esc(c)}">⬆️ ${esc(c)}</option>`).join('')}</optgroup>`;
  if(prevCls.length)html+=`<optgroup label="⬇️ Demote (Previous Classes)">${prevCls.slice().reverse().map(c=>`<option value="${esc(c)}">⬇️ ${esc(c)}</option>`).join('')}</optgroup>`;
  html+=`<optgroup label="🔄 Failed / Repeat Same Class"><option value="${esc(fromCls)}">🔄 ${esc(fromCls)} (Same Class)</option></optgroup>`;
  toSel.innerHTML=html;
  const mode=preferStatus||stSel.value;
  if(mode==='Promoted'&&nextCls.length){toSel.value=nextCls[0];stSel.value='Promoted';}
  else if(mode==='Demoted'&&prevCls.length){toSel.value=prevCls[prevCls.length-1];stSel.value='Demoted';}
  else{toSel.value=fromCls;stSel.value=(mode==='Promoted'&&!nextCls.length)?'Failed (Repeated)':(mode==='Demoted'&&!prevCls.length?'Failed (Repeated)':mode);}
};
window._sfOnPromoActionChange=v=>{window._sfSyncBulkTargetDropdown(v);};
window._sfOnPromoTargetChange=toCls=>{
  const fromCls=$('#bp-from-cls')?.value||'',stSel=$('#bp-status');if(!stSel)return;
  const fi=CLASSES.indexOf(fromCls),ti=CLASSES.indexOf(toCls);
  if(toCls===fromCls)stSel.value='Failed (Repeated)';
  else if(fi>=0&&ti>=0)stSel.value=ti>fi?'Promoted':'Demoted';
};
window._sfLoadBulkPromoList=async()=>{
  window._sfSyncBulkTargetDropdown('Promoted');
  const fromCls=$('#bp-from-cls')?.value||'';if(!fromCls)return;
  const wrap=$('#bp-list-wrap');if(wrap)wrap.innerHTML='Loading...';
  window._sfBulkPromoStudents=await call('GET','/students?class='+encodeURIComponent(fromCls)).catch(()=>[]);
  window._sfBulkPromoSelected=new Set();
  if($('#bp-sel-all'))$('#bp-sel-all').checked=false;
  window._sfRenderBulkPromoRows();
};
window._sfToggleAllBulkPromo=chk=>{
  const q=($('#bp-q')?.value||'').trim().toLowerCase(),list=(window._sfBulkPromoStudents||[]).filter(s=>!q||`${s.name} ${s.parent_name} ${s.roll}`.toLowerCase().includes(q));
  if(!window._sfBulkPromoSelected)window._sfBulkPromoSelected=new Set();
  list.forEach(s=>{if(chk)window._sfBulkPromoSelected.add(String(s.id));else window._sfBulkPromoSelected.delete(String(s.id));});
  window._sfRenderBulkPromoRows();
};
window._sfToggleOneBulkPromo=(id,chk)=>{
  if(!window._sfBulkPromoSelected)window._sfBulkPromoSelected=new Set();
  if(chk)window._sfBulkPromoSelected.add(String(id));else window._sfBulkPromoSelected.delete(String(id));
  const btn=$('#bp-save-btn');if(btn)btn.textContent=`✅ Save Selected (${window._sfBulkPromoSelected.size})`;
};
window._sfRenderBulkPromoRows=()=>{
  const wrap=$('#bp-list-wrap');if(!wrap)return;
  const q=($('#bp-q')?.value||'').trim().toLowerCase(),all=window._sfBulkPromoStudents||[],sel=window._sfBulkPromoSelected||new Set();
  const list=all.filter(s=>!q||`${s.name} ${s.parent_name} ${s.roll}`.toLowerCase().includes(q));
  const btn=$('#bp-save-btn');if(btn)btn.textContent=`✅ Save Selected (${sel.size})`;
  if(!list.length){wrap.innerHTML='<div class="msg info">No students in this class.</div>';return;}
  wrap.innerHTML=`<div class="table-wrap"><table><tr><th style="width:42px;">Pick</th><th>Roll</th><th>Student Name</th><th>Parent Name</th><th>Current Class</th><th>Last Promotion</th></tr>${list.map(s=>{let last='-';try{const h=JSON.parse(s.promotion_history||'[]');if(h.length){const x=h[h.length-1];last=`${esc(x.from)} → ${esc(x.to)} (${esc(x.status||'Promoted')})`;}}catch(e){}return `<tr><td><input type="checkbox" ${sel.has(String(s.id))?'checked':''} onchange="window._sfToggleOneBulkPromo(${s.id},this.checked)"></td><td>${esc(s.roll||'-')}</td><td><b>${esc(s.name)}</b></td><td>${esc(s.parent_name||'-')}</td><td><span class="badge info">${esc(s.class)}</span></td><td><small>${last}</small></td></tr>`;}).join('')}</table></div>`;
};
window._sfSubmitBulkPromote=()=>{
  const ids=Array.from(window._sfBulkPromoSelected||[]).map(Number).filter(Boolean);
  const fromCls=$('#bp-from-cls')?.value||'',toCls=$('#bp-to-cls')?.value||'',status=$('#bp-status')?.value||'Promoted',dt=$('#bp-date')?.value||today();
  if(!ids.length)return toast('Select at least 1 student!','error');
  if(!toCls)return toast('Select target class!','error');
  confirmModal(`${status} (${ids.length} Students)`,`Move ${ids.length} selected student(s) from "${fromCls}" → "${toCls}" as "${status}"?`,async()=>{
    const r=await call('POST','/saas/students/bulk-promote',{student_ids:ids,new_class:toCls,status,date:dt});
    toast(`✅ ${r.updated} student(s) marked ${r.status} (${fromCls} → ${toCls})!`);
    await window._sfLoadBulkPromoList();
  },`Confirm ${status}`);
};

async function renderAdminExamsManager(){
  $('#a-body').innerHTML='<div class="card">Loading Exams & All Student Results...</div>';
  const[,exRes]=await Promise.all([fetchSaasBootstrap(true),call('GET','/saas/admin-exams-results').catch(()=>({rows:[],classes:[],exams:[]}))]);
  const list=(typeof EXAM_OPTIONS!=='undefined'&&EXAM_OPTIONS.length)?[...EXAM_OPTIONS]:['1st Term','2nd Term','3rd Term'];
  window._saasExamRows=exRes.rows||[];const clsList=exRes.classes||[],exList=exRes.exams||[];
  $('#a-body').innerHTML=`<div class="card"><h2>📝 Manage Exams / Assessments</h2><div class="msg info" style="font-size:12.5px;margin-bottom:12px;">✨ Add or remove custom Exam / Term names & view/manage all students' exam results below!</div><div class="row theme-filter-bar"><input id="ex-new-name" class="custom-input" placeholder="New Exam Name (e.g. Mid-Term / CAIE Mock)"><button class="green btn-xs" onclick="window._saasAddCustomExam()">➕ Add Exam</button></div><div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:22px;">${list.map((ex,i)=>`<div class="badge info" style="display:flex;gap:8px;align-items:center;padding:8px 14px;"><span>${esc(ex)}</span><button class="red" onclick="window._saasDelCustomExam(${i})" style="padding:2px 9px;font-size:11px;width:auto;">✕</button></div>`).join('')}</div><hr style="border:none;border-top:1.5px dashed #C8A24A;margin:16px 0;"><h3>📊 All Students' Exams & Results (${window._saasExamRows.length})</h3><div class="row theme-filter-bar"><input id="ex-f-q" class="custom-input" placeholder="🔍 Search Student, Roll or Subject..." oninput="window._saasFilterExamRows()"><select id="ex-f-cls" class="custom-select" onchange="window._saasFilterExamRows()"><option value="">All Classes (${clsList.length})</option>${clsList.map(c=>`<option value="${esc(c)}">Class ${esc(c)}</option>`).join('')}</select><select id="ex-f-ex" class="custom-select" onchange="window._saasFilterExamRows()"><option value="">All Exams (${exList.length})</option>${exList.map(e=>`<option value="${esc(e)}">${esc(e)}</option>`).join('')}</select></div><div class="table-wrap"><table><thead><tr><th>Date</th><th>Student</th><th>Class</th><th>Exam</th><th>Marks</th><th>Total</th><th>%</th><th>Manage</th></tr></thead><tbody id="ex-res-tbody"></tbody></table></div></div>`;
  window._saasFilterExamRows();
}
window._saasFilterExamRows=()=>{
  const tb=document.getElementById('ex-res-tbody');if(!tb)return;
  const q=($('#ex-f-q')?.value||'').trim().toLowerCase(),cls=$('#ex-f-cls')?.value||'',ex=$('#ex-f-ex')?.value||'',rows=window._saasExamRows||[];
  const filt=rows.filter(r=>(!cls||r.class===cls)&&(!ex||r.exam===ex)&&(!q||`${r.student_name} ${r.roll} ${r.class} ${r.exam} ${Object.keys(r.marks||{}).join(' ')}`.toLowerCase().includes(q)));
  tb.innerHTML=filt.map(r=>{const mSummary=Object.entries(r.marks||{}).slice(0,4).map(([s,v])=>`${esc(s)}: <b>${v.gained}/${v.total}</b>`).join(' • ')+(Object.keys(r.marks||{}).length>4?' ...':''),gr=calcSaasGrade(r.pct);return `<tr><td>${esc(r.date||'-')}</td><td><b>${esc(r.student_name)}</b>${r.roll&&r.roll!=='-'?`<br><small>Roll: ${esc(r.roll)}</small>`:''}${r.parent_name&&r.parent_name!=='-'?`<br><small>Parent: ${esc(r.parent_name)}</small>`:''}</td><td>${esc(r.class)}</td><td><b>${esc(r.exam)}</b>${r.year?`<br><small>${esc(r.year)}</small>`:''}</td><td><small>${mSummary||'-'}</small></td><td><b>${r.gained} / ${r.total}</b></td><td><span class="badge" style="background:${gr.color};color:#fff;">${r.pct}% (${esc(gr.grade)})</span></td><td><button type="button" class="green btn-xs" onclick="openAdminStudentOptions(${r.student_id})">⚙️ Manage</button></td></tr>`;}).join('')||'<tr><td colspan="8">No student exam records found.</td></tr>';
};
window._saasAddCustomExam=async()=>{const v=($('#ex-new-name')?.value||'').trim();if(!v)return toast('Enter name','error');if(EXAM_OPTIONS.includes(v))return toast('Exists!','error');EXAM_OPTIONS.push(v);await call('PUT','/saas/school-appearance',{exams:[...EXAM_OPTIONS]});await fetchSaasBootstrap(true);toast('✅ Added!');renderAdminExamsManager();};
window._saasDelCustomExam=async i=>{if(EXAM_OPTIONS.length<=1)return toast('Keep at least 1','error');EXAM_OPTIONS.splice(i,1);await call('PUT','/saas/school-appearance',{exams:[...EXAM_OPTIONS]});await fetchSaasBootstrap(true);toast('Removed');renderAdminExamsManager();};

async function injectCountryAttendanceAndTemplateSettings(){
  const card=document.querySelector('#a-body .card');if(!card||card.querySelector('#saas-country-card'))return;
  await fetchSaasBootstrap(true);
  const meta=window._saasState.schoolMeta||{},isDef=(getSchoolSlug()||'default')==='default',div=document.createElement('div');
  div.id='saas-country-card';div.style.cssText='margin-top:26px;padding-top:20px;border-top:1.5px dashed #C8A24A;';
  div.innerHTML=`<h3>⚙️ Attendance System, Stamp, Principal Signature & Print Designs</h3>${!isDef?`<div class="msg info" style="font-size:12px;margin-bottom:12px;">🔒 <b>Plan Locked:</b> Country (<b>${esc(meta.country||'PK')}</b>) • Currency (<b>${esc(meta.currency||'Rs.')}</b>) • Parent Key (<b>${esc(meta.id_label||'Parent CNIC')}</b>)</div>`:''}<div class="row theme-filter-bar"><div><label>🗓️ Attendance Mode</label><select id="sc-att-mode" class="custom-select" onchange="$('#sc-pcount-wrap').style.display=this.value==='period'?'block':'none'"><option value="daily" ${meta.attendance_mode==='daily'?'selected':''}>🌞 1-Time Daily Attendance</option><option value="period" ${meta.attendance_mode==='period'?'selected':''}>🕐 Period-Wise (Period 1..N)</option><option value="subject" ${meta.attendance_mode==='subject'?'selected':''}>📘 Subject-Wise (Per Subject)</option></select></div><div id="sc-pcount-wrap" style="display:${meta.attendance_mode==='period'?'block':'none'};"><label>Periods / Day</label><input id="sc-pcount" type="number" class="custom-input" value="${meta.period_count||8}" min="2" max="15"></div>${isDef?`<div><label>🔑 Parent Login Key Type</label><select id="sc-key-type" class="custom-select" onchange="const k=this.options[this.selectedIndex].text;if(!$('#sc-idlabel').dataset.ed)$('#sc-idlabel').value=k.replace(/^[^\\s]+\\s/,'');">${LOGIN_KEY_TYPES.map(k=>`<option value="${k.id}" ${meta.login_key_type===k.id?'selected':''}>${k.label}</option>`).join('')}</select></div><div><label>Parent Key Label</label><input id="sc-idlabel" class="custom-input" value="${esc(meta.id_label||'Parent CNIC')}" oninput="this.dataset.ed='1'"></div>`:`<input type="hidden" id="sc-key-type" value="${esc(meta.login_key_type||'cnic')}"><input type="hidden" id="sc-idlabel" value="${esc(meta.id_label||'Parent CNIC')}">`}</div><div class="row theme-filter-bar"><div><label>🎓 School Result Design (5 Layouts)</label><div style="display:flex;gap:6px;"><select id="sc-res-tpl" class="custom-select m0">${RESULT_DESIGNS.map(t=>`<option value="${t.id}" ${meta.result_template===t.id?'selected':''}>${t.name}</option>`).join('')}</select><button type="button" class="btn-xs" onclick="window._saasPreviewResultDesign($('#sc-res-tpl').value)">👁️ Preview</button></div></div><div><label>🧾 Voucher / Salary Slip Design (5 Layouts)</label><div style="display:flex;gap:6px;"><select id="sc-vou-tpl" class="custom-select m0">${VOUCHER_DESIGNS.map(t=>`<option value="${t.id}" ${meta.voucher_template===t.id?'selected':''}>${t.name}</option>`).join('')}</select><button type="button" class="btn-xs" onclick="window._saasPreviewVoucherDesign($('#sc-vou-tpl').value)">👁️ Preview</button></div></div></div><div class="row theme-filter-bar"><div><label>🖋️ Official School Stamp Photo (Above Stamp Line)</label><div style="display:flex;gap:8px;align-items:center;"><input id="sc-stamp-file" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;">${meta.stamp_image?`<img src="${meta.stamp_image}" style="height:40px;border:1px solid #C8A24A;border-radius:6px;background:#fff;padding:2px;"><button type="button" class="red btn-xs" onclick="window._saasClearStampOrSig('stamp')">✕</button>`:''}</div></div><div><label>✍️ Principal Signature Image (Above Signature Line)</label><div style="display:flex;gap:8px;align-items:center;"><input id="sc-sig-file" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;">${meta.signature_image?`<img src="${meta.signature_image}" style="height:40px;border:1px solid #C8A24A;border-radius:6px;background:#fff;padding:2px;"><button type="button" class="red btn-xs" onclick="window._saasClearStampOrSig('sig')">✕</button>`:''}</div></div></div>${isDef?`<div class="row theme-filter-bar" style="align-items:center;"><div><label>🌍 Country / Education System</label><select id="sc-sys-type" class="custom-select"><option value="PK_BOARDS" ${meta.system_type==='PK_BOARDS'?'selected':''}>🇵🇰 Pakistan (Matric/FSc)</option><option value="PK_OLEVELS" ${meta.system_type==='PK_OLEVELS'?'selected':''}>🎓 Cambridge O/A-Levels</option><option value="US_K12" ${meta.system_type==='US_K12'?'selected':''}>🇺🇸 USA (K-12)</option><option value="ME_INTL" ${meta.system_type==='ME_INTL'?'selected':''}>🇦🇪 Middle East (UAE/KSA)</option><option value="UK_GCSE" ${meta.system_type==='UK_GCSE'?'selected':''}>🇬🇧 UK (GCSE)</option><option value="IN_CBSE" ${meta.system_type==='IN_CBSE'?'selected':''}>🇮🇳 India (CBSE)</option><option value="CUSTOM" ${meta.system_type==='CUSTOM'?'selected':''}>🌍 Custom</option></select></div><div><label>Currency</label><input id="sc-currency" class="custom-input" value="${esc(meta.currency||'Rs.')}"></div><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="sc-apply-cur"> <span>Apply System Classes / Subjects / Exams</span></label></div>`:`<input type="hidden" id="sc-sys-type" value="${esc(meta.system_type||'PK_BOARDS')}"><input type="hidden" id="sc-currency" value="${esc(meta.currency||'Rs.')}">`}<div class="row theme-filter-bar"><div><label>👑 Principal Name (Login Page)</label><input id="sc-prin-name" class="custom-input" maxlength="80" value="${esc(meta.principal_name||'')}" placeholder="e.g. Principal Tariq Mahmood"></div><div><label>📜 Principal's Words / Message (Shown on Login Page)</label><textarea id="sc-prin-msg" class="custom-input" rows="2" maxlength="320" placeholder="Welcome message from Principal...">${esc(meta.principal_message||'')}</textarea></div></div><button class="green" onclick="window._saasSaveSchoolSystem()">💾 Save All Settings</button>`;
  card.appendChild(div);
}
window._saasPreviewResultDesign=id=>{
  const stamp=getActiveStamp(),sig=getActiveSignature(),sn=window.schoolData?.name||'SchoolField Academy',lg=window.schoolData?.logo||'/icon-192.png';
  const authFooter=(stamp||sig)?`<div class="sh-auth-row">${sig?`<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img"><div class="sh-auth-line">Principal</div></div>`:'<div></div>'}${stamp?`<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img"><div class="sh-auth-line">Official Stamp</div></div>`:'<div></div>'}</div>`:'';
  const headerHtml=id==='modern-dashboard'?`<div class="sh-rtpl-banner"><div style="display:flex;align-items:center;gap:10px;"><img src="${lg}" style="width:48px;height:48px;background:#fff;border-radius:50%;padding:3px;"><div><h2 style="margin:0;color:#fff!important;">${esc(sn)}</h2><div style="font-size:12px;">1st Term Result</div></div></div><div style="text-align:right;"><b>Name: Ali Khan</b><div style="font-size:12px;">Class: 5</div></div></div><div class="sh-kpi-strip"><div class="sh-kpi-box"><small>Obtained</small><b>183</b></div><div class="sh-kpi-box"><small>Total</small><b>200</b></div><div class="sh-kpi-box"><small>Percentage</small><b>91.5%</b></div><div class="sh-kpi-box"><small>Grade</small><b>A+</b></div></div>`:id==='board-transcript'?`<div style="text-align:center;margin-bottom:10px;"><h2 style="margin:0;">${esc(sn)}</h2></div><div class="sh-rtpl-grid"><div><b>Name: Ali Khan</b></div><div><b>Class: 5</b></div><div><b>Exam: 1st Term</b></div><div><b>Date: ${today()}</b></div></div>`:id==='certificate-ribbon'?`<div style="text-align:center;margin-bottom:10px;"><img src="${lg}" style="width:54px;height:54px;border-radius:50%;"><h2 style="margin:4px 0;">${esc(sn)}</h2><div class="sh-ribbon-title">OFFICIAL ACADEMIC ACHIEVEMENT</div><div class="sh-dark-meta">Name: Ali Khan • Class: 5</div><div style="margin-top:6px;"><span class="sh-grade-shield">A+</span></div></div>`:`<div style="text-align:center;margin-bottom:10px;"><img src="${lg}" style="width:52px;height:52px;"><h2 style="margin:4px 0;">${esc(sn)}</h2><div class="sh-dark-meta">1st Term Result • Name: Ali Khan • Class: 5</div></div>`;
  openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;"><h3 class="m0">👁️ Preview Result Design</h3><select class="custom-select m0" style="width:auto;" onchange="window._saasPreviewResultDesign(this.value)">${RESULT_DESIGNS.map(t=>`<option value="${t.id}" ${t.id===id?'selected':''}>${t.name}</option>`).join('')}</select></div><div class="rtpl-${id}" style="margin:10px 0;">${headerHtml}<table><tr><th>Subject</th><th>Gained</th><th>Total</th><th>%</th><th>Grade</th></tr><tr><td>English</td><td>88</td><td>100</td><td>88%</td><td>A</td></tr><tr><td>Maths</td><td>95</td><td>100</td><td>95%</td><td>A+</td></tr></table>${authFooter}</div><div style="display:flex;gap:8px;"><button class="green w-100" onclick="if($('#sc-res-tpl'))$('#sc-res-tpl').value='${id}';this.closest('.modal-overlay').remove();toast('Selected! Click Save All Settings.');">✅ Select This Design</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`,'620px');
};
window._saasPreviewVoucherDesign=id=>{
  const stamp=getActiveStamp(),sig=getActiveSignature(),sn=window.schoolData?.name||'SchoolField Academy',lg=window.schoolData?.logo||'/icon-192.png';
  const authFooter=(stamp||sig)?`<div class="sh-auth-row">${sig?`<div class="sh-auth-box"><img src="${sig}" class="sh-auth-img"><div class="sh-auth-line">Principal</div></div>`:'<div></div>'}${stamp?`<div class="sh-auth-box"><img src="${stamp}" class="sh-auth-img"><div class="sh-auth-line">Official Stamp</div></div>`:'<div></div>'}</div>`:'';
  openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;"><h3 class="m0">👁️ Preview Voucher Design</h3><select class="custom-select m0" style="width:auto;" onchange="window._saasPreviewVoucherDesign(this.value)">${VOUCHER_DESIGNS.map(t=>`<option value="${t.id}" ${t.id===id?'selected':''}>${t.name}</option>`).join('')}</select></div><div class="vtpl-${id}" style="margin:10px 0;"><div class="receipt-box"><div class="receipt-header">${id==='modern-invoice'?`<div><h2>${esc(sn)}</h2><p>OFFICIAL FEE INVOICE</p></div><img src="${lg}">`:`<img src="${lg}"><h2>${esc(sn)}</h2><p>OFFICIAL FEE RECEIPT</p>`}</div><div class="receipt-body"><div class="receipt-row"><span>Student</span><span>Ali Khan (Class 5)</span></div><div class="receipt-row"><span>Month</span><span>December 2026</span></div><div class="receipt-row"><span>Amount</span><span>${esc(getActiveCurrency())} 4,500</span></div>${id==='modern-invoice'?`<div class="sh-v-total"><span>Total Paid</span><span>${esc(getActiveCurrency())} 4,500</span></div>`:''}${authFooter}</div></div></div><div style="display:flex;gap:8px;"><button class="green w-100" onclick="if($('#sc-vou-tpl'))$('#sc-vou-tpl').value='${id}';this.closest('.modal-overlay').remove();toast('Selected! Click Save All Settings.');">✅ Select This Design</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`,'580px');
};
window._saasClearStampOrSig=async what=>{await call('PUT','/saas/school-appearance',what==='stamp'?{stamp_image:''}:{signature_image:''});await fetchSaasBootstrap(true);toast('Removed');$('#saas-country-card')?.remove();injectCountryAttendanceAndTemplateSettings();};
window._saasSaveSchoolSystem=async()=>{
  const apply_curriculum=!!$('#sc-apply-cur')?.checked,sf=$('#sc-stamp-file')?.files?.[0],sgf=$('#sc-sig-file')?.files?.[0];
  let stamp_image,signature_image;
  if(sf){if(sf.size>3*1024*1024)return toast('Stamp under 3MB','error');stamp_image=await readLogoDataUrl(sf);}
  if(sgf){if(sgf.size>3*1024*1024)return toast('Signature under 3MB','error');signature_image=await readLogoDataUrl(sgf);}
  await call('PUT','/saas/school-appearance',{attendance_mode:$('#sc-att-mode').value,period_count:Number($('#sc-pcount')?.value)||8,login_key_type:$('#sc-key-type').value,id_label:$('#sc-idlabel').value.trim(),result_template:$('#sc-res-tpl').value,voucher_template:$('#sc-vou-tpl').value,stamp_image,signature_image,currency:$('#sc-currency').value.trim(),system_type:$('#sc-sys-type').value,apply_curriculum,principal_name:$('#sc-prin-name')?.value?.trim()??'',principal_message:$('#sc-prin-msg')?.value?.trim()??''});
  try{localStorage.removeItem('schoolhub_boot_cache');}catch(e){}
  await fetchSaasBootstrap(true);if(apply_curriculum&&typeof loadAllSubjects==='function')await loadAllSubjects();
  document.getElementById('default-board-bar')?.remove();renderTopBars();localizeVisibleUi();
  toast('✅ All Settings Saved & Updated Live!');
};

function calcAmtClient(p,cycle){const base=Number(p?.price)||4000;if(cycle==='5years')return Number(p?.five_year_price)||base*50;if(cycle==='yearly')return Number(p?.yearly_price)||base*11;if(cycle==='6months')return Number(p?.six_month_price)||base*6;return base;}
function getCycleOffBadge(p,cy){const tm=cy==='5years'?60:(cy==='yearly'?12:(cy==='6months'?6:1));if(tm<=1)return '';const p1=Number(p?.price)||0,amt=Number(calcAmtClient(p,cy))||0;if(p1<=0||amt>=p1*tm)return '';const mOff=Number(((p1*tm-amt)/p1).toFixed(1));return mOff>0?`🎁 ${mOff} Month${mOff===1?'':'s'} Off`:'';}function buildDynamicMethodsHtml(methods,priceObj,slug,refCode,cycle='monthly'){
  const planAmt=calcAmtClient(priceObj,cycle),isRenew=!!(refCode||(window._lastAdminBillingData?.school?.slug&&slug===window._lastAdminBillingData.school.slug)),setupAmt=isRenew?0:(Number(priceObj?.setup_fee)||0),amt=planAmt+setupAmt,mode=priceObj?.checkout_mode||'both',cLabel=cycle==='5years'?'5 Years':(cycle==='yearly'?'1 Year':(cycle==='6months'?'6 Months':'1 Month'));
  let h=`<div class="msg info" style="font-size:13px;margin-bottom:10px;"><b>Payable Amount:</b> ${esc(priceObj?.currency||'$')} ${Number(amt).toLocaleString()} (${cLabel}${setupAmt>0?` incl. ${esc(priceObj?.currency||'$')} ${setupAmt.toLocaleString()} Install Fee`:''} • Mode: ${esc(mode.toUpperCase())})</div>`;
  if(mode!=='manual'){
    const polarUrl=(cycle==='yearly'?priceObj?.polar_yearly_url:cycle==='6months'?priceObj?.polar_6m_url:priceObj?.polar_url)||priceObj?.polar_url||'';
    const paddleUrl=(cycle==='yearly'?priceObj?.paddle_yearly_url:cycle==='6months'?priceObj?.paddle_6m_url:priceObj?.paddle_url)||priceObj?.paddle_url||'';
    if(polarUrl)h+=`<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 Auto Card Checkout (Polar.sh)</b><div style="font-size:12px;color:#64748b;margin:4px 0 8px;">Auto-activates & builds Android APK!</div><a href="${esc(polarUrl+(polarUrl.includes('?')?'&':'?')+`metadata[school_slug]=${encodeURIComponent(slug||'')}&metadata[ref_code]=${encodeURIComponent(refCode||'')}&metadata[billing_cycle]=${cycle}`)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically via Polar</a></div>`;
    if(paddleUrl)h+=`<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 Auto Card / PayPal (Paddle)</b><div style="font-size:12px;color:#64748b;margin:4px 0 8px;">Instant automated checkout!</div><a href="${esc(paddleUrl)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;">💳 Pay Automatically via Paddle</a></div>`;
  }
  (methods||[]).forEach(m=>{const fields=Array.isArray(m.fields)?m.fields:[];if(m.checkout_url)h+=`<div class="doc-card" style="display:block;border-color:#16a34a;"><b>💳 ${esc(m.title)}</b>${fields.map(f=>`<div style="font-size:12px;"><b>${esc(f.label)}:</b> ${esc(f.value)}</div>`).join('')}<a href="${esc(m.checkout_url+(m.checkout_url.includes('?')?'&':'?')+`metadata[school_slug]=${encodeURIComponent(slug||'')}&metadata[ref_code]=${encodeURIComponent(refCode||'')}&metadata[billing_cycle]=${cycle}`)}" target="_blank" rel="noopener" class="share-btn wa" style="text-decoration:none;margin-top:6px;">Pay via ${esc(m.title)} →</a></div>`;else h+=`<div class="doc-card" style="display:block;"><b>🏦 ${esc(m.title)}</b>${fields.map(f=>`<div style="font-size:12.5px;margin-top:3px;"><b>${esc(f.label)}:</b> <code>${esc(f.value)}</code></div>`).join('')}</div>`;});
  h+=`<div class="msg info" style="font-size:12px;background:#EEF6F0;border:1px solid #16a34a;">💬 <b>Important:</b> After completing any package payment, please chat with our company WhatsApp at <a href="https://wa.me/923360905180" target="_blank" style="color:#19472F;font-weight:800;">+923360905180</a> for instant verification.</div>`;
  return h;
}
function planStatusBadge(p,todayStr){
  const st=p.status||'active',exp=String(p.next_due_after||'').slice(0,10);
  if(st==='unsubscribed')return '<span class="badge lock">🚫 Unsubscribed</span>';
  if(exp&&exp<todayStr)return '<span class="badge leave">⌛ Completed</span>';
  return '<span class="badge ok">✅ Active Running</span>';
}

async function renderAdminAppBilling(){
  const b=$('#a-body');b.innerHTML='<div class="card">Loading App & Payment History...</div>';
  try{
    const d=await call('GET','/saas/school-billing-apk'),sc=d.school,p6=calcAmtClient(d.pricing,'6months'),yPrice=calcAmtClient(d.pricing,'yearly'),paidHistory=d.paidHistory||[],activePlans=d.activePlans||[],todayStr=today();
    window._lastAdminBillingData=d;
    const activeBanner=activePlans.length
      ?`<div class="doc-card" style="display:block;background:#EEF6F0;border-color:#16a34a;margin:12px 0;"><b>🟢 Active Running Plans (${activePlans.length}) — Portal Valid Until ${esc((sc.next_due_date||'-').slice(0,10))}</b><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-top:8px;">${activePlans.map(p=>{const days=Math.max(0,Math.ceil((new Date(p.next_due_after)-new Date(todayStr))/86400000));return `<div style="background:#fff;border:1px solid #BBF7D0;border-radius:10px;padding:8px 10px;font-size:12px;"><b>${esc(p.month)} ${esc(p.year)}</b> <span class="badge ok">Running</span><br>Amount: <b>${esc(sc.currency)} ${p.amount}</b> • Start: ${esc(p.paid_date)}<br>Expires: <b>${esc(p.next_due_after)}</b> (${days}d left)</div>`;}).join('')}</div></div>`
      :`<div class="msg lock" style="margin:12px 0;">⚠️ No active running plan found (Current status: <b>${esc(sc.plan_status)}</b>). Renew below to keep uninterrupted SchoolField Cloud access.</div>`;

    b.innerHTML=`<div class="card"><h2>📱 My School Android App (APK), QR Code & Subscription</h2><div class="stat-summary-bar"><div class="stat-chip"><small>Portal ID</small><b>${esc(sc.slug)}</b></div><div class="stat-chip"><small>Reference Code</small><b>${esc(sc.ref_code||sc.slug)}</b></div><div class="stat-chip"><small>Status</small><b>${esc(sc.plan_status)} (${esc(sc.plan_cycle||'monthly')})</b></div><div class="stat-chip"><small>Valid Until</small><b>${esc((sc.next_due_date||sc.trial_ends_at||'-').slice(0,10))}</b></div></div>${activeBanner}<div class="doc-card" style="border-color:var(--gold-primary);"><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;"><img src="${d.apk.qrPreviewUrl}" style="width:92px;height:92px;border-radius:10px;border:1.5px solid #C8A24A;background:#fff;padding:4px;"><div><b>📲 Android App: ${d.apk.status==='ready'?'<span class="badge ok">✅ Ready!</span>':d.apk.status==='building'?'<span class="badge leave">⏳ Building...</span>':'<span class="badge lock">🔒 Paid Only</span>'}</b><div style="font-size:12px;color:#64748b;margin-top:4px;">Portal Link: <b>${location.origin}/?school=${esc(sc.slug)}</b></div></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;">${d.apk.status==='ready'?`<a href="${d.apk.downloadUrl}" target="_blank" class="share-btn wa" style="text-decoration:none;">⬇️ Download .APK</a>`:''}<a href="${d.apk.qrDownloadUrl}" download="${esc(sc.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ QR PNG</a><button class="gray btn-xs" onclick="aTab('AppBilling')">🔄 Refresh</button></div></div><h3 style="margin-top:18px;">📜 My Complete Bought Plans & History (${paidHistory.length})</h3><div class="table-wrap"><table><tr><th>#</th><th>Start Date</th><th>Plan</th><th>Amount</th><th>Method</th><th>Ref / Details</th><th>End Date</th><th>Status</th><th>Receipt</th></tr>${paidHistory.map((p,i)=>`<tr><td>${i+1}</td><td>${esc(p.paid_date)}</td><td><b>${esc(p.month)} ${esc(p.year)}</b></td><td><b>${esc(sc.currency)} ${p.amount}</b></td><td>${esc(p.method)}</td><td><small>${esc(p.note||'-')}</small></td><td><b>${esc(p.next_due_after||'-')}</b></td><td>${planStatusBadge(p,todayStr)}</td><td><button class="btn-xs" onclick="window._saasPrintSubInvoice(${i})">🧾 Receipt</button></td></tr>`).join('')||'<tr><td colspan="9">No approved payments yet.</td></tr>'}</table></div><div class="msg info" style="font-size:12.5px;margin:12px 0;">🎓 <b>Students Usage:</b> <b>${sc.student_count||0}</b> / <b>${Number(sc.max_students)>0?sc.max_students:'Unlimited'}</b> ${sc.tier_name?`(${esc(sc.tier_name)})`:''}</div><h3 style="margin-top:18px;">💳 Renew / Upgrade Student Plan</h3><div class="row theme-filter-bar"><div><label>Student Plan</label><select id="app-bill-tier" class="custom-select" onchange="window._saasRefreshAdminBillingBox()">${(d.tiers||[d.pricing]).map(t=>`<option value="${esc(t.id||'t1')}">${esc(t.name||'Standard')} (${Number(t.max_students)>0?`Max ${t.max_students}`:'Unlimited'}) — ${esc(d.pricing.currency)} ${t.price}/mo</option>`).join('')}</select></div><div><label>Billing Cycle</label><select id="app-bill-cycle" class="custom-select" onchange="window._saasRefreshAdminBillingBox()"><option value="monthly">1 Month</option><option value="6months">6 Months</option><option value="yearly">1 Year</option><option value="5years">5 Years</option></select></div></div><div id="admin-pay-details-box">${buildDynamicMethodsHtml(d.methods,d.pricing,sc.slug,sc.ref_code||'','monthly')}</div><div class="doc-card" style="display:block;"><b>Submit Renewal Payment + Screenshot</b><div class="row theme-filter-bar" style="margin-top:10px;"><select id="pay-method" class="custom-select">${(d.methods||[]).map(m=>`<option>${esc(m.title)}</option>`).join('')||'<option>Transfer</option>'}</select><input id="pay-trx" class="custom-input" placeholder="Transaction ID / Reference #"><input id="pay-proof" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input" title="Payment Screenshot"><input id="pay-note" class="custom-input" placeholder="Sender Name / Note"></div><button class="green" onclick="window._saasSubmitPay()">📤 Submit Renewal</button></div><h3 style="margin-top:16px;">⏳ Renewal Requests (${d.requests.length})</h3><div class="table-wrap"><table><tr><th>Date</th><th>Plan</th><th>Method</th><th>Amount</th><th>Trx ID</th><th>Status</th></tr>${d.requests.map(r=>`<tr><td>${esc((r.created_at||'').slice(0,10))}</td><td>${esc(r.billing_cycle||'monthly')}</td><td>${esc(r.method)}</td><td>${esc(r.currency)} ${r.amount}</td><td>${esc(r.trx_id)}</td><td><span class="badge ${r.status==='approved'?'ok':r.status==='rejected'?'lock':'leave'}">${esc(r.status)}</span></td></tr>`).join('')||'<tr><td colspan="6">None</td></tr>'}</table></div></div>`;
  }catch(e){b.innerHTML='<div class="card msg error">Failed to load billing.</div>';}
}
window._saasPrintSubInvoice=(idx,fromSa=false)=>{
  const p=fromSa?window._saOverviewData?.allPayments?.[idx]:window._lastAdminBillingData?.paidHistory?.[idx];
  const sc=fromSa?{name:p?.school_name,slug:'',currency:''}:window._lastAdminBillingData?.school,logo=window._lastAdminBillingData?.brandLogo||'/icon-192.png';
  if(!p||!sc)return;
  openModalBox(`<div id="print-sub-inv" style="width:100%;display:flex;justify-content:center;"><div class="receipt-box" style="margin:0 auto!important;width:100%;max-width:460px;"><div class="receipt-watermark" style="background-image:url('${logo}')"></div><div class="receipt-header"><img src="${logo}" alt="SchoolField"><h2>SchoolField Cloud</h2><p>SUBSCRIPTION PAYMENT RECEIPT</p></div><div class="receipt-body"><div class="receipt-row"><span>School</span><span>${esc(sc.name)}${sc.slug?` (${esc(sc.slug)})`:''}</span></div><div class="receipt-row"><span>Plan</span><span>${esc(p.month)} ${esc(p.year)}</span></div><div class="receipt-row"><span>Status</span><span>${esc((p.status||'active').toUpperCase())}</span></div><div class="receipt-row"><span>Amount</span><span>${esc(sc.currency||'')} ${p.amount}</span></div><div class="receipt-row"><span>Method</span><span>${esc(p.method)}</span></div><div class="receipt-row"><span>Start Date</span><span>${esc(p.paid_date)}</span></div><div class="receipt-row"><span>End Date</span><span>${esc(p.next_due_after||'-')}</span></div><div class="receipt-row"><span>Reference</span><span>${esc(p.note||'-')}</span></div><div class="sh-auth-row"><div></div><div class="sh-auth-box">${SCHOOLFIELD_STAMP_SVG}<div class="sh-auth-line">SchoolField Stamp</div></div></div></div><div class="receipt-footer">Official SchoolField Cloud Subscription Receipt</div></div></div><div style="text-align:center;margin-top:14px;display:flex;gap:8px;justify-content:center;"><button class="green btn-xs" onclick="printElement('print-sub-inv')">🖨️ Print Receipt</button><button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`,'560px');
};
window._saasRefreshAdminBillingBox=()=>{const d=window._lastAdminBillingData;if(!d||!$('#admin-pay-details-box'))return;const tid=$('#app-bill-tier')?.value||'',tr=(d.tiers||[]).find(x=>x.id===tid)||d.pricing;const pObj={...d.pricing,...tr};$('#admin-pay-details-box').innerHTML=buildDynamicMethodsHtml(d.methods,pObj,d.school.slug,d.school.ref_code||'',$('#app-bill-cycle')?.value||'monthly');};
window._saasSubmitPay=async()=>{
  const method=$('#pay-method').value,trx_id=$('#pay-trx').value.trim(),file=$('#pay-proof')?.files?.[0],pmLow=method.toLowerCase(),isAuto=pmLow.includes('polar')||pmLow.includes('paddle')||pmLow.includes('card');
  if(!isAuto&&!trx_id)return toast('Enter Transaction ID','error');
  if(!isAuto&&!file)return toast('Payment Screenshot is required!','error');
  let proof_image='';if(file){if(file.size>3*1024*1024)return toast('Max 3MB','error');proof_image=await readLogoDataUrl(file);}
  await call('POST','/saas/payment-submit',{billing_cycle:$('#app-bill-cycle')?.value||'monthly',tier_id:$('#app-bill-tier')?.value||'',method,trx_id,proof_image,note:$('#pay-note').value.trim()});
  toast('✅ Renewal Submitted!');renderAdminAppBilling();
};
window._saasExportAllNotifications=async(fmt='excel')=>{
  try{
    const d=$('#notif-date')?.value||'',q=$('#notif-q')?.value||'';
    const res=await call('GET',`/saas/notifications-export?date=${encodeURIComponent(d)}&q=${encodeURIComponent(q)}&tz=${new Date().getTimezoneOffset()}`);
    const rows=res.rows||[];if(!rows.length)return toast('No notifications to export','info');
    const sfUnesc=v=>String(v||'').replace(/&amp;/gi,'&').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/&quot;/gi,'"').replace(/&#39;|&#039;/gi,"'");
    const sn=sfUnesc(window.schoolData?.name||'SchoolField'),fname=`${sn.replace(/[^a-z0-9]+/gi,'_')}_Full_Notifications_${today()}`;
    let blob,ext;
    if(fmt==='txt'){
      blob=new Blob([`${sn} - FULL AUDIT NOTIFICATIONS\nExported: ${today()} | Total: ${rows.length}\n${'='.repeat(60)}\n`+rows.map((r,i)=>`#${i+1} [${r.date||'-'}] ${sfUnesc(r.actor_name||'-')}: ${sfUnesc(r.message||'')}`).join('\n')],{type:'text/plain;charset=utf-8'});ext='txt';
    }else if(fmt==='word'){
      blob=new Blob(['\uFEFF',`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid #999;padding:6px;font-size:12px;}th{background:#19472F;color:#fff;}</style></head><body><h2>${esc(sn)} — Complete Notifications (${rows.length})</h2><table><tr><th>#</th><th>Date & Time</th><th>Actor</th><th>Full Details</th></tr>${rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.date||'-')}</td><td><b>${esc(sfUnesc(r.actor_name||'-'))}</b></td><td>${esc(sfUnesc(r.message||''))}</td></tr>`).join('')}</table></body></html>`],{type:'application/msword'});ext='doc';
    }else{
      blob=new Blob(['\uFEFF',`<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"></head><body><table border="1"><tr><th>#</th><th>Date & Time</th><th>Actor</th><th>Full Details</th></tr>${rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.date||'-')}</td><td><b>${esc(sfUnesc(r.actor_name||'-'))}</b></td><td>${esc(sfUnesc(r.message||''))}</td></tr>`).join('')}</table></body></html>`],{type:'application/vnd.ms-excel'});ext='xls';
    }
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`${fname}.${ext}`;document.body.appendChild(a);a.click();a.remove();
  }catch(e){}
};
if(typeof window.loadNotifications==='function'){
  window.loadNotifications=async function(append=false){
    const d=$('#notif-date')?.value||'',offset=append?(window._allNotifications?.length||0):0;
    try{const res=await call('GET',`/saas/notifications-paged?offset=${offset}`+(d?`&date=${encodeURIComponent(d)}&tz=${new Date().getTimezoneOffset()}`:'')),rows=res.rows||[];window._allNotifications=append?[...(window._allNotifications||[]),...rows]:rows;filterNotificationsUI();const box=$('#notif-list');if(box)box.innerHTML=`<div class="msg info" style="font-size:12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;"><span>⚡ Auto-clear: <b>${res.retentionDays||30} days</b></span><div style="display:flex;gap:5px;flex-wrap:wrap;"><button type="button" class="green btn-xs" onclick="window._saasExportAllNotifications('excel')">📊 Full Excel</button><button type="button" class="btn-xs" onclick="window._saasExportAllNotifications('word')">📄 Full Word</button><button type="button" class="gray btn-xs" onclick="window._saasExportAllNotifications('txt')">📝 Full Notepad</button></div></div>`+box.innerHTML+(rows.length>=40?`<div style="text-align:center;margin-top:10px;"><button class="gray btn-xs" onclick="loadNotifications(true)">⬇️ Load 40 Older</button></div>`:'');}catch(e){}
  };
}
async function renderSuperAdminCardHub(){
  const b=$('#sa-body');if(!b)return;
  const items=Array.from(document.querySelectorAll('.sidebar-menu .sidebar-item')),al=window._saasState.alerts;
  let cardsHtml='';
  items.forEach((el,idx)=>{
    if(el.dataset.saDashTab==='1'||el.dataset.saasNotifBtn==='1'||el.textContent.toLowerCase().includes('logout'))return;
    const raw=el.childNodes[0]?.textContent?.trim()||el.textContent.trim(),parts=raw.split(' '),icon=parts[0]||'📌',label=parts.slice(1).join(' ')||raw;
    const badgeHtml=el.dataset.saOverview==='1'?`<span class="pc-hub-badge" id="hub-badge-SaApprovals" style="display:${al.pendingApprovals?'inline-block':'none'}">${al.pendingApprovals||''}</span>`:el.dataset.saSupport==='1'?`<span class="pc-hub-badge" id="hub-badge-SaSupport" style="display:${al.unreadSupport?'inline-block':'none'}">${al.unreadSupport||''}</span>`:'';
    cardsHtml+=`<div class="pc-hub-card" onclick="window._saasOpenHubCard(${idx})">${badgeHtml}<div class="pc-hub-icon">${esc(icon)}</div><div class="pc-hub-title">${esc(label)}</div></div>`;
  });
  b.innerHTML=`<div class="sa-hero-head"><div><h2>🛡️ SuperAdmin Executive Command Hub</h2><small>Click any module card to manage Schools, Bought Plans, Data & Chats, Gateways & APKs</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" class="green btn-xs" onclick="saTab('SaasSearch')">🔍 Global Search</button><button type="button" class="btn-xs" onclick="window._saOpenPaymentScheduleModal()">📅 Due Dates &amp; Plans</button><button type="button" class="btn-xs" onclick="window._saOpenPaymentScheduleModal()">📅 Due Dates &amp; Plans</button><button type="button" class="btn-xs" onclick="saTab('SaasDataManager')">🗂️ School Data &amp; Chats</button></div></div><div class="card"><div class="kpi-grid" id="sa-hub-kpis"><div class="kpi-card"><small>⏳ Pending Approvals</small><b>${al.pendingApprovals||0}</b></div><div class="kpi-card"><small>🤖 Unread Support</small><b>${al.unreadSupport||0}</b></div></div><h3 style="margin:6px 0 12px;">🧩 SuperAdmin Modules</h3><div class="pc-hub-grid">${cardsHtml}</div></div>`;
  const ov=await call('GET','/saas/superadmin/overview',undefined,true).catch(()=>null),kp=document.getElementById('sa-hub-kpis');
  if(ov&&kp){const pc=(ov.pendingSignups?.length||0)+(ov.renewalRequests?.length||0);kp.innerHTML=`<div class="kpi-card"><small>⏳ Pending Approvals</small><b style="color:#d97706;">${pc}</b><small>${ov.pendingSignups?.length||0} Signups / ${ov.renewalRequests?.length||0} Renewals</small></div><div class="kpi-card"><small>💎 Managed Schools</small><b style="color:#16a34a;">${ov.paidSchools?.length||0}</b><small>${ov.trialSchools?.length||0} Active Trials</small></div><div class="kpi-card"><small>📜 Purchase Records</small><b>${ov.allPayments?.length||0}</b><small>All-time SaaS Orders</small></div><div class="kpi-card"><small>🤖 Unread Support</small><b style="color:#dc2626;">${window._saasState.alerts.unreadSupport||0}</b><small>Live School & Visitor Chats</small></div>`;}
}

function enhanceSuperAdmin(){
  if(!sess||sess.role!=='SuperAdmin')return;
  const menu=document.querySelector('.sidebar-menu');if(!menu)return;
  if(!menu.querySelector('[data-sa-dash-tab="1"]')){const h=document.createElement('div');h.className='sidebar-item';h.setAttribute('data-sa-dash-tab','1');h.innerHTML='🏠 SuperAdmin Hub';h.onclick=()=>saTab('SaasHub',h);menu.insertBefore(h,menu.firstChild);}
  const addM=(attr,lbl,tab)=>{if(!menu.querySelector(`[${attr}="1"]`)){const b=document.createElement('div');b.className='sidebar-item';b.setAttribute(attr,'1');b.innerHTML=lbl;b.onclick=()=>saTab(tab,b);menu.insertBefore(b,menu.lastElementChild);}};
  addM('data-sa-search','🔍 Global User & Pass Search','SaasSearch');
  addM('data-sa-overview','🚀 Schools, Plans & Approvals <span class="chat-unread-pill" id="sa-approvals-badge" style="display:none;"></span>','SaasOverview');
  addM('data-sa-data','🗂️ School Data & Chats','SaasDataManager');
  addM('data-sa-support','🤖 Support Chats <span class="chat-unread-pill" id="sa-support-unread-badge" style="display:none;"></span>','SaasSupportChats');
  addM('data-sa-paycfg','💳 Gateways & Country Modes','SaasPayments');
  addM('data-sa-media','🎬 Landing Media (Video/Img)','SaasMedia');
  addM('data-sa-branches','🏢 Branch Network & HQ','SaasBranches');
  addM('data-sa-classes','🏫 Classes & Upgrades','SaasClasses');
  addM('data-sa-boards','📚 Boards & Default Test','SaasBoards');
  addM('data-sa-sales','💼 Sales Team & Commission','SaasSalesTeam');
  addM('data-sa-pnl','📈 Profit & Loss Ledger','SaasProfitLoss');
  addSidebarNotifBtn(menu);
  const main=document.querySelector('.main-content');
  if(main&&!document.getElementById('sa-pc-topbar')){
    const curT=localStorage.getItem(getThemeKey())||'emerald',curL=getActivePcLook(),tb=document.createElement('div');tb.id='sa-pc-topbar';tb.className='no-print';
    tb.innerHTML=`<div style="display:flex;align-items:center;gap:12px;">🛡️<div><b style="font-size:16px;color:#F5DF98;">SchoolField SuperAdmin</b><div style="font-size:11.5px;opacity:.9;">👑 ${esc(getActorName())}</div></div></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;position:relative;"><button type="button" class="btn-xs" data-saas-notif-btn="1" onclick="window._saasEnableNotifications()">${getNotifLabel()}</button><select class="custom-select m0" style="width:auto;padding:6px 28px 6px 10px;font-size:12px;" onchange="applyPcHubLook(this.value);">${PC_HUB_LOOKS.map(l=>`<option value="${l.id}" ${l.id===curL?'selected':''}>${l.name}</option>`).join('')}</select><button type="button" class="pc-theme-btn btn-xs" onclick="window._saasTogglePcTheme(event,'saPcThemeMenu')">🎨 Theme ▾</button><div class="pc-theme-menu" id="saPcThemeMenu">${(typeof THEME_LIST!=='undefined'?THEME_LIST:[]).map(t=>`<button type="button" class="theme-option ${curT===t.id?'active':''}" data-set-theme="${t.id}" onclick="applyTheme('${t.id}');document.getElementById('saPcThemeMenu').classList.remove('open');"><span class="theme-dot" style="background:${t.grad};"></span>${t.name}</button>`).join('')}</div><button class="green btn-xs" onclick="saTab('SaasHub',document.querySelector('[data-sa-dash-tab]'))">🏠 All Modules</button><button class="gray btn-xs" onclick="logout()">Logout</button></div>`;
    main.insertBefore(tb,main.firstChild);
  }
  refreshNotifButtons();
  if(!window._shSaPushDone){window._shSaPushDone=true;subscribePushInBackground(true);}
  const saBodyEl=document.getElementById('sa-body');
  if(window.innerWidth>=993&&!new URLSearchParams(location.search).get('tab')&&!window._saManualTab&&!window._saHubOpenedOnce&&saBodyEl&&saBodyEl.children.length>0&&!document.getElementById('sa-hub-kpis')){
    window._saHubOpenedOnce=true;
    setTimeout(()=>{if(!window._saManualTab)saTab('SaasHub',document.querySelector('[data-sa-dash-tab="1"]'),true);},50);
  }
  document.querySelectorAll('#sa-body table tr').forEach(tr=>{
    const delBtn=tr.querySelector('button[onclick*="toggleSchoolStatus"]');
    if(delBtn&&!tr.querySelector('[data-sa-apk-btn="1"]')){
      const m=(delBtn.getAttribute('onclick')||'').match(/toggleSchoolStatus\((\d+)/);
      if(m){
        const mg=document.createElement('button');mg.className='green btn-xs';mg.dataset.saApkBtn='1';mg.textContent='⚙️ Plans';mg.onclick=()=>window._saManageSchoolModal(m[1]);delBtn.parentElement.appendChild(mg);
        const dt=document.createElement('button');dt.className='btn-xs';dt.textContent='🗂️ Data';dt.onclick=()=>window._saOpenSchoolDataStats(m[1]);delBtn.parentElement.appendChild(dt);
        const ub=document.createElement('button');ub.className='red btn-xs';ub.textContent='🚫 Unsub';ub.onclick=()=>window._saDirectUnsubscribe(m[1],tr.children[0]?.textContent?.trim()||'School');delBtn.parentElement.appendChild(ub);
        const ab=document.createElement('button');ab.className='btn-xs';ab.textContent='📱 APK';ab.onclick=async()=>{toast('Starting APK...','info');try{toast((await call('POST',`/saas/superadmin/school/${m[1]}/build-apk`)).message);}catch(e){}};delBtn.parentElement.appendChild(ab);
      }
    }
  });
}

if(typeof window.superAdminPanel==='function'&&!window._saPanelWrapped){
  window._saPanelWrapped=true;
  const _origSaP=window.superAdminPanel;
  window.superAdminPanel=async function(){
    window._saManualTab=false;window._saHubOpenedOnce=false;
    await _origSaP();enhanceSuperAdmin();pollPortalAlerts();
    if(!new URLSearchParams(location.search).get('tab')&&window.innerWidth>=993){const h=document.querySelector('[data-sa-dash-tab="1"]');if(h){window._saHubOpenedOnce=true;saTab('SaasHub',h,true);}}
  };
}
const _origSaTab=window.saTab;
window.saTab=async function(name,el,_isAuto=false){
  window._saasCurrentSaTab=name;
  if(!_isAuto&&name!=='SaasHub')window._saManualTab=true;
  pushNav(()=>window.saTab(name));
  if(name==='SaasHub'){$$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');return renderSuperAdminCardHub();}
  const backBarHtml=`<div class="no-print sa-pc-back" style="margin-bottom:10px;"><button type="button" class="gray btn-xs" onclick="saTab('SaasHub',document.querySelector('[data-sa-dash-tab]'))">← Back to All SuperAdmin Modules</button></div>`;
  if(['SaasSearch','SaasOverview','SaasDataManager','SaasSupportChats','SaasPayments','SaasMedia','SaasBranches','SaasClasses','SaasBoards','SaasSalesTeam','SaasProfitLoss'].includes(name)){
    $$('.sidebar-item').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');
    if(name==='SaasSearch')await renderSaasGlobalSearch();
    else if(name==='SaasOverview')await renderSaasOverview();
    else if(name==='SaasDataManager')await renderSaasDataManager();
    else if(name==='SaasSupportChats')await renderSaasSupportChats();
    else if(name==='SaasPayments')await renderSaasPaymentsConfig();
    else if(name==='SaasMedia')await renderSaasMediaManager();
    else if(name==='SaasBranches')await renderSaasBranchesManager();
    else if(name==='SaasClasses')await renderSaasClassManager();
    else if(name==='SaasBoards')await renderSaasBoardsAndDemo();
    else if(name==='SaasSalesTeam')await renderSaasSalesTeam();
    else if(name==='SaasProfitLoss')await renderSaasProfitLoss();
    if($('#sa-body')&&!$('#sa-body .sa-pc-back'))$('#sa-body').insertAdjacentHTML('afterbegin',backBarHtml);
    return;
  }
  const r=await _origSaTab(name,el);
  if($('#sa-body')&&!$('#sa-body .sa-pc-back'))$('#sa-body').insertAdjacentHTML('afterbegin',backBarHtml);
  setTimeout(enhanceSuperAdmin,60);return r;
};

function formatBytes(bytes){const b=Number(bytes)||0;if(b<1024)return b+' B';if(b<1048576)return(b/1024).toFixed(1)+' KB';return(b/1048576).toFixed(2)+' MB';}
function renderPlanRowActions(schoolId,p,label){
  const isAct=(p.status||'active')==='active',sd=String(p.paid_date||'').slice(0,10),ed=String(p.next_due_after||'').slice(0,10);
  return `<div style="display:flex;gap:4px;flex-wrap:wrap;">${isAct?`<button type="button" class="red btn-xs" onclick="window._saUnsubscribeSinglePlan(${schoolId},${p.id},'${esc(label)}')">🚫 Unsub</button>`:`<button type="button" class="green btn-xs" onclick="window._saReactivateSinglePlan(${schoolId},${p.id},'${esc(label)}')">🔄 Reactivate</button>`}<button type="button" class="btn-xs" onclick="window._saEditPlanDatesModal(${schoolId},${p.id},'${esc(sd)}','${esc(ed)}','${esc(label)}')">✏️ Dates</button></div>`;
}
window._saEditPlanDatesModal=(sid,pid,sd,ed,lbl)=>{openModalBox(`<h3 style="margin-top:0;">✏️ Edit Plan Start & End Date</h3><p style="font-size:12.5px;color:#64748b;">${esc(lbl)} (Plan #${pid})</p><label>Start Date (YYYY-MM-DD)</label><input id="epd-start" type="date" class="custom-input" value="${esc(sd)}"><label>End Date (YYYY-MM-DD)</label><input id="epd-end" type="date" class="custom-input" value="${esc(ed)}"><button class="green w-100" onclick="window._saSavePlanDates(${sid},${pid})">💾 Save Dates</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>`,'420px');};
window._saSavePlanDates=async(sid,pid)=>{const paid_date=$('#epd-start')?.value,next_due_after=$('#epd-end')?.value;if(!paid_date||!next_due_after)return toast('Select both dates','error');const r=await call('PUT',`/saas/superadmin/school/${sid}/plan/${pid}/dates`,{paid_date,next_due_after});$('.modal-overlay')?.remove();toast(r.message||'Updated!');if($('#sa-ov-body'))await renderSaasOverview('paid');if($('#sa-dm-body'))await window._saLoadSchoolDataStats(sid);};
window._saReactivateSinglePlan=(sid,pid,lbl)=>{confirmModal('Reactivate Plan',`Reactivate "${lbl}"?`,async()=>{const r=await call('POST',`/saas/superadmin/school/${sid}/plan/${pid}/reactivate`,{});toast(r.message||'Reactivated!');if($('#sa-ov-body'))await renderSaasOverview('paid');if($('#sa-dm-body'))await window._saLoadSchoolDataStats(sid);});};
window._saUnsubscribeSinglePlan=(schoolId,planId,label)=>{confirmModal('Unsubscribe This Plan',`Unsubscribe "${label}"? (If this plan's date is currently running and no other active bought plan covers today, the school locks & expiry ends. Otherwise another active plan stays active!)`,async()=>{const r=await call('POST',`/saas/superadmin/school/${schoolId}/plan/${planId}/unsubscribe`,{});toast(r.message||'Plan unsubscribed!');if($('#sa-ov-body'))await renderSaasOverview('paid');if($('#sa-dm-body'))await window._saLoadSchoolDataStats(schoolId);});};
window._saDirectUnsubscribe=(id,name)=>{confirmModal('Unsubscribe School Plan',`Permanently end active subscription & lock "${name}"? (Can re-subscribe anytime)`,async()=>{const r=await call('POST',`/saas/superadmin/school/${id}/subscription`,{action:'unsubscribe_now'});toast(r.message||'Unsubscribed!');if($('#sa-ov-body'))await renderSaasOverview('paid');if($('#sa-dm-body'))await window._saLoadSchoolDataStats(id);});};

window._saOpenSchoolDataStats=async id=>{await saTab('SaasDataManager',document.querySelector('[data-sa-data="1"]'));const sel=document.getElementById('sa-dm-school');if(sel){sel.value=String(id);window._saLoadSchoolDataStats(id);}};
async function renderSaasDataManager(preId=''){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading School Data & Chat Sizes...</div>';
  const d=await call('GET','/saas/superadmin/overview');window._saOverviewData=d;
  const allSchools=[...(d.paidSchools||[]),...(d.trialSchools||[])],selId=preId||(allSchools[0]?.id?String(allSchools[0].id):'');
  b.innerHTML=`<div class="sa-hero-head"><div><h2>🗂️ School-Wise Data, Bought Plans & Chat Size Manager</h2><small>Select any school to view bought plans, unsubscribe/reactivate, edit plan dates & clear chats</small></div></div><div class="card"><div class="row theme-filter-bar"><div><label>Select School</label><select id="sa-dm-school" class="custom-select" onchange="window._saLoadSchoolDataStats(this.value)">${allSchools.map((s,i)=>`<option value="${s.id}" ${String(s.id)===selId?'selected':''}>#${i+1} ${esc(s.name)} (${esc(s.slug)}) — ${esc(s.status)} / ${esc(s.plan_status||'active')}</option>`).join('')||'<option value="">No schools</option>'}</select></div></div><div id="sa-dm-body"></div></div>`;
  if(selId)window._saLoadSchoolDataStats(selId);
}
window._saLoadSchoolDataStats=async sid=>{
  const box=document.getElementById('sa-dm-body');if(!box||!sid)return;
  box.innerHTML='<div class="msg info">Calculating school data, bought plans & chat sizes...</div>';
  const d=await call('GET',`/saas/superadmin/school/${sid}/data-stats`),sc=d.school,c=d.chats,t=d.tables,bp=d.bought_plans||[],todayStr=today();
  const totalChatBytes=c.parent_admin.b+c.teacher_admin.b+c.admin_superadmin.b;
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;"><div><h3 class="m0">🏫 ${esc(sc.name)} (${esc(sc.slug)})</h3><small>Status: <b>${esc(sc.status)}</b> • Plan: <b>${esc(sc.system_type||'PK_BOARDS')} • ${esc(sc.plan_status)} (${esc(sc.plan_cycle||'monthly')})</b> • Fee: <b>${esc(sc.currency||'')} ${sc.monthly_fee||0}</b> • Expiry: <b>${esc(sc.next_due_date||'-')}</b></small></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="${sc.status==='active'?'red':'green'} btn-xs" onclick="toggleSchoolStatus(${sc.id},'${sc.status}').then(()=>window._saLoadSchoolDataStats(${sc.id}))">${sc.status==='active'?'🔒 Lock School':'🔓 Unlock School'}</button><button class="green btn-xs" onclick="window._saManageSchoolModal(${sc.id})">⚙️ Subscribe / Custom Date</button><button class="btn-xs" onclick="window._saInspectFullSchool(${sc.id})">📋 Full A-Z Data</button></div></div><div class="stat-summary-bar"><div class="stat-chip"><small>💬 Parent↔Admin</small><b>${c.parent_admin.c} (${formatBytes(c.parent_admin.b)})</b></div><div class="stat-chip"><small>👨‍🏫 Teacher↔Admin</small><b>${c.teacher_admin.c} (${formatBytes(c.teacher_admin.b)})</b></div><div class="stat-chip"><small>🤖 Support</small><b>${c.admin_superadmin.c} (${formatBytes(c.admin_superadmin.b)})</b></div><div class="stat-chip"><small>📦 Chat Size</small><b>${formatBytes(totalChatBytes)}</b></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;"><button class="red btn-xs" onclick="window._saClearSchoolChats(${sc.id},'parent_admin')">🗑️ Clear Parent↔Admin</button><button class="red btn-xs" onclick="window._saClearSchoolChats(${sc.id},'teacher_admin')">🗑️ Clear Teacher↔Admin</button><button class="red btn-xs" onclick="window._saClearSchoolChats(${sc.id},'support')">🗑️ Clear Support</button><button class="red btn-xs" style="background:#7f1d1d!important;" onclick="window._saClearSchoolChats(${sc.id},'school_all')">🧹 Clear All Chats</button><button class="gray btn-xs" onclick="window._saClearSchoolChats(${sc.id},'notifications')">🗑️ Clear Logs</button></div><h3>💳 All Bought Plans (${bp.length})</h3><div class="table-wrap" style="margin-bottom:14px;"><table><tr><th>#</th><th>Start</th><th>Plan</th><th>Amount</th><th>Method</th><th>Ref / Note</th><th>End</th><th>Status</th><th>Action</th></tr>${bp.map((p,idx)=>`<tr><td>${idx+1}</td><td>${esc(p.paid_date)}</td><td><b>${esc(p.month)} ${esc(p.year)}</b></td><td><b>${esc(sc.currency||'')} ${p.amount}</b></td><td>${esc(p.method)}</td><td><small>${esc(p.note||'-')}</small></td><td><b>${esc(p.next_due_after||'-')}</b></td><td>${planStatusBadge(p,todayStr)}</td><td>${renderPlanRowActions(sc.id,p,`${p.month} ${p.year}`)}</td></tr>`).join('')||'<tr><td colspan="9">No bought plans recorded yet.</td></tr>'}</table></div><h3>📊 Database Size</h3><div class="table-wrap"><table><tr><th>Table</th><th>Rows</th><th>Est. Size</th></tr><tr><td>🎓 Students</td><td><b>${t.students.c}</b></td><td>${formatBytes(t.students.b)}</td></tr><tr><td>👨‍🏫 Teachers</td><td><b>${t.teachers.c}</b></td><td>${formatBytes(t.teachers.b)}</td></tr><tr><td>📝 Records</td><td><b>${t.records.c}</b></td><td>${formatBytes(t.records.b)}</td></tr><tr><td>💵 Fees / 💰 Salaries</td><td><b>${t.fees.c} / ${t.salaries.c}</b></td><td>${formatBytes(t.fees.b+t.salaries.b)}</td></tr><tr><td>📢 Complaints / 📄 Docs / 🔔 Logs</td><td><b>${t.complaints.c} / ${t.documents.c} / ${t.notifications.c}</b></td><td>${formatBytes(t.complaints.b+t.documents.b+t.notifications.b)}</td></tr></table></div>`;
};
window._saClearSchoolChats=async(sid,scope)=>{const r=await call('DELETE',`/saas/superadmin/school/${sid}/clear-chats?scope=${encodeURIComponent(scope)}`);toast(r.message||'Cleared!');window._saLoadSchoolDataStats(sid);};
window._saCopyText=txt=>{navigator.clipboard?.writeText(String(txt||'')).then(()=>toast('📋 Copied!')).catch(()=>toast(String(txt||'')));};

window._saShowBoughtPlansModal=async id=>{
  const d=await call('GET',`/saas/superadmin/school/${id}/full-record`),s=d.school,bp=d.billingHistory||[],todayStr=today();
  openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><h3 class="m0">📜 Bought Plans — ${esc(s.name)}</h3><button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕</button></div><div class="stat-summary-bar"><div class="stat-chip"><small>Active Plan</small><b>${esc(s.system_type)} (${esc(s.plan_cycle||'monthly')})</b></div><div class="stat-chip"><small>Status</small><b>${esc(s.status)} / ${esc(s.plan_status)}</b></div><div class="stat-chip"><small>Expiry</small><b>${esc(s.next_due_date||'-')}</b></div></div><div class="table-wrap" style="max-height:300px;overflow-y:auto;"><table><tr><th>#</th><th>Start</th><th>Plan</th><th>Amount</th><th>Method</th><th>End</th><th>Status</th><th>Action</th></tr>${bp.map((p,i)=>`<tr><td>${i+1}</td><td>${esc(p.paid_date)}</td><td><b>${esc(p.month)} ${esc(p.year)}</b></td><td><b>${esc(s.currency||'')} ${p.amount}</b></td><td>${esc(p.method)}</td><td><b>${esc(p.next_due_after||'-')}</b></td><td>${planStatusBadge(p,todayStr)}</td><td>${renderPlanRowActions(s.id,p,`${p.month} ${p.year}`)}</td></tr>`).join('')||'<tr><td colspan="8">No bought plans yet.</td></tr>'}</table></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;"><button type="button" class="red btn-xs" onclick="this.closest('.modal-overlay').remove();window._saDirectUnsubscribe(${s.id},'${esc(s.name)}')">🚫 Unsubscribe All</button><button type="button" class="green btn-xs" onclick="this.closest('.modal-overlay').remove();window._saManageSchoolModal(${s.id})">⚙️ Subscribe / Custom Date</button><button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`,'720px');
};

window._saManageSchoolModal=async id=>{
  document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());
  openModalBox('<div id="sa-mg-inner" style="padding:20px;text-align:center;">Loading School Subscription...</div>','650px');
  try{
    const d=await call('GET',`/saas/superadmin/school/${id}/full-record`),s=d.school,pricing=d.pricing||window._saasState.bootstrap?.pricing||FALLBACK_BOOT.pricing,box=document.getElementById('sa-mg-inner');if(!box)return;
    const curExp=(s.next_due_date||today()).slice(0,10);window._saCurrentPricingMap=pricing;
    const curTiers=(pricing[s.system_type]?.tiers)||d.tiers||[];
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><h3 class="m0">⚙️ Manage — ${esc(s.name)}</h3><button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕</button></div><div class="stat-summary-bar"><div class="stat-chip"><small>Portal ID</small><b>${esc(s.slug)}</b></div><div class="stat-chip"><small>Package</small><b>${esc(s.system_type||'-')} • ${esc(s.tier_name||'Std')} (${s.max_students>0?`Max ${s.max_students}`:'Unlim'})</b></div><div class="stat-chip"><small>Status</small><b>${esc(s.status)} (${esc(s.plan_status)})</b></div><div class="stat-chip"><small>Plans / Exp</small><b>${(d.billingHistory||[]).length} • ${esc(s.next_due_date||'-')}</b></div></div><div class="doc-card" style="display:block;background:#EEF6F0;border-color:#16a34a;margin:10px 0;"><b>💎 Subscribe / Change Plan</b><div class="row" style="margin-top:8px;"><div><label style="font-size:11px;">System</label><select id="sa-sub-sys" class="custom-select m0" onchange="window._saUpdateSubFeePreview(true)">${Object.entries(pricing).map(([k,p])=>`<option value="${k}" ${s.system_type===k?'selected':''}>${esc(p.label)}</option>`).join('')}</select></div><div><label style="font-size:11px;">Student Plan</label><select id="sa-sub-tier" class="custom-select m0" onchange="window._saUpdateSubFeePreview(false)">${curTiers.map(t=>`<option value="${esc(t.id)}" ${t.id===s.tier_id?'selected':''}>${esc(t.name)} (${Number(t.max_students)>0?t.max_students:'Unlim'})</option>`).join('')}</select></div><div><label style="font-size:11px;">Cycle</label><select id="sa-sub-plan" class="custom-select m0" onchange="window._saUpdateSubFeePreview(false)"><option value="monthly" ${s.plan_cycle==='monthly'?'selected':''}>1 Month</option><option value="6months" ${s.plan_cycle==='6months'?'selected':''}>6 Months</option><option value="yearly" ${s.plan_cycle==='yearly'?'selected':''}>1 Year</option></select></div><div><label style="font-size:11px;">Amount</label><input id="sa-sub-amt" type="number" class="custom-input m0" value="${s.monthly_fee||0}"></div></div><div class="row" style="margin-top:8px;align-items:center;"><div><label style="font-size:11px;">Custom Expiry (optional)</label><input id="sa-sub-newexp" type="date" class="custom-input m0"></div><div><label style="font-size:11.5px;display:flex;align-items:center;gap:6px;margin-top:16px;cursor:pointer;"><input type="checkbox" id="sa-sub-rec" checked> <span>Record in Payment History</span></label></div></div><button type="button" class="green btn-xs" style="margin-top:10px;" onclick="window._saExecSubAction(${s.id},'subscribe')">✅ Subscribe / Activate</button></div><div class="doc-card" style="display:block;background:#FEF2F2;border-color:#FECACA;margin:10px 0;"><b>🚫 Unsubscribe & Expiry Control</b><div class="row" style="margin-top:8px;align-items:center;"><div><label style="font-size:11.5px;">Custom Expiry / End Date</label><input id="sa-sub-date" type="date" class="custom-input m0" value="${esc(curExp)}"></div><div><label style="font-size:11.5px;display:flex;align-items:center;gap:6px;margin-top:14px;cursor:pointer;"><input type="checkbox" id="sa-sub-locknow"> <span>Lock Immediately</span></label></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;"><button type="button" class="red btn-xs" onclick="window._saExecSubAction(${s.id},'unsubscribe_now')">🚫 End Now</button><button type="button" class="red btn-xs" style="background:#b91c1c!important;" onclick="window._saExecSubAction(${s.id},'unsubscribe')">📅 End on Date</button><button type="button" class="btn-xs" onclick="window._saExecSubAction(${s.id},'set_date')">📅 Set Date</button><button type="button" class="green btn-xs" onclick="window._saExecSubAction(${s.id},'activate')">🔓 Re-Activate</button></div></div><div class="doc-card" style="display:block;background:#FAF6EC;border-color:#C8A24A;"><b>✏️ Edit Details & Student Limit</b><div class="row" style="margin-top:8px;"><input id="sa-ed-nm" class="custom-input" value="${esc(s.name)}" placeholder="Name"><input id="sa-ed-ph" class="custom-input" value="${esc(s.phone||'')}" placeholder="Phone"><input id="sa-ed-em" class="custom-input" value="${esc(s.email||'')}" placeholder="Email"><input id="sa-ed-fee" type="number" class="custom-input" value="${s.monthly_fee||0}" placeholder="Fee"></div><div class="row"><input id="sa-ed-maxst" type="number" class="custom-input" value="${s.max_students||0}" placeholder="Max Students (0 = Unlimited)" title="Max Students (0 = Unlimited)"><select id="sa-ed-cyc" class="custom-select"><option value="monthly" ${s.plan_cycle==='monthly'?'selected':''}>1 Month</option><option value="6months" ${s.plan_cycle==='6months'?'selected':''}>6 Months</option><option value="yearly" ${s.plan_cycle==='yearly'?'selected':''}>1 Year</option></select><button type="button" class="green btn-xs" onclick="window._saExecSubAction(${s.id},'update_details')">💾 Save Info</button></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;"><button type="button" class="btn-xs" onclick="this.closest('.modal-overlay').remove();window._saShowBoughtPlansModal(${s.id})">📜 Bought Plans</button><button type="button" class="green btn-xs" onclick="this.closest('.modal-overlay').remove();window._saInspectFullSchool(${s.id})">📋 Full A-Z</button><button type="button" class="btn-xs" onclick="this.closest('.modal-overlay').remove();window._saOpenSchoolDataStats(${s.id})">🗂️ Data</button><button type="button" class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button><a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:8px 12px;">⬇️ QR</a><button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">Close</button></div>`;
  }catch(e){document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());}
};
window._saUpdateSubFeePreview=(resetTier=false)=>{const sys=$('#sa-sub-sys')?.value,cyc=$('#sa-sub-plan')?.value,p=window._saCurrentPricingMap?.[sys],tSel=$('#sa-sub-tier');if(!p)return;if(resetTier&&tSel&&Array.isArray(p.tiers)){tSel.innerHTML=p.tiers.map(t=>`<option value="${esc(t.id)}">${esc(t.name)} (${Number(t.max_students)>0?t.max_students:'Unlim'})</option>`).join('');}const tObj=(p.tiers||[]).find(t=>t.id===tSel?.value)||p;if($('#sa-sub-amt'))$('#sa-sub-amt').value=calcAmtClient(tObj,cyc);};
window._saExecSubAction=async(id,action)=>{const body={action,custom_date:$('#sa-sub-date')?.value||'',lock_now:!!$('#sa-sub-locknow')?.checked};if(action==='subscribe'){body.system_type=$('#sa-sub-sys')?.value;body.tier_id=$('#sa-sub-tier')?.value||'';body.plan_cycle=$('#sa-sub-plan')?.value;body.monthly_fee=$('#sa-sub-amt')?.value;body.custom_date=$('#sa-sub-newexp')?.value||'';body.record_payment=!!$('#sa-sub-rec')?.checked;}if(action==='update_details'){body.name=$('#sa-ed-nm')?.value.trim();body.phone=$('#sa-ed-ph')?.value.trim();body.email=$('#sa-ed-em')?.value.trim();body.monthly_fee=$('#sa-ed-fee')?.value;body.max_students=$('#sa-ed-maxst')?.value;body.plan_cycle=$('#sa-ed-cyc')?.value;}const r=await call('POST',`/saas/superadmin/school/${id}/subscription`,body);toast(r.message||'Done!');window._saManageSchoolModal(id);if($('#sa-ov-body'))renderSaasOverview('paid');};

async function renderSaasGlobalSearch(){
  $('#sa-body').innerHTML=`<div class="sa-hero-head"><div><h2>🔍 SuperAdmin Global Search & Full User Inspector</h2><small>Search any School, Admin, Teacher, Student or Password</small></div><button class="green btn-xs" onclick="window._saRunGlobalSearch('all')">📋 Show All Users</button></div><div class="card"><div class="row theme-filter-bar"><input id="sa-glob-q" class="custom-input m0" placeholder="Type Name, Username, Password, Phone, Email, CNIC, Ref Code or School..." oninput="window._saRunGlobalSearch(this.value)" ${typeof NA!=='undefined'?NA:''}></div><div id="sa-glob-res"><div class="msg info">Type any query above or click <b>Show All Users</b>!</div></div></div>`;
}
window._saRunGlobalSearch=async q=>{
  const box=$('#sa-glob-res');if(!box)return;
  if(!q||(q.trim().length<2&&q.trim()!=='*')){box.innerHTML='<div class="msg info">Type at least 2 characters...</div>';return;}
  const d=await call('GET','/saas/superadmin/global-search?q='+encodeURIComponent(q.trim()),undefined,true).catch(()=>null);if(!d)return;
  box.innerHTML=`<h3>🏫 Schools (${d.schools.length})</h3><div class="table-wrap"><table><tr><th>School</th><th>Ref / Code</th><th>Plan & Contact</th><th>Status</th><th>Manage</th></tr>${d.schools.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.slug)} • ${esc(s.ref_code||'-')}</td><td>${esc(s.plan_cycle||'monthly')} (${esc(s.currency||'')} ${s.monthly_fee||0})<br><small>${esc(s.phone||'-')} • ${esc(s.email||'-')}</small></td><td>${esc(s.plan_status)} / ${esc(s.status)}</td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saShowBoughtPlansModal(${s.id})">📜 Plans</button><button class="btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Manage</button><button class="red btn-xs" onclick="window._saDirectUnsubscribe(${s.id},'${esc(s.name)}')">🚫 Unsub</button><button class="btn-xs" onclick="window._saOpenSchoolDataStats(${s.id})">🗂️ Data</button><button class="btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z</button></td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div>${(d.pending||[]).length?`<h3>⏳ Pending Signups (${d.pending.length})</h3><div class="table-wrap"><table><tr><th>Ref / School</th><th>Admin User</th><th>Saved Password</th><th>Contact</th></tr>${d.pending.map(p=>`<tr><td><b>${esc(p.name)}</b> (${esc(p.ref_code)})</td><td><code>${esc(p.admin_user)}</code></td><td>${p.pass_plain?`<code>${esc(p.pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(p.pass_plain)}')">📋</button>`:'<small>-</small>'}</td><td>${esc(p.phone||'-')} • ${esc(p.email||'-')}</td></tr>`).join('')}</table></div>`:''}<h3>👑 Admins (${d.admins.length})</h3><div class="table-wrap"><table><tr><th>School</th><th>Name</th><th>Username</th><th>Saved Password</th><th>Action</th></tr>${d.admins.map(a=>`<tr><td>${esc(a.school_name)}</td><td><b>${esc(a.name)}</b></td><td><code>${esc(a.user)}</code></td><td>${a.pass_plain?`<code>${esc(a.pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(a.pass_plain)}')">📋</button>`:'<small>On login</small>'}</td><td><button class="btn-xs" onclick="window._saQuickSetPass(${a.school_id},'Admin',${a.id},'${esc(a.user)}')">🔑 Pass</button></td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div><h3>👨‍🏫 Teachers (${d.teachers.length})</h3><div class="table-wrap"><table><tr><th>School</th><th>Name</th><th>Username</th><th>Phone / Joined</th><th>Saved Password</th><th>Manage</th></tr>${d.teachers.map(t=>`<tr><td>${esc(t.school_name)}</td><td><b>${esc(t.name)}</b> <span class="badge ${t.active?'ok':'lock'}">${t.active?'Active':'Off'}</span></td><td><code>${esc(t.user)}</code></td><td>${esc(t.phone||'-')}<br><small>${esc(t.joining_date||'-')}</small></td><td>${t.pass_plain?`<code>${esc(t.pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(t.pass_plain)}')">📋</button>`:'<small>On login</small>'}</td><td style="display:flex;gap:4px;"><button class="green btn-xs" onclick="window._saViewTeacherFull(${t.school_id},${t.id})">⚙️ Manage</button><button class="btn-xs" onclick="window._saQuickSetPass(${t.school_id},'Teacher',${t.id},'${esc(t.user)}')">🔑 Pass</button></td></tr>`).join('')||'<tr><td colspan="6">None</td></tr>'}</table></div><h3>🎓 Students & Parents (${d.students.length})</h3><div class="table-wrap"><table><tr><th>School</th><th>Student (Roll / Class)</th><th>Parent Name</th><th>Login Key &amp; Saved PIN</th><th>Status</th><th>Manage</th></tr>${d.students.map(s=>`<tr><td>${esc(s.school_name)}</td><td><b>${esc(s.name)}</b><br><small>Class ${esc(s.class)} • Roll ${esc(s.roll||'-')}</small></td><td><b>${esc(s.parent_name||'-')}</b><br><small>📞 ${esc(s.phone||'-')}</small></td><td><code>${esc(s.login_key||'-')}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(s.login_key||'')}')">📋</button><br>${s.parent_pass_plain?`🔑 <code>${esc(s.parent_pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(s.parent_pass_plain)}')">📋</button>`:'<small style="color:#64748b;">PIN: 1st Login Pending</small>'}</td><td><span class="badge ${s.portalLocked?'lock':'ok'}">${s.portalLocked?'Locked':'Active'}</span></td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saViewStudentFull(${s.school_id},${s.id})">⚙️ Manage</button><button class="btn-xs" onclick="window._saQuickSetParentPin(${s.school_id},'${esc(s.login_key||'')}')">🔑 PIN</button></td></tr>`).join('')||'<tr><td colspan="6">None</td></tr>'}</table></div>`;
};
window._saViewStudentFull=async(schoolId,studentId)=>{
  openModalBox('<div id="sa-st-full" style="padding:20px;text-align:center;">Loading Student Full Data...</div>','680px');
  try{
    const d=await call('GET',`/saas/superadmin/school/${schoolId}/student-full/${studentId}`),st=d.student,sc=d.school,box=document.getElementById('sa-st-full');if(!box)return;
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><div><h3 class="m0">🎓 ${esc(st.name)}</h3><small>${esc(sc.name)} • Class ${esc(st.class)} • Roll ${esc(st.roll||'-')}</small></div><button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕</button></div><div class="stat-summary-bar"><div class="stat-chip"><small>Parent</small><b>${esc(st.parent_name||'-')}</b></div><div class="stat-chip"><small>Login Key</small><b><code>${esc(st.cnic||'-')}</code></b></div><div class="stat-chip"><small>Parent PIN</small><b>${st.parent_pass_plain?`<code>${esc(st.parent_pass_plain)}</code> <button type="button" class="btn-xs" onclick="window._saCopyText('${esc(st.parent_pass_plain)}')">📋</button>`:'<small>Not set</small>'}</b></div><div class="stat-chip"><small>Phone / Status</small><b>${esc(st.phone||'-')} (${st.portalLocked?'Locked':'Active'})</b></div></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;"><button type="button" class="green btn-xs" onclick="window._saQuickSetParentPin(${schoolId},'${esc(st.cnic||'')}')">🔑 Set / Reset Parent PIN</button><button type="button" class="red btn-xs" onclick="window._saKickParentSessions(${schoolId},'${esc(st.cnic||'')}')">🚪 Kick Parent Sessions</button>${st.last_login_at?`<span class="badge info">Last Login: ${esc(sfLocalDt(st.last_login_at))} (${esc(st.last_login_device||'-')})</span>`:''}</div><h4>💵 Fee History (${d.fees.length})</h4><div class="table-wrap" style="max-height:150px;overflow-y:auto;"><table><tr><th>Date</th><th>Month/Year</th><th>Amount</th><th>By</th></tr>${d.fees.map(f=>`<tr><td>${esc(f.date||'-')}</td><td>${esc(f.month)} ${esc(f.year)}</td><td><b>${esc(sc.currency)} ${f.amount}</b></td><td>${esc(f.received_by||'-')}</td></tr>`).join('')||'<tr><td colspan="4">No fees paid</td></tr>'}</table></div><h4>📊 Exams (${d.exams.length}) & 🗓️ Attendance (${d.attendance.length})</h4><div class="table-wrap" style="max-height:150px;overflow-y:auto;"><table><tr><th>Date</th><th>Exam / Subject</th><th>Score</th></tr>${d.exams.map(e=>{let dt={};try{dt=JSON.parse(e.data||'{}');}catch(x){}const mk=dt.marks||{};let g=0,t=0;Object.values(mk).forEach(v=>{g+=Number(v?.gained)||0;t+=Number(v?.total)||0;});return `<tr><td>${esc(e.date)}</td><td>${esc(dt.testType||e.subject||'-')}</td><td><b>${g}/${t}</b> (${t?Math.round((g/t)*100):0}%)</td></tr>`;}).join('')||'<tr><td colspan="3">No exam records</td></tr>'}</table></div>${d.complaints.length?`<h4>📢 Complaints (${d.complaints.length})</h4><div class="table-wrap" style="max-height:120px;overflow-y:auto;"><table><tr><th>Date</th><th>Subject</th><th>Status</th></tr>${d.complaints.map(c=>`<tr><td>${esc((c.created_at||'').slice(0,10))}</td><td>${esc(c.subject)}</td><td>${esc(c.status)}</td></tr>`).join('')}</table></div>`:''}<button class="gray w-100" style="margin-top:12px;" onclick="this.closest('.modal-overlay').remove()">Close</button>`;
  }catch(e){document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());}
};
window._saViewTeacherFull=async(schoolId,teacherId)=>{
  openModalBox('<div id="sa-tc-full" style="padding:20px;text-align:center;">Loading Teacher Full Data...</div>','680px');
  try{
    const d=await call('GET',`/saas/superadmin/school/${schoolId}/teacher-full/${teacherId}`),t=d.teacher,sc=d.school,box=document.getElementById('sa-tc-full');if(!box)return;
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><div><h3 class="m0">👨‍🏫 ${esc(t.name)}</h3><small>${esc(sc.name)} • User: <code>${esc(t.email)}</code> • 📞 ${esc(t.phone||'-')}</small></div><button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕</button></div><div class="stat-summary-bar"><div class="stat-chip"><small>Saved Password</small><b>${t.pass_plain?`<code>${esc(t.pass_plain)}</code>`:'On login'}</b></div><div class="stat-chip"><small>Joined</small><b>${esc(t.joining_date||'-')}</b></div><div class="stat-chip"><small>Salaries</small><b>${d.salaries.length}</b></div><div class="stat-chip"><small>Activity / Att</small><b>${d.activity.length} / ${d.attendance.length}</b></div></div><h4>💰 Salaries (${d.salaries.length})</h4><div class="table-wrap" style="max-height:140px;overflow-y:auto;"><table><tr><th>Date</th><th>Month/Year</th><th>Amount</th><th>Paid By</th></tr>${d.salaries.map(s=>`<tr><td>${esc(s.date||'-')}</td><td>${esc(s.month)} ${esc(s.year)}</td><td><b>${esc(sc.currency)} ${s.amount}</b></td><td>${esc(s.paid_by||'-')}</td></tr>`).join('')||'<tr><td colspan="4">None</td></tr>'}</table></div><h4>📊 Recent Activity (${d.activity.length})</h4><div class="table-wrap" style="max-height:140px;overflow-y:auto;"><table><tr><th>Date</th><th>Type</th><th>Class</th><th>Subject</th><th>Student</th></tr>${d.activity.map(a=>`<tr><td>${esc(a.date)}</td><td>${esc(a.type)}</td><td>${esc(a.class||'-')}</td><td>${esc(a.subject||'-')}</td><td>${esc(a.student_name||'-')}</td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div><button class="gray w-100" style="margin-top:12px;" onclick="this.closest('.modal-overlay').remove()">Close</button>`;
  }catch(e){document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());}
};
window._saQuickSetPass=(school_id,role,user_id,uname)=>{promptModal(`Set Password — ${uname}`,`Enter new password for ${role} (${uname}):`,async np=>{await call('POST','/saas/superadmin/set-user-password',{school_id,role,user_id,new_pass:np});toast(`✅ Updated! New password: ${np}`);window._saRunGlobalSearch($('#sa-glob-q')?.value||uname);},false);};
window._saQuickSetParentPin=(school_id,login_key)=>{if(!login_key)return toast('No Parent Login Key','error');promptModal(`Set Parent PIN — ${login_key}`,`Enter 6+ char PIN / Password for Parent ID "${login_key}":`,async np=>{if(np.length<6)return toast('Min 6 characters!','error');await call('POST','/saas/superadmin/set-user-password',{school_id,role:'Parent',login_key,new_pass:np});toast(`✅ Parent PIN updated: ${np}`);if($('#sa-glob-q'))window._saRunGlobalSearch($('#sa-glob-q').value||login_key);},false);};
window._saKickParentSessions=async(school_id,login_key)=>{await call('POST','/saas/superadmin/set-user-password',{school_id,role:'Parent',login_key,action:'logout_all'});toast('🚪 All active sessions logged out for '+login_key);};
window._saOpenSchoolParentPins=async(sid,sn)=>{
  window._saCurParentPinSid=sid;window._saCurParentPinSname=sn;
  openModalBox('<div id="sa-pp-box" style="padding:20px;text-align:center;">Loading School Parent PINs...</div>','820px');
  const d=await call('GET',`/saas/superadmin/school/${sid}/parent-accounts`);
  window._saCurParentPinList=d.parents||[];window._saCurParentPinSlug=d.school?.slug||'';
  window._saRenderSchoolParentPins('');
};
window._saRenderSchoolParentPins=q=>{
  const box=document.getElementById('sa-pp-box');if(!box)return;
  const sid=window._saCurParentPinSid,sn=window._saCurParentPinSname||'School',slug=window._saCurParentPinSlug||'';
  const lw=String(q||'').trim().toLowerCase(),list=(window._saCurParentPinList||[]).filter(p=>!lw||`${p.parent_name} ${p.login_key} ${p.phone} ${p.pass_plain} ${p.children.map(c=>c.name).join(' ')}`.toLowerCase().includes(lw));
  box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h3 class="m0">🔑 ${esc(sn)} — Parent Passwords (${list.length})</h3><button type="button" class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕</button></div><input class="custom-input" value="${esc(q)}" placeholder="🔍 Search Parent Name, Student, Phone, ID or PIN..." oninput="window._saRenderSchoolParentPins(this.value)"><div class="table-wrap" style="max-height:60vh;overflow-y:auto;"><table><tr><th>Parent &amp; Children</th><th>Login ID &amp; Phone</th><th>Saved PIN / Password</th><th>Last Login</th><th>Actions</th></tr>${list.map(p=>{const waD=String(p.phone||'').replace(/\D/g,'').replace(/^0/,'92');const waMsg=`Assalam-o-Alaikum ${p.parent_name}! Your ${sn} Parent Portal Login:\nPortal: ${location.origin}/?school=${slug}\nLogin ID: ${p.login_key}\nPIN/Password: ${p.pass_plain||'(First-time login par khud set karein)'}`;return `<tr><td><b>${esc(p.parent_name)}</b><br><small style="color:#475569;">${p.children.map(c=>`🎓 ${esc(c.name)} (${esc(c.class)})`).join(', ')}</small></td><td><code>${esc(p.login_key)}</code> <button type="button" class="btn-xs" onclick="window._saCopyText('${esc(p.login_key)}')">📋</button><br><small>📞 ${esc(p.phone||'-')}</small></td><td>${p.pass_plain?`<code>${esc(p.pass_plain)}</code> <button type="button" class="btn-xs" onclick="window._saCopyText('${esc(p.pass_plain)}')">📋</button>`:(p.has_pass?'<span class="badge ok">Set</span>':'<span class="badge leave">1st Login Pending</span>')}</td><td><small>${p.last_login_at?`${esc(sfLocalDt(p.last_login_at))}<br>${esc(p.last_login_device||'-')}`:'-'}</small></td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button type="button" class="green btn-xs" onclick="window._saParentSecSetPin(${sid},'${esc(p.login_key)}')">🔑 Set PIN</button>${waD?`<a href="https://wa.me/${waD}?text=${encodeURIComponent(waMsg)}" target="_blank" class="share-btn wa" style="text-decoration:none;padding:4px 8px!important;font-size:11px!important;">💬 Send</a>`:''}<button type="button" class="red btn-xs" onclick="window._saParentSecAction(${sid},'${esc(p.login_key)}','logout_all')">🚪 Kick</button><button type="button" class="gray btn-xs" onclick="window._saParentSecAction(${sid},'${esc(p.login_key)}','unlock_attempts')">🔓 Unlock</button></td></tr>`;}).join('')||'<tr><td colspan="5">No parents found</td></tr>'}</table></div>`;
};
window._saParentSecSetPin=(sid,lk)=>{promptModal(`Set Parent PIN — ${lk}`,`Enter new 6+ char PIN / Password for "${lk}":`,async np=>{if(np.length<6)return toast('Min 6 characters!','error');const r=await call('POST',`/saas/superadmin/school/${sid}/parent-security`,{login_key:lk,action:'set_pin',new_pass:np});toast(r.message||'Updated!');window._saOpenSchoolParentPins(sid,window._saCurParentPinSname);},false);};
window._saParentSecAction=async(sid,lk,action)=>{const r=await call('POST',`/saas/superadmin/school/${sid}/parent-security`,{login_key:lk,action});toast(r.message||'Done!');};

async function renderSaasMediaManager(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading Media...</div>';
  const media=await call('GET','/saas/media');
  b.innerHTML=`<div class="sa-hero-head"><div><h2>🎬 Landing Page Videos & Images Manager</h2><small>Upload images or add videos with Name & View Type</small></div></div><div class="card"><div class="row theme-filter-bar"><div><label>Title</label><input id="md-title" class="custom-input" placeholder="e.g. Admin Dashboard Tour"></div><div><label>Type</label><select id="md-type" class="custom-select"><option value="image">🖼️ Image</option><option value="video">🎥 Video (MP4 / YouTube)</option></select></div><div><label>Device View</label><select id="md-view" class="custom-select"><option value="pc">🖥️ PC / Desktop View</option><option value="mobile">📱 Mobile App View</option></select></div></div><div class="row theme-filter-bar"><div><label>URL (YouTube / MP4 / Image)</label><input id="md-url" class="custom-input" placeholder="https://..."></div><div><label>OR Upload File (Max 4MB)</label><input id="md-file" type="file" accept="image/*,video/mp4,video/webm" class="custom-input" style="padding:7px;"></div></div><input id="md-desc" class="custom-input" placeholder="Short description (optional)"><button class="green" onclick="window._saUploadMedia()">⬆️ Add to Landing Page</button><h3 style="margin-top:20px;">Uploaded Landing Media (${media.length})</h3><div class="table-wrap"><table><tr><th>Title</th><th>Type</th><th>View</th><th>Preview</th><th>Del</th></tr>${media.map(m=>`<tr><td><b>${esc(m.title)}</b><br><small>${esc(m.description||'')}</small></td><td>${esc(m.media_type)}</td><td><span class="badge info">${m.view_type==='mobile'?'📱 Mobile':'🖥️ PC'}</span></td><td>${m.media_type==='image'?`<img src="${esc(m.media_data||m.media_url)}" style="height:44px;border-radius:6px;">`:`<small>${esc(m.media_url||'Uploaded Video')}</small>`}</td><td><button class="red btn-xs" onclick="window._saDelMedia(${m.id})">🗑️</button></td></tr>`).join('')||'<tr><td colspan="5">No media added yet.</td></tr>'}</table></div></div>`;
}
window._saUploadMedia=async()=>{const title=$('#md-title').value.trim(),media_type=$('#md-type').value,view_type=$('#md-view').value,media_url=$('#md-url').value.trim(),description=$('#md-desc').value.trim(),file=$('#md-file')?.files?.[0];if(!title)return toast('Enter Title','error');let media_data='';if(file){if(file.size>4*1024*1024)return toast('Max 4MB','error');media_data=await readLogoDataUrl(file);}if(!media_url&&!media_data)return toast('Provide URL or file','error');await call('POST','/saas/superadmin/media',{title,media_type,view_type,media_url,media_data,description});toast('✅ Added!');renderSaasMediaManager();};
window._saDelMedia=async id=>{await call('DELETE','/saas/superadmin/media/'+id);toast('Deleted');renderSaasMediaManager();};

let _saSupPoll=null;
async function renderSaasSupportChats(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading Support Chats...</div>';
  const d=await call('GET','/saas/support-chat'),threads=d.threads||[];window._saSupThreads=threads;
  b.innerHTML=`<div class="sa-hero-head"><div><h2>🤖 Support Desk (Schools & Landing Visitors)</h2><small>WhatsApp-fast Text, Photos & Voice Messages • Delete any message</small></div><button type="button" class="green btn-xs" onclick="window._sfMarkAllSupRead()">✓✓ Mark All Read</button></div><div class="card"><div class="chat-shell" id="sa-chat-shell"><div class="chat-sidebar" id="sa-sup-list">${threads.map(t=>`<div class="chat-contact" onclick="window._saOpenSupThread('${t.type}',${t.school_id||0},'${esc(t.visitor_key||'')}','${esc(t.name)}',this)"><div class="chat-avatar">${t.type==='visitor'?'🌐':esc(t.name[0].toUpperCase())}</div><div style="flex:1;min-width:0;"><b>${esc(t.name)}</b><br><small style="color:#64748b;">${esc(t.lastMsg?t.lastMsg.slice(0,26):(t.slug||'No messages'))}</small></div>${t.unread?`<span class="chat-unread-pill">${t.unread}</span>`:''}</div>`).join('')||'<div class="msg info">No chats yet.</div>'}</div><div class="chat-window"><div class="chat-win-head" id="sa-chat-head"><span>Select a School or Visitor</span></div><div class="chat-messages" id="sa-chat-msgs"><div class="msg info">Select a thread on the left!</div></div><div class="chat-input-bar" style="gap:6px;">${sfBuildAttInputBar('sa','window._saSendSupportMsg')}</div></div></div></div>`;
  if(threads.length){const f=threads[0];window._saOpenSupThread(f.type,f.school_id||0,f.visitor_key||'',f.name);}
  if(_saSupPoll)clearInterval(_saSupPoll);
  _saSupPoll=setInterval(()=>{if(document.hidden)return;if(!document.getElementById('sa-chat-shell')){clearInterval(_saSupPoll);_saSupPoll=null;return;}const t=window._saSupTarget;if(t)window._saOpenSupThread(t.type,t.sid,t.vk,t.name,null,true);},2500);
}
window._sfMarkAllSupRead=async()=>{
  await call('POST','/saas/support-chat/mark-all-read',{});
  document.querySelectorAll('#sa-sup-list .chat-unread-pill').forEach(p=>p.remove());
  toast('✓✓ All support messages marked as read!');
  pollPortalAlerts();
};
window._saSupTarget=null;
window._saOpenSupThread=async(type,sid,vk,name,el,silent=false)=>{
  window._saSupTarget={type,sid,vk,name};
  if(el){document.querySelectorAll('#sa-sup-list .chat-contact').forEach(c=>c.classList.remove('active'));el.classList.add('active');const p=el.querySelector('.chat-unread-pill');if(p)p.remove();}
  const head=$('#sa-chat-head');if(head&&!silent)head.innerHTML=`<span>${type==='visitor'?'🌐 ':'🏫 '}${esc(name)}</span><button class="red btn-xs" onclick="window._saDeleteSupportChat()">🗑️ Delete Chat</button>`;
  const msgs=await call('GET',`/saas/support-chat?${type==='visitor'?`visitor_key=${encodeURIComponent(vk)}`:`school_id=${sid}`}`,undefined,silent).catch(()=>[]),box=$('#sa-chat-msgs');
  if(box){
    const sig=`${type}:${sid}:${vk}|`+msgs.map(m=>`${m.id}:${m.is_read?1:0}`).join(',');
    if(silent&&box.dataset.sfMsgSig===sig)return;
    box.dataset.sfMsgSig=sig;
    box.innerHTML=msgs.length?msgs.map(m=>{const mine=m.sender_role==='SuperAdmin';return `<div class="chat-bubble ${m.sender_role==='System'?'sys':(mine?'mine':'theirs')}">${sfRenderSupBubble(m)}<div class="chat-meta">${esc(m.sender_name)} • ${esc(sfLocalDt(m.created_at,true))} ${mine?`<span class="${m.is_read?'chat-tick-read':''}">${m.is_read?'✓✓':'✓'}</span>`:''}<button type="button" class="sf-msg-del" title="Delete" onclick="window._sfDelSupMsg(${m.id},this,true,true)">🗑️</button></div></div>`;}).join(''):'<div class="msg info">No messages yet.</div>';
    box.scrollTop=box.scrollHeight;
  }
  if(!silent)pollPortalAlerts();
};
window._saSendSupportMsg=async(mediaObj=null)=>{
  const inp=$('#sa-chat-inp'),t=window._saSupTarget;if(!t)return;
  const message=mediaObj?.message!==undefined?mediaObj.message:(inp?.value?.trim()||'');
  if(!message&&!mediaObj?.media_data)return;
  if(!mediaObj&&inp)inp.value='';
  const payload={message,media_type:mediaObj?.media_type||'',media_data:mediaObj?.media_data||''},box=$('#sa-chat-msgs');
  if(box){
    box.querySelector('.msg.info')?.remove();
    box.insertAdjacentHTML('beforeend',`<div class="chat-bubble mine">${sfRenderSupBubble(payload)}<div class="chat-meta">You • now 🕒</div></div>`);
    box.scrollTop=box.scrollHeight;box.dataset.sfMsgSig='';
  }
  try{
    await call('POST','/saas/support-chat',t.type==='visitor'?{visitor_key:t.vk,...payload}:{school_id:t.sid,...payload},true);
    window._saOpenSupThread(t.type,t.sid,t.vk,t.name,null,true);
  }catch(e){toast(e?.error||'Failed to send','error');}
};
window._saDeleteSupportChat=()=>{const t=window._saSupTarget;if(!t)return;confirmModal('Delete Chat',`Delete chat for "${t.name}"?`,async()=>{toast((await call('DELETE',`/saas/superadmin/support-chat?${t.type==='visitor'?`visitor_key=${encodeURIComponent(t.vk)}`:`school_id=${t.sid}`}`)).message);window._saOpenSupThread(t.type,t.sid,t.vk,t.name);});};

async function renderSaasOverview(defaultTab=''){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading SuperAdmin Control...</div>';
  const d=await call('GET','/saas/superadmin/overview');window._saOverviewData=d;const pendCount=d.pendingSignups.length+d.renewalRequests.length;
  if(!window._saasState.saSelectedSchoolId&&d.paidSchools?.length)window._saasState.saSelectedSchoolId=d.paidSchools[0].id;
  const openTab=defaultTab||(pendCount?'pending':'paid');
  b.innerHTML=`<div class="sa-hero-head"><div><h2>🛡️ SchoolField Executive Control</h2><small>Sequential School List, Per-Plan Unsubscribe, Reactivate, Date Editor, Leads & Branded APKs</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="green btn-xs" onclick="saTab('SaasSearch')">🔍 Global Search</button><button class="btn-xs" onclick="saTab('SaasDataManager')">🗂️ Data & Chats</button><button class="btn-xs" style="background:#E5C878!important;color:#133423!important;" onclick="window._saOpenPaymentScheduleModal()">📅 Due Dates &amp; Previous Plans</button><button class="btn-xs" style="background:#E5C878!important;color:#133423!important;" onclick="window._saOpenPaymentScheduleModal()">📅 Due Dates &amp; Previous Plans</button><button class="btn-xs" style="background:#E5C878!important;color:#133423!important;" onclick="window._saOpenPaymentScheduleModal()">📅 Due Dates &amp; Previous Plans</button><button class="gray btn-xs" onclick="saTab('SaasPayments')">💳 Gateways</button></div></div><div class="card"><div class="stat-summary-bar"><div class="stat-chip"><small>⏳ Pending Approvals</small><b style="color:#d97706;">${pendCount}</b></div><div class="stat-chip"><small>💎 Managed Schools</small><b>${d.paidSchools.length}</b></div><div class="stat-chip"><small>📲 Demo/Trial Leads</small><b style="color:#16a34a;">${(d.leads||[]).length}</b></div><div class="stat-chip"><small>🕐 Trials</small><b>${d.trialSchools.length}</b></div></div><div class="tabs" id="sa-ov-tabs"><div class="tab ${openTab==='pending'?'active':''}" onclick="window._saSwitchOv('pending',this)">⏳ Pending (${pendCount})</div><div class="tab ${openTab==='paid'?'active':''}" onclick="window._saSwitchOv('paid',this)">🏫 Schools (${d.paidSchools.length})</div><div class="tab ${openTab==='records'?'active':''}" onclick="window._saSwitchOv('records',this)">📜 Purchases (${(d.allPayments||[]).length})</div><div class="tab ${openTab==='trial'?'active':''}" onclick="window._saSwitchOv('trial',this)">🕐 Trials (${d.trialSchools.length})</div><div class="tab ${openTab==='leads'?'active':''}" onclick="window._saSwitchOv('leads',this)">📲 Leads (${(d.leads||[]).length})</div></div><div id="sa-ov-body"></div></div>`;
  window._saSwitchOv(openTab,document.querySelector(`#sa-ov-tabs .tab${openTab==='paid'?':nth-child(2)':openTab==='records'?':nth-child(3)':openTab==='trial'?':nth-child(4)':':first-child'}`));
}
window._saViewProofImg=(imgData,title)=>openModalBox(`<h3 style="margin-top:0;">🖼️ Payment Screenshot — ${esc(title)}</h3><div style="text-align:center;"><img src="${imgData}" style="max-width:100%;max-height:70vh;border-radius:10px;border:1px solid #ddd;"></div><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:12px;">Close</button>`,'620px');

window._saSelectOverviewSchool=id=>{window._saasState.saSelectedSchoolId=Number(id);window._saRenderSelectedSchoolPanel();};
window._saRenderSelectedSchoolPanel=()=>{
  const box=document.getElementById('sa-sel-school-detail'),d=window._saOverviewData;if(!box||!d)return;
  const s=(d.paidSchools||[]).find(x=>Number(x.id)===Number(window._saasState.saSelectedSchoolId))||d.paidSchools?.[0];
  if(!s){box.innerHTML='<div class="msg info">No managed schools yet.</div>';return;}
  const bps=s.bought_plans||[],todayStr=today();
  box.innerHTML=`<div class="doc-card" style="display:block;background:#FAF6EC;border-color:#C8A24A;margin-bottom:14px;"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;"><div><h3 class="m0">🏫 ${esc(s.name)} <small style="color:#64748b;">(${esc(s.slug)} • Ref: ${esc(s.ref_code||'-')}${s.sales_code?` • <span class="badge ok">💼 Sales: ${esc(s.sales_partner_name||'-')} (${esc(s.sales_code)})</span>`:''})</small></h3><div style="font-size:12.5px;margin-top:4px;">Status: <span class="badge ${s.status==='active'?'ok':'lock'}">${esc(s.status)} (${esc(s.plan_status||'-')})</span> • Package: <b>${esc(d.pricing?.[s.system_type]?.label||s.system_type||'PK_BOARDS')}</b> • Valid Until: <b>${esc(s.next_due_date||'-')}</b> • 📞 ${esc(s.phone||'-')}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button class="${s.status==='active'?'red':'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}').then(()=>renderSaasOverview('paid'))">${s.status==='active'?'🔒 Lock School':'🔓 Unlock School'}</button><button class="green btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Subscribe / Custom Date</button><button class="btn-xs" onclick="window._saOpenSchoolDataStats(${s.id})">🗂️ Data & Chats</button><button class="green btn-xs" onclick="window._saOpenSchoolParentPins(${s.id},'${esc(s.name)}')">🔑 Parent PINs</button><button class="btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 Full A-Z</button><button class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button><a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:7px 11px;">⬇️ QR</a></div></div></div><h3 style="margin:10px 0 8px;">📜 Bought Plans for ${esc(s.name)} (${bps.length})</h3><div class="table-wrap"><table><tr><th>#</th><th>Start Date</th><th>Plan Bought</th><th>Amount</th><th>Method</th><th>Ref / Note</th><th>End Date</th><th>Status</th><th>Action</th></tr>${bps.map((b,i)=>`<tr><td>${i+1}</td><td>${esc(b.paid_date)}</td><td><b>${esc(b.month)} ${esc(b.year)}</b></td><td><b>${esc(s.currency||'')} ${b.amount}</b></td><td>${esc(b.method)}</td><td><small>${esc(b.note||'-')}</small></td><td><b>${esc(b.next_due_after||'-')}</b></td><td>${planStatusBadge(b,todayStr)}</td><td>${renderPlanRowActions(s.id,b,`${b.month} ${b.year}`)}</td></tr>`).join('')||'<tr><td colspan="9">No bought plans recorded yet.</td></tr>'}</table></div>`;
};

window._saSwitchOv=function(tab,el){
  $$('#sa-ov-tabs .tab').forEach(t=>t.classList.remove('active'));if(el)el.classList.add('active');
  const d=window._saOverviewData,box=$('#sa-ov-body');if(!d||!box)return;
  if(tab==='pending'){
    box.innerHTML=`<h3>🆕 New Signups (${d.pendingSignups.length})</h3><div class="table-wrap"><table><tr><th>Ref / Logo</th><th>School, Country & Contact</th><th>Plan, Trx & Screenshot</th><th>Action</th></tr>${d.pendingSignups.map((p,i)=>`<tr><td><b>${esc(p.ref_code)}</b><br>${p.sales_code?`<span class="badge ok">💼 ${esc(p.sales_partner_name||'-')} (${esc(p.sales_code)})</span><br>`:''}${p.logo?`<img src="${p.logo}" style="width:42px;height:42px;object-fit:contain;border-radius:8px;border:1px solid #ddd;">`:'<small>No Logo</small>'}</td><td><b>${esc(p.name)}</b> (${esc(p.slug)})<br><span class="badge info">🌍 ${esc(p.country||'PK')}${p.ip_country?` • IP: ${esc(p.ip_country)}`:''}</span>${p.ip_country&&p.country&&p.ip_country!==p.country?' <span class="badge lock">⚠️ Country Mismatch</span>':''}<br><small>Admin: ${esc(p.admin_user)} • 📞 ${esc(p.phone||'-')} • ✉️ ${esc(p.email||'-')}</small></td><td><span class="badge info">${esc(p.billing_cycle)}</span> <b>${esc(p.currency)} ${p.amount}</b><br><small>${esc(p.pay_method)} • <code>${esc(p.trx_id||'-')}</code></small>${p.proof_image?`<br><button class="btn-xs" style="margin-top:4px;" onclick="window._saViewProofImg(window._saOverviewData.pendingSignups[${i}].proof_image,'${esc(p.name)}')">🖼️ Screenshot</button>`:''}</td><td style="display:flex;gap:6px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saApproveSignup(${p.id})">✅ Verify & Build APK</button><button class="red btn-xs" onclick="window._saRejectSignup(${p.id})">✕</button></td></tr>`).join('')||'<tr><td colspan="4">No pending signups.</td></tr>'}</table></div><h3 style="margin-top:18px;">💳 Renewal Requests (${d.renewalRequests.length})</h3><div class="table-wrap"><table><tr><th>Date</th><th>School</th><th>Plan</th><th>Amount, Trx & Screenshot</th><th>Action</th></tr>${d.renewalRequests.map((r,i)=>`<tr><td>${esc((r.created_at||'').slice(0,10))}</td><td><b>${esc(r.school_name)}</b></td><td>${esc(r.billing_cycle||'monthly')}</td><td><b>${esc(r.currency)} ${r.amount}</b><br><small>${esc(r.method)} • <code>${esc(r.trx_id)}</code></small>${r.proof_image?`<br><button class="btn-xs" style="margin-top:4px;" onclick="window._saViewProofImg(window._saOverviewData.renewalRequests[${i}].proof_image,'${esc(r.school_name)}')">🖼️ Screenshot</button>`:''}</td><td><button class="green btn-xs" onclick="window._saApproveRenew(${r.id})">✅ Approve</button> <button class="red btn-xs" onclick="window._saRejectRenew(${r.id})">✕</button></td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div>`;
  }else if(tab==='paid'){
    const cf=window._saasState.saCountryFilter||'',bf=window._saasState.saBranchFilter||'',allL=d.paidSchools||[],parentIds=new Set(allL.filter(x=>Number(x.parent_school_id)>0).map(x=>Number(x.parent_school_id))),nameById=new Map(allL.map(x=>[Number(x.id),x.name])),countries=[...new Set(allL.map(s=>s.country||'PK'))];
    const list=allL.filter(s=>(!cf||(s.country||'PK')===cf)&&(!bf||(bf==='multi'?(Number(s.parent_school_id)>0||parentIds.has(Number(s.id))||Number(s.hq_access_enabled)===1):(Number(s.parent_school_id)===0&&!parentIds.has(Number(s.id))&&Number(s.hq_access_enabled)!==1))));
    const brTag=s=>{if(Number(s.parent_school_id)>0)return ` <span class="badge leave">↳ Branch of ${esc(nameById.get(Number(s.parent_school_id))||'Main')}</span>`;if(parentIds.has(Number(s.id))||Number(s.hq_access_enabled)===1)return ` <span class="badge ok">🏢 Main Campus${Number(s.hq_access_enabled)?' (HQ ON)':''}</span>`;return ' <span class="badge info">🏫 Single</span>';};
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;"><div style="display:flex;gap:8px;align-items:center;flex:1;min-width:260px;flex-wrap:wrap;"><label class="m0" style="white-space:nowrap;"><b>🏫 Select School:</b></label><select id="sa-ov-school-sel" class="custom-select m0" style="flex:1;min-width:220px;" onchange="window._saSelectOverviewSchool(this.value)">${list.map((s,i)=>`<option value="${s.id}" ${Number(s.id)===Number(window._saasState.saSelectedSchoolId)?'selected':''}>#${i+1} [${esc(s.country||'PK')}] ${esc(s.name)} (${esc(s.slug)}) — ${esc(s.status)} | Exp: ${esc(s.next_due_date||'-')}</option>`).join('')||'<option value="">No schools</option>'}</select><select class="custom-select m0" style="width:auto;" onchange="window._saasState.saBranchFilter=this.value;window._saSwitchOv('paid',document.querySelector('#sa-ov-tabs .tab:nth-child(2)'))"><option value="" ${bf===''?'selected':''}>All Types (${allL.length})</option><option value="multi" ${bf==='multi'?'selected':''}>🏢 Main &amp; Branches</option><option value="single" ${bf==='single'?'selected':''}>🏫 Single Schools</option></select><select class="custom-select m0" style="width:auto;" onchange="window._saasState.saCountryFilter=this.value;window._saSwitchOv('paid',document.querySelector('#sa-ov-tabs .tab:nth-child(2)'))"><option value="">🌐 All Countries (${allL.length})</option>${countries.map(c=>`<option value="${esc(c)}" ${c===cf?'selected':''}>🌍 ${esc(c)} (${allL.filter(x=>(x.country||'PK')===c).length})</option>`).join('')}</select></div><button class="btn-xs" onclick="window._saRebuildAllApks()">🔄 Rebuild All School APKs</button></div><div id="sa-sel-school-detail" style="margin-bottom:18px;"></div><h3>📋 Sequential School Directory (${list.length})</h3><div class="table-wrap"><table><tr><th>#</th><th>School & Country</th><th>Active Plan & Bought Count</th><th>Paid / Expiry</th><th>Status / APK</th><th>Quick Actions</th></tr>${list.map((s,i)=>`<tr style="${Number(s.id)===Number(window._saasState.saSelectedSchoolId)?'background:#FAF6EC;':''}"><td><b>${i+1}</b></td><td><b>${esc(s.name)}</b>${brTag(s)} <span class="badge info">${esc(s.country||'PK')}${s.ip_country?` • RegIP:${esc(s.ip_country)}`:''}${s.last_ip_country?` • LiveIP:${esc(s.last_ip_country)}`:''} • Students: ${s.student_count||0}/${Number(s.max_students)>0?s.max_students:'Unlim'}</span>${s.over_limit_spotted?` <span class="badge lock">🚨 SPOTTED: Over Limit (${s.student_count}/${s.max_students})</span>`:''}${s.expiry_state==='expiring_soon'?` <span class="badge leave">⚠️ Expiring (${s.days_to_expiry}d)</span>`:s.expiry_state==='expired_grace'?` <span class="badge lock">⌛ Expired (Grace ${5+s.days_to_expiry}d)</span>`:''}${(s.last_ip_country&&s.country&&s.last_ip_country!==s.country)||(s.ip_country&&s.country&&s.ip_country!==s.country)?' <span class="badge lock">🚨 Country Mismatch</span>':''}<br><small>${esc(s.slug)} • Ref: ${esc(s.ref_code||'-')}${s.sales_code?` • <span class="badge ok">💼 ${esc(s.sales_partner_name||'-')} (${esc(s.sales_code)})</span>`:''} • 📞 ${esc(s.phone||'-')}</small></td><td><span class="badge info">${esc(d.pricing?.[s.system_type]?.label||s.system_type||'PK_BOARDS')}</span><br><small>${esc(s.plan_cycle||'monthly')} • <b>${esc(s.currency||'Rs.')} ${s.monthly_fee||0}</b> • Plans: <b>${(s.bought_plans||[]).length}</b></small></td><td>Paid: ${esc(s.last_paid_date||'-')}<br>Exp: <b>${esc(s.next_due_date||'-')}</b></td><td><span class="badge ${s.status==='active'?'ok':'lock'}">${esc(s.status)} (${esc(s.plan_status||'-')})</span><br><small>APK: ${esc(s.apk_status||'none')}</small></td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button class="green btn-xs" onclick="document.getElementById('sa-ov-school-sel').value='${s.id}';window._saSelectOverviewSchool(${s.id});document.getElementById('sa-sel-school-detail')?.scrollIntoView({behavior:'smooth'});">📋 Select & View Plans</button><button class="${s.status==='active'?'red':'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}').then(()=>renderSaasOverview('paid'))">${s.status==='active'?'🔒 Lock':'🔓 Unlock'}</button><button class="btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Subscribe</button></td></tr>`).join('')||'<tr><td colspan="6">None</td></tr>'}</table></div>`;
    window._saRenderSelectedSchoolPanel();
  }else if(tab==='records'){
    const todayStr=today();
    box.innerHTML=`<div class="table-wrap"><table><tr><th>#</th><th>Start Date</th><th>School</th><th>Plan</th><th>Amount</th><th>Method</th><th>Ref / Trx</th><th>End Date</th><th>Status</th><th>Action</th></tr>${(d.allPayments||[]).map((p,i)=>`<tr><td>${i+1}</td><td>${esc(p.paid_date)}</td><td><b>${esc(p.school_name)}</b></td><td>${esc(p.month)} ${esc(p.year)}</td><td><b>${esc(p.currency||'')} ${p.amount}</b></td><td>${esc(p.method)}</td><td><small>${esc(p.note||'-')}</small></td><td><b>${esc(p.next_due_after||'-')}</b></td><td>${planStatusBadge(p,todayStr)}</td><td style="display:flex;gap:4px;flex-wrap:wrap;">${renderPlanRowActions(p.school_id,p,`${p.school_name} - ${p.month}`)}<button class="btn-xs" onclick="window._saasPrintSubInvoice(${i},true)">🧾</button></td></tr>`).join('')||'<tr><td colspan="10">No records yet.</td></tr>'}</table></div>`;
 }else if(tab==='leads'){
    const leads=d.leads||[];
    box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h3 class="m0">📲 Demo & 24h Trial Leads (${leads.length})</h3><button class="green btn-xs" onclick="window._saExportLeadsCsv()">📥 Export Leads (.CSV)</button></div><div class="table-wrap"><table><tr><th>#</th><th>Date</th><th>Type</th><th>Name & School</th><th>WhatsApp Number</th><th>Country / System</th><th>Action</th></tr>${leads.map((l,i)=>{const waD=String(l.whatsapp||'').replace(/\D/g,'');return `<tr><td>${i+1}</td><td><small>${esc((l.created_at||'').replace('T',' ').slice(0,16))}</small></td><td><span class="badge ${l.lead_type==='trial'?'ok':'info'}">${l.lead_type==='trial'?'⏳ 24h Trial':'🧪 Live Demo'}</span></td><td><b>${esc(l.name)}</b><br><small>${esc(l.school_name||'-')}${l.school_slug?` (${esc(l.school_slug)})`:''}${l.email?` • ${esc(l.email)}`:''}</small></td><td><b><code>${esc(l.whatsapp)}</code></b></td><td>${esc(l.country||'-')} • ${esc(l.system_type||'-')}</td><td><a href="https://wa.me/${esc(waD)}?text=${encodeURIComponent(`Assalam-o-Alaikum ${l.name}! Thank you for trying SchoolField (${l.lead_type}). How can we help you get started?`)}" target="_blank" class="share-btn wa" style="text-decoration:none;padding:5px 10px;font-size:11.5px;">💬 WhatsApp</a></td></tr>`;}).join('')||'<tr><td colspan="7">No leads yet.</td></tr>'}</table></div>`;
  }else{
    box.innerHTML=`<div class="table-wrap"><table><tr><th>#</th><th>School</th><th>Plan Taken</th><th>Trial Expires</th><th>Status</th><th>Actions</th></tr>${d.trialSchools.map((s,i)=>`<tr><td>${i+1}</td><td><b>${esc(s.name)}</b> (${esc(s.slug)})<br><small>📞 <b>${esc(s.phone||'-')}</b> • ✉️ ${esc(s.email||'-')}</small></td><td><span class="badge info">${esc(s.system_type||'PK_BOARDS')}</span><br><small>${esc(s.currency||'Rs.')} ${s.monthly_fee||0}</small></td><td>${esc((s.trial_ends_at||'-').replace('T',' ').slice(0,16))}</td><td><span class="badge ${s.status==='active'?'leave':'lock'}">${esc(s.status)}</span></td><td style="display:flex;gap:4px;"><button class="green btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Subscribe</button><button class="red btn-xs" onclick="window._saDirectUnsubscribe(${s.id},'${esc(s.name)}')">🚫 Unsub</button><button class="btn-xs" onclick="window._saOpenSchoolDataStats(${s.id})">🗂️ Data</button><button class="btn-xs" onclick="window._saInspectFullSchool(${s.id})">📋 A-Z</button><button class="red btn-xs" onclick="deleteSchoolFromSuperAdmin(${s.id},'${esc(s.name)}','')">🗑️</button></td></tr>`).join('')||'<tr><td colspan="6">None</td></tr>'}</table></div>`;
  }
};
window._saExportLeadsCsv=()=>{const ls=window._saOverviewData?.leads||[];if(!ls.length)return toast('No leads','info');const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;const csv=['Date,Type,Name,School,Slug,WhatsApp,Country,System,Email'].concat(ls.map(l=>[q(l.created_at),q(l.lead_type),q(l.name),q(l.school_name),q(l.school_slug),q(l.whatsapp),q(l.country),q(l.system_type),q(l.email)].join(','))).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));a.download=`SchoolField_Leads_${today()}.csv`;document.body.appendChild(a);a.click();a.remove();};

window._saRebuildAllApks=async()=>{toast('Starting APK rebuild for all active schools...','info');toast((await call('POST','/saas/superadmin/rebuild-all-apks')).message);};
window._saApproveSignup=async id=>{toast('Creating DB & APK...','info');toast((await call('POST',`/saas/superadmin/pending-signup/${id}/approve`)).message);renderSaasOverview();pollPortalAlerts();};
window._saRejectSignup=async id=>{await call('POST',`/saas/superadmin/pending-signup/${id}/reject`);toast('Rejected');renderSaasOverview();pollPortalAlerts();};
window._saApproveRenew=async id=>{toast('Approving...','info');toast((await call('POST',`/saas/superadmin/payments/${id}/approve`)).message);renderSaasOverview();pollPortalAlerts();};
window._saRejectRenew=async id=>{await call('POST',`/saas/superadmin/payments/${id}/reject`);toast('Rejected');renderSaasOverview();pollPortalAlerts();};
window._saBuildApkQuick=async id=>{toast('Starting APK...','info');try{toast((await call('POST',`/saas/superadmin/school/${id}/build-apk`)).message);}catch(e){}};
window._saInspectFullSchool=async id=>{
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading A-Z Record...</div>';
  const d=await call('GET',`/saas/superadmin/school/${id}/full-record`),s=d.school,todayStr=today();
  b.innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><div><h2 class="m0">📋 ${esc(s.name)}</h2><small>${esc(s.slug)} • Ref: ${esc(s.ref_code||'-')} • ${esc(s.system_type)} (${esc(s.plan_cycle||'monthly')}) • 📞 ${esc(s.phone||'-')} • ✉️ ${esc(s.email||'-')}</small></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="${s.status==='active'?'red':'green'} btn-xs" onclick="toggleSchoolStatus(${s.id},'${s.status}').then(()=>window._saInspectFullSchool(${s.id}))">${s.status==='active'?'🔒 Lock':'🔓 Unlock'}</button><button class="green btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Subscribe / Date</button><button class="green btn-xs" onclick="window._saOpenSchoolParentPins(${s.id},'${esc(s.name)}')">🔑 Parent PINs</button><button class="btn-xs" onclick="window._saOpenSchoolDataStats(${s.id})">🗂️ Data & Chats</button><button class="btn-xs" onclick="downloadSchoolFullData(${s.id},'${esc(s.name)}')">📥 Full Backup</button><button class="btn-xs" onclick="window._saBuildApkQuick(${s.id})">📱 Build APK</button><a href="/api/saas/qr/${esc(s.slug)}?download=1" download class="badge info" style="text-decoration:none;padding:8px 12px;">⬇️ QR</a><button class="gray btn-xs" onclick="renderSaasOverview('paid')">← Back</button></div></div><div class="stat-summary-bar"><div class="stat-chip"><small>Admins</small><b>${d.admins.length}</b></div><div class="stat-chip"><small>Teachers</small><b>${d.teachers.length}</b></div><div class="stat-chip"><small>Students</small><b>${d.students.length}</b></div><div class="stat-chip"><small>Bought Plans</small><b>${d.billingHistory.length}</b></div></div><h3>📜 Bought Plans (${d.billingHistory.length})</h3><div class="table-wrap"><table><tr><th>#</th><th>Start Date</th><th>Plan</th><th>Amount</th><th>Method</th><th>End Date</th><th>Status</th><th>Action</th></tr>${d.billingHistory.map((p,i)=>`<tr><td>${i+1}</td><td>${esc(p.paid_date)}</td><td><b>${esc(p.month)} ${esc(p.year)}</b></td><td><b>${esc(s.currency||'')} ${p.amount}</b></td><td>${esc(p.method)}</td><td><b>${esc(p.next_due_after||'-')}</b></td><td>${planStatusBadge(p,todayStr)}</td><td>${renderPlanRowActions(s.id,p,`${p.month} ${p.year}`)}</td></tr>`).join('')||'<tr><td colspan="8">None</td></tr>'}</table></div><h3>👑 Admins</h3><div class="table-wrap"><table><tr><th>Name</th><th>User</th><th>Saved Password</th><th>Action</th></tr>${d.admins.map(a=>`<tr><td>${esc(a.name)}</td><td><code>${esc(a.user)}</code></td><td>${a.pass_plain?`<code>${esc(a.pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(a.pass_plain)}')">📋</button>`:'<small>Captures on login</small>'}</td><td><button class="btn-xs" onclick="window._saQuickSetPass(${s.id},'Admin',${a.id},'${esc(a.user)}')">🔑 Set Pass</button></td></tr>`).join('')||'<tr><td colspan="4">None</td></tr>'}</table></div><h3>👨‍🏫 Teachers</h3><div class="table-wrap"><table><tr><th>Name</th><th>User</th><th>Phone</th><th>Saved Password</th><th>Manage</th></tr>${d.teachers.map(t=>`<tr><td>${esc(t.name)}</td><td><code>${esc(t.email)}</code></td><td>${esc(t.phone||'-')}</td><td>${t.pass_plain?`<code>${esc(t.pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(t.pass_plain)}')">📋</button>`:'<small>Captures on login</small>'}</td><td style="display:flex;gap:4px;"><button class="green btn-xs" onclick="window._saViewTeacherFull(${s.id},${t.id})">⚙️ Manage</button><button class="btn-xs" onclick="window._saQuickSetPass(${s.id},'Teacher',${t.id},'${esc(t.email)}')">🔑 Pass</button></td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div><h3>🎓 Students &amp; Parent Passwords</h3><div class="table-wrap"><table><tr><th>Name</th><th>Parent</th><th>Class / Roll</th><th>Login Key &amp; Saved PIN</th><th>Manage</th></tr>${d.students.map(st=>`<tr><td>${esc(st.name)}</td><td>${esc(st.parent_name||'-')}<br><small>📞 ${esc(st.phone||'-')}</small></td><td>${esc(st.class)} / ${esc(st.roll||'-')}</td><td><code>${esc(st.cnic||'-')}</code><br>${st.parent_pass_plain?`🔑 <code>${esc(st.parent_pass_plain)}</code> <button class="btn-xs" onclick="window._saCopyText('${esc(st.parent_pass_plain)}')">📋</button>`:'<small style="color:#64748b;">1st Login Pending</small>'}</td><td style="display:flex;gap:4px;flex-wrap:wrap;"><button class="green btn-xs" onclick="window._saViewStudentFull(${s.id},${st.id})">⚙️ Manage</button><button class="btn-xs" onclick="window._saQuickSetParentPin(${s.id},'${esc(st.cnic||'')}')">🔑 PIN</button><button class="red btn-xs" onclick="window._saKickParentSessions(${s.id},'${esc(st.cnic||'')}')">🚪 Kick</button></td></tr>`).join('')||'<tr><td colspan="5">None</td></tr>'}</table></div></div>`;
};

async function renderSaasPaymentsConfig(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading Gateways...</div>';
  const cfg=await call('GET','/saas/superadmin/config');window._saSaasCfg=cfg;const list=cfg.custom_payments||[];
  b.innerHTML=`<div class="sa-hero-head"><div><h2>💳 Foreign & Local Gateways + Country Modes</h2><small>Select Manual Only, Auto (Polar/Paddle) Only, or Both + Pick Exact Methods per Country</small></div><button class="green btn-xs" onclick="window._saOpenPayMethodModal(-1)">➕ Add Custom Gateway</button></div><div class="card"><div class="row theme-filter-bar"><div><label>Platform URL</label><input id="scfg-url" class="custom-input" value="${esc(cfg.platform_url||location.origin)}"></div><div><label>Trial Hours</label><input id="scfg-trial" type="number" class="custom-input" value="${cfg.trial_hours||24}"></div><div><label>Demo Timer (Min)</label><input id="scfg-demo" type="number" class="custom-input" value="${cfg.demo_minutes||60}"></div><div><label>Log Retention (Days)</label><input id="scfg-logdays" type="number" class="custom-input" value="${cfg.log_retention_days||30}"></div></div><div class="doc-card" style="background:#FAF5E8;border-color:var(--gold-primary);"><div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;"><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="scfg-freetrial" ${cfg.free_trial_enabled?'checked':''} onchange="window._saQuickToggleTrial(this.checked)"><span><b>24h Free Trial:</b> <span class="badge ${cfg.free_trial_enabled?'ok':'lock'}">${cfg.free_trial_enabled?'ON':'PAID ONLY'}</span></span></label><label style="display:flex;align-items:center;gap:8px;margin:0;cursor:pointer;"><input type="checkbox" id="scfg-autolock" ${cfg.auto_lock_expired?'checked':''}> <span>Auto-Lock Expired Schools</span></label></div><button class="red btn-xs" onclick="window._saRunCleanup()">🧹 Run Cleanup</button></div><h3>🌐 All Gateways (EasyPaisa, JazzCash, Bank, Polar, Paddle, Binance, PayPal, Payoneer, Custom)</h3><div class="table-wrap"><table><tr><th>Gateway</th><th>Scope</th><th>Fields / Link</th><th>Status</th><th>Actions</th></tr>${list.map((m,idx)=>`<tr><td><b>${esc(m.title)}</b></td><td><select class="custom-select m0" style="padding:5px 28px 5px 10px;font-size:12px;" onchange="window._saChangeScope(${idx},this.value)"><option value="PK" ${m.scope==='PK'?'selected':''}>🇵🇰 Pakistan</option><option value="US" ${m.scope==='US'?'selected':''}>🇺🇸 USA Only</option><option value="ME" ${m.scope==='ME'?'selected':''}>🇦🇪 Middle East</option><option value="UK" ${m.scope==='UK'?'selected':''}>🇬🇧 UK Only</option><option value="IN" ${m.scope==='IN'?'selected':''}>🇮🇳 India Only</option><option value="GLOBAL" ${m.scope==='GLOBAL'?'selected':''}>🌍 All Foreign</option><option value="ALL" ${m.scope==='ALL'?'selected':''}>🌐 All Countries</option></select></td><td>${m.checkout_url?`<div><small>🔗 ${esc(m.checkout_url)}</small></div>`:''}${(m.fields||[]).map(f=>`<div style="font-size:12px;"><b>${esc(f.label)}:</b> <code>${esc(f.value)}</code></div>`).join('')}</td><td><button class="${m.enabled?'green':'gray'} btn-xs" onclick="window._saTogglePayMethod(${idx})">${m.enabled?'✅ ON':'⭕ OFF'}</button></td><td style="display:flex;gap:4px;"><button class="btn-xs" onclick="window._saOpenPayMethodModal(${idx})">✏️ Edit</button><button class="red btn-xs" onclick="window._saDelPayMethod(${idx})">🗑️</button></td></tr>`).join('')}</table></div><div class="row theme-filter-bar"><div><label>Polar Webhook Secret</label><input id="scfg-psec" type="password" class="custom-input" value="${esc(cfg.polar_webhook_secret||'')}" placeholder="whsec_..."></div><div><label>Paddle Webhook Secret</label><input id="scfg-padsec" type="password" class="custom-input" value="${esc(cfg.paddle_webhook_secret||'')}" placeholder="pdl_ntfset_..."></div></div>${(()=>{const dm=cfg.discounts?.mode||'months',isP=dm==='percent';return `<div class="doc-card" style="display:block;background:#EEF6F0;border-color:#16a34a;margin:14px 0;"><b>🏷️ Global Discount System (% Wise OR No. of Months Free) — Starter & All Plans Follow This</b><div class="row" style="margin-top:8px;align-items:end;"><div><label style="font-size:11.5px;">Discount Type</label><select id="scfg-dmode" class="custom-select m0" onchange="window._saToggleDiscountModeUI(this.value)"><option value="months" ${!isP?'selected':''}>📅 No. of Months Free</option><option value="percent" ${isP?'selected':''}>💯 Percentage (%)</option></select></div><div><label id="scfg-d6-lbl" style="font-size:11.5px;">6-Month (${isP?'% Off':'Months Free'})</label><input id="scfg-d6" type="number" step="0.01" class="custom-input m0" value="${isP?(cfg.discounts?.six_month_pct??0):(cfg.discounts?.six_month_val??0)}"></div><div><label id="scfg-d1y-lbl" style="font-size:11.5px;">1-Year (${isP?'% Off':'Months Free'})</label><input id="scfg-d1y" type="number" step="0.01" class="custom-input m0" value="${isP?(cfg.discounts?.yearly_pct??8.33):(cfg.discounts?.yearly_val??1)}"></div><div><label id="scfg-d5y-lbl" style="font-size:11.5px;">5-Year (${isP?'% Off':'Months Free'})</label><input id="scfg-d5y" type="number" step="0.01" class="custom-input m0" value="${isP?(cfg.discounts?.five_year_pct??16.67):(cfg.discounts?.five_year_val??10)}"></div><button type="button" class="green btn-xs" onclick="window._saApplyDiscountPctAll()">⚡ Apply to All Countries & Plans</button></div></div>`;})()}
${(()=>{const renderCountryRows=entries=>entries.map(([k,p])=>{const am=Array.isArray(p.allowed_methods)?p.allowed_methods:[],isPkC=(p.country||(k.startsWith('PK')?'PK':'INTL'))==='PK';return `<tr><td><b>${esc(p.label)}</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">${list.filter(m=>m.enabled).map(m=>{const defMatch=m.scope==='ALL'||(m.scope==='GLOBAL'&&!isPkC)||m.scope===p.country,chk=am.length?am.includes(m.id):defMatch;return `<label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;margin:0;"><input type="checkbox" class="scfg-am" data-key="${k}" value="${esc(m.id)}" ${chk?'checked':''}> ${esc(m.title)}</label>`;}).join('')}</div></td><td><select class="scfg-pmode custom-select m0" data-key="${k}" style="padding:6px 26px 6px 8px;font-size:12px;"><option value="manual" ${p.checkout_mode==='manual'?'selected':''}>Manual Only</option><option value="auto" ${p.checkout_mode==='auto'?'selected':''}>Auto Only</option><option value="both" ${(!p.checkout_mode||p.checkout_mode==='both')?'selected':''}>Both</option></select></td><td><input list="sf-cur-list" class="scfg-pcur custom-input m0" data-key="${k}" value="${esc(p.currency)}" placeholder="$, AED, SAR..."><datalist id="sf-cur-list"><option value="$"><option value="AED"><option value="SAR"><option value="QAR"><option value="KWD"><option value="OMR"><option value="BHD"><option value="Rs."><option value="£"><option value="₹"><option value="€"></datalist></td><td><input type="number" class="scfg-psetup custom-input m0" data-key="${k}" value="${p.setup_fee||0}" placeholder="Install Fee" title="Applies to ALL Plans of this country" style="margin-bottom:4px!important;min-width:90px!important;"><input type="number" class="scfg-pmaxst custom-input m0" data-key="${k}" value="${p.max_students||0}" placeholder="0=Unlim" style="margin-bottom:4px!important;min-width:90px!important;"><button type="button" class="green btn-xs" onclick="window._saEditCountryTiersModal('${k}')">📊 Plans (${(p.tiers||[]).length||4})</button></td><td><input type="number" class="scfg-pamt custom-input m0" data-key="${k}" value="${p.price}" placeholder="1M" oninput="window._saAutoCalcRowPrices('${k}',this.value)" style="margin-bottom:3px!important;"><input type="number" class="scfg-p6amt custom-input m0" data-key="${k}" value="${p.six_month_price||p.price*6}" placeholder="6M" style="margin-bottom:3px!important;"><input type="number" class="scfg-pyamt custom-input m0" data-key="${k}" value="${p.yearly_price||p.price*11}" placeholder="1Y" style="margin-bottom:3px!important;"><input type="number" class="scfg-p5yamt custom-input m0" data-key="${k}" value="${p.five_year_price||p.price*50}" placeholder="5Y"></td><td><input class="scfg-purl custom-input m0" data-key="${k}" value="${esc(p.polar_url||'')}" placeholder="Polar 1M" style="margin-bottom:3px!important;"><input class="scfg-p6url custom-input m0" data-key="${k}" value="${esc(p.polar_6m_url||'')}" placeholder="Polar 6M" style="margin-bottom:3px!important;"><input class="scfg-pyurl custom-input m0" data-key="${k}" value="${esc(p.polar_yearly_url||'')}" placeholder="Polar 1Y" style="margin-bottom:3px!important;"><input class="scfg-padurl custom-input m0" data-key="${k}" value="${esc(p.paddle_url||'')}" placeholder="Paddle 1M" style="margin-bottom:3px!important;"><input class="scfg-pad6url custom-input m0" data-key="${k}" value="${esc(p.paddle_6m_url||'')}" placeholder="Paddle 6M" style="margin-bottom:3px!important;"><input class="scfg-padyurl custom-input m0" data-key="${k}" value="${esc(p.paddle_yearly_url||'')}" placeholder="Paddle 1Y"></td></tr>`;}).join('');return `<h3>💰 Global & Main Countries Pricing</h3><div class="table-wrap"><table><tr><th>Region & Gateways</th><th>Mode</th><th>Currency</th><th>Install / Students</th><th>1M / 6M / 1Y / 5Y</th><th>Polar / Paddle Links</th></tr>${renderCountryRows(Object.entries(cfg.pricing).filter(([k])=>!k.startsWith('ME_')))}</table></div><h3>🕌 Middle East (All Middle East Countries — 1 Unified Price in $)</h3><div class="table-wrap"><table><tr><th>Middle East Country & Gateways</th><th>Mode</th><th>Currency</th><th>Install / Students</th><th>1M / 6M / 1Y / 5Y</th><th>Polar / Paddle Links</th></tr>${renderCountryRows(Object.entries(cfg.pricing).filter(([k])=>k.startsWith('ME_')))}</table></div>`;})()}
<button class="green w-100" onclick="window._saSaveSaasConfig()">💾 Save All Settings</button></div>`;
}
window._saQuickToggleTrial=async isOn=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));cfg.free_trial_enabled=!!isOn;await call('PUT','/saas/superadmin/config',cfg);toast(isOn?'✅ Free Trial ON!':'🔒 Paid Only!');renderSaasPaymentsConfig();};
window._saChangeScope=async(idx,val)=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));if(cfg.custom_payments[idx]){cfg.custom_payments[idx].scope=val;await call('PUT','/saas/superadmin/config',cfg);window._saSaasCfg=cfg;toast('Updated!');}};
window._saTogglePayMethod=async idx=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));if(cfg.custom_payments[idx])cfg.custom_payments[idx].enabled=!cfg.custom_payments[idx].enabled;await call('PUT','/saas/superadmin/config',cfg);renderSaasPaymentsConfig();};
window._saDelPayMethod=async idx=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));cfg.custom_payments.splice(idx,1);await call('PUT','/saas/superadmin/config',cfg);renderSaasPaymentsConfig();};
window._saOpenPayMethodModal=(editIdx=-1)=>{const cfg=window._saSaasCfg||{},ex=editIdx>=0?(cfg.custom_payments||[])[editIdx]:null,fields=ex&&Array.isArray(ex.fields)&&ex.fields.length?ex.fields:[{label:'Account / Pay ID',value:''}];openModalBox(`<h3 style="margin-top:0;">${ex?'✏️ Edit Gateway':'➕ Add Payment Method'}</h3><label>Country Scope</label><select id="pm-scope" class="custom-select"><option value="PK" ${ex?.scope==='PK'?'selected':''}>🇵🇰 Pakistan</option><option value="US" ${ex?.scope==='US'?'selected':''}>🇺🇸 USA Only</option><option value="ME" ${ex?.scope==='ME'?'selected':''}>🇦🇪 Middle East</option><option value="UK" ${ex?.scope==='UK'?'selected':''}>🇬🇧 UK Only</option><option value="IN" ${ex?.scope==='IN'?'selected':''}>🇮🇳 India Only</option><option value="GLOBAL" ${ex?.scope==='GLOBAL'?'selected':''}>🌍 All Foreign</option><option value="ALL" ${ex?.scope==='ALL'?'selected':''}>🌐 All Countries</option></select><label>Title</label><input id="pm-title" class="custom-input" value="${esc(ex?.title||'')}" placeholder="e.g. Polar.sh, Paddle, Binance Pay, PayPal"><label>Checkout Link (Optional)</label><input id="pm-url" class="custom-input" value="${esc(ex?.checkout_url||'')}" placeholder="https://..."><div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;"><label class="m0">Custom Fields</label><button type="button" class="btn-xs" onclick="window._saAddCustomFieldRow()">➕ Add Field</button></div><div id="pm-fields-wrap">${fields.map(f=>`<div class="pm-field-row" style="display:flex;gap:6px;margin-bottom:6px;align-items:center;"><input class="pm-flbl custom-input m0" value="${esc(f.label)}" placeholder="Label"><input class="pm-fval custom-input m0" value="${esc(f.value)}" placeholder="Value"><button type="button" class="red btn-xs" onclick="this.parentElement.remove()">✕</button></div>`).join('')}</div><button class="green w-100" style="margin-top:10px;" onclick="window._saSavePayMethod(${editIdx})">💾 Save</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:6px;">Cancel</button>`,'520px');};
window._saAddCustomFieldRow=()=>{const w=$('#pm-fields-wrap');if(w)w.insertAdjacentHTML('beforeend',`<div class="pm-field-row" style="display:flex;gap:6px;margin-bottom:6px;align-items:center;"><input class="pm-flbl custom-input m0" placeholder="Label"><input class="pm-fval custom-input m0" placeholder="Value"><button type="button" class="red btn-xs" onclick="this.parentElement.remove()">✕</button></div>`);};
window._saSavePayMethod=async editIdx=>{const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{})),title=$('#pm-title').value.trim();if(!title)return toast('Title required','error');const fields=[];$$('.pm-field-row').forEach(r=>{const l=r.querySelector('.pm-flbl')?.value.trim(),v=r.querySelector('.pm-fval')?.value.trim();if(l||v)fields.push({label:l||'Details',value:v||''});});const obj={id:editIdx>=0?cfg.custom_payments[editIdx].id:('cp_'+Date.now()),scope:$('#pm-scope').value,gateway:title.toLowerCase().includes('polar')?'polar':title.toLowerCase().includes('paddle')?'paddle':'custom',type:$('#pm-url').value.trim()?'checkout_link':'manual',title,checkout_url:$('#pm-url').value.trim(),fields,enabled:editIdx>=0?cfg.custom_payments[editIdx].enabled:true};cfg.custom_payments=cfg.custom_payments||[];if(editIdx>=0)cfg.custom_payments[editIdx]=obj;else cfg.custom_payments.push(obj);await call('PUT','/saas/superadmin/config',cfg);$('.modal-overlay').remove();toast('✅ Saved!');renderSaasPaymentsConfig();};
window._saCalcFrom1M=(base1M,c)=>{
  const p=Number(base1M)||0,mode=$('#scfg-dmode')?.value||window._saSaasCfg?.discounts?.mode||'months';
  const v6=Number($('#scfg-d6')?.value ?? 0)||0,v1y=Number($('#scfg-d1y')?.value ?? (mode==='percent'?8.33:1))||0,v5y=Number($('#scfg-d5y')?.value ?? (mode==='percent'?16.67:10))||0;
  if(mode==='percent'){if(c==='5years')return Math.max(0,Math.round(p*60*(1-v5y/100)));if(c==='yearly')return Math.max(0,Math.round(p*12*(1-v1y/100)));if(c==='6months')return Math.max(0,Math.round(p*6*(1-v6/100)));return p;}
  if(c==='5years')return Math.max(0,Math.round(p*Math.max(1,60-v5y)));if(c==='yearly')return Math.max(0,Math.round(p*Math.max(1,12-v1y)));if(c==='6months')return Math.max(0,Math.round(p*Math.max(1,6-v6)));return p;
};
window._saToggleDiscountModeUI=mode=>{
  const isP=mode==='percent',d=window._saSaasCfg?.discounts||{};
  if($('#scfg-d6-lbl'))$('#scfg-d6-lbl').textContent=`6-Month (${isP?'% Off':'Months Free'})`;
  if($('#scfg-d1y-lbl'))$('#scfg-d1y-lbl').textContent=`1-Year (${isP?'% Off':'Months Free'})`;
  if($('#scfg-d5y-lbl'))$('#scfg-d5y-lbl').textContent=`5-Year (${isP?'% Off':'Months Free'})`;
  if($('#scfg-d6'))$('#scfg-d6').value=isP?(d.six_month_pct??0):(d.six_month_val??0);
  if($('#scfg-d1y'))$('#scfg-d1y').value=isP?(d.yearly_pct??8.33):(d.yearly_val??1);
  if($('#scfg-d5y'))$('#scfg-d5y').value=isP?(d.five_year_pct??16.67):(d.five_year_val??10);
};
window._saAutoCalcRowPrices=(k,v)=>{
  const p6=document.querySelector(`.scfg-p6amt[data-key="${k}"]`),p1y=document.querySelector(`.scfg-pyamt[data-key="${k}"]`),p5y=document.querySelector(`.scfg-p5yamt[data-key="${k}"]`);
  if(p6)p6.value=window._saCalcFrom1M(v,'6months');if(p1y)p1y.value=window._saCalcFrom1M(v,'yearly');if(p5y)p5y.value=window._saCalcFrom1M(v,'5years');
};
window._saReadDiscountsObj=()=>{
  const prev=window._saSaasCfg?.discounts||{},mode=$('#scfg-dmode')?.value||prev.mode||'months',v6=Number($('#scfg-d6')?.value)||0,v1y=Number($('#scfg-d1y')?.value)||0,v5y=Number($('#scfg-d5y')?.value)||0;
  return mode==='percent'?{...prev,mode,six_month_pct:v6,yearly_pct:v1y,five_year_pct:v5y}:{...prev,mode,six_month_val:v6,yearly_val:v1y,five_year_val:v5y};
};
window._saApplyDiscountPctAll=async()=>{
  const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));cfg.discounts=window._saReadDiscountsObj();
  for(const k of Object.keys(cfg.pricing||{})){
    const p=cfg.pricing[k],base=Number(document.querySelector(`.scfg-pamt[data-key="${k}"]`)?.value||p.price)||0;
    p.price=base;p.six_month_price=window._saCalcFrom1M(base,'6months');p.yearly_price=window._saCalcFrom1M(base,'yearly');p.five_year_price=window._saCalcFrom1M(base,'5years');
    if(Array.isArray(p.tiers))p.tiers.forEach(t=>{const tb=Number(t.price)||0;t.six_month_price=window._saCalcFrom1M(tb,'6months');t.yearly_price=window._saCalcFrom1M(tb,'yearly');t.five_year_price=window._saCalcFrom1M(tb,'5years');});
  }
  await call('PUT','/saas/superadmin/config',cfg);toast('✅ Discounts Applied to All Countries & Plans!');renderSaasPaymentsConfig();
};
window._saSaveSaasConfig=async()=>{
  const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{}));cfg.discounts=window._saReadDiscountsObj();
  cfg.platform_url=$('#scfg-url').value.trim();cfg.free_trial_enabled=!!$('#scfg-freetrial').checked;cfg.trial_hours=Number($('#scfg-trial').value)||24;cfg.demo_minutes=Number($('#scfg-demo').value)||60;cfg.log_retention_days=Number($('#scfg-logdays').value)||30;cfg.auto_lock_expired=!!$('#scfg-autolock').checked;cfg.polar_webhook_secret=$('#scfg-psec').value.trim();cfg.paddle_webhook_secret=$('#scfg-padsec').value.trim();
  $$('.scfg-pcur').forEach(inp=>{const k=inp.dataset.key;if(cfg.pricing[k]){
    const sf=Number(document.querySelector(`.scfg-psetup[data-key="${k}"]`)?.value)||0;
    cfg.pricing[k].checkout_mode=document.querySelector(`.scfg-pmode[data-key="${k}"]`).value;cfg.pricing[k].currency=inp.value.trim();cfg.pricing[k].setup_fee=sf;cfg.pricing[k].max_students=Number(document.querySelector(`.scfg-pmaxst[data-key="${k}"]`)?.value)||0;
    cfg.pricing[k].price=Number(document.querySelector(`.scfg-pamt[data-key="${k}"]`).value)||0;cfg.pricing[k].six_month_price=Number(document.querySelector(`.scfg-p6amt[data-key="${k}"]`).value)||0;cfg.pricing[k].yearly_price=Number(document.querySelector(`.scfg-pyamt[data-key="${k}"]`).value)||0;cfg.pricing[k].five_year_price=Number(document.querySelector(`.scfg-p5yamt[data-key="${k}"]`)?.value)||(cfg.pricing[k].price*50);
    if(Array.isArray(cfg.pricing[k].tiers))cfg.pricing[k].tiers.forEach(t=>{t.setup_fee=sf;});
    cfg.pricing[k].polar_url=document.querySelector(`.scfg-purl[data-key="${k}"]`).value.trim();cfg.pricing[k].polar_6m_url=document.querySelector(`.scfg-p6url[data-key="${k}"]`).value.trim();cfg.pricing[k].polar_yearly_url=document.querySelector(`.scfg-pyurl[data-key="${k}"]`).value.trim();cfg.pricing[k].paddle_url=document.querySelector(`.scfg-padurl[data-key="${k}"]`).value.trim();cfg.pricing[k].paddle_6m_url=document.querySelector(`.scfg-pad6url[data-key="${k}"]`).value.trim();cfg.pricing[k].paddle_yearly_url=document.querySelector(`.scfg-padyurl[data-key="${k}"]`).value.trim();cfg.pricing[k].allowed_methods=Array.from(document.querySelectorAll(`.scfg-am[data-key="${k}"]:checked`)).map(x=>x.value);
  }});
  await call('PUT','/saas/superadmin/config',cfg);
  try{localStorage.removeItem('schoolhub_boot_cache');}catch(e){}
  await fetchSaasBootstrap(true);
  toast('✅ Saved & Reflected Live Across All Portals!');
  renderSaasPaymentsConfig();
};
window._saEditCountryTiersModal=k=>{
  const cfg=window._saSaasCfg||{},p=cfg.pricing?.[k];if(!p)return;
  const tiers=Array.isArray(p.tiers)&&p.tiers.length?p.tiers:[{id:'t1',name:'Starter (Up to 250)',max_students:250,setup_fee:p.setup_fee||0,price:p.price,six_month_price:p.six_month_price,yearly_price:p.yearly_price}];
  const rowHtml=(t,i)=>{const p1=Number(t.price)||0;return `<div class="doc-card sa-tier-row" data-tid="${esc(t.id||('t'+(Date.now()+i)))}" style="display:block;background:#FAF6EC;margin-bottom:8px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b>Plan #${i+1}</b><button type="button" class="red btn-xs" onclick="if(document.querySelectorAll('.sa-tier-row').length>1)this.closest('.sa-tier-row').remove();else toast('Keep at least 1 plan','error');">🗑️</button></div><div class="row"><div><label style="font-size:11px;">Plan Name</label><input class="st-nm custom-input m0" value="${esc(t.name)}"></div><div><label style="font-size:11px;">Max Students (0=Unlim)</label><input type="number" class="st-mx custom-input m0" value="${Number(t.max_students)||0}"></div><div><label style="font-size:11px;">Install Fee (${esc(p.currency)})</label><input type="number" class="st-sf custom-input m0" value="${Number(t.setup_fee)||0}"></div></div><div class="row" style="margin-top:6px;"><div><label style="font-size:11px;">1 Month</label><input type="number" class="st-1m custom-input m0" value="${p1}" oninput="const r=this.closest('.sa-tier-row'),v=Number(this.value)||0;r.querySelector('.st-6m').value=window._saCalcFrom1M(v,'6months');r.querySelector('.st-1y').value=window._saCalcFrom1M(v,'yearly');r.querySelector('.st-5y').value=window._saCalcFrom1M(v,'5years');"></div><div><label style="font-size:11px;">6 Months (6x)</label><input type="number" class="st-6m custom-input m0" value="${Number(t.six_month_price)||(p1*6)}"></div><div><label style="font-size:11px;">1 Year (11x • 1M Off)</label><input type="number" class="st-1y custom-input m0" value="${Number(t.yearly_price)||(p1*11)}"></div><div><label style="font-size:11px;">5 Years (50x)</label><input type="number" class="st-5y custom-input m0" value="${Number(t.five_year_price)||(p1*50)}"></div></div></div>`;};
  openModalBox(`<h3 style="margin-top:0;">📊 Student Plans — ${esc(p.label)} (${esc(p.currency)})</h3><div id="sa-tiers-wrap" style="max-height:60vh;overflow-y:auto;">${tiers.map(rowHtml).join('')}</div><button type="button" class="btn-xs" style="margin:6px 0 10px;" onclick="window._saAddCountryTierRow('${esc(p.currency)}')">➕ Add Plan Tier</button><button type="button" class="green w-100" onclick="window._saSaveCountryTiers('${k}')">💾 Save Plans</button><button type="button" class="gray w-100" style="margin-top:6px;" onclick="this.closest('.modal-overlay').remove()">Cancel</button>`,'660px');
};
window._saAddCountryTierRow=cur=>{const w=$('#sa-tiers-wrap');if(!w)return;const idx=w.querySelectorAll('.sa-tier-row').length+1;w.insertAdjacentHTML('beforeend',`<div class="doc-card sa-tier-row" data-tid="t_${Date.now()}" style="display:block;background:#FAF6EC;margin-bottom:8px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b>Plan #${idx}</b><button type="button" class="red btn-xs" onclick="this.closest('.sa-tier-row').remove()">🗑️</button></div><div class="row"><div><label style="font-size:11px;">Plan Name</label><input class="st-nm custom-input m0" value="Custom Plan ${idx}"></div><div><label style="font-size:11px;">Max Students (0 = Unlimited)</label><input type="number" class="st-mx custom-input m0" value="500"></div><div><label style="font-size:11px;">Install Fee (${esc(cur)})</label><input type="number" class="st-sf custom-input m0" value="0"></div></div><div class="row" style="margin-top:6px;"><div><label style="font-size:11px;">1 Month</label><input type="number" class="st-1m custom-input m0" value="5000"></div><div><label style="font-size:11px;">6 Months</label><input type="number" class="st-6m custom-input m0" value="26000"></div><div><label style="font-size:11px;">1 Year</label><input type="number" class="st-1y custom-input m0" value="50000"></div></div></div>`);};
window._saSaveCountryTiers=async k=>{
  const cfg=JSON.parse(JSON.stringify(window._saSaasCfg||{})),p=cfg.pricing?.[k];if(!p)return;
  const rows=Array.from(document.querySelectorAll('.sa-tier-row')).map((r,i)=>({id:r.dataset.tid||('t'+(i+1)),name:r.querySelector('.st-nm').value.trim()||`Plan ${i+1}`,max_students:Number(r.querySelector('.st-mx').value)||0,setup_fee:Number(r.querySelector('.st-sf').value)||0,price:Number(r.querySelector('.st-1m').value)||0,six_month_price:Number(r.querySelector('.st-6m').value)||0,yearly_price:Number(r.querySelector('.st-1y').value)||0,five_year_price:Number(r.querySelector('.st-5y')?.value)||0}));
  p.tiers=rows;if(rows[0]){p.price=rows[0].price;p.six_month_price=rows[0].six_month_price;p.yearly_price=rows[0].yearly_price;p.setup_fee=rows[0].setup_fee;p.max_students=rows[0].max_students;}
  await call('PUT','/saas/superadmin/config',cfg);$('.modal-overlay')?.remove();toast('✅ Country Student Plans Saved!');renderSaasPaymentsConfig();
};
window._saRunCleanup=async()=>{toast('Cleaning...','info');toast('✅ Done! '+((await call('POST','/saas/superadmin/run-cleanup')).summary?.join(', ')||''));};

window._saOpenPaymentScheduleModal=async(filter='all')=>{
  openModalBox('<div id="sa-sched-box" style="padding:20px;text-align:center;">Loading Payment Due Dates &amp; Plan History...</div>','880px');
  const d=window._saOverviewData||await call('GET','/saas/superadmin/overview');window._saOverviewData=d;
  const schools=[...(d.paidSchools||[])].sort((a,b)=>(a.days_to_expiry??9999)-(b.days_to_expiry??9999));
  window._saRenderPaymentSchedule(schools,filter);
};
window._saRenderPaymentSchedule=(schools,filter='all')=>{
  const box=document.getElementById('sa-sched-box');if(!box)return;
  const list=schools.filter(s=>{
    if(filter==='overdue')return s.days_to_expiry<0||s.status==='locked';
    if(filter==='soon')return s.days_to_expiry>=0&&s.days_to_expiry<=7&&s.plan_status!=='trial';
    if(filter==='active')return s.status==='active'&&s.days_to_expiry>7;
    return true;
  });
  const rows=list.map((s,i)=>{
    const dExp=s.days_to_expiry,badge=s.status==='locked'?'<span class="badge lock">🔒 Locked</span>':s.plan_status==='trial'?'<span class="badge info">⏳ Trial</span>':dExp<0?'<span class="badge lock">🚨 Overdue ('+Math.abs(dExp)+'d)</span>':dExp<=7?'<span class="badge leave">⚠️ Due in '+dExp+'d</span>':'<span class="badge ok">✅ '+dExp+'d left</span>';
    const prevCount=(s.bought_plans||[]).length;
    return '<tr><td>'+(i+1)+'</td><td><b>'+esc(s.name)+'</b> <small>('+esc(s.slug)+')</small>'+(s.sales_code?'<br><span class="badge ok">💼 '+esc(s.sales_partner_name||'-')+' ('+esc(s.sales_code)+')</span>':'')+'</td><td><b>'+esc(s.currency||'')+' '+(s.monthly_fee||0)+'</b> ('+esc(s.plan_cycle||'monthly')+')</td><td>'+esc(s.last_paid_date||'-')+'</td><td><b>'+esc((s.next_due_date||s.trial_ends_at||'-').slice(0,10))+'</b><br>'+badge+'</td><td><button type="button" class="green btn-xs" onclick="window._saShowBoughtPlansModal('+s.id+')">📜 Previous Plans ('+prevCount+')</button></td></tr>';
  }).join('')||'<tr><td colspan="6">No schools match this filter.</td></tr>';
  box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><h3 class="m0">📅 School Payment Due Dates &amp; Plan History</h3><button type="button" class="gray btn-xs" onclick="this.closest(\'.modal-overlay\').remove()">✕</button></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;"><button type="button" class="'+(filter==='all'?'green':'gray')+' btn-xs" onclick="window._saRenderPaymentSchedule(window._saOverviewData.paidSchools,\'all\')">All ('+schools.length+')</button><button type="button" class="'+(filter==='overdue'?'red':'gray')+' btn-xs" onclick="window._saRenderPaymentSchedule(window._saOverviewData.paidSchools,\'overdue\')">🚨 Overdue / Locked</button><button type="button" class="'+(filter==='soon'?'green':'gray')+' btn-xs" onclick="window._saRenderPaymentSchedule(window._saOverviewData.paidSchools,\'soon\')">⚠️ Due Within 7 Days</button><button type="button" class="'+(filter==='active'?'green':'gray')+' btn-xs" onclick="window._saRenderPaymentSchedule(window._saOverviewData.paidSchools,\'active\')">✅ Active</button></div><div class="table-wrap" style="max-height:65vh;overflow-y:auto;"><table><tr><th>#</th><th>School &amp; Sales Partner</th><th>Plan &amp; Fee</th><th>Last Paid</th><th>Next Pay / Expiry</th><th>Previous Plans</th></tr>'+rows+'</table></div>';
};

async function renderSaasProfitLoss(){
  const b=$('#sa-body');
  const yr=$('#pnl-yr')?.value||String(new Date().getFullYear()),mo=$('#pnl-mo')?.value||'ALL',dt=$('#pnl-dt')?.value||'';
  b.innerHTML='<div class="card">Calculating Profit &amp; Loss...</div>';
  const d=await call('GET',`/saas/superadmin/profit-loss?year=${encodeURIComponent(yr)}&month=${encodeURIComponent(mo)}&date=${encodeURIComponent(dt)}`);
  const s=d.summary||{},db=d.dbConfig||{},fmt=m=>Object.entries(m||{}).filter(([,v])=>Number(v)!==0).map(([c,v])=>esc(c)+' '+Number(v).toLocaleString()).join(' + ')||'0';
  const netHtml=Object.entries(s.netByCur||{}).map(([c,v])=>{
    const inc=(s.totalIncomeByCur||{})[c]||0,exp=(s.totalExpenseByCur||{})[c]||0,cInc=(s.customIncomeByCur||{})[c]||0,cExp=(s.customExpenseByCur||{})[c]||0;
    return '<div style="display:inline-block;background:#fff;border:1.5px solid '+(v>=0?'#16a34a':'#dc2626')+';border-radius:12px;padding:8px 14px;margin:4px;text-align:left;"><div style="font-size:11.5px;color:#475569;">Income: <b style="color:#16a34a;">'+esc(c)+' '+inc.toLocaleString()+'</b>'+(cInc?' <small>(Incl. Custom +'+cInc.toLocaleString()+')</small>':'')+' • Expense: <b style="color:#dc2626;">'+esc(c)+' '+exp.toLocaleString()+'</b>'+(cExp?' <small>(Incl. Custom -'+cExp.toLocaleString()+')</small>':'')+'</div><div style="font-size:16px;font-weight:900;color:'+(v>=0?'#16a34a':'#dc2626')+';margin-top:2px;">'+(v>=0?'📈 NET PROFIT: ':'📉 NET LOSS: ')+esc(c)+' '+Number(v).toLocaleString()+'</div></div>';
  }).join('')||'<b>0</b>';
  const curOpts=['Rs.','$','AED','SAR','£','₹','€'].map(c=>'<option>'+c+'</option>').join('');
  const moOpts=[['ALL','All Months (Yearly)'],['01','January'],['02','February'],['03','March'],['04','April'],['05','May'],['06','June'],['07','July'],['08','August'],['09','September'],['10','October'],['11','November'],['12','December']].map(([v,l])=>'<option value="'+v+'" '+(mo===v?'selected':'')+'>'+l+'</option>').join('');
  b.innerHTML='<div class="sa-hero-head"><div><h2>📈 SchoolField Profit &amp; Loss</h2><small>Active Schools Only (Deleted Dummy Schools Excluded) • Auto Fees, DB &amp; Commission + Custom Entries</small></div><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;"><input id="pnl-yr" type="number" class="custom-input m0" style="width:82px;padding:6px 10px;" value="'+esc(d.year)+'" onchange="$(\'#pnl-dt\').value=\'\';renderSaasProfitLoss()"><select id="pnl-mo" class="custom-select m0" style="width:auto;padding:6px 28px 6px 10px;" onchange="$(\'#pnl-dt\').value=\'\';renderSaasProfitLoss()">'+moOpts+'</select><input id="pnl-dt" type="date" class="custom-input m0" style="width:auto;padding:6px 10px;" value="'+esc(dt)+'" title="Filter exact date" onchange="renderSaasProfitLoss()">'+(dt?'<button type="button" class="gray btn-xs" onclick="$(\'#pnl-dt\').value=\'\';renderSaasProfitLoss()">✕ Date</button>':'')+'</div></div>'
    +'<div class="card"><div class="stat-summary-bar"><div class="stat-chip"><small>💵 School Collections (Auto)</small><b style="color:#16a34a;">'+fmt(s.schoolIncomeByCur)+'</b></div><div class="stat-chip"><small>➕ Custom Collections</small><b style="color:#16a34a;">'+fmt(s.customIncomeByCur)+'</b></div><div class="stat-chip"><small>🗄️ DB Expense (Auto)</small><b style="color:#d97706;">'+fmt(s.dbExpenseByCur)+'</b></div><div class="stat-chip"><small>💼 Sales Commission (Auto)</small><b style="color:#d97706;">'+fmt(Object.keys(s.salesCommPaidByCur||{}).length?s.salesCommPaidByCur:s.salesCommEarnedByCur)+'</b></div><div class="stat-chip"><small>🧾 Custom Expenses</small><b style="color:#dc2626;">'+fmt(s.customExpenseByCur)+'</b></div></div>'
    +'<div style="text-align:center;margin:12px 0;padding:12px;background:#FAF6EC;border:1.5px solid #C8A24A;border-radius:14px;"><small style="display:block;font-weight:800;color:#475569;margin-bottom:6px;">NET PROFIT / LOSS ('+(dt?esc(dt):(esc(d.year)+(mo==='ALL'?' — Full Year':' / Month '+mo)))+')</small>'+netHtml+'</div>'
    +'<div class="doc-card" style="display:block;background:#EEF6F0;border-color:#16a34a;margin-bottom:12px;"><b>🗄️ Auto Database &amp; Server Cost Settings (Active DBs: '+db.active_dbs+' / Total: '+db.total_dbs+')</b><div class="row" style="margin-top:6px;"><div><label style="font-size:11px;">Per School DB / Month</label><input id="pnl-db-ps" type="number" step="0.01" class="custom-input m0" value="'+(db.db_cost_per_school||0)+'"></div><div><label style="font-size:11px;">Base Server / Month</label><input id="pnl-db-base" type="number" step="0.01" class="custom-input m0" value="'+(db.db_base_cost||0)+'"></div><div><label style="font-size:11px;">Currency</label><select id="pnl-db-cur" class="custom-select m0">'+['$','Rs.','AED','£','₹','€'].map(c=>'<option '+(db.db_cost_currency===c?'selected':'')+'>'+c+'</option>').join('')+'</select></div><button type="button" class="green btn-xs" style="margin-top:16px;" onclick="window._saSaveDbCost()">💾 Save DB Cost</button></div></div>'
    +'<div class="doc-card" style="display:block;background:#FAF8F2;border-color:#C8A24A;margin-bottom:14px;"><b>➕ Add Custom Expense or Custom Collection</b><div class="row" style="margin-top:6px;"><select id="pnl-k" class="custom-select m0"><option value="expense">➖ Custom Expense</option><option value="collection">➕ Custom Collection</option></select><input id="pnl-t" class="custom-input m0" placeholder="Title (e.g. Ads, Domain, Setup)"><input id="pnl-cat" class="custom-input m0" placeholder="Category (e.g. Marketing, Infra)"><select id="pnl-c" class="custom-select m0">'+curOpts+'</select><input id="pnl-a" type="number" step="0.01" class="custom-input m0" placeholder="Amount"><input id="pnl-d" type="date" class="custom-input m0" value="'+today()+'"><button type="button" class="green btn-xs" onclick="window._saAddPnlEntry()">➕ Add</button></div></div>'
    +'<h3>📋 Custom Expenses &amp; Collections ('+(d.ledgerRows||[]).length+')</h3><div class="table-wrap" style="margin-bottom:14px;"><table><tr><th>Date</th><th>Type</th><th>Title</th><th>Category</th><th>Amount</th><th>Del</th></tr>'+(d.ledgerRows||[]).map(l=>'<tr><td>'+esc(l.date)+'</td><td><span class="badge '+(l.kind==='collection'?'ok':'lock')+'">'+(l.kind==='collection'?'➕ Collection':'➖ Expense')+'</span></td><td><b>'+esc(l.title)+'</b></td><td>'+esc(l.category||'-')+'</td><td><b>'+esc(l.currency)+' '+Number(l.amount).toLocaleString()+'</b></td><td><button type="button" class="red btn-xs" onclick="window._saDelPnlEntry('+l.id+')">🗑️</button></td></tr>').join('')+'</table></div>'
    +'<h3>💵 Auto School Fee Collections ('+(d.schoolPayments||[]).length+') &amp; 💼 Paid Sales Commissions ('+(d.commissionRows||[]).length+')</h3><div class="table-wrap"><table><tr><th>Date</th><th>Source</th><th>Details</th><th>Amount</th></tr>'+(d.schoolPayments||[]).slice(0,40).map(p=>'<tr><td>'+esc(p.paid_date)+'</td><td><span class="badge ok">🏫 School Fee</span></td><td><b>'+esc(p.school_name)+'</b> ('+esc(p.month)+' '+esc(p.year)+')</td><td><b>+'+esc(p.currency)+' '+Number(p.amount).toLocaleString()+'</b></td></tr>').join('')+(d.commissionRows||[]).slice(0,30).map(w=>'<tr><td>'+esc((w.reviewed_at||w.created_at||'').slice(0,10))+'</td><td><span class="badge leave">💼 Commission</span></td><td><b>'+esc(w.partner_name)+'</b> ('+esc(w.partner_code)+')</td><td><b style="color:#dc2626;">-'+esc(w.currency)+' '+Number(w.amount).toLocaleString()+'</b></td></tr>').join('')+'</table></div></div>';
}
window._saSaveDbCost=async()=>{await call('PUT','/saas/superadmin/profit-loss/db-cost',{db_cost_per_school:$('#pnl-db-ps').value,db_base_cost:$('#pnl-db-base').value,db_cost_currency:$('#pnl-db-cur').value});toast('✅ DB Cost Updated!');renderSaasProfitLoss();};
window._saAddPnlEntry=async()=>{const title=$('#pnl-t').value.trim(),amount=$('#pnl-a').value;if(!title||!amount)return toast('Enter Title & Amount','error');await call('POST','/saas/superadmin/profit-loss',{kind:$('#pnl-k').value,title,category:$('#pnl-cat').value.trim()||'General',currency:$('#pnl-c').value,amount,date:$('#pnl-d').value});toast('✅ Added!');renderSaasProfitLoss();};
window._saDelPnlEntry=async id=>{await call('DELETE','/saas/superadmin/profit-loss/'+id);toast('Deleted');renderSaasProfitLoss();};

async function renderSaasSalesTeam(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading Sales Team &amp; Withdrawals...</div>';
  const d=await call('GET','/saas/superadmin/sales-team'),partners=d.partners||[],wds=d.withdrawals||[];window._saSalesPartners=partners;window._saSalesWithdraws=wds;
  const totalSchools=partners.reduce((s,p)=>s+(p.schools_count||0),0),activeCnt=partners.filter(p=>p.status==='active').length,pendWd=wds.filter(w=>w.status==='pending').length;
  const fmtMap=m=>Object.entries(m||{}).filter(([,v])=>Number(v)>0).map(([c,v])=>esc(c)+' '+Number(v).toLocaleString()).join(' + ')||'0';
  const wdHtml=wds.length?'<div class="table-wrap" style="margin-bottom:18px;"><table><tr><th>Date</th><th>Partner</th><th>Amount</th><th>Method &amp; Account</th><th>Status</th><th>Trx / Action</th></tr>'+wds.map((w,wi)=>'<tr><td>'+esc((w.created_at||'').slice(0,10))+'</td><td><b>'+esc(w.partner_name)+'</b><br><small><code>'+esc(w.partner_code)+'</code></small></td><td><b>'+esc(w.currency)+' '+Number(w.amount).toLocaleString()+'</b></td><td><small><b>'+esc(w.payout_method)+'</b><br>'+esc(w.payout_account)+'</small></td><td><span class="badge '+(w.status==='approved'?'ok':w.status==='rejected'?'lock':'leave')+'">'+esc((w.status||'pending').toUpperCase())+'</span></td><td>'+(w.status==='pending'?'<button type="button" class="green btn-xs" onclick="window._saVerifyWithdrawModal('+w.id+')">✅ Send &amp; Verify</button> <button type="button" class="red btn-xs" onclick="window._saRejectWithdraw('+w.id+')">✕</button>':'<small>'+(w.trx_id?'<code>'+esc(w.trx_id)+'</code> ':'')+esc(w.admin_note||'')+(w.proof_image?' <button type="button" class="btn-xs" onclick="window._saViewProofImg(window._saSalesWithdraws['+wi+'].proof_image,\'Withdraw Proof\')">🖼️</button>':'')+'</small>')+'</td></tr>').join('')+'</table></div>':'<div class="msg info" style="margin-bottom:16px;">No withdrawal requests yet.</div>';
  const cardsHtml=partners.length?partners.map(p=>{
    const commTxt=fmtMap(p.commission_by_currency),wdTxt=fmtMap(p.withdrawn_by_currency),availTxt=fmtMap(p.available_by_currency);
    const bColor=p.status==='active'?'#16a34a':p.status==='pending'?'#d97706':'#dc2626';
    const stCls=p.status==='active'?'ok':p.status==='pending'?'leave':'lock';
    return '<div class="doc-card" style="display:block;cursor:pointer;border-left:4px solid '+bColor+';margin-bottom:12px;" onclick="if(!event.target.closest(\'button,input\'))window._saOpenSalesPartnerModal('+p.id+')">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">'
      +'<div><b style="font-size:15px;">'+esc(p.name)+'</b> <span class="badge '+stCls+'">'+esc((p.status||'pending').toUpperCase())+'</span> <span class="badge info">🌍 '+esc(p.country)+'</span><br><small>📞 <b>'+esc(p.whatsapp)+'</b> • 🏦 '+esc(p.payout_method||'Not set')+': <code>'+esc(p.payout_account||'-')+'</code></small></div>'
      +'<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;"><span style="background:#FAF6EC;border:1px solid #C8A24A;border-radius:8px;padding:4px 10px;font-size:12.5px;">Code: <b><code>'+esc(p.code)+'</code></b> <button type="button" class="btn-xs" onclick="window._saCopyText(\''+esc(p.code)+'\')">📋</button></span><button type="button" class="green btn-xs" onclick="window._saOpenSalesPartnerModal('+p.id+')">👁️ Full Details</button>'+(p.status!=='active'?'<button type="button" class="green btn-xs" onclick="window._saUpdateSalesPartner('+p.id+',{status:\'active\'})">✅ Approve</button>':'<button type="button" class="red btn-xs" onclick="window._saUpdateSalesPartner('+p.id+',{status:\'blocked\'})">🚫 Block</button>')+'<button type="button" class="red btn-xs" onclick="window._saDelSalesPartner('+p.id+',\''+esc(String(p.name||'').replace(/'/g,''))+'\')">🗑️</button></div></div>'
      +'<div class="stat-summary-bar" style="margin:10px 0 0;"><div class="stat-chip"><small>Schools</small><b>'+p.schools_count+' ('+p.pending_count+' Pend)</b></div><div class="stat-chip"><small>Earned</small><b>'+commTxt+'</b></div><div class="stat-chip"><small>Withdrawn</small><b style="color:#2563eb;">'+wdTxt+'</b></div><div class="stat-chip"><small>Available</small><b style="color:#16a34a;">'+availTxt+'</b></div></div></div>';
  }).join(''):'<div class="msg info">No sales partner applications yet.</div>';
  b.innerHTML='<div class="sa-hero-head"><div><h2>💼 Sales Team, Withdraws &amp; Commission</h2><small>Verify Partner Payouts, Manage Payment Methods, Block or Inspect Performance</small></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;"><label class="m0" style="font-size:12px;">Plan %:</label><input id="sa-sales-pct" type="number" min="0" max="80" class="custom-input m0" style="width:70px;padding:6px 10px;" value="'+(d.sales_commission_pct??20)+'"><label class="m0" style="font-size:12px;">Install Fee %:</label><input id="sa-sales-inst-pct" type="number" min="0" max="80" class="custom-input m0" style="width:70px;padding:6px 10px;" value="'+(d.sales_install_commission_pct??d.sales_commission_pct??20)+'"><button type="button" class="green btn-xs" onclick="window._saSaveGlobalSalesPct()">💾 Update %</button></div></div><div class="card"><div class="stat-summary-bar"><div class="stat-chip"><small>👥 Partners</small><b>'+partners.length+' ('+activeCnt+' Act)</b></div><div class="stat-chip"><small>💸 Pending Withdraws</small><b style="color:#d97706;">'+pendWd+'</b></div><div class="stat-chip"><small>🏫 Schools Brought</small><b>'+totalSchools+'</b></div></div><h3>💸 Withdraw Requests &amp; Verified Payout Records ('+wds.length+')</h3>'+wdHtml+'<h3>👥 Sales Partners ('+partners.length+')</h3>'+cardsHtml+'</div>';
}
window._saVerifyWithdrawModal=id=>{
  const w=(window._saSalesWithdraws||[]).find(x=>Number(x.id)===Number(id));if(!w)return;
  openModalBox('<h3 style="margin-top:0;">💸 Verify Payout — '+esc(w.partner_name)+'</h3><div class="msg info" style="font-size:12.5px;">Send <b>'+esc(w.currency)+' '+Number(w.amount).toLocaleString()+'</b> via <b>'+esc(w.payout_method)+'</b>:<br><code>'+esc(w.payout_account)+'</code></div><input id="swd-trx" class="custom-input" placeholder="Transaction ID / Reference # *"><input id="swd-note" class="custom-input" placeholder="Note (Optional)"><label style="font-size:11.5px;">Payment Screenshot (Optional):</label><input id="swd-proof" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input" style="padding:7px;"><button type="button" class="green w-100" onclick="window._saConfirmVerifyWithdraw('+w.id+')">✅ Mark Verified &amp; Deduct Balance</button><button type="button" class="gray w-100" style="margin-top:6px;" onclick="this.closest(\'.modal-overlay\').remove()">Cancel</button>','460px');
};
window._saConfirmVerifyWithdraw=async id=>{
  const trx_id=$('#swd-trx')?.value?.trim()||'',admin_note=$('#swd-note')?.value?.trim()||'',f=$('#swd-proof')?.files?.[0];
  if(!trx_id)return toast('Enter Transaction ID','error');
  let proof_image='';if(f){if(f.size>3*1024*1024)return toast('Max 3MB image','error');proof_image=await readLogoDataUrl(f);}
  await call('POST',`/saas/superadmin/sales-withdrawals/${id}/approve`,{trx_id,proof_image,admin_note});
  $('.modal-overlay')?.remove();toast('✅ Payout Verified & Updated on Partner Profile!');renderSaasSalesTeam();
};
window._saRejectWithdraw=id=>promptModal('Reject Withdrawal','Reason / Note for partner:',async note=>{await call('POST',`/saas/superadmin/sales-withdrawals/${id}/reject`,{admin_note:note});toast('Rejected & balance restored');renderSaasSalesTeam();},false);
window._saOpenSalesPartnerModal=id=>{
  const p=(window._saSalesPartners||[]).find(x=>Number(x.id)===Number(id));if(!p)return;
  window._saCurPartnerId=p.id;
  window._saCurPartnerPayList=JSON.parse(JSON.stringify(p.payout_methods||[]));
  const commTxt=Object.entries(p.commission_by_currency||{}).map(([c,v])=>esc(c)+' '+Number(v).toLocaleString()).join(' + ')||'0';
  const rowsHtml=p.brought_schools.length?'<div class="table-wrap" style="max-height:200px;overflow-y:auto;"><table><tr><th>School</th><th>Portal ID</th><th>Plan</th><th>Paid</th><th>Commission</th><th>Status</th></tr>'+p.brought_schools.map(s=>'<tr><td><b>'+esc(s.name)+'</b></td><td><code>'+esc(s.slug)+'</code></td><td>'+esc(s.plan_cycle||'monthly')+'</td><td>'+esc(s.currency||'$')+' '+Number(s.total_paid).toLocaleString()+'</td><td><b style="color:#16a34a;">'+esc(s.currency||'$')+' '+Number(s.commission_earned).toLocaleString()+'</b></td><td>'+esc(s.status)+'</td></tr>').join('')+'</table></div>':'<div class="msg info">No schools subscribed with this code yet.</div>';
  const mOpts=Object.keys(SF_PAYOUT_FIELD_DEFS);
  openModalBox('<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><h3 class="m0">💼 Partner Profile — '+esc(p.name)+'</h3><button type="button" class="gray btn-xs" onclick="this.closest(\'.modal-overlay\').remove()">✕</button></div><div class="stat-summary-bar"><div class="stat-chip"><small>Code</small><b><code>'+esc(p.code)+'</code></b></div><div class="stat-chip"><small>Status</small><b>'+esc((p.status||'pending').toUpperCase())+'</b></div><div class="stat-chip"><small>Country</small><b>'+esc(p.country)+'</b></div><div class="stat-chip"><small>Earned</small><b style="color:#16a34a;">'+commTxt+'</b></div></div><div style="font-size:12.5px;margin:6px 0;">📞 <b>'+esc(p.whatsapp)+'</b> &nbsp;•&nbsp; ✉️ <b>'+esc(p.email||'-')+'</b> &nbsp;•&nbsp; 🔑 Pass: '+(p.pass_plain?'<code>'+esc(p.pass_plain)+'</code>':'<small>Not set</small>')+'</div><div class="doc-card" style="display:block;background:#FAF6EC;border-color:#C8A24A;margin:8px 0;"><b>⚙️ Plan % , Install Fee % &amp; Partner Password</b><div class="row" style="margin-top:6px;"><div><label style="font-size:10.5px;">Plan %</label><input id="spm-pct" type="number" min="0" max="80" class="custom-input m0" value="'+(p.commission_pct??20)+'" placeholder="Plan %"></div><div><label style="font-size:10.5px;">Install Fee %</label><input id="spm-inst-pct" type="number" min="0" max="80" class="custom-input m0" value="'+(p.install_commission_pct??p.commission_pct??20)+'" placeholder="Install %"></div><div><label style="font-size:10.5px;">New Password</label><input id="spm-pass" class="custom-input m0" placeholder="Optional (6+ chars)"></div><button type="button" class="green btn-xs" style="margin-top:16px;" onclick="window._saUpdateSalesPartner('+p.id+',{commission_pct:$(\'#spm-pct\').value,install_commission_pct:$(\'#spm-inst-pct\').value,new_pass:$(\'#spm-pass\').value})">💾 Save % / Pass</button></div></div><div class="doc-card" style="display:block;background:#EEF6F0;border-color:#16a34a;margin:8px 0;"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;"><b>💳 Partner Payment Methods (Add / Edit / Delete)</b><div style="display:flex;gap:6px;"><select id="sa-pm-addtype" class="custom-select m0" style="width:auto;padding:4px 26px 4px 8px;font-size:11.5px;">'+mOpts.map(m=>'<option>'+esc(m)+'</option>').join('')+'</select><button type="button" class="green btn-xs" onclick="window._saAddPartnerPayMethod()">➕ Add</button></div></div><div id="sa-partner-pay-list"></div></div><h4 style="margin:10px 0 6px;">🏫 Schools Brought ('+p.schools_count+')</h4>'+rowsHtml+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">'+(p.status!=='active'?'<button type="button" class="green btn-xs" onclick="window._saUpdateSalesPartner('+p.id+',{status:\'active\'});this.closest(\'.modal-overlay\').remove();">✅ Approve / Unblock</button>':'<button type="button" class="gray btn-xs" onclick="window._saUpdateSalesPartner('+p.id+',{status:\'paused\'});this.closest(\'.modal-overlay\').remove();">⏸️ Pause</button>')+'<button type="button" class="red btn-xs" onclick="window._saUpdateSalesPartner('+p.id+',{status:\'blocked\'});this.closest(\'.modal-overlay\').remove();">🚫 Block Member</button><button type="button" class="red btn-xs" onclick="this.closest(\'.modal-overlay\').remove();window._saDelSalesPartner('+p.id+',\''+esc(String(p.name||'').replace(/'/g,''))+'\')">🗑️ Remove Member</button><button type="button" class="gray btn-xs" onclick="this.closest(\'.modal-overlay\').remove()">Close</button></div>','740px');
  window._saRenderPartnerPayList();
};
window._saRenderPartnerPayList=()=>{
  const box=document.getElementById('sa-partner-pay-list');if(!box)return;
  const list=window._saCurPartnerPayList||[];
  if(!list.length){box.innerHTML='<small style="color:#64748b;">No payment methods. Click ➕ Add above.</small>';return;}
  box.innerHTML=list.map((pm,i)=>{
    const defs=SF_PAYOUT_FIELD_DEFS[pm.method]||Object.keys(pm.fields||{Account:''}).map(k=>({k,p:k}));
    return '<div style="background:#fff;border:1px solid #BBF7D0;border-radius:10px;padding:8px 10px;margin-bottom:6px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b>🏦 '+esc(pm.method)+'</b><div style="display:flex;gap:5px;"><button type="button" class="green btn-xs" onclick="window._saSavePartnerPayMethod('+i+')">💾 Save</button><button type="button" class="red btn-xs" onclick="window._saDelPartnerPayMethod('+i+')">🗑️ Delete</button></div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px;">'+defs.map(f=>'<input class="sa-pm-f-'+i+' custom-input m0" style="padding:6px 9px;font-size:12px;" data-fkey="'+esc(f.k)+'" value="'+esc(pm.fields?.[f.k]||pm.summary||'')+'" placeholder="'+esc(f.p||f.k)+'">').join('')+'</div></div>';
  }).join('');
};
window._saAddPartnerPayMethod=()=>{
  const m=$('#sa-pm-addtype')?.value||'Bank Transfer',defs=SF_PAYOUT_FIELD_DEFS[m]||[{k:'Account'}],fields={};
  defs.forEach(f=>fields[f.k]='');
  window._saCurPartnerPayList.push({id:'pm_'+Date.now(),method:m,summary:'',fields});
  window._saRenderPartnerPayList();
};
window._saSavePartnerPayMethod=async idx=>{
  const pm=window._saCurPartnerPayList[idx];if(!pm)return;
  const fields={};
  document.querySelectorAll('.sa-pm-f-'+idx).forEach(inp=>{fields[inp.dataset.fkey]=inp.value.trim();});
  pm.fields=fields;pm.summary=Object.entries(fields).filter(([,v])=>v).map(([k,v])=>k+': '+v).join(' | ');
  await window._saUpdateSalesPartner(window._saCurPartnerId,{payout_methods:window._saCurPartnerPayList});
  window._saRenderPartnerPayList();
};
window._saDelPartnerPayMethod=async idx=>{
  window._saCurPartnerPayList.splice(idx,1);
  await window._saUpdateSalesPartner(window._saCurPartnerId,{payout_methods:window._saCurPartnerPayList});
  window._saRenderPartnerPayList();
};
window._saSaveGlobalSalesPct=async()=>{const r=await call('PUT','/saas/superadmin/sales-commission',{sales_commission_pct:$('#sa-sales-pct').value,sales_install_commission_pct:$('#sa-sales-inst-pct').value});toast(`✅ Plan: ${r.sales_commission_pct}% | Install Fee: ${r.sales_install_commission_pct}% saved!`);renderSaasSalesTeam();};
window._saUpdateSalesPartner=async(id,body)=>{await call('PUT',`/saas/superadmin/sales-team/${id}`,body);toast('✅ Updated!');renderSaasSalesTeam();};
window._saDelSalesPartner=(id,nm)=>confirmModal('Delete Partner',`Remove "${nm}" from Sales Team?`,async()=>{await call('DELETE',`/saas/superadmin/sales-team/${id}`);toast('Deleted');renderSaasSalesTeam();});
async function renderSaasBranchesManager(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading Branch Networks &amp; Financials...</div>';
  const d=await call('GET','/saas/superadmin/branches'),nets=d.networks||[],alone=d.standalone||[],all=d.allSchools||[];
  const mainCands=all.filter(s=>Number(s.parent_school_id)===0);
  const linkable=all.filter(s=>!nets.some(n=>Number(n.main.id)===Number(s.id)));
  const fmtPaid=m=>Object.entries(m||{}).filter(([,v])=>v>0).map(([c,v])=>`${esc(c)} ${v.toLocaleString()}`).join(' + ')||'0';
  b.innerHTML=`<div class="sa-hero-head"><div><h2>🏢 Multi-Branch Networks &amp; HQ Access Control</h2><small>Manage Main Campuses &amp; Linked Branches separately with Financial Summary &amp; SuperAdmin HQ Access Control</small></div></div>
  <div class="card">
    <div class="doc-card" style="display:block;background:#FAF6EC;border-color:#C8A24A;margin-bottom:18px;">
      <h3 style="margin-top:0;">🔗 Link Any School as a Branch of Main Campus</h3>
      <div class="row theme-filter-bar" style="margin-bottom:8px;">
        <div><label>1. Select Main Campus (HQ)</label><select id="br-main-sel" class="custom-select">${mainCands.map(s=>`<option value="${s.id}">${esc(s.name)} (${esc(s.slug)})</option>`).join('')}</select></div>
        <div><label>2. Select School to Make Branch</label><select id="br-child-sel" class="custom-select">${linkable.map(s=>`<option value="${s.id}">${esc(s.name)} (${esc(s.slug)})</option>`).join('')||'<option value="">No linkable schools</option>'}</select></div>
        <div><label>3. Branch Label (Optional)</label><input id="br-label-inp" class="custom-input" placeholder="e.g. Johar Town Campus"></div>
      </div>
      <button type="button" class="green btn-xs" onclick="window._saLinkSchoolBranch()">🔗 Link as Branch</button>
    </div>

    <h2 style="margin-bottom:10px;">🏢 Group 1: Multi-Branch Schools &amp; Networks (${nets.length})</h2>
    ${nets.length?nets.map(n=>{
      const m=n.main,brs=n.branches,tot=n.totals,hqOn=Number(m.hq_access_enabled)===1;
      const allRows=[{...m,_isMain:true},...brs.map(x=>({...x,_isMain:false}))];
      return `<div class="doc-card" style="display:block;border:2px solid ${hqOn?'#16a34a':'#C8A24A'};margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <b style="font-size:16px;color:#19472F;">🏢 ${esc(m.name)}</b> <span class="badge info">${esc(m.branch_name||'Main Campus')}</span>
            <span class="badge ${hqOn?'ok':'lock'}">${hqOn?'✅ HQ Multi-Branch Access: ON':'🔒 HQ Multi-Branch Access: OFF'}</span>
            <div style="font-size:12px;color:#475569;margin-top:3px;">Campuses: <b>${tot.total_campuses}</b> (${tot.active_count} Active) • Combined Students: <b>${tot.total_students}</b> • Combined Paid SaaS Revenue: <b style="color:#16a34a;">${fmtPaid(tot.paid_by_currency)}</b></div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="${hqOn?'red':'green'} btn-xs" onclick="window._saToggleHqAccess(${m.id},${hqOn?0:1})">${hqOn?'🔒 Disable HQ Access':'✅ Enable HQ Access'}</button>
            <button type="button" class="btn-xs" onclick="window._saManageSchoolModal(${m.id})">⚙️ Manage Main</button>
          </div>
        </div>
        <div class="table-wrap"><table>
          <tr><th>Campus / Branch</th><th>Students</th><th>Monthly Plan</th><th>Total SaaS Paid</th><th>Due Date</th><th>Status</th><th>Actions</th></tr>
          ${allRows.map(r=>`<tr style="${r._isMain?'background:#EEF6F0;':''}">
            <td><b>${r._isMain?'🏢 ':'↳ '}${esc(r.branch_name||r.name)}</b><br><small>${esc(r.name)} (${esc(r.slug)})</small></td>
            <td><b>${r.student_count}</b></td>
            <td>${esc(r.currency)} ${r.monthly_fee.toLocaleString()} <small>(${esc(r.plan_cycle||'monthly')})</small></td>
            <td><b>${esc(r.currency)} ${r.saas_paid_total.toLocaleString()}</b> <small>(${r.bought_plans_count} plans)</small></td>
            <td>${esc((r.next_due_date||'-').slice(0,10))}</td>
            <td><span class="badge ${r.status==='active'?'ok':'lock'}">${esc(r.status)}</span></td>
            <td style="display:flex;gap:4px;flex-wrap:wrap;">
              <button type="button" class="btn-xs" onclick="window._saEditBranchLabel(${r.id},'${esc(r.branch_name||r.name)}')">✏️</button>
              <button type="button" class="green btn-xs" onclick="window._saManageSchoolModal(${r.id})">⚙️</button>
              ${!r._isMain?`<button type="button" class="red btn-xs" onclick="window._saUnlinkBranch(${r.id},'${esc(r.name)}')">🔓 Unlink</button>`:''}
            </td>
          </tr>`).join('')}
        </table></div>
      </div>`;
    }).join(''):'<div class="msg info" style="margin-bottom:16px;">No multi-branch networks yet. Link a branch above or enable HQ Access on any school!</div>'}

    <h2 style="margin:20px 0 10px;">🏫 Group 2: Standalone / Single Schools (${alone.length})</h2>
    <div class="table-wrap"><table>
      <tr><th>#</th><th>School</th><th>Students</th><th>Plan &amp; Fee</th><th>Total SaaS Paid</th><th>Due Date</th><th>Status</th><th>HQ / Actions</th></tr>
      ${alone.map((s,i)=>`<tr>
        <td>${i+1}</td>
        <td><b>${esc(s.name)}</b><br><small>${esc(s.slug)} • ${esc(s.system_type)}</small></td>
        <td><b>${s.student_count}</b></td>
        <td>${esc(s.currency)} ${s.monthly_fee.toLocaleString()} <small>(${esc(s.plan_cycle||'monthly')})</small></td>
        <td><b>${esc(s.currency)} ${s.saas_paid_total.toLocaleString()}</b> <small>(${s.bought_plans_count})</small></td>
        <td>${esc((s.next_due_date||'-').slice(0,10))}</td>
        <td><span class="badge ${s.status==='active'?'ok':'lock'}">${esc(s.status)}</span></td>
        <td style="display:flex;gap:4px;flex-wrap:wrap;">
          <button type="button" class="green btn-xs" onclick="window._saToggleHqAccess(${s.id},1)">🏢 Make HQ</button>
          <button type="button" class="btn-xs" onclick="window._saManageSchoolModal(${s.id})">⚙️ Manage</button>
        </td>
      </tr>`).join('')||'<tr><td colspan="8">No standalone schools</td></tr>'}
    </table></div>
  </div>`;
}
window._saLinkSchoolBranch=async()=>{
  const main_school_id=$('#br-main-sel')?.value,school_id=$('#br-child-sel')?.value,branch_name=$('#br-label-inp')?.value?.trim()||'';
  if(!main_school_id||!school_id)return toast('Select Main Campus and Branch','error');
  const r=await call('POST','/saas/superadmin/branches/update',{action:'link',main_school_id,school_id,branch_name});
  toast(r.message||'Linked!');renderSaasBranchesManager();
};
window._saUnlinkBranch=(sid,nm)=>confirmModal('Unlink Branch',`Move "${nm}" back to Standalone Schools?`,async()=>{
  const r=await call('POST','/saas/superadmin/branches/update',{action:'unlink',school_id:sid});
  toast(r.message||'Unlinked!');renderSaasBranchesManager();
});
window._saToggleHqAccess=async(sid,val)=>{
  const r=await call('POST','/saas/superadmin/branches/update',{action:'toggle_hq',school_id:sid,hq_access_enabled:val});
  toast(r.message||'Updated!');renderSaasBranchesManager();
};
window._saEditBranchLabel=(sid,cur)=>{
  promptModal('Branch Label','Enter Campus / Branch name (e.g. Main Campus, DHA Branch):',async v=>{
    if(!String(v||'').trim())return;
    const r=await call('POST','/saas/superadmin/branches/update',{action:'set_branch_name',school_id:sid,branch_name:v.trim()});
    toast(r.message||'Updated!');renderSaasBranchesManager();
  },false);
  setTimeout(()=>{if($('#pm-inp'))$('#pm-inp').value=cur;},50);
};

async function renderSaasClassManager(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading Classes &amp; Upgrade Requests...</div>';
  const d=await call('GET','/saas/superadmin/class-manager'),schools=d.schools||[],reqs=d.requests||[];
  window._saClassMgrReqs=reqs;
  b.innerHTML=`<div class="sa-hero-head"><div><h2>🏫 SuperAdmin Class Manager &amp; Upgrade Requests</h2><small>Assign/Remove classes for All Schools, By Country, or Selected Schools • Approve Free or Set Charges</small></div></div>
  <div class="card">
    <h3>➕ Create / Assign or Remove Classes</h3>
    <div class="row theme-filter-bar">
      <div><label>Target Scope</label><select id="sac-scope" class="custom-select" onchange="$('#sac-ctry-wrap').style.display=this.value==='country'?'block':'none';$('#sac-sch-wrap').style.display=this.value==='selected'?'block':'none';"><option value="selected">🎯 Selected Schools Only</option><option value="country">🌍 By Country / System</option><option value="all">🌐 All Active Schools</option></select></div>
      <div id="sac-ctry-wrap" style="display:none;"><label>Country / System</label><select id="sac-sys" class="custom-select"><option value="PK_BOARDS">🇵🇰 PK Boards</option><option value="PK_OLEVELS">🎓 O-Levels</option><option value="US_K12">🇺🇸 USA K-12</option><option value="ME_INTL">🇦🇪 Middle East</option><option value="UK_GCSE">🇬🇧 UK GCSE</option><option value="IN_CBSE">🇮🇳 India CBSE</option><option value="CUSTOM">🌍 Global</option></select></div>
      <div><label>Action</label><select id="sac-act" class="custom-select"><option value="add">➕ Unlock / Add Classes</option><option value="remove">➖ Lock / Remove Classes</option></select></div>
    </div>
    <div class="row theme-filter-bar">
      <input id="sac-classes" class="custom-input" placeholder="Class names comma-separated (e.g. 11, 12 or Hifz)">
      <input id="sac-subs" class="custom-input" placeholder="Default subjects optional (e.g. English, Maths, Physics)">
    </div>
    <div id="sac-sch-wrap" class="doc-card" style="display:block;max-height:175px;overflow-y:auto;background:#FAF6EC;margin-bottom:10px;">
      <b>Select Schools:</b>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px;margin-top:6px;">
        ${schools.map(s=>`<label style="display:flex;align-items:center;gap:6px;font-size:12px;margin:0;cursor:pointer;"><input type="checkbox" class="sac-sch-chk" value="${s.id}"> <span><b>${esc(s.name)}</b> (${esc(s.system_type)})</span></label>`).join('')}
      </div>
    </div>
    <button class="green" onclick="window._saAssignClasses()">🚀 Apply Classes Live</button>
    <h3 style="margin-top:22px;">📩 School Upgrade Requests (${reqs.length})</h3>
    <div class="table-wrap"><table><tr><th>School</th><th>Requested Classes</th><th>Status &amp; Payment</th><th>SuperAdmin Decision (Free / Charges)</th></tr>
    ${reqs.map((r,i)=>`<tr>
      <td><b>${esc(r.school_name)}</b><br><small>${esc(r.school_slug)} • ${esc(r.system_type)}</small>${r.admin_note?`<br><small>📝 ${esc(r.admin_note)}</small>`:''}</td>
      <td><b>${esc(r.requested_classes)}</b></td>
      <td><span class="badge ${r.status==='approved'?'ok':r.status==='rejected'?'lock':'leave'}">${esc(r.status.toUpperCase())}</span>${r.amount>0?`<br><b>${esc(r.currency)} ${r.amount}</b>`:''}${r.trx_id?`<br><small>Trx: <code>${esc(r.trx_id)}</code></small>`:''}${r.proof_image?`<br><button class="btn-xs" onclick="window._saViewProofImg(window._saClassMgrReqs[${i}].proof_image,'${esc(r.school_name)}')">🖼️</button>`:''}</td>
      <td>${r.status==='approved'||r.status==='rejected'?`<small>${esc(r.superadmin_note||r.pricing_type||'-')}</small>`:`<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;"><input id="sac-amt-${r.id}" type="number" class="custom-input m0" style="width:90px;padding:5px;" value="${r.amount||0}" placeholder="Fee"><input id="sac-note-${r.id}" class="custom-input m0" style="width:120px;padding:5px;" value="${esc(r.superadmin_note||'')}" placeholder="Note"><button class="green btn-xs" onclick="window._saDecideClassReq(${r.id},'approve_free')">🆓 Free Unlock</button><button class="btn-xs" onclick="window._saDecideClassReq(${r.id},'quote')">💳 Set Charges</button><button class="green btn-xs" onclick="window._saDecideClassReq(${r.id},'approve_paid')">✅ Paid Approve</button><button class="red btn-xs" onclick="window._saDecideClassReq(${r.id},'reject')">✕</button></div>`}</td>
    </tr>`).join('')||'<tr><td colspan="4">No upgrade requests yet.</td></tr>'}</table></div>
    <h3 style="margin-top:20px;">🏫 All Schools — Active Classes (${schools.length}) <small style="color:#64748b;font-weight:500;">(Rename, Delete, or Add directly per school)</small></h3>
    ${schools.map(s=>{
      const clsArr=s.classes||[],cnts=s.class_counts||{};
      return `<div class="doc-card" style="display:block;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div><b style="font-size:14.5px;">${esc(s.name)}</b> <span class="badge info">${esc(s.system_type)}</span> <small style="color:#64748b;">(${esc(s.slug)} • ${clsArr.length} Active Classes)</small></div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <input id="sac-add-${s.id}" class="custom-input m0" style="width:190px;padding:5px 10px;font-size:12px;" placeholder="Add class (e.g. 1st Year ICS)">
            <button type="button" class="green btn-xs" onclick="window._saQuickAddOneSchoolClass(${s.id})">➕ Add</button>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:7px;">
          ${clsArr.map(c=>{
            const stCnt=cnts[c]||0;
            return `<div class="badge ok" style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;">
              <span><b>${esc(c)}</b>${stCnt?` <small>(${stCnt} stu)</small>`:''}</span>
              <button type="button" title="Rename Class" style="padding:2px 6px!important;font-size:10.5px!important;width:auto!important;margin:0!important;background:#f59e0b!important;color:#fff!important;" onclick="window._saRenameSchoolClass(${s.id},'${esc(s.name)}','${esc(c)}')">✏️</button>
              <button type="button" title="Delete Class" class="red" style="padding:2px 6px!important;font-size:10.5px!important;width:auto!important;margin:0!important;" onclick="window._saDeleteSchoolClass(${s.id},'${esc(s.name)}','${esc(c)}',${stCnt})">🗑️</button>
            </div>`;
          }).join('')||'<small style="color:#64748b;">No active classes</small>'}
        </div>
      </div>`;
    }).join('')}
  </div>`;
}
window._saAssignClasses=async()=>{
  const scope=$('#sac-scope').value,system_type=$('#sac-sys')?.value||'',action=$('#sac-act').value,classes=$('#sac-classes').value.trim(),default_subjects=$('#sac-subs').value.trim();
  const school_ids=Array.from(document.querySelectorAll('.sac-sch-chk:checked')).map(x=>Number(x.value));
  const r=await call('POST','/saas/superadmin/classes/assign',{scope,system_type,school_ids,classes,default_subjects,action});
  toast(r.message||'Updated!');renderSaasClassManager();
};
window._saQuickAddOneSchoolClass=async sid=>{
  const inp=$(`#sac-add-${sid}`),v=(inp?.value||'').trim();if(!v)return toast('Enter class name(s)','error');
  const r=await call('POST','/saas/superadmin/classes/assign',{scope:'selected',school_ids:[sid],classes:v,action:'add'});
  toast(r.message||'Added!');renderSaasClassManager();
};
window._saRenameSchoolClass=(sid,sn,oldName)=>{
  promptModal(`Rename Class — ${sn}`,`Current class: "${oldName}". Enter new exact class name (all students, fees & records will move to the new name):`,async nn=>{
    const clean=String(nn||'').trim();if(!clean)return;
    const r=await call('POST','/saas/superadmin/classes/rename',{school_id:sid,old_name:oldName,new_name:clean});
    toast(r.message||'Renamed!');renderSaasClassManager();
  },false);
  setTimeout(()=>{if($('#pm-inp'))$('#pm-inp').value=oldName;},60);
};
window._saDeleteSchoolClass=(sid,sn,cname,stCnt)=>{
  const warn=stCnt>0?` ⚠️ Note: ${stCnt} student(s) currently have this class — rename instead if you want to move them!`:'';
  confirmModal(`Delete Class — ${sn}`,`Remove "${cname}" from ${sn}'s active classes?${warn}`,async()=>{
    const r=await call('POST','/saas/superadmin/classes/delete',{school_id:sid,class_name:cname});
    toast(r.message||'Deleted!');renderSaasClassManager();
  },'Delete Class');
};
window._saDecideClassReq=async(id,decision)=>{
  const amount=$(`#sac-amt-${id}`)?.value||0,note=$(`#sac-note-${id}`)?.value||'';
  const r=await call('POST',`/saas/superadmin/class-requests/${id}/decide`,{decision,amount,note});
  toast(r.message||'Done!');renderSaasClassManager();
};
async function renderSaasBoardsAndDemo(){
  const b=$('#sa-body');b.innerHTML='<div class="card">Loading...</div>';
  const d=await call('GET','/saas/superadmin/overview'),ds=d.demoStats,dr=d.demoRow;
  b.innerHTML=`<div class="card"><h2>🧪 Live Demo Monitor</h2><p>Students: <b>${ds.students}</b> • Teachers: <b>${ds.teachers}</b> • Records: <b>${ds.records}</b></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">${dr?`<button class="green btn-xs" onclick="window._saInspectFullSchool(${dr.id})">📋 Inspect Demo</button>`:''}<button class="red btn-xs" onclick="call('POST','/saas/superadmin/demo-reset').then(()=>{toast('Reset!');renderSaasBoardsAndDemo();})">🔄 Reset Demo</button></div><h2>📚 Test Any Country/Board Inside Default School</h2>${d.boards.map(bd=>`<div class="doc-card" style="display:block;"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px;"><b style="color:var(--theme-mid);">${esc(bd.label)}</b><span class="badge info">${esc(bd.currency)} • ${esc(bd.id_label)}</span></div><div style="font-size:12px;"><b>Classes:</b> ${esc(bd.classes.join(', '))}</div><div style="font-size:12px;margin-top:3px;"><b>Exams:</b> ${esc(bd.exams.slice(0,8).join(', '))}...</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;"><button class="green btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Admin')">👑 Admin</button><button class="btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Teacher')">👨‍🏫 Teacher</button><button class="gray btn-xs" onclick="window._saTestDefaultPortal('${bd.key}','Parent')">👨‍👩‍👧 Parent</button></div></div>`).join('')}</div>`;
}
window._saTestDefaultPortal=async(system_type,role)=>{toast(`Opening ${role} (${system_type})...`,'info');const r=await call('POST','/saas/superadmin/test-default-portal',{system_type,role});token=r.token;sess={role:r.role,name:r.name,id:r.id,school:r.school||'default'};setSchoolSlug(sess.school);sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));await loadBgLogo();if(role!=='Parent')await loadAllSubjects();if(role==='Admin')adminPanel();else if(role==='Teacher')teacherPanel();else parentPanel();showWelcomeAnimation(role,r.name);if(!is_switch)setTimeout(()=>window._saasCelebrate('flowers',`Welcome to ${role} Live Demo!`,`Enjoy exploring SchoolField Cloud (${system_type}).`),700);};

function shouldShowSaasLanding(){return!token&&!(new URLSearchParams(location.search).get('school')||'').trim()&&!/^\/(?:school|api\/saas\/pwa)\/[^/?#]+/i.test(location.pathname);}
function renderMediaEmbed(m,idx){const src=m.media_data||m.media_url||'';if(m.media_type==='image')return `<img src="${esc(src)}" alt="${esc(m.title)}" style="cursor:zoom-in;" title="Click to Zoom" onclick="window._saasZoomMedia(${idx})">`;if(src.includes('youtube.com/watch?v='))return `<iframe height="220" src="https://www.youtube.com/embed/${esc(src.split('v=')[1].split('&')[0])}" frameborder="0" allowfullscreen></iframe>`;if(src.includes('youtu.be/'))return `<iframe height="220" src="https://www.youtube.com/embed/${esc(src.split('youtu.be/')[1].split('?')[0])}" frameborder="0" allowfullscreen></iframe>`;return `<video controls src="${esc(src)}"></video>`;}
window._saasZoomMedia=idx=>{const m=(window._saasMediaList||[])[idx];if(!m)return;const src=m.media_data||m.media_url||'';openModalBox(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;"><h3 class="m0">🖼️ ${esc(m.title)}</h3><div style="display:flex;gap:6px;"><button class="btn-xs" onclick="const im=$('#sf-zoom-img');if(im){const z=im.dataset.z==='1';im.style.transform=z?'scale(1)':'scale(1.85)';im.style.cursor=z?'zoom-in':'zoom-out';im.dataset.z=z?'0':'1';}">🔍 Toggle Zoom</button><button class="gray btn-xs" onclick="this.closest('.modal-overlay').remove()">✕ Close</button></div></div><div style="overflow:auto;max-height:76vh;text-align:center;background:#0F172A;border-radius:12px;padding:10px;"><img id="sf-zoom-img" data-z="0" src="${esc(src)}" style="max-width:100%;max-height:70vh;object-fit:contain;transition:transform .25s ease;transform-origin:center center;cursor:zoom-in;" onclick="const z=this.dataset.z==='1';this.style.transform=z?'scale(1)':'scale(1.85)';this.style.cursor=z?'zoom-in':'zoom-out';this.dataset.z=z?'0':'1';"></div>${m.description?`<p style="font-size:13px;color:#475569;margin:8px 0 0;text-align:center;">${esc(m.description)}</p>`:''}`,'860px');};
window._saasOpenLegalModal=kind=>{const body=kind==='privacy'?`<p><b>Data Isolation:</b> Each subscribed school receives a dedicated cloud database with encrypted credentials and role-based access control.</p><p><b>Zero Third-Party Selling:</b> Student, parent, teacher, and financial records belong exclusively to your institution.</p>`:kind==='sla'?`<p><b>99.9% Cloud Uptime:</b> Hosted on globally distributed edge & isolated cloud database infrastructure with instant portal & APK sync.</p><p><b>Auto-Updating APKs:</b> Platform improvements roll out automatically across your school portals & Android apps.</p>`:`<p><b>SaaS Subscription:</b> Subscriptions run on 1-Month, 6-Month, or 1-Year cycles. Schools may cancel or re-subscribe anytime with their Portal ID.</p><p><b>Support:</b> Official support via Live Desk & WhatsApp (+923360905180).</p>`;openModalBox(`<h3 style="margin-top:0;">${kind==='privacy'?'🔒 Privacy Policy':kind==='sla'?'⚡ Cloud SLA & Status':'📜 Terms of Service'} — SchoolField Cloud</h3><div style="font-size:13px;line-height:1.6;color:#334155;">${body}</div><button class="green w-100" style="margin-top:12px;" onclick="this.closest('.modal-overlay').remove()">Close</button>`,'480px');};

function paintSaasLanding(boot){
  window._saasState.schoolMeta=null;
  document.title='SchoolField Cloud — Global School ERP';
  document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(el=>el.href='/icon-192.png');
  const mf=document.querySelector('link[rel="manifest"]');if(mf)mf.href='/api/saas/manifest.json';  const appEl=document.getElementById('app');if(!appEl)return;
  const pricing=boot?.pricing||FALLBACK_BOOT.pricing,curCountry=window._saasState.selectedCountry||'ALL',activeKey=window._saasState.selectedPreset||'PK_BOARDS',cycle=window._saasState.cycle||'monthly',trialOn=!!boot?.free_trial_enabled,logoSrc=boot?.brandLogo||'/icon-192.png',media=boot?.media||[],vDev=window._saasState.viewDevice||'pc';
  const sig=JSON.stringify({c:boot?.activeSchoolsCount,t:trialOn,l:logoSrc,cy:cycle,cc:curCountry,ak:activeKey,vd:vDev,m:media.length,p:Object.values(pricing).map(x=>x.price+'_'+x.six_month_price+'_'+x.yearly_price)});
  if(document.getElementById('saas-landing-page')&&window._saasBootSig===sig)return;
  window._saasBootSig=sig;
  const devMedia=media.filter(m=>m.view_type===vDev);window._saasMediaList=devMedia;
  const mediaHtml=devMedia.length?`<div class="media-grid">${devMedia.map((m,idx)=>`<div class="media-item">${renderMediaEmbed(m,idx)}<b style="display:block;margin-top:8px;font-size:13.5px;color:#153324;">${esc(m.title)}</b>${m.description?`<small style="color:#64748b;">${esc(m.description)}</small>`:''}</div>`).join('')}</div>`:`<div style="padding:28px;text-align:center;background:#F8FAFC;color:#153324;"><b>${vDev==='pc'?'🖥️ PC & Laptop Real-Glass Card Hub':'📱 Dedicated School Android .APK & Mobile View'}</b><p style="font-size:13px;color:#64748b;margin:6px 0 0;">Upload showcase screenshots & tour videos from SuperAdmin → Landing Media Manager!</p></div>`;

  appEl.innerHTML=`<div class="saas-page" id="saas-landing-page"><div class="saas-nav-wrap"><div class="saas-nav-inner"><div style="display:flex;align-items:center;gap:12px;"><div class="saas-logo-box"><img src="${esc(logoSrc)}" alt="SchoolField"></div><div><h2 class="m0" style="font-size:19px;color:#153324;">SchoolField Cloud</h2><small style="color:#68766B;font-weight:600;">Official Global School ERP + Branded Android App</small></div></div><div class="saas-nav-links"><a class="saas-simple-cap" onclick="document.getElementById('sec-demo')?.scrollIntoView({behavior:'smooth'})">Live Demo</a><a class="saas-simple-cap" onclick="document.getElementById('sec-packages')?.scrollIntoView({behavior:'smooth'})">Packages</a><a class="saas-simple-cap" onclick="document.getElementById('sec-showcase')?.scrollIntoView({behavior:'smooth'})">PC & Mobile</a><a class="saas-simple-cap" onclick="document.getElementById('sec-portals')?.scrollIntoView({behavior:'smooth'})">All Portals</a><a class="saas-simple-cap" onclick="document.getElementById('sec-contact')?.scrollIntoView({behavior:'smooth'})">Contact Us</a></div><div class="saas-nav-right"><select id="landing-country-sel" class="custom-select m0 saas-simple-cap" onchange="window._saasSwitchCountry(this.value)">${COUNTRY_PRESETS_UI.map(c=>`<option value="${c.code}" ${c.code===curCountry?'selected':''}>${c.label}</option>`).join('')}</select><button type="button" class="gray btn-xs saas-simple-cap" onclick="window._saasDemoLogin('Admin')">🧪 Live Demo</button><button type="button" class="gray btn-xs saas-simple-cap" onclick="window._saasOpenCheckStatusModal()">🔍 Order Status</button><button type="button" class="gray btn-xs saas-simple-cap" onclick="window._saasOpenClientSignIn()">🔐 Client Login</button><button type="button" class="btn-xs saas-simple-cap sf-sales-top-btn" onclick="window._saasOpenSalesModal()">💼 Join Sales Team &amp; Earn</button><button type="button" class="gray btn-xs saas-simple-cap" onclick="window._saasOpenRegisterModal('direct_buy')">💎 Subscribe Now</button></div></div></div><div class="saas-wrap"><div class="saas-hero" id="sec-demo"><div class="saas-panel"><div class="saas-tag">✨ ${boot?.activeSchoolsCount||1}+ Active Schools • Add Unlimited Classes, Subjects, Exams & Grading!</div><div class="saas-h1">All-in-One School ERP & Branded Android App — Built for Every Country</div><p style="color:#5B6B60;font-size:14.5px;margin-bottom:14px;">Dedicated cloud database per school, custom logo Android APK & QR Code, flexible Daily/Period/Subject attendance, 5 result & voucher templates with Principal Signature & School Stamp, live support & complete accounting ledger.</p>${(()=>{try{const tr=JSON.parse(localStorage.getItem('sh_trial_info')||'null'),dm=JSON.parse(localStorage.getItem('sh_demo_resume')||'null');let rs='';if(tr&&tr.expires_at>Date.now())rs+=`<div class="doc-card" style="background:#EEF6F0;border-color:#16a34a;margin-bottom:10px;"><div><b>⏳ Your 24h Trial "${esc(tr.name)}" is Active!</b><br><small>ID: <code>${esc(tr.slug)}</code> • User: <code>${esc(tr.admin_user)}</code></small></div><button class="green btn-xs" onclick="location.href='/?school='+encodeURIComponent('${esc(tr.slug)}')">🚀 Open Trial Portal →</button></div>`;if(dm&&dm.expires_at>Date.now())rs+=`<div class="doc-card" style="background:#FAF6EC;border-color:#C8A24A;margin-bottom:10px;"><div><b>▶️ Active 1h Demo (${esc(dm.system_type||'PK_BOARDS')})</b></div><button class="btn-xs" onclick="window._saasDemoLogin('${esc(dm.role||'Admin')}','${esc(dm.system_type||'PK_BOARDS')}')">▶️ Resume Demo →</button></div>`;return rs;}catch(e){return '';}})()}<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;"><div style="font-size:12px;font-weight:800;color:#19472F;">🧪 STEP 1: SELECT COUNTRY → STEP 2: TEST ALL 3 PORTALS:</div><select id="demo-country-sel" class="custom-select m0" style="width:auto;padding:6px 28px 6px 10px;font-size:12px;" onchange="window._saasSelectPreset(this.value)">${Object.entries(pricing).map(([k,p])=>`<option value="${k}" ${k===activeKey?'selected':''}>${esc(p.label)}</option>`).join('')}</select></div><div class="saas-demo-row"><button class="saas-demo-btn" onclick="window._saasDemoLogin('Admin')"><span style="font-size:22px;">👑</span><span>Admin Demo</span></button><button class="saas-demo-btn" onclick="window._saasDemoLogin('Teacher')"><span style="font-size:22px;">👨‍🏫</span><span>Teacher Demo</span></button><button class="saas-demo-btn" onclick="window._saasDemoLogin('Parent')"><span style="font-size:22px;">👨‍👩‍👧</span><span>Parent Demo</span></button></div><div><b style="font-size:13px;color:#153324;">🌐 Preview Any Country / Board Curriculum:</b><div class="saas-chip-list" id="saas-board-chips"></div><div class="saas-spec-box" id="saas-preset-preview"></div></div></div><div class="saas-plan-box" id="sec-pricing"><div><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><span style="font-size:12px;font-weight:700;color:#E5C878;text-transform:uppercase;">Selected Country Plan</span>${(()=>{const bp=pricing[activeKey]||{},b6=getCycleOffBadge(bp,'6months'),b1y=getCycleOffBadge(bp,'yearly'),b5y=getCycleOffBadge(bp,'5years');return `<div class="saas-cycle-toggle"><button type="button" class="saas-cycle-btn ${cycle==='monthly'?'active':''}" onclick="window._saasSetCycle('monthly',this)">1 Mo</button><button type="button" class="saas-cycle-btn ${cycle==='6months'?'active':''}" onclick="window._saasSetCycle('6months',this)">6 Mo${b6?` (${b6.replace('🎁 ','')})`:''}</button><button type="button" class="saas-cycle-btn ${cycle==='yearly'?'active':''}" onclick="window._saasSetCycle('yearly',this)">1 Yr${b1y?` (${b1y.replace('🎁 ','')})`:''}</button><button type="button" class="saas-cycle-btn ${cycle==='5years'?'active':''}" onclick="window._saasSetCycle('5years',this)">5 Yr${b5y?` (${b5y.replace('🎁 ','')})`:''}</button></div>`;})()}</div><div id="saas-price-display" style="font-size:34px;font-weight:800;color:#fff;margin:6px 0;"></div><div id="saas-plan-region-label" style="font-size:13px;color:#D2DDD6;margin-bottom:10px;"></div><div id="saas-plan-details" class="saas-plan-details"></div><div class="saas-wa-notice">💬 <b>Package Payment Support:</b> Whenever you complete a package payment, please make sure to chat with our company WhatsApp at <a href="https://wa.me/923360905180" target="_blank" rel="noopener">+923360905180</a> for instant verification & app setup!</div></div><div><button type="button" class="w-100" onclick="window._saasOpenRegisterModal('direct_buy')" style="background:linear-gradient(135deg,#E5C878,#C8A24A)!important;color:#133423!important;font-weight:800!important;margin-bottom:10px;">💎 Subscribe & Get Your App Now</button>${trialOn?`<button type="button" class="gray w-100" onclick="window._saasOpenRegisterModal('trial')" style="margin-bottom:10px;">⏳ Start ${boot?.trial_hours||24}-Hour Free Trial</button>`:''}<div style="text-align:center;font-size:11.5px;color:#CBD5E1;">⚡ Instant Verification Auto-Login & Reference Slip</div></div></div></div><h2 style="text-align:center;margin:28px 0 14px;" id="sec-packages">🌍 All Countries & Boards Packages (${cycle==='5years'?'5 Years':cycle==='yearly'?'1 Year':cycle==='6months'?'6 Months':'1 Month'})</h2><div class="pkg-grid">${Object.entries(pricing).map(([k,p])=>{const tiers=Array.isArray(p.tiers)&&p.tiers.length?p.tiers:[{id:'t1',name:'Standard',max_students:p.max_students||0,setup_fee:p.setup_fee||0,price:p.price,six_month_price:p.six_month_price,yearly_price:p.yearly_price,five_year_price:p.five_year_price}];const off0=getCycleOffBadge(tiers[0],cycle);return `<div class="pkg-card"><div><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><span class="badge info">${esc(p.country)} • ${esc((p.checkout_mode||'both').toUpperCase())}</span>${off0?`<span class="badge ok" id="pkg-off-${k}">${off0}</span>`:`<span id="pkg-off-${k}"></span>`}</div><h3 style="margin:8px 0 4px;">${esc(p.label)}</h3>${k==='ME_INTL'?'<div style="font-size:11.5px;color:#19472F;font-weight:700;margin-bottom:4px;">🇦🇪 UAE • 🇸🇦 KSA • 🇶🇦 Qatar • 🇰🇼 Kuwait • 🇴🇲 Oman • 🇧🇭 Bahrain • 🇯🇴 Jordan • 🇪🇬 Egypt</div>':''}<select id="pkg-tier-${k}" class="custom-select" style="font-size:12px;margin:8px 0;" onchange="const opt=this.options[this.selectedIndex],b=document.getElementById('pkg-off-${k}');if(b){b.className=opt.dataset.off?'badge ok':'';b.textContent=opt.dataset.off||'';}">${tiers.map(tr=>{const o=getCycleOffBadge(tr,cycle);return `<option value="${esc(tr.id)}" data-off="${esc(o)}">${esc(tr.name)} (${Number(tr.max_students)>0?`Up to ${tr.max_students} Students`:'Unlimited'}) — ${esc(p.currency)} ${Number(calcAmtClient(tr,cycle)).toLocaleString()}${o?` (${o})`:''}</option>`;}).join('')}</select><div style="font-size:11.5px;color:#64748b;margin-bottom:12px;">App & QR • All 3 Portals • Dedicated DB</div></div><button class="green w-100" onclick="window._saasState.selectedPreset='${k}';window._saasState.selectedTierId=$('#pkg-tier-${k}')?.value||'';window._saasOpenRegisterModal('direct_buy')">Subscribe ${esc(p.country)} →</button></div>`;}).join('')}</div><div class="showcase-box" id="sec-showcase"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;"><div><h2 class="m0">🖥️ PC & 📱 Mobile Interactive Showcase</h2><small style="color:#64748b;">Click any image to zoom in • Switch between Desktop Web Portal & Mobile App views</small></div><div style="display:flex;gap:8px;"><button class="${vDev==='pc'?'green':'gray'} btn-xs" onclick="window._saasState.viewDevice='pc';window._saasRepaintLanding()">🖥️ PC View</button><button class="${vDev==='mobile'?'green':'gray'} btn-xs" onclick="window._saasState.viewDevice='mobile';window._saasRepaintLanding()">📱 Mobile View</button></div></div>${vDev==='pc'?`<div class="frame-pc"><div class="frame-pc-bar"><span class="frame-pc-dot"></span><span class="frame-pc-dot"></span><span class="frame-pc-dot"></span><small style="color:#94A3B8;margin-left:8px;">SchoolField Cloud — Desktop View</small></div>${mediaHtml}</div>`:`<div class="frame-mobile"><div class="frame-mobile-notch"></div>${mediaHtml}</div>`}</div><h2 style="text-align:center;margin:28px 0 14px;" id="sec-portals">🧩 Complete A-to-Z Functions of All 3 Portals</h2><div class="portal-funcs-grid"><div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👑 Admin Portal Functions</h3><ul><li><b>PC Glass Card Hub & Analytics:</b> Live attendance donut, class bars, fee progress & yearly income/expense charts.</li><li><b>Students & Admissions:</b> All Students view, Add & Country-Wise Bulk CSV Add, Promotion History, Portal Lock/Unlock.</li><li><b>3 Attendance Modes:</b> 1-Time Daily, Period-Wise (1..N), or Subject-Wise + Teacher Attendance.</li><li><b>Complete Finance & Payroll:</b> Fee Paid/Unpaid, 12-Month Grid, Teacher Salaries, Expenses, Extra Collections & Net Profit/Loss.</li><li><b>5 Result & 5 Voucher Designs:</b> Live preview, Principal Signature & School Stamp lines, A4/A5/80mm/58mm Print + WhatsApp Share.</li><li><b>Full Control:</b> Custom Classes, Subjects, Exams, Grading Criteria, Live Parent/Teacher Chat (Excel/Word/Notepad Export), Complaints, Broadcast Messages & PDF/Word Docs, Audit Notifications & Branded Android .APK + QR.</li></ul></div><div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👨‍🏫 Teacher Portal Functions</h3><ul><li><b>Smart Attendance:</b> Mark Daily, Period-Wise, or Subject-Wise attendance matching school policy (past-date Admin password lock).</li><li><b>Daily Diary & Assignments:</b> Write class diaries, give marked or unmarked assignments, and print Daily Diary Vouchers.</li><li><b>Daily Tests & Term Exams:</b> Enter subject marks with live auto Total & Percentage calculation + Admin lock protection on saved marks.</li><li><b>My Activity & Exports:</b> Full filterable history by date, class, student, or type + 1-click Excel/Word/TXT export & Test Vouchers.</li><li><b>Communication:</b> View Admin announcements/documents & live chat directly with School Admin.</li></ul></div><div class="portal-func-col"><h3 style="margin:0;color:#19472F;">👨‍👩‍👧 Parent Portal Functions</h3><ul><li><b>Multi-Child Family Login:</b> Single login key (CNIC, Emirates ID, Email, Phone, or Family ID) to manage all children in one account.</li><li><b>Fees & Receipts:</b> Full fee history, 12-month Paid/Pending grid, and printable official fee receipts.</li><li><b>Attendance & Diary:</b> Daily/Period attendance breakdown, daily homework diaries & assignments.</li><li><b>Exam Results & Vouchers:</b> Daily Test vouchers & official Term Result cards with grading criteria + WhatsApp/Facebook Share.</li><li><b>Communication & Complaints:</b> Live chat with School Admin, file & track Student Complaints with full details, & view notices/documents.</li></ul></div></div><div class="contact-band" id="sec-contact"><div><h2>📞 Contact Us & Priority Support</h2><p style="margin:0;font-size:13.5px;color:#E2ECE6;">Need custom onboarding, payment verification, or technical assistance? Reach us directly:</p><div style="margin-top:10px;font-size:13.5px;"><b>📱 WhatsApp:</b> <a href="https://wa.me/923360905180" target="_blank" style="color:#86EFAC;font-weight:800;">+923360905180</a> &nbsp;•&nbsp; <b>✉️ Email:</b> syedali55582@gmail.com</div></div><div style="display:flex;gap:10px;flex-wrap:wrap;"><a href="https://wa.me/923360905180" target="_blank" class="share-btn wa" style="text-decoration:none;">💬 WhatsApp (+923360905180)</a><button class="green btn-xs" onclick="window._saasToggleRobotChat()">🤖 Live Support Chat</button></div></div><div class="saas-footer"><div><b>SchoolField Cloud ERP</b> &copy; 2026 — Official Multi-Tenant SaaS Platform</div><div style="display:flex;gap:16px;flex-wrap:wrap;"><a onclick="window._saasOpenLegalModal('terms')">Terms of Service</a><a onclick="window._saasOpenLegalModal('privacy')">Privacy Policy</a><a onclick="window._saasOpenLegalModal('sla')">99.9% Cloud SLA</a></div></div></div></div><span onclick="showSuperAdminLogin()" style="position:fixed;bottom:8px;right:10px;opacity:.08;cursor:pointer;z-index:9999;">•</span>`;
  window._saasRenderCountryBoards(curCountry,activeKey);syncRobotWidget();
}
window._saasRepaintLanding=()=>paintSaasLanding(window._saasState.bootstrap);
async function renderSaasLandingIfNeeded(forceReload=false){if(!shouldShowSaasLanding())return;let cached=null;try{cached=JSON.parse(localStorage.getItem('schoolhub_boot_cache')||'null');}catch(e){}if(!document.getElementById('saas-landing-page')){paintSaasLanding(cached||FALLBACK_BOOT);document.documentElement.classList.remove('saas-preboot-landing');}const boot=await fetchSaasBootstrap(forceReload||!window._saasState._loadedLive);if(boot&&shouldShowSaasLanding())paintSaasLanding(boot);}

window._saasSwitchCountry=code=>{window._saasState.selectedCountry=code;localStorage.setItem('schoolhub_visitor_country',code);const def=COUNTRY_PRESETS_UI.find(c=>c.code===code)?.defSys||'PK_BOARDS';window._saasState.selectedPreset=def;window._saasRenderCountryBoards(code,def);};
window._saasRenderCountryBoards=(cc,ak)=>{const boot=window._saasState.bootstrap,pricing=boot?.pricing||FALLBACK_BOOT.pricing,templates=boot?.templates||FALLBACK_BOOT.templates,cb=document.getElementById('saas-board-chips');if(cb){let list=Object.entries(pricing);if(cc&&cc!=='ALL'){const f=list.filter(([k,p])=>cc==='PK'?k.startsWith('PK'):(cc==='INTL'?(k==='CUSTOM'||k==='PK_OLEVELS'):(p.country===cc||k==='PK_OLEVELS')));if(f.length)list=f;}cb.innerHTML=list.map(([k,p])=>`<span class="saas-chip ${k===ak?'active':''}" onclick="window._saasSelectPreset('${k}',this)">${esc(p.label)}</span>`).join('');}window._saasRenderPresetPreview(ak,templates,pricing);};
window._saasSetCycle=c=>{window._saasState.cycle=c;paintSaasLanding(window._saasState.bootstrap);};
window._saasSelectPreset=(k,el)=>{window._saasState.selectedPreset=k;document.querySelectorAll('.saas-chip').forEach(c=>c.classList.remove('active'));if(el)el.classList.add('active');const b=window._saasState.bootstrap;window._saasRenderPresetPreview(k,b?.templates||FALLBACK_BOOT.templates,b?.pricing||FALLBACK_BOOT.pricing);};
window._saasSelectTier=tid=>{window._saasState.selectedTierId=tid;const b=window._saasState.bootstrap;window._saasRenderPresetPreview(window._saasState.selectedPreset||'PK_BOARDS',b?.templates||FALLBACK_BOOT.templates,b?.pricing||FALLBACK_BOOT.pricing);};
window._saasRenderPresetPreview=(k,tpls,pricing)=>{
  const box=document.getElementById('saas-preset-preview'),pe=document.getElementById('saas-price-display'),re=document.getElementById('saas-plan-region-label'),de=document.getElementById('saas-plan-details');
  const t=tpls[k]||{},baseP=pricing[k]||{},tiers=Array.isArray(baseP.tiers)&&baseP.tiers.length?baseP.tiers:[{id:'t1',name:'Standard Plan',max_students:baseP.max_students||0,setup_fee:baseP.setup_fee||0,price:baseP.price,six_month_price:baseP.six_month_price,yearly_price:baseP.yearly_price}];
  const activeTier=tiers.find(x=>x.id===window._saasState.selectedTierId)||tiers[0];
  window._saasState.selectedTierId=activeTier.id;
  const p={...baseP,...activeTier},cy=window._saasState.cycle||'monthly',amt=calcAmtClient(p,cy),cur=baseP.currency||t.currency||'$',clsArr=t.classes||[],exArr=t.exams||[];
  const sf=Number(p.setup_fee)||0,ms=Number(p.max_students)||0;
  const tierBtns=tiers.length>1?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin:8px 0;">${tiers.map(tr=>`<button type="button" onclick="window._saasSelectTier('${esc(tr.id)}')" style="padding:5px 10px!important;border-radius:50px!important;font-size:11px!important;font-weight:700!important;width:auto!important;margin:0!important;background:${tr.id===activeTier.id?'#E5C878':'rgba(255,255,255,0.12)'}!important;color:${tr.id===activeTier.id?'#133423':'#FBF7EE'}!important;border:1px solid #E5C878!important;">${esc(tr.name)} (${Number(tr.max_students)>0?tr.max_students:'Unlim'})</button>`).join('')}</div>`:'';
  const offBadge=getCycleOffBadge(p,cy);if(pe)pe.innerHTML=`${esc(cur)} ${Number(amt).toLocaleString()} <span style="font-size:14px;font-weight:500;color:#CBD5E1;">/ ${cy==='5years'?'5 years':cy==='yearly'?'year':cy==='6months'?'6 months':'month'}</span>${offBadge?` <span class="badge" style="background:#E5C878;color:#133423;font-size:12px;vertical-align:middle;">${offBadge}</span>`:''}${sf>0?`<div style="font-size:12.5px;color:#F5DF98;margin-top:2px;">+ ${esc(cur)} ${sf.toLocaleString()} One-Time Installation</div>`:''}${tierBtns}`;
  if(re)re.textContent=`${baseP.label||k} — ${activeTier.name||''}`;
  if(de)de.innerHTML=`<div>✅ <b>Students Limit:</b> ${ms>0?`Up to ${ms.toLocaleString()} Students`:'Unlimited Students'}</div><div>✅ <b>System:</b> ${esc(baseP.label||k)} (${esc(baseP.country||t.country||'INTL')})</div><div>✅ <b>Classes:</b> ${clsArr.length?`${esc(clsArr[0])} → ${esc(clsArr[clsArr.length-1])} (${clsArr.length} Classes)`:'Custom'}</div><div>✅ <b>Attendance:</b> ${esc((t.attendance_mode||'daily').toUpperCase())} • <b>Parent Key:</b> ${esc(t.id_label||'Family ID')}</div><div>✅ <b>Includes:</b> Dedicated Cloud DB, Branded Android .APK, QR & All 3 Portals</div><div>✅ <b>Checkout Mode:</b> ${esc((p.checkout_mode||'both').toUpperCase())} • <b>Currency:</b> ${esc(cur)}</div>`;
  if(box)box.innerHTML=`<div><b>Classes:</b> ${esc(clsArr.slice(0,7).join(', '))}${clsArr.length>7?'...':''}</div><div style="margin-top:4px;"><b>Exams:</b> ${esc(exArr.slice(0,5).join(', '))}...</div><div style="margin-top:4px;"><b>Parent Key:</b> ${esc(t.id_label||'Family ID')} • <b>Attendance:</b> ${esc((t.attendance_mode||'daily').toUpperCase())} • <b>Currency:</b> ${esc(cur)}</div><div style="margin-top:6px;color:#19472F;font-weight:700;">✏️ Add unlimited custom Classes, Subjects & Exams anytime!</div>`;
};

window._saasAutoLoginPortal=r=>{if(!r||!r.token){if(r?.portal_url)location.href=r.portal_url;return;}if(window._saasVerifyPoll){clearInterval(window._saasVerifyPoll);window._saasVerifyPoll=null;}token=r.token;sess={role:'Admin',name:r.admin_name||r.name||'Admin',id:r.id||1,school:r.slug||r.school};setSchoolSlug(sess.school);sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));try{localStorage.setItem('sh_just_verified_slug',sess.school);}catch(e){}toast('🎉 Payment Verified! Entering your Portal...');location.href='/?school='+encodeURIComponent(sess.school);};
window._saasOpenClientSignIn=()=>{const ls=localStorage.getItem('schoolhub_last_slug')||'';openModalBox(`<h3 style="margin-top:0;">🔐 Client School Portal</h3><p style="font-size:12.5px;color:#64748b;">Enter your School Portal ID (or open your Android App):</p><input id="saas-client-slug" class="custom-input" autocomplete="off" value="${esc(ls&&ls!=='demo'?ls:'')}" placeholder="School Portal ID (e.g. alfajar)"><button class="green w-100" onclick="const s=($('#saas-client-slug').value||'').trim().toLowerCase()||'default';setSchoolSlug(s);location.href='/?school='+encodeURIComponent(s);">Open Portal →</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`,'400px');};
const SF_COUNTRY_PHONES={
  'Pakistan':'+923001234567',
  'United Arab Emirates (UAE)':'+971501234567',
  'Saudi Arabia (KSA)':'+966501234567',
  'Qatar':'+97450123456',
  'Kuwait':'+96550123456',
  'Oman':'+96891234567',
  'Bahrain':'+97336123456',
  'Jordan':'+962791234567',
  'Egypt':'+201012345678',
  'United States (USA)':'+15551234567',
  'United Kingdom (UK)':'+447700900123',
  'India':'+919876543210',
  'Canada':'+14165551234',
  'Australia':'+61412345678',
  'Other':'+CountryCode PhoneNumber'
};
const SF_PAYOUT_FIELD_DEFS={
  'Bank Transfer':[{k:'Bank Name',p:'Bank Name (e.g. Meezan / Emirates NBD / Chase) *'},{k:'Account Title',p:'Account Holder Name *'},{k:'Account / IBAN',p:'Account Number or IBAN *'}],
  'Binance Pay / USDT':[{k:'Binance Pay ID / Email',p:'Binance Pay ID or Binance Email *'},{k:'USDT Address (TRC20/BEP20)',p:'USDT Wallet Address (TRC20 / BEP20) *'}],
  'Payoneer':[{k:'Payoneer Email',p:'Payoneer Account Email *'},{k:'Account Holder Name',p:'Account Holder Name *'}],
  'EasyPaisa':[{k:'EasyPaisa Mobile',p:'EasyPaisa Mobile Number (03XX...) *'},{k:'Account Title',p:'EasyPaisa Account Title *'}],
  'JazzCash':[{k:'JazzCash Mobile',p:'JazzCash Mobile Number (03XX...) *'},{k:'Account Title',p:'JazzCash Account Title *'}],
  'PayPal':[{k:'PayPal Email / Me Link',p:'PayPal Email or paypal.me link *'},{k:'Account Holder Name',p:'Account Holder Name *'}]
};
window._saasUpdateSalesPhoneHint=()=>{
  const c=$('#sp-country')?.value||'',samp=SF_COUNTRY_PHONES[c]||'';
  const wa=$('#sp-wa'),hint=$('#sp-wa-hint');
  if(!c){
    if(wa)wa.placeholder='3. WhatsApp Number (with country code) *';
    if(hint)hint.innerHTML='<span style="color:#64748b;">👆 Select your country above to view the WhatsApp format sample.</span>';
    return;
  }
  if(wa)wa.placeholder='3. WhatsApp ('+samp+') *';
  if(hint)hint.innerHTML='📱 <b>'+esc(c)+'</b> WhatsApp Format Sample: <code>'+esc(samp)+'</code>';
};window._saasRenderSalesPayoutFields=()=>{
  const m=$('#sp-payout-m')?.value||'',box=$('#sp-payout-fields');if(!box)return;
  const defs=SF_PAYOUT_FIELD_DEFS[m];
  if(!defs){box.innerHTML='';return;}
  box.innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-bottom:8px;">'+defs.map(f=>'<input class="sp-pf-inp custom-input m0" data-fkey="'+esc(f.k)+'" placeholder="'+esc(f.p)+'">').join('')+'</div>';
};
window._saasSwitchSalesTab=tab=>{
  const a=$('#sp-tab-apply'),l=$('#sp-tab-login'),ba=$('#sp-btn-tab-apply'),bl=$('#sp-btn-tab-login');
  if(a)a.style.display=tab==='apply'?'block':'none';
  if(l)l.style.display=tab==='login'?'block':'none';
  if(ba)ba.className=(tab==='apply'?'green':'gray')+' btn-xs';
  if(bl)bl.className=(tab==='login'?'green':'gray')+' btn-xs';
  if(tab==='login'&&sessionStorage.getItem('sf_sales_token'))window._saasLoadSalesDashboard();
};
window._saasOpenSalesModal=(defTab='apply')=>{
  const boot=window._saasState.bootstrap||FALLBACK_BOOT,pricing=boot.pricing||FALLBACK_BOOT.pricing,pct=Number(boot.sales_commission_pct)||20,instPct=(boot.sales_install_commission_pct!==undefined&&boot.sales_install_commission_pct!==null)?Number(boot.sales_install_commission_pct):pct,sel=window._saasState.selectedPreset||'PK_BOARDS';
  const countries=Object.keys(SF_COUNTRY_PHONES),methods=Object.keys(SF_PAYOUT_FIELD_DEFS);
  openModalBox('<div class="sf-sales-modal-anim"><div style="background:linear-gradient(135deg,#19472F,#0A2014);color:#FBF7EE;padding:16px 18px;border-radius:18px;border:1.5px solid #C8A24A;margin-bottom:12px;text-align:center;"><div style="font-size:30px;line-height:1;margin-bottom:4px;">💼✨</div><h2 style="margin:0 0 4px;color:#F5DF98!important;font-size:19px;">SchoolField Sales Team Portal</h2><div style="font-size:12px;color:#E2ECE6;">Earn <b>'+instPct+'%</b> on 1-Time Install Fee + <b>'+pct+'%</b> Every Time a School Buys or Renews!</div></div><div style="display:flex;gap:8px;justify-content:center;margin-bottom:12px;"><button type="button" id="sp-btn-tab-apply" class="green btn-xs" onclick="window._saasSwitchSalesTab(\'apply\')">📝 Apply &amp; Calculator</button><button type="button" id="sp-btn-tab-login" class="gray btn-xs" onclick="window._saasSwitchSalesTab(\'login\')">🔐 Partner Login (My Progress)</button></div><div id="sp-tab-apply"><div style="background:#FAF6EC;border:1.5px solid #C8A24A;border-radius:16px;padding:12px;margin-bottom:12px;"><b style="color:#19472F;font-size:13px;display:block;margin-bottom:8px;">🧮 Commission Calculator (Plan + Installation Fee)</b><div class="row" style="margin-bottom:6px;"><div><label style="font-size:11px;">Country / Plan</label><select id="sp-calc-pkg" class="custom-select m0" style="font-size:12px;" onchange="window._saasCalcSalesComm()">'+Object.entries(pricing).map(([k,p])=>'<option value="'+k+'" '+(k===sel?'selected':'')+'>'+esc(p.label)+' ('+esc(p.currency)+' '+p.price+'/mo)</option>').join('')+'</select></div><div><label style="font-size:11px;">Billing Cycle</label><select id="sp-calc-cyc" class="custom-select m0" style="font-size:12px;" onchange="window._saasCalcSalesComm()"><option value="monthly">1 Month</option><option value="6months">6 Months</option><option value="yearly" selected>1 Year</option><option value="5years">5 Years</option></select></div><div><label style="font-size:11px;">Schools Brought</label><input id="sp-calc-cnt" type="number" min="1" max="500" class="custom-input m0" value="5" oninput="window._saasCalcSalesComm()"></div></div><div id="sp-calc-out" style="background:#EEF6F0;border:1px solid #16a34a;border-radius:12px;padding:10px 12px;margin-top:8px;font-size:12px;line-height:1.5;"></div></div><h3 style="margin:0 0 8px;font-size:14px;color:#153324;">📝 Partner Application</h3><label style="font-size:11.5px;">1. Select Your Country *</label><select id="sp-country" class="custom-select" onchange="window._saasUpdateSalesPhoneHint()"><option value="">-- Select Country --</option>'+countries.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select><div id="sp-wa-hint" style="font-size:11.5px;color:#19472F;margin:-4px 0 8px;"></div><<div class="row" style="margin-bottom:0;"><input id="sp-name" name="sp_reg_nm_x" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute(\'readonly\')" placeholder="2. Your Full Name *"><input id="sp-wa" name="sp_reg_wa_x" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute(\'readonly\')" placeholder="3. WhatsApp Number (with country code) *"></div><div class="row" style="margin-bottom:0;"><input id="sp-email" name="sp_reg_em_x" type="email" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute(\'readonly\')" placeholder="4. Email Address (For Login) *"><input id="sp-pass" name="sp_reg_pw_x" type="password" class="custom-input" autocomplete="new-password" readonly onfocus="this.removeAttribute(\'readonly\')" placeholder="5. Create Password (6+ chars) *"></div><label style="font-size:11.5px;">6. Your Commission Payout Method *</label><select id="sp-payout-m" class="custom-select" onchange="window._saasRenderSalesPayoutFields()"><option value="">-- Select Payment Method --</option>'+methods.map(m=>'<option value="'+esc(m)+'">'+esc(m)+'</option>').join('')+'</select><div id="sp-payout-fields"></div><button type="button" class="green w-100" onclick="window._saasSubmitSalesForm(this)">🚀 Apply &amp; Generate My Partner Code</button></div><div id="sp-tab-login" style="display:none;"><div id="sp-dash-wrap"><div class="doc-card" style="display:block;background:#FAF6EC;border-color:#C8A24A;"><h3 style="margin-top:0;">🔐 Sales Partner Login</h3><p style="font-size:12px;color:#64748b;">Track schools brought, commission earned &amp; payout status:</p><input id="spl-user" class="custom-input" placeholder="Email, Partner Code (ST-...) or WhatsApp"><input id="spl-pass" type="password" class="custom-input" placeholder="Password" onkeydown="if(event.key===\'Enter\')window._saasLoginSalesPartner()"><button type="button" class="green w-100" onclick="window._saasLoginSalesPartner()">🔓 Login to My Dashboard</button></div></div></div><button type="button" class="gray w-100" style="margin-top:8px;" onclick="this.closest(\'.modal-overlay\').remove()">Close</button></div>','620px');
  window._saasUpdateSalesPhoneHint();window._saasCalcSalesComm();window._saasSwitchSalesTab(defTab);
  setTimeout(()=>{['sp-name','sp-wa','sp-email','sp-pass'].forEach(id=>{const el=document.getElementById(id);if(el&&el.hasAttribute('readonly'))el.value='';});},60);
};
window._saasCalcSalesComm=()=>{
  const box=document.getElementById('sp-calc-out');if(!box)return;
  const boot=window._saasState.bootstrap||FALLBACK_BOOT,pricing=boot.pricing||FALLBACK_BOOT.pricing,pct=Number(boot.sales_commission_pct)||20,instPct=(boot.sales_install_commission_pct!==undefined&&boot.sales_install_commission_pct!==null)?Number(boot.sales_install_commission_pct):pct;
  const k=$('#sp-calc-pkg')?.value||'PK_BOARDS',cy=$('#sp-calc-cyc')?.value||'yearly',cnt=Math.max(1,Number($('#sp-calc-cnt')?.value)||1);
  const p=pricing[k]||pricing.CUSTOM,amt=calcAmtClient(p,cy),sf=Number(p.setup_fee)||0,planComm=Math.round(amt*(pct/100)),instComm=Math.round(sf*(instPct/100)),perSchoolTotal=planComm+instComm,total=perSchoolTotal*cnt,cur=p.currency||'$';
  const cyRule=cy==='monthly'
    ?'<span style="color:#16a34a;font-weight:700;">🔄 Monthly Plan:</span> You will automatically earn this commission every month whenever the school renews!'
    :cy==='yearly'
    ?'<span style="color:#b45309;font-weight:700;">📅 1-Year Plan Rule:</span> Full 1-year commission is paid upfront in full at once (not monthly; next commission is earned after 1 year upon renewal).'
    :cy==='6months'
    ?'<span style="color:#b45309;font-weight:700;">📅 6-Month Plan Rule:</span> Full 6-month commission is paid upfront in full at once (next commission is earned after 6 months upon renewal).'
    :'<span style="color:#b45309;font-weight:700;">📅 5-Year Plan Rule:</span> Full 5-year commission is paid upfront in full at once (next commission is earned after 5 years upon renewal).';
  box.innerHTML='<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;"><div><div>Plan Price: <b>'+esc(cur)+' '+amt.toLocaleString()+'</b> → Plan Commission (<b>'+pct+'%</b>): <b style="color:#19472F;">'+esc(cur)+' '+planComm.toLocaleString()+'</b></div><div>'+(sf>0?'1-Time Install Fee: <b>'+esc(cur)+' '+sf.toLocaleString()+'</b> → Install Commission (<b>'+instPct+'%</b>): <b style="color:#d97706;">'+esc(cur)+' '+instComm.toLocaleString()+'</b> <small>(1-Time Only)</small>':'<small style="color:#475569;">ℹ️ Note: Commission on a 1-Time Installation Fee is paid once; plan commission is earned every time the school buys or renews.</small>')+'</div><div style="margin-top:4px;font-size:11.5px;">'+cyRule+'</div></div><div style="text-align:right;"><small style="color:#475569;display:block;">Total ('+cnt+' School'+(cnt>1?'s':'')+')</small><b style="font-size:19px;color:#16a34a;">'+esc(cur)+' '+total.toLocaleString()+'</b></div></div>';
};window._saasSubmitSalesForm=async btn=>{
  const country=($('#sp-country')?.value||'').trim(),name=($('#sp-name')?.value||'').trim(),whatsapp=($('#sp-wa')?.value||'').trim(),email=($('#sp-email')?.value||'').trim(),pass=$('#sp-pass')?.value||'',pMethod=($('#sp-payout-m')?.value||'').trim();
  if(!country)return toast('Please select your Country first!','error');
  if(!name||whatsapp.replace(/\D/g,'').length<10)return toast('Enter Full Name & valid WhatsApp (with country code)!','error');
  if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast('Valid Email Address is required for partner login!','error');
  if(pass.length<6)return toast('Create a Password (minimum 6 characters)!','error');
  if(!pMethod)return toast('Select your Payout Method (Bank / Binance / Payoneer / EasyPaisa / JazzCash)!','error');
  const fields={};let missingF=false;
  document.querySelectorAll('.sp-pf-inp').forEach(inp=>{const v=inp.value.trim();if(!v)missingF=true;fields[inp.dataset.fkey]=v;});
  if(missingF)return toast('Please fill all '+pMethod+' account fields!','error');
  const summary=Object.entries(fields).map(([k,v])=>k+': '+v).join(' | ');
  btn.disabled=true;btn.textContent='⏳ Generating Partner Code...';
  try{
    const r=await call('POST','/saas/sales-apply',{name,whatsapp,email,country,pass,payout_method:pMethod,payout_account:summary,payout_methods:[{id:'pm_'+Date.now(),method:pMethod,summary,fields}]});
    openModalBox('<div class="sf-sales-modal-anim" style="text-align:center;padding:8px;"><div style="font-size:48px;">🎉💼</div><h2 style="color:#19472F;margin:6px 0;">'+(r.already?'Already Registered!':'Application Submitted!')+'</h2><p style="font-size:13px;color:#475569;">Use your Email &amp; Password to login anytime and track your progress. Share your Partner Code with schools:</p><div style="background:#FAF6EC;border:2px dashed #C8A24A;border-radius:14px;padding:14px;margin:12px 0;"><small style="display:block;color:#64748b;">YOUR SALES PARTNER CODE</small><b style="font-size:24px;color:#19472F;letter-spacing:1.5px;">'+esc(r.code)+'</b><div style="margin-top:6px;"><span class="badge '+(r.status==='active'?'ok':'leave')+'">Status: '+esc((r.status||'pending').toUpperCase())+'</span></div></div><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button type="button" class="green btn-xs" onclick="window._saCopyText(\''+esc(r.code)+'\')">📋 Copy Code</button><a href="https://wa.me/923360905180?text='+encodeURIComponent('Hello SchoolField! I applied for Sales Team ('+name+' • Code: '+r.code+'). Please activate my partner code.')+'" target="_blank" class="share-btn wa" style="text-decoration:none;">💬 Activate on WhatsApp</a></div><button type="button" class="gray w-100" style="margin-top:12px;" onclick="this.closest(\'.modal-overlay\').remove()">Close</button></div>','450px');
  }catch(e){btn.disabled=false;btn.textContent='🚀 Apply & Generate My Partner Code';}
};
window._saasLoginSalesPartner=async()=>{
  const login=($('#spl-user')?.value||'').trim(),pass=$('#spl-pass')?.value||'';
  if(!login||!pass)return toast('Enter Email/Code & Password','error');
  const r=await call('POST','/saas/sales-login',{login,pass});
  sessionStorage.setItem('sf_sales_token',r.token);
  window._saasRenderSalesDash(r.partner);
};
window._saasLoadSalesDashboard=async()=>{
  const tk=sessionStorage.getItem('sf_sales_token');if(!tk)return;
  try{
    const res=await fetch('/api/saas/sales-me',{headers:{'x-sales-token':tk}});
    const r=await res.json();if(!res.ok)throw new Error(r.error||'Expired');
    window._saasRenderSalesDash(r.partner);
  }catch(e){sessionStorage.removeItem('sf_sales_token');}
};
window._saasRenderSalesDash=p=>{
  const box=document.getElementById('sp-dash-wrap');if(!box||!p)return;
  window._sfCurSalesMe=p;
  const fmtMap=m=>Object.entries(m||{}).filter(([,v])=>Number(v)>0).map(([c,v])=>esc(c)+' '+Number(v).toLocaleString()).join(' + ')||'0';
  const commTxt=fmtMap(p.commission_by_currency),availTxt=fmtMap(p.available_by_currency),wdTxt=fmtMap(p.withdrawn_by_currency);
  const availCurs=Object.entries(p.available_by_currency||{}).filter(([,v])=>Number(v)>0);
  const payOpts=(p.payout_methods||[]).map((pm,i)=>'<option value="'+i+'">'+esc(pm.method)+' — '+esc(pm.summary||'-')+'</option>').join('');
  const wdBox=p.status==='active'&&availCurs.length&&payOpts
    ?'<div class="doc-card" style="display:block;background:#EEF6F0;border-color:#16a34a;margin:10px 0;"><b>💸 Request Withdrawal</b><div class="row" style="margin-top:6px;"><select id="sp-wd-cur" class="custom-select m0">'+availCurs.map(([c,v])=>'<option value="'+esc(c)+'">'+esc(c)+' (Avail: '+Number(v).toLocaleString()+')</option>').join('')+'</select><input id="sp-wd-amt" type="number" min="1" class="custom-input m0" placeholder="Amount to Withdraw"><select id="sp-wd-pm" class="custom-select m0">'+payOpts+'</select><button type="button" class="green btn-xs" onclick="window._saasSubmitSalesWithdraw()">📤 Request Withdraw</button></div></div>'
    :'<div class="msg info" style="font-size:12px;margin:8px 0;">'+(p.status!=='active'?'⏳ Account must be Active to request withdrawal.':!payOpts?'💳 Ask Admin to add a payout method.':'💰 Earn commission to unlock withdrawals.')+'</div>';
  const wdList=p.withdrawals||[];
  const wdHistHtml=wdList.length?'<div class="table-wrap" style="max-height:170px;overflow-y:auto;"><table><tr><th>Date</th><th>Amount</th><th>Method</th><th>Status</th><th>Trx ID / Note</th></tr>'+wdList.map(w=>'<tr><td>'+esc((w.created_at||'').slice(0,10))+'</td><td><b>'+esc(w.currency)+' '+Number(w.amount).toLocaleString()+'</b></td><td><small>'+esc(w.payout_method)+'<br>'+esc(w.payout_account)+'</small></td><td><span class="badge '+(w.status==='approved'?'ok':w.status==='rejected'?'lock':'leave')+'">'+esc((w.status||'pending').toUpperCase())+'</span></td><td><small>'+(w.trx_id?'<code>'+esc(w.trx_id)+'</code> ':'')+esc(w.admin_note||'')+(w.proof_image?' <button type="button" class="btn-xs" onclick="window._saViewProofImg(\''+w.proof_image+'\',\'Payout Proof\')">🖼️</button>':'')+'</small></td></tr>').join('')+'</table></div>':'<small style="color:#64748b;">No withdrawal transactions yet.</small>';
  const payHtml=(p.payout_methods||[]).map(pm=>'<div style="background:#fff;border:1px solid #E2D9C2;border-radius:8px;padding:6px 10px;font-size:12px;margin-top:4px;"><b>🏦 '+esc(pm.method)+'</b>: '+esc(pm.summary||'-')+'</div>').join('')||'<small>No payout method added yet.</small>';
  const rowsHtml=p.brought_schools.length?'<div class="table-wrap" style="max-height:180px;overflow-y:auto;"><table><tr><th>School</th><th>Plan</th><th>Paid Total</th><th>Your Commission ('+(p.commission_pct||20)+'%)</th><th>Next Renewal</th><th>Status</th></tr>'+p.brought_schools.map(s=>'<tr><td><b>'+esc(s.name)+'</b><br><small>'+esc(s.slug)+'</small></td><td>'+esc(s.plan_cycle||'monthly')+'</td><td>'+esc(s.currency||'$')+' '+Number(s.total_paid).toLocaleString()+'</td><td><b style="color:#16a34a;">'+esc(s.currency||'$')+' '+Number(s.commission_earned).toLocaleString()+'</b></td><td>'+esc(s.next_due_date||'-')+'</td><td><span class="badge '+(s.status==='active'?'ok':'lock')+'">'+esc(s.status)+'</span></td></tr>').join('')+'</table></div>':'<div class="msg info">No schools subscribed with your code yet. Share code <b>'+esc(p.code)+'</b>!</div>';
  box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;"><div><b>👋 Welcome, '+esc(p.name)+'</b> <span class="badge '+(p.status==='active'?'ok':'leave')+'">'+esc((p.status||'pending').toUpperCase())+'</span></div><div style="display:flex;gap:6px;"><button type="button" class="btn-xs" onclick="window._saasLoadSalesDashboard()">🔄 Refresh</button><button type="button" class="gray btn-xs" onclick="sessionStorage.removeItem(\'sf_sales_token\');window._saasOpenSalesModal(\'login\')">Logout</button></div></div><div class="stat-summary-bar"><div class="stat-chip"><small>Code</small><b><code>'+esc(p.code)+'</code> <button type="button" class="btn-xs" onclick="window._saCopyText(\''+esc(p.code)+'\')">📋</button></b></div><div class="stat-chip"><small>Total Earned</small><b>'+commTxt+'</b></div><div class="stat-chip"><small>Withdrawn</small><b style="color:#2563eb;">'+wdTxt+'</b></div><div class="stat-chip"><small>Available Balance</small><b style="color:#16a34a;">'+availTxt+'</b></div></div>'+wdBox+'<div style="margin:8px 0;"><b>💳 Saved Payout Methods:</b>'+payHtml+'</div><h4 style="margin:10px 0 6px;">💸 Withdrawal History ('+wdList.length+')</h4>'+wdHistHtml+'<h4 style="margin:10px 0 6px;">🏫 My Schools &amp; Progress ('+p.schools_count+')</h4>'+rowsHtml;
};
window._saasSubmitSalesWithdraw=async()=>{
  const tk=sessionStorage.getItem('sf_sales_token'),p=window._sfCurSalesMe;if(!tk||!p)return;
  const currency=$('#sp-wd-cur')?.value||'',amount=Number($('#sp-wd-amt')?.value)||0,pmIdx=Number($('#sp-wd-pm')?.value||0),pm=(p.payout_methods||[])[pmIdx];
  if(!currency||amount<=0||!pm)return toast('Enter valid amount & payout method','error');
  const res=await fetch('/api/saas/sales-me/withdraw',{method:'POST',headers:{'Content-Type':'application/json','x-sales-token':tk},body:JSON.stringify({currency,amount,payout_method:pm.method,payout_account:pm.summary||''})});
  const r=await res.json();if(!res.ok)return toast(r.error||'Failed','error');
  toast('✅ Withdrawal request submitted!');window._saasRenderSalesDash(r.partner);
};window._saasOpenCheckStatusModal=(prefillRef='')=>openModalBox(`<h3 style="margin-top:0;">🔍 Check Subscription & Get App</h3><p style="font-size:12.5px;color:#64748b;">Enter Reference Code (e.g. SF-XXXX) or Portal ID & Admin Password:</p><input id="chk-ref" name="chk_ref_x" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" value="${esc(prefillRef)}" placeholder="Reference Code or Portal ID"><input id="chk-pass" name="chk_pw_x" type="password" class="custom-input" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Password"><button class="green w-100" onclick="window._saasRunStatusCheck()">Check Status →</button><div id="chk-result" style="margin-top:12px;"></div><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button>`,'440px');
window._saasRunStatusCheck=async()=>{const ref_or_slug=$('#chk-ref').value.trim(),admin_pass=$('#chk-pass').value,box=$('#chk-result');if(!ref_or_slug||!admin_pass)return toast('Fill both fields','error');try{const r=await call('POST','/saas/check-signup-status',{ref_or_slug,admin_pass});if(r.status==='pending')box.innerHTML=`<div class="msg info">⏳ Reference <b>${esc(r.ref_code)}</b> (${esc(r.name)}) is under verification.</div>`;else if(r.status==='rejected')box.innerHTML=`<div class="msg lock">❌ Request ${esc(r.ref_code)} was declined.</div>`;else{window._lastApprovedSignup=r;box.innerHTML=`<div class="doc-card" style="display:block;border-color:#16a34a;"><b style="color:#16a34a;">✅ Verified & Active — ${esc(r.name)}</b><div style="font-size:12.5px;margin:8px 0;"><div><b>Portal URL:</b> <a href="${esc(r.portal_url)}" target="_blank">${esc(r.portal_url)}</a></div><div><b>Admin Username:</b> <code>${esc(r.admin_user)}</code></div><div><b>Ref Code:</b> <code>${esc(r.ref_code)}</code></div></div><button class="green w-100" style="margin-bottom:10px;" onclick="window._saasAutoLoginPortal(window._lastApprovedSignup)">🚀 Enter My School Portal Now</button><div style="text-align:center;margin:10px 0;"><img src="${esc(r.qr_url)}" style="width:110px;height:110px;border:1px solid #C8A24A;border-radius:10px;padding:4px;background:#fff;"></div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">${r.apk_ready?`<a href="${esc(r.apk_url)}" target="_blank" class="share-btn copy" style="text-decoration:none;">⬇️ .APK</a>`:`<span class="badge leave">⏳ APK Building</span>`}<a href="${esc(r.qr_url)}?download=1" download="${esc(r.slug)}-app-qr.png" class="share-btn copy" style="text-decoration:none;">⬇️ QR PNG</a></div></div>`;}}catch(e){}};
window._saasDemoLogin=async(role,sysOverride='')=>{
  const system_type=sysOverride||$('#demo-country-sel')?.value||window._saasState.selectedPreset||'PK_BOARDS';
  let lead=null;try{lead=JSON.parse(localStorage.getItem('sh_demo_lead')||'null');}catch(e){}
  const inDemo=sess&&sess.school==='demo';
  if(!inDemo&&(!lead||!lead.name||!lead.whatsapp)){
    openModalBox(`<h3 style="margin-top:0;">🧪 Start 1-Hour ${esc(role)} Demo</h3><p style="font-size:12.5px;color:#64748b;">Enter your Name & WhatsApp number to launch instant Live Demo:</p><input id="dl-name" class="custom-input" placeholder="Your Full Name"><input id="dl-wa" class="custom-input" placeholder="WhatsApp Number (e.g. +923001234567)"><button class="green w-100" onclick="window._saasSubmitDemoLead('${esc(role)}','${esc(system_type)}')">🚀 Launch Demo Now →</button><button class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`,'420px');
    return;
  }
  await window._saasRunDemoSession(role,system_type,lead?.name||'',lead?.whatsapp||'',!!inDemo);
};
window._saasSubmitDemoLead=async(role,system_type)=>{
  const nm=($('#dl-name')?.value||'').trim(),wa=($('#dl-wa')?.value||'').trim();
  if(!nm||wa.replace(/\D/g,'').length<10)return toast('Enter your Name & valid WhatsApp number!','error');
  try{localStorage.setItem('sh_demo_lead',JSON.stringify({name:nm,whatsapp:wa}));}catch(e){}
  $('.modal-overlay')?.remove();
  await window._saasRunDemoSession(role,system_type,nm,wa,false);
};
window._saasRunDemoSession=async(role,system_type,lead_name,lead_whatsapp,is_switch)=>{
  try{
    toast(`Launching ${role} Demo (${system_type})...`,'info');
    const r=await call('POST','/saas/demo-login',{role,system_type,lead_name,lead_whatsapp,is_switch});
    token=r.token;sess={role:r.role,name:r.name,id:r.id,school:'demo'};setSchoolSlug('demo');sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));
    const exp=r.demoExpiresAt||(Date.now()+3600000);sessionStorage.setItem('demo_expires_at',String(exp));
    try{localStorage.setItem('sh_demo_resume',JSON.stringify({role,system_type:r.system_type||system_type,expires_at:exp}));localStorage.removeItem('schoolhub_boot_cache');}catch(e){}
    await loadBgLogo();if(role!=='Parent')await loadAllSubjects();document.getElementById('demo-timer-bar')?.remove();
    if(role==='Admin')adminPanel();else if(role==='Teacher')teacherPanel();else parentPanel();
    showWelcomeAnimation(role,r.name);
  }catch(e){}
};
window._saasOpenRegisterModal=async(mode='direct_buy')=>{
  const boot=await fetchSaasBootstrap(true);if(mode==='trial'&&!boot?.free_trial_enabled)mode='direct_buy';
  const pricing=boot?.pricing||FALLBACK_BOOT.pricing,sel=window._saasState.selectedPreset||'PK_BOARDS',cycle=window._saasState.cycle||'monthly',isBuy=mode==='direct_buy';
  openModalBox(`<h3 style="margin-top:0;">${isBuy?'💎 Subscribe & Create Your Branded App':`⏳ Start ${boot?.trial_hours||24}-Hour Free Trial`}</h3><div class="msg info" style="font-size:12px;">✨ Upload your school logo so your Android .APK builds with your branding!</div><div class="row" style="margin-bottom:0;"><div><label>Country & Board</label><select id="sreg-sys" class="custom-select" onchange="window._saasRefreshModalCheckout(true)">${Object.entries(pricing).map(([k,p])=>`<option value="${k}" ${k===sel?'selected':''}>${esc(p.label)}</option>`).join('')}</select></div>${isBuy?`<div><label>Student Plan</label><select id="sreg-tier" class="custom-select" onchange="window._saasRefreshModalCheckout(false)"></select></div><div><label>Billing Cycle</label><select id="sreg-cycle" class="custom-select" onchange="window._saasRefreshModalCheckout(false)"><option value="monthly" ${cycle==='monthly'?'selected':''}>1 Month</option><option value="6months" ${cycle==='6months'?'selected':''}>6 Months</option><option value="yearly" ${cycle==='yearly'?'selected':''}>1 Year</option><option value="5years" ${cycle==='5years'?'selected':''}>5 Years</option></select></div>`:''}</div><input id="sreg-name" class="custom-input" autocomplete="off" placeholder="School / Academy Name" oninput="if(!$('#sreg-slug').dataset.ed)$('#sreg-slug').value=this.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')"><div class="row" style="margin-bottom:0;"><input id="sreg-slug" class="custom-input" autocomplete="off" placeholder="Portal ID (e.g. oakridge)" oninput="this.dataset.ed='1'"><div><label style="font-size:11px;margin-bottom:2px;">School Logo (App Icon)</label><input id="sreg-logo" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input m0" style="padding:7px;"></div></div><div class="row" style="margin-bottom:0;"><input id="sreg-phone" class="custom-input" placeholder="WhatsApp / Phone"><input id="sreg-email" class="custom-input" placeholder="Customer / Admin Email *"></div><input id="sreg-aname" class="custom-input" placeholder="Principal / Admin Full Name"><div class="row" style="margin-bottom:0;"><input id="sreg-auser" name="sr_u" class="custom-input" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Username"><input id="sreg-apass" name="sr_p" type="password" class="custom-input" autocomplete="new-password" readonly onfocus="this.removeAttribute('readonly')" placeholder="Admin Password (6+ chars)"></div>${isBuy?`<input id="sreg-sales-code" class="custom-input" autocomplete="off" placeholder="💼 Sales Team Code (Optional — leave blank if direct)" oninput="this.value=this.value.toUpperCase()"><div id="sreg-checkout-box" style="margin:10px 0;">Loading payment options...</div><div class="row" style="margin-bottom:0;"><select id="sreg-pay-method" class="custom-select" onchange="window._saasToggleProofReq()"><option>Transfer</option></select><input id="sreg-trx" class="custom-input" placeholder="Transaction ID / Reference #"></div><div id="sreg-proof-wrap"><label style="font-size:11.5px;">📸 Payment Screenshot (Required for Manual Payments):</label><input id="sreg-proof" type="file" accept="image/png,image/jpeg,image/webp" class="custom-input" style="padding:7px;"></div>`:''}<div id="sreg-err" style="display:none;background:#FEF2F2;color:#991B1B;border:1px solid #FECACA;padding:8px 12px;border-radius:10px;font-size:12.5px;margin-bottom:10px;"></div><button type="button" class="green w-100" onclick="window._saasSubmitRegister(this,'${mode}')">${isBuy?'🔒 Submit for Verification & App Build':'⏳ Launch Trial'}</button><button type="button" class="gray w-100" onclick="this.closest('.modal-overlay').remove()" style="margin-top:8px;">Cancel</button>`,'560px');
  if(isBuy)window._saasRefreshModalCheckout();
};
window._saasToggleProofReq=()=>{const pm=($('#sreg-pay-method')?.value||'').toLowerCase(),w=$('#sreg-proof-wrap');if(w)w.style.display=(pm.includes('polar')||pm.includes('paddle')||pm.includes('card'))?'none':'block';};
window._saasRefreshModalCheckout=async(resetTier=false)=>{const sys=$('#sreg-sys')?.value||'PK_BOARDS',cycle=$('#sreg-cycle')?.value||'monthly',tierEl=$('#sreg-tier'),tid=resetTier?'':(tierEl?.value||window._saasState.selectedTierId||''),box=$('#sreg-checkout-box'),selPay=$('#sreg-pay-method');if(!box)return;const d=await call('GET',`/saas/checkout-methods?system_type=${encodeURIComponent(sys)}&tier_id=${encodeURIComponent(tid)}`,undefined,true).catch(()=>null);if(d){if(tierEl&&Array.isArray(d.tiers)){tierEl.innerHTML=d.tiers.map(t=>`<option value="${esc(t.id)}" ${t.id===d.selected_tier_id?'selected':''}>${esc(t.name)} (${Number(t.max_students)>0?`Max ${t.max_students}`:'Unlimited'})</option>`).join('');}box.innerHTML=buildDynamicMethodsHtml(d.methods,d.pricing||d.priceInfo,$('#sreg-slug')?.value||'','',cycle);if(selPay){const cm=d.mode||d.priceInfo?.checkout_mode||'both',opts=[...(d.methods||[]).map(m=>m.title)];if(cm!=='manual'&&(d.pricing?.polar_url||d.pricing?.polar_6m_url||d.pricing?.polar_yearly_url))opts.unshift('Card (Polar.sh Auto)');if(cm!=='manual'&&(d.pricing?.paddle_url||d.pricing?.paddle_6m_url||d.pricing?.paddle_yearly_url))opts.unshift('Card / PayPal (Paddle Auto)');selPay.innerHTML=opts.map(o=>`<option>${esc(o)}</option>`).join('')||'<option>Transfer</option>';window._saasToggleProofReq();}}};
function readLogoDataUrl(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=e=>res(e.target.result);fr.onerror=()=>rej(new Error('Failed to read image'));fr.readAsDataURL(file);});}
window._saasDownloadSlip=(ref,slug,user,pass,url)=>{const txt=`SCHOOLFIELD CLOUD - SUBSCRIPTION & LOGIN DETAILS\n================================================\nReference Code: ${ref}\nPortal ID:      ${slug}\nPortal URL:     ${url}\nAdmin Username: ${user}\nAdmin Password: ${pass}\n================================================\nKeep this file safe to check your activation status anytime!`;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));a.download=`SchoolField_${slug}_${ref}.txt`;document.body.appendChild(a);a.click();a.remove();};

window._saasSubmitRegister=async(btn,mode='direct_buy')=>{
  const errBox=$('#sreg-err'),showErr=msg=>{if(errBox){errBox.style.display='block';errBox.textContent='⚠️ '+msg;}toast(msg,'error');};if(errBox)errBox.style.display='none';
  try{
    const file=$('#sreg-logo')?.files?.[0],pFile=$('#sreg-proof')?.files?.[0];let logo='',proof_image='';
    if(file){if(file.size>3*1024*1024)return showErr('Logo under 3MB');logo=await readLogoDataUrl(file);}
    const pay_method=$('#sreg-pay-method')?.value||'',pmLow=pay_method.toLowerCase(),isAuto=pmLow.includes('polar')||pmLow.includes('paddle')||pmLow.includes('card');
    if(mode==='direct_buy'&&!isAuto&&!pFile)return showErr('Payment Screenshot is required!');
    if(pFile){if(pFile.size>3*1024*1024)return showErr('Screenshot under 3MB');proof_image=await readLogoDataUrl(pFile);}
    const payload={mode,billing_cycle:$('#sreg-cycle')?.value||'monthly',tier_id:$('#sreg-tier')?.value||window._saasState.selectedTierId||'',system_type:$('#sreg-sys').value,name:$('#sreg-name').value.trim(),slug:$('#sreg-slug').value.trim(),phone:$('#sreg-phone').value.trim(),email:$('#sreg-email').value.trim(),logo,proof_image,admin_name:$('#sreg-aname').value.trim(),admin_user:$('#sreg-auser').value.trim(),admin_pass:$('#sreg-apass').value,pay_method,trx_id:$('#sreg-trx')?.value.trim()||'',sales_code:($('#sreg-sales-code')?.value||'').trim().toUpperCase()};
    if(!payload.name||!payload.slug||!payload.admin_user||payload.admin_pass.length<6)return showErr('Fill School Name, Portal ID, Username & 6+ char Password');
    if(!payload.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))return showErr('Valid Customer / Admin Email is required!');
    if(mode==='trial'&&payload.phone.replace(/\D/g,'').length<10)return showErr('Valid WhatsApp / Phone number (with country code) is required for Trial!');
    if(mode==='direct_buy'&&!isAuto&&!payload.trx_id)return showErr('Enter Transaction ID / Reference #');
    btn.disabled=true;btn.textContent='⏳ Securing Request...';
    const r=await call('POST','/saas/register-school',payload);
    if(r.pendingVerification){
      try{localStorage.setItem('sh_last_ref',r.ref_code);}catch(e){}
      const payHref=r.checkout_url?(r.checkout_url+(r.checkout_url.includes('?')?'&':'?')+`metadata[school_slug]=${encodeURIComponent(r.slug)}&metadata[ref_code]=${encodeURIComponent(r.ref_code)}&metadata[billing_cycle]=${r.billing_cycle}`):'';
      openModalBox(`<div style="text-align:center;"><h2 style="color:#19472F;margin:0 0 8px;">⏳ Submitted for Payment Verification</h2><div id="sreg-auto-poll-msg" class="msg info" style="font-size:12.5px;margin-bottom:10px;">🔄 Auto-checking verification... As soon as verified, you will be automatically logged into your School Portal!</div><div style="background:#FAF5E8;border:1.5px solid #C8A24A;border-radius:12px;padding:12px;margin:12px 0;font-size:13px;text-align:left;"><div><b>Reference Code:</b> <code>${esc(r.ref_code)}</code></div><div><b>Portal ID:</b> <code>${esc(r.slug)}</code></div><div><b>Admin Username:</b> <code>${esc(r.admin_user)}</code></div><div><b>Admin Password:</b> <code>${esc(r.admin_pass)}</code></div><div><b>Amount:</b> ${esc(r.currency)} ${r.amount} (${esc(r.billing_cycle)})</div></div><button class="btn-xs" style="margin-bottom:10px;" onclick="window._saasDownloadSlip('${esc(r.ref_code)}','${esc(r.slug)}','${esc(r.admin_user)}','${esc(r.admin_pass)}','${esc(r.portal_url)}')">⬇️ Download Login & Reference Slip (.txt)</button>${payHref?`<br><a href="${esc(payHref)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💳 Complete Instant Checkout →</a>`:''}<br><a href="https://wa.me/923360905180?text=${encodeURIComponent(`Hello SchoolField! I just paid for ${r.slug} (Ref: ${r.ref_code}). Please verify.`)}" target="_blank" class="share-btn wa" style="text-decoration:none;margin-bottom:10px;">💬 Chat on WhatsApp (+923360905180)</a><button class="green w-100" onclick="window._saasOpenCheckStatusModal('${esc(r.ref_code)}')">🔍 Check Activation Status & Download App</button><button class="gray w-100" onclick="if(window._saasVerifyPoll){clearInterval(window._saasVerifyPoll);window._saasVerifyPoll=null;}this.closest('.modal-overlay').remove()" style="margin-top:8px;">Close</button></div>`,'480px');
      if(window._saasVerifyPoll)clearInterval(window._saasVerifyPoll);
      window._saasVerifyPoll=setInterval(async()=>{const msgEl=document.getElementById('sreg-auto-poll-msg');if(!msgEl){clearInterval(window._saasVerifyPoll);window._saasVerifyPoll=null;return;}try{const st=await call('POST','/saas/check-signup-status',{ref_or_slug:r.ref_code,admin_pass:payload.admin_pass},true);if(st?.status==='approved'&&st?.token){msgEl.className='msg ok';msgEl.textContent='🎉 Payment Verified! Logging into your School Portal...';window._saasAutoLoginPortal(st);}else if(st?.status==='rejected'){msgEl.className='msg lock';msgEl.textContent='❌ Payment verification declined. Contact WhatsApp +923360905180.';clearInterval(window._saasVerifyPoll);window._saasVerifyPoll=null;}}catch(e){}},4000);
      return;
    }
    try{localStorage.setItem('sh_trial_info',JSON.stringify({slug:r.school,name:payload.name,admin_user:payload.admin_user,expires_at:new Date(r.trial_ends_at||Date.now()+86400000).getTime(),portal_url:r.portal_url}));}catch(e){}
    $('.modal-overlay')?.remove();token=r.token;sess={role:'Admin',name:r.name,id:r.id,school:r.school};setSchoolSlug(r.school);sessionStorage.setItem('token',token);sessionStorage.setItem('sess',JSON.stringify(sess));await loadBgLogo();await loadAllSubjects();adminPanel();showWelcomeAnimation('Admin',r.name);toast('🎉 Trial Active!');setTimeout(()=>window._saasCelebrate('flowers',`Welcome ${r.name}!`,`Your 24-Hour Trial School "${payload.name}" is live & ready!`),400);
  }catch(e){showErr((e&&e.error)||(e&&e.message)||'Submission failed');btn.disabled=false;btn.textContent=mode==='direct_buy'?'🔒 Submit for Verification & App Build':'⏳ Launch Trial';}
};

const _origLogout=window.logout;
if(typeof _origLogout==='function'){window.logout=async function(){window._saasHqCtx=null;window._saasHqFetchedToken='';const wasDemo=sess?.school==='demo'||getSchoolSlug()==='demo';try{await _origLogout();}finally{if(wasDemo){try{if(localStorage.getItem('schoolhub_last_slug')==='demo')localStorage.removeItem('schoolhub_last_slug');history.replaceState({},'','/');}catch(e){}renderSaasLandingIfNeeded(false);}}};}
const _origShowLogin=window.showLogin;
window.showLogin=async function(){if(!token&&new URLSearchParams(location.search).get('school')==='demo'){try{if(localStorage.getItem('schoolhub_last_slug')==='demo')localStorage.removeItem('schoolhub_last_slug');history.replaceState({},'','/');}catch(e){}}if(shouldShowSaasLanding()){loadUserTheme();return renderSaasLandingIfNeeded(false);}document.documentElement.classList.remove('saas-preboot-landing');if(typeof _origShowLogin==='function')await _origShowLogin();await fetchSaasBootstrap(true);localizeVisibleUi();};
if(!token&&new URLSearchParams(location.search).get('school')==='demo'){try{history.replaceState({},'','/');}catch(e){}}

function sfAttBadge(st){
  const s=String(st||'').trim(),lw=s.toLowerCase();
  if(!s)return '<span class="badge info">Marked</span>';
  if(lw==='present')return '<span class="badge ok">✅ Present</span>';
  if(lw==='absent')return '<span class="badge lock">❌ Absent</span>';
  if(lw==='leave')return '<span class="badge leave">🟡 Leave</span>';
  return `<span class="badge info">${esc(s)}</span>`;
}

function sfGetActKind(r){
  const tp=String(r.type||'').toLowerCase(),ttl=String(r.data?.testType||r.subject||'').trim();
  if(tp==='attendance')return 'attendance';
  if(tp==='diary'||tp==='assignment')return 'diary';
  if(tp==='daily_test')return 'daily_test';
  if(tp==='test'){
    const subCnt=Object.keys(r.data?.marks||{}).length;
    if(/daily|quiz|weekly/i.test(ttl))return 'daily_test';
    if(subCnt===1&&!/term|mid|final|annual|board|send|mock|quarter|exam/i.test(ttl))return 'daily_test';
    return 'exam';
  }
  return tp||'other';
}

function sfReadAssignmentInfo(d){
  if(!d||typeof d!=='object')return {title:'',desc:'',marksHtml:'',extras:[]};
  const title=String(d.title||d.topic||d.assignmentTitle||d.assignment_title||d.name||d.heading||'').trim();
  const desc=String(d.text||d.desc||d.description||d.details||d.homework||d.note||d.instructions||d.remarks||'').trim();
  let marksHtml='';
  if(d.marks&&typeof d.marks==='object'){
    if('gained'in d.marks||'total'in d.marks||'obtained'in d.marks){
      const gNum=Number(d.marks.gained??d.marks.obtained??0),tNum=Number(d.marks.total??d.marks.max??0),pct=tNum>0?Math.round((gNum/tNum)*100):null;
      marksHtml=`<span class="badge ${pct===null||pct>=50?'ok':'lock'}">🎯 ${gNum}${tNum>0?` / ${tNum}`:''}${pct!==null?` (${pct}%)`:''}</span>`;
    }else{
      let g=0,t=0;
      const p=Object.entries(d.marks).map(([s,v])=>{const gn=Number(v?.gained)||0,tt=Number(v?.total)||0;g+=gn;tot=tt;t+=tt;return `<span class="sf-mark-pill"><b>${esc(s)}:</b> ${gn}/${tt}</span>`;}).join('');
      marksHtml=p+(t?` <span class="badge ${g*2>=t?'ok':'lock'}">${g}/${t} (${Math.round((g/t)*100)}%)</span>`:'');
    }
  }else{
    const got=d.gained??d.obtained??d.score??d.marksObtained??(typeof d.marks!=='object'?d.marks:undefined);
    const tot=d.total??d.totalMarks??d.max??d.maxMarks??d.outOf;
    if(got!==undefined&&got!==null&&String(got)!==''){
      const gNum=Number(got),tNum=Number(tot),hasTot=tot!==undefined&&tot!==null&&String(tot)!==''&&tNum>0;
      const pct=hasTot&&!isNaN(gNum)?Math.round((gNum/tNum)*100):null;
      marksHtml=`<span class="badge ${pct===null||pct>=50?'ok':'lock'}">🎯 ${esc(got)}${hasTot?` / ${esc(tot)}`:''}${pct!==null?` (${pct}%)`:''}</span>`;
    }else if(tot!==undefined&&tot!==null&&String(tot)!==''){
      marksHtml=`<span class="badge info">🎯 Total: ${esc(tot)}</span>`;
    }
  }
  const skip=new Set(['title','topic','assignmentTitle','assignment_title','name','heading','text','desc','description','details','homework','note','instructions','remarks','marks','gained','obtained','score','marksObtained','total','totalMarks','max','maxMarks','outOf','year','testType']);
  const extras=[];
  Object.entries(d).forEach(([k,v])=>{if(!skip.has(k)&&v!==null&&v!==undefined&&v!==''&&(typeof v==='string'||typeof v==='number'||typeof v==='boolean'))extras.push(`${k}: ${v}`);});
  return {title,desc,marksHtml,extras};
}

window._sfOpenClasses=window._sfOpenClasses||{};
window._sfToggleClsCard=(btn,cls)=>{
  const g=btn.closest('.sf-cls-section')?.querySelector('.sf-act-grid');if(!g)return;
  const open=g.style.display==='none';
  g.style.display=open?'grid':'none';
  btn.textContent=open?'▾ Hide':'▸ Show';
  window._sfOpenClasses[cls]=open;
};

function sfBuildGroupedCardsHtml(records,isAdmin){
  const clsMap=new Map();
  records.forEach(r=>{
    const cl=String(r.class||'-').trim();
    if(!clsMap.has(cl))clsMap.set(cl,[]);
    clsMap.get(cl).push(r);
  });
  const clsNames=Array.from(clsMap.keys()).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  return clsNames.map((cls,ci)=>{
    const list=clsMap.get(cls),grpMap=new Map();
    list.forEach(r=>{
      const kind=sfGetActKind(r),sb=String(r.data?.testType||r.subject||'-').trim()||'-',dt=String(r.date||'-').trim();
      const key=`${dt}||${kind}||${sb}||${isAdmin?(r.teacher_name||''):''}`;
      if(!grpMap.has(key))grpMap.set(key,{dt,kind,tp:String(r.type||'').toLowerCase(),sb,teacher:r.teacher_name||'',items:[]});
      grpMap.get(key).items.push(r);
    });
    const isOpen=window._sfOpenClasses[cls]!==undefined?window._sfOpenClasses[cls]:(ci===0||clsNames.length<=3);
    const cards=Array.from(grpMap.values()).map(g=>{
      if(g.kind==='attendance'){
        let p=0,a=0,l=0;
        g.items.forEach(x=>{const st=String(x.data?.status||'').toLowerCase();if(st==='present')p++;else if(st==='absent')a++;else if(st==='leave')l++;});
        return `<div class="sf-act-card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;"><div><b>📅 ${esc(g.dt)} • 🗓️ Attendance</b>${g.sb&&g.sb!=='-'?` <span class="badge info">${esc(g.sb)}</span>`:''}${isAdmin&&g.teacher?`<br><small style="color:#64748b;">👨‍🏫 ${esc(g.teacher)}</small>`:''}</div><div style="display:flex;gap:4px;flex-wrap:wrap;"><span class="badge ok">P: ${p}</span><span class="badge lock">A: ${a}</span><span class="badge leave">L: ${l}</span></div></div><div>${g.items.map(it=>`<div class="sf-act-row"><span><b>${esc(it.student_name)}</b>${it.roll?` <small style="color:#64748b;">(#${esc(it.roll)})</small>`:''}</span><div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">${sfAttBadge(it.data?.status)}${isAdmin?`<button type="button" class="btn-xs" onclick="window._sfAdminEditRec(${it.id})">✏️</button><button type="button" class="red btn-xs" onclick="window._sfAdminDelRec(${it.id})">🗑️</button>`:`<span class="sf-orig-slot" data-oid="${esc(it._slotId||'')}"></span>`}</div></div>`).join('')}</div></div>`;
      }
      if(g.kind==='daily_test'||g.kind==='exam'){
        const isDaily=g.kind==='daily_test',icon=isDaily?'📝 Daily Test':'📊 Exam';
        const rowsHtml=g.items.map(it=>{
          const mk=it.data?.marks||{};let got=0,tot=0;
          const pills=Object.entries(mk).map(([sub,v])=>{const gn=Number(v?.gained)||0,tt=Number(v?.total)||0;got+=gn;tot+=tt;return `<span class="sf-mark-pill"><b>${esc(sub)}:</b> ${gn}/${tt}</span>`;}).join('');
          const pct=tot?Math.round((got/tot)*100):0;
          return `<div class="sf-act-row sf-mark-row"><div class="sf-mark-head"><span><b>${esc(it.student_name)}</b>${it.roll?` <small style="color:#64748b;">(#${esc(it.roll)})</small>`:''}</span><div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">${tot?`<span class="badge ${pct>=50?'ok':'lock'}">${got}/${tot} (${pct}%)</span>`:''}${isAdmin?`<button type="button" class="btn-xs" onclick="window._sfAdminEditRec(${it.id})">✏️</button><button type="button" class="red btn-xs" onclick="window._sfAdminDelRec(${it.id})">🗑️</button>`:`<span class="sf-orig-slot" data-oid="${esc(it._slotId||'')}"></span>`}</div></div>${pills?`<div class="sf-mark-pills">${pills}</div>`:''}${it.data?.remarks?`<small style="color:#475569;">📝 ${esc(it.data.remarks)}</small>`:''}</div>`;
        }).join('');
        return `<div class="sf-act-card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;"><div><b>📅 ${esc(g.dt)} • ${icon}: ${esc(g.sb)}</b>${isAdmin&&g.teacher?`<br><small style="color:#64748b;">👨‍🏫 ${esc(g.teacher)}</small>`:''}</div><span class="badge info">${g.items.length} Student(s)</span></div><div>${rowsHtml}</div></div>`;
      }
      const titles=[...new Set(g.items.map(it=>sfReadAssignmentInfo(it.data).title).filter(Boolean))];
      const commonTitle=titles.length===1?titles[0]:'';
      return `<div class="sf-act-card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;"><div><b>📅 ${esc(g.dt)} • 📘 ${g.tp==='assignment'?'Assignment':'Diary'}</b>${g.sb&&g.sb!=='-'?` <span class="badge info">${esc(g.sb)}</span>`:''}${commonTitle?`<div style="font-size:12.5px;color:#19472F;font-weight:700;margin-top:3px;">📌 ${esc(commonTitle)}</div>`:''}${isAdmin&&g.teacher?`<small style="color:#64748b;">👨‍🏫 ${esc(g.teacher)}</small>`:''}</div><span class="badge info">${g.items.length}</span></div>${g.items.map(it=>{const info=sfReadAssignmentInfo(it.data);return `<div class="sf-act-row" style="align-items:flex-start;"><div style="flex:1;min-width:150px;"><b>${esc(it.student_name||'All')}</b>${it.roll?` <small style="color:#64748b;">(#${esc(it.roll)})</small>`:''}${info.title&&!commonTitle?`<div style="font-size:12px;font-weight:700;color:#19472F;margin-top:2px;">📌 ${esc(info.title)}</div>`:''}${info.desc?`<div style="font-size:12px;color:#334155;margin-top:2px;">${esc(info.desc)}</div>`:''}${info.marksHtml?`<div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px;">${info.marksHtml}</div>`:''}${info.extras.length?`<div style="margin-top:3px;">${info.extras.map(ex=>`<span class="badge info" style="font-size:10.5px;margin-right:3px;">${esc(ex)}</span>`).join('')}</div>`:''}</div><div style="display:flex;gap:4px;align-items:center;">${isAdmin?`<button type="button" class="btn-xs" onclick="window._sfAdminEditRec(${it.id})">✏️</button><button type="button" class="red btn-xs" onclick="window._sfAdminDelRec(${it.id})">🗑️</button>`:`<span class="sf-orig-slot" data-oid="${esc(it._slotId||'')}"></span>`}</div></div>`;}).join('')}</div>`;
    }).join('');
    return `<div class="sf-cls-section" data-sf-cls="${esc(cls)}"><div class="sf-cls-head"><div><b style="font-size:15px;color:#19472F;">🏫 Class ${esc(cls)}</b> <span class="badge info">${list.length} Records</span></div><button type="button" class="gray btn-xs" onclick="window._sfToggleClsCard(this,'${esc(cls)}')">${isOpen?'▾ Hide':'▸ Show'}</button></div><div class="sf-act-grid" style="display:${isOpen?'grid':'none'};">${cards}</div></div>`;
  }).join('')||'<div class="msg info">No records found.</div>';
}

let _sfTchBusy=false;
async function enhanceTeacherClassCards(forceFresh=false){
  if(!sess||!['Teacher','Admin'].includes(sess.role)||_sfTchBusy)return;
  const rootId=sess.role==='Teacher'?'t-body':'a-body',tb=document.getElementById(rootId);
  if(!tb||tb.querySelector('#adm-act-cards-wrap'))return;
  const h=tb.querySelector('h2,h3');if(!h||!/activity/i.test(h.textContent||''))return;
  const wrap=tb.querySelector('.table-wrap'),tbl=wrap?.querySelector('table');
  if(!wrap||!tbl)return;
  const trs=Array.from(tbl.querySelectorAll('tr')).filter(r=>!r.querySelector('th')&&r.querySelectorAll('td').length>=5);
  if(!trs.length)return;
  const sig=trs.length+'|'+(trs[0]?.textContent?.trim().slice(0,40)||'')+'|'+(trs[trs.length-1]?.textContent?.trim().slice(0,40)||'');
  if(!forceFresh&&window._sfTchActRows&&tbl.dataset.sfClsCards==='1'&&tbl.dataset.sfSig===sig)return;
  tbl.dataset.sfClsCards='1';tbl.dataset.sfAccDone='1';tbl.dataset.sfSig=sig;
  document.getElementById('sf-tact-acc')?.remove();
  _sfTchBusy=true;
  try{
    if(forceFresh||!window._sfTchActRows){const res=await call('GET','/saas/activity-cards?_t='+Date.now(),undefined,true).catch(()=>({rows:[]}));window._sfTchActRows=res.rows||[];}
    const apiQueue=[...(window._sfTchActRows||[])],btnSlotMap=new Map();
    const takeMatch=(dt,tp,cl,sb,st)=>{
      const norm=v=>String(v||'').trim().toLowerCase();
      const idx=apiQueue.findIndex(r=>norm(r.date)===norm(dt)&&norm(r.type)===norm(tp)&&norm(r.class)===norm(cl)&&norm(r.student_name)===norm(st)&&(norm(r.subject)===norm(sb)||norm(r.data?.testType)===norm(sb)||!sb||sb==='-'));
      if(idx>=0)return apiQueue.splice(idx,1)[0];
      const idx2=apiQueue.findIndex(r=>norm(r.date)===norm(dt)&&norm(r.type)===norm(tp)&&norm(r.class)===norm(cl)&&norm(r.student_name)===norm(st));
      return idx2>=0?apiQueue.splice(idx2,1)[0]:null;
    };
    const items=trs.map((tr,i)=>{
      const tds=Array.from(tr.querySelectorAll('td')),dt=tds[0]?.textContent?.trim()||'-',tp=tds[1]?.textContent?.trim()||'-',cl=tds[2]?.textContent?.trim()||'-',sb=tds[3]?.textContent?.trim()||'-',st=tds[4]?.textContent?.trim()||'-';
      const slotId='sft_'+i,matched=takeMatch(dt,tp,cl,sb,st);
      btnSlotMap.set(slotId,Array.from(tr.querySelectorAll('button')));
      return {id:matched?.id||0,type:tp,date:dt,class:cl,subject:matched?.subject||sb,student_name:st,roll:matched?.roll||'',data:matched?.data||{},_slotId:slotId};
    });
    const classes=[...new Set(items.map(x=>x.class))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
    let host=document.getElementById('sf-tch-cls-cards');if(host)host.remove();
    host=document.createElement('div');host.id='sf-tch-cls-cards';
    host.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><select id="sf-tch-cls-filt" class="custom-select m0" style="width:auto;padding:5px 28px 5px 10px;font-size:12px;" onchange="document.querySelectorAll('#sf-tch-cls-list .sf-cls-section').forEach(s=>s.style.display=(!this.value||s.dataset.sfCls===this.value)?'block':'none')"><option value="">🏫 All Classes (${classes.length})</option>${classes.map(c=>`<option value="${esc(c)}">Class ${esc(c)}</option>`).join('')}</select><button type="button" class="btn-xs" onclick="enhanceTeacherClassCards(true);">🔄 Refresh</button></div><button type="button" class="gray btn-xs" id="sf-tch-raw-btn">📋 Show Raw Table</button></div><div id="sf-tch-cls-list">${sfBuildGroupedCardsHtml(items,false)}</div>`;
    host.querySelectorAll('.sf-orig-slot').forEach(slot=>{
      (btnSlotMap.get(slot.dataset.oid)||[]).forEach(origBtn=>{
        const pb=document.createElement('button');pb.type='button';pb.className=origBtn.className||'btn-xs';pb.textContent=origBtn.textContent;
        pb.onclick=()=>{window._sfTchActRows=null;origBtn.click();};
        slot.appendChild(pb);
      });
    });
    wrap.parentElement.insertBefore(host,wrap);
    wrap.style.display='none';
    host.querySelector('#sf-tch-raw-btn').onclick=function(){const raw=wrap.style.display==='none';wrap.style.display=raw?'block':'none';document.getElementById('sf-tch-cls-list').style.display=raw?'none':'block';this.textContent=raw?'🏫 Class Cards View':'📋 Show Raw Table';};
  }finally{_sfTchBusy=false;}
}

window._sfJumpToTeacherActivity=async tid=>{
  document.querySelectorAll('.modal-overlay').forEach(x=>x.remove());
  window._sfPreTeacherId=String(tid||'');
  await aTab('TeacherActivity',document.querySelector('[data-saas-act-tab="1"]'));
};
let _sfAdmActTimer=null;
async function renderAdminActivityCards(silent=false){
  const b=$('#a-body');if(!b)return;
  if(!silent)b.innerHTML='<div class="card">Loading Teacher Activity & Marks Cards...</div>';
  try{
    const res=await call('GET','/saas/activity-cards?_t='+Date.now(),undefined,silent);
    window._sfAdminActRows=res.rows||[];
    const classes=(res.classes||[]).sort((a,c)=>a.localeCompare(c,undefined,{numeric:true})),teachers=res.teachers||[];
    if(!document.getElementById('adm-act-cards-wrap')){
      b.innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;"><h2 class="m0">📋 Teacher Activity, Attendance & Subject-Wise Marks</h2><button type="button" class="btn-xs" onclick="renderAdminActivityCards(false)">🔄 Refresh</button></div><div class="row theme-filter-bar"><select id="adm-act-cls" class="custom-select" onchange="window._sfFilterAdminActCards()"><option value="">🏫 All Classes (${classes.length})</option>${classes.map(c=>`<option value="${esc(c)}">Class ${esc(c)}</option>`).join('')}</select><select id="adm-act-tp" class="custom-select" onchange="window._sfFilterAdminActCards()"><option value="">📌 All Types</option><option value="attendance">🗓️ Attendance</option><option value="daily_test">📝 Daily Tests</option><option value="exam">📊 Exams</option><option value="assignment">📘 Assignments</option><option value="diary">📒 Diary</option></select><select id="adm-act-tc" class="custom-select" onchange="window._sfFilterAdminActCards()"><option value="">👨‍🏫 All Teachers</option>${teachers.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select><input id="adm-act-dt" type="date" class="custom-input" oninput="window._sfFilterAdminActCards()" onchange="window._sfFilterAdminActCards()"><input id="adm-act-q" class="custom-input" placeholder="🔍 Student / Subject..." oninput="window._sfFilterAdminActCards()"></div><div id="adm-act-cards-wrap"></div></div>`;
    }
    if(window._sfPreTeacherId){const sel=$('#adm-act-tc');if(sel)sel.value=window._sfPreTeacherId;window._sfPreTeacherId='';}
    window._sfFilterAdminActCards();
    if(_sfAdmActTimer)clearInterval(_sfAdmActTimer);
    _sfAdmActTimer=setInterval(()=>{
      if(!document.getElementById('adm-act-cards-wrap')){clearInterval(_sfAdmActTimer);_sfAdmActTimer=null;return;}
      if(!document.hidden&&!document.querySelector('.modal-overlay'))renderAdminActivityCards(true);
    },6000);
  }catch(e){if(!silent)b.innerHTML='<div class="card msg error">Failed to load activity records.</div>';}
}
window._sfFilterAdminActCards=()=>{
  const box=document.getElementById('adm-act-cards-wrap');if(!box)return;
  const cls=$('#adm-act-cls')?.value||'',tp=$('#adm-act-tp')?.value||'',tc=$('#adm-act-tc')?.value||'',dt=$('#adm-act-dt')?.value||'',q=($('#adm-act-q')?.value||'').trim().toLowerCase();
  const filt=(window._sfAdminActRows||[]).filter(r=>(!cls||r.class===cls)&&(!tp||(tp==='daily_test'||tp==='exam'?sfGetActKind(r)===tp:r.type===tp))&&(!tc||String(r.teacher_id)===tc)&&(!dt||r.date===dt)&&(!q||`${r.student_name} ${r.subject} ${r.class} ${r.teacher_name} ${r.data?.title||''} ${r.data?.topic||''} ${r.data?.text||''} ${Object.keys(r.data?.marks||{}).join(' ')}`.toLowerCase().includes(q)));
  box.innerHTML=sfBuildGroupedCardsHtml(filt,true);
};
window._sfAdminEditRec=id=>{
  const r=(window._sfAdminActRows||[]).find(x=>Number(x.id)===Number(id));if(!r)return;
  if(r.type==='attendance'){
    const st=r.data?.status||'Present';
    openModalBox(`<h3 style="margin-top:0;">✏️ Edit Attendance — ${esc(r.student_name)}</h3><p style="font-size:12.5px;color:#64748b;">Class ${esc(r.class)} • ${esc(r.date)} ${r.subject?`• ${esc(r.subject)}`:''}</p><label>Status</label><select id="sf-ed-att" class="custom-select"><option ${st==='Present'?'selected':''}>Present</option><option ${st==='Absent'?'selected':''}>Absent</option><option ${st==='Leave'?'selected':''}>Leave</option></select><button type="button" class="green w-100" onclick="window._sfAdminSaveRec(${r.id},'attendance')">💾 Save Attendance</button><button type="button" class="gray w-100" style="margin-top:6px;" onclick="this.closest('.modal-overlay').remove()">Cancel</button>`,'400px');
  }else if(r.type==='test'||r.type==='daily_test'){
    const mk=r.data?.marks||{},entries=Object.entries(mk);
    openModalBox(`<h3 style="margin-top:0;">✏️ Edit Marks — ${esc(r.student_name)}</h3><p style="font-size:12.5px;color:#64748b;">Class ${esc(r.class)} • ${esc(r.data?.testType||r.subject||'-')} • ${esc(r.date)}</p><div id="sf-ed-marks-wrap">${entries.map(([sub,v])=>`<div class="sf-ed-mrow" data-sub="${esc(sub)}" style="display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;align-items:center;margin-bottom:8px;"><b>${esc(sub)}</b><input type="number" class="sf-ed-got custom-input m0" value="${Number(v?.gained)||0}" placeholder="Gained"><input type="number" class="sf-ed-tot custom-input m0" value="${Number(v?.total)||100}" placeholder="Total"></div>`).join('')||'<div class="msg info">No subject marks found.</div>'}</div><label>Remarks</label><input id="sf-ed-rem" class="custom-input" value="${esc(r.data?.remarks||'')}" placeholder="Teacher remarks (optional)"><button type="button" class="green w-100" onclick="window._sfAdminSaveRec(${r.id},'test')">💾 Save Marks</button><button type="button" class="gray w-100" style="margin-top:6px;" onclick="this.closest('.modal-overlay').remove()">Cancel</button>`,'500px');
  }else{
    const d=r.data||{},info=sfReadAssignmentInfo(d),dm=(d.marks&&typeof d.marks==='object'&&('gained'in d.marks||'total'in d.marks||'obtained'in d.marks))?d.marks:null;
    const got=dm?(dm.gained??dm.obtained??''):(d.gained??d.obtained??d.score??d.marksObtained??(typeof d.marks!=='object'?d.marks:'')),tot=dm?(dm.total??dm.max??''):(d.total??d.totalMarks??d.max??d.maxMarks??d.outOf??'');
    openModalBox(`<h3 style="margin-top:0;">✏️ Edit ${esc(r.type.toUpperCase())} — ${esc(r.student_name||'Class '+r.class)}</h3><p style="font-size:12.5px;color:#64748b;">Class ${esc(r.class)} • ${esc(r.date)} • ${esc(r.subject||'-')}</p>${r.type==='assignment'||info.title?`<label>Title / Topic</label><input id="sf-ed-title" class="custom-input" value="${esc(info.title)}" placeholder="Assignment Title">`:''}${r.type==='assignment'||got!==''||tot!==''?`<div class="row"><input id="sf-ed-got" type="number" class="custom-input" value="${esc(got)}" placeholder="Marks Obtained"><input id="sf-ed-tot" type="number" class="custom-input" value="${esc(tot)}" placeholder="Total Marks"></div>`:''}<label>Details / Text</label><textarea id="sf-ed-txt" class="custom-input" rows="3">${esc(info.desc)}</textarea><button type="button" class="green w-100" onclick="window._sfAdminSaveRec(${r.id},'diary')">💾 Save</button><button type="button" class="gray w-100" style="margin-top:6px;" onclick="this.closest('.modal-overlay').remove()">Cancel</button>`,'460px');
  }
};
window._sfAdminSaveRec=async(id,tp)=>{
  const r=(window._sfAdminActRows||[]).find(x=>Number(x.id)===Number(id)),curD=r?.data||{};
  let data={};
  if(tp==='attendance')data={status:$('#sf-ed-att').value};
  else if(tp==='test'){
    const marks={};
    $$('#sf-ed-marks-wrap .sf-ed-mrow').forEach(row=>{marks[row.dataset.sub]={gained:Number(row.querySelector('.sf-ed-got')?.value)||0,total:Number(row.querySelector('.sf-ed-tot')?.value)||0};});
    data={marks,remarks:$('#sf-ed-rem')?.value?.trim()||''};
  }else{
    const tVal=$('#sf-ed-title')?.value?.trim(),txVal=$('#sf-ed-txt')?.value?.trim()||'',gVal=$('#sf-ed-got')?.value,toVal=$('#sf-ed-tot')?.value;
    if(tVal!==undefined){if('topic'in curD)data.topic=tVal;else data.title=tVal;}
    if('desc'in curD)data.desc=txVal;else if('description'in curD)data.description=txVal;else if('details'in curD)data.details=txVal;else data.text=txVal;
    if((gVal!==undefined&&gVal!=='')||(toVal!==undefined&&toVal!=='')){
      const gn=gVal!==undefined&&gVal!==''?Number(gVal):0,tn=toVal!==undefined&&toVal!==''?Number(toVal):0;
      if(curD.marks&&typeof curD.marks==='object')data.marks={...curD.marks,gained:gn,total:tn};
      else{if(gVal!==undefined&&gVal!==''){if('obtained'in curD)data.obtained=gn;else if('score'in curD)data.score=gn;else if('marks'in curD)data.marks=gn;else data.gained=gn;}if(toVal!==undefined&&toVal!==''){if('totalMarks'in curD)data.totalMarks=tn;else if('max'in curD)data.max=tn;else data.total=tn;}}
    }
  }
  await call('PUT',`/saas/activity-record/${id}`,{data});
  $('.modal-overlay')?.remove();toast('✅ Updated!');
  await renderAdminActivityCards(true);
};
window._sfAdminDelRec=id=>{
  confirmModal('Delete Record','Delete this activity record permanently?',async()=>{
    await call('DELETE',`/saas/activity-record/${id}`);
    window._sfAdminActRows=(window._sfAdminActRows||[]).filter(x=>Number(x.id)!==Number(id));
    toast('Deleted!');window._sfFilterAdminActCards();
  });
};
async function enhanceStudentFeeVoucher(){
  const pa=document.getElementById('print-area');if(!pa)return;
  const body=pa.querySelector('.receipt-body');if(!body)return;
  if(/salary/i.test(pa.querySelector('.receipt-header')?.textContent||''))return;
  const rows=Array.from(body.querySelectorAll('.receipt-row'));
  const stRow=rows.find(r=>/student/i.test(r.firstElementChild?.textContent||''))||rows.find(r=>/^name$/i.test((r.firstElementChild?.textContent||'').trim()));
  if(!stRow)return;
  const mRow=rows.find(r=>/month|period/i.test(r.firstElementChild?.textContent||''))||rows.find(r=>/(January|February|March|April|May|June|July|August|September|October|November|December)/i.test(r.textContent||''));
  if(!mRow)return;
  const yRow=rows.find(r=>/year/i.test(r.firstElementChild?.textContent||''));
  let mParts=(mRow.lastElementChild?.textContent||'').match(/(January|February|March|April|May|June|July|August|September|October|November|December)[\s,\-–]*(\d{4})/i);
  if(!mParts){
    const mOnly=(mRow.lastElementChild?.textContent||'').match(/(January|February|March|April|May|June|July|August|September|October|November|December)/i);
    const yOnly=(yRow?.lastElementChild?.textContent||body.textContent||'').match(/\b(20\d{2})\b/);
    if(mOnly&&yOnly)mParts=[mOnly[0],mOnly[1],yOnly[1]];
  }
  if(!mParts)return;
  const rawSt=stRow.lastElementChild?.textContent?.trim()||'',vKey=`${rawSt}|${mParts[1]}|${mParts[2]}`;
  if(pa.dataset.sfStuVKey===vKey)return;
  pa.dataset.sfStuVKey=vKey;pa.dataset.sfVoucherChecked='1';
  const cRow=rows.find(r=>/class/i.test(r.firstElementChild?.textContent||''));
  const stName=rawSt.replace(/\(.*?\)/g,'').trim(),stCls=((cRow?.lastElementChild?.textContent?.trim())||(rawSt.match(/Class\s+([^)]+)/i)?.[1]?.trim())||'').replace(/^class\s*/i,'').trim();
  const stId=window.currentProfileStudent?.id||window._sfActiveFeeSid||window._currentStudentId||window._lastFeeStudentId||document.querySelector('[data-sid]')?.dataset?.sid||0;
  try{
    const d=await call('GET',`/saas/student-fee-summary/${stId}?name=${encodeURIComponent(stName)}&class=${encodeURIComponent(stCls)}`,undefined,true);
    const sameM=(d.fees||[]).filter(f=>String(f.month||'').toLowerCase()===mParts[1].toLowerCase()&&String(f.year)===mParts[2]);
    const cur=getActiveCurrency();
    if(sameM.length>1){
      const tot=sameM.reduce((a,b)=>a+(Number(b.amount)||0),0);
      const amtRow=rows.find(r=>/amount|paid|total|fee/i.test(r.firstElementChild?.textContent||''));
      if(amtRow)amtRow.lastElementChild.innerHTML=`<b>${esc(cur)} ${tot.toLocaleString()}</b>`;
      const vTot=body.querySelector('.sh-v-total');if(vTot&&vTot.lastElementChild)vTot.lastElementChild.textContent=`${cur} ${tot.toLocaleString()}`;
      body.querySelector('.sf-fee-inst')?.remove();
      mRow.insertAdjacentHTML('afterend',`<div class="sf-fee-inst" style="margin:6px 0;padding:7px 10px;background:#FAF6EC;border:1px solid #E2D9C2;border-radius:8px;font-size:11.5px;"><b>📅 Fee Installments (${esc(mParts[1])} ${esc(mParts[2])}):</b>${sameM.map(x=>`<div style="display:flex;justify-content:space-between;margin-top:3px;"><span>${esc(x.date||'-')}</span><b>${esc(cur)} ${Number(x.amount).toLocaleString()}</b></div>`).join('')}</div>`);
    }
    const bar=pa.querySelector('.share-bar')||pa.parentElement?.querySelector('.share-bar');
    if(bar&&!bar.querySelector('[data-sf-yr-fee="1"]')&&typeof window._saasOpenYearlyFeeSlip==='function'){
      const yb=document.createElement('button');yb.type='button';yb.className='btn-xs no-print';yb.dataset.sfYrFee='1';yb.textContent='📅 Yearly Fee Slip';
      yb.onclick=()=>window._saasOpenYearlyFeeSlip(d.student?.id||stId,stName,stCls,mParts[2]);
      bar.appendChild(yb);
    }
  }catch(e){}
}
let _sfFeeGridBusy=false;
async function enhanceStudentFeeGrid(){
  if(!token||!sess||_sfFeeGridBusy)return;
  let targetGrid=document.getElementById('fee-month-grid');
  if(!targetGrid){
    for(const root of document.querySelectorAll('#prof-body, .modal-box')){
      for(const el of root.querySelectorAll('div, section')){
        if(el.classList.contains('sf-12m-grid')||el.closest('.chart-card')||el.children.length!==12)continue;
        const ch=Array.from(el.children);
        if(/^jan/i.test(ch[0]?.textContent?.trim()||'')&&/^dec/i.test(ch[11]?.textContent?.trim()||'')){targetGrid=el;break;}
      }
      if(targetGrid)break;
    }
  }
  if(!targetGrid)return;
  const scope=targetGrid.closest('.modal-box,.card,#a-body,#p-body')||document;
  const yrEl=document.getElementById('fee-grid-year')||Array.from(scope.querySelectorAll('select,input[type="number"]')).find(inp=>/^20\d{2}$/.test(String(inp.value||'').trim()));
  const yStr=String(yrEl?.value||new Date().getFullYear()).trim();
  const sid=window.currentProfileStudent?.id||window._sfActiveFeeSid||window._currentStudentId||window._lastFeeStudentId||document.querySelector('[data-sid]')?.dataset?.sid||0;
  let stName=window.currentProfileStudent?.name||'';
  if(!sid&&!stName)return;  _sfFeeGridBusy=true;
  try{
    const cKey=`${sid}|${stName}`;
    if(!window._sfStuGridCache||window._sfStuGridCache.key!==cKey){
      const d=await call('GET',`/saas/student-fee-summary/${sid}?name=${encodeURIComponent(stName)}&_t=${Date.now()}`,undefined,true).catch(()=>null);
      if(!d)return;
      window._sfStuGridCache={key:cKey,fees:d.fees||[]};
    }
    const fees=window._sfStuGridCache.fees||[],cur=getActiveCurrency();
    const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
    Array.from(targetGrid.children).forEach((box,i)=>{
      const list=fees.filter(f=>String(f.month||'').toLowerCase()===MONTHS[i].toLowerCase()&&String(f.year)===yStr);
      const cnt=list.length,tot=list.reduce((a,b)=>a+(Number(b.amount)||0),0);
      const gk=`${cKey}|${yStr}|${cnt}|${tot}`;
      if(box.dataset.sfGridKey===gk)return;
      box.dataset.sfGridKey=gk;
      box.querySelector('.sf-grid-stat')?.remove();
      if(cnt>0){
        const rawTxt=box.textContent||'';
        const alreadyHasTot=rawTxt.includes(String(tot))||rawTxt.includes(tot.toLocaleString());
        const amtPart=(alreadyHasTot&&cnt===1)?'':`<span style="font-weight:800;color:#14532d;">${esc(cur)} ${tot.toLocaleString()}</span>`;
        box.insertAdjacentHTML('beforeend',`<div class="sf-grid-stat" style="margin-top:4px;display:flex;justify-content:center;align-items:center;gap:4px;flex-wrap:wrap;font-size:10.5px;">${amtPart}<span class="sf-12m-cnt">${cnt}x</span></div>`);
      }
    });
  }finally{_sfFeeGridBusy=false;}
}
window._sfBlobUrlCache=window._sfBlobUrlCache||new Map();
if(!window._sfBlobHooked){
  window._sfBlobHooked=true;
  const _origCreateUrl=URL.createObjectURL.bind(URL);
  URL.createObjectURL=function(obj){
    const u=_origCreateUrl(obj);
    if(obj instanceof Blob){
      window._sfBlobUrlCache.set(u,obj);
      if(window._sfBlobUrlCache.size>30){const fk=window._sfBlobUrlCache.keys().next().value;window._sfBlobUrlCache.delete(fk);}
    }
    return u;
  };
}
function sfDlHistKey(){return 'sf_dl_history_'+(sess?.school||getSchoolSlug()||'default');}
function sfLocalDateStr(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function sfGetDeviceType(){if(window.Android)return 'Android APK';if(window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true)return 'PWA App';return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)?'Mobile Browser':'PC Browser';}
window._sfGetDownloadHistory=()=>{if(Array.isArray(window._sfDlDbCache))return window._sfDlDbCache;try{const arr=JSON.parse(localStorage.getItem(sfDlHistKey())||'[]');return Array.isArray(arr)?arr:[];}catch(e){return [];}};
window._sfLogDownload=(fileName,folderPath,sizeBytes=0,source='Export',isAuto=false)=>{
  try{
    const now=new Date(),entry={id:Date.now(),fileName:String(fileName||'file'),folderPath:String(folderPath||'Downloads/'),sizeBytes:Number(sizeBytes)||0,source:String(source||'Export'),isAuto:!!isAuto,actorName:sess?.name||sess?.user||'Admin',deviceType:sfGetDeviceType(),date:sfLocalDateStr(now),time:now.toTimeString().slice(0,8)};
    if(Array.isArray(window._sfDlDbCache))window._sfDlDbCache.unshift(entry);
    try{const arr=JSON.parse(localStorage.getItem(sfDlHistKey())||'[]');arr.unshift(entry);localStorage.setItem(sfDlHistKey(),JSON.stringify(arr.slice(0,1000)));}catch(e){}
    if(token&&sess&&sess.role==='Admin'){
      call('POST','/saas/download-history',{file_name:entry.fileName,folder_path:entry.folderPath,size_bytes:entry.sizeBytes,source:entry.source,is_auto:entry.isAuto,device_type:entry.deviceType,date:entry.date,time:entry.time},true).catch(()=>{});
    }
    if(document.getElementById('sf-dlh-tbody'))renderAdminDownloadHistory(true);
  }catch(e){}
};
async function renderAdminDownloadHistory(filterOnly=false){
  const b=$('#a-body');if(!b)return;
  if(!document.getElementById('sf-dlh-wrap')){
    b.innerHTML='<div class="card" id="sf-dlh-wrap"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;"><div><h2 class="m0">📥 School Download History <small id="sf-dlh-cnt" style="font-size:13px;color:#64748b;"></small></h2><small style="color:#64748b;">Synced across PC, Mobile Browser, PWA &amp; Android APK</small></div><button type="button" class="btn-xs" onclick="renderAdminDownloadHistory(false)">🔄 Refresh</button></div><div class="row theme-filter-bar"><input id="sf-dlh-q" class="custom-input" placeholder="🔍 Search filename, device, AUTO or folder..." oninput="renderAdminDownloadHistory(true)"><div style="display:flex;gap:6px;align-items:center;"><input id="sf-dlh-dt" type="date" class="custom-input m0" oninput="renderAdminDownloadHistory(true)" onchange="renderAdminDownloadHistory(true)"><button type="button" class="gray btn-xs" onclick="const d=document.getElementById(\'sf-dlh-dt\');if(d)d.value=\'\';renderAdminDownloadHistory(true);">All Dates</button></div></div><div class="table-wrap"><table><thead><tr><th>#</th><th>Type</th><th>File Name</th><th>Device &amp; By</th><th>Save Path / Folder</th><th>Date &amp; Time</th><th>Size</th></tr></thead><tbody id="sf-dlh-tbody"><tr><td colspan="7">Loading...</td></tr></tbody></table></div></div>';
  }
  if(!filterOnly&&token&&sess&&sess.role==='Admin'){
    try{
      const res=await call('GET','/saas/download-history',undefined,true);
      if(Array.isArray(res?.rows)){
        window._sfDlDbCache=res.rows.map(r=>({id:r.id,fileName:r.file_name,folderPath:r.folder_path,sizeBytes:r.size_bytes,source:r.source,isAuto:!!r.is_auto,actorName:r.actor_name||'Admin',deviceType:r.device_type||'-',date:r.date,time:r.time}));
      }
    }catch(e){}
  }
  const rows=window._sfGetDownloadHistory(),q=(document.getElementById('sf-dlh-q')?.value||'').trim().toLowerCase(),dt=(document.getElementById('sf-dlh-dt')?.value||'').trim();
  const filt=rows.filter(r=>(!dt||String(r.date||'').slice(0,10)===dt)&&(!q||`${r.fileName} ${r.folderPath} ${r.source} ${r.deviceType||''} ${r.actorName||''} ${r.isAuto?'auto':''}`.toLowerCase().includes(q)));
  const cntEl=document.getElementById('sf-dlh-cnt');if(cntEl)cntEl.textContent='('+filt.length+' / '+rows.length+')';
  const tb=document.getElementById('sf-dlh-tbody');if(!tb)return;
  tb.innerHTML=filt.map((r,i)=>'<tr><td>'+(i+1)+'</td><td>'+(r.isAuto||r.source==='AUTO'?'<span class="badge ok">🤖 AUTO</span>':'<span class="badge info">📥 '+esc(r.source||'Manual')+'</span>')+'</td><td><b>'+esc(r.fileName)+'</b></td><td><small><b>'+esc(r.deviceType||'-')+'</b><br>'+esc(r.actorName||'Admin')+'</small></td><td><span class="badge info">📁 '+esc(r.folderPath)+'</span></td><td>'+esc(r.date)+' <small>'+esc(r.time)+'</small></td><td>'+formatBytes(r.sizeBytes)+'</td></tr>').join('')||'<tr><td colspan="7">No downloaded files found'+(dt?' for '+esc(dt):'')+'.</td></tr>';
}window._sfSaveQueue=window._sfSaveQueue||[];
window._sfCloseSaveAsModal=()=>{
  document.getElementById('sf-saveas-overlay')?.remove();
  window._sfPendingSaveJob=null;
  if(window._sfSaveQueue.length){
    const nxt=window._sfSaveQueue.shift();
    setTimeout(()=>window._sfOpenSaveAsModal(nxt.defName,nxt.blobPromise,nxt.mimeHint),80);
  }
};
window._sfOpenSaveAsModal=(defName,blobPromise,mimeHint='application/octet-stream')=>{
  if(document.getElementById('sf-saveas-overlay')){
    window._sfSaveQueue.push({defName,blobPromise,mimeHint});
    return;
  }
  const cleanDef=String(defName||('SchoolField_Export_'+Date.now())).trim();
  const extMatch=cleanDef.match(/(\.[a-z0-9]{1,6})$/i),ext=extMatch?extMatch[1]:'';
  const baseName=ext?cleanDef.slice(0,-ext.length):cleanDef;
  window._sfPendingSaveJob={blobPromise,ext,mimeHint};
  const isApk=!!window.Android?.saveBase64File,hasPicker=typeof window.showSaveFilePicker==='function'&&!window.Android;
  const ov=document.createElement('div');
  ov.id='sf-saveas-overlay';
  ov.style.cssText='position:fixed;inset:0;z-index:2147483645;background:rgba(15,23,42,0.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;';
  ov.innerHTML=`<div style="background:#FFFDF9;border:2px solid #C8A24A;border-radius:20px;padding:20px;max-width:440px;width:100%;box-shadow:0 24px 60px rgba(0,0,0,0.38);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h3 style="margin:0;color:#19472F;">💾 Rename &amp; File Location</h3>
      <button type="button" class="gray btn-xs" style="width:auto!important;margin:0!important;" onclick="window._sfCloseSaveAsModal()">✕</button>
    </div>
    <label style="font-size:12px;font-weight:700;color:#153324;display:block;margin-bottom:4px;">📝 File Name <span style="color:#dc2626;">*</span></label>
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:14px;">
      <input id="sf-dl-fname" class="custom-input m0" style="flex:1;" value="${esc(baseName)}" placeholder="Enter custom file name...">
      ${ext?`<span class="badge info" style="padding:9px 11px;font-size:12px;font-weight:800;">${esc(ext.toUpperCase())}</span>`:''}
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;">
      <button type="button" class="green w-100" onclick="window._sfConfirmSaveDownload('smart')">📂 Choose Folder &amp; Export</button>
      ${!isApk?`<button type="button" class="btn-xs w-100" style="padding:10px!important;" onclick="window._sfConfirmSaveDownload('downloads')">⬇️ Save to Downloads Folder</button>`:''}
      <button type="button" class="gray w-100" onclick="window._sfCloseSaveAsModal()">Cancel</button>
    </div>
  </div>`;
  document.body.appendChild(ov);
  setTimeout(()=>{const i=document.getElementById('sf-dl-fname');if(i){i.focus();i.select();}},60);
};
async function sfCleanAmpBlob(blob,fname){
  try{
    const mt=String(blob?.type||'').toLowerCase();
    const isTxt=/\.(txt|csv)$/i.test(fname),isHtml=/\.(doc|xls)$/i.test(fname)||mt.includes('msword')||mt.includes('ms-excel')||mt.includes('text/html');
    if(!isTxt&&!isHtml)return blob;
    let txt=await blob.text();
    let prev;do{prev=txt;txt=txt.replace(/&amp;/gi,'&');}while(txt!==prev);
    return new Blob([txt],{type:blob.type||'application/octet-stream'});
  }catch(e){return blob;}
}
function sfIsMobileOrApp(){
  return !!window.Android?.saveBase64File||window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}
window._sfConfirmSaveDownload=async mode=>{
  const job=window._sfPendingSaveJob;if(!job)return;
  let raw=($('#sf-dl-fname')?.value||'').trim().replace(/[\\/:*?"<>|]/g,'_');
  if(!raw){toast('⚠️ Please enter a file name!','error');$('#sf-dl-fname')?.focus();return;}
  let fname=raw;
  if(job.ext&&!fname.toLowerCase().endsWith(job.ext.toLowerCase()))fname+=job.ext;
  try{
    let blob=await job.blobPromise;
    blob=await sfCleanAmpBlob(blob,fname);
    const mime=blob.type||job.mimeHint||'application/octet-stream';
    if(window.Android?.saveBase64File){
      await new Promise((res,rej)=>{
        const fr=new FileReader();
        fr.onloadend=()=>{
          try{
            window.Android.saveBase64File(fname,mime,fr.result);
            window._sfLogDownload(fname,'Android Folder Picker',blob.size,'APK',false);
            res();
          }catch(err){rej(err);}
        };
        fr.onerror=()=>rej(new Error('Failed to read file'));
        fr.readAsDataURL(blob);
      });
      window._sfCloseSaveAsModal();
      return;
    }
    if(mode==='smart'&&typeof window.showSaveFilePicker==='function'){
      const handle=await window.showSaveFilePicker({suggestedName:fname});
      const wr=await handle.createWritable();await wr.write(blob);await wr.close();
      window._sfLogDownload(handle.name||fname,'Selected Folder',blob.size,'Save As',false);
      window._sfCloseSaveAsModal();
      return toast('✅ Saved: '+(handle.name||fname));
    }
    if(mode==='smart'&&navigator.share){
      try{
        const file=new File([blob],fname,{type:mime});
        if(!navigator.canShare||navigator.canShare({files:[file]})){
          await navigator.share({files:[file],title:fname});
          window._sfLogDownload(fname,'Device Files / Folder',blob.size,'PWA Save',false);
          window._sfCloseSaveAsModal();
          return toast('✅ Saved: '+fname);
        }
        toast(`📁 Browser does not support folder picker for ${job.ext||'this'} file — saving to Downloads/`,'info');
      }catch(shErr){if(shErr?.name==='AbortError')return;}
    }
    window._sfBypassDlPrompt=true;
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fname;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>{window._sfBypassDlPrompt=false;},350);
    window._sfLogDownload(fname,'Downloads/',blob.size,(window.matchMedia('(display-mode: standalone)').matches?'PWA':'Browser'),false);
    window._sfCloseSaveAsModal();
    toast('✅ Downloaded: '+fname);
  }catch(e){if(e?.name!=='AbortError')toast(e?.message||'Download failed','error');}
};
function sfGetBlobFromHref(href){
  if(href.startsWith('blob:')&&window._sfBlobUrlCache?.has(href))return Promise.resolve(window._sfBlobUrlCache.get(href));
  return fetch(href).then(r=>r.blob());
}
if(!window._sfGlobalDlHooked){
  window._sfGlobalDlHooked=true;
  const handleAnchorDl=a=>{
    if(window._sfBypassDlPrompt||a.dataset?.sfDlHandled==='1')return false;
    const fn=a.getAttribute('download')||a.download||'';
    const href=a.getAttribute('href')||a.href||'';
    if(!href||href.includes('/api/apk/')||/\.apk(\?|$)/i.test(href))return false;
    const isDl=!!fn||a.hasAttribute('download')||href.startsWith('blob:')||href.startsWith('data:')||href.includes('download=1');
    if(!isDl)return false;
    const now=Date.now(),useName=fn||('SchoolField_'+now),sig=useName+'|'+href;
    if(window._sfLastDlSig===sig&&(now-(window._sfLastDlTs||0))<600)return sfIsMobileOrApp();
    window._sfLastDlSig=sig;window._sfLastDlTs=now;
    if(a.dataset){a.dataset.sfDlHandled='1';setTimeout(()=>{try{delete a.dataset.sfDlHandled;}catch(e){}},500);}
    if(!sfIsMobileOrApp()){
      sfGetBlobFromHref(href).then(b=>window._sfLogDownload(useName,'PC Downloads/',b.size||0,'PC Browser',false)).catch(()=>window._sfLogDownload(useName,'PC Downloads/',0,'PC Browser',false));
      return false;
    }
    window._sfOpenSaveAsModal(useName,sfGetBlobFromHref(href));
    return true;
  };
  const _origAClick=HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click=function(){
    if(handleAnchorDl(this))return;
    return _origAClick.apply(this,arguments);
  };
  const _origADisp=HTMLAnchorElement.prototype.dispatchEvent;
  HTMLAnchorElement.prototype.dispatchEvent=function(ev){
    if(ev&&ev.type==='click'&&handleAnchorDl(this))return true;
    return _origADisp.apply(this,arguments);
  };
  const _origWinOpen=window.open;
  window.open=function(u){
    const su=String(u||'');
    if(!window._sfBypassDlPrompt&&sfIsMobileOrApp()&&(su.startsWith('blob:')||su.startsWith('data:')||su.includes('download=1'))&&!/\.apk(\?|$)/i.test(su)){
      window._sfOpenSaveAsModal('SchoolField_'+Date.now(),sfGetBlobFromHref(su));
      return null;
    }
    return _origWinOpen.apply(this,arguments);
  };
  document.addEventListener('click',e=>{
    if(window._sfBypassDlPrompt)return;
    const a=e.target?.closest?.('a[download],a[href^="blob:"],a[href^="data:"]');if(!a)return;
    if(handleAnchorDl(a)){e.preventDefault();e.stopPropagation();}
  },true);
}let _mutBusy=false;
new MutationObserver(()=>{if(_mutBusy)return;_mutBusy=true;try{if(shouldShowSaasLanding()&&document.querySelector('.login-card')&&!document.getElementById('saas-landing-page'))renderSaasLandingIfNeeded();patchFinanceDelete();enhanceAllPortalsSidebars();enhanceSuperAdmin();renderTopBars();localizeVisibleUi();injectAttendanceModeControl();refreshNotifButtons();injectTeacherManageButtons();enhanceTeacherClassCards();enhanceStudentFeeVoucher();enhanceStudentFeeGrid();if(window._saasCurrentATab==='Add')injectBulkStudentCountryHelper();sfEnableRightClickNewTab();}finally{_mutBusy=false;}}).observe(document.body,{childList:true,subtree:true});
if(shouldShowSaasLanding())renderSaasLandingIfNeeded(true);
else{document.documentElement.classList.remove('saas-preboot-landing');setTimeout(async()=>{await fetchSaasBootstrap(true);patchFinanceDelete();enhanceAllPortalsSidebars();enhanceSuperAdmin();renderTopBars();localizeVisibleUi();injectAttendanceModeControl();injectTeacherManageButtons();pollPortalAlerts();subscribePushInBackground(true);},40);}
async function checkNativeApkUpdateBanner(){
  if(!window.Android)return;
  const sl=(getSchoolSlug()||'').trim().toLowerCase();
  if(!sl||sl==='demo')return;
  try{
    const d=await call('GET',`/saas/apk-update-check?school=${encodeURIComponent(sl)}`,undefined,true);
    if(!d?.ready||!d.version)return;
    const seenK='sf_seen_apk_ver_'+sl,disK='sf_dis_apk_ver_'+sl,prev=localStorage.getItem(seenK);
    if(!prev){localStorage.setItem(seenK,d.version);return;}
    if(prev===d.version||localStorage.getItem(disK)===d.version||document.getElementById('sf-apk-upd-bar'))return;
    const bar=document.createElement('div');bar.id='sf-apk-upd-bar';bar.className='no-print';
    bar.style.cssText='position:sticky;top:0;z-index:999996;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;background:linear-gradient(135deg,#19472F,#0F2E1E);color:#FBF7EE;border-bottom:2px solid #E5C878;font-size:12px;box-shadow:0 6px 18px rgba(0,0,0,0.25);';
    bar.innerHTML=`<div><b style="color:#F5DF98;display:block;">🆕 App Update Ready!</b><small style="color:#E2ECE6;">Updated school icon &amp; app version available</small></div><div style="display:flex;gap:6px;align-items:center;flex-shrink:0;"><a href="${esc(d.downloadUrl)}" onclick="localStorage.setItem('${seenK}','${esc(d.version)}');this.closest('#sf-apk-upd-bar').remove();if(window.Android?.installApkUpdate){event.preventDefault();window.Android.installApkUpdate(location.origin+'${esc(d.downloadUrl)}');}" style="text-decoration:none;padding:6px 12px;border-radius:50px;background:#E5C878;color:#133423;font-weight:800;font-size:11.5px;">⬇️ Update</a><button type="button" onclick="localStorage.setItem('${disK}','${esc(d.version)}');this.closest('#sf-apk-upd-bar').remove();" style="width:24px!important;height:24px!important;min-width:24px!important;padding:0!important;margin:0!important;border-radius:50%!important;background:rgba(255,255,255,0.16)!important;color:#fff!important;font-size:12px!important;">✕</button></div>`;
    document.body.prepend(bar);
  }catch(e){}
}
setTimeout(checkNativeApkUpdateBanner,1500);
if(!document.getElementById('sf-mob-ext-script')){const s=document.createElement('script');s.id='sf-mob-ext-script';s.src='/saas-mobile-extras.js?v='+Date.now();document.head.appendChild(s);}
})();