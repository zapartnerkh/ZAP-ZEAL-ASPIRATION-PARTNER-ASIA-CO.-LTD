import "../globals.css";

export const metadata = {
  title: "民泊・ホテル運営代行 | ZAP",
  description:
    "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）は、日本の民泊・ホテル運営を ¥8,000 / 月 / 1リスティング（税別） で代行。2,000リスティングの運営実績を活かし、世界の民泊運営、カンボジア資産コンサルティング、ZAPツアーズも提供しています。",
  metadataBase: new URL("https://zapartner.com"),
  alternates: {
    canonical: "/ja",
    languages: { ja: "/ja", en: "/en", "zh-CN": "/zh", "x-default": "/ja" },
  },
  openGraph: {
    type: "website",
    siteName: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
    title: "民泊・ホテル運営代行 | ZAP",
    description:
      "ZAP（ZEAL ASPIRATION PARTNER ASIA CO., LTD.）は、日本の民泊・ホテル運営を ¥8,000 / 月 / 1リスティング（税別） で代行。",
    url: "/",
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
