import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAIRS = json.loads((ROOT / "scripts" / "ja-text-updates.json").read_text(encoding="utf-8"))
assert len(PAIRS) == len({old for old, _ in PAIRS}), "Duplicate replacement source"
PAIRS.sort(key=lambda pair: len(pair[0]), reverse=True)


def replace_html_tags(html, pairs):
    """Replace text only between HTML tags, preserving markup and whitespace."""
    output = []
    position = 0
    counts = [0] * len(pairs)
    while True:
        start = html.find("<", position)
        if start < 0:
            break
        end = html.find(">", start)
        if end < 0:
            break
        segment = html[position:start]
        for index, (old, new) in enumerate(pairs):
            count = segment.count(old)
            if count:
                counts[index] += count
                segment = segment.replace(old, new)
        output.append(segment)
        output.append(html[start:end + 1])
        position = end + 1
    output.append(html[position:])
    return "".join(output), counts


targets = [
    ROOT / "app" / "[locale]" / "layout.js",
    ROOT / "components" / "Header.js",
    ROOT / "components" / "SupportWidget.js",
    ROOT / "lib" / "site.json",
    *sorted((ROOT / "content" / "pages" / "ja").glob("*.html")),
]
total_counts = [0] * len(PAIRS)
changed = []
for path in targets:
    original = path.read_text(encoding="utf-8")
    updated, counts = replace_html_tags(original, PAIRS)
    if updated != original:
        path.write_text(updated, encoding="utf-8")
        changed.append(str(path.relative_to(ROOT)))
        total_counts = [a + b for a, b in zip(total_counts, counts)]

for (old, new), count in zip(PAIRS, total_counts):
    print(f"{count:2}  {old[:70]}")
print(f"\nUpdated {sum(total_counts)} occurrences in {len(changed)} files:")
for path in changed:
    print(path)
