import { notFound } from "next/navigation";
import Page, { loadPageHtml } from "../../../components/Page";
import slugs from "../../../lib/slugs.json";
import { locales } from "../../../lib/i18n";
import { extractPageMeta } from "../../../lib/seo";

const all = [...slugs.filter((s) => s !== "home"), "contact"];
export const dynamic = "force-dynamic";
export const dynamicParams = false;
export function generateStaticParams() { return locales.flatMap((locale) => all.map((slug) => ({ locale, slug }))); }

// Build FAQPage JSON-LD from the visible Q&A in the FAQ HTML (h3 = question,
// following p = answer), so the structured data always matches the page.
function stripHtml(s) {
  return s
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}
function extractFaqJsonLd(html) {
  const mainEntity = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => ({
      "@type": "Question",
      name: stripHtml(m[1]),
      acceptedAnswer: { "@type": "Answer", text: stripHtml(m[2]) },
    }))
    .filter((q) => q.name && q.acceptedAnswer.text);
  return mainEntity.length
    ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity }
    : null;
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  if (!locales.includes(locale) || !all.includes(slug)) notFound();
  const html = await loadPageHtml(locale, slug);
  return extractPageMeta(html, locale, slug).metadata;
}

export default async function Sub({ params }) {
  const { locale, slug } = await params;
  if (!locales.includes(locale) || !all.includes(slug)) notFound();
  const html = await loadPageHtml(locale, slug);
  const { rawTitle } = extractPageMeta(html, locale, slug);
  const homeLabel = locale === "ja" ? "ホーム" : locale === "zh" ? "首页" : "Home";
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: homeLabel, item: `https://zapartner.com/${locale}` },
      { "@type": "ListItem", position: 2, name: rawTitle, item: `https://zapartner.com/${locale}/${slug}` },
    ],
  };
  const faqJsonLd = slug === "faq" ? extractFaqJsonLd(html) : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      ) : null}
      <Page locale={locale} slug={slug} />
    </>
  );
}
