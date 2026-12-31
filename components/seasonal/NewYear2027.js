"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./NewYear2027.module.css";

const AUTO_CLOSE_MS = 5500;
const FADE_DURATION_MS = 650;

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

function getLocaleFromPath(pathname) {
  if (!pathname) return "ja";
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/zh" || pathname.startsWith("/zh/")) return "zh";
  return "ja";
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
 * Happy New Year 2027 centered celebration popup:
 * - Displays once per language version per browser session (JA / EN / ZH)
 * - Auto-fades cleanly or dismisses on click / Esc
 * - No background falling fireworks or floating canvas particles
 */
export default function NewYear2027() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const greeting = NEW_YEAR_GREETINGS[locale] || NEW_YEAR_GREETINGS.ja;
  const popupImageSrc = NEW_YEAR_IMAGES[locale] || NEW_YEAR_IMAGES.ja;

  const [showCenter, setShowCenter] = useState(false);
  const [closing, setClosing] = useState(false);
  const shownLocaleRef = useRef(null);

  // Show centered greeting only once per language version per browser session.
  // Navigating to other pages in the same language will not display the popup again.
  // Uses shownLocaleRef so React StrictMode double-effects in dev do not hide it immediately.
  useEffect(() => {
    const storageKey = `zap_ny2027_popup_seen_${locale}`;
    let alreadySeen = false;
    try {
      alreadySeen =
        shownLocaleRef.current !== locale &&
        window.sessionStorage.getItem(storageKey) === "1";
      if (!alreadySeen) {
        shownLocaleRef.current = locale;
        window.sessionStorage.setItem(storageKey, "1");
      }
    } catch {
      // If sessionStorage is unavailable, fall back to showing once on mount
    }

    if (alreadySeen) {
      setShowCenter(false);
      setClosing(false);
      return undefined;
    }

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

  if (!showCenter) return null;

  return (
    <div
      className={`${styles.centerBackdrop} ${closing ? styles.centerBackdropClosing : ""}`}
      onClick={dismissCenter}
      role="dialog"
      aria-modal="false"
      aria-label={greeting}
      data-zap-seasonal-theme="new-year"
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
        <img
          src={popupImageSrc}
          alt={greeting}
          className={styles.popupImage}
          data-zap-seasonal-greeting="new-year"
        />
      </div>
    </div>
  );
}
