import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Website Design for Japanese Customers: What Western Brands Get Wrong",
  metaTitle: "Website Design for Japan: What Western Brands Get Wrong",
  metaDescription:
    "A website design Japan guide for Western brands. Fix translation, fonts, line breaks, name and address forms, seller disclosures and order screens for Japan.",
  ogTitle: "Website Design for Japanese Customers: What Western Brands Get Wrong",
  ogDescription:
    "The design and content mistakes Western brands make when they launch a Japanese website, and how to fix each one.",
  keywords: [
    "website design japan",
    "japanese website design",
    "website localization japan",
    "japanese typography web",
    "specified commercial transactions act website",
    "japanese web forms",
  ],
  disclosure:
    "This article is general guidance, not legal advice. Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU, and offers the website services mentioned here.",
  keyTakeaways: [
    "Most problems on Western brands' Japanese sites come from treating Japan as a translation job instead of a design job.",
    "Japanese text mixes kanji, hiragana, katakana and Latin letters, sits in a square grid and follows its own line-breaking rules, so Latin-only fonts and layouts break.",
    "Japanese names put the family name first and often come with a phonetic reading, and Japanese addresses run largest unit first, so Western forms need rework.",
    "Japan's Act on Specified Commercial Transactions lists information online sellers must show, including the price with shipping, payment timing, delivery timing and cancellation terms.",
    "Write in Japanese from a brief rather than translating word for word, and offer support in Japanese during Japanese business hours.",
  ],
  content: [
    {
      heading: "What do Japanese customers expect from a website?",
      definition:
        "Website design for Japan means adapting layout, typography, forms, content and legal disclosures to Japanese reading habits and rules, rather than only translating an English site.",
      body: [
        "Japanese customers expect a site that reads naturally in Japanese, uses proper Japanese fonts and line breaks, and gives full answers on price, delivery, payment and returns before they buy. Forms should follow Japanese name and address order. Online sellers also have to show certain details by law.",
        "Western brands often get the brand story right and the basics wrong. This website design Japan guide walks through the mistakes we see most often on Western sites entering Japan, and what to do instead. It applies to service sites and online shops alike, on any platform.",
      ],
    },
    {
      heading: "Mistake 1. Translating the English site word for word",
      body: [
        "A word-for-word translation keeps English sentence order, English jokes and English selling habits. Japanese readers notice. Japanese also has different levels of politeness built into its grammar, so the same message can sound warm, stiff or rude depending on the forms used. A literal translation rarely picks the right level consistently.",
        "Brief a Japanese copywriter the way you would brief an English one. Give them the audience, the purpose of each page, the claims you can support and the words you must keep. Let them write Japanese copy that does the same job, and have a second native speaker review it.",
        "Product and service names need the same care. Decide whether each name stays in Latin letters, moves to katakana, or gets a Japanese description beside it, and use that choice everywhere, including ads, emails and packaging.",
      ],
      bullets: [
        "Decide the politeness level for each page type, such as product pages, support pages and emails, and keep it consistent.",
        "Replace slogans and puns rather than translating them.",
        "Keep a glossary of brand and product terms, including which ones stay in English or katakana.",
        "Review headings, buttons and error messages as carefully as body copy.",
      ],
    },
    {
      heading: "Mistake 2. Fonts and layouts built only for Latin text",
      body: [
        "The W3C's Requirements for Japanese Text Layout explains that Japanese mixes kanji, hiragana and katakana, often with Latin letters and numbers. The characters are designed in a square frame and set solid, without spaces between them. Line breaking follows its own rules about characters that may not start or end a line, and small reading aids called ruby can sit above kanji.",
        "A Western site usually loads a Latin web font. That font has no Japanese characters, so the browser falls back to a system font for the Japanese text, and headings, menus and buttons end up in mismatched type.",
      ],
      bullets: [
        'Set lang="ja" on Japanese pages, so browsers choose Japanese fonts and line-breaking rules.',
        "Name a Japanese font in your font stack, such as Noto Sans JP, or a licensed Japanese typeface that fits your brand.",
        "Load Japanese fonts carefully, since they contain thousands of characters and are large files. Use subsetting or a font service that loads only the characters each page needs.",
        "Avoid italics for Japanese text. Japanese fonts often have no true italic, so browsers slant the glyphs artificially.",
        "Test line height and text size on phones, where dense kanji need room to stay readable.",
        "Check that justified text and narrow columns do not leave punctuation stranded at the start of a line.",
      ],
    },
    {
      heading: "Mistake 3. Leaving out the details buyers look for",
      body: [
        "Many Western sites hide details behind clicks to keep pages clean. For an online seller in Japan, some of those details are a legal requirement. Article 11 of the Act on Specified Commercial Transactions lists what mail order advertisements must show, and its mail order rules cover orders placed online.",
      ],
      bullets: [
        "The sales price, and shipping charges if they are not included in the price.",
        "When and how the customer pays.",
        "When the goods are delivered or the service is provided.",
        "Any period during which the offer is valid.",
        "How a customer can withdraw an order or cancel the contract, including returns.",
        "Other details set by ministerial order.",
      ],
      subsections: [
        {
          heading: "Design the final order screen as well",
          body: [
            "Article 12-6 adds rules for the screens where a customer places an order. They must show what is being sold and the price, payment, delivery and cancellation details that relate to the contract. Plan for this in the cart and confirmation page design, and do not hide terms in small or faint text away from the order button. Ask a Japanese lawyer to check the final pages before launch.",
          ],
        },
      ],
    },
    {
      heading: "Mistake 4. Forms that assume first name and last name",
      body: [
        "The W3C's guide to personal names notes that Japanese names put the family name first. It also notes that Japanese people commonly provide a phonetic version of their name in kana, because the same kanji can be read in different ways. A form labelled First name and Last name in that order confuses people and produces messy customer records.",
        "Addresses follow their own pattern too. Japan Post's guidance for international mail says an address written in English follows the reverse of the Japanese order. Written in Japanese, an address starts with the postal code and the largest unit, the prefecture, and ends with the building and room.",
      ],
      table: {
        caption: "Western form defaults and what to do for Japanese customers",
        headers: ["Field", "Common Western default", "What works for Japan"],
        rows: [
          [
            "Name",
            "First name, then last name",
            "Family name, then given name, with clear Japanese labels",
          ],
          ["Name reading", "No field", "An optional field for the phonetic reading in kana"],
          [
            "Address",
            "Street first, postcode last",
            "Postal code first, then prefecture, city, block and building",
          ],
          [
            "Postal code",
            "Free text",
            "Seven-digit field that accepts a hyphen, ideally filling the address",
          ],
          [
            "Numbers",
            "Half-width digits only",
            "Accept full-width digits typed on a Japanese keyboard and convert them",
          ],
        ],
      },
    },
    {
      heading: "Mistake 5. Dates, prices and time zones left in Western format",
      body: [
        "Small format details tell a Japanese visitor whether a site was made for them. A date written as 11/12 can mean two different days to different readers, and a price shown with a decimal looks odd for yen.",
        "Japan also uses an era-based calendar on many official documents. The current era, Reiwa, began on 1 May 2019. Most consumer sites do not need it, but if you collect dates of birth for contracts or applications, check whether customers expect to enter an era year, and convert it reliably.",
      ],
      bullets: [
        "Write dates year, month, day, such as 2026年11月29日, on Japanese pages.",
        "Show yen prices as whole numbers with the yen sign or 円, and keep the format the same in emails and invoices.",
        "Give business hours and delivery cut-off times in Japan Standard Time, which is UTC+9 all year.",
        "Show sizes in centimetres and weights in grams or kilograms, with conversions only where they help.",
      ],
    },
    {
      heading: "Mistake 6. No way to get help in Japanese",
      body: [
        "A Japanese site that sends every question to an English contact form or a support team that replies the next day in English loses trust quickly. Plan support before launch, not after the first complaint.",
        "Decide which channels you can staff in Japanese, such as email, a contact form or chat, and show them clearly with reply times in Japan Standard Time. Translate order confirmations, shipping notices and password emails. If you use an outside partner for Japanese support, give them the same glossary and policies your website uses.",
      ],
      callout: {
        title: "From the studio",
        body: "On Japanese launches we build the support page, the order emails and the legal disclosure page alongside the home page, not at the end. Those pages decide whether a first-time buyer completes an order, and they take the longest to review.",
      },
    },
    {
      heading: "Mistake 7. English left inside images, video and documents",
      body: [
        "Translation tools only see live text. Banners with English words baked into the image, product photos with English labels, English-only videos and PDF brochures all stay English on the Japanese site. Visitors then switch between two languages on the same page.",
        "List every image, video and download on the pages you are localising, and decide what happens to each one. Some images can drop the text and use live Japanese text on top. Others need a new Japanese version. Videos need Japanese subtitles at least, and size charts, manuals and price lists need Japanese files.",
      ],
      bullets: [
        "Use live text over images wherever the design allows, so the text can be translated and read by screen readers.",
        "Write alt text in Japanese on Japanese pages.",
        "Replace screenshots of your product or app with the Japanese interface where one exists.",
        "Show reviews and testimonials in Japanese only when real Japanese customers wrote them, and label translated reviews as translations.",
        "Check file names and link text for downloads, so visitors know what they are opening before they tap.",
      ],
    },
    {
      heading: "How to plan your website design Japan project",
      body: [
        "Treat the Japanese site as a design project with its own brief. Start with the pages Japanese customers will use to decide, then build the templates, then translate the long tail.",
      ],
      bullets: [
        "Write a Japanese brief covering audience, tone, politeness level and must-keep terms.",
        "Design the home, product or service, cart and contact templates with real Japanese copy.",
        "Set the Japanese font stack, lang attribute and line-breaking checks in the theme.",
        "Rebuild forms for name order, phonetic readings, postal code first addresses and full-width input.",
        "Prepare the seller disclosures and final order screen, and have them reviewed by a Japanese lawyer.",
        "Translate emails and support pages, and agree reply times in Japan Standard Time.",
        "Test on phones with a Japanese reviewer before launch.",
      ],
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "We design and build websites for brands entering Japan, Europe and the US. Our [website development](/services/website-development) service covers new Japanese sites and templates, and our [website redesign services](/website-redesign-services) cover adding a Japanese version to an existing site. For online shops, our [Shopify development agency](/shopify-development-agency) handles Japanese themes and checkout setup. Before you brief us, our guides on [planning a website project brief](/blog/website-project-brief-for-service-business) and [above-the-fold homepage design](/blog/homepage-above-the-fold-service-website) help you set priorities. To start, [contact us](/contact).",
      ],
    },
  ],
  faqs: [
    {
      q: "How do I get website design right for Japan?",
      a: "Japanese text mixes several scripts, sits in a square grid and follows its own line-breaking rules, so it needs Japanese fonts and layouts tested with real copy. Names put the family name first, addresses start with the postal code and prefecture, and online sellers must show set details such as price with shipping, payment timing, delivery timing and cancellation terms.",
    },
    {
      q: "Is machine translation good enough for a Japanese website?",
      a: "Not for the pages that decide a sale. Machine translation keeps English sentence order and often picks the wrong level of politeness, which Japanese readers notice. Use it for a rough draft at most. Brief a Japanese copywriter on the audience and purpose of each page, and have a second native speaker review headings, buttons, forms and emails.",
    },
    {
      q: "What must an online shop show Japanese customers by law?",
      a: "Article 11 of the Act on Specified Commercial Transactions lists the sales price and any separate shipping charges, payment timing and method, delivery timing, any offer validity period, and how to withdraw or cancel, plus details set by ministerial order. Article 12-6 adds rules for the final order screen. Have a Japanese lawyer check your pages before launch.",
    },
    {
      q: "Which fonts should a Japanese website use?",
      a: "Use a font designed for Japanese, such as Noto Sans JP or a licensed Japanese typeface that suits your brand, alongside your Latin font. Set the page language to Japanese so browsers apply the right rules. Japanese fonts are large files, so load them with subsetting or a service that sends only the characters each page needs, and avoid italic styles.",
    },
    {
      q: "How should a Japanese address form be laid out?",
      a: "Put the postal code first, then the prefecture, city, block number and building with room number, which follows the Japanese order. Let the seven-digit postal code accept a hyphen and fill in the address where you can. Accept full-width digits and convert them. Ask for the family name before the given name, with an optional phonetic reading field.",
    },
  ],
  sources: [
    {
      label: "W3C: Requirements for Japanese Text Layout",
      href: "https://www.w3.org/TR/jlreq/",
    },
    {
      label: "W3C Internationalization: Personal names around the world",
      href: "https://www.w3.org/International/questions/qa-personal-names",
    },
    {
      label: "Japanese Law Translation: Act on Specified Commercial Transactions",
      href: "https://www.japaneselawtranslation.go.jp/en/laws/view/4646/en",
    },
    {
      label: "Japan Post: How to write the address and name",
      href: "https://www.post.japanpost.jp/service/send/oversea/use/label/howto_en.html",
    },
    {
      label: "Google Search Central: Managing multi-regional and multilingual sites",
      href: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
    },
  ],
  internalLinks: [
    { label: "Website development", to: "/services/website-development" },
    { label: "Website redesign services", to: "/website-redesign-services" },
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    {
      label: "Website project brief",
      to: "/blog/website-project-brief-for-service-business",
    },
    {
      label: "Homepage above the fold",
      to: "/blog/homepage-above-the-fold-service-website",
    },
    { label: "Contact pages that convert", to: "/blog/contact-pages-that-convert" },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Plan your Japanese site as a design project",
    body: "Send us your current site and the Japanese market you are targeting. We will review templates, fonts, forms and disclosure pages, list what needs to change for Japanese customers and quote the work.",
  },
};

export default post;
