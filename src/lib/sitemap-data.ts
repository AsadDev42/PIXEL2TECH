import { INDUSTRIES } from "@/lib/industry-pages";
import { POST_INDEX } from "@/lib/blog-index";
import { PRIVACY_UPDATED, TERMS_UPDATED } from "@/lib/legal-dates";
import { toISODate, type PostMeta } from "@/lib/blog-types";
import { ALL_ITEMS } from "@/lib/portfolio-data";
import { WATCH_VIDEOS, type WatchVideo } from "@/lib/watch-videos";
import { SERVICES, SITE, serviceAnchor } from "@/lib/site-config";
import { SPECIALIST_PAGES } from "@/lib/specialist-services";
import { LOCALES, approvedLocalizedPages, localizedPath, pageAlternates } from "@/lib/i18n";

/** Site origin for every <loc>. Single source of truth: SITE.url. */
export const BASE_URL = SITE.url;

export interface SitemapEntry {
  path: string;
  sourcePath?: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  images?: string[];
  video?: WatchVideo;
}

/**
 * Last significant content change per static page, taken from that page's
 * source history. Update the date here when a page's content changes. Never
 * use "now": a lastmod that changes on every request teaches Google to ignore it.
 */
export const STATIC_LASTMOD: Record<string, string> = {
  // Homepage copy changed 2026-12-14 (growth agency positioning, title, meta, FAQ).
  "/": "2026-12-14",
  "/about": "2026-11-12",
  "/asad-farooq": "2026-11-15",
  "/saad": "2026-10-27",
  "/usama-farooq": "2026-11-15",
  "/services": "2026-11-13",
  "/portfolio": "2026-11-09",
  "/contact": "2026-11-09",
  "/privacy-policy": PRIVACY_UPDATED.iso,
  "/terms-and-conditions": TERMS_UPDATED.iso,
};

/** Last content change of the /services/<slug> pages (copy in src/lib/service-pages.ts). */
export const SERVICE_PAGES_LASTMOD = "2026-11-21";

/** Pricing, people, reviews, trust, learn and help pages added with the service families. */
const NEW_PAGES_LASTMOD = "2026-11-10";

type Post = PostMeta;

/** A post's real last change: its `updated` date when set, else its publish date. */
function postLastmod(p: Post): string | undefined {
  return (p.updated ? toISODate(p.updated) : undefined) ?? toISODate(p.date);
}

/** Most recent lastmod in a set, used for index and hub entries. */
export function latestLastmod(entries: SitemapEntry[]): string | undefined {
  return entries
    .map((e) => e.lastmod)
    .filter((d): d is string => Boolean(d))
    .sort()
    .reverse()[0];
}

/**
 * Static, indexable pages (no 404 / admin / api / auth routes). The /services
 * hub and its nine /services/<slug> pages live here, next to the other pages.
 */
export function pageEntries(): SitemapEntry[] {
  return (
    [
      { path: "/", changefreq: "weekly", priority: "1.0" },
      { path: "/about", changefreq: "monthly", priority: "0.8" },
      { path: "/services", changefreq: "monthly", priority: "0.9" },
      ...SERVICES.map((title) => ({
        path: `/services/${serviceAnchor(title)}`,
        changefreq: "monthly" as const,
        priority: "0.8",
        lastmod: SERVICE_PAGES_LASTMOD,
      })),
      ...SPECIALIST_PAGES.map((page) => ({
        path: `/services/${page.slug}`,
        changefreq: "monthly" as const,
        priority: "0.7",
        lastmod: page.refresh?.updated ?? SERVICE_PAGES_LASTMOD,
      })),
      { path: "/pricing", lastmod: NEW_PAGES_LASTMOD, changefreq: "monthly", priority: "0.7" },
      { path: "/our-people", lastmod: NEW_PAGES_LASTMOD, changefreq: "monthly", priority: "0.6" },
      { path: "/reviews", lastmod: NEW_PAGES_LASTMOD, changefreq: "monthly", priority: "0.6" },
      { path: "/trust-center", lastmod: NEW_PAGES_LASTMOD, changefreq: "yearly", priority: "0.5" },
      { path: "/guides", lastmod: NEW_PAGES_LASTMOD, changefreq: "weekly", priority: "0.6" },
      { path: "/playbooks", lastmod: NEW_PAGES_LASTMOD, changefreq: "weekly", priority: "0.6" },
      { path: "/whats-new", lastmod: NEW_PAGES_LASTMOD, changefreq: "weekly", priority: "0.5" },
      { path: "/help-center", lastmod: NEW_PAGES_LASTMOD, changefreq: "monthly", priority: "0.6" },
      { path: "/llm-info", lastmod: NEW_PAGES_LASTMOD, changefreq: "monthly", priority: "0.4" },
      { path: "/asad-farooq", changefreq: "monthly", priority: "0.7" },
      { path: "/saad", changefreq: "monthly", priority: "0.5" },
      { path: "/usama-farooq", changefreq: "monthly", priority: "0.7" },
      { path: "/portfolio", changefreq: "weekly", priority: "0.8" },
      {
        path: "/blog",
        changefreq: "weekly",
        priority: "0.7",
        lastmod: latestLastmod(blogEntries()),
      },
      // /for-agencies copy changed 2026-12-07 (wording cycle 1, live).
      { path: "/for-agencies", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
      {
        path: "/shopify-development-agency",
        // Cluster links added 2026-12-07 (T-04 interlinking, live).
        lastmod: "2026-12-07",
        changefreq: "monthly",
        priority: "0.8",
      },
      {
        path: "/white-label-web-development",
        lastmod: "2026-11-21",
        changefreq: "monthly",
        priority: "0.8",
      },
      {
        // New white-label video editing landing (G-5c), live 2026-12-10.
        path: "/white-label-video-editing",
        lastmod: "2026-12-10",
        changefreq: "monthly",
        priority: "0.8",
      },
      {
        path: "/outsource-video-editing",
        // AEO upgrade (quick-answer block, price table, FAQs) live 2026-12-06 (T-02).
        lastmod: "2026-12-06",
        changefreq: "monthly",
        priority: "0.8",
      },
      {
        path: "/wedding-video-editing-services",
        lastmod: "2026-11-21",
        changefreq: "monthly",
        priority: "0.8",
      },
      {
        path: "/website-redesign-services",
        lastmod: "2026-11-21",
        changefreq: "monthly",
        priority: "0.8",
      },
      {
        path: "/superside-alternative",
        lastmod: "2026-11-10",
        changefreq: "monthly",
        priority: "0.7",
      },
      {
        path: "/superside-vs-pixel2tech",
        lastmod: "2026-11-10",
        changefreq: "monthly",
        priority: "0.7",
      },
      { path: "/industries", lastmod: "2026-11-04", changefreq: "monthly", priority: "0.7" },
      ...INDUSTRIES.map((industry) => ({
        path: `/industries/${industry.slug}`,
        lastmod: "2026-11-04",
        changefreq: "monthly" as const,
        priority: "0.7",
      })),
      { path: "/careers", lastmod: "2026-11-04", changefreq: "monthly", priority: "0.5" },
      {
        path: "/resources/shopify-store-checklist",
        lastmod: "2026-11-04",
        changefreq: "monthly",
        priority: "0.6",
      },
      { path: "/results", lastmod: "2026-11-04", changefreq: "monthly", priority: "0.8" },
      { path: "/press", lastmod: "2026-11-04", changefreq: "monthly", priority: "0.5" },
      { path: "/contact", changefreq: "yearly", priority: "0.6" },
      { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
      { path: "/terms-and-conditions", changefreq: "yearly", priority: "0.3" },
    ] satisfies SitemapEntry[]
  ).map((e) => ({ ...e, lastmod: e.lastmod ?? STATIC_LASTMOD[e.path] }));
}

export function blogEntries(): SitemapEntry[] {
  return POST_INDEX.map((p) => ({
    path: `/blog/${p.slug}`,
    lastmod: postLastmod(p),
    changefreq: "monthly",
    priority: "0.6",
  }));
}

export function portfolioEntries(): SitemapEntry[] {
  return [
    ...ALL_ITEMS.map((item) => ({
      path: `/portfolio/${item.slug}`,
      lastmod: STATIC_LASTMOD["/portfolio"],
      changefreq: "monthly" as const,
      priority: "0.5",
    })),
    ...WATCH_VIDEOS.map((video) => ({
      path: video.path,
      lastmod: "2026-11-09",
      changefreq: "monthly" as const,
      priority: "0.6",
      video,
    })),
  ];
}

export function localizedEntries(): SitemapEntry[] {
  return approvedLocalizedPages().map((entry) => ({
    path: localizedPath(LOCALES.find((locale) => locale.code === entry.locale)!, entry.path),
    sourcePath: entry.path,
    lastmod: entry.reviewedAt,
  }));
}

function absolute(src: string | undefined): string | undefined {
  if (!src) return undefined;
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  if (src.startsWith("/")) return `${BASE_URL}${src}`;
  return undefined;
}

/** Pages that carry an indexable cover image, for the image sitemap. */
export function imageEntries(): SitemapEntry[] {
  const rows: SitemapEntry[] = [];
  for (const p of POST_INDEX) {
    const img = absolute(p.img);
    if (img) rows.push({ path: `/blog/${p.slug}`, lastmod: postLastmod(p), images: [img] });
  }
  for (const i of ALL_ITEMS) {
    // Cover first, then the project's own gallery, without duplicates.
    const images = [...new Set([i.img, ...(i.images ?? [])].map(absolute))].filter(
      (src): src is string => Boolean(src),
    );
    if (images.length > 0)
      rows.push({
        path: `/portfolio/${i.slug}`,
        lastmod: STATIC_LASTMOD["/portfolio"],
        images,
      });
  }
  return rows;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const XML_DECLARATION = `<?xml version="1.0" encoding="UTF-8"?>`;
const SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9";

/** One <url> or <sitemap> block; null lines are dropped. */
function block(tag: "url" | "sitemap", lines: (string | null)[]): string {
  return [`  <${tag}>`, ...lines, `  </${tag}>`].filter(Boolean).join("\n");
}

export function buildUrlset(entries: SitemapEntry[], withImages = false): string {
  const urls = entries.map((e) =>
    block("url", [
      `    <loc>${escapeXml(`${BASE_URL}${e.path}`)}</loc>`,
      ...pageAlternates(e.sourcePath ?? e.path).map(
        (alternate) =>
          `    <xhtml:link rel="alternate" hreflang="${alternate.code}" href="${escapeXml(`${BASE_URL}${alternate.path}`)}" />`,
      ),
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      ...(e.video
        ? [
            "    <video:video>",
            `      <video:thumbnail_loc>${escapeXml(e.video.thumbnail)}</video:thumbnail_loc>`,
            `      <video:title>${escapeXml(e.video.title)}</video:title>`,
            `      <video:description>${escapeXml(e.video.description)}</video:description>`,
            e.video.embed
              ? `      <video:player_loc>${escapeXml(e.video.embed)}</video:player_loc>`
              : `      <video:content_loc>${escapeXml(absolute(e.video.src) ?? "")}</video:content_loc>`,
            e.video.seconds ? `      <video:duration>${e.video.seconds}</video:duration>` : null,
            `      <video:publication_date>${escapeXml(e.video.uploadDate)}</video:publication_date>`,
            "    </video:video>",
          ]
        : []),
      ...(withImages && e.images
        ? e.images.map(
            (src) =>
              `    <image:image>\n      <image:loc>${escapeXml(src)}</image:loc>\n    </image:image>`,
          )
        : []),
    ]),
  );

  const imageNamespace = withImages
    ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : "";
  const videoNamespace = entries.some((entry) => entry.video)
    ? ' xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"'
    : "";
  const open = `<urlset xmlns="${SITEMAP_NS}" xmlns:xhtml="http://www.w3.org/1999/xhtml"${imageNamespace}${videoNamespace}>`;

  return [XML_DECLARATION, open, ...urls, `</urlset>`].join("\n");
}

/**
 * The one sitemap index, served at /sitemap.xml (the address robots.txt
 * advertises). Legacy index addresses such as /sitemap_index.xml,
 * /wp-sitemap.xml and /sitemap.rss 301 here via src/lib/legacy-urls.ts.
 */
export function buildSitemapIndex(): string {
  const images = imageEntries();
  const children = [
    { path: "/pages-sitemap.xml", lastmod: latestLastmod(pageEntries()) },
    { path: "/blog-sitemap.xml", lastmod: latestLastmod(blogEntries()) },
    { path: "/portfolio-sitemap.xml", lastmod: latestLastmod(portfolioEntries()) },
    ...(localizedEntries().length
      ? [{ path: "/localized-sitemap.xml", lastmod: latestLastmod(localizedEntries()) }]
      : []),
    ...(images.length > 0 ? [{ path: "/images-sitemap.xml", lastmod: latestLastmod(images) }] : []),
  ];

  const sitemaps = children.map((c) =>
    block("sitemap", [
      `    <loc>${escapeXml(`${BASE_URL}${c.path}`)}</loc>`,
      c.lastmod ? `    <lastmod>${c.lastmod}</lastmod>` : null,
    ]),
  );

  return [
    XML_DECLARATION,
    `<sitemapindex xmlns="${SITEMAP_NS}">`,
    ...sitemaps,
    `</sitemapindex>`,
  ].join("\n");
}

export function xmlResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
