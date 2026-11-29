# Multilingual pages

## What is live

English stays on its existing, unprefixed URLs. Seven market languages have full
translations of the 41 commercial pages (home, about, services, pricing, for
agencies, industries, the five landing pages and every `/services/*` page):

| Language                   | Code    | URL prefix | Market                            |
| -------------------------- | ------- | ---------- | --------------------------------- |
| Spanish                    | `es`    | `/es`      | Spain and Spanish-speaking buyers |
| German                     | `de`    | `/de`      | Germany, Austria, Switzerland     |
| French                     | `fr`    | `/fr`      | France, Belgium, Switzerland      |
| Italian                    | `it`    | `/it`      | Italy                             |
| Dutch                      | `nl`    | `/nl`      | Netherlands and Flanders          |
| Japanese                   | `ja`    | `/ja`      | Japan                             |
| Chinese (Hong Kong, Trad.) | `zh-HK` | `/zh-hk`   | Hong Kong                         |

That is 287 localized URLs. Blog posts, portfolio projects, video pages and legal
pages stay English only: their prefixed URLs return 404, and localized pages link
to them labelled as English.

The language set follows the owner's target markets (Europe, Hong Kong, Japan).
Languages for markets the site does not serve were deliberately left out: thin or
unneeded machine-translated pages at scale add crawl load and quality risk
without bringing buyers.

## How it works

- One JSON file per translation: `src/lib/i18n/pages/<code>/<key>.json`, where
  `<key>` is the English path with `/` replaced by `--` (`home` for `/`). A file
  that exists is a finished, published page.
- `npm run i18n:prepare` (also run automatically before every build) validates
  every file against the English inventory and writes
  `src/lib/i18n/manifest.json`, the small label/date index the shared bundle
  uses. Run it after adding or removing translation files.
- Page bodies are code-split and load only on their own route.
- Each translation is `index, follow`, has a self canonical, and joins an
  hreflang cluster (`en`, every translated locale, `x-default` = English) on
  both the localized and the English page. `localized-sitemap.xml` lists them.
- The language menu shows only the languages a page exists in, and is hidden on
  pages with no translation.
- UI strings for the localized layout live in `src/lib/i18n/ui.json`.

## Checks

- `npm run test:i18n`: locales, round trips, indexability, reciprocity,
  sitemap, and that the manifest matches the files on disk.
- `node scripts/verify-i18n-http.mjs http://127.0.0.1:5173`: fetches every
  localized URL and its English page from a running server.

## Not done yet

- Translations were written by Claude with local search terms per market, not
  reviewed by native speakers. A native review of the landing pages is the most
  valuable next step.
- The cookie banner and the contact form are English on localized pages.
- Search Console should be checked per language after Google recrawls.
