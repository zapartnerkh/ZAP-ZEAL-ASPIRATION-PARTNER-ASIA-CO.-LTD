"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./NewYear2027.module.css";

const DESKTOP_PARTICLES = 24;
const MOBILE_PARTICLES = 12;
const MOBILE_BREAKPOINT = 768;
const AUTO_CLOSE_MS = 5500;
const FADE_DURATION_MS = 650;

const NEW_YEAR_GREETINGS = {
  en: "Happy New Year 2027",
  ja: "あけましておめでとうございます 2027",
  zh: "新年快乐 2027",
};

function getLocaleFromPath(pathname) {
  if (!pathname) return "ja";
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/zh" || pathname.startsWith("/zh/")) return "zh";
  return "ja";
}

function GoldStarSvg({ className }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 0.8L9.6 6.4L15.2 8L9.6 9.6L8 15.2L6.4 9.6L0.8 8L6.4 6.4L8 0.8Z"
        fill="currentColor"
      />
      <circle cx="8" cy="8" r="1.2" fill="#F5F2EA" />
    </svg>
  );
}

// Very subtle Champagne Gold firework burst ornament for page corners
function SubtleFireworkSvg({ className }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="zapNyGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E4B8" />
          <stop offset="55%" stopColor="#C49A52" />
          <stop offset="100%" stopColor="#9A7432" />
        </linearGradient>
      </defs>
      <g stroke="url(#zapNyGold)" strokeLinecap="round">
        <line x1="28" y1="28" x2="28" y2="7" strokeWidth="1.25" />
        <line x1="28" y1="28" x2="43" y2="13" strokeWidth="1.15" />
        <line x1="28" y1="28" x2="50" y2="28" strokeWidth="1.25" />
        <line x1="28" y1="28" x2="42" y2="42" strokeWidth="1.1" />
        <line x1="28" y1="28" x2="28" y2="49" strokeWidth="1.2" />
        <line x1="28" y1="28" x2="14" y2="42" strokeWidth="1.1" />
        <line x1="28" y1="28" x2="7" y2="28" strokeWidth="1.2" />
        <line x1="28" y1="28" x2="14" y2="14" strokeWidth="1.1" />
      </g>
      <g stroke="#E6C989" strokeWidth="0.85" strokeLinecap="round" strokeOpacity="0.8">
        <line x1="28" y1="28" x2="36" y2="10" />
        <line x1="28" y1="28" x2="47" y2="20" />
        <line x1="28" y1="28" x2="46" y2="36" />
        <line x1="28" y1="28" x2="36" y2="46" />
        <line x1="28" y1="28" x2="20" y2="46" />
        <line x1="28" y1="28" x2="10" y2="36" />
        <line x1="28" y1="28" x2="10" y2="20" />
        <line x1="28" y1="28" x2="20" y2="10" />
      </g>
      <circle cx="28" cy="7" r="1.5" fill="#F5F2EA" />
      <circle cx="43" cy="13" r="1.3" fill="#C49A52" />
      <circle cx="50" cy="28" r="1.5" fill="#F5F2EA" />
      <circle cx="42" cy="42" r="1.2" fill="#C49A52" />
      <circle cx="28" cy="49" r="1.4" fill="#F5F2EA" />
      <circle cx="14" cy="42" r="1.2" fill="#C49A52" />
      <circle cx="7" cy="28" r="1.4" fill="#F5F2EA" />
      <circle cx="14" cy="14" r="1.2" fill="#C49A52" />
      <circle cx="28" cy="28" r="2.2" fill="#C49A52" stroke="#F5F2EA" strokeWidth="0.8" />
      <path
        d="M60 15L61.4 18.6L65 20L61.4 21.4L60 25L58.6 21.4L55 20L58.6 18.6L60 15Z"
        fill="#E6C989"
        fillOpacity="0.85"
      />
      <circle cx="18" cy="60" r="1.6" fill="#C49A52" fillOpacity="0.7" />
    </svg>
  );
}

/**
 * Small festive gold sparkle accent positioned delicately near the ZAP logo
 * without modifying or obscuring the company logo.
 */
export function NewYearLogoAccent() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      data-zap-seasonal-logo-accent="new-year"
      className={styles.logoAccent}
    >
      <defs>
        <linearGradient id="zapNyLogoGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E4B8" />
          <stop offset="55%" stopColor="#C49A52" />
          <stop offset="100%" stopColor="#9A7432" />
        </linearGradient>
      </defs>
      <path
        d="M15 2.5L17.1 10.4L25 12.5L17.1 14.6L15 22.5L12.9 14.6L5 12.5L12.9 10.4L15 2.5Z"
        fill="url(#zapNyLogoGold)"
        stroke="#F5F2EA"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 18.5L7.4 20.6L9.5 21.5L7.4 22.4L6.5 24.5L5.6 22.4L3.5 21.5L5.6 20.6L6.5 18.5Z"
        fill="#E6C989"
      />
      <circle cx="22.5" cy="5.5" r="1.4" fill="#F5F2EA" />
    </svg>
  );
}

function createParticle(width, height, randomY) {
  const isSparkle = Math.random() < 0.5;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + 12 + Math.random() * 40,
    size: isSparkle ? 3 + Math.random() * 3.4 : 1.5 + Math.random() * 2.1,
    isSparkle,
    speedY: 0.16 + Math.random() * 0.28,
    driftX: (Math.random() - 0.5) * 0.15,
    phase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.016 + Math.random() * 0.022,
    baseOpacity: 0.26 + Math.random() * 0.34,
    warmIvory: Math.random() < 0.35,
  };
}

const FIREWORK_PALETTES = [
  ["#F5E4B8", "#C49A52", "#F5F2EA"],
  ["#FFE6A3", "#D8A94B", "#FFFFFF"],
  ["#F5F2EA", "#E6C989", "#C49A52"],
];

function createFireworkBurst(width, height, celebrationMode) {
  const isMobile = width < MOBILE_BREAKPOINT;
  let x;
  let y;

  if (celebrationMode) {
    // Festive bursts framing the center greeting
    x = width * (0.14 + Math.random() * 0.72);
    y = height * (0.16 + Math.random() * 0.44);
  } else {
    // Ongoing subtle bursts kept near page corners
    const corners = isMobile
      ? [
          { x: width * 0.14, y: Math.min(height * 0.22, 185) },
          { x: width * 0.86, y: Math.min(height * 0.22, 185) },
        ]
      : [
          { x: width * 0.1, y: Math.min(height * 0.22, 195) },
          { x: width * 0.9, y: Math.min(height * 0.22, 195) },
          { x: width * 0.08, y: height * 0.82 },
        ];
    const anchor = corners[Math.floor(Math.random() * corners.length)];
    x = anchor.x + (Math.random() - 0.5) * 44;
    y = anchor.y + (Math.random() - 0.5) * 32;
  }

  const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
  const sparkCount = celebrationMode
    ? isMobile
      ? 22
      : 34
    : isMobile
      ? 12
      : 18;
  const maxSpeed = celebrationMode
    ? isMobile
      ? 2.4
      : 3.4
    : isMobile
      ? 1.5
      : 2.1;

  const sparks = [];
  for (let i = 0; i < sparkCount; i += 1) {
    const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.18;
    const speed = maxSpeed * (0.45 + Math.random() * 0.65);
    sparks.push({
      x,
      y,
      px: x,
      py: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: palette[i % palette.length],
      size: celebrationMode ? 1.5 + Math.random() * 1.4 : 1.1 + Math.random() * 1.0,
    });
  }

  return {
    sparks,
    age: 0,
    duration: celebrationMode ? 72 + Math.random() * 24 : 62 + Math.random() * 24,
    peakAlpha: celebrationMode ? 0.92 : 0.45,
  };
}

/**
 * Global Happy New Year 2027 seasonal experience:
 * - Centered localized greeting shown on page load (EN / JA / ZH), auto-fades cleanly or dismisses on click/Esc
 * - Champagne Gold & Warm Ivory fireworks canvas (festive opening bursts + subtle ongoing corner fireworks)
 * - Subtle gold top hairline & corner firework ornaments
 * - Respects prefers-reduced-motion and pauses when tab is hidden
 */
export default function NewYear2027() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const greeting = NEW_YEAR_GREETINGS[locale] || NEW_YEAR_GREETINGS.ja;

  const canvasRef = useRef(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [showCenter, setShowCenter] = useState(true);
  const [closing, setClosing] = useState(false);
  const celebrationRef = useRef(true);

  useEffect(() => {
    celebrationRef.current = showCenter && !closing;
  }, [showCenter, closing]);

  // Show centered greeting cleanly on initial load / language switch, then auto-fade
  useEffect(() => {
    setShowCenter(true);
    setClosing(false);

    const fadeTimer = window.setTimeout(() => setClosing(true), AUTO_CLOSE_MS);
    const hideTimer = window.setTimeout(
      () => setShowCenter(false),
      AUTO_CLOSE_MS + FADE_DURATION_MS
    );

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setClosing(true);
        window.setTimeout(() => setShowCenter(false), FADE_DURATION_MS);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [locale]);

  const dismissCenter = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => setShowCenter(false), FADE_DURATION_MS);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionAllowed(!mq.matches);
    sync();

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", sync);
      return () => mq.removeEventListener("change", sync);
    }
    mq.addListener(sync);
    return () => mq.removeListener(sync);
  }, []);

  useEffect(() => {
    if (!motionAllowed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let fireworks = [];
    let fireworkCooldown = 12;
    let rafId = null;
    let lastTime = 0;

    const getTargetCount = (w) =>
      w < MOBILE_BREAKPOINT ? MOBILE_PARTICLES : DESKTOP_PARTICLES;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getTargetCount(width);
      if (particles.length === 0) {
        particles = Array.from({ length: target }, () =>
          createParticle(width, height, true)
        );
      } else if (particles.length < target) {
        while (particles.length < target) {
          particles.push(createParticle(width, height, true));
        }
      } else if (particles.length > target) {
        particles.length = target;
      }
    };

    const drawSparkle = (x, y, size, alpha, warmIvory) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      const inner = size * 0.24;
      ctx.moveTo(0, -size);
      ctx.lineTo(inner, -inner);
      ctx.lineTo(size, 0);
      ctx.lineTo(inner, inner);
      ctx.lineTo(0, size);
      ctx.lineTo(-inner, inner);
      ctx.lineTo(-size, 0);
      ctx.lineTo(-inner, -inner);
      ctx.closePath();
      ctx.fillStyle = warmIvory
        ? `rgba(245, 242, 234, ${alpha.toFixed(2)})`
        : `rgba(196, 154, 82, ${alpha.toFixed(2)})`;
      ctx.fill();
      ctx.restore();
    };

    const updateAndDrawFireworks = (delta) => {
      const celebrating = celebrationRef.current;
      fireworkCooldown -= delta;

      const maxActive = celebrating ? 5 : 2;
      if (fireworkCooldown <= 0 && fireworks.length < maxActive) {
        fireworks.push(createFireworkBurst(width, height, celebrating));
        fireworkCooldown = celebrating
          ? 24 + Math.random() * 24
          : 115 + Math.random() * 110;
      }

      for (let i = fireworks.length - 1; i >= 0; i -= 1) {
        const fw = fireworks[i];
        fw.age += delta;
        const t = fw.age / fw.duration;
        if (t >= 1) {
          fireworks.splice(i, 1);
          continue;
        }

        const alpha = fw.peakAlpha * Math.pow(1 - t, 1.45);
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.lineCap = "round";

        for (let s = 0; s < fw.sparks.length; s += 1) {
          const sp = fw.sparks[s];
          sp.px = sp.x;
          sp.py = sp.y;
          sp.vx *= Math.pow(0.968, delta);
          sp.vy = sp.vy * Math.pow(0.968, delta) + 0.032 * delta;
          sp.x += sp.vx * delta;
          sp.y += sp.vy * delta;

          // Subtle glowing tail
          ctx.beginPath();
          ctx.moveTo(sp.px, sp.py);
          ctx.lineTo(sp.x, sp.y);
          ctx.strokeStyle = sp.color;
          ctx.lineWidth = sp.size * 0.9;
          ctx.stroke();

          // Bright spark tip
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fillStyle = sp.color;
          ctx.fill();
        }
        ctx.restore();
      }
    };

    const draw = (timestamp) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const delta = lastTime
        ? Math.min((timestamp - lastTime) / 16.6667, 2.5)
        : 1;
      lastTime = timestamp;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.phase += p.pulseSpeed * delta;
        p.y -= p.speedY * delta;
        p.x += (p.driftX + Math.sin(p.phase) * 0.14) * delta;

        if (p.y < -16) {
          particles[i] = createParticle(width, height, false);
          continue;
        }
        if (p.x > width + 16) p.x = -16;
        if (p.x < -16) p.x = width + 16;

        const alpha = p.baseOpacity * (0.55 + 0.45 * Math.sin(p.phase));
        if (p.isSparkle) {
          drawSparkle(p.x, p.y, p.size, alpha, p.warmIvory);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.warmIvory
            ? `rgba(235, 211, 157, ${alpha.toFixed(2)})`
            : `rgba(196, 154, 82, ${alpha.toFixed(2)})`;
          ctx.fill();
        }
      }

      updateAndDrawFireworks(delta);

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
      if (document.hidden) stop();
      else start();
    };

    resize();
    // Seed 2 festive opening bursts immediately
    fireworks.push(createFireworkBurst(width, height, true));
    fireworks.push(createFireworkBurst(width, height, true));
    start();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [motionAllowed]);

  return (
    <>
      <div
        className={styles.overlayRoot}
        aria-hidden="true"
        data-zap-seasonal-theme="new-year"
      >
        <div className={styles.topGoldRule} />
        <SubtleFireworkSvg className={`${styles.cornerFirework} ${styles.cornerTopLeft}`} />
        <SubtleFireworkSvg className={`${styles.cornerFirework} ${styles.cornerTopRight}`} />
        <SubtleFireworkSvg className={`${styles.cornerFirework} ${styles.cornerBottomLeft}`} />
      </div>

      {motionAllowed && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-zap-seasonal-sparkles="new-year"
          className={styles.sparkleCanvas}
        />
      )}

      {showCenter && (
        <div
          className={`${styles.centerBackdrop} ${closing ? styles.centerBackdropClosing : ""}`}
          onClick={dismissCenter}
          role="dialog"
          aria-modal="false"
          aria-label={greeting}
          data-zap-seasonal-center-greeting="new-year"
        >
          <div
            className={styles.centerCard}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.closeBtn}
              onClick={dismissCenter}
              aria-label="Close greeting"
            >
              ×
            </button>
            <div className={styles.centerOrnamentRow} aria-hidden="true">
              <span className={styles.centerGoldLine} />
              <GoldStarSvg className={styles.centerStar} />
              <span className={styles.centerGoldLine} />
            </div>
            <p className={styles.centerBrand}>ZAP PARTNER ASIA</p>
            <p className={styles.centerGreeting} data-zap-seasonal-greeting="new-year">
              {greeting}
            </p>
            <div className={styles.centerYearBar} aria-hidden="true">
              <span>✦</span>
              <span>2027</span>
              <span>✦</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
