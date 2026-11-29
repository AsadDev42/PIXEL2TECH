import { SITE } from "@/lib/site-config";
import {
  type Locale,
  type LocalizedPage,
  isTranslationIndexable,
  localizedPath,
  pageAlternates,
} from "./index";

const OG_LOCALES: Record<string, string> = {
  en: "en_US",
  es: "es_ES",
  de: "de_DE",
  fr: "fr_FR",
  it: "it_IT",
  nl: "nl_NL",
  ja: "ja_JP",
  "zh-HK": "zh_HK",
};

export function alternateLinks(sourcePath: string) {
  return pageAlternates(sourcePath).map((alternate) => ({
    rel: "alternate",
    hrefLang: alternate.code,
    href: `${SITE.url}${alternate.path}`,
  }));
}

export function localizedHead(locale: Locale, sourcePath: string, page: LocalizedPage) {
  const url = `${SITE.url}${localizedPath(locale, sourcePath)}`;
  const ready = isTranslationIndexable(locale, sourcePath);
  const image = `${SITE.url}/media/3498a579-8ac4-4a89-a464-1e37e768b3d0/og-image.jpg`;
  return {
    meta: [
      { title: `${page.title} | Pixel2Tech` },
      { name: "description", content: page.description },
      { name: "robots", content: ready ? "index, follow" : "noindex, follow" },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: OG_LOCALES[locale.code] },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }, ...(ready ? alternateLinks(sourcePath) : [])],
    scripts: [
      ...(page.faqs?.length
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                inLanguage: locale.code,
                mainEntity: page.faqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.q,
                  acceptedAnswer: { "@type": "Answer", text: faq.a },
                })),
              }).replace(/</g, "\\u003c"),
            },
          ]
        : []),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: page.title,
          description: page.description,
          inLanguage: locale.code,
          isPartOf: { "@id": `${SITE.url}/#website` },
          about: { "@id": `${SITE.url}/#organization` },
        }).replace(/</g, "\\u003c"),
      },
    ],
  };
}
