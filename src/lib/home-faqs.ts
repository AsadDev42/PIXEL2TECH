import type { FaqItem } from "@/components/faq";

/**
 * The homepage's six FAQs — the site's canonical short FAQ set. Rendered by
 * the homepage FAQ section and its FAQPage JSON-LD, and mirrored verbatim at
 * /ai/faq.json for AI answer engines (src/lib/ai-discovery.ts). One source,
 * so the three can never drift apart.
 */
export const HOME_FAQS: FaqItem[] = [
  {
    q: "What services does Pixel2Tech offer?",
    a: "Branding and design, website development, WordPress and Shopify stores, custom platforms and apps, automation and CRM, AI solutions, SEO, social media and email, and video editing and ads. All of it is done in-house.",
  },
  {
    q: "How long does a typical project take?",
    a: "Branding takes 2–3 weeks, websites 3–6 weeks, and custom software depends on scope. We share a clear timeline before starting.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on scope, but most projects start from a fixed package we agree on upfront. Book a free strategy call and we'll give you a clear quote.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We work with clients worldwide, including the US, UK, Canada and Europe, from our studio in Lahore, Pakistan, over email, WhatsApp and Google Meet, with a fixed written quote before we start.",
  },
  {
    q: "Can you handle both design and development?",
    a: "Yes. Design, development, content, and deployment all happen in-house, so there are no hand-offs between vendors.",
  },
  {
    q: "What happens after I book a strategy call?",
    a: "We discuss your goals on a 30-minute call, send a proposal with scope and timeline, and start once you approve.",
  },
];
