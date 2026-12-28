import "../globals.css";

export const metadata = {
  title: "民泊・ホテル運営代行 | ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）",
  description:
    "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）は、日本の民泊・ホテル運営代行を月額8,000円（税別）／1リスティングで提供。約2,000リスティングの実績と24時間365日有人サポートで、ゲスト対応・電話・OTA実務から海外民泊運営・カンボジア資産相談・ZAPツアーズまで支えます。",
  metadataBase: new URL("https://www.zapartner.com"),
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
      "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）は、日本の民泊・ホテル運営代行を月額8,000円（税別）／1リスティングで提供。約2,000リスティングの実績と24時間365日有人サポートで宿泊運営を支えます。",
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
  icons: { icon: "/img/logo.png" },
};

export default function RootEntryLayout({ children }) {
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+JP:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-neutral-900 antialiased">{children}</body>
    </html>
  );
}
