"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import site from "../lib/site.json";
import { locales, langFull } from "../lib/i18n";
import { SEASONAL_THEME_IDS } from "../lib/seasonal/calendar";
import { useSeasonalTheme } from "./seasonal/SeasonalProvider";
import { SeasonalSantaHat } from "./SeasonalSnow";
import { KhmerGreetingBadge, KhmerLogoOrnament } from "./seasonal/KhmerNewYear";
import { NewYearLogoAccent } from "./seasonal/NewYear2027";
import {
  SeasonalLogoAccent,
  isManagedFestivalTheme,
} from "./seasonal/SeasonalFestivalOverlay";

const FLAGS = {
  ja: (
    <svg viewBox="0 0 24 16" className="w-[20px] h-[14px] md:w-[22px] md:h-[15px] rounded-[2px] shrink-0 border border-black/10" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      <circle cx="12" cy="8" r="4.5" fill="#bc002d" />
    </svg>
  ),
  en: (
    <svg viewBox="0 0 24 16" className="w-[20px] h-[14px] md:w-[22px] md:h-[15px] rounded-[2px] shrink-0 border border-black/10" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      <rect y="0" width="24" height="2" fill="#b22234" />
      <rect y="4" width="24" height="2" fill="#b22234" />
      <rect y="8" width="24" height="2" fill="#b22234" />
      <rect y="12" width="24" height="2" fill="#b22234" />
      <rect y="14" width="24" height="2" fill="#b22234" />
      <rect width="11" height="9" fill="#3c3b6e" />
    </svg>
  ),
  zh: (
    <svg viewBox="0 0 24 16" className="w-[20px] h-[14px] md:w-[22px] md:h-[15px] rounded-[2px] shrink-0 border border-black/10" aria-hidden="true">
      <rect width="24" height="16" fill="#de2910" />
      <polygon points="5,2.5 5.8,4.9 8.3,4.9 6.3,6.3 7.1,8.7 5,7.2 2.9,8.7 3.7,6.3 1.7,4.9 4.2,4.9" fill="#ffde00" />
    </svg>
  ),
};

const CALL_LABEL = { en: "Call Us", ja: "お電話", zh: "致电咨询" };
const ARIA_LABELS = {
  en: { language: "Language selector", home: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD. Home", main: "Main", open: "Open menu", close: "Close menu", mobile: "Mobile navigation" },
  ja: { language: "言語選択", home: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD. ホーム", main: "メインナビゲーション", open: "メニューを開く", close: "メニューを閉じる", mobile: "モバイルナビゲーション" },
  zh: { language: "语言选择", home: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD. 首页", main: "主导航", open: "打开菜单", close: "关闭菜单", mobile: "移动导航" },
};

export default function Header({ locale }) {
  const { activeTheme } = useSeasonalTheme();
  const isNewYear = activeTheme === SEASONAL_THEME_IDS.NEW_YEAR;
  const isKhmerNewYear = activeTheme === SEASONAL_THEME_IDS.KHMER_NEW_YEAR;
  const isChristmas = activeTheme === SEASONAL_THEME_IDS.CHRISTMAS;
  const path = usePathname() || `/${locale}`;
  const aria = ARIA_LABELS[locale] || ARIA_LABELS.en;
  const rest = path.split("/").slice(2).join("/");
  const [open, setOpen] = useState(null);         // desktop dropdown
  const [mobile, setMobile] = useState(false);    // mobile left slide-out drawer
  const [mobileLang, setMobileLang] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const items = site.nav[locale] || site.nav.en || [];
  const href = (slug) => (slug === "home" ? `/${locale}` : `/${locale}/${slug}`);
  const itemHref = (item) => item.href || href(item.slug);
  const active = (slug) => Boolean(slug) && (path === href(slug) || (slug === "home" && path === "/"));

  useEffect(() => {
    if (!mobile) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") setMobile(false); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobile]);

  const closeDrawer = () => {
    setMobile(false);
    setMobileLang(false);
    setMobileSub(null);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-t-4 border-zap-red border-b border-red-100 shadow-sm">
        <div className="bg-zap-red text-white">
          <div className={"max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 py-1 " + (isKhmerNewYear ? "justify-between" : "justify-end")}>
            {isKhmerNewYear ? <KhmerGreetingBadge /> : null}
            <nav aria-label={aria.language} className="flex items-center justify-end gap-1.5 shrink-0">
              {locales.map((l) => (
                <a key={l} href={`/${l}${rest ? "/" + rest : ""}`} hrefLang={l}
                  aria-current={l === locale ? "true" : undefined}
                  aria-label={langFull[l]}
                  title={langFull[l]}
                  className={"inline-flex items-center justify-center gap-1.5 rounded-md min-h-[28px] min-w-[32px] md:min-h-0 md:min-w-0 px-1.5 md:px-3 py-1 text-xs md:text-[13px] font-semibold transition-colors " +
                    (l === locale
                      ? "bg-white text-zap-red font-bold shadow-sm"
                      : "text-white/90 hover:bg-white/15 hover:text-white")}>
                  {FLAGS[l]}
                  <span className="hidden md:inline">{langFull[l]}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-3">
          <a href={`/${locale}`} className="flex items-center gap-2 sm:gap-3 min-w-0 shrink" aria-label={aria.home}>
            <span className="relative inline-flex shrink-0">
              <img src={site.logo} alt="ZAP logo" className="h-[38px] sm:h-[42px] w-auto shrink-0" />
              {isChristmas ? <SeasonalSantaHat enabled bypassDateCheck /> : null}
              {isNewYear ? <NewYearLogoAccent /> : null}
              {isKhmerNewYear ? <KhmerLogoOrnament /> : null}
              {isManagedFestivalTheme(activeTheme) ? (
                <SeasonalLogoAccent themeId={activeTheme} />
              ) : null}
            </span>
            <span className="flex min-w-0 flex-col leading-tight text-neutral-900">
              {locale === "ja" ? (
                <span className="whitespace-nowrap text-[.62rem] sm:text-[.66rem] font-semibold uppercase tracking-[.18em] text-zap-red">民泊・ホテル運営代行</span>
              ) : null}
              <span className="truncate sm:whitespace-nowrap text-[.7rem] sm:text-[.8rem] font-extrabold tracking-tight">ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.</span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label={aria.main}>
            {items.map((it, i) => it.kids.length === 0 ? (
              <a key={i} href={href(it.slug)}
                className={"whitespace-nowrap px-2 xl:px-3 py-2 rounded-md text-[13px] xl:text-sm font-semibold " + (active(it.slug) ? "text-white bg-zap-red" : "text-neutral-700 hover:bg-zap-soft")}>
                {it.label}
              </a>
            ) : (
              <div
                key={i}
                className="relative"
                onMouseEnter={() => setOpen(i)}
                onMouseLeave={() => setOpen(null)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); }}
              >
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-haspopup="true"
                  onClick={() => setOpen(open === i ? null : i)}
                  className={"whitespace-nowrap px-2 xl:px-3 py-2 rounded-md text-[13px] xl:text-sm font-semibold transition-colors " +
                    (active(it.slug)
                      ? "text-white bg-zap-red"
                      : open === i ? "bg-zap-soft text-zap-red" : "text-neutral-700 hover:bg-zap-soft hover:text-zap-red")}
                >
                  {it.label} ▾
                </button>
                {open === i && (
                  <div className="absolute left-0 top-full pt-1.5 z-50">
                    <div className="min-w-[240px] bg-white border border-red-100 rounded-xl shadow-lg p-2">
                      {it.kids.map((k) => (
                        <a key={k.slug || k.href} href={itemHref(k)}
                          target={k.external ? "_blank" : undefined}
                          rel={k.external ? "noopener noreferrer" : undefined}
                          onClick={() => setOpen(null)}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-zap-soft hover:text-zap-red">{k.label}</a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <a href={`/${locale}/contact`} className="whitespace-nowrap ml-1.5 xl:ml-2 px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-full bg-zap-red text-white text-[13px] xl:text-sm font-bold shadow-sm transition-all hover:bg-zap-crimson hover:shadow-md">{site.cta[locale]}</a>
          </nav>
          <button
            type="button"
            className="lg:hidden shrink-0 inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-zap-red text-white shadow-sm hover:bg-zap-crimson transition-colors"
            aria-label={aria.open}
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            onClick={() => setMobile(true)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* MOBILE / TABLET SLIDE-OUT LEFT DRAWER */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label={aria.mobile}
        aria-hidden={!mobile}
        className={"fixed inset-0 z-[100010] lg:hidden transition-opacity duration-300 " + (mobile ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}
      >
        {/* Dimmed backdrop */}
        <div
          className="absolute inset-0 bg-neutral-950/50 backdrop-blur-[1px]"
          onClick={closeDrawer}
          aria-hidden="true"
        />

        {/* Slide-out left panel */}
        <aside
          className={"relative h-full w-[82%] max-w-[330px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out " + (mobile ? "translate-x-0" : "-translate-x-full")}
        >
          {/* Drawer top bar */}
          <div className="bg-zap-red text-white px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <a href={`/${locale}`} onClick={closeDrawer} className="inline-flex items-center gap-2.5 min-w-0">
              <span className="bg-white rounded-md px-1.5 py-0.5 shrink-0">
                <img src={site.logo} alt="ZAP logo" className="h-6 w-auto" />
              </span>
              <span className="text-xs font-extrabold tracking-wider uppercase truncate">ZAP Partner Asia</span>
            </a>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label={aria.close}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 rounded-full border border-white/80 text-white hover:bg-white/15 transition-colors shrink-0"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          </div>

          {/* Scrollable navigation list */}
          <div className="flex-1 overflow-y-auto">
            {/* Language switcher accordion */}
            <div className="border-b border-neutral-200">
              <button
                type="button"
                aria-expanded={mobileLang}
                onClick={() => setMobileLang((v) => !v)}
                className="w-full px-6 py-4 flex items-center justify-between text-[15px] font-semibold text-neutral-800 hover:bg-zap-soft/50 transition-colors"
              >
                <span className="inline-flex items-center gap-3">
                  {FLAGS[locale]}
                  <span>{langFull[locale]}</span>
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={"text-neutral-500 transition-transform duration-200 " + (mobileLang ? "-rotate-90 text-zap-red" : "rotate-0")}
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              {mobileLang && (
                <div className="mx-6 mb-3 pt-2 border-t border-dashed border-neutral-300 space-y-1">
                  {locales.map((l) => (
                    <a
                      key={l}
                      href={`/${l}${rest ? "/" + rest : ""}`}
                      hrefLang={l}
                      onClick={closeDrawer}
                      className={"flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors " +
                        (l === locale ? "bg-zap-soft text-zap-red font-bold" : "text-neutral-700 hover:bg-neutral-50")}
                    >
                      {FLAGS[l]}
                      <span>{langFull[l]}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Menu items with collapsible accordions */}
            <nav aria-label="Mobile menu items" className="divide-y divide-neutral-100">
              {items.map((it, i) => it.kids.length === 0 ? (
                <a
                  key={i}
                  href={href(it.slug)}
                  onClick={closeDrawer}
                  className={"block px-6 py-3.5 text-[15px] transition-colors " +
                    (active(it.slug)
                      ? "font-bold text-zap-red bg-zap-soft/60"
                      : "font-medium text-neutral-800 hover:bg-zap-soft/40 hover:text-zap-red")}
                >
                  {it.label}
                </a>
              ) : (
                <div key={i}>
                  <button
                    type="button"
                    aria-expanded={mobileSub === i}
                    onClick={() => setMobileSub(mobileSub === i ? null : i)}
                    className={"w-full px-6 py-3.5 flex items-center justify-between text-[15px] transition-colors " +
                      (mobileSub === i ? "font-bold text-zap-red" : "font-medium text-neutral-800 hover:bg-zap-soft/40 hover:text-zap-red")}
                  >
                    <span>{it.label}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={"text-neutral-500 transition-transform duration-200 " + (mobileSub === i ? "-rotate-90 text-zap-red" : "rotate-0")}
                    >
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  {mobileSub === i && (
                    <div className="mx-6 mb-2 border-t border-dashed border-neutral-300 divide-y divide-neutral-100">
                      {it.kids.map((k) => (
                        <a
                          key={k.slug || k.href}
                          href={itemHref(k)}
                          target={k.external ? "_blank" : undefined}
                          rel={k.external ? "noopener noreferrer" : undefined}
                          onClick={closeDrawer}
                          className="block py-3 pl-4 pr-2 text-sm font-medium text-neutral-700 hover:text-zap-red transition-colors"
                        >
                          {k.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <a
                href={`/${locale}/contact`}
                onClick={closeDrawer}
                className={"block px-6 py-3.5 text-[15px] transition-colors " +
                  (active("contact") ? "font-bold text-zap-red bg-zap-soft/60" : "font-medium text-neutral-800 hover:bg-zap-soft/40 hover:text-zap-red")}
              >
                {site.cta[locale]}
              </a>
            </nav>
          </div>

          {/* Drawer bottom quick contact footer */}
          <div className="border-t border-neutral-100 bg-zap-soft/60 px-6 py-4 space-y-2.5 shrink-0">
            <a
              href={`/${locale}/contact`}
              onClick={closeDrawer}
              className="block w-full text-center py-2.5 px-4 rounded-full bg-zap-red hover:bg-zap-crimson text-white text-sm font-bold shadow-sm transition-colors"
            >
              {site.cta[locale]} →
            </a>
            <div className="flex items-center justify-center gap-2 text-xs text-neutral-600">
              <span>{CALL_LABEL[locale] || CALL_LABEL.en}:</span>
              {locale === "ja" ? (
                <a href="tel:05017214419" className="font-bold text-neutral-800 hover:text-zap-red">
                  050-1721-4419
                </a>
              ) : (
                <>
                  <a href="tel:+815017214419" className="font-bold text-neutral-800 hover:text-zap-red mr-2">
                    +81 50-1721-4419
                  </a>
                  <a href="tel:+855762719508" className="font-bold text-neutral-800 hover:text-zap-red">
                    +855 76 271 9508
                  </a>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
