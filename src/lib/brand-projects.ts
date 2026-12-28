/**
 * Brand identity sets shown one project each under Design / Branding.
 * Everything here is read off the boards themselves: no client, date or result
 * claims. Images are public/portfolio/<slug>/<n>.webp, in presentation order.
 */

export type BrandProject = {
  slug: string;
  name: string;
  /** What the brand is, as its own boards describe it. Starts with "a" or "an". */
  field: string;
  /** What the identity has to do. */
  need: string;
  /** How the mark is built. */
  mark: string;
  colors: string[];
  fonts: string[];
  /** Where the boards show the identity in use. */
  applications: string[];
  /** One label per image, used as alt text. */
  boards: string[];
  /**
   * Image numbers kept off the site because their mockup carries a different logo from the
   * identity boards. Remove a number once a corrected image replaces that file.
   */
  hidden?: number[];
};

export const BRAND_PROJECTS: BrandProject[] = [
  {
    slug: "niostgroup-brand-identity",
    name: "NiostGroup International",
    field: "a fintech, education and infrastructure group",
    need: "One identity has to hold together three lines of work and stay clear on an app icon, a billboard and a business card.",
    mark: "The green and white symbol reads as an X, for connection and global links, and also forms an abstract N for NiostGroup.",
    colors: ["#90FF0B", "#6CC500", "#031111", "#FFFFFF"],
    fonts: ["Negan", "Plus Jakarta Sans", "Michroma"],
    applications: ["billboards and signage", "stationery", "merchandise", "app and social screens"],
    boards: [
      "cover with the logo",
      "logo concept",
      "symbol and lockup variations",
      "primary logo",
      "clearspace and construction",
      "vertical and horizontal lockups",
      "typography",
      "app icons",
      "cinema screen advert",
      "tote bag",
      "company profile page",
      "T-shirts",
      "business cards",
      "phone screen and browser tab",
      "color palette",
      "social media posts",
      "payment cards",
      "cap and wristband",
      "lanyard and ID card",
      "keychain",
      "letterheads",
      "billboard",
      "wall sign",
      "pens",
    ],
  },
  {
    slug: "publish-and-prosper-brand-identity",
    name: "Publish and Prosper",
    field: "a publishing service for authors and entrepreneurs",
    need: "The identity has to feel like it belongs to books and stories, and print well on everything from envelopes to hoodies.",
    mark: "An open fan of pages in orange and red sits beside a two-line wordmark.",
    colors: ["#F1EDDF", "#08071E", "#0A0A0A", "#BE1103", "#FE5F00"],
    fonts: ["Plus Jakarta Sans", "Public Sans", "Oooh Baby"],
    applications: ["signage", "stationery", "drinkware", "apparel"],
    boards: [
      "framed brand sign",
      "brand statement",
      "brand items overview",
      "logo on dark and light",
      "color palette",
      "typography",
      "mug",
      "notebook and cap",
      "hoodie and bottles",
      "pen and paper bag",
      "business cards",
      "desk calendar",
      "envelopes",
    ],
  },
  {
    slug: "visual-center-brand-identity",
    name: "Visual Center",
    field: "a creative production and video editing studio",
    need: "The mark has to say video and approved work at once, down to the size of a browser tab icon.",
    mark: "A play symbol and a checkmark are combined into one mark: motion on one side, proof and approval on the other.",
    colors: ["#0F50DF", "#C8D9FA", "#0E1726", "#FFFFFF"],
    fonts: ["Albert Sans", "Work Sans"],
    applications: ["web and app screens", "course banners", "takeaway cups", "a studio wall"],
    boards: [
      "cover with the logo",
      "logo concept: play symbol and checkmark",
      "logo colorways and clearspace",
      "color palette",
      "typography",
      "browser tab and favicon sizes",
      "course banner",
      "takeaway cup",
      "laptop screen",
      "mobile app feed",
      "studio wall sign",
      "closing board",
    ],
  },
  {
    slug: "hype-x-brand-identity",
    name: "HYPE-X",
    field: "a streetwear and performance brand",
    need: "A streetwear identity has to stop the scroll and still work stitched small on a hoodie or an eyewear arm.",
    mark: "A split chevron builds the X from two mirrored angles, used solid, outlined and as a gradient.",
    colors: ["#660ED3", "#DBF343", "#111010", "#FFFFFF"],
    fonts: ["Unbounded", "Chakra Petch"],
    applications: ["apparel", "foil packaging", "eyewear", "hangtags and stickers"],
    boards: [
      "lookbook cover",
      "brand manifesto",
      "gradient system",
      "emblem anatomy and clearspace",
      "color palette",
      "typography",
      "emblem and lockup variations",
      "hoodie lookbook image",
      "foil pouch packaging",
      "performance eyewear",
      "hangtag and stickers",
      "closing board",
    ],
  },
  {
    slug: "matt-designs-brand-identity",
    name: "Matt Designs",
    field: "a brand and graphic design studio",
    need: "The studio's own identity has to feel friendly and bold, and repeat well as a pattern.",
    mark: "A rounded double arch makes the M, and a semicircular bowl underneath makes the D.",
    colors: ["#0B215D", "#0062E3", "#1798FF", "#F4F7FC"],
    fonts: ["Nunito Rounded", "Outfit"],
    applications: ["stickers and badges", "social posts"],
    hidden: [7, 8, 9, 10],
    boards: [
      "cover with the logo",
      "symbol anatomy",
      "stickers and badges",
      "color stripes and pattern",
      "grid and icon colorways",
      "typography",
      "business cards",
      "bucket hat and cap",
      "T-shirt",
      "water bottle",
      "social media templates",
      "closing board",
    ],
  },
  {
    slug: "artup-brand-identity",
    name: "artup",
    field: "a strategy and marketing agency",
    need: "The symbol has to suggest growth and carry the name's first letter, with a calm system around it.",
    mark: "The letter a and a rising arrow are joined inside a geometric square.",
    colors: ["#0B2FD6", "#1D4BFF", "#090E1C", "#E6E8EE", "#FFFFFF"],
    fonts: ["Plus Jakarta Sans", "Space Grotesk"],
    applications: ["app icons"],
    hidden: [8, 9, 10, 11, 12, 13],
    boards: [
      "cover with the primary logo",
      "logo concept",
      "logo on different backgrounds",
      "construction grid",
      "color palette",
      "typography",
      "mobile app icons",
      "stationery",
      "T-shirt",
      "rear window decal on a car",
      "smartwatch screen",
      "feather flags",
      "ceramic mug",
    ],
  },
  {
    slug: "hexcode-brand-identity",
    name: "Hexcode",
    field: "a software development company",
    need: "The identity has to sit as naturally inside a code editor as on an app store page.",
    mark: "The symbol is drawn on a 45 degree grid, with angular cuts that point forward.",
    colors: ["#6CF794", "#0BB071", "#044727", "#ECEFEF", "#070908", "#FFFFFF"],
    fonts: ["Sora", "JetBrains Mono"],
    applications: ["app store screens", "social posts"],
    hidden: [9, 10, 11, 12, 13, 14, 15],
    boards: [
      "cover with the logo",
      "brand manifesto",
      "construction grid and clearspace",
      "logo colorways",
      "color tokens",
      "typography and code tokens",
      "app icon and store listing",
      "social media templates",
      "chrome 3D emblem",
      "outdoor posters",
      "stationery suite",
      "business cards",
      "lanyard and access badge",
      "website on a laptop",
      "insulated bottle",
      "closing board",
    ],
  },
  {
    slug: "wresns-brand-identity",
    name: "wresns",
    field: "a technology company",
    need: "A technology brand needs a mark that stays crisp at small sizes and holds its own at large ones.",
    mark: "Interlocking chevrons form a W, paired with a lowercase wordmark.",
    colors: ["#0D56F2", "#2587FF", "#07122B", "#0F141E", "#F4F6FA", "#FFFFFF"],
    fonts: ["Space Grotesk", "Plus Jakarta Sans"],
    applications: [],
    hidden: [7, 8, 9, 10, 11, 12],
    boards: [
      "cover with the primary logo",
      "logo concept",
      "logo on different backgrounds",
      "grid, clearspace and lockups",
      "color palette",
      "typography",
      "business card",
      "mobile app icon",
      "brand wall",
      "laptop screen",
      "printed brand book",
      "tote bag",
    ],
  },
  {
    slug: "leti-brand-identity",
    name: "leti",
    field: "a digital product",
    need: "The brand promises an easier next decision, so it has to feel clear and light on a phone screen.",
    mark: "Three rounded shapes fan upward at 45 degrees beside a lowercase wordmark.",
    colors: ["#0043FF", "#130073", "#E2E2E2"],
    fonts: ["Audiowide", "DM Sans"],
    applications: [],
    hidden: [7, 8, 9, 10, 11],
    boards: [
      "cover with the logo",
      "concept and brand pillars",
      "logo construction grid",
      "symbol grid and variations",
      "color palette",
      "typography",
      "mobile app icon",
      "digital billboard",
      "business cards",
      "stationery",
      "escalator posters",
      "closing board",
    ],
  },
  {
    slug: "nvision-brand-identity",
    name: "Nvision",
    field: "an optical and digital vision brand",
    need: "The identity has to suggest focus and clarity on screens and in print.",
    mark: "An angular monogram with parallel diagonal cuts sits beside the wordmark.",
    colors: ["#350B9B", "#7A3FE4", "#B696F5", "#141318"],
    fonts: ["Onest", "Instrument Sans"],
    applications: ["campaign posters"],
    hidden: [8, 9, 10, 11, 12],
    boards: [
      "cover with the logo",
      "brand vision and pillars",
      "monogram and pattern",
      "lockups and colorways",
      "color spectrum",
      "typography",
      "poster system",
      "hanging exhibition banner",
      "business cards",
      "mobile splash screen",
      "canvas tote bag",
      "USB drive",
      "closing board",
    ],
  },
];

/** The images the site shows, with their file numbers. */
export function shownBoards(p: BrandProject): { n: number; label: string }[] {
  return p.boards
    .map((label, i) => ({ n: i + 1, label }))
    .filter(({ n }) => !p.hidden?.includes(n));
}

/** "a, b and c" */
export function listed(items: string[]): string {
  return items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
