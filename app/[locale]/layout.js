import { notFound } from "next/navigation";
import "../globals.css";
import { locales, htmlLang } from "../../lib/i18n";
import Header from "../../components/Header";
import CookieConsent from "../../components/CookieConsent";
import SupportWidget from "../../components/SupportWidget";
import SeasonalSnow from "../../components/SeasonalSnow";

// Import footer content statically for Cloudflare compatibility
import footerEn from "../../lib/content/en/_footer.js";
import footerJa from "../../lib/content/ja/_footer.js";
import footerZh from "../../lib/content/zh/_footer.js";

const footerContent = {
  en: { footer: footerEn },
  ja: { footer: footerJa },
  zh: { footer: footerZh },
};

export const dynamicParams = false;
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

const siteMetadata = {
  en: {
    title: "民泊・ホテル運営代行 | ZAP",
    description: "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD. — AI-supported short-term rental and hotel management in Japan at ¥8,000 / month / listing (excluding tax), managing 2,000 listings across Japan, Cambodia & Indonesia.",
  },
  ja: {
    title: "民泊・ホテル運営代行 | ZAP",
    description: "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）は、日本の民泊・ホテル運営を ¥8,000 / 月 / 1リスティング（税別） で代行。2,000リスティングの運営実績を活かし、世界の民泊運営、カンボジア資産コンサルティング、ZAPツアーズも提供しています。",
  },
  zh: {
    title: "ZAP | 日本·柬埔寨·印度尼西亚民宿托管与咨询服务",
    description: "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）提供日本民宿托管（¥8,000 / 月 / 每个房源（不含税）），管理 2,000 套房源，并提供全球民宿托管、柬埔寨咨询及 ZAP 旅游服务。",
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  const m = siteMetadata[locale] || siteMetadata.en;
  return {
    title: m.title,
    description: m.description,
    metadataBase: new URL("https://zapartner.com"),

    alternates: {
      canonical: `/${locale}`,
      languages: { ja: "/ja", en: "/en", "zh-CN": "/zh", "x-default": "/ja" },
    },
    openGraph: {
      type: "website",
      siteName: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
      title: m.title,
      description: m.description,
      url: `/${locale}`,
      locale: locale === "zh" ? "zh_CN" : locale === "ja" ? "ja_JP" : "en_US",
      images: [{ url: "/img/h1.png", width: 1200, height: 630, alt: "ZAP — connecting Japan, Cambodia and Indonesia" }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/img/h1.png"] },
    icons: { icon: "/img/logo.png" },
  };
}

// Locale-aware public telephone for SEO structured data:
// JA pages show the Japan number only; EN/ZH pages show both.
const orgTelephone = {
  en: ["+81 50-1721-4419", "+855 76 271 9508"],
  ja: ["+81 50-1721-4419"],
  zh: ["+81 50-1721-4419", "+855 76 271 9508"],
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://zapartner.com/#organization",
      name: "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
      alternateName: "ZAP",
      description: "ZAP is a Cambodia-based company providing short-term rental and hotel operations support, multilingual guest communication, and related business services.",
      url: "https://zapartner.com",
      logo: "https://zapartner.com/img/logo.png",
      email: "info@zapartner-kh.com",
      telephone: orgTelephone,
      foundingDate: "2017-07-01",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Phnom Penh",
        addressCountry: "KH",
      },
      sameAs: [
        "https://www.facebook.com/share/14sJChyzxbL/",
        "https://www.tiktok.com/@zeal_aspiration_partner",
        "https://www.instagram.com/zapt.rip",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://zapartner.com/#website",
      url: "https://zapartner.com",
      name: "ZAP",
      alternateName: "民泊・ホテル運営代行 | ZAP",
      publisher: { "@id": "https://zapartner.com/#organization" },
      inLanguage: ["en", "ja", "zh-CN"],
    },
  ],
};

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  const content = footerContent[locale] || footerContent.en;
  const footer = content.footer;
  const seasonalSnowEnabled = process.env.SEASONAL_SNOW !== "false";
  return (
    <html lang={htmlLang[locale]}>
      <head>
        <meta name="business-profile-verification" content="Gic9sjYfu-NVEJPrOHhfhzuaRHSp4Lbl_G_9dbrzvOk" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+JP:wght@400;500;700;800;900&family=Noto+Sans+SC:wght@400;500;700;800;900&family=Noto+Serif+JP:wght@600;700&family=Noto+Serif+SC:wght@600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...orgJsonLd, "@graph": orgJsonLd["@graph"].map((node) => node["@id"] === "https://zapartner.com/#organization" ? { ...node, telephone: orgTelephone[locale] || orgTelephone.en } : node) }) }} />
      </head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[99999] focus:rounded-lg focus:bg-zap-red focus:px-4 focus:py-2 focus:text-white">Skip to main content</a>
        <Header locale={locale} seasonal={seasonalSnowEnabled} />
        {children}
        <div dangerouslySetInnerHTML={{ __html: footer }} />
        <SeasonalSnow enabled={seasonalSnowEnabled} />
        <CookieConsent locale={locale} />
        <SupportWidget locale={locale} />
      </body>
    </html>
  );
}
