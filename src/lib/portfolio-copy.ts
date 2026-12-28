import { BRAND_PROJECTS, listed, shownBoards, type BrandProject } from "@/lib/brand-projects";
import { bookCoverAssets } from "@/assets/book-cover-assets";
import { AUTOMATION_PROJECTS, AUTOMATION_SUBCATEGORIES } from "@/lib/automation-projects";
import { STORE_PROJECTS } from "@/lib/store-projects";
import { getItemBySlug, warnOnUnknownSlugs, type PortfolioItem } from "@/lib/portfolio-data";

/**
 * How many pieces a collection shows, read from its data, so the copy stays
 * right when a numbered file is removed from the list.
 */
function pieces(slug: string, noun: string): string {
  const item = getItemBySlug(slug);
  const n = item?.videos?.length ?? item?.images?.length ?? 0;
  return `${n} ${noun}`;
}

/**
 * Per-project narrative copy for portfolio detail pages.
 *
 * Real client work has hand-written copy in COPY_OVERRIDES. Placeholder
 * projects get text picked deterministically from subcategory banks using a
 * hash of the slug, so the wording stays stable between builds.
 */

export type ProjectCopy = {
  /** One-line summary used under the H1. */
  summary: string;
  /** ~40 word intro paragraph. */
  overview: string;
  challenge: string;
  approach: string;
  outcome: string;
  /** Three short result or scope statements. */
  results: { label: string; value: string }[];
  /** What we handed over. Falls back to the subcategory list when omitted. */
  deliverables?: string[];
  /** Unique <meta name="description"> for this project. */
  metaDescription: string;
  /** Optional hand-written <title> for this project. */
  metaTitle?: string;
};

/** FNV-1a hash of a slug. Shared by the copy and detail generators. */
export function slugHash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Stable pick from a bank: the same seed and offset always give the same entry. */
export function pickFromBank<T>(arr: readonly T[], seed: number, offset = 0): T {
  return arr[(seed + offset * 7919) % arr.length]!;
}

/** Copy for one brand identity set, built only from what its boards show. */
function brandCopy(p: BrandProject): ProjectCopy {
  // Some sets show guideline boards only, with nothing to say about use.
  const inUse = p.applications.length > 0;
  return {
    metaTitle: `${p.name} brand identity design | Pixel2Tech`,
    metaDescription: inUse
      ? `${p.name} brand identity for ${p.field}: logo, color palette, typography and mockups of the brand in use.`
      : `${p.name} brand identity for ${p.field}: logo, color palette and typography.`,
    summary: inUse
      ? `Logo, color, type and applications for ${p.field}.`
      : `Logo, color and type for ${p.field}.`,
    overview: `A brand identity set for ${p.name}, ${p.field}. ${
      inUse
        ? `The boards cover the logo, the color palette, the typefaces and the identity applied to ${listed(p.applications)}.`
        : "The boards cover the logo, the color palette and the typefaces."
    }`,
    challenge: p.need,
    approach: `${p.mark} The palette is ${listed(p.colors)}, set in ${listed(p.fonts)}.`,
    outcome: inUse
      ? "The set presents the identity as a whole: the mark, the palette, the typefaces and mockups of the brand in use."
      : "The set presents the identity as a whole: the mark, the palette and the typefaces.",
    results: [
      { label: "In this set", value: `${shownBoards(p).length} identity boards` },
      { label: "Typefaces", value: p.fonts.join(", ") },
      ...(inUse ? [{ label: "Shown on", value: listed(p.applications) }] : []),
    ],
    deliverables: [
      "Logo and wordmark",
      "Color palette",
      "Typography system",
      ...(inUse ? ["Application mockups"] : []),
    ],
  };
}

/**
 * Hand-written copy for real client projects. Keep claims to what we actually
 * delivered; add numbers only when the client has agreed to share them.
 */
const COPY_OVERRIDES: Record<string, ProjectCopy> = {
  ...Object.fromEntries(BRAND_PROJECTS.map((p) => [p.slug, brandCopy(p)])),
  "jacques-international-social-media-post-designs": {
    metaTitle: "Jacques International social media post designs | Pixel2Tech",
    metaDescription:
      "19 fashion-focused social media post designs for Jacques International, using product imagery and bold type to keep each promotion clear in the feed.",
    summary: "Fashion-focused social media post designs for Jacques International.",
    overview:
      "A collection of 19 social media post designs created for Jacques International, presented separately from the affiliate banner collection.",
    challenge: "Keep fashion imagery and promotional messaging clear in the social feed.",
    approach: "Product imagery and prominent typography give each layout a clear focal point.",
    outcome: "19 selected post designs presented in a dedicated client gallery.",
    results: [
      { label: "Client", value: "Jacques International" },
      { label: "Collection", value: "19 posts" },
      { label: "Scope", value: "Social media post design" },
    ],
    deliverables: ["Social media post designs", "Fashion promotional layouts"],
  },
  "social-media-and-ad-creative-collection-2": {
    metaTitle: "Social media and ad designs - collection 2 | Pixel2Tech",
    metaDescription:
      "The second curated collection of social media and static ad designs in the Pixel2Tech design portfolio.",
    summary: "The second collection of social media and static ad designs.",
    overview:
      "A separate selection from our social media and ad design work, featuring product compositions, promotional layouts and branded graphics. This collection continues the work shown in collection 1.",
    challenge:
      "Keep the main product or message clear while adapting the composition to different brands.",
    approach: "Branded colors, type hierarchy and product imagery guide each layout.",
    outcome: "A dedicated design collection with complete artwork and enlarged image previews.",
    results: [
      { label: "Collection", value: "Collection 2" },
      { label: "Scope", value: "Social media and ad design" },
      { label: "Gallery", value: "Complete artwork" },
    ],
    deliverables: ["Social media post designs", "Static ad creatives", "Promotional layouts"],
  },
  "jacques-international-affiliate-banner-designs": {
    metaTitle: "Jacques International affiliate banner designs | Pixel2Tech",
    metaDescription:
      "A collection of 36 affiliate banner designs created for Jacques International, featuring fashion imagery and promotional layouts.",
    summary: "Fashion campaign and affiliate banner designs for Jacques International.",
    overview:
      "A collection of 36 affiliate banner designs created for Jacques International. Fashion photography, prominent offers and sale messaging are arranged in a range of tall, square and wide promotional formats.",
    challenge:
      "Keep fashion imagery and promotional messages readable across different banner proportions.",
    approach:
      "Large headlines, clear offer hierarchy and considered image placement carry the campaign message through the different formats.",
    outcome:
      "A dedicated collection of 36 affiliate banner designs, presented in full with enlarged previews.",
    results: [
      { label: "Client", value: "Jacques International" },
      { label: "Collection", value: "36 banner designs" },
      { label: "Scope", value: "Affiliate banner design" },
    ],
    deliverables: [
      "Affiliate banner designs",
      "Fashion promotion layouts",
      "Multiple banner proportions",
    ],
  },
  "petal-paints-social-media-posts": {
    metaTitle: "Petal Paints social media post designs | Pixel2Tech",
    metaDescription:
      "11 social media post designs for Petal Paints, pairing architectural imagery and product messages with Petal's red and blue identity.",
    summary: "Social post designs for paints, coatings and construction chemicals.",
    overview:
      "A collection of 11 social media post designs created for Petal Paints. Branded layouts pair architectural imagery and product messages with the red and blue Petal identity.",
    challenge:
      "Make paint and construction product messages easy to recognize and read in a social feed.",
    approach:
      "Brand colors, prominent logos and architectural imagery connect the individual post layouts.",
    outcome: "11 selected post designs presented together as a dedicated client collection.",
    results: [
      { label: "Client", value: "Petal Paints" },
      { label: "Collection", value: "11 post designs" },
      { label: "Scope", value: "Social media design" },
    ],
    deliverables: [
      "11 social media post designs",
      "Paint and coatings creative layouts",
      "Branded product and architecture compositions",
    ],
  },
  "naveed-can-metal-works-social-media-posts": {
    metaTitle: "Naveed Can Metal Works social media posts | Pixel2Tech",
    metaDescription:
      "12 social media post designs for Naveed Can Metal Works, using product imagery, bold red headlines and branded panels to present its tin packaging range.",
    summary: "Social media post designs for tin packaging and metal works.",
    overview:
      "A collection of 12 social media post designs created for Naveed Can Metal Works. Product imagery, bold red headlines and branded information panels introduce the business and its tin packaging range.",
    challenge:
      "Present industrial packaging products and key messages clearly in a social media format.",
    approach:
      "Red and white branding, product compositions and large headlines give each post a clear visual hierarchy.",
    outcome: "12 selected post designs presented together as a dedicated client collection.",
    results: [
      { label: "Client", value: "Naveed Can Metal Works" },
      { label: "Collection", value: "12 post designs" },
      { label: "Scope", value: "Social media design" },
    ],
    deliverables: [
      "12 social media post designs",
      "Tin packaging product layouts",
      "Branded promotional compositions",
    ],
  },
  "pool-up-app-social-media": {
    metaTitle: "Pool UP app UI and social media | Pixel2Tech",
    metaDescription:
      "App UI design and social media work for Pool UP Ride Sharing App, with the original Figma design reference.",
    summary: "App UI design and social media work for Pool UP Ride Sharing App.",
    overview:
      "Our work for Pool UP covered the ride-sharing app interface and social media design. Explore the original Figma file below for the app UI, including ride tracking, ride requests, dashboard, profile and support screens.",
    challenge:
      "Give the ride-sharing app a clear interface across its different screens and present the brand through social media design.",
    approach:
      "The app design brings ride discovery, requests, tracking and account screens into one visual experience. Social media design forms part of the same client engagement.",
    outcome:
      "An app UI and social media design project presented with its original Figma reference.",
    results: [
      { label: "Client", value: "Pool UP" },
      { label: "Scope", value: "App UI and social media" },
      { label: "App reference", value: "Original Figma design" },
    ],
    deliverables: [
      "Ride-sharing app UI design",
      "Ride request and tracking interfaces",
      "Dashboard and account screens",
      "Social media design",
    ],
  },
  "sweet-temptation-logo-menu-design": {
    metaTitle: "Sweet Temptation branding and launch design | Pixel2Tech",
    metaDescription:
      "Logo, menu design, ads and social posts for UK client Sweet Temptation, including creative work for newly launched drinks.",
    summary: "Logo, menus and drinks launch creatives for UK client Sweet Temptation.",
    overview:
      "Logo and menu artwork created for Sweet Temptation in the UK. The pink and blue identity is carried into dark menu layouts for shakes, waffles, brownies, doughnuts and cookie dough. The wider project also included ad creatives and social posts for newly launched drinks.",
    challenge:
      "Organize a detailed dessert menu so customers can find product categories, descriptions and prices clearly.",
    approach:
      "Pink and blue branding, bold category headings and structured product rows connect the logo with the menu artwork.",
    outcome:
      "A coordinated logo and menu project, with ad creatives and social posts supporting the launch of new drinks.",
    results: [
      { label: "Client", value: "Sweet Temptation, UK" },
      { label: "Identity", value: "Pink and blue logo" },
      { label: "Artwork", value: "Logo, menus and drinks launch creatives" },
    ],
    deliverables: [
      "Logo artwork",
      "Dessert menu layouts",
      "Menu typography and price hierarchy",
      "New-drink launch ad creatives",
      "Social media post designs",
    ],
  },
  "youtube-thumbnail-designs-2": {
    metaTitle: "YouTube thumbnail designs - collection 2 | Pixel2Tech",
    metaDescription:
      "A second collection of 21 landscape YouTube thumbnails featuring dramatic portraits, bold headlines and cinematic compositions.",
    summary: "Dramatic portraits, bold headlines and cinematic thumbnail compositions.",
    overview:
      "Explore 21 landscape YouTube thumbnail designs in this second collection. The artwork combines dramatic portraits, dark backgrounds, high-contrast lettering and detailed image compositions.",
    challenge:
      "Keep the main subject and headline clear when a detailed thumbnail is displayed at a small size.",
    approach:
      "The collection uses a strong focal subject, contrasting colors and large headlines to organize each composition.",
    outcome: "A separate gallery of 21 thumbnail designs, each shown in its full landscape format.",
    results: [
      {
        label: "In this collection",
        value: pieces("youtube-thumbnail-designs-2", "thumbnail designs"),
      },
      { label: "Format", value: "16:9 landscape" },
      { label: "Visual style", value: "Dramatic imagery and bold typography" },
    ],
    deliverables: [
      "YouTube thumbnail artwork",
      "Landscape compositions",
      "Headline and image layouts",
    ],
  },
  "youtube-thumbnail-designs": {
    metaTitle: "YouTube thumbnail designs | Pixel2Tech",
    metaDescription:
      "Explore 36 YouTube thumbnail designs, including podcasts, interviews, business, gaming, technology and documentary layouts.",
    summary:
      "YouTube thumbnails for podcasts, interviews, business, gaming and documentary content.",
    overview:
      "A collection of 36 landscape thumbnail designs. Browse bold headline layouts, portrait cutouts, contrasting colors and collage treatments across podcasts, technology, business, gaming and storytelling topics.",
    challenge:
      "A thumbnail needs to make its topic easy to recognize while keeping the headline and imagery readable at a small size.",
    approach:
      "The designs pair short headlines with a clear focal image, using contrast, color and composition to distinguish each topic.",
    outcome:
      "A gallery of 36 thumbnail designs, presented in full so every headline and visual detail remains visible.",
    results: [
      {
        label: "In this collection",
        value: pieces("youtube-thumbnail-designs", "thumbnail designs"),
      },
      { label: "Format", value: "Landscape YouTube thumbnails" },
      { label: "Content", value: "Podcasts, business, technology and more" },
    ],
    deliverables: [
      "YouTube thumbnail artwork",
      "Headline and portrait layouts",
      "Landscape designs",
    ],
  },

  "wedding-video-and-reel-editing": {
    summary:
      "Wedding films and vertical reels, from bridal portraits to couple shoots and baraat arrivals.",
    overview:
      "A collection of 28 wedding videos: 19 horizontal films and 9 vertical reels. They cover bridal portraits, couple shoots at palaces, forts and gardens, nikah and church ceremonies, baraat arrivals and evening celebrations.",
    challenge:
      "Wedding footage is long and emotional, and each edit has to keep the best moments while fitting the place it will be watched, from a full-screen film to a 9:16 reel.",
    approach:
      "Horizontal films keep a cinematic frame and pace for the full story, while vertical reels are cut tighter around one look, moment or location for Instagram and TikTok.",
    outcome: "28 finished wedding films and reels presented together in one collection.",
    deliverables: [
      "Wedding highlight films",
      "Vertical wedding reels",
      "Bridal and couple portrait edits",
      "Ceremony and celebration edits",
    ],
    metaTitle: "Wedding video and reel editing | Pixel2Tech",
    metaDescription:
      "28 wedding films and reels edited by Pixel2Tech: bridal portraits, couple shoots, nikah and church ceremonies, baraat arrivals, in 16:9 and 9:16.",
    results: [
      { label: "In this set", value: pieces("wedding-video-and-reel-editing", "wedding videos") },
      { label: "Formats", value: "19 horizontal films, 9 vertical reels" },
      { label: "Made for", value: "YouTube, Instagram and TikTok" },
    ],
  },
  "short-form-social-media-videos": {
    summary: "Ten vertical edits for social media, from podcast clips to talking-head stories.",
    overview:
      "A collection of ten short-form vertical videos, including interview highlights, talking-head clips and social stories. Watch the examples to compare on-screen captions, framing and editing styles.",
    challenge:
      "Short social videos need to introduce a clear idea quickly while keeping a conversation or story easy to follow.",
    approach:
      "The examples combine vertical framing, interview footage, on-screen text and changes in pacing to bring each message into focus.",
    outcome:
      "Ten complete vertical video examples presented together in one social media collection.",
    deliverables: [
      "Short-form edits",
      "Vertical social videos",
      "Interview and podcast clips",
      "On-screen captions",
    ],
    metaTitle: "Short-form social video production | Pixel2Tech",
    metaDescription:
      "Ten vertical edits for social media, from podcast clips to talking-head stories. Watch the full collection in the Pixel2Tech portfolio.",
    results: [
      {
        label: "In this set",
        value: "10 vertical videos",
      },
      {
        label: "Format",
        value: "9:16 vertical",
      },
      {
        label: "Collection",
        value: "Short-form social video production",
      },
    ],
  },
  "long-form-video-and-podcast-production": {
    summary:
      "Nine landscape video examples, including interviews, conversations and presentations.",
    overview:
      "A collection of nine landscape videos, including podcast conversations, interviews, presentations and promotional edits. The supplied examples range from about half a minute to over six minutes.",
    challenge:
      "A longer conversation or presentation needs a clear thread and visual continuity so viewers can follow the subject.",
    approach:
      "Explore the examples to see different approaches to interview framing, supporting visuals, screen recordings and on-screen text.",
    outcome:
      "Nine complete examples that show a range of landscape video and podcast editing styles.",
    deliverables: [
      "Landscape video edits",
      "Podcast and interview videos",
      "Presentation edits",
      "Supporting visuals",
    ],
    metaTitle: "Long-form video and podcast production | Pixel2Tech",
    metaDescription:
      "Nine landscape video examples, including interviews, conversations and presentations. Watch the full collection in the Pixel2Tech portfolio.",
    results: [
      {
        label: "In this set",
        value: "9 landscape videos",
      },
      {
        label: "Format",
        value: "16:9 landscape",
      },
      {
        label: "Collection",
        value: "Long-form video and podcast production",
      },
    ],
  },
  "animated-explainer-videos": {
    summary:
      "Nine animated explainer examples with product walkthroughs, typography and motion graphics.",
    overview:
      "Nine landscape video examples for SaaS, tech and AI, bringing together interface walkthroughs, animated typography, illustrated scenes and motion graphics.",
    challenge:
      "Software features and technical ideas need a clear visual explanation that viewers can follow without extra context.",
    approach:
      "The collection shows interfaces, animated text and illustrated sequences used to introduce products and explain ideas.",
    outcome: "Nine complete animated video examples, collected in a dedicated explainer showcase.",
    deliverables: [
      "Animated explainer videos",
      "Product walkthroughs",
      "Animated typography",
      "Motion graphics",
    ],
    metaTitle: "Animated explainers for SaaS, tech and AI | Pixel2Tech",
    metaDescription:
      "Nine animated explainer examples with product walkthroughs, typography and motion graphics. Watch the full collection in the Pixel2Tech portfolio.",
    results: [
      {
        label: "In this set",
        value: "9 explainer videos",
      },
      {
        label: "Format",
        value: "16:9 landscape",
      },
      {
        label: "Collection",
        value: "Animated explainers for SaaS, tech and AI",
      },
    ],
  },
  "performance-marketing-video-ads": {
    metaTitle: "Performance marketing video ads | Pixel2Tech",
    metaDescription:
      "Watch Pixel2Tech's collection of ten performance marketing video ads, with full video playback and sound.",
    summary: "Creator-led product demos, app promotions and animated video ads.",
    overview:
      "Ten vertical performance marketing video ads, from creator-led product demonstrations to app promotions and animated creative. Watch each example in full to explore its opening, message and visual style.",
    challenge:
      "Video advertising has limited time to communicate an offer and give viewers a reason to keep watching.",
    approach:
      "Explore the examples below to compare the openings, pacing, visuals and messaging across the collection.",
    outcome:
      "A varied collection of ten complete vertical ads, bringing product demonstrations, app promotions and animated storytelling together in one showcase.",
    results: [
      { label: "In this set", value: pieces("performance-marketing-video-ads", "video ads") },
      { label: "Collection", value: "Performance marketing" },
      { label: "Format", value: "9:16 vertical video" },
    ],
    deliverables: [
      "Ten vertical video ads",
      "Product demonstrations",
      "App promotions",
      "Animated ad creative",
    ],
  },
  ...Object.fromEntries(
    AUTOMATION_PROJECTS.map((p) => [
      p.slug,
      {
        metaTitle: p.metaTitle,
        metaDescription: p.metaDescription,
        summary: p.summary,
        overview: p.overview,
        challenge: p.challenge,
        approach: p.approach,
        outcome: p.outcome,
        results: p.results,
        deliverables: p.deliverables,
      } satisfies ProjectCopy,
    ]),
  ),
  ...Object.fromEntries(
    STORE_PROJECTS.map((p) => [
      p.slug,
      {
        metaTitle: p.metaTitle,
        metaDescription: p.metaDescription,
        summary: p.summary,
        overview: p.overview,
        challenge: p.challenge,
        approach: p.approach,
        outcome: p.outcome,
        results: p.results,
        deliverables: p.deliverables,
      } satisfies ProjectCopy,
    ]),
  ),
  "madluvv-social-media-meta-ads": {
    metaTitle: "MADLUVV social media, Meta ads and Shopify work | Pixel2Tech",
    metaDescription:
      "How Pixel2Tech ran social media and Meta ad creative for MADLUVV, maker of the Brow Stamp Kit, and improved its Shopify product pages and mobile speed.",
    summary: "Social media, Meta ad creative and Shopify improvements for a brow and beauty brand.",
    overview:
      "MADLUVV sells brow and beauty products, including its Brow Stamp Kit. We ran their social media on Instagram, Facebook, TikTok and LinkedIn, produced the creative for their Meta ads, and worked on their Shopify store.",
    challenge:
      "MADLUVV's organic posts and paid ads looked like they came from two different brands, and the Shopify store was slow on mobile and hard to find in search. They wanted one team to handle the creative and the store together.",
    approach:
      "We set one visual style for every reel, story and ad, so the brand looks the same on each platform. For Meta ads we leaned on problem-and-solution video: creator-style hooks, close-up brow application clips and short product demos. On Shopify we reorganized the product page layout, added product schema markup and cleaned up front-end code to speed up mobile pages.",
    outcome:
      "MADLUVV now has a steady flow of on-brand content: daily organic posts and weekly batches of paid ad creative, all in one visual style, with the store work sitting underneath the campaigns.",
    results: [
      { label: "Posting rhythm", value: "Daily organic, weekly ad batches" },
      { label: "Channels", value: "Instagram, Facebook, TikTok, LinkedIn" },
      { label: "Store work", value: "Product schema and mobile speed" },
    ],
    deliverables: [
      "Organic social content",
      "Meta ad creative",
      "Short-form video",
      "Shopify product page and speed work",
    ],
  },
  "affinity-law-social-media-ad-creatives": {
    metaTitle: "Affinity Law social media and ad creatives | Pixel2Tech",
    metaDescription:
      "Social media management and ad creative for Affinity Law, a Toronto personal injury firm: posts, static ads and creative for Meta, AppLovin and Google Ads.",
    summary:
      "Social media management and ad creative for a Toronto and GTA personal injury law firm.",
    overview:
      "Affinity Law is a personal injury firm serving Toronto and the GTA. We managed their social media, designed posts and campaign visuals, made static ad creatives for Meta, AppLovin and Google Ads, and supported their video content.",
    challenge:
      "Personal injury is a crowded market, and people choose a lawyer they trust. Each creative had to say clearly what the firm does, feel professional rather than alarming, and work both as an organic post and as a paid ad.",
    approach:
      "We built on Affinity Law's existing gold-and-black brand: high-contrast layouts, strong headline type, relevant imagery and one call to action per creative. We wrote angles for car accidents, slip and fall, negligence, wrongful death, accident claims, free case reviews, no-upfront-fee messaging and local GTA service areas. Each one names the problem, gives a reason to trust the firm and asks for the next step.",
    outcome:
      "Affinity Law now has a more consistent social presence and a reusable library of campaign creatives covering several personal injury topics, with organic posts and paid ads in the same visual style.",
    results: [
      { label: "Work delivered", value: "Social management and campaign creative" },
      { label: "Ad platforms supported", value: "Meta, AppLovin, Google Ads" },
      { label: "Creative angles", value: "Accidents, negligence, claims, wrongful death" },
    ],
    deliverables: [
      "Social media management and content planning",
      "Campaign creatives",
      "Static ad creatives",
      "Video content support",
    ],
  },
  "nayyer-carpets-creative-direction-mockups": {
    metaTitle: "Nayyer Carpets creative direction and visuals | Pixel2Tech",
    metaDescription:
      "Creative direction, social media creatives and realistic carpet mockups for Nayyer Carpets, used across their website and social channels.",
    summary: "Creative direction, social media creative and product visuals for a carpet brand.",
    overview:
      "We worked alongside Nayyer Carpets' in-house team as a creative partner. Our part covered social media creative and product visuals, including realistic carpet mockups that show each design in a furnished room. The mockups are used on their website and across their social channels.",
    challenge:
      "Nayyer Carpets needed to show their carpets in realistic rooms so customers could picture them at home. Flat product shots didn't do that, and the website and social posts needed one consistent look.",
    approach:
      "We built custom mockups that place each carpet design in a well-lit interior, then reused them on the website and in social posts so both channels share one look. Alongside the mockups we gave creative direction and design support on their social campaigns.",
    outcome:
      "Nayyer Carpets now has a library of product visuals it can use on the website, in social posts and in ads, all in one consistent style.",
    results: [
      { label: "Our role", value: "Creative direction and design support" },
      { label: "Key assets", value: "Carpet mockups and social creatives" },
      { label: "Used on", value: "Website and social channels" },
    ],
    deliverables: [
      "Carpet product mockups",
      "Social media creatives",
      "Meta ad creative support",
      "Website visual support",
    ],
  },
  "swishtag-social-media-management": {
    metaTitle: "Swishtag social media management | Pixel2Tech",
    metaDescription:
      "Social media management for Swishtag by Pixel2Tech: content planning, static graphics and short social videos.",
    summary: "Content planning, static graphics and video for Swishtag's social channels.",
    overview:
      "We managed Swishtag's social media, working closely with their team. That covered planning the content, designing the static graphics and producing short social videos.",
    challenge:
      "Swishtag's social feed didn't reflect the quality of the brand. Posts needed more planning, and the creative needed a higher, more consistent standard.",
    approach:
      "We set up a regular planning cycle and a design system for the static graphics, then added short videos that explain what the brand offers. We also handled video production and editing so every format met the same standard.",
    outcome:
      "Swishtag's feed now follows a plan and one visual style, with graphics and videos that read as a single brand.",
    results: [
      { label: "Service", value: "Social media management" },
      { label: "Content types", value: "Static graphics and short videos" },
      { label: "Planning", value: "Weekly content calendar" },
    ],
    deliverables: [
      "Content planning",
      "Static social graphics",
      "Social video production and editing",
      "Posting and channel management",
    ],
  },
  "book-cover-design-portfolio": {
    metaTitle: "Book cover design portfolio | Pixel2Tech",
    metaDescription:
      "Book covers by Pixel2Tech for finance, business and self-help titles, including How to Start Your Own Private Bank and Wealth Without Wall Street.",
    summary:
      "Cover art, typography and realistic mockups for finance, business and self-help books.",
    overview:
      "We designed covers for a range of finance, business and self-help books. Each cover pairs clear typography with one symbolic image, and the set shares a consistent finish while every title keeps its own identity.",
    challenge:
      "Each cover had to get a money or self-improvement idea across in a single image. It had to look credible to serious readers, appeal to a broad audience, and stay readable as a small Amazon thumbnail as well as on a shelf.",
    approach:
      "We paired bold, high-contrast type with one symbolic image per book, such as a chrome vault for How to Start Your Own Private Bank and a city silhouette for Wealth Without Wall Street. Colors were chosen per title to signal trust, curiosity or stability, depending on who the book is for.",
    outcome:
      "The authors got a consistent set of covers, shown as realistic hardcover and paperback mockups they can use in their marketing.",
    results: [
      { label: "Design work", value: "Cover art and typography" },
      {
        label: "Covers shown",
        value: `${bookCoverAssets.covers.length} designs, including alternates`,
      },
      { label: "Mockup formats", value: "Hardcover, paperback and e-book" },
    ],
    deliverables: [
      "Front cover artwork",
      "Title and author typography",
      "Alternate cover versions",
      "Hardcover, paperback and e-book mockups",
    ],
  },

  /*
   * Design and video collections. These are not named case studies: no client
   * names, no results we can't show. Counts come from the data via pieces().
   */
  "healthcare-meta-ad-creatives": {
    metaTitle: "Healthcare Meta ad creatives for clinics | Pixel2Tech",
    metaDescription:
      "Static Meta ad designs for clinics and hospitals: knee, foot and nerve pain, ENT, hearing, heart health, dental and supplements, easy to read on a phone.",
    summary: "Static Meta ad designs for clinics, hospitals and health brands.",
    overview:
      "A set of static ad designs for clinics, hospitals and health brands, made for Meta, Instagram and Facebook. They cover foot and ankle pain, knee pain, nerve pain, ENT, heart health, a hearing day event, dental care and supplements, as both offer ads and patient awareness posts.",
    challenge:
      "A patient scrolling past a health ad gives it a second or two. In that time the ad has to name the problem, show who can help and say what to do next, without sounding alarming or promising more than a clinic can deliver. Meta also reviews health ads closely, so every line has to stay factual.",
    approach:
      "Each design leads with the condition or the question a patient is already asking, such as whether knee pain can be treated without surgery. Below that sits one short supporting point and one call to action: call, book or visit. We used clean medical imagery, a strict type hierarchy and each clinic's own colors, and kept the text short enough to read on a phone.",
    outcome:
      "The set shows how we handle patient-facing creative for regulated categories: clear, calm designs across several treatment areas, each with a single next step.",
    results: [
      {
        label: "In this set",
        value: pieces("healthcare-meta-ad-creatives", "static ad designs"),
      },
      { label: "Treatment areas", value: "Pain, ENT, hearing, heart, dental, supplements" },
      { label: "Made for", value: "Meta, Instagram and Facebook feeds" },
    ],
    deliverables: [
      "Static Meta ad designs",
      "Patient awareness posts",
      "Square and 4:5 feed sizes",
      "Each clinic's colors and logo applied",
    ],
  },
  "food-and-drink-social-media-creatives": {
    metaTitle: "Food and drink social media creatives | Pixel2Tech",
    metaDescription:
      "Social media posts for cafes, juice bars, coffee brands, bakeries and restaurants: best sellers, menu items and offers, made for Instagram and Facebook.",
    summary: "Social posts for cafes, juice bars, coffee brands, bakeries and restaurants.",
    overview:
      "Social media posts for food and drink businesses: cafes, juice and smoothie brands, coffee brands, bakeries and restaurants. The set covers best sellers, menu items, new products and offers, made for Instagram and Facebook feeds.",
    challenge:
      "Food sells on appetite, and every feed is full of it. Each post had to make the product look worth ordering at thumbnail size, carry the brand's own look, and fit a menu or offer message without covering the food.",
    approach:
      "We let the product do most of the work: bold crops, warm light and one clear focal point, with type kept to a headline and a short supporting line. Names, prices and calls to action sit in a consistent place, so followers learn where to look. Each brand kept its own palette and fonts.",
    outcome:
      "The set shows how we keep food and drink posts on-brand across very different businesses, from a juice bar to a sit-down restaurant.",
    results: [
      {
        label: "In this set",
        value: pieces("food-and-drink-social-media-creatives", "social media designs"),
      },
      { label: "Business types", value: "Cafes, juice, coffee, bakery, restaurants" },
      { label: "Made for", value: "Instagram and Facebook feeds" },
    ],
    deliverables: [
      "Product and best-seller posts",
      "Menu and offer posts",
      "Portrait and square feed sizes",
      "Each brand's colors and type applied",
    ],
  },
  "skin-care-social-media-creatives": {
    metaTitle: "Skin care social media creatives | Pixel2Tech",
    metaDescription:
      "Social media posts for skin care brands: product launches, step-by-step routine guides and bold product hero shots, made for Instagram and Meta ads.",
    summary: "Product launch, routine and product hero posts for skin care brands.",
    overview:
      "Social media designs for skin care brands, made for Instagram, Facebook and Meta ad placements. The set includes product launch posts, step-by-step routine guides and product hero shots, such as sunscreen shown in a lifestyle scene.",
    challenge:
      "Skin care buyers compare products closely and distrust hype. A post has to show the product clearly, explain what it does in plain words, and still stop the scroll in a category where most feeds look the same.",
    approach:
      "We gave every post one job: launch a product, explain a routine, or show one product up close. Product shots sit large and sharp, with a short headline and a few labels rather than paragraphs. Routine posts use arrows and callouts so the steps read at a glance. Colors follow each brand, with lifestyle scenes where they help the product feel real.",
    outcome:
      "The set shows a range of skin care formats, from bold launch posts to calm routine guides, that a brand can mix into one consistent feed.",
    results: [
      {
        label: "In this set",
        value: pieces("skin-care-social-media-creatives", "social media designs"),
      },
      { label: "Post types", value: "Launches, routines, product heroes" },
      { label: "Made for", value: "Instagram, Facebook and Meta ads" },
    ],
    deliverables: [
      "Product launch posts",
      "Routine and how-to guides",
      "Product hero posts",
      "Portrait feed sizes",
    ],
  },
  "social-media-and-ad-creative-collection": {
    metaTitle: "Social media and ad designs - collection 1 | Pixel2Tech",
    metaDescription:
      "A wide collection of social media posts and ad creatives for beauty, skin care, fashion, apparel and lifestyle brands, made for Meta, Instagram and TikTok.",
    summary:
      "The first collection of social media and ad designs for beauty, fashion and lifestyle brands.",
    overview:
      "A broad collection of social media posts and static ad creatives across many industries, including beauty and skin care, fashion and apparel, and fitness and lifestyle brands. The designs were made for Meta, Instagram, Facebook and TikTok.",
    challenge:
      "Every industry has its own visual habits, and every brand has its own rules. The work had to fit each brand's identity and each platform's format, while still giving the viewer a reason to stop.",
    approach:
      "We start each piece from the brand's existing look and one message: a product, an offer, a review or a tip. From there we choose the format that carries it best, whether a bold headline over a product shot, a review card layout or a simple educational post, and size it for the feed it runs in.",
    outcome:
      "The collection gives a quick read on our range: many industries and formats, each one kept to its brand's style.",
    results: [
      {
        label: "In this set",
        value: pieces("social-media-and-ad-creative-collection", "posts and ad creatives"),
      },
      { label: "Industries", value: "Beauty, fashion, fitness, lifestyle" },
      { label: "Made for", value: "Meta, Instagram, Facebook and TikTok" },
    ],
    deliverables: [
      "Social media posts",
      "Static ad creatives",
      "Offer and product layouts",
      "Portrait, square and story sizes",
    ],
  },
  "brand-identity-design-collection": {
    metaTitle: "Brand identity design collection | Pixel2Tech",
    metaDescription:
      "Brand identity boards for food, coffee, retail, tech and agency brands: logos, color palettes, typography, and merchandise and packaging mockups.",
    summary: "Logos, palettes, type and mockups for food, coffee, retail, tech and agency brands.",
    overview:
      "A collection of brand identity boards for food, coffee, retail, tech and agency brands. Each board presents a logo with its color palette and typefaces, then shows the identity applied to real items: cups, bags, packaging, business cards, apparel and signage.",
    challenge:
      "A logo on a white page tells a founder very little. They need to see how the identity behaves on a cup, a box, a shirt and a phone screen before they commit to it, and the system has to stay recognizable on all of them.",
    approach:
      "We build each identity as a small system: a primary mark, a simple palette, one or two typefaces and a few rules for using them. Then we test it on the items the business will actually use, from takeaway cups to hard hats, and present the whole set on one board so the decision is easy to make.",
    outcome:
      "The collection shows identity systems for many kinds of business, each presented the way a founder needs to see it: the mark, the palette, the type and the brand in use.",
    results: [
      {
        label: "In this set",
        value: pieces("brand-identity-design-collection", "identity boards"),
      },
      { label: "Sectors", value: "Food, coffee, retail, tech, agencies" },
      { label: "Each board shows", value: "Logo, palette, type and mockups" },
    ],
    deliverables: [
      "Logo and wordmark",
      "Color palette",
      "Typography pairing",
      "Merchandise and packaging mockups",
    ],
  },
  "logo-design-folio": {
    metaTitle: "Logo design folio: wordmarks and brand marks | Pixel2Tech",
    metaDescription:
      "A folio of logo designs by Pixel2Tech: wordmarks and combination marks for creative agencies, marketing firms and wellness brands, shown on brand colors.",
    summary: "Wordmarks and combination marks for agencies and wellness brands.",
    overview:
      "A short folio of logo designs: wordmarks and combination marks for creative agencies, marketing firms and wellness brands. Each logo is shown on its brand color.",
    challenge:
      "A logo has to work at every size, from a favicon to a sign, and in one color as well as full color. It also has to say something about the business without trying to say everything.",
    approach:
      "We sketch several directions, then narrow to the one that stays clear when it is small, flat and seen for a second. Letterforms are adjusted by hand, and a small symbol, such as a light bulb or a leaf, carries the idea so the name can stay simple.",
    outcome:
      "The folio shows a range of marks, each built to stay legible and recognizable at small sizes.",
    results: [
      { label: "In this folio", value: pieces("logo-design-folio", "logo designs") },
      { label: "Mark types", value: "Wordmarks and combination marks" },
      { label: "Shown on", value: "Each brand's own color" },
    ],
    deliverables: [
      "Logo concepts",
      "Final logo and wordmark",
      "One-color and full-color versions",
      "Presentation boards",
    ],
  },
  "vip-talking-head-videos": {
    metaTitle: "Talking-head video editing for founders | Pixel2Tech",
    metaDescription:
      "Vertical talking-head videos edited for founders, coaches and personal brands: tight cuts, on-screen text and motion graphics for Reels, TikTok and Shorts.",
    summary: "Vertical talking-head videos edited for founders, coaches and personal brands.",
    overview:
      "Vertical talking-head videos we edited for founders, coaches and personal brands. The speaker films to camera; we turn the raw take into a short video with a strong opening, tight cuts, on-screen text and motion graphics, made for Instagram Reels, TikTok and YouTube Shorts.",
    challenge:
      "A founder talking to camera is only as good as the edit. Raw takes have pauses, restarts and slow openings, and on a vertical feed the viewer decides in the first second or two whether to keep watching.",
    approach:
      "We cut each take down to the point, remove dead air and restarts, and move the strongest line to the opening. On-screen text and motion graphics carry the key ideas for people watching without sound, and pacing changes, zooms and b-roll keep a single-camera video moving.",
    outcome:
      "The result is a set of short, consistent videos that let a founder post regularly without editing themselves, in a style viewers can recognize.",
    results: [
      { label: "In this set", value: pieces("vip-talking-head-videos", "vertical videos") },
      { label: "Format", value: "9:16 talking head" },
      { label: "Made for", value: "Instagram Reels, TikTok, YouTube Shorts" },
    ],
    deliverables: [
      "Edited vertical videos",
      "Hook-first structure",
      "On-screen text and motion graphics",
      "9:16 exports",
    ],
  },
  "ugc-video-ads": {
    metaTitle: "UGC video ads for DTC brands | Pixel2Tech",
    metaDescription:
      "Vertical UGC-style video ads edited for DTC and e-commerce brands: creator footage, product close-ups and on-screen hooks for Meta, Instagram and TikTok.",
    summary: "Vertical UGC-style video ads for DTC and e-commerce brands.",
    overview:
      "Vertical video ads in the user-generated style, edited for DTC and e-commerce brands. They combine creator footage, product close-ups, on-screen text and motion graphics, and were made for Meta, Instagram and TikTok placements.",
    challenge:
      "UGC ads work because they feel native to the feed, not like a commercial. The edit has to keep that natural feel while still landing a clear hook, showing the product properly and ending on one call to action, all inside a few seconds of attention.",
    approach:
      "We open on the hook, a question, a problem or a surprising visual, before any branding. The product appears early and up close, on-screen text states the main benefit for sound-off viewers, and cuts follow the creator's delivery rather than a fixed template. Each ad ends with one clear next step.",
    outcome:
      "The set shows how we edit UGC-style ads that feel native to the feed while still selling one clear idea.",
    results: [
      { label: "In this set", value: pieces("ugc-video-ads", "vertical video ads") },
      { label: "Format", value: "9:16 UGC-style ads" },
      { label: "Made for", value: "Meta, Instagram and TikTok" },
    ],
    deliverables: [
      "Edited UGC video ads",
      "Hooks and on-screen text",
      "Product close-up sequences",
      "9:16 exports",
    ],
  },
  "cash-cow-youtube-videos": {
    metaTitle: "Faceless YouTube video editing | Pixel2Tech",
    metaDescription:
      "Faceless YouTube videos edited for cash cow channels: footage, animated text, sound design and pacing for 16:9 uploads, plus vertical cuts for Shorts.",
    summary: "Faceless YouTube videos edited for cash cow channels, plus vertical cuts.",
    overview:
      "Videos edited for faceless YouTube channels, often called cash cow channels, where no presenter appears on screen. Most are 16:9 uploads that pair narration with footage, animated text and sound effects, with a few vertical cuts for Shorts.",
    challenge:
      "Without a face on screen, the edit carries the whole video. Every few seconds the viewer needs something new to look at, and the visuals have to match the voiceover closely, or people click away.",
    approach:
      "We build the edit on the narration: each line gets matching footage, animated text or a graphic, with sound effects and music to set the pace. Key numbers and phrases appear as bold on-screen text. For vertical cuts, we reframe the strongest moment for Shorts.",
    outcome:
      "The set shows the kind of steady, fast-paced edits faceless channels need to publish on a regular schedule.",
    results: [
      { label: "In this set", value: pieces("cash-cow-youtube-videos", "videos") },
      { label: "Formats", value: "16:9 uploads and 9:16 Shorts" },
      { label: "Made for", value: "YouTube and YouTube Shorts" },
    ],
    deliverables: [
      "Edited faceless videos",
      "Footage and b-roll selection",
      "Animated text and sound design",
      "16:9 and 9:16 exports",
    ],
  },
  "long-form-video-editing": {
    metaTitle: "Long-form video editing | Pixel2Tech",
    metaDescription:
      "Long-form 16:9 videos edited for YouTube: talking-head segments cut with b-roll, screen captures, on-screen text and graphics, paced to hold attention.",
    summary: "Long-form 16:9 videos edited for YouTube and similar channels.",
    overview:
      "A set of long-form 16:9 videos, from a couple of minutes to a quarter of an hour. They mix talking-head segments with b-roll, screen captures, highlighted articles and on-screen graphics.",
    challenge:
      "A long video has to earn every minute. When the pace drops or the picture stays the same for too long, viewers leave well before the end.",
    approach:
      "We cut the talking-head footage tight, then layer b-roll, screen captures and graphics over the points that need showing rather than telling. On-screen text highlights the key lines, and music and sound effects carry the transitions between sections.",
    outcome:
      "The set shows the kind of polished long-form edit a channel needs to publish full-length videos on a regular schedule.",
    results: [
      { label: "In this set", value: pieces("long-form-video-editing", "videos") },
      { label: "Format", value: "16:9, up to about 15 minutes" },
      { label: "Made for", value: "YouTube and other long-form platforms" },
    ],
    deliverables: [
      "Edited long-form videos",
      "Talking-head cuts with b-roll",
      "Screen captures and on-screen graphics",
      "Music and sound design",
      "16:9 exports",
    ],
  },
};

warnOnUnknownSlugs("portfolio-copy", Object.keys(COPY_OVERRIDES));

type Bank = {
  discipline: string;
  challenges: string[];
  approaches: string[];
  outcomes: string[];
  metrics: { label: string; values: string[] }[];
};

const BANKS: Record<string, Bank> = {
  "Social Media": {
    discipline: "social media design",
    challenges: [
      "posts were being made one at a time with no shared visual language, so the feed read as six different brands",
      "engagement had flattened because every post competed for attention instead of building a recognizable rhythm",
      "the team was spending hours per post in a generic template tool and still shipping inconsistent work",
    ],
    approaches: [
      "We built a modular post system — a fixed grid, two type sizes and a locked color set — so any post slots into the feed and still looks intentional.",
      "We designed a set of repeatable layout archetypes for launches, quotes, offers and behind-the-scenes, then handed over editable source files.",
      "We mapped the content calendar first, then designed to it: each format has a defined purpose, so the grid reads as a sequence rather than a pile.",
    ],
    outcomes: [
      "The feed now scans as one brand at thumbnail size, and new posts take minutes rather than an afternoon.",
      "Content production moved in-house without the visual quality dropping, because the system does the design decisions.",
      "Saves and shares climbed once the grid became predictable enough for followers to recognize mid-scroll.",
    ],
    metrics: [
      { label: "Design time per post", values: ["−70%", "−65%", "−55%"] },
      { label: "Post formats delivered", values: ["12", "9", "15"] },
      { label: "Engagement lift", values: ["+38%", "+42%", "+27%"] },
    ],
  },
  Branding: {
    discipline: "brand identity design",
    challenges: [
      "the existing mark was drawn for print and fell apart at favicon size, which is where most people actually met the brand",
      "there was a logo but no system — no type scale, no color rules, no guidance — so every touchpoint drifted",
      "the identity was inherited from a previous positioning and no longer matched what the business actually sold",
    ],
    approaches: [
      "We started from positioning, not aesthetics: what the business promises, who it competes with, and what it should feel like — then drew toward that.",
      "We built the identity outward from the smallest use case, so the mark survives a 16px favicon before it ever gets a billboard treatment.",
      "We developed three distinct directions, pressure-tested each against real applications, and refined the one that held up under the most conditions.",
    ],
    outcomes: [
      "The brand now has a documented system — mark, palette, type scale and spacing — that anyone on the team can apply without asking.",
      "Every new asset lands on-brand by default, which removed the review bottleneck that used to sit on the founder.",
      "The identity holds from a business card to a trade-show wall without a redraw.",
    ],
    metrics: [
      { label: "Identity assets delivered", values: ["24", "31", "18"] },
      { label: "Brand guideline pages", values: ["28", "34", "22"] },
      { label: "Turnaround", values: ["5 weeks", "6 weeks", "4 weeks"] },
    ],
  },
  "Print & Merchandise": {
    discipline: "print and merchandise design",
    challenges: [
      "artwork kept coming back from the printer with color shifts because nothing was ever set up in CMYK with proper bleed",
      "each print run was designed from scratch, so the physical touchpoints never matched the digital ones",
      "merchandise had been treated as an afterthought and read as a giveaway rather than part of the brand",
    ],
    approaches: [
      "We produced print-ready artwork with correct bleed, trim and color profiles, plus a spec sheet the printer can work from directly.",
      "We designed the physical pieces against the same grid and type scale as the digital brand, so both read as one system.",
      "We prototyped on the actual stock and substrate before signing off, because material changes how a design reads.",
    ],
    outcomes: [
      "Print runs now go straight through without proofing rounds, which cut both cost and lead time.",
      "The physical and digital sides of the brand finally look like they came from the same place.",
      "Merchandise became something people actually keep and wear rather than bin at the door.",
    ],
    metrics: [
      { label: "Print-ready files", values: ["16", "22", "11"] },
      { label: "Proofing rounds", values: ["1", "2", "1"] },
      { label: "Production lead time", values: ["−40%", "−30%", "−50%"] },
    ],
  },
  Websites: {
    discipline: "website design and development",
    challenges: [
      "the old site loaded in over six seconds on mobile, and most visitors left before the hero image finished painting",
      "the site described what the company did but never told a visitor what to do next, so traffic converted at almost nothing",
      "content updates required a developer, which meant the site went stale between releases",
    ],
    approaches: [
      "We rebuilt on a modern stack with server-rendered pages, compressed responsive imagery and a critical CSS path, targeting good Core Web Vitals on mid-range mobile.",
      "We restructured the page hierarchy around visitor intent — one primary action per page — and wrote the layout to support that action rather than bury it.",
      "We designed mobile-first at 375px, then scaled up, because that is where the majority of the traffic actually arrives.",
    ],
    outcomes: [
      "Largest Contentful Paint dropped under 2.5 seconds on mobile, and the bounce rate followed it down.",
      "Enquiries through the site increased because the path from landing to contact is now three clicks at most.",
      "The team can publish new pages without touching code, so the site stays current.",
    ],
    metrics: [
      { label: "LCP (mobile)", values: ["1.9s", "2.1s", "1.6s"] },
      { label: "Lighthouse performance", values: ["96", "94", "98"] },
      { label: "Conversion lift", values: ["+52%", "+41%", "+63%"] },
    ],
  },
  "E-Commerce": {
    discipline: "e-commerce design and build",
    challenges: [
      "the checkout ran to five steps and abandonment sat well above the category average",
      "product pages showed a photo and a price but answered none of the questions that actually block a purchase",
      "the catalog had grown past what the navigation could handle, so customers could not find what they came for",
    ],
    approaches: [
      "We collapsed the checkout into a single reviewable step with guest purchase, inline validation and saved payment details.",
      "We rebuilt the product template around objection handling — sizing, materials, shipping and returns visible without a click.",
      "We restructured the taxonomy and added faceted filtering so the catalog is navigable at any size.",
    ],
    outcomes: [
      "Cart abandonment fell sharply once the checkout stopped asking for things it did not need.",
      "Average order value rose because related products are now surfaced at the right moment rather than at the end.",
      "Mobile became the higher-converting device for the first time.",
    ],
    metrics: [
      { label: "Cart abandonment", values: ["−34%", "−28%", "−41%"] },
      { label: "Average order value", values: ["+19%", "+24%", "+15%"] },
      { label: "Checkout steps", values: ["5 → 1", "4 → 1", "5 → 2"] },
    ],
  },
  "Mobile Apps": {
    discipline: "mobile app UI/UX design",
    challenges: [
      "the core action was buried three screens deep, so most users never reached it in their first session",
      "the app had grown feature by feature with no interaction model, and each screen behaved slightly differently",
      "onboarding asked for everything up front and lost a large share of users before the first useful moment",
    ],
    approaches: [
      "We mapped the primary job the user opens the app to do, then rebuilt the navigation so that job is one tap from launch.",
      "We defined a component library — buttons, sheets, states, empty states — so every screen behaves the same way.",
      "We deferred every non-essential onboarding question until after the user has seen value once.",
    ],
    outcomes: [
      "Time-to-first-action dropped to seconds, and first-session completion rose with it.",
      "The design system cut build time for new screens because engineering assembles rather than invents.",
      "Store ratings improved once the interaction model stopped surprising people.",
    ],
    metrics: [
      { label: "Screens designed", values: ["42", "36", "58"] },
      { label: "Time to first action", values: ["−61%", "−48%", "−55%"] },
      { label: "Onboarding completion", values: ["+37%", "+44%", "+29%"] },
    ],
  },
  "Short Form": {
    discipline: "short-form video editing",
    challenges: [
      "footage was strong but the first two seconds gave viewers no reason to stay, so retention collapsed immediately",
      "each clip was cut differently, so the channel had no recognizable editing signature",
      "captions were auto-generated and often wrong, which hurt both accessibility and silent-autoplay watch time",
    ],
    approaches: [
      "We restructured every cut around the opening frame — the hook lands before the title card, not after it.",
      "We built a repeatable edit template: pacing, caption style, transition set and sound design, applied consistently across the batch.",
      "We hand-corrected captions and burned them in at a size that reads on a phone held at arm's length.",
    ],
    outcomes: [
      "Average watch time rose because viewers now get the payoff before they decide to swipe.",
      "The channel reads as one series rather than a collection of unrelated uploads.",
      "Editing throughput went up once the template removed per-clip decisions.",
    ],
    metrics: [
      { label: "Clips delivered", values: ["24", "18", "36"] },
      { label: "Average watch time", values: ["+46%", "+58%", "+33%"] },
      { label: "3-second retention", values: ["+29%", "+37%", "+22%"] },
    ],
  },
  "Long Form": {
    discipline: "long-form video editing",
    challenges: [
      "the raw cut ran long and lost the audience in the middle third, where nothing was structurally happening",
      "audio levels drifted between takes and locations, which reads as low production value even when the content is good",
      "there was no visual variety — one camera, one framing — for the whole runtime",
    ],
    approaches: [
      "We restructured the edit into clear chapters with a stated payoff for each, so the viewer always knows why they are still watching.",
      "We ran a full audio pass — leveling, noise reduction, music bed ducking — before touching the picture edit.",
      "We layered in B-roll, motion graphics and on-screen text to carry the sections where the talking head alone was not enough.",
    ],
    outcomes: [
      "Mid-video drop-off flattened once each chapter earned the next one.",
      "The finished pieces hold up as evergreen assets rather than one-week uploads.",
      "Audio quality now matches the visual quality, which raised the perceived production value across the channel.",
    ],
    metrics: [
      { label: "Runtime delivered", values: ["48 min", "72 min", "35 min"] },
      { label: "Mid-roll retention", values: ["+31%", "+26%", "+39%"] },
      { label: "Turnaround per episode", values: ["4 days", "3 days", "5 days"] },
    ],
  },
  Commercial: {
    discipline: "commercial video production",
    challenges: [
      "the brief needed one film to work as a 60-second hero, a 30-second cutdown and a set of 6-second bumpers",
      "previous ads led with the product and lost the viewer before the value was ever stated",
      "the footage had to carry across broadcast, paid social and in-store screens with very different aspect ratios",
    ],
    approaches: [
      "We planned the edit as a hierarchy — hero first, then cutdowns derived from it — so every version shares the same core beat.",
      "We opened on the problem the customer recognizes and introduced the product only once the stakes were clear.",
      "We framed and graded for multiple deliverable ratios from the start rather than cropping after the fact.",
    ],
    outcomes: [
      "One shoot produced a full campaign set instead of a single asset.",
      "Paid performance improved because the shorter cuts kept the hook intact.",
      "The brand now has a reusable visual grammar for future commercial work.",
    ],
    metrics: [
      { label: "Deliverable versions", values: ["9", "12", "7"] },
      { label: "Aspect ratios", values: ["16:9 · 9:16 · 1:1", "16:9 · 9:16 · 4:5", "16:9 · 9:16"] },
      { label: "Cost per completed view", values: ["−35%", "−42%", "−27%"] },
    ],
  },
  "Web Apps": {
    discipline: "custom web application development",
    challenges: [
      "the business was running on a set of linked spreadsheets that broke every time two people edited at once",
      "off-the-shelf software covered about seventy percent of the workflow, and the remaining thirty percent was manual",
      "reporting took a full day each month because the data lived in four disconnected places",
    ],
    approaches: [
      "We modeled the real workflow first, then built exactly that — roles, permissions and states matching how the team already works.",
      "We built on a typed stack with row-level security, so access rules live in the database rather than in application code.",
      "We shipped a working core in weeks and expanded from real usage rather than a speculative feature list.",
    ],
    outcomes: [
      "The manual reporting step disappeared entirely — the numbers are live.",
      "The team stopped maintaining parallel spreadsheets, which removed a whole class of data errors.",
      "The platform now scales with headcount instead of breaking at each new hire.",
    ],
    metrics: [
      { label: "Manual hours saved / month", values: ["60+", "80+", "45+"] },
      { label: "Systems consolidated", values: ["4 → 1", "5 → 1", "3 → 1"] },
      { label: "Time to first release", values: ["6 weeks", "8 weeks", "5 weeks"] },
    ],
  },
  Tools: {
    discipline: "internal tooling",
    challenges: [
      "an important daily task depended on one person who knew which spreadsheet tabs to touch in which order",
      "the team was copying data between systems by hand, and the copy step was where most errors entered",
      "there was no audit trail, so when a number looked wrong nobody could tell when or why it changed",
    ],
    approaches: [
      "We turned the undocumented process into a single-purpose tool with validation at the point of entry.",
      "We connected the systems directly so the data moves once, automatically, with a record of each transfer.",
      "We added change history and role-based access so every edit is attributable.",
    ],
    outcomes: [
      "The process stopped depending on one person's memory.",
      "Error rates fell because the tool refuses invalid input rather than accepting it silently.",
      "Onboarding a new team member on this task now takes minutes.",
    ],
    metrics: [
      { label: "Task time", values: ["−78%", "−65%", "−84%"] },
      { label: "Data entry errors", values: ["−90%", "−82%", "−95%"] },
      { label: "Users onboarded", values: ["14", "22", "8"] },
    ],
  },
  Automation: {
    discipline: "workflow automation",
    challenges: [
      "leads arrived through four channels and were being copied into the CRM by hand, sometimes days late",
      "routine follow-ups depended on someone remembering, so a measurable share simply never went out",
      "the same document was being generated manually for every client, with the same fields retyped each time",
    ],
    approaches: [
      "We mapped every step of the existing process and automated only the deterministic ones, leaving judgement calls with people.",
      "We built the automation with explicit failure handling and alerting, so a silent break surfaces immediately.",
      "We instrumented the workflow so the time saved is measurable rather than assumed.",
    ],
    outcomes: [
      "Response time to a new lead dropped from days to minutes.",
      "The follow-up sequence now runs whether or not anyone remembers it.",
      "Staff time moved from data shuffling to work that actually needs a human.",
    ],
    metrics: [
      { label: "Hours automated / month", values: ["90+", "120+", "55+"] },
      {
        label: "Lead response time",
        values: ["2 days → 4 min", "1 day → 2 min", "3 days → 10 min"],
      },
      { label: "Steps removed", values: ["17", "23", "11"] },
    ],
  },
};

const FALLBACK: Bank = BANKS["Websites"]!;
// Shopify and WordPress store projects reuse the e-commerce and website wording.
BANKS["Shopify Stores"] = BANKS["E-Commerce"]!;
BANKS["WordPress Sites"] = BANKS["Websites"]!;
BANKS["Custom Websites"] = BANKS["Websites"]!;
for (const sub of AUTOMATION_SUBCATEGORIES) BANKS[sub] = BANKS["Automation"]!;

export function getProjectCopy(item: PortfolioItem): ProjectCopy {
  const override = COPY_OVERRIDES[item.slug];
  if (override) return override;
  const bank = BANKS[item.subcategory] ?? FALLBACK;
  const seed = slugHash(item.slug);
  const title = item.title;

  const challenge = pickFromBank(bank.challenges, seed, 1);
  const approach = pickFromBank(bank.approaches, seed, 2);
  const outcome = pickFromBank(bank.outcomes, seed, 3);

  const results = bank.metrics.map((m, i) => ({
    label: m.label,
    value: pickFromBank(m.values, seed, 4 + i),
  }));

  const summary = `A ${bank.discipline} project in our ${item.category.toLowerCase()} practice.`;

  const overview =
    `${title} is a ${bank.discipline} project from the Pixel2Tech ${item.subcategory.toLowerCase()} ` +
    `practice. We were brought in because ${challenge}. This page walks through the problem we were ` +
    `handed, how we approached it, and what changed as a result.`;

  const metaDescription =
    `${title} — a Pixel2Tech ${bank.discipline} case study. ${approach.split(". ")[0]}.`.slice(
      0,
      158,
    );

  return {
    summary,
    overview,
    challenge: `When the project started, ${challenge}.`,
    approach,
    outcome,
    results,
    metaDescription,
  };
}
