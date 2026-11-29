import { ArrowRight } from "lucide-react";

import { MediaImage } from "@/components/media-image";
import { FloatingContactControls } from "@/components/site-chrome";
import { ThemeToggle } from "@/components/theme-provider";
import logoAsset from "@/assets/pixel2tech-logo.png.asset.json";
import logoDarkAsset from "@/assets/pixel2tech-logo-dark.png.asset.json";
import { SITE } from "@/lib/site-config";
import {
  type Locale,
  type LocalizedPage as Page,
  hasLocalizedPage,
  localizedPath,
  localizedSiblings,
  localizedUI,
} from "@/lib/i18n";

/**
 * A complete translation of one commercial page. The layout mirrors the
 * English pages' order (hero, sections, FAQ, next step) with the site's own
 * type and colour tokens; anything that only exists in English (portfolio,
 * blog, contact form) is labelled as English.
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
    : `${home}#more`;
  const siblings = localizedSiblings(locale, sourcePath);
  const english = <span className="text-muted-foreground">({ui.english})</span>;

  return (
    <div className="localized-site min-h-dvh bg-background text-foreground">
      <a className="skip-link" href="#main-content">
        {page.heading}
      </a>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-8 lg:px-10">
          <a href={home} aria-label="Pixel2Tech" className="flex shrink-0 items-center">
            <MediaImage
              decoding="async"
              width={411}
              height={98}
              src={logoAsset.url}
              alt="Pixel2Tech"
              className="block h-9 w-auto dark:hidden"
            />
            <MediaImage
              decoding="async"
              width={411}
              height={98}
              src={logoDarkAsset.url}
              alt="Pixel2Tech"
              loading="lazy"
              className="hidden h-9 w-auto dark:block"
            />
          </a>
          <nav
            aria-label={ui.home}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium"
          >
            <a href={home} className="hover:text-primary">
              {ui.home}
            </a>
            <a href={services} className="hover:text-primary">
              {ui.services}
            </a>
            <a href="/portfolio" hrefLang="en" className="hidden hover:text-primary sm:inline">
              {ui.portfolio} {english}
            </a>
            <a href="/blog" hrefLang="en" className="hidden hover:text-primary md:inline">
              {ui.blog} {english}
            </a>
            <ThemeToggle />
            <a
              href="/contact"
              hrefLang="en"
              className="inline-flex min-h-10 items-center rounded-full bg-foreground px-4 text-sm font-medium text-background"
            >
              {ui.contact}
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-5 pb-14 pt-14 sm:px-8 sm:pt-20">
            <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {page.heading}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {page.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                hrefLang="en"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground"
              >
                {ui.contact}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <span className="text-sm text-muted-foreground">{ui.englishNote}</span>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {page.sections.map((section) => (
            <section
              key={section.heading}
              className="border-b border-border py-12 last:border-b-0 sm:py-14"
            >
              <h2 className="max-w-3xl text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((text) => (
                <p key={text} className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  {text}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {section.bullets.map((item) => {
                    const split = item.search(/[:：]/);
                    const title = split > 0 && split < 60 ? item.slice(0, split) : "";
                    const text = title ? item.slice(split + 1).trim() : item;
                    return (
                      <li key={item} className="rounded-2xl border border-border bg-card p-5">
                        {title && <p className="font-medium text-foreground">{title}</p>}
                        <p
                          className={
                            title
                              ? "mt-1 text-sm leading-relaxed text-muted-foreground"
                              : "leading-relaxed"
                          }
                        >
                          {text}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          ))}
        </div>

        {page.faqs && page.faqs.length > 0 && (
          <section className="border-t border-border bg-muted/40">
            <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{ui.faq}</h2>
              <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-background">
                {page.faqs.map((faq) => (
                  <details key={faq.q} className="group p-5">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium">
                      {faq.q}
                      <span
                        aria-hidden="true"
                        className="mt-1 text-muted-foreground transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {siblings.length > 0 && (
          <section id="more" className="border-t border-border">
            <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{ui.more}</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {siblings.map((entry) => (
                  <li key={entry.path}>
                    <a
                      href={localizedPath(locale, entry.path)}
                      className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm hover:border-primary hover:text-primary"
                    >
                      {entry.nav}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="border-t border-border bg-foreground text-background">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {ui.ctaTitle}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed opacity-80">{ui.ctaText}</p>
            <a
              href="/contact"
              hrefLang="en"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground"
            >
              {ui.contact}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-5 pb-32 pt-8 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span dir="ltr">© {new Date().getFullYear()} Pixel2Tech</span>
          <a href={`mailto:${SITE.email}`} dir="ltr" className="hover:text-foreground">
            {SITE.email}
          </a>
          <a href="/privacy-policy" hrefLang="en" className="hover:text-foreground">
            Privacy policy {english}
          </a>
          <a href="/terms-and-conditions" hrefLang="en" className="hover:text-foreground">
            Terms {english}
          </a>
        </div>
      </footer>
      <FloatingContactControls />
    </div>
  );
}
