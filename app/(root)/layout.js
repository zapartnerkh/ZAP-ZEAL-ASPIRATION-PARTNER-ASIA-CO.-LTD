import "../globals.css";
import Header from "../../components/Header";
import CookieConsent from "../../components/CookieConsent";
import SupportWidget from "../../components/SupportWidget";
import SeasonalProvider from "../../components/seasonal/SeasonalProvider";
import { resolveServerSeasonalTheme } from "../../lib/seasonal/calendar";
import footerJa from "../../lib/content/ja/_footer.js";

export const metadata = {
  title: "民泊・ホテル運営代行 | ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）",
  description:
    "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）は、日本の民泊・ホテル運営代行を月額8,000円（税別）／1リスティングで提供。約2,000リスティングの実績と24時間365日有人サポートで、ゲスト対応・電話・OTA実務から海外民泊運営・カンボジア資産相談・ZAPツアーズまで支えます。",
  metadataBase: new URL("https://www.zapartner.com"),
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://www.zapartner.com/ja",
    languages: {
      ja: "https://www.zapartner.com/ja",
      en: "https://www.zapartner.com/en",
      "zh-CN": "https://www.zapartner.com/zh",
      "x-default": "https://www.zapartner.com/ja",
    },
  },
  openGraph: {
    type: "website",
    siteName: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
    title: "民泊・ホテル運営代行 | ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）",
    description:
      "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）は、日本の民泊・ホテル運営代行を月額8,000円（税別）／1リスティングで提供。約2,000リスティングの実績と24時間365日有人サポートで、ゲスト対応・電話・OTA実務から海外民泊運営・カンボジア資産相談・ZAPツアーズまで支えます。",
    url: "https://www.zapartner.com/ja",
    locale: "ja_JP",
    images: [
      {
        url: "/img/h1.png",
        width: 1200,
        height: 630,
        alt: "ZAP — connecting Japan, Cambodia and Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "民泊・ホテル運営代行 | ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）",
    description:
      "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）は、日本の民泊・ホテル運営代行を月額8,000円（税別）／1リスティングで提供。",
    images: ["/img/h1.png"],
  },
  icons: { icon: "/img/logo.png" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.zapartner.com/#organization",
      name: "ZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
      alternateName: ["ZAP", "ZAPARTNER"],
      description:
        "ZAP is a Cambodia-based company providing short-term rental and hotel operations support, multilingual guest communication, and related business services.",
      url: "https://www.zapartner.com/ja",
      logo: "https://www.zapartner.com/img/logo.png",
      email: "info@zapartner-kh.com",
      telephone: ["+81 50-1721-4419"],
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
      "@id": "https://www.zapartner.com/#website",
      url: "https://www.zapartner.com/ja",
      name: "ZAP",
      alternateName: ["ZAPARTNER", "民泊・ホテル運営代行 | ZAP"],
      publisher: { "@id": "https://www.zapartner.com/#organization" },
      inLanguage: ["en", "ja", "zh-CN"],
    },
  ],
};

export default function RootEntryLayout({ children }) {
  const initialSeasonalTheme = resolveServerSeasonalTheme();
  return (
    <html lang="ja">
      <head>
        <meta
          name="business-profile-verification"
          content="Gic9sjYfu-NVEJPrOHhfhzuaRHSp4Lbl_G_9dbrzvOk"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+JP:wght@400;500;700;800;900&family=Noto+Sans+SC:wght@400;500;700;800;900&family=Noto+Serif+JP:wght@600;700&family=Noto+Serif+SC:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <SeasonalProvider initialTheme={initialSeasonalTheme}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[99999] focus:rounded-lg focus:bg-zap-red focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>
          <Header locale="ja" />
          {children}
          <div dangerouslySetInnerHTML={{ __html: footerJa }} />
          <CookieConsent locale="ja" />
          <SupportWidget locale="ja" />
        </SeasonalProvider>
      </body>
    </html>
  );
}
