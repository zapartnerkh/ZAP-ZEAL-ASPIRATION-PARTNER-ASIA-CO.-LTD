// Shared metadata, category taxonomy, TOC generation, and representative profile
// for ZAP Insights listing and article detail pages (Japanese).

export const ALL_CATEGORY = "すべて";

export const CONTENT_CATEGORIES = [
  "法規・自治体ニュース",
  "夜間・クレーム実務",
  "エリア別課題",
  "運営代行・体制づくり",
  "ZAPの取り組み・お知らせ",
];

export const INSIGHTS_CATEGORIES = [ALL_CATEGORY, ...CONTENT_CATEGORIES];

export const DEFAULT_ARTICLE_IMAGE = "/img/hero-property-management.jpg";

// Verbatim representative profile from content/pages/ja/our-team.html
export const REPRESENTATIVE_PROFILE = {
  role: "代表取締役社長 / CEO",
  name: "Tatsuhiko Okumoto",
  location: "カンボジア",
  photo: "/img/staff/tatsuhiko-okumoto.jpg",
  bio: "岡山市消防局特別救助隊で6年間勤務し、年間MVPを受賞。大学在学中にFP技能士1級を取得し、米国のファイナンシャルプランニング会社でインターンを経験しました。2016年にカンボジアへ移住し、2017年7月にZAP ZEAL ASPIRATION PARTNER ASIA CO., LTD.を設立。カンボジアでの雇用と教育の機会づくりに取り組んでいます。",
  teamUrl: "/ja/our-team",
};

export const ARTICLE_CARD_META = {
  "ikusei-shuro-shukuhaku-2027": {category: "ZAPの取り組み・お知らせ", image: "/img/insights/ikusei-shuro-shukuhaku-2027.svg", imageAlt: "2027年4月「育成就労」宿泊分野とは？カンボジア人材と日本の観光を盛り上げるZAPの視点のアイキャッチ", objectPosition: "center center"},
  "minpaku-shinpou-ryokangyo-chigai": {category: "法規・自治体ニュース", image: "/img/insights/minpaku-shinpou-ryokangyo-chigai.svg", imageAlt: "民泊新法と旅館業の違い、届出・許可・180日制限と育成就労の対象のアイキャッチ", objectPosition: "center center"}, 
    "okinawa-shukuhakuzei-2027": {category: "法規・自治体ニュース", image: "/img/insights/okinawa-shukuhakuzei-2027.svg", imageAlt: "沖縄宿泊税の登録期限1月27日とAirbnb・Booking.com設定手順のアイキャッチ", objectPosition: "center center"},
    "minpaku-daikou-ryokin-hikaku": {category: "運営代行・体制づくり", image: "/img/insights/minpaku-daikou-ryokin-hikaku.svg", imageAlt: "民泊運営代行の料金比較、売上◯％と月額固定のアイキャッチ", objectPosition: "center center"},
  "tokyo-minpaku-daikou-hikaku-2027": {     category: "運営代行・体制づくり",     image: "/img/insights/tokyo-minpaku-daikou-hikaku-2027.svg",     imageAlt: "東京の民泊運営代行比較15社・料金と初期費用のアイキャッチ",     objectPosition: "center center",   },
  "tokyo-minpaku-kisei-2027": {
    category: "法規・自治体ニュース",
    image: "/img/insights/tokyo-minpaku-kisei-2027.svg",
    imageAlt: "東京の街並みと住宅、東京の民泊規制強化を示す看板のイラスト",
    objectPosition: "center center",
  },
  "novacancy-awards-2027-human-support-minpaku": {
    category: "ZAPの取り組み・お知らせ",
    image: "/img/insights/novacancy-2027-night-operations.jpg",
    imageAlt: "夜明けのアンコールワットを背にヘッドセットでゲスト対応を行うシェムリアップの夜間運営スタッフ",
    objectPosition: "center center",
  },
  "minpaku-yakan-kujou-taio": {
    category: "夜間・クレーム実務",
    image: "/img/insights/featured-night-support.jpg",
    imageAlt: "ヘッドセットを装着して24時間有人対応を行うカスタマーサポートスタッフ",
    objectPosition: "center 22%",
  },
  "asean-japan-fast-track-pitch-2026-nearshore-education": {
    category: "ZAPの取り組み・お知らせ",
    image: "/img/insights/featured-asean-pitch.jpg",
    imageAlt: "国際ビジネスピッチイベントのステージで登壇・プレゼンテーションを行う様子",
    objectPosition: "30% 52%",
  },
  "okinawa-nago-nearshore-minpaku": {
    category: "エリア別課題",
    image: "/img/media-generation-16-9-0-099e828b-142a-4755-b9d4-98cd4ae07afb.webp",
    imageAlt: "沖縄・名護の澄んだ海と沿岸の風景",
    objectPosition: "center center",
  },
  "sushi-tech-challenge-2027-minpaku-ai": {
    category: "ZAPの取り組み・お知らせ",
    image: "/img/insights/sushi-tech-tokyo.jpg",
    imageAlt: "東京の近代的なビジネス街と高層ビル群の風景",
    objectPosition: "center 40%",
  },
  "okinawa-minpaku-comparison": {
    category: "運営代行・体制づくり",
    image: "/img/stays/villa-fuari.jpg",
    imageAlt: "沖縄の民泊・ヴィラ滞在をイメージさせるリゾートプールの風景",
    objectPosition: "center center",
  },
  "okinawa-minpaku-aglaia-interview": {
    category: "運営代行・体制づくり",
    image: "/img/insights/aglaia-interview.jpg",
    imageAlt: "コーヒーを手に意見交換・対談を行うビジネスパートナーの様子",
    objectPosition: "center 35%",
  },
  "okinawa-minpaku-ordinance-lodging-tax": {
    category: "法規・自治体ニュース",
    image: "/img/insights/ordinance-tax.jpg",
    imageAlt: "条例・法規制や契約書類をデスクで確認する実務担当者の手元",
    objectPosition: "center 45%",
  },
  "okinawa-chatan-minpaku-3d-video": {
    category: "ZAPの取り組み・お知らせ",
    image: "/img/insights/chatan-3d-production.avif",
    imageAlt: "民泊の3Dプロモーション動画制作を行うデスクトップワークステーション",
    objectPosition: "center center",
  },
  "minpaku-vr-ai-spatial-demo": {
    category: "運営代行・体制づくり",
    image: "/img/insights/vr-spatial-demo.jpg",
    imageAlt: "空間体験デモのイメージとなる明るくモダンな宿泊施設の室内インテリア",
    objectPosition: "center center",
  },
  "ishigaki-okinawa-minpaku-inspection": {
    category: "エリア別課題",
    image: "/img/hero-property-management.jpg",
    imageAlt: "視察対象となる和モダンな宿泊施設・民泊客室のインテリア",
    objectPosition: "center center",
  },
};

const RECOMMENDED_SLUGS = [
  "minpaku-yakan-kujou-taio",
  "asean-japan-fast-track-pitch-2026-nearshore-education",
  "okinawa-nago-nearshore-minpaku",
  "sushi-tech-challenge-2027-minpaku-ai",
];

export function formatArticleDate(date) {
  return (date || "").replace(/-/g, "/");
}

export function getCategoryInsightsHref(category) {
  if (!category || category === ALL_CATEGORY) return "/ja/insights";
  return `/ja/insights?category=${encodeURIComponent(category)}`;
}

export function inferArticleCategory(article) {
  const text = `${article.title || ""} ${article.description || ""}`;
  if (/夜間|苦情|クレーム/.test(text)) return "夜間・クレーム実務";
  if (/条例|宿泊税|住宅宿泊事業法|法規|観光庁|自治体/.test(text)) return "法規・自治体ニュース";
  if (/運営代行|対談|体制|比較|現場力/.test(text)) return "運営代行・体制づくり";
  if (/沖縄|石垣|名護|北谷|エリア|地域/.test(text)) return "エリア別課題";
  return "ZAPの取り組み・お知らせ";
}

function extractFirstInlineImage(html) {
  if (!html) return null;
  const match = html.match(/<img[^>]+src="(\/[^"]+)"/i);
  return match ? match[1] : null;
}

export function toArticleCardItem(article) {
  const curated = ARTICLE_CARD_META[article.slug];
  return {
    slug: article.slug,
    title: article.title,
    description: article.description || "",
    date: article.date,
    category: article.category || curated?.category || inferArticleCategory(article),
    image:
      article.image ||
      curated?.image ||
      extractFirstInlineImage(article.html) ||
      DEFAULT_ARTICLE_IMAGE,
    imageAlt: curated?.imageAlt || `${article.title}のサムネイル画像`,
    objectPosition: curated?.objectPosition || "center center",
  };
}

function decodeHtmlEntities(text) {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

// Inject unique anchor IDs into all <h2> elements and extract TOC entries.
export function buildArticleToc(html) {
  const toc = [];
  let index = 0;
  const enhancedHtml = (html || "").replace(
    /<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi,
    (match, attrs = "", inner) => {
      index += 1;
      const id = `toc-section-${index}`;
      const text = decodeHtmlEntities(inner);
      toc.push({ id, text });
      const cleanAttrs = attrs ? attrs.replace(/\s+id="[^"]*"/i, "") : "";
      return `<h2${cleanAttrs} id="${id}">${inner}</h2>`;
    }
  );
  return { toc, html: enhancedHtml };
}

export function getRecommendedArticles(currentSlug, allArticles, limit = 3) {
  const bySlug = new Map(allArticles.map((a) => [a.slug, a]));
  const picked = [];
  const seen = new Set([currentSlug]);

  for (const slug of RECOMMENDED_SLUGS) {
    if (picked.length >= limit) break;
    if (seen.has(slug)) continue;
    const found = bySlug.get(slug);
    if (found) {
      picked.push(toArticleCardItem(found));
      seen.add(slug);
    }
  }

  for (const a of allArticles) {
    if (picked.length >= limit) break;
    if (seen.has(a.slug)) continue;
    picked.push(toArticleCardItem(a));
    seen.add(a.slug);
  }

  return picked;
}

export function getRelatedArticles(currentArticle, allArticles, limit = 3) {
  const currentCard = toArticleCardItem(currentArticle);
  const others = allArticles
    .filter((a) => a.slug !== currentArticle.slug)
    .map(toArticleCardItem);

  const sameCategory = others.filter((a) => a.category === currentCard.category);
  const fallback = others.filter((a) => a.category !== currentCard.category);

  return [...sameCategory, ...fallback].slice(0, limit);
}

export function getCategoryCounts(allArticles) {
  const counts = Object.fromEntries(CONTENT_CATEGORIES.map((c) => [c, 0]));
  for (const a of allArticles) {
    const { category } = toArticleCardItem(a);
    if (counts[category] !== undefined) counts[category] += 1;
  }
  return CONTENT_CATEGORIES.map((name) => ({
    name,
    count: counts[name] ?? 0,
    href: getCategoryInsightsHref(name),
  }));
}
