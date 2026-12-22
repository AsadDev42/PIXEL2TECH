import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Running a Multilingual Shopify Store for Europe and Japan",
  metaTitle: "Multilingual Shopify Store Guide for Europe and Japan",
  metaDescription:
    "How to run a multilingual Shopify store for Europe and Japan. Pick languages, set URLs and hreflang, review translations and adapt themes for Japanese text.",
  keywords: [
    "multilingual shopify store",
    "shopify translation",
    "shopify translate and adapt",
    "shopify japanese store",
    "shopify hreflang",
    "shopify languages europe",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU, and offers the Shopify development services mentioned here.",
  keyTakeaways: [
    "A multilingual Shopify store runs every language from one admin. Each published language gets its own URLs, and Shopify adds hreflang tags and lists published languages in your sitemap.",
    "Choose languages by where your orders and traffic come from. One language can serve several countries, so you rarely need one per flag.",
    "Use automatic translation for a first draft, then have a native speaker review product titles, sizing, checkout notices, policies and emails before launch.",
    "Japanese needs theme work as well as translation. Check fonts, line breaking, name and address fields and how prices and dates display.",
    "Let shoppers choose their language with a visible switcher. Google advises against redirecting people automatically based on the language it guesses for them.",
  ],
  content: [
    {
      heading: "How do you run a multilingual Shopify store?",
      definition:
        "A multilingual Shopify store publishes more than one language from a single admin, with separate URLs for each language and translations managed in Shopify's Translate & Adapt app, a CSV file or a compatible translation app.",
      body: [
        "You publish each language in Shopify, assign it to the domains or subfolders your markets use, translate the content, and have a native speaker review it. Then you give shoppers a clear way to switch. For Japan you also adjust the theme, because Japanese text, names and addresses work differently from European languages.",
        "This guide is about languages and translation. Duties, VAT and currency settings are a separate job, covered in our guide to [selling internationally on Shopify](/blog/sell-internationally-on-shopify). Here we focus on what shoppers read, and on how a multilingual Shopify store keeps every language accurate after launch.",
      ],
    },
    {
      heading: "Which languages does a store for Europe and Japan need?",
      body: [
        "Start with your data, not a map. Look at sessions and orders by country in Shopify Analytics and in your ad accounts, and list the countries that already send traffic. Then group them by language.",
        "One language often covers several countries. German serves Germany and Austria, French serves France and parts of Belgium and Switzerland, and Dutch serves the Netherlands and Flanders. Japanese serves one country, but it needs the most theme changes of any language on this list.",
        "Add languages in the order you can support them. A translated store also needs customer service, returns information and email flows in that language. If nobody can answer a German email, a German storefront can create problems faster than it creates sales.",
      ],
      bullets: [
        "Rank countries by current orders and by ad spend you plan to put behind them.",
        "Group them into languages, and note where spelling or terms differ by country.",
        "Check you can answer customer messages in each language within a working day.",
        "Launch one or two languages, measure, then add the next.",
      ],
    },
    {
      heading: "How Shopify handles languages, URLs and hreflang",
      body: [
        "Shopify's help center says each published language gets its own URLs. With example.com as your primary domain, adding French and German gives you example.com/fr and example.com/de. You can also put different languages on different domains through international domains. Where a translation is missing, the store shows your default language.",
        "Languages are assigned to domains, and each market uses a domain. Markets that use a subfolder have their own language settings. Shopify adds hreflang tags automatically for language URLs and includes published languages in your sitemaps. After you publish a language, checkout and email notifications appear in the customer's language.",
        "Google recommends separate URLs for each language and advises against using cookies or browser settings to change the language on one URL. Shopify's subfolder setup already follows that advice. The choice left to you is subfolders or separate domains.",
      ],
      table: {
        caption: "Subfolders compared with separate domains for each language",
        headers: ["Option", "Example", "Good for", "Watch out for"],
        rows: [
          [
            "Subfolder",
            "example.com/de, example.com/ja",
            "Most brands, since one domain builds authority for every language",
            "Shoppers cannot tell from the URL alone which country you serve",
          ],
          [
            "Country domain",
            "example.de, example.jp",
            "Brands with a strong local presence in a few countries",
            "Cost, availability of the domain, and one domain per country to maintain",
          ],
          [
            "Subdomain",
            "de.example.com",
            "Setups that need separate hosting or tools per language",
            "Users may not know whether the code means a language or a country",
          ],
        ],
      },
    },
    {
      heading: "Machine translation or human translation?",
      body: [
        "Shopify's Translate & Adapt app supports manual translation and automatic AI translation. You can also import translations by CSV or use a compatible third-party app. Automatic translation is a good way to get a full first draft quickly, especially for a large catalogue.",
        "Do not publish the draft unreviewed. Product names, sizing, materials and legal wording are where translation mistakes cost money, through returns, complaints and lost trust. Google also notes that translating only the menus and footer while the main content stays in one language makes a poor experience, so translate whole pages.",
      ],
      table: {
        caption: "Where to use automatic translation and where to pay for review",
        headers: ["Content", "Automatic first draft", "Native review before launch"],
        rows: [
          ["Product titles and descriptions", "Yes", "Yes, for your top sellers at least"],
          ["Size guides and care instructions", "Yes", "Yes, every one"],
          ["Navigation, filters and buttons", "Yes", "Yes, short labels are easy to get wrong"],
          [
            "Shipping, returns and refund policies",
            "As a starting point only",
            "Yes, ideally by a lawyer",
          ],
          ["Order and shipping emails", "Yes", "Yes, check tone and variables"],
          ["Blog posts and guides", "Yes", "Spot check, then fix what readers flag"],
        ],
      },
      callout: {
        title: "Build a glossary first",
        body: "Before anyone translates, list your brand terms, product names, size labels and words you never translate. Give the same list to the app, the reviewer and your support team. It stops one product being called three different things across the store and the emails.",
      },
    },
    {
      heading: "What changes when you add Japanese?",
      body: [
        "The W3C's Requirements for Japanese Text Layout explains that Japanese mixes kanji, hiragana and katakana, often with Latin letters and numbers. These characters are designed in a square frame and set solid, without extra space between them. Line breaking follows its own rules about which characters may not start or end a line.",
        "That has direct effects on a Shopify theme. A Latin web font has no Japanese characters, so the browser falls back to whatever system font it finds, and the page can look uneven. Set a font stack that names a Japanese font, such as Noto Sans JP, and test headings, product grids and buttons with real Japanese copy rather than placeholder text.",
      ],
      bullets: [
        "Set the page language to Japanese on Japanese URLs, so browsers pick Japanese fonts and line-breaking rules.",
        "Avoid italic styles for Japanese text, since Japanese fonts often have no true italic and browsers slant the glyphs artificially.",
        "Check line height and letter spacing in product cards, where long Japanese titles wrap differently.",
        "Test every button and badge, because Japanese labels can be shorter than English ones and can look lost in wide buttons.",
      ],
      subsections: [
        {
          heading: "Names and addresses for Japanese customers",
          body: [
            "The W3C's guide to personal names notes that Japanese names put the family name first, and that Japanese people commonly provide a phonetic version of their name in kana. Shopify's checkout handles its own forms, but your theme may add forms for account signup, wholesale enquiries or gift messages. Label those fields clearly and do not assume the family name comes last.",
            "Japan Post's guidance for international mail says an address written in English follows the reverse of the Japanese order. In Japanese, an address starts with the largest unit and ends with the smallest. Make sure custom forms, order exports and packing slips keep the parts in the right order.",
          ],
        },
      ],
    },
    {
      heading: "Details European shoppers notice",
      body: [
        "European languages are closer to English in layout, but they still break themes in small ways. German product names and button labels can run longer than the English versions, which breaks fixed-width buttons and product cards. Test the longest translation in each language, not the average.",
      ],
      bullets: [
        "Decide whether your German copy uses the formal Sie or the informal du, and keep it the same everywhere, including emails.",
        "Check how prices, decimals and dates display in each language, and keep the format consistent between theme, checkout and emails.",
        "Give sizes in EU, UK and US formats where they differ.",
        "Translate image text or replace those images, since text inside images is not translated by any app.",
        "Translate alt text too, so screen-reader users get the same information in their language.",
      ],
    },
    {
      heading: "Language switchers and automatic redirects",
      body: [
        "Google advises against sending people to a language version automatically based on the language it guesses for them, because that can stop users and search engines from seeing every version. It recommends links to the other language versions so people can choose.",
        "Put a language switcher in the header and footer on every page. Show each language in its own name, such as Deutsch, Français and 日本語, rather than as a flag, because flags stand for countries and many languages are spoken in more than one. If you suggest a language based on location, use a banner the shopper can dismiss, and remember their choice.",
      ],
    },
    {
      heading: "SEO for each language",
      body: [
        "Google works out the language of a page from its visible content. A page with translated menus but English product text will not rank well for searches in German or Japanese. Translate the whole page, including meta titles, meta descriptions and image alt text.",
        "Do keyword research separately for each language. Shoppers in different markets search for the same product with different words, and a direct translation of your English keyword is often not the term people type. Our note on [Shopify duplicate collection URLs](/blog/shopify-duplicate-content-collection-urls) covers the canonical settings that keep language versions from competing with each other.",
      ],
    },
    {
      heading: "How do you keep every language up to date?",
      body: [
        "Most multilingual stores look fine on launch day and drift after that. A new product goes live in English only, a sale banner is never translated, or a returns policy changes in one language and not the others. Shoppers then see a mix of languages on the same page.",
        "Make translation part of publishing. Nothing new goes live until every published language has its version, even if that version is a reviewed automatic draft. Give one person the job of checking new products and banners each week, and keep a short log of what changed in the default language so reviewers know what to update.",
      ],
    },
    {
      heading: "Launch checklist for a new language",
      body: ["Run through this list before you publish each new language."],
      bullets: [
        "Language published and assigned to the right domain or subfolder for each market.",
        "Glossary agreed and shared with translators, reviewers and support.",
        "Top products, size guides, policies and emails reviewed by a native speaker.",
        "Theme tested with real copy on mobile and desktop, including the longest labels.",
        "Japanese pages tested with a Japanese font stack, and custom forms checked for name and address order.",
        "Language switcher visible on every page, with no forced redirects.",
        "Customer service ready to reply in the new language.",
      ],
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "We set up and maintain multilingual Shopify themes for brands selling into Europe, the UK, Japan and the US. See our [Shopify development agency](/shopify-development-agency) page for theme work, our [WordPress and Shopify service](/services/wordpress-and-shopify) for ongoing support, or our guide to [theme customization versus a custom theme](/blog/shopify-theme-customization-vs-custom-theme) if your current theme cannot handle more languages. To plan a new language, [contact us](/contact).",
      ],
    },
  ],
  faqs: [
    {
      q: "How do I make a multilingual Shopify store?",
      a: "Add and publish each language in Shopify's language settings, then assign it to the domain or subfolder each market uses. Translate content with the Translate & Adapt app, a CSV import or a compatible app. Have a native speaker review key pages, add a visible language switcher, and test the theme with real translated text on mobile before you launch.",
    },
    {
      q: "Does Shopify add hreflang tags for translated pages?",
      a: "Yes. Shopify's help center says hreflang tags are added automatically for language URLs and that published languages are included in your sitemaps. You still need to check that every language version has fully translated content, because Google judges a page's language from its visible text. A page with only translated menus will not do well in local search.",
    },
    {
      q: "Is automatic translation good enough for a Shopify store?",
      a: "It is good enough for a first draft, not for launch. Automatic translation saves time on large catalogues, but it can get sizing, materials, brand terms and legal wording wrong. Have a native speaker review your best-selling products, size guides, policies and emails at least, and give every translator the same glossary of brand and product terms.",
    },
    {
      q: "What theme changes does a Japanese Shopify store need?",
      a: "Set a font stack that includes a Japanese font, set the page language to Japanese on Japanese URLs, and test line breaking and line height with real copy. Avoid italic styles for Japanese text. Check any custom forms for family-name-first order and address order, and make sure product cards and buttons still look balanced with Japanese labels.",
    },
    {
      q: "Should my Shopify store redirect visitors to their language automatically?",
      a: "Google advises against automatic redirects based on a guessed language, because they can stop shoppers and search engines from reaching other versions. Use a visible language switcher on every page instead. If you want to suggest a language based on location, show a banner that shoppers can dismiss, and remember the choice they make for later visits.",
    },
  ],
  sources: [
    {
      label: "Shopify Help Center: Localization and translation",
      href: "https://help.shopify.com/en/manual/international/languages",
    },
    {
      label: "Shopify Help Center: Managing your store's languages",
      href: "https://help.shopify.com/en/manual/markets/languages/manage-languages",
    },
    {
      label: "Google Search Central: Managing multi-regional and multilingual sites",
      href: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
    },
    {
      label: "W3C: Requirements for Japanese Text Layout",
      href: "https://www.w3.org/TR/jlreq/",
    },
    {
      label: "W3C Internationalization: Personal names around the world",
      href: "https://www.w3.org/International/questions/qa-personal-names",
    },
    {
      label: "Japan Post: How to write the address and name",
      href: "https://www.post.japanpost.jp/service/send/oversea/use/label/howto_en.html",
    },
  ],
  internalLinks: [
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    { label: "WordPress and Shopify service", to: "/services/wordpress-and-shopify" },
    { label: "Website development", to: "/services/website-development" },
    { label: "Sell internationally on Shopify", to: "/blog/sell-internationally-on-shopify" },
    {
      label: "Shopify duplicate collection URLs",
      to: "/blog/shopify-duplicate-content-collection-urls",
    },
    {
      label: "Theme customization vs custom theme",
      to: "/blog/shopify-theme-customization-vs-custom-theme",
    },
    { label: "Contact", to: "/contact" },
    { label: "Shopify Japan launch guide", to: "/blog/shopify-store-japan-launch" },
  ],
  cta: {
    title: "Add your next language without breaking the theme",
    body: "Tell us which markets you sell to and which languages you want to add. We will review your theme with real translated copy, list the fixes for each language and quote the setup.",
  },
};

export default post;
