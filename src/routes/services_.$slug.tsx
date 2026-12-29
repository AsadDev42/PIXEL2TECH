import { MediaImage } from "@/components/media-image";
import { ClosingCta } from "@/components/closing-cta";
import { LandingLinks } from "@/components/landing-extras";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Check,
  ChevronRight,
  Clapperboard,
  Cog,
  FilePen,
  FileText,
  Globe,
  Layers,
  Megaphone,
  MessagesSquare,
  Palette,
  Receipt,
  Search,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { StudioPage as PageShell } from "@/components/studio-page";
import { BookCallButton } from "@/components/book-call-button";
import { Faq, faqJsonLd } from "@/components/faq";
import { LinkedText, type InlineLink } from "@/components/linked-text";
import { getItemBySlug, imageSrcSet, warnOnUnknownSlugs } from "@/lib/portfolio-data";
import {
  AUDIENCE_LABELS,
  PRICING_POINTS,
  SERVICE_PAGES,
  SERVICE_PROCESS,
  getUnrefreshedServicePage,
  type AudienceKey,
  type ServicePageCopy,
  type ServiceTitle,
} from "@/lib/service-pages";
import {
  SPECIALIST_PAGES,
  getAnyServicePage,
  getUnrefreshedSpecialistPage,
  groupOf,
  serviceLabel,
  type SpecialistServiceCopy,
} from "@/lib/specialist-services";
import { REFRESH_ENGLISH_ONLY } from "@/lib/service-refresh";
import { SITE } from "@/lib/site-config";
import { ServiceScopePreview, ServiceVisual } from "@/components/service-visual";
import { SERVICE_PRESENTATION } from "@/lib/service-presentation";
import { SERVICE_EXAMPLES, VIDEO_EDITING_PROCESS } from "@/lib/service-examples";
import { SERVICE_STORIES } from "@/lib/service-stories";
import { SERVICE_HERO_COPY } from "@/lib/service-hero-copy";
import { PlatformShowcase } from "@/components/platform-showcase";
import { usePageEntrance } from "@/lib/use-anime";
import { useContext, useRef, type ReactNode } from "react";
import { I18nContext } from "@/lib/i18n/runtime";

const OG_IMAGE = "https://pixel2tech.com/media/3498a579-8ac4-4a89-a464-1e37e768b3d0/og-image.jpg";
const ORG_REF = { "@id": `${SITE.url}/#organization` };
const SERVICES_URL = `${SITE.url}/services`;

warnOnUnknownSlugs(
  "service-pages",
  [...SERVICE_PAGES, ...SPECIALIST_PAGES].flatMap((p) => p.work.map((w) => w.slug)),
);

/** What the template needs from a core or a specialist service page. */
type ServiceView = ServicePageCopy & {
  slug: string;
  title: string;
  icon: LucideIcon;
  bestFor: string;
  /** Core service whose visual and presentation this page uses. */
  parent: ServiceTitle;
  core: boolean;
  firstPhase: SpecialistServiceCopy["firstPhase"];
};

const CORE_FIRST_PHASE: Record<"search" | "platform", ServiceView["firstPhase"]> = {
  search: {
    heading: "Start with the pages that matter.",
    body: "Share your website, priority services and any existing Search Console or analytics findings. We can discuss a focused review, a prioritised action list and which fixes belong in the agreed scope.",
    inputs: [
      "Website URL and priority pages",
      "Audience, services and target markets",
      "Existing evidence and previous changes",
    ],
  },
  platform: {
    heading: "Start with one complete workflow.",
    body: "Share who will use the platform, the task they need to complete and the tools or data involved. We can define the first user journey, permissions, prototype and acceptance checks before a broader build.",
    inputs: [
      "User roles and one important task",
      "Current tools, data and handovers",
      "Constraints and a clear approval owner",
    ],
  },
};

/**
 * `refreshed: false` returns a page as it was before the SEO refresh.
 * Translated URLs use it for pages whose new copy exists in English only.
 */
function getServiceView(slug: string, refreshed = true): ServiceView | undefined {
  const found = getAnyServicePage(slug);
  if (!found) return undefined;
  if (found.kind === "core") {
    const page = (!refreshed && getUnrefreshedServicePage(slug)) || found.page;
    return {
      ...page,
      icon: SERVICE_ICONS[page.title],
      bestFor: page.refresh?.fit ?? SERVICE_PRESENTATION[page.title].bestFor,
      parent: page.title,
      core: true,
      firstPhase: CORE_FIRST_PHASE[page.title === "SEO & Search Growth" ? "search" : "platform"],
    };
  }
  const page = (!refreshed && getUnrefreshedSpecialistPage(slug)) || found.page;
  return { ...page, bestFor: page.refresh?.fit ?? page.bestFor, core: false };
}

/** Same icons as the service cards on /services. */
const SERVICE_ICONS: Record<ServiceTitle, LucideIcon> = {
  "Branding & Design": Palette,
  "Website Development": Globe,
  "WordPress & Shopify": ShoppingBag,
  "Custom Platforms & Apps": Layers,
  "Automation & CRM": Cog,
  "AI Solutions": Brain,
  "SEO & Search Growth": Search,
  "Social Media & Email": Megaphone,
  "Video Editing & Ads": Clapperboard,
};

const PRICING_ICONS: LucideIcon[] = [MessagesSquare, FileText, FilePen, Receipt];

function pageUrl(page: ServiceView) {
  return `${SERVICES_URL}/${page.slug}`;
}

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params, context }) => {
    const page = getServiceView(params.slug);
    // An unknown slug is a real 404, not a redirect to /services (a soft 404).
    if (!page) throw notFound();
    // Only the slug and the copy choice cross to the client; the copy is bundled with the route.
    // Pages refreshed in English only keep their published translation on translated URLs.
    const refreshed = context.locale === "en" || !REFRESH_ENGLISH_ONLY.has(page.slug);
    return { slug: page.slug, refreshed };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? getServiceView(loaderData.slug, loaderData.refreshed) : undefined;
    if (!page) {
      return {
        meta: [{ title: "Service not found | Pixel2Tech" }, { name: "robots", content: "noindex" }],
      };
    }
    const url = pageUrl(page);
    const refresh = page.refresh;
    if (refresh) {
      // Supplied SEO set: one JSON-LD graph (WebPage, BreadcrumbList, Service, FAQPage).
      const ogImage = refresh.ogImage ? `${SITE.url}${refresh.ogImage}` : OG_IMAGE;
      return {
        meta: [
          { title: refresh.metaTitle },
          { name: "description", content: refresh.metaDescription },
          { name: "robots", content: "index, follow, max-image-preview:large" },
          { property: "og:title", content: refresh.ogTitle },
          { property: "og:description", content: refresh.ogDescription },
          { property: "og:type", content: "website" },
          { property: "og:url", content: url },
          { property: "og:image", content: ogImage },
          { property: "og:image:alt", content: refresh.ogImageAlt },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:image", content: ogImage },
          { name: "twitter:image:alt", content: refresh.ogImageAlt },
          { name: "twitter:title", content: refresh.ogTitle },
          { name: "twitter:description", content: refresh.ogDescription },
        ],
        links: [{ rel: "canonical", href: url }],
        scripts: [{ type: "application/ld+json", children: JSON.stringify(refresh.schema) }],
      };
    }
    const group = groupOf(page.slug);
    const crumbs = [
      { name: "Home", item: `${SITE.url}/` },
      { name: "Services", item: SERVICES_URL },
      ...(group ? [{ name: group.title, item: `${SERVICES_URL}#${group.anchor}` }] : []),
      { name: page.title, item: url },
    ];
    return {
      meta: [
        { title: page.metaTitle },
        { name: "description", content: page.metaDescription },
        { property: "og:title", content: page.metaTitle },
        { property: "og:description", content: page.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: OG_IMAGE },
        { name: "twitter:title", content: page.metaTitle },
        { name: "twitter:description", content: page.metaDescription },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: page.title,
            serviceType: page.serviceType,
            description: page.answer,
            url,
            provider: ORG_REF,
            areaServed: SITE.areaServed.map((name) => ({ "@type": "Country", name })),
            audience: {
              "@type": "BusinessAudience",
              audienceType: "Startups, small and midsize businesses, online stores and agencies",
            },
            termsOfService: `${SITE.url}/terms-and-conditions`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              item: c.item,
            })),
          }),
        },
        faqJsonLd(page.faqs),
      ],
    };
  },
  component: ServiceLandingPage,
  notFoundComponent: () => (
    <PageShell>
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-10">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Error 404
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Service not found
          </h1>
          <p className="mt-4 text-[15px] text-muted-foreground">
            This service page doesn&apos;t exist or has moved. See everything we offer on the
            services page.
          </p>
          <Link
            to="/services"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition hover:opacity-90"
          >
            See all services
          </Link>
        </div>
      </section>
    </PageShell>
  ),
});

/* -------------------------------------------------------------------------- */

const EYEBROW = "text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground";
const H2 =
  "text-3xl font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl";
const H2_SIDE =
  "text-3xl font-semibold leading-tight tracking-tight text-balance text-foreground lg:text-4xl";
const LEAD = "mt-4 text-base leading-relaxed text-muted-foreground";
const BODY = "text-[15px] leading-relaxed text-muted-foreground";
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const CONTAINER = "mx-auto max-w-7xl px-5 md:px-10";
const IMAGE_POSITION = {
  top: "object-top",
  center: "object-center",
  bottom: "object-bottom",
} as const;
const SECTION = "scroll-mt-32 py-16 md:py-24";

/** A hero image supplied by a page refresh, linked to its project when it has one. */
function HeroFigure({
  src,
  alt,
  caption,
  slug,
}: {
  src: string;
  alt: string;
  caption: string | undefined;
  slug: string | undefined;
}) {
  const image = (
    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
      <MediaImage
        src={src}
        alt={alt}
        width={1280}
        height={800}
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-background">
      {slug ? (
        <Link
          to="/portfolio/$slug"
          params={{ slug }}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        >
          {image}
        </Link>
      ) : (
        image
      )}
      {caption && (
        <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function ServiceLandingPage() {
  const { slug, refreshed } = Route.useLoaderData();
  const { code: locale } = useContext(I18nContext);
  const rootRef = useRef<HTMLDivElement>(null);
  usePageEntrance(rootRef);
  const page = getServiceView(slug, refreshed);
  if (!page) return null;

  const r = page.refresh;
  const work = page.work.flatMap((w) => {
    const item = getItemBySlug(w.slug);
    if (!item) return [];
    const custom = r?.projects?.[w.slug];
    return [{ ...w, note: custom?.note ?? w.note, item, custom }];
  });
  const group = groupOf(page.slug);
  const example = SERVICE_EXAMPLES[page.slug];
  const story = SERVICE_STORIES[page.slug];
  // These keys already exist in all nine non-English dictionaries. Keep the
  // published translations until the revised English branding copy is localized.
  const localizedBranding = page.slug === "branding-and-design" && locale !== "en";
  const hero = localizedBranding
    ? {
        title: "Branding and design agency for a consistent identity",
        intro:
          "Bring your logo, colors and everyday materials into one visual system, with clear guidelines and usable files.",
      }
    : SERVICE_HERO_COPY[page.slug];
  const articles = localizedBranding
    ? page.articles
        .filter(({ slug }) => slug !== "best-branding-agencies-europe")
        .concat({
          slug: "how-to-outsource-graphic-design",
          title: "How to outsource graphic design",
          desc: "A buyer's guide to working with a design team abroad.",
        })
    : page.articles;
  const intro =
    r?.intro ??
    (page.slug === "seo-and-search-growth" || page.slug === "custom-platforms-and-apps"
      ? page.answer
      : (hero?.intro ?? page.answer));
  const process =
    r?.process.steps ??
    story?.process ??
    (page.slug === "video-editing-and-ads" ? VIDEO_EDITING_PROCESS : SERVICE_PROCESS);
  const whenHelps = r ? r.what.whenHelps : story?.problem;
  // The hero shows a different image of the first project than its card does,
  // unless the refresh names a real image that matches the supplied alt text.
  const heroItem = (r?.hero?.slug && getItemBySlug(r.hero.slug)) || work[0]?.item;
  const heroSrc = r?.hero?.src ?? (r && heroItem?.images?.[1] ? heroItem.images[1] : heroItem?.img);
  // Related services from the same family first, so the next click stays on topic.
  const otherServices = (group?.items ?? [])
    .filter((i) => i.slug !== page.slug)
    .map((i) => {
      const view = getServiceView(i.slug);
      return view ? { slug: i.slug, title: serviceLabel(i.slug, i.label), icon: view.icon } : null;
    })
    .filter((s): s is { slug: string; title: string; icon: LucideIcon } => s !== null);
  const id = (name: string) => `svc-${name}`;
  const sections = [
    { id: id("deliverables"), label: "What you get" },
    ...(r
      ? [
          { id: id("why"), label: "Why Pixel2Tech" },
          { id: id("compared"), label: "Compared" },
        ]
      : []),
    {
      id: id("work"),
      label:
        work.length > 0 ? "Our work" : page.evidence ? "Implementation example" : "Sample & brief",
    },
    { id: id("audience"), label: "Who it's for" },
    { id: id("process"), label: "Process" },
    { id: id("pricing"), label: "Pricing" },
    { id: id("faq"), label: "Questions" },
  ];

  return (
    <PageShell>
      {/* Hero */}
      <section aria-labelledby={id("title")} className="bg-background pb-12 pt-8 md:pb-16 md:pt-12">
        <div ref={rootRef} className={CONTAINER}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/"
                  className={`inline-flex min-h-10 items-center rounded hover:text-foreground ${FOCUS_RING}`}
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link
                  to="/services"
                  className={`inline-flex min-h-10 items-center rounded hover:text-foreground ${FOCUS_RING}`}
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              {group && (
                <>
                  <li>
                    <Link
                      to="/services"
                      hash={group.anchor}
                      className={`inline-flex min-h-10 items-center rounded hover:text-foreground ${FOCUS_RING}`}
                    >
                      {group.title}
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-4 w-4" />
                  </li>
                </>
              )}
              <li aria-current="page" className="font-medium text-foreground">
                {r?.crumb ?? page.title}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div data-enter className="min-w-0 lg:col-span-6">
              <h1
                id={id("title")}
                className="text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl xl:text-6xl"
              >
                {r?.h1 ?? hero?.title ?? `${page.h1} ${page.h1Highlight}`}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {intro}
              </p>
              {r && (
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  <LinkedText text={r.quick.text} links={r.quick.links ?? []} />
                </p>
              )}
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">A good fit for: </span>
                  {page.bestFor}
                </p>
                <ul
                  aria-label="Typical tools and formats"
                  className="mt-3 flex flex-wrap gap-x-4 gap-y-2"
                >
                  {page.tags.map((tag) => (
                    <li key={tag} className="text-xs text-muted-foreground">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <BookCallButton
                  source={`service_${page.slug}_hero`}
                  className={`inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition hover:opacity-90 ${FOCUS_RING}`}
                />
                <Link
                  to="/contact"
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-medium text-foreground transition hover:bg-muted ${FOCUS_RING}`}
                >
                  Send a project brief
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div data-enter className="min-w-0 lg:col-span-6">
              {r?.hero && (page.core || work.length === 0) ? (
                <HeroFigure
                  src={r.hero.src}
                  alt={r.alts?.hero ?? page.title}
                  caption={r.hero.caption}
                  slug={r.hero.slug}
                />
              ) : page.core ? (
                <ServiceVisual title={page.parent} priority />
              ) : work.length === 0 ? (
                <ServiceScopePreview title={page.title} outputs={page.deliverables} />
              ) : (
                <figure className="overflow-hidden rounded-2xl border border-border bg-background">
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: heroItem!.slug }}
                    aria-label={`See the ${heroItem!.title} project`}
                    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <MediaImage
                        src={heroSrc ?? heroItem!.img}
                        srcSet={imageSrcSet(heroSrc ?? heroItem!.img)}
                        sizes="(min-width: 1024px) 480px, 100vw"
                        alt={r?.alts?.hero ?? `${heroItem!.title} project preview`}
                        width={960}
                        height={600}
                        loading="eager"
                        decoding="async"
                        className={`h-full w-full object-cover ${IMAGE_POSITION[r?.hero?.position ?? "center"]}`}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full border border-border bg-background/95 text-foreground shadow-sm"
                      >
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </Link>
                  <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                    From our portfolio · {heroItem!.title}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Jump links: these pages are long, and buyers come back for pricing or questions */}
      <nav
        aria-label="On this page"
        className="sticky top-[61px] z-30 border-y border-border bg-background/95 backdrop-blur sm:top-[73px]"
      >
        <ul
          className={`${CONTAINER} flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
        >
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className={`inline-flex min-h-12 items-center whitespace-nowrap rounded px-3 text-sm font-medium text-muted-foreground transition hover:text-foreground ${FOCUS_RING}`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* What you get: an editorial list, not another row of cards */}
      <section
        id={id("deliverables")}
        aria-labelledby={id("deliverables-title")}
        className={SECTION}
      >
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:sticky lg:top-40 lg:col-span-4 lg:self-start">
            <p className={EYEBROW}>Deliverables</p>
            <h2 id={id("deliverables-title")} className={`mt-4 ${r ? H2_SIDE : H2}`}>
              {r?.what.heading ?? "What you get"}
            </h2>
            <p className={LEAD}>
              {r
                ? r.what.intro
                : (story?.approach ??
                  "Your proposal lists the deliverables included in your scope.")}
            </p>
            {whenHelps && (
              <details className="mt-4 border-t border-border pt-4">
                <summary className="cursor-pointer text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {r ? (
                    <h3 className="inline [font:inherit] [letter-spacing:inherit]">
                      When this service helps
                    </h3>
                  ) : (
                    "When this service helps"
                  )}
                </summary>
                <p className={`mt-3 ${BODY}`}>{whenHelps}</p>
              </details>
            )}
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {page.deliverables.map((d, i) => (
              <li key={d.title} className="min-w-0 border-t border-border pb-8 pt-6">
                {r?.what.cards[i]?.image && (
                  <MediaImage
                    src={r.what.cards[i]!.image!.src}
                    alt={r.what.cards[i]!.image!.alt}
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="mb-4 aspect-[16/10] w-full rounded-xl border border-border bg-muted object-cover"
                  />
                )}
                <span aria-hidden="true" className="text-sm font-medium tabular-nums text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight">
                  {r?.what.cards[i]?.titleLinks ? (
                    <LinkedText text={d.title} links={r.what.cards[i]!.titleLinks!} />
                  ) : (
                    d.title
                  )}
                </h3>
                <p className={`mt-2 ${BODY}`}>
                  {r?.what.cards[i]?.links ? (
                    <LinkedText text={d.desc} links={r.what.cards[i]!.links!} />
                  ) : (
                    d.desc
                  )}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Signs: a plain bullet list after the service cards */}
      {r?.signs && (
        <section
          id={id("signs")}
          aria-labelledby={id("signs-title")}
          className={`border-t border-border ${SECTION}`}
        >
          <div className={`${CONTAINER} grid gap-8 lg:grid-cols-12 lg:gap-16`}>
            <h2 id={id("signs-title")} className={`${H2_SIDE} lg:col-span-5`}>
              {r.signs.heading}
            </h2>
            <div className="lg:col-span-7">
              <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed text-muted-foreground marker:text-primary">
                {r.signs.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {r.signs.link && (
                <Link
                  to={r.signs.link.to}
                  className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-foreground underline decoration-primary/50 underline-offset-4 transition hover:decoration-primary ${FOCUS_RING}`}
                >
                  {r.signs.link.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Why Pixel2Tech */}
      {r && (
        <section
          id={id("why")}
          aria-labelledby={id("why-title")}
          className={`border-y border-border bg-muted/30 ${SECTION}`}
        >
          <div className={CONTAINER}>
            <div className="max-w-2xl">
              <p className={EYEBROW}>Why Pixel2Tech</p>
              <h2 id={id("why-title")} className={`mt-4 ${H2}`}>
                {r.why.heading}
              </h2>
              <p className={LEAD}>{r.why.intro}</p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {r.why.cards.map((card, i) => (
                <li
                  key={card.title}
                  className="min-w-0 rounded-xl border border-border bg-background p-6"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="studio-step text-xs tabular-nums text-primary"
                    >
                      0{i + 1}
                    </span>
                    <h3 className="text-base text-foreground">
                      {card.titleLinks ? (
                        <LinkedText text={card.title} links={card.titleLinks} />
                      ) : (
                        card.title
                      )}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {card.links ? <LinkedText text={card.desc} links={card.links} /> : card.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* How Pixel2Tech compares with the usual alternatives */}
      {r && (
        <section id={id("compared")} aria-labelledby={id("compared-title")} className={SECTION}>
          <div className={CONTAINER}>
            <div className="max-w-2xl">
              <p className={EYEBROW}>Compared</p>
              <h2 id={id("compared-title")} className={`mt-4 ${H2}`}>
                {r.compared.heading}
              </h2>
              <p className={LEAD}>{r.compared.intro}</p>
            </div>
            <ul
              className={`mt-10 grid gap-4 sm:grid-cols-2 ${
                r.compared.cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {r.compared.cards.map((card, i, all) => {
                const own = i === all.length - 1;
                return (
                  <li
                    key={card.title}
                    className={`min-w-0 rounded-xl border p-6 ${
                      own ? "border-primary bg-primary/5" : "border-border bg-background"
                    }`}
                  >
                    <h3 className="text-base font-semibold text-foreground">{card.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {card.links ? <LinkedText text={card.desc} links={card.links} /> : card.desc}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {page.slug === "custom-platforms-and-apps" && <PlatformShowcase />}

      {/* Related work: real case studies only */}
      <section
        id={id("work")}
        aria-labelledby={id("work-title")}
        className={`bg-muted/50 ${SECTION}`}
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className={EYEBROW}>
                {work.length > 0
                  ? "Our work"
                  : page.evidence
                    ? "Implementation example"
                    : "Sample & brief"}
              </p>
              <h2 id={id("work-title")} className={`mt-4 ${H2}`}>
                {r?.workHeading ??
                  (work.length > 0
                    ? "Relevant project work"
                    : page.evidence
                      ? "See the implementation for yourself"
                      : "See what the work includes")}
              </h2>
            </div>
            <Link
              to="/portfolio"
              className={`inline-flex min-h-11 items-center gap-2 self-start rounded-full text-sm font-medium text-foreground underline decoration-primary/50 underline-offset-4 transition hover:decoration-primary sm:self-auto ${FOCUS_RING}`}
            >
              See the full portfolio
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {page.evidence && (
            <article
              aria-labelledby={id("evidence-title")}
              className="mt-8 rounded-3xl border border-border bg-background p-6 sm:p-8"
            >
              <p className={EYEBROW}>{page.evidence.label}</p>
              <h3 id={id("evidence-title")} className="mt-3 text-2xl font-semibold">
                {page.evidence.title}
              </h3>
              <p className={`mt-4 ${BODY}`}>{page.evidence.summary}</p>
              <dl className="mt-6 divide-y divide-border border-y border-border">
                {page.evidence.checks.map((check) => (
                  <div
                    key={check.title}
                    className="grid gap-2 py-4 sm:grid-cols-[1fr_3fr] sm:gap-6"
                  >
                    <dt className="text-sm font-semibold">{check.title}</dt>
                    <dd className={BODY}>
                      <p>{check.detail}</p>
                      <a
                        href={check.href}
                        className={`mt-3 inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-primary underline underline-offset-4 ${FOCUS_RING}`}
                      >
                        {check.linkLabel}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className={`mt-4 ${BODY}`}>{page.evidence.limitation}</p>
            </article>
          )}

          {work.length > 0 ? (
            <ul className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-2 lg:gap-6">
              {work.map(({ item, note, custom }, index) => {
                const feature = index === 0 && work.length === 3;
                const cardClass = `group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground transition hover:border-primary ${FOCUS_RING} ${
                  !feature && work.length === 3 ? "sm:flex-row" : ""
                }`;
                const imageSrc = custom?.image?.src ?? item.store?.desktop[0] ?? item.img;
                const card = (heading: ReactNode, readMore: ReactNode) => (
                  <>
                    <div
                      className={`overflow-hidden bg-muted ${
                        feature
                          ? "aspect-[4/3] lg:flex-1"
                          : work.length === 3
                            ? "aspect-[4/3] sm:aspect-auto sm:w-2/5 sm:shrink-0"
                            : "aspect-[4/3]"
                      }`}
                    >
                      <MediaImage
                        src={imageSrc}
                        srcSet={imageSrcSet(imageSrc)}
                        sizes={
                          feature
                            ? "(min-width: 1024px) 600px, 100vw"
                            : "(min-width: 1024px) 300px, (min-width: 640px) 40vw, 100vw"
                        }
                        alt={
                          r?.alts?.cards[item.slug] ?? `${item.title} — selected project preview`
                        }
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full transition duration-500 group-hover:scale-[1.03] ${
                          item.automation || (item.store && (feature || work.length !== 3))
                            ? "object-contain object-top p-3"
                            : `object-cover ${IMAGE_POSITION[custom?.image?.position ?? "top"]}`
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className={EYEBROW}>
                        {item.client ?? item.subcategory}
                        {item.whiteLabel ? " · Agency partner work" : ""}
                      </p>
                      <h3
                        className={`mt-2 font-semibold leading-snug tracking-tight ${feature ? "text-2xl" : "text-lg"}`}
                      >
                        {heading}
                      </h3>
                      <p className={`mt-2 flex-1 ${BODY}`}>{note}</p>
                      {readMore}
                    </div>
                  </>
                );
                const readMoreLabel = (
                  <>
                    Read the case study
                    <ArrowRight
                      className="h-4 w-4 transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </>
                );
                return (
                  <li key={item.slug} className={`min-w-0 ${feature ? "lg:row-span-2" : ""}`}>
                    {custom?.titleLink ? (
                      // The heading links to a service page, so the whole card cannot be one link.
                      // The case study link stretches over the card instead.
                      <div className={`relative ${cardClass}`}>
                        {card(
                          <Link
                            to="/services/$slug"
                            params={{ slug: custom.titleLink.slug }}
                            className={`relative z-10 rounded underline decoration-primary/50 underline-offset-4 transition hover:decoration-primary ${FOCUS_RING}`}
                          >
                            {custom.title ?? item.title}
                          </Link>,
                          <Link
                            to="/portfolio/$slug"
                            params={{ slug: item.slug }}
                            className={`mt-4 inline-flex items-center gap-2 rounded text-sm font-medium text-foreground after:absolute after:inset-0 ${FOCUS_RING}`}
                          >
                            {readMoreLabel}
                          </Link>,
                        )}
                      </div>
                    ) : (
                      <Link
                        to="/portfolio/$slug"
                        params={{ slug: item.slug }}
                        className={cardClass}
                      >
                        {card(
                          custom?.title ?? item.title,
                          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                            {readMoreLabel}
                          </span>,
                        )}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mt-8 grid gap-6 rounded-3xl border border-border bg-background p-6 sm:p-8 md:grid-cols-[1.4fr_1fr]">
              <div>
                {r?.brief ? (
                  <p className="text-base leading-relaxed text-muted-foreground">{r.brief.body}</p>
                ) : (
                  <>
                    <p className={EYEBROW}>Shape the first phase</p>
                    <h3 className="mt-3 text-2xl font-medium">{page.firstPhase.heading}</h3>
                    <p className={`mt-4 ${BODY}`}>{page.firstPhase.body}</p>
                  </>
                )}
              </div>
              <div className="rounded-2xl bg-muted/50 p-5">
                <p className="text-sm font-medium">Useful inputs for the brief</p>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {(r?.brief?.inputs ?? page.firstPhase.inputs).map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check size={16} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-5 inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-primary ${FOCUS_RING}`}
                >
                  Send your project context <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
          {work.length === 0 && example && (
            <article
              aria-labelledby={id("example-title")}
              className="mt-8 rounded-3xl border border-border bg-background p-6 sm:p-8"
            >
              <p className={EYEBROW}>Illustrative working sample</p>
              <h3 id={id("example-title")} className="mt-3 text-2xl font-semibold">
                {example.title}
              </h3>
              <p className={`mt-4 ${BODY}`}>{r?.example?.scenario ?? example.scenario}</p>
              {!r?.example && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Created to explain the deliverable. This is not a client case study or a measured
                  result.
                </p>
              )}
              {page.slug === "illustration-design" && (
                <svg
                  role="img"
                  aria-label="Illustrative parcel line study, not client artwork"
                  viewBox="0 0 240 160"
                  width="240"
                  height="160"
                  className="mt-6 max-w-full rounded-2xl bg-muted text-primary"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  >
                    <path d="m65 58 55-25 55 25-55 26Z M65 58v62l55 26 55-26V58 M120 84v62 M91 46l56 25v26" />
                    <path d="m83 108 12 6 M187 52l9 9 18-21" />
                  </g>
                </svg>
              )}
              <dl className="mt-6 divide-y divide-border border-y border-border">
                {example.rows.map((row) => (
                  <div key={row.label} className="grid gap-2 py-4 sm:grid-cols-[1fr_3fr] sm:gap-6">
                    <dt className="text-sm font-semibold">{row.label}</dt>
                    <dd className={BODY}>{row.value}</dd>
                  </div>
                ))}
              </dl>
              {!r?.example && <p className={`mt-5 ${BODY}`}>{example.acceptance}</p>}
            </article>
          )}
        </div>
      </section>

      {/* Who it's for */}
      <section
        id={id("audience")}
        aria-labelledby={id("audience-title")}
        className={`border-y border-border bg-muted/30 ${SECTION}`}
      >
        <div className={`${CONTAINER} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
          <div className="max-w-xl lg:col-span-4">
            <p className={EYEBROW}>Who it&apos;s for</p>
            <h2
              id={id("audience-title")}
              className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl"
            >
              {r?.who.heading ?? "A good fit for your next step"}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Start with your situation. We&apos;ll agree the scope around it.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {(Object.keys(AUDIENCE_LABELS) as AudienceKey[]).map((key, index) => {
              return (
                <li key={key} className="min-w-0 rounded-xl border border-border bg-background p-6">
                  <div className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="studio-step text-xs tabular-nums text-primary"
                    >
                      0{index + 1}
                    </span>
                    <h3 className="text-base text-foreground">{AUDIENCE_LABELS[key]}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {r?.who.links?.[key] ? (
                      <LinkedText
                        text={page.audiences[key]}
                        links={r.who.links[key] as readonly InlineLink[]}
                      />
                    ) : (
                      page.audiences[key]
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* The editing service uses its own delivery and review workflow. */}
      <section id={id("process")} aria-labelledby={id("process-title")} className={SECTION}>
        <div className={CONTAINER}>
          <div className="max-w-2xl">
            <p className={EYEBROW}>Process</p>
            <h2 id={id("process-title")} className={`mt-4 ${H2}`}>
              {r?.process.heading ?? "How a project runs"}
            </h2>
            <p className={LEAD}>
              {r
                ? (r.process.intro ?? "From your first brief to the agreed handover.")
                : (story?.handover ?? "From your first brief to the agreed handover.")}
            </p>
          </div>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {process.map((step, i) => {
              return (
                <li key={step.title} className="min-w-0 border-t border-border pt-6">
                  <span
                    aria-hidden="true"
                    className="studio-step mb-4 block text-sm font-medium tabular-nums text-primary"
                  >
                    0{i + 1}
                  </span>
                  <h3 className="text-lg font-semibold leading-snug">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className={`mt-2 ${BODY}`}>{step.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Engagement and pricing */}
      <section
        id={id("pricing")}
        aria-labelledby={id("pricing-title")}
        className={`bg-muted/50 ${SECTION}`}
      >
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-12`}>
          <div className="min-w-0 lg:col-span-7">
            <p className={EYEBROW}>Engagement and pricing</p>
            <h2 id={id("pricing-title")} className={`mt-4 ${H2}`}>
              {r?.pricing.heading ?? "How pricing works"}
            </h2>
            <p className={LEAD}>
              {r?.pricing.intro ??
                "We don't publish a price list, because scope varies too much from one project to the next. You get a fixed quote in writing before any work starts."}
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {PRICING_POINTS.map((shared, i) => {
                // The last point is the third party costs one, which differs by service.
                const point =
                  i === PRICING_POINTS.length - 1 && r?.pricing.thirdParty
                    ? r.pricing.thirdParty
                    : shared;
                const PointIcon = PRICING_ICONS[i] ?? Check;
                return (
                  <li key={point.title} className="flex min-w-0 gap-4">
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-background text-primary"
                    >
                      <PointIcon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-semibold leading-snug">{point.title}</h3>
                      <p className={`mt-1 ${BODY}`}>{point.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="min-w-0 rounded-3xl border border-border bg-background p-6 sm:p-8 lg:col-span-5 lg:self-start">
            <h3 className="text-xl font-semibold leading-snug tracking-tight">
              What affects your quote
            </h3>
            <ul className="mt-6 space-y-4">
              {page.priceDrivers.map((driver) => (
                <li key={driver} className="flex gap-3">
                  <Check
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-primary"
                    strokeWidth={2.25}
                  />
                  <span className="text-[15px] leading-relaxed text-foreground">{driver}</span>
                </li>
              ))}
            </ul>
            <p className={`mt-8 border-t border-border pt-6 ${BODY}`}>
              Payment terms, revisions and ownership are covered in our{" "}
              <Link
                to="/terms-and-conditions"
                className="font-medium text-foreground underline decoration-primary/50 underline-offset-4 transition hover:decoration-primary"
              >
                terms and conditions
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {page.projectLinks && (
        <div className={CONTAINER}>
          <LandingLinks
            heading="Find the right service for your project"
            links={page.projectLinks}
          />
        </div>
      )}

      {/* Questions, with the related guides beside them */}
      <section id={id("faq")} aria-labelledby={id("faq-title")} className={SECTION}>
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="min-w-0 lg:col-span-8">
            <h2 id={id("faq-title")} className={H2}>
              {r?.faqHeading ?? "Common questions"}
            </h2>
            <Faq items={page.faqs} className="mt-8" headings={Boolean(r)} />
          </div>
          <aside
            aria-labelledby={id("articles")}
            className="min-w-0 lg:sticky lg:top-40 lg:col-span-4 lg:self-start"
          >
            <h2 id={id("articles")} className="text-xl font-semibold tracking-tight">
              Further reading
            </h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: a.slug }}
                    className={`group flex items-start justify-between gap-4 py-4 ${FOCUS_RING}`}
                  >
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug group-hover:text-primary">
                        {a.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                        {a.desc}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Closing CTA + other services */}
      <section aria-labelledby={id("cta")} className="bg-background pb-16 md:pb-24">
        <div className={CONTAINER}>
          <ClosingCta
            id={id("cta")}
            title={page.ctaTitle}
            body={
              r?.ctaBody ?? "Share your brief. We'll agree the scope, delivery and a written quote."
            }
            source={`service_${page.slug}_cta`}
          />

          <nav aria-labelledby={id("other")} className="mt-12 sm:mt-16">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id={id("other")}
                className="text-2xl font-semibold tracking-tight text-foreground"
              >
                {group ? `More ${group.title.toLowerCase()}` : "Other services"}
              </h2>
              <Link
                to="/services"
                className={`inline-flex min-h-11 items-center gap-2 self-start rounded text-sm font-medium text-foreground underline decoration-primary/50 underline-offset-4 transition hover:decoration-primary sm:self-auto ${FOCUS_RING}`}
              >
                See all services
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((s) => {
                const OtherIcon = s.icon;
                return (
                  <li key={s.slug} className="min-w-0">
                    <Link
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className={`group flex min-h-16 items-center gap-3 rounded-2xl border border-border bg-background p-3 text-sm font-medium text-foreground transition hover:border-primary ${FOCUS_RING}`}
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"
                      >
                        <OtherIcon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="min-w-0">{s.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </section>
    </PageShell>
  );
}
