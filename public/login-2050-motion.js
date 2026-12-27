/* =====================================================================
   SCHOOLFIELD — SLOW 3D ALPHABET GENERATION + CONSTELLATION ASSEMBLY
   Centered Logo Fix • Spaced Grid Spawn • Slow Smooth Motion • PC/Mobile
   ===================================================================== */
(function () {
  if (window.__sf2050ConstellationV2) return;
  window.__sf2050ConstellationV2 = true;

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_TOUCH = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const escHtml = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function getSchoolBranding() {
    const card = document.querySelector('.login-card');
    const domName = card?.querySelector('h2')?.textContent?.trim() || '';
    const dataName = (window.schoolData?.name && window.schoolData.name !== 'School Not Found') ? window.schoolData.name : '';
    const name = (dataName || domName || 'REAL SCHOOL & COLLEGE').trim();
    const logo = window.schoolData?.logo || card?.querySelector('img')?.getAttribute('src') || '';
    return { name, logo };
  }

  /* ---------- 1. SCOPED CSS ---------- */
  function injectStyles() {
    if (document.getElementById('sf2050-login-style')) return;
    const st = document.createElement('style');
    st.id = 'sf2050-login-style';
    st.textContent = `
html.saas-preboot-landing .sf2050-canvas,
html.saas-preboot-landing #sf2050-name-intro,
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

.sf2050-canvas {
  position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;
}

.login-wrapper.sf2050-active::before {
  content: ""; position: fixed; inset: -40% -20% 0 -20%;
  background-image:
    linear-gradient(to right, rgba(200, 162, 74, 0.08) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(200, 162, 74, 0.08) 1px, transparent 1px);
  background-size: 52px 52px;
  transform: perspective(700px) rotateX(64deg) translateY(18%);
  transform-origin: center bottom;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 70%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 70%);
  animation: sf2050GridDrift 18s linear infinite; pointer-events: none; z-index: 0;
}
@keyframes sf2050GridDrift { to { background-position: 0 52px; } }

/* Top-Left Theme + Replay Pill (Exact Same Line) */
body:has(.login-wrapper.sf2050-active) .login-theme-wrap {
  position: fixed !important; top: 14px !important; left: 14px !important;
  display: inline-flex !important; align-items: center !important; gap: 8px !important; z-index: 99990 !important;
}
body:has(#sf-top-install-bar) .login-theme-wrap,
body:has(#sf-apk-upd-bar) .login-theme-wrap { top: 62px !important; }
body:has(.login-wrapper.sf2050-active) .login-theme-wrap .sidebar-theme-wrap {
  margin: 0 !important; display: inline-flex !important; align-items: center !important;
}
body:has(.login-wrapper.sf2050-active) .login-theme-wrap .sidebar-theme-btn,
body:has(.login-wrapper.sf2050-active) .login-theme-wrap .sf2050-replay-btn {
  height: 32px !important; padding: 0 13px !important; margin: 0 !important;
  font-size: 12px !important; line-height: 1 !important; border-radius: 50px !important;
  display: inline-flex !important; align-items: center !important; justify-content: center !important;
  gap: 5px !important; width: auto !important;
}

.login-wrapper.sf2050-active:not(.sf2050-revealed) .login-card,
.login-wrapper.sf2050-active:not(.sf2050-revealed) .sf2050-side-stage {
  opacity: 0 !important; pointer-events: none !important;
}

/* ============ CONSTELLATION CANVAS INTRO OVERLAY ============ */
#sf2050-name-intro {
  position: fixed; inset: 0; z-index: 999998; overflow: hidden;
  background: radial-gradient(circle at 50% 45%, var(--theme-tint, #E1EFE4) 0%, #F5EEDC 68%), #F7F1E3;
  cursor: pointer;
  transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1), filter 600ms ease;
}
#sf2050-name-intro.sf-intro-hide { opacity: 0; transform: scale(1.07); filter: blur(8px); pointer-events: none; }
#sf2050-intro-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.sf-intro-tap-hint {
  position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%);
  padding: 7px 18px; border-radius: 50px;
  background: rgba(255, 253, 249, 0.90); border: 1.5px solid var(--gold-primary, #C8A24A);
  color: var(--theme-mid, #19472F); font-size: 11.5px; font-weight: 700; white-space: nowrap;
  box-shadow: 0 8px 22px rgba(19, 52, 35, 0.10); pointer-events: none;
}

/* ============ SIDE STAGES ============ */
.sf2050-side-stage { display: flex; align-items: center; justify-content: center; width: 100%; max-width: 410px; z-index: 2; pointer-events: none; }
.sf-side-left { display: none; }
.sf-side-right { width: 100%; display: flex; justify-content: center; }

.sf-campus-ribbon-mob {
  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 8px 14px; border-radius: 16px;
  background: linear-gradient(145deg, rgba(255, 253, 249, 0.88), rgba(250, 244, 228, 0.78));
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  border: 1.5px solid rgba(200, 162, 74, 0.55);
  box-shadow: 0 10px 26px rgba(19, 52, 35, 0.08), inset 0 1px 1px #fff;
}
.login-wrapper.sf2050-revealed .sf-campus-ribbon-mob { animation: sf2050RiseIn 550ms cubic-bezier(0.22, 1, 0.36, 1) both; }

@media (min-width: 1080px) {
  .sf-campus-ribbon-mob { display: none !important; }
  .sf2050-side-stage { position: fixed; inset: 0; max-width: none; display: block; perspective: 1400px; z-index: 1; }
  .sf-side-left { display: flex; flex-direction: column; align-items: center; position: fixed; left: clamp(24px, 4.5vw, 76px); top: 50%; width: clamp(230px, 22vw, 290px); }
  .sf-side-right { display: flex; flex-direction: column; align-items: center; position: fixed; right: clamp(24px, 4.5vw, 76px); top: 50%; width: clamp(230px, 22vw, 290px); }
  .login-wrapper.sf2050-revealed .sf-side-left { animation: sfPcWingInL 750ms cubic-bezier(0.22, 1, 0.36, 1) both, sfSideFloatL 5.8s ease-in-out 750ms infinite; }
  .login-wrapper.sf2050-revealed .sf-side-right { animation: sfPcWingInR 750ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both, sfSideFloatR 6.2s ease-in-out 870ms infinite; }
}
@keyframes sfPcWingInL { from { opacity: 0; transform: translateY(-50%) translateX(-40px) scale(0.9); } to { opacity: 1; transform: translateY(-50%) translateX(0) scale(1); } }
@keyframes sfPcWingInR { from { opacity: 0; transform: translateY(-50%) translateX(40px) scale(0.9); } to { opacity: 1; transform: translateY(-50%) translateX(0) scale(1); } }
@keyframes sfSideFloatL { 0%, 100% { transform: translateY(-50%) rotateY(5deg); } 50% { transform: translateY(calc(-50% - 12px)) rotateY(-4deg); } }
@keyframes sfSideFloatR { 0%, 100% { transform: translateY(-50%) rotateY(-5deg); } 50% { transform: translateY(calc(-50% + 12px)) rotateY(4deg); } }

.sf-pro-glass-panel {
  width: 100%; background: linear-gradient(155deg, rgba(255, 253, 249, 0.84) 0%, rgba(250, 244, 228, 0.72) 100%);
  backdrop-filter: blur(18px) saturate(160%); -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1.5px solid rgba(200, 162, 74, 0.52); border-radius: 22px; padding: 18px;
  box-shadow: 0 22px 48px rgba(19, 52, 35, 0.12), inset 0 1px 1px #fff; color: var(--theme-text, #153324); text-align: center;
}
.sf-pro-clock { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 24px; font-weight: 800; color: var(--theme-mid, #19472F); letter-spacing: 1px; }
.sf-pro-stat-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; margin-top: 8px; border-radius: 12px; background: rgba(255, 255, 255, 0.74); border: 1px solid rgba(200, 162, 74, 0.35); font-size: 11.5px; font-weight: 600; }

@media (max-width: 1079px) {
  .login-wrapper.sf2050-active { padding: 62px 14px 28px !important; justify-content: flex-start !important; overflow-y: auto !important; }
  .sf-pro-glass-panel { display: none; }
}

/* ============ LUXURY 2050 LOGIN CARD (CENTERED LOGO FIX!) ============ */
.login-wrapper.sf2050-active .login-card {
  position: relative; z-index: 2;
  background: linear-gradient(155deg, rgba(255, 253, 249, 0.92) 0%, rgba(250, 245, 232, 0.86) 100%) !important;
  backdrop-filter: blur(18px) saturate(165%); -webkit-backdrop-filter: blur(18px) saturate(165%);
  border: 1.5px solid rgba(200, 162, 74, 0.58) !important;
  box-shadow: 0 28px 65px rgba(10, 25, 18, 0.22), 0 0 38px var(--theme-glow, rgba(53, 125, 87, 0.25)), inset 0 1px 1px rgba(255, 255, 255, 0.95) !important;
  transform-style: preserve-3d; transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease;
  overflow: hidden;
}
.login-wrapper.sf2050-revealed .login-card { animation: sf2050CardWarp 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes sf2050CardWarp { 0% { opacity: 0; transform: translateY(34px) scale(0.88) rotateX(8deg); filter: blur(8px); } 100% { opacity: 1; transform: translateY(0) scale(1) rotateX(0deg); filter: blur(0); } }

.login-wrapper.sf2050-active .login-card::before {
  content: ""; position: absolute; left: -20%; right: -20%; height: 70px; top: -90px;
  background: linear-gradient(180deg, transparent, rgba(229, 200, 120, 0.22), rgba(255, 255, 255, 0.42), transparent);
  transform: skewY(-6deg); animation: sf2050ScanSweep 5.5s ease-in-out infinite; pointer-events: none; z-index: 1;
}
@keyframes sf2050ScanSweep { 0%, 55% { top: -110px; opacity: 0; } 65% { opacity: 1; } 100% { top: 115%; opacity: 0; } }

.sf2050-hud-corners { position: absolute; inset: 10px; pointer-events: none; z-index: 3; }
.sf2050-hud-corners span { position: absolute; width: 16px; height: 16px; border-color: var(--gold-primary, #C8A24A); border-style: solid; opacity: 0; }
.login-wrapper.sf2050-revealed .sf2050-hud-corners span { animation: sf2050HudIn 500ms cubic-bezier(0.22, 1, 0.36, 1) 240ms forwards; }
.sf2050-hud-corners span:nth-child(1) { top: 0; left: 0; border-width: 2.5px 0 0 2.5px; border-top-left-radius: 8px; }
.sf2050-hud-corners span:nth-child(2) { top: 0; right: 0; border-width: 2.5px 2.5px 0 0; border-top-right-radius: 8px; }
.sf2050-hud-corners span:nth-child(3) { bottom: 0; left: 0; border-width: 0 0 2.5px 2.5px; border-bottom-left-radius: 8px; }
.sf2050-hud-corners span:nth-child(4) { bottom: 0; right: 0; border-width: 0 2.5px 2.5px 0; border-bottom-right-radius: 8px; }
@keyframes sf2050HudIn { from { opacity: 0; transform: scale(1.45); } to { opacity: 0.85; transform: scale(1); } }

/* Always Dead-Center Above School Name */
.sf2050-logo-stage {
  position: relative;
  display: flex !important;
  align-items: center;
  justify-content: center;
  width: 118px;
  height: 118px;
  margin: 2px auto 10px !important;
  cursor: pointer;
  z-index: 4;
  animation: sf2050LogoFloat 4.2s ease-in-out infinite;
}
.sf2050-logo-stage img, .sf2050-logo-stage > div:not(.sf2050-orbit) { position: relative; z-index: 2; margin: 0 !important; }
.login-wrapper.sf2050-revealed .sf2050-logo-stage img, .login-wrapper.sf2050-revealed .sf2050-logo-stage > div:not(.sf2050-orbit) { animation: sf2050PopSpring 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 120ms both; }
.sf2050-orbit { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; }
.sf2050-orbit-1 { width: 106px; height: 106px; border: 1.5px dashed rgba(200, 162, 74, 0.72); border-top-color: var(--theme-bright, #357D57); animation: sf2050SpinCW 9s linear infinite; }
.sf2050-orbit-2 { width: 118px; height: 118px; border: 1.5px solid transparent; border-left-color: var(--theme-light, #2D6D4B); border-right-color: var(--gold-soft, #E5C878); animation: sf2050SpinCCW 6s linear infinite; }
@keyframes sf2050SpinCW { to { transform: rotate(360deg); } }
@keyframes sf2050SpinCCW { to { transform: rotate(-360deg); } }
@keyframes sf2050LogoFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }

.login-wrapper.sf2050-active .login-card h2 {
  display: block !important;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto 22px !important;
}
.login-wrapper.sf2050-revealed .login-card h2 { animation: sf2050RiseIn 480ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both; }
.login-wrapper.sf2050-revealed .login-card h2::after { animation: sf2050LineExpand 650ms cubic-bezier(0.22, 1, 0.36, 1) 280ms both; }
@keyframes sf2050LineExpand { from { width: 0%; opacity: 0; } to { width: 70%; opacity: 1; } }

.sf2050-status-pill { display: inline-flex; align-items: center; gap: 6px; padding: 3px 12px; border-radius: 50px; background: var(--theme-tint, #E1EFE4); border: 1px solid rgba(200, 162, 74, 0.55); color: var(--theme-mid, #19472F); font-size: 10.5px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 14px; }
.login-wrapper.sf2050-revealed .sf2050-status-pill { animation: sf2050RiseIn 450ms cubic-bezier(0.22, 1, 0.36, 1) 220ms both; }
.sf2050-status-dot { width: 7px; height: 7px; border-radius: 50%; background: #10b981; box-shadow: 0 0 8px #10b981; animation: sf2050DotPulse 1.6s ease-in-out infinite; }
@keyframes sf2050DotPulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.45); opacity: 0.55; } }

.login-wrapper.sf2050-active .role-card-round { position: relative; z-index: 4; transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 240ms ease, border-color 240ms ease !important; }
.login-wrapper.sf2050-revealed #card-Admin { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 260ms both; }
.login-wrapper.sf2050-revealed #card-Teacher { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 330ms both; }
.login-wrapper.sf2050-revealed #card-Parent { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 400ms both; }
.login-wrapper.sf2050-active .role-card-round:hover { transform: translateY(-5px) scale(1.06) !important; box-shadow: 0 12px 24px var(--theme-shadow, rgba(14,43,28,0.28)) !important; }
.login-wrapper.sf2050-active .role-card-round:active { transform: scale(0.94) !important; }
.login-wrapper.sf2050-active .role-card-round.active { box-shadow: 0 8px 22px var(--theme-shadow), 0 0 16px var(--theme-glow) !important; }
.login-wrapper.sf2050-active .role-card-round.sf2050-role-pulse::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; border: 2px solid var(--gold-primary, #C8A24A); animation: sf2050Ripple 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards; pointer-events: none; }
@keyframes sf2050Ripple { 0% { transform: scale(0.88); opacity: 0.95; } 100% { transform: scale(1.42); opacity: 0; } }

.login-wrapper.sf2050-active #u, .login-wrapper.sf2050-active .pw-wrap, .login-wrapper.sf2050-active #sh-owner-support { position: relative; z-index: 4; }
.login-wrapper.sf2050-revealed #u { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 450ms both; }
.login-wrapper.sf2050-active .pw-wrap { max-height: 75px; opacity: 1; overflow: visible; transition: max-height 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, margin 300ms ease, transform 260ms ease; }
.login-wrapper.sf2050-revealed .pw-wrap { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 510ms both; }
.login-wrapper.sf2050-active .pw-wrap.sf2050-pw-collapsed { max-height: 0 !important; opacity: 0 !important; margin-bottom: 0 !important; transform: translateY(-8px) scale(0.97) !important; overflow: hidden !important; pointer-events: none !important; }
.login-wrapper.sf2050-active .login-card input:focus { transform: translateY(-2px) scale(1.01); }

.login-wrapper.sf2050-active .sf2050-login-btn { position: relative; z-index: 4; overflow: hidden !important; }
.login-wrapper.sf2050-revealed .sf2050-login-btn { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 560ms both; }
.login-wrapper.sf2050-active .sf2050-login-btn::after { content: ""; position: absolute; top: -30%; left: -65%; width: 45%; height: 160%; background: linear-gradient(110deg, transparent 20%, rgba(255, 255, 255, 0.48) 50%, transparent 80%); transform: skewX(-20deg); animation: sf2050BtnSheen 3.6s ease-in-out 1.2s infinite; pointer-events: none; }
@keyframes sf2050BtnSheen { 0%, 62% { left: -65%; } 100% { left: 135%; } }

.sf2050-spinner { width: 16px; height: 16px; border: 2.5px solid rgba(255, 255, 255, 0.35); border-top-color: #F5DF98; border-radius: 50%; display: inline-block; animation: sf2050SpinCW 0.65s linear infinite; }
.login-wrapper.sf2050-revealed #sh-owner-support { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 620ms both; }

.login-card.sf2050-error-shake { animation: sf2050Shake 460ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both !important; border-color: #ef4444 !important; box-shadow: 0 20px 50px rgba(239, 68, 68, 0.32), 0 0 25px rgba(239, 68, 68, 0.45) !important; }
@keyframes sf2050Shake { 0%, 100% { transform: translateX(0); } 15%, 45%, 75% { transform: translateX(-8px) rotate(-0.6deg); } 30%, 60%, 90% { transform: translateX(8px) rotate(0.6deg); } }
.login-wrapper.sf2050-success-warp .login-card { animation: sf2050WarpOut 380ms cubic-bezier(0.4, 0, 0.2, 1) forwards !important; }
@keyframes sf2050WarpOut { to { opacity: 0; transform: scale(1.07) translateY(-14px); filter: blur(6px); } }

@keyframes sf2050PopSpring { 0% { opacity: 0; transform: scale(0.65) translateY(14px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
@keyframes sf2050RiseIn { 0% { opacity: 0; transform: translateY(16px); } 100% { opacity: 1; transform: translateY(0); } }

@media (max-width: 480px) { .sf2050-logo-stage { width: 108px; height: 108px; } .sf2050-orbit-1 { width: 96px; height: 96px; } .sf2050-orbit-2 { width: 108px; height: 108px; } }
@media (prefers-reduced-motion: reduce) {
  .login-wrapper.sf2050-active::before, .login-wrapper.sf2050-active .login-card::before,
  .sf2050-orbit, .sf2050-logo-stage, .sf2050-login-btn::after, .sf-side-left, .sf-side-right { animation: none !important; }
  .sf2050-canvas { display: none !important; }
}
`;
    document.head.appendChild(st);
  }

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      primary: (cs.getPropertyValue('--theme-bright') || '#357D57').trim(),
      mid: (cs.getPropertyValue('--theme-mid') || '#19472F').trim(),
      dark: (cs.getPropertyValue('--theme-dark') || '#133423').trim(),
      gold: (cs.getPropertyValue('--gold-primary') || '#C8A24A').trim(),
      soft: (cs.getPropertyValue('--gold-soft') || '#E5C878').trim()
    };
  }

  /* ---------- 2. SLOW 60FPS CANVAS: GENERATE SPACED -> CONNECTING LINES -> ASSEMBLE -> CLEAN ---------- */
  function revealLoginStage(wrapper) {
    if (wrapper && !wrapper.classList.contains('sf2050-revealed')) {
      wrapper.classList.add('sf2050-revealed');
    }
  }

  function playConstellationNameIntro(brand, wrapper, forceReplay = false) {
    if (REDUCED) { revealLoginStage(wrapper); return; }
    if (!forceReplay && window.__sfNameIntroPlayed) { revealLoginStage(wrapper); return; }
    window.__sfNameIntroPlayed = true;
    document.getElementById('sf2050-name-intro')?.remove();
    if (wrapper) wrapper.classList.remove('sf2050-revealed');

    const ov = document.createElement('div');
    ov.id = 'sf2050-name-intro';
    ov.innerHTML = `<canvas id="sf2050-intro-canvas"></canvas><div class="sf-intro-tap-hint">Tap anywhere to Open Portal</div>`;
    document.body.appendChild(ov);

    const cv = ov.querySelector('#sf2050-intro-canvas');
    const ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pal = getThemeColors();
    const fullName = String(brand.name || 'REAL SCHOOL & COLLEGE').trim();
    const words = fullName.split(/\s+/).filter(Boolean);

    const logoImg = new Image();
    let logoLoaded = false;
    if (brand.logo) {
      logoImg.onload = () => { logoLoaded = true; };
      logoImg.src = brand.logo;
    }

    // Crisp Responsive Wrapping + Clean Spacing Between Characters
    const maxLineW = Math.min(W * 0.88, 880);
    let fontSize = Math.min(50, Math.max(20, Math.floor(W * 0.056)));
    const fontFamily = "Georgia, 'Times New Roman', serif";
    const charExtraGap = Math.max(2, fontSize * 0.08);

    function measureWord(w) {
      let tw = 0;
      for (let i = 0; i < w.length; i++) {
        tw += ctx.measureText(w[i]).width + (i < w.length - 1 ? charExtraGap : 0);
      }
      return tw;
    }

    function buildLayout() {
      ctx.font = `800 ${fontSize}px ${fontFamily}`;
      for (const w of words) {
        while (fontSize > 17 && measureWord(w) > maxLineW) {
          fontSize -= 2;
          ctx.font = `800 ${fontSize}px ${fontFamily}`;
        }
      }
      const spaceW = Math.max(12, ctx.measureText(' ').width * 1.45);
      let lines = [], curLine = [], curW = 0;
      for (const w of words) {
        const ww = measureWord(w);
        if (curLine.length && curW + spaceW + ww > maxLineW) {
          lines.push({ words: curLine, width: curW });
          curLine = [w]; curW = ww;
        } else {
          if (curLine.length) curW += spaceW;
          curLine.push(w); curW += ww;
        }
      }
      if (curLine.length) lines.push({ words: curLine, width: curW });
      return { lines, spaceW };
    }

    const layout = buildLayout();
    const lineHeight = fontSize * 1.38;
    const totalH = layout.lines.length * lineHeight;
    const startY = H * 0.56 - totalH / 2 + fontSize * 0.45;

    // Count non-space characters
    const rawChars = [];
    ctx.font = `800 ${fontSize}px ${fontFamily}`;
    layout.lines.forEach((ln, li) => {
      let x = (W - ln.width) / 2;
      const y = startY + li * lineHeight;
      ln.words.forEach((w, wi) => {
        for (let ci = 0; ci < w.length; ci++) {
          const ch = w[ci];
          const cw = ctx.measureText(ch).width;
          rawChars.push({ ch, tx: x + cw / 2, ty: y });
          x += cw + (ci < w.length - 1 ? charExtraGap : 0);
        }
        if (wi < ln.words.length - 1) x += layout.spaceW;
      });
    });

    const N = Math.max(1, rawChars.length);

    // Build well-spaced scatter grid slots across all parts of screen (fasly sy!)
    const padX = Math.max(36, W * 0.08);
    const padTop = Math.max(54, H * 0.11);
    const padBot = Math.max(76, H * 0.14);
    const cols = Math.max(4, Math.ceil(Math.sqrt(N * (W / Math.max(1, H)))));
    const rows = Math.max(3, Math.ceil((N + 2) / cols));
    const cellW = (W - padX * 2) / cols;
    const cellH = (H - padTop - padBot) / rows;
    const slots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        slots.push([
          padX + (c + 0.25 + Math.random() * 0.5) * cellW,
          padTop + (r + 0.25 + Math.random() * 0.5) * cellH
        ]);
      }
    }
    // Shuffle slots so letters generate across different parts of the screen
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }

    // Slow, graceful timing!
    const spawnStep = Math.min(115, Math.max(55, 1350 / N));
    const spawnDoneMs = 220 + N * spawnStep + 260;
    const pairStep = Math.min(270, Math.max(145, 2250 / Math.ceil(N / 2)));
    const flightDur = 980; // Slow, smooth flight
    const assembleStartBase = spawnDoneMs + 150;
    const totalAssemEnd = assembleStartBase + Math.floor((N - 1) / 2) * pairStep + flightDur;
    const linesFadeEnd = totalAssemEnd + 800;
    const introEndMs = linesFadeEnd + 1000;

    const letters = rawChars.map((rc, i) => {
      const [sx, sy] = slots[i % slots.length];
      return {
        ...rc,
        idx: i,
        sx, sy,
        x: sx, y: sy,
        spawnAt: 160 + i * spawnStep,
        flyAt: assembleStartBase + Math.floor(i / 2) * pairStep,
        rot0: (Math.random() - 0.5) * 1.9,
        sc0: 0.7 + Math.random() * 0.55,
        t: 0
      };
    });

    const dockX = W / 2;
    const dockY = Math.max(72, startY - fontSize * 0.85 - 56);
    const logoRadius = Math.min(40, Math.max(28, W * 0.08));

    const trail = [];
    const startTime = performance.now();
    let rafId = 0, closed = false;

    const easeOutBack = t => {
      const c1 = 1.25, c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };
    const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function drawLogoEmblem(lx, ly, r, spinAngle, glowScale) {
      ctx.save();
      ctx.translate(lx, ly);

      const hg = ctx.createRadialGradient(0, 0, r * 0.5, 0, 0, r * 1.9 * glowScale);
      hg.addColorStop(0, 'rgba(229, 200, 120, 0.45)');
      hg.addColorStop(1, 'rgba(229, 200, 120, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.arc(0, 0, r * 1.9 * glowScale, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.rotate(spinAngle);
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(0, 0, r + 9, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = pal.gold; ctx.stroke();

      if (logoLoaded && logoImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath(); ctx.arc(0, 0, r - 3, 0, Math.PI * 2); ctx.clip();
        const pad = 4;
        ctx.drawImage(logoImg, -r + pad, -r + pad, (r - pad) * 2, (r - pad) * 2);
        ctx.restore();
      } else {
        ctx.fillStyle = pal.mid;
        ctx.font = `800 ${Math.round(r * 0.72)}px ${fontFamily}`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(fullName.slice(0, 2).toUpperCase(), 0, 1);
      }
      ctx.restore();
    }

    function frame(now) {
      if (closed || !ov.isConnected) return;
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, W, H);

      // Update letters: 1) Visible Spawn Pop -> 2) Gentle Idle Hover -> 3) Slow Flight to Assemble
      for (let i = 0; i < N; i++) {
        const l = letters[i];
        const spT = Math.max(0, Math.min(1, (elapsed - l.spawnAt) / 360));
        l.spawnAlpha = spT;
        l.spawnPop = spT > 0 ? easeOutBack(spT) : 0;

        const rawFly = Math.max(0, Math.min(1, (elapsed - l.flyAt) / flightDur));
        const p = easeOutBack(rawFly);
        l.t = rawFly;

        const hoverY = rawFly === 0 && spT > 0 ? Math.sin(elapsed * 0.003 + i) * 5 : 0;
        l.x = l.sx + (l.tx - l.sx) * p;
        l.y = (l.sy + hoverY) + (l.ty - (l.sy + hoverY)) * p;
        l.rot = l.rot0 * (1 - Math.min(1, rawFly * 1.15));
        l.scale = (l.sc0 * l.spawnPop) + (1 - l.sc0 * l.spawnPop) * Math.min(1, rawFly * 1.1);
      }

      // Line opacity: stays active while generating & joining, then smoothly dissolves at the end!
      let lineGlobalAlpha = 1;
      if (elapsed > totalAssemEnd) {
        lineGlobalAlpha = Math.max(0, 1 - (elapsed - totalAssemEnd) / 720);
      }

      // Connecting Lines from each Alphabet -> Next Alphabet
      if (lineGlobalAlpha > 0.01) {
        for (let i = 0; i < N - 1; i++) {
          const a = letters[i], b = letters[i + 1];
          if (elapsed < b.spawnAt) continue;

          const drawGrow = Math.min(1, (elapsed - b.spawnAt) / 280);
          const curBx = a.x + (b.x - a.x) * drawGrow;
          const curBy = a.y + (b.y - a.y) * drawGrow;

          ctx.save();
          ctx.globalAlpha = Math.min(a.spawnAlpha, b.spawnAlpha) * lineGlobalAlpha * 0.78;
          ctx.strokeStyle = (i % 2 === 0) ? pal.gold : pal.primary;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          const mx = (a.x + curBx) / 2;
          const my = (a.y + curBy) / 2 - 22 * (1 - Math.min(a.t, b.t));
          ctx.quadraticCurveTo(mx, my, curBx, curBy);
          ctx.stroke();

          if (drawGrow > 0.6) {
            const sparkT = ((elapsed * 0.002 + i * 0.19) % 1);
            const sx = (1 - sparkT) * (1 - sparkT) * a.x + 2 * (1 - sparkT) * sparkT * mx + sparkT * sparkT * curBx;
            const sy = (1 - sparkT) * (1 - sparkT) * a.y + 2 * (1 - sparkT) * sparkT * my + sparkT * sparkT * curBy;
            ctx.fillStyle = pal.soft;
            ctx.globalAlpha = lineGlobalAlpha * 0.95;
            ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
      }

      // Draw Spawn Ripples + Letters
      ctx.font = `800 ${fontSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < N; i++) {
        const l = letters[i];
        if (l.spawnAlpha <= 0) continue;

        // Visible golden spawn ring as each alphabet generates across the screen
        const ringAge = (elapsed - l.spawnAt) / 650;
        if (ringAge > 0 && ringAge < 1) {
          ctx.save();
          ctx.strokeStyle = pal.gold;
          ctx.globalAlpha = (1 - ringAge) * 0.75;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(l.sx, l.sy, 8 + ringAge * 26, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.rot);
        ctx.scale(l.scale, l.scale);
        ctx.globalAlpha = l.spawnAlpha;

        if (l.t > 0 && l.t < 1) {
          ctx.shadowColor = pal.gold;
          ctx.shadowBlur = 16;
          ctx.fillStyle = pal.gold;
        } else {
          ctx.shadowColor = 'rgba(200, 162, 74, 0.35)';
          ctx.shadowBlur = elapsed > totalAssemEnd ? 10 : 4;
          ctx.fillStyle = l.t >= 1 ? pal.mid : pal.dark;
        }
        ctx.fillText(l.ch, 0, 0);
        ctx.restore();
      }

      // Clean Solid Underline + Shockwave AFTER lines fade out
      if (elapsed > totalAssemEnd) {
        const postT = Math.min(1, (elapsed - totalAssemEnd) / 750);
        const uw = Math.min(W * 0.72, 380) * easeInOut(postT);
        const uy = startY + (layout.lines.length - 1) * lineHeight + fontSize * 0.72;
        const ug = ctx.createLinearGradient(W / 2 - uw / 2, uy, W / 2 + uw / 2, uy);
        ug.addColorStop(0, 'rgba(200,162,74,0)');
        ug.addColorStop(0.5, pal.gold);
        ug.addColorStop(1, 'rgba(200,162,74,0)');
        ctx.fillStyle = ug;
        ctx.fillRect(W / 2 - uw / 2, uy, uw, 3);

        if (postT < 1) {
          ctx.save();
          ctx.strokeStyle = pal.gold;
          ctx.globalAlpha = (1 - postT) * 0.65;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(W / 2, startY + totalH / 2 - 20, 40 + postT * Math.min(W, H) * 0.42, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Roaming School Logo across the screen until full name is formed, then settles above name!
      let lx, ly;
      const roamEnd = totalAssemEnd;
      if (elapsed < roamEnd) {
        const u = elapsed / roamEnd;
        const rx = Math.min(W * 0.36, 290);
        const ry = Math.min(H * 0.28, 190);
        const ang = u * Math.PI * 2.6 - Math.PI * 0.5;
        lx = W / 2 + Math.sin(ang) * rx;
        ly = H / 2 + Math.sin(ang * 2) * ry * 0.55 - 20;
      } else {
        const dockT = easeInOut(Math.min(1, (elapsed - roamEnd) / 650));
        const endAng = Math.PI * 2.6 - Math.PI * 0.5;
        const lastX = W / 2 + Math.sin(endAng) * Math.min(W * 0.36, 290);
        const lastY = H / 2 + Math.sin(endAng * 2) * Math.min(H * 0.28, 190) * 0.55 - 20;
        lx = lastX + (dockX - lastX) * dockT;
        ly = lastY + (dockY - lastY) * dockT;
      }

      trail.push({ x: lx, y: ly, a: 0.72 });
      if (trail.length > 20) trail.shift();
      for (let tIdx = 0; tIdx < trail.length; tIdx++) {
        const tp = trail[tIdx];
        tp.a *= 0.89;
        ctx.fillStyle = pal.soft;
        ctx.globalAlpha = tp.a * 0.45;
        ctx.beginPath(); ctx.arc(tp.x, tp.y, 4 * (tIdx / trail.length), 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      drawLogoEmblem(lx, ly, logoRadius, elapsed * 0.002, 1 + Math.sin(elapsed * 0.004) * 0.08);

      if (elapsed >= introEndMs) {
        close();
        return;
      }
      rafId = requestAnimationFrame(frame);
    }

    const close = () => {
      if (closed) return;
      closed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (!ov.isConnected || ov.classList.contains('sf-intro-hide')) return;
      ov.classList.add('sf-intro-hide');
      revealLoginStage(document.querySelector('.login-wrapper.sf2050-active') || wrapper);
      setTimeout(() => ov.remove(), 600);
    };

    ov.addEventListener('click', close);
    rafId = requestAnimationFrame(frame);
  }

  /* ---------- 3. SIDE STAGES ---------- */
  let sideClockInt = 0;
  function syncSideStage(wrapper, brand) {
    let stage = wrapper.querySelector('.sf2050-side-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.className = 'sf2050-side-stage';
      wrapper.insertBefore(stage, wrapper.querySelector('.login-card'));
    }
    const sig = `${brand.name}|${brand.logo ? 1 : 0}`;
    if (stage.dataset.sig === sig) return;
    stage.dataset.sig = sig;

    const nowDate = new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    stage.innerHTML = `
      <div class="sf-side-left">
        <div class="sf-pro-glass-panel">
          <div style="width:64px;height:64px;margin:0 auto 10px;border-radius:50%;background:linear-gradient(145deg,var(--theme-light),var(--theme-dark));border:2px solid #E5C878;display:flex;align-items:center;justify-content:center;padding:5px;box-shadow:0 10px 24px var(--theme-shadow);">
            ${brand.logo ? `<img src="${escHtml(brand.logo)}" style="width:100%;height:100%;object-fit:contain;border-radius:50%;background:#fff;padding:2px;">` : `<span style="font-size:28px;">🎓</span>`}
          </div>
          <b style="font-size:15px;color:var(--theme-mid);display:block;font-family:Georgia,serif;line-height:1.3;">${escHtml(brand.name)}</b>
          <div style="width:50%;height:1.5px;background:linear-gradient(90deg,transparent,#C8A24A,transparent);margin:8px auto;"></div>
          <div class="sf-pro-stat-row"><span>📚 Smart Learning</span><b>Digital ERP</b></div>
          <div class="sf-pro-stat-row"><span>🎓 Portal Access</span><b>Admin • Staff • Parent</b></div>
        </div>
      </div>

      <div class="sf-side-right">
        <div class="sf-pro-glass-panel" style="text-align:left;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:10.5px;font-weight:800;color:var(--theme-mid);text-transform:uppercase;letter-spacing:0.7px;">Campus Time</span>
            <span style="display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:700;color:#15803d;"><span class="sf2050-status-dot"></span> Online</span>
          </div>
          <div class="sf-pro-clock" id="sf-side-clock-pc">00:00:00</div>
          <div style="font-size:11.5px;color:var(--theme-muted);margin-bottom:10px;">${escHtml(nowDate)}</div>
          <div class="sf-pro-stat-row"><span>🛡️ Connection</span><b>256-Bit Encrypted</b></div>
          <div class="sf-pro-stat-row"><span>⚡ Sync Mode</span><b>Real-Time Cloud</b></div>
        </div>

        <div class="sf-campus-ribbon-mob">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <span class="sf2050-status-dot"></span>
            <div style="min-width:0;">
              <b style="font-size:12px;color:var(--theme-mid);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(brand.name)}</b>
              <small style="font-size:10px;color:var(--theme-muted);">${escHtml(nowDate)} • Smart Campus</small>
            </div>
          </div>
          <b id="sf-side-clock-mob" style="font-family:monospace;font-size:12.5px;color:var(--theme-mid);flex-shrink:0;">00:00</b>
        </div>
      </div>
    `;

    if (sideClockInt) clearInterval(sideClockInt);
    const updClock = () => {
      const pc = document.getElementById('sf-side-clock-pc'), mb = document.getElementById('sf-side-clock-mob');
      if (!pc && !mb) { clearInterval(sideClockInt); sideClockInt = 0; return; }
      const t = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      if (pc) pc.textContent = t;
      if (mb) mb.textContent = t.slice(0, 5);
    };
    updClock();
    sideClockInt = setInterval(updClock, 1000);
  }

  /* ---------- 4. SUNLIT GOD-RAYS & GOLDEN BOKEH BACKGROUND CANVAS ---------- */
  let canvasRaf = 0, activeCanvas = null;
  function stopCanvas() {
    if (canvasRaf) { cancelAnimationFrame(canvasRaf); canvasRaf = 0; }
    if (activeCanvas && activeCanvas.parentNode) activeCanvas.remove();
    activeCanvas = null;
  }
  function startSunlitCanvas(wrapper) {
    if (REDUCED) return;
    if (activeCanvas && document.body.contains(activeCanvas)) return;
    stopCanvas();

    const cv = document.createElement('canvas');
    cv.className = 'sf2050-canvas';
    wrapper.insertBefore(cv, wrapper.firstChild);
    activeCanvas = cv;

    const ctx = cv.getContext('2d');
    const isMob = window.innerWidth < 768;
    const MOTE_COUNT = isMob ? 26 : 55, BOKEH_COUNT = isMob ? 7 : 14;
    let W = 0, H = 0, mouse = { x: 0.5, y: 0.5 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const motes = Array.from({ length: MOTE_COUNT }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: -0.15 - Math.random() * 0.35, r: 1.4 + Math.random() * 2.2, gold: i % 2 === 0, phase: Math.random() * Math.PI * 2 }));
    const bokeh = Array.from({ length: BOKEH_COUNT }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, r: 22 + Math.random() * 44, vx: (Math.random() - 0.5) * 0.18, vy: -0.08 - Math.random() * 0.18, gold: i % 2 === 0, phase: Math.random() * Math.PI * 2 }));
    const onMove = e => { mouse.x = e.clientX / Math.max(1, W); mouse.y = e.clientY / Math.max(1, H); };
    window.addEventListener('resize', resize);
    if (!IS_TOUCH) window.addEventListener('mousemove', onMove, { passive: true });

    let colors = getThemeColors(), frame = 0;
    function tick() {
      if (!document.body.contains(cv) || !wrapper.isConnected) {
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', onMove);
        stopCanvas(); return;
      }
      if (document.hidden) { canvasRaf = requestAnimationFrame(tick); return; }
      if (frame % 45 === 0) colors = getThemeColors();
      frame++;

      ctx.clearRect(0, 0, W, H);
      for (let r = 0; r < 3; r++) {
        const rayX = W * (0.15 + r * 0.35) + Math.sin(frame * 0.008 + r) * 35;
        const grad = ctx.createLinearGradient(rayX, 0, rayX + 220, H);
        grad.addColorStop(0, 'rgba(255, 250, 224, 0.24)');
        grad.addColorStop(0.55, 'rgba(229, 200, 120, 0.07)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(rayX - 60, 0); ctx.lineTo(rayX + 110, 0);
        ctx.lineTo(rayX + 340, H); ctx.lineTo(rayX + 120, H);
        ctx.closePath(); ctx.fill();
      }
      for (const b of bokeh) {
        b.x += b.vx + (mouse.x - 0.5) * 0.2; b.y += b.vy; b.phase += 0.015;
        if (b.y < -80) { b.y = H + 80; b.x = Math.random() * W; }
        if (b.x < -80) b.x = W + 80; if (b.x > W + 80) b.x = -80;
        const grd = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r);
        grd.addColorStop(0, b.gold ? 'rgba(229, 200, 120, 0.20)' : 'rgba(53, 125, 87, 0.14)');
        grd.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      }
      for (const m of motes) {
        m.x += m.vx; m.y += m.vy; m.phase += 0.03;
        if (m.y < -10) { m.y = H + 10; m.x = Math.random() * W; }
        if (m.x < -10) m.x = W + 10; if (m.x > W + 10) m.x = -10;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.gold ? colors.soft : colors.primary;
        ctx.globalAlpha = 0.35 + Math.sin(m.phase) * 0.25; ctx.fill();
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
      cRX += (tRX - cRX) * 0.12; cRY += (tRY - cRY) * 0.12;
      if (!card.classList.contains('sf2050-error-shake')) card.style.transform = `rotateX(${cRX.toFixed(2)}deg) rotateY(${cRY.toFixed(2)}deg)`;
      if (Math.abs(tRX - cRX) > 0.02 || Math.abs(tRY - cRY) > 0.02) raf = requestAnimationFrame(anim);
      else raf = 0;
    }
    wrapper.addEventListener('mousemove', e => {
      if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { tRX = 0; tRY = 0; }
      else {
        const r = card.getBoundingClientRect(), nx = ((e.clientX - r.left) / Math.max(1, r.width)) - 0.5, ny = ((e.clientY - r.top) / Math.max(1, r.height)) - 0.5;
        tRY = Math.max(-5, Math.min(5, nx * 7)); tRX = Math.max(-5, Math.min(5, -ny * 7));
      }
      if (!raf) raf = requestAnimationFrame(anim);
    }, { passive: true });
    wrapper.addEventListener('mouseleave', () => { tRX = 0; tRY = 0; if (!raf) raf = requestAnimationFrame(anim); });
  }

  function enhanceLoginScreen() {
    if (document.documentElement.classList.contains('saas-preboot-landing')) return;
    if (document.getElementById('saas-landing-page')) return;

    const wrapper = document.querySelector('.login-wrapper');
    const card = wrapper && wrapper.querySelector('.login-card');
    if (!wrapper || !card) { stopCanvas(); return; }

    injectStyles();
    wrapper.classList.add('sf2050-active');

    const brand = getSchoolBranding();
    syncSideStage(wrapper, brand);
    playConstellationNameIntro(brand, wrapper, false);
    startSunlitCanvas(wrapper);
    attach3DTilt(wrapper, card);

    const themeWrap = document.querySelector('.login-theme-wrap');
    if (themeWrap && !themeWrap.querySelector('.sf2050-replay-btn') && !REDUCED) {
      const rb = document.createElement('button');
      rb.type = 'button'; rb.className = 'sf2050-replay-btn'; rb.textContent = '✨ Replay';
      rb.onclick = () => playConstellationNameIntro(getSchoolBranding(), document.querySelector('.login-wrapper.sf2050-active'), true);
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
      pill.innerHTML = `<span class="sf2050-status-dot"></span><span>Smart Campus Portal</span>`;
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
        const p = document.getElementById('p'), w = p && p.closest('.pw-wrap');
        if (w && document.querySelector('.login-wrapper.sf2050-active')) {
          w.style.display = 'block'; p.style.display = 'block';
          if (r === 'Parent') { w.classList.add('sf2050-pw-collapsed'); p.tabIndex = -1; }
          else { w.classList.remove('sf2050-pw-collapsed'); p.tabIndex = 0; }
        }
        const ac = document.getElementById('card-' + r);
        if (ac) { ac.classList.remove('sf2050-role-pulse'); void ac.offsetWidth; ac.classList.add('sf2050-role-pulse'); }
      };
    }

    if (!window.__sf2050LoginHooked && typeof window.doLogin === 'function') {
      window.__sf2050LoginHooked = true;
      const _origDoLogin = window.doLogin;
      window.doLogin = async function () {
        const card = document.querySelector('.login-wrapper.sf2050-active .login-card'), btn = card && card.querySelector('.sf2050-login-btn');
        if (btn) { btn.disabled = true; btn.innerHTML = '<span class="sf2050-spinner"></span><span>Authenticating...</span>'; }
        try {
          await _origDoLogin.apply(this, arguments);
          if (sessionStorage.getItem('token')) {
            const wr = document.querySelector('.login-wrapper.sf2050-active');
            if (wr) wr.classList.add('sf2050-success-warp');
          }
        } finally {
          const b = document.querySelector('.login-wrapper.sf2050-active .sf2050-login-btn');
          if (b && !sessionStorage.getItem('token')) { b.disabled = false; b.innerHTML = b.dataset.origHtml || 'Login to Portal'; }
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
            card.style.transform = ''; card.classList.remove('sf2050-error-shake');
            void card.offsetWidth; card.classList.add('sf2050-error-shake');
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