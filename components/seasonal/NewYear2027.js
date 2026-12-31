"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import SeasonalGraphicPopup from "./SeasonalGraphicPopup";
import styles from "./NewYear2027.module.css";
import countdownStyles from "./NewYearCountdown.module.css";

// Exact target: January 1, 2027, 00:00:00 Asia/Phnom_Penh (UTC+7)
const NEW_YEAR_2027_MIDNIGHT_MS = Date.parse("2027-01-01T00:00:00+07:00");
// Full-screen celebratory fireworks duration starting at exact midnight (1 minute)
const MIDNIGHT_FIREWORKS_DURATION_MS = 60_000;

const NEW_YEAR_GREETINGS = {
  en: "Happy New Year 2027",
  ja: "2027年 明けましておめでとうございます!",
  zh: "2027新年快乐!",
};

const NEW_YEAR_IMAGES = {
  en: "/img/seasonal/new-year-2027-en.png",
  ja: "/img/seasonal/new-year-2027-ja.png",
  zh: "/img/seasonal/new-year-2027-zh.png",
};

const COUNTDOWN_COPY = {
  ja: {
    heading: "2027年まで あと",
    subHeading: "COUNTDOWN TO 2027",
    days: ["日", "DAYS"],
    hours: ["時間", "HOURS"],
    minutes: ["分", "MINS"],
    seconds: ["秒", "SECS"],
    footerLine1: "2027年カウントダウン実施中！",
    footerLine2: "新しい年まで、まもなく。",
  },
  en: {
    heading: "COUNTDOWN TO 2027",
    subHeading: "NEW YEAR'S EVE CELEBRATION",
    days: ["DAYS", ""],
    hours: ["HOURS", ""],
    minutes: ["MINS", ""],
    seconds: ["SECS", ""],
    footerLine1: "2027 Countdown is Live!",
    footerLine2: "The New Year is almost here.",
  },
  zh: {
    heading: "距离 2027 年还有",
    subHeading: "COUNTDOWN TO 2027",
    days: ["天", "DAYS"],
    hours: ["小时", "HOURS"],
    minutes: ["分", "MINS"],
    seconds: ["秒", "SECS"],
    footerLine1: "2027年倒计时进行中！",
    footerLine2: "崭新的一年即将到来。",
  },
};

function getLocaleFromPath(pathname) {
  if (!pathname) return "ja";
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/zh" || pathname.startsWith("/zh/")) return "zh";
  return "ja";
}

function getInitialSimulatedOffsetMs() {
  if (typeof window === "undefined") return 0;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("seasonalDate");
  if (!raw) return 0;
  const trimmed = raw.trim();
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? `${trimmed}T12:00:00+07:00`
    : trimmed;
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return 0;
  return parsed - Date.now();
}

function splitRemaining(remainingMs) {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

// Decorative multi-color fireworks bursts flanking the centered golden countdown ring
function FireworkBurst({ cx, cy, r, color, rays = 24 }) {
  const lines = [];
  for (let i = 0; i < rays; i += 1) {
    const a = (Math.PI * 2 * i) / rays;
    const len = i % 2 === 0 ? r : r * 0.68;
    const x1 = cx + Math.cos(a) * (r * 0.14);
    const y1 = cy + Math.sin(a) * (r * 0.14);
    const x2 = cx + Math.cos(a) * len;
    const y2 = cy + Math.sin(a) * len;
    lines.push(
      <g key={i}>
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth={i % 2 === 0 ? 1.5 : 1}
          strokeLinecap="round"
          strokeOpacity={i % 2 === 0 ? 0.9 : 0.65}
        />
        <circle cx={x2} cy={y2} r={i % 2 === 0 ? 1.7 : 1.1} fill="#FFF7DC" fillOpacity="0.9" />
      </g>
    );
  }
  return (
    <g>
      {lines}
      <circle cx={cx} cy={cy} r={r * 0.1} fill="#FFF8E1" />
    </g>
  );
}

function CountdownFireworksBackdrop() {
  return (
    <svg
      viewBox="0 0 760 440"
      fill="none"
      aria-hidden="true"
      className={countdownStyles.fireworkDecor}
    >
      <FireworkBurst cx={98} cy={126} r={78} color="#F5D682" rays={26} />
      <FireworkBurst cx={182} cy={66} r={44} color="#FFE599" rays={18} />
      <FireworkBurst cx={58} cy={236} r={40} color="#7CB3FF" rays={18} />
      <FireworkBurst cx={112} cy={326} r={68} color="#E6EEFA" rays={24} />
      <FireworkBurst cx={206} cy={368} r={32} color="#F26B5B" rays={16} />

      <FireworkBurst cx={542} cy={76} r={54} color="#F26B5B" rays={22} />
      <FireworkBurst cx={616} cy={60} r={36} color="#8CB8FF" rays={18} />
      <FireworkBurst cx={668} cy={156} r={82} color="#F5D682" rays={26} />
      <FireworkBurst cx={700} cy={258} r={38} color="#5EE08C" rays={18} />
      <FireworkBurst cx={638} cy={338} r={68} color="#F5D682" rays={24} />
    </svg>
  );
}

const MIDNIGHT_PALETTES = [
  ["#FFF8DC", "#F5D682", "#C49A52"],
  ["#FFE5E5", "#F26B5B", "#FFD166"],
  ["#E6F2FF", "#7CB3FF", "#FFFFFF"],
  ["#E8FFF0", "#5EE08C", "#F5D682"],
  ["#F3E8FF", "#C084FC", "#FFF8DC"],
];

/**
 * Full-screen celebratory fireworks show that fires across the whole website
 * for 1 minute (60s) starting at midnight, then stops cleanly.
 */
function MidnightFireworksShow({ durationMs, onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!durationMs || durationMs <= 0) {
      if (onComplete) onComplete();
      return undefined;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const endAt = performance.now() + durationMs;
    const bursts = [];
    let launchCooldown = 0;
    let rafId = null;
    let lastTime = 0;

    const spawnBurst = () => {
      const isMobile = width < 768;
      const x = width * (0.1 + Math.random() * 0.8);
      const y = height * (0.12 + Math.random() * 0.52);
      const palette =
        MIDNIGHT_PALETTES[Math.floor(Math.random() * MIDNIGHT_PALETTES.length)];
      const count = isMobile ? 28 : 44;
      const maxSpeed = isMobile ? 3.2 : 4.6;

      const sparks = [];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = maxSpeed * (0.4 + Math.random() * 0.72);
        sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: palette[i % palette.length],
          size: isMobile ? 1.5 + Math.random() * 1.4 : 1.8 + Math.random() * 1.8,
        });
      }

      bursts.push({
        sparks,
        age: 0,
        duration: 68 + Math.random() * 28,
      });
    };

    // Immediate opening salvo at midnight
    spawnBurst();
    spawnBurst();
    spawnBurst();

    const draw = (now) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      const delta = lastTime ? Math.min((now - lastTime) / 16.6667, 2.5) : 1;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const launchingActive = now < endAt;
      if (launchingActive) {
        launchCooldown -= delta;
        if (launchCooldown <= 0 && bursts.length < 7) {
          spawnBurst();
          launchCooldown = 16 + Math.random() * 22;
        }
      }

      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const b = bursts[i];
        b.age += delta;
        const t = b.age / b.duration;
        if (t >= 1) {
          bursts.splice(i, 1);
          continue;
        }

        const alpha = Math.pow(1 - t, 1.35) * 0.95;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.lineCap = "round";

        for (let s = 0; s < b.sparks.length; s += 1) {
          const sp = b.sparks[s];
          sp.px = sp.x;
          sp.py = sp.y;
          sp.vx *= Math.pow(0.968, delta);
          sp.vy = sp.vy * Math.pow(0.968, delta) + 0.042 * delta;
          sp.x += sp.vx * delta;
          sp.y += sp.vy * delta;

          ctx.beginPath();
          ctx.moveTo(sp.px, sp.py);
          ctx.lineTo(sp.x, sp.y);
          ctx.strokeStyle = sp.color;
          ctx.lineWidth = sp.size * 0.95;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fillStyle = sp.color;
          ctx.fill();
        }
        ctx.restore();
      }

      if (launchingActive || bursts.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafId = null;
        if (onComplete) onComplete();
      }
    };

    rafId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [durationMs, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-zap-midnight-fireworks="active"
      className={countdownStyles.midnightFireworksCanvas}
    />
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

/**
 * Happy New Year 2027 experience:
 * - Before Jan 1, 2027 00:00:00 Asia/Phnom_Penh: shows centered golden fireworks
 *   countdown (days, hours, minutes, seconds) and suppresses the Happy New Year popup.
 * - At exact midnight (00:00:00 Asia/Phnom_Penh): automatically hides the countdown
 *   and triggers the existing Happy New Year 2027 popup with no refresh required.
 * - Jan 1-7, 2027 after midnight: countdown never appears; existing popup runs once per session.
 */
export default function NewYear2027() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const copy = COUNTDOWN_COPY[locale] || COUNTDOWN_COPY.ja;

  const [remainingMs, setRemainingMs] = useState(null);
  const [countdownDismissed, setCountdownDismissed] = useState(false);
  const [fireworksDurationMs, setFireworksDurationMs] = useState(0);
  const wasBeforeMidnightRef = useRef(false);

  useEffect(() => {
    const offsetMs = getInitialSimulatedOffsetMs();
    const computeRemaining = () =>
      NEW_YEAR_2027_MIDNIGHT_MS - (Date.now() + offsetMs);

    const initial = computeRemaining();
    setRemainingMs(initial);

    if (initial <= 0) {
      // If opened within the first 60 seconds after midnight, play fireworks for the rest of that minute
      const elapsedAfterMidnight = Math.abs(initial);
      if (elapsedAfterMidnight < MIDNIGHT_FIREWORKS_DURATION_MS) {
        setFireworksDurationMs(MIDNIGHT_FIREWORKS_DURATION_MS - elapsedAfterMidnight);
      }
      return undefined;
    }

    wasBeforeMidnightRef.current = true;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setCountdownDismissed(true);
    };
    window.addEventListener("keydown", onKeyDown);

    const timerId = window.setInterval(() => {
      const next = computeRemaining();
      setRemainingMs(next);
      if (next <= 0) {
        window.clearInterval(timerId);
        if (wasBeforeMidnightRef.current) {
          wasBeforeMidnightRef.current = false;
          setFireworksDurationMs(MIDNIGHT_FIREWORKS_DURATION_MS);
        }
      }
    }, 250);

    return () => {
      window.clearInterval(timerId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Wait for client clock sync before deciding between countdown and popup
  if (remainingMs === null) return null;

  // After midnight (Jan 1, 2027 00:00:00+ Asia/Phnom_Penh):
  // - Automatically trigger the exact existing Happy New Year 2027 popup
  // - Fire full-website celebratory fireworks for 1 full minute (60s) starting at midnight
  if (remainingMs <= 0) {
    return (
      <>
        {fireworksDurationMs > 0 ? (
          <MidnightFireworksShow
            durationMs={fireworksDurationMs}
            onComplete={() => setFireworksDurationMs(0)}
          />
        ) : null}
        <SeasonalGraphicPopup
          themeId="new-year"
          images={NEW_YEAR_IMAGES}
          labels={NEW_YEAR_GREETINGS}
          storageKeyPrefix="zap_ny2027_popup_seen"
          markThemeAttr
        />
      </>
    );
  }

  // Before midnight (Dec 31, 2026): display centered golden fireworks countdown only
  if (countdownDismissed) return null;

  const { days, hours, minutes, seconds } = splitRemaining(remainingMs);

  const units = [
    { key: "days", value: days, primary: copy.days[0], sub: copy.days[1] },
    { key: "hours", value: hours, primary: copy.hours[0], sub: copy.hours[1] },
    { key: "minutes", value: minutes, primary: copy.minutes[0], sub: copy.minutes[1] },
    { key: "seconds", value: seconds, primary: copy.seconds[0], sub: copy.seconds[1] },
  ];

  return (
    <div
      className={countdownStyles.backdrop}
      onClick={() => setCountdownDismissed(true)}
      role="dialog"
      aria-modal="false"
      aria-label={copy.heading}
      data-zap-seasonal-theme="new-year"
      data-zap-new-year-countdown="2027"
    >
      <div
        className={countdownStyles.stage}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={countdownStyles.goldRing} aria-hidden="true" />
        <CountdownFireworksBackdrop />

        <button
          type="button"
          className={countdownStyles.closeBtn}
          onClick={() => setCountdownDismissed(true)}
          aria-label="Close countdown"
        >
          ×
        </button>

        <p className={countdownStyles.heading}>{copy.heading}</p>
        <p className={countdownStyles.subHeading}>{copy.subHeading}</p>

        <div className={countdownStyles.unitsRow} role="timer" aria-live="off">
          {units.map((u, idx) => (
            <div key={u.key} style={{ display: "contents" }}>
              <div className={countdownStyles.unitBox}>
                <span
                  className={countdownStyles.unitValue}
                  data-countdown-unit={u.key}
                >
                  {u.value}
                </span>
                <span className={countdownStyles.unitLabelPrimary}>
                  {u.primary}
                </span>
                {u.sub ? (
                  <span className={countdownStyles.unitLabelSub}>{u.sub}</span>
                ) : null}
              </div>
              {idx < units.length - 1 ? (
                <span className={countdownStyles.sep} aria-hidden="true">
                  <span className={countdownStyles.sepDot} />
                  <span className={countdownStyles.sepDot} />
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <p className={countdownStyles.footerMessage}>
          {copy.footerLine1}
          <br />
          {copy.footerLine2}
        </p>
      </div>
    </div>
  );
}
