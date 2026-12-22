import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const base = process.env.VERIFY_BASE_URL || "http://localhost:4173";
const sitemap = await (await fetch(`${base}/portfolio-sitemap.xml`)).text();
assert(!sitemap.includes("/watch/"), "Watch pages are not listed in the sitemap");

// The sitemap no longer lists them, so take the watch URLs from the source data.
const server = await createServer({
  root: fileURLToPath(new URL("../", import.meta.url)),
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
  resolve: { alias: { "@": fileURLToPath(new URL("../src", import.meta.url)) } },
  logLevel: "error",
});
const { WATCH_VIDEOS } = await server.ssrLoadModule("/src/lib/watch-videos.ts");
await server.close();
const urls = WATCH_VIDEOS.map((video) => video.path);
assert(urls.length > 0, "Watch pages exist");
assert.equal(new Set(urls).size, urls.length, "Watch URLs are unique");
const collections = new Map();
for (const path of urls) {
  assert.match(path, /^\/watch\/[^/]+\/v-[a-z0-9]+$/);
  collections.set(path.split("/")[2], path);
}
const samples = [...collections.values()];
for (let offset = 0; offset < samples.length; offset += 6) {
  await Promise.all(
    samples.slice(offset, offset + 6).map(async (path) => {
      const response = await fetch(`${base}${path}`);
      assert.equal(response.status, 200, `${path}: watch page returns 200`);
      const html = await response.text();
      assert(html.includes(`href="https://pixel2tech.com${path}"`), `${path}: self canonical`);
      assert(/<meta name="robots" content="noindex"/.test(html), `${path}: noindex`);
      assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${path}: one H1`);
      assert.equal(
        (html.match(/<(?:video|iframe)\b/g) ?? []).length,
        1,
        `${path}: one main player`,
      );
      const pattern = /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs;
      const data = [...html.matchAll(pattern)].map((match) => JSON.parse(match[1]));
      const video = data.find((item) => item["@type"] === "VideoObject");
      assert(
        video?.name && video.description && video.thumbnailUrl?.length,
        `${path}: video metadata`,
      );
      assert(Number.isFinite(Date.parse(video.uploadDate)), `${path}: recorded publication date`);
      assert(video.contentUrl || video.embedUrl, `${path}: crawlable playback URL`);
    }),
  );
}
const missing = await fetch(`${base}/watch/not-a-collection/v-abc`, { redirect: "manual" });
assert.equal(missing.status, 404, "Unknown watch videos remain real 404s");

const legacy = [
  ["/our-team/", 301, "/our-people"],
  ["/career/", 301, "/careers"],
  ["/home/", 301, "/"],
  ["/portfolio/creative-social-media-product-launch-campaign", 301, "/portfolio"],
  ["/portfolio/branding/", 301, "/portfolio"],
  [
    "/watch/wedding-video-and-reel-editing/v-0u1b6q",
    301,
    "/portfolio/wedding-video-and-reel-editing",
  ],
  [
    "/watch/wedding-video-and-reel-editing/v-3g5m7o",
    301,
    "/portfolio/wedding-video-and-reel-editing",
  ],
  ["/your-brand-for-impact-with-deep-market-insights/", 301, "/services"],
  ["/wp-content/plugins/*", 410],
  ["/home-3-onepage/", 410],
  ["/home-1-onepage/", 410],
  ["/product/solar-karma-street-tee/", 410],
  ["/product-tag/digital/", 410],
  ["/wishlist/", 410],
  ["/footer/footer-style-4/", 410],
];
for (const [path, status, target] of legacy) {
  const response = await fetch(`${base}${path}`, { redirect: "manual" });
  assert.equal(response.status, status, `${path}: correct retired URL status`);
  if (target) assert.equal(new URL(response.headers.get("location"), base).pathname, target);
}
console.log(
  `Verified ${urls.length} videos, ${samples.length} watch pages and ${legacy.length} legacy URLs.`,
);
