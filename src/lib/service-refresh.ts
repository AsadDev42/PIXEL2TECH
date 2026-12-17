import type { FaqItem } from "@/components/faq";
import type { InlineLink } from "@/components/linked-text";
import adCreativeSchema from "@/lib/service-schemas/ad-creative-design.json";
import brandingSchema from "@/lib/service-schemas/branding-and-design.json";
import ebookSchema from "@/lib/service-schemas/ebook-and-report-design.json";
import illustrationSchema from "@/lib/service-schemas/illustration-design.json";
import presentationSchema from "@/lib/service-schemas/presentation-design.json";
import socialSchema from "@/lib/service-schemas/social-media-design.json";

/**
 * December 2026 content and SEO refresh for six creative design pages: the
 * page copy, meta tags and ready-made JSON-LD supplied by the SEO team.
 *
 * - Page copy keeps the existing template. The new sections ("signs", "why"
 *   and "compared") reuse the existing card styles.
 * - FAQ answers are read from the schema file, so the visible text and the
 *   FAQPage JSON-LD are always word for word the same.
 * - Truth rules: no invented clients, numbers or prices. The "140+ projects"
 *   and "4.9 client rating" figures come from the supplied copy and match
 *   the site-wide stats.
 */

type AudienceKey = "startups" | "smbs" | "dtc" | "agencies";

export type RefreshCard = { title: string; desc: string; links?: readonly InlineLink[] };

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
  signs?: { heading: string; items: string[] };
  why: { heading: string; intro: string; cards: RefreshCard[] };
  compared: { heading: string; intro: string; cards: RefreshCard[] };
  /** H2 above the project cards, or above the working sample when no projects exist. */
  workHeading?: string;
  /** Alt text for the hero image and for each project card, keyed by portfolio slug. */
  alts?: { hero: string; cards: Record<string, string> };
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
  pricing: { heading: string; intro: string; drivers: string[] };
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
          desc: "Single-image ads for Meta, Google Display and LinkedIn, including Facebook ad design, with one message and one call to action per design.",
        },
        {
          title: "Carousel ads",
          desc: "Multi-card ads that walk through products, features or steps, with each card readable on its own.",
        },
        {
          title: "Creative video ads",
          desc: "Short video ads cut from your footage or built from product shots and motion graphics, with captions for people who watch with the sound off.",
          links: [SERVICE_LINK("motion graphics", "motion-design")],
        },
        {
          title: "Test variations",
          desc: "Several hooks, headlines or images on the same core ad, so you can see which angle gets results.",
        },
        {
          title: "Placement sizes",
          desc: "Every approved design laid out for the placements you run, such as 1:1, 4:5, 9:16 and the standard Google Display sizes.",
        },
        {
          title: "Banner ad design",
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
      5: [{ text: "extra design capacity for agencies", to: "/for-agencies" }],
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
          desc: "Single-image feed posts for launches, offers, tips and announcements, sized for each platform.",
        },
        {
          title: "Instagram carousel design",
          desc: "Multi-slide posts for guides, routines and product comparisons, with one point per slide.",
        },
        {
          title: "Stories",
          desc: "Vertical 9:16 story frames with space kept clear for stickers, links and platform buttons.",
        },
        {
          title: "Profile covers and highlights",
          desc: "Cover images, banners and highlight icons for your Facebook, LinkedIn, YouTube and Instagram profiles.",
        },
        {
          title: "Editable templates",
          desc: "Post and story templates in Figma, or in Canva if your team works there, so new posts keep the same style.",
        },
        {
          title: "A visual style for your feed",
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
            to: "/for-agencies",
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
          desc: "Investor decks where the problem, product, market, business model and ask each get a clear slide.",
        },
        {
          title: "Sales decks",
          desc: "Decks your sales team can present or send, with slides for the offer, proof, pricing and next steps.",
        },
        {
          title: "PowerPoint presentation templates",
          desc: "PowerPoint, Google Slides and Keynote templates with master layouts, so your team builds new decks in the same style.",
        },
        {
          title: "Infographics and data visualization",
          desc: "Charts, diagrams and process graphics built from your numbers, with one main point per chart.",
        },
        {
          title: "Deck redesign",
          desc: "Your existing content rebuilt with professional PPT design, with text cut down so each slide makes one point.",
        },
        {
          title: "Editable source files",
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
          { text: "presentation designers who can build client decks", to: "/for-agencies" },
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
          desc: "Hero scenes, characters and visual metaphors that explain what you do and make your brand easy to spot.",
        },
        {
          title: "Custom icon sets",
          desc: "Icons for websites, apps and documents, drawn on the same grid and stroke so they stay clear at small sizes.",
        },
        {
          title: "Spot illustrations",
          desc: "Small drawings that break up long pages, explain a feature or guide the eye to the next step.",
        },
        {
          title: "Editorial illustration",
          desc: "Artwork for blog posts, reports and articles that shows the idea behind the headline.",
        },
        {
          title: "Book illustration",
          desc: "Covers and inside pages for children's books, guides and branded books, prepared for print and eBook.",
          links: [SERVICE_LINK("eBook", "ebook-and-report-design")],
        },
        {
          title: "Packaging illustration",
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
          desc: "Lead magnet eBooks and guides with a strong cover, clear chapters and calls to action that bring readers back to your site.",
        },
        {
          title: "Whitepapers and reports",
          desc: "White paper design and business reports with clear headings, pull quotes and data that supports the argument.",
        },
        {
          title: "Annual and impact reports",
          desc: "Annual report design with a clear story, key numbers on the first pages and a layout your board and investors can scan.",
        },
        {
          title: "Charts and infographics",
          desc: "Charts, tables and infographics built from your numbers, with one main point per chart.",
          links: [SERVICE_LINK("infographics", "illustration-design")],
        },
        {
          title: "Book covers and interiors",
          desc: "Ebook cover design and inside page layouts for books and guides, prepared for print and digital.",
        },
        {
          title: "Templates for later editions",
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
          desc: "A main logo, a short version and an icon that work at small sizes, on dark and light backgrounds.",
        },
        {
          title: "Colour and typography",
          desc: "A colour palette and font pairing with clear rules for headings, body text and buttons.",
        },
        {
          title: "Brand guidelines",
          desc: "A brand guidelines document that shows your team how to use the logo, colours, type and images.",
        },
        {
          title: "Social and ad templates",
          desc: "Post, story and ad templates in your new identity, so your team can publish on brand from the first week.",
          links: [SERVICE_LINK("ad templates", "ad-creative-design")],
        },
        {
          title: "Print artwork",
          desc: "Business cards, stationery, signage and packaging prepared as print ready files.",
        },
        {
          title: "UI/UX design",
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
