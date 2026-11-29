import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "European Accessibility Act Shopify Guide: What Store Owners Need to Fix",
  metaTitle: "European Accessibility Act Shopify Guide: What to Fix",
  metaDescription:
    "Our European Accessibility Act Shopify guide explains who is in scope, the microenterprise exemption, what Shopify covers and what your store must fix.",
  ogTitle: "The European Accessibility Act and Shopify: What Store Owners Need to Fix",
  ogDescription:
    "Who the EU accessibility law covers, who is exempt, what Shopify already handles and the fixes that stay with you.",
  keywords: [
    "european accessibility act shopify",
    "shopify eaa compliance",
    "european accessibility act e-commerce",
    "eaa microenterprise exemption",
    "shopify accessibility statement",
    "en 301 549 shopify",
  ],
  disclosure:
    "This article is general information for store owners, not legal advice. Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU, and offers the Shopify development services mentioned here.",
  keyTakeaways: [
    "The European Accessibility Act has applied to e-commerce services offered to EU consumers since 28 June 2025, and that includes Shopify stores run from the UK, the US or anywhere else.",
    "A microenterprise is exempt for its services. The Directive defines one as fewer than 10 staff and an annual turnover or balance sheet total of EUR 2 million or less.",
    "Shopify says it is working to meet the Act for its own e-commerce services and tests checkout against WCAG 2.2 A and AA. Your theme code, apps and content are still yours to fix.",
    "Besides an accessible store, the Act asks for written information on how your service meets the requirements, placed in your terms and conditions or an equivalent document.",
    "Fix in this order. Templates first, then product content, then apps, then the accessibility information page, and retest after every theme or app change.",
  ],
  content: [
    {
      heading: "Does the European Accessibility Act apply to your Shopify store?",
      definition:
        "The European Accessibility Act (Directive (EU) 2019/882) is an EU law that sets shared accessibility requirements for certain products and services, including e-commerce services sold to consumers in the EU.",
      body: [
        "Yes, if your store sells to consumers in the EU and your business is larger than a microenterprise. Since 28 June 2025, e-commerce services offered to EU consumers have to meet the Act's accessibility requirements. Very small businesses are exempt for their services.",
        "Location does not take you out of scope. The Directive defines a service provider as anyone who provides a service on the EU market or offers it to consumers in the EU. A Shopify store in Manchester or Chicago that ships to Germany and France is offering a service to EU consumers.",
        "The Directive also defines e-commerce services as services provided at a distance, through websites and mobile services, at the individual request of a consumer, with a view to concluding a consumer contract. A normal online store fits that description. This European Accessibility Act Shopify guide covers who is exempt, what Shopify already handles, and what you need to change in your own theme, apps and content.",
      ],
    },
    {
      heading: "Who is exempt, and who still needs to act?",
      body: [
        "The exemption most store owners ask about is for microenterprises. Article 4(5) of the Directive exempts microenterprises that provide services from the accessibility requirements and the obligations linked to them.",
        "The Directive defines a microenterprise as a business that employs fewer than 10 persons and has an annual turnover of EUR 2 million or less, or an annual balance sheet total of EUR 2 million or less. Both parts matter. A two-person brand with EUR 3 million in sales can still qualify if its balance sheet is EUR 2 million or less, and a business with 12 staff does not qualify at all.",
        "The Act is written around consumers. The Directive defines a consumer as a person buying for purposes outside their trade, business, craft or profession. If your store sells only to trade buyers, your position is different, but most stores that call themselves B2B also take some consumer orders. Ask a lawyer if you sell to both.",
      ],
      table: {
        caption: "How the European Accessibility Act applies to common Shopify setups",
        headers: ["Your situation", "Likely position", "What to do"],
        rows: [
          [
            "EU-based store selling to EU consumers, 10 or more staff",
            "In scope",
            "Audit and fix the store, then publish accessibility information",
          ],
          [
            "UK or US store that ships to EU consumers",
            "In scope as a service offered to EU consumers",
            "Same as above, for the store your EU customers use",
          ],
          [
            "Fewer than 10 staff and turnover or balance sheet of EUR 2 million or less",
            "Exempt for services",
            "Fixing is voluntary, but it helps sales and your position if you grow",
          ],
          [
            "Trade-only wholesale store",
            "The Act is written around consumers",
            "Get legal advice if any consumers can order",
          ],
        ],
      },
      callout: {
        title: "Plan for growth",
        body: "The exemption depends on your headcount and finances at the time. A brand that hires its tenth person or passes the financial limits can move into scope. Accessibility fixes are cheaper when they go into a theme build or redesign than when they are added under deadline pressure.",
      },
    },
    {
      heading: "Which dates matter: 2025, 2030 and the five-year rule",
      body: [
        "Article 31 required EU countries to adopt their national laws by 28 June 2022 and to apply them from 28 June 2025. Each country enforces the Act through its own law. In Germany, for example, it is the Barrierefreiheitsstärkungsgesetz (BFSG), and the German government's guidance names online shops among the services it covers.",
        "Article 32 sets a transition period that ends on 28 June 2030. During it, service providers may keep using products they lawfully used to provide similar services before 28 June 2025. Service contracts agreed before that date may continue unchanged until they expire, but no longer than five years from that date.",
        "Read the transition narrowly. The Directive defines a product as goods made through a manufacturing process, so the 2030 date is not a general extension for your storefront. If you plan to rely on it, get advice on your situation first.",
      ],
    },
    {
      heading: "What does the Act ask an online store to do?",
      body: [
        "Annex I of the Directive asks service providers to make websites and mobile apps accessible by making them perceivable, operable, understandable and robust. Those are the four principles of the Web Content Accessibility Guidelines (WCAG). Annex I also has extra points for e-commerce services.",
      ],
      bullets: [
        "Provide the accessibility information about the products you sell, when the responsible economic operator supplies it.",
        "Make identification, security and payment functions perceivable, operable, understandable and robust.",
        "Make identification methods, electronic signatures and payment services accessible in the same way.",
        "Allow text to be read by people who are visually impaired.",
        "Publish information on how your service meets the requirements, described in the next sections.",
      ],
      subsections: [
        {
          heading: "Which technical standard should you test against?",
          body: [
            "Services that conform to a harmonised standard cited in the EU's Official Journal are presumed to meet the requirements it covers. For websites that standard is EN 301 549. Version 3.2.1 from 2021, which is based on WCAG 2.1, is the version in force as of November 2026.",
            "Ireland's National Disability Authority reported that EN 301 549 V4.1.1 was published on 2 September 2026. It moves the web baseline to WCAG 2.2 Level AA and maps its clauses to the Act. The Authority said citation in the Official Journal was expected on 16 December 2026 and advised organisations to plan for WCAG 2.2 AA now. That is the target we use for Shopify work.",
          ],
        },
      ],
    },
    {
      heading: "What Shopify covers and what stays with you",
      body: [
        "Shopify's [accessibility statement](https://www.shopify.com/accessibility) says it is working to comply with accessibility standards, including for its own e-commerce services covered by the European Accessibility Act. It uses WCAG 2.2 as its guiding principle and lists its checkout as tested against WCAG 2.2 A and AA.",
        "The same statement notes that merchants have complete control over their theme code. Shopify's [help page on theme accessibility](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/accessibility) adds that following its guidelines alone does not guarantee a fully accessible store. A clean checkout does not help a customer who cannot open your cart drawer with a keyboard.",
      ],
      table: {
        caption: "Who controls each part of a Shopify store",
        headers: ["Area", "Who controls it", "Your action"],
        rows: [
          [
            "Checkout",
            "Shopify, plus your branding and any checkout extensions",
            "Keep brand colours readable and test your own extensions",
          ],
          [
            "Theme templates and sections",
            "You and your developer",
            "Audit headings, focus, contrast, keyboard use and forms",
          ],
          [
            "Apps and app embeds",
            "App developers you choose",
            "Test each app with a keyboard and a screen reader",
          ],
          [
            "Product images, video, size charts, PDFs",
            "You",
            "Alt text, captions and text versions of image-only content",
          ],
          [
            "Accessibility information page",
            "You",
            "Write it, link it from the footer and keep it current",
          ],
        ],
      },
    },
    {
      heading: "European Accessibility Act Shopify checklist, in fix order",
      body: [
        "Fix shared templates first, because one fix there repairs every page that uses them. Our [Shopify accessibility checklist](/blog/shopify-ada-compliance-checklist) goes through each WCAG check in detail. The list below is the order we work in for EU stores.",
      ],
      bullets: [
        "Theme basics. One H1 per page, headings in order, visible focus on every link and button, a skip link, and body text with a contrast ratio of at least 4.5 to 1, which Shopify's help page also recommends.",
        "Navigation. Menus, mega menus, search, and the country and language selectors all work with Tab, Enter, Space and Escape.",
        "Product pages. Variant pickers and colour swatches have text labels, sale prices are announced as text, and images have alt text that describes the product.",
        "Cart drawer and popups. Focus moves into the drawer when it opens, stays there until it closes, and returns to the button that opened it.",
        "Apps. Review widgets, chat, upsells and email popups can be reached and closed with a keyboard. Remove apps you no longer use, along with their leftover code.",
        "Account, login and payment. Sign-in forms have labels and clear errors, and nothing in the flow relies on a puzzle or memory test alone.",
        "Content. Size charts and ingredient lists exist as text, product videos have captions, and PDFs have an accessible version.",
        "Languages. Check every published language, because translated button text and alt text can be missing even when the English store is fine.",
      ],
    },
    {
      heading: "How to write the accessibility information the Act asks for",
      body: [
        "Article 13 and Annex V ask service providers to explain how the service meets the accessibility requirements. The information goes in your general terms and conditions or an equivalent document, it must be public in written and oral form, including formats people with disabilities can use, and it must stay available for as long as the service runs.",
        "Annex V lists what it should contain where relevant. That means a general description of the service in accessible formats, explanations needed to understand how the service works, and a description of how the relevant requirements are met.",
        "For most Shopify stores, a dedicated accessibility page linked from the footer and referenced in your terms works well. Keep it factual and avoid promising full compliance you have not tested.",
      ],
      bullets: [
        "The standard you test against, for example WCAG 2.2 Level AA.",
        "How the store works for keyboard and screen-reader users, in plain words.",
        "Known gaps, with a date for each fix.",
        "A contact route for accessibility problems that does not depend on a single channel.",
        "The date of your last review, and a version in each language your store publishes.",
      ],
    },
    {
      heading: "Can you claim the disproportionate burden exception?",
      body: [
        "Article 14 says the requirements apply only where they do not fundamentally change the service or impose a disproportionate burden. To rely on it, you must assess your case against the criteria in Annex VI, document that assessment, keep the results for five years after you last provided the service, and give a copy to the authorities on request.",
        "Service providers relying on the burden exception must renew the assessment when the service changes, when an authority asks, and at least every five years. Businesses other than microenterprises must also notify the authorities in each country where they provide the service. You cannot rely on it if you receive outside funding to improve accessibility.",
        "For a typical store, the exception is a narrow fallback. Most fixes are template and content work that fits inside normal theme maintenance, so plan to fix the store and keep the exception for genuine edge cases your lawyer has reviewed.",
      ],
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "We audit and fix Shopify themes for brands selling into the EU, UK and US. Our [Shopify development agency](/shopify-development-agency) page explains how we handle theme work, and our [website redesign services](/website-redesign-services) cover stores that need a new theme built with accessibility in from the start. If your store also sells in several languages or currencies, our guide to [selling internationally on Shopify](/blog/sell-internationally-on-shopify) covers the market setup side. For a quote on an audit, [contact us](/contact) with your store URL.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does the European Accessibility Act apply to a UK or US Shopify store?",
      a: "It can. The Directive covers any provider that offers a service to consumers in the EU, so a UK or US store that sells and ships to EU consumers falls within it unless it is a microenterprise. The UK's own accessibility rules sit under separate law. If most of your EU orders come through one store, start your audit there.",
    },
    {
      q: "Is there a European Accessibility Act Shopify app that makes my store compliant?",
      a: "No app can do that on its own. The requirements cover your theme code, app embeds, product content, checkout extensions and the accessibility information you publish. A scanning app can help you find problems, and some fixes need a developer. Treat any tool that promises instant compliance with care, and check its claims against a manual keyboard and screen-reader test.",
    },
    {
      q: "What counts as a microenterprise under the European Accessibility Act?",
      a: "The Directive defines a microenterprise as a business with fewer than 10 employees and an annual turnover of EUR 2 million or less, or an annual balance sheet total of EUR 2 million or less. Microenterprises that provide services are exempt from the accessibility requirements for those services. The test applies to your business as it is now, so check it again as you grow.",
    },
    {
      q: "Which WCAG version should a Shopify store meet for the EU?",
      a: "The harmonised standard in force, EN 301 549 V3.2.1, is based on WCAG 2.1. Version 4.1.1, published in September 2026, moves to WCAG 2.2 Level AA, and Ireland's National Disability Authority expected it to be cited in the Official Journal in December 2026. Building to WCAG 2.2 AA covers both versions, and it is what Shopify uses for its checkout.",
    },
    {
      q: "Where should a Shopify store publish its accessibility information?",
      a: "The Directive asks for it in your general terms and conditions or an equivalent document, in written and oral form and in accessible formats. Many stores add a dedicated accessibility page, link it from the footer and refer to it in the terms. Include the standard you test against, known gaps, a contact route and the date of your last review.",
    },
  ],
  sources: [
    {
      label: "EUR-Lex: Directive (EU) 2019/882 (European Accessibility Act)",
      href: "https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng",
    },
    {
      label: "European Commission: European Accessibility Act",
      href: "https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en",
    },
    {
      label: "National Disability Authority (Ireland): EN 301 549 V4.1.1 published",
      href: "https://nda.ie/news/en301549-published",
    },
    {
      label: "Bundesregierung: Wissen zum Barrierefreiheitsstärkungsgesetz",
      href: "https://www.bundesregierung.de/breg-de/aktuelles/barrierefreiheitsstaerkungsgesetz-2353790",
    },
    {
      label: "Shopify: Accessibility statement",
      href: "https://www.shopify.com/accessibility",
    },
    {
      label: "Shopify Help Center: Accessibility in themes",
      href: "https://help.shopify.com/en/manual/online-store/themes/customizing-themes/accessibility",
    },
  ],
  internalLinks: [
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    { label: "Website redesign services", to: "/website-redesign-services" },
    { label: "Website development", to: "/services/website-development" },
    { label: "Shopify accessibility checklist", to: "/blog/shopify-ada-compliance-checklist" },
    { label: "Sell internationally on Shopify", to: "/blog/sell-internationally-on-shopify" },
    {
      label: "Remove leftover Shopify app code",
      to: "/blog/remove-leftover-shopify-app-code",
    },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Get your Shopify store ready for EU customers",
    body: "Send us your store URL and the markets you sell to. We will run a keyboard and screen-reader pass on your key templates, list the fixes in priority order and quote the theme work.",
  },
};

export default post;
