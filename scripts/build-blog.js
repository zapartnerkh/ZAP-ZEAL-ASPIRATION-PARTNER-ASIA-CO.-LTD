// Blog build step (added 2026-12-15, blog only — no existing page is touched).
// Reads Japanese articles from content/blog/ja/*.md and generates
// lib/blog/articles.js (HTML strings, same convention as lib/content/*,
// so it works on Cloudflare without filesystem access at runtime).
// Also adds the article URLs to public/sitemap.xml if missing.
// Usage: node scripts/build-blog.js   (or: npm run build:blog)
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const srcDir = path.join(root, "content", "blog", "ja");
const outFile = path.join(root, "lib", "blog", "articles.js");
const sitemapFile = path.join(root, "public", "sitemap.xml");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Inline markdown: **bold**, `code`, [text](url), bare URLs, <br> passthrough.
function inline(text) {
  const parts = text.split(/(<br\s*\/?>)/i);
  return parts
    .map((part) => {
      if (/^<br/i.test(part)) return "<br>";
      let s = esc(part);       s = s.replace(/!\[([^\]]*)\]\((\/[^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy" style="max-width:100%;height:auto;border-radius:12px;margin:1.5rem 0;" />');
      s = s.replace(/\[([^\]]+)\]\(((?:https?:|mailto:)[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
      s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
      return s;
    })
    .join("");
}

const youtubeEmbed = (id) =>
  `<div class="zap-article-video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;

function mdToHtml(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let i = 0;
  const isTableRow = (l) => /^\s*\|.*\|\s*$/.test(l);
  const splitRow = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const heading = line.match(/^(#{2,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      out.push(`<h${level}>${inline(heading[2].trim())}</h${level}>`);
      i++;
      continue;
    }
    if (/^\s*---+\s*$/.test(line)) { out.push("<hr>"); i++; continue; }

    // Table: header row + separator row
    if (isTableRow(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) { rows.push(splitRow(lines[i])); i++; }
      out.push(
        '<div class="zap-article-table"><table><thead><tr>' +
          head.map((c) => `<th>${inline(c)}</th>`).join("") +
          "</tr></thead><tbody>" +
          rows.map((r) => "<tr>" + r.map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>").join("") +
          "</tbody></table></div>"
      );
      continue;
    }

    // Lists (bulleted or numbered, one nesting level via indent)
    const listMatch = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
    if (listMatch) {
      const ordered = /\d/.test(listMatch[2]);
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
        if (m) {
          items.push({ indent: m[1].length, text: m[3] });
          i++;
          // continuation lines (indented, not a new item)
          while (i < lines.length && lines[i].trim() && /^\s{2,}/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
            items[items.length - 1].text += " " + lines[i].trim();
            i++;
          }
        } else if (!lines[i].trim() && i + 1 < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i + 1])) {
          i++; // blank line inside a loose list
        } else break;
      }
      const tag = ordered ? "ol" : "ul";
      let html = `<${tag}>`;
      let nested = false;
      for (const item of items) {
        const yt = item.text.match(/https?:\/\/(?:youtu\.be\/|www\.youtube\.com\/watch\?v=)([\w-]{6,})/);
        const cleaned = yt
          ? item.text.replace(yt[0], "").replace(/（※[^）]*埋め込み[^）]*）/g, "").trim()
          : item.text;
        const content = inline(cleaned) + (yt ? youtubeEmbed(yt[1]) : "");
        if (item.indent >= 2 && !nested) { html += `<${tag}>`; nested = true; }
        if (item.indent < 2 && nested) { html += `</${tag}>`; nested = false; }
        html += `<li>${content}</li>`;
      }
      if (nested) html += `</${tag}>`;
      html += `</${tag}>`;
      out.push(html);
      continue;
    }

    // Paragraph (join wrapped lines)
    const para = [line.trim()];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,4})\s+/.test(lines[i]) &&
      !/^\s*---+\s*$/.test(lines[i]) &&
      !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) &&
      !isTableRow(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    const text = para.join(" ");
    const yt = text.match(/^https?:\/\/(?:youtu\.be\/|www\.youtube\.com\/watch\?v=)([\w-]{6,})\s*$/);
    out.push(yt ? youtubeEmbed(yt[1]) : `<p>${inline(text)}</p>`);
  }
  return out.join("\n");
}

function parseArticle(file) {
  const raw = fs.readFileSync(path.join(srcDir, file), "utf8");
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!fm) throw new Error(`${file}: missing frontmatter (title/description/date)`);
  const meta = {};
  for (const l of fm[1].split(/\r?\n/)) {
    const m = l.match(/^(\w+):\s*(.*)$/);
    if (m) meta[m[1]] = m[2].trim();
  }
  for (const key of ["title", "description", "date"]) {
    if (!meta[key]) throw new Error(`${file}: frontmatter missing "${key}"`);
  }
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title,
    description: meta.description,
    date: meta.date,
    html: mdToHtml(raw.slice(fm[0].length)),
  };
}

const articles = fs
  .readdirSync(srcDir)
  .filter((f) => f.endsWith(".md"))
  .map(parseArticle)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(
  outFile,
  "// GENERATED by scripts/build-blog.js from content/blog/ja/*.md — do not edit by hand.\n" +
    "// To add an article: add a .md file there, then run `npm run build:blog`.\n" +
    `export const articles = ${JSON.stringify(articles, null, 2)};\n`
);
console.log(`blog: ${articles.length} article(s) -> lib/blog/articles.js`);

// Sitemap: append article URLs once (Japanese only, no hreflang alternates).
let sitemap = fs.readFileSync(sitemapFile, "utf8");
let added = 0;
for (const a of articles) {
  const loc = `https://www.zapartner.com/ja/insights/${a.slug}`;
  if (!sitemap.includes(`<loc>${loc}</loc>`)) {
    sitemap = sitemap.replace(
      "</urlset>",
      `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${a.date}</lastmod>\n  </url>\n</urlset>`
    );
    added++;
  }
}
if (added) fs.writeFileSync(sitemapFile, sitemap);
console.log(`sitemap: ${added} article URL(s) added`);
