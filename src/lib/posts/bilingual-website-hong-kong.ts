import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Bilingual Website Design for Hong Kong Businesses: English and Traditional Chinese",
  metaTitle: "Bilingual Website Design in Hong Kong: English and Chinese",
  metaDescription:
    "Plan a bilingual website Hong Kong customers trust. Set up English and Traditional Chinese URLs, language tags, fonts, layouts and a translation workflow.",
  ogTitle: "Bilingual Website Design for Hong Kong Businesses: English and Traditional Chinese",
  ogDescription:
    "How to structure, design and maintain a website in English and Traditional Chinese, covering URLs, hreflang, fonts, forms and translation.",
  keywords: [
    "bilingual website hong kong",
    "traditional chinese website design",
    "english chinese website hong kong",
    "hreflang zh-hk",
    "hong kong web design",
    "website translation hong kong",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU, and offers the website services mentioned here.",
  keyTakeaways: [
    "A bilingual website for Hong Kong needs a full English version and a full Traditional Chinese version, each with its own URLs and a visible switch on every page.",
    "Tag Hong Kong Chinese pages as zh-HK or zh-Hant-HK. Google derives the Traditional script from the HK region code, and every language version must list the others.",
    "Design both layouts from the start. Chinese characters sit in a square grid, punctuation is usually centred in Hong Kong, and Chinese web fonts are large files.",
    "Do not convert Simplified Chinese to Traditional automatically and call it done. The scripts do not map one to one, and Hong Kong readers notice the wording.",
    "Keep both languages in step with a shared glossary, one source language and a rule that nothing publishes until both versions are ready.",
  ],
  content: [
    {
      heading: "What does a bilingual website in Hong Kong need?",
      definition:
        "A bilingual website in Hong Kong publishes complete English and Traditional Chinese versions of each page, each on its own URL, with correct language tags, a visible language switch and layouts designed for both scripts.",
      body: [
        "It needs two complete versions of every page, one in English and one in Traditional Chinese, each on its own URL. It also needs a language switch on every page, correct language tags for search engines and screen readers, and fonts and layouts that work in both scripts.",
        "Both languages have official standing. Article 9 of the Basic Law says English may also be used as an official language in addition to Chinese by the executive authorities, legislature and judiciary. For a business, the practical point is simple. Your customers, partners and staff may read either language, and a bilingual website Hong Kong visitors trust treats both as first-class versions, not one main site with a thin translation.",
      ],
    },
    {
      heading: "Which Chinese should you write?",
      body: [
        "Hong Kong uses Traditional Chinese characters. That is the script your Chinese pages should use, and it affects fonts, punctuation and the language tags you set.",
        "Inside Traditional Chinese there is a second choice. Most formal business writing uses standard written Chinese, while some brands use colloquial Cantonese wording in headlines, social posts and campaign pages. Decide which voice each page type uses, write it into your style guide, and brief your translator on it. Mixing the two at random reads as careless.",
        "If you also want to reach readers in mainland China, add Simplified Chinese as a third version rather than replacing the Traditional one. Do not rely on automatic character conversion. The scripts do not map one to one. A single Simplified character can stand for more than one Traditional character, as 发 does for 發 and 髮, so converted text can contain wrong characters and wording that still reads as mainland usage.",
      ],
    },
    {
      heading: "How should you structure URLs and language tags?",
      body: [
        "Google recommends a separate URL for each language version and advises against switching the language on one URL with cookies or browser settings. For most Hong Kong businesses, subfolders on one domain are the simplest choice, for example example.com.hk/en/ and example.com.hk/zh-hk/.",
        "Google's hreflang rules accept an ISO 639-1 language code with an optional ISO 3166-1 region code. It says the script is derived from the country, so zh-HK tells Google the page is Chinese for Hong Kong in Traditional script. You can also name the script directly as zh-Hant-HK. Use en-HK or plain en for the English pages.",
      ],
      bullets: [
        "Each language version must list itself and every other version, or Google ignores the tags.",
        "Add an x-default entry for a page that suits visitors whose language does not match, such as a language selector or your main English page.",
        "Set the lang attribute on every page. Google works out language from visible text, but screen readers and browsers use the lang attribute to choose voices, fonts and line-breaking rules.",
        "Do not redirect visitors automatically based on their location or browser language. Google advises links to each version instead, so people can choose.",
      ],
      table: {
        caption: "URL options for an English and Traditional Chinese website",
        headers: ["Option", "Example", "Strength", "Trade-off"],
        rows: [
          [
            "Subfolders",
            "example.com.hk/en/ and /zh-hk/",
            "Easy to set up, one domain to maintain",
            "Both versions share one server location",
          ],
          [
            "Subdomains",
            "en.example.com.hk",
            "Can run on separate hosting",
            "Visitors may not know whether the code means a language or a country",
          ],
          [
            "Separate domains",
            "Two different domains",
            "Full separation of the two sites",
            "Two domains to renew, secure and build authority for",
          ],
          [
            "One URL that switches by cookie",
            "example.com.hk",
            "None for search",
            "Google advises against it, since search engines may only see one language",
          ],
        ],
      },
    },
    {
      heading: "Designing layouts that work in both scripts",
      body: [
        "The W3C's draft Requirements for Chinese Text Layout explains that Han characters and Chinese punctuation are designed as squares and set in a grid. It also notes that punctuation in Taiwan and Hong Kong is usually placed in the centre of the character square, while mainland China places it after the character. A layout built only around English word lengths can look uneven once the Chinese text goes in.",
        "Design every template with real copy in both languages before you sign off. Chinese pages often use fewer characters for the same message, so a heading that fills two lines in English may take one in Chinese. Plan spacing that looks right in both cases instead of stretching one language to match the other.",
      ],
      bullets: [
        "Pick a Traditional Chinese font for headings and body text, such as Noto Sans TC or a licensed alternative, and test it with your English font beside it.",
        "Chinese web fonts are large because they hold thousands of characters. Use system fonts, subsetting or a font service that loads only the characters a page needs.",
        "Give Chinese body text enough size and line height for complex characters to stay legible on phones.",
        "Avoid italics for Chinese text. The W3C draft describes emphasis dots and bolder Hei-style characters as the usual ways to add emphasis.",
        "Keep buttons wide enough for the longer English label, and check the Chinese version does not look empty in the same space.",
        "Check line breaks so a punctuation mark never starts a new line on its own.",
      ],
    },
    {
      heading: "Names, contact details and forms",
      body: [
        "Forms are where bilingual sites most often feel foreign. The W3C's guide to personal names notes that Chinese names put the family name first. It also notes that many Chinese people who deal with English speakers use an additional English given name. In Hong Kong you may get a form filled in with an English name, a Chinese name, or both.",
        "Ask for a full name in one field where you can, and label it the same way in both languages. If you need both an English and a Chinese name, for example for invoices or certificates, provide two clearly labelled fields. Accept addresses in either language, and do not force a Western street, city and postcode layout on every visitor.",
      ],
      bullets: [
        "Translate every form label, placeholder, error message and confirmation email, not only the visible page.",
        "Show phone number formats with the +852 country code for international visitors.",
        "Make sure your CRM and email tools store and display Chinese characters correctly before launch.",
      ],
    },
    {
      heading: "How to run translation without the two versions drifting apart",
      body: [
        "Most bilingual sites start well and then fall out of step. A new service page goes live in English only, or a price changes on one version and not the other. Visitors switching languages then find missing pages or conflicting details.",
        "Choose one source language for each piece of content and translate from it, rather than writing both versions separately. Use a translator who lives in or writes for Hong Kong, because vocabulary differs from Taiwan and the mainland. Keep a glossary of your brand terms, service names and fixed phrases in both languages.",
      ],
      bullets: [
        "Publish nothing until both language versions are ready and reviewed.",
        "Use a CMS that links each page to its translation, so editors see when one side is out of date.",
        "Translate page titles, meta descriptions, image alt text and file names for downloads.",
        "Review the Chinese version on a phone, since many visitors will see it there first.",
      ],
      callout: {
        title: "From the studio",
        body: "We ask Hong Kong clients to approve one finished page in both languages before we build the rest. It settles fonts, spacing, tone and the switcher design early, and every later page follows the same pattern.",
      },
    },
    {
      heading: "Images, video and documents in both languages",
      body: [
        "Text inside images is easy to forget. A banner with English words baked into the picture stays English on the Chinese page, and no translation tool will catch it. Use live text over images where you can, or make a separate image for each language.",
        "Treat other media the same way. Add Traditional Chinese subtitles to videos, translate PDF brochures and price lists, and write alt text in the language of the page. Screenshots of software or forms should match the language the visitor is reading.",
      ],
    },
    {
      heading: "Search in two languages",
      body: [
        "Google decides the language of a page from its visible content. A Chinese URL with English product text will not rank for Chinese searches. Translate the whole page, and research keywords separately in each language, because people search for the same service with different words in English and Chinese.",
        "Treat each version as a page in its own right for search. Write a separate meta title and description in each language, and link between pages in the same language so each version builds its own set of internal links.",
      ],
    },
    {
      heading: "Bilingual website Hong Kong launch checklist",
      body: ["Work through this list with both language versions open side by side."],
      bullets: [
        "Every page exists in English and Traditional Chinese, each on its own URL.",
        "hreflang tags list both versions plus x-default, and each page has the right lang attribute.",
        "A language switch sits in the header on every page and links to the matching page, not the home page.",
        "Fonts load quickly on mobile and display Traditional Chinese correctly.",
        "Forms, error messages and emails work in both languages.",
        "Glossary and style guide agreed, including the choice between standard written Chinese and colloquial Cantonese.",
      ],
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "We design and build bilingual websites for businesses selling in Hong Kong and abroad. Our [website development](/services/website-development) service covers new bilingual builds, our [website redesign services](/website-redesign-services) cover adding a second language to an existing site, and our [Shopify development agency](/shopify-development-agency) handles bilingual online stores. If you are also refreshing your identity, our [branding and design](/services/branding-and-design) team can set type and logo rules for both scripts. To plan the build, read our [website project brief guide](/blog/website-project-brief-for-service-business) or [contact us](/contact).",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a bilingual website Hong Kong customers trust need both English and Traditional Chinese?",
      a: "Most businesses serving Hong Kong customers benefit from both, since both languages have official standing and many visitors read either. The right mix depends on your customers. A business serving mainly international firms may lead with English, while a consumer brand may lead with Chinese. Whichever you lead with, make the second version complete rather than a short summary.",
    },
    {
      q: "Which hreflang code should Hong Kong Chinese pages use?",
      a: "Use zh-HK or zh-Hant-HK. Google's documentation says the script is derived from the country, so zh-HK signals Traditional Chinese for Hong Kong, and you can also name the Traditional script directly with zh-Hant. Pair it with en-HK or en for the English pages, add x-default, and make sure every version lists itself and the others.",
    },
    {
      q: "Can I convert my Simplified Chinese site to Traditional Chinese automatically?",
      a: "You can use conversion as a rough draft, but not as the finished site. Simplified and Traditional characters do not map one to one, so automatic conversion produces wrong characters in some words. Vocabulary also differs between Hong Kong and the mainland. Have a Hong Kong translator review the converted text before you publish it.",
    },
    {
      q: "Should my website switch language automatically for Hong Kong visitors?",
      a: "No. Google advises against redirecting people automatically based on the language it guesses for them, because visitors and search engines may never see the other version. Put a clear language switch in the header of every page instead. Make each switch link to the same page in the other language, and remember the visitor's choice for their next visit.",
    },
    {
      q: "What fonts work for a Traditional Chinese website?",
      a: "Use a font designed for Traditional Chinese, such as Noto Sans TC, or a licensed commercial font, and test it beside your English typeface. Chinese fonts are large files, so use system fonts, subsetting or a service that loads only the characters each page needs. Check size and line height on phones, where complex characters need more room.",
    },
  ],
  sources: [
    {
      label: "Basic Law of the Hong Kong SAR: Chapter I (Article 9)",
      href: "https://www.basiclaw.gov.hk/en/basiclaw/chapter1.html",
    },
    {
      label: "Google Search Central: Tell Google about localized versions of your page",
      href: "https://developers.google.com/search/docs/specialty/international/localized-versions",
    },
    {
      label: "Google Search Central: Managing multi-regional and multilingual sites",
      href: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
    },
    {
      label: "W3C: Requirements for Chinese Text Layout (draft)",
      href: "https://www.w3.org/TR/clreq/",
    },
    {
      label: "W3C Internationalization: Personal names around the world",
      href: "https://www.w3.org/International/questions/qa-personal-names",
    },
  ],
  internalLinks: [
    { label: "Website development", to: "/services/website-development" },
    { label: "Website redesign services", to: "/website-redesign-services" },
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    { label: "Branding and design", to: "/services/branding-and-design" },
    {
      label: "Website project brief",
      to: "/blog/website-project-brief-for-service-business",
    },
    { label: "Website development cost", to: "/blog/website-development-cost" },
    { label: "Contact", to: "/contact" },
    {
      label: "Brand identity for Hong Kong startups",
      to: "/blog/brand-identity-hong-kong-startups",
    },
  ],
  cta: {
    title: "Plan your English and Chinese site together",
    body: "Send us your current site or a short brief. We will map the pages for both languages, propose URLs, fonts and a translation workflow, and quote the design and build.",
  },
};

export default post;
