import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const directory = path.join(root, "src/lib/i18n");
const hash = (text) => createHash("sha256").update(text).digest("hex");

async function sourceDigest() {
  const files = [];
  async function visit(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const name = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(name);
      else if (
        /\.(tsx?|css|json)$/.test(name) &&
        !name.includes(`${path.sep}i18n${path.sep}`) &&
        !name.endsWith("routeTree.gen.ts")
      )
        files.push(name);
    }
  }
  await visit(path.join(root, "src"));
  const parts = await Promise.all(
    files
      .sort((left, right) => {
        const a = path.relative(root, left).replaceAll("\\", "/");
        const b = path.relative(root, right).replaceAll("\\", "/");
        return a < b ? -1 : a > b ? 1 : 0;
      })
      .map(
        async (file) =>
          `${path.relative(root, file).replaceAll("\\", "/")}\n${(await readFile(file, "utf8")).replaceAll("\r\n", "\n")}`,
      ),
  );
  return hash(parts.join("\n"));
}

export async function prepareI18n() {
  const server = await createServer({
    root,
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null, ws: false },
    resolve: { alias: { "@": path.join(root, "src") } },
    logLevel: "error",
  });
  try {
    const sitemap = await server.ssrLoadModule("/src/lib/sitemap-data.ts");
    const i18n = await server.ssrLoadModule("/src/lib/i18n/index.ts");
    const policy = await server.ssrLoadModule("/src/lib/i18n/policy.ts");
    const source = await sourceDigest();
    const pages = [
      ...sitemap.pageEntries().map((page) => ({ path: page.path, kind: "page" })),
      ...sitemap.blogEntries().map((page) => ({ path: page.path, kind: "article" })),
      ...sitemap.portfolioEntries().map((page) => ({ path: page.path, kind: "project" })),
    ].sort((a, b) => a.path.localeCompare(b.path));
    if (new Set(pages.map((page) => page.path)).size !== pages.length)
      throw new Error("Duplicate source URLs");
    // Published translations: src/lib/i18n/pages/<locale>/<key>.json. A file
    // that exists is a finished page, so it must be complete and valid.
    const translated = [];
    const articles = [];
    const pagesDir = path.join(directory, "pages");
    const codes = await readdir(pagesDir).catch(() => []);
    for (const code of codes) {
      // Retired languages may still receive files from the blog pipeline.
      if (policy.RETIRED_LOCALE_SEGMENTS.includes(code.toLowerCase())) continue;
      const locale = i18n.LOCALES.find((item) => item.code === code && item.code !== "en");
      if (!locale) throw new Error(`Unknown translation locale folder: ${code}`);
      for (const file of await readdir(path.join(pagesDir, code))) {
        if (!file.endsWith(".json")) continue;
        const document = JSON.parse(await readFile(path.join(pagesDir, code, file), "utf8"));
        const key = file.slice(0, -5);
        if (!policy.isPublishedTranslation(code, document.path ?? "")) continue;
        if (i18n.pageKey(document.path ?? "") !== key)
          throw new Error(`Path and filename disagree: ${code}/${file}`);
        if (!pages.some((entry) => entry.path === document.path))
          throw new Error(`Unknown source page: ${code}/${file} (${document.path})`);
        const text = (value) => typeof value === "string" && value.trim().length > 0;
        if (
          ![
            document.nav,
            document.title,
            document.description,
            document.heading,
            document.intro,
          ].every(text) ||
          !/^\d{4}-\d{2}-\d{2}$/.test(document.translatedAt ?? "") ||
          !document.sections?.length ||
          !document.sections.every(
            (section) =>
              text(section.heading) &&
              ((section.paragraphs ?? []).length || (section.bullets ?? []).length) &&
              [...(section.paragraphs ?? []), ...(section.bullets ?? [])].every(text),
          ) ||
          !(document.faqs ?? []).every((faq) => text(faq.q) && text(faq.a))
        )
          throw new Error(`Incomplete translation: ${code}/${file}`);
        translated.push({
          locale: code,
          path: document.path,
          id: `${code}/${key}`,
          nav: document.nav,
          translatedAt: document.translatedAt,
          title: document.title,
          description: document.description,
        });
        if (document.path.startsWith("/blog/")) {
          if (document.kind !== "article") throw new Error(`Missing article kind: ${code}/${file}`);
          const compressed = gzipSync(JSON.stringify(document), { level: 9 });
          const articleHash = hash(compressed).slice(0, 16);
          translated.at(-1).articleHash = articleHash;
          articles.push({ code, file: `${key}.${articleHash}.bin`, compressed });
        }
      }
    }
    const coverage = i18n.LOCALES.filter((locale) => locale.code !== "en").map((locale) => {
      const done = translated
        .filter((entry) => entry.locale === locale.code)
        .map((entry) => entry.path);
      return {
        locale: locale.code,
        translated: done.sort(),
        englishOnly: pages.filter((page) => !done.includes(page.path)).length,
      };
    });
    await writeFile(
      path.join(directory, "inventory.json"),
      JSON.stringify({ sourceDigest: source, pages }, null, 2) + "\n",
    );
    // Small eager index for menus, hreflang and the sitemap (see i18n/index.ts).
    translated.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    await writeFile(
      path.join(directory, "manifest.json"),
      JSON.stringify(
        Object.fromEntries(
          translated.map((entry) => [
            entry.id,
            {
              nav: entry.nav,
              translatedAt: entry.translatedAt,
              title: entry.title,
              description: entry.description,
              articleHash: entry.articleHash,
            },
          ]),
        ),
        null,
        2,
      ) + "\n",
    );
    // String tables for the render-time translator (src/lib/i18n/runtime.ts):
    // strings/parts/<code>-*.json from translators plus the header/footer
    // dictionary, merged into one strings/<code>.json per locale.
    const stringsDir = path.join(directory, "strings");
    const partsDir = path.join(stringsDir, "parts");
    const parts = await readdir(partsDir).catch(() => []);
    const chrome = JSON.parse(await readFile(path.join(directory, "chrome.json"), "utf8"));
    // Core table (every page): batches without a P prefix plus the header/footer
    // dictionary. Page tables (strings/pages/<code>/<key>.json): the strings a
    // single remaining page needs (page-keys.json), from the P batches. A page
    // is published only when all its strings, its title and its description
    // are translated, so a visitor never sees a half-English page.
    const pageKeys = JSON.parse(await readFile(path.join(directory, "page-keys.json"), "utf8"));
    const pageEntries = {};
    const sortKeys = (object) =>
      Object.fromEntries(Object.entries(object).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
    const { mkdir, rm } = await import("node:fs/promises");
    const articleDir = path.join(root, "public/i18n/articles");
    await mkdir(articleDir, { recursive: true });
    const expectedArticles = new Set(articles.map(({ code, file }) => `${code}/${file}`));
    for (const code of await readdir(articleDir)) {
      for (const file of await readdir(path.join(articleDir, code))) {
        if (!expectedArticles.has(`${code}/${file}`)) await rm(path.join(articleDir, code, file));
      }
    }
    for (const { code, file, compressed } of articles) {
      await mkdir(path.join(articleDir, code), { recursive: true });
      await writeFile(path.join(articleDir, code, file), compressed);
    }
    await rm(path.join(stringsDir, "pages"), { recursive: true, force: true });
    for (const locale of i18n.LOCALES.filter((item) => item.code !== "en")) {
      const core = {};
      const extra = {};
      for (const file of parts.filter((name) => name.startsWith(`${locale.code}-`)).sort()) {
        const batch = file.slice(locale.code.length + 1, -5);
        const part = JSON.parse(await readFile(path.join(partsDir, file), "utf8"));
        const target = /^P\d/.test(batch) ? extra : core;
        for (const [english, text] of Object.entries(part))
          if (typeof text === "string" && text.trim()) target[english.trim()] = text;
      }
      // The reviewed header/footer dictionary wins over batch copies of it.
      for (const [english, byLocale] of Object.entries(chrome))
        if (byLocale[locale.code]) core[english] = byLocale[locale.code];
      await writeFile(
        path.join(stringsDir, `${locale.code}.json`),
        JSON.stringify(sortKeys(core), null, 2) + "\n",
      );
      const lookup = (english) => core[english] ?? extra[english];
      await mkdir(path.join(stringsDir, "pages", locale.code), { recursive: true });
      for (const [sourcePath, page] of Object.entries(pageKeys)) {
        if (!policy.isPublishedTranslation(locale.code, sourcePath)) continue;
        const title = lookup(page.title);
        const description = lookup(page.description);
        if (!title || !description || !page.keys.every((key) => lookup(key))) continue;
        const table = {};
        for (const key of [page.title, page.description, ...page.keys])
          if (!core[key]) table[key] = extra[key];
        await writeFile(
          path.join(stringsDir, "pages", locale.code, `${i18n.pageKey(sourcePath)}.json`),
          JSON.stringify(sortKeys(table)) + "\n",
        );
        pageEntries[`${locale.code}/${i18n.pageKey(sourcePath)}`] = {
          nav: title,
          translatedAt: "2026-11-29",
          title,
          description,
        };
      }
    }
    // Add the string-table pages to the manifest written above.
    const manifestFile = path.join(directory, "manifest.json");
    const manifest = JSON.parse(await readFile(manifestFile, "utf8"));
    const completeManifest = sortKeys({ ...manifest, ...pageEntries });
    await writeFile(manifestFile, JSON.stringify(completeManifest, null, 2) + "\n");
    // Include string-table pages as well as article/document files. The old
    // report counted only documents and incorrectly marked finished pages missing.
    for (const locale of coverage) {
      locale.translated = pages
        .filter((page) => `${locale.locale}/${i18n.pageKey(page.path)}` in completeManifest)
        .map((page) => page.path);
      locale.missing = pages.filter((page) => !locale.translated.includes(page.path));
      locale.englishOnly = locale.missing.length;
    }
    await writeFile(
      path.join(root, "docs/i18n-coverage.json"),
      JSON.stringify(
        { sourceDigest: source, sourcePages: pages.length, locales: coverage },
        null,
        2,
      ) + "\n",
    );
    console.log(
      `i18n: ${pages.length} English URLs, ${coverage.length + 1} locales, ${translated.length} translated documents, ${Object.keys(pageEntries).length} string-table pages.`,
    );
    return { pages, coverage, source };
  } finally {
    await server.close();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await prepareI18n();
