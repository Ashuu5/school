/* =====================================================================
   SCHOOLFIELD — STUDIO LUXURY 3D BOOK + SUNLIT CAMPUS + 2050 LOGIN
   Zero Cartoon SVGs • Apple/Editorial Glass Aesthetic • Optional MP4/Lottie
   ===================================================================== */
(function () {
  if (window.__sf2050StudioLoaded) return;
  window.__sf2050StudioLoaded = true;

  /* OPTIONAL REAL-LIFE MEDIA (Put file in public/ e.g. '/campus.mp4') */
  const REAL_CAMPUS_VIDEO_URL = ''; // e.g. '/campus.mp4' (real-life school video background)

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

  /* ---------- 1. STUDIO LUXURY CSS ---------- */
  function injectStyles() {
    if (document.getElementById('sf2050-login-style')) return;
    const st = document.createElement('style');
    st.id = 'sf2050-login-style';
    st.textContent = `
html.saas-preboot-landing .sf2050-canvas,
html.saas-preboot-landing .sf2050-video-bg,
html.saas-preboot-landing #sf2050-book-intro,
html.saas-preboot-landing .sf2050-side-stage,
html.saas-preboot-landing .sf2050-replay-btn { display: none !important; }

.login-wrapper.sf2050-active {
  position: relative;
  overflow-x: hidden;
  perspective: 1400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background:
    radial-gradient(circle at 18% 12%, var(--theme-tint, #E1EFE4) 0%, transparent 48%),
    radial-gradient(circle at 82% 85%, rgba(200, 162, 74, 0.22) 0%, transparent 52%),
    var(--bg-cream, #F7F1E3);
}

.sf2050-video-bg {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.24;
  filter: saturate(1.1) contrast(1.04);
  z-index: 0;
  pointer-events: none;
}

.sf2050-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

/* Architectural Perspective Floor Grid */
.login-wrapper.sf2050-active::before {
  content: "";
  position: fixed;
  inset: -40% -20% 0 -20%;
  background-image:
    linear-gradient(to right, rgba(200, 162, 74, 0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(200, 162, 74, 0.08) 1px, transparent 1px);
  background-size: 52px 52px;
  transform: perspective(700px) rotateX(64deg) translateY(18%);
  transform-origin: center bottom;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 70%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 70%);
  animation: sf2050GridDrift 18s linear infinite;
  pointer-events: none;
  z-index: 0;
}
@keyframes sf2050GridDrift { to { background-position: 0 52px; } }

/* Top-Left Theme + Story Pills (Exact Same Baseline) */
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

.login-wrapper.sf2050-active:not(.sf2050-revealed) .login-card,
.login-wrapper.sf2050-active:not(.sf2050-revealed) .sf2050-side-stage {
  opacity: 0 !important;
  pointer-events: none !important;
}

/* ============ PHOTOREALISTIC 3D GOLD-FOIL BOOK INTRO ============ */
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
    linear-gradient(125deg, rgba(255,255,255,0.45) 0%, transparent 40%),
    radial-gradient(circle at 50% 44%, var(--theme-tint, #E1EFE4) 0%, #F5EEDC 66%),
    #F7F1E3;
  cursor: pointer;
  transition: opacity 550ms cubic-bezier(0.22, 1, 0.36, 1), transform 550ms cubic-bezier(0.22, 1, 0.36, 1), filter 550ms ease;
}
#sf2050-book-intro.sf-intro-hide {
  opacity: 0;
  transform: scale(1.08);
  filter: blur(8px);
  pointer-events: none;
}

.sf-sunbeam {
  position: fixed;
  top: -25%;
  left: 12%;
  width: 340px;
  height: 160%;
  background: linear-gradient(180deg, rgba(255, 252, 235, 0.55) 0%, rgba(229, 200, 120, 0.14) 55%, transparent 100%);
  transform: rotate(22deg);
  filter: blur(26px);
  pointer-events: none;
  animation: sfBeamSway 6s ease-in-out infinite alternate;
}
@keyframes sfBeamSway {
  from { transform: rotate(20deg) translateX(-14px); opacity: 0.65; }
  to { transform: rotate(25deg) translateX(18px); opacity: 0.95; }
}

.sf-intro-stage {
  perspective: 2200px;
  width: 100%;
  height: 295px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.sf-3d-book {
  position: relative;
  width: 215px;
  height: 274px;
  transform-style: preserve-3d;
  animation: sfBookShift 1.25s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards;
}
@keyframes sfBookShift {
  0% { transform: translateX(0) rotateX(18deg) rotateY(-12deg) scale(0.92); }
  100% { transform: translateX(108px) rotateX(7deg) rotateY(0deg) scale(1); }
}

.sf-book-right-base {
  position: absolute;
  inset: 0;
  border-radius: 4px 18px 18px 4px;
  background: linear-gradient(145deg, #FFFDF9 0%, #F9F1DC 100%);
  border: 2px solid var(--gold-primary, #C8A24A);
  box-shadow:
    3px 3px 0 #F4EBD3,
    6px 6px 0 #EAE0C4,
    9px 9px 0 var(--theme-dark, #133423),
    0 28px 60px rgba(19, 52, 35, 0.26),
    inset 16px 0 24px rgba(180, 140, 50, 0.16);
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  backface-visibility: hidden;
}

.sf-book-ribbon {
  position: absolute;
  bottom: -26px;
  right: 28px;
  width: 14px;
  height: 34px;
  background: linear-gradient(180deg, var(--gold-primary, #C8A24A), #8C661A);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%);
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  opacity: 0;
  animation: sfRibbonDrop 0.6s ease 0.9s forwards;
}
@keyframes sfRibbonDrop { from { transform: translateY(-10px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

.sf-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
  z-index: 9;
  animation: sfCoverOpen 1.3s cubic-bezier(0.28, 0.94, 0.42, 1) 0.3s forwards;
}
@keyframes sfCoverOpen { 0% { transform: rotateY(0deg); } 100% { transform: rotateY(-174deg); } }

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
    radial-gradient(circle at 28% 20%, rgba(255,255,255,0.18), transparent 52%),
    linear-gradient(155deg, var(--theme-light, #2D6D4B), var(--theme-deep, #0A1F14));
  border: 2.5px solid var(--gold-soft, #E5C878);
  box-shadow:
    inset 0 0 0 7px rgba(229, 200, 120, 0.18),
    inset 12px 0 18px rgba(0,0,0,0.25),
    0 26px 52px var(--theme-shadow, rgba(14,43,28,0.35));
  color: #FBF7EE;
}
.sf-cover-back {
  transform: rotateY(180deg);
  border-radius: 18px 4px 4px 18px;
  background: linear-gradient(145deg, #FFFDF9, #F4ECD6);
  border: 2px solid var(--gold-primary, #C8A24A);
  box-shadow:
    -3px 3px 0 #F4EBD3,
    -6px 6px 0 #EAE0C4,
    -9px 9px 0 var(--theme-dark, #133423),
    inset -16px 0 24px rgba(180, 140, 50, 0.16);
  color: var(--theme-text, #153324);
}

.sf-flip-sheet {
  position: absolute;
  inset: 3px 3px 3px 0;
  transform-origin: left center;
  border-radius: 3px 15px 15px 3px;
  background: linear-gradient(90deg, #EDE2C6 0%, #FFFDF9 18%, #FAF4E4 100%);
  border: 1px solid rgba(200, 162, 74, 0.55);
  opacity: 0;
  backface-visibility: hidden;
  pointer-events: none;
}
.sf-flip-sheet.p1 { z-index: 8; animation: sfPageTurn 0.68s cubic-bezier(0.45, 0.05, 0.55, 0.95) 0.95s forwards; }
.sf-flip-sheet.p2 { z-index: 7; animation: sfPageTurn 0.68s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.25s forwards; }
.sf-flip-sheet.p3 { z-index: 6; animation: sfPageTurn 0.68s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.55s forwards; }
.sf-flip-sheet.p4 { z-index: 5; animation: sfPageTurn 0.68s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.85s forwards; }
@keyframes sfPageTurn {
  0% { opacity: 0.98; transform: rotateY(0deg); }
  50% { box-shadow: -12px 10px 24px rgba(0,0,0,0.16); }
  100% { opacity: 0; transform: rotateY(-172deg); }
}

.sf-book-read-line {
  height: 5.5px;
  border-radius: 6px;
  background: #EAE0C8;
  margin-bottom: 7px;
  position: relative;
  overflow: hidden;
}
.sf-book-read-line::after {
  content: ""; position: absolute; inset: 0; width: 0%;
  background: linear-gradient(90deg, var(--theme-light, #2D6D4B), var(--gold-primary, #C8A24A));
  animation: sfBookReadFill 0.55s ease forwards;
}
.sf-book-read-line.l1::after { animation-delay: 1.65s; }
.sf-book-read-line.l2::after { animation-delay: 1.92s; }
.sf-book-read-line.l3::after { animation-delay: 2.18s; }
.sf-book-read-line.l4::after { animation-delay: 2.42s; }
@keyframes sfBookReadFill { to { width: 100%; } }

.sf-intro-pill {
  margin-top: 28px;
  padding: 8px 22px;
  border-radius: 50px;
  background: rgba(255, 253, 249, 0.94);
  border: 1.5px solid var(--gold-primary, #C8A24A);
  color: var(--theme-mid, #19472F);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.4px;
  box-shadow: 0 10px 26px rgba(19, 52, 35, 0.12);
  animation: sf2050RiseIn 450ms ease 0.25s both;
}

@media (max-width: 600px) {
  .sf-intro-stage { height: 235px; }
  .sf-3d-book { width: 152px; height: 212px; }
  @keyframes sfBookShift {
    0% { transform: translateX(0) rotateX(14deg) scale(0.9); }
    100% { transform: translateX(76px) rotateX(6deg) scale(1); }
  }
  .sf-book-right-base, .sf-cover-front, .sf-cover-back { padding: 13px 10px; }
}

/* ============ PRO SIDE STAGES (APPLE / OXFORD EDITORIAL MOTION) ============ */
.sf2050-side-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 410px;
  z-index: 2;
  pointer-events: none;
}

.sf-side-left { display: none; }
.sf-side-right {
  width: 100%;
  display: flex;
  justify-content: center;
}

.sf-campus-ribbon-mob {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 14px;
  border-radius: 16px;
  background: linear-gradient(145deg, rgba(255, 253, 249, 0.88), rgba(250, 244, 228, 0.78));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1.5px solid rgba(200, 162, 74, 0.55);
  box-shadow: 0 10px 26px rgba(19, 52, 35, 0.08), inset 0 1px 1px #fff;
}
.login-wrapper.sf2050-revealed .sf-campus-ribbon-mob {
  animation: sf2050RiseIn 550ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@media (min-width: 1080px) {
  .sf-campus-ribbon-mob { display: none !important; }
  .sf2050-side-stage {
    position: fixed;
    inset: 0;
    max-width: none;
    display: block;
    perspective: 1400px;
    z-index: 1;
  }
  .sf-side-left {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: fixed;
    left: clamp(24px, 4.5vw, 76px);
    top: 50%;
    width: clamp(230px, 22vw, 295px);
  }
  .sf-side-right {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: fixed;
    right: clamp(24px, 4.5vw, 76px);
    top: 50%;
    width: clamp(230px, 22vw, 295px);
  }
  .login-wrapper.sf2050-revealed .sf-side-left {
    animation: sfPcWingInL 750ms cubic-bezier(0.22, 1, 0.36, 1) both, sfSideFloatL 5.8s ease-in-out 750ms infinite;
  }
  .login-wrapper.sf2050-revealed .sf-side-right {
    animation: sfPcWingInR 750ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both, sfSideFloatR 6.2s ease-in-out 870ms infinite;
  }
}
@keyframes sfPcWingInL { from { opacity: 0; transform: translateY(-50%) translateX(-40px) scale(0.9); } to { opacity: 1; transform: translateY(-50%) translateX(0) scale(1); } }
@keyframes sfPcWingInR { from { opacity: 0; transform: translateY(-50%) translateX(40px) scale(0.9); } to { opacity: 1; transform: translateY(-50%) translateX(0) scale(1); } }
@keyframes sfSideFloatL { 0%, 100% { transform: translateY(-50%) rotateY(5deg); } 50% { transform: translateY(calc(-50% - 12px)) rotateY(-4deg); } }
@keyframes sfSideFloatR { 0%, 100% { transform: translateY(-50%) rotateY(-5deg); } 50% { transform: translateY(calc(-50% + 12px)) rotateY(4deg); } }

/* Left Wing: 3D Floating Open Chronicle Book + Glass Plaque */
.sf-pro-book {
  position: relative;
  width: 230px;
  height: 158px;
  perspective: 1100px;
  filter: drop-shadow(0 24px 32px rgba(19, 52, 35, 0.22));
}
.sf-pro-spread {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  height: 100%;
  padding: 5px;
  border-radius: 14px;
  background: linear-gradient(155deg, var(--theme-light, #2D6D4B), var(--theme-deep, #0A1F14));
  border: 2px solid var(--gold-soft, #E5C878);
  box-shadow: 0 5px 0 var(--theme-deep, #0A1F14);
}
.sf-pro-page {
  background: linear-gradient(180deg, #FFFDF9 0%, #F5EEDD 100%);
  border-radius: 8px;
  padding: 10px 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.sf-pro-page.right { align-items: stretch; }
.sf-pro-turn {
  position: absolute;
  top: 5px; bottom: 5px; right: 5px;
  width: calc(50% - 6px);
  transform-origin: left center;
  border-radius: 5px 8px 8px 5px;
  background: linear-gradient(90deg, #EAE0C8, #FFFDF9 28%);
  border: 1px solid rgba(200, 162, 74, 0.55);
  z-index: 5;
  animation: sfHoloBookFlip 3.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}
@keyframes sfHoloBookFlip {
  0%, 34% { transform: rotateY(0deg); opacity: 0; }
  40% { opacity: 0.96; }
  82% { transform: rotateY(-174deg); opacity: 0.95; }
  90%, 100% { transform: rotateY(-176deg); opacity: 0; }
}
.sf-pro-line {
  height: 5px; border-radius: 5px; background: #E2D9C2; margin: 4px 0;
  position: relative; overflow: hidden;
}
.sf-pro-line::after {
  content: ""; position: absolute; inset: 0; width: 45%;
  background: linear-gradient(90deg, transparent, var(--theme-light, #2D6D4B), var(--gold-primary, #C8A24A), transparent);
  animation: sfScanLine 2.2s ease-in-out infinite;
}
.sf-pro-line.d2::after { animation-delay: 0.55s; }
.sf-pro-line.d3::after { animation-delay: 1.1s; }
@keyframes sfScanLine { 0% { left: -45%; } 100% { left: 105%; } }

/* Right Wing: Editorial Frosted Glass Campus Telemetry Hub */
.sf-pro-glass-panel {
  width: 100%;
  background: linear-gradient(155deg, rgba(255, 253, 249, 0.84) 0%, rgba(250, 244, 228, 0.72) 100%);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1.5px solid rgba(200, 162, 74, 0.52);
  border-radius: 22px;
  padding: 18px;
  box-shadow: 0 22px 48px rgba(19, 52, 35, 0.12), inset 0 1px 1px #fff;
  color: var(--theme-text, #153324);
}
.sf-pro-clock {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 24px;
  font-weight: 800;
  color: var(--theme-mid, #19472F);
  letter-spacing: 1px;
}
.sf-pro-stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 10px;
  margin-top: 8px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(200, 162, 74, 0.35);
  font-size: 11.5px;
  font-weight: 600;
}

.sf-wing-pill {
  margin-top: 14px;
  padding: 6px 15px;
  border-radius: 50px;
  background: rgba(255, 253, 249, 0.90);
  border: 1px solid rgba(200, 162, 74, 0.58);
  color: var(--theme-mid, #19472F);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.5px;
  box-shadow: 0 8px 18px rgba(19, 52, 35, 0.08);
}

@media (max-width: 1079px) {
  .login-wrapper.sf2050-active {
    padding: 62px 14px 28px !important;
    justify-content: flex-start !important;
    overflow-y: auto !important;
  }
  .sf-pro-glass-panel { display: none; }
}

/* ============ LUXURY 2050 HOLO-GLASS LOGIN CARD ============ */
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
@keyframes sf2050ScanSweep { 0%, 55% { top: -110px; opacity: 0; } 65% { opacity: 1; } 100% { top: 115%; opacity: 0; } }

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
  .sf-3d-book, .sf-book-cover, .sf-flip-sheet, .sf-sunbeam,
  .sf-side-left, .sf-side-right, .sf-pro-turn { animation: none !important; }
  .sf2050-canvas { display: none !important; }
}
`;
    document.head.appendChild(st);
  }

  /* ---------- 2. PHOTOREALISTIC 3D BOOK INTRO ---------- */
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
      <div class="sf-sunbeam"></div>
      <div class="sf-intro-stage">
        <div class="sf-3d-book">
          <div class="sf-book-ribbon"></div>
          <div class="sf-book-right-base">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #EAE0C8;padding-bottom:6px;">
              <span style="font-size:9.5px;font-weight:800;color:var(--theme-mid);letter-spacing:0.7px;text-transform:uppercase;font-family:Georgia,serif;">Academic Chronicle</span>
              <span style="font-size:9px;font-weight:800;color:#9A7222;">@${escHtml(brand.slug)}</span>
            </div>

            <div style="margin:6px 0;">
              <div style="font-size:12px;font-weight:800;color:var(--theme-mid);margin-bottom:8px;font-family:Georgia,serif;">Welcome to ${escHtml(brand.name)}</div>
              <div class="sf-book-read-line l1" style="width:95%;"></div>
              <div class="sf-book-read-line l2" style="width:82%;"></div>
              <div class="sf-book-read-line l3" style="width:90%;"></div>
              <div class="sf-book-read-line l4" style="width:70%;"></div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;font-size:9.5px;font-weight:700;color:var(--theme-muted);border-top:1px dashed #E2D9C2;padding-top:6px;">
              <span>🎓 Smart Campus</span>
              <span>Admin • Teacher • Parent</span>
            </div>
          </div>

          <div class="sf-flip-sheet p4"></div>
          <div class="sf-flip-sheet p3"></div>
          <div class="sf-flip-sheet p2"></div>
          <div class="sf-flip-sheet p1"></div>

          <div class="sf-book-cover">
            <div class="sf-cover-front">
              ${brand.logo
                ? `<img src="${escHtml(brand.logo)}" style="width:66px;height:66px;object-fit:contain;background:#fff;border-radius:50%;padding:5px;border:2.5px solid #E5C878;margin-bottom:10px;box-shadow:0 8px 18px rgba(0,0,0,0.32);">`
                : `<div style="font-size:40px;margin-bottom:8px;">🎓</div>`}
              <div style="font-size:15px;font-weight:800;color:#F5DF98;line-height:1.25;font-family:Georgia,serif;">${escHtml(brand.name)}</div>
              <div style="width:45%;height:1.5px;background:linear-gradient(90deg,transparent,#E5C878,transparent);margin:8px 0;"></div>
              <div style="padding:3px 12px;border-radius:20px;background:rgba(255,255,255,0.14);border:1px solid rgba(229,200,120,0.65);font-size:10px;font-weight:700;letter-spacing:0.6px;">@${escHtml(brand.slug)}</div>
            </div>
            <div class="sf-cover-back">
              ${brand.logo
                ? `<img src="${escHtml(brand.logo)}" style="width:54px;height:54px;object-fit:contain;border-radius:50%;border:2px solid #C8A24A;padding:4px;background:#fff;margin-bottom:8px;">`
                : `<div style="font-size:32px;margin-bottom:6px;">📚</div>`}
              <b style="font-size:13.5px;color:var(--theme-mid);line-height:1.25;font-family:Georgia,serif;">${escHtml(brand.name)}</b>
              <div style="width:55%;height:1.5px;background:linear-gradient(90deg,transparent,#C8A24A,transparent);margin:7px 0;"></div>
              <small style="font-size:10px;color:var(--theme-muted);">Portal ID: <b>${escHtml(brand.slug)}</b></small>
              <span style="margin-top:10px;padding:3px 11px;border-radius:20px;background:var(--theme-tint);color:var(--theme-mid);font-size:9.5px;font-weight:800;">★ OFFICIAL PORTAL ★</span>
            </div>
          </div>
        </div>
      </div>
      <div class="sf-intro-pill">📖 ${escHtml(brand.name)} • Tap anywhere to Enter</div>
    `;
    document.body.appendChild(ov);

    const close = () => {
      if (!ov.isConnected || ov.classList.contains('sf-intro-hide')) return;
      ov.classList.add('sf-intro-hide');
      revealLoginStage(document.querySelector('.login-wrapper.sf2050-active') || wrapper);
      setTimeout(() => ov.remove(), 550);
    };
    ov.addEventListener('click', close);
    setTimeout(close, 3000);
  }

  /* ---------- 3. PRO EDITORIAL SIDE STAGES + LIVE CAMPUS CLOCK ---------- */
  let sideClockInt = 0;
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

    const nowDate = new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    stage.innerHTML = `
      <!-- LEFT SIDE (DESKTOP): 3D OPEN ACADEMIC CHRONICLE -->
      <div class="sf-side-left">
        <div class="sf-pro-book">
          <div class="sf-pro-spread">
            <div class="sf-pro-page">
              ${brand.logo
                ? `<img src="${escHtml(brand.logo)}" style="width:36px;height:36px;object-fit:contain;border-radius:50%;border:1.5px solid #C8A24A;background:#fff;padding:2px;margin-bottom:5px;">`
                : `<div style="font-size:20px;margin-bottom:4px;">🎓</div>`}
              <b style="font-size:10px;color:var(--theme-text);line-height:1.2;font-family:Georgia,serif;">${escHtml(brand.name)}</b>
              <small style="font-size:8.5px;color:#9A7222;font-weight:800;margin-top:3px;">@${escHtml(brand.slug)}</small>
            </div>
            <div class="sf-pro-page right">
              <div style="font-size:9px;font-weight:800;color:var(--theme-mid);margin-bottom:5px;text-align:center;font-family:Georgia,serif;">Live Campus</div>
              <div class="sf-pro-line"></div>
              <div class="sf-pro-line d2" style="width:80%;"></div>
              <div class="sf-pro-line d3" style="width:92%;"></div>
              <div class="sf-pro-line" style="width:72%;"></div>
            </div>
            <div class="sf-pro-turn"></div>
          </div>
        </div>
        <div class="sf-wing-pill">📖 ${escHtml(brand.name)}</div>
      </div>

      <!-- RIGHT SIDE: GLASS CAMPUS HUB (DESKTOP) + CLEAN RIBBON (MOBILE) -->
      <div class="sf-side-right">
        <div class="sf-pro-glass-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:10.5px;font-weight:800;color:var(--theme-mid);text-transform:uppercase;letter-spacing:0.7px;">Campus Time</span>
            <span style="display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:700;color:#15803d;"><span class="sf2050-status-dot"></span> Online</span>
          </div>
          <div class="sf-pro-clock" id="sf-side-clock-pc">00:00:00</div>
          <div style="font-size:11.5px;color:var(--theme-muted);margin-bottom:10px;">${escHtml(nowDate)} • Smart ERP</div>
          <div class="sf-pro-stat-row"><span>🛡️ Portal Security</span><b>256-Bit SSL</b></div>
          <div class="sf-pro-stat-row"><span>🎓 Access Roles</span><b>Admin • Staff • Parent</b></div>
          <div class="sf-pro-stat-row"><span>🆔 Campus Code</span><b>@${escHtml(brand.slug)}</b></div>
        </div>

        <div class="sf-campus-ribbon-mob">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <span class="sf2050-status-dot"></span>
            <div style="min-width:0;">
              <b style="font-size:12px;color:var(--theme-mid);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(brand.name)}</b>
              <small style="font-size:10px;color:var(--theme-muted);">${escHtml(nowDate)} • @${escHtml(brand.slug)}</small>
            </div>
          </div>
          <b id="sf-side-clock-mob" style="font-family:monospace;font-size:12.5px;color:var(--theme-mid);flex-shrink:0;">00:00</b>
        </div>
      </div>
    `;

    if (sideClockInt) clearInterval(sideClockInt);
    const updClock = () => {
      const pc = document.getElementById('sf-side-clock-pc');
      const mb = document.getElementById('sf-side-clock-mob');
      if (!pc && !mb) { clearInterval(sideClockInt); sideClockInt = 0; return; }
      const t = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      if (pc) pc.textContent = t;
      if (mb) mb.textContent = t.slice(0, 5);
    };
    updClock();
    sideClockInt = setInterval(updClock, 1000);
  }

  /* ---------- 4. DSLR SUNLIT BOKEH & GOD-RAYS CANVAS ---------- */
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
      gold: (cs.getPropertyValue('--gold-primary') || '#C8A24A').trim(),
      soft: (cs.getPropertyValue('--gold-soft') || '#E5C878').trim()
    };
  }

  function startSunlitCanvas(wrapper) {
    if (REDUCED) return;
    if (activeCanvas && document.body.contains(activeCanvas)) return;
    stopCanvas();

    if (REAL_CAMPUS_VIDEO_URL && !wrapper.querySelector('.sf2050-video-bg')) {
      const v = document.createElement('video');
      v.className = 'sf2050-video-bg';
      v.src = REAL_CAMPUS_VIDEO_URL;
      v.autoplay = true; v.loop = true; v.muted = true; v.playsInline = true;
      wrapper.insertBefore(v, wrapper.firstChild);
    }

    const cv = document.createElement('canvas');
    cv.className = 'sf2050-canvas';
    wrapper.insertBefore(cv, wrapper.firstChild);
    activeCanvas = cv;

    const ctx = cv.getContext('2d');
    const isMob = window.innerWidth < 768;
    const MOTE_COUNT = isMob ? 26 : 55;
    const BOKEH_COUNT = isMob ? 7 : 14;
    let W = 0, H = 0, mouse = { x: 0.5, y: 0.5 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const motes = Array.from({ length: MOTE_COUNT }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: -0.15 - Math.random() * 0.35,
      r: 1.4 + Math.random() * 2.2, gold: i % 2 === 0, phase: Math.random() * Math.PI * 2
    }));

    const bokeh = Array.from({ length: BOKEH_COUNT }, (_, i) => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 22 + Math.random() * 44,
      vx: (Math.random() - 0.5) * 0.18, vy: -0.08 - Math.random() * 0.18,
      gold: i % 2 === 0, phase: Math.random() * Math.PI * 2
    }));

    const onMove = e => { mouse.x = e.clientX / Math.max(1, W); mouse.y = e.clientY / Math.max(1, H); };
    window.addEventListener('resize', resize);
    if (!IS_TOUCH) window.addEventListener('mousemove', onMove, { passive: true });

    let colors = getThemeColors();
    let frame = 0;

    function tick() {
      if (!document.body.contains(cv) || !wrapper.isConnected) {
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', onMove);
        stopCanvas();
        return;
      }
      if (document.hidden) { canvasRaf = requestAnimationFrame(tick); return; }
      if (frame % 45 === 0) colors = getThemeColors();
      frame++;

      ctx.clearRect(0, 0, W, H);

      // Diagonal Sunlight God-Rays
      for (let r = 0; r < 3; r++) {
        ctx.save();
        const rayX = W * (0.15 + r * 0.35) + Math.sin(frame * 0.008 + r) * 35;
        const grad = ctx.createLinearGradient(rayX, 0, rayX + 220, H);
        grad.addColorStop(0, 'rgba(255, 250, 224, 0.24)');
        grad.addColorStop(0.55, 'rgba(229, 200, 120, 0.07)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(rayX - 60, 0);
        ctx.lineTo(rayX + 110, 0);
        ctx.lineTo(rayX + 340, H);
        ctx.lineTo(rayX + 120, H);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Soft Depth-of-Field Bokeh Orbs
      for (const b of bokeh) {
        b.x += b.vx + (mouse.x - 0.5) * 0.2;
        b.y += b.vy;
        b.phase += 0.015;
        if (b.y < -80) { b.y = H + 80; b.x = Math.random() * W; }
        if (b.x < -80) b.x = W + 80; if (b.x > W + 80) b.x = -80;

        const grd = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r);
        grd.addColorStop(0, b.gold ? 'rgba(229, 200, 120, 0.20)' : 'rgba(53, 125, 87, 0.14)');
        grd.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp Sunlit Dust Motes
      for (const m of motes) {
        m.x += m.vx; m.y += m.vy; m.phase += 0.03;
        if (m.y < -10) { m.y = H + 10; m.x = Math.random() * W; }
        if (m.x < -10) m.x = W + 10; if (m.x > W + 10) m.x = -10;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.gold ? colors.soft : colors.primary;
        ctx.globalAlpha = 0.35 + Math.sin(m.phase) * 0.25;
        ctx.fill();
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
      stopCanvas();
      return;
    }

    injectStyles();
    wrapper.classList.add('sf2050-active');

    const brand = getSchoolBranding();
    syncSideStage(wrapper, brand);
    playSchoolBookIntro(brand, wrapper, false);
    startSunlitCanvas(wrapper);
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