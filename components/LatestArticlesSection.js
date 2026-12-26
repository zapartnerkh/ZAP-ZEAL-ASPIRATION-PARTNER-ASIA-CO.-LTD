import { articles } from "../lib/blog/articles";
import { toArticleCardItem } from "../lib/blog/meta";
import LatestArticlesBrowser from "./LatestArticlesBrowser";
import styles from "./LatestArticlesSection.module.css";

export default function LatestArticlesSection() {
  if (!articles || articles.length === 0) return null;

  const items = articles.map(toArticleCardItem);

  return (
    <section className={styles.section} aria-labelledby="zap-latest-heading">
      <div className={styles.header}>
        <div className={styles.headingRow}>
          <span className={styles.accentBar} aria-hidden="true" />
          <h2 id="zap-latest-heading" className={styles.heading}>
            最新記事
          </h2>
        </div>
        <p className={styles.subtitle}>
          民泊運営・法規制・地域情報・ZAPの取り組みに関する最新情報をご紹介します。
        </p>
      </div>

      <LatestArticlesBrowser items={items} />
    </section>
  );
}
