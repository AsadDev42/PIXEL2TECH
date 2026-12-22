/**
 * Which translations stay published after the December 2026 indexing clean-up.
 *
 * `npm run i18n:prepare` (which runs before every build) ignores every
 * translation this file rejects, so a file the blog pipeline still adds never
 * goes live. The removed URLs 301 to English (src/start.ts).
 */

/** Languages removed completely, as their URL folder (lowercase). */
export const RETIRED_LOCALE_SEGMENTS: readonly string[] = ["fr", "it", "ja", "zh-hk"];

/** Translated blog posts that get search clicks, as "<locale code>/blog/<slug>". */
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
]);

/**
 * Video pages and portfolio projects are English only; blog posts are English
 * only except the kept list. Everything else may be translated.
 */
export function isPublishedTranslation(code: string, sourcePath: string): boolean {
  if (RETIRED_LOCALE_SEGMENTS.includes(code.toLowerCase())) return false;
  if (sourcePath.startsWith("/watch/") || sourcePath.startsWith("/portfolio/")) return false;
  if (sourcePath.startsWith("/blog/")) return KEPT_TRANSLATED_POSTS.has(`${code}${sourcePath}`);
  return true;
}
