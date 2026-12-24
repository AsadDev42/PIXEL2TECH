import { ChevronDown } from "lucide-react";
import { LinkedText, TEXT_LINK, type InlineLink } from "@/components/linked-text";
import { Link } from "@tanstack/react-router";

/** `links` turn phrases of the answer into internal links; the plain `a` text stays the schema text. */
export type FaqItem = {
  q: string;
  a: string;
  links?: readonly InlineLink[];
  /** A further link under the answer, outside the schema text. */
  more?: { label: string; to: string };
};

/**
 * Accessible FAQ list built on native <details>/<summary>: keyboard and screen
 * reader support come for free, and every answer is in the server HTML (so it
 * stays crawlable and matches the FAQPage JSON-LD).
 */
export function Faq({
  items,
  className = "",
  headings = false,
}: {
  items: readonly FaqItem[];
  className?: string;
  /** Wrap each question in an H3 so it is part of the page's heading outline. */
  headings?: boolean;
}) {
  return (
    <div className={`divide-y divide-border border-y border-border ${className}`}>
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-medium text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
            {headings ? (
              <h3 className="min-w-0 flex-1 [font-family:inherit] [letter-spacing:inherit] [line-height:inherit] [text-wrap:inherit]">
                {item.q}
              </h3>
            ) : (
              item.q
            )}
            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <p className="pb-5 pr-8 text-[15px] leading-relaxed text-muted-foreground">
            {item.links ? <LinkedText text={item.a} links={item.links} /> : item.a}
          </p>
          {item.more && (
            <p className="pb-5 text-[15px]">
              <Link to={item.more.to} className={TEXT_LINK}>
                {item.more.label}
              </Link>
            </p>
          )}
        </details>
      ))}
    </div>
  );
}

/** FAQPage structured data for the same items rendered by <Faq />. */
export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    }),
  };
}
