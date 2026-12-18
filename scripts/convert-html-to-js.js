const fs = require("node:fs");
const path = require("node:path");

const locales = process.argv.includes("--ja-only") ? ["ja"] : ["en", "ja", "zh"];
const contentRoot = path.join(__dirname, "..", "content", "pages");
const outRoot = path.join(__dirname, "..", "lib", "content");

let total = 0;

for (const locale of locales) {
  const contentDir = path.join(contentRoot, locale);
  const outDir = path.join(outRoot, locale);
  if (!fs.existsSync(contentDir)) continue;

  fs.mkdirSync(outDir, { recursive: true });

  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".html"));

  for (const file of files) {
    const filePath = path.join(contentDir, file);
    const html = fs.readFileSync(filePath, "utf8").trimEnd() + "\n";
    const jsFileName = file.replace(/\.html$/, ".js");
    const jsFilePath = path.join(outDir, jsFileName);

    const escapedHtml = html.replace(/`/g, "\\`").replace(/\$\{/g, "\\${");

    fs.writeFileSync(jsFilePath, `export default \`${escapedHtml}\`;\n`);
    console.log(`Converted: ${locale}/${file} -> lib/content/${locale}/${jsFileName}`);
    total++;
  }
}

console.log(`\nDone: ${total} files converted to lib/content/{en,ja,zh}/`);
