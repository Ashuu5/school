/* =====================================================================
   SCHOOLFIELD 2050 — CYBER-HOLOGRAPHIC COMMAND PORTAL (COMPLETE FILE)
   3D Star-Warp Canvas + Racing Laser Border + HUD Equalizer + Biometric UI
   ===================================================================== */
(function () {
  if (window.__sf2050CyberLoaded) return;
  window.__sf2050CyberLoaded = true;

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_TOUCH = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  function inject2050CyberCss() {
    if (document.getElementById('sf2050-login-style')) return;
    const st = document.createElement('style');
    st.id = 'sf2050-login-style';
    st.textContent = `
html.saas-preboot-landing .sf2050-canvas { display: none !important; }

body .login-wrapper.sf2050-active {
  position: relative;
  overflow: hidden;
  perspective: 1300px;
  background:
    radial-gradient(circle at 50% 42%, rgba(16, 52, 36, 0.72) 0%, #030907 78%),
    #020605 !important;
}

.sf2050-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

/* Perspective Cyber Horizon Grid */
body .login-wrapper.sf2050-active::before {
  content: "";
  position: fixed;
  inset: -20% -30% -5% -30%;
  background-image:
    linear-gradient(to right, rgba(56, 189, 248, 0.11) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(229, 200, 120, 0.14) 1px, transparent 1px);
  background-size: 50px 50px;
  transform: perspective(580px) rotateX(68deg) translateY(22%);
  transform-origin: center bottom;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 66%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 66%);
  animation: sf2050GridRun 9s linear infinite;
  pointer-events: none;
  z-index: 0;
}
@keyframes sf2050GridRun {
  0% { background-position: 0 0; }
  100% { background-position: 0 50px; }
}

/* Volumetric Core Aura behind Card */
body .login-wrapper.sf2050-active::after {
  content: "";
  position: fixed;
  top: 50%; left: 50%;
  width: min(620px, 95vw);
  height: min(620px, 95vw);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, var(--theme-glow, rgba(53,125,87,0.36)) 0%, rgba(200,162,74,0.12) 45%, transparent 72%);
  filter: blur(28px);
  animation: sf2050CoreBreath 4.2s ease-in-out infinite;
  pointer-events: none;
  z-index: 1;
}
@keyframes sf2050CoreBreath {
  0%, 100% { transform: translate(-50%, -50%) scale(0.92); opacity: 0.72; }
  50% { transform: translate(-50%, -50%) scale(1.12); opacity: 1; }
}

/* Theme Button on Dark Cosmos */
body:has(.login-wrapper.sf2050-active) .login-theme-wrap .sidebar-theme-btn {
  background: rgba(8, 22, 16, 0.82) !important;
  backdrop-filter: blur(12px);
  border-color: rgba(229, 200, 120, 0.75) !important;
  color: #F5DF98 !important;
  box-shadow: 0 0 18px rgba(200, 162, 74, 0.28) !important;
}

/* Dark Smoked Cyber-Glass Command Pod */
body .login-wrapper.sf2050-active .login-card {
  position: relative;
  z-index: 3;
  max-width: 430px;
  padding: 28px 26px 24px !important;
  border-radius: 28px !important;
  border: 1px solid rgba(229, 200, 120, 0.25) !important;
  background:
    radial-gradient(circle at var(--mx, 50%) var(--my, 20%), rgba(229, 200, 120, 0.14), transparent 55%),
    linear-gradient(160deg, rgba(10, 26, 19, 0.90) 0%, rgba(4, 11, 8, 0.95) 100%) !important;
  backdrop-filter: blur(22px) saturate(180%);
  -webkit-backdrop-filter: blur(22px) saturate(180%);
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.78),
    0 0 48px var(--theme-glow, rgba(53, 125, 87, 0.35)),
    inset 0 1px 1px rgba(255, 255, 255, 0.16) !important;
  color: #F1F5F9 !important;
  overflow: hidden;
  transform-style: preserve-3d;
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease;
  animation: sf2050LaserBuild 720ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes sf2050LaserBuild {
  0% { opacity: 0; clip-path: inset(0 0 100% 0 round 28px); transform: translateY(28px) scale(0.92); }
  58% { opacity: 1; clip-path: inset(0 0 0% 0 round 28px); }
  100% { opacity: 1; clip-path: inset(0 0 0% 0 round 28px); transform: translateY(0) scale(1); }
}

/* Racing Neon & Gold Laser Border */
.sf2050-border-frame {
  position: absolute;
  inset: 0;
  border-radius: 28px;
  padding: 2px;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 8;
  overflow: hidden;
}
.sf2050-border-frame::before {
  content: "";
  position: absolute;
  top: 50%; left: 50%;
  width: 220%; height: 220%;
  transform: translate(-50%, -50%);
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    var(--gold-soft, #E5C878) 40deg,
    var(--theme-bright, #357D57) 95deg,
    transparent 155deg,
    transparent 200deg,
    #38bdf8 255deg,
    var(--gold-primary, #C8A24A) 315deg,
    transparent 360deg
  );
  animation: sf2050SpinBeam 4s linear infinite;
}
@keyframes sf2050SpinBeam {
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

/* Typing Boosts Laser Speed & Equalizer */
.login-card.sf2050-typing .sf2050-border-frame::before { animation-duration: 1.3s !important; }
.login-card.sf2050-typing .sf2050-eq span { animation-duration: 0.32s !important; background: #38bdf8 !important; }

/* Periodic Holographic Scan Sweep */
body .login-wrapper.sf2050-active .login-card::before {
  content: "";
  position: absolute;
  left: -20%; right: -20%;
  height: 64px;
  top: -90px;
  background: linear-gradient(180deg, transparent, rgba(56, 189, 248, 0.16), rgba(229, 200, 120, 0.22), transparent);
  transform: skewY(-6deg);
  animation: sf2050ScanSweep 5.5s ease-in-out infinite;
  pointer-events: none;
  z-index: 2;
}
@keyframes sf2050ScanSweep {
  0%, 55% { top: -100px; opacity: 0; }
  65% { opacity: 1; }
  100% { top: 115%; opacity: 0; }
}

/* HUD Telemetry Top Bar */
.sf2050-hud-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 6px 11px;
  margin: -4px 0 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(229, 200, 120, 0.24);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.85px;
  color: #CBD5E1;
  position: relative;
  z-index: 4;
  animation: sf2050RiseIn 450ms cubic-bezier(0.22, 1, 0.36, 1) 140ms both;
}
.sf2050-hud-left {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #F5DF98;
  font-weight: 700;
}
.sf2050-hud-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 10px #22c55e;
  animation: sf2050Pulse 1.4s ease-in-out infinite;
}
@keyframes sf2050Pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.45); opacity: 0.55; }
}
.sf2050-eq {
  display: inline-flex;
  align-items: flex-end;
  gap: 2.5px;
  height: 12px;
}
.sf2050-eq span {
  width: 2.5px;
  height: 11px;
  border-radius: 2px;
  background: #E5C878;
  transform-origin: bottom;
  animation: sf2050EqDance 0.85s ease-in-out infinite alternate;
}
.sf2050-eq span:nth-child(2) { animation-delay: 0.15s; }
.sf2050-eq span:nth-child(3) { animation-delay: 0.30s; }
.sf2050-eq span:nth-child(4) { animation-delay: 0.45s; }
.sf2050-eq span:nth-child(5) { animation-delay: 0.60s; }
@keyframes sf2050EqDance {
  0% { transform: scaleY(0.3); opacity: 0.55; }
  100% { transform: scaleY(1); opacity: 1; }
}

/* Triple-Ring Gyroscope Logo */
.sf2050-logo-stage {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 8px auto 12px;
  cursor: pointer;
  z-index: 5;
  animation: sf2050HoverFloat 3.8s ease-in-out infinite;
}
.sf2050-logo-stage img,
.sf2050-logo-stage > div:not(.sf2050-orbit) {
  position: relative;
  z-index: 3;
  margin: 0 !important;
  background: rgba(8, 22, 16, 0.95) !important;
  border: 2px solid #E5C878 !important;
  box-shadow: 0 0 28px var(--theme-glow, rgba(53,125,87,0.5)), inset 0 0 12px rgba(229,200,120,0.28) !important;
  animation: sf2050PopSpring 650ms cubic-bezier(0.34, 1.56, 0.64, 1) 180ms both;
}
.sf2050-orbit {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.sf2050-orbit-1 {
  width: 106px; height: 106px;
  border: 1.5px dashed rgba(229, 200, 120, 0.85);
  border-top-color: #38bdf8;
  animation: sf2050SpinCW 8s linear infinite;
}
.sf2050-orbit-2 {
  width: 120px; height: 120px;
  border: 1.5px solid transparent;
  border-left-color: #38bdf8;
  border-right-color: var(--gold-primary, #C8A24A);
  animation: sf2050SpinCCW 5s linear infinite;
}
.sf2050-orbit-3 {
  width: 132px; height: 132px;
  border: 1px dotted rgba(56, 189, 248, 0.38);
  animation: sf2050SpinCW 15s linear infinite;
}
@keyframes sf2050SpinCW { to { transform: rotate(360deg); } }
@keyframes sf2050SpinCCW { to { transform: rotate(-360deg); } }
@keyframes sf2050HoverFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-7px); }
}

/* Holographic Gradient School Name */
body .login-wrapper.sf2050-active .login-card h2 {
  background: linear-gradient(90deg, #FFFFFF 0%, #F5DF98 50%, #7DD3FC 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #F5DF98 !important;
  font-size: 21px !important;
  margin-bottom: 22px !important;
  animation: sf2050PopSpring 550ms cubic-bezier(0.22, 1, 0.36, 1) 240ms both, sf2050HoloText 5s linear infinite;
}
@keyframes sf2050HoloText { to { background-position: 200% center; } }
body .login-wrapper.sf2050-active .login-card h2::after {
  background: linear-gradient(90deg, transparent, #38bdf8, #E5C878, transparent) !important;
  height: 2px !important;
  box-shadow: 0 0 12px rgba(56, 189, 248, 0.7);
}

/* Arc-Reactor 3D Role Pods */
body .login-wrapper.sf2050-active .role-card-round {
  background: linear-gradient(160deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 100%) !important;
  border: 1.5px solid rgba(229, 200, 120, 0.28) !important;
  color: #CBD5E1 !important;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.38), inset 0 1px 1px rgba(255,255,255,0.14) !important;
  position: relative;
  z-index: 4;
  transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1), border-color 240ms ease, box-shadow 240ms ease !important;
}
body .login-wrapper.sf2050-active #card-Admin { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 270ms both; }
body .login-wrapper.sf2050-active #card-Teacher { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 340ms both; }
body .login-wrapper.sf2050-active #card-Parent { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 410ms both; }

body .login-wrapper.sf2050-active .role-card-round:hover {
  transform: translateY(-5px) scale(1.07) !important;
  border-color: #38bdf8 !important;
  box-shadow: 0 12px 24px rgba(0,0,0,0.5), 0 0 18px rgba(56, 189, 248, 0.35) !important;
}
body .login-wrapper.sf2050-active .role-card-round:active { transform: scale(0.93) !important; }
body .login-wrapper.sf2050-active .role-card-round.active {
  background: linear-gradient(155deg, var(--theme-light, #2D6D4B), var(--theme-deep, #0A1F14)) !important;
  color: #F5DF98 !important;
  border-color: #E5C878 !important;
  box-shadow: 0 8px 24px rgba(0,0,0,0.55), 0 0 20px var(--theme-glow, rgba(53,125,87,0.55)) !important;
}

.login-wrapper.sf2050-active .role-card-round.sf2050-role-pulse::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid #38bdf8;
  animation: sf2050Ripple 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  pointer-events: none;
}
@keyframes sf2050Ripple {
  0% { transform: scale(0.88); opacity: 0.95; }
  100% { transform: scale(1.48); opacity: 0; }
}

/* Cyber-Glass Inputs + Autofill Dark Override */
body .login-wrapper.sf2050-active .login-card input {
  background: rgba(6, 18, 14, 0.84) !important;
  border: 1.5px solid rgba(229, 200, 120, 0.32) !important;
  color: #F8FAFC !important;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.55), 0 1px 0 rgba(255,255,255,0.08) !important;
}
body .login-wrapper.sf2050-active .login-card input::placeholder { color: #94A3B8 !important; }
body .login-wrapper.sf2050-active .login-card input:focus {
  background: rgba(9, 28, 21, 0.95) !important;
  border-color: #38bdf8 !important;
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.25), 0 0 18px rgba(56, 189, 248, 0.22) !important;
  transform: translateY(-2px) scale(1.01);
}
body .login-wrapper.sf2050-active .login-card input:-webkit-autofill,
body .login-wrapper.sf2050-active .login-card input:-webkit-autofill:hover,
body .login-wrapper.sf2050-active .login-card input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px #071510 inset !important;
  -webkit-text-fill-color: #F8FAFC !important;
  caret-color: #F8FAFC !important;
}
body .login-wrapper.sf2050-active .pw-eye-btn { color: #E5C878 !important; }

/* Smooth Morph for Password Collapse */
body .login-wrapper.sf2050-active #u { animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 460ms both; }
body .login-wrapper.sf2050-active .pw-wrap {
  position: relative; z-index: 4;
  max-height: 75px;
  opacity: 1;
  transition: max-height 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, margin 300ms ease, transform 260ms ease;
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 520ms both;
}
body .login-wrapper.sf2050-active .pw-wrap.sf2050-pw-collapsed {
  max-height: 0 !important;
  opacity: 0 !important;
  margin-bottom: 0 !important;
  transform: translateY(-8px) scale(0.97) !important;
  overflow: hidden !important;
  pointer-events: none !important;
}

/* Biometric Cyber Login Button */
body .login-wrapper.sf2050-active .sf2050-login-btn {
  position: relative;
  z-index: 4;
  overflow: hidden !important;
  letter-spacing: 0.6px;
  border: 1.5px solid rgba(229, 200, 120, 0.85) !important;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5), 0 0 22px var(--theme-glow, rgba(53,125,87,0.45)) !important;
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 570ms both;
}
body .login-wrapper.sf2050-active .sf2050-login-btn::after {
  content: "";
  position: absolute;
  top: -30%; left: -65%;
  width: 45%; height: 160%;
  background: linear-gradient(110deg, transparent 20%, rgba(255, 255, 255, 0.52) 50%, transparent 80%);
  transform: skewX(-20deg);
  animation: sf2050BtnSheen 3.2s ease-in-out 1s infinite;
  pointer-events: none;
}
@keyframes sf2050BtnSheen {
  0%, 60% { left: -65%; }
  100% { left: 135%; }
}

.sf2050-spinner {
  width: 16px; height: 16px;
  border: 2.5px solid rgba(255, 255, 255, 0.3);
  border-top-color: #38bdf8;
  border-right-color: #F5DF98;
  border-radius: 50%;
  display: inline-block;
  animation: sf2050SpinCW 0.6s linear infinite;
}

/* Support Info Legibility on Dark Pod */
body .login-wrapper.sf2050-active #sh-owner-support {
  position: relative; z-index: 4;
  border-top-color: rgba(229, 200, 120, 0.25) !important;
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 630ms both;
}
body .login-wrapper.sf2050-active #sh-owner-support > div:first-child {
  background: rgba(255, 255, 255, 0.06) !important;
  border-color: rgba(229, 200, 120, 0.25) !important;
  color: #E2E8F0 !important;
}
body .login-wrapper.sf2050-active #sh-owner-support a[href^="tel:"] {
  color: #7DD3FC !important;
}

/* Error Cyber-Shake */
body .login-wrapper.sf2050-active .login-card.sf2050-error-shake {
  animation: sf2050Shake 460ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both !important;
  border-color: #ef4444 !important;
  box-shadow: 0 24px 60px rgba(239, 68, 68, 0.4), 0 0 32px rgba(239, 68, 68, 0.55) !important;
}
@keyframes sf2050Shake {
  0%, 100% { transform: translateX(0); }
  15%, 45%, 75% { transform: translateX(-9px) rotate(-0.7deg); }
  30%, 60%, 90% { transform: translateX(9px) rotate(0.7deg); }
}

/* Success Hyper-Warp Exit */
.login-wrapper.sf2050-success-warp .login-card {
  animation: sf2050WarpOut 380ms cubic-bezier(0.4, 0, 0.2, 1) forwards !important;
}
@keyframes sf2050WarpOut {
  to { opacity: 0; transform: scale(1.1) translateY(-16px); filter: blur(8px); }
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
  body .login-wrapper.sf2050-active .login-card { padding: 24px 16px 20px !important; }
  .sf2050-orbit-1 { width: 96px; height: 96px; }
  .sf2050-orbit-2 { width: 108px; height: 108px; }
  .sf2050-orbit-3 { width: 118px; height: 118px; }
}

@media (prefers-reduced-motion: reduce) {
  body .login-wrapper.sf2050-active::before,
  body .login-wrapper.sf2050-active::after,
  body .login-wrapper.sf2050-active .login-card::before,
  .sf2050-border-frame::before,
  .sf2050-orbit,
  .sf2050-logo-stage,
  .sf2050-eq span,
  .sf2050-hud-dot,
  .sf2050-login-btn::after { animation: none !important; }
  .sf2050-canvas { display: none !important; }
}
`;
    document.head.appendChild(st);
  }

  /* ---------- 2. 3D STAR-WARP + CLICK SHOCKWAVE CANVAS ---------- */
  let canvasRaf = 0;
  let activeCanvas = null;
  let ripples = [];

  function stopCanvas() {
    if (canvasRaf) { cancelAnimationFrame(canvasRaf); canvasRaf = 0; }
    if (activeCanvas && activeCanvas.parentNode) activeCanvas.remove();
    activeCanvas = null;
    ripples = [];
  }

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      theme: (cs.getPropertyValue('--theme-bright') || '#357D57').trim(),
      gold: (cs.getPropertyValue('--gold-soft') || '#E5C878').trim(),
      cyan: '#38bdf8'
    };
  }

  function startWarpCanvas(wrapper) {
    if (REDUCED) return;
    if (activeCanvas && document.body.contains(activeCanvas)) return;
    stopCanvas();

    const cv = document.createElement('canvas');
    cv.className = 'sf2050-canvas';
    wrapper.insertBefore(cv, wrapper.firstChild);
    activeCanvas = cv;

    const ctx = cv.getContext('2d');
    const isMob = window.innerWidth < 768;
    const STAR_COUNT = isMob ? 48 : 85;
    let W = 0, H = 0, CX = 0, CY = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      CX = W / 2;
      CY = H / 2;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
      x: (Math.random() - 0.5) * W * 1.4,
      y: (Math.random() - 0.5) * H * 1.4,
      z: Math.random() * 900 + 100,
      pz: 900,
      cType: i % 3
    }));

    const onTap = e => {
      if (!wrapper.isConnected) return;
      const x = e.clientX ?? (e.touches?.[0]?.clientX || CX);
      const y = e.clientY ?? (e.touches?.[0]?.clientY || CY);
      ripples.push({ x, y, r: 6, alpha: 0.75 });
      if (ripples.length > 6) ripples.shift();
    };
    window.addEventListener('resize', resize);
    wrapper.addEventListener('pointerdown', onTap, { passive: true });

    let pal = getPalette();
    let frame = 0;

    function tick() {
      if (!document.body.contains(cv) || !wrapper.isConnected) {
        window.removeEventListener('resize', resize);
        wrapper.removeEventListener('pointerdown', onTap);
        stopCanvas();
        return;
      }
      if (document.hidden) {
        canvasRaf = requestAnimationFrame(tick);
        return;
      }
      if (frame % 45 === 0) pal = getPalette();
      frame++;

      ctx.clearRect(0, 0, W, H);
      const speed = document.querySelector('.login-card.sf2050-typing') ? 5.2 : 2.1;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= speed;
        if (s.z <= 12) {
          s.x = (Math.random() - 0.5) * W * 1.4;
          s.y = (Math.random() - 0.5) * H * 1.4;
          s.z = 950;
          s.pz = 950;
        }
        const sx = CX + (s.x / s.z) * 380;
        const sy = CY + (s.y / s.z) * 380;
        const px = CX + (s.x / s.pz) * 380;
        const py = CY + (s.y / s.pz) * 380;

        if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) continue;

        const size = Math.max(0.7, (1 - s.z / 950) * 2.8);
        const alpha = Math.min(0.95, (1 - s.z / 950) * 0.9);
        const col = s.cType === 0 ? pal.gold : (s.cType === 1 ? pal.cyan : pal.theme);

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = col;
        ctx.globalAlpha = alpha * 0.7;
        ctx.lineWidth = size;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, sy, size * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      // Click / Tap Cyber Shockwaves
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 4.5;
        rp.alpha *= 0.93;
        if (rp.alpha < 0.03) { ripples.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = pal.cyan;
        ctx.globalAlpha = rp.alpha;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      canvasRaf = requestAnimationFrame(tick);
    }

    canvasRaf = requestAnimationFrame(tick);
  }

  /* ---------- 3. 3D PARALLAX & HUD CLOCK ---------- */
  function attach3DPodTilt(wrapper, card) {
    if (REDUCED || IS_TOUCH || card.dataset.sf2050Tilt === '1') return;
    card.dataset.sf2050Tilt = '1';
    let tRX = 0, tRY = 0, cRX = 0, cRY = 0, raf = 0;

    function anim() {
      if (!card.isConnected) { raf = 0; return; }
      cRX += (tRX - cRX) * 0.14;
      cRY += (tRY - cRY) * 0.14;
      if (!card.classList.contains('sf2050-error-shake')) {
        card.style.transform = `rotateX(${cRX.toFixed(2)}deg) rotateY(${cRY.toFixed(2)}deg)`;
      }
      if (Math.abs(tRX - cRX) > 0.02 || Math.abs(tRY - cRY) > 0.02) raf = requestAnimationFrame(anim);
      else raf = 0;
    }

    wrapper.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(((e.clientX - r.left) / Math.max(1, r.width)) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(((e.clientY - r.top) / Math.max(1, r.height)) * 100).toFixed(1)}%`);

      if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        tRX = 0; tRY = 0;
      } else {
        const nx = ((e.clientX - r.left) / Math.max(1, r.width)) - 0.5;
        const ny = ((e.clientY - r.top) / Math.max(1, r.height)) - 0.5;
        tRY = Math.max(-6, Math.min(6, nx * 10));
        tRX = Math.max(-6, Math.min(6, -ny * 10));
      }
      if (!raf) raf = requestAnimationFrame(anim);
    }, { passive: true });

    wrapper.addEventListener('mouseleave', () => {
      tRX = 0; tRY = 0;
      if (!raf) raf = requestAnimationFrame(anim);
    });
  }

  let clockInt = 0;
  function startHudClock(el) {
    if (clockInt) clearInterval(clockInt);
    const upd = () => {
      if (!el.isConnected) { clearInterval(clockInt); clockInt = 0; return; }
      el.textContent = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };
    upd();
    clockInt = setInterval(upd, 1000);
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

    inject2050CyberCss();
    wrapper.classList.add('sf2050-active');
    startWarpCanvas(wrapper);
    attach3DPodTilt(wrapper, card);

    if (card.dataset.sf2050Enhanced === '1') return;
    card.dataset.sf2050Enhanced = '1';

    // 1. Racing Laser Border Frame
    if (!card.querySelector('.sf2050-border-frame')) {
      const bf = document.createElement('div');
      bf.className = 'sf2050-border-frame';
      card.appendChild(bf);
    }

    // 2. HUD Telemetry Top Strip + Live Equalizer
    if (!card.querySelector('.sf2050-hud-bar')) {
      const hud = document.createElement('div');
      hud.className = 'sf2050-hud-bar';
      hud.innerHTML = `<div class="sf2050-hud-left"><span class="sf2050-hud-dot"></span><span>PORTAL // 2050</span></div><div style="display:flex;align-items:center;gap:8px;"><div class="sf2050-eq"><span></span><span></span><span></span><span></span><span></span></div><span id="sf2050-clock">00:00:00</span></div>`;
      card.insertBefore(hud, card.firstChild);
      startHudClock(hud.querySelector('#sf2050-clock'));
    }

    // 3. Triple-Ring Gyroscope around School Logo (skip HUD bar)
    const logoBox = Array.from(card.children).find(el => !el.classList.contains('sf2050-hud-bar') && !el.classList.contains('sf2050-border-frame'));
    if (logoBox && !logoBox.classList.contains('sf2050-logo-stage')) {
      logoBox.classList.add('sf2050-logo-stage');
      logoBox.insertAdjacentHTML('afterbegin', '<span class="sf2050-orbit sf2050-orbit-1"></span><span class="sf2050-orbit sf2050-orbit-2"></span><span class="sf2050-orbit sf2050-orbit-3"></span>');
    }

    // 4. Typing boosts laser & equalizer speed
    let typeT = 0;
    card.addEventListener('input', () => {
      card.classList.add('sf2050-typing');
      clearTimeout(typeT);
      typeT = setTimeout(() => card.classList.remove('sf2050-typing'), 550);
    });

    // 5. Biometric Login Button
    const loginBtn = card.querySelector('button[onclick*="doLogin"]');
    if (loginBtn) {
      loginBtn.classList.add('sf2050-login-btn');
      loginBtn.innerHTML = `<span>⚡</span><span>${loginBtn.textContent.trim() || 'Access Portal'}</span>`;
      loginBtn.dataset.origHtml = loginBtn.innerHTML;
    }

    // 6. Sync Password Collapse if Parent already active
    const curRole = document.getElementById('role')?.value || 'Admin';
    const pwWrap = document.getElementById('p')?.closest('.pw-wrap');
    if (pwWrap && curRole === 'Parent') {
      pwWrap.style.display = 'block';
      pwWrap.classList.add('sf2050-pw-collapsed');
    }
  }

  /* ---------- 4. KINETIC ROLE, LOGIN & ERROR HOOKS ---------- */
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
          btn.innerHTML = '<span class="sf2050-spinner"></span><span>VERIFYING IDENTITY...</span>';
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
            b.innerHTML = b.dataset.origHtml || '⚡ Login to Portal';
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