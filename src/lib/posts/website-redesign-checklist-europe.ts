import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Website Redesign Checklist for European Businesses: GDPR, Cookies, Speed and SEO",
  metaTitle: "Website Redesign Checklist for Europe: GDPR, Cookies, SEO",
  metaDescription:
    "A website redesign checklist for European businesses. Rebuild cookie consent, update privacy notices, set speed targets and protect SEO before launch day.",
  keywords: [
    "website redesign checklist",
    "website redesign checklist europe",
    "gdpr website redesign",
    "cookie consent redesign",
    "redesign seo checklist",
    "core web vitals redesign",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU, and offers the website redesign services discussed here. This article is general information, not legal advice.",
  keyTakeaways: [
    "A website redesign checklist for Europe has four parts that a design brief often misses. These are consent, privacy notices, speed targets and the redirect plan.",
    "Rebuild the cookie banner with the new design. Pre-ticked boxes do not count as consent, and EU regulators have flagged banners with no reject option and pushy button colours.",
    "List every new form, script and tool the redesign adds, then update the privacy notice and the processor contracts before launch.",
    "Write Core Web Vitals targets into the brief. Google rates LCP of 2.5 seconds or less, INP of 200 milliseconds or less and CLS of 0.1 or less as good.",
    "Map every old URL to a new one with permanent redirects, keep them for at least a year, and set hreflang links if the site has more than one language.",
  ],
  content: [
    {
      heading: "What should a website redesign checklist cover in Europe?",
      definition:
        "A website redesign checklist for a European business lists the legal, technical and search checks that must pass before the new site goes live, so the new design does not break consent, privacy, speed or rankings.",
      body: [
        "A website redesign checklist for Europe should cover four things beyond the design itself. Rebuild cookie consent so it works with the new pages, update the privacy notice for every new tool, set speed targets in the brief, and plan redirects so search rankings carry over.",
        "Most redesign briefs talk about layout, colours and pages. The problems that cost money later sit underneath. A new chat widget sets cookies before anyone agrees. A new form sends data to a tool nobody listed in the privacy notice. A heavier homepage loads slowly on phones. Old URLs stop working and the traffic goes with them.",
        "This guide is for the planning stage. If you are still working out the budget, read our [website redesign cost guide](/blog/website-redesign-cost-small-business). If the new site is already live and traffic has fallen, our [traffic drop recovery checklist](/blog/website-traffic-drop-after-redesign) is the better place to start.",
      ],
    },
    {
      heading: "Start with an audit of what the old site collects",
      body: [
        "Before anyone opens a design file, list what the current site does with personal data. You cannot write the new privacy notice or set up consent until you know this. The list also shows what the new build needs to keep.",
        "Open the site in a private browser window and check what loads before you click anything. Then go through each form and each embedded tool. Write down where the data goes and who runs that service.",
      ],
      bullets: [
        "Every form, what fields it asks for and where the entries are sent.",
        "Every cookie and tracking script, and whether it loads before or after consent.",
        "Embedded tools such as chat, maps, video players, booking widgets and review badges.",
        "Analytics and ad pixels, and who has access to the accounts.",
        "Newsletter sign-ups and the email platform behind them.",
        "Where the site is hosted and which outside services it calls.",
      ],
    },
    {
      heading: "Rebuild cookie consent with the new design",
      body: [
        "Cookie rules in the EU come from the ePrivacy Directive. [Article 5(3)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02002L0058-20091219) allows storing or reading information on a visitor's device only with consent, after clear information. The exception covers what is strictly necessary to provide a service the visitor asked for. Each country writes this into its own law, so check the national rules where you sell.",
        "In the Planet49 case, the [Court of Justice of the EU](https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf) ruled that a pre-ticked checkbox the user must untick is not valid consent for cookies. In 2023, the European Data Protection Board published a [cookie banner taskforce report](https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf). Most authorities in that group agreed that a banner with an accept button but no reject option on any layer breaks the rules. The report also lists reject links hidden in text and button colours that push people towards accepting.",
        "This is design work, so it belongs in the redesign. A banner bolted on after launch usually clashes with the new layout and sets cookies too early.",
      ],
      bullets: [
        "Give accept and reject the same visual weight on the first layer.",
        "Leave every optional category unticked by default.",
        "Block analytics, ad pixels and embeds until the visitor agrees, and test this in a private window.",
        "Add a link in the footer that reopens the consent settings. Under [GDPR Article 7(3)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679), withdrawing consent must be as easy as giving it.",
        "Label only truly essential cookies as essential. The EDPB report flags wrongly classified essential cookies too.",
      ],
    },
    {
      heading: "Update the privacy notice and processor contracts",
      body: [
        "A redesign often adds tools. A new booking system, a new form builder or a new email platform each changes what the privacy notice must say. [GDPR Article 13](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679) lists what you must tell people when you collect their data. That includes who you are, why you process the data and on what legal basis, who receives it, and whether it leaves the EU.",
        "Article 28 adds a second task. When an outside service processes personal data for you, that work must be covered by a contract, and you may only use processors that give sufficient guarantees. Most large tools offer a standard data processing agreement. Find it, accept it and keep a copy with your launch files.",
      ],
      subsections: [
        {
          heading: "Country pages to check",
          body: [
            "Some countries add their own page requirements. A business site aimed at Germany needs a provider identification page, often called the Impressum, under [section 5 of the Digital Services Act Germany](https://www.gesetze-im-internet.de/ddg/__5.html). If you sell in several countries, ask your lawyer which local pages your new footer needs, and build the links into the design from the start.",
          ],
        },
      ],
    },
    {
      heading: "Plan for accessibility while the design is open",
      body: [
        "The European Accessibility Act covers e-commerce services, among other products and services. Under [Article 31 of Directive 2019/882](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882), EU countries apply its rules from 28 June 2025. Microenterprises that provide services are exempt. The directive defines a microenterprise as one with fewer than 10 staff and an annual turnover or balance sheet of no more than 2 million euros.",
        "Even if you are exempt, a redesign is the cheapest time to get colour contrast, keyboard use, form labels and heading order right. Fixing them later means reopening templates you just paid for. Ask your designer to check contrast in the design files and your developer to test keyboard navigation before launch.",
      ],
    },
    {
      heading: "Set speed targets in the brief",
      body: [
        "Speed is easier to protect than to fix. Large hero videos, many fonts and several tracking tools all slow a page down, and each one looks small on its own. Put measurable targets in the brief so the designer and developer work towards the same numbers.",
        "Google's [Core Web Vitals](https://web.dev/articles/vitals) give you those numbers. A page counts as good when Largest Contentful Paint is 2.5 seconds or less, Interaction to Next Paint is 200 milliseconds or less and Cumulative Layout Shift is 0.1 or less. Google measures these at the 75th percentile of page loads, on mobile and desktop separately.",
      ],
      bullets: [
        "Record the current scores for your main page types before the redesign starts.",
        "Agree that new pages must match or beat those scores on mobile.",
        "Limit the number of font files and compress every image.",
        "Load chat, video and map embeds only when they are needed, which also helps with consent.",
        "Test the staging site on a mid-range phone, not only on a fast office laptop.",
      ],
    },
    {
      heading: "Protect search rankings before launch",
      body: [
        "Search traffic is tied to URLs. When the redesign changes page addresses, Google has to learn the new ones. Its guide to [site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) recommends server-side permanent redirects such as 301 or 308, a map that pairs each old URL with its new match, and keeping the redirects for as long as possible, generally at least a year. Submit a sitemap with the new URLs in Search Console.",
        "European sites often run in more than one language. If yours does, set up hreflang links. Google's [guide to localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) says each language version must list itself and all the others. Pages that do not point to each other have their tags ignored. Use codes such as en-GB or de-DE, not UK, which Google does not accept as a region code.",
        "Keep the page titles, headings and copy that already rank unless you have a reason to change them. A redesign is a good time to improve weak pages, but rewriting your best pages at the same moment as moving them makes it hard to see what caused any drop.",
      ],
      bullets: [
        "Export the list of pages that bring in search traffic and links before the redesign starts.",
        "Keep the same URL wherever the page still exists, and redirect only the ones that change.",
        "Point each redirect at the closest matching page, not at the homepage.",
        "Remove any noindex tag or password protection left over from the staging site.",
        "Check Search Console for crawl errors in the first days after launch.",
      ],
    },
    {
      heading: "The pre-launch checklist in one table",
      body: [
        "Use this table in your last review meeting before launch. Give each line an owner and tick it off on the staging site, then again on the live site within an hour of launch.",
      ],
      table: {
        caption: "Website redesign checklist for European businesses",
        headers: ["Area", "Check before launch", "Usual owner"],
        rows: [
          [
            "Cookie consent",
            "Reject is as visible as accept, nothing optional loads before consent, footer link reopens settings",
            "Developer, with the designer",
          ],
          [
            "Privacy notice",
            "Lists every new tool, purpose, legal basis, recipient and any transfer outside the EU",
            "Business owner, with legal advice",
          ],
          [
            "Processor contracts",
            "Data processing agreement in place for each new tool that handles personal data",
            "Business owner",
          ],
          [
            "Country pages",
            "Required local pages such as a German Impressum are linked from every page",
            "Business owner, with legal advice",
          ],
          [
            "Accessibility",
            "Contrast, keyboard use, form labels and heading order tested",
            "Designer and developer",
          ],
          [
            "Speed",
            "Main page types meet the agreed Core Web Vitals targets on mobile",
            "Developer",
          ],
          [
            "Redirects",
            "Every old URL returns a permanent redirect to its closest new page",
            "Developer or SEO lead",
          ],
          [
            "Languages",
            "hreflang links on every language version, with valid codes and return links",
            "Developer or SEO lead",
          ],
          [
            "Search Console",
            "New sitemap submitted, staging blocks removed from the live site",
            "SEO lead",
          ],
        ],
      },
    },
    {
      heading: "Who should own each part of the checklist?",
      body: [
        "A redesign has several people on it, and checklist items fall through the gaps between them. The designer thinks the developer handles consent. The developer thinks the client wrote the privacy notice. Name one owner per line in the table above and agree it in the project plan.",
        "Keep the accounts in your own name too. Your domain, hosting, analytics, Search Console and consent tool should belong to your business, with the agency added as a user. Our [website ownership checklist](/blog/website-ownership-checklist) lists what to check before the final payment.",
      ],
      callout: {
        title: "A practical tip",
        body: "Export the old site's full URL list and its cookie scan before you switch anything off. Once the old server is gone, you cannot rebuild the redirect map or prove what the old site loaded. Save both files in the project folder on day one.",
      },
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "Our [website redesign services](/website-redesign-services) cover design, build and launch, including a map of old URLs to new ones with redirects checked at launch. For a new build rather than a redesign, see our [website development service](/services/website-development). Our [pricing page](/pricing) explains how we quote, and you can [contact us](/contact) with your current site and the countries you sell in.",
        "We are not a law firm. For your privacy notice and any country-specific pages, work with a lawyer who knows the markets you sell in.",
      ],
    },
  ],
  faqs: [
    {
      q: "What goes on a website redesign checklist for a European business?",
      a: "Add four areas to the usual design checks. Rebuild cookie consent so nothing optional loads before the visitor agrees. Update the privacy notice and processor contracts for every new tool. Set Core Web Vitals targets in the brief. Map old URLs to new ones with permanent redirects, and add hreflang links if the site has more than one language.",
    },
    {
      q: "Do I need a new cookie banner when I redesign my website?",
      a: "Usually, yes. A redesign changes which scripts and embeds load, so the old banner may no longer block the right things. The new design also needs a banner where reject is as easy to find as accept. Test the new site in a private window and check that analytics and ad pixels wait for consent.",
    },
    {
      q: "Does the European Accessibility Act apply to my website redesign?",
      a: "Since 28 June 2025, it has applied to certain products and services, including e-commerce. Microenterprises providing services, meaning fewer than 10 staff and no more than 2 million euros in turnover or balance sheet, are exempt. Even if you are exempt, a redesign is the cheapest moment to fix contrast, keyboard use and form labels.",
    },
    {
      q: "How long should I keep redirects after a redesign?",
      a: "Google recommends keeping redirects for as long as possible, generally at least a year. Use server-side permanent redirects such as 301 or 308. Map each old URL to its closest new page rather than sending everything to the homepage, and submit a sitemap with the new URLs in Search Console after launch.",
    },
    {
      q: "Who is responsible for GDPR compliance during a redesign?",
      a: "The business that runs the website stays responsible for its privacy notice and for how it handles personal data. Your agency builds the consent setup and forms, but you decide which tools collect data and why. Agree the owner of each compliance task in the project plan, and get legal advice on the wording of the privacy notice.",
    },
  ],
  sources: [
    {
      label: "EUR-Lex: Directive 2002/58/EC (ePrivacy), consolidated text",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02002L0058-20091219",
    },
    {
      label: "EUR-Lex: Regulation (EU) 2016/679 (GDPR)",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679",
    },
    {
      label: "Court of Justice of the EU: Press release 125/19, Planet49",
      href: "https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf",
    },
    {
      label: "EDPB: Report of the work undertaken by the Cookie Banner Taskforce",
      href: "https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf",
    },
    {
      label: "EUR-Lex: Directive (EU) 2019/882 (European Accessibility Act)",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882",
    },
    { label: "web.dev: Web Vitals", href: "https://web.dev/articles/vitals" },
    {
      label: "Google Search Central: Site moves with URL changes",
      href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
    },
    {
      label: "Google Search Central: Localized versions of your pages",
      href: "https://developers.google.com/search/docs/specialty/international/localized-versions",
    },
    {
      label: "Gesetze im Internet: § 5 DDG",
      href: "https://www.gesetze-im-internet.de/ddg/__5.html",
    },
  ],
  internalLinks: [
    { label: "Website redesign services", to: "/website-redesign-services" },
    { label: "Website development service", to: "/services/website-development" },
    { label: "Website redesign cost guide", to: "/blog/website-redesign-cost-small-business" },
    {
      label: "Traffic drop after a redesign",
      to: "/blog/website-traffic-drop-after-redesign",
    },
    { label: "Website ownership checklist", to: "/blog/website-ownership-checklist" },
    { label: "Pricing", to: "/pricing" },
  ],
  cta: {
    title: "Plan a redesign that passes the launch checks",
    body: "Send us your current site and the countries you sell in. We will look at your consent setup, speed and URLs, then send a written quote for the redesign and the redirect plan.",
  },
};

export default post;
