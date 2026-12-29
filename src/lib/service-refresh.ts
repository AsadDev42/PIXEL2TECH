import type { FaqItem } from "@/components/faq";
import type { InlineLink } from "@/components/linked-text";
import nayyerRoomMockup from "@/assets/nayyer-mockup-18.png.asset.json";
import adCreativeSchema from "@/lib/service-schemas/ad-creative-design.json";
import brandingSchema from "@/lib/service-schemas/branding-and-design.json";
import conceptSchema from "@/lib/service-schemas/concept-creation.json";
import designSystemsSchema from "@/lib/service-schemas/design-systems.json";
import ebookSchema from "@/lib/service-schemas/ebook-and-report-design.json";
import illustrationSchema from "@/lib/service-schemas/illustration-design.json";
import packagingSchema from "@/lib/service-schemas/packaging-design.json";
import presentationSchema from "@/lib/service-schemas/presentation-design.json";
import printSchema from "@/lib/service-schemas/print-design.json";
import socialSchema from "@/lib/service-schemas/social-media-design.json";
import websiteSchema from "@/lib/service-schemas/website-development.json";
import commerceSchema from "@/lib/service-schemas/wordpress-and-shopify.json";

/**
 * December 2026 content and SEO refresh for twelve service pages: the page
 * copy, meta tags and ready-made JSON-LD supplied by the SEO team.
 *
 * - Page copy keeps the existing template. The new sections ("signs", "why"
 *   and "compared") reuse the existing card styles.
 * - FAQ answers are read from the schema file, so the visible text and the
 *   FAQPage JSON-LD are always word for word the same.
 * - Truth rules: no invented clients, numbers or prices. The "140+ projects"
 *   and "4.9 client rating" figures come from the supplied copy and match
 *   the site-wide stats.
 */

/**
 * Refreshed pages whose copy is English only so far. Their translated URLs
 * (/de/..., /fr/... and so on) keep rendering the previously published page,
 * so a visitor never gets a half-English page. Remove a slug from this list
 * once its new copy is translated.
 */
export const REFRESH_ENGLISH_ONLY: ReadonlySet<string> = new Set([
  "concept-creation",
  "print-design",
  "packaging-design",
  "website-development",
  "wordpress-and-shopify",
  "design-systems",
]);

type AudienceKey = "startups" | "smbs" | "dtc" | "agencies";

export type RefreshCard = {
  title: string;
  desc: string;
  links?: readonly InlineLink[];
  /** Links inside the card heading. */
  titleLinks?: readonly InlineLink[];
  /** Card image under /public. Illustrative artwork is labelled inside the image. */
  image?: { src: string; alt: string };
};

type ImagePosition = "top" | "center" | "bottom";

/**
 * A project card where the supplied copy differs from the portfolio entry.
 * Images are real work from the same project, chosen so the supplied alt text
 * describes what the picture shows.
 */
export type RefreshProject = {
  /** Card heading, when the supplied wording differs from the portfolio title. */
  title?: string;
  note?: string;
  image?: { src: string; position?: ImagePosition };
  /** Turns the card heading into a link to a service page. */
  titleLink?: { slug: string };
};

export type ServiceRefresh = {
  /** Last breadcrumb label (the schema breadcrumb uses the same wording). */
  crumb: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
  h1: string;
  /** Visible hero text. */
  intro: string;
  /** Short answer under the hero text. */
  quick: { text: string; links?: readonly InlineLink[] };
  fit: string;
  tags?: string[];
  what: { heading: string; intro?: string; whenHelps?: string; cards: RefreshCard[] };
  signs?: {
    heading: string;
    items: string[];
    /** Link shown under the list. */
    link?: { label: string; to: "/website-redesign-services" };
  };
  why: { heading: string; intro: string; cards: RefreshCard[] };
  compared: { heading: string; intro: string; cards: RefreshCard[] };
  /** H2 above the project cards, or above the working sample when no projects exist. */
  workHeading?: string;
  /** Alt text for the hero image and for each project card, keyed by portfolio slug. */
  alts?: { hero: string; cards: Record<string, string> };
  /**
   * A hero image that matches the supplied alt text. `slug` is the portfolio
   * project it comes from and links to; illustrative artwork has none.
   */
  hero?: { slug?: string; src: string; position?: ImagePosition; caption?: string };
  /** Page-specific social sharing image under /public (1200x630). */
  ogImage?: string;
  /** Brief for a page without project cards; replaces the shared first-phase box. */
  brief?: { body: string; inputs: string[] };
  /** New introduction for the working sample on a page without project cards. */
  example?: { scenario: string };
  /** Project card overrides, keyed by portfolio slug. */
  projects?: Record<string, RefreshProject>;
  /** Date of the last content change (YYYY-MM-DD), used as the sitemap lastmod. */
  updated?: string;
  who: {
    heading: string;
    audiences: Record<AudienceKey, string>;
    links?: Partial<Record<AudienceKey, readonly InlineLink[]>>;
  };
  process: {
    heading: string;
    intro?: string;
    steps: { title: string; desc: string }[];
  };
  pricing: {
    heading: string;
    intro: string;
    drivers: string[];
    /** Replaces the shared "third party costs" point when the costs differ by service. */
    thirdParty?: { title: string; desc: string };
  };
  faqHeading: string;
  /** Links inside FAQ answers, by question index. */
  faqLinks?: Record<number, readonly InlineLink[]>;
  ctaTitle: string;
  ctaBody: string;
  schema: { "@graph": { "@type": string; mainEntity?: unknown }[] };
};

type SchemaFaq = { name: string; acceptedAnswer: { text: string } };

/** The visible FAQ list, built from the supplied FAQPage schema. */
export function faqsFromSchema(
  schema: ServiceRefresh["schema"],
  links: ServiceRefresh["faqLinks"] = {},
): FaqItem[] {
  const faq = schema["@graph"].find((node) => node["@type"] === "FAQPage");
  const entities = (faq?.mainEntity ?? []) as SchemaFaq[];
  return entities.map((entity, index) => ({
    q: entity.name,
    a: entity.acceptedAnswer.text,
    ...(links[index] ? { links: links[index] } : {}),
  }));
}

const SERVICE_LINK = (text: string, slug: string): InlineLink => ({
  text,
  to: "/services/$slug",
  params: { slug },
});

export const SERVICE_REFRESH: Record<string, ServiceRefresh> = {
  /* ---------------------------------------------------------------------- */
  "ad-creative-design": {
    crumb: "Ad creative design",
    metaTitle: "Ad Creative Design for Meta & Google Ads | Pixel2Tech",
    metaDescription:
      "Ad creative design for Meta, Google, LinkedIn and TikTok. Static, carousel and video ad designs in test variations, from one growth team. Get a fixed quote.",
    ogTitle: "Ad Creative Design for Meta, Google, LinkedIn and TikTok",
    ogDescription:
      "Static, carousel and video ad designs built around one clear test, sized for every placement. One fixed quote.",
    ogImageAlt: "Ad creative design examples by Pixel2Tech for Meta and Google Ads",
    h1: "Ad Creative Design for Campaigns That Need New Ideas to Test",
    intro:
      "Static, carousel and video ad designs built around one offer, one audience and one clear idea to test. Our ad graphic design team lays out every concept for Meta, Google, LinkedIn and TikTok.",
    quick: {
      text: "Ad creative design is the image, video and on-image copy of a paid ad, laid out for each placement. Pixel2Tech designs static, carousel and video ads for Meta, Google, LinkedIn and TikTok, in test variations, for a fixed quote.",
      links: [{ text: "fixed quote", to: "/pricing" }],
    },
    fit: "Brands and agencies that run paid ads and need fresh ad designs every month.",
    tags: ["Static ads", "Video ads", "Test variations"],
    what: {
      heading: "Ad designs your media buyer can test",
      intro:
        "We separate the offer, audience and action, then build different hooks around that brief. Each concept gets a clear layout for the placement it runs in. Variations change one agreed element, such as the headline or product image, so your team compares ideas instead of unrelated designs.",
      whenHelps:
        "Your next campaign needs fresh creative, but the brief mixes several offers, audiences and placements. Resizing the same busy graphic gives you more files, not a clearer idea to test.",
      cards: [
        {
          title: "Static ad designs",
          image: {
            src: "/service-cards/ad-creative-design/static-ads.webp",
            alt: "Single-image ad with one headline and one button",
          },
          desc: "Single-image ads for Meta, Google Display and LinkedIn, including Facebook ad design, with one message and one call to action per design.",
        },
        {
          title: "Carousel ads",
          image: {
            src: "/service-cards/ad-creative-design/carousel-ads.webp",
            alt: "Three-card carousel ad showing product, feature and steps",
          },
          desc: "Multi-card ads that walk through products, features or steps, with each card readable on its own.",
        },
        {
          title: "Creative video ads",
          image: {
            src: "/service-cards/ad-creative-design/video-ads.webp",
            alt: "Video ad on a phone with captions and an edit timeline",
          },
          desc: "Short video ads cut from your footage or built from product shots and motion graphics, with captions for people who watch with the sound off.",
          links: [SERVICE_LINK("motion graphics", "motion-design")],
        },
        {
          title: "Test variations",
          image: {
            src: "/service-cards/ad-creative-design/test-variations.webp",
            alt: "Three versions of one ad with different hooks",
          },
          desc: "Several hooks, headlines or images on the same core ad, so you can see which angle gets results.",
        },
        {
          title: "Placement sizes",
          image: {
            src: "/service-cards/ad-creative-design/placement-sizes.webp",
            alt: "One ad laid out in 1:1, 4:5, 9:16 and 300×250 sizes",
          },
          desc: "Every approved design laid out for the placements you run, such as 1:1, 4:5, 9:16 and the standard Google Display sizes.",
        },
        {
          title: "Banner ad design",
          image: {
            src: "/service-cards/ad-creative-design/banner-ads.webp",
            alt: "Web banner ads in wide, tall and square formats",
          },
          desc: "Web banner ad design and affiliate banner sets in tall, square and wide formats for display networks and partners.",
        },
      ],
    },
    why: {
      heading: "Why brands choose Pixel2Tech for ad creative design",
      intro:
        "Good advertising creative design is more than a nice image. It gives the viewer one reason to click and gives your team one clear result to read.",
      cards: [
        {
          title: "Built to test, not only to look good",
          desc: "Every batch answers one creative question, such as which hook or which product image works best.",
        },
        {
          title: "One team from ad to landing page",
          desc: "The same growth team can design your social media ads, edit the video and build the page the ad leads to, so the message stays the same from click to checkout.",
          links: [
            SERVICE_LINK("social media ads", "social-media-design"),
            SERVICE_LINK("build the page the ad leads to", "website-development"),
          ],
        },
        {
          title: "Every size laid out by hand",
          desc: "We adjust crops and text for each placement instead of stretching one design across every format.",
        },
        {
          title: "Editable files you own",
          desc: "You get the exports and, where agreed, the source files, so your team can update offers later.",
        },
        {
          title: "One launch set or a monthly supply",
          desc: "Start with a first set of digital ad designs, then move to a regular monthly batch when you know what works.",
        },
      ],
    },
    compared: {
      heading: "Ad creative design options compared",
      intro:
        "Most brands pick between a freelancer, a design subscription or an agency for their ad designs. Here's how they differ.",
      cards: [
        {
          title: "Freelance marketplaces",
          desc: "Low starting prices and quick hires. Quality changes from one designer to the next, and you still plan the test and brief every size yourself.",
        },
        {
          title: "Unlimited design subscriptions",
          desc: "A flat monthly fee and a request queue. Good for volume, but work waits in line, and video ads, landing pages and test planning usually sit outside the plan.",
        },
        {
          title: "Pixel2Tech",
          desc: "One fixed quote per project and no monthly lock in. Static ads, creative video ads and the landing page come from the same team, planned around one clear test. 140+ projects shipped and a 4.9 client rating since 2023.",
          links: [SERVICE_LINK("creative video ads", "video-editing-and-ads")],
        },
      ],
    },
    workHeading: "Recent ad creative projects",
    alts: {
      hero: "Healthcare Meta ad creative design by Pixel2Tech",
      cards: {
        "healthcare-meta-ad-creatives": "Healthcare Meta ad creatives for clinics",
        "affinity-law-social-media-ad-creatives":
          "Affinity Law social media and ad creatives for Meta and Google Ads",
        "jacques-international-affiliate-banner-designs":
          "Jacques International affiliate banner ad design in tall, square and wide sizes",
      },
    },
    who: {
      heading: "Who our ad design services are for",
      audiences: {
        startups:
          "You are starting paid ads and need a first set of ad designs in a few angles to learn what your buyers respond to.",
        smbs: "Your ads have run the same image for months, and no one on the team has time to design new versions.",
        dtc: "You need new product ads every week to test on Meta and TikTok and to replace the ones that stop performing.",
        agencies:
          "You need extra ad graphic design capacity for client accounts, in each client's brand and to your deadlines.",
      },
    },
    process: {
      heading: "How our ad creative design process works",
      intro:
        "You receive the approved concepts, named test variations and placement exports listed in the scope. Your media buyer checks the files against the campaign setup before publishing.",
      steps: [
        {
          title: "Define the test",
          desc: "Share the offer, audience, landing page and assets. We agree which creative question the batch should answer and which placements it must cover.",
        },
        {
          title: "Choose the visual angles",
          desc: "Review concept layouts with different hooks and a clear call to action, then pick the directions to develop.",
        },
        {
          title: "Build controlled variations",
          desc: "We design the agreed headline, image or opening variations and adapt crops and text for each format.",
        },
        {
          title: "Check the export set",
          desc: "Review final wording, offer details, safe areas and file names together. We supply the exports for your team to upload, with source files where agreed.",
        },
      ],
    },
    pricing: {
      heading: "How ad creative design pricing works",
      intro:
        "We don't publish a price list, because scope varies too much from one project to the next. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Number of ad concepts and variations",
        "Static and carousel ads only, or creative video ads as well",
        "Platforms and placement sizes",
        "Whether we write the on-image copy",
        "A one-off launch set or a monthly volume",
      ],
    },
    faqHeading: "Ad creative design FAQs",
    faqLinks: {
      5: [{ text: "extra design capacity for agencies", to: "/white-label-agency" }],
      6: [{ text: "free scoping call", to: "/contact" }],
    },
    ctaTitle: "Get a fixed quote for your ad creative design",
    ctaBody:
      "Tell us the offer, the audience and where your ads run. We'll reply within one business day with next steps.",
    schema: adCreativeSchema,
  },

  /* ---------------------------------------------------------------------- */
  "social-media-design": {
    crumb: "Social media design",
    metaTitle: "Social Media Design Services for Brands | Pixel2Tech",
    metaDescription:
      "Social media design services for Instagram, Facebook, LinkedIn and TikTok. Social media graphic design for posts, carousels, stories and editable templates.",
    ogTitle: "Social Media Design for Instagram, LinkedIn and TikTok",
    ogDescription:
      "On brand posts, carousels, stories and editable templates from one design team. One fixed quote.",
    ogImageAlt: "Social media graphic design examples by Pixel2Tech for Instagram and Facebook",
    h1: "Social Media Design That Keeps Every Post On Brand",
    intro:
      "Social media graphic design for posts, carousels and stories, with reusable templates for every channel you publish on.",
    quick: {
      text: "Social media design is the visual side of your posts, carousels and stories. Pixel2Tech designs on brand social media graphics and editable templates for Instagram, Facebook, LinkedIn and TikTok, for a fixed quote.",
      links: [{ text: "fixed quote", to: "/pricing" }],
    },
    fit: "Brands and agencies that post on Instagram, Facebook, LinkedIn or TikTok every week and want every post to look like the same brand.",
    tags: ["Posts", "Carousels", "Templates"],
    what: {
      heading: "What our social media design services include",
      intro:
        "We start with the content your team actually publishes, then set layouts for recurring formats such as offers, tips and product launches. A first batch sets the visual style. Editable templates use the same type, image treatment and spacing, with room for real headline lengths.",
      whenHelps:
        "Different people make your weekly posts from old files, so offers and announcements look disconnected. Your team needs one visual system that still works when the topic or platform changes.",
      cards: [
        {
          title: "Social media post design",
          image: {
            src: "/service-cards/social-media-design/post.webp",
            alt: "Single-image social media feed post announcing something new",
          },
          desc: "Single-image feed posts for launches, offers, tips and announcements, sized for each platform.",
        },
        {
          title: "Instagram carousel design",
          image: {
            src: "/service-cards/social-media-design/carousel.webp",
            alt: "Instagram carousel slide with three numbered steps",
          },
          desc: "Multi-slide posts for guides, routines and product comparisons, with one point per slide.",
        },
        {
          title: "Stories",
          image: {
            src: "/service-cards/social-media-design/stories.webp",
            alt: "Three vertical story frames with safe areas marked",
          },
          desc: "Vertical 9:16 story frames with space kept clear for stickers, links and platform buttons.",
        },
        {
          title: "Profile covers and highlights",
          image: {
            src: "/service-cards/social-media-design/covers.webp",
            alt: "Profile cover image with highlight icons",
          },
          desc: "Cover images, banners and highlight icons for your Facebook, LinkedIn, YouTube and Instagram profiles.",
        },
        {
          title: "Editable templates",
          image: {
            src: "/service-cards/social-media-design/templates.webp",
            alt: "Editable post template with named layers",
          },
          desc: "Post and story templates in Figma, or in Canva if your team works there, so new posts keep the same style.",
        },
        {
          title: "A visual style for your feed",
          image: {
            src: "/service-cards/social-media-design/feed-style.webp",
            alt: "Feed style board with colours, type, photo treatment and grid",
          },
          desc: "Rules for colors, type, photo treatment and layout, so every post looks like it comes from the same brand.",
        },
      ],
    },
    why: {
      heading: "Why brands choose Pixel2Tech for social media graphics design",
      intro:
        "A graphic designer for social media should make your feed easier to run, not harder. That is how we build every batch.",
      cards: [
        {
          title: "One look on every channel",
          desc: "Instagram post design, LinkedIn posts and Facebook graphics follow the same style, so people recognize your brand anywhere.",
        },
        {
          title: "Templates your team can really use",
          desc: "Brand elements stay locked and text areas are sized for real captions, so your team can design Facebook posts and stories without starting over.",
        },
        {
          title: "Organic posts and ads from one team",
          desc: "The same growth team can design your posts, your paid social ads and your video edits, so everything matches.",
        },
        {
          title: "Checked at phone size",
          desc: "We check every layout on a phone screen and keep key text clear of platform buttons and overlays.",
        },
        {
          title: "One batch or a monthly supply",
          desc: "Start with one launch batch, then move to a monthly set of posts, stories and carousels.",
        },
      ],
    },
    compared: {
      heading: "Social media design options compared",
      intro:
        "Most brands choose between doing it in house with templates, hiring a freelancer or working with a design team. Here's how they differ.",
      cards: [
        {
          title: "Do it yourself with templates",
          desc: "Free or cheap to start. Posts end up looking like everyone else's, and someone on your team still spends hours every week designing.",
        },
        {
          title: "Freelancers and design subscriptions",
          desc: "Good for single posts. Style drifts when the designer changes, and paid social ads and video usually need another supplier.",
          links: [SERVICE_LINK("paid social ads", "ad-creative-design")],
        },
        {
          title: "Pixel2Tech",
          desc: "One visual style, editable templates your team can use, and organic posts, paid ads and video edits from the same team. One fixed quote, no monthly lock in. 140+ projects shipped and a 4.9 client rating since 2023.",
          links: [SERVICE_LINK("video edits", "video-editing-and-ads")],
        },
      ],
    },
    workHeading: "Recent social media design projects",
    alts: {
      hero: "Skin care social media design by Pixel2Tech",
      cards: {
        "skin-care-social-media-creatives":
          "Skin care social media creatives for Instagram and Facebook",
        "food-and-drink-social-media-creatives":
          "Food and drink social media post design for cafes and restaurants",
        "jacques-international-social-media-post-designs":
          "Jacques International social media post designs for a fashion brand",
      },
    },
    who: {
      heading: "Who our social media graphic design services are for",
      audiences: {
        startups:
          "You need a social presence that looks as credible as your product, and you don't have a full-time designer.",
        smbs: "Whoever has a spare hour makes your posts, and no two of them look alike.",
        dtc: "You launch products and offers often and need posts, stories and carousels ready for each one.",
        agencies:
          "You need a design team to produce social media design for client accounts, in each client's brand.",
      },
      links: {
        agencies: [
          {
            text: "a design team to produce social media design for client accounts",
            to: "/white-label-agency",
          },
        ],
      },
    },
    process: {
      heading: "How our social media design process works",
      intro:
        "You receive the approved post exports and the agreed editable templates. Before sign-off, your team checks that real text and photos fit the layouts.",
      steps: [
        {
          title: "Map the next content batch",
          desc: "List upcoming offers, announcements and recurring topics with their platforms. We agree quantities, formats and who supplies captions, images and approvals.",
        },
        {
          title: "Approve the feed style",
          desc: "We apply your brand to a few posts and story frames. Review type, images and hierarchy before we extend the style.",
        },
        {
          title: "Design the platform versions",
          desc: "We build the approved batch with carousel sequences and vertical crops where needed, and check each layout at phone size.",
        },
        {
          title: "Prepare repeatable templates",
          desc: "We organize the editable templates and final exports. Test real content in the templates before sign-off.",
        },
      ],
    },
    pricing: {
      heading: "How social media design pricing works",
      intro:
        "We don't publish a price list, because scope varies too much from one project to the next. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Number of posts, stories and carousels",
        "Number of platforms",
        "Templates and how many layouts each has",
        "Whether we write the on-image text",
        "A one-off batch or a monthly supply",
      ],
    },
    faqHeading: "Social media design FAQs",
    faqLinks: {
      0: [SERVICE_LINK("same colours, type and layouts", "branding-and-design")],
      5: [{ text: "free scoping call", to: "/contact" }],
    },
    ctaTitle: "Get a fixed quote for your social media design",
    ctaBody:
      "Tell us your platforms, your posting plan and what looks off today. We'll reply within one business day with next steps.",
    schema: socialSchema,
  },

  /* ---------------------------------------------------------------------- */
  "presentation-design": {
    crumb: "Presentation design",
    metaTitle: "Presentation Design Services & Pitch Decks | Pixel2Tech",
    metaDescription:
      "Presentation design services for pitch decks, sales decks and PowerPoint design. Editable PowerPoint, Google Slides and Keynote files. Get a fixed quote.",
    ogTitle: "Presentation Design Services for Pitch Decks and Sales Decks",
    ogDescription:
      "Clear, on brand slides in PowerPoint, Google Slides or Keynote, with editable templates. One fixed quote.",
    ogImageAlt: "Pitch deck and PowerPoint presentation design by Pixel2Tech",
    h1: "Presentation Design Services That Make Your Point",
    intro:
      "PowerPoint design, pitch deck design and sales decks shaped into a clear story, with readable slides and editable files your team can update.",
    quick: {
      text: "Presentation design services turn your content into clear, on brand slides. Pixel2Tech designs pitch decks, sales decks and PowerPoint templates in PowerPoint, Google Slides, Keynote or Figma, for a fixed quote.",
      links: [{ text: "fixed quote", to: "/pricing" }],
    },
    fit: "Startups preparing an investor pitch, and teams whose sales decks all look different.",
    tags: ["Pitch decks", "PowerPoint", "Google Slides"],
    what: {
      heading: "Presentation design for every kind of deck",
      intro:
        "We first ask whether the deck will be presented, sent ahead or both, then organize your material around the decision your audience needs to make. Sample slides set the visual direction before the full deck is built. Charts keep their source figures while labels and layouts make the message clear.",
      whenHelps:
        "Your pitch has the right information, but crowded slides hide the main point. Charts need explaining, old layouts clash, and the deck reads differently when someone opens it without a presenter.",
      cards: [
        {
          title: "Pitch deck design",
          image: {
            src: "/service-cards/presentation-design/pitch-deck.webp",
            alt: "Pitch deck slides for problem, product, market and ask",
          },
          desc: "Investor decks where the problem, product, market, business model and ask each get a clear slide.",
        },
        {
          title: "Sales decks",
          image: {
            src: "/service-cards/presentation-design/sales-deck.webp",
            alt: "Sales deck slide with offer, proof, pricing and next steps",
          },
          desc: "Decks your sales team can present or send, with slides for the offer, proof, pricing and next steps.",
        },
        {
          title: "PowerPoint presentation templates",
          image: {
            src: "/service-cards/presentation-design/templates.webp",
            alt: "Slide master with title, column, chart and quote layouts",
          },
          desc: "PowerPoint, Google Slides and Keynote templates with master layouts, so your team builds new decks in the same style.",
        },
        {
          title: "Infographics and data visualization",
          image: {
            src: "/service-cards/presentation-design/infographics.webp",
            alt: "Bar chart, donut chart and process graphic for slides",
          },
          desc: "Charts, diagrams and process graphics built from your numbers, with one main point per chart.",
        },
        {
          title: "Deck redesign",
          image: {
            src: "/service-cards/presentation-design/redesign.webp",
            alt: "Crowded slide before and a clear slide after redesign",
          },
          desc: "Your existing content rebuilt with professional PPT design, with text cut down so each slide makes one point.",
        },
        {
          title: "Editable source files",
          image: {
            src: "/service-cards/presentation-design/source-files.webp",
            alt: "Deck files for PowerPoint, Google Slides, Keynote and Figma",
          },
          desc: "Native PowerPoint, Google Slides, Keynote or Figma files your team can update, with fonts and images organized.",
        },
      ],
    },
    why: {
      heading: "Why teams choose Pixel2Tech as their presentation designers",
      intro:
        "Good PowerPoint slide design helps one person make a decision. Every deck we build starts from that decision, not from a template.",
      cards: [
        {
          title: "Story first, design second",
          desc: "We agree the slide order with you before any styling, so the deck makes sense from the first slide to the ask.",
        },
        {
          title: "Works with or without a presenter",
          desc: "Investors and buyers often read a pitch deck alone. Each slide carries one clear message, and speaker notes hold the detail.",
        },
        {
          title: "Native, editable files",
          desc: "We build in the tool you present from, with master layouts and editable charts, so your team never has to rebuild a slide.",
        },
        {
          title: "One team for brand, deck and website",
          desc: "The same growth team can design your brand, your website and your deck, so they all look and sound the same.",
          links: [
            SERVICE_LINK("design your brand", "branding-and-design"),
            SERVICE_LINK("your website", "website-development"),
          ],
        },
        {
          title: "Clear review points",
          desc: "You approve key slides first, then the full deck, so changes happen early and on schedule.",
        },
      ],
    },
    compared: {
      heading: "Presentation design options compared",
      intro:
        "Most teams choose between a template, a freelancer or a presentation design team. Here's how they differ.",
      cards: [
        {
          title: "Ready made templates",
          desc: "Cheap and fast. Your content gets squeezed into someone else's layout, and investors have seen the same slides many times.",
        },
        {
          title: "Freelance designers",
          desc: "Good for a quick polish. Most work on the look only, so the story, the charts and the editable master template often stay unsolved.",
        },
        {
          title: "Pixel2Tech",
          desc: "We fix the slide order first, then design in your tool with master layouts and editable charts. Brand, deck and website can come from the same team. One fixed quote. 140+ projects shipped and a 4.9 client rating since 2023.",
        },
      ],
    },
    workHeading: "See what our pitch deck design work includes",
    who: {
      heading: "Who our presentation design services are for",
      audiences: {
        startups:
          "You are raising a round and need a pitch deck that explains the business to investors who read it without you in the room.",
        smbs: "Your team builds sales presentations from old slides, and every deck looks different.",
        dtc: "You pitch to retailers, distributors or partners and need a deck that shows your products and numbers clearly.",
        agencies:
          "You need presentation designers who can build client decks in each client's brand and to your deadlines.",
      },
      links: {
        startups: [
          {
            text: "raising a round",
            to: "/blog/$slug",
            params: { slug: "startup-investor-ready-guide" },
          },
        ],
        agencies: [
          { text: "presentation designers who can build client decks", to: "/white-label-agency" },
        ],
      },
    },
    process: {
      heading: "How our presentation design process works",
      steps: [
        {
          title: "Share your content and audience",
          desc: "Send your current deck, outline or notes, your brand files and the tool you present in. Tell us who will see the deck.",
        },
        {
          title: "Agree the slide order",
          desc: "We turn your material into a slide-by-slide outline, so the story is fixed before design starts.",
        },
        {
          title: "Approve the key slides",
          desc: "We design a few key slides in the new style. Once you approve them, we build the rest of the deck to match.",
        },
        {
          title: "Hand over editable files",
          desc: "You get the final deck, master layouts, editable charts and speaker notes in your chosen tool.",
        },
      ],
    },
    pricing: {
      heading: "How presentation design pricing works",
      intro:
        "We don't publish a price list, because scope varies too much from one project to the next. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Number of slides",
        "How ready your content is",
        "Number of charts and infographics",
        "A deck only, or a deck with a template",
        "PowerPoint, Google Slides, Keynote or Figma",
      ],
    },
    faqHeading: "Presentation design FAQs",
    faqLinks: { 1: [{ text: "free scoping call", to: "/contact" }] },
    ctaTitle: "Get a fixed quote for your presentation design",
    ctaBody:
      "Send your current deck or outline and tell us who will see it. We'll reply within one business day with next steps.",
    schema: presentationSchema,
  },

  /* ---------------------------------------------------------------------- */
  "illustration-design": {
    crumb: "Illustration design",
    metaTitle: "Illustration Services & Illustration Agency | Pixel2Tech",
    metaDescription:
      "Illustration services for brands, apps and publishers. Brand illustrations, icon sets, editorial and book art in one style, with full rights. Get a fixed quote.",
    ogTitle: "Illustration Services for Brands | Pixel2Tech",
    ogDescription:
      "Custom brand illustrations, icon sets, editorial and book art drawn in one style, with layered files and full rights. Fixed quote.",
    ogImageAlt: "Pixel2Tech illustration services: brand illustrations and icon set in one style",
    h1: "Illustration Services for Brands That Want One Recognisable Style",
    intro:
      "Custom brand illustrations, icon sets, spot and editorial art drawn in one consistent style, so every page, post and pack looks like it comes from the same brand.",
    quick: {
      text: "Illustration services cover custom artwork your business owns, from brand illustrations and icons to book and packaging art. Pixel2Tech is an illustration agency that draws the full set in one style and prepares it for web, app and print, for a fixed quote.",
    },
    fit: "Brands, publishers and agencies that want artwork drawn for them, not picked from a stock library.",
    what: {
      heading: "Custom illustration designed around your brand",
      intro:
        "We start with where each piece will live: a homepage, an app screen, a pack or a book page. Then we agree one style for line, colour and detail, so the tenth illustration matches the first.",
      cards: [
        {
          title: "Brand illustrations",
          image: {
            src: "/service-cards/illustration-design/brand.webp",
            alt: "Flat brand illustration of a person presenting a website",
          },
          desc: "Hero scenes, characters and visual metaphors that explain what you do and make your brand easy to spot.",
        },
        {
          title: "Custom icon sets",
          image: {
            src: "/service-cards/illustration-design/icons.webp",
            alt: "Set of twelve line icons drawn in one style",
          },
          desc: "Icons for websites, apps and documents, drawn on the same grid and stroke so they stay clear at small sizes.",
        },
        {
          title: "Spot illustrations",
          image: {
            src: "/service-cards/illustration-design/spot.webp",
            alt: "Small spot drawings of a rocket, a light bulb and a paper plane",
          },
          desc: "Small drawings that break up long pages, explain a feature or guide the eye to the next step.",
        },
        {
          title: "Editorial illustration",
          image: {
            src: "/service-cards/illustration-design/editorial.webp",
            alt: "Article layout with an illustration of a person searching a path",
          },
          desc: "Artwork for blog posts, reports and articles that shows the idea behind the headline.",
        },
        {
          title: "Book illustration",
          image: {
            src: "/service-cards/illustration-design/book.webp",
            alt: "Illustrated book cover and inside spread",
          },
          desc: "Covers and inside pages for children's books, guides and branded books, prepared for print and eBook.",
          links: [SERVICE_LINK("eBook", "ebook-and-report-design")],
        },
        {
          title: "Packaging illustration",
          image: {
            src: "/service-cards/illustration-design/packaging.webp",
            alt: "Box and jar with a leaf pattern illustration",
          },
          desc: "Artwork for labels, boxes and merchandise, sized for the files your printer needs.",
        },
      ],
    },
    signs: {
      heading: "Signs your brand needs custom illustration",
      items: [
        "Your website and posts use the same stock images as your competitors.",
        "Different freelancers drew different pieces, and nothing matches.",
        "AI images look off brand, and you're not sure you can use them commercially.",
        "Your product is hard to explain with photos alone.",
      ],
    },
    why: {
      heading: "Why brands choose Pixel2Tech for illustration services",
      intro:
        "Hiring an illustrator is easy. Getting a full set that still matches after 30 pieces is the hard part.",
      cards: [
        {
          title: "One style, agreed before the full set",
          desc: "You approve one or two sample pieces first, so there are no surprises halfway through.",
        },
        {
          title: "Checked at the size it will be used",
          desc: "We test every piece on a phone screen, a slide or a printed pack, and remove detail that disappears when it's small.",
        },
        {
          title: "Illustration that matches your brand and website",
          desc: "The same team can design your brand identity and build your website, so the drawings match your colours, type and layouts.",
          links: [SERVICE_LINK("brand identity", "branding-and-design")],
        },
        {
          title: "Final art by illustrators, clear AI rules",
          desc: "Our illustrators create the final artwork. If AI is used at the idea stage, we tell you first, so you know exactly what you're getting.",
        },
        {
          title: "Full rights and layered files",
          desc: "You get layered source files, web and print exports, a short style sheet and full rights once the project is paid.",
        },
      ],
    },
    compared: {
      heading: "Illustration options compared",
      intro:
        "Most brands choose between stock art, AI tools, a freelance illustrator or an illustration agency. Here's how they differ.",
      cards: [
        {
          title: "Stock illustration",
          desc: "Cheap and instant. The same art shows up on other brands' sites, and it rarely shows what makes your business different.",
        },
        {
          title: "AI image tools",
          desc: "Fast for ideas. Styles drift from one image to the next, details go wrong, and commercial rights aren't always clear.",
        },
        {
          title: "Freelance illustrators",
          desc: "Great for one piece. When the illustrator changes or gets busy, the style changes too, and icons, web layouts and print files often need someone else.",
        },
        {
          title: "Pixel2Tech",
          desc: "One team draws the full set, keeps the style the same and prepares files for web, app and print. One fixed quote. 140+ projects shipped and a 4.9 client rating since 2023.",
        },
      ],
    },
    who: {
      heading: "Who our illustration services are for",
      audiences: {
        startups:
          "You need custom illustration for your website and app that explains the product better than stock art.",
        smbs: "You want brand illustrations that make your posts, menus and leaflets easy to recognise.",
        dtc: "You need packaging illustration and product artwork that stands out on the shelf and on a screen.",
        agencies:
          "You need an illustration company that can draw for client accounts, in each client's brand and to your deadlines.",
      },
    },
    process: {
      heading: "How our illustration process works",
      steps: [
        {
          title: "Describe the subjects and placements",
          desc: "List what each illustration should show and where it will be used. We agree sizes, formats and the number of pieces.",
        },
        {
          title: "Approve a sample style",
          desc: "We draw one or two sample pieces in a proposed style. You approve the style before we start the full set.",
        },
        {
          title: "Develop the connected artwork set",
          desc: "We draw the full set in the approved style and share it at agreed review points.",
        },
        {
          title: "Prepare the artwork files",
          desc: "You get layered source files, web and print exports and a short style sheet your team can follow.",
        },
      ],
    },
    pricing: {
      heading: "How illustration pricing works",
      intro:
        "We don't publish a price list, because one icon set and an illustrated book are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Number of illustrations or icons",
        "Simple line art, or detailed full colour scenes",
        "A new style, or one that follows your existing brand",
        "Print preparation, such as bleed and dielines",
        "The file formats you need",
      ],
    },
    faqHeading: "Illustration services FAQs",
    ctaTitle: "Get a fixed quote for your illustration project",
    ctaBody:
      "Tell us what you need drawn and where it will be used. We'll reply within one business day with next steps.",
    schema: illustrationSchema,
  },

  /* ---------------------------------------------------------------------- */
  "ebook-and-report-design": {
    crumb: "eBooks & report design",
    metaTitle: "Annual Report Design & eBook Design Services | Pixel2Tech",
    metaDescription:
      "Annual report design, ebook design and report design people actually read. Clear layouts, simple charts, print and digital files and a template. Get a quote.",
    ogTitle: "Annual Report and eBook Design | Pixel2Tech",
    ogDescription:
      "Report and ebook design with clear layouts, readable charts, print and digital files and a template for the next edition. Fixed quote.",
    ogImageAlt: "Pixel2Tech annual report design and ebook design pages",
    h1: "Annual Report and eBook Design People Actually Read",
    intro:
      "Report design and ebook design that turns long documents into clear pages, readable charts and covers people want to open.",
    quick: {
      text: "Annual report and ebook design turns long text and data into a document that's easy to read and on brand. Pixel2Tech designs annual reports, whitepapers, lead magnet eBooks and book layouts, with a template for the next edition, for a fixed quote.",
    },
    fit: "Companies, nonprofits and marketing teams publishing reports, whitepapers or eBooks that need to look professional and get read.",
    what: {
      heading: "Report and ebook design for every kind of document",
      intro:
        "We start with who will read the document and what they should do after. Then we design the cover and a few sample pages before the full layout, so the style is agreed early.",
      cards: [
        {
          title: "eBooks and lead magnets",
          image: {
            src: "/service-cards/ebook-and-report-design/ebook.webp",
            alt: "Lead magnet eBook cover with a download button",
          },
          desc: "Lead magnet eBooks and guides with a strong cover, clear chapters and calls to action that bring readers back to your site.",
        },
        {
          title: "Whitepapers and reports",
          image: {
            src: "/service-cards/ebook-and-report-design/whitepaper.webp",
            alt: "Whitepaper pages with headings, a pull quote and a chart",
          },
          desc: "White paper design and business reports with clear headings, pull quotes and data that supports the argument.",
        },
        {
          title: "Annual and impact reports",
          image: {
            src: "/service-cards/ebook-and-report-design/annual-report.webp",
            alt: "Annual report spread with a story and key results chart",
          },
          desc: "Annual report design with a clear story, key numbers on the first pages and a layout your board and investors can scan.",
        },
        {
          title: "Charts and infographics",
          image: {
            src: "/service-cards/ebook-and-report-design/charts.webp",
            alt: "Report charts: trend, share, comparison and table",
          },
          desc: "Charts, tables and infographics built from your numbers, with one main point per chart.",
          links: [SERVICE_LINK("infographics", "illustration-design")],
        },
        {
          title: "Book covers and interiors",
          image: {
            src: "/service-cards/ebook-and-report-design/book-layout.webp",
            alt: "Book cover beside two inside pages",
          },
          desc: "Ebook cover design and inside page layouts for books and guides, prepared for print and digital.",
        },
        {
          title: "Templates for later editions",
          image: {
            src: "/service-cards/ebook-and-report-design/editions.webp",
            alt: "Report covers that share one template across editions",
          },
          desc: "Editable templates, so next year's report or the next eBook keeps the same look.",
        },
      ],
    },
    signs: {
      heading: "Signs your report needs a redesign",
      items: [
        "It's a wall of text, and nobody reads past page three.",
        "Charts need a paragraph to explain them.",
        "Every section looks different because different people built it.",
        "The PDF looks fine on a laptop but breaks on a phone or in print.",
      ],
    },
    why: {
      heading: "Why teams choose Pixel2Tech for report and ebook design",
      intro:
        "A long document only works if people finish it. Every layout choice we make is about keeping the reader on the page.",
      cards: [
        {
          title: "Easy to scan",
          desc: "Clear headings, short sections and summary boxes help busy readers find what matters fast.",
        },
        {
          title: "Numbers that read at a glance",
          desc: "We turn tables into simple charts and keep your source figures exact.",
        },
        {
          title: "Print and digital from one design",
          desc: "You get a print ready PDF, an interactive PDF with links and, where needed, an EPUB.",
        },
        {
          title: "On brand, from cover to back page",
          desc: "The same team can design your brand, your website and your social media posts, so the report matches everything else you publish.",
          links: [
            SERVICE_LINK("your brand", "branding-and-design"),
            SERVICE_LINK("social media posts", "social-media-design"),
          ],
        },
        {
          title: "A template for next year",
          desc: "The next edition starts from your template, not from a blank page.",
        },
      ],
    },
    compared: {
      heading: "Report and ebook design options compared",
      intro:
        "Most teams choose between an online template, a freelance designer, a large print agency or a team like ours. Here's how they differ.",
      cards: [
        {
          title: "Online templates and ebook makers",
          desc: "Fast and cheap. Your content gets squeezed into a generic layout, and long reports with charts quickly fall apart.",
        },
        {
          title: "Freelance designers",
          desc: "Good for a cover or a short guide. Long documents with data, print files and a reusable template often go beyond one person's time.",
        },
        {
          title: "Large print agencies",
          desc: "Strong on print, but slower and costly for digital eBooks, lead magnets and quick updates.",
        },
        {
          title: "Pixel2Tech",
          desc: "One team for the cover, layout, charts and templates, with print and digital files from the same design. One fixed quote. 140+ projects shipped and a 4.9 client rating since 2023.",
        },
      ],
    },
    workHeading: "Recent report and ebook design projects",
    alts: {
      hero: "Annual report design and ebook design pages by Pixel2Tech",
      cards: {
        "book-cover-design-portfolio": "Book cover mockups in hardcover, paperback and ebook",
      },
    },
    who: {
      heading: "Who our ebook and annual report design services are for",
      audiences: {
        startups:
          "You need a lead magnet eBook or whitepaper that explains your product and brings in sign ups.",
        smbs: "You publish guides or reports that look homemade and don't match the quality of your work.",
        dtc: "You need lookbooks, catalogues or guides that show your products clearly on screen and in print.",
        agencies:
          "You need extra design capacity for client reports and eBooks, in each client's brand and to your deadlines.",
      },
    },
    process: {
      heading: "How our report and ebook design process works",
      steps: [
        {
          title: "Confirm the edition and source material",
          desc: "Send the text, data, images and brand files. We agree page count, formats and deadlines.",
        },
        {
          title: "Review the cover and sample spreads",
          desc: "We design the cover and a few sample pages. Once you approve them, we build the rest to match.",
        },
        {
          title: "Build and proof the full document",
          desc: "We lay out every page, build the charts and share proofs at agreed review points.",
        },
        {
          title: "Check the publishing files",
          desc: "You get print and digital files, plus the editable template for the next edition.",
        },
      ],
    },
    pricing: {
      heading: "How report and ebook design pricing works",
      intro:
        "We don't publish a price list, because a 10 page lead magnet and a 60 page annual report are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Page count",
        "Number of charts and infographics",
        "Cover only, or the full layout",
        "Print, PDF or EPUB",
        "A template for later editions",
      ],
    },
    faqHeading: "Annual report and ebook design FAQs",
    ctaTitle: "Get a fixed quote for your report or eBook",
    ctaBody:
      "Send your draft, page count and deadline. We'll reply within one business day with next steps.",
    schema: ebookSchema,
  },

  /* ---------------------------------------------------------------------- */
  "branding-and-design": {
    crumb: "Branding services",
    metaTitle: "Brand Identity Design Services & Branding | Pixel2Tech",
    metaDescription:
      "Brand identity design services for startups and growing businesses. Logo, colours, typography, brand guidelines and templates in one system. Get a fixed quote.",
    ogTitle: "Brand Identity Design Services | Pixel2Tech",
    ogDescription:
      "Logo, colours, typography and brand guidelines built as one system and tested on real materials. Fixed quote.",
    ogImageAlt: "Pixel2Tech brand identity design: logo, colour palette and brand guidelines",
    h1: "Brand Identity Design Services for Startups and Growing Businesses",
    intro:
      "Logo, colours, typography and brand guidelines built as one system, so your website, posts and packaging all look like the same business.",
    quick: {
      text: "Brand identity design services create the logo, colours, type and rules that make a business recognisable everywhere. Pixel2Tech designs the full identity and brand guidelines, then applies them to your real materials, for a fixed quote.",
    },
    fit: "Startups launching a brand, and businesses whose look no longer matches the quality of their offer.",
    what: {
      heading: "What our branding services include",
      intro:
        "We start with your audience, your offer and where the brand will show up first. Then we design one visual system and test it on real materials before anything is final.",
      cards: [
        {
          title: "Logo and wordmark",
          image: {
            src: "/service-cards/branding-and-design/logo.webp",
            alt: "Sample logo, icon and short version on light and dark",
          },
          desc: "A main logo, a short version and an icon that work at small sizes, on dark and light backgrounds.",
        },
        {
          title: "Colour and typography",
          image: {
            src: "/service-cards/branding-and-design/colour-type.webp",
            alt: "Brand colour palette with heading, body and button type",
          },
          desc: "A colour palette and font pairing with clear rules for headings, body text and buttons.",
        },
        {
          title: "Brand guidelines",
          image: {
            src: "/service-cards/branding-and-design/guidelines.webp",
            alt: "Brand guidelines page showing logo clear space",
          },
          desc: "A brand guidelines document that shows your team how to use the logo, colours, type and images.",
        },
        {
          title: "Social and ad templates",
          image: {
            src: "/service-cards/branding-and-design/templates.webp",
            alt: "Post, story and ad templates in one identity",
          },
          desc: "Post, story and ad templates in your new identity, so your team can publish on brand from the first week.",
          links: [SERVICE_LINK("ad templates", "ad-creative-design")],
        },
        {
          title: "Print artwork",
          image: {
            src: "/service-cards/branding-and-design/print.webp",
            alt: "Letterhead, business cards and signage in one identity",
          },
          desc: "Business cards, stationery, signage and packaging prepared as print ready files.",
        },
        {
          title: "UI/UX design",
          image: {
            src: "/service-cards/branding-and-design/ui-ux.webp",
            alt: "Website and app screens using one brand identity",
          },
          desc: "Your identity applied to website and app screens, so the brand feels the same online.",
        },
      ],
    },
    signs: {
      heading: "Signs you need brand identity design",
      items: [
        "You're launching and need to look credible from day one.",
        "Your logo, colours and fonts change from one channel to the next.",
        "Your visuals look cheaper than your product or service.",
        "Your team rebuilds every post and slide from scratch.",
      ],
    },
    why: {
      heading: "Why brands choose Pixel2Tech for brand identity design",
      intro:
        "A logo on its own isn't a brand. Your identity has to work on every page, post and pack your customers see.",
      cards: [
        {
          title: "Tested on real materials",
          desc: "Before sign off, we apply the identity to your website, social posts and print, so you see how it really works.",
        },
        {
          title: "Brand, website and content from one team",
          desc: "The same team can build your website, design your social media and edit your videos in the new brand.",
          links: [SERVICE_LINK("design your social media", "social-media-design")],
        },
        {
          title: "A branding package you can actually use",
          desc: "You get logo files, brand guidelines and templates, not just a logo in one format.",
        },
        {
          title: "Built for startups and small businesses",
          desc: "The scope fits where you are now, with room to add more brand assets as you grow.",
        },
        {
          title: "One fixed quote",
          desc: "The price, revision rounds and timeline are agreed in writing before work starts.",
        },
      ],
    },
    compared: {
      heading: "Branding options compared",
      intro:
        "Most businesses choose between a logo maker, a freelance designer, a large branding agency or a team like ours. Here's how they differ.",
      cards: [
        {
          title: "Logo makers and templates",
          desc: "Fast and cheap. You get a logo that looks like thousands of others, with no colours, fonts or rules to hold your brand together.",
        },
        {
          title: "Freelance logo designers",
          desc: "Good for a logo. Brand guidelines, templates and the website usually sit outside the job, so the brand drifts once you start using it.",
        },
        {
          title: "Large branding agencies",
          desc: "Deep strategy and big teams, with budgets and timelines built for large companies, not startups.",
        },
        {
          title: "Pixel2Tech",
          desc: "A full brand identity, tested on real materials, with guidelines and templates, and a team that can also build your website and content. One fixed quote. 140+ projects shipped and a 4.9 client rating since 2023.",
        },
      ],
    },
    workHeading: "Recent brand identity projects",
    alts: {
      hero: "Brand identity design with logo, colour palette and typography by Pixel2Tech",
      cards: {
        "brand-identity-design-collection":
          "Brand identity boards with logo, colour and type applications",
        "nayyer-carpets-creative-direction-mockups":
          "Nayyer Carpets creative direction and product visuals",
        "book-cover-design-portfolio": "Book cover design mockups in hardcover and paperback",
      },
    },
    who: {
      heading: "Who our branding services are for",
      audiences: {
        startups:
          "You're launching and need a logo, brand guidelines and launch templates that look credible to customers and investors.",
        smbs: "Your brand grew without a plan, and now nothing matches. You need a refresh that keeps what customers already know.",
        dtc: "You need a brand identity that works on your store, your packaging and your product photos.",
        agencies:
          "You need a branding company to design identities for client accounts, under your name and to your deadlines.",
      },
    },
    process: {
      heading: "How our brand identity design process works",
      steps: [
        {
          title: "Collect the brand decisions",
          desc: "We agree your audience, offer, competitors and where the brand will be used first.",
        },
        {
          title: "Choose a visual direction",
          desc: "You review two or three directions for the logo, colours and type, and pick one to develop.",
        },
        {
          title: "Apply it to real materials",
          desc: "We test the direction on your website, social posts and print, then refine it.",
        },
        {
          title: "Package the approved identity",
          desc: "You get logo files, brand guidelines and templates in one organised folder.",
        },
      ],
    },
    pricing: {
      heading: "How branding pricing works",
      intro:
        "We don't publish a price list, because a startup logo and a full rebrand are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "A new brand, or a refresh of an existing one",
        "Number of logo versions",
        "How detailed the brand guidelines are",
        "Templates and print items",
        "Whether the website or packaging is included",
      ],
    },
    faqHeading: "Brand identity design FAQs",
    ctaTitle: "Get a fixed quote for your brand identity",
    ctaBody:
      "Tell us what you're launching or what needs to change. We'll reply within one business day with next steps.",
    schema: brandingSchema,
  },

  /* ---------------------------------------------------------------------- */
  "concept-creation": {
    crumb: "Concept creation",
    metaTitle: "Creative Concepts & Concept Development | Pixel2Tech",
    metaDescription:
      "Creative concept development for campaigns and launches. Campaign concepts, moodboards, key visuals and ad scripts from one team. Get a fixed quote.",
    ogTitle: "Creative Concept Development | Pixel2Tech",
    ogDescription:
      "Campaign concepts, moodboards, key visuals and ad scripts agreed before production. One team, one fixed quote.",
    ogImageAlt: "Pixel2Tech creative concept development: campaign concept board and key visual",
    h1: "Creative Concept Development for Campaigns That Need One Clear Idea",
    intro:
      "Campaign concepts, moodboards, key visuals and ad scripts, agreed before you spend money on production.",
    quick: {
      text: "Creative concept development turns a brief into a few campaign ideas, each with a message, a headline and a visual direction. Pixel2Tech develops the concepts, designs the key visual and scripts for the one you choose, and can produce the full campaign too, for a fixed quote.",
    },
    fit: "Startups, brands and agencies planning a launch or campaign that needs one clear idea before ads, video and posts are made.",
    what: {
      heading: "What our concept creation service includes",
      intro:
        "We start with your offer, your audience and the channels you'll use. Then we write distinct creative concepts, show how each one will look, and develop the one you pick into material your production team can use.",
      cards: [
        {
          title: "Campaign concepts",
          image: {
            src: "/service-cards/concept-creation/concepts.webp",
            alt: "Three campaign concept cards with headlines and visuals",
          },
          desc: "Written campaign concepts, each with a core idea, a headline and a note on how it answers your brief.",
        },
        {
          title: "Moodboards",
          image: {
            src: "/service-cards/concept-creation/moodboard.webp",
            alt: "Moodboard with colour, type and image references",
          },
          desc: "Mood board design for each concept: colour, type, photography and references that show how it will look.",
        },
        {
          title: "Key visual design",
          image: {
            src: "/service-cards/concept-creation/key-visual.webp",
            alt: "Campaign key visual with headline and product shape",
          },
          desc: "A finished hero image or layout for the chosen concept, which your ads, posts and print pieces build on.",
        },
        {
          title: "Ad scripts and storyboards",
          image: {
            src: "/service-cards/concept-creation/storyboard.webp",
            alt: "Four-frame video ad storyboard with script lines",
          },
          desc: "Ad script writing and frame by frame storyboards for video ads, so editors and creators know what to shoot and cut.",
        },
        {
          title: "Launch ideas",
          image: {
            src: "/service-cards/concept-creation/launch-plan.webp",
            alt: "Launch plan across website, email, social posts and paid ads",
          },
          desc: "A plan for how the campaign runs across your website, email, social posts and paid ads.",
        },
        {
          title: "Sample formats",
          image: {
            src: "/service-cards/concept-creation/formats.webp",
            alt: "One campaign idea shown as a page header, story and ads",
          },
          desc: "The chosen concept shown in a few ad sizes, social posts or a page header, so you can judge it in real formats.",
        },
      ],
    },
    signs: {
      heading: "Signs your campaign needs a creative concept",
      items: [
        "Your ads, posts and emails each say something different.",
        "You keep testing new designs, but nothing beats the old ad.",
        "Your team argues about the look because nobody agreed the idea.",
        "You're about to pay for a video shoot without a script.",
      ],
    },
    why: {
      heading: "Why brands choose Pixel2Tech for creative concepts",
      intro:
        "A good idea only helps if your team can produce it. We develop concepts that are ready to make, not just nice to present.",
      cards: [
        {
          title: "Different ideas, not three versions of one",
          desc: "Each concept takes a different angle on your audience, so you choose between real options.",
        },
        {
          title: "Tested in real formats",
          desc: "You see the concept on ad sizes, posts and a page header before you approve it.",
        },
        {
          title: "From concept to finished campaign, one team",
          desc: "The same team can design your ads, social posts, videos and landing pages, so the idea doesn't get lost in handover.",
          links: [
            SERVICE_LINK("ads", "ad-creative-design"),
            SERVICE_LINK("social posts", "social-media-design"),
            SERVICE_LINK("videos", "video-editing-and-ads"),
            SERVICE_LINK("landing pages", "website-development"),
          ],
        },
        {
          title: "Built for ad testing",
          desc: "Concepts come with hooks and headlines your media buyer can test, not just a mood.",
        },
        {
          title: "Clear rules on references",
          desc: "Moodboards use reference images to show a direction. We tell you which assets must be replaced or licensed before anything goes live.",
        },
      ],
    },
    compared: {
      heading: "Creative concept options compared",
      intro:
        "Most teams choose between in-house brainstorms, a freelance creative, a large ad agency or a team like ours. Here's how they differ.",
      cards: [
        {
          title: "In-house brainstorms",
          desc: "Fast and free. Ideas often repeat what was done last time, and nobody has time to develop them properly.",
        },
        {
          title: "Freelance creatives",
          desc: "Good for one idea or one deliverable. Moodboards, key visuals, scripts and the final ads usually need different people.",
        },
        {
          title: "Large ad agencies",
          desc: "Strong strategy and big ideas, with retainers and timelines built for large brands.",
        },
        {
          title: "Pixel2Tech",
          desc: "Concepts, key visual and scripts from one team that can also produce the full campaign. One fixed quote. 140+ projects shipped and a 4.9 client rating.",
        },
      ],
    },
    workHeading: "Relevant project work",
    alts: {
      hero: "Creative concept development board with headline, moodboard and key visual",
      cards: {
        "nayyer-carpets-creative-direction-mockups":
          "Nayyer Carpets creative direction with room mockups",
        "brand-identity-design-collection": "Brand identity boards with logo, palette and type",
      },
    },
    hero: {
      slug: "brand-identity-design-collection",
      src: "/portfolio/brand-identity-design-collection/15.webp",
      position: "top",
    },
    projects: {
      "nayyer-carpets-creative-direction-mockups": {
        title: "Nayyer Carpets creative direction and product visuals",
        note: "Creative direction and realistic room mockups that gave the website and social posts one consistent look.",
        image: { src: nayyerRoomMockup.url, position: "center" },
      },
      "brand-identity-design-collection": {
        note: "Identity boards that show a logo, palette and type on cups, bags and apparel, so a direction can be judged on one page.",
        image: { src: "/portfolio/brand-identity-design-collection/16.webp" },
      },
    },
    updated: "2026-12-22",
    who: {
      heading: "Who our creative concept development is for",
      audiences: {
        startups:
          "You're launching a product and need one clear campaign concept before you spend on ads and video.",
        smbs: "Your ads and posts each look different, and you want one campaign idea that ties them together.",
        dtc: "Your ads have stopped performing, and you need new angles and hooks to test.",
        agencies:
          "You need extra concept capacity for client pitches and campaigns, working to your process and deadlines.",
      },
    },
    process: {
      heading: "How our concept creation process works",
      steps: [
        {
          title: "Define the campaign decision",
          desc: "Share the offer, audience, channels and launch dates. We agree what the campaign must say and what proof it can use.",
        },
        {
          title: "Compare distinct creative directions",
          desc: "You review written concepts with headlines and moodboards, and choose one before any production starts.",
        },
        {
          title: "Develop the chosen idea in context",
          desc: "We turn the chosen direction into a key visual and sample formats or storyboards across your channels.",
        },
        {
          title: "Prepare the production reference",
          desc: "You get the concept deck, key visual, wording and scripts, organised for the team that produces the campaign.",
        },
      ],
    },
    pricing: {
      heading: "How concept creation pricing works",
      intro:
        "We don't publish a price list, because one launch idea and a full campaign with video scripts are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "How many concepts you want to see in the first round",
        "Moodboards only, or finished key visuals as well",
        "How many video ads need scripts and storyboards",
        "How many sample formats we mock up",
        "Whether we also produce the full campaign",
      ],
      thirdParty: {
        title: "Third party costs listed",
        desc: "Hosting, domains, apps, stock assets and paid tools are separate from our fee unless the proposal says they are included.",
      },
    },
    faqHeading: "Creative concept development FAQs",
    ctaTitle: "Get a fixed quote for your campaign concept",
    ctaBody:
      "Share your brief and launch date. We'll reply within one business day with next steps.",
    schema: conceptSchema,
  },

  /* ---------------------------------------------------------------------- */
  "print-design": {
    crumb: "Print design",
    metaTitle: "Print Design Services | Print Ready Files | Pixel2Tech",
    metaDescription:
      "Print design services for brochures, flyers, menus, catalogues, business cards and signage. Print ready files for any printer. Get a fixed quote.",
    ogTitle: "Print Design Services | Pixel2Tech",
    ogDescription:
      "Brochures, menus, flyers, catalogues and signage designed on brand, with print ready files for any printer. Fixed quote.",
    ogImageAlt: "Pixel2Tech print design: brochure, menu and business cards",
    h1: "Print Design Services With Files Your Printer Can Use First Time",
    intro:
      "Brochures, flyers, menus, catalogues, business cards and signage, designed on brand and delivered as print ready files for any printer.",
    quick: {
      text: "Print design services cover the layout and artwork for printed marketing, from brochures and menus to banners and business cards. Pixel2Tech designs each piece and prepares print ready files with the right size, bleed and colour settings, so you can print with any supplier, for a fixed quote.",
    },
    fit: "Businesses that print often and want artwork that looks professional and goes to press without fixes.",
    what: {
      heading: "What our print design services include",
      intro:
        "We start with what each piece must do and where people will see it. Then we design it on brand and set up the files to your printer's specs.",
      cards: [
        {
          title: "Brochures and catalogues",
          image: {
            src: "/service-cards/print-design/brochures.webp",
            alt: "Folded brochure and a catalogue product page",
          },
          desc: "Brochure design and catalog design with clear sections, product pages and room for prices that change.",
        },
        {
          title: "Flyers and leaflets",
          image: {
            src: "/service-cards/print-design/flyers.webp",
            alt: "Flyer and leaflet promoting an open weekend",
          },
          desc: "Flyer and leaflet design that gets one offer across fast, for doors, counters and events.",
        },
        {
          title: "Restaurant menus",
          image: {
            src: "/service-cards/print-design/menu.webp",
            alt: "Restaurant menu with categories and price rows",
          },
          desc: "Restaurant menu design with clear categories and price rows, for print and table use.",
        },
        {
          title: "Business cards and stationery",
          image: {
            src: "/service-cards/print-design/stationery.webp",
            alt: "Letterhead, envelope and business cards",
          },
          desc: "Business cards, letterheads and envelopes that match your logo and colours.",
        },
        {
          title: "Signage and banners",
          image: {
            src: "/service-cards/print-design/signage.webp",
            alt: "Shop sign and a roll up banner",
          },
          desc: "Shop signs, roll up banners and trade show banners that read from a distance.",
        },
        {
          title: "Print ready files",
          image: {
            src: "/service-cards/print-design/print-ready.webp",
            alt: "Print artwork with bleed, crop marks and CMYK checks",
          },
          desc: "Press ready PDFs with bleed, crop marks and CMYK colour, plus editable source files.",
        },
      ],
    },
    signs: {
      heading: "Signs your print artwork needs fixing",
      items: [
        "Your printer keeps sending files back for bleed, resolution or colour issues.",
        "Colours look different on paper than on screen.",
        "Each brochure, flyer and menu looks like it came from a different business.",
        "You rebuild the same menu or flyer from scratch every time prices change.",
      ],
    },
    why: {
      heading: "Why businesses choose Pixel2Tech for print design",
      intro:
        "Online printers sell printing. We focus on the design and the files, so what comes off the press looks the way you approved it.",
      cards: [
        {
          title: "Files set up for your printer",
          desc: "We work to your supplier's size, bleed and colour specs, so files go to press without fixes.",
        },
        {
          title: "Works with any printer",
          desc: "You're not tied to one print shop. Use your local printer or an online one.",
        },
        {
          title: "On brand across every piece",
          desc: "Brochures, menus, cards and signs follow one brand, and the same team can design your branding and website.",
          links: [
            SERVICE_LINK("branding", "branding-and-design"),
            SERVICE_LINK("website", "website-development"),
          ],
        },
        {
          title: "Easy to update",
          desc: "Editable source files and templates make price changes and reprints quick.",
        },
        {
          title: "One fixed quote",
          desc: "The price, revision rounds and timeline are agreed in writing before work starts.",
        },
      ],
    },
    compared: {
      heading: "Print design options compared",
      intro:
        "Most businesses choose between printer templates, DIY design tools, a freelance designer or a team like ours. Here's how they differ.",
      cards: [
        {
          title: "Online printer templates",
          desc: "Cheap and quick. Your brochure looks like thousands of others, and there's little help with layout or wording.",
        },
        {
          title: "DIY design tools",
          desc: "Fine for a one-off flyer. Bleed, CMYK colour and print settings are easy to get wrong.",
        },
        {
          title: "Freelance designers",
          desc: "Good for single pieces. Keeping a menu, a catalogue and signage consistent over time depends on one person being free.",
        },
        {
          title: "Pixel2Tech",
          desc: "Print ready artwork for every piece, in one brand, from a team that also designs your branding, packaging and website. One fixed quote. 140+ projects shipped and a 4.9 client rating.",
          links: [SERVICE_LINK("packaging", "packaging-design")],
        },
      ],
    },
    workHeading: "Recent print design projects",
    alts: {
      hero: "Print design services: brochure, menu, flyer and business cards by Pixel2Tech",
      cards: {
        "sweet-temptation-logo-menu-design": "Sweet Temptation dessert menu and logo design",
        "book-cover-design-portfolio": "Book cover designs on shelf and as thumbnails",
        "brand-identity-design-collection": "Brand identity applied to business cards and signage",
      },
    },
    hero: {
      slug: "sweet-temptation-logo-menu-design",
      src: "/portfolio/sweet-temptation-logo-menu-design/brand-presentation-mockup.webp",
    },
    projects: {
      "sweet-temptation-logo-menu-design": {
        title: "Sweet Temptation logo, menus and launch creatives",
        note: "Dessert menu layouts with clear categories and price rows, designed alongside the logo for a UK client.",
        image: { src: "/portfolio/sweet-temptation-logo-menu-design/menu-cover-card.webp" },
      },
      "book-cover-design-portfolio": {
        note: "Book covers with high contrast type that stays readable on a shelf and as a small online thumbnail.",
        image: { src: "/portfolio/book-cover-design-portfolio/covers-card.webp" },
        titleLink: { slug: "ebook-and-report-design" },
      },
      "brand-identity-design-collection": {
        note: "Identity boards with each brand applied to business cards, signage and other printed items.",
        image: { src: "/portfolio/brand-identity-design-collection/13.webp" },
      },
    },
    updated: "2026-12-22",
    who: {
      heading: "Who our print design services are for",
      audiences: {
        startups:
          "You need business cards, a one page leave behind and an event banner before a launch or trade show.",
        smbs: "You reorder flyers, menus or brochures often and want artwork your printer can use without fixes.",
        dtc: "You need inserts, thank you cards and pop up stand signage that match your online store.",
        agencies:
          "You need print design for client accounts, prepared to each printer's specs and to your deadlines.",
      },
    },
    process: {
      heading: "How our print design process works",
      steps: [
        {
          title: "Share the piece and printer specs",
          desc: "Tell us what you need printed, the size, the quantity and your printer. We agree the content and specs.",
        },
        {
          title: "Review the first layout",
          desc: "We design the layout with your text and images, and you review it on screen and as a printable proof.",
        },
        {
          title: "Refine and check for print",
          desc: "We make your changes and check bleed, fonts, image resolution and colour.",
        },
        {
          title: "Get print ready files",
          desc: "You get press ready PDFs, editable source files and a note of the print settings for your printer.",
        },
      ],
    },
    pricing: {
      heading: "How print design pricing works",
      intro:
        "We don't publish a price list, because a business card and a 24 page catalogue are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Number of pieces and pages",
        "Your own text, or copy written for you",
        "Custom illustrations or photos",
        "Number of sizes and versions",
        "Templates for later updates",
      ],
      thirdParty: {
        title: "Third party costs listed",
        desc: "Printing, stock photos, fonts and paid tools are separate from our fee unless the proposal says they are included.",
      },
    },
    faqHeading: "Print design services FAQs",
    ctaTitle: "Get a fixed quote for your print design",
    ctaBody:
      "Tell us what you need printed and your deadline. We'll reply within one business day with next steps.",
    schema: printSchema,
  },

  /* ---------------------------------------------------------------------- */
  "packaging-design": {
    crumb: "Packaging & merchandise design",
    metaTitle: "Packaging Design Services & Packaging Agency | Pixel2Tech",
    metaDescription:
      "Packaging design services for product brands. Labels, boxes, dielines, mockups and merch, with production ready files for your manufacturer. Get a fixed quote.",
    ogTitle: "Packaging Design Services | Pixel2Tech",
    ogDescription:
      "Product packaging, labels, boxes and merch designed on your dieline, with mockups and production files. Fixed quote.",
    ogImageAlt: "Pixel2Tech product packaging design: labels and boxes in mockups",
    h1: "Packaging Design Services From Dieline to Shelf Ready Artwork",
    intro:
      "Product packaging design, labels, boxes and branded merch, set up on your manufacturer's dielines and shown in realistic mockups before you print.",
    quick: {
      text: "Packaging design services cover the template, artwork and print files for your product's boxes, labels and bags. Pixel2Tech is a packaging design agency that works on your manufacturer's dieline, shows the design in mockups and delivers production ready files, for a fixed quote.",
    },
    fit: "Product brands launching or refreshing packaging, and online stores that want boxes and labels to match their brand.",
    what: {
      heading: "What our packaging design services include",
      intro:
        "We start with your product, where people first see it and your manufacturer's templates. Then we design the artwork and prepare every variant for production.",
      cards: [
        {
          title: "Product label design",
          image: {
            src: "/service-cards/packaging-design/labels.webp",
            alt: "Labels on a bottle, a jar and a pouch",
          },
          desc: "Labels for bottles, jars, pouches and tubes, with room for ingredients, barcodes and required text.",
        },
        {
          title: "Box and bag design",
          image: {
            src: "/service-cards/packaging-design/box-bag.webp",
            alt: "Product box and carrier bag design",
          },
          desc: "Box design, mailer boxes, carrier bags and sleeves that look right on a shelf and at the door.",
        },
        {
          title: "Dieline setup",
          image: {
            src: "/service-cards/packaging-design/dieline.webp",
            alt: "Box dieline with cut lines and fold lines",
          },
          desc: "Artwork placed on your manufacturer's dieline. If you only have measurements, we draw a basic dieline for them to confirm.",
        },
        {
          title: "Packaging mockups",
          image: {
            src: "/service-cards/packaging-design/mockups.webp",
            alt: "Packaged products arranged on two shelves",
          },
          desc: "Realistic product and shelf mockups for approval, your website and pre launch ads.",
        },
        {
          title: "Merchandise design",
          image: {
            src: "/service-cards/packaging-design/merch.webp",
            alt: "Branded t shirt, tote bag, cup and sticker",
          },
          desc: "Merch design for t shirts, tote bags, cups and stickers that match your packaging.",
        },
        {
          title: "Production files",
          image: {
            src: "/service-cards/packaging-design/production-files.webp",
            alt: "Print files named by product and variant",
          },
          desc: "Print files for each product and variant, organised and named for your supplier.",
        },
      ],
    },
    signs: {
      heading: "Signs your packaging needs a redesign",
      items: [
        "Your product looks cheaper than it is next to competitors.",
        "Your manufacturer keeps rejecting files or asking for fixes.",
        "Each flavour, size or product line looks like a different brand.",
        "Your packaging doesn't match your website, ads or unboxing.",
      ],
    },
    why: {
      heading: "Why brands choose Pixel2Tech for packaging design",
      intro:
        "Good packaging has to sell on a shelf or a screen and still pass your manufacturer's checks.",
      cards: [
        {
          title: "Built on your manufacturer's dieline",
          desc: "Artwork fits the real structure, folds and glue areas, so there are no surprises at proof stage.",
        },
        {
          title: "See it before you print",
          desc: "Mockups show the pack on a shelf, in a hand and on your website before you pay for a print run.",
        },
        {
          title: "One system for every variant",
          desc: "Flavours, sizes and new products follow one layout, so the whole range looks like one brand.",
        },
        {
          title: "Packaging, brand and store from one team",
          desc: "The same team can design your branding, ads and online store, so everything a customer sees matches.",
          links: [
            SERVICE_LINK("branding", "branding-and-design"),
            SERVICE_LINK("ads", "ad-creative-design"),
            SERVICE_LINK("online store", "website-development"),
          ],
        },
        {
          title: "One fixed quote",
          desc: "The price, revision rounds and timeline are agreed in writing before work starts.",
        },
      ],
    },
    compared: {
      heading: "Packaging design options compared",
      intro:
        "Most brands choose between a freelance marketplace, the manufacturer's in-house designer, a large packaging agency or a team like ours. Here's how they differ.",
      cards: [
        {
          title: "Freelance marketplaces",
          desc: "Quick to hire and cheap to start. Quality varies, and dielines, variants and print checks are often left to you.",
        },
        {
          title: "Manufacturer's in-house designers",
          desc: "Files fit their machines, but the design is usually basic and tied to that one supplier.",
        },
        {
          title: "Large packaging agencies",
          desc: "Deep research and strategy, with budgets built for national retail brands.",
        },
        {
          title: "Pixel2Tech",
          desc: "Packaging, labels and merch designed on your dieline, with mockups and production files, from a team that can also do your branding and store. One fixed quote. 140+ projects shipped and a 4.9 client rating.",
        },
      ],
    },
    workHeading: "Recent packaging and merchandise projects",
    alts: {
      hero: "Product packaging design with labels, boxes and bags by Pixel2Tech",
      cards: {
        "brand-identity-design-collection": "Brand identity applied to packaging, cups and bags",
        "sweet-temptation-logo-menu-design": "Sweet Temptation dessert bag and packaging mockups",
      },
    },
    hero: {
      slug: "brand-identity-design-collection",
      src: "/portfolio/brand-identity-design-collection/28.webp",
      position: "center",
    },
    projects: {
      "brand-identity-design-collection": {
        note: "Identity boards that apply each brand to packaging, cups, bags and apparel mockups.",
        image: { src: "/portfolio/brand-identity-design-collection/19.webp", position: "bottom" },
      },
      "sweet-temptation-logo-menu-design": {
        title: "Sweet Temptation logo, menus and launch creatives",
        note: "Logo and menu identity for a UK dessert brand, with bag, packaging and stationery mockups in the gallery.",
        image: { src: "/portfolio/sweet-temptation-logo-menu-design/dark-bag-mockup.webp" },
      },
    },
    updated: "2026-12-22",
    who: {
      heading: "Who our packaging design services are for",
      audiences: {
        startups:
          "You're launching a physical product and need packaging and store mockups before the first production run.",
        smbs: "Your products sit on a shelf next to competitors, and the labels no longer match your current brand.",
        dtc: "You ship direct to customers and want mailer boxes, inserts and labels that match your website and ads.",
        agencies:
          "You need packaging or merch artwork for a client, prepared on the supplier's templates and to your deadlines.",
      },
    },
    process: {
      heading: "How our packaging design process works",
      steps: [
        {
          title: "Confirm the product and supplier template",
          desc: "Share your product variants, your manufacturer's dielines and approved label text. If a basic dieline must be drawn from measurements, your manufacturer confirms it before we design.",
        },
        {
          title: "Choose a design direction",
          desc: "You review design directions in mockups and pick one to develop.",
        },
        {
          title: "Apply it to every variant",
          desc: "We roll the design out across sizes, flavours and products, and check text, barcodes and print areas.",
        },
        {
          title: "Prepare production files",
          desc: "You get print files and mockups organised by product and variant. Your manufacturer confirms the proof before production.",
        },
      ],
    },
    pricing: {
      heading: "How packaging design pricing works",
      intro:
        "We don't publish a price list, because one label and a full product range are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Number of products and variants",
        "A new design, or a refresh of existing packaging",
        "Labels only, or boxes and bags too",
        "Drawing a dieline from measurements",
        "Mockups and merch items",
      ],
      thirdParty: {
        title: "Third party costs listed",
        desc: "Printing, samples, stock assets and paid tools are separate from our fee unless the proposal says they are included.",
      },
    },
    faqHeading: "Packaging design services FAQs",
    ctaTitle: "Get a fixed quote for your packaging",
    ctaBody:
      "Tell us about your product, the number of variants and your manufacturer. We'll reply within one business day with next steps.",
    schema: packagingSchema,
  },

  /* ---------------------------------------------------------------------- */
  "website-development": {
    crumb: "Web design",
    metaTitle: "Website Design Services & Web Design Agency | Pixel2Tech",
    metaDescription:
      "Website design services for startups and small businesses. Custom, responsive sites designed and built in one team, with SEO basics at launch. Fixed quote.",
    ogTitle: "Website Design Services | Pixel2Tech",
    ogDescription:
      "Custom, responsive websites planned around your customers, designed and built in one team, with SEO basics at launch.",
    ogImageAlt: "Pixel2Tech website design on desktop and mobile",
    ogImage: "/service-heroes/website-development-og.jpg",
    h1: "Website Design Services That Turn Visitors Into Enquiries",
    intro:
      "A fast, responsive website planned around how your customers decide, designed in your brand and built by the same team, with SEO basics in place at launch.",
    quick: {
      text: "Website design services plan, design and build a website that explains your business and turns visitors into leads. Pixel2Tech is a web design agency that maps your pages and wireframes first, designs for phones first and builds the site in house, for a fixed quote.",
    },
    fit: "Startups and small businesses whose website is slow, hard to update or not bringing in enquiries.",
    what: {
      heading: "What our website design services include",
      intro:
        "We start with your customers and what each page must do. Then we plan, design and build the site, and hand over a website your team can update.",
      cards: [
        {
          title: "Sitemap and website wireframes",
          desc: "We plan the pages and what each one needs to do before design starts, so the site follows how your customers decide.",
          image: {
            src: "/service-cards/website-development/wireframes.webp",
            alt: "Website wireframe and sitemap for a small business site",
          },
        },
        {
          title: "Custom, responsive web design",
          desc: "Custom layouts designed for phones first, then tablets and large screens, in your brand.",
          image: {
            src: "/service-cards/website-development/responsive.webp",
            alt: "Custom responsive web design on phone, tablet and desktop",
          },
        },
        {
          title: "Landing page design",
          desc: "Focused landing pages for campaigns, launches and ads, built to turn clicks into enquiries.",
          image: {
            src: "/service-cards/website-development/landing-page.webp",
            alt: "Landing page design for a product launch",
          },
        },
        {
          title: "Development and CMS",
          desc: "Built in React, Next.js or custom code, with an editor for the content your team changes often.",
          image: {
            src: "/service-cards/website-development/cms.webp",
            alt: "Website editor for updating pages",
          },
        },
        {
          title: "On page SEO, forms and tracking",
          desc: "Titles, meta, headings, structured data, an XML sitemap, enquiry forms and analytics events in place at launch.",
          image: {
            src: "/service-cards/website-development/seo-forms.webp",
            alt: "Enquiry form with on page SEO and tracking checklist",
          },
        },
        {
          title: "Launch, handover and maintenance",
          desc: "Domain, hosting and redirects set up for launch, with optional website maintenance after go live.",
          image: {
            src: "/service-cards/website-development/launch.webp",
            alt: "Website launch checklist with domain, hosting and redirects",
          },
        },
      ],
    },
    signs: {
      heading: "Signs your website needs a redesign",
      items: [
        "Visitors leave before they understand what you do.",
        "The site looks fine on a laptop but breaks on a phone.",
        "Every small text change needs a developer.",
        "You get traffic, but very few enquiries.",
      ],
      link: { label: "See website redesign", to: "/website-redesign-services" },
    },
    why: {
      heading: "Why businesses choose Pixel2Tech as their web design agency",
      intro:
        "A good website is clear before it's clever. We plan the pages first, then design and build them around your customers.",
      cards: [
        {
          title: "Wireframes before design",
          desc: "You approve the page plan and wireframes first, so the design is built on the right structure.",
        },
        {
          title: "Design and development in one team",
          desc: "The same team designs and builds your site, so nothing is lost between a designer and a developer.",
        },
        {
          title: "Ready for Google from day one",
          desc: "SEO basics, fast pages and clean structure are part of every build, not an extra.",
        },
        {
          title: "Easy for your team to update",
          desc: "You get an editor for the pages you change often, plus a short handover on how to use it.",
        },
        {
          title: "One fixed quote",
          desc: "The price, revision rounds and timeline are agreed in writing before work starts.",
        },
      ],
    },
    compared: {
      heading: "Website design options compared",
      intro:
        "Most businesses choose between a DIY website builder, a freelance web designer, a large web design agency or a team like ours. Here's how they differ.",
      cards: [
        {
          title: "DIY website builders",
          desc: "Cheap and quick to start. You do the design and writing yourself, templates look like thousands of others, and growing the site gets harder over time.",
        },
        {
          title: "Freelance web designers",
          desc: "Good for a simple site. Design, development, SEO and support often sit with different people, and timelines depend on one person.",
        },
        {
          title: "Large web design agencies",
          desc: "Strong strategy and big teams, with budgets and timelines built for large companies.",
        },
        {
          title: "Pixel2Tech",
          desc: "Planning, design, development, SEO basics and launch from one team that can also handle your branding, content and marketing. One fixed quote. 140+ projects shipped and a 4.9 client rating.",
          links: [
            SERVICE_LINK("branding", "branding-and-design"),
            SERVICE_LINK("content", "copywriting"),
            SERVICE_LINK("marketing", "campaign-strategy"),
          ],
        },
      ],
    },
    workHeading: "Relevant project work",
    alts: {
      hero: "Website design services: responsive website on desktop and mobile by Pixel2Tech",
      cards: {
        "cargo-health-wordpress-website": "carGO Health medical courier website",
        "acely-website": "Acely education website",
        "reacon-group-website": "Reacon Group B2B website",
      },
    },
    hero: {
      slug: "cargo-health-wordpress-website",
      src: "/service-heroes/website-development.webp",
      caption: "From our portfolio · carGO Health website",
    },
    projects: {
      "cargo-health-wordpress-website": {
        title: "carGO Health website",
        note: "A medical courier website with clear paths for prospects, existing customers and drivers. Delivered as agency partner work.",
      },
      "acely-website": {
        title: "Acely website",
        note: "An education website organising exam information, product explanations and trial entry points. Delivered as agency partner work.",
      },
      "reacon-group-website": {
        title: "Reacon Group website",
        note: "A custom B2B website explaining print, packaging, mailing and data communications services. Delivered as agency partner work.",
      },
    },
    updated: "2026-12-29",
    who: {
      heading: "Who our website design services are for",
      audiences: {
        startups:
          "You need a marketing site that explains the product clearly and is easy to change as your positioning shifts.",
        smbs: "Your current site is slow, hard to update or doesn't turn visitors into enquiries.",
        dtc: "You need landing pages or a brand site next to your store, built to the same standard.",
        agencies:
          "You need a development partner to build the sites your team designs and sells to clients.",
      },
      links: {
        agencies: [{ text: "development partner", to: "/white-label-web-development" }],
      },
    },
    process: {
      heading: "How our web design process works",
      steps: [
        {
          title: "Plan the pages",
          desc: "We agree your goals, audience and sitemap, then wireframe the key pages.",
        },
        {
          title: "Design the look",
          desc: "We design the main pages in your brand, mobile first, and you approve them before the build.",
        },
        {
          title: "Build and test",
          desc: "We build the site, add content, forms and tracking, and test it on phones and desktop.",
        },
        {
          title: "Launch and hand over",
          desc: "We launch the site with redirects and SEO basics in place, then hand over logins and files.",
        },
      ],
    },
    pricing: {
      heading: "How website design pricing works",
      intro:
        "We don't publish a price list, because a five page brochure site and a custom site with bookings and payments are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Number of pages and unique page templates",
        "Custom design, or adapting an existing layout",
        "Integrations such as booking, payments, forms or a CRM",
        "Whether copywriting and photography are included",
        "Content and URL migration from your current site",
      ],
      thirdParty: {
        title: "Third party costs listed",
        desc: "Hosting, domains, apps, stock assets and paid tools are separate from our fee unless the proposal says they are included.",
      },
    },
    faqHeading: "Website design services FAQs",
    faqLinks: {
      4: [SERVICE_LINK("Copywriting", "copywriting")],
      5: [SERVICE_LINK("WordPress or Shopify", "wordpress-and-shopify")],
    },
    ctaTitle: "Get a fixed quote for your website",
    ctaBody:
      "Tell us what your website needs to do and your launch date. We'll reply within one business day with next steps.",
    schema: websiteSchema,
  },

  /* ---------------------------------------------------------------------- */
  "design-systems": {
    crumb: "Design systems",
    metaTitle: "Design System Agency: Figma & React Systems | Pixel2Tech",
    metaDescription:
      "Design system agency for startups and product teams. Figma design systems, design tokens, coded React components and documentation. Get a fixed quote.",
    ogTitle: "Design System Agency | Pixel2Tech",
    ogDescription:
      "Interface audit, design tokens, a Figma component library and coded React components, documented for your team.",
    ogImageAlt: "Pixel2Tech design system with Figma components and design tokens",
    ogImage: "/service-heroes/design-systems-og.jpg",
    h1: "Design System Agency for Startups and Small Product Teams",
    intro:
      "Stop rebuilding the same button five different ways. One Figma library, shared design tokens and coded React components your designers and developers both use.",
    quick: {
      text: "A design system is a shared set of components, design tokens and rules that keeps every screen of a product consistent. Pixel2Tech is a design system agency that audits your interface, builds a Figma design system and matching React components, and documents how to use them, for a fixed quote.",
    },
    fit: "Startups and small product teams whose screens no longer match, and teams that design faster than they can build.",
    what: {
      heading: "What our design system services include",
      intro:
        "We start with what you already have, agree the rules, then build a library your team can use from the next sprint.",
      cards: [
        {
          title: "Interface audit",
          desc: "An inventory of the buttons, forms, colours and type styles in your product today, with duplicates and conflicts marked.",
          image: {
            src: "/service-cards/design-systems/audit.webp",
            alt: "Interface audit with duplicate buttons and colours marked",
          },
        },
        {
          title: "Design tokens",
          desc: "Named values for colour, type, spacing, corner radius and shadows, set up in Figma and exported for your codebase.",
          image: {
            src: "/service-cards/design-systems/tokens.webp",
            alt: "Design tokens for colour, type and spacing in Figma",
          },
        },
        {
          title: "Figma component library",
          desc: "Buttons, inputs, cards, navigation, modals and the other components you use, with the variants and states each one needs.",
          image: {
            src: "/service-cards/design-systems/figma-library.webp",
            alt: "Figma component library with button and input variants",
          },
        },
        {
          title: "Coded React components",
          desc: "The same components built as a React component library, styled from the tokens and ready for your developers to import.",
          titleLinks: [SERVICE_LINK("Coded React components", "custom-platforms-and-apps")],
          image: {
            src: "/service-cards/design-systems/react.webp",
            alt: "Coded React components styled from design tokens",
          },
        },
        {
          title: "Design system documentation",
          desc: "Usage notes for each component that say when to use it, which states it has and its accessibility requirements.",
          image: {
            src: "/service-cards/design-systems/documentation.webp",
            alt: "Design system documentation page for a button component",
          },
        },
        {
          title: "Governance for small teams",
          desc: "A simple process for proposing, reviewing and releasing changes, sized for a team without a dedicated design system group.",
          image: {
            src: "/service-cards/design-systems/governance.webp",
            alt: "Design system change process: propose, review and release",
          },
        },
      ],
    },
    signs: {
      heading: "Signs your product needs a design system",
      items: [
        "Every new screen has slightly different buttons, spacing and colours.",
        "Designers and developers argue about which version is correct.",
        "New features take longer because parts are rebuilt each time.",
        "Your website, app and emails no longer look like the same brand.",
      ],
    },
    why: {
      heading: "Why teams choose Pixel2Tech for design system consulting",
      intro:
        "A design system only works if your team actually uses it. We build one that fits your size, your stack and your pace.",
      cards: [
        {
          title: "Audit first, not a blank page",
          desc: "We start from the interface you already have, so the system reflects your real product.",
        },
        {
          title: "Figma and code from one team",
          desc: "The same team builds the Figma design system and the React components, so design and code stay in sync.",
          titleLinks: [SERVICE_LINK("Figma and code from one team", "ui-ux-design")],
        },
        {
          title: "Tokens shared by design and code",
          desc: "One set of design tokens drives both Figma and your codebase, so a colour change happens once.",
        },
        {
          title: "Sized for small teams",
          desc: "We start with the components you use most and keep the process light enough to maintain.",
        },
        {
          title: "Accessible by default",
          desc: "Contrast, focus states and keyboard behaviour are part of every component, not an afterthought.",
        },
      ],
    },
    compared: {
      heading: "Design system options compared",
      intro:
        "Most teams choose between a free UI kit, a freelance UI designer, a large design system agency or a team like ours. Here's how they differ.",
      cards: [
        {
          title: "Free UI kits and templates",
          desc: "Quick to start. They don't match your brand or product, and developers still have to build the components.",
        },
        {
          title: "Freelance UI designers",
          desc: "Good for a Figma library. Coded components, tokens in your codebase and documentation usually need other people.",
        },
        {
          title: "Large design system agencies",
          desc: "Deep expertise and big teams, with budgets and timelines built for enterprise products.",
        },
        {
          title: "Pixel2Tech",
          desc: "Audit, tokens, Figma library, React components and documentation from one team, sized for startups and small product teams, with a fixed quote. 140+ projects shipped and a 4.9 client rating.",
        },
      ],
    },
    workHeading: "Start with an audit of what you have",
    brief: {
      body: "Share your Figma files or links to your live product, and tell us which screens your team builds most often. We audit the current interface, agree the tokens and build the core components before the library grows.",
      inputs: [
        "Figma files or links to live screens",
        "Brand guide and current CSS or theme",
        "Your front end stack and who maintains it",
      ],
    },
    example: {
      scenario:
        "An illustrative example for a fictional client portal: one primary button with shared tokens, states and usage notes that behave the same in Figma and in code. This is an example of the deliverable, not a client result.",
    },
    alts: {
      hero: "Design system agency: Figma component library and design tokens by Pixel2Tech",
      cards: {},
    },
    hero: {
      src: "/service-heroes/design-systems.webp",
      caption: "Illustrative design system · not client work",
    },
    updated: "2026-12-29",
    who: {
      heading: "Who our design system services are for",
      audiences: {
        startups:
          "Your product has grown, and each new screen uses slightly different buttons, spacing and colours.",
        smbs: "Your website, customer portal and marketing pages were built by different people and no longer look related.",
        dtc: "Your store, landing pages and emails need shared components, so a new campaign doesn't start from a blank file.",
        agencies:
          "You want a component library and tokens to reuse across client builds, or a partner to build one for a client.",
      },
      links: {
        smbs: [
          SERVICE_LINK("Your website, customer portal and marketing pages", "website-development"),
        ],
      },
    },
    process: {
      heading: "How our design system process works",
      steps: [
        {
          title: "Audit the interface",
          desc: "We inventory your current screens and mark repeated patterns, duplicates and conflicts.",
        },
        {
          title: "Agree the tokens",
          desc: "We define colour, type, spacing and other tokens and set them up in Figma.",
        },
        {
          title: "Build the components",
          desc: "We build the core components in Figma and, if included, in React, reviewing them with your team.",
        },
        {
          title: "Document and hand over",
          desc: "You get the library, tokens, documentation and a simple process for future changes.",
        },
      ],
    },
    pricing: {
      heading: "How design system pricing works",
      intro:
        "We don't publish a price list, because a core library for one product and a multi brand system are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Number of components and the variants each one needs",
        "Figma only, or Figma plus coded React components",
        "Starting from an existing product, or from a new brand",
        "Number of themes or brands the system supports",
        "How much documentation and team training you need",
      ],
      thirdParty: {
        title: "Third party costs listed",
        desc: "Figma seats, fonts, icon sets and paid tools are separate from our fee unless the proposal says they are included.",
      },
    },
    faqHeading: "Design system FAQs",
    ctaTitle: "Get a fixed quote for your design system",
    ctaBody:
      "Share your Figma files or product links and your front end stack. We'll reply within one business day with next steps.",
    schema: designSystemsSchema,
  },

  /* ---------------------------------------------------------------------- */
  "wordpress-and-shopify": {
    crumb: "WordPress & Shopify",
    metaTitle: "Shopify & WordPress Development Services | Pixel2Tech",
    metaDescription:
      "Shopify development services and WordPress development for growing brands: store setup, themes, apps, migrations and speed fixes. Get a fixed quote.",
    ogTitle: "Shopify and WordPress Development | Pixel2Tech",
    ogDescription:
      "Store setup, custom themes, apps, migrations and speed fixes on Shopify and WordPress, from one team.",
    ogImageAlt: "Pixel2Tech Shopify store and WordPress website on desktop and mobile",
    ogImage: "/service-heroes/wordpress-and-shopify-og.jpg",
    h1: "Shopify and WordPress Development Services for Growing Brands",
    intro:
      "Stores and websites set up properly from day one, or fixed when they've become slow and fragile. Store setup, themes, apps, migrations and speed in one team.",
    quick: {
      text: "Shopify development services and WordPress development cover building, customising and fixing online stores and websites on these two platforms. Pixel2Tech is a WordPress development agency and Shopify team that handles store setup, custom themes, apps, migrations and speed fixes, for a fixed quote.",
    },
    fit: "Brands launching a store, and businesses whose Shopify or WordPress site has become slow, hard to edit or hard to grow.",
    what: {
      heading: "What our Shopify and WordPress development includes",
      intro:
        "We start with what you sell, how customers buy and what your team needs to edit. Then we build or fix the store and hand it over ready to run.",
      cards: [
        {
          title: "Shopify store setup service",
          desc: "Shopify configured with your products, navigation, shipping, taxes and payment settings, ready to take orders.",
          titleLinks: [{ text: "Shopify store setup service", to: "/shopify-development-agency" }],
          image: {
            src: "/service-cards/wordpress-and-shopify/store-setup.webp",
            alt: "Shopify store setup with products, shipping and payments",
          },
        },
        {
          title: "Shopify theme development",
          desc: "An existing theme adapted to your brand, or Shopify custom theme development where the theme falls short.",
          image: {
            src: "/service-cards/wordpress-and-shopify/theme.webp",
            alt: "Shopify custom theme development of a collection page",
          },
        },
        {
          title: "WordPress and WooCommerce development",
          desc: "WordPress sites and WooCommerce stores with custom themes and editable pages your team can manage.",
          image: {
            src: "/service-cards/wordpress-and-shopify/wordpress.webp",
            alt: "WordPress and WooCommerce site built with editable pages",
          },
        },
        {
          title: "Shopify app and WordPress plugin development",
          desc: "The apps and plugins you need, installed and configured, plus custom ones when nothing existing does the job.",
          image: {
            src: "/service-cards/wordpress-and-shopify/apps.webp",
            alt: "Apps and plugins installed and configured on a store",
          },
        },
        {
          title: "Shopify and WordPress speed optimisation",
          desc: "Front end clean up, image handling and on page SEO for stores and sites that load slowly on mobile.",
          links: [SERVICE_LINK("on page SEO", "seo-and-search-growth")],
          image: {
            src: "/service-cards/wordpress-and-shopify/speed.webp",
            alt: "Speed clean up checklist for a store on mobile",
          },
        },
        {
          title: "Shopify migration",
          desc: "Moves from WooCommerce, WordPress or another platform to Shopify, with products, customers and URL redirects planned.",
          image: {
            src: "/service-cards/wordpress-and-shopify/migration.webp",
            alt: "WooCommerce to Shopify migration with URL redirects",
          },
        },
      ],
    },
    signs: {
      heading: "Signs your store or site needs a developer",
      items: [
        "Pages take too long to load on mobile.",
        "Old apps and plugins have left code that slows everything down.",
        "Your team can't update products or pages without help.",
        "You're outgrowing WooCommerce and want to move to Shopify.",
      ],
    },
    why: {
      heading: "Why brands choose Pixel2Tech for Shopify and WordPress",
      intro: "The right platform, set up the right way, saves you months of fixes later.",
      cards: [
        {
          title: "Shopify and WordPress in one team",
          desc: "We recommend the platform that fits your business, not the only one we know.",
        },
        {
          title: "Built for selling",
          desc: "Product and collection pages, product schema and checkout settings designed to help shoppers compare and buy.",
        },
        {
          title: "Clean, fast stores",
          desc: "We remove leftover app code, compress images and keep themes light, so pages load fast on phones.",
        },
        {
          title: "Migrations without lost traffic",
          desc: "Products, customers and URLs are mapped before the move, with redirects in place on launch day.",
        },
        {
          title: "Editable after launch",
          desc: "Your team gets sections and templates they can update without calling a developer.",
        },
      ],
    },
    compared: {
      heading: "Shopify and WordPress development options compared",
      intro:
        "Most brands choose between a freelance developer, an offshore development company, a large Shopify Plus agency or a team like ours. Here's how they differ.",
      cards: [
        {
          title: "Freelance developers",
          desc: "Good for small fixes. Large builds and migrations depend on one person, and design or SEO support is usually missing.",
        },
        {
          title: "Offshore development companies",
          desc: "Low hourly rates, but work joins a queue, project managers change often, and you manage the details yourself.",
        },
        {
          title: "Large Shopify Plus agencies",
          desc: "Strong for enterprise brands, with minimum budgets and timelines built for large stores.",
        },
        {
          title: "Pixel2Tech",
          desc: "Shopify and WordPress builds, migrations and speed fixes from one team that also designs, writes and markets, with a fixed quote. 140+ projects shipped and a 4.9 client rating.",
          links: [SERVICE_LINK("designs, writes and markets", "website-development")],
        },
      ],
    },
    workHeading: "Relevant project work",
    alts: {
      hero: "Shopify and WordPress development: store and website on desktop and mobile",
      cards: {
        "histreet-shopify-store": "Hi Street footwear Shopify store",
        "unze-london-shopify-store": "Unze London Shopify catalogue",
        "cargo-health-wordpress-website": "carGO Health WordPress website",
      },
    },
    hero: {
      slug: "histreet-shopify-store",
      src: "/service-heroes/wordpress-and-shopify.webp",
      caption: "From our portfolio · Hi Street store and carGO Health website",
    },
    projects: {
      "histreet-shopify-store": {
        title: "Hi Street Shopify store",
        note: "A footwear storefront with style based navigation, collection filters and size guidance.",
      },
      "unze-london-shopify-store": {
        title: "Unze London Shopify store",
        note: "A Shopify catalogue organised around departments, product categories and variant choices.",
      },
      "cargo-health-wordpress-website": {
        title: "carGO Health website",
        note: "A WordPress service website for healthcare logistics, delivered as agency partner work.",
      },
    },
    updated: "2026-12-29",
    who: {
      heading: "Who our Shopify and WordPress development is for",
      audiences: {
        startups: "You're launching your first store and want it set up properly from day one.",
        smbs: "Your WordPress site has become slow or fragile, or you want to start selling online.",
        dtc: "Your Shopify store works, but product pages, speed or tracking need fixing before you spend more on ads.",
        agencies:
          "You need white label Shopify and WordPress development for client stores, under your agency's name.",
      },
      links: {
        agencies: [
          {
            text: "white label Shopify and WordPress development",
            to: "/white-label-web-development",
          },
        ],
      },
    },
    process: {
      heading: "How our Shopify and WordPress development works",
      steps: [
        {
          title: "Review the store and goals",
          desc: "We look at your current site or plans, your products and the apps you use, and agree the scope.",
        },
        {
          title: "Design and plan",
          desc: "We agree the theme, page templates and any migration plan before development starts.",
        },
        {
          title: "Build and test",
          desc: "We build, configure apps and test browsing, editing and checkout on phones and desktop.",
        },
        {
          title: "Launch and hand over",
          desc: "We launch with redirects in place and show your team how to manage products and pages.",
        },
      ],
    },
    pricing: {
      heading: "How Shopify and WordPress pricing works",
      intro:
        "We don't publish a price list, because a theme tweak and a full platform migration are different jobs. You get a fixed quote in writing before any work starts.",
      drivers: [
        "Shopify or WordPress, and a customised theme or a custom one",
        "Number of product, collection and page templates",
        "Apps, plugins and integrations to configure",
        "Product, customer and content migration from another platform",
        "Speed, tracking or SEO fixes on an existing store",
      ],
      thirdParty: {
        title: "Third party costs listed",
        desc: "Shopify plans, paid themes, apps, premium plugins, hosting and domains are separate from our fee unless the proposal says they are included.",
      },
    },
    faqHeading: "Shopify and WordPress development FAQs",
    ctaTitle: "Get a fixed quote for your store or website",
    ctaBody:
      "Tell us your platform, what needs to change and your deadline. We'll reply within one business day with next steps.",
    schema: commerceSchema,
  },
};

/** Merge the refreshed copy into a page, so menus, llms.txt and the page agree. */
export function applyRefresh<
  T extends {
    slug: string;
    metaTitle: string;
    metaDescription: string;
    h1: string;
    h1Highlight: string;
    answer: string;
    tags: string[];
    deliverables: { title: string; desc: string }[];
    audiences: Record<AudienceKey, string>;
    priceDrivers: string[];
    faqs: FaqItem[];
    ctaTitle: string;
  },
>(page: T): T & { refresh?: ServiceRefresh } {
  const refresh = SERVICE_REFRESH[page.slug];
  if (!refresh) return page;
  return {
    ...page,
    metaTitle: refresh.metaTitle,
    metaDescription: refresh.metaDescription,
    h1: refresh.h1,
    h1Highlight: "",
    answer: refresh.quick.text,
    tags: refresh.tags ?? page.tags,
    deliverables: refresh.what.cards.map(({ title, desc }) => ({ title, desc })),
    audiences: refresh.who.audiences,
    priceDrivers: refresh.pricing.drivers,
    faqs: faqsFromSchema(refresh.schema, refresh.faqLinks),
    ctaTitle: refresh.ctaTitle,
    refresh,
  };
}
