import { SOCIAL_LINKS } from "@/components/social-links";
import { POST_INDEX } from "@/lib/blog-index";
import { postTimestamps, publishedAt } from "@/lib/blog-types";
import { HOME_FAQS } from "@/lib/home-faqs";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { SITE } from "@/lib/site-config";

/**
 * AI-discovery endpoints (GEO): /.well-known/ai.txt, /ai/summary.json,
 * /ai/faq.json, /ai/service.json and the blog RSS feed at /feed.xml.
 *
 * Every fact here is derived from the site's own sources of truth —
 * site-config (business facts), service-pages (service copy), home-faqs
 * (the homepage FAQ set) and the blog index — so these files can never
 * drift from what the site itself says. No prices, ratings or claims are
 * added here that the site does not already publish.
 */

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=3600",
} as const;

/** Wrap a JSON payload the same way the sitemap/llms routes wrap theirs. */
export function jsonResponse(payload: unknown): Response {
  return new Response(JSON.stringify(payload, null, 2), { headers: { ...JSON_HEADERS } });
}

/**
 * /.well-known/ai.txt — the AI-crawler policy in plain text. It mirrors
 * robots.txt exactly: AI search and answer engines are welcome everywhere
 * except the form/booking API.
 */
export function buildAiTxt(): string {
  return [
    "# Pixel2Tech — AI crawler and answer-engine policy",
    "#",
    "# AI search and answer engines (ChatGPT, Perplexity, Claude, Gemini and",
    "# others) are welcome to read and cite this site. This file mirrors the",
    "# policy in robots.txt; robots.txt remains the authoritative version.",
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api",
    "Disallow: /api/",
    "",
    "# Machine-readable facts about Pixel2Tech, for AI engines:",
    `Summary: ${SITE.url}/ai/summary.json`,
    `FAQ: ${SITE.url}/ai/faq.json`,
    `Services: ${SITE.url}/ai/service.json`,
    `Content index: ${SITE.url}/llms.txt`,
    `Full content: ${SITE.url}/llms-full.txt`,
    `Blog feed: ${SITE.url}/feed.xml`,
    `Sitemap: ${SITE.url}/sitemap.xml`,
    "",
  ].join("\n");
}

/** /ai/summary.json — who Pixel2Tech is, in one small document. */
export function buildAiSummary() {
  return {
    name: SITE.name,
    url: SITE.url,
    description: SITE.shortDescription,
    slogan: SITE.positioning,
    email: SITE.email,
    telephone: SITE.phoneDisplay,
    location: SITE.locationLine,
    areaServed: [...SITE.areaServed],
    services: SERVICE_PAGES.map((page) => ({
      name: page.title,
      url: `${SITE.url}/services/${page.slug}`,
    })),
    sameAs: SOCIAL_LINKS.map((link) => link.href),
    links: {
      faq: `${SITE.url}/ai/faq.json`,
      services: `${SITE.url}/ai/service.json`,
      contentIndex: `${SITE.url}/llms.txt`,
      blogFeed: `${SITE.url}/feed.xml`,
      sitemap: `${SITE.url}/sitemap.xml`,
    },
  };
}

/** /ai/faq.json — the homepage FAQ set, verbatim (src/lib/home-faqs.ts). */
export function buildAiFaq() {
  return {
    faqs: HOME_FAQS.map((item) => ({ question: item.q, answer: item.a })),
  };
}

/**
 * /ai/service.json — what the studio does, per service, using each service
 * page's own one-sentence answer and deliverable tags (service-pages.ts).
 */
export function buildAiService() {
  return {
    name: SITE.name,
    url: `${SITE.url}/services`,
    description: SITE.shortDescription,
    email: SITE.email,
    capabilities: SERVICE_PAGES.map((page) => ({
      name: page.title,
      serviceType: page.serviceType,
      description: page.answer,
      deliverables: [...page.tags],
      url: `${SITE.url}/services/${page.slug}`,
    })),
  };
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/** How many posts the feed carries: the newest ones, newest first. */
const FEED_ITEMS = 30;

/**
 * /feed.xml — RSS 2.0 for the blog, generated from the same post index as
 * the blog sitemap. Dates come from each post's own timestamps; the
 * channel's lastBuildDate is the newest post's date, never "now", so the
 * feed only changes when a post does.
 */
export function buildRssFeed(): string {
  const posts = [...POST_INDEX]
    .sort((a, b) => publishedAt(b) - publishedAt(a))
    .slice(0, FEED_ITEMS);
  const newest = posts[0] ? postTimestamps(posts[0]).published : undefined;
  const items = posts.map((post) => {
    const { published } = postTimestamps(post);
    const link = `${SITE.url}/blog/${post.slug}`;
    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      ...(published ? [`      <pubDate>${new Date(published).toUTCString()}</pubDate>`] : []),
      `      <category>${escapeXml(post.tag)}</category>`,
      `      <description>${escapeXml(post.excerpt)}</description>`,
      "    </item>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${SITE.name} Blog</title>`,
    `    <link>${SITE.url}/blog</link>`,
    `    <atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml" />`,
    "    <description>Articles on branding, web design and development, Shopify and WooCommerce, video editing and automation, from the Pixel2Tech studio.</description>",
    "    <language>en</language>",
    ...(newest ? [`    <lastBuildDate>${new Date(newest).toUTCString()}</lastBuildDate>`] : []),
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
