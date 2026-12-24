import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, MessageCircle } from "lucide-react";
import { BookCallButton } from "@/components/book-call-button";
import { Faq } from "@/components/faq";
import { LandingLinks } from "@/components/landing-extras";
import { LinkedText, TEXT_LINK } from "@/components/linked-text";
import { MediaImage } from "@/components/media-image";
import { StudioPage } from "@/components/studio-page";
import { WhiteLabelLeadForm } from "@/components/white-label-lead-form";
import { trackEvent } from "@/lib/analytics";
import { ALL_ITEMS } from "@/lib/portfolio-data";
import { SITE } from "@/lib/site-config";
import {
  TERMS_NOTE,
  whiteLabelFaqs,
  type Card,
  type Picture,
  type Section,
  type WhiteLabelPageData,
} from "@/lib/white-label-pages";

const RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const SECTION = "border-t border-border py-12 md:py-16";
const WRAP = "mx-auto max-w-7xl px-5 md:px-10";
const H2 = "max-w-3xl text-2xl font-bold tracking-tight sm:text-3xl";
const INTRO = "mt-4 max-w-3xl leading-relaxed text-muted-foreground";
const PRIMARY = `inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-background transition hover:opacity-90 ${RING}`;
const SECONDARY = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground transition hover:bg-muted ${RING}`;

const COLUMNS = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
} as const;

function Frame({ picture, className = "" }: { picture: Picture; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-muted ${className}`}>
      <MediaImage
        src={picture.src}
        alt={picture.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

/** The buttons under the intro and at the end of the page. */
function Actions({ page, besideForm = false }: { page: WhiteLabelPageData; besideForm?: boolean }) {
  const agency = page.path === "/white-label-agency";
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <BookCallButton source={page.path.slice(1)} className={PRIMARY}>
        Book a partner call
      </BookCallButton>
      {agency ? (
        <>
          {/* Beside the form its own button sends the brief. */}
          {!besideForm && (
            <a href="#brief" className={SECONDARY}>
              Send a project brief <ArrowRight size={16} aria-hidden="true" />
            </a>
          )}
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "white_label_agency" })}
            className={SECONDARY}
          >
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp
          </a>
        </>
      ) : (
        <Link to="/contact" className={SECONDARY}>
          Send a project brief <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function Breadcrumbs({ page }: { page: WhiteLabelPageData }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <li>
          <Link to="/" className={`rounded-sm hover:text-foreground ${RING}`}>
            Home
          </Link>
        </li>
        {page.crumbs.map((crumb) => (
          <li key={crumb.to} className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            {crumb.to === page.path ? (
              <span aria-current="page" className="text-foreground">
                {crumb.name}
              </span>
            ) : (
              <Link to={crumb.to} className={`rounded-sm hover:text-foreground ${RING}`}>
                {crumb.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function CardHeading({ card }: { card: Card }) {
  const link = `rounded-sm underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground ${RING}`;
  if (!card.titleLink) return card.title;
  return typeof card.titleLink === "string" ? (
    <Link to={card.titleLink} className={link}>
      {card.title}
    </Link>
  ) : (
    <Link to="/services/$slug" params={{ slug: card.titleLink.service }} className={link}>
      {card.title}
    </Link>
  );
}

function Cards({ section }: { section: Extract<Section, { kind: "cards" }> }) {
  return (
    <section className={SECTION}>
      <h2 className={H2}>{section.heading}</h2>
      {section.intro && <p className={INTRO}>{section.intro}</p>}
      {section.image && <Frame picture={section.image} className="mt-8 aspect-[4/3] max-w-2xl" />}
      <ul className={`mt-8 grid gap-4 ${COLUMNS[section.columns]}`}>
        {section.items.map((card, index) => {
          const own = section.highlightLast && index === section.items.length - 1;
          return (
            <li
              key={card.title}
              className={`flex min-w-0 flex-col rounded-2xl border p-6 ${
                own ? "border-primary bg-primary/5" : "border-border bg-muted/30"
              }`}
            >
              {card.image && <Frame picture={card.image} className="mb-6 aspect-[4/3]" />}
              {section.numbered && (
                <p
                  aria-hidden="true"
                  className="mb-6 text-xs font-semibold tracking-widest text-primary"
                >
                  0{index + 1}
                </p>
              )}
              <h3 className="text-lg font-semibold">
                <CardHeading card={card} />
              </h3>
              {card.body && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {card.bodyLinks ? (
                    <LinkedText text={card.body} links={card.bodyLinks} />
                  ) : (
                    card.body
                  )}
                </p>
              )}
              {card.link && (
                <p className="mt-auto pt-6 text-sm">
                  <Link to={card.link.to} className={TEXT_LINK}>
                    {card.link.label}
                  </Link>
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Work({ section }: { section: Extract<Section, { kind: "work" }> }) {
  return (
    <section id="work" className={`scroll-mt-24 ${SECTION}`}>
      <h2 className={H2}>{section.heading}</h2>
      {section.intro && <p className={INTRO}>{section.intro}</p>}
      <ul
        className={`mt-8 grid gap-6 ${section.projects.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}
      >
        {section.projects.map((project) => {
          const item = ALL_ITEMS.find((entry) => entry.slug === project.slug);
          if (!item) return null;
          return (
            <li key={project.slug} className="min-w-0">
              <Link
                to="/portfolio/$slug"
                params={{ slug: project.slug }}
                className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background transition hover:border-primary ${RING}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <MediaImage
                    src={item.store?.desktop[0] ?? item.img}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  {section.label && (
                    <p className="text-xs text-muted-foreground">{section.label}</p>
                  )}
                  <h3 className="mt-2 text-xl font-bold leading-snug">{project.title}</h3>
                  {project.body && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.body}
                    </p>
                  )}
                  <span className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold">
                    View project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      {section.more && (
        <p className="mt-8">
          {section.more.href === "/portfolio" ? (
            <Link to="/portfolio" className={SECONDARY}>
              {section.more.label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <Link to="/portfolio" search={{ work: "agency-partner" }} className={SECONDARY}>
              {section.more.label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </p>
      )}
    </section>
  );
}

function PageSection({ page, section }: { page: WhiteLabelPageData; section: Section }) {
  switch (section.kind) {
    case "cards":
      return <Cards section={section} />;
    case "work":
      return <Work section={section} />;
    case "bullets":
      return (
        <section className={SECTION}>
          <h2 className={H2}>{section.heading}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {section.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 rounded-2xl border border-border p-6">
                <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0 leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </section>
      );
    case "text":
      return (
        <section className={`${SECTION} grid gap-8 lg:grid-cols-2 lg:items-center`}>
          <div>
            <h2 className={H2}>{section.heading}</h2>
            <p className={INTRO}>{section.body}</p>
          </div>
          <Frame picture={section.image} className="aspect-[4/3]" />
        </section>
      );
    case "pricing":
      return (
        <section className={SECTION}>
          <h2 className={H2}>{section.heading}</h2>
          <p className={INTRO}>{section.intro}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {section.items.map((item) => (
              <li key={item.title} className="rounded-2xl border border-border bg-muted/30 p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            <LinkedText text={TERMS_NOTE.text} links={TERMS_NOTE.links} />
          </p>
        </section>
      );
    case "faq":
      return (
        <section className={SECTION}>
          <h2 className={H2}>{section.heading}</h2>
          <Faq
            headings
            className="mt-8"
            items={whiteLabelFaqs(page).map((item) =>
              section.more?.question === item.q ? { ...item, more: section.more } : item,
            )}
          />
        </section>
      );
  }
}

export function WhiteLabelPage({ page }: { page: WhiteLabelPageData }) {
  const agency = page.path === "/white-label-agency";
  return (
    <StudioPage>
      <div className={`${WRAP} pt-8`}>
        <Breadcrumbs page={page} />
      </div>

      <section className={`${WRAP} grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:items-center`}>
        <div className="min-w-0 lg:col-span-7">
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {page.lead}
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed">{page.definition}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">A good fit for:</strong> {page.fit}
          </p>
          <Actions page={page} />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted">
            <MediaImage
              src={page.hero.src}
              alt={page.hero.alt}
              fetchPriority="high"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <div className={WRAP}>
        {page.sections.map((section) => (
          <PageSection key={section.heading} page={page} section={section} />
        ))}

        <section id="brief" className={`scroll-mt-24 ${SECTION}`}>
          <div className={agency ? "grid gap-10 lg:grid-cols-2" : ""}>
            <div>
              <h2 className={H2}>{page.cta.title}</h2>
              <p className={INTRO}>{page.cta.body}</p>
              <Actions page={page} besideForm={agency} />
            </div>
            {agency && (
              <div className="rounded-2xl border border-border bg-muted/30 p-6">
                <WhiteLabelLeadForm />
              </div>
            )}
          </div>
        </section>

        {page.related && <LandingLinks heading="More for agencies" links={page.related} />}
      </div>
    </StudioPage>
  );
}
