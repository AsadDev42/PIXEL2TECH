# Multilingual pages

## What is live

English stays on its existing, unprefixed URLs. Nine languages translate every
page of the site except the blog archive: home, about, services, pricing, the
landing and `/services/*` pages, team pages, contact, help and trust pages,
the legal pages, every portfolio case study and every `/watch/*` video page.

| Language                   | Code    | URL prefix | Market                            |
| -------------------------- | ------- | ---------- | --------------------------------- |
| Spanish                    | `es`    | `/es`      | Spain and Spanish-speaking buyers |
| German                     | `de`    | `/de`      | Germany, Austria, Switzerland     |
| French                     | `fr`    | `/fr`      | France, Belgium, Switzerland      |
| Italian                    | `it`    | `/it`      | Italy                             |
| Dutch                      | `nl`    | `/nl`      | Netherlands and Flanders          |
| Japanese                   | `ja`    | `/ja`      | Japan                             |
| Chinese (Hong Kong, Trad.) | `zh-HK` | `/zh-hk`   | Hong Kong                         |
| Russian                    | `ru`    | `/ru`      | Russian speakers in Europe        |
| Arabic (right to left)     | `ar`    | `/ar`      | The Arab world                    |

Blog: 25 translated articles per language (225 in all), picked per market
rather than translating every post: cost guides, outsourcing, white-label
and Shopify posts everywhere, plus each market's own posts (Europe posts in
de, fr, nl, it, es and ru; Japan posts in ja; Hong Kong posts in zh-HK;
Dubai/Qatar posts in ar). Other blog posts stay English only. A language
prefix on a page with no translation redirects (301) to English.

Deploy size: the build must stay under Prisma Compute's 256 MB. Article
documents are compressed during `i18n:prepare` into content-addressed gzip
assets under `public/i18n/articles/`. Each article is stored once. Server
rendering reads the local asset; browser navigation fetches and decompresses
that same asset. This keeps article bodies out of duplicated JavaScript
bundles and preserves every field and the original template.

A page is published in a language only when every string, its title and its
description are translated, so a visitor never sees a half-English page.
`docs/i18n-coverage.json` and the `npm run i18n:prepare` log show the counts.

The language set follows the owner's target markets (Europe, Hong Kong, Japan).
Languages for markets the site does not serve were deliberately left out: thin or
unneeded machine-translated pages at scale add crawl load and quality risk
without bringing buyers.

## How it works

Every language shows the exact English page. Only the words change.

- **Routing.** `src/router.tsx` rewrites `/de/services/x` to the English route
  `/services/x` internally (TanStack Router `rewrite`), and adds the prefix back
  to every link when that page exists in the visitor's language. `src/start.ts`
  301-redirects a prefixed URL to English when that page has no translation.
- **Text.** A Babel plugin (`config/i18n-jsx-plugin.cjs`) wraps every JSX text,
  every string child and the `alt`/`title`/`aria-label`/`placeholder` of HTML
  elements in `__t`/`__tx`/`__ta` (`src/lib/i18n/runtime.ts`). On a translated URL these
  look the string up in `src/lib/i18n/strings/<code>.json`; English and any
  string without a translation pass through unchanged.
- **String tables.** Translators write `strings/parts/<code>-<batch>.json`
  (English string -> translation). `npm run i18n:prepare` (also run before every
  build) merges them:
  - batches without a `P` prefix plus the header/footer dictionary `chrome.json`
    become the shared table `strings/<code>.json` (loaded on every page);
  - `P` batches hold strings used by one page only. With
    `src/lib/i18n/page-keys.json` (each page's title, description and visible
    strings) they become `strings/pages/<code>/<page-key>.json`, loaded only
    on that page. These pages are added to `manifest.json`.
- **Text outside components.** JSX built at module level (an FAQ answer kept in
  a constant) is translated when it renders, and strings inside arrays (text
  split around links) are translated too (`src/lib/i18n/runtime.ts`).
- **New or changed English copy.** Run the dev server, then extract the visible
  strings of the changed pages and add the new keys to a parts file for every
  language. `node scripts/collect-i18n-literals.mjs <out.json>` lists every static
  JSX text, including text that only appears after interaction.
- **Blogs.** Translated articles live in `pages/<code>/blog--<slug>.json`; the
  English blog template renders them (`src/lib/i18n/article.ts`). Preparation
  generates the ignored compressed article payloads before builds and i18n
  tests. The tests compare every decoded payload with its source.
- **Head tags.** Every route's head passes through `src/lib/i18n/head.ts`:
  localized title and description (from `pages/<code>/<key>.json`, kept in
  `manifest.json`), self canonical, `og:locale`. The root adds the hreflang
  cluster (`en`, every translated locale, `x-default`), and
  `localized-sitemap.xml` lists all translated URLs.
- The language menu lists only the languages a page exists in.

## Checks

- `npm run test:i18n`: locales, round trips, indexability, reciprocity,
  sitemap, manifest/file parity, lossless article payloads, coverage and
  non-Latin heading anchors.
- `node scripts/verify-i18n-http.mjs http://127.0.0.1:5173`: fetches every
  localized URL and its English page from a running server.

## Not done yet

- Translations were written by Claude with local search terms per market, not
  reviewed by native speakers. A native review of the landing pages is the most
  valuable next step.
- Search Console should be checked per language after Google recrawls.
