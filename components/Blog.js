// Blog list/article rendering (added 2026-12-15, Japanese only).
// Reuses Sok's existing zap-page / zap-info-card classes; the extra
// article-body styles below are scoped to .zap-article so no existing
// page styling is changed.
import Link from "next/link";
import { articles } from "../lib/blog/articles";

export { articles };

const articleCss = `
.zap-article{max-width:850px;color:#262626;line-height:1.9;font-size:1.02rem}
.zap-article h2{font-size:1.55rem;font-weight:800;color:#171717;margin:2.6rem 0 .9rem;line-height:1.4}
.zap-article h3{font-size:1.2rem;font-weight:800;color:#171717;margin:2rem 0 .7rem;line-height:1.45}
.zap-article p{margin:0 0 1.1rem}
.zap-article ul,.zap-article ol{margin:0 0 1.2rem 1.4rem}
.zap-article ul{list-style:disc}
.zap-article ol{list-style:decimal}
.zap-article li{margin-bottom:.45rem}
.zap-article li>ul,.zap-article li>ol{margin-top:.45rem}
.zap-article a{color:#c8102e;font-weight:700;text-decoration:underline}
.zap-article hr{border:none;border-top:1px solid #fee2e2;margin:2.2rem 0}
.zap-article-table{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%;margin:0 0 1.4rem}
.zap-article table{border-collapse:collapse;width:100%;font-size:.92rem;line-height:1.65}
.zap-article th,.zap-article td{border:1px solid #fecaca;padding:.6rem .7rem;text-align:left;vertical-align:top}
.zap-article th{background:#fef2f2;font-weight:800;color:#171717}
@media (max-width:767px){
  .zap-article-table table{min-width:600px}
}
.zap-article-video{position:relative;aspect-ratio:16/9;margin:.8rem 0;max-width:720px}
.zap-article-video iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:.75rem}
.zap-article-date{color:#737373;font-size:.9rem;margin-bottom:1.5rem}
`;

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
  return (
    <>
      <style>{articleCss}</style>
      <section className="page-view bg-white">
        <div className="zap-lang-panel is-active" data-zap-lang="ja">
          <div className="zap-page-wrap">
            <div className="zap-page-kicker">NEWS &amp; INSIGHTS</div>
            <h1 className="zap-page-title">{article.title}</h1>
            <p className="zap-article-date">
              <time dateTime={article.date}>{article.date.replace(/-/g, "/")}</time>
            </p>
            <div className="zap-article" dangerouslySetInnerHTML={{ __html: article.html }} />
            <a className="zap-page-cta" href="/ja/insights">
              記事一覧へ戻る
            </a>{" "}
            <a className="zap-page-cta open-contact-trigger" href="/ja/contact">
              お問い合わせ・無料相談
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
