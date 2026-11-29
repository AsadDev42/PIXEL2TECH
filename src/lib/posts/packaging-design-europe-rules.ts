import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Packaging Design for Europe: Labels, Languages and Marks for Products Sold in the EU",
  metaTitle: "Packaging Design for Europe: Labels, Languages and Marks",
  metaDescription:
    "Packaging design Europe rules in plain words. What EU labels must show, which languages to print, when CE marking applies, and what changes for recycling.",
  ogTitle: "Packaging Design for Products Sold in Europe: Labels, Languages and Marks",
  ogDescription:
    "A plain guide for product brands to the EU label, language and marking rules that shape packaging artwork for food, cosmetics, CE-marked goods and other products.",
  keywords: [
    "packaging design europe",
    "eu packaging labelling requirements",
    "eu label language requirements",
    "ce marking on packaging",
    "eu food label rules",
    "packaging design for eu market",
  ],
  disclosure:
    "Pixel2Tech is a packaging and branding design studio in Lahore, Pakistan that works with clients in the US, UK, Canada and the EU. This guide is general information, not legal advice. Your regulatory adviser should confirm the rules for your product.",
  keyTakeaways: [
    "Packaging design for Europe starts with the product type, because food, cosmetics, CE-marked goods and general consumer products each have their own label rules.",
    "EU food labels must print mandatory information with a minimum x-height of 1.2 mm, or 0.9 mm when the largest surface is under 80 cm².",
    "Each member state can decide which official EU languages the mandatory food and cosmetics information must use, so plan space for more than one language.",
    "Use the CE marking only when EU rules for your product require it. When used, it must be at least 5 mm high unless the product rules say otherwise.",
    "From 27 September 2026, EU consumer law bans generic green claims such as eco-friendly without proof, and harmonised recycling labels follow under the packaging regulation.",
  ],
  content: [
    {
      heading: "What does packaging design for Europe need to include?",
      definition:
        "EU packaging rules set what information a pack must show, in which language, at what size and with which marks, and the rules change with the type of product inside.",
      body: [
        "Packaging design for Europe has to fit the mandatory information for your product type, in a language buyers in each country understand, at a legible size. It must also carry the right marks, such as the CE marking only when your product rules require it. Start by naming your product category, because the rules for food, cosmetics and toys are different.",
        "This guide covers the main EU rules a designer needs before artwork starts. It keeps to general points where rules differ by product. The exact wording, warnings and symbols for your product should come from your regulatory adviser, your manufacturer or the authority in the country where you sell.",
        "The UK has left the EU and has its own rules, so check UK guidance separately if you sell there.",
      ],
    },
    {
      heading: "Which EU rules apply to your product?",
      body: [
        "Most products fall under more than one set of rules. A face cream has cosmetics labelling rules and packaging waste rules. A toy has CE marking rules, safety information rules and packaging rules. List every rule that applies before the designer places a single line of text.",
      ],
      table: {
        caption: "Main EU rule sets that shape packaging artwork",
        headers: ["Product type", "Main EU rule", "What it means for the pack"],
        rows: [
          [
            "Prepacked food and drink",
            "Regulation (EU) No 1169/2011 on food information",
            "Fixed list of mandatory details, minimum text size and language rules",
          ],
          [
            "Cosmetics",
            "Regulation (EC) No 1223/2009 on cosmetic products",
            "Responsible person, ingredients, durability or period after opening, batch number",
          ],
          [
            "Toys, electronics, machinery and other listed goods",
            "EU harmonised product rules that require CE marking",
            "CE marking at the right size, plus any notified body number",
          ],
          [
            "Other consumer products",
            "Regulation (EU) 2023/988 on general product safety",
            "Product identifier, manufacturer contact details and safety information",
          ],
          [
            "All packaging",
            "Regulation (EU) 2025/40 on packaging and packaging waste",
            "Harmonised material labels for sorting, phased in over the coming years",
          ],
        ],
      },
    },
    {
      heading: "Food labels and the minimum text size",
      body: [
        "The EU's Your Europe guide to [food labelling rules](https://europa.eu/youreurope/business/product-rules-compliance/food/labelling-rules/index_en.htm) lists the mandatory information for prepacked food. That includes the name of the food, the ingredients list, allergens, the quantity of certain ingredients, the date marking, net quantity, the name and address of the EU food business operator or importer, storage conditions, a nutrition declaration and, for drinks above 1.2% alcohol, the alcohol level.",
        "Size is the rule designers most often miss. Mandatory information must use a font with a minimum x-height of 1.2 mm. If the largest surface of the pack is under 80 cm², the minimum is 0.9 mm. On a pack under 10 cm², only the name, allergens, net quantity and the date are required on the pack itself.",
        "[Regulation (EU) No 1169/2011](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32011R1169) also says the name of the food, the net quantity and, where relevant, the alcohol strength must appear in the same field of vision. Allergens must stand out in the ingredients list, for example in bold or a different background colour.",
      ],
      bullets: [
        "Measure the x-height on the printed size, not on screen at 100 percent zoom.",
        "Keep the name, net quantity and alcohol strength on one face of the pack.",
        "Leave a clear area for the best before or use by date if it is printed later on the line.",
        "Do not cover mandatory text with folds, glue flaps or seals.",
      ],
    },
    {
      heading: "Cosmetics labels",
      body: [
        "Article 19 of the [EU Cosmetics Regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32009R1223) lists what the container and packaging must show in indelible, easily legible and visible lettering. The list covers the name and address of the responsible person, the nominal content, the date of minimum durability, precautions for use, the batch number, the product's function where it is not obvious, and a list of ingredients.",
        "Two details affect the layout. Products that keep for more than 30 months show a period after opening, using the open jar symbol followed by the number of months or years, instead of a date. The ingredients list must start with the word ingredients, and perfume compositions are listed as parfum or aroma.",
        "Imported cosmetics must also state the country of origin. Small containers can move some details to the outer pack, so design the box and the jar together.",
      ],
    },
    {
      heading: "CE marking only when the rules ask for it",
      body: [
        "The Your Europe page on [CE marking](https://europa.eu/youreurope/business/product-rules-compliance/general-product-compliance/ce-marking/index_en.htm) says CE marking is only required for products covered by EU rules that specifically mandate it, such as toys, electrical and electronic equipment and personal protective equipment. If no such rule exists for your product, the CE marking must not be used. Adding it to look official is a mistake.",
        "When the marking is required, it must be visible, legible and indelible, at least 5 mm high unless the product rules set another size, and keep its proportions when resized. It should go on the product where possible, otherwise on the packaging or accompanying documents. If a notified body assessed the product, its 4-digit number must appear next to the CE marking.",
      ],
    },
    {
      heading: "Contact details and product identifiers",
      body: [
        "For consumer products in general, the [General Product Safety Regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R0988) asks manufacturers to show a type, batch or serial number that consumers can see, and their name, registered trade name or trade mark, and postal and electronic address. This goes on the product or, where that is not possible, on the packaging or an accompanying document.",
        "The Your Europe guide to [general product compliance](https://europa.eu/youreurope/business/product-rules-compliance/general-product-compliance/index_en.htm) adds that importers must mark their own name, trade name or trade mark and contact address, and that instructions and safety information must be in a language consumers can easily understand. Under the General Product Safety Regulation, when the manufacturer is not established in the EU, online offers must also give the name, postal and electronic address of a responsible person in the EU.",
      ],
    },
    {
      heading: "Which languages does packaging design for Europe need?",
      body: [
        "For food, Article 15 of Regulation 1169/2011 says mandatory information must appear in a language easily understood by consumers in the member states where the food is sold. Each member state may require one or more official EU languages on its territory, and labels may carry several languages.",
        "Cosmetics follow a similar idea. Article 19 says the language for several items, including precautions and the product's function, is set by the law of the member state where the product reaches the end user. Safety information for other consumer products also follows the language rules of the country where it is sold.",
        "The EU has [24 official languages](https://european-union.europa.eu/principles-countries-history/languages_en), so one pack rarely covers every market. Most brands group countries by language and print a few pack versions. Ask your distributor which languages each country needs, then design the layout so a second or third language fits without shrinking text below the legal minimum.",
      ],
      bullets: [
        "Use a separate text panel per language, clearly divided, rather than mixing lines.",
        "Mark each language with its ISO code if your retailer or distributor asks for it.",
        "Plan for longer text, because the W3C notes that text translated from English into European languages usually gets longer.",
        "Keep translations in an editable text layer, never outlined, so updates are quick.",
      ],
    },
    {
      heading: "Recycling labels under the new packaging regulation",
      body: [
        "The European Commission's [packaging waste page](https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en) says Regulation (EU) 2025/40 has been in force since 11 February 2025 and applies from 12 August 2026. It replaces most of the old packaging directive.",
        "For artwork, the key date is later. Article 12 of [Regulation (EU) 2025/40](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202500040) says packaging placed on the market must carry a harmonised, pictogram-based label on its material composition from 12 August 2028, or 24 months after the implementing acts that define the label, whichever is later. A QR code with sorting information can be added next to the label.",
        "Until then, check the sorting label rules of each country you sell in. Leave a flexible area on the pack for sorting information, so you can swap in the harmonised label without a full redesign.",
      ],
    },
    {
      heading: "Green claims on the pack",
      body: [
        "[Directive (EU) 2024/825](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024L0825) on empowering consumers for the green transition applies from 27 September 2026 through national laws. It bans generic environmental claims, such as eco-friendly, green or climate friendly, when the trader cannot show recognised excellent environmental performance relevant to the claim.",
        "It also bans sustainability labels that are not based on a certification scheme or set up by public authorities, claims about a whole product when only one part qualifies, and claims that a product is climate neutral based on offsetting. Check every leaf icon, badge and claim on the pack against these rules before print.",
      ],
    },
    {
      heading: "A packaging artwork checklist before print",
      bullets: [
        "List every EU rule that applies to the product and get the mandatory text from your adviser.",
        "Confirm the languages for each country with your distributor.",
        "Check the minimum text size on the printed size and on the smallest pack in the range.",
        "Add the batch number area, date area and barcode area your manufacturer needs.",
        "Use CE marking and other symbols only where a rule requires or allows them.",
        "Remove green claims you cannot prove, and keep proof for the ones you keep.",
        "Print a physical proof on the real material and read every line at arm's length.",
      ],
      body: [
        "Run this list with your adviser and your manufacturer before you approve artwork. A reprint costs far more than an extra review round.",
      ],
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "Our [packaging design service](/services/packaging-design) designs labels, boxes and bags on your manufacturer's dielines, with space for the barcode, ingredients and legal text you supply. Our [branding and design team](/services/branding-and-design) keeps the packaging in line with the rest of your identity. We are designers, not regulatory advisers, so the mandatory wording comes from you or your adviser.",
        "For the visual side, see [colour and type choices that make a small brand look established](/blog/colour-type-choices-small-brand-look-established). If you also sell online, read [how to sell internationally on Shopify](/blog/sell-internationally-on-shopify), or [contact us](/contact) to plan your EU packaging.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does packaging design for Europe need every EU language?",
      a: "No. For food, the mandatory information must be in a language easily understood by consumers where the food is sold, and each member state can require one or more official EU languages. Most brands print a few pack versions for groups of countries. Ask your distributor which languages each market requires before you plan the layout.",
    },
    {
      q: "What is the minimum font size on EU food labels?",
      a: "Regulation 1169/2011 sets a minimum x-height of 1.2 mm for the mandatory information. If the largest surface of the pack is under 80 cm², the minimum is 0.9 mm. The x-height is the height of a lowercase letter such as x, so check it at the printed size, not on screen.",
    },
    {
      q: "Can I put a CE mark on my packaging to look more trustworthy?",
      a: "No. The EU says CE marking is only for products covered by EU rules that specifically require it, and it must not be used otherwise. If your product does need it, the marking must be at least 5 mm high unless the product rules say otherwise, and a notified body number goes next to it when one was involved.",
    },
    {
      q: "When do the new EU recycling labels become mandatory?",
      a: "Regulation (EU) 2025/40 says packaging must carry a harmonised material label from 12 August 2028, or 24 months after the implementing acts that define the label, whichever is later. Until then, sorting labels vary by country. Leave a flexible space on the pack so you can add the harmonised label without a full redesign.",
    },
    {
      q: "Can I still print eco-friendly on my packaging in the EU?",
      a: "Only if you can show recognised excellent environmental performance relevant to the claim. From 27 September 2026, Directive (EU) 2024/825 bans generic claims such as eco-friendly or green without that proof, along with sustainability labels not based on a certification scheme or set up by public authorities. Ask your adviser to review every claim.",
    },
  ],
  sources: [
    {
      label: "Your Europe: Food labelling rules",
      href: "https://europa.eu/youreurope/business/product-rules-compliance/food/labelling-rules/index_en.htm",
    },
    {
      label: "EUR-Lex: Regulation (EU) No 1169/2011 on food information to consumers",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32011R1169",
    },
    {
      label: "EUR-Lex: Regulation (EC) No 1223/2009 on cosmetic products",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32009R1223",
    },
    {
      label: "Your Europe: CE marking",
      href: "https://europa.eu/youreurope/business/product-rules-compliance/general-product-compliance/ce-marking/index_en.htm",
    },
    {
      label: "Your Europe: General product compliance",
      href: "https://europa.eu/youreurope/business/product-rules-compliance/general-product-compliance/index_en.htm",
    },
    {
      label: "EUR-Lex: Regulation (EU) 2023/988 on general product safety",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R0988",
    },
    {
      label: "European Commission: Packaging waste",
      href: "https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en",
    },
    {
      label: "EUR-Lex: Regulation (EU) 2025/40 on packaging and packaging waste",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202500040",
    },
    {
      label: "EUR-Lex: Directive (EU) 2024/825 on empowering consumers for the green transition",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024L0825",
    },
    {
      label: "W3C: Text size in translation",
      href: "https://www.w3.org/International/articles/article-text-size",
    },
    {
      label: "European Union: Languages",
      href: "https://european-union.europa.eu/principles-countries-history/languages_en",
    },
  ],
  internalLinks: [
    { label: "Packaging design service", to: "/services/packaging-design" },
    { label: "Branding and design service", to: "/services/branding-and-design" },
    {
      label: "Colour and type choices for a small brand",
      to: "/blog/colour-type-choices-small-brand-look-established",
    },
    { label: "Sell internationally on Shopify", to: "/blog/sell-internationally-on-shopify" },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Plan packaging that fits EU labels",
    body: "Send us your dielines, your mandatory text and the countries you sell in. We will plan the language panels, check text sizes at print size and prepare artwork your supplier can use.",
  },
};

export default post;
