import { DesignProjectCard } from "@/components/design-project-card";
import { MediaImage } from "@/components/media-image";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site-chrome";
import { BookCallButton } from "@/components/book-call-button";
import { PortfolioVideoCollections } from "@/components/portfolio-video-collections";
import { PortfolioWebsites } from "@/components/portfolio-websites";
import { PortfolioSocialCreatives } from "@/components/portfolio-social-creatives";
import { trackEvent } from "@/lib/analytics";
import {
  ALL_ITEMS,
  CATEGORIES,
  absoluteImageUrl,
  categoryFromSlug,
  categorySlug,
  imageSrcSet,
  type CategorySlug,
} from "@/lib/portfolio-data";
import { SITE, STATS } from "@/lib/site-config";

const PAGE_URL = `${SITE.url}/portfolio`;
const OG_IMAGE = `${SITE.url}/media/3498a579-8ac4-4a89-a464-1e37e768b3d0/og-image.jpg`;
const TITLE = "Portfolio and case studies | Pixel2Tech";
const DESCRIPTION =
  "Client work from Pixel2Tech: brand identities, websites, social media creative, video and custom platforms, with case studies for each project.";

/**
 * `?category=design` filters the grid and `?work=agency-partner` shows the
 * white label projects; anything else shows every project.
 */
type PortfolioSearch = { category?: CategorySlug; work?: "agency-partner" };

const PARTNER_ITEMS = ALL_ITEMS.filter((item) => item.whiteLabel);

export const Route = createFileRoute("/portfolio/")({
  validateSearch: (search: Record<string, unknown>): PortfolioSearch => {
    if (search.work === "agency-partner") return { work: "agency-partner" };
    const category = categoryFromSlug(search.category);
    return category ? { category: categorySlug(category) } : {};
  },
  component: PortfolioPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    // Filtered views show the same projects, so they all point at /portfolio.
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Pixel2Tech portfolio and case studies",
          description: DESCRIPTION,
          url: PAGE_URL,
          isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: ALL_ITEMS.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "CreativeWork",
                name: item.title,
                genre: item.subcategory,
                about: item.category,
                image: absoluteImageUrl(item.img),
                url: `${PAGE_URL}/${item.slug}`,
                creator: {
                  "@type": "Organization",
                  "@id": `${SITE.url}/#organization`,
                  name: SITE.name,
                },
              },
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
            { "@type": "ListItem", position: 2, name: "Portfolio", item: PAGE_URL },
          ],
        }),
      },
    ],
  }),
});

const FILTERS: { label: string; slug?: CategorySlug; count: number }[] = [
  { label: "All work", count: ALL_ITEMS.length },
  ...CATEGORIES.map((c) => ({
    label: c,
    slug: categorySlug(c),
    count: ALL_ITEMS.filter((i) => i.category === c).length,
  })),
];

/**
 * Every project as a plain text link, grouped by discipline. The "All work"
 * view only shows featured websites, stores and social work, and the filtered
 * views canonicalise to /portfolio, so without this list dozens of project
 * pages had no link pointing at them.
 */
function ProjectIndex() {
  return (
    <section aria-labelledby="project-index-title" className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <h2
          id="project-index-title"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Every project, by discipline
        </h2>
        <div className="mt-8 grid grid-flow-row-dense gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const items = ALL_ITEMS.filter((item) => item.category === category);
            if (items.length === 0) return null;
            // Long lists take the full width in several columns instead of one tall column.
            const long = items.length > 20;
            return (
              <div key={category} className={long ? "sm:col-span-2 lg:col-span-3" : undefined}>
                <h3 className="border-b border-border pb-2 text-sm font-semibold uppercase tracking-widest text-primary">
                  {category} <span className="text-muted-foreground">({items.length})</span>
                </h3>
                <ul
                  className={
                    long
                      ? "mt-3 columns-1 gap-x-8 sm:columns-2 lg:columns-4 [&>li]:mb-2"
                      : "mt-3 space-y-2"
                  }
                >
                  {items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        to="/portfolio/$slug"
                        params={{ slug: item.slug }}
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const TRUST_STATS = [
  { value: STATS.projects, label: "Projects delivered" },
  { value: STATS.clients, label: "Clients" },
  { value: STATS.rating, label: "Client rating" },
  { value: STATS.years, label: `Years in business, since ${STATS.foundingYear}` },
];

function PartnerProjects() {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {PARTNER_ITEMS.map((item, index) => (
        <li key={item.slug} className="min-w-0">
          <Link
            to="/portfolio/$slug"
            params={{ slug: item.slug }}
            onClick={() =>
              trackEvent("portfolio_project_opened", { slug: item.slug, title: item.title })
            }
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <MediaImage
                src={item.store?.desktop[0] ?? item.img}
                alt={`${item.title}, agency partner work`}
                loading={index < 3 ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                {item.subcategory}
              </p>
              <h3 className="mt-2 text-lg font-semibold leading-snug">{item.title}</h3>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function PortfolioPage() {
  const { category, work } = Route.useSearch();
  const partner = work === "agency-partner";
  const active = categoryFromSlug(category);
  const everything = !active && !partner;
  const shown = active ? ALL_ITEMS.filter((i) => i.category === active).length : ALL_ITEMS.length;

  return (
    <PageShell>
      {/* Header */}
      <section className="bg-background pb-8 pt-10 sm:pt-16 lg:pt-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Portfolio
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Our work: brand, web and video case studies
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Brand identities, websites, social content, video and custom software we&apos;ve made
              for clients. Filter by practice, or open a project to read how we did it.
            </p>
          </div>
        </div>
      </section>

      {/* Practice filters, selected video collections and the project grid. */}
      <section aria-labelledby="projects-title" className="bg-background pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 id="projects-title" className="sr-only">
            Projects
          </h2>
          <nav aria-label="Filter projects by practice">
            <ul className="flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const isActive = !partner && f.slug === category;
                return (
                  <li key={f.label}>
                    <Link
                      to="/portfolio"
                      search={f.slug ? { category: f.slug } : {}}
                      replace
                      resetScroll={false}
                      // Exact search match, so the router's aria-current="page"
                      // lands on this chip only (not on "All work" as well).
                      activeOptions={{ exact: true, includeSearch: true }}
                      onClick={() => trackEvent("portfolio_filter", { category: f.slug ?? "all" })}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                      }`}
                    >
                      {f.label}
                      <span className="text-xs font-medium tabular-nums opacity-70">{f.count}</span>
                    </Link>
                  </li>
                );
              })}
              {partner && (
                <li>
                  <span
                    aria-current="page"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground bg-foreground px-4 text-sm font-semibold text-background"
                  >
                    Agency partner work
                    <span className="text-xs font-medium tabular-nums opacity-70">
                      {PARTNER_ITEMS.length}
                    </span>
                  </span>
                </li>
              )}
            </ul>
          </nav>
          <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">
            {partner
              ? `Showing ${PARTNER_ITEMS.length} agency partner projects`
              : active === "Video Editing"
                ? `Explore all ${shown} video collections`
                : active
                  ? `Showing ${shown} ${active} projects`
                  : `Showing all ${shown} projects`}
          </p>

          {partner && <PartnerProjects />}

          {(everything || active === "Video Editing") && (
            <PortfolioVideoCollections featuredOnly={!active} />
          )}

          {(everything || active === "Websites") && <PortfolioWebsites featuredOnly={!active} />}

          {(everything || active === "Ecom Stores") && (
            <PortfolioWebsites kind="ecom-stores" featuredOnly={!active} />
          )}

          {(everything || active === "Social Media & Ads") && (
            <PortfolioSocialCreatives featuredOnly={!active} />
          )}

          {everything && (
            <h2 className="mt-16 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              More of our work
            </h2>
          )}
          <ul
            className={
              active === "Design"
                ? "mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3"
                : "mt-6 grid items-start gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
            }
            hidden={
              partner ||
              active === "Video Editing" ||
              active === "Websites" ||
              active === "Ecom Stores" ||
              active === "Social Media & Ads"
            }
          >
            {ALL_ITEMS.filter(
              (item) =>
                item.category !== "Video Editing" &&
                item.category !== "Websites" &&
                item.category !== "Ecom Stores" &&
                item.category !== "Social Media & Ads",
            ).map((w, i) => (
              <li
                key={w.slug}
                className={active === "Design" ? "mb-5 break-inside-avoid" : undefined}
                hidden={active ? w.category !== active : undefined}
              >
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: w.slug }}
                  data-cursor="expand"
                  onClick={() =>
                    trackEvent("portfolio_project_opened", { slug: w.slug, title: w.title })
                  }
                  className="group block overflow-hidden rounded-2xl bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:rounded-3xl"
                >
                  {w.category === "Design" ? (
                    <DesignProjectCard item={w} priority={i < 3} />
                  ) : (
                    <div className="relative aspect-[4/5]">
                      <MediaImage
                        src={w.img}
                        srcSet={imageSrcSet(w.img)}
                        sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        alt={`${w.title} — portfolio project preview`}
                        loading={i < 3 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-6">
                        <div className="min-w-0">
                          <p className="text-xs uppercase tracking-widest text-white/85">
                            {w.subcategory}
                          </p>
                          <h3 className="mt-1 line-clamp-2 text-base font-semibold sm:text-lg">
                            {w.title}
                          </h3>
                        </div>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-neutral-900 transition group-hover:scale-110"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {everything && <ProjectIndex />}

      {/* Numbers */}
      <section
        aria-labelledby="stats-title"
        className="border-y border-border bg-muted/60 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <h2 id="stats-title" className="sr-only">
            Pixel2Tech in numbers
          </h2>
          <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {TRUST_STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse rounded-2xl bg-background p-5 text-center shadow-sm sm:p-8"
              >
                <dt className="mt-2 text-sm font-medium text-muted-foreground">{s.label}</dt>
                <dd className="text-3xl font-bold text-foreground sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="portfolio-cta-title" className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-10">
          <h2
            id="portfolio-cta-title"
            className="text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Tell us what you&apos;re working on. We&apos;ll come back with a clear plan and a
            realistic timeline.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <BookCallButton
              source="portfolio_index"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-background transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Send a project brief
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
