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

## Published baseline and this batch

- GitHub main at inspection: ff5cb889be9169678066e5068377a40f8a9d4984. Its quality-checks and prisma-deploy workflows both completed successfully on 4 December.
- That published source reports 363 URLs per translated language: 338 non-blog URLs and 25 articles, or 3,267 translations in total. Deployment success is not a full HTTP or native-language review of those URLs.
- Twenty additional article translations already existed locally when this check began. One complete French translation of /blog/branding-agency-vs-freelancer was added during this task. The 21-article batch preserves the source sections, paragraph and bullet counts, table shape, FAQs and link destinations.
- The published baseline uses compressed article-data modules. Local changes to a different public-payload implementation remain separate from this content batch; they are not needed to publish the translations.
- Publication of this batch must be confirmed by its own workflow result and live URL checks. Source-ready counts above do not independently prove publication.

## Remaining work, in order

1. Publish and check the 21 ready article translations, including localized titles, canonical URLs and reciprocal language links.
2. Translate the missing articles listed in multilingual-remaining.tsv, starting with Europe, Hong Kong and Japan buying-intent topics. Preserve all article fields and the existing page template. The previous 25-article-per-language limit does not meet the owner's requested page parity.
3. Add the other 10 languages needed for the original 20-language goal. Do not count an English redirect as a translated page.
4. Review translated copy with native speakers, starting with service and conversion pages. Current article translations are machine drafts with structural checks; no native review is claimed.
5. Verify all translated routes over HTTP, including language/direction, titles, canonical, hreflang, sitemap and redirects; check representative desktop/mobile LTR and Arabic RTL pages. The older local report's 581 checks is a limited historical check, not proof that all current URLs were crawled.
6. Check Search Console coverage per language after recrawling. Indexing and ranking are not established by these source counts.

## Checks run during this task

- Existing local i18n tests: 11/11 passed before the new French article; the new article is included in the follow-up run.
- TypeScript check passed.
- Existing local production build passed at 228.9 MB of its configured 256 MB deployment limit, before the final French addition. This tests the local implementation; the published content batch also requires its own CI result.
- Arabic custom-platforms service page was fetched live and contains Arabic page content. Other routes still require the checks described above.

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
