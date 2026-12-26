// Insights list page (blog added 2026-12-15, Japanese only).
// This static route takes precedence over app/[locale]/[slug] for
// /{locale}/insights. English/Chinese render exactly as before via
// <Page>; Japanese keeps Sok's existing intro HTML and inserts the
// article list just before the contact CTA.
import { notFound } from "next/navigation";
import Page, { loadPageHtml } from "../../../components/Page";
import Effects from "../../../components/Effects";
import FeaturedArticles from "../../../components/FeaturedArticles";
import LatestArticlesSection from "../../../components/LatestArticlesSection";
import { locales } from "../../../lib/i18n";
import { extractPageMeta } from "../../../lib/seo";

export const dynamic = "force-dynamic";
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  const html = await loadPageHtml(locale, "insights");
  return extractPageMeta(html, locale, "insights").metadata;
}

export default async function Insights({ params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  if (locale !== "ja") return <Page locale={locale} slug="insights" />;

  const html = await loadPageHtml("ja", "insights");
  const innerMatch = html.match(/<div class="zap-page-wrap">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/i);
  const innerHtml = innerMatch ? innerMatch[1] : html;
  const marker = '<a class="zap-page-cta';
  const idx = innerHtml.indexOf(marker);
  const before = idx >= 0 ? innerHtml.slice(0, idx) : innerHtml;
  const after = idx >= 0 ? innerHtml.slice(idx) : "";
  const introMatch = before.match(/^([\s\S]*?<p class="zap-page-intro">[\s\S]*?<\/p>)/i);
  const introHtml = introMatch ? introMatch[1] : before;
  return (
    <main id="main-content">
      <section className="page-view bg-white" id="view-insights">
        <div className="zap-lang-panel is-active" data-zap-lang="ja">
          <div className="zap-page-wrap">
            <div dangerouslySetInnerHTML={{ __html: introHtml }} />
            <FeaturedArticles />
            <LatestArticlesSection />
            <div dangerouslySetInnerHTML={{ __html: after }} />
          </div>
        </div>
      </section>
      <Effects locale={locale} slug="insights" />
    </main>
  );
}
