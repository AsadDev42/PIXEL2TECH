/**
 * The five white label pages. Copy, meta tags, image alt texts and JSON-LD are
 * the client's supplied documents (December 2026), word for word. FAQ answers
 * are read from the schema files, so the page and the structured data match.
 */
import type { InlineLink } from "@/components/linked-text";
import { SITE } from "@/lib/site-config";
import agencySchema from "@/lib/white-label-schemas/agency.json";
import designSchema from "@/lib/white-label-schemas/design.json";
import marketingSchema from "@/lib/white-label-schemas/marketing.json";
import seoSchema from "@/lib/white-label-schemas/seo.json";
import webSchema from "@/lib/white-label-schemas/web-development.json";

export const WHITE_LABEL_UPDATED = "2026-12-24";

export type WhiteLabelPath =
  | "/white-label-agency"
  | "/white-label-web-development"
  | "/white-label-design"
  | "/white-label-marketing"
  | "/white-label-seo";

export type Picture = { src: string; alt: string };

export type Card = {
  title: string;
  body?: string;
  /** Turns the heading itself into a link: a page, or a /services/<slug> page. */
  titleLink?: "/shopify-development-agency" | { service: string };
  bodyLinks?: readonly InlineLink[];
  link?: { label: string; to: Exclude<InlineLink, { params: unknown }>["to"] };
  image?: Picture;
};

export type Section =
  | {
      kind: "cards";
      heading: string;
      intro?: string;
      /** Cards per row on wide screens. */
      columns: 2 | 3 | 4;
      items: readonly Card[];
      image?: Picture;
      numbered?: boolean;
      /** Draws the last card, Pixel2Tech, apart from the other options. */
      highlightLast?: boolean;
    }
  | { kind: "bullets"; heading: string; bullets: readonly string[] }
  | { kind: "text"; heading: string; body: string; image: Picture }
  | {
      kind: "work";
      heading: string;
      intro?: string;
      /** Label shown on every card. */
      label?: string;
      projects: readonly { slug: string; title: string; body?: string; alt: string }[];
      more?: { label: string; href: "/portfolio" | "/portfolio?work=agency-partner" };
    }
  | {
      kind: "pricing";
      heading: string;
      intro: string;
      items: readonly { title: string; body: string }[];
    }
  | {
      kind: "faq";
      heading: string;
      /** A further link under one answer; the answer text stays the schema text. */
      more?: { question: string; label: string; to: string };
    };

export type WhiteLabelPageData = {
  path: WhiteLabelPath;
  /** Breadcrumb trail after "Home"; the last entry is the page itself. */
  crumbs: readonly { name: string; to: WhiteLabelPath }[];
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    ogImageAlt: string;
  };
  h1: string;
  lead: string;
  definition: string;
  fit: string;
  hero: Picture;
  sections: readonly Section[];
  cta: { title: string; body: string };
  related?: readonly { href: string; title: string; desc: string }[];
  schema: { "@graph": { "@type": string; mainEntity?: unknown }[] };
};

const TERMS_NOTE_LINK: InlineLink = { text: "terms and conditions", to: "/terms-and-conditions" };

/** The line under every pricing block. */
export const TERMS_NOTE = {
  text: "Payment terms, revisions and ownership are covered in our terms and conditions.",
  links: [TERMS_NOTE_LINK],
} as const;

const art = (name: string) => `/white-label/${name}.svg`;
const shot = (slug: string, name = "desktop-home") => `/portfolio/${slug}/${name}.webp`;

const AGENCY_CRUMB = { name: "White Label Agency", to: "/white-label-agency" } as const;
const MARKETING_CRUMB = { name: "White Label Marketing", to: "/white-label-marketing" } as const;

const agency: WhiteLabelPageData = {
  path: "/white-label-agency",
  crumbs: [AGENCY_CRUMB],
  seo: {
    title: "White Label Agency in Pakistan for Agencies | Pixel2Tech",
    description:
      "White label agency in Pakistan for US, UK and European agencies. Design, development, marketing and SEO under your name, with an NDA first. Get a quote.",
    ogTitle: "White Label Agency in Pakistan | Pixel2Tech",
    ogDescription:
      "Design, development, marketing and SEO delivered under your agency’s name, with an NDA first and one point of contact.",
    ogImage: "/white-label/og-agency.jpg",
    ogImageAlt: "Pixel2Tech white label agency team in Lahore working for agencies",
  },
  h1: "White Label Agency in Pakistan for Agencies in the US, UK and Europe",
  lead: "Take on more design, development and marketing work without hiring. Our Lahore team delivers it behind the scenes under your agency’s name, with an NDA in place before you share a single client detail.",
  definition:
    "A white label agency produces work that another agency sells to its own clients under its own brand. Pixel2Tech is a white label partner in Pakistan for agencies in the US, UK and Europe, delivering design, websites, marketing and SEO behind your name, with an NDA, unbranded files and one point of contact.",
  fit: "Agencies that have more client work than their team can handle, or clients asking for services the agency doesn’t offer yet.",
  hero: {
    src: "/white-label/hero-agency.jpg",
    alt: "White label agency in Pakistan delivering work for agencies in the US, UK and Europe",
  },
  sections: [
    {
      kind: "cards",
      heading: "White label services we deliver under your name",
      intro:
        "Pick one service or combine them. Every project follows the same rules: your brand on the work, your client relationship, our team in the background.",
      columns: 4,
      items: [
        {
          title: "White label web development",
          body: "Shopify stores, WordPress sites and custom builds made from your designs or ours, handed over on your staging links.",
          link: { label: "See white label web development", to: "/white-label-web-development" },
          image: {
            src: shot("skin-deep-shopify-store"),
            alt: "White label web development of a Shopify store",
          },
        },
        {
          title: "White label design",
          body: "Social media and ad creatives, branding, presentations, print and video editing, all made to your client’s brand guidelines.",
          link: { label: "See white label design", to: "/white-label-design" },
          image: {
            src: "/portfolio/brand-identity-design-collection/1.webp",
            alt: "White label design: social media creatives and branding",
          },
        },
        {
          title: "White label marketing",
          body: "Social media management, paid ads and email campaigns run quietly under your agency’s name, with reports on your letterhead.",
          link: { label: "See white label marketing", to: "/white-label-marketing" },
          image: {
            src: art("report-marketing"),
            alt: "White label marketing report on an agency letterhead",
          },
        },
        {
          title: "White label SEO",
          body: "Audits, on page fixes, content, link building and local SEO, reported under your logo every month.",
          link: { label: "See white label SEO", to: "/white-label-seo" },
          image: {
            src: art("report-seo"),
            alt: "White label SEO report with rankings and traffic",
          },
        },
      ],
    },
    {
      kind: "bullets",
      heading: "Signs your agency needs a white label partner",
      bullets: [
        "You’re turning down client work because your team is full.",
        "Clients ask for websites, SEO or video, and you don’t offer them yet.",
        "Hiring another full time person feels risky for the work you have now.",
        "Freelancers keep missing deadlines, and your name takes the blame.",
      ],
    },
    {
      kind: "cards",
      heading: "How we stay invisible to your clients",
      intro:
        "White label only works if your client never wonders who did the work. These are the rules we follow on every project.",
      columns: 3,
      items: [
        {
          title: "NDA before the first file",
          body: "We sign your NDA, or ours, before you share client names, logins or files.",
        },
        {
          title: "Your name on everything",
          body: "Files, staging links, reports and handover notes carry your agency’s brand, never ours.",
        },
        {
          title: "We never contact your clients",
          body: "We work only through the person you choose. If you want us on a client call, we join as part of your team.",
        },
        {
          title: "One point of contact",
          body: "You get one project manager who knows your clients, your standards and your deadlines.",
        },
        {
          title: "Updates on your schedule",
          body: "We agree update times and call windows that suit your time zone, so your clients never wait on us.",
        },
      ],
    },
    {
      kind: "cards",
      heading: "White label partner options compared",
      intro:
        "Most agencies choose between freelance marketplaces, a new in-house hire, a large offshore outsourcing company or a partner like us. Here’s how they differ.",
      columns: 4,
      highlightLast: true,
      items: [
        {
          title: "Freelance marketplaces",
          body: "Cheap to start. Quality depends on who you find, there is rarely an NDA process, and one person can’t cover design, development and marketing.",
        },
        {
          title: "A new in-house hire",
          body: "Full control, but salary, benefits and training cost you every month, even when client work slows down.",
        },
        {
          title: "Large offshore outsourcing companies",
          body: "Big teams and low rates, but your work joins a long queue, account managers change often, and most offer one service only.",
        },
        {
          title: "Pixel2Tech",
          body: "One partner for design, development, marketing and SEO, with an NDA first, unbranded delivery, one project manager and a fixed quote for every project. 140+ projects shipped and a 4.9 client rating.",
        },
      ],
    },
    {
      kind: "text",
      heading: "Why agencies choose a white label partner in Pakistan",
      body: "Pakistan has a deep pool of English speaking designers, developers and marketers who already work for agencies in the US, UK and Europe. You get senior level work at partner rates that leave room for your margin, and a team that understands how agencies run.",
      image: {
        src: "/media/4b6770c0-3356-41fe-92bf-9dba378afeb4/office-studio.webp",
        alt: "Pixel2Tech team in Lahore, Pakistan",
      },
    },
    {
      kind: "work",
      heading: "Agency partner work",
      intro:
        "39 projects in our portfolio are agency partner work: 23 Shopify stores, 12 WordPress sites and 4 custom or Next.js builds for brands in the US, UK, Canada, Australia and Europe.",
      projects: [
        {
          slug: "acely-website",
          title: "Acely website",
          body: "Agency partner work, delivered under the agency’s name.",
          alt: "Acely website, agency partner work",
        },
        {
          slug: "skin-deep-shopify-store",
          title: "Skin Deep Shopify store",
          body: "Agency partner work, delivered under the agency’s name.",
          alt: "Skin Deep Shopify store, agency partner work",
        },
        {
          slug: "holloway-diamonds-wordpress-website",
          title: "Holloway Diamonds website",
          body: "Agency partner work, delivered under the agency’s name.",
          alt: "Holloway Diamonds website, agency partner work",
        },
      ],
      more: { label: "See all agency partner work", href: "/portfolio?work=agency-partner" },
    },
    {
      kind: "cards",
      heading: "How a white label partnership works",
      columns: 4,
      numbered: true,
      items: [
        {
          title: "Step 1: NDA and brief",
          body: "We sign the NDA, then you share the client brief, brand files and deadline.",
        },
        {
          title: "Step 2: Scope and fixed quote",
          body: "We list the deliverables, review points and timeline, with a fixed quote at partner rates.",
        },
        {
          title: "Step 3: We produce under your name",
          body: "Your project manager reviews the work at agreed checkpoints before anything reaches your client.",
        },
        {
          title: "Step 4: Handover and repeat",
          body: "You get unbranded files, access and notes. The next project starts from the same process.",
        },
      ],
    },
    {
      kind: "pricing",
      heading: "How white label pricing works",
      intro:
        "We don’t publish a price list, because one landing page and a monthly SEO retainer are different jobs. Every project gets a fixed quote at partner rates, so you know your margin before you price your client.",
      items: [
        {
          title: "Start with one project",
          body: "Try us on one scoped project before you commit to more work.",
        },
        {
          title: "Fixed quote or monthly plan",
          body: "Pay per project, or agree a monthly plan for steady design, development or SEO work.",
        },
        {
          title: "Changes quoted first",
          body: "If your client asks for something outside the scope, we quote it before we start.",
        },
      ],
    },
    { kind: "faq", heading: "White label agency FAQs" },
  ],
  cta: {
    title: "Become our next white label partner",
    body: "Send one client brief. We’ll sign the NDA, scope it and send a fixed quote within one business day.",
  },
  schema: agencySchema,
};

const webDevelopment: WhiteLabelPageData = {
  path: "/white-label-web-development",
  crumbs: [
    AGENCY_CRUMB,
    { name: "White Label Web Development", to: "/white-label-web-development" },
  ],
  seo: {
    title: "White Label Web Development Agency in Pakistan | Pixel2Tech",
    description:
      "White label web development for agencies: Shopify, WordPress and custom builds from your designs, under your name. NDA first, 39 agency projects delivered.",
    ogTitle: "White Label Web Development Partner | Pixel2Tech",
    ogDescription:
      "Shopify, WordPress and custom builds from your designs, delivered under your agency’s name. NDA first.",
    ogImage: "/white-label/og-web-development.jpg",
    ogImageAlt: "Pixel2Tech white label web development: Shopify store built for an agency",
  },
  h1: "White Label Web Development Partner for Agencies",
  lead: "Your agency sells the website. Our Lahore developers build it behind the scenes, on your staging links, under your name, with an NDA signed first.",
  definition:
    "White label web development means a partner builds websites that your agency delivers to clients as its own work. Pixel2Tech is a white label web development agency in Pakistan that builds Shopify stores, WordPress sites and custom builds from your designs, for agencies in the US, UK and Europe.",
  fit: "Agencies with approved designs waiting for development, or a pipeline of builds bigger than their team.",
  hero: {
    src: shot("frank-and-oak-shopify-store"),
    alt: "White label web development partner building a Shopify store for an agency",
  },
  sections: [
    {
      kind: "cards",
      heading: "What our white label development team builds",
      intro:
        "We start with your designs, platform and client requirements, then build, test and hand over everything under your agency’s brand.",
      columns: 3,
      items: [
        {
          title: "White label Shopify development",
          titleLink: "/shopify-development-agency",
          body: "Theme customisation, custom themes, product and collection templates, apps and integrations, built from your designs and your client’s catalogue.",
          image: {
            src: shot("new-era-uk-shopify-store", "desktop-collection"),
            alt: "White label Shopify development of product and collection pages",
          },
        },
        {
          title: "White label WordPress development",
          body: "Responsive WordPress and WooCommerce sites with editable pages your client’s team can manage after handover.",
          image: {
            src: shot("cargo-health-wordpress-website"),
            alt: "White label WordPress site built from approved designs",
          },
        },
        {
          title: "Figma to WordPress and Figma to Shopify",
          body: "Your Figma designs turned into working pages, checked on mobile and desktop against the files before you show your client.",
          image: {
            src: art("figma-to-wordpress"),
            alt: "Figma design turned into a working WordPress page",
          },
        },
        {
          title: "Custom and Next.js builds",
          body: "Custom websites and headless front ends when a project needs more than a theme.",
        },
        {
          title: "White label web app development",
          body: "Portals, dashboards and custom platforms for clients who need more than a website.",
        },
        {
          title: "Care plans and updates",
          body: "Ongoing fixes, updates and new pages after launch, billed to you, delivered as your team.",
        },
      ],
    },
    {
      kind: "bullets",
      heading: "Signs you need a white label development partner",
      bullets: [
        "Approved designs are sitting in Figma while your developers are busy.",
        "You’re saying no to Shopify or WordPress projects you could be selling.",
        "Freelance developers disappear halfway through a build.",
        "Your client launch dates keep slipping.",
      ],
    },
    {
      kind: "cards",
      heading: "Why agencies choose Pixel2Tech for white label web development",
      intro:
        "Your reputation rides on every build. We work the way a good in-house team would, only you don’t carry the salary.",
      columns: 3,
      items: [
        {
          title: "Proven agency partner work",
          body: "39 projects in our portfolio are agency partner work, including Shopify stores for RSVLTS, NEOM Wellbeing, Bombas and New Era UK.",
        },
        {
          title: "Built to your design, pixel for pixel",
          body: "We check every page against your Figma files on mobile and desktop before your client sees it.",
        },
        {
          title: "Your agency stays in front",
          body: "Staging links, deliverables and handover notes are ready for you to present as your own work.",
        },
        {
          title: "NDA and code you own",
          body: "We sign the NDA first, and the code, files and access transfer to you once the project is paid.",
        },
        {
          title: "One point of contact",
          body: "We work through your project manager and send updates on the schedule you set.",
        },
      ],
    },
    {
      kind: "cards",
      heading: "White label development options compared",
      intro:
        "Most agencies choose between freelance developers, an offshore development company, a new in-house developer or a partner like us. Here’s how they differ.",
      columns: 4,
      highlightLast: true,
      items: [
        {
          title: "Freelance developers",
          body: "Flexible and cheap for small fixes. Large builds depend on one person, and testing, documentation and backups are often skipped.",
        },
        {
          title: "Offshore development companies",
          body: "Low hourly rates, but your build joins a queue, project managers change often, and design or marketing support is usually missing.",
        },
        {
          title: "A new in-house developer",
          body: "Full control, but one person can’t cover Shopify, WordPress and custom builds, and the salary runs even when projects slow down.",
        },
        {
          title: "Pixel2Tech",
          body: "Shopify, WordPress and custom builds from one team that also handles design, SEO and marketing, with an NDA, unbranded handover and a fixed quote. 140+ projects shipped and a 4.9 client rating.",
          bodyLinks: [
            { text: "design", to: "/white-label-design" },
            { text: "SEO", to: "/white-label-seo" },
            { text: "marketing", to: "/white-label-marketing" },
          ],
        },
      ],
    },
    {
      kind: "work",
      heading: "Agency partner work",
      intro:
        "39 agency partner projects: 23 Shopify stores, 12 WordPress sites and 4 custom or Next.js builds for brands in the US, UK, Canada, Australia and Europe.",
      label: "Agency partner work",
      projects: [
        {
          slug: "rsvlts-shopify-store",
          title: "RSVLTS Shopify store",
          alt: "RSVLTS Shopify store, agency partner work",
        },
        {
          slug: "neom-wellbeing-shopify-store",
          title: "NEOM Wellbeing Shopify store",
          alt: "NEOM Wellbeing Shopify store, agency partner work",
        },
        {
          slug: "frank-and-oak-shopify-store",
          title: "Frank And Oak Shopify store",
          alt: "Frank And Oak Shopify store, agency partner work",
        },
        {
          slug: "holloway-diamonds-wordpress-website",
          title: "Holloway Diamonds website",
          alt: "Holloway Diamonds website, agency partner work",
        },
        {
          slug: "bombas-shopify-store",
          title: "Bombas Shopify store",
          alt: "Bombas Shopify store, agency partner work",
        },
        {
          slug: "new-era-uk-shopify-store",
          title: "New Era UK Shopify store",
          alt: "New Era UK Shopify store, agency partner work",
        },
      ],
    },
    {
      kind: "cards",
      heading: "White label web design or development: what do you need?",
      columns: 3,
      items: [
        {
          title: "Development from your designs",
          body: "Send approved Figma files, platform and functional notes. We flag missing states or integrations before quoting.",
        },
        {
          title: "Design and development",
          body: "We design the sitemap, wireframes and layouts, then build the site once your client approves the look.",
        },
        {
          title: "A complete client website",
          body: "Design, build, content entry, forms, SEO basics and launch, scoped together so you can plan your client commitment.",
        },
      ],
    },
    {
      kind: "cards",
      heading: "How a white label development project works",
      columns: 4,
      numbered: true,
      items: [
        {
          title: "Step 1: NDA and brief",
          body: "We sign the NDA, then you share the platform, designs, page list, functionality and launch date.",
        },
        {
          title: "Step 2: Scope and fixed quote",
          body: "We list deliverables, dependencies and review points with a written quote at partner rates.",
        },
        {
          title: "Step 3: Build and review",
          body: "Your reviewer checks the build on staging at agreed checkpoints, and we make the scoped changes.",
        },
        {
          title: "Step 4: Test and hand over",
          body: "We test on mobile and desktop, then hand over the files, access and notes under your brand.",
        },
      ],
    },
    {
      kind: "pricing",
      heading: "How white label web development pricing works",
      intro:
        "We don’t publish a price list, because a theme tweak and a custom Shopify build are different jobs. Every build gets a fixed quote at partner rates, so you know your margin before you quote your client.",
      items: [
        {
          title: "Start with one build",
          body: "Try us on one scoped project before you send regular work.",
        },
        {
          title: "Fixed quote or monthly hours",
          body: "Pay per build, or agree monthly development hours for ongoing client work.",
        },
        {
          title: "Changes quoted first",
          body: "If your client adds pages or features, we quote them before we start.",
        },
      ],
    },
    {
      kind: "faq",
      heading: "White label web development FAQs",
      more: {
        question: "How much does white label web development cost?",
        label: "Read the full cost guide",
        to: "/blog/white-label-web-development-cost",
      },
    },
  ],
  cta: {
    title: "Send your next build",
    body: "Share the designs and launch date. We’ll sign the NDA, scope it and send a fixed quote within one business day.",
  },
  related: [
    {
      href: "/blog/white-label-shopify-development-for-agencies",
      title: "White label Shopify development",
      desc: "How agencies hand over Shopify builds and what to check in a partner.",
    },
    {
      href: "/blog/white-label-web-development-cost",
      title: "White label web development cost",
      desc: "Pricing models and market rates for white-label builds.",
    },
    {
      href: "/blog/white-label-creative-for-agencies",
      title: "White label design and video",
      desc: "Adding design, social and video capacity under your agency name.",
    },
    {
      href: "/blog/shopify-developer-rates",
      title: "Shopify developer rates",
      desc: "What agencies and brands pay for Shopify development work.",
    },
    {
      href: "/white-label-agency",
      title: "Everything we do for agencies",
      desc: "Website, store, design and video production for agency teams.",
    },
    {
      href: "/shopify-development-agency",
      title: "Shopify development",
      desc: "Custom themes, headless storefronts, apps and integrations.",
    },
    {
      href: "/portfolio?category=ecom-stores",
      title: "Stores we have built",
      desc: "Every Shopify store in our portfolio, agency partner work labelled.",
    },
  ],
  schema: webSchema,
};

const design: WhiteLabelPageData = {
  path: "/white-label-design",
  crumbs: [AGENCY_CRUMB, { name: "White Label Design", to: "/white-label-design" }],
  seo: {
    title: "White Label Design Partner: Graphics & Video | Pixel2Tech",
    description:
      "White label design for agencies: social and ad creatives, branding, presentations, print and video editing, made to your client’s brand. NDA first.",
    ogTitle: "White Label Design Partner for Agencies | Pixel2Tech",
    ogDescription:
      "Graphics, branding, presentations, print and video editing, delivered under your agency’s name. NDA first.",
    ogImage: "/white-label/og-design.jpg",
    ogImageAlt: "Pixel2Tech white label design: social creatives, branding and video for agencies",
  },
  h1: "White Label Design Partner for Agencies: Graphics, Branding and Video",
  lead: "Never turn down a design request again. Our Lahore designers and editors produce graphics, branding and video under your agency’s name, to your client’s brand guidelines.",
  definition:
    "White label design is when a partner creates graphics, branding or video that your agency delivers to clients as its own work. Pixel2Tech is a white label design partner in Pakistan for agencies in the US, UK and Europe, with designers and video editors in one team, an NDA first and layered source files on every job.",
  fit: "Agencies with a steady flow of design and content requests, or busy creative teams that need extra hands for launches.",
  hero: {
    src: "/white-label/hero-design.jpg",
    alt: "White label design partner creating graphics, branding and video for agencies",
  },
  sections: [
    {
      kind: "cards",
      heading: "White label design services we cover",
      intro:
        "Send the brief and brand files. We design to your client’s guidelines and deliver files your team can present, edit and reuse.",
      columns: 3,
      items: [
        {
          title: "Social media and ad creatives",
          body: "Posts, carousels, stories and ad sets in every size your client’s channels need.",
          image: {
            src: "/portfolio/social-media-and-ad-creative-collection/1.webp",
            alt: "White label social media and ad creatives in several sizes",
          },
        },
        {
          title: "Branding and logo design",
          titleLink: { service: "branding-and-design" },
          body: "Logos, colour palettes, typography and brand guidelines for your clients’ new or refreshed brands.",
          image: {
            src: "/portfolio/brand-identity-design-collection/1.webp",
            alt: "White label branding with logo, colours and typography",
          },
        },
        {
          title: "Presentations and reports",
          titleLink: { service: "presentation-design" },
          body: "Pitch decks, sales decks, eBooks and reports designed in your client’s style.",
          image: {
            src: art("presentation-deck"),
            alt: "Pitch deck designed in a client’s brand style",
          },
        },
        {
          title: "Print and packaging",
          titleLink: { service: "print-design" },
          body: "Brochures, menus, labels and boxes delivered as print ready files.",
          image: {
            src: "/portfolio/sweet-temptation-logo-menu-design/menu-cover.webp",
            alt: "Print ready brochure and product label design",
          },
        },
        {
          title: "Illustration",
          titleLink: { service: "illustration-design" },
          body: "Custom brand illustrations and icon sets drawn in one consistent style.",
          image: { src: art("icon-set"), alt: "Custom icon set drawn in one consistent style" },
        },
        {
          title: "White label video editing and motion",
          body: "Reels, ads, YouTube edits and animation for your clients, edited under your name.",
          link: { label: "See white label video editing", to: "/white-label-video-editing" },
          image: {
            src: "/portfolio/performance-marketing-video-ads/2.jpg",
            alt: "White label video editing of a vertical ad",
          },
        },
      ],
    },
    {
      kind: "bullets",
      heading: "Signs you need a white label design partner",
      bullets: [
        "Design requests pile up faster than your team can finish them.",
        "Your designers spend their week on resizing instead of big ideas.",
        "Clients want video, and you don’t have an editor.",
        "Freelancers ignore brand guidelines, and you redo their work.",
      ],
    },
    {
      kind: "cards",
      heading: "Why agencies choose Pixel2Tech as their white label design partner",
      intro:
        "Good white label design looks like your own team made it. That’s the standard we work to.",
      columns: 3,
      items: [
        {
          title: "Your client’s brand, followed exactly",
          body: "We work from the brand guidelines you send and keep every piece consistent across channels.",
        },
        {
          title: "Design and video in one team",
          body: "Graphics, branding, presentations and video editing come from the same team, so nothing gets lost between suppliers.",
        },
        {
          title: "Layered files, ready to edit",
          body: "You get the source files and exports, so your team can make quick changes without coming back to us.",
        },
        {
          title: "Batches that fit your calendar",
          body: "Send weekly or monthly batches, and we plan the work around your client deadlines.",
        },
        {
          title: "NDA and your name on everything",
          body: "We sign the NDA first, and no file, folder or link carries our name.",
        },
      ],
    },
    {
      kind: "cards",
      heading: "White label design options compared",
      intro:
        "Most agencies choose between an unlimited design subscription, freelance designers, a new in-house designer or a partner like us. Here’s how they differ.",
      columns: 4,
      highlightLast: true,
      items: [
        {
          title: "Unlimited design subscriptions",
          body: "A flat monthly fee, but work moves through a queue one request at a time, branding and video are often extra, and you rarely work with the same designer twice.",
        },
        {
          title: "Freelance designers",
          body: "Good for single pieces. Quality and brand consistency change from person to person, and video usually needs someone else.",
        },
        {
          title: "A new in-house designer",
          body: "Full control, but one person can’t cover social, branding, print and video, and the salary runs every month.",
        },
        {
          title: "Pixel2Tech",
          body: "Graphics, branding, presentations, print and video from one team that knows your clients, with an NDA, layered files and a fixed quote. 140+ projects shipped and a 4.9 client rating.",
        },
      ],
    },
    {
      kind: "work",
      heading: "Recent design and video work",
      projects: [
        {
          slug: "brand-identity-design-collection",
          title: "Brand identity design collection",
          body: "Identity boards showing how logos, colour and type carry into branded applications.",
          alt: "Brand identity boards with logo, colour and type",
        },
        {
          slug: "book-cover-design-portfolio",
          title: "Book cover design",
          body: "Cover artwork, typography and book mockups across the published design collection.",
          alt: "Book cover designs and mockups",
        },
        {
          slug: "performance-marketing-video-ads",
          title: "Performance marketing video ads",
          body: "Ten vertical video ads, including animated ad creative and app promotions.",
          alt: "Vertical performance marketing video ads",
        },
      ],
      more: { label: "See the full portfolio", href: "/portfolio" },
    },
    {
      kind: "cards",
      heading: "How a white label design project works",
      columns: 4,
      numbered: true,
      items: [
        {
          title: "Step 1: NDA and brief",
          body: "We sign the NDA, then you share the brief, brand guidelines and deadlines.",
        },
        {
          title: "Step 2: Scope and fixed quote",
          body: "We list the assets, sizes, review rounds and delivery dates, with a quote at partner rates.",
        },
        {
          title: "Step 3: Design and review",
          body: "Your reviewer checks the first designs, and we finish the set once the direction is approved.",
        },
        {
          title: "Step 4: Deliver unbranded files",
          body: "You get exports and layered source files, ready to present as your agency’s work.",
        },
      ],
    },
    {
      kind: "pricing",
      heading: "How white label design pricing works",
      intro:
        "We don’t publish a price list, because one logo and a monthly content calendar are different jobs. You get a fixed quote at partner rates, so you know your margin before you price your client.",
      items: [
        {
          title: "Start with one batch",
          body: "Try us on one batch of designs before you send regular work.",
        },
        {
          title: "Per project or monthly",
          body: "Pay per project, or agree a monthly plan for regular social, ad or video work.",
        },
        {
          title: "Changes quoted first",
          body: "If your client adds assets outside the scope, we quote them before we start.",
        },
      ],
    },
    { kind: "faq", heading: "White label design FAQs" },
  ],
  cta: {
    title: "Send your next design brief",
    body: "Share the brief and brand files. We’ll sign the NDA, scope it and send a fixed quote within one business day.",
  },
  schema: designSchema,
};

const marketing: WhiteLabelPageData = {
  path: "/white-label-marketing",
  crumbs: [AGENCY_CRUMB, MARKETING_CRUMB],
  seo: {
    title: "White Label Marketing Agency for Agencies | Pixel2Tech",
    description:
      "White label marketing services for agencies: social media, PPC, Meta ads, email and content, with reports under your brand. NDA first. Get a quote.",
    ogTitle: "White Label Marketing Partner | Pixel2Tech",
    ogDescription:
      "Social media, paid ads, email and SEO run under your agency’s name, with reports on your letterhead.",
    ogImage: "/white-label/og-marketing.jpg",
    ogImageAlt: "Pixel2Tech white label marketing report on an agency letterhead",
  },
  h1: "White Label Marketing Partner for Agencies",
  lead: "Sell social media, paid ads and email marketing without hiring a marketing team. We run the work behind the scenes, and every report goes out on your letterhead.",
  definition:
    "A white label marketing agency runs marketing services that another agency sells to clients under its own brand. Pixel2Tech is a white label marketing partner in Pakistan for agencies in the US, UK and Europe, handling social media, paid ads, email and SEO with an NDA, unbranded reports and ad accounts that stay in your name.",
  fit: "Agencies whose clients want more marketing than the team can deliver, and design or web agencies adding marketing to their offer.",
  hero: {
    src: "/white-label/hero-marketing.jpg",
    alt: "White label marketing partner running campaigns for agencies",
  },
  sections: [
    {
      kind: "cards",
      heading: "White label marketing services we run for you",
      intro:
        "You keep the strategy and the client. We do the daily work, report to you, and stay out of sight.",
      columns: 3,
      items: [
        {
          title: "White label social media management",
          body: "Content calendars, post design, captions and scheduling across your clients’ social channels.",
          image: {
            src: art("content-calendar"),
            alt: "White label social media content calendar and posts",
          },
        },
        {
          title: "White label PPC and Google Ads management",
          body: "Campaign setup, keywords, ad copy, bidding and weekly optimisation on Google Ads.",
          image: { src: art("ads-dashboard"), alt: "White label Google Ads campaign dashboard" },
        },
        {
          title: "White label Facebook ads",
          body: "Meta campaigns with audiences, ad creatives and testing for leads or sales.",
          image: {
            src: "/portfolio/healthcare-meta-ad-creatives/6.webp",
            alt: "Facebook and Instagram ad creatives for a campaign",
          },
        },
        {
          title: "White label email marketing",
          body: "Newsletters, campaigns and automated flows designed and set up in Klaviyo, Mailchimp or MailerLite.",
          bodyLinks: [
            {
              text: "Klaviyo, Mailchimp or MailerLite",
              to: "/services/$slug",
              params: { slug: "email-design" },
            },
          ],
          image: { src: art("email-campaign"), alt: "Email campaign designed in Klaviyo" },
        },
        {
          title: "White label content marketing",
          body: "Blog posts, landing page copy and content writing in your client’s tone of voice.",
          image: { src: art("content-writing"), alt: "Blog post and landing page copy draft" },
        },
        {
          title: "White label SEO",
          body: "Audits, on page fixes, link building and local SEO for your clients.",
          link: { label: "See white label SEO", to: "/white-label-seo" },
          image: {
            src: art("report-seo"),
            alt: "White label SEO report with rankings and traffic",
          },
        },
      ],
    },
    {
      kind: "bullets",
      heading: "Signs you need a white label marketing partner",
      bullets: [
        "Clients ask for ads or social media, and you have to say no.",
        "Your account managers spend more time doing the work than managing clients.",
        "Hiring a specialist for each channel doesn’t make sense yet.",
        "Reports take days to put together every month.",
      ],
    },
    {
      kind: "cards",
      heading: "Why agencies choose Pixel2Tech as their white label marketing partner",
      intro:
        "Your clients judge you on results and reporting. We handle both without ever showing our name.",
      columns: 3,
      image: {
        src: art("report-marketing"),
        alt: "Monthly white label marketing report on an agency letterhead",
      },
      items: [
        {
          title: "White label reporting",
          body: "Monthly reports on your agency’s letterhead, ready to send to your client.",
        },
        {
          title: "Ad accounts stay with you",
          body: "We work inside your or your client’s ad accounts, so access and data never leave your control.",
        },
        {
          title: "Creative and landing pages in house",
          body: "Our designers, video editors and developers build the ads and pages your campaigns need, without extra suppliers.",
          bodyLinks: [
            { text: "designers", to: "/white-label-design" },
            { text: "developers", to: "/white-label-web-development" },
          ],
        },
        {
          title: "Your strategy, or ours",
          body: "Follow your plan, or let us propose channels and budgets for you to approve.",
        },
        {
          title: "NDA and one point of contact",
          body: "We sign the NDA first and work only through your account manager.",
        },
      ],
    },
    {
      kind: "cards",
      heading: "White label marketing options compared",
      intro:
        "Most agencies choose between freelance marketers, large white label resellers, new in-house hires or a partner like us. Here’s how they differ.",
      columns: 4,
      highlightLast: true,
      items: [
        {
          title: "Freelance marketers",
          body: "Good for one channel. Each channel needs another freelancer, and reporting looks different every month.",
        },
        {
          title: "Large white label resellers",
          body: "Fixed packages at scale, but little flexibility, generic reports and limited say in the creative.",
        },
        {
          title: "New in-house hires",
          body: "Full control, but one hire per channel, plus tools and training, adds up fast.",
        },
        {
          title: "Pixel2Tech",
          body: "Social, ads, email, content and SEO from one team that also designs the creative and builds the landing pages, with reports under your name and a fixed monthly quote. 140+ projects shipped and a 4.9 client rating.",
        },
      ],
    },
    {
      kind: "work",
      heading: "Recent marketing creative",
      projects: [
        {
          slug: "performance-marketing-video-ads",
          title: "Performance marketing video ads",
          body: "Ten vertical video ads, including animated ad creative and app promotions alongside creator led product demos.",
          alt: "Vertical performance marketing video ads",
        },
        {
          slug: "nayyer-carpets-creative-direction-mockups",
          title: "Nayyer Carpets creative direction and product visuals",
          body: "Creative direction, social designs and product mockups that gave the website and social posts one consistent look.",
          alt: "Nayyer Carpets social designs and product visuals",
        },
      ],
      more: { label: "See the full portfolio", href: "/portfolio" },
    },
    {
      kind: "cards",
      heading: "How a white label marketing partnership works",
      columns: 4,
      numbered: true,
      items: [
        {
          title: "Step 1: NDA and client brief",
          body: "We sign the NDA, then you share the client’s goals, channels, budgets and account access.",
        },
        {
          title: "Step 2: Plan and fixed quote",
          body: "We agree the monthly deliverables, reporting dates and a quote at partner rates.",
        },
        {
          title: "Step 3: Run and optimise",
          body: "We create, launch and improve campaigns, and update you on the schedule you set.",
        },
        {
          title: "Step 4: Report under your brand",
          body: "You get a monthly report on your letterhead, ready to send to your client.",
        },
      ],
    },
    {
      kind: "pricing",
      heading: "How white label marketing pricing works",
      intro:
        "We don’t publish a price list, because one social channel and full service ads plus SEO are different jobs. You get a fixed monthly quote at partner rates, so you know your margin before you price your client. Ad spend is paid by you or your client, separate from our fee.",
      items: [
        {
          title: "Start with one client account",
          body: "Try us on one client before you move more accounts across.",
        },
        {
          title: "Monthly plans",
          body: "Agree a monthly plan per client, with deliverables and reporting dates in writing.",
        },
        {
          title: "Changes quoted first",
          body: "If a client adds channels or campaigns, we quote them before we start.",
        },
      ],
    },
    { kind: "faq", heading: "White label marketing FAQs" },
  ],
  cta: {
    title: "Hand over your next client account",
    body: "Share the client’s goals and channels. We’ll sign the NDA, plan the work and send a fixed quote within one business day.",
  },
  schema: marketingSchema,
};

const seo: WhiteLabelPageData = {
  path: "/white-label-seo",
  crumbs: [AGENCY_CRUMB, MARKETING_CRUMB, { name: "White Label SEO", to: "/white-label-seo" }],
  seo: {
    title: "White Label SEO Services & Agency in Pakistan | Pixel2Tech",
    description:
      "White label SEO services for agencies: audits, technical SEO, content, link building and local SEO, with reports under your logo. NDA first. Get a quote.",
    ogTitle: "White Label SEO Services for Agencies | Pixel2Tech",
    ogDescription:
      "Audits, technical fixes, content, link building and local SEO, reported under your agency’s logo every month.",
    ogImage: "/white-label/og-seo.jpg",
    ogImageAlt: "Pixel2Tech white label SEO report with rankings and traffic",
  },
  h1: "White Label SEO Services for Agencies in the US, UK and Europe",
  lead: "Sell SEO under your own brand without building an SEO team. We do the audits, fixes, content and link building, and you send your clients reports with your logo on them.",
  definition:
    "White label SEO services are SEO work done by a partner that your agency sells to clients as its own. Pixel2Tech is a white label SEO agency in Pakistan that handles audits, on page and technical SEO, content, link building and local SEO for agencies, with an NDA, transparent link lists and monthly reports under your brand.",
  fit: "Agencies that want to sell SEO retainers, or have clients asking for SEO they can’t deliver in house.",
  hero: {
    src: art("report-seo"),
    alt: "White label SEO services for agencies with reports under the agency’s logo",
  },
  sections: [
    {
      kind: "cards",
      heading: "What our white label SEO services include",
      intro:
        "You own the client and the price. We deliver the SEO work and the reporting behind your name.",
      columns: 3,
      items: [
        {
          title: "White label SEO audit",
          body: "A full technical, on page and content audit with a clear list of fixes your client can understand.",
          image: { src: art("seo-audit"), alt: "White label SEO audit with a list of fixes" },
        },
        {
          title: "On page and technical SEO",
          body: "Titles, meta, headings, internal links, schema, speed and indexing fixes, done by SEO specialists working with our developers.",
          bodyLinks: [{ text: "working with our developers", to: "/white-label-web-development" }],
          image: { src: art("technical-seo"), alt: "On page and technical SEO fixes on a website" },
        },
        {
          title: "SEO content",
          body: "Keyword research, service pages and blog posts written to rank and to sound like your client.",
          image: { src: art("content-writing"), alt: "SEO blog post and service page draft" },
        },
        {
          title: "White label link building",
          body: "Outreach based link building on relevant sites, with every link listed in your report.",
          image: {
            src: art("link-list"),
            alt: "White label link building report with every link listed",
          },
        },
        {
          title: "White label local SEO",
          body: "Google Business Profile, local citations and location pages for clients who sell in one city or region.",
          image: {
            src: art("local-profile"),
            alt: "Google Business Profile optimised for local SEO",
          },
        },
        {
          title: "White label SEO reports",
          body: "Monthly reports on your letterhead, with rankings, traffic, work done and next steps.",
          image: {
            src: art("report-seo"),
            alt: "Monthly white label SEO report on an agency letterhead",
          },
        },
      ],
    },
    {
      kind: "bullets",
      heading: "Signs you need a white label SEO partner",
      bullets: [
        "Clients ask for SEO, and you send them elsewhere.",
        "You sell SEO, but the work keeps slipping behind client projects.",
        "Your current SEO provider won’t show you which links they built.",
        "Reports are confusing, and clients start asking what they pay for.",
      ],
    },
    {
      kind: "cards",
      heading: "Why agencies choose Pixel2Tech for white label SEO",
      intro: "SEO clients stay when they understand the work. We make that easy for you.",
      columns: 3,
      items: [
        {
          title: "Reports under your logo",
          body: "Clear monthly reports on your letterhead that explain the work and the results in plain words.",
        },
        {
          title: "Every link listed",
          body: "You see every backlink we build, so you can stand behind your reports.",
        },
        {
          title: "No guaranteed rankings",
          body: "We never promise number one positions. We promise honest work, clear reporting and steady progress.",
        },
        {
          title: "SEO, content and developers in one team",
          body: "Technical fixes, new pages and content are done in house, so recommendations don’t sit waiting for a developer.",
        },
        {
          title: "NDA and one point of contact",
          body: "We sign the NDA first and work only through your account manager.",
        },
      ],
    },
    {
      kind: "cards",
      heading: "White label SEO options compared",
      intro:
        "Most agencies choose between SEO reseller platforms, freelance SEO specialists, an in-house SEO hire or a partner like us. Here’s how they differ.",
      columns: 4,
      highlightLast: true,
      items: [
        {
          title: "SEO reseller platforms",
          body: "Fixed packages that are easy to buy, but links and content are often hidden, and every client gets the same plan.",
        },
        {
          title: "Freelance SEO specialists",
          body: "Good for audits or one off fixes. Content, link building and development usually need other people.",
        },
        {
          title: "An in-house SEO hire",
          body: "Full control, but one person rarely covers technical SEO, content and outreach, and tools add to the cost.",
        },
        {
          title: "Pixel2Tech",
          body: "Audits, technical fixes, content, link building and local SEO from one team with developers in house, transparent links and reports under your brand. 140+ projects shipped and a 4.9 client rating.",
        },
      ],
    },
    {
      kind: "cards",
      heading: "How white label SEO works with us",
      columns: 4,
      numbered: true,
      items: [
        {
          title: "Step 1: NDA and client details",
          body: "We sign the NDA, then you share the client’s website, goals and access to Search Console and analytics.",
        },
        {
          title: "Step 2: Audit and plan",
          body: "We audit the site and agree the monthly work, keywords and reporting dates with you.",
        },
        {
          title: "Step 3: Monthly SEO work",
          body: "We fix, write and build links each month, and update you on the schedule you set.",
        },
        {
          title: "Step 4: Report under your brand",
          body: "You get a monthly report on your letterhead, ready to send to your client.",
        },
      ],
    },
    {
      kind: "pricing",
      heading: "How white label SEO pricing works",
      intro:
        "We don’t publish a price list, because a local business and a large online store need different SEO work. You get a fixed monthly quote per client at partner rates, so you know your margin before you price your client.",
      items: [
        {
          title: "Start with one client",
          body: "Try us on one client website before you move more accounts across.",
        },
        {
          title: "Monthly SEO packages",
          body: "Agree the monthly deliverables per client, such as fixes, content pieces and links, in writing.",
        },
        {
          title: "Changes quoted first",
          body: "If a client wants extra pages or links, we quote them before we start.",
        },
      ],
    },
    { kind: "faq", heading: "White label SEO FAQs" },
  ],
  cta: {
    title: "Start selling SEO under your brand",
    body: "Share one client website. We’ll sign the NDA, review the site and send a fixed monthly quote within one business day.",
  },
  schema: seoSchema,
};

export const WHITE_LABEL = { agency, webDevelopment, design, marketing, seo } as const;

/** FAQ items, in the order and words of the page's FAQPage schema. */
export function whiteLabelFaqs(page: WhiteLabelPageData) {
  const node = page.schema["@graph"].find((entry) => entry["@type"] === "FAQPage");
  const questions = (node?.mainEntity ?? []) as {
    name: string;
    acceptedAnswer: { text: string };
  }[];
  return questions.map((item) => ({ q: item.name, a: item.acceptedAnswer.text }));
}

/** Head tags: the supplied meta set and the one supplied JSON-LD graph. */
export function whiteLabelHead(page: WhiteLabelPageData) {
  const url = `${SITE.url}${page.path}`;
  const { title, description, ogTitle, ogDescription, ogImageAlt } = page.seo;
  const image = `${SITE.url}${page.seo.ogImage}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: ogImageAlt },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle },
      { name: "twitter:description", content: ogDescription },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: ogImageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(page.schema) }],
  };
}
