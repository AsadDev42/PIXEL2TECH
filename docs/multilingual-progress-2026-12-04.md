# Multilingual progress — 4 December 2026

## Verified scope

There are 579 English source URLs: 338 non-blog URLs and 241 articles.
English plus 9 translated languages are configured. The original 20-language objective is not complete: 10 further languages still need to be selected, configured and translated.

Across the nine configured translation languages, 3288/5211 page-language combinations are present (63.1%); 1923 remain. This percentage covers the configured nine only, not the original 20-language goal. A page translated into two languages counts twice.

| Language                    | Non-blog ready | Blog ready | Total ready | Missing |
| --------------------------- | -------------: | ---------: | ----------: | ------: |
| Spanish (es)                |        338/338 |     27/241 |         365 |     214 |
| German (de)                 |        338/338 |     27/241 |         365 |     214 |
| French (fr)                 |        338/338 |     29/241 |         367 |     212 |
| Italian (it)                |        338/338 |     26/241 |         364 |     215 |
| Dutch (nl)                  |        338/338 |     30/241 |         368 |     211 |
| Japanese (ja)               |        338/338 |     27/241 |         365 |     214 |
| Chinese (Hong Kong) (zh-HK) |        338/338 |     26/241 |         364 |     215 |
| Russian (ru)                |        338/338 |     28/241 |         366 |     213 |
| Arabic (ar)                 |        338/338 |     26/241 |         364 |     215 |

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
