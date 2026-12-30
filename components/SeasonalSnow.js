"use client";

import { useEffect, useRef, useState } from "react";

// Year-specific expiry: automatically stops after December 31, 2026 (JST)
// so it will not reappear in future Decembers.
const SNOW_EXPIRES_AT = Date.parse("2026-12-31T23:59:59+09:00");
const DESKTOP_FLAKES = 40;
const MOBILE_FLAKES = 20;
const MOBILE_BREAKPOINT = 768;

function isWithinSeason() {
  return Date.now() <= SNOW_EXPIRES_AT;
}

// Pre-render a crisp 6-arm rounded icy-blue star snowflake sprite once for 60fps performance
function createSnowflakeSprite() {
  const size = 96;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return null;

  const cx = size / 2;
  const cy = size / 2;
  const armLen = 36;

  const traceSnowflake = () => {
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      // Main arm
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + cos * armLen, cy + sin * armLen);

      // Two symmetrical V-branch pairs matching the 6-arm crystal star shape
      const branches = [
        { dist: armLen * 0.48, len: armLen * 0.34, spread: 0.82 },
        { dist: armLen * 0.74, len: armLen * 0.28, spread: 0.82 },
      ];

      for (const b of branches) {
        const bx = cx + cos * b.dist;
        const by = cy + sin * b.dist;

        ctx.moveTo(bx, by);
        ctx.lineTo(
          bx + Math.cos(angle - b.spread) * b.len,
          by + Math.sin(angle - b.spread) * b.len
        );

        ctx.moveTo(bx, by);
        ctx.lineTo(
          bx + Math.cos(angle + b.spread) * b.len,
          by + Math.sin(angle + b.spread) * b.len
        );
      }
    }
  };

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // 1. Soft icy-blue body with subtle drop shadow for contrast on white & dark surfaces
  const grad = ctx.createLinearGradient(cx - armLen, cy - armLen, cx + armLen, cy + armLen);
  grad.addColorStop(0, "#d8ecff");
  grad.addColorStop(0.5, "#a9cef3");
  grad.addColorStop(1, "#89b7e6");

  ctx.save();
  ctx.shadowColor = "rgba(86, 128, 176, 0.36)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = 1.5;
  ctx.shadowOffsetY = 2;
  ctx.strokeStyle = grad;
  ctx.lineWidth = 6.2;
  traceSnowflake();
  ctx.stroke();
  ctx.restore();

  // 2. Soft frosted specular highlight along the inner ridge
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = 2.2;
  ctx.translate(-0.7, -0.7);
  traceSnowflake();
  ctx.stroke();
  ctx.restore();

  return sprite;
}

function createFlake(width, height, randomY, isMobile) {
  const size = isMobile ? 11 + Math.random() * 9 : 13 + Math.random() * 13;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -size - Math.random() * 48,
    size,
    speedY: 0.45 + Math.random() * 0.75,
    swayAmp: 0.25 + Math.random() * 0.45,
    swaySpeed: 0.008 + Math.random() * 0.012,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    spinSpeed: (Math.random() - 0.5) * 0.016,
    opacity: 0.42 + Math.random() * 0.38,
  };
}

export default function SeasonalSnow({ enabled = true, bypassDateCheck = false }) {
  const canvasRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const within = bypassDateCheck || isWithinSeason();
    if (!enabled || !within) {
      setActive(false);
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      setActive(!mediaQuery.matches && (bypassDateCheck || isWithinSeason()));
    };
    syncPreference();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", syncPreference);
      return () => mediaQuery.removeEventListener("change", syncPreference);
    }
    mediaQuery.addListener(syncPreference);
    return () => mediaQuery.removeListener(syncPreference);
  }, [enabled, bypassDateCheck]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprite = createSnowflakeSprite();
    if (!sprite) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes = [];
    let rafId = null;
    let lastTime = 0;

    const getTargetCount = (w) =>
      w < MOBILE_BREAKPOINT ? MOBILE_FLAKES : DESKTOP_FLAKES;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const isMobile = width < MOBILE_BREAKPOINT;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getTargetCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () =>
          createFlake(width, height, true, isMobile)
        );
      } else if (flakes.length < target) {
        while (flakes.length < target) {
          flakes.push(createFlake(width, height, true, isMobile));
        }
      } else if (flakes.length > target) {
        flakes.length = target;
      }
    };

    const draw = (timestamp) => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      if (!bypassDateCheck && !isWithinSeason()) {
        ctx.clearRect(0, 0, width, height);
        setActive(false);
        return;
      }

      // Normalize to 60fps so 120Hz displays keep the same gentle pace
      const delta = lastTime
        ? Math.min((timestamp - lastTime) / 16.6667, 2.5)
        : 1;
      lastTime = timestamp;

      ctx.clearRect(0, 0, width, height);
      const isMobile = width < MOBILE_BREAKPOINT;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.phase += f.swaySpeed * delta;
        f.y += f.speedY * delta;
        f.x += Math.sin(f.phase) * f.swayAmp * delta;
        f.rotation += f.spinSpeed * delta;

        if (f.y > height + f.size) {
          flakes[i] = createFlake(width, height, false, isMobile);
          continue;
        }
        if (f.x > width + f.size) f.x = -f.size;
        if (f.x < -f.size) f.x = width + f.size;

        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (rafId !== null || document.hidden) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(draw);
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    resize();
    start();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-zap-seasonal-snow="2026-12"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 45,
        pointerEvents: "none",
      }}
    />
  );
}

// Seasonal Santa hat overlay perched on the ZAP header logo peak.
// Shares the exact same December 31, 2026 expiry and runtime toggle as SeasonalSnow.
export function SeasonalSantaHat({ enabled = true, bypassDateCheck = false }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(Boolean(enabled) && (bypassDateCheck || isWithinSeason()));
  }, [enabled, bypassDateCheck]);

  if (!visible) return null;

  return (
    <svg
      viewBox="0 0 120 92"
      aria-hidden="true"
      data-zap-seasonal-hat="2026-12"
      className="pointer-events-none select-none absolute -top-[10px] sm:-top-[11px] left-[36%] w-[30px] sm:w-[34px] h-auto"
      style={{
        transform: "rotate(12deg)",
        filter: "drop-shadow(0 1.5px 2px rgba(15, 23, 42, 0.22))",
      }}
    >
      <defs>
        <linearGradient id="zapSantaCap" x1="18%" y1="12%" x2="88%" y2="85%">
          <stop offset="0%" stopColor="#f43528" />
          <stop offset="55%" stopColor="#d11329" />
          <stop offset="100%" stopColor="#9c0b1c" />
        </linearGradient>
        <linearGradient id="zapSantaTail" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#e52225" />
          <stop offset="65%" stopColor="#c41026" />
          <stop offset="100%" stopColor="#8d0919" />
        </linearGradient>
        <linearGradient id="zapSantaTrim" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#f2f5f9" />
          <stop offset="100%" stopColor="#dce4ee" />
        </linearGradient>
        <radialGradient id="zapSantaPom" cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#f0f4f8" />
          <stop offset="100%" stopColor="#d3dde9" />
        </radialGradient>
      </defs>

      {/* Main red dome */}
      <path
        d="M15 58 C20 26, 44 10, 68 12 C86 14, 98 28, 105 58 L91 61 C86 43, 79 34, 71 29 C76 39, 82 49, 84 60 Z"
        fill="url(#zapSantaCap)"
      />
      {/* Subtle inner fold shadow where the drooping tail overlaps */}
      <path
        d="M66 20 C76 26, 82 37, 86 58 L77 59 C73 43, 68 32, 62 24 Z"
        fill="rgba(110, 8, 22, 0.34)"
      />
      {/* Drooping right tail */}
      <path
        d="M65 13 C86 14, 99 28, 106 58 L93 61 C88 42, 79 30, 66 22 Z"
        fill="url(#zapSantaTail)"
      />
      {/* Fluffy white fur brim */}
      <path
        d="M11 58 C18 51, 34 49, 50 51 C66 53, 81 55, 89 61 C93 65, 92 75, 85 78 C77 81, 66 75, 49 74 C33 73, 21 76, 13 77 C7 77, 5 64, 11 58 Z"
        fill="url(#zapSantaTrim)"
        stroke="#cfd9e6"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Fluffy white pom-pom */}
      <circle
        cx="102"
        cy="68"
        r="13.5"
        fill="url(#zapSantaPom)"
        stroke="#cfd9e6"
        strokeWidth="1.6"
      />
    </svg>
  );
}
