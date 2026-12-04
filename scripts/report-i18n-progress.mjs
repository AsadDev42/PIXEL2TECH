import { readFile, writeFile } from "node:fs/promises";

// Run i18n:prepare first. These are source-file counts, not a live HTTP crawl.
const coverage = JSON.parse(
  await readFile(new URL("../docs/i18n-coverage.json", import.meta.url), "utf8"),
);
const inventory = JSON.parse(
  await readFile(new URL("../src/lib/i18n/inventory.json", import.meta.url), "utf8"),
);
const locales = JSON.parse(
  await readFile(new URL("../src/lib/i18n/locales.json", import.meta.url), "utf8"),
);
const articles = inventory.pages.filter((page) => page.kind === "article").length;
const nonArticles = coverage.sourcePages - articles;
const total = coverage.sourcePages * coverage.locales.length;
const ready = coverage.locales.reduce((sum, locale) => sum + locale.translated.length, 0);
const rows = coverage.locales.map((locale) => {
  const name = locales.find((entry) => entry.code === locale.locale).name;
  const done = new Set(locale.translated);
  const nonBlog = inventory.pages.filter(
    (page) => page.kind !== "article" && done.has(page.path),
  ).length;
  const blog = inventory.pages.filter(
    (page) => page.kind === "article" && done.has(page.path),
  ).length;
  return `| ${name} (${locale.locale}) | ${nonBlog}/${nonArticles} | ${blog}/${articles} | ${locale.translated.length} | ${locale.missing.length} |`;
});
const report = `# Multilingual progress — 4 December 2026

## Verified scope

There are ${coverage.sourcePages} English source URLs: ${nonArticles} non-blog URLs and ${articles} articles.
English plus ${coverage.locales.length} translated languages are configured. The original 20-language objective is not complete: 10 further languages still need to be selected, configured and translated.

Across the nine configured translation languages, ${ready}/${total} page-language combinations are present (${((100 * ready) / total).toFixed(1)}%); ${total - ready} remain. This percentage covers the configured nine only, not the original 20-language goal. A page translated into two languages counts twice.

| Language | Non-blog ready | Blog ready | Total ready | Missing |
| --- | ---: | ---: | ---: | ---: |
${rows.join("\n")}

## Current batch: 41 articles per language

The owner requested 41 translated articles in each of the nine configured non-English languages. This batch adds 123 complete article translations to the previous 246, bringing the total to 369 translated articles. Existing translations and the page layout are preserved. Each language now has 338 non-blog URLs plus 41 article URLs: 379 translated URLs, with 200 articles still missing.

New articles include translated titles, descriptions, introductions, sections, paragraphs, bullets, table cells, FAQs, source labels and calls to action where present in the English original. Internal and external link destinations are preserved. Translations are machine-assisted drafts; native-language editorial review remains outstanding. Existing cover artwork is retained.

## Publication and validation

These are source-file counts. They do not establish that deployment succeeded or that Google indexed the URLs. Release evidence is recorded separately in multilingual-release-41-2026-12-04.md.

The earlier 21-article release was deployed in commit 4aa95723bdbe0086651ce5bf442759e70872776f. The current batch must pass its own checks and deployment before being described as live.

## Remaining work

1. Translate the 200 remaining articles per language listed in multilingual-remaining.tsv.
2. Select, configure and translate the 10 further languages needed for the original 20-language goal.
3. Review wording with native speakers and prepare language-neutral or localized cover artwork.
4. Verify deployed routes, canonical URLs, reciprocal hreflang, sitemap entries and representative LTR/Arabic RTL layouts.
5. Check Search Console coverage after recrawling. Source coverage does not establish indexing or rankings.

## Reproduce these counts

Run npm run i18n:prepare, then node scripts/report-i18n-progress.mjs. This regenerates this report and the exact missing URL list from the current source inventory and manifest coverage. Deployment evidence should be recorded separately so regenerated source counts cannot imply a successful release.
`;
const tsv =
  [
    "locale\turl\tkind",
    ...coverage.locales.flatMap((locale) =>
      locale.missing.map((page) => `${locale.locale}\t${page.path}\t${page.kind}`),
    ),
  ].join("\n") + "\n";
await writeFile(new URL("../docs/multilingual-progress-2026-12-04.md", import.meta.url), report);
await writeFile(new URL("../docs/multilingual-remaining.tsv", import.meta.url), tsv);
console.log(
  `${ready}/${total} translations ready; ${total - ready} missing. Reports written to docs/.`,
);
