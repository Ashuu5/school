/* =====================================================================
   SCHOOLFIELD — 3D CHILD-OPENS-BOOK + BOARD KID + WALKING TO SCHOOL
   Single self-contained file (PC Side Wings + Mobile/APK + All 11 Themes)
   ===================================================================== */
(function () {
  if (window.__sf2050V4Loaded) return;
  window.__sf2050V4Loaded = true;

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_TOUCH = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const escHtml = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function getSchoolBranding() {
    const card = document.querySelector('.login-card');
    const urlSlug = new URLSearchParams(location.search).get('school');
    const pathMatch = location.pathname.match(/^\/(?:school|api\/saas\/pwa)\/([^/?#]+)/i);
    const slug = (window.schoolData?.slug || urlSlug || (pathMatch && pathMatch[1]) || 'school').trim().toLowerCase();
    const rawName = (window.schoolData?.name && window.schoolData.name !== 'School Not Found')
      ? window.schoolData.name
      : (card?.querySelector('h2')?.textContent?.trim() || 'School Portal');
    const logo = window.schoolData?.logo || card?.querySelector('img')?.getAttribute('src') || '';
    return { name: rawName, slug, logo };
  }

  /* ---------- 1. SCOPED CSS ---------- */
  function injectStyles() {
    if (document.getElementById('sf2050-login-style')) return;
    const st = document.createElement('style');
    st.id = 'sf2050-login-style';
    st.textContent = `
html.saas-preboot-landing .sf2050-canvas,
html.saas-preboot-landing #sf2050-book-intro,
html.saas-preboot-landing .sf2050-side-stage,
html.saas-preboot-landing .sf2050-replay-btn { display: none !important; }

.login-wrapper.sf2050-active {
  position: relative;
  overflow-x: hidden;
  perspective: 1350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background:
    radial-gradient(circle at 16% 18%, var(--theme-tint, #E1EFE4) 0%, transparent 48%),
    radial-gradient(circle at 84% 80%, rgba(200, 162, 74, 0.22) 0%, transparent 50%);
}

.sf2050-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.login-wrapper.sf2050-active::before {
  content: "";
  position: fixed;
  inset: -38% -20% 0 -20%;
  background-image:
    linear-gradient(to right, rgba(200, 162, 74, 0.11) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(200, 162, 74, 0.11) 1px, transparent 1px);
  background-size: 48px 48px;
  transform: perspective(680px) rotateX(64deg) translateY(18%);
  transform-origin: center bottom;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 72%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 72%);
  animation: sf2050GridDrift 14s linear infinite;
  pointer-events: none;
  z-index: 0;
}
@keyframes sf2050GridDrift { to { background-position: 0 48px; } }

/* Top-Left Theme + Story Buttons — 100% Level Same Line */
body:has(.login-wrapper.sf2050-active) .login-theme-wrap {
  position: fixed !important;
  top: 14px !important;
  left: 14px !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 8px !important;
  z-index: 99990 !important;
}
body:has(#sf-top-install-bar) .login-theme-wrap,
body:has(#sf-apk-upd-bar) .login-theme-wrap {
  top: 62px !important;
}
body:has(.login-wrapper.sf2050-active) .login-theme-wrap .sidebar-theme-wrap {
  margin: 0 !important;
  display: inline-flex !important;
  align-items: center !important;
}
body:has(.login-wrapper.sf2050-active) .login-theme-wrap .sidebar-theme-btn,
body:has(.login-wrapper.sf2050-active) .login-theme-wrap .sf2050-replay-btn {
  height: 32px !important;
  padding: 0 13px !important;
  margin: 0 !important;
  font-size: 12px !important;
  line-height: 1 !important;
  border-radius: 50px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 5px !important;
  width: auto !important;
}

/* Wait until 3D Book Intro closes before playing post-book entrance */
.login-wrapper.sf2050-active:not(.sf2050-revealed) .login-card,
.login-wrapper.sf2050-active:not(.sf2050-revealed) .sf2050-side-stage {
  opacity: 0 !important;
  pointer-events: none !important;
}

/* ============ INTRO: CHILD OPENS THE 3D SCHOOL BOOK ============ */
#sf2050-book-intro {
  position: fixed;
  inset: 0;
  z-index: 999998;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background:
    radial-gradient(circle at 50% 44%, var(--theme-tint, #E1EFE4) 0%, #F7F1E3 68%),
    #F7F1E3;
  cursor: pointer;
  transition: opacity 500ms cubic-bezier(0.22, 1, 0.36, 1), transform 500ms cubic-bezier(0.22, 1, 0.36, 1), filter 500ms ease;
}
#sf2050-book-intro.sf-intro-hide {
  opacity: 0;
  transform: scale(1.1);
  filter: blur(6px);
  pointer-events: none;
}

.sf-book-spotlight {
  position: absolute;
  width: min(560px, 95vw);
  height: min(560px, 95vw);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(229, 200, 120, 0.38) 0%, var(--theme-tint, rgba(225,239,228,0.45)) 44%, transparent 72%);
  filter: blur(24px);
  animation: sfSpotPulse 3s ease-in-out infinite;
  pointer-events: none;
}
@keyframes sfSpotPulse {
  0%, 100% { transform: scale(0.94); opacity: 0.8; }
  50% { transform: scale(1.08); opacity: 1; }
}

.sf-intro-stage {
  perspective: 2100px;
  width: 100%;
  max-width: 680px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.sf-intro-opener-kid {
  position: absolute;
  left: calc(50% - 215px);
  bottom: 14px;
  width: 120px;
  height: 175px;
  z-index: 12;
  pointer-events: none;
  animation: sfOpenerStepIn 3.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@keyframes sfOpenerStepIn {
  0% { transform: translateX(-50px); opacity: 0; }
  14% { transform: translateX(0px); opacity: 1; }
  42% { transform: translateX(12px) translateY(-3px); }
  55% { transform: translateX(-38px) translateY(0); }
  75% { transform: translateX(-44px) translateY(-10px); }
  100% { transform: translateX(-44px) translateY(0); }
}

.sf-opener-arm {
  transform-origin: 62px 76px;
  animation: sfHandOpenBook 2.6s cubic-bezier(0.32, 0.9, 0.42, 1) forwards;
}
@keyframes sfHandOpenBook {
  0% { transform: rotate(10deg); }
  20% { transform: rotate(-28deg) translateX(8px); }
  45% { transform: rotate(-68deg) translateX(14px); }
  65% { transform: rotate(-110deg); }
  100% { transform: rotate(-118deg); }
}

.sf-3d-book {
  position: relative;
  width: 205px;
  height: 262px;
  transform-style: preserve-3d;
  animation: sfBookOpenShift 1.25s cubic-bezier(0.22, 1, 0.36, 1) 0.52s forwards;
}
@keyframes sfBookOpenShift {
  0% { transform: translateX(18px) rotateX(16deg) rotateY(-10deg) scale(0.92); }
  100% { transform: translateX(104px) rotateX(7deg) rotateY(0deg) scale(1); }
}

.sf-book-right-base {
  position: absolute;
  inset: 0;
  border-radius: 4px 18px 18px 4px;
  background: linear-gradient(145deg, #FFFDF9 0%, #FBF4E1 100%);
  border: 2px solid var(--gold-primary, #C8A24A);
  box-shadow:
    6px 6px 0 #F2E8CE,
    8px 8px 0 var(--theme-dark, #133423),
    0 26px 55px rgba(19, 52, 35, 0.25),
    inset 14px 0 22px rgba(180, 140, 50, 0.16);
  padding: 18px 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  backface-visibility: hidden;
}

.sf-book-ribbon {
  position: absolute;
  bottom: -24px;
  right: 26px;
  width: 14px;
  height: 32px;
  background: linear-gradient(180deg, var(--gold-primary, #C8A24A), #9A7222);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%);
  z-index: 1;
  opacity: 0;
  animation: sfRibbonDrop 0.6s ease 1.1s forwards;
}
@keyframes sfRibbonDrop { from { transform: translateY(-10px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

.sf-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
  z-index: 8;
  animation: sfCoverSwing 1.25s cubic-bezier(0.28, 0.94, 0.42, 1) 0.52s forwards;
}
@keyframes sfCoverSwing { 0% { transform: rotateY(0deg); } 100% { transform: rotateY(-175deg); } }

.sf-cover-front,
.sf-cover-back {
  position: absolute; inset: 0; backface-visibility: hidden; padding: 20px 14px;
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
}
.sf-cover-front {
  border-radius: 4px 18px 18px 4px;
  background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.16), transparent 55%), linear-gradient(155deg, var(--theme-light, #2D6D4B), var(--theme-deep, #0A1F14));
  border: 2.5px solid var(--gold-soft, #E5C878);
  box-shadow: inset 0 0 0 6px rgba(229, 200, 120, 0.2), 0 24px 50px var(--theme-shadow, rgba(14,43,28,0.35));
  color: #FBF7EE;
}
.sf-cover-back {
  transform: rotateY(180deg);
  border-radius: 18px 4px 4px 18px;
  background: linear-gradient(145deg, #FFFDF9, #F5EEDD);
  border: 2px solid var(--gold-primary, #C8A24A);
  box-shadow: -6px 6px 0 #EFE4C8, -8px 8px 0 var(--theme-dark, #133423), inset -14px 0 24px rgba(180, 140, 50, 0.16);
  color: var(--theme-text, #153324);
}

.sf-flip-sheet {
  position: absolute; inset: 3px 3px 3px 0; transform-origin: left center;
  border-radius: 3px 15px 15px 3px;
  background: linear-gradient(90deg, #EFE5C9 0%, #FFFDF9 18%, #FAF4E4 100%);
  border: 1px solid rgba(200, 162, 74, 0.55);
  box-shadow: inset 6px 0 12px rgba(0,0,0,0.06);
  opacity: 0; backface-visibility: hidden; pointer-events: none;
}
.sf-flip-sheet.p1 { z-index: 7; animation: sfPageTurn 0.72s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.15s forwards; }
.sf-flip-sheet.p2 { z-index: 6; animation: sfPageTurn 0.72s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.5s forwards; }
.sf-flip-sheet.p3 { z-index: 5; animation: sfPageTurn 0.72s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.85s forwards; }
@keyframes sfPageTurn {
  0% { opacity: 0.98; transform: rotateY(0deg); }
  50% { box-shadow: -10px 8px 20px rgba(0,0,0,0.16); }
  100% { opacity: 0; transform: rotateY(-172deg); }
}

.sf-book-read-line {
  height: 5.5px; border-radius: 6px; background: #EAE0C8; margin-bottom: 6px;
  position: relative; overflow: hidden;
}
.sf-book-read-line::after {
  content: ""; position: absolute; inset: 0; width: 0%;
  background: linear-gradient(90deg, var(--theme-light, #2D6D4B), var(--gold-primary, #C8A24A));
  animation: sfBookReadFill 0.55s ease forwards;
}
.sf-book-read-line.l1::after { animation-delay: 1.75s; }
.sf-book-read-line.l2::after { animation-delay: 2.05s; }
.sf-book-read-line.l3::after { animation-delay: 2.35s; }
@keyframes sfBookReadFill { to { width: 100%; } }

.sf-intro-pill {
  margin-top: 26px; padding: 8px 20px; border-radius: 50px;
  background: rgba(255, 253, 249, 0.94);
  border: 1.5px solid var(--gold-primary, #C8A24A);
  color: var(--theme-mid, #19472F);
  font-size: 12px; font-weight: 700; letter-spacing: 0.4px;
  box-shadow: 0 10px 26px rgba(19, 52, 35, 0.12);
  animation: sf2050RiseIn 450ms ease 0.25s both;
}

@media (max-width: 600px) {
  .sf-intro-stage { height: 245px; }
  .sf-3d-book { width: 148px; height: 206px; }
  .sf-intro-opener-kid { left: calc(50% - 165px); width: 92px; height: 140px; bottom: 10px; }
  @keyframes sfBookOpenShift {
    0% { transform: translateX(14px) rotateX(14deg) scale(0.9); }
    100% { transform: translateX(74px) rotateX(6deg) scale(1); }
  }
  .sf-book-right-base, .sf-cover-front, .sf-cover-back { padding: 12px 10px; }
}

/* ============ SIDE STAGES: PC WINGS + MOBILE/PHONE TOP SCENE ============ */
.sf2050-side-stage {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 12px;
  width: 100%;
  max-width: 410px;
  z-index: 2;
  pointer-events: none;
}

.sf-side-left,
.sf-side-right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.login-wrapper.sf2050-revealed .sf-side-left {
  animation: sfWingInL 700ms cubic-bezier(0.22, 1, 0.36, 1) both, sfSideFloatMobL 4.6s ease-in-out 700ms infinite;
}
.login-wrapper.sf2050-revealed .sf-side-right {
  animation: sfWingInR 700ms cubic-bezier(0.22, 1, 0.36, 1) 100ms both, sfSideFloatMobR 5s ease-in-out 800ms infinite;
}
@keyframes sfWingInL { from { opacity: 0; transform: translateX(-26px) scale(0.88); } to { opacity: 1; transform: translateX(0) scale(1); } }
@keyframes sfWingInR { from { opacity: 0; transform: translateX(26px) scale(0.88); } to { opacity: 1; transform: translateX(0) scale(1); } }
@keyframes sfSideFloatMobL { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
@keyframes sfSideFloatMobR { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(6px); } }

@media (min-width: 1060px) {
  .sf2050-side-stage {
    position: fixed;
    inset: 0;
    max-width: none;
    display: block;
    perspective: 1400px;
    z-index: 1;
  }
  .sf-side-left {
    position: fixed;
    left: clamp(20px, 4.5vw, 78px);
    top: 52%;
    width: clamp(220px, 23vw, 295px);
  }
  .sf-side-right {
    position: fixed;
    right: clamp(20px, 4.5vw, 78px);
    top: 52%;
    width: clamp(220px, 23vw, 295px);
  }
  .login-wrapper.sf2050-revealed .sf-side-left {
    animation: sfPcWingInL 750ms cubic-bezier(0.22, 1, 0.36, 1) both, sfSideFloatL 5.5s ease-in-out 750ms infinite;
  }
  .login-wrapper.sf2050-revealed .sf-side-right {
    animation: sfPcWingInR 750ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both, sfSideFloatR 6s ease-in-out 870ms infinite;
  }
}
@keyframes sfPcWingInL { from { opacity: 0; transform: translateY(-50%) translateX(-40px) scale(0.85); } to { opacity: 1; transform: translateY(-50%) translateX(0) scale(1); } }
@keyframes sfPcWingInR { from { opacity: 0; transform: translateY(-50%) translateX(40px) scale(0.85); } to { opacity: 1; transform: translateY(-50%) translateX(0) scale(1); } }
@keyframes sfSideFloatL { 0%, 100% { transform: translateY(-50%) rotateY(6deg); } 50% { transform: translateY(calc(-50% - 14px)) rotateY(-4deg); } }
@keyframes sfSideFloatR { 0%, 100% { transform: translateY(-50%) rotateY(-6deg); } 50% { transform: translateY(calc(-50% + 14px)) rotateY(4deg); } }

/* Left Wing: Student Holding Up School Signboard */
.sf-board-kid-wrap {
  position: relative;
  width: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.sf-school-signboard {
  position: relative;
  z-index: 3;
  width: 100%;
  background: linear-gradient(155deg, var(--theme-light, #2D6D4B), var(--theme-deep, #0A1F14));
  border: 2.5px solid var(--gold-soft, #E5C878);
  border-radius: 16px;
  padding: 10px 12px;
  color: #FBF7EE;
  text-align: center;
  box-shadow: 0 16px 32px var(--theme-shadow, rgba(14,43,28,0.28)), inset 0 1px 1px rgba(255,255,255,0.25);
  transform-origin: center bottom;
  animation: sfBoardSway 3.6s ease-in-out infinite;
}
@keyframes sfBoardSway {
  0%, 100% { transform: rotate(-1.6deg) translateY(0); }
  50% { transform: rotate(1.6deg) translateY(-4px); }
}
.sf-board-holder-svg {
  margin-top: -10px;
  width: 160px;
  height: 112px;
  z-index: 2;
  filter: drop-shadow(0 10px 18px rgba(19, 52, 35, 0.16));
}

/* Right Wing: Glowing Orbital Circle — Child Walking to School */
.sf-walk-circle-box {
  position: relative;
  width: 225px;
  height: 225px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sf-campus-arc { position: absolute; border-radius: 50%; pointer-events: none; }
.sf-campus-arc.a1 {
  inset: 0;
  border: 2px dashed rgba(200, 162, 74, 0.62);
  border-top-color: var(--theme-bright, #357D57);
  animation: sf2050SpinCW 14s linear infinite;
}
.sf-campus-arc.a2 {
  inset: 16px;
  border: 1.5px solid transparent;
  border-left-color: var(--theme-mid, #19472F);
  border-right-color: var(--gold-primary, #C8A24A);
  animation: sf2050SpinCCW 9s linear infinite;
}
.sf-walk-scene {
  position: relative;
  z-index: 2;
  width: 166px;
  height: 166px;
  border-radius: 50%;
  overflow: hidden;
  background: linear-gradient(180deg, #E8F4EC 0%, #FAF4E3 68%, #D8E8DC 100%);
  border: 2px solid var(--gold-primary, #C8A24A);
  box-shadow: 0 18px 38px rgba(19, 52, 35, 0.18), inset 0 2px 10px rgba(255,255,255,0.9);
}

/* Walking Animation inside Circle */
.sf-walk-kid { animation: sfWalkStride 0.65s ease-in-out infinite; }
.sf-walk-leg-l { transform-origin: 48px 118px; animation: sfLegSwingA 0.65s ease-in-out infinite; }
.sf-walk-leg-r { transform-origin: 54px 118px; animation: sfLegSwingB 0.65s ease-in-out infinite; }
.sf-walk-arm-f { transform-origin: 51px 96px; animation: sfLegSwingB 0.65s ease-in-out infinite; }
.sf-road-dash { animation: sfRoadScroll 1.2s linear infinite; }
.sf-cloud-drift { animation: sfCloudMove 7s linear infinite; }
.sf-school-flag { transform-origin: 132px 46px; animation: sfFlagWave 1.4s ease-in-out infinite alternate; }
@keyframes sfWalkStride { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3.5px); } }
@keyframes sfLegSwingA { 0%, 100% { transform: rotate(-22deg); } 50% { transform: rotate(22deg); } }
@keyframes sfLegSwingB { 0%, 100% { transform: rotate(22deg); } 50% { transform: rotate(-22deg); } }
@keyframes sfRoadScroll { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 24; } }
@keyframes sfCloudMove { 0% { transform: translateX(-25px); } 100% { transform: translateX(175px); } }
@keyframes sfFlagWave { from { transform: skewY(-6deg); } to { transform: skewY(8deg); } }

.sf-wing-tag {
  margin-top: 10px;
  padding: 4px 13px;
  border-radius: 50px;
  background: rgba(255, 253, 249, 0.9);
  border: 1px solid rgba(200, 162, 74, 0.6);
  color: var(--theme-mid, #19472F);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  box-shadow: 0 6px 14px rgba(19, 52, 35, 0.08);
}

/* Mobile Layout for Side Animations (Visible Above Login Card!) */
@media (max-width: 1059px) {
  .login-wrapper.sf2050-active {
    padding: 66px 14px 28px !important;
    justify-content: flex-start !important;
    overflow-y: auto !important;
  }
  .sf-board-kid-wrap { width: 100%; max-width: 185px; }
  .sf-school-signboard { padding: 7px 8px; border-radius: 12px; }
  .sf-board-holder-svg { width: 120px; height: 84px; margin-top: -8px; }
  .sf-walk-circle-box { width: 146px; height: 146px; }
  .sf-walk-scene { width: 112px; height: 112px; }
  .sf-campus-arc.a2 { inset: 10px; }
  .sf-wing-tag { font-size: 9.5px; padding: 3px 9px; margin-top: 6px; }
}

/* ============ FIRST VERSION LUXURY 2050 LOGIN CARD ============ */
.login-wrapper.sf2050-active .login-card {
  position: relative;
  z-index: 2;
  background: linear-gradient(155deg, rgba(255, 253, 249, 0.92) 0%, rgba(250, 245, 232, 0.86) 100%) !important;
  backdrop-filter: blur(18px) saturate(165%);
  -webkit-backdrop-filter: blur(18px) saturate(165%);
  border: 1.5px solid rgba(200, 162, 74, 0.58) !important;
  box-shadow:
    0 28px 65px rgba(10, 25, 18, 0.22),
    0 0 38px var(--theme-glow, rgba(53, 125, 87, 0.25)),
    inset 0 1px 1px rgba(255, 255, 255, 0.95) !important;
  transform-style: preserve-3d;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease;
  overflow: hidden;
}
.login-wrapper.sf2050-revealed .login-card {
  animation: sf2050CardWarp 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes sf2050CardWarp {
  0% { opacity: 0; transform: translateY(34px) scale(0.88) rotateX(8deg); filter: blur(8px); }
  100% { opacity: 1; transform: translateY(0) scale(1) rotateX(0deg); filter: blur(0); }
}

.login-wrapper.sf2050-active .login-card::before {
  content: ""; position: absolute; left: -20%; right: -20%; height: 70px; top: -90px;
  background: linear-gradient(180deg, transparent, rgba(229, 200, 120, 0.22), rgba(255, 255, 255, 0.42), transparent);
  transform: skewY(-6deg);
  animation: sf2050ScanSweep 5.5s ease-in-out infinite;
  pointer-events: none; z-index: 1;
}
@keyframes sf2050ScanSweep {
  0%, 55% { top: -110px; opacity: 0; }
  65% { opacity: 1; }
  100% { top: 115%; opacity: 0; }
}

.sf2050-hud-corners { position: absolute; inset: 10px; pointer-events: none; z-index: 3; }
.sf2050-hud-corners span {
  position: absolute; width: 16px; height: 16px;
  border-color: var(--gold-primary, #C8A24A); border-style: solid; opacity: 0;
}
.login-wrapper.sf2050-revealed .sf2050-hud-corners span {
  animation: sf2050HudIn 500ms cubic-bezier(0.22, 1, 0.36, 1) 240ms forwards;
}
.sf2050-hud-corners span:nth-child(1) { top: 0; left: 0; border-width: 2.5px 0 0 2.5px; border-top-left-radius: 8px; }
.sf2050-hud-corners span:nth-child(2) { top: 0; right: 0; border-width: 2.5px 2.5px 0 0; border-top-right-radius: 8px; }
.sf2050-hud-corners span:nth-child(3) { bottom: 0; left: 0; border-width: 0 0 2.5px 2.5px; border-bottom-left-radius: 8px; }
.sf2050-hud-corners span:nth-child(4) { bottom: 0; right: 0; border-width: 0 2.5px 2.5px 0; border-bottom-right-radius: 8px; }
@keyframes sf2050HudIn { from { opacity: 0; transform: scale(1.45); } to { opacity: 0.85; transform: scale(1); } }

.sf2050-logo-stage {
  position: relative; display: inline-flex; align-items: center; justify-content: center;
  margin: 4px auto 8px; cursor: pointer; z-index: 4;
  animation: sf2050LogoFloat 4.2s ease-in-out infinite;
}
.sf2050-logo-stage img,
.sf2050-logo-stage > div:not(.sf2050-orbit) { position: relative; z-index: 2; margin: 0 !important; }
.login-wrapper.sf2050-revealed .sf2050-logo-stage img,
.login-wrapper.sf2050-revealed .sf2050-logo-stage > div:not(.sf2050-orbit) {
  animation: sf2050PopSpring 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 120ms both;
}
.sf2050-orbit { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; }
.sf2050-orbit-1 {
  width: 106px; height: 106px;
  border: 1.5px dashed rgba(200, 162, 74, 0.72); border-top-color: var(--theme-bright, #357D57);
  animation: sf2050SpinCW 9s linear infinite;
}
.sf2050-orbit-2 {
  width: 118px; height: 118px;
  border: 1.5px solid transparent; border-left-color: var(--theme-light, #2D6D4B); border-right-color: var(--gold-soft, #E5C878);
  animation: sf2050SpinCCW 6s linear infinite;
}
@keyframes sf2050SpinCW { to { transform: rotate(360deg); } }
@keyframes sf2050SpinCCW { to { transform: rotate(-360deg); } }
@keyframes sf2050LogoFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }

.login-wrapper.sf2050-revealed .login-card h2 { animation: sf2050RiseIn 480ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both; }
.login-wrapper.sf2050-revealed .login-card h2::after { animation: sf2050LineExpand 650ms cubic-bezier(0.22, 1, 0.36, 1) 280ms both; }
@keyframes sf2050LineExpand { from { width: 0%; opacity: 0; } to { width: 70%; opacity: 1; } }

.sf2050-status-pill {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 3px 12px; border-radius: 50px;
  background: var(--theme-tint, #E1EFE4); border: 1px solid rgba(200, 162, 74, 0.55);
  color: var(--theme-mid, #19472F); font-size: 10.5px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase;
  margin-bottom: 14px;
}
.login-wrapper.sf2050-revealed .sf2050-status-pill { animation: sf2050RiseIn 450ms cubic-bezier(0.22, 1, 0.36, 1) 220ms both; }
.sf2050-status-dot {
  width: 7px; height: 7px; border-radius: 50%; background: #10b981; box-shadow: 0 0 8px #10b981;
  animation: sf2050DotPulse 1.6s ease-in-out infinite;
}
@keyframes sf2050DotPulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.45); opacity: 0.55; } }

.login-wrapper.sf2050-active .role-card-round {
  position: relative; z-index: 4;
  transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 240ms ease, border-color 240ms ease !important;
}
.login-wrapper.sf2050-revealed #card-Admin { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 260ms both; }
.login-wrapper.sf2050-revealed #card-Teacher { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 330ms both; }
.login-wrapper.sf2050-revealed #card-Parent { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 400ms both; }
.login-wrapper.sf2050-active .role-card-round:hover {
  transform: translateY(-5px) scale(1.06) !important;
  box-shadow: 0 12px 24px var(--theme-shadow, rgba(14,43,28,0.28)) !important;
}
.login-wrapper.sf2050-active .role-card-round:active { transform: scale(0.94) !important; }
.login-wrapper.sf2050-active .role-card-round.active {
  box-shadow: 0 8px 22px var(--theme-shadow), 0 0 16px var(--theme-glow) !important;
}
.login-wrapper.sf2050-active .role-card-round.sf2050-role-pulse::after {
  content: ""; position: absolute; inset: -4px; border-radius: 50%;
  border: 2px solid var(--gold-primary, #C8A24A);
  animation: sf2050Ripple 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards; pointer-events: none;
}
@keyframes sf2050Ripple { 0% { transform: scale(0.88); opacity: 0.95; } 100% { transform: scale(1.42); opacity: 0; } }

.login-wrapper.sf2050-active #u,
.login-wrapper.sf2050-active .pw-wrap,
.login-wrapper.sf2050-active #sh-owner-support { position: relative; z-index: 4; }
.login-wrapper.sf2050-revealed #u { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 450ms both; }
.login-wrapper.sf2050-active .pw-wrap {
  max-height: 75px; opacity: 1; overflow: visible;
  transition: max-height 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, margin 300ms ease, transform 260ms ease;
}
.login-wrapper.sf2050-revealed .pw-wrap { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 510ms both; }
.login-wrapper.sf2050-active .pw-wrap.sf2050-pw-collapsed {
  max-height: 0 !important; opacity: 0 !important; margin-bottom: 0 !important;
  transform: translateY(-8px) scale(0.97) !important; overflow: hidden !important; pointer-events: none !important;
}
.login-wrapper.sf2050-active .login-card input:focus { transform: translateY(-2px) scale(1.01); }

.login-wrapper.sf2050-active .sf2050-login-btn { position: relative; z-index: 4; overflow: hidden !important; }
.login-wrapper.sf2050-revealed .sf2050-login-btn { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 560ms both; }
.login-wrapper.sf2050-active .sf2050-login-btn::after {
  content: ""; position: absolute; top: -30%; left: -65%; width: 45%; height: 160%;
  background: linear-gradient(110deg, transparent 20%, rgba(255, 255, 255, 0.48) 50%, transparent 80%);
  transform: skewX(-20deg);
  animation: sf2050BtnSheen 3.6s ease-in-out 1.2s infinite; pointer-events: none;
}
@keyframes sf2050BtnSheen { 0%, 62% { left: -65%; } 100% { left: 135%; } }

.sf2050-spinner {
  width: 16px; height: 16px; border: 2.5px solid rgba(255, 255, 255, 0.35);
  border-top-color: #F5DF98; border-radius: 50%; display: inline-block;
  animation: sf2050SpinCW 0.65s linear infinite;
}

.login-wrapper.sf2050-revealed #sh-owner-support { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 620ms both; }

.login-card.sf2050-error-shake {
  animation: sf2050Shake 460ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both !important;
  border-color: #ef4444 !important;
  box-shadow: 0 20px 50px rgba(239, 68, 68, 0.32), 0 0 25px rgba(239, 68, 68, 0.45) !important;
}
@keyframes sf2050Shake {
  0%, 100% { transform: translateX(0); }
  15%, 45%, 75% { transform: translateX(-8px) rotate(-0.6deg); }
  30%, 60%, 90% { transform: translateX(8px) rotate(0.6deg); }
}

.login-wrapper.sf2050-success-warp .login-card {
  animation: sf2050WarpOut 380ms cubic-bezier(0.4, 0, 0.2, 1) forwards !important;
}
@keyframes sf2050WarpOut { to { opacity: 0; transform: scale(1.07) translateY(-14px); filter: blur(6px); } }

@keyframes sf2050PopSpring { 0% { opacity: 0; transform: scale(0.65) translateY(14px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
@keyframes sf2050RiseIn { 0% { opacity: 0; transform: translateY(16px); } 100% { opacity: 1; transform: translateY(0); } }

@media (max-width: 480px) {
  .sf2050-orbit-1 { width: 96px; height: 96px; }
  .sf2050-orbit-2 { width: 108px; height: 108px; }
}
@media (prefers-reduced-motion: reduce) {
  .login-wrapper.sf2050-active::before,
  .login-wrapper.sf2050-active .login-card::before,
  .sf2050-orbit, .sf2050-logo-stage, .sf2050-login-btn::after,
  .sf-3d-book, .sf-book-cover, .sf-flip-sheet, .sf-intro-opener-kid,
  .sf-opener-arm, .sf-side-left, .sf-side-right, .sf-school-signboard,
  .sf-campus-arc, .sf-walk-kid, .sf-walk-leg-l, .sf-walk-leg-r,
  .sf-walk-arm-f, .sf-road-dash, .sf-cloud-drift, .sf-school-flag { animation: none !important; }
  .sf2050-canvas { display: none !important; }
}
`;
    document.head.appendChild(st);
  }

  /* ---------- 2. INTRO: CHILD WALKS UP & OPENS THE 3D BOOK ---------- */
  function revealLoginStage(wrapper) {
    if (wrapper && !wrapper.classList.contains('sf2050-revealed')) {
      wrapper.classList.add('sf2050-revealed');
    }
  }

  function playSchoolBookIntro(brand, wrapper, forceReplay = false) {
    if (REDUCED) { revealLoginStage(wrapper); return; }
    if (!forceReplay && window.__sfBookIntroPlayed) { revealLoginStage(wrapper); return; }
    window.__sfBookIntroPlayed = true;
    document.getElementById('sf2050-book-intro')?.remove();
    if (wrapper) wrapper.classList.remove('sf2050-revealed');

    const ov = document.createElement('div');
    ov.id = 'sf2050-book-intro';
    ov.innerHTML = `
      <div class="sf-book-spotlight"></div>
      <div class="sf-intro-stage">
        <svg class="sf-intro-opener-kid" viewBox="0 0 130 185" fill="none">
          <ellipse cx="52" cy="176" rx="28" ry="5" fill="rgba(25,71,47,0.16)"/>
          <rect x="24" y="76" width="16" height="36" rx="7" fill="var(--gold-primary,#C8A24A)" stroke="var(--theme-dark,#133423)" stroke-width="2"/>
          <path d="M44 124 L38 168" stroke="var(--theme-dark,#133423)" stroke-width="8" stroke-linecap="round"/>
          <path d="M58 124 L66 168" stroke="var(--theme-dark,#133423)" stroke-width="8" stroke-linecap="round"/>
          <ellipse cx="37" cy="171" rx="8" ry="4" fill="#0F172A"/>
          <ellipse cx="68" cy="171" rx="8" ry="4" fill="#0F172A"/>
          <path d="M34 74 C34 64, 68 64, 68 74 L70 126 L32 126 Z" fill="var(--theme-light,#2D6D4B)" stroke="var(--gold-soft,#E5C878)" stroke-width="2"/>
          <path d="M47 68 L51 86 L55 68 Z" fill="var(--gold-soft,#E5C878)"/>
          <path d="M35 79 L20 104" stroke="var(--theme-mid,#19472F)" stroke-width="7" stroke-linecap="round"/>
          <circle cx="19" cy="106" r="4.5" fill="#F6C89F"/>
          <g class="sf-opener-arm">
            <path d="M64 78 L98 92" stroke="var(--theme-light,#2D6D4B)" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="101" cy="93" r="5.5" fill="#F6C89F" stroke="var(--theme-dark,#133423)" stroke-width="1.2"/>
          </g>
          <circle cx="51" cy="44" r="18" fill="#F6C89F" stroke="var(--theme-dark,#133423)" stroke-width="2"/>
          <path d="M33 41 C34 22, 68 22, 69 41 C61 32, 41 32, 33 41 Z" fill="var(--theme-deep,#0A1F14)"/>
          <circle cx="45" cy="44" r="2" fill="#0F172A"/>
          <circle cx="57" cy="44" r="2" fill="#0F172A"/>
          <path d="M45 51 Q51 56 57 51" stroke="#9A3412" stroke-width="2" stroke-linecap="round" fill="none"/>
        </svg>

        <div class="sf-3d-book">
          <div class="sf-book-ribbon"></div>
          <div class="sf-book-right-base">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #EAE0C8;padding-bottom:5px;">
              <span style="font-size:9.5px;font-weight:800;color:var(--theme-mid);letter-spacing:0.6px;text-transform:uppercase;">📖 Reading Mode</span>
              <span style="font-size:9px;font-weight:800;color:#9A7222;">@${escHtml(brand.slug)}</span>
            </div>
            <div style="margin:8px 0;">
              <div style="font-size:11px;font-weight:800;color:var(--theme-mid);margin-bottom:6px;">${escHtml(brand.name)}</div>
              <div class="sf-book-read-line l1" style="width:95%;"></div>
              <div class="sf-book-read-line l2" style="width:80%;"></div>
              <div class="sf-book-read-line l3" style="width:90%;"></div>
            </div>
            <div style="text-align:center;padding:8px;border-radius:10px;background:var(--theme-tint);border:1px solid rgba(200,162,74,0.45);font-size:10.5px;font-weight:700;color:var(--theme-mid);">
              ✨ Read • Play • Achieve
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:9px;font-weight:700;color:var(--theme-muted);border-top:1px dashed #E2D9C2;padding-top:4px;">
              <span>🎓 Smart Campus</span>
              <span>Page 01</span>
            </div>
          </div>

          <div class="sf-flip-sheet p3"></div>
          <div class="sf-flip-sheet p2"></div>
          <div class="sf-flip-sheet p1"></div>

          <div class="sf-book-cover">
            <div class="sf-cover-front">
              ${brand.logo
                ? `<img src="${escHtml(brand.logo)}" style="width:62px;height:62px;object-fit:contain;background:#fff;border-radius:50%;padding:5px;border:2.5px solid #E5C878;margin-bottom:10px;box-shadow:0 6px 16px rgba(0,0,0,0.3);">`
                : `<div style="font-size:40px;margin-bottom:8px;">🏫</div>`}
              <div style="font-size:14.5px;font-weight:800;color:#F5DF98;line-height:1.25;font-family:Georgia,serif;">${escHtml(brand.name)}</div>
              <div style="margin-top:8px;padding:3px 12px;border-radius:20px;background:rgba(255,255,255,0.14);border:1px solid rgba(229,200,120,0.65);font-size:10px;font-weight:700;">@${escHtml(brand.slug)}</div>
            </div>
            <div class="sf-cover-back">
              ${brand.logo
                ? `<img src="${escHtml(brand.logo)}" style="width:52px;height:52px;object-fit:contain;border-radius:50%;border:2px solid #C8A24A;padding:4px;background:#fff;margin-bottom:8px;">`
                : `<div style="font-size:32px;margin-bottom:6px;">📚</div>`}
              <b style="font-size:13px;color:var(--theme-mid);line-height:1.25;font-family:Georgia,serif;">${escHtml(brand.name)}</b>
              <div style="width:55%;height:1.5px;background:linear-gradient(90deg,transparent,#C8A24A,transparent);margin:7px 0;"></div>
              <small style="font-size:10px;color:var(--theme-muted);">School Code: <b>${escHtml(brand.slug)}</b></small>
              <span style="margin-top:10px;padding:3px 10px;border-radius:20px;background:var(--theme-tint);color:var(--theme-mid);font-size:9.5px;font-weight:800;">★ DIGITAL CAMPUS ★</span>
            </div>
          </div>
        </div>
      </div>
      <div class="sf-intro-pill">📖 ${escHtml(brand.name)} (@${escHtml(brand.slug)}) • Tap anywhere to Login</div>
    `;
    document.body.appendChild(ov);

    const close = () => {
      if (!ov.isConnected || ov.classList.contains('sf-intro-hide')) return;
      ov.classList.add('sf-intro-hide');
      revealLoginStage(document.querySelector('.login-wrapper.sf2050-active') || wrapper);
      setTimeout(() => ov.remove(), 520);
    };
    ov.addEventListener('click', close);
    setTimeout(close, 3300);
  }

  /* ---------- 3. SIDE STAGES: LEFT = CHILD HOLDING SCHOOL BOARD | RIGHT = WALKING TO SCHOOL ---------- */
  function syncSideStage(wrapper, brand) {
    let stage = wrapper.querySelector('.sf2050-side-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.className = 'sf2050-side-stage';
      wrapper.insertBefore(stage, wrapper.querySelector('.login-card'));
    }
    const sig = `${brand.name}|${brand.slug}|${brand.logo ? 1 : 0}`;
    if (stage.dataset.sig === sig) return;
    stage.dataset.sig = sig;

    stage.innerHTML = `
      <!-- LEFT SIDE: CHILD HOLDING UP THE SCHOOL BOARD -->
      <div class="sf-side-left">
        <div class="sf-board-kid-wrap">
          <div class="sf-school-signboard">
            <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-bottom:3px;">
              ${brand.logo
                ? `<img src="${escHtml(brand.logo)}" style="width:22px;height:22px;object-fit:contain;border-radius:50%;background:#fff;padding:1.5px;border:1px solid #E5C878;">`
                : `<span>🏫</span>`}
              <span style="font-size:9px;color:#E5C878;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;">@${escHtml(brand.slug)}</span>
            </div>
            <div style="font-size:11.5px;font-weight:800;color:#FBF7EE;line-height:1.25;">${escHtml(brand.name)}</div>
          </div>
          <svg class="sf-board-holder-svg" viewBox="0 0 160 115" fill="none">
            <!-- Hands Holding Board Up -->
            <path d="M52 46 L34 10" stroke="var(--theme-light,#2D6D4B)" stroke-width="8" stroke-linecap="round"/>
            <path d="M108 46 L126 10" stroke="var(--theme-light,#2D6D4B)" stroke-width="8" stroke-linecap="round"/>
            <circle cx="33" cy="8" r="5" fill="#F6C89F" stroke="var(--theme-dark,#133423)" stroke-width="1.4"/>
            <circle cx="127" cy="8" r="5" fill="#F6C89F" stroke="var(--theme-dark,#133423)" stroke-width="1.4"/>
            <!-- Backpack -->
            <rect x="52" y="46" width="56" height="36" rx="12" fill="var(--gold-primary,#C8A24A)" stroke="var(--theme-dark,#133423)" stroke-width="1.8"/>
            <!-- Uniform Body -->
            <rect x="58" y="42" width="44" height="44" rx="12" fill="var(--theme-light,#2D6D4B)" stroke="var(--gold-soft,#E5C878)" stroke-width="1.8"/>
            <path d="M75 43 L80 60 L85 43 Z" fill="var(--gold-soft,#E5C878)"/>
            <!-- Legs & Shoes -->
            <path d="M70 85 L68 106" stroke="var(--theme-dark,#133423)" stroke-width="8" stroke-linecap="round"/>
            <path d="M90 85 L92 106" stroke="var(--theme-dark,#133423)" stroke-width="8" stroke-linecap="round"/>
            <ellipse cx="66" cy="109" rx="8" ry="4" fill="#0F172A"/>
            <ellipse cx="94" cy="109" rx="8" ry="4" fill="#0F172A"/>
            <!-- Smiling Student Head -->
            <circle cx="80" cy="24" r="17" fill="#F6C89F" stroke="var(--theme-dark,#133423)" stroke-width="1.8"/>
            <path d="M63 22 C64 5, 96 5, 97 22 C89 14, 71 14, 63 22 Z" fill="var(--theme-deep,#0A1F14)"/>
            <circle cx="74" cy="24" r="1.9" fill="#0F172A"/>
            <circle cx="86" cy="24" r="1.9" fill="#0F172A"/>
            <path d="M74 30 Q80 35 86 30" stroke="#9A3412" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          </svg>
        </div>
        <div class="sf-wing-tag">📚 Welcome to School</div>
      </div>

      <!-- RIGHT SIDE CIRCLE: CHILD WALKING TO SCHOOL -->
      <div class="sf-side-right">
        <div class="sf-walk-circle-box">
          <div class="sf-campus-arc a1"></div>
          <div class="sf-campus-arc a2"></div>
          <div class="sf-walk-scene">
            <svg viewBox="0 0 166 166" width="100%" height="100%" fill="none">
              <!-- Sun & Drifting Cloud -->
              <circle cx="34" cy="34" r="12" fill="var(--gold-soft,#E5C878)" opacity="0.85"/>
              <g class="sf-cloud-drift">
                <path d="M12 42 Q18 32 28 36 Q36 28 46 36 Q54 36 52 44 Z" fill="#FFFFFF" opacity="0.92"/>
              </g>
              <!-- School Building on Right -->
              <rect x="102" y="72" width="48" height="52" rx="4" fill="#FFFDF8" stroke="var(--theme-mid,#19472F)" stroke-width="1.8"/>
              <polygon points="97,74 126,50 155,74" fill="var(--theme-light,#2D6D4B)" stroke="var(--gold-soft,#E5C878)" stroke-width="1.6"/>
              <rect x="120" y="98" width="12" height="26" rx="6" fill="var(--gold-primary,#C8A24A)"/>
              <rect x="109" y="81" width="9" height="9" rx="2" fill="var(--theme-tint,#E1EFE4)" stroke="var(--theme-mid,#19472F)" stroke-width="1"/>
              <rect x="134" y="81" width="9" height="9" rx="2" fill="var(--theme-tint,#E1EFE4)" stroke="var(--theme-mid,#19472F)" stroke-width="1"/>
              <!-- Waving School Flag -->
              <line x1="126" y1="50" x2="126" y2="34" stroke="var(--theme-dark,#133423)" stroke-width="1.8"/>
              <path class="sf-school-flag" d="M126 35 L142 40 L126 45 Z" fill="var(--gold-primary,#C8A24A)"/>

              <!-- Ground & Moving Path -->
              <rect x="0" y="122" width="166" height="44" fill="var(--theme-tint,#E1EFE4)"/>
              <path d="M0 124 H166" stroke="var(--theme-mid,#19472F)" stroke-width="2"/>
              <path class="sf-road-dash" d="M0 138 H166" stroke="var(--gold-primary,#C8A24A)" stroke-width="2.5" stroke-dasharray="10 14"/>

              <!-- Walking Student with Backpack Going to School -->
              <g class="sf-walk-kid">
                <rect x="33" y="88" width="11" height="22" rx="5" fill="var(--gold-primary,#C8A24A)" stroke="var(--theme-dark,#133423)" stroke-width="1.4"/>
                <path class="sf-walk-leg-l" d="M47 116 L43 136" stroke="var(--theme-dark,#133423)" stroke-width="5.5" stroke-linecap="round"/>
                <path class="sf-walk-leg-r" d="M53 116 L58 136" stroke="var(--theme-dark,#133423)" stroke-width="5.5" stroke-linecap="round"/>
                <rect x="42" y="85" width="17" height="32" rx="7" fill="var(--theme-light,#2D6D4B)" stroke="var(--gold-soft,#E5C878)" stroke-width="1.4"/>
                <g class="sf-walk-arm-f">
                  <path d="M53 94 L66 104" stroke="var(--theme-mid,#19472F)" stroke-width="5" stroke-linecap="round"/>
                  <rect x="64" y="100" width="9" height="11" rx="2" fill="#FFFDF8" stroke="var(--gold-primary,#C8A24A)" stroke-width="1.3"/>
                </g>
                <circle cx="51" cy="71" r="10.5" fill="#F6C89F" stroke="var(--theme-dark,#133423)" stroke-width="1.4"/>
                <path d="M40 69 C41 58, 61 58, 62 69 C57 63, 45 63, 40 69 Z" fill="var(--theme-deep,#0A1F14)"/>
                <circle cx="55" cy="71" r="1.4" fill="#0F172A"/>
                <path d="M52 75 Q56 78 58 75" stroke="#9A3412" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              </g>
            </svg>
          </div>
        </div>
        <div class="sf-wing-tag">🎒 Going to School</div>
      </div>
    `;
  }

  /* ---------- 4. LIVING CAMPUS CANVAS (AURORA + PLANES + DUST) ---------- */
  let canvasRaf = 0;
  let activeCanvas = null;

  function stopParticles() {
    if (canvasRaf) { cancelAnimationFrame(canvasRaf); canvasRaf = 0; }
    if (activeCanvas && activeCanvas.parentNode) activeCanvas.remove();
    activeCanvas = null;
  }

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      primary: (cs.getPropertyValue('--theme-bright') || '#357D57').trim(),
      gold: (cs.getPropertyValue('--gold-primary') || '#C8A24A').trim(),
      soft: (cs.getPropertyValue('--gold-soft') || '#E5C878').trim()
    };
  }

  function drawPaperPlane(ctx, x, y, angle, scale, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-10, -7);
    ctx.lineTo(-5, 0);
    ctx.lineTo(-10, 7);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }

  function startLivingCanvas(wrapper) {
    if (REDUCED) return;
    if (activeCanvas && document.body.contains(activeCanvas)) return;
    stopParticles();

    const cv = document.createElement('canvas');
    cv.className = 'sf2050-canvas';
    wrapper.insertBefore(cv, wrapper.firstChild);
    activeCanvas = cv;

    const ctx = cv.getContext('2d');
    const isMob = window.innerWidth < 768;
    const DUST_COUNT = isMob ? 24 : 50;
    const PLANE_COUNT = isMob ? 3 : 6;
    let W = 0, H = 0, mouse = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const dust = Array.from({ length: DUST_COUNT }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.55, vy: (Math.random() - 0.5) * 0.55 - 0.1,
      r: 1.6 + Math.random() * 2.4, gold: i % 2 === 0, phase: Math.random() * Math.PI * 2
    }));

    const planes = Array.from({ length: PLANE_COUNT }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: 0.75 + Math.random() * 0.9, vy: -0.25 - Math.random() * 0.35,
      scale: 0.85 + Math.random() * 0.45, wave: Math.random() * Math.PI * 2
    }));

    const onMove = e => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    window.addEventListener('resize', resize);
    if (!IS_TOUCH) {
      window.addEventListener('mousemove', onMove, { passive: true });
      window.addEventListener('mouseleave', onLeave);
    }

    let colors = getThemeColors();
    let frame = 0;

    function tick() {
      if (!document.body.contains(cv) || !wrapper.isConnected) {
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseleave', onLeave);
        stopParticles();
        return;
      }
      if (document.hidden) { canvasRaf = requestAnimationFrame(tick); return; }
      if (frame % 45 === 0) colors = getThemeColors();
      frame++;

      ctx.clearRect(0, 0, W, H);

      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        const baseY = H * (0.28 + w * 0.44);
        for (let x = 0; x <= W; x += 28) {
          const y = baseY + Math.sin(x * 0.004 + frame * 0.015 + w * 2) * 30;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w === 0 ? colors.gold : colors.primary;
        ctx.globalAlpha = 0.14;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        p.x += p.vx; p.y += p.vy; p.phase += 0.035;
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;

        if (!IS_TOUCH && mouse.x > 0) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) { p.x += (dx / dist) * 0.3; p.y += (dy / dist) * 0.3; }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? colors.gold : colors.primary;
        ctx.globalAlpha = 0.45 + Math.sin(p.phase) * 0.25;
        ctx.fill();

        for (let j = i + 1; j < dust.length; j++) {
          const q = dust[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < (isMob ? 95 : 135)) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = (p.gold || q.gold) ? colors.gold : colors.primary;
            ctx.globalAlpha = (1 - d / (isMob ? 95 : 135)) * 0.24;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (const pl of planes) {
        pl.wave += 0.035;
        pl.x += pl.vx;
        pl.y += pl.vy + Math.sin(pl.wave) * 0.38;
        if (pl.x > W + 30 || pl.y < -30) {
          pl.x = -25;
          pl.y = H * (0.22 + Math.random() * 0.72);
        }
        const ang = Math.atan2(pl.vy + Math.sin(pl.wave) * 0.38, pl.vx);
        drawPaperPlane(ctx, pl.x, pl.y, ang, pl.scale, colors.gold, 0.56);
      }

      ctx.globalAlpha = 1;
      canvasRaf = requestAnimationFrame(tick);
    }

    canvasRaf = requestAnimationFrame(tick);
  }

  /* ---------- 5. 3D TILT + HOOKS ---------- */
  function attach3DTilt(wrapper, card) {
    if (REDUCED || IS_TOUCH || card.dataset.sf2050Tilt === '1') return;
    card.dataset.sf2050Tilt = '1';
    let tRX = 0, tRY = 0, cRX = 0, cRY = 0, raf = 0;

    function anim() {
      if (!card.isConnected) { raf = 0; return; }
      cRX += (tRX - cRX) * 0.12;
      cRY += (tRY - cRY) * 0.12;
      if (!card.classList.contains('sf2050-error-shake')) {
        card.style.transform = `rotateX(${cRX.toFixed(2)}deg) rotateY(${cRY.toFixed(2)}deg)`;
      }
      if (Math.abs(tRX - cRX) > 0.02 || Math.abs(tRY - cRY) > 0.02) raf = requestAnimationFrame(anim);
      else raf = 0;
    }

    wrapper.addEventListener('mousemove', e => {
      if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        tRX = 0; tRY = 0;
      } else {
        const r = card.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / Math.max(1, r.width)) - 0.5;
        const ny = ((e.clientY - r.top) / Math.max(1, r.height)) - 0.5;
        tRY = Math.max(-5, Math.min(5, nx * 7));
        tRX = Math.max(-5, Math.min(5, -ny * 7));
      }
      if (!raf) raf = requestAnimationFrame(anim);
    }, { passive: true });

    wrapper.addEventListener('mouseleave', () => {
      tRX = 0; tRY = 0;
      if (!raf) raf = requestAnimationFrame(anim);
    });
  }

  function enhanceLoginScreen() {
    if (document.documentElement.classList.contains('saas-preboot-landing')) return;
    if (document.getElementById('saas-landing-page')) return;

    const wrapper = document.querySelector('.login-wrapper');
    const card = wrapper && wrapper.querySelector('.login-card');
    if (!wrapper || !card) {
      stopParticles();
      return;
    }

    injectStyles();
    wrapper.classList.add('sf2050-active');

    const brand = getSchoolBranding();
    syncSideStage(wrapper, brand);
    playSchoolBookIntro(brand, wrapper, false);
    startLivingCanvas(wrapper);
    attach3DTilt(wrapper, card);

    const themeWrap = document.querySelector('.login-theme-wrap');
    if (themeWrap && !themeWrap.querySelector('.sf2050-replay-btn') && !REDUCED) {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'sf2050-replay-btn';
      rb.textContent = '📖 Story';
      rb.onclick = () => playSchoolBookIntro(getSchoolBranding(), document.querySelector('.login-wrapper.sf2050-active'), true);
      themeWrap.appendChild(rb);
    }

    if (card.dataset.sf2050Enhanced === '1') return;
    card.dataset.sf2050Enhanced = '1';

    if (!card.querySelector('.sf2050-hud-corners')) {
      const hud = document.createElement('div');
      hud.className = 'sf2050-hud-corners';
      hud.innerHTML = '<span></span><span></span><span></span><span></span>';
      card.appendChild(hud);
    }

    const logoBox = card.firstElementChild;
    if (logoBox && !logoBox.classList.contains('sf2050-logo-stage')) {
      logoBox.classList.add('sf2050-logo-stage');
      logoBox.insertAdjacentHTML('afterbegin', '<span class="sf2050-orbit sf2050-orbit-1"></span><span class="sf2050-orbit sf2050-orbit-2"></span>');
    }

    const h2 = card.querySelector('h2');
    if (h2 && !card.querySelector('.sf2050-status-pill')) {
      const pill = document.createElement('div');
      pill.className = 'sf2050-status-pill';
      pill.innerHTML = `<span class="sf2050-status-dot"></span><span>@${escHtml(brand.slug)} • Smart Portal</span>`;
      h2.insertAdjacentElement('afterend', pill);
    }

    const loginBtn = card.querySelector('button[onclick*="doLogin"]');
    if (loginBtn) {
      loginBtn.classList.add('sf2050-login-btn');
      loginBtn.dataset.origHtml = loginBtn.innerHTML;
    }

    const curRole = document.getElementById('role')?.value || 'Admin';
    const pwWrap = document.getElementById('p')?.closest('.pw-wrap');
    if (pwWrap && curRole === 'Parent') {
      pwWrap.style.display = 'block';
      pwWrap.classList.add('sf2050-pw-collapsed');
    }
  }

  function hookGlobals() {
    if (!window.__sf2050RoleHooked && typeof window.setRole === 'function') {
      window.__sf2050RoleHooked = true;
      const _origSetRole = window.setRole;
      window.setRole = function (r) {
        _origSetRole.apply(this, arguments);
        const p = document.getElementById('p');
        const w = p && p.closest('.pw-wrap');
        if (w && document.querySelector('.login-wrapper.sf2050-active')) {
          w.style.display = 'block';
          p.style.display = 'block';
          if (r === 'Parent') {
            w.classList.add('sf2050-pw-collapsed');
            p.tabIndex = -1;
          } else {
            w.classList.remove('sf2050-pw-collapsed');
            p.tabIndex = 0;
          }
        }
        const ac = document.getElementById('card-' + r);
        if (ac) {
          ac.classList.remove('sf2050-role-pulse');
          void ac.offsetWidth;
          ac.classList.add('sf2050-role-pulse');
        }
      };
    }

    if (!window.__sf2050LoginHooked && typeof window.doLogin === 'function') {
      window.__sf2050LoginHooked = true;
      const _origDoLogin = window.doLogin;
      window.doLogin = async function () {
        const card = document.querySelector('.login-wrapper.sf2050-active .login-card');
        const btn = card && card.querySelector('.sf2050-login-btn');
        if (btn) {
          btn.disabled = true;
          btn.innerHTML = '<span class="sf2050-spinner"></span><span>Authenticating...</span>';
        }
        try {
          await _origDoLogin.apply(this, arguments);
          if (sessionStorage.getItem('token')) {
            const wr = document.querySelector('.login-wrapper.sf2050-active');
            if (wr) wr.classList.add('sf2050-success-warp');
          }
        } finally {
          const b = document.querySelector('.login-wrapper.sf2050-active .sf2050-login-btn');
          if (b && !sessionStorage.getItem('token')) {
            b.disabled = false;
            b.innerHTML = b.dataset.origHtml || 'Login to Portal';
          }
        }
      };
    }

    if (!window.__sf2050ToastHooked && typeof window.toast === 'function') {
      window.__sf2050ToastHooked = true;
      const _origToast = window.toast;
      window.toast = function (msg, type) {
        if (type === 'error') {
          const card = document.querySelector('.login-wrapper.sf2050-active .login-card');
          if (card) {
            card.style.transform = '';
            card.classList.remove('sf2050-error-shake');
            void card.offsetWidth;
            card.classList.add('sf2050-error-shake');
            setTimeout(() => card.classList.remove('sf2050-error-shake'), 650);
          }
        }
        return _origToast.apply(this, arguments);
      };
    }
  }

  let mutQueued = false;
  new MutationObserver(() => {
    if (mutQueued) return;
    mutQueued = true;
    requestAnimationFrame(() => {
      mutQueued = false;
      hookGlobals();
      enhanceLoginScreen();
    });
  }).observe(document.body, { childList: true, subtree: true });

  hookGlobals();
  enhanceLoginScreen();
})();