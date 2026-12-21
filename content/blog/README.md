# Blog (Japanese only, added 2026-12-15)

Articles live at `/ja/insights/<slug>` and are listed on `/ja/insights`.
English/Chinese insights pages are unchanged.

## Add a new article

1. Create `content/blog/ja/<slug>.md` (slug = file name, e.g. `okinawa-minpaku-comparison.md`).
2. Start the file with frontmatter, then write Markdown (headings `##`/`###`,
   `**bold**`, lists, tables, links; a bare YouTube URL becomes an embed):

   ```
   ---
   title: 記事タイトル
   description: 検索結果に出る説明文（120字前後）
   date: 2026-12-15
   ---

   本文…
   ```

3. Run `npm run build:blog` — this regenerates `lib/blog/articles.js`
   and adds the URL to `public/sitemap.xml`.
4. Commit both the `.md` file and the generated files, then deploy as usual.

Do not edit `lib/blog/articles.js` by hand; it is generated.
