"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./NewYear2027.module.css";

const AUTO_CLOSE_MS = 5500;
const FADE_DURATION_MS = 650;

function getLocaleFromPath(pathname) {
  if (!pathname) return "ja";
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/zh" || pathname.startsWith("/zh/")) return "zh";
  return "ja";
}

/**
 * Shared centered transparent PNG festival popup matching the clean
 * New Year 2027 style with a springy bump entrance, once per festival + language
 * per browser session, auto-fading cleanly or dismissing on click / Esc.
 */
export default function SeasonalGraphicPopup({
  themeId,
  images,
  labels,
  storageKeyPrefix = "zap_seasonal_popup_seen",
  markThemeAttr = false,
}) {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const imageSrc = images?.[locale] || images?.en || images?.ja;
  const label = labels?.[locale] || labels?.en || themeId;

  const [showCenter, setShowCenter] = useState(false);
  const [closing, setClosing] = useState(false);
  const shownKeyRef = useRef(null);

  useEffect(() => {
    if (!imageSrc) return undefined;

    const storageKey =
      storageKeyPrefix === "zap_ny2027_popup_seen"
        ? `zap_ny2027_popup_seen_${locale}`
        : `${storageKeyPrefix}_${themeId}_${locale}`;

    let alreadySeen = false;
    try {
      alreadySeen =
        shownKeyRef.current !== storageKey &&
        window.sessionStorage.getItem(storageKey) === "1";
      if (!alreadySeen) {
        shownKeyRef.current = storageKey;
        window.sessionStorage.setItem(storageKey, "1");
      }
    } catch {
      // Fall back to showing once on mount if sessionStorage is unavailable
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
  }, [themeId, locale, imageSrc, storageKeyPrefix]);

  const dismissCenter = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => setShowCenter(false), FADE_DURATION_MS);
  };

  if (!showCenter || !imageSrc) return null;

  return (
    <div
      className={`${styles.centerBackdrop} ${closing ? styles.centerBackdropClosing : ""}`}
      onClick={dismissCenter}
      role="dialog"
      aria-modal="false"
      aria-label={label}
      data-zap-seasonal-theme={markThemeAttr ? themeId : undefined}
      data-zap-seasonal-center-greeting={themeId}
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
          src={imageSrc}
          alt={label}
          className={styles.popupImage}
          data-zap-seasonal-greeting={markThemeAttr ? themeId : undefined}
        />
      </div>
    </div>
  );
}
