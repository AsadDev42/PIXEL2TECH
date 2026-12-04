# 41 translated articles per language - 4 December 2026

This batch adds 123 complete article translations across Spanish, German, French, Italian, Dutch, Japanese, Traditional Chinese for Hong Kong, Russian and Arabic. Every language has 41 articles, 338 non-blog URLs and 200 untranslated articles remaining.

The existing page template and artwork are retained. Translated fields include sections, paragraph and bullet arrays, tables, FAQs, source labels, internal link labels and calls to action where present. Link destinations are preserved. Machine-assisted translations are marked in the article data; native-language editorial review is still outstanding.

## Verification

- All 11 local i18n tests passed, including article structure, link destinations, canonical URLs, reciprocal hreflang and sitemap coverage.
- TypeScript passed; the progress generator passed ESLint.
- Deployment and live verification must be checked for this release's own commit. A source file count does not establish publication or indexing.

The published application regenerates compressed article modules and the translation manifest during its normal prebuild step. This batch does not change the article template or switch the production payload implementation.
