import type { FaqItem } from "@/components/faq";
import { SITE } from "@/lib/site-config";

/** Shape of the supplied page schema files (src/lib/page-schemas/*.json). */
export type PageSchema = { "@context": string; "@graph": Record<string, unknown>[] };

const OG_IMAGE = `${SITE.url}/media/3498a579-8ac4-4a89-a464-1e37e768b3d0/og-image.jpg`;

type SchemaFaq = { name: string; acceptedAnswer: { text: string } };

/** The visible FAQ list, built from the supplied FAQPage schema so both match word for word. */
export function faqsFromPageSchema(schema: PageSchema): FaqItem[] {
  const faq = schema["@graph"].find((node) => node["@type"] === "FAQPage");
  const entities = ((faq?.mainEntity ?? []) as SchemaFaq[]).filter(Boolean);
  return entities.map((entity) => ({ q: entity.name, a: entity.acceptedAnswer.text }));
}

export type RefreshedHead = {
  path: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
  schema: PageSchema;
};

/** Head for a page whose title, social text and JSON-LD graph were supplied as a set. */
export function refreshedHead(h: RefreshedHead) {
  const url = `${SITE.url}${h.path}`;
  return {
    meta: [
      { title: h.title },
      { name: "description", content: h.description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: h.ogTitle },
      { property: "og:description", content: h.ogDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: h.ogImageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: h.ogTitle },
      { name: "twitter:description", content: h.ogDescription },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: h.ogImageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(h.schema) }],
  };
}
