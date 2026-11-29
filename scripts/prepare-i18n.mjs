import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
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
    server: { middlewareMode: true },
    resolve: { alias: { "@": path.join(root, "src") } },
    logLevel: "error",
  });
  try {
    const sitemap = await server.ssrLoadModule("/src/lib/sitemap-data.ts");
    const i18n = await server.ssrLoadModule("/src/lib/i18n/index.ts");
    const source = await sourceDigest();
    const pages = [
      ...sitemap.pageEntries().map((page) => ({ path: page.path, kind: "page" })),
      ...sitemap.blogEntries().map((page) => ({ path: page.path, kind: "article" })),
      ...sitemap
        .portfolioEntries()
        .map((page) => ({ path: page.path, kind: page.video ? "watch" : "project" })),
    ].sort((a, b) => a.path.localeCompare(b.path));
    if (new Set(pages.map((page) => page.path)).size !== pages.length)
      throw new Error("Duplicate source URLs");
    // Published translations: src/lib/i18n/pages/<locale>/<key>.json. A file
    // that exists is a finished page, so it must be complete and valid.
    const translated = [];
    const pagesDir = path.join(directory, "pages");
    const codes = await readdir(pagesDir).catch(() => []);
    for (const code of codes) {
      const locale = i18n.LOCALES.find((item) => item.code === code && item.code !== "en");
      if (!locale) throw new Error(`Unknown translation locale folder: ${code}`);
      for (const file of await readdir(path.join(pagesDir, code))) {
        if (!file.endsWith(".json")) continue;
        const document = JSON.parse(await readFile(path.join(pagesDir, code, file), "utf8"));
        const key = file.slice(0, -5);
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
    for (const locale of i18n.LOCALES.filter((item) => item.code !== "en")) {
      const table = {};
      for (const file of parts.filter((name) => name.startsWith(`${locale.code}-`)).sort()) {
        const part = JSON.parse(await readFile(path.join(partsDir, file), "utf8"));
        for (const [english, text] of Object.entries(part))
          if (typeof text === "string" && text.trim()) table[english.trim()] = text;
      }
      // The reviewed header/footer dictionary wins over batch copies of it.
      for (const [english, byLocale] of Object.entries(chrome))
        if (byLocale[locale.code]) table[english] = byLocale[locale.code];
      const sorted = Object.fromEntries(
        Object.entries(table).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
      );
      await writeFile(
        path.join(stringsDir, `${locale.code}.json`),
        JSON.stringify(sorted, null, 2) + "\n",
      );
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
      `i18n: ${pages.length} English URLs, ${coverage.length + 1} locales, ${translated.length} published translations.`,
    );
    return { pages, coverage, source };
  } finally {
    await server.close();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await prepareI18n();
