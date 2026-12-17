(function () {
  try {
    const params = new URLSearchParams(location.search);
    if (params.get('motion') === 'off' || localStorage.getItem('ui2-motion') === 'off') return;
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    if (!mqDesktop.matches) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hc = navigator.hardwareConcurrency || 8;
    const dm = navigator.deviceMemory || 8;
    const lite = !reduced && (hc <= 4 || dm <= 4);

    if (reduced) document.documentElement.classList.add('ui2-reduced');
    if (lite) document.documentElement.classList.add('ui2-lite');

    // Inject scoped desktop-only motion CSS
    if (!document.getElementById('ui2-motion-css')) {
      const st = document.createElement('style');
      st.id = 'ui2-motion-css';
      st.textContent = `
@media (min-width: 1024px) {
  :root {
    --ui2-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
    --ui2-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  html.ui2-theming * {
    transition: background-color 350ms ease, border-color 350ms ease, color 350ms ease, fill 350ms ease, stroke 350ms ease !important;
  }

  /* Pre-hide state (cleared by JS 2s safety fallback as well) */
  .ui2-prehide { opacity: 0 !important; }

  /* 1. Header bar & pills */
  @keyframes ui2HeaderIn { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }
  .ui2-header-in { animation: ui2HeaderIn 360ms var(--ui2-ease-out) both; }
  #admin-pc-topbar button, #admin-pc-topbar select, #sa-pc-topbar button, #sa-pc-topbar select {
    transition: transform 180ms var(--ui2-ease-out);
  }
  #admin-pc-topbar button:hover, #admin-pc-topbar select:hover, #sa-pc-topbar button:hover, #sa-pc-topbar select:hover {
    transform: translateY(-2px);
  }
  #admin-pc-topbar button:active, #admin-pc-topbar select:active, #sa-pc-topbar button:active, #sa-pc-topbar select:active {
    transform: scale(0.97); transition-duration: 90ms;
  }
  @keyframes ui2BellWiggle {
    0% { transform: rotate(0deg); }
    20% { transform: rotate(12deg); }
    40% { transform: rotate(-12deg); }
    60% { transform: rotate(10deg); }
    80% { transform: rotate(-8deg); }
    100% { transform: rotate(0deg); }
  }
  .ui2-wiggle { animation: ui2BellWiggle 400ms var(--ui2-ease-out); }

  /* 2. Dropdowns (pure CSS on mount/open) */
  @keyframes ui2DropOpen {
    from { opacity: 0; transform: translateY(-8px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes ui2DropItem {
    from { opacity: 0; transform: translateY(-4px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes ui2Pop {
    from { transform: scale(0); }
    to { transform: scale(1); }
  }
  .pc-theme-menu.open, .theme-dropdown.open, .sidebar-theme-menu.open {
    transform-origin: top center;
    animation: ui2DropOpen 200ms var(--ui2-ease-spring) both;
  }
  .pc-theme-menu.open .theme-option, .theme-dropdown.open .theme-option, .sidebar-theme-menu.open .theme-option {
    animation: ui2DropItem 180ms var(--ui2-ease-out) both;
  }
  .pc-theme-menu.open .theme-option:nth-child(2) { animation-delay: 25ms; }
  .pc-theme-menu.open .theme-option:nth-child(3) { animation-delay: 50ms; }
  .pc-theme-menu.open .theme-option:nth-child(4) { animation-delay: 75ms; }
  .pc-theme-menu.open .theme-option:nth-child(5) { animation-delay: 100ms; }
  .pc-theme-menu.open .theme-option:nth-child(6) { animation-delay: 125ms; }
  .pc-theme-menu.open .theme-option:nth-child(7) { animation-delay: 150ms; }
  .pc-theme-menu.open .theme-option:nth-child(8) { animation-delay: 175ms; }
  .pc-theme-menu.open .theme-option:nth-child(n+9) { animation-delay: 200ms; }
  .theme-option .theme-dot { transition: transform 180ms var(--ui2-ease-spring); }
  .theme-option:hover .theme-dot { transform: scale(1.15); }
  .theme-option.active::after { animation: ui2Pop 220ms var(--ui2-ease-spring) both; }

  /* 3 & 4. Page entrance cards + icon pop */
  @keyframes ui2CardIn {
    from { opacity: 0; transform: translateY(18px) scale(0.97); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes ui2IconPop {
    from { transform: scale(0.85); }
    to { transform: scale(1); }
  }
  .ui2-card-in {
    animation: ui2CardIn 420ms var(--ui2-ease-out) both;
    animation-delay: var(--ui2-delay, 0ms);
  }
  .ui2-icon-pop {
    animation: ui2IconPop 360ms var(--ui2-ease-spring) both;
    animation-delay: calc(var(--ui2-delay, 0ms) + 120ms);
  }

  /* 5. Card hover & press (transform only, never box-shadow) */
  .pc-hub-card { transition: transform 220ms var(--ui2-ease-out) !important; }
  .pc-hub-card:hover { transform: translateY(-4px) !important; }
  .pc-hub-card:active { transform: scale(0.97) !important; transition-duration: 90ms !important; }
  .pc-hub-card .pc-hub-icon { transition: transform 220ms var(--ui2-ease-spring); }
  .pc-hub-card:hover .pc-hub-icon { transform: scale(1.08) rotate(-3deg); }

  /* 6. Module / page transitions */
  @keyframes ui2PageIn {
    from { opacity: 0; transform: translateY(14px) scale(0.985); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes ui2PageBack {
    from { opacity: 0; transform: translateY(8px) scale(0.99); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  .ui2-page-in { animation: ui2PageIn 320ms var(--ui2-ease-out) both; }
  .ui2-page-back { animation: ui2PageBack 220ms var(--ui2-ease-out) both; }

  /* 7. Progress bars */
  @keyframes ui2BarReveal {
    from { clip-path: inset(0 100% 0 0 round 999px); }
    to { clip-path: inset(0 0 0 0 round 999px); }
  }
  .ui2-bar-fill {
    animation: ui2BarReveal 900ms var(--ui2-ease-out) both;
    animation-delay: var(--ui2-delay, 0ms);
  }

  /* 8. Attendance donut & P/A/L pills */
  @keyframes ui2DonutDraw {
    from { stroke-dashoffset: var(--ui2-dash-len, 277); }
  }
  .ui2-donut-ring { animation: ui2DonutDraw 1000ms var(--ui2-ease-out) both; }
  @keyframes ui2PillPop {
    from { opacity: 0; transform: scale(0.85); }
    to { opacity: 1; transform: scale(1); }
  }
  .ui2-pill-pop {
    animation: ui2PillPop 260ms var(--ui2-ease-spring) both;
    animation-delay: var(--ui2-delay, 0ms);
  }

  /* 10. Yearly chart bars */
  @keyframes ui2ChartBar {
    from { transform: scaleY(0); }
    to { transform: scaleY(1); }
  }
  @keyframes ui2FadeOnly {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .ui2-chart-bar {
    transform-origin: bottom center;
    animation: ui2ChartBar 600ms var(--ui2-ease-out) both;
    animation-delay: var(--ui2-delay, 0ms);
  }
  .ui2-axis-fade { animation: ui2FadeOnly 360ms var(--ui2-ease-out) both; }

  /* 12. Card-look re-settle */
  @keyframes ui2Resette {
    from { opacity: 0.5; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1); }
  }
  .ui2-resettle {
    animation: ui2Resette 260ms var(--ui2-ease-out) both;
    animation-delay: var(--ui2-delay, 0ms);
  }

  /* 13. Live pulse */
  @keyframes ui2LivePulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.55; }
  }
  .ui2-live-pulse { animation: ui2LivePulse 2s ease-in-out infinite; }
  html.ui2-tab-hidden .ui2-live-pulse { animation-play-state: paused !important; }

  /* 14. Search input focus */
  input[placeholder*="Search Students"], #sa-glob-q, #search-q {
    transition: transform 200ms var(--ui2-ease-out) !important;
  }
  input[placeholder*="Search Students"]:focus, #sa-glob-q:focus, #search-q:focus {
    transform: scale(1.01) !important;
  }

  /* 15. Robot button: pop in + 3-cycle breathe + hover wiggle */
  @keyframes ui2RobotPop {
    0% { transform: scale(0); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes ui2RobotBreathe {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  @keyframes ui2RobotWiggle {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(6deg); }
    50% { transform: rotate(-6deg); }
    75% { transform: rotate(4deg); }
  }
  .ep-robot-btn {
    animation: ui2RobotPop 500ms var(--ui2-ease-spring) 800ms both, ui2RobotBreathe 2.8s ease-in-out 1350ms 3 !important;
  }
  .ep-robot-btn:hover {
    animation: ui2RobotWiggle 400ms var(--ui2-ease-out) !important;
  }

  /* 16. Toasts & Modals (CSS-only on mount) */
  @keyframes ui2ToastIn {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes ui2ModalBg { from { opacity: 0; } to { opacity: 1; } }
  @keyframes ui2ModalCard {
    from { opacity: 0; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1); }
  }
  .custom-toast { animation: ui2ToastIn 240ms var(--ui2-ease-out) both !important; }
  .modal-overlay.sh-modal { animation: ui2ModalBg 200ms ease both; }
  .modal-overlay.sh-modal .sh-modal-card { animation: ui2ModalCard 260ms var(--ui2-ease-spring) both; }

  /* Reduced Motion & Lite Mode overrides */
  html.ui2-reduced *, html.ui2-lite * { animation-delay: 0ms !important; }
  html.ui2-reduced .ui2-card-in, html.ui2-reduced .ui2-page-in, html.ui2-reduced .ui2-page-back,
  html.ui2-lite .ui2-card-in, html.ui2-lite .ui2-page-in, html.ui2-lite .ui2-page-back {
    animation: ui2FadeOnly 200ms ease both !important;
  }
  html.ui2-reduced .ui2-icon-pop, html.ui2-reduced .ui2-bar-fill, html.ui2-reduced .ui2-donut-ring,
  html.ui2-reduced .ui2-chart-bar, html.ui2-reduced .ui2-pill-pop, html.ui2-reduced .ui2-live-pulse,
  html.ui2-reduced .ep-robot-btn,
  html.ui2-lite .ui2-icon-pop, html.ui2-lite .ui2-bar-fill, html.ui2-lite .ui2-donut-ring,
  html.ui2-lite .ui2-chart-bar, html.ui2-lite .ui2-pill-pop, html.ui2-lite .ui2-live-pulse,
  html.ui2-lite .ep-robot-btn {
    animation: none !important;
  }
  html.ui2-reduced *:hover { transform: none !important; }
}
`;
      document.head.appendChild(st);
    }

    const seen = new WeakSet();
    let activeCount = 0;
    let goingBack = false;
    let lastLook = document.documentElement.getAttribute('data-pclook') || '';
    let lastTheme = document.documentElement.getAttribute('data-theme') || 'emerald';

    function releaseWillChange(el) {
      el.classList.remove('ui2-prehide');
      el.style.willChange = '';
      if (activeCount > 0) activeCount--;
    }

    function runOnceAnim(el, cls, delayMs = 0) {
      if (!el || seen.has(el)) return;
      seen.add(el);
      if (activeCount >= 40) {
        el.classList.remove('ui2-prehide');
        return;
      }
      activeCount++;
      el.style.willChange = 'transform, opacity';
      if (delayMs > 0 && !reduced && !lite) el.style.setProperty('--ui2-delay', `${Math.round(delayMs)}ms`);
      el.classList.remove('ui2-prehide');
      el.classList.add(cls);
      const onEnd = () => {
        el.removeEventListener('animationend', onEnd);
        releaseWillChange(el);
      };
      el.addEventListener('animationend', onEnd);
      setTimeout(() => {
        el.classList.remove('ui2-prehide');
        el.style.willChange = '';
      }, 2000);
    }

    // 9. Count-up preserving exact original text
    function animateCountUp(el) {
      if (reduced || lite || !el || seen.has(el)) return;
      const orig = (el.textContent || '').trim();
      if (!orig) return;
      const m = orig.match(/^([^\d\-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);
      if (!m) return;
      const prefix = m[1] || '', numStr = m[2], suffix = m[3] || '';
      const target = parseFloat(numStr.replace(/,/g, ''));
      if (!isFinite(target) || target === 0) return;
      const hasCommas = numStr.includes(',');
      const decMatch = numStr.match(/\.(\d+)/);
      const decs = decMatch ? decMatch[1].length : 0;
      seen.add(el);
      const dur = 800, start = performance.now();
      let lastRendered = orig;
      const step = now => {
        if ((el.textContent || '').trim() !== lastRendered) return; // skip if externally changed
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const cur = target * eased;
        let fmt = decs ? cur.toFixed(decs) : String(Math.round(cur));
        if (hasCommas) {
          const parts = fmt.split('.');
          parts[0] = Number(parts[0]).toLocaleString('en-US');
          fmt = parts.join('.');
        }
        if (t >= 1) {
          el.textContent = orig;
          return;
        }
        lastRendered = `${prefix}${fmt}${suffix}`;
        el.textContent = lastRendered;
        requestAnimationFrame(step);
      };
      lastRendered = `${prefix}0${suffix}`;
      el.textContent = lastRendered;
      requestAnimationFrame(step);
    }

    // Shared IntersectionObserver
    const io = new IntersectionObserver(entries => {
      for (const ent of entries) {
        if (!ent.isIntersecting) continue;
        io.unobserve(ent.target);
        const el = ent.target;
        const kind = el.dataset.ui2Kind;
        const delay = Number(el.dataset.ui2Delay || 0);
        if (kind === 'card') {
          runOnceAnim(el, 'ui2-card-in', delay);
          const ico = el.querySelector('.pc-hub-icon');
          if (ico && !reduced && !lite) runOnceAnim(ico, 'ui2-icon-pop', delay);
          el.querySelectorAll('b').forEach(b => animateCountUp(b));
        } else if (kind === 'bar') {
          runOnceAnim(el, 'ui2-bar-fill', delay);
        } else if (kind === 'chartbar') {
          runOnceAnim(el, 'ui2-chart-bar', delay);
        } else if (kind === 'donut') {
          const ring = el.querySelector('circle:nth-of-type(2)');
          if (ring && !reduced && !lite) {
            const pDash = parseFloat((ring.getAttribute('stroke-dasharray') || '0').split(/[\s,]+/)[0]) || 0;
            if (pDash > 0) {
              ring.style.setProperty('--ui2-dash-len', String(pDash));
              runOnceAnim(ring, 'ui2-donut-ring', 0);
            }
          }
          const txt = el.querySelector('text');
          if (txt) animateCountUp(txt);
          const card = el.closest('.chart-card');
          if (card && !reduced && !lite) {
            card.querySelectorAll('.badge').forEach((bd, idx) => runOnceAnim(bd, 'ui2-pill-pop', idx * 70));
          }
        }
      }
    }, { threshold: 0.05 });

    function queueReveal(el, kind, delay = 0) {
      if (!el || seen.has(el) || el.dataset.ui2Queued) return;
      el.dataset.ui2Queued = '1';
      el.dataset.ui2Kind = kind;
      el.dataset.ui2Delay = String(Math.round(delay));
      if (!reduced && !lite && activeCount < 40) el.classList.add('ui2-prehide');
      setTimeout(() => el.classList.remove('ui2-prehide'), 2000);
      io.observe(el);
    }

    function scanUi2() {
      try {
        if (!mqDesktop.matches) return;
        const root = document.getElementById('app');
        if (!root) return;

        // 1. Header bar once on load
        const hdr = root.querySelector('#admin-pc-topbar, #sa-pc-topbar');
        if (hdr && !seen.has(hdr)) runOnceAnim(hdr, 'ui2-header-in', 0);

        // 6. Module / page body transition
        const body = root.querySelector('#a-body, #sa-body, #t-body, #p-body');
        if (body) {
          const firstCard = body.querySelector(':scope > .card, :scope > .sa-hero-head');
          if (firstCard && !seen.has(firstCard)) {
            runOnceAnim(firstCard, goingBack ? 'ui2-page-back' : 'ui2-page-in', 0);
            goingBack = false;
          }
        }

        // 3 & 4. Diagonal wave stagger for grid cards, KPI cards, stat chips, chart cards
        const waveGroups = [
          root.querySelectorAll('.kpi-grid .kpi-card'),
          root.querySelectorAll('.stat-summary-bar .stat-chip'),
          root.querySelectorAll('.pc-hub-grid .pc-hub-card'),
          root.querySelectorAll('.chart-grid .chart-card')
        ];
        waveGroups.forEach(group => {
          if (!group.length) return;
          const items = Array.from(group);
          const tops = [];
          items.forEach((el, idx) => {
            if (seen.has(el) || el.dataset.ui2Queued) return;
            const r = el.getBoundingClientRect();
            let row = tops.findIndex(t => Math.abs(t - r.top) < 20);
            if (row === -1) { row = tops.length; tops.push(r.top); }
            const col = items.filter((x, j) => j < idx && Math.abs(x.getBoundingClientRect().top - r.top) < 20).length;
            const delay = Math.min(row * 55 + col * 35, 520);
            queueReveal(el, 'card', delay);
          });
        });

        // 7. Progress bars
        root.querySelectorAll('.bar-track .bar-fill').forEach((bar, i) => {
          queueReveal(bar, 'bar', Math.min(i * 80, 480));
        });

        // 8. Attendance donut SVG
        root.querySelectorAll('.chart-card svg').forEach(svg => {
          if (svg.querySelector('circle:nth-of-type(2)')) queueReveal(svg, 'donut', 0);
        });

        // 10. Yearly chart bars + month labels
        root.querySelectorAll('.chart-card div[style*="width:8px"][style*="height:"]').forEach((bar, i) => {
          queueReveal(bar, 'chartbar', Math.min(i * 35, 560));
        });
        root.querySelectorAll('.chart-card small').forEach(sm => {
          if (!seen.has(sm) && !reduced && !lite) runOnceAnim(sm, 'ui2-axis-fade', 0);
        });

        // 13. Live indicator
        root.querySelectorAll('#admin-online-users-box span, #admin-online-users-box small, .chat-win-head small').forEach(el => {
          if (/^(●\s*)?live$/i.test((el.textContent || '').trim()) && !el.classList.contains('ui2-live-pulse')) {
            el.classList.add('ui2-live-pulse');
          }
        });
      } catch (e) {}
    }

    // One debounced MutationObserver on #app
    const appEl = document.getElementById('app');
    let rafId = 0;
    if (appEl) {
      new MutationObserver(() => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => { rafId = 0; scanUi2(); });
      }).observe(appEl, { childList: true, subtree: true });
    }

    // Detect theme & card-look changes via <html> attributes
    new MutationObserver(() => {
      try {
        const curTheme = document.documentElement.getAttribute('data-theme') || 'emerald';
        if (curTheme !== lastTheme) {
          lastTheme = curTheme;
          document.documentElement.classList.add('ui2-theming');
          setTimeout(() => document.documentElement.classList.remove('ui2-theming'), 450);
        }
        const curLook = document.documentElement.getAttribute('data-pclook') || '';
        if (curLook !== lastLook) {
          lastLook = curLook;
          if (!reduced && !lite) {
            document.querySelectorAll('.pc-hub-grid .pc-hub-card').forEach((c, i) => {
              c.classList.remove('ui2-resettle');
              void c.offsetWidth;
              c.style.setProperty('--ui2-delay', `${Math.min(i * 20, 300)}ms`);
              c.classList.add('ui2-resettle');
            });
          }
        }
      } catch (e) {}
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-pclook'] });

    // Back navigation & Alerts bell wiggle detection
    document.addEventListener('click', e => {
      try {
        if (e.target.closest('.sh-pc-back button, .sa-pc-back button')) goingBack = true;
        const notifBtn = e.target.closest('[data-saas-notif-btn="1"]');
        if (notifBtn && !reduced) {
          notifBtn.classList.remove('ui2-wiggle');
          void notifBtn.offsetWidth;
          notifBtn.classList.add('ui2-wiggle');
        }
      } catch (ex) {}
    }, true);
    window.addEventListener('popstate', () => { goingBack = true; });
    document.addEventListener('visibilitychange', () => {
      document.documentElement.classList.toggle('ui2-tab-hidden', document.hidden);
    });

    scanUi2();
  } catch (e) {}
})();