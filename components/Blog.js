// Blog list/article rendering (Japanese only).
// ArticleBody delegates to the shared editorial ArticleDetail template so all
// Japanese Insights articles share the two-column layout, TOC, sidebar, author
// profile, related articles, and conversion CTAs.
import Link from "next/link";
import { articles } from "../lib/blog/articles";
import ArticleDetail from "./ArticleDetail";

export { articles };

export function ArticleList() {
  return (
    <div className="zap-page-grid">
      {articles.map((a) => (
        <article className="zap-info-card" key={a.slug}>
          <p style={{ color: "#737373", fontSize: ".85rem", marginBottom: ".4rem" }}>
            <time dateTime={a.date}>{a.date.replace(/-/g, "/")}</time>
          </p>
          <h3>
            <Link href={`/ja/insights/${a.slug}`}>{a.title}</Link>
          </h3>
          <p>{a.description}</p>
          <p style={{ marginTop: ".8rem" }}>
            <Link
              href={`/ja/insights/${a.slug}`}
              className="inline-flex items-center min-h-[44px] md:min-h-0"
              style={{ color: "#c8102e", fontWeight: 800 }}
            >
              続きを読む →
            </Link>
          </p>
        </article>
      ))}
    </div>
  );
}

export function ArticleBody({ article }) {
  return <ArticleDetail article={article} />;
}
