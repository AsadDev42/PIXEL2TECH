import { MediaImage } from "@/components/media-image";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone, Star, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

import { PageShell } from "@/components/site-chrome";
import { LoopSlider } from "@/components/loop-slider";
import { AutoVideo } from "@/components/auto-video";
import { BookCallButton } from "@/components/book-call-button";
import { ContactForm } from "@/components/contact-form";
import { Faq, faqJsonLd } from "@/components/faq";
import { HOME_FAQS } from "@/lib/home-faqs";
import { STATIC_LASTMOD } from "@/lib/sitemap-data";
import { ResponsiveImage } from "@/components/responsive-image";
import { TeamSlider } from "@/components/team-slider";
import { StudioCommitments } from "@/components/studio-commitments";
import { VideoTestimonials } from "@/components/video-testimonials";
import { trackEvent } from "@/lib/analytics";
import { getPostSummariesBySlugs } from "@/lib/blog-index";
import { LinkedText } from "@/components/linked-text";
import {
  heroColumns,
  heroLcpImage,
  heroMobileTiles,
  workItems,
  type HeroMedia,
} from "@/lib/home-media";
import { HomeSelectedWork } from "@/components/home-selected-work";
import { SITE, STATS, serviceAnchor } from "@/lib/site-config";
import { TEAM } from "@/lib/team";

import officeStudioAsset from "@/assets/opt-office-studio-2-800.webp.asset.json";
import founderPortrait from "@/assets/opt-founder-portrait-540.webp.asset.json";
import founderPortrait1080 from "@/assets/opt-founder-portrait-1080.webp.asset.json";
import indVahub from "@/assets/ind-vahub.png.asset.json";
import indSwishtag from "@/assets/ind-swishtag.webp.asset.json";
import indBiscuits from "@/assets/ind-biscuits.webp.asset.json";
import indCave from "@/assets/ind-cave.webp.asset.json";
import indGallop from "@/assets/ind-gallop.webp.asset.json";
import indMixmasters from "@/assets/ind-mixmasters.webp.asset.json";
import indAchhsoft from "@/assets/ind-achhsoft.webp.asset.json";
import indLocks from "@/assets/ind-locks.webp.asset.json";
import indHolloway from "@/assets/ind-holloway.webp.asset.json";
import indCoinmarketfees from "@/assets/ind-coinmarketfees.webp.asset.json";
import indMadluvv from "@/assets/ind-madluvv.png.asset.json";
import indMadluvvWhite from "@/assets/ind-madluvv-white.png.asset.json";

/* ------------------------------------------------------------------------ */
/* Page-wide layout and type scale (one of each, used by every section).    */
/* ------------------------------------------------------------------------ */

const CONTAINER = "mx-auto max-w-7xl px-5 md:px-10";
const SECTION_Y = "py-16 md:py-24";
const H2 = "text-3xl font-bold tracking-tight text-foreground sm:text-4xl";
const LEAD = "mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground";
const EYEBROW = "text-xs font-semibold uppercase tracking-widest text-muted-foreground";
const BTN =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold";
const BTN_PRIMARY = `${BTN} bg-foreground text-background transition-opacity hover:opacity-90`;
const BTN_SECONDARY = `${BTN} border border-border bg-background text-foreground transition-colors hover:bg-muted`;

/* ------------------------------------------------------------------------ */
/* Head: title, meta, one hero preload and JSON-LD.                         */
/* ------------------------------------------------------------------------ */

const OG_IMAGE = "https://pixel2tech.com/media/3498a579-8ac4-4a89-a464-1e37e768b3d0/og-image.jpg";
const TITLE = "Growth Agency to Design, Develop & Grow | Pixel2Tech";
const DESCRIPTION =
  "Pixel2Tech is your growth partner. One full service agency for branding, websites, video, SEO and AI, working with businesses worldwide. Get a fixed quote.";
const SOCIAL_TITLE = "Your Growth Partner to Design, Develop & Grow";
const SOCIAL_DESCRIPTION =
  "Branding, websites, video, SEO and AI from one growth agency. One team and the complete package for businesses worldwide.";

/** Latest insights: US and Europe guides, in display order. */
const INSIGHT_SLUGS = [
  "best-branding-agencies-europe",
  "selling-to-us-customers-website-trust",
  "best-web-design-agencies-europe",
] as const;

const HERO_TILE_SIZES = "(max-width: 479px) 30vw, (max-width: 767px) 144px, 170px";

// The FAQ set lives in src/lib/home-faqs.ts: the homepage renders it, and
// /ai/faq.json mirrors it for AI answer engines — one source, no drift.

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: SOCIAL_TITLE },
      { property: "og:description", content: SOCIAL_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/` },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SOCIAL_TITLE },
      { name: "twitter:description", content: SOCIAL_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: `${SITE.url}/` },
      // The only preload on the page: the first hero tile (phone and desktop).
      {
        rel: "preload",
        as: "image",
        href: heroLcpImage.src,
        imageSrcSet: heroLcpImage.srcSet,
        imageSizes: HERO_TILE_SIZES,
        fetchPriority: "high",
      },
    ],
    scripts: [
      faqJsonLd(HOME_FAQS),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE.url}/#webpage`,
          url: `${SITE.url}/`,
          name: TITLE,
          description: DESCRIPTION,
          inLanguage: "en",
          // The homepage's last significant content change — the same date
          // the sitemap advertises for "/" (STATIC_LASTMOD in sitemap-data).
          dateModified: STATIC_LASTMOD["/"],
          isPartOf: { "@id": `${SITE.url}/#website` },
          about: { "@id": `${SITE.url}/#organization` },
        }),
      },
    ],
  }),
});

/* ------------------------------------------------------------------------ */
/* Hero                                                                      */
/* ------------------------------------------------------------------------ */

function HeroTile({ media, paused }: { media: HeroMedia; paused: boolean }) {
  const box = "aspect-[9/16] w-full overflow-hidden rounded-xl bg-muted lg:rounded-2xl";
  if (media.kind === "video") {
    return (
      <AutoVideo
        title={media.alt}
        src={media.src}
        poster={media.poster}
        paused={paused}
        width={384}
        height={683}
        className={box}
      />
    );
  }
  return (
    <div className={media.shape === "post" ? box.replace("aspect-[9/16]", "aspect-[4/5]") : box}>
      <MediaImage
        src={media.src}
        srcSet={media.srcSet}
        sizes={HERO_TILE_SIZES}
        width={384}
        height={media.shape === "post" ? 480 : 683}
        alt={media.alt}
        loading={media.src === heroLcpImage.src ? "eager" : "lazy"}
        fetchPriority={media.src === heroLcpImage.src ? "high" : "auto"}
        decoding="async"
        draggable={false}
        className="pointer-events-none h-full w-full select-none object-cover"
      />
    </div>
  );
}

function Hero() {
  return (
    <section aria-labelledby="home-hero-title" className="bg-background">
      <div
        className={`${CONTAINER} grid items-center gap-10 py-12 sm:py-16 md:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20`}
      >
        <div className="min-w-0">
          <h1
            id="home-hero-title"
            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl"
          >
            Your Growth Partner to{" "}
            <span className="block text-primary">Design, Develop &amp; Grow.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
            Pixel2Tech is a growth agency that brings branding, websites, video, SEO and AI together
            in one team, so your business gets the complete package in one place.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookCallButton source="home_hero" className={`${BTN_PRIMARY} w-full sm:w-auto`} />
            <Link to="/portfolio" className={`${BTN_SECONDARY} w-full sm:w-auto`}>
              See our work
            </Link>
          </div>
        </div>

        {/* Phones: still tiles only (no video, no animation). Decorative. */}
        <div
          aria-hidden="true"
          className="mx-auto grid w-full max-w-md grid-cols-3 gap-2 md:hidden"
        >
          {heroMobileTiles.map((tile, index) => (
            <div key={tile.src} className="aspect-[3/4] overflow-hidden rounded-xl bg-muted">
              <MediaImage
                src={tile.src}
                srcSet={tile.srcSet}
                sizes={HERO_TILE_SIZES}
                width={384}
                height={512}
                alt={tile.alt}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
                draggable={false}
                className="pointer-events-none h-full w-full select-none object-cover"
              />
            </div>
          ))}
        </div>

        {/* md and up: three slowly looping columns. */}
        <div className="relative hidden w-full md:block">
          <div
            aria-hidden="true"
            className="ml-auto grid h-[440px] w-full max-w-[560px] grid-cols-3 gap-2 lg:h-[520px] lg:gap-3 xl:h-[580px]"
          >
            {heroColumns.map((column, ci) => (
              <LoopSlider
                key={ci}
                axis="y"
                className="h-full"
                direction={ci % 2 === 0 ? "up" : "down"}
                speed={30}
                autoplay
                gapClassName="gap-2 lg:gap-3"
                items={column}
                keyFor={(_m, i) => `${ci}-${i}`}
                renderItem={(media) => <HeroTile media={media} paused={false} />}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Brands                                                                    */

const BRANDS: { name: string; src: string; darkSrc?: string; imageClassName?: string }[] = [
  { name: "MANILAI", src: "/images/clients/manilai.svg" },
  {
    name: "BatchBox",
    src: "/images/clients/batchbox.png",
  },
  {
    name: "Jared Kahn Photography",
    src: "https://images.squarespace-cdn.com/content/v1/6760e0cab3327620cffa0f88/e8914ef7-971a-424f-a9d4-94295e196d45/JaredKahnPhoto_Logo+Handwritten_New_Email+Header.png?format=500w",
  },
  {
    name: "Joulax",
    src: "https://www.joulax.com/cdn/shop/files/logo.png?v=1688911811&width=390",
  },
  {
    name: "SMA7 Shops",
    src: "https://sma7shops.com/cdn/shop/files/SMA7_Shops_Logo_Dark_Transparent-1.png?height=160&v=1791251732",
    imageClassName: "h-10 invert sm:h-12 dark:invert-0",
  },
  { name: "VA Hub PRO", src: indVahub.url },
  { name: "Swishtag", src: indSwishtag.url },
  { name: "Biscuit's Backyard", src: indBiscuits.url },
  { name: "Cave Magazine", src: indCave.url },
  { name: "Gallop", src: indGallop.url },
  { name: "Mix Masters", src: indMixmasters.url },
  { name: "AchhSoft", src: indAchhsoft.url },
  { name: "Locks & Co", src: indLocks.url },
  { name: "Holloway Diamonds", src: indHolloway.url },
  { name: "Coinmarketfees", src: indCoinmarketfees.url },
  { name: "MADLUVV", src: indMadluvv.url, darkSrc: indMadluvvWhite.url },
];

function Brands() {
  return (
    <section aria-labelledby="home-brands-title" className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 text-center md:px-10">
        <h2
          id="home-brands-title"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Brands we&apos;ve worked with
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-[15px]">
          A digital partner to startups and established businesses in e-commerce, beauty, fashion
          and professional services.
        </p>
      </div>
      <LoopSlider
        items={BRANDS}
        keyFor={(b, i) => `${b.name}-${i}`}
        direction="rtl"
        speed={40}
        gapClassName="gap-14 sm:gap-20"
        className="mt-10 sm:mt-12"
        ariaLabel="Brands we've worked with"
        renderItem={(b) => (
          <div className="flex h-10 w-20 shrink-0 items-center justify-center sm:h-12 sm:w-28">
            <MediaImage
              loading="lazy"
              decoding="async"
              src={b.src}
              alt={b.name}
              width={112}
              height={32}
              draggable={false}
              className={`pointer-events-none max-w-full object-contain opacity-80 transition hover:opacity-100 ${b.imageClassName ?? `h-6 sm:h-8 ${b.darkSrc ? "dark:hidden" : "dark:invert"}`}`}
            />
            {b.darkSrc ? (
              <MediaImage
                loading="lazy"
                decoding="async"
                src={b.darkSrc}
                alt={b.name}
                width={112}
                height={32}
                draggable={false}
                className="pointer-events-none hidden h-6 max-w-full object-contain opacity-80 transition hover:opacity-100 sm:h-8 dark:block"
              />
            ) : null}
          </div>
        )}
      />
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* What we make (the nine canonical services)                                */
/* ------------------------------------------------------------------------ */

/** Alt text of each service card (the card's visible title is the link text). */
const SERVICE_ALT: Record<(typeof workItems)[number]["title"], string> = {
  "Website Development": "Website design and development by Pixel2Tech",
  "Branding & Design": "Branding and design by Pixel2Tech",
  "WordPress & Shopify": "WordPress and Shopify stores by Pixel2Tech",
  "Custom Platforms & Apps": "Custom platforms and apps by Pixel2Tech",
  "Automation & CRM": "Automation and CRM by Pixel2Tech",
  "AI Solutions": "AI solutions by Pixel2Tech",
  "SEO & Search Growth": "SEO and search growth by Pixel2Tech",
  "Social Media & Email": "Social media and email by Pixel2Tech",
  "Video Editing & Ads": "Video editing and ads by Pixel2Tech",
};

function WhatWeMake() {
  const navigate = useNavigate();
  return (
    <section aria-labelledby="home-services-title" className={`bg-background ${SECTION_Y}`}>
      <div className={CONTAINER}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 id="home-services-title" className={H2}>
              Everything your business needs to <span className="text-primary">grow</span>
            </h2>
            <p className={LEAD}>
              <LinkedText
                text="Our business growth services cover branding, website design and development, apps, automation, SEO, social and video, all done in-house. Drag to explore."
                links={[
                  { text: "business growth services", to: "/services" },
                  {
                    text: "website design and development",
                    to: "/services/$slug",
                    params: { slug: "website-development" },
                  },
                ]}
              />
            </p>
          </div>
          <Link to="/services" className={`${BTN_SECONDARY} shrink-0 self-start sm:self-auto`}>
            All services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <LoopSlider
        items={workItems}
        keyFor={(w, i) => `${w.title}-${i}`}
        direction="ltr"
        speed={40}
        gapClassName="gap-4 sm:gap-5"
        className="mt-8 sm:mt-10"
        ariaLabel="Everything your business needs to grow"
        onItemClick={(w) =>
          navigate({ to: "/services/$slug", params: { slug: serviceAnchor(w.title) } })
        }
        renderItem={(w) => (
          <div
            data-cursor="expand"
            className="group relative block aspect-[3/4] cursor-pointer w-[240px] shrink-0 overflow-hidden rounded-2xl bg-neutral-900 sm:w-[280px] sm:rounded-3xl lg:w-[320px]"
          >
            {w.video ? (
              <AutoVideo
                src={w.img}
                title={SERVICE_ALT[w.title]}
                poster={w.poster}
                width={640}
                height={853}
                className="pointer-events-none h-full w-full opacity-90 transition duration-700 group-hover:scale-110"
              />
            ) : (
              <MediaImage
                loading="lazy"
                decoding="async"
                src={w.img}
                width={640}
                height={853}
                alt={SERVICE_ALT[w.title]}
                draggable={false}
                className="pointer-events-none h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-110"
              />
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent"
            />
            <Link
              to="/services/$slug"
              params={{ slug: serviceAnchor(w.title) }}
              draggable={false}
              className="absolute inset-x-0 top-0 p-4 text-center text-base font-semibold text-white drop-shadow hover:underline sm:p-5 sm:text-lg"
            >
              {w.title}
            </Link>
          </div>
        )}
      />
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Approach (dark band, founder portrait with floating badges)               */
/* ------------------------------------------------------------------------ */

const portraitPerson = TEAM.find((m) => m.profile === "/asad-farooq");

function FloatingBadge({
  className,
  delay = 0,
  children,
}: {
  className: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
      className={`z-10 items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl shadow-black/20 sm:px-5 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function RatingBadgeContent() {
  return (
    <>
      <Star className="h-5 w-5 shrink-0 fill-yellow-400 text-yellow-400" aria-hidden="true" />
      <div className="text-left">
        <Link
          to="/reviews"
          className="text-sm font-bold text-card-foreground underline-offset-4 hover:underline focus-visible:underline"
        >
          {STATS.rating} client rating
        </Link>
        <div className="text-xs text-muted-foreground">{STATS.clients} happy clients</div>
      </div>
    </>
  );
}

function ProjectsBadgeContent() {
  return (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary">
        <TrendingUp className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
      </span>
      <div className="text-left">
        <div className="text-sm font-bold text-card-foreground">
          {STATS.projects} projects shipped
        </div>
        <div className="text-xs text-muted-foreground">In-house since {STATS.foundingYear}</div>
      </div>
    </>
  );
}

function Approach() {
  return (
    <section
      aria-labelledby="home-approach-title"
      className="bg-neutral-950 text-white dark:bg-background dark:text-foreground"
    >
      <div
        className={`${CONTAINER} grid items-center gap-12 py-16 md:grid-cols-2 md:py-24 lg:py-32`}
      >
        <div className="min-w-0">
          <h2
            id="home-approach-title"
            className="text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl"
          >
            A full service agency, from first design to{" "}
            <span className="text-[#4DA3FF]">growth</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/80 dark:text-muted-foreground">
            One brief covers your brand, website and video. Our designers, developers and editors
            work as one growth agency, so your identity carries through to launch and beyond.
          </p>
          {portraitPerson ? (
            <p className="mt-8 text-sm text-white/70 dark:text-muted-foreground">
              <Link
                to="/asad-farooq"
                className="font-semibold text-white underline underline-offset-4 hover:text-[#4DA3FF] dark:text-foreground"
              >
                {portraitPerson.name}
              </Link>
              , {portraitPerson.role}
            </p>
          ) : null}
        </div>

        <div className="relative mx-auto w-full max-w-[420px] sm:max-w-[480px] lg:max-w-[520px]">
          {/* Floating over the portrait from lg up; on phones they sit below it so the face stays clear. */}
          <FloatingBadge className="absolute -left-8 top-[34%] hidden lg:flex" delay={0.6}>
            <RatingBadgeContent />
          </FloatingBadge>
          <div className="aspect-square w-full overflow-hidden rounded-full lg:mt-10">
            <MediaImage
              loading="lazy"
              decoding="async"
              src={founderPortrait.url}
              srcSet={`${founderPortrait.url} 540w, ${founderPortrait1080.url} 1080w`}
              sizes="(max-width: 640px) 90vw, 520px"
              width={540}
              height={707}
              alt={
                portraitPerson
                  ? `${portraitPerson.name}, Co-Founder and COO of growth agency Pixel2Tech`
                  : ""
              }
              className="h-full w-full object-contain"
            />
          </div>
          <FloatingBadge className="absolute -right-8 top-[68%] hidden lg:flex">
            <ProjectsBadgeContent />
          </FloatingBadge>
          <div className="relative z-10 -mt-8 flex flex-wrap justify-center gap-3 lg:hidden">
            <FloatingBadge className="flex" delay={0.6}>
              <RatingBadgeContent />
            </FloatingBadge>
            <FloatingBadge className="flex">
              <ProjectsBadgeContent />
            </FloatingBadge>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Team and studio                                                           */
/* ------------------------------------------------------------------------ */

function Team() {
  return (
    <section aria-labelledby="home-team-title" className={`bg-background ${SECTION_Y}`}>
      <div
        className={`${CONTAINER} flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between`}
      >
        <div className="max-w-2xl">
          <h2 id="home-team-title" className={H2}>
            Meet the people behind the work
          </h2>
          <p className={LEAD}>
            <LinkedText
              text="The designers, developers and video editors behind your growth, all in-house."
              links={[{ text: "designers, developers and video editors", to: "/our-people" }]}
            />
          </p>
        </div>
        <Link to="/about" className={`${BTN_SECONDARY} shrink-0 self-start sm:self-auto`}>
          About the team
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <TeamSlider className="mt-10 sm:mt-12" />
    </section>
  );
}

const STUDIO_FACTS = [
  { label: "Projects shipped", value: STATS.projects },
  { label: "Founded", value: STATS.foundingYear },
];

function Studio() {
  return (
    <section aria-labelledby="home-studio-title" className={`bg-muted ${SECTION_Y}`}>
      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <figure>
          <MediaImage
            src={officeStudioAsset.url}
            alt="Pixel2Tech growth agency team at work in Lahore"
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Our team in {SITE.location}
          </figcaption>
        </figure>

        <div className="min-w-0">
          <h2 id="home-studio-title" className={H2}>
            One team. One growth partner. {STATS.projects} projects.
          </h2>
          <p className={LEAD}>
            <LinkedText
              text="Our team works side by side in Lahore as a business growth agency for clients across the US, UK and Europe. We work with you through email, WhatsApp and Google Meet."
              links={[{ text: "Our team", to: "/about" }]}
            />
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {STUDIO_FACTS.map((f) => (
              <div
                key={f.label}
                // column-reverse + justify-end: value on top, and every card top-aligned.
                className="flex flex-col-reverse justify-end rounded-2xl border border-border bg-background p-3 sm:p-5"
              >
                <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{f.label}</dt>
                <dd className="text-xl font-bold text-foreground sm:text-3xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Latest insights                                                           */
/* ------------------------------------------------------------------------ */

function Insights() {
  const posts = getPostSummariesBySlugs(INSIGHT_SLUGS);
  return (
    <section aria-labelledby="home-insights-title" className={`bg-background ${SECTION_Y}`}>
      <div className={CONTAINER}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 id="home-insights-title" className={H2}>
              Latest insights
            </h2>
            <p className={LEAD}>
              Practical ideas to help grow your business, from our work on branding, websites,
              search and automation.
            </p>
          </div>
          <Link to="/blog" className={`${BTN_SECONDARY} shrink-0 self-start sm:self-auto`}>
            All articles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            // The newest post spans both columns on tablets so the grid has no gap.
            <li key={p.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : undefined}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-muted">
                <div className="relative aspect-[40/21] overflow-hidden bg-muted">
                  <ResponsiveImage
                    src={p.img}
                    alt={p.imgAlt || p.title}
                    sizes={
                      i === 0
                        ? "(min-width: 1024px) 400px, 100vw"
                        : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    }
                    width={800}
                    height={500}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>{p.tag}</span>
                    <time dateTime={p.dateISO}>{p.date}</time>
                  </p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground">
                    <Link
                      to="/blog/$slug"
                      params={{ slug: p.slug }}
                      className="after:absolute after:inset-0 after:rounded-2xl"
                    >
                      {p.title}
                    </Link>
                  </h3>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* FAQ and contact                                                           */
/* ------------------------------------------------------------------------ */

function HomeFaq() {
  return (
    <section aria-labelledby="home-faq-title" className={`bg-muted ${SECTION_Y}`}>
      <div className={`${CONTAINER} grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
        <div>
          <h2 id="home-faq-title" className={H2}>
            Frequently asked questions
          </h2>
          <p className={LEAD}>Timelines, pricing and how a project starts.</p>
        </div>
        <Faq items={HOME_FAQS} headings />
      </div>
    </section>
  );
}

function HomeContact() {
  const contactLink =
    "inline-flex min-h-11 items-center gap-3 font-medium text-foreground hover:text-primary";
  return (
    <section aria-labelledby="home-contact-title" className={`bg-background ${SECTION_Y}`}>
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16`}>
        <div className="min-w-0">
          <h2 id="home-contact-title" className={H2}>
            Start a project with us
          </h2>
          <p className={LEAD}>Tell us what you need. We reply within one business day.</p>
          <ul className="mt-8 space-y-2 text-base">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                onClick={() => trackEvent("email_click", { location: "home_contact" })}
                className={contactLink}
              >
                <Mail className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${SITE.phoneE164}`}
                onClick={() => trackEvent("phone_click", { location: "home_contact" })}
                className={contactLink}
              >
                <Phone className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3 text-muted-foreground">
              <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
              {SITE.locationLine}
            </li>
          </ul>
          <div className="mt-8 border-t border-border pt-8">
            <p className="text-sm text-muted-foreground">Prefer to talk it through?</p>
            <BookCallButton
              source="home_contact"
              className={`${BTN_SECONDARY} mt-4 w-full sm:w-auto`}
            />
          </div>
        </div>

        <div className="min-w-0 rounded-3xl bg-muted p-5 sm:p-8">
          <ContactForm source="home" />
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Brands />
      <WhatWeMake />
      <HomeSelectedWork />
      <Approach />
      <VideoTestimonials className="bg-muted" />
      <StudioCommitments />
      <Team />
      <Studio />
      <Insights />
      <HomeFaq />
      <HomeContact />
    </PageShell>
  );
}
