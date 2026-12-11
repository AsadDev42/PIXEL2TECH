/**
 * Submit changed URLs to IndexNow (Bing, Yandex and other participating
 * engines) so new or updated pages are discovered without waiting for a
 * recrawl. The key file at public/<key>.txt proves host ownership; the same
 * key is sent with every submission.
 *
 * Usage: node scripts/submit-indexnow.mjs [url ...]
 * With no arguments it submits the site's money pages. URLs must belong to
 * pixel2tech.com. IndexNow answers 200/202 when the batch is accepted.
 */
const HOST = "pixel2tech.com";
const KEY = "012ab93d47c55b27b1cf15e74a51ff49";

const defaults = [
  `https://${HOST}/`,
  `https://${HOST}/services`,
  `https://${HOST}/blog`,
  `https://${HOST}/portfolio`,
  `https://${HOST}/contact`,
];
const urlList = process.argv.slice(2).length ? process.argv.slice(2) : defaults;

for (const url of urlList) {
  if (new URL(url).hostname !== HOST) {
    console.error(`Refusing non-${HOST} URL: ${url}`);
    process.exit(1);
  }
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow: ${response.status} for ${urlList.length} URL(s)`);
if (response.status !== 200 && response.status !== 202) {
  console.error(await response.text());
  process.exit(1);
}
