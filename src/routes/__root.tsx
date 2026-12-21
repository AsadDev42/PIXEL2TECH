import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { use, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { isChunkLoadError, reloadForStaleChunk } from "@/lib/lazy-with-retry";
import { ThemeProvider, THEME_BOOT_SCRIPT } from "@/components/theme-provider";
import { PageShell } from "@/components/site-chrome";
import { SERVICES, SITE, STATS, serviceAnchor } from "@/lib/site-config";
import { SOCIAL_LINKS } from "@/components/social-links";
import { TEAM } from "@/lib/team";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { CookieConsent } from "@/components/cookie-consent";
import { ContentProtection } from "@/components/content-protection";
import { CursorFollower } from "@/components/cursor-follower";
import { bookingHostFromLink } from "@/lib/booking-host";
import { splitLocalePath } from "@/lib/i18n";
import { I18nContext, loadStrings } from "@/lib/i18n/runtime";
import { alternateLinks } from "@/lib/i18n/seo";
import inventory from "@/lib/i18n/inventory.json";

import { Toaster } from "@/components/ui/sonner";

const NOT_FOUND_LINKS = [
  { to: "/services" as const, label: "Services" },
  { to: "/portfolio" as const, label: "Portfolio" },
  { to: "/blog" as const, label: "Blog" },
  { to: "/about" as const, label: "About" },
  { to: "/contact" as const, label: "Contact" },
];

function NotFoundComponent() {
  return (
    <PageShell>
      {/* React 19 hoists these into <head>. */}
      <title>Page not found | Pixel2Tech</title>
      <meta name="robots" content="noindex" />
      <div className="flex min-h-[70dvh] items-center justify-center bg-background px-5 py-16">
        <div className="max-w-lg text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Error 404
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            This page doesn&apos;t exist
          </h1>
          <p className="mt-4 text-[15px] text-muted-foreground">
            The page you&apos;re looking for was moved, renamed, or never existed. Try one of the
            pages below, or head back to the homepage.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:opacity-90"
            >
              Back to homepage
            </Link>
          </div>
          <nav aria-label="Helpful links" className="mt-8 flex flex-wrap justify-center gap-2">
            {NOT_FOUND_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition hover:bg-accent"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </PageShell>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const chunkError = isChunkLoadError(error);
  // A stale tab whose asset hashes no longer exist should silently reload once
  // (rate-limited); if that isn't allowed, fall through to the error page.
  const [reloading, setReloading] = useState(chunkError);

  useEffect(() => {
    if (chunkError && !reloadForStaleChunk()) setReloading(false);
  }, [error, chunkError]);

  if (reloading) {
    return <div className="min-h-screen bg-background" aria-hidden />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-background transition hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-background px-5 text-sm font-semibold text-foreground transition hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // The public URL's language, read by the head localizer and loaders.
  beforeLoad: ({ location }) => ({
    locale: splitLocalePath(new URL(location.publicHref, "https://pixel2tech.com").pathname).locale
      .code,
  }),
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Pixel2Tech" },
      {
        name: "google-site-verification",
        content: "S6ztcxzh9YNUQjvX1iYls3EVoH7JCdpqj684i-0I_rs",
      },
      // Second Search Console property owner (added at the SEO team's request).
      {
        name: "google-site-verification",
        content: "8j1rn0OOtOdJa6O_JjtNzxOG8WtDdtoMVw7r9mK-cqU",
      },
      { property: "og:site_name", content: "Pixel2Tech" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:site", content: "@Pixel2tech" },
    ],
    links: [
      // Exact source URLs only. Filtered/paginated archives have their own
      // canonical and must not advertise the first page as an equivalent.
      ...(() => {
        const leaf = matches[matches.length - 1];
        const path = (leaf?.pathname ?? "/").replace(/\/$/, "") || "/";
        return !splitLocalePath(path).prefixed &&
          inventory.pages.some((entry) => entry.path === path) &&
          Object.keys(leaf?.search ?? {}).length === 0
          ? alternateLinks(path)
          : [];
      })(),
      {
        rel: "stylesheet",
        href: appCss,
      },
      // The blog's RSS feed (src/routes/feed[.]xml.ts), advertised on every
      // page so feed readers and AI crawlers can find it from any entry point.
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: `${SITE.name} Blog`,
        href: `${SITE.url}/feed.xml`,
      },
      { rel: "preconnect", href: "https://images.unsplash.com", crossOrigin: "anonymous" },
      // Self-hosted fonts (see src/styles.css): preload the two latin files every page uses.
      {
        rel: "preload",
        href: "/fonts/manrope-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/sora-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
    scripts: [
      // Clarity + GA4 are loaded on idle from <AnalyticsTracker /> so they never
      // block first paint on mobile.

      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          // The one business entity for the whole site. Pages refer to it by @id.
          "@type": ["Organization", "ProfessionalService"],
          "@id": "https://pixel2tech.com/#organization",
          name: SITE.name,
          description: SITE.shortDescription,
          slogan: SITE.positioning,
          knowsAbout: [...SERVICES],
          url: SITE.url,
          logo: "https://pixel2tech.com/media/ae4a7ff7-7a55-46ec-a545-ecb94ff2d14b/pixel2tech-logo.png",
          image: "https://pixel2tech.com/media/3498a579-8ac4-4a89-a464-1e37e768b3d0/og-image.jpg",
          email: SITE.email,
          telephone: SITE.phoneDisplay,
          priceRange: "$$",
          foundingDate: STATS.foundingYear,
          founder: TEAM.filter((m) => m.founder).map((m) => ({
            "@type": "Person",
            "@id": `${SITE.url}${m.profile}#person`,
            name: m.name,
            jobTitle: m.role,
            url: `${SITE.url}${m.profile}`,
          })),
          address: { "@type": "PostalAddress", ...SITE.address },
          openingHoursSpecification: SITE.openingHours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
          areaServed: SITE.areaServed.map((name) => ({ "@type": "Country", name })),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${SITE.name} services`,
            itemListElement: SERVICES.map((name) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name,
                url: `${SITE.url}/services/${serviceAnchor(name)}`,
              },
            })),
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "sales",
              email: SITE.email,
              telephone: SITE.phoneDisplay,
              areaServed: ["US", "CA", "GB", "ES", "IT"],
              availableLanguage: ["English", "Urdu"],
            },
          ],
          // The same nine official profiles as the footer.
          sameAs: SOCIAL_LINKS.map((link) => link.href),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE.url}/#website`,
          name: "Pixel2Tech",
          url: "https://pixel2tech.com/",
          inLanguage: "en",
          // The same entity as the Organization block above, not a second one.
          publisher: { "@id": `${SITE.url}/#organization` },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  // The router strips the locale prefix internally (see router.tsx), so the
  // language comes from the public URL.
  const publicHref = useRouterState({ select: (state) => state.location.publicHref });
  const { locale } = splitLocalePath(new URL(publicHref, "https://pixel2tech.com").pathname);
  const pagePath = useRouterState({ select: (state) => state.location.pathname });
  const dict = locale.code === "en" ? null : use(loadStrings(locale.code, pagePath));
  return (
    // The inline boot script adds the theme class to <html> before hydration,
    // so attribute differences here are expected.
    <html lang={locale.code} dir={locale.dir as "ltr" | "rtl"} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <I18nContext value={{ code: locale.code, dict }}>{children}</I18nContext>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Remember a team booking link (?with=usama) before the visitor moves to another page.
  useEffect(() => {
    bookingHostFromLink();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AnalyticsTracker />
        <CookieConsent />
        <ContentProtection />

        {/* Honour the OS "reduce motion" setting for every framer-motion animation. */}
        <MotionConfig reducedMotion="user">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </MotionConfig>
        <Toaster position="top-center" richColors closeButton />
        {/* Mounted once here, not per page, so it keeps its position and stays
            visible across client-side navigation. */}
        <CursorFollower />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
