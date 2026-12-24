import { use, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { I18nContext } from "@/lib/i18n/runtime";

/** Underlined inline link used inside running text. */
export const TEXT_LINK =
  "rounded-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** A phrase inside a sentence that links to another page of the site. */
export type InlineLink =
  | {
      text: string;
      to:
        | "/about"
        | "/contact"
        | "/our-people"
        | "/pricing"
        | "/services"
        | "/shopify-development-agency"
        | "/terms-and-conditions"
        | "/white-label-agency"
        | "/white-label-web-development"
        | "/white-label-design"
        | "/white-label-marketing"
        | "/white-label-seo"
        | "/white-label-video-editing";
    }
  | { text: string; to: "/services/$slug"; params: { slug: string } }
  | { text: string; to: "/blog/$slug"; params: { slug: string } };

/**
 * One sentence with some of its phrases turned into links.
 *
 * The whole English sentence is the translation key, so a localized page keeps
 * natural word order. Each link's phrase is translated too and linked where it
 * appears in the translated sentence; a phrase that is not found stays plain
 * text, so a translation can never break the sentence.
 */
export function LinkedText({ text, links }: { text: string; links: readonly InlineLink[] }) {
  const { dict } = use(I18nContext);
  const translate = (value: string) => dict?.[value.trim()] ?? value;
  const sentence = translate(text);
  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const link of links) {
    const phrase = translate(link.text);
    const at = sentence.indexOf(phrase, cursor);
    if (at < 0) continue;
    nodes.push(sentence.slice(cursor, at));
    nodes.push(
      link.to === "/services/$slug" ? (
        <Link key={link.text} to={link.to} params={link.params} className={TEXT_LINK}>
          {phrase}
        </Link>
      ) : link.to === "/blog/$slug" ? (
        <Link key={link.text} to={link.to} params={link.params} className={TEXT_LINK}>
          {phrase}
        </Link>
      ) : (
        <Link key={link.text} to={link.to} className={TEXT_LINK}>
          {phrase}
        </Link>
      ),
    );
    cursor = at + phrase.length;
  }
  nodes.push(sentence.slice(cursor));
  return <>{nodes}</>;
}
