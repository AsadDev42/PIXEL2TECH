import type { FaqItem } from "@/components/faq";

/**
 * The homepage's six FAQs — the site's canonical short FAQ set. Rendered by
 * the homepage FAQ section and its FAQPage JSON-LD, and mirrored verbatim at
 * /ai/faq.json for AI answer engines (src/lib/ai-discovery.ts). One source,
 * so the three can never drift apart. `links` only add internal links to the
 * visible answer; the text itself is what the schema carries.
 */
export const HOME_FAQS: FaqItem[] = [
  {
    q: "What does a growth agency like Pixel2Tech do?",
    a: "We design, develop and grow your business under one roof. That covers branding and design, websites, WordPress and Shopify stores, custom platforms and apps, automation and CRM, AI solutions, SEO, social media, email and video. All of it is done in-house.",
    links: [
      {
        text: "branding and design",
        to: "/services/$slug",
        params: { slug: "branding-and-design" },
      },
      {
        text: "WordPress and Shopify stores",
        to: "/services/$slug",
        params: { slug: "wordpress-and-shopify" },
      },
      {
        text: "custom platforms and apps",
        to: "/services/$slug",
        params: { slug: "custom-platforms-and-apps" },
      },
      {
        text: "automation and CRM",
        to: "/services/$slug",
        params: { slug: "automation-and-crm" },
      },
      { text: "AI solutions", to: "/services/$slug", params: { slug: "ai-solutions" } },
      { text: "SEO", to: "/services/$slug", params: { slug: "seo-and-search-growth" } },
    ],
  },
  {
    q: "How long does a typical project take?",
    a: "Branding takes 2–3 weeks, websites 3–6 weeks, and custom software depends on scope. We share a clear timeline before starting.",
  },
  {
    q: "How much does a full service agency cost?",
    a: "It depends on scope, but most of our projects start from a fixed package we agree on upfront. Book a free strategy call and we'll give you a clear quote.",
    links: [{ text: "fixed package", to: "/pricing" }],
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We are a digital growth partner to businesses worldwide, including the US, UK, Canada and Europe. Our team in Lahore, Pakistan works over email, WhatsApp and Google Meet, with a fixed written quote before we start.",
  },
  {
    q: "Can one growth partner handle both design and development?",
    a: "Yes. Design, development, content and deployment all happen in-house, so there are no hand-offs between vendors.",
  },
  {
    q: "What happens after I book a strategy call?",
    a: "We discuss your goals on a 30-minute call, send a proposal with scope and timeline, and start once you approve.",
    links: [{ text: "30-minute call", to: "/contact" }],
  },
];
