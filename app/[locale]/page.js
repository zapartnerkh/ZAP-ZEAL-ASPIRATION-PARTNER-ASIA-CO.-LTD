import { notFound, permanentRedirect } from "next/navigation";
import Page from "../../components/Page";
import { locales } from "../../lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();

  // The English homepage is intentionally consolidated into the Japanese homepage.
  // Keep the Chinese homepage as its own language variant.
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ja: "/ja",
        zh: "/zh",
        "x-default": "/ja",
      },
    },
  };
}

export default async function Home({ params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();

  // Permanently consolidate /en (homepage only) into the Japanese homepage.
  if (locale === "en") permanentRedirect("/ja");

  return <Page locale={locale} slug="home" />;
}
