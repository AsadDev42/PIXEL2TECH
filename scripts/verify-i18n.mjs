import assert from "node:assert/strict";
import { after, test } from "node:test";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const server = await createServer({
  root,
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
  resolve: { alias: { "@": path.join(root, "src") } },
  logLevel: "error",
});
after(() => server.close());
const i18n = await server.ssrLoadModule("/src/lib/i18n/index.ts");
const seo = await server.ssrLoadModule("/src/lib/i18n/seo.ts");
const sitemap = await server.ssrLoadModule("/src/lib/sitemap-data.ts");
const policy = await server.ssrLoadModule("/src/lib/i18n/policy.ts");
const legacy = await server.ssrLoadModule("/src/lib/legacy-urls.ts");
const inventory = JSON.parse(
  await readFile(new URL("../src/lib/i18n/inventory.json", import.meta.url)),
);

test("locales are valid, unique and only the served markets", () => {
  const codes = i18n.LOCALES.map((locale) => locale.code);
  assert.deepEqual(codes, ["en", "es", "de", "fr", "it", "nl", "ja", "zh-HK", "ru", "ar"]);
  assert.equal(new Set(i18n.LOCALES.map((locale) => locale.segment)).size, codes.length);
  for (const locale of i18n.LOCALES) {
    assert.equal(Intl.getCanonicalLocales(locale.code)[0], locale.code);
    assert.ok(locale.native && locale.market);
    if (locale.code !== "en") assert.ok(i18n.localizedUI(locale), `UI strings for ${locale.code}`);
  }
});

test("every source page round trips through every locale", () => {
  for (const entry of inventory.pages)
    for (const locale of i18n.LOCALES) {
      const url = i18n.localizedPath(locale, entry.path);
      const resolved = i18n.splitLocalePath(url);
      assert.equal(resolved.locale.code, locale.code);
      assert.equal(resolved.sourcePath, entry.path);
      if (locale.code === "en") assert.equal(url, entry.path);
    }
});

test("published translations are complete, indexable and reciprocal", async () => {
  assert.ok(i18n.TRANSLATIONS.length > 0);
  for (const entry of i18n.TRANSLATIONS) {
    const locale = i18n.LOCALES.find((item) => item.code === entry.locale);
    assert.ok(
      inventory.pages.some((page) => page.path === entry.path),
      entry.path,
    );
    const meta = i18n.localizedMeta(locale, entry.path);
    assert.ok(meta?.title && meta.description, `meta for ${locale.code} ${entry.path}`);
    if (entry.path.startsWith("/blog/")) {
      const article = await i18n.loadLocalizedPage(locale, entry.path);
      assert.equal(article.path, entry.path);
      assert.ok(article.sections.length > 0);
    }
    const page = {
      ...meta,
      nav: entry.nav,
      heading: meta.title,
      intro: "",
      sections: [],
      translatedAt: entry.translatedAt,
    };
    const head = seo.localizedHead(locale, entry.path, page);
    assert.equal(head.meta.find((meta) => meta.name === "robots").content, "index, follow");
    const canonical = head.links.filter((link) => link.rel === "canonical");
    assert.equal(canonical.length, 1);
    assert.equal(
      canonical[0].href,
      `https://pixel2tech.com${i18n.localizedPath(locale, entry.path)}`,
    );
    const langs = head.links.filter((link) => link.hrefLang).map((link) => link.hrefLang);
    assert.ok(langs.includes("en") && langs.includes(locale.code) && langs.includes("x-default"));
    // The English page lists this translation back.
    assert.ok(
      i18n.pageAlternates(entry.path).some((alt) => alt.code === locale.code),
      `${entry.path} lacks ${locale.code}`,
    );
  }
});

test("pages without a translation never get a localized body or hreflang", async () => {
  const de = i18n.getLocale("de");
  assert.equal(i18n.hasLocalizedPage(de, "/not-a-real-page"), false);
  assert.equal(await i18n.loadLocalizedPage(de, "/not-a-real-page"), undefined);
  assert.deepEqual(i18n.pageAlternates("/not-a-real-page"), []);
  assert.equal(i18n.getLocale("jp"), undefined);
  assert.equal(i18n.getLocale("zz"), undefined);
});

test("sitemaps list every published translation with hreflang", () => {
  const entries = sitemap.localizedEntries();
  assert.equal(entries.length, i18n.TRANSLATIONS.length);
  assert.ok(sitemap.buildSitemapIndex().includes("localized-sitemap.xml"));
  const xml = sitemap.buildUrlset(entries);
  assert.ok(xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'));
  assert.ok(xml.includes('hreflang="x-default"'));
});

const sourceOf = (file) => `/${file.slice(0, -5).replaceAll("--", "/")}`;

test("removed translations stay unpublished and point to English", () => {
  for (const entry of i18n.TRANSLATIONS)
    assert.ok(policy.isPublishedTranslation(entry.locale, entry.path), entry.path);
  const cases = {
    "/fr/blog/seo-cost": "/blog/seo-cost",
    "/ja/services/copywriting": "/services/copywriting",
    "/zh-hk": "/",
    "/ZH-HK/about/": "/about",
    "/it/blog/kling-o1-guide": "/blog",
    "/fr//evil.com": "/evil.com",
    "/de/watch/wedding-video-and-reel-editing/v-wn78bo":
      "/portfolio/wedding-video-and-reel-editing",
    "/ja/watch/wedding-video-and-reel-editing/v-wn78bo":
      "/portfolio/wedding-video-and-reel-editing",
  };
  for (const [from, to] of Object.entries(cases))
    assert.equal(legacy.removedTranslationTarget(from), to, from);
  for (const path of [
    "/blog/seo-cost",
    "/de/services",
    "/en/watch/x/y",
    "/watch/x/y",
    // Kept posts in retired languages are live (owner decision 2026-12-23).
    "/fr/blog/snapchat-ads-cost",
    "/ja/blog/reddit-ads-cost",
    "/zh-hk/blog/snapchat-ads-cost",
    "/it/blog/reddit-ads-cost",
  ])
    assert.equal(legacy.removedTranslationTarget(path), null, path);
});

test("video pages are noindex and not in any sitemap", async () => {
  const videos = await server.ssrLoadModule("/src/lib/watch-videos.ts");
  const head = videos.watchPageHead(videos.WATCH_VIDEOS[0]);
  assert.equal(head.meta.find((tag) => tag.name === "robots").content, "noindex");
  assert.ok(!sitemap.buildUrlset(sitemap.portfolioEntries()).includes("/watch/"));
});

test("manifest.json lists exactly the translation files on disk", async () => {
  const { readdir } = await import("node:fs/promises");
  const dir = new URL("../src/lib/i18n/pages/", import.meta.url);
  const onDisk = [];
  for (const code of await readdir(dir))
    for (const file of await readdir(new URL(`${code}/`, dir)))
      if (file.endsWith(".json") && policy.isPublishedTranslation(code, sourceOf(file)))
        onDisk.push(`${code}/${file.slice(0, -5)}`);
  // String-table pages (strings/pages/<code>/<key>.json) are listed too.
  const tables = new URL("../src/lib/i18n/strings/pages/", import.meta.url);
  for (const code of await readdir(tables).catch(() => []))
    for (const file of await readdir(new URL(`${code}/`, tables)))
      if (file.endsWith(".json")) onDisk.push(`${code}/${file.slice(0, -5)}`);
  const listed = i18n.TRANSLATIONS.map((t) => `${t.locale}/${i18n.pageKey(t.path)}`);
  assert.deepEqual(listed.sort(), onDisk.sort(), "run npm run i18n:prepare");
});

test("every language has a string table covering the same English keys", async () => {
  const { readFile } = await import("node:fs/promises");
  const load = async (code) =>
    JSON.parse(await readFile(new URL(`../src/lib/i18n/strings/${code}.json`, import.meta.url)));
  const reference = Object.keys(await load("de"));
  assert.ok(reference.length > 1000);
  for (const locale of i18n.LOCALES.filter((item) => item.code !== "en")) {
    const table = await load(locale.code);
    const missing = reference.filter((key) => !table[key]);
    assert.deepEqual(missing.slice(0, 5), [], `${locale.code} misses ${missing.length} strings`);
  }
});

test("compressed article payloads preserve every translated field", async () => {
  const { readdir } = await import("node:fs/promises");
  const dir = new URL("../src/lib/i18n/pages/", import.meta.url);
  let checked = 0;
  for (const code of await readdir(dir)) {
    const locale = i18n.LOCALES.find((item) => item.code === code);
    for (const file of await readdir(new URL(`${code}/`, dir))) {
      if (!file.startsWith("blog--") || !file.endsWith(".json")) continue;
      const original = JSON.parse(await readFile(new URL(`${code}/${file}`, dir), "utf8"));
      assert.deepEqual(await i18n.loadLocalizedPage(locale, original.path), original);
      checked++;
    }
  }
  assert.ok(checked > 0);
});

test("coverage counts all published pages and identifies the exact remaining URLs", async () => {
  const report = JSON.parse(
    await readFile(new URL("../docs/i18n-coverage.json", import.meta.url), "utf8"),
  );
  assert.equal(report.sourcePages, inventory.pages.length);
  for (const entry of report.locales) {
    const locale = i18n.LOCALES.find((item) => item.code === entry.locale);
    const done = inventory.pages.filter((page) => i18n.hasLocalizedPage(locale, page.path));
    const missing = inventory.pages.filter((page) => !i18n.hasLocalizedPage(locale, page.path));
    assert.deepEqual(
      entry.translated,
      done.map((page) => page.path),
    );
    assert.deepEqual(entry.missing, missing);
    assert.equal(entry.englishOnly, missing.length);
  }
});

test("article anchors retain Arabic, Japanese, Chinese and Cyrillic headings", async () => {
  const { headingId } = await server.ssrLoadModule("/src/lib/blog-types.ts");
  for (const headings of [
    ["مقدمة", "الخطوات التالية"],
    ["はじめに", "次のステップ"],
    ["簡介", "下一步"],
    ["Введение", "Следующие шаги"],
  ]) {
    const ids = headings.map(headingId);
    assert.ok(ids.every(Boolean));
    assert.equal(new Set(ids).size, headings.length);
  }
  assert.equal(headingId("What To Build First"), "what-to-build-first");
});

test("new archive translations retain complete article structure and link destinations", async () => {
  const blog = await server.ssrLoadModule("/src/lib/blog-index.ts");
  const outline = (section) => ({
    paragraphs: (section.paragraphs ?? section.body ?? []).length,
    bullets: (section.bullets ?? []).length,
    table: section.table?.rows.map((row) => row.length),
    headers: section.table?.headers.length,
    image: section.image?.src,
    video: section.video?.id,
    subsections: section.subsections?.map(outline),
  });
  const urls = (value) => {
    if (typeof value === "string")
      return [...value.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]);
    if (Array.isArray(value)) return value.flatMap(urls);
    return value && typeof value === "object" ? Object.values(value).flatMap(urls) : [];
  };
  for (const entry of i18n.TRANSLATIONS.filter((entry) => entry.path.startsWith("/blog/"))) {
    const locale = i18n.LOCALES.find((item) => item.code === entry.locale);
    const article = await i18n.loadLocalizedPage(locale, entry.path);
    if (article.translationMethod !== "machine") continue;
    const original = await blog.loadPost(entry.path.slice("/blog/".length));
    assert.deepEqual(article.sections.map(outline), original.content.map(outline), entry.path);
    assert.equal(article.faqs?.length, original.faqs?.length, entry.path);
    assert.deepEqual(urls(article.sections).sort(), urls(original.content).sort(), entry.path);
    assert.deepEqual(
      article.internalLinks?.map((link) => link.to),
      original.internalLinks?.map((link) => link.to),
    );
    assert.deepEqual(
      article.sources?.map((link) => link.href),
      original.sources?.map((link) => link.href),
    );
  }
});

test("localized route heads keep the route's own canonical state", async () => {
  const head = await server.ssrLoadModule("/src/lib/i18n/head.ts");
  // The blog archive's page-2 canonical carries ?page=2; the German version
  // must name the same state, not collapse to the page-1 URL.
  const paged = await head.localizeHead(
    {
      meta: [
        { title: "Blog | Pixel2Tech" },
        { property: "og:url", content: "https://pixel2tech.com/blog?page=2" },
      ],
      links: [{ rel: "canonical", href: "https://pixel2tech.com/blog?page=2" }],
    },
    { match: { pathname: "/blog/", context: { locale: "de" } } },
  );
  const canonical = paged.links.filter((link) => link.rel === "canonical");
  assert.equal(canonical.length, 1);
  assert.equal(canonical[0].href, "https://pixel2tech.com/de/blog?page=2");
  assert.equal(
    paged.meta.find((tag) => tag.property === "og:url").content,
    "https://pixel2tech.com/de/blog?page=2",
  );
  // A stateless route head keeps the plain localized canonical.
  const plain = await head.localizeHead(
    { meta: [], links: [{ rel: "canonical", href: "https://pixel2tech.com/about" }] },
    { match: { pathname: "/about", context: { locale: "es" } } },
  );
  assert.equal(plain.links[0].href, "https://pixel2tech.com/es/about");
  // English heads pass through untouched.
  const english = {
    meta: [],
    links: [{ rel: "canonical", href: "https://pixel2tech.com/blog?page=2" }],
  };
  assert.equal(
    await head.localizeHead(english, { match: { pathname: "/blog/", context: { locale: "en" } } }),
    english,
  );
});
