import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "European Accessibility Act Website Checklist for Small Businesses",
  metaTitle: "European Accessibility Act Website Checklist for SMEs",
  metaDescription:
    "A European Accessibility Act website checklist for small businesses. Check scope and the microenterprise test, then fix pages, forms, payments and statements.",
  ogTitle: "European Accessibility Act: A Website Checklist for Small Businesses",
  ogDescription:
    "Work out whether the EU accessibility law covers your website, then go through the checks for pages, forms, checkout and your accessibility information.",
  keywords: [
    "european accessibility act website",
    "european accessibility act checklist",
    "eaa website requirements",
    "eaa small business",
    "wcag 2.2 checklist",
    "accessibility statement eu",
  ],
  disclosure:
    "This article is general information, not legal advice. Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU, and offers the website services mentioned here.",
  keyTakeaways: [
    "The European Accessibility Act covers listed services sold to EU consumers. For most small businesses the one that matters is e-commerce, meaning any site where a consumer can conclude a contract online.",
    "Microenterprises that provide services are exempt. The Directive defines one as fewer than 10 staff and an annual turnover or balance sheet total of EUR 2 million or less.",
    "Test against WCAG 2.2 Level AA. The harmonised standard EN 301 549 is moving to it, and building to 2.2 also covers the older 2.1 baseline.",
    "Forms, login and payment steps cause the most failures on small sites, and the Act names identification, security and payment functions directly.",
    "Publish accessibility information in your terms or an equivalent page, and set up a routine so the site stays accessible after every content or design change.",
  ],
  content: [
    {
      heading: "Does the European Accessibility Act apply to your website?",
      definition:
        "The European Accessibility Act (Directive (EU) 2019/882) sets EU-wide accessibility requirements for specific products and services, and it has applied to services provided to consumers since 28 June 2025.",
      body: [
        "It applies if your website delivers a service the Act lists, such as e-commerce, to consumers in the EU, and your business is not a microenterprise. A shop, a booking site where people pay, or a paid subscription signup will usually count. An information-only site is not a listed service in its own right.",
        "The listed services are electronic communications, access to audiovisual media, some passenger transport services, consumer banking, e-books and e-commerce. The Directive defines e-commerce services as services provided at a distance through websites and mobile apps, at a consumer's request, with a view to concluding a consumer contract.",
        "This checklist is for any European Accessibility Act website question a small business owner faces, whatever platform the site runs on. If your site runs on Shopify, our [Shopify development agency](/shopify-development-agency) page covers store-specific theme work.",
      ],
    },
    {
      heading: "Check whether your site is in scope",
      body: [
        "Start with what visitors can do on the site, not with the platform or the size of the site. The question is whether a consumer can conclude a contract with you online.",
        "Where you are based does not settle it. The Directive covers any provider that offers a service to consumers in the EU, so a UK or US business selling online to EU consumers is in the same position as an EU one.",
      ],
      table: {
        caption: "How the Act is likely to apply to common small business websites",
        headers: ["Website type", "Likely position", "Next step"],
        rows: [
          [
            "Online shop selling to EU consumers",
            "In scope as an e-commerce service",
            "Work through the full checklist",
          ],
          [
            "Booking site where consumers book and pay",
            "Likely in scope, because a consumer contract is concluded online",
            "Confirm with a lawyer, then work through the checklist",
          ],
          [
            "Brochure site with a contact form",
            "Not a listed service in its own right",
            "Accessibility still helps every visitor, so use the checklist as good practice",
          ],
          [
            "Trade-only site with no consumer sales",
            "The Act is written around consumers",
            "Get advice if any consumers can buy",
          ],
          [
            "Public sector body",
            "Covered by the separate Web Accessibility Directive",
            "Follow your national public sector rules",
          ],
        ],
      },
    },
    {
      heading: "Run the microenterprise test",
      body: [
        "Article 4(5) exempts microenterprises that provide services from the accessibility requirements and the obligations linked to them. The Directive defines a microenterprise as a business that employs fewer than 10 persons and has an annual turnover of EUR 2 million or less, or an annual balance sheet total of EUR 2 million or less.",
        "Read the test carefully. The staff limit always applies, and only one of the two financial limits has to be met. A nine-person business with EUR 2.5 million turnover still qualifies if its balance sheet is EUR 2 million or less.",
        "Germany's law shows how countries describe this. The federal government's guidance on the Barrierefreiheitsstärkungsgesetz says accessibility is voluntary for the services of such businesses. If you sit close to the limits, plan as though you will cross them, because fixing during a redesign costs less than fixing under pressure.",
      ],
    },
    {
      heading: "Pick the standard you will test against",
      body: [
        "The Act states its requirements in general terms. Annex I asks for websites and mobile apps that are perceivable, operable, understandable and robust. The detail comes from the harmonised standard EN 301 549, and services that conform to a cited version are presumed to meet the requirements it covers.",
        "The version in force as of November 2026 is V3.2.1, which is based on WCAG 2.1. Ireland's National Disability Authority reported that V4.1.1 was published on 2 September 2026, moves the web baseline to WCAG 2.2 Level AA, and was expected to be cited in the Official Journal on 16 December 2026. WCAG 2.2 became a W3C Recommendation on 5 October 2023.",
        "Our advice is simple. Test against WCAG 2.2 Level AA. It covers the older baseline and the new one, so you only do the work once.",
      ],
    },
    {
      heading: "Work through the European Accessibility Act website checklist",
      body: [
        "Group the checks by the four principles the Act names. Each item below maps to a WCAG success criterion. Test the home page, one page of each template, every form and the full purchase or booking path.",
        "You can do a first pass yourself in an afternoon. Run a free automated scanner on each template, then put the mouse away and move through the site with Tab, Shift and Tab, Enter, Space and Escape. Then zoom the browser to 200 percent and repeat the purchase or booking path on a phone. Write down every place you get stuck, with the page address and what you pressed. That list is what a developer needs to quote the fixes, and it shows the problems an automated scan cannot see.",
      ],
      subsections: [
        {
          heading: "Perceivable",
          body: [
            "People must be able to see or hear the content in some form, whatever their sight or hearing.",
          ],
          bullets: [
            "Every meaningful image has alt text, and decorative images are marked so screen readers skip them.",
            "Text has a contrast ratio of at least 4.5 to 1, or 3 to 1 for large text.",
            "Pre-recorded video with sound has captions.",
            "Text can be enlarged to 200 percent without content being cut off.",
            "Pages reflow at a narrow width without sideways scrolling.",
            "Colour is never the only way information is shown, for example in error messages or stock status.",
          ],
        },
        {
          heading: "Operable",
          body: [
            "Everything must work without a mouse, and nothing should move or flash in a way people cannot stop.",
          ],
          bullets: [
            "Every link, button, menu and form works with a keyboard alone.",
            "Keyboard focus is always visible and is never fully hidden behind a sticky header or cookie banner.",
            "Focus can always leave a component, including popups and embedded widgets.",
            "Sliders and moving content that run longer than five seconds can be paused.",
            "Anything that uses dragging also works with a single click or tap.",
            "Click and tap targets are at least 24 by 24 CSS pixels, or have enough space around them.",
          ],
        },
        {
          heading: "Understandable",
          body: [
            "Visitors must be able to follow the content and complete forms without guessing.",
          ],
          bullets: [
            "The page declares its language, and each language version declares its own.",
            "Every form field has a visible label and clear instructions.",
            "Errors are described in text next to the field, with a hint on how to fix them.",
            "Help links, such as contact details or chat, appear in the same place on every page.",
            "People are not asked to type the same information twice in one process.",
          ],
        },
        {
          heading: "Robust",
          body: [
            "The code must work with browsers and assistive technology now and as they change.",
          ],
          bullets: [
            "Pages use real headings, lists, buttons and links rather than styled boxes.",
            "Custom widgets such as tabs, accordions and date pickers expose a name, role and state to screen readers.",
            "You spot-check key pages with a screen reader, such as NVDA on Windows or VoiceOver on a Mac or iPhone.",
          ],
        },
      ],
    },
    {
      heading: "Check login, security and payment",
      body: [
        "Annex I adds points for e-commerce services. Identification, security and payment functions must be perceivable, operable, understandable and robust, and so must identification methods, electronic signatures and payment services. This is where many small sites fail, because these steps often come from third parties.",
        "WCAG 2.2 adds a matching rule. A login step should not depend on remembering, solving or copying something unless there is an alternative, such as allowing password managers to fill the field.",
      ],
      bullets: [
        "Allow paste and autofill in login and password fields.",
        "Give any CAPTCHA an accessible alternative, or replace it with a check that needs no puzzle.",
        "Warn people before a session times out and let them extend it.",
        "Test the payment provider's screens with a keyboard, including any card verification popup.",
        "Ask your booking, payment and form vendors for their accessibility conformance reports, and keep the replies.",
      ],
    },
    {
      heading: "Publish your accessibility information",
      body: [
        "Article 13 and Annex V ask service providers to explain how their service meets the accessibility requirements. The information goes in your general terms and conditions or an equivalent document. It must be public in written and oral form, including formats disabled people can use, and it must stay available as long as the service runs.",
        "Annex V asks for a general description of the service in accessible formats, explanations needed to understand how it works, and a description of how the relevant requirements are met. A clear accessibility page linked from the footer and named in your terms is the simplest way to do this.",
      ],
      bullets: [
        "The standard you test against, for example WCAG 2.2 Level AA.",
        "How the service works for keyboard, screen-reader and magnifier users.",
        "Known gaps and a date to fix each one.",
        "A contact route for accessibility problems, with at least two channels.",
        "The date of the last review, in every language the site publishes.",
      ],
    },
    {
      heading: "Keep the site accessible after launch",
      body: [
        "Article 13 also asks service providers to have procedures that keep the service conforming as it changes, and to take corrective action when it does not. If a service does not comply, the provider must tell the competent authorities in each country where it is offered, with details of the problem and the fix.",
        "Most problems come back through everyday edits. A new banner without alt text, a form plugin update or a new chat widget can undo months of work in a day.",
      ],
      bullets: [
        "Add an accessibility check to your publishing routine, covering alt text, headings, link text and captions.",
        "Retest templates with a keyboard after every theme, plugin or app update.",
        "Run an automated scan monthly and a manual review at least once a year.",
        "Brief anyone who edits the site on the basics, and keep a short written guide.",
        "Plan accessibility into your next redesign rather than fixing it afterwards.",
      ],
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "We build and fix websites for small businesses selling into the EU, UK and US. Our [website development](/services/website-development) service covers new builds to WCAG 2.2 AA, and our [website redesign services](/website-redesign-services) page explains how we rebuild older sites with accessibility built in. For background on the US side, see our guide to [ADA website compliance for small businesses](/blog/ada-website-compliance-small-business), and for budgeting a rebuild, our [website redesign cost guide](/blog/website-redesign-cost-small-business). To get an audit quote, [contact us](/contact) with your URL.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does the European Accessibility Act apply to a website that only gives information?",
      a: "A site that only describes your business and has a contact form is not one of the services the Act lists. The Act matters once consumers can conclude a contract on the site, for example by buying, booking and paying, or subscribing. Many businesses still follow the checklist, because accessible pages work better for every visitor and save rework later.",
    },
    {
      q: "What does a European Accessibility Act website need to include?",
      a: "It needs pages and functions that are perceivable, operable, understandable and robust, which in practice means meeting WCAG Level AA. E-commerce sites must also make login, security and payment steps accessible. You must publish information on how the service meets the requirements, in your terms and conditions or an equivalent document, and keep the site conforming as it changes.",
    },
    {
      q: "Are small businesses exempt from the European Accessibility Act?",
      a: "Only microenterprises, and only for services. The Directive defines a microenterprise as a business with fewer than 10 employees and an annual turnover of EUR 2 million or less, or a balance sheet total of EUR 2 million or less. A business with 10 or more staff is not a microenterprise, whatever its turnover, so check both parts of the test.",
    },
    {
      q: "Does the European Accessibility Act apply to UK and US businesses?",
      a: "Yes, when they offer a listed service to consumers in the EU. The Directive defines a service provider as anyone who provides a service on the EU market or offers it to consumers in the EU. A UK or US online shop that sells to EU consumers is therefore covered unless it is a microenterprise. UK sales to UK customers fall under UK law instead.",
    },
    {
      q: "Is an accessibility overlay enough to meet the European Accessibility Act?",
      a: "No overlay can fix the underlying code, content and third-party tools on its own. The requirements cover how your pages are built, how forms and payments behave, and the information you publish. An automated scanner is useful for finding problems, but you still need manual keyboard and screen-reader testing and real fixes in your templates and content.",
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
      label: "W3C: Web Content Accessibility Guidelines (WCAG) 2.2",
      href: "https://www.w3.org/TR/WCAG22/",
    },
    {
      label: "W3C WAI: What's new in WCAG 2.2",
      href: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/",
    },
  ],
  internalLinks: [
    { label: "Website development", to: "/services/website-development" },
    { label: "Website redesign services", to: "/website-redesign-services" },
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    {
      label: "ADA website compliance for small businesses",
      to: "/blog/ada-website-compliance-small-business",
    },
    { label: "Website redesign cost", to: "/blog/website-redesign-cost-small-business" },
    { label: "Website ownership checklist", to: "/blog/website-ownership-checklist" },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Find out what your site needs before you fix it",
    body: "Send us your website address and tell us what visitors can buy or book on it. We will test the key templates and forms against WCAG 2.2 AA, list the fixes in order and quote the work.",
  },
};

export default post;
