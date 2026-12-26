import Link from "next/link";
import { articles } from "../lib/blog/articles";
import {
  REPRESENTATIVE_PROFILE,
  buildArticleToc,
  formatArticleDate,
  getCategoryCounts,
  getCategoryInsightsHref,
  getRecommendedArticles,
  getRelatedArticles,
  toArticleCardItem,
} from "../lib/blog/meta";
import styles from "./ArticleDetail.module.css";

const LP_URL = "https://lp.zapartner.com";

export default function ArticleDetail({ article }) {
  const card = toArticleCardItem(article);
  const categoryHref = getCategoryInsightsHref(card.category);
  const { toc, html } = buildArticleToc(article.html);
  const recommended = getRecommendedArticles(article.slug, articles, 3);
  const related = getRelatedArticles(article, articles, 3);
  const categories = getCategoryCounts(articles);

  // Avoid duplicating the lead image when an article's markdown already opens with an image
  const startsWithImage = /^\s*<p>\s*<img\b/i.test(article.html || "");

  return (
    <section className={`page-view ${styles.page}`} id="view-article-detail">
      <div className="zap-lang-panel is-active" data-zap-lang="ja">
        <div className={styles.container}>
          {/* Breadcrumb: ホーム > カテゴリー > 記事タイトル */}
          <nav className={styles.breadcrumb} aria-label="パンくずリスト">
            <ol className={styles.breadcrumbList}>
              <li>
                <Link href="/ja" className={styles.breadcrumbLink}>
                  ホーム
                </Link>
              </li>
              <li className={styles.breadcrumbSep} aria-hidden="true">
                &gt;
              </li>
              <li>
                <Link href={categoryHref} className={styles.breadcrumbLink}>
                  {card.category}
                </Link>
              </li>
              <li className={styles.breadcrumbSep} aria-hidden="true">
                &gt;
              </li>
              <li className={styles.breadcrumbCurrent} aria-current="page">
                {article.title}
              </li>
            </ol>
          </nav>

          {/* Desktop 2-column layout: Main article body (left) + Sticky Sidebar (right) */}
          <div className={styles.layout}>
            <article className={styles.mainColumn}>
              <header className={styles.articleHeader}>
                <div className={styles.metaRow}>
                  <Link href={categoryHref} className={styles.categoryBadge}>
                    {card.category}
                  </Link>
                  <time className={styles.date} dateTime={article.date}>
                    {formatArticleDate(article.date)}
                  </time>
                </div>
                <h1 className={styles.articleTitle}>{article.title}</h1>
              </header>

              {!startsWithImage && (
                <div className={styles.coverWrap}>
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    width={1200}
                    height={675}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className={`${styles.coverImg} zap-photo`}
                    style={{ objectPosition: card.objectPosition }}
                  />
                </div>
              )}

              {/* Automatic Table of Contents from H2 headings */}
              {toc.length > 0 && (
                <nav className={styles.toc} aria-label="目次">
                  <div className={styles.tocHeader}>
                    <span className={styles.tocAccent} aria-hidden="true" />
                    <span className={styles.tocTitle}>目次</span>
                  </div>
                  <ol className={styles.tocList}>
                    {toc.map((item, idx) => (
                      <li className={styles.tocItem} key={item.id}>
                        <a href={`#${item.id}`} className={styles.tocLink}>
                          <span className={styles.tocNum} aria-hidden="true">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{item.text}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Article Body */}
              <div
                className={styles.articleBody}
                dangerouslySetInnerHTML={{ __html: html }}
              />

              {/* Article End CTA */}
              <section className={styles.endCta} aria-labelledby="article-end-cta-heading">
                <span className={styles.endCtaKicker}>ZAP 民泊・ホテル運営代行</span>
                <h2 id="article-end-cta-heading" className={styles.endCtaTitle}>
                  24時間365日の有人ゲスト対応・運営サポートをご相談ください
                </h2>
                <p className={styles.endCtaDesc}>
                  夜間・休日の電話対応や緊急連絡調整、予約サイト実務まで。まずはサービス詳細・料金をご確認ください。
                </p>
                <div className={styles.endCtaActions}>
                  <a
                    href={LP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaPrimary}
                  >
                    <span>民泊運営代行について相談する</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <Link href="/ja" className={styles.ctaSecondary}>
                    ZAP公式サイト
                  </Link>
                </div>
              </section>

              {/* Representative Author Profile */}
              <section className={styles.authorCard} aria-labelledby="article-author-heading">
                <div className={styles.authorLabel}>
                  <span className={styles.authorLabelBar} aria-hidden="true" />
                  <span>この記事を書いた人</span>
                </div>
                <div className={styles.authorInner}>
                  <div className={styles.authorPhotoWrap}>
                    <img
                      src={REPRESENTATIVE_PROFILE.photo}
                      alt={REPRESENTATIVE_PROFILE.name}
                      width={176}
                      height={176}
                      loading="lazy"
                      decoding="async"
                      className={`${styles.authorPhoto} zap-photo`}
                    />
                  </div>
                  <div className={styles.authorContent}>
                    <div className={styles.authorRole}>
                      {REPRESENTATIVE_PROFILE.role}
                    </div>
                    <h2 id="article-author-heading" className={styles.authorName}>
                      {REPRESENTATIVE_PROFILE.name}
                    </h2>
                    <p className={styles.authorBio}>{REPRESENTATIVE_PROFILE.bio}</p>
                    <Link href={REPRESENTATIVE_PROFILE.teamUrl} className={styles.authorTeamLink}>
                      <span>チーム紹介を見る</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </section>
            </article>

            {/* Sticky Sidebar */}
            <aside className={styles.sidebar} aria-label="サイドバー">
              {/* Sidebar CTA -> https://lp.zapartner.com */}
              <div className={`${styles.sideWidget} ${styles.sideCtaWidget}`}>
                <span className={styles.sideCtaKicker}>24時間365日 有人サポート</span>
                <h2 className={styles.sideCtaTitle}>
                  民泊のゲスト対応・夜間電話代行
                </h2>
                <p className={styles.sideCtaDesc}>
                  月額8,000円（税別）／1リスティングから。AIと約30名の有人チームで民泊運営を支えます。
                </p>
                <a
                  href={LP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.sideCtaBtn}
                >
                  <span>民泊運営代行について相談する</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              {/* 3 Recommended Articles */}
              <div className={styles.sideWidget}>
                <h2 className={styles.sideHeading}>
                  <span className={styles.sideHeadingBar} aria-hidden="true" />
                  <span>おすすめ記事</span>
                </h2>
                <ul className={styles.recList}>
                  {recommended.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/ja/insights/${item.slug}`} className={styles.recLink}>
                        <div className={styles.recThumbWrap}>
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            width={192}
                            height={108}
                            loading="lazy"
                            decoding="async"
                            className={`${styles.recThumb} zap-photo`}
                            style={{ objectPosition: item.objectPosition }}
                          />
                        </div>
                        <div className={styles.recInfo}>
                          <time className={styles.recDate} dateTime={item.date}>
                            {formatArticleDate(item.date)}
                          </time>
                          <span className={styles.recTitle}>{item.title}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5 Article Categories */}
              <div className={styles.sideWidget}>
                <h2 className={styles.sideHeading}>
                  <span className={styles.sideHeadingBar} aria-hidden="true" />
                  <span>カテゴリー</span>
                </h2>
                <ul className={styles.catList}>
                  {categories.map((cat) => {
                    const isCurrent = cat.name === card.category;
                    return (
                      <li key={cat.name}>
                        <Link
                          href={cat.href}
                          className={`${styles.catLink} ${
                            isCurrent ? styles.catLinkActive : ""
                          }`}
                        >
                          <span>{cat.name}</span>
                          <span className={styles.catCount}>{cat.count}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>

          {/* 3 Related Articles */}
          {related.length > 0 && (
            <section
              className={styles.relatedSection}
              aria-labelledby="article-related-heading"
            >
              <div className={styles.relatedHeader}>
                <div className={styles.relatedHeadingRow}>
                  <span className={styles.relatedBar} aria-hidden="true" />
                  <h2 id="article-related-heading" className={styles.relatedHeading}>
                    関連記事
                  </h2>
                </div>
                <Link href="/ja/insights" className={styles.backListLink}>
                  記事一覧へ戻る →
                </Link>
              </div>

              <div className={styles.relatedGrid}>
                {related.map((item) => (
                  <article className={styles.relatedCard} key={item.slug}>
                    <Link href={`/ja/insights/${item.slug}`} className={styles.relatedLink}>
                      <div className={styles.relatedMedia}>
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          width={640}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className={`${styles.relatedImg} zap-photo`}
                          style={{ objectPosition: item.objectPosition }}
                        />
                      </div>
                      <div className={styles.relatedBody}>
                        <div className={styles.relatedMeta}>
                          <span className={styles.relatedCat}>{item.category}</span>
                          <time className={styles.relatedDate} dateTime={item.date}>
                            {formatArticleDate(item.date)}
                          </time>
                        </div>
                        <h3 className={styles.relatedTitle}>{item.title}</h3>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}
