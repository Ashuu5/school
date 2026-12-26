/* ============================================================
   SCHOOLFIELD 2050 — FUTURISTIC HOLOGRAPHIC LOGIN MOTION ENGINE
   Single self-contained file for PC, Mobile & Android APK
   ============================================================ */
(function () {
  if (window.__sf2050LoginLoaded) return;
  window.__sf2050LoginLoaded = true;

  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_TOUCH = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  /* ---------- 1. INJECT SCOPED 2050 MOTION CSS ---------- */
  function inject2050Styles() {
    if (document.getElementById('sf2050-login-style')) return;
    const st = document.createElement('style');
    st.id = 'sf2050-login-style';
    st.textContent = `
/* Hide nothing when landing page is active */
html.saas-preboot-landing .sf2050-canvas { display: none !important; }

.login-wrapper.sf2050-active {
  position: relative;
  overflow: hidden;
  perspective: 1200px;
  background:
    radial-gradient(circle at 18% 15%, var(--theme-tint, #E1EFE4) 0%, transparent 45%),
    radial-gradient(circle at 84% 82%, rgba(200, 162, 74, 0.16) 0%, transparent 48%);
}

/* Futuristic Canvas & Perspective Holo Grid */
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
  inset: -40% -20% 0 -20%;
  background-image:
    linear-gradient(to right, rgba(200, 162, 74, 0.09) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(200, 162, 74, 0.09) 1px, transparent 1px);
  background-size: 46px 46px;
  transform: perspective(650px) rotateX(62deg) translateY(18%);
  transform-origin: center bottom;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 72%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 72%);
  animation: sf2050GridDrift 16s linear infinite;
  pointer-events: none;
  z-index: 0;
}

@keyframes sf2050GridDrift {
  0% { background-position: 0 0; }
  100% { background-position: 0 46px; }
}

/* 2050 Holo-Glass Terminal Card */
.login-wrapper.sf2050-active .login-card {
  position: relative;
  z-index: 2;
  background: linear-gradient(155deg, rgba(255, 253, 249, 0.90) 0%, rgba(250, 245, 232, 0.82) 100%) !important;
  backdrop-filter: blur(18px) saturate(165%);
  -webkit-backdrop-filter: blur(18px) saturate(165%);
  border: 1.5px solid rgba(200, 162, 74, 0.55) !important;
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
  0% {
    opacity: 0;
    transform: translateY(36px) scale(0.88) rotateX(8deg);
    filter: blur(8px);
  }
  70% {
    opacity: 1;
    filter: blur(0);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1) rotateX(0deg);
    filter: blur(0);
  }
}

/* Periodic Holographic Scan Beam across Card */
.login-wrapper.sf2050-active .login-card::before {
  content: "";
  position: absolute;
  left: -20%;
  right: -20%;
  height: 70px;
  top: -90px;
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

/* HUD Glowing Corner Brackets */
.sf2050-hud-corners {
  position: absolute;
  inset: 10px;
  pointer-events: none;
  z-index: 3;
}
.sf2050-hud-corners span {
  position: absolute;
  width: 16px;
  height: 16px;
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

/* Orbital Gyroscope Logo Stage */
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
  width: 106px;
  height: 106px;
  border: 1.5px dashed rgba(200, 162, 74, 0.72);
  border-top-color: var(--theme-bright, #357D57);
  animation: sf2050SpinCW 9s linear infinite;
}
.sf2050-orbit-2 {
  width: 118px;
  height: 118px;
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

/* Title & 2050 Quantum Status Pill */
.login-wrapper.sf2050-active .login-card h2 {
  animation: sf2050RiseIn 480ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
}
.login-wrapper.sf2050-active .login-card h2::after {
  animation: sf2050LineExpand 650ms cubic-bezier(0.22, 1, 0.36, 1) 280ms both;
}
@keyframes sf2050LineExpand {
  from { width: 0%; opacity: 0; }
  to { width: 70%; opacity: 1; }
}

.sf2050-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 11px;
  border-radius: 50px;
  background: var(--theme-tint, #E1EFE4);
  border: 1px solid rgba(200, 162, 74, 0.55);
  color: var(--theme-mid, #19472F);
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.9px;
  text-transform: uppercase;
  margin-bottom: 14px;
  animation: sf2050RiseIn 450ms cubic-bezier(0.22, 1, 0.36, 1) 220ms both;
}
.sf2050-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
  animation: sf2050DotPulse 1.6s ease-in-out infinite;
}
@keyframes sf2050DotPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.45); opacity: 0.55; }
}

/* Role Cards: Spring Stagger + Shockwave + Kinetic Hover */
.login-wrapper.sf2050-active .role-card-round {
  position: relative;
  z-index: 4;
  transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 240ms ease, border-color 240ms ease !important;
}
.login-wrapper.sf2050-active #card-Admin { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 260ms both; }
.login-wrapper.sf2050-active #card-Teacher { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 330ms both; }
.login-wrapper.sf2050-active #card-Parent { animation: sf2050PopSpring 500ms cubic-bezier(0.34, 1.56, 0.64, 1) 400ms both; }

.login-wrapper.sf2050-active .role-card-round:hover {
  transform: translateY(-5px) scale(1.06) !important;
  box-shadow: 0 12px 24px var(--theme-shadow, rgba(14,43,28,0.28)) !important;
}
.login-wrapper.sf2050-active .role-card-round:active {
  transform: scale(0.94) !important;
}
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

/* Inputs & Smooth Morph for Password Collapse */
.login-wrapper.sf2050-active #u,
.login-wrapper.sf2050-active .pw-wrap,
.login-wrapper.sf2050-active #sh-owner-support {
  position: relative;
  z-index: 4;
}
.login-wrapper.sf2050-active #u {
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 450ms both;
}
.login-wrapper.sf2050-active .pw-wrap {
  max-height: 75px;
  opacity: 1;
  overflow: visible;
  transition: max-height 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, margin 300ms ease, transform 260ms ease;
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 510ms both;
}
.login-wrapper.sf2050-active .pw-wrap.sf2050-pw-collapsed {
  max-height: 0 !important;
  opacity: 0 !important;
  margin-bottom: 0 !important;
  transform: translateY(-8px) scale(0.97) !important;
  overflow: hidden !important;
  pointer-events: none !important;
}

.login-wrapper.sf2050-active .login-card input:focus {
  transform: translateY(-2px) scale(1.01);
}

/* Login Button: Plasma Gold Sheen & Hyperdrive Spinner */
.login-wrapper.sf2050-active .sf2050-login-btn {
  position: relative;
  z-index: 4;
  overflow: hidden !important;
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 560ms both;
}
.login-wrapper.sf2050-active .sf2050-login-btn::after {
  content: "";
  position: absolute;
  top: -30%;
  left: -65%;
  width: 45%;
  height: 160%;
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
  width: 16px;
  height: 16px;
  border: 2.5px solid rgba(255, 255, 255, 0.35);
  border-top-color: #F5DF98;
  border-radius: 50%;
  display: inline-block;
  animation: sf2050SpinCW 0.65s linear infinite;
}

/* Support Footer Entrance */
.login-wrapper.sf2050-active #sh-owner-support {
  animation: sf2050RiseIn 460ms cubic-bezier(0.22, 1, 0.36, 1) 620ms both;
}

/* Wrong Password / Error Laser Shake */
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

/* Warp-out on Success */
.login-wrapper.sf2050-success-warp .login-card {
  animation: sf2050WarpOut 380ms cubic-bezier(0.4, 0, 0.2, 1) forwards !important;
}
@keyframes sf2050WarpOut {
  to { opacity: 0; transform: scale(1.07) translateY(-14px); filter: blur(6px); }
}

/* Shared Keyframes */
@keyframes sf2050PopSpring {
  0% { opacity: 0; transform: scale(0.65) translateY(14px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes sf2050RiseIn {
  0% { opacity: 0; transform: translateY(16px); }
  100% { opacity: 1; transform: translateY(0); }
}

/* Mobile Responsive Tweaks */
@media (max-width: 480px) {
  .sf2050-orbit-1 { width: 96px; height: 96px; }
  .sf2050-orbit-2 { width: 108px; height: 108px; }
  .login-wrapper.sf2050-active .login-card::before { animation-duration: 7s; }
}

/* Accessibility Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .login-wrapper.sf2050-active::before,
  .login-wrapper.sf2050-active .login-card::before,
  .sf2050-orbit,
  .sf2050-logo-stage,
  .sf2050-login-btn::after,
  .sf2050-status-dot { animation: none !important; }
  .sf2050-canvas { display: none !important; }
}
`;
    document.head.appendChild(st);
  }

  /* ---------- 2. 2050 QUANTUM PARTICLE CANVAS ---------- */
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
    const COUNT = isMob ? 24 : 44;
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
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55 - 0.12,
      r: 1.4 + Math.random() * 2.2,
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
      if (document.hidden) {
        canvasRaf = requestAnimationFrame(tick);
        return;
      }
      if (frame % 45 === 0) colors = getThemeColors();
      frame++;

      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.03;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;

        // Subtle cursor attraction on PC
        if (!IS_TOUCH && mouse.x > 0) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            p.x += (dx / dist) * 0.28;
            p.y += (dy / dist) * 0.28;
          }
        }

        const alpha = 0.35 + Math.sin(p.phase) * 0.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? colors.gold : colors.primary;
        ctx.globalAlpha = alpha;
        ctx.fill();

        // Neural links
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < (isMob ? 90 : 125)) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = (p.gold || q.gold) ? colors.soft : colors.primary;
            ctx.globalAlpha = (1 - d / (isMob ? 90 : 125)) * 0.22;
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

  /* ---------- 3. ENHANCE LOGIN CARD DOM & INTERACTIONS ---------- */
  function attach3DTilt(wrapper, card) {
    if (REDUCED || IS_TOUCH || card.dataset.sf2050Tilt === '1') return;
    card.dataset.sf2050Tilt = '1';
    let targetRX = 0, targetRY = 0, curRX = 0, curRY = 0, raf = 0;

    function anim() {
      if (!card.isConnected) { raf = 0; return; }
      curRX += (targetRX - curRX) * 0.12;
      curRY += (targetRY - curRY) * 0.12;
      if (!card.classList.contains('sf2050-error-shake')) {
        card.style.transform = `rotateX(${curRX.toFixed(2)}deg) rotateY(${curRY.toFixed(2)}deg)`;
      }
      if (Math.abs(targetRX - curRX) > 0.02 || Math.abs(targetRY - curRY) > 0.02) {
        raf = requestAnimationFrame(anim);
      } else {
        raf = 0;
      }
    }

    wrapper.addEventListener('mousemove', e => {
      if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        targetRX = 0; targetRY = 0;
      } else {
        const r = card.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / Math.max(1, r.width)) - 0.5;
        const ny = ((e.clientY - r.top) / Math.max(1, r.height)) - 0.5;
        targetRY = Math.max(-5, Math.min(5, nx * 8));
        targetRX = Math.max(-5, Math.min(5, -ny * 8));
      }
      if (!raf) raf = requestAnimationFrame(anim);
    }, { passive: true });

    wrapper.addEventListener('mouseleave', () => {
      targetRX = 0; targetRY = 0;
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

    inject2050Styles();

    if (!wrapper.classList.contains('sf2050-active')) {
      wrapper.classList.add('sf2050-active');
    }

    startParticles(wrapper);
    attach3DTilt(wrapper, card);

    if (card.dataset.sf2050Enhanced === '1') return;
    card.dataset.sf2050Enhanced = '1';

    // 1. HUD corner brackets
    if (!card.querySelector('.sf2050-hud-corners')) {
      const hud = document.createElement('div');
      hud.className = 'sf2050-hud-corners';
      hud.innerHTML = '<span></span><span></span><span></span><span></span>';
      card.appendChild(hud);
    }

    // 2. Orbital Gyroscope around School Logo
    const logoBox = card.firstElementChild;
    if (logoBox && !logoBox.classList.contains('sf2050-logo-stage')) {
      logoBox.classList.add('sf2050-logo-stage');
      logoBox.insertAdjacentHTML('afterbegin', '<span class="sf2050-orbit sf2050-orbit-1"></span><span class="sf2050-orbit sf2050-orbit-2"></span>');
    }

    // 3. 2050 Portal Status Pill below Title
    const h2 = card.querySelector('h2');
    if (h2 && !card.querySelector('.sf2050-status-pill')) {
      const pill = document.createElement('div');
      pill.className = 'sf2050-status-pill';
      pill.innerHTML = '<span class="sf2050-status-dot"></span><span>Smart Portal 2050 • Ready</span>';
      h2.insertAdjacentElement('afterend', pill);
    }

    // 4. Mark Login Submit Button
    const loginBtn = card.querySelector('button[onclick*="doLogin"]');
    if (loginBtn) {
      loginBtn.classList.add('sf2050-login-btn');
      loginBtn.dataset.origHtml = loginBtn.innerHTML;
    }

    // 5. Sync initial role state for smooth password box
    const curRole = document.getElementById('role')?.value || 'Admin';
    const pwWrap = document.getElementById('p')?.closest('.pw-wrap');
    if (pwWrap && curRole === 'Parent') {
      pwWrap.style.display = 'block';
      pwWrap.classList.add('sf2050-pw-collapsed');
    }
  }

  /* ---------- 4. WRAP setRole, doLogin & toast FOR KINETIC FEEDBACK ---------- */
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
          // If token set, trigger warp-out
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

  /* ---------- 5. OBSERVE & BOOT ---------- */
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