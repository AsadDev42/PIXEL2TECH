import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Brand Guidelines for International Brands Selling in Europe and Asia",
  metaTitle: "Brand Guidelines for International Brands in Europe and Asia",
  metaDescription:
    "Brand guidelines for international brands that sell in Europe and Asia. What stays fixed, what markets adapt, and how to plan type and layout for translation.",
  ogTitle: "Brand Guidelines for Brands Selling in Europe and Asia",
  ogDescription:
    "How to write one set of brand guidelines that works across countries and languages, with clear fixed rules, local options and layouts that survive translation.",
  keywords: [
    "brand guidelines for international brands",
    "global brand guidelines",
    "brand localisation guidelines",
    "multilingual brand guidelines",
    "brand guidelines for Europe and Asia",
    "brand style guide translation",
  ],
  disclosure:
    "Pixel2Tech is a branding and design studio in Lahore, Pakistan that works with clients in the US, UK, Canada and the EU, and offers the brand guideline work discussed here.",
  keyTakeaways: [
    "Brand guidelines for international brands need two layers. A core book with rules that never change, and market pages that say what each country can adapt.",
    "Plan layouts for longer text. W3C notes that text translated from English into European languages usually expands, and short labels expand the most.",
    "Choose typefaces that cover every script you sell in, and set rules for Chinese and Japanese text, which can be set vertically as well as horizontally.",
    "Write a glossary of brand terms, product names and phrases that must not be translated, and name one owner who approves new terms.",
    "Check the name and logo on the trademark register in every new market, and record local legal lines in the market pages rather than in the core rules.",
  ],
  content: [
    {
      heading: "What do brand guidelines for international brands need to cover?",
      definition:
        "Brand guidelines for international brands are a shared rule book that keeps the logo, colours, type, voice and imagery consistent across countries, while telling each market what it may adapt for its language and customers.",
      body: [
        "Brand guidelines for international brands cover the same basics as any brand guide, plus three extra things. They state which rules are fixed everywhere, which can change by market, and how the identity works in other languages and scripts. Without those three, every country team invents its own version of the brand.",
        "This post is about adapting one brand across countries. If you need the basics of a brand guide first, read our guide to [brand guidelines for small businesses](/blog/brand-guidelines-for-small-business), which covers logo rules, colour codes, fonts and templates.",
        "The examples here focus on Europe, Hong Kong and Japan, because those markets mix Latin, Chinese and Japanese text. The same method works for any set of countries.",
      ],
    },
    {
      heading: "Decide what stays fixed and what can flex",
      body: [
        "Start with a simple split. Fixed rules protect what customers recognise. Flexible rules let local teams write and design for their own audience without asking head office for every post.",
        "Be specific in both lists. A rule like adapt the tone where needed invites ten different brands. A rule like use the formal form of address in German and Japanese customer emails gives a local team something it can act on.",
      ],
      table: {
        caption: "Fixed and flexible elements in a multi-country brand guide",
        headers: ["Element", "Keep fixed everywhere", "Allow markets to adapt"],
        rows: [
          [
            "Logo",
            "Symbol, proportions, clear space and colours",
            "An approved local-script lockup where the name is transliterated",
          ],
          [
            "Colour",
            "Core palette with exact codes",
            "Accent colours for local campaigns from an approved list",
          ],
          [
            "Typography",
            "Latin typefaces and the type scale",
            "Matching fonts for other scripts, chosen centrally",
          ],
          [
            "Voice",
            "Brand values and words the brand never uses",
            "Formality, humour and idioms per language",
          ],
          [
            "Imagery",
            "Photo style, lighting and composition rules",
            "Models, locations and seasonal settings",
          ],
          [
            "Legal and local lines",
            "Where legal text sits in a layout",
            "The wording itself, checked for each country",
          ],
        ],
      },
    },
    {
      heading: "How should the name and logo work in other scripts?",
      body: [
        "If you sell in Hong Kong or Japan, decide early whether the brand name stays in Latin letters or gets a local version. In Hong Kong, Article 9 of the [Basic Law](https://www.basiclaw.gov.hk/en/basiclaw/chapter1.html) says English may be used as an official language in addition to Chinese, so many brands there show both. For Japan, decide whether the name also needs a katakana version for packaging, signage or search.",
        "If you add a local name, design it as part of the identity, not as text typed next to the logo. Set the local-script lockup with the same care as the main logo, and show both versions in the guide with their clear space and minimum size.",
        "Check the local name and the local lockup on the trademark register of each country before launch. A name that is clear in English can clash with an existing mark once it is written in another script.",
      ],
    },
    {
      heading: "Typography for Latin, Chinese and Japanese text",
      body: [
        "Most brand typefaces are designed for Latin letters and some accented characters. They rarely include Chinese or Japanese characters. Your guide needs a matching font for each script, plus fallback fonts for systems where the brand font is not available.",
        "Script choice matters as well. The W3C [Requirements for Chinese Text Layout](https://www.w3.org/TR/clreq/) explain that Chinese is written in Traditional or Simplified characters, and that communities in places such as Hong Kong, Taiwan and Mainland China follow their own regional standards. Confirm which form each market expects before anyone sets copy.",
        "Text direction is the other question. The same W3C document notes that publications from Taiwan and Hong Kong use vertical or horizontal writing, and the W3C [Requirements for Japanese Text Layout](https://www.w3.org/TR/jlreq/) say both modes are common in Japan, with horizontal recommended for official documents. Decide which layouts your brand allows vertical text in, for example packaging and posters, and show examples.",
      ],
      bullets: [
        "Name a Chinese and a Japanese font that sits well next to your Latin typeface.",
        "Check the font licence covers web, print, apps and every market you sell in.",
        "Set separate line heights for each script, because CJK text often needs more space between lines.",
        "Show how mixed text looks, such as an English product name inside a Japanese sentence.",
      ],
    },
    {
      heading: "Plan layouts for longer translated text",
      body: [
        "Translated text rarely fits the box designed for English. The W3C article on [text size in translation](https://www.w3.org/International/articles/article-text-size) says English and Chinese are compact, so text translated from them usually gets longer. It quotes IBM guidance that a string of up to 10 English characters can end up two or three times as long in a European language, while text over 70 characters ends up about 1.3 times as long.",
        "The same article notes that German, Dutch and Finnish build long compound words that do not wrap easily, and that Chinese and Japanese characters can take more horizontal space even when there are fewer of them. Short buttons, tabs and packaging callouts cause the most trouble.",
      ],
      bullets: [
        "Design templates with flexible text boxes, not fixed ones sized for English copy.",
        "Test each template with the longest language you sell in before you approve it.",
        "Avoid text baked into images, so local teams can translate it without a designer.",
        "Give a rule for what to cut when text does not fit, such as dropping the subhead first.",
      ],
      callout: {
        title: "From the studio",
        body: "Before we sign off a template set, we fill each one with the longest translation the client has, usually German or French, and with a Japanese or Chinese version if they sell in Asia. It takes a short round of fixes, and local teams then never have to squeeze type to make it fit.",
      },
    },
    {
      heading: "Voice and copy rules for each language",
      body: [
        "A brand voice that reads well in English can sound too casual, too pushy or too stiff in another language. Write the voice as values with examples, then let native writers set the level of formality for each market.",
        "Give local writers a glossary. List the brand name, product names, taglines and features that stay in English, and the approved translation for terms that change. Name one person who approves new terms, so the glossary does not drift.",
        "Taglines often need transcreation, which means writing a new line in the same spirit instead of translating word for word. Record the approved local tagline in the market pages with a back-translation, so head office knows what it says.",
      ],
    },
    {
      heading: "Colour and imagery across markets",
      body: [
        "Keep the core palette fixed, because it is one of the most visible parts of the identity and the easiest to drift when every market picks its own shades. What can change is how colours are combined in local campaigns and seasonal work.",
        "For imagery, set the photo style centrally and let markets choose people, places and seasons that look local. A summer campaign shot in Spain does not suit a Nordic market in the same month. Ask a local reviewer to check images and symbols before a campaign runs, rather than relying on general lists of colour meanings.",
      ],
    },
    {
      heading: "Legal lines and local rules belong in the market pages",
      body: [
        "Each country has its own rules for labels, claims and contact details. The EU alone has 24 official languages according to the [European Union's language page](https://european-union.europa.eu/principles-countries-history/languages_en). For food, [Regulation (EU) No 1169/2011](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32011R1169) lets each member state require the mandatory label information in one or more official EU languages, and other product rules have their own language requirements.",
        "Keep this detail out of the core rules. Instead, give each market a page that lists its languages, required legal lines, local trademark details and the person who checks them. The core book then only needs to show where legal text sits in each layout.",
      ],
    },
    {
      heading: "How to structure the guideline file",
      body: [
        "One long PDF goes out of date fast. A simple structure keeps the guide usable as you add countries.",
      ],
      bullets: [
        "Core book with the fixed rules for logo, colour, type, voice and imagery.",
        "Script pages for each writing system, with fonts, line heights and mixed-text examples.",
        "Market pages for each country, with languages, glossary, legal lines and local contacts.",
        "Templates for social, ads, presentations and packaging, tested with long translations.",
        "A change log with dates, so every market knows which version is current.",
      ],
    },
    {
      heading: "Rolling the guide out to local teams and agencies",
      body: [
        "A guide only works if people use it. Walk each market team through the core rules and their own market page in a short call, and record it for new starters and outside agencies.",
        "Ask local teams to send their first few pieces for review, then step back once the work is consistent. Collect their questions in one place. Repeated questions usually point to a rule that is missing or unclear, and fixing the guide is faster than answering the same question in five countries.",
      ],
      bullets: [
        "Share the guide and templates from one link that always holds the current version.",
        "Give outside agencies the same market page your own team uses.",
        "Review the guide when you enter a new country or add a language.",
      ],
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "Our [branding and design team](/services/branding-and-design) designs logos, colour palettes, typography and brand guidelines, plus the templates that apply them. For products, our [packaging design service](/services/packaging-design) places your approved text in each language on the supplier's dieline. We design layouts for translation, but your translators and local advisers supply and check the wording.",
        "If you are still building the brand itself, start with the [brand identity process for startups](/blog/brand-identity-process-for-startups). For voice rules, see [how to find your brand voice](/blog/how-to-find-your-brand-voice), or [contact us](/contact) to plan guidelines for your markets.",
      ],
    },
  ],
  faqs: [
    {
      q: "What should brand guidelines for international brands include?",
      a: "They should include the usual logo, colour, type, voice and imagery rules, plus a clear list of what stays fixed and what markets may adapt. Add pages for each writing system with fonts and layout rules, a glossary of terms that must not be translated, and a page per country with languages, legal lines and local contacts.",
    },
    {
      q: "Should a brand use a local-language name in Hong Kong or Japan?",
      a: "It depends on the brand and the market, so ask local customers and advisers. Hong Kong's Basic Law allows English as an official language alongside Chinese, so a Latin name can work there, often shown with a Chinese name. For Japan, consider whether a katakana version helps customers read and search for the name. If you add a local name, design a proper lockup and check it on the local trademark register.",
    },
    {
      q: "How much longer does translated text get?",
      a: "It varies by language and by length. W3C cites IBM guidance that a string of up to 10 English characters can end up two or three times as long in a European language, while text over 70 characters ends up about 1.3 times as long. Short labels and buttons need the most extra room, so test templates with your longest language.",
    },
    {
      q: "Do we need different fonts for Chinese and Japanese text?",
      a: "Usually yes. Most Latin brand typefaces do not include Chinese or Japanese characters, so the guide should name a matching font for each script and a fallback for systems without it. Also confirm whether each Chinese market expects Traditional or Simplified characters, and check that the font licences cover every market and medium.",
    },
    {
      q: "Who should own a multi-country brand guide?",
      a: "Name one central owner for the core rules and the glossary, and one reviewer in each market for local pages. The central owner approves changes to fixed rules and new glossary terms. Local reviewers check translations, legal lines and imagery. Keep a dated change log so every country works from the same version.",
    },
  ],
  sources: [
    {
      label: "W3C: Text size in translation",
      href: "https://www.w3.org/International/articles/article-text-size",
    },
    {
      label: "W3C: Requirements for Chinese Text Layout",
      href: "https://www.w3.org/TR/clreq/",
    },
    {
      label: "W3C: Requirements for Japanese Text Layout",
      href: "https://www.w3.org/TR/jlreq/",
    },
    {
      label: "Hong Kong Basic Law, Chapter I (Article 9)",
      href: "https://www.basiclaw.gov.hk/en/basiclaw/chapter1.html",
    },
    {
      label: "EUR-Lex: Regulation (EU) No 1169/2011 on food information to consumers",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32011R1169",
    },
    {
      label: "European Union: Languages",
      href: "https://european-union.europa.eu/principles-countries-history/languages_en",
    },
  ],
  internalLinks: [
    { label: "Branding and design service", to: "/services/branding-and-design" },
    { label: "Packaging design service", to: "/services/packaging-design" },
    {
      label: "Brand guidelines for small businesses",
      to: "/blog/brand-guidelines-for-small-business",
    },
    { label: "How to find your brand voice", to: "/blog/how-to-find-your-brand-voice" },
    {
      label: "Brand identity process for startups",
      to: "/blog/brand-identity-process-for-startups",
    },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Plan brand guidelines that travel",
    body: "Tell us which countries and languages you sell in. We will plan the core rules, the script pages and the templates, and test them with your longest translations before handover.",
  },
};

export default post;
