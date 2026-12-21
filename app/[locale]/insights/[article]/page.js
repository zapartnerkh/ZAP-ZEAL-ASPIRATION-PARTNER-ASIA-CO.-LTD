// Blog article page (added 2026-12-15, Japanese only).
// /ja/insights/<slug>; other locales 404 until translated.
import { notFound } from "next/navigation";
import { ArticleBody, articles } from "../../../../components/Blog";

export const dynamic = "force-dynamic";
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ locale: "ja", article: a.slug }));
}

const find = (locale, slug) =>
  locale === "ja" ? articles.find((a) => a.slug === slug) : undefined;

export async function generateMetadata({ params }) {
  const { locale, article: slug } = await params;
  const article = find(locale, slug);
  if (!article) notFound();
  const title = `${article.title} | ZAP`;
  const path = `/ja/insights/${article.slug}`;
  return {
    title,
    description: article.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: "ZAP — ZEAL ASPIRATION PARTNER ASIA CO., LTD.",
      title,
      description: article.description,
      url: path,
      locale: "ja_JP",
      publishedTime: article.date,
      images: [{ url: "/img/h1.png", width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.description,
      images: ["/img/h1.png"],
    },
  };
}

export default async function ArticlePage({ params }) {
  const { locale, article: slug } = await params;
  const article = find(locale, slug);
  if (!article) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        inLanguage: "ja",
        mainEntityOfPage: `https://zapartner.com/ja/insights/${article.slug}`,
        author: { "@id": "https://zapartner.com/#organization" },
        publisher: { "@id": "https://zapartner.com/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: "https://zapartner.com/ja" },
          { "@type": "ListItem", position: 2, name: "最新ニュースとお知らせ", item: "https://zapartner.com/ja/insights" },
          { "@type": "ListItem", position: 3, name: article.title, item: `https://zapartner.com/ja/insights/${article.slug}` },
        ],
      },
    ],
  };
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleBody article={article} />
    </main>
  );
}
