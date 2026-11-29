// Manual HTTP check of the published translations against a running server:
//   node scripts/verify-i18n-http.mjs [http://127.0.0.1:5173]
import assert from "node:assert/strict";
import { readFile, readdir, writeFile } from "node:fs/promises";

const base = process.argv[2] ?? process.env.I18N_TEST_URL ?? "http://127.0.0.1:5173";
const locales = JSON.parse(
  await readFile(new URL("../src/lib/i18n/locales.json", import.meta.url)),
);
const pagesDir = new URL("../src/lib/i18n/pages/", import.meta.url);
const keyToPath = (key) => (key === "home" ? "/" : `/${key.replaceAll("--", "/")}`);
const tags = (html, name) =>
  [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map(([tag]) =>
    Object.fromEntries(
      [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [match[1].toLowerCase(), match[2]]),
    ),
  );
const get = async (path) => {
  const response = await fetch(`${base}${path}`, {
    redirect: "manual",
    signal: AbortSignal.timeout(120000),
  });
  return { status: response.status, html: await response.text() };
};

const report = { base, checked: 0, errors: [] };
const check = async (label, fn) => {
  try {
    await fn();
    report.checked++;
  } catch (error) {
    report.errors.push(`${label}: ${error.message}`);
  }
};

for (const locale of locales.slice(1)) {
  const files = await readdir(new URL(`${locale.code}/`, pagesDir)).catch(() => []);
  for (const file of files.filter((name) => name.endsWith(".json"))) {
    const source = keyToPath(file.slice(0, -5));
    const url = `/${locale.segment}${source === "/" ? "" : source}`;
    await check(url, async () => {
      const { status, html } = await get(url);
      assert.equal(status, 200);
      assert.ok(new RegExp(`<html[^>]*lang="${locale.code}"`).test(html), "html lang");
      const robots = tags(html, "meta").find((tag) => tag.name === "robots");
      assert.ok(!robots?.content.includes("noindex"), "noindex");
      const links = tags(html, "link");
      const canonical = links.filter((tag) => tag.rel === "canonical");
      assert.equal(canonical.length, 1, "canonical count");
      assert.equal(canonical[0].href, `https://pixel2tech.com${url}`, "canonical");
      const langs = links.filter((tag) => tag.hreflang).map((tag) => tag.hreflang);
      for (const code of ["en", locale.code, "x-default"]) assert.ok(langs.includes(code), code);
    });
    await check(`${source} -> ${locale.code}`, async () => {
      const { html } = await get(source);
      assert.ok(
        tags(html, "link").some(
          (tag) => tag.hreflang === locale.code && tag.href === `https://pixel2tech.com${url}`,
        ),
        "English page lacks the alternate",
      );
    });
  }
  await check(`${locale.code} missing page`, async () => {
    assert.equal((await get(`/${locale.segment}/not-a-real-page`)).status, 404);
  });
}

await writeFile(
  new URL("../docs/i18n-http-verification.json", import.meta.url),
  JSON.stringify(report, null, 2) + "\n",
);
console.log(`${report.checked} checks passed, ${report.errors.length} failed`);
if (report.errors.length) {
  console.error(report.errors.slice(0, 20).join("\n"));
  process.exit(1);
}
