"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ALL_CATEGORY, INSIGHTS_CATEGORIES } from "../lib/blog/meta";
import styles from "./LatestArticlesSection.module.css";

export { ALL_CATEGORY, INSIGHTS_CATEGORIES };

function normalizeText(value) {
  return (value || "").normalize("NFKC").toLowerCase();
}

function formatDate(date) {
  return date.replace(/-/g, "/");
}

function matchesQuery(item, tokens) {
  if (tokens.length === 0) return true;
  const haystack = normalizeText(
    `${item.title} ${item.description || ""} ${item.category}`
  );
  return tokens.every((token) => haystack.includes(token));
}

export default function LatestArticlesBrowser({ items }) {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat && INSIGHTS_CATEGORIES.includes(cat)) {
      setActiveCategory(cat);
    }
  }, []);

  const searchTokens = useMemo(() => {
    const trimmed = normalizeText(query).trim();
    return trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  }, [query]);

  // Count articles matching current search per category tab so users see live counts
  const categoryCounts = useMemo(() => {
    const counts = Object.fromEntries(INSIGHTS_CATEGORIES.map((cat) => [cat, 0]));
    for (const item of items) {
      if (!matchesQuery(item, searchTokens)) continue;
      counts[ALL_CATEGORY] += 1;
      if (counts[item.category] !== undefined) {
        counts[item.category] += 1;
      }
    }
    return counts;
  }, [items, searchTokens]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (activeCategory !== ALL_CATEGORY && item.category !== activeCategory) {
        return false;
      }
      return matchesQuery(item, searchTokens);
    });
  }, [items, activeCategory, searchTokens]);

  const hasQuery = query.trim().length > 0;

  const handleClearSearch = () => {
    setQuery("");
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleEmptyAction = () => {
    if (query.length > 0) {
      setQuery("");
    } else {
      setActiveCategory(ALL_CATEGORY);
    }
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className={styles.browser}>
      <div className={styles.controls}>
        <div className={styles.searchRow}>
          <div className={styles.searchBox}>
            <svg
              className={styles.searchIcon}
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="9"
                cy="9"
                r="6"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M13.5 13.5L17.5 17.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="記事を検索...（例：夜間、沖縄、料金、苦情）"
              aria-label="記事をキーワードで検索"
              className={`${styles.searchInput} ${
                query.length > 0 ? styles.searchInputWithClear : ""
              }`}
              autoComplete="off"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={handleClearSearch}
                className={styles.clearBtn}
                aria-label="検索をクリア"
              >
                <svg
                  className={styles.clearIcon}
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <span className={styles.clearLabel}>クリア</span>
              </button>
            )}
          </div>

          <p className={styles.resultCount} aria-live="polite" role="status">
            <strong>{filteredItems.length}件の記事</strong>
            {activeCategory !== ALL_CATEGORY && (
              <span className={styles.resultContext}>（{activeCategory}）</span>
            )}
          </p>
        </div>

        <div
          className={styles.tabsWrap}
          role="group"
          aria-label="カテゴリーで絞り込む"
        >
          <div className={styles.tabs}>
            {INSIGHTS_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                >
                  <span>{category}</span>
                  <span className={styles.tabCount} aria-hidden="true">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredItems.length > 0 ? (
        <div className={styles.grid}>
          {filteredItems.map((item) => {
            const href = `/ja/insights/${item.slug}`;
            return (
              <article className={styles.card} key={item.slug}>
                <Link href={href} className={styles.cardLink}>
                  <div className={styles.media}>
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className={`${styles.thumbImg} zap-photo`}
                      style={{ objectPosition: item.objectPosition }}
                    />
                  </div>
                  <div className={styles.body}>
                    <div className={styles.meta}>
                      <span className={styles.category}>{item.category}</span>
                      <time className={styles.date} dateTime={item.date}>
                        {formatDate(item.date)}
                      </time>
                    </div>
                    <h3 className={styles.title}>{item.title}</h3>
                    {item.description && (
                      <p className={styles.excerpt}>{item.description}</p>
                    )}
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles.emptyState} role="status">
          <p className={styles.emptyTitle}>該当する記事が見つかりませんでした。</p>
          <p className={styles.emptyHint}>
            {hasQuery
              ? "別のキーワードをお試しいただくか、検索条件をクリアしてください。"
              : "別のカテゴリーを選択してください。"}
          </p>
          <button
            type="button"
            onClick={handleEmptyAction}
            className={styles.emptyClearBtn}
          >
            検索をクリア
          </button>
        </div>
      )}
    </div>
  );
}
