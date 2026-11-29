import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";

import { BookCallButton } from "@/components/book-call-button";
import { ClosingCta } from "@/components/closing-cta";
import { LocalizedArticle } from "@/components/localized-article";
import { inline } from "@/components/localized-inline";
import { MediaImage } from "@/components/media-image";
import { ServiceVisual } from "@/components/service-visual";
import { StudioPage } from "@/components/studio-page";
import {
  type Locale,
  type LocalizedPage as Page,
  hasLocalizedPage,
  localizedNav,
  localizedPath,
  localizedSiblings,
  localizedUI,
} from "@/lib/i18n";
import { getItemBySlug, imageSrcSet } from "@/lib/portfolio-data";
import type { ServiceTitle } from "@/lib/service-pages";
import { getAnyServicePage } from "@/lib/specialist-services";

// Same type scale and spacing as the English service pages.
const EYEBROW = "text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground";
const H2 =
  "text-3xl font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl";
const LEAD = "mt-4 text-base leading-relaxed text-muted-foreground";
const BODY = "text-[15px] leading-relaxed text-muted-foreground";
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const CONTAINER = "mx-auto max-w-7xl px-5 md:px-10";
const SECTION = "scroll-mt-32 py-16 md:py-24";

/** Which service illustration a non-service page borrows for its hero. */
const VISUAL_FOR: Record<string, ServiceTitle> = {
  "/outsource-video-editing": "Video Editing & Ads",
  "/wedding-video-editing-services": "Video Editing & Ads",
  "/website-redesign-services": "Website Development",
  "/white-label-web-development": "Website Development",
  "/shopify-development-agency": "WordPress & Shopify",
  "/industries/beauty-and-ecommerce": "WordPress & Shopify",
};

function HeroVisual({ sourcePath }: { sourcePath: string }) {
  const slug = sourcePath.startsWith("/services/") ? sourcePath.slice(10) : "";
  const found = slug ? getAnyServicePage(slug) : undefined;
  if (found?.kind === "core") return <ServiceVisual title={found.page.title} priority />;
  const work = found?.page.work.map((w) => getItemBySlug(w.slug)).find(Boolean);
  if (work) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-border bg-background">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <MediaImage
            src={work.img}
            srcSet={imageSrcSet(work.img)}
            sizes="(min-width: 1024px) 480px, 100vw"
            alt={work.title}
            width={960}
            height={600}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          {work.title}
        </figcaption>
      </figure>
    );
  }
  return <ServiceVisual title={VISUAL_FOR[sourcePath] ?? "Branding & Design"} priority />;
}

/** "Title: text" bullets become a numbered heading and description, like deliverables. */
function splitBullet(item: string) {
  const at = item.search(/[:：]/);
  if (at > 0 && at < 70)
    return { title: item.slice(0, at).trim(), text: item.slice(at + 1).trim() };
  return { title: "", text: item };
}

function FaqList({ page, locale }: { page: Page; locale: Locale }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {page.faqs!.map((faq) => (
        <details key={faq.q} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-start text-base font-medium text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
            {faq.q}
            <span
              aria-hidden="true"
              className="text-muted-foreground transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="pb-5 pe-8 text-[15px] leading-relaxed text-muted-foreground">
            {inline(faq.a, locale)}
          </p>
        </details>
      ))}
    </div>
  );
}

/**
 * A complete translation inside the same shell, header, footer and section
 * styles as the English pages, so switching language changes the words, not
 * the layout.
 */
export function LocalizedPage({
  locale,
  sourcePath,
  page,
}: {
  locale: Locale;
  sourcePath: string;
  page: Page;
}) {
  const ui = localizedUI(locale)!;
  const home = localizedPath(locale, "/");
  const services = hasLocalizedPage(locale, "/services")
    ? localizedPath(locale, "/services")
    : "/services";
  const siblings = localizedSiblings(locale, sourcePath);
  const article = page.kind === "article";
  const anchor = (i: number) => `sec-${i + 1}`;
  const hasFaqs = Boolean(page.faqs?.length);

  return (
    <StudioPage>
      {article ? (
        <LocalizedArticle locale={locale} sourcePath={sourcePath} page={page} />
      ) : (
        <>
          <section className="bg-background pb-12 pt-8 md:pb-16 md:pt-12">
            <div className={CONTAINER}>
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
                  <li>
                    <a
                      href={home}
                      className={`inline-flex min-h-10 items-center rounded hover:text-foreground ${FOCUS_RING}`}
                    >
                      {ui.home}
                    </a>
                  </li>
                  {sourcePath !== "/" && sourcePath !== "/services" && (
                    <>
                      <li aria-hidden="true">
                        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                      </li>
                      <li>
                        <a
                          href={services}
                          className={`inline-flex min-h-10 items-center rounded hover:text-foreground ${FOCUS_RING}`}
                        >
                          {ui.services}
                        </a>
                      </li>
                    </>
                  )}
                  {sourcePath !== "/" && (
                    <>
                      <li aria-hidden="true">
                        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                      </li>
                      <li aria-current="page" className="font-medium text-foreground">
                        {localizedNav(locale, sourcePath) ?? page.nav}
                      </li>
                    </>
                  )}
                </ol>
              </nav>

              <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-16">
                <div className="min-w-0 lg:col-span-6">
                  <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl xl:text-6xl">
                    {page.heading}
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                    {page.intro}
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <BookCallButton
                      source={`i18n_${locale.code}_hero`}
                      className={`inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition hover:opacity-90 ${FOCUS_RING}`}
                    />
                    <a
                      href="/contact"
                      hrefLang="en"
                      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-medium text-foreground transition hover:bg-muted ${FOCUS_RING}`}
                    >
                      {ui.contact}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">{ui.englishNote}</p>
                </div>
                <div className="min-w-0 lg:col-span-6">
                  <HeroVisual sourcePath={sourcePath} />
                </div>
              </div>
            </div>
          </section>

          {page.sections.length > 2 && (
            <nav
              aria-label={page.nav}
              className="sticky top-[61px] z-30 border-y border-border bg-background/95 backdrop-blur sm:top-[73px]"
            >
              <ul
                className={`${CONTAINER} flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
              >
                {page.sections.slice(0, 6).map((section, i) => (
                  <li key={section.heading} className="shrink-0">
                    <a
                      href={`#${anchor(i)}`}
                      className={`inline-flex min-h-12 max-w-[16rem] items-center truncate whitespace-nowrap rounded px-3 text-sm font-medium text-muted-foreground transition hover:text-foreground ${FOCUS_RING}`}
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                {hasFaqs && (
                  <li className="shrink-0">
                    <a
                      href="#faq"
                      className={`inline-flex min-h-12 items-center whitespace-nowrap rounded px-3 text-sm font-medium text-muted-foreground transition hover:text-foreground ${FOCUS_RING}`}
                    >
                      {ui.faq}
                    </a>
                  </li>
                )}
              </ul>
            </nav>
          )}

          {page.sections.map((section, i) => (
            <section
              key={section.heading}
              id={anchor(i)}
              className={`${SECTION} ${i % 2 === 1 ? "bg-muted/30" : ""}`}
            >
              <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
                <div className="lg:sticky lg:top-40 lg:col-span-4 lg:self-start">
                  <p className={EYEBROW}>{String(i + 1).padStart(2, "0")}</p>
                  <h2 className={`mt-4 ${H2}`}>{section.heading}</h2>
                  {section.bullets?.length
                    ? section.paragraphs?.map((text) => (
                        <p key={text} className={LEAD}>
                          {inline(text, locale)}
                        </p>
                      ))
                    : null}
                </div>
                <div className="min-w-0 lg:col-span-8">
                  {!section.bullets?.length &&
                    section.paragraphs?.map((text) => (
                      <p key={text} className="mb-5 text-lg leading-relaxed text-muted-foreground">
                        {inline(text, locale)}
                      </p>
                    ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ol className="grid gap-x-10 sm:grid-cols-2">
                      {section.bullets.map((item, n) => {
                        const { title, text } = splitBullet(item);
                        return (
                          <li key={item} className="min-w-0 border-t border-border pb-8 pt-6">
                            <span
                              aria-hidden="true"
                              className="text-sm font-medium tabular-nums text-primary"
                            >
                              {String(n + 1).padStart(2, "0")}
                            </span>
                            {title && (
                              <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight">
                                {title}
                              </h3>
                            )}
                            <p className={`mt-2 ${BODY}`}>{inline(text, locale)}</p>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </div>
              </div>
            </section>
          ))}

          {hasFaqs && (
            <section id="faq" className={SECTION}>
              <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
                <div className="lg:col-span-4">
                  <h2 className={H2}>{ui.faq}</h2>
                </div>
                <div className="lg:col-span-8">
                  <FaqList page={page} locale={locale} />
                </div>
              </div>
            </section>
          )}
        </>
      )}

      <section className="bg-background pb-16 md:pb-24">
        <div className={CONTAINER}>
          {article && hasFaqs && (
            <div className="mx-auto mb-16 max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight">{ui.faq}</h2>
              <div className="mt-6">
                <FaqList page={page} locale={locale} />
              </div>
            </div>
          )}

          <ClosingCta
            id="localized-cta"
            title={page.cta?.title ?? ui.ctaTitle}
            body={page.cta?.body ?? ui.ctaText}
            source={`i18n_${locale.code}_cta`}
          />

          {siblings.length > 0 && (
            <nav aria-labelledby="localized-more" className="mt-12 sm:mt-16">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="localized-more"
                  className="text-2xl font-semibold tracking-tight text-foreground"
                >
                  {article ? ui.articles : ui.more}
                </h2>
                {!article && (
                  <a
                    href={services}
                    className={`inline-flex min-h-11 items-center gap-2 self-start rounded text-sm font-medium text-foreground underline decoration-primary/50 underline-offset-4 transition hover:decoration-primary sm:self-auto ${FOCUS_RING}`}
                  >
                    {ui.services}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {siblings.slice(0, 12).map((entry) => (
                  <li key={entry.path} className="min-w-0">
                    <a
                      href={localizedPath(locale, entry.path)}
                      className={`flex min-h-16 items-center rounded-2xl border border-border bg-background p-4 text-sm font-medium text-foreground transition hover:border-primary ${FOCUS_RING}`}
                    >
                      {entry.nav}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </StudioPage>
  );
}
