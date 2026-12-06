import { SITE } from "@/lib/site-config";
import { LOCALES, localizedMeta, localizedPath } from "./index";
import { loadStrings } from "./runtime";

const OG_LOCALES: Record<string, string> = {
  es: "es_ES",
  de: "de_DE",
  fr: "fr_FR",
  it: "it_IT",
  nl: "nl_NL",
  ja: "ja_JP",
  "zh-HK": "zh_HK",
  ru: "ru_RU",
  ar: "ar_AR",
};

type Meta = Record<string, string | undefined>;
type Head = { meta?: Meta[]; links?: Meta[]; [key: string]: unknown } | undefined;
type Ctx = { match?: { pathname?: string; context?: { locale?: string } } };

/**
 * Head tags of a translated URL: the English route's head with the localized
 * title and description, a self canonical and the matching og:locale.
 */
export async function localizeHead(head: unknown, ctx: unknown): Promise<unknown> {
  const { match } = (ctx ?? {}) as Ctx;
  const code = match?.context?.locale ?? "en";
  const locale = LOCALES.find((item) => item.code === code);
  if (!locale || code === "en" || !head) return head;
  const result = head as NonNullable<Head>;
  const path = (match?.pathname ?? "/").replace(/\/$/, "") || "/";
  const doc = localizedMeta(locale, path);
  const dict = await loadStrings(code, path);
  const tr = (text?: string) => (text ? (dict[text.trim()] ?? text) : text);
  // Route titles end in "| Pixel2Tech"; the tables hold the part before it.
  const trTitle = (text: string) => {
    const match = /^(.*?)(\s*\|\s*Pixel2Tech)?$/.exec(text);
    const core = match?.[1] ?? text;
    return `${tr(core) ?? core}${match?.[2] ?? ""}`;
  };
  const url = `${SITE.url}${localizedPath(locale, path)}`;
  // A state-dependent canonical (e.g. blog archive page 2) carries the query
  // string the route head itself chose. Keep it, so the localized canonical
  // names the same state as the English one instead of collapsing to page 1.
  const sourceCanonical = result.links?.find((link) => link.rel === "canonical")?.href;
  const query =
    sourceCanonical && sourceCanonical.includes("?")
      ? sourceCanonical.slice(sourceCanonical.indexOf("?"))
      : "";
  const stateUrl = `${url}${query}`;

  return {
    ...result,
    meta: result.meta?.map((tag) => {
      if (tag.title) return { title: doc ? `${doc.title} | Pixel2Tech` : trTitle(tag.title) };
      const key = tag.name ?? tag.property;
      if (key === "description" || key === "og:description" || key === "twitter:description")
        return { ...tag, content: doc?.description ?? tr(tag.content) };
      if (key === "og:title" || key === "twitter:title")
        return { ...tag, content: doc?.title ?? tr(tag.content) };
      if (key === "og:url") return { ...tag, content: stateUrl };
      if (key === "og:locale") return { ...tag, content: OG_LOCALES[code] };
      return tag;
    }),
    links: result.links?.map((link) =>
      link.rel === "canonical" ? { ...link, href: stateUrl } : link,
    ),
  };
}
