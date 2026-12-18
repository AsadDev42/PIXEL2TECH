import { MediaImage } from "@/components/media-image";
import { ClosingCta } from "@/components/closing-cta";
import { Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site-chrome";
import { BookCallButton } from "@/components/book-call-button";
import { Faq } from "@/components/faq";
import { TeamSlider } from "@/components/team-slider";
import { AboutWhySection } from "@/components/about-why-section";
import { STATS } from "@/lib/site-config";
import { TEAM } from "@/lib/team";
import { faqsFromPageSchema, refreshedHead, type PageSchema } from "@/lib/page-refresh";
import aboutSchema from "@/lib/page-schemas/about.json";
import officeImg from "@/assets/office.webp.asset.json";

const SCHEMA = aboutSchema as PageSchema;
const TITLE = "Design and Development Agency in Lahore | About Pixel2Tech";
const DESCRIPTION =
  "Pixel2Tech is a design and development agency in Lahore. One in house team for brand, web, video and automation, working with clients worldwide.";

/** People with a profile page are the founders (same rule as the root Organization schema). */
const FOUNDERS = TEAM.filter((m) => m.founder);

type Photo = { src: string; alt: string; aspect: string };

/** Hero collage: two staggered columns of two photos each. */
const HERO_COLUMNS: Photo[][] = [0, 1].map((column) =>
  TEAM.slice(0, 4)
    .filter((_, index) => index % 2 === column)
    .map((member, index) => ({
      src: member.img,
      alt: member.photoAlt,
      aspect: index === column ? "aspect-[3/4]" : "aspect-square",
    })),
);

const HERO_STATS = [
  { value: STATS.projects, label: "Projects delivered" },
  { value: STATS.clients, label: "Clients" },
];

const ABOUT_FAQS = faqsFromPageSchema(SCHEMA);

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    refreshedHead({
      path: "/about",
      title: TITLE,
      description: DESCRIPTION,
      ogTitle: "About Pixel2Tech: Design and Development Agency in Lahore",
      ogDescription:
        "One in house team for brand, web, video and automation. 140+ projects for clients in the US, UK, Canada and Europe since 2023.",
      ogImageAlt: "Pixel2Tech design and development agency team in Lahore",
      schema: SCHEMA,
    }),
});

const PROOF = [
  {
    to: "/reviews",
    title: "Client reviews",
    body: "Watch client video testimonials and read what clients say about working with us.",
  },
  {
    to: "/our-people",
    title: "Our people",
    body: "See who designs, builds and edits your project, and how the team works together.",
  },
  {
    to: "/trust-center",
    title: "Trust center",
    body: "Read how we handle file ownership, confidentiality, client data and payments.",
  },
  {
    to: "/portfolio",
    title: "Portfolio",
    body: "Browse published projects across branding, web, video and automation.",
  },
] as const;

const EYEBROW = "text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground";
const H2 =
  "text-2xl font-bold leading-tight tracking-tight text-balance text-foreground sm:text-3xl lg:text-4xl";
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const INLINE_LINK =
  "font-semibold text-foreground underline decoration-primary/50 underline-offset-4 transition hover:decoration-primary";

function AboutPage() {
  return (
    <PageShell>
      {/* Hero */}
      <section aria-labelledby="about-title" className="bg-background py-12 md:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:gap-12 md:px-10 lg:gap-16">
          <div className="min-w-0">
            <p className={EYEBROW}>About Pixel2Tech</p>
            <h1
              id="about-title"
              className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl xl:text-[56px]"
            >
              A design and development agency for{" "}
              <span className="text-primary">brand, web, video</span> and automation
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Designers, developers, video editors and an automation lead, working from Lahore with
              clients worldwide, including the US, UK, Canada and Europe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BookCallButton
                source="about_hero"
                className={`inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-background transition hover:opacity-90 ${FOCUS_RING}`}
              />
              <Link
                to="/portfolio"
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground transition hover:bg-muted ${FOCUS_RING}`}
              >
                See our work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Rated{" "}
              <Link to="/reviews" className={INLINE_LINK}>
                {STATS.rating} by clients
              </Link>
            </p>
            <dl className="mt-6 grid max-w-xs grid-cols-2 gap-4 border-t border-border pt-6 sm:gap-6">
              {HERO_STATS.map((s) => (
                <div key={s.label} className="flex min-w-0 flex-col-reverse">
                  <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
                  <dd className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
            {HERO_COLUMNS.map((column, c) => (
              <div key={c} className={`space-y-3 sm:space-y-4 ${c === 1 ? "pt-8 sm:pt-12" : ""}`}>
                {column.map((photo, p) => (
                  <div
                    key={photo.src}
                    className={`${photo.aspect} overflow-hidden rounded-2xl bg-muted sm:rounded-3xl`}
                  >
                    {/* Above the fold on desktop: load right away instead of lazily. */}
                    <MediaImage
                      loading="eager"
                      decoding="async"
                      fetchPriority={c === 0 && p === 0 ? "high" : "auto"}
                      src={photo.src}
                      width={600}
                      height={photo.aspect === "aspect-square" ? 600 : 800}
                      sizes="(min-width: 1280px) 290px, (min-width: 768px) 25vw, 50vw"
                      alt={photo.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section aria-labelledby="about-story-title" className="bg-muted py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-12 md:px-10 lg:gap-16">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-background sm:rounded-3xl">
            <MediaImage
              loading="lazy"
              decoding="async"
              src={officeImg.url}
              alt="Pixel2Tech team working at the Lahore office"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className={EYEBROW}>Who we are</p>
            <h2 id="about-story-title" className={`mt-4 ${H2}`}>
              Designers, developers and editors on one in house team
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {FOUNDERS.map((m, i) => (
                <Fragment key={m.name}>
                  {i > 0 && " and "}
                  {m.profile ? (
                    <Link to={m.profile} className={INLINE_LINK}>
                      {m.name}
                    </Link>
                  ) : (
                    m.name
                  )}
                </Fragment>
              ))}{" "}
              started Pixel2Tech in {STATS.foundingYear}. Today the team designs brands, builds
              websites and apps, edits video and automates the busywork behind them.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              You can bring us one job, like a logo, a Shopify store or a set of ad edits. Because
              design, web, video and automation sit with the same team, the next job doesn&apos;t
              have to go to someone new.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="about-team-title" className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-2xl">
            <p className={EYEBROW}>Our team</p>
            <h2 id="about-team-title" className={`mt-4 scroll-mt-28 ${H2}`}>
              Meet the people you&apos;ll work with
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Everyone is on the in house team, and each person focuses on one craft, from brand
              design and web development to video editing and automation.{" "}
              <Link to="/our-people" className={INLINE_LINK}>
                See who does what on your project
              </Link>
              .
            </p>
          </div>
        </div>
        <TeamSlider />
      </section>

      <AboutWhySection />

      {/* Proof: where to check the work before hiring */}
      <section aria-labelledby="about-proof-title" className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-2xl">
            <p className={EYEBROW}>Proof</p>
            <h2 id="about-proof-title" className={`mt-4 ${H2}`}>
              See the proof before you hire us
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF.map(({ to, title, body }) => (
              <li key={to} className="min-w-0">
                <Link
                  to={to}
                  className={`group flex h-full flex-col rounded-3xl border border-border bg-background p-6 transition hover:border-primary ${FOCUS_RING}`}
                >
                  <h3 className="text-xl font-semibold leading-snug tracking-tight">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                  <ArrowUpRight
                    className="mt-auto h-5 w-5 pt-6 text-muted-foreground transition group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ: team and company questions only (buyer questions live on Home, scope on Services) */}
      <section aria-labelledby="about-faq-title" className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <h2 id="about-faq-title" className={`text-center ${H2}`}>
            Questions about Pixel2Tech
          </h2>
          <Faq items={ABOUT_FAQS} headings className="mt-8 sm:mt-10" />
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="about-cta-title" className="bg-background pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <ClosingCta
            id="about-cta-title"
            title="Want this team on"
            highlight="your project?"
            body="Tell us what you're planning. We reply within one business day, or you can book a call and talk it through."
            source="about_cta"
          />
        </div>
      </section>
    </PageShell>
  );
}
