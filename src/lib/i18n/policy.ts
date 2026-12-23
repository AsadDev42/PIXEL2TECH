/**
 * Which translations stay published after the December 2026 indexing clean-up.
 *
 * `npm run i18n:prepare` (which runs before every build) ignores every
 * translation this file rejects, so a file the blog pipeline still adds never
 * goes live. The removed URLs 301 to English (src/start.ts).
 *
 * Owner decision 2026-12-23: new blog posts are published in every language
 * again ("jo English mein hai, uski baaki languages bhi kar do"), each with
 * its own per-language keyword research. That restores French, Italian,
 * Japanese and Chinese for those posts only; the clean-up's removal of the
 * old translated copies stays in force for everything else.
 */

/** Languages removed except for explicitly kept posts, as URL folder. */
export const RETIRED_LOCALE_SEGMENTS: readonly string[] = ["fr", "it", "ja", "zh-hk"];

/** Translated blog posts that stay published, as "<locale code>/blog/<slug>". */
const KEPT_TRANSLATED_POSTS = new Set([
  "ar/blog/ai-automation-business-operations",
  "de/blog/design-systems-for-small-teams",
  "de/blog/github-repositories-to-learn-ai",
  "de/blog/eu-trademark-check-before-logo",
  "de/blog/mobile-app-design-process",
  "ru/blog/best-web-design-agencies-europe",
  "ru/blog/github-repositories-to-learn-ai",
  "ru/blog/logo-design-cost",
  "ru/blog/best-video-editing-companies-europe",
  "nl/blog/eu-trademark-check-before-logo",
  "es/blog/design-systems-for-small-teams",
  // 2026-12-23 posts, published in all nine languages by owner decision.
  ...["es", "de", "fr", "it", "nl", "ja", "zh-HK", "ru", "ar"].flatMap((code) => [
    `${code}/blog/snapchat-ads-cost`,
    `${code}/blog/reddit-ads-cost`,
  ]),
]);

/**
 * Video pages and portfolio projects are English only; blog posts are English
 * only except the kept list. Retired languages publish kept posts only.
 * Everything else may be translated.
 */
export function isPublishedTranslation(code: string, sourcePath: string): boolean {
  if (sourcePath.startsWith("/blog/")) return KEPT_TRANSLATED_POSTS.has(`${code}${sourcePath}`);
  if (RETIRED_LOCALE_SEGMENTS.includes(code.toLowerCase())) return false;
  if (sourcePath.startsWith("/watch/") || sourcePath.startsWith("/portfolio/")) return false;
  return true;
}
