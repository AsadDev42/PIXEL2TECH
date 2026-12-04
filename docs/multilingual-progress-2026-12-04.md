# Multilingual progress — 4 December 2026

## Verified scope

There are 579 English source URLs: 338 non-blog URLs and 241 articles.
English plus 9 translated languages are configured. The original 20-language objective is not complete: 10 further languages still need to be selected, configured and translated.

Across the nine configured translation languages, 3411/5211 page-language combinations are present (65.5%); 1800 remain. This percentage covers the configured nine only, not the original 20-language goal. A page translated into two languages counts twice.

| Language                    | Non-blog ready | Blog ready | Total ready | Missing |
| --------------------------- | -------------: | ---------: | ----------: | ------: |
| Spanish (es)                |        338/338 |     41/241 |         379 |     200 |
| German (de)                 |        338/338 |     41/241 |         379 |     200 |
| French (fr)                 |        338/338 |     41/241 |         379 |     200 |
| Italian (it)                |        338/338 |     41/241 |         379 |     200 |
| Dutch (nl)                  |        338/338 |     41/241 |         379 |     200 |
| Japanese (ja)               |        338/338 |     41/241 |         379 |     200 |
| Chinese (Hong Kong) (zh-HK) |        338/338 |     41/241 |         379 |     200 |
| Russian (ru)                |        338/338 |     41/241 |         379 |     200 |
| Arabic (ar)                 |        338/338 |     41/241 |         379 |     200 |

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
