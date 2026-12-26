import Link from "next/link";
import { articles } from "../lib/blog/articles";
import styles from "./FeaturedArticles.module.css";

// Editorial curation for the Featured Articles ("注目記事") section on /ja/insights.
// Article titles, dates, descriptions, and slugs are resolved directly from lib/blog/articles.
const FEATURED_ITEMS = [
  {
    slug: "minpaku-yakan-kujou-taio",
    category: "夜間・クレーム実務",
    image: "/img/insights/featured-night-support.jpg",
    imageAlt: "ヘッドセットを装着して24時間有人対応を行うカスタマーサポートスタッフ",
    objectPosition: "center 22%",
  },
  {
    slug: "asean-japan-fast-track-pitch-2026-nearshore-education",
    category: "ZAPの取り組み・お知らせ",
    image: "/img/insights/featured-asean-pitch.jpg",
    imageAlt: "国際ビジネスピッチイベントのステージで登壇・プレゼンテーションを行う様子",
    objectPosition: "30% 52%",
  },
  {
    slug: "okinawa-nago-nearshore-minpaku",
    category: "エリア別課題",
    image: "/img/media-generation-16-9-0-099e828b-142a-4755-b9d4-98cd4ae07afb.webp",
    imageAlt: "沖縄・名護の澄んだ海と沿岸の風景",
    objectPosition: "center center",
  },
];

function formatDate(date) {
  return date.replace(/-/g, "/");
}

function FeaturedCard({ item, isLead }) {
  const { article, category, image, imageAlt, objectPosition } = item;
  const href = `/ja/insights/${article.slug}`;

  return (
    <article className={styles.card}>
      <Link href={href} className={styles.cardLink}>
        <div className={styles.media}>
          <img
            src={image}
            alt={imageAlt}
            width={1280}
            height={720}
            loading={isLead ? "eager" : "lazy"}
            fetchPriority={isLead ? "high" : undefined}
            decoding="async"
            className={`${styles.thumbImg} zap-photo`}
            style={{ objectPosition }}
          />
        </div>
        <div className={`${styles.body} ${isLead ? styles.leadBody : styles.subBody}`}>
          <div className={styles.meta}>
            <span className={styles.category}>{category}</span>
            <time className={styles.date} dateTime={article.date}>
              {formatDate(article.date)}
            </time>
          </div>
          <h3 className={isLead ? styles.leadTitle : styles.subTitle}>
            {article.title}
          </h3>
          {isLead && article.description && (
            <p className={styles.leadExcerpt}>{article.description}</p>
          )}
          {isLead && (
            <span className={styles.readMore} aria-hidden="true">
              記事を読む
              <span className={styles.readMoreArrow}>→</span>
            </span>
          )}
        </div>
      </Link>
    </article>
  );
}

export default function FeaturedArticles() {
  const articleMap = new Map(articles.map((a) => [a.slug, a]));
  const featured = FEATURED_ITEMS.map((item) => {
    const article = articleMap.get(item.slug);
    return article ? { ...item, article } : null;
  }).filter(Boolean);

  if (featured.length === 0) return null;

  const [lead, ...secondary] = featured;

  return (
    <section className={styles.section} aria-labelledby="zap-featured-heading">
      <div className={styles.header}>
        <div className={styles.headingRow}>
          <span className={styles.accentBar} aria-hidden="true" />
          <h2 id="zap-featured-heading" className={styles.heading}>
            注目記事
          </h2>
        </div>
        <p className={styles.subtitle}>
          民泊運営に役立つ最新情報と、現場の実践知をお届けします。
        </p>
      </div>

      <div className={styles.grid}>
        <FeaturedCard item={lead} isLead />
        {secondary.length > 0 && (
          <div className={styles.sideColumn}>
            {secondary.map((item) => (
              <FeaturedCard key={item.slug} item={item} isLead={false} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
