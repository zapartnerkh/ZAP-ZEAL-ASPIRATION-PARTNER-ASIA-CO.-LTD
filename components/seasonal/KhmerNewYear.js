"use client";

import { useEffect, useRef, useState } from "react";
import SeasonalGraphicPopup from "./SeasonalGraphicPopup";
import styles from "./KhmerNewYear.module.css";

const KHMER_POPUP_IMAGES = {
  en: "/img/seasonal/khmer-new-year-en.png",
  ja: "/img/seasonal/khmer-new-year-ja.png",
  zh: "/img/seasonal/khmer-new-year-zh.png",
};

const KHMER_POPUP_LABELS = {
  en: "Khmer New Year 2027",
  ja: "カンボジア新年 2027",
  zh: "2027 柬埔寨新年快乐",
};

const DESKTOP_PARTICLES = 20;
const MOBILE_PARTICLES = 10;
const MOBILE_BREAKPOINT = 768;

// Subtle Khmer-inspired Kbach / lotus diamond motif for the greeting bar
function LotusDiamondSvg({ className }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 1.2L10.1 5.9L14.8 8L10.1 10.1L8 14.8L5.9 10.1L1.2 8L5.9 5.9L8 1.2Z"
        fill="currentColor"
      />
      <circle cx="8" cy="8" r="1.4" fill="#A94438" />
    </svg>
  );
}

// Traditional Khmer Kbach-inspired corner filigree SVG in Champagne Gold & Festive Red
function KhmerCornerFiligree({ className }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="zapKhmerGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C989" />
          <stop offset="55%" stopColor="#C49A52" />
          <stop offset="100%" stopColor="#9C7735" />
        </linearGradient>
      </defs>
      {/* Outer corner frame */}
      <path
        d="M6 56V14C6 9.6 9.6 6 14 6H56"
        stroke="url(#zapKhmerGold)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Inner double filigree border */}
      <path
        d="M12 42V18C12 14.7 14.7 12 18 12H42"
        stroke="url(#zapKhmerGold)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      {/* Traditional Khmer lotus / kbach corner flourish */}
      <path
        d="M14 14C20 14 25 17 28 22C22 22 18 25 14 28C14 22 14 18 14 14Z"
        fill="url(#zapKhmerGold)"
        fillOpacity="0.28"
        stroke="url(#zapKhmerGold)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M6 26C10 24 12.5 21 14 16M26 6C24 10 21 12.5 16 14"
        stroke="url(#zapKhmerGold)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Delicate gold petal accents along the border */}
      <path
        d="M36 6L38.5 3.5L41 6L38.5 8.5L36 6ZM6 36L3.5 38.5L6 41L8.5 38.5L6 36Z"
        fill="url(#zapKhmerGold)"
      />
      <circle cx="14" cy="14" r="2.2" fill="#A94438" stroke="#F5F2EA" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * English-only seasonal greeting rendered once in the header top bar.
 * Identical across /ja, /en, and /zh (never translated, no Khmer script).
 */
export function KhmerGreetingBadge() {
  return (
    <div
      className={styles.greetingWrap}
      data-zap-seasonal-greeting="khmer-new-year"
      role="status"
      aria-label="Happy Khmer New Year"
    >
      <LotusDiamondSvg className={styles.greetingMotif} />
      <span className={styles.greetingText}>Happy Khmer New Year</span>
      <LotusDiamondSvg className={styles.greetingMotif} />
    </div>
  );
}

/**
 * Small Khmer-inspired Champagne Gold lotus-crown ornament positioned delicately
 * near the ZAP logo peak without modifying or covering the company logo.
 */
export function KhmerLogoOrnament() {
  return (
    <svg
      viewBox="0 0 40 28"
      fill="none"
      aria-hidden="true"
      data-zap-seasonal-logo-accent="khmer-new-year"
      className={styles.logoOrnament}
    >
      <defs>
        <linearGradient id="zapKhmerLogoGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F1DBA5" />
          <stop offset="50%" stopColor="#C49A52" />
          <stop offset="100%" stopColor="#9A7432" />
        </linearGradient>
      </defs>
      {/* Center flame / lotus spire (Kbach crown silhouette) */}
      <path
        d="M20 2C21.8 7.2 24.4 11.4 24.4 15.6C24.4 18.2 22.4 20.2 20 20.2C17.6 20.2 15.6 18.2 15.6 15.6C15.6 11.4 18.2 7.2 20 2Z"
        fill="url(#zapKhmerLogoGold)"
        stroke="#F5F2EA"
        strokeWidth="0.9"
      />
      {/* Left & right lotus petals */}
      <path
        d="M15.8 18.4C11.4 17.8 8.2 14.8 7 10.6C11.2 11.4 14.2 13.6 16.2 16.8"
        fill="url(#zapKhmerLogoGold)"
        fillOpacity="0.92"
        stroke="#F5F2EA"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M24.2 18.4C28.6 17.8 31.8 14.8 33 10.6C28.8 11.4 25.8 13.6 23.8 16.8"
        fill="url(#zapKhmerLogoGold)"
        fillOpacity="0.92"
        stroke="#F5F2EA"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      {/* Curved gold base filigree */}
      <path
        d="M8.5 22.2C13 20.2 27 20.2 31.5 22.2"
        stroke="url(#zapKhmerLogoGold)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="20" cy="15.4" r="1.8" fill="#A94438" stroke="#F5F2EA" strokeWidth="0.7" />
    </svg>
  );
}

function createParticle(width, height, randomY) {
  const isSparkle = Math.random() < 0.45;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : height + 12 + Math.random() * 40,
    size: isSparkle ? 3.2 + Math.random() * 3.4 : 1.6 + Math.random() * 2.1,
    isSparkle,
    speedY: 0.18 + Math.random() * 0.32,
    driftX: (Math.random() - 0.5) * 0.16,
    phase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.015 + Math.random() * 0.02,
    baseOpacity: 0.24 + Math.random() * 0.34,
    warmIvory: Math.random() < 0.3,
  };
}

/**
 * Global Khmer New Year decorative overlay:
 * - Subtle gold top accent hairline
 * - Traditional Khmer Kbach corner filigree ornaments (top-left, top-right, bottom-left desktop)
 * - Ultra-lightweight floating gold sparkle canvas (respects prefers-reduced-motion & hidden tabs)
 */
export default function KhmerNewYear() {
  const canvasRef = useRef(null);
  const [motionAllowed, setMotionAllowed] = useState(false);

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
      const inner = size * 0.26;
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
        data-zap-seasonal-theme="khmer-new-year"
      >
        <div className={styles.topGoldRule} />
        <KhmerCornerFiligree className={`${styles.corner} ${styles.cornerTopLeft}`} />
        <KhmerCornerFiligree className={`${styles.corner} ${styles.cornerTopRight}`} />
        <KhmerCornerFiligree className={`${styles.corner} ${styles.cornerBottomLeft}`} />
        {motionAllowed && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            data-zap-seasonal-sparkles="khmer-new-year"
            className={styles.sparkleCanvas}
          />
        )}
      </div>
      <SeasonalGraphicPopup
        themeId="khmer-new-year"
        images={KHMER_POPUP_IMAGES}
        labels={KHMER_POPUP_LABELS}
      />
    </>
  );
}
