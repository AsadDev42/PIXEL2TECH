import type { BlogPost } from "@/lib/blog-types";
import { LOCALES, loadLocalizedPage } from "./index";

/**
 * The English article with a translated body swapped in, so a translated
 * blog URL renders the exact English blog template.
 */
export async function localizePost(post: BlogPost, code: string | undefined): Promise<BlogPost> {
  const locale = LOCALES.find((item) => item.code === code);
  if (!locale || locale.code === "en") return post;
  const tr = await loadLocalizedPage(locale, `/blog/${post.slug}`);
  if (!tr || tr.kind !== "article") return post;
  return {
    ...post,
    title: tr.heading,
    h1: tr.heading,
    excerpt: tr.intro,
    metaTitle: tr.title,
    metaDescription: tr.description,
    ogTitle: tr.title,
    ogDescription: tr.description,
    authorRole: tr.authorRole ?? post.authorRole,
    authorBio: tr.authorBio ?? post.authorBio,
    keywords: tr.keywords ?? post.keywords,
    disclosure: tr.disclosure ?? post.disclosure,
    keyTakeaways: tr.keyTakeaways ?? post.keyTakeaways,
    quickVerdict: tr.quickVerdict ?? post.quickVerdict,
    faqs: tr.faqs ?? post.faqs,
    internalLinks: tr.internalLinks ?? post.internalLinks,
    sources: tr.sources ?? post.sources,
    cta: tr.cta ?? post.cta,
    content: tr.sections.map((section) => ({
      heading: section.heading,
      definition: section.definition,
      body: section.paragraphs ?? [],
      bullets: section.bullets,
      table: section.table,
      callout: section.callout,
      subsections: section.subsections?.map((sub) => ({
        heading: sub.heading,
        body: sub.paragraphs ?? [],
        bullets: sub.bullets,
      })),
      image: section.image,
      video: section.video,
    })),
  };
}
