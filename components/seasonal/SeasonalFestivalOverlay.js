"use client";

import { useEffect, useRef, useState } from "react";
import { SEASONAL_THEME_IDS } from "../../lib/seasonal/calendar";
import SeasonalGraphicPopup from "./SeasonalGraphicPopup";
import styles from "./SeasonalFestivalOverlay.module.css";

const DESKTOP_PARTICLES = 18;
const MOBILE_PARTICLES = 9;
const MOBILE_BREAKPOINT = 768;

// Visual configuration for the 8 additional calendar festivals.
// Existing Christmas, Happy New Year 2027, and Khmer New Year keep their own dedicated components.
const FESTIVAL_CONFIGS = {
  [SEASONAL_THEME_IDS.JAPANESE_NEW_YEAR]: {
    ruleGradient:
      "linear-gradient(90deg, transparent 0%, rgba(196,154,82,0.7) 20%, #D94E4E 50%, rgba(196,154,82,0.7) 80%, transparent 100%)",
    primary: "#C49A52",
    secondary: "#C83E3B",
    accent: "#F5F2EA",
    particleMode: "sparkle-rise",
    colors: ["rgba(196,154,82,", "rgba(217,78,78,", "rgba(245,242,234,"],
  },
  [SEASONAL_THEME_IDS.CHINESE_NEW_YEAR]: {
    ruleGradient:
      "linear-gradient(90deg, transparent 0%, rgba(185,28,28,0.75) 20%, #E6B84C 50%, rgba(185,28,28,0.75) 80%, transparent 100%)",
    primary: "#D9A441",
    secondary: "#B91C1C",
    accent: "#FDE68A",
    particleMode: "sparkle-rise",
    colors: ["rgba(217,164,65,", "rgba(220,38,38,", "rgba(253,230,138,"],
  },
  [SEASONAL_THEME_IDS.SAKURA]: {
    ruleGradient:
      "linear-gradient(90deg, transparent 0%, rgba(244,180,200,0.75) 22%, #F9C6D6 50%, rgba(244,180,200,0.75) 78%, transparent 100%)",
    primary: "#E899B2",
    secondary: "#F8C8DC",
    accent: "#FFF5F8",
    particleMode: "petal-fall",
    colors: ["rgba(248,198,214,", "rgba(242,167,191,", "rgba(255,235,242,"],
  },
  [SEASONAL_THEME_IDS.TANABATA]: {
    ruleGradient:
      "linear-gradient(90deg, transparent 0%, rgba(56,116,178,0.65) 20%, #E6C989 50%, rgba(56,116,178,0.65) 80%, transparent 100%)",
    primary: "#D8B467",
    secondary: "#3B74B2",
    accent: "#EEF6FF",
    particleMode: "star-twinkle",
    colors: ["rgba(230,201,137,", "rgba(147,197,253,", "rgba(245,242,234,"],
  },
  [SEASONAL_THEME_IDS.OBON]: {
    ruleGradient:
      "linear-gradient(90deg, transparent 0%, rgba(217,138,60,0.65) 20%, #F4C983 50%, rgba(217,138,60,0.65) 80%, transparent 100%)",
    primary: "#D98A3C",
    secondary: "#F4C983",
    accent: "#FFF7E6",
    particleMode: "lantern-rise",
    colors: ["rgba(244,201,131,", "rgba(217,138,60,", "rgba(255,244,218,"],
  },
  [SEASONAL_THEME_IDS.PCHUM_BEN]: {
    ruleGradient:
      "linear-gradient(90deg, transparent 0%, rgba(196,154,82,0.55) 22%, #EFE6D1 50%, rgba(196,154,82,0.55) 78%, transparent 100%)",
    primary: "#C49A52",
    secondary: "#E6D7B6",
    accent: "#FAF6EC",
    particleMode: "lantern-rise",
    colors: ["rgba(230,215,182,", "rgba(196,154,82,", "rgba(250,246,236,"],
  },
  [SEASONAL_THEME_IDS.AUTUMN_LEAVES]: {
    ruleGradient:
      "linear-gradient(90deg, transparent 0%, rgba(194,89,43,0.72) 20%, #D99B3C 50%, rgba(194,89,43,0.72) 80%, transparent 100%)",
    primary: "#C2592B",
    secondary: "#D99B3C",
    accent: "#F7DFB5",
    particleMode: "leaf-fall",
    colors: ["rgba(194,89,43,", "rgba(217,155,60,", "rgba(166,52,41,"],
  },
  [SEASONAL_THEME_IDS.WATER_FESTIVAL]: {
    ruleGradient:
      "linear-gradient(90deg, transparent 0%, rgba(45,122,156,0.65) 20%, #E0B96A 50%, rgba(45,122,156,0.65) 80%, transparent 100%)",
    primary: "#D4A853",
    secondary: "#2D7A9C",
    accent: "#F5F2EA",
    particleMode: "lantern-rise",
    colors: ["rgba(224,185,106,", "rgba(125,196,224,", "rgba(245,242,234,"],
  },
};

const FESTIVAL_POPUPS = {
  [SEASONAL_THEME_IDS.JAPANESE_NEW_YEAR]: {
    images: {
      en: "/img/seasonal/japanese-new-year-en.png",
      ja: "/img/seasonal/japanese-new-year-ja.png",
      zh: "/img/seasonal/japanese-new-year-zh.png",
    },
    labels: {
      en: "Japanese New Year 2027",
      ja: "謹賀新年 2027",
      zh: "2027 日本新年",
    },
  },
  [SEASONAL_THEME_IDS.CHINESE_NEW_YEAR]: {
    images: {
      en: "/img/seasonal/chinese-new-year-en.png",
      ja: "/img/seasonal/chinese-new-year-ja.png",
      zh: "/img/seasonal/chinese-new-year-zh.png",
    },
    labels: {
      en: "Chinese New Year 2027",
      ja: "春節 2027",
      zh: "2027 农历新年快乐",
    },
  },
  [SEASONAL_THEME_IDS.SAKURA]: {
    images: {
      en: "/img/seasonal/sakura-en.png",
      ja: "/img/seasonal/sakura-ja.png",
      zh: "/img/seasonal/sakura-zh.png",
    },
    labels: {
      en: "Sakura Festival 2027",
      ja: "さくら祭り 2027",
      zh: "2027 樱花祭",
    },
  },
  [SEASONAL_THEME_IDS.TANABATA]: {
    images: {
      en: "/img/seasonal/tanabata-en.png",
      ja: "/img/seasonal/tanabata-ja.png",
      zh: "/img/seasonal/tanabata-zh.png",
    },
    labels: {
      en: "Tanabata Festival 2027",
      ja: "七夕祭り 2027",
      zh: "2027 七夕祭",
    },
  },
  [SEASONAL_THEME_IDS.OBON]: {
    images: {
      en: "/img/seasonal/obon-en.png",
      ja: "/img/seasonal/obon-ja.png",
      zh: "/img/seasonal/obon-zh.png",
    },
    labels: {
      en: "Obon Festival 2027",
      ja: "お盆 2027",
      zh: "2027 盂兰盆节",
    },
  },
  [SEASONAL_THEME_IDS.PCHUM_BEN]: {
    images: {
      en: "/img/seasonal/pchum-ben-en.png",
      ja: "/img/seasonal/pchum-ben-ja.png",
      zh: "/img/seasonal/pchum-ben-zh.png",
    },
    labels: {
      en: "Pchum Ben Festival 2027",
      ja: "プチュンバン 2027",
      zh: "2027 柬埔寨亡人节",
    },
  },
  [SEASONAL_THEME_IDS.AUTUMN_LEAVES]: {
    images: {
      en: "/img/seasonal/autumn-leaves-en.png",
      ja: "/img/seasonal/autumn-leaves-ja.png",
      zh: "/img/seasonal/autumn-leaves-zh.png",
    },
    labels: {
      en: "Autumn Leaves 2027",
      ja: "もみじ祭り 2027",
      zh: "2027 红叶祭",
    },
  },
};

export function isManagedFestivalTheme(themeId) {
  return Boolean(themeId && FESTIVAL_CONFIGS[themeId]);
}

function CornerOrnamentSvg({ themeId, className }) {
  const cfg = FESTIVAL_CONFIGS[themeId];
  if (!cfg) return null;

  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 54V14C6 9.6 9.6 6 14 6H54"
        stroke={cfg.primary}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12 40V18C12 14.7 14.7 12 18 12H40"
        stroke={cfg.primary}
        strokeWidth="0.95"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
      {themeId === SEASONAL_THEME_IDS.SAKURA && (
        <>
          <circle cx="18" cy="18" r="3.4" fill={cfg.secondary} fillOpacity="0.85" />
          <circle cx="24" cy="14" r="2.8" fill={cfg.primary} fillOpacity="0.75" />
          <circle cx="14" cy="24" r="2.8" fill={cfg.primary} fillOpacity="0.75" />
          <circle cx="18" cy="18" r="1.4" fill="#C49A52" />
        </>
      )}
      {themeId === SEASONAL_THEME_IDS.AUTUMN_LEAVES && (
        <path
          d="M16 14L19 19L25 18L20 22L22 27L16 24L11 27L13 22L8 18L14 19L16 14Z"
          fill={cfg.primary}
          fillOpacity="0.78"
        />
      )}
      {themeId === SEASONAL_THEME_IDS.TANABATA && (
        <path
          d="M18 11L19.8 16.2L25 18L19.8 19.8L18 25L16.2 19.8L11 18L16.2 16.2L18 11Z"
          fill={cfg.primary}
          fillOpacity="0.9"
        />
      )}
      {themeId === SEASONAL_THEME_IDS.WATER_FESTIVAL && (
        <>
          <path
            d="M10 24C14 21 18 21 22 24C26 27 30 27 34 24"
            stroke={cfg.secondary}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="20" cy="15" r="3.5" fill={cfg.primary} fillOpacity="0.85" />
        </>
      )}
      {(themeId === SEASONAL_THEME_IDS.JAPANESE_NEW_YEAR ||
        themeId === SEASONAL_THEME_IDS.CHINESE_NEW_YEAR ||
        themeId === SEASONAL_THEME_IDS.OBON ||
        themeId === SEASONAL_THEME_IDS.PCHUM_BEN) && (
        <>
          <path
            d="M14 14C20 14 24 17 26 22C21 22 17 24 14 26C14 21 14 17 14 14Z"
            fill={cfg.primary}
            fillOpacity="0.28"
            stroke={cfg.primary}
            strokeWidth="1.1"
          />
          <circle cx="15" cy="15" r="2.2" fill={cfg.secondary} stroke={cfg.accent} strokeWidth="0.8" />
        </>
      )}
    </svg>
  );
}

/**
 * Subtle logo accent positioned near the ZAP logo without altering logo.png.
 */
export function SeasonalLogoAccent({ themeId }) {
  const cfg = FESTIVAL_CONFIGS[themeId];
  if (!cfg) return null;

  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      data-zap-seasonal-logo-accent={themeId}
      className={styles.logoAccent}
    >
      {themeId === SEASONAL_THEME_IDS.SAKURA && (
        <g>
          <circle cx="14" cy="9" r="3.6" fill="#F8C8DC" stroke="#FFF" strokeWidth="0.7" />
          <circle cx="19" cy="13" r="3.6" fill="#F8C8DC" stroke="#FFF" strokeWidth="0.7" />
          <circle cx="17" cy="19" r="3.6" fill="#F2A7BF" stroke="#FFF" strokeWidth="0.7" />
          <circle cx="11" cy="19" r="3.6" fill="#F2A7BF" stroke="#FFF" strokeWidth="0.7" />
          <circle cx="9" cy="13" r="3.6" fill="#F8C8DC" stroke="#FFF" strokeWidth="0.7" />
          <circle cx="14" cy="14.5" r="2.2" fill="#E6B84C" />
        </g>
      )}
      {themeId === SEASONAL_THEME_IDS.AUTUMN_LEAVES && (
        <path
          d="M14 4L16.8 10.2L23 9.5L18.2 14.2L20.5 21L14 17.5L7.5 21L9.8 14.2L5 9.5L11.2 10.2L14 4Z"
          fill="#C2592B"
          stroke="#F7DFB5"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      )}
      {themeId === SEASONAL_THEME_IDS.CHINESE_NEW_YEAR && (
        <g>
          <line x1="14" y1="3" x2="14" y2="7" stroke="#D9A441" strokeWidth="1.4" />
          <ellipse cx="14" cy="14" rx="6.5" ry="7.2" fill="#B91C1C" stroke="#E6B84C" strokeWidth="1.1" />
          <rect x="11.2" y="6.2" width="5.6" height="2" rx="0.8" fill="#E6B84C" />
          <rect x="11.2" y="20.4" width="5.6" height="2" rx="0.8" fill="#E6B84C" />
          <line x1="14" y1="22.4" x2="14" y2="26" stroke="#E6B84C" strokeWidth="1.3" />
        </g>
      )}
      {themeId === SEASONAL_THEME_IDS.JAPANESE_NEW_YEAR && (
        <g>
          <circle cx="14" cy="14" r="7" stroke="#C49A52" strokeWidth="1.8" fill="#F5F2EA" fillOpacity="0.92" />
          <circle cx="14" cy="14" r="3.4" fill="#C83E3B" />
          <path d="M7 14C9.5 11.5 18.5 11.5 21 14" stroke="#C49A52" strokeWidth="1.1" />
        </g>
      )}
      {themeId === SEASONAL_THEME_IDS.TANABATA && (
        <g>
          <path
            d="M14 3.5L16.3 11.2L24 13.5L16.3 15.8L14 23.5L11.7 15.8L4 13.5L11.7 11.2L14 3.5Z"
            fill="#E6C989"
            stroke="#3B74B2"
            strokeWidth="0.9"
          />
          <circle cx="21" cy="6.5" r="1.5" fill="#93C5FD" />
        </g>
      )}
      {themeId === SEASONAL_THEME_IDS.OBON && (
        <g>
          <ellipse cx="14" cy="14" rx="6" ry="7.4" fill="#F4C983" stroke="#D98A3C" strokeWidth="1.2" />
          <rect x="11.5" y="6" width="5" height="2" rx="0.8" fill="#7C4A1E" />
          <rect x="11.5" y="20.6" width="5" height="2" rx="0.8" fill="#7C4A1E" />
          <circle cx="14" cy="14" r="2.2" fill="#FFF7E6" />
        </g>
      )}
      {themeId === SEASONAL_THEME_IDS.PCHUM_BEN && (
        <g>
          <path
            d="M14 5C16.2 9.5 17.5 12.8 17.5 16C17.5 18.2 15.9 20 14 20C12.1 20 10.5 18.2 10.5 16C10.5 12.8 11.8 9.5 14 5Z"
            fill="#EFE6D1"
            stroke="#C49A52"
            strokeWidth="1"
          />
          <path
            d="M10.5 18C7.2 17.2 5.2 14.5 5 11.2C8 11.8 10 13.8 11 16.5"
            fill="#E6D7B6"
            stroke="#C49A52"
            strokeWidth="0.85"
          />
          <path
            d="M17.5 18C20.8 17.2 22.8 14.5 23 11.2C20 11.8 18 13.8 17 16.5"
            fill="#E6D7B6"
            stroke="#C49A52"
            strokeWidth="0.85"
          />
        </g>
      )}
      {themeId === SEASONAL_THEME_IDS.WATER_FESTIVAL && (
        <g>
          <circle cx="14" cy="10.5" r="4.5" fill="#E0B96A" stroke="#F5F2EA" strokeWidth="0.9" />
          <path
            d="M5.5 18.5C8.5 16.5 11.2 16.5 14 18.5C16.8 20.5 19.5 20.5 22.5 18.5"
            stroke="#2D7A9C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7 22C9.5 20.4 11.8 20.4 14 22C16.2 23.6 18.5 23.6 21 22"
            stroke="#D4A853"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}

function createParticle(width, height, mode, colors, randomY) {
  const isFalling = mode === "petal-fall" || mode === "leaf-fall";
  const startY = randomY
    ? Math.random() * height
    : isFalling
      ? -14 - Math.random() * 40
      : height + 14 + Math.random() * 40;

  return {
    x: Math.random() * width,
    y: startY,
    size: isFalling ? 4.2 + Math.random() * 3.8 : 2.2 + Math.random() * 2.8,
    speedY: isFalling ? 0.35 + Math.random() * 0.45 : -(0.16 + Math.random() * 0.28),
    driftX: (Math.random() - 0.5) * (isFalling ? 0.45 : 0.16),
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.025,
    angle: Math.random() * Math.PI * 2,
    pulseSpeed: 0.015 + Math.random() * 0.02,
    baseOpacity: isFalling ? 0.32 + Math.random() * 0.32 : 0.24 + Math.random() * 0.32,
    colorPrefix: colors[Math.floor(Math.random() * colors.length)],
  };
}

export default function SeasonalFestivalOverlay({ themeId }) {
  const cfg = FESTIVAL_CONFIGS[themeId];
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
    if (!cfg || !motionAllowed) return;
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
          createParticle(width, height, cfg.particleMode, cfg.colors, true)
        );
      } else if (particles.length < target) {
        while (particles.length < target) {
          particles.push(createParticle(width, height, cfg.particleMode, cfg.colors, true));
        }
      } else if (particles.length > target) {
        particles.length = target;
      }
    };

    const drawParticle = (p, alpha) => {
      const fill = `${p.colorPrefix}${alpha.toFixed(2)})`;
      ctx.save();
      ctx.translate(p.x, p.y);

      if (cfg.particleMode === "petal-fall" || cfg.particleMode === "leaf-fall") {
        ctx.rotate(p.angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      } else if (cfg.particleMode === "sparkle-rise" || cfg.particleMode === "star-twinkle") {
        const inner = p.size * 0.28;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(inner, -inner);
        ctx.lineTo(p.size, 0);
        ctx.lineTo(inner, inner);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-inner, inner);
        ctx.lineTo(-p.size, 0);
        ctx.lineTo(-inner, -inner);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      ctx.restore();
    };

    const draw = (timestamp) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const delta = lastTime ? Math.min((timestamp - lastTime) / 16.6667, 2.5) : 1;
      lastTime = timestamp;

      ctx.clearRect(0, 0, width, height);

      const isFalling = cfg.particleMode === "petal-fall" || cfg.particleMode === "leaf-fall";

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.phase += p.pulseSpeed * delta;
        p.angle += p.spin * delta;
        p.y += p.speedY * delta;
        p.x += (p.driftX + Math.sin(p.phase) * 0.18) * delta;

        if ((isFalling && p.y > height + 20) || (!isFalling && p.y < -20)) {
          particles[i] = createParticle(width, height, cfg.particleMode, cfg.colors, false);
          continue;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        const alpha = p.baseOpacity * (0.55 + 0.45 * Math.sin(p.phase));
        drawParticle(p, alpha);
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
  }, [cfg, motionAllowed]);

  if (!cfg) return null;

  const popup = FESTIVAL_POPUPS[themeId];

  return (
    <>
      <div
        className={styles.overlayRoot}
        aria-hidden="true"
        data-zap-seasonal-theme={themeId}
      >
        <div className={styles.topRule} style={{ background: cfg.ruleGradient }} />
        <CornerOrnamentSvg themeId={themeId} className={`${styles.corner} ${styles.cornerTopLeft}`} />
        <CornerOrnamentSvg themeId={themeId} className={`${styles.corner} ${styles.cornerTopRight}`} />
        <CornerOrnamentSvg themeId={themeId} className={`${styles.corner} ${styles.cornerBottomLeft}`} />
        {motionAllowed && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            data-zap-seasonal-sparkles={themeId}
            className={styles.canvas}
          />
        )}
      </div>
      {popup ? (
        <SeasonalGraphicPopup
          themeId={themeId}
          images={popup.images}
          labels={popup.labels}
        />
      ) : null}
    </>
  );
}
