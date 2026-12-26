/* =====================================================================
   SCHOOLFIELD — LUXURY 3D SCHOOL BOOK + KID PLAY + 2050 LOGIN MOTION
   Single self-contained file (Cream + Gold + All 11 Themes + PC/Mobile/APK)
   ===================================================================== */
(function () {
  if (window.__sf2050StoryLoaded) return;
  window.__sf2050StoryLoaded = true;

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

  /* ---------- 1. INJECT SCOPED LUXURY STORY & 2050 CSS ---------- */
  function injectStyles() {
    if (document.getElementById('sf2050-login-style')) return;
    const st = document.createElement('style');
    st.id = 'sf2050-login-style';
    st.textContent = `
html.saas-preboot-landing .sf2050-canvas,
html.saas-preboot-landing .sf2050-story-wings,
html.saas-preboot-landing #sf2050-book-intro { display: none !important; }

.login-wrapper.sf2050-active {
  position: relative;
  overflow-x: hidden;
  perspective: 1250px;
  flex-direction: column;
  gap: 16px;
  background:
    radial-gradient(circle at 15% 15%, var(--theme-tint, #E1EFE4) 0%, transparent 46%),
    radial-gradient(circle at 86% 84%, rgba(200, 162, 74, 0.18) 0%, transparent 50%);
}

.sf2050-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

/* Soft Perspective Cream/Gold Grid Floor */
.login-wrapper.sf2050-active::before {
  content: "";
  position: fixed;
  inset: -35% -20% 0 -20%;
  background-image:
    linear-gradient(to right, rgba(200, 162, 74, 0.10) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(200, 162, 74, 0.10) 1px, transparent 1px);
  background-size: 46px 46px;
  transform: perspective(650px) rotateX(62deg) translateY(18%);
  transform-origin: center bottom;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 70%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 70%);
  animation: sf2050GridDrift 15s linear infinite;
  pointer-events: none;
  z-index: 0;
}
@keyframes sf2050GridDrift { to { background-position: 0 46px; } }

/* ============ 3D BOOK OPENING INTRO OVERLAY ============ */
#sf2050-book-intro {
  position: fixed;
  inset: 0;
  z-index: 999998;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background:
    radial-gradient(circle at 50% 42%, var(--theme-tint, #E1EFE4) 0%, #F7F1E3 68%),
    #F7F1E3;
  cursor: pointer;
  transition: opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 480ms cubic-bezier(0.22, 1, 0.36, 1);
}
#sf2050-book-intro.sf-intro-hide {
  opacity: 0;
  transform: scale(1.06);
  pointer-events: none;
}

.sf-intro-stage {
  perspective: 1800px;
  width: min(350px, 84vw);
  height: 230px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sf-3d-book {
  position: relative;
  width: 175px;
  height: 220px;
  transform-style: preserve-3d;
  transform: translateX(0);
  animation: sfBookCenterSlide 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.25s forwards;
}
@keyframes sfBookCenterSlide {
  0% { transform: translateX(0) rotateX(12deg) scale(0.92); }
  100% { transform: translateX(85px) rotateX(6deg) scale(1); }
}

.sf-book-right-base {
  position: absolute;
  inset: 0;
  border-radius: 4px 16px 16px 4px;
  background: linear-gradient(145deg, #FFFDF9 0%, #FAF3E0 100%);
  border: 2px solid var(--gold-primary, #C8A24A);
  box-shadow: 0 22px 48px rgba(19, 52, 35, 0.24), inset 10px 0 18px rgba(200, 162, 74, 0.16);
  padding: 16px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  backface-visibility: hidden;
}

.sf-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
  z-index: 5;
  animation: sfCoverOpen 1.15s cubic-bezier(0.32, 0.95, 0.45, 1) 0.25s forwards;
}
@keyframes sfCoverOpen {
  0% { transform: rotateY(0deg); }
  100% { transform: rotateY(-174deg); }
}

.sf-cover-front,
.sf-cover-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 4px 16px 16px 4px;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.sf-cover-front {
  background: linear-gradient(155deg, var(--theme-light, #2D6D4B), var(--theme-dark, #133423));
  border: 2.5px solid var(--gold-soft, #E5C878);
  color: #FBF7EE;
  box-shadow: 0 20px 44px var(--theme-shadow, rgba(14,43,28,0.35));
}
.sf-cover-back {
  transform: rotateY(180deg);
  border-radius: 16px 4px 4px 16px;
  background: linear-gradient(145deg, #FFFDF9, #F5EEDD);
  border: 2px solid var(--gold-primary, #C8A24A);
  box-shadow: inset -12px 0 20px rgba(200, 162, 74, 0.16);
  color: var(--theme-text, #153324);
}

.sf-intro-flip-leaf {
  position: absolute;
  inset: 4px 4px 4px 0;
  transform-origin: left center;
  border-radius: 3px 14px 14px 3px;
  background: linear-gradient(90deg, #F3EAD3, #FFFDF9 20%);
  border: 1px solid rgba(200, 162, 74, 0.45);
  z-index: 4;
  opacity: 0;
  animation: sfIntroLeafFlip 0.85s ease-in-out 0.95s forwards;
}
@keyframes sfIntroLeafFlip {
  0% { opacity: 1; transform: rotateY(0deg); }
  100% { opacity: 0; transform: rotateY(-165deg); }
}

.sf-read-line {
  height: 6px;
  border-radius: 6px;
  background: #EAE0C8;
  margin-bottom: 7px;
  overflow: hidden;
  position: relative;
}
.sf-read-line::after {
  content: "";
  position: absolute;
  inset: 0;
  width: 0%;
  background: linear-gradient(90deg, var(--theme-light, #2D6D4B), var(--gold-primary, #C8A24A));
  animation: sfReadSweep 0.65s ease forwards;
}
.sf-read-line.l1::after { animation-delay: 0.75s; }
.sf-read-line.l2::after { animation-delay: 0.95s; }
.sf-read-line.l3::after { animation-delay: 1.15s; }
@keyframes sfReadSweep { to { width: 100%; } }

.sf-intro-caption {
  margin-top: 22px;
  padding: 7px 18px;
  border-radius: 50px;
  background: rgba(255, 253, 248, 0.9);
  border: 1.5px solid var(--gold-primary, #C8A24A);
  color: var(--theme-mid, #19472F);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.08);
  animation: sf2050RiseIn 450ms ease 0.2s both;
}

/* ============ LIVE STORY WINGS (OPEN READING BOOK + KID PLAYING) ============ */
.sf2050-story-wings {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  width: 100%;
  max-width: 430px;
  z-index: 2;
  pointer-events: none;
  animation: sf2050RiseIn 600ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
}

.sf-wing-card {
  position: relative;
  background: linear-gradient(155deg, rgba(255, 253, 249, 0.88), rgba(250, 244, 228, 0.76));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1.5px solid rgba(200, 162, 74, 0.52);
  border-radius: 20px;
  padding: 12px 14px;
  box-shadow: 0 14px 32px rgba(19, 52, 35, 0.10), inset 0 1px 1px #fff;
  flex: 1;
  min-width: 0;
}

@media (min-width: 1060px) {
  .sf2050-story-wings {
    position: fixed;
    inset: 0;
    max-width: none;
    pointer-events: none;
    display: block;
  }
  .sf-wing-book {
    position: fixed;
    left: clamp(20px, 4vw, 68px);
    top: 50%;
    transform: translateY(-50%);
    width: clamp(220px, 21vw, 275px);
    padding: 18px 16px;
    animation: sfWingFloatL 5s ease-in-out infinite;
  }
  .sf-wing-kid {
    position: fixed;
    right: clamp(20px, 4vw, 68px);
    top: 50%;
    transform: translateY(-50%);
    width: clamp(210px, 20vw, 265px);
    padding: 18px 16px;
    animation: sfWingFloatR 5.4s ease-in-out infinite;
  }
}
@keyframes sfWingFloatL {
  0%, 100% { transform: translateY(-50%); }
  50% { transform: translateY(calc(-50% - 10px)); }
}
@keyframes sfWingFloatR {
  0%, 100% { transform: translateY(-50%); }
  50% { transform: translateY(calc(-50% + 10px)); }
}

/* Mini Animated Open Reading Book Widget */
.sf-live-book {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  perspective: 900px;
  background: var(--theme-dark, #133423);
  padding: 4px;
  border-radius: 10px;
  border: 1.5px solid var(--gold-primary, #C8A24A);
  box-shadow: 0 8px 18px rgba(0,0,0,0.14);
}
.sf-lb-page {
  background: linear-gradient(180deg, #FFFDF9, #F8F1DE);
  border-radius: 6px;
  padding: 7px 6px;
  min-height: 76px;
  position: relative;
  overflow: hidden;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.sf-lb-flip {
  position: absolute;
  top: 4px; bottom: 4px; right: 4px;
  width: calc(50% - 5px);
  transform-origin: left center;
  background: linear-gradient(90deg, #EFE5CB, #FFFDF9 30%);
  border: 1px solid rgba(200, 162, 74, 0.55);
  border-radius: 4px 6px 6px 4px;
  animation: sfLivePageFlip 3.4s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}
@keyframes sfLivePageFlip {
  0%, 30% { transform: rotateY(0deg); opacity: 0; }
  35% { opacity: 1; }
  75% { transform: rotateY(-172deg); opacity: 0.95; }
  85%, 100% { transform: rotateY(-175deg); opacity: 0; }
}
.sf-lb-scan {
  height: 4px;
  border-radius: 4px;
  background: #E5DCC4;
  margin: 4px 0;
  position: relative;
  overflow: hidden;
}
.sf-lb-scan::after {
  content: "";
  position: absolute;
  inset: 0;
  width: 45%;
  background: linear-gradient(90deg, transparent, var(--theme-light, #2D6D4B), var(--gold-primary, #C8A24A), transparent);
  animation: sfScanLine 2.1s ease-in-out infinite;
}
.sf-lb-scan.d2::after { animation-delay: 0.5s; }
.sf-lb-scan.d3::after { animation-delay: 1s; }
@keyframes sfScanLine {
  0% { left: -45%; }
  100% { left: 105%; }
}

/* Playing Student SVG Animations */
.sf-kid-stage {
  position: relative;
  height: 86px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible;
}
.sf-kid-body { transform-origin: center bottom; animation: sfKidBounce 1.5s ease-in-out infinite; }
.sf-kid-arm { transform-origin: 42px 54px; animation: sfKidWave 1.1s ease-in-out infinite alternate; }
.sf-kid-ball { transform-origin: 86px 70px; animation: sfBallJump 1.5s cubic-bezier(0.3, 0.8, 0.4, 1) infinite; }
.sf-kid-plane { animation: sfPlaneFly 3.6s ease-in-out infinite; }
.sf-float-sym {
  position: absolute;
  font-weight: 800;
  font-size: 11px;
  color: var(--theme-mid, #19472F);
  background: rgba(255,255,255,0.85);
  border: 1px solid var(--gold-primary, #C8A24A);
  padding: 1px 6px;
  border-radius: 20px;
  animation: sfSymFloat 2.8s ease-in-out infinite;
}
@keyframes sfKidBounce {
  0%, 100% { transform: translateY(0) scaleY(1); }
  50% { transform: translateY(-7px) scaleY(1.03); }
}
@keyframes sfKidWave {
  0% { transform: rotate(-12deg); }
  100% { transform: rotate(22deg); }
}
@keyframes sfBallJump {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-22px) rotate(180deg); }
}
@keyframes sfPlaneFly {
  0% { transform: translate(-18px, 6px) rotate(-8deg); opacity: 0; }
  25% { opacity: 1; }
  75% { opacity: 1; }
  100% { transform: translate(22px, -18px) rotate(6deg); opacity: 0; }
}
@keyframes sfSymFloat {
  0%, 100% { transform: translateY(0); opacity: 0.75; }
  50% { transform: translateY(-6px); opacity: 1; }
}

/* ============ FIRST VERSION LUXURY 2050 LOGIN CARD ============ */
.login-wrapper.sf2050-active .login-card {
  position: relative;
  z-index: 3;
  background: linear-gradient(155deg, rgba(255, 253, 249, 0.92) 0%, rgba(250, 245, 232, 0.86) 100%) !important;
  backdrop-filter: blur(18px) saturate(165%);
  -webkit-backdrop-filter: blur(18px) saturate(165%);
  border: 1.5px solid rgba(200, 162, 74, 0.62) !important;
  box-shadow:
    0 28px 65px rgba(10, 25, 18, 0.20),
    0 0 38px var(--theme-glow, rgba(53, 125, 87, 0.24)),
    inset 0 1px 1px rgba(255, 255, 255, 0.95) !important;
  transform-style: preserve-3d;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease;
  overflow: hidden;
  animation: sf2050CardWarp 700ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes sf2050CardWarp {
  0% { opacity: 0; transform: translateY(32px) scale(0.90) rotateX(6deg); filter: blur(6px); }
  100% { opacity: 1; transform: translateY(0) scale(1) rotateX(0deg); filter: blur(0); }
}

.login-wrapper.sf2050-active .login-card::before {
  content: "";
  position: absolute;
  left: -20%; right: -20%;
  height: 70px; top: -90px;
  background: linear-gradient(180deg, transparent, rgba(229, 200, 120, 0.22), rgba(255, 255, 255, 0.42), transparent);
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

/* Orbital Gyroscope Logo */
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
  position: relative;
  z-index: 2;
  margin: 0 !important;
  animation: sf2050PopSpring 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 120ms both;
}
.sf2050-orbit {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.sf2050-orbit-1 {
  width: 106px; height: 106px;
  border: 1.5px dashed rgba(200, 162, 74, 0.78);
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
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 12px;
  border-radius: 50px;
  background: var(--theme-tint, #E1EFE4);
  border: 1px solid rgba(200, 162, 74, 0.6);
  color: var(--theme-mid, #19472F);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.7px;
  text-transform: uppercase;
  margin-bottom: 14px;
  animation: sf2050RiseIn 450ms cubic-bezier(0.22, 1, 0.36, 1) 220ms both;
}
.sf2050-status-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
  animation: sf2050DotPulse 1.6s ease-in-out infinite;
}
@keyframes sf2050DotPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.45); opacity: 0.55; }
}

/* Role Cards + Shockwave */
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
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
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
  content: "";
  position: absolute;
  top: -30%; left: -65%;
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
  border-radius: 50%;
  display: inline-block;
  animation: sf2050SpinCW 0.65s linear infinite;
}

.login-wrapper.sf2050-active #sh-owner-support { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 620ms both; }

.login-card.sf2050-error-shake {
  animation: sf2050Shake 460ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both !important;
  border-color: #ef4444 !important;
  box-shadow: 0 20px 50px rgba(239, 68, 68, 0.30), 0 0 25px rgba(239, 68, 68, 0.42) !important;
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

@media (max-width: 1059px) {
  .login-wrapper.sf2050-active { padding-top: 60px !important; }
  .sf-wing-card { padding: 10px; border-radius: 16px; }
  .sf-lb-page { min-height: 62px; padding: 5px 4px; }
  .sf-kid-stage { height: 70px; }
}
@media (max-width: 480px) {
  .sf2050-orbit-1 { width: 96px; height: 96px; }
  .sf2050-orbit-2 { width: 108px; height: 108px; }
  .sf2050-story-wings { gap: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .login-wrapper.sf2050-active::before,
  .login-wrapper.sf2050-active::after,
  .login-wrapper.sf2050-active .login-card::before,
  .sf2050-orbit, .sf2050-logo-stage, .sf2050-login-btn::after,
  .sf-wing-book, .sf-wing-kid, .sf-lb-flip, .sf-lb-scan::after,
  .sf-kid-body, .sf-kid-arm, .sf-kid-ball, .sf-kid-plane, .sf-float-sym { animation: none !important; }
  .sf2050-canvas { display: none !important; }
}
`;
    document.head.appendChild(st);
  }

  /* ---------- 2. 3D OPENING SCHOOL BOOK INTRO ---------- */
  function playSchoolBookIntro(brand) {
    if (REDUCED || window.__sfBookIntroPlayed) return;
    window.__sfBookIntroPlayed = true;
    document.getElementById('sf2050-book-intro')?.remove();

    const ov = document.createElement('div');
    ov.id = 'sf2050-book-intro';
    ov.innerHTML = `
      <div class="sf-intro-stage">
        <div class="sf-3d-book">
          <div class="sf-book-right-base">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #EAE0C8;padding-bottom:5px;">
              <b style="font-size:10px;color:var(--theme-mid);text-transform:uppercase;letter-spacing:0.5px;">📖 Learning &amp; Play</b>
              <span style="font-size:9.5px;font-weight:700;color:#9A7222;">@${escHtml(brand.slug)}</span>
            </div>
            <div style="margin:6px 0;">
              <div class="sf-read-line l1" style="width:94%;"></div>
              <div class="sf-read-line l2" style="width:82%;"></div>
              <div class="sf-read-line l3" style="width:88%;"></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;color:var(--theme-mid);">
              <span>🎓 Smart Campus</span>
              <span>✨📖⚽</span>
            </div>
          </div>
          <div class="sf-intro-flip-leaf"></div>
          <div class="sf-book-cover">
            <div class="sf-cover-front">
              ${brand.logo
                ? `<img src="${escHtml(brand.logo)}" style="width:54px;height:54px;object-fit:contain;background:#fff;border-radius:50%;padding:4px;border:2px solid #E5C878;margin-bottom:8px;">`
                : `<div style="font-size:34px;margin-bottom:6px;">🏫</div>`}
              <div style="font-size:13px;font-weight:800;color:#F5DF98;line-height:1.25;">${escHtml(brand.name)}</div>
              <div style="margin-top:6px;padding:2px 10px;border-radius:20px;background:rgba(255,255,255,0.14);border:1px solid rgba(229,200,120,0.6);font-size:10px;font-weight:700;">@${escHtml(brand.slug)}</div>
            </div>
            <div class="sf-cover-back">
              ${brand.logo
                ? `<img src="${escHtml(brand.logo)}" style="width:46px;height:46px;object-fit:contain;border-radius:50%;border:1.5px solid #C8A24A;padding:3px;background:#fff;margin-bottom:6px;">`
                : `<div style="font-size:28px;margin-bottom:4px;">📚</div>`}
              <b style="font-size:12px;color:var(--theme-mid);line-height:1.25;">${escHtml(brand.name)}</b>
              <small style="font-size:9.5px;color:var(--theme-muted);margin-top:4px;">Portal ID: <b>${escHtml(brand.slug)}</b></small>
              <span style="margin-top:8px;font-size:10px;font-weight:800;color:#9A7222;">★ OFFICIAL PORTAL ★</span>
            </div>
          </div>
        </div>
      </div>
      <div class="sf-intro-caption">📖 Opening ${escHtml(brand.name)} (@${escHtml(brand.slug)}) • Tap to Enter</div>
    `;
    document.body.appendChild(ov);

    const close = () => {
      if (!ov.isConnected || ov.classList.contains('sf-intro-hide')) return;
      ov.classList.add('sf-intro-hide');
      setTimeout(() => ov.remove(), 500);
    };
    ov.addEventListener('click', close);
    setTimeout(close, 2350);
  }

  /* ---------- 3. BUILD ANIMATED READING BOOK & PLAYING KID WINGS ---------- */
  function syncStoryWings(wrapper, brand) {
    let wings = wrapper.querySelector('.sf2050-story-wings');
    if (!wings) {
      wings = document.createElement('div');
      wings.className = 'sf2050-story-wings';
      wrapper.insertBefore(wings, wrapper.querySelector('.login-card'));
    }
    const sig = `${brand.name}|${brand.slug}|${brand.logo ? 1 : 0}`;
    if (wings.dataset.sig === sig) return;
    wings.dataset.sig = sig;

    wings.innerHTML = `
      <div class="sf-wing-card sf-wing-book">
        <div style="font-size:10.5px;font-weight:800;color:var(--theme-mid);margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;">
          <span>📖 Smart Book</span>
          <span style="color:#9A7222;">@${escHtml(brand.slug)}</span>
        </div>
        <div class="sf-live-book">
          <div class="sf-lb-page">
            ${brand.logo
              ? `<img src="${escHtml(brand.logo)}" style="width:24px;height:24px;object-fit:contain;margin:0 auto 3px;border-radius:50%;border:1px solid #C8A24A;background:#fff;padding:1px;">`
              : `<div style="font-size:15px;line-height:1;margin-bottom:2px;">🏫</div>`}
            <b style="font-size:9px;color:var(--theme-text);line-height:1.15;display:block;overflow:hidden;text-overflow:ellipsis;">${escHtml(brand.name)}</b>
            <small style="font-size:8px;color:#9A7222;font-weight:700;margin-top:2px;">${escHtml(brand.slug)}</small>
          </div>
          <div class="sf-lb-page">
            <div style="font-size:8.5px;font-weight:800;color:var(--theme-mid);margin-bottom:3px;">✨ Reading</div>
            <div class="sf-lb-scan"></div>
            <div class="sf-lb-scan d2" style="width:82%;"></div>
            <div class="sf-lb-scan d3" style="width:90%;"></div>
          </div>
          <div class="sf-lb-flip"></div>
        </div>
      </div>

      <div class="sf-wing-card sf-wing-kid">
        <div style="font-size:10.5px;font-weight:800;color:var(--theme-mid);margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;">
          <span>🎒 Play &amp; Learn</span>
          <span>🌟</span>
        </div>
        <div class="sf-kid-stage">
          <span class="sf-float-sym" style="left:4px;top:4px;animation-delay:0s;">ABC</span>
          <span class="sf-float-sym" style="right:6px;top:2px;animation-delay:0.8s;">123</span>
          <svg width="118" height="84" viewBox="0 0 118 84" fill="none">
            <g class="sf-kid-plane">
              <path d="M84 18 L108 10 L96 27 L91 21 Z" fill="var(--gold-soft,#E5C878)" stroke="var(--theme-mid,#19472F)" stroke-width="1.3"/>
            </g>
            <g class="sf-kid-body">
              <ellipse cx="52" cy="79" rx="18" ry="3.5" fill="rgba(25,71,47,0.14)"/>
              <rect x="44" y="61" width="6" height="15" rx="3" fill="var(--theme-dark,#133423)"/>
              <rect x="54" y="61" width="6" height="15" rx="3" fill="var(--theme-dark,#133423)"/>
              <rect x="42" y="42" width="20" height="22" rx="8" fill="var(--theme-light,#2D6D4B)" stroke="var(--gold-primary,#C8A24A)" stroke-width="1.5"/>
              <path d="M43 49 L31 44" stroke="var(--theme-light,#2D6D4B)" stroke-width="5.5" stroke-linecap="round"/>
              <g class="sf-kid-arm">
                <path d="M61 48 L74 37" stroke="var(--theme-light,#2D6D4B)" stroke-width="5.5" stroke-linecap="round"/>
                <circle cx="75" cy="36" r="3.5" fill="#F6C89F"/>
              </g>
              <circle cx="52" cy="30" r="11" fill="#F6C89F" stroke="var(--theme-dark,#133423)" stroke-width="1.4"/>
              <path d="M41 28 C42 18, 62 18, 63 28 C58 23, 46 23, 41 28 Z" fill="var(--theme-deep,#0A1F14)"/>
              <circle cx="48.5" cy="30" r="1.4" fill="#0F172A"/>
              <circle cx="55.5" cy="30" r="1.4" fill="#0F172A"/>
              <path d="M48.5 34 Q52 37.5 55.5 34" stroke="#9A3412" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            </g>
            <g class="sf-kid-ball">
              <circle cx="92" cy="66" r="8.5" fill="#FFFDF8" stroke="var(--theme-mid,#19472F)" stroke-width="1.6"/>
              <path d="M86 62 Q92 66 98 62 M87 71 Q92 67 97 71" stroke="var(--gold-primary,#C8A24A)" stroke-width="1.4" fill="none"/>
            </g>
          </svg>
        </div>
      </div>
    `;
  }

  /* ---------- 4. QUANTUM PARTICLE CANVAS ---------- */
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

  function startParticles(wrapper) {
    if (REDUCED) return;
    if (activeCanvas && document.body.contains(activeCanvas)) return;
    stopParticles();

    const cv = document.createElement('canvas');
    cv.className = 'sf2050-canvas';
    wrapper.insertBefore(cv, wrapper.firstChild);
    activeCanvas = cv;

    const ctx = cv.getContext('2d');
    const isMob = window.innerWidth < 768;
    const COUNT = isMob ? 22 : 40;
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

    const pts = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5 - 0.1,
      r: 1.4 + Math.random() * 2.1,
      gold: i % 3 === 0,
      phase: Math.random() * Math.PI * 2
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
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy; p.phase += 0.03;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;

        if (!IS_TOUCH && mouse.x > 0) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) { p.x += (dx / dist) * 0.25; p.y += (dy / dist) * 0.25; }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? colors.gold : colors.primary;
        ctx.globalAlpha = 0.35 + Math.sin(p.phase) * 0.22;
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < (isMob ? 85 : 120)) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = (p.gold || q.gold) ? colors.soft : colors.primary;
            ctx.globalAlpha = (1 - d / (isMob ? 85 : 120)) * 0.20;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      canvasRaf = requestAnimationFrame(tick);
    }
    canvasRaf = requestAnimationFrame(tick);
  }

  /* ---------- 5. ENHANCE LOGIN CARD + 3D TILT + HOOKS ---------- */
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
    playSchoolBookIntro(brand);
    syncStoryWings(wrapper, brand);
    startParticles(wrapper);
    attach3DTilt(wrapper, card);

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