// Run against a built local site or the deployed site. No credentials required.
import assert from "node:assert/strict";

const origin = process.argv[2] ?? "http://127.0.0.1:3000";
const publicOrigin = "https://pixel2tech.com";
const get = (path) =>
  fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(20000) });

const cases = [
  ["/de/branding-design", "/de/services/branding-and-design", "de"],
  ["/ar/brand-development", "/ar/services/branding-and-design", "ar"],
  ["/ja/web-development", "/ja/services/website-development", "ja"],
  ["/zh-hk/animation-video-editing", "/zh-hk/services/video-editing-and-ads", "zh-HK"],
];
await Promise.all(
  cases.map(async ([before, after, lang]) => {
    const response = await get(before + "?utm_source=qa");
    assert.equal(response.status, 301, before);
    assert.equal(response.headers.get("location"), after + "?utm_source=qa", before);
    const target = await get(after);
    assert.equal(target.status, 200, after);
    assert.equal(target.headers.get("content-language"), lang, after);
    const html = await target.text();
    assert.ok(html.includes(`href="${publicOrigin}${after}"`), after + " canonical URL");
  }),
);

const jsonLd = (html) =>
  [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => JSON.parse(match[1]))
    .flatMap((node) => node["@graph"] ?? [node]);
const home = await get("/");
assert.equal(home.status, 200);
const org = jsonLd(await home.text()).find(
  (node) => node["@id"] === publicOrigin + "/#organization",
);
assert.ok(org, "Organization");
assert.equal(org.founder.length, 2);
await Promise.all(
  org.founder.map(async (founder) => {
    const page = new URL(founder.url).pathname;
    assert.equal(founder["@id"], publicOrigin + page + "#person");
    const response = await get(page);
    assert.equal(response.status, 200);
    const person = jsonLd(await response.text()).find((node) => node["@id"] === founder["@id"]);
    assert.ok(person, page + " Person ID");
    assert.equal(person.worksFor["@id"], org["@id"]);
  }),
);
console.log(
  "Four translated aliases resolve in one 301; both founder entity IDs match their profiles.",
);
