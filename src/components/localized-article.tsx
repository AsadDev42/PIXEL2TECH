import { inline } from "@/components/localized-inline";
import { getPostMeta } from "@/lib/blog-index";
import {
  type Locale,
  type LocalizedPage as Page,
  hasLocalizedPage,
  localizedPath,
  localizedUI,
} from "@/lib/i18n";

/**
 * Body of a translated blog article: the same parts as the English article
 * (takeaways, verdict, sections with definitions, tables, callouts and H3s,
 * FAQ, sources), with the English cover and byline.
 */
export function LocalizedArticle({
  locale,
  sourcePath,
  page,
}: {
  locale: Locale;
  sourcePath: string;
  page: Page;
}) {
  const ui = localizedUI(locale)!;
  const meta = getPostMeta(sourcePath.replace(/^\/blog\//, ""));
  const published = new Intl.DateTimeFormat(locale.code, { dateStyle: "long" }).format(
    new Date(`${page.translatedAt}T12:00:00Z`),
  );
  const t = (text: string) => inline(text, locale);
  const linkFor = (to: string) => (hasLocalizedPage(locale, to) ? localizedPath(locale, to) : to);

  return (
    <article>
      <header className="border-b border-border">
        <div className="mx-auto max-w-3xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          {meta?.tag && <p className="text-sm font-medium text-primary">{meta.tag}</p>}
          <h1 className="mt-3 text-balance text-3xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
            {page.heading}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {meta?.author && <span>{meta.author}</span>}
            <span aria-hidden="true">·</span>
            <span>
              {ui.published} <time dateTime={page.translatedAt}>{published}</time>
            </span>
            <span aria-hidden="true">·</span>
            <a href={sourcePath} hrefLang="en" className="underline underline-offset-4">
              {ui.readEnglish}
            </a>
          </p>
        </div>
        {meta?.img && (
          <div className="mx-auto max-w-4xl px-5 pb-10 sm:px-8">
            <img
              src={meta.img}
              alt={meta.imgAlt ?? ""}
              width={1200}
              height={630}
              className="aspect-[1200/630] w-full rounded-2xl border border-border object-cover"
            />
          </div>
        )}
      </header>

      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
        {page.disclosure && (
          <p className="rounded-xl border border-border bg-muted/50 p-4 text-sm leading-relaxed text-muted-foreground">
            {t(page.disclosure)}
          </p>
        )}

        {page.keyTakeaways && page.keyTakeaways.length > 0 && (
          <aside className="mt-8 rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">{ui.takeaways}</h2>
            <ul className="mt-4 list-disc space-y-2 ps-5 leading-relaxed">
              {page.keyTakeaways.map((item) => (
                <li key={item}>{t(item)}</li>
              ))}
            </ul>
          </aside>
        )}

        {page.quickVerdict && (
          <aside className="mt-8 rounded-2xl border border-primary/40 bg-primary/5 p-6">
            <p className="text-sm font-medium text-primary">
              {page.quickVerdict.label ?? ui.verdict}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{page.quickVerdict.title}</h2>
            <p className="mt-3 leading-relaxed">{t(page.quickVerdict.body)}</p>
            {page.quickVerdict.url && (
              <a
                href={page.quickVerdict.url}
                rel="noopener"
                className="mt-4 inline-flex text-sm font-medium text-primary underline underline-offset-4"
              >
                {page.quickVerdict.urlLabel ?? page.quickVerdict.winner ?? page.quickVerdict.url}
              </a>
            )}
          </aside>
        )}

        {page.sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
              {section.heading}
            </h2>
            {section.definition && (
              <p className="mt-4 border-s-4 border-primary ps-4 font-medium leading-relaxed">
                {t(section.definition)}
              </p>
            )}
            {section.paragraphs?.map((text) => (
              <p key={text} className="mt-4 leading-relaxed text-foreground/90">
                {t(text)}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 ps-5 leading-relaxed">
                {section.bullets.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="mt-6 overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[32rem] text-start text-sm">
                  {section.table.caption && (
                    <caption className="p-3 text-start text-muted-foreground">
                      {section.table.caption}
                    </caption>
                  )}
                  <thead className="bg-muted/60">
                    <tr>
                      {section.table.headers.map((head) => (
                        <th key={head} scope="col" className="p-3 font-medium">
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, r) => (
                      <tr key={r} className="border-t border-border">
                        {row.map((cell, c) => (
                          <td key={c} className="p-3 align-top">
                            {t(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {section.callout && (
              <aside className="mt-6 rounded-xl bg-muted/60 p-5">
                {section.callout.title && <p className="font-medium">{section.callout.title}</p>}
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {t(section.callout.body)}
                </p>
              </aside>
            )}
            {section.image && (
              <figure className="mt-6">
                <img
                  src={section.image.src}
                  alt={section.image.alt}
                  loading="lazy"
                  className="w-full rounded-xl border border-border"
                />
                {section.image.caption && (
                  <figcaption className="mt-2 text-sm text-muted-foreground">
                    {section.image.caption}
                  </figcaption>
                )}
              </figure>
            )}
            {section.video && (
              <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-border">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${section.video.id}`}
                  title={section.video.title ?? section.heading}
                  loading="lazy"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            )}
            {section.subsections?.map((sub) => (
              <div key={sub.heading} className="mt-8">
                <h3 className="text-xl font-semibold leading-snug">{sub.heading}</h3>
                {sub.paragraphs?.map((text) => (
                  <p key={text} className="mt-3 leading-relaxed text-foreground/90">
                    {t(text)}
                  </p>
                ))}
                {sub.bullets && sub.bullets.length > 0 && (
                  <ul className="mt-3 list-disc space-y-2 ps-5 leading-relaxed">
                    {sub.bullets.map((item) => (
                      <li key={item}>{t(item)}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}

        {page.internalLinks && page.internalLinks.length > 0 && (
          <nav aria-label={ui.more} className="mt-12 flex flex-wrap gap-2">
            {page.internalLinks.map((link) => (
              <a
                key={link.to}
                href={linkFor(link.to)}
                className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm hover:border-primary hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {page.sources && page.sources.length > 0 && (
          <section className="mt-12 border-t border-border pt-8">
            <h2 className="text-lg font-semibold">{ui.sources}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {page.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    rel="noopener nofollow"
                    target="_blank"
                    className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
