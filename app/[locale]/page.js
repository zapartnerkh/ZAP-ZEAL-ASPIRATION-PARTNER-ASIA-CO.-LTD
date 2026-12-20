import { notFound } from "next/navigation";
import Page from "../../components/Page";
import { locales } from "../../lib/i18n";

export const dynamic = "force-dynamic";

export default async function Home({ params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  return <Page locale={locale} slug="home" />;
}
