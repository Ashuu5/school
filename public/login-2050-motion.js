/* =====================================================================
   SCHOOLFIELD — UPLEVEL 3D SCHOOL BOOK INTRO + LIVING CAMPUS + 2050 LOGIN
   Luxury Cream + Gold + All 11 Themes (Zero Clutter, PC / Mobile / APK)
   ===================================================================== */
(function () {
  if (window.__sf2050UplevelLoaded) return;
  window.__sf2050UplevelLoaded = true;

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
html.saas-preboot-landing .sf2050-replay-btn { display: none !important; }

.login-wrapper.sf2050-active {
  position: relative;
  overflow: hidden;
  perspective: 1300px;
  background:
    radial-gradient(circle at 18% 15%, var(--theme-tint, #E1EFE4) 0%, transparent 48%),
    radial-gradient(circle at 85% 82%, rgba(200, 162, 74, 0.18) 0%, transparent 50%);
}

.sf2050-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

/* Soft Perspective Cream/Gold Horizon Grid */
.login-wrapper.sf2050-active::before {
  content: "";
  position: fixed;
  inset: -38% -20% 0 -20%;
  background-image:
    linear-gradient(to right, rgba(200, 162, 74, 0.09) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(200, 162, 74, 0.09) 1px, transparent 1px);
  background-size: 48px 48px;
  transform: perspective(680px) rotateX(64deg) translateY(18%);
  transform-origin: center bottom;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 72%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 72%);
  animation: sf2050GridDrift 16s linear infinite;
  pointer-events: none;
  z-index: 0;
}
@keyframes sf2050GridDrift { to { background-position: 0 48px; } }

/* Replay Story Pill beside Theme Switcher */
.sf2050-replay-btn {
  margin-left: 6px !important;
  padding: 5px 11px !important;
  font-size: 11.5px !important;
  border-radius: 50px !important;
  background: rgba(255, 253, 249, 0.88) !important;
  color: var(--theme-mid, #19472F) !important;
  border: 1.5px solid var(--gold-primary, #C8A24A) !important;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08) !important;
  text-shadow: none !important;
  width: auto !important;
}

/* ============ CINEMATIC 3D BOOK OPENING INTRO ============ */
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
    radial-gradient(circle at 50% 42%, var(--theme-tint, #E1EFE4) 0%, #F7F1E3 68%),
    #F7F1E3;
  cursor: pointer;
  transition: opacity 520ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.22, 1, 0.36, 1), filter 520ms ease;
}
#sf2050-book-intro.sf-intro-hide {
  opacity: 0;
  transform: scale(1.12);
  filter: blur(6px);
  pointer-events: none;
}

.sf-book-spotlight {
  position: absolute;
  width: min(500px, 90vw);
  height: min(500px, 90vw);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(229, 200, 120, 0.34) 0%, var(--theme-tint, rgba(225,239,228,0.4)) 42%, transparent 72%);
  filter: blur(22px);
  animation: sfSpotPulse 3s ease-in-out infinite;
  pointer-events: none;
}
@keyframes sfSpotPulse {
  0%, 100% { transform: scale(0.94); opacity: 0.78; }
  50% { transform: scale(1.08); opacity: 1; }
}

.sf-intro-stage {
  perspective: 2000px;
  width: 100%;
  height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.sf-3d-book {
  position: relative;
  width: 210px;
  height: 266px;
  transform-style: preserve-3d;
  animation: sfBookOpenShift 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.35s forwards;
}
@keyframes sfBookOpenShift {
  0% { transform: translateX(0) rotateX(16deg) rotateY(-8deg) scale(0.9); }
  100% { transform: translateX(105px) rotateX(7deg) rotateY(0deg) scale(1); }
}

/* Stacked Paper Thickness & Leather Base */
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
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  backface-visibility: hidden;
}

/* Ribbon Bookmark hanging out */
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
  animation: sfRibbonDrop 0.6s ease 0.9s forwards;
}
@keyframes sfRibbonDrop {
  from { transform: translateY(-10px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Opening Hardcover */
.sf-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
  z-index: 8;
  animation: sfCoverSwing 1.25s cubic-bezier(0.28, 0.94, 0.42, 1) 0.35s forwards;
}
@keyframes sfCoverSwing {
  0% { transform: rotateY(0deg); }
  100% { transform: rotateY(-175deg); }
}

.sf-cover-front,
.sf-cover-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  padding: 20px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.sf-cover-front {
  border-radius: 4px 18px 18px 4px;
  background:
    radial-gradient(circle at 30% 20%, rgba(255,255,255,0.16), transparent 55%),
    linear-gradient(155deg, var(--theme-light, #2D6D4B), var(--theme-deep, #0A1F14));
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

/* 3 Sequential Turning Pages */
.sf-flip-sheet {
  position: absolute;
  inset: 3px 3px 3px 0;
  transform-origin: left center;
  border-radius: 3px 15px 15px 3px;
  background: linear-gradient(90deg, #EFE5C9 0%, #FFFDF9 18%, #FAF4E4 100%);
  border: 1px solid rgba(200, 162, 74, 0.55);
  box-shadow: inset 6px 0 12px rgba(0,0,0,0.06);
  opacity: 0;
  backface-visibility: hidden;
  pointer-events: none;
}
.sf-flip-sheet.p1 { z-index: 7; animation: sfPageTurn 0.72s cubic-bezier(0.45, 0.05, 0.55, 0.95) 0.95s forwards; }
.sf-flip-sheet.p2 { z-index: 6; animation: sfPageTurn 0.72s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.28s forwards; }
.sf-flip-sheet.p3 { z-index: 5; animation: sfPageTurn 0.72s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.62s forwards; }
@keyframes sfPageTurn {
  0% { opacity: 0.98; transform: rotateY(0deg); }
  50% { box-shadow: -10px 8px 20px rgba(0,0,0,0.16); }
  100% { opacity: 0; transform: rotateY(-172deg); }
}

/* Reading Lines Highlight inside Open Book */
.sf-book-read-line {
  height: 5.5px;
  border-radius: 6px;
  background: #EAE0C8;
  margin-bottom: 6px;
  position: relative;
  overflow: hidden;
}
.sf-book-read-line::after {
  content: "";
  position: absolute;
  inset: 0;
  width: 0%;
  background: linear-gradient(90deg, var(--theme-light, #2D6D4B), var(--gold-primary, #C8A24A));
  animation: sfBookReadFill 0.55s ease forwards;
}
.sf-book-read-line.l1::after { animation-delay: 1.55s; }
.sf-book-read-line.l2::after { animation-delay: 1.85s; }
.sf-book-read-line.l3::after { animation-delay: 2.15s; }
@keyframes sfBookReadFill { to { width: 100%; } }

/* Graceful Kid & Paper Plane Silhouette Scene inside Right Page */
.sf-book-play-svg {
  width: 100%;
  height: 82px;
  display: block;
}
.sf-silhouette-kid { transform-origin: 42px 72px; animation: sfKidStride 1.2s ease-in-out infinite; }
.sf-silhouette-plane { animation: sfBookPlaneSoar 2.4s ease-in-out 0.9s infinite; }
.sf-silhouette-ball { transform-origin: 122px 66px; animation: sfBookBallBounce 1.1s cubic-bezier(0.3, 0.85, 0.4, 1) infinite; }
@keyframes sfKidStride {
  0%, 100% { transform: translateY(0) rotate(-1deg); }
  50% { transform: translateY(-5px) rotate(2deg); }
}
@keyframes sfBookPlaneSoar {
  0% { transform: translate(-18px, 14px) scale(0.85); opacity: 0; }
  25% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translate(34px, -22px) scale(1.08); opacity: 0; }
}
@keyframes sfBookBallBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-16px); }
}

.sf-intro-pill {
  margin-top: 28px;
  padding: 8px 20px;
  border-radius: 50px;
  background: rgba(255, 253, 249, 0.92);
  border: 1.5px solid var(--gold-primary, #C8A24A);
  color: var(--theme-mid, #19472F);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.4px;
  box-shadow: 0 10px 26px rgba(19, 52, 35, 0.12);
  animation: sf2050RiseIn 450ms ease 0.25s both;
}

@media (max-width: 600px) {
  .sf-intro-stage { height: 230px; }
  .sf-3d-book { width: 152px; height: 212px; }
  @keyframes sfBookOpenShift {
    0% { transform: translateX(0) rotateX(14deg) scale(0.9); }
    100% { transform: translateX(76px) rotateX(6deg) scale(1); }
  }
  .sf-book-right-base, .sf-cover-front, .sf-cover-back { padding: 12px 10px; }
  .sf-book-play-svg { height: 64px; }
}

/* ============ FIRST VERSION LUXURY 2050 HOLO-GLASS LOGIN CARD ============ */
.login-wrapper.sf2050-active .login-card {
  position: relative;
  z-index: 2;
  background: linear-gradient(155deg, rgba(255, 253, 249, 0.91) 0%, rgba(250, 245, 232, 0.84) 100%) !important;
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
  animation: sf2050CardWarp 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes sf2050CardWarp {
  0% { opacity: 0; transform: translateY(34px) scale(0.88) rotateX(8deg); filter: blur(8px); }
  100% { opacity: 1; transform: translateY(0) scale(1) rotateX(0deg); filter: blur(0); }
}

.login-wrapper.sf2050-active .login-card::before {
  content: "";
  position: absolute;
  left: -20%; right: -20%;
  height: 70px; top: -90px;
  background: linear-gradient(180deg, transparent, rgba(229, 200, 120, 0.20), rgba(255, 255, 255, 0.38), transparent);
  transform: skewY(-6deg);
  animation: sf2050ScanSweep 5.5s ease-in-out infinite;
  pointer-events: none;
  z-index: 1;
}
@keyframes sf2050ScanSweep {
  0%, 55% { top: -110px; opacity: 0; }
  65% { opacity: 1; }
  100% { top: 115%; opacity: 0; }
}

.sf2050-hud-corners {
  position: absolute;
  inset: 10px;
  pointer-events: none;
  z-index: 3;
}
.sf2050-hud-corners span {
  position: absolute;
  width: 16px; height: 16px;
  border-color: var(--gold-primary, #C8A24A);
  border-style: solid;
  opacity: 0;
  animation: sf2050HudIn 500ms cubic-bezier(0.22, 1, 0.36, 1) 240ms forwards;
}
.sf2050-hud-corners span:nth-child(1) { top: 0; left: 0; border-width: 2.5px 0 0 2.5px; border-top-left-radius: 8px; }
.sf2050-hud-corners span:nth-child(2) { top: 0; right: 0; border-width: 2.5px 2.5px 0 0; border-top-right-radius: 8px; }
.sf2050-hud-corners span:nth-child(3) { bottom: 0; left: 0; border-width: 0 0 2.5px 2.5px; border-bottom-left-radius: 8px; }
.sf2050-hud-corners span:nth-child(4) { bottom: 0; right: 0; border-width: 0 2.5px 2.5px 0; border-bottom-right-radius: 8px; }
@keyframes sf2050HudIn {
  from { opacity: 0; transform: scale(1.45); }
  to { opacity: 0.85; transform: scale(1); }
}

.sf2050-logo-stage {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 4px auto 8px;
  cursor: pointer;
  z-index: 4;
  animation: sf2050LogoFloat 4.2s ease-in-out infinite;
}
.sf2050-logo-stage img,
.sf2050-logo-stage > div:not(.sf2050-orbit) {
  position: relative; z-index: 2; margin: 0 !important;
  animation: sf2050PopSpring 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 120ms both;
}
.sf2050-orbit { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; }
.sf2050-orbit-1 {
  width: 106px; height: 106px;
  border: 1.5px dashed rgba(200, 162, 74, 0.72);
  border-top-color: var(--theme-bright, #357D57);
  animation: sf2050SpinCW 9s linear infinite;
}
.sf2050-orbit-2 {
  width: 118px; height: 118px;
  border: 1.5px solid transparent;
  border-left-color: var(--theme-light, #2D6D4B);
  border-right-color: var(--gold-soft, #E5C878);
  animation: sf2050SpinCCW 6s linear infinite;
}
@keyframes sf2050SpinCW { to { transform: rotate(360deg); } }
@keyframes sf2050SpinCCW { to { transform: rotate(-360deg); } }
@keyframes sf2050LogoFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}

.login-wrapper.sf2050-active .login-card h2 { animation: sf2050RiseIn 480ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both; }
.login-wrapper.sf2050-active .login-card h2::after { animation: sf2050LineExpand 650ms cubic-bezier(0.22, 1, 0.36, 1) 280ms both; }
@keyframes sf2050LineExpand {
  from { width: 0%; opacity: 0; }
  to { width: 70%; opacity: 1; }
}

.sf2050-status-pill {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 3px 12px; border-radius: 50px;
  background: var(--theme-tint, #E1EFE4);
  border: 1px solid rgba(200, 162, 74, 0.55);
  color: var(--theme-mid, #19472F);
  font-size: 10.5px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase;
  margin-bottom: 14px;
  animation: sf2050RiseIn 450ms cubic-bezier(0.22, 1, 0.36, 1) 220ms both;
}
.sf2050-status-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #10b981; box-shadow: 0 0 8px #10b981;
  animation: sf2050DotPulse 1.6s ease-in-out infinite;
}
@keyframes sf2050DotPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.45); opacity: 0.55; }
}

.login-wrapper.sf2050-active .role-card-round {
  position: relative; z-index: 4;
  transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 240ms ease, border-color 240ms ease !important;
}
.login-wrapper.sf2050-active #card-Admin { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 260ms both; }
.login-wrapper.sf2050-active #card-Teacher { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 330ms both; }
.login-wrapper.sf2050-active #card-Parent { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 400ms both; }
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
  animation: sf2050Ripple 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  pointer-events: none;
}
@keyframes sf2050Ripple {
  0% { transform: scale(0.88); opacity: 0.95; }
  100% { transform: scale(1.42); opacity: 0; }
}

.login-wrapper.sf2050-active #u,
.login-wrapper.sf2050-active .pw-wrap,
.login-wrapper.sf2050-active #sh-owner-support { position: relative; z-index: 4; }
.login-wrapper.sf2050-active #u { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 450ms both; }
.login-wrapper.sf2050-active .pw-wrap {
  max-height: 75px; opacity: 1; overflow: visible;
  transition: max-height 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, margin 300ms ease, transform 260ms ease;
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 510ms both;
}
.login-wrapper.sf2050-active .pw-wrap.sf2050-pw-collapsed {
  max-height: 0 !important; opacity: 0 !important; margin-bottom: 0 !important;
  transform: translateY(-8px) scale(0.97) !important; overflow: hidden !important; pointer-events: none !important;
}
.login-wrapper.sf2050-active .login-card input:focus { transform: translateY(-2px) scale(1.01); }

.login-wrapper.sf2050-active .sf2050-login-btn {
  position: relative; z-index: 4; overflow: hidden !important;
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 560ms both;
}
.login-wrapper.sf2050-active .sf2050-login-btn::after {
  content: ""; position: absolute; top: -30%; left: -65%;
  width: 45%; height: 160%;
  background: linear-gradient(110deg, transparent 20%, rgba(255, 255, 255, 0.48) 50%, transparent 80%);
  transform: skewX(-20deg);
  animation: sf2050BtnSheen 3.6s ease-in-out 1.2s infinite;
  pointer-events: none;
}
@keyframes sf2050BtnSheen {
  0%, 62% { left: -65%; }
  100% { left: 135%; }
}

.sf2050-spinner {
  width: 16px; height: 16px;
  border: 2.5px solid rgba(255, 255, 255, 0.35);
  border-top-color: #F5DF98;
  border-radius: 50%; display: inline-block;
  animation: sf2050SpinCW 0.65s linear infinite;
}

.login-wrapper.sf2050-active #sh-owner-support { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 620ms both; }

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
@keyframes sf2050WarpOut {
  to { opacity: 0; transform: scale(1.07) translateY(-14px); filter: blur(6px); }
}

@keyframes sf2050PopSpring {
  0% { opacity: 0; transform: scale(0.65) translateY(14px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes sf2050RiseIn {
  0% { opacity: 0; transform: translateY(16px); }
  100% { opacity: 1; transform: translateY(0); }
}

@media (max-width: 480px) {
  .sf2050-orbit-1 { width: 96px; height: 96px; }
  .sf2050-orbit-2 { width: 108px; height: 108px; }
}
@media (prefers-reduced-motion: reduce) {
  .login-wrapper.sf2050-active::before,
  .login-wrapper.sf2050-active .login-card::before,
  .sf2050-orbit, .sf2050-logo-stage, .sf2050-login-btn::after,
  .sf-3d-book, .sf-book-cover, .sf-flip-sheet, .sf-silhouette-kid,
  .sf-silhouette-plane, .sf-silhouette-ball { animation: none !important; }
  .sf2050-canvas { display: none !important; }
}
`;
    document.head.appendChild(st);
  }

  /* ---------- 2. CINEMATIC 3D BOOK INTRO (BOOK + READING + PLAY) ---------- */
  function playSchoolBookIntro(brand, forceReplay = false) {
    if (REDUCED) return;
    if (!forceReplay && window.__sfBookIntroPlayed) return;
    window.__sfBookIntroPlayed = true;
    document.getElementById('sf2050-book-intro')?.remove();

    const ov = document.createElement('div');
    ov.id = 'sf2050-book-intro';
    ov.innerHTML = `
      <div class="sf-book-spotlight"></div>
      <div class="sf-intro-stage">
        <div class="sf-3d-book">
          <div class="sf-book-ribbon"></div>
          <div class="sf-book-right-base">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #EAE0C8;padding-bottom:5px;">
              <span style="font-size:9.5px;font-weight:800;color:var(--theme-mid);letter-spacing:0.6px;text-transform:uppercase;">Read • Play • Grow</span>
              <span style="font-size:9px;font-weight:800;color:#9A7222;">@${escHtml(brand.slug)}</span>
            </div>

            <div style="margin:6px 0 4px;">
              <div class="sf-book-read-line l1" style="width:94%;"></div>
              <div class="sf-book-read-line l2" style="width:76%;"></div>
              <div class="sf-book-read-line l3" style="width:88%;"></div>
            </div>

            <svg class="sf-book-play-svg" viewBox="0 0 160 88" fill="none">
              <path d="M8 76 Q80 68 152 76" stroke="var(--gold-primary,#C8A24A)" stroke-width="1.6" stroke-dasharray="3 3"/>
              <!-- Graceful Paper Plane -->
              <g class="sf-silhouette-plane">
                <path d="M98 22 L124 12 L111 31 L106 25 Z" fill="var(--gold-soft,#E5C878)" stroke="var(--theme-dark,#133423)" stroke-width="1.2"/>
                <path d="M82 32 Q92 26 98 24" stroke="var(--gold-primary,#C8A24A)" stroke-width="1.2" stroke-dasharray="2 3"/>
              </g>
              <!-- Running / Playing Student Silhouette -->
              <g class="sf-silhouette-kid">
                <circle cx="44" cy="24" r="7.5" fill="var(--theme-mid,#19472F)"/>
                <path d="M40 33 C36 38, 35 48, 37 54 L49 54 C51 47, 50 38, 46 33 Z" fill="var(--theme-light,#2D6D4B)"/>
                <!-- Backpack -->
                <rect x="30" y="35" width="7" height="14" rx="3.5" fill="var(--gold-primary,#C8A24A)"/>
                <!-- Arms -->
                <path d="M47 36 L60 28" stroke="var(--theme-mid,#19472F)" stroke-width="4" stroke-linecap="round"/>
                <path d="M37 37 L27 45" stroke="var(--theme-mid,#19472F)" stroke-width="3.8" stroke-linecap="round"/>
                <!-- Running Legs -->
                <path d="M41 53 L33 68" stroke="var(--theme-dark,#133423)" stroke-width="4.2" stroke-linecap="round"/>
                <path d="M47 53 L58 65" stroke="var(--theme-dark,#133423)" stroke-width="4.2" stroke-linecap="round"/>
              </g>
              <!-- Bouncing Ball -->
              <g class="sf-silhouette-ball">
                <circle cx="122" cy="64" r="7" fill="var(--gold-soft,#E5C878)" stroke="var(--theme-dark,#133423)" stroke-width="1.4"/>
              </g>
            </svg>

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
              <div style="margin-top:8px;padding:3px 12px;border-radius:20px;background:rgba(255,255,255,0.14);border:1px solid rgba(229,200,120,0.65);font-size:10px;font-weight:700;letter-spacing:0.6px;">@${escHtml(brand.slug)}</div>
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
      setTimeout(() => ov.remove(), 520);
    };
    ov.addEventListener('click', close);
    setTimeout(close, 3000);
  }

  /* ---------- 3. LIVING CAMPUS CANVAS (SOARING PAPER PLANES + BOOKS + QUANTUM DUST) ---------- */
  let canvasRaf = 0;
  let activeCanvas = null;

  function stopCanvas() {
    if (canvasRaf) { cancelAnimationFrame(canvasRaf); canvasRaf = 0; }
    if (activeCanvas && activeCanvas.parentNode) activeCanvas.remove();
    activeCanvas = null;
  }

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      primary: (cs.getPropertyValue('--theme-bright') || '#357D57').trim(),
      mid: (cs.getPropertyValue('--theme-mid') || '#19472F').trim(),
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
    ctx.moveTo(14, 0);
    ctx.lineTo(-10, -7);
    ctx.lineTo(-5, 0);
    ctx.lineTo(-10, 7);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  function drawMiniOpenBook(ctx, x, y, rot, scale, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.quadraticCurveTo(-7, -8, -12, -5);
    ctx.lineTo(-12, 6);
    ctx.quadraticCurveTo(-7, 3, 0, 6);
    ctx.quadraticCurveTo(7, 3, 12, 6);
    ctx.lineTo(12, -5);
    ctx.quadraticCurveTo(7, -8, 0, -5);
    ctx.moveTo(0, -5);
    ctx.lineTo(0, 6);
    ctx.stroke();
    ctx.restore();
  }

  function startLivingCanvas(wrapper) {
    if (REDUCED) return;
    if (activeCanvas && document.body.contains(activeCanvas)) return;
    stopCanvas();

    const cv = document.createElement('canvas');
    cv.className = 'sf2050-canvas';
    wrapper.insertBefore(cv, wrapper.firstChild);
    activeCanvas = cv;

    const ctx = cv.getContext('2d');
    const isMob = window.innerWidth < 768;
    const DUST_COUNT = isMob ? 20 : 38;
    const PLANE_COUNT = isMob ? 3 : 6;
    const BOOK_COUNT = isMob ? 3 : 5;
    let W = 0, H = 0, mouse = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const dust = Array.from({ length: DUST_COUNT }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.48, vy: (Math.random() - 0.5) * 0.48 - 0.1,
      r: 1.3 + Math.random() * 2, gold: i % 3 === 0, phase: Math.random() * Math.PI * 2
    }));

    const planes = Array.from({ length: PLANE_COUNT }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: 0.7 + Math.random() * 0.9, vy: -0.25 - Math.random() * 0.35,
      scale: 0.8 + Math.random() * 0.45, wave: Math.random() * Math.PI * 2
    }));

    const books = Array.from({ length: BOOK_COUNT }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vy: -0.18 - Math.random() * 0.22, rot: (Math.random() - 0.5) * 0.35,
      scale: 0.85 + Math.random() * 0.45, phase: Math.random() * Math.PI * 2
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
        stopCanvas();
        return;
      }
      if (document.hidden) { canvasRaf = requestAnimationFrame(tick); return; }
      if (frame % 45 === 0) colors = getThemeColors();
      frame++;

      ctx.clearRect(0, 0, W, H);

      // Dust + neural links
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        p.x += p.vx; p.y += p.vy; p.phase += 0.03;
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;

        if (!IS_TOUCH && mouse.x > 0) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) { p.x += (dx / dist) * 0.25; p.y += (dy / dist) * 0.25; }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? colors.gold : colors.primary;
        ctx.globalAlpha = 0.34 + Math.sin(p.phase) * 0.22;
        ctx.fill();

        for (let j = i + 1; j < dust.length; j++) {
          const q = dust[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < (isMob ? 85 : 120)) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = (p.gold || q.gold) ? colors.soft : colors.primary;
            ctx.globalAlpha = (1 - d / (isMob ? 85 : 120)) * 0.18;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Floating subtle open books
      for (const b of books) {
        b.y += b.vy; b.phase += 0.02;
        const bx = b.x + Math.sin(b.phase) * 14;
        if (b.y < -25) { b.y = H + 25; b.x = Math.random() * W; }
        drawMiniOpenBook(ctx, bx, b.y, b.rot + Math.sin(b.phase) * 0.08, b.scale, colors.mid, 0.20);
      }

      // Soaring paper airplanes
      for (const pl of planes) {
        pl.wave += 0.035;
        pl.x += pl.vx;
        pl.y += pl.vy + Math.sin(pl.wave) * 0.35;
        if (pl.x > W + 30 || pl.y < -30) {
          pl.x = -25;
          pl.y = H * (0.25 + Math.random() * 0.7);
        }
        const ang = Math.atan2(pl.vy + Math.sin(pl.wave) * 0.35, pl.vx);
        drawPaperPlane(ctx, pl.x, pl.y, ang, pl.scale, colors.gold, 0.42);
      }

      ctx.globalAlpha = 1;
      canvasRaf = requestAnimationFrame(tick);
    }

    canvasRaf = requestAnimationFrame(tick);
  }

  /* ---------- 4. 3D TILT + REPLAY BUTTON + HOOKS ---------- */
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
      stopCanvas();
      return;
    }

    injectStyles();
    wrapper.classList.add('sf2050-active');

    const brand = getSchoolBranding();
    playSchoolBookIntro(brand, false);
    startLivingCanvas(wrapper);
    attach3DTilt(wrapper, card);

    const themeWrap = document.querySelector('.login-theme-wrap');
    if (themeWrap && !themeWrap.querySelector('.sf2050-replay-btn') && !REDUCED) {
      const rb = document.createElement('button');
      rb.type = 'button';
      rb.className = 'sf2050-replay-btn';
      rb.textContent = '📖 Story';
      rb.onclick = () => playSchoolBookIntro(getSchoolBranding(), true);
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