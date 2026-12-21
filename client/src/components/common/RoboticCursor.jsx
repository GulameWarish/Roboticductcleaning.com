import React, { useEffect, useRef } from 'react';

/**
 * RoboticCursor
 * - Normal cursor size (24px), realistic metallic tracked duct-cleaning crawler
 *   with fine dust-sweeping particles behind its movement path.
 */
const RoboticCursor = () => {
  const canvasRef = useRef(null);
  const robotRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const canvas = canvasRef.current;
    const robotEl = robotRef.current;
    const innerEl = innerRef.current;
    if (!canvas || !robotEl || !innerEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const pos = { x: -100, y: -100, tx: -100, ty: -100, angle: 0 };
    const particles = [];
    let touchTimeout = null;
    let rafId = null;

    const showRobot = () => {
      robotEl.style.opacity = '1';
    };

    const hideRobot = () => {
      robotEl.style.opacity = '0';
    };

    const spawnDust = (x, y, vx, vy, count = 2) => {
      for (let i = 0; i < count; i++) {
        if (particles.length > 75) particles.shift();
        const spread = (Math.random() - 0.5) * 1.6;
        const speed = 0.55 + Math.random() * 1.1;
        const backX = -vx * 0.14 + spread;
        const backY = -vy * 0.14 - 0.35 - Math.random() * 0.8;
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: backX * speed,
          vy: backY * speed,
          size: 1.2 + Math.random() * 2.1,
          alpha: 0.6 + Math.random() * 0.25,
          decay: 0.022 + Math.random() * 0.015,
          kind: Math.random() > 0.82 ? 'spark' : 'dust',
        });
      }
    };

    const handleMove = (clientX, clientY, target, isTouchEvent = false) => {
      const isFormControl =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isFormControl && !isTouchEvent) {
        hideRobot();
        return;
      }

      showRobot();

      const dx = clientX - pos.tx;
      const dy = clientY - pos.ty;
      pos.tx = clientX;
      pos.ty = clientY;

      if (pos.x < 0) {
        pos.x = clientX;
        pos.y = clientY;
      }

      const dist = Math.hypot(dx, dy);
      if (dist > 1.5) {
        pos.angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        spawnDust(clientX, clientY, dx, dy, dist > 10 ? 3 : 1);
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      handleMove(e.clientX, e.clientY, e.target, false);
    };

    const onMouseMove = (e) => {
      handleMove(e.clientX, e.clientY, e.target, false);
    };

    const onTouchStart = (e) => {
      if (!e.touches || !e.touches[0]) return;
      const t = e.touches[0];
      pos.tx = t.clientX;
      pos.ty = t.clientY;
      pos.x = t.clientX;
      pos.y = t.clientY;
      showRobot();
      spawnDust(t.clientX, t.clientY, 0, 2, 3);
      if (touchTimeout) clearTimeout(touchTimeout);
      touchTimeout = setTimeout(hideRobot, 650);
    };

    const onTouchMove = (e) => {
      if (!e.touches || !e.touches[0]) return;
      const t = e.touches[0];
      handleMove(t.clientX, t.clientY, e.target, true);
      if (touchTimeout) clearTimeout(touchTimeout);
      touchTimeout = setTimeout(hideRobot, 650);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', hideRobot);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const styleEl = document.createElement('style');
    styleEl.id = 'robotic-cursor-style';
    styleEl.textContent = `
      @media (pointer: fine) {
        html, body, a, button, [role="button"] { cursor: none !important; }
        input, textarea, select { cursor: text !important; }
      }
    `;
    document.head.appendChild(styleEl);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      pos.x += (pos.tx - pos.x) * 0.48;
      pos.y += (pos.ty - pos.y) * 0.48;

      robotEl.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      innerEl.style.transform = `rotate(${pos.angle}deg)`;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.alpha -= p.decay;
        p.size *= 0.98;

        if (p.alpha <= 0.02 || p.size <= 0.3) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (p.kind === 'spark') {
          ctx.fillStyle = `rgba(225, 29, 72, ${p.alpha * 0.7})`;
        } else {
          ctx.fillStyle = `rgba(148, 163, 184, ${p.alpha})`;
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (touchTimeout) clearTimeout(touchTimeout);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', hideRobot);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      const existing = document.getElementById('robotic-cursor-style');
      if (existing) existing.remove();
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 2147483646,
        }}
      />

      <div
        ref={robotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 2147483647,
          willChange: 'transform',
          transition: 'opacity 120ms ease',
        }}
      >
        <div
          ref={innerRef}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 70ms linear',
          }}
        >
          {/* Normal Cursor Sized (24x24) Realistic Tracked Robotic Duct Cleaner */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ filter: 'drop-shadow(0 2px 3px rgba(15, 23, 42, 0.4))' }}
          >
            <defs>
              <linearGradient id="metalChassis" x1="8" y1="7" x2="24" y2="27" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="headBeam" x1="16" y1="0" x2="16" y2="7" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
                <stop offset="100%" stopColor="rgba(56, 189, 248, 0.55)" />
              </linearGradient>
            </defs>

            {/* Subtle Front LED Inspection Light Cone */}
            <polygon points="10,1 22,1 20,7 12,7" fill="url(#headBeam)" />

            {/* Front Rotary Scrubbing Brush Roller */}
            <rect x="8.5" y="5" width="15" height="2.4" rx="1.2" fill="#e11d48" />
            <path d="M10.5 4.2V8.2M13.5 4.2V8.2M16 4.2V8.2M18.5 4.2V8.2M21.5 4.2V8.2" stroke="#0f172a" strokeWidth="1.1" strokeLinecap="round" />

            {/* Left & Right Rubber Caterpillar Tracks with Treads */}
            <rect x="3.5" y="8.5" width="4.5" height="19" rx="1.8" fill="#0f172a" stroke="#475569" strokeWidth="0.8" />
            <path d="M4 11.5H7.5M4 14.5H7.5M4 17.5H7.5M4 20.5H7.5M4 23.5H7.5" stroke="#64748b" strokeWidth="0.9" />

            <rect x="24" y="8.5" width="4.5" height="19" rx="1.8" fill="#0f172a" stroke="#475569" strokeWidth="0.8" />
            <path d="M24.5 11.5H28M24.5 14.5H28M24.5 17.5H28M24.5 20.5H28M24.5 23.5H28" stroke="#64748b" strokeWidth="0.9" />

            {/* Realistic Brushed-Steel Crawler Body */}
            <rect x="8.2" y="8.8" width="15.6" height="18.2" rx="3" fill="url(#metalChassis)" stroke="#0f172a" strokeWidth="1" />

            {/* Front LED Headlights */}
            <circle cx="11.2" cy="10.8" r="1.1" fill="#38bdf8" />
            <circle cx="20.8" cy="10.8" r="1.1" fill="#38bdf8" />

            {/* Center 360° CCTV Camera Dome */}
            <circle cx="16" cy="17.5" r="4.2" fill="#0f172a" stroke="#e2e8f0" strokeWidth="0.9" />
            <circle cx="16" cy="17.5" r="2.3" fill="#e11d48" />
            <circle cx="15.2" cy="16.7" r="0.8" fill="#ffffff" />

            {/* Rear Tether Cable Connector */}
            <rect x="14" y="27" width="4" height="2.8" rx="1" fill="#334155" />
            <path d="M16 29.8V32" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </>
  );
};

export default RoboticCursor;
