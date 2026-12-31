"use client";

import SeasonalGraphicPopup from "./SeasonalGraphicPopup";
import styles from "./NewYear2027.module.css";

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
 * - Celebratory bloom entrance, gentle glow, and one-shot golden star burst
 * - Auto-fades cleanly or dismisses on click / Esc
 */
export default function NewYear2027() {
  return (
    <SeasonalGraphicPopup
      themeId="new-year"
      images={NEW_YEAR_IMAGES}
      labels={NEW_YEAR_GREETINGS}
      storageKeyPrefix="zap_ny2027_popup_seen"
      markThemeAttr
    />
  );
}
