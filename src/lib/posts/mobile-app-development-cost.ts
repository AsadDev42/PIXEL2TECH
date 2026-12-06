import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Mobile App Development Cost: What an App Costs by Type, Team & Region (2026)",
  metaTitle: "Mobile App Development Cost: Prices by Type (2026)",
  metaDescription:
    "Mobile app development cost in 2026: most projects cost $10,000–$49,999 on Clutch. Prices by complexity, team and region, plus the hours × rate formula.",
  ogTitle: "Mobile App Development Cost: What an App Costs by Type, Team & Region (2026)",
  ogDescription:
    "Published app development prices for 2026, checked in December 2026: costs by complexity, team type and region, the hours × rate formula with a worked example, and the ongoing costs quotes leave out.",
  keywords: [
    "mobile app development cost",
    "how much does it cost to build an app",
    "app development cost",
    "cost to develop an app",
    "mobile app development pricing",
    "app development cost by region",
    "how much does an app cost",
  ],
  disclosure:
    "Pixel2Tech is a design and development studio in Lahore, Pakistan. We build custom platforms and apps, so we are one of the vendors a reader might compare. We do not publish our own prices, so every figure in this guide is a market figure read on another publisher's page or survey, with the source and read date shown. The guides we cite disagree with each other in places, and we flag where they disagree and why, instead of presenting one number as the price.",
  keyTakeaways: [
    "Most app projects fall between $10,000 and $49,999, according to Clutch's Mobile App Pricing Guide (updated July 2026); the average project is $90,780 over about 11 months, pulled up by large builds.",
    "GoodFirms' 2026 study of 267 app development companies puts a basic app at $15,000–$40,000, a mid-level app at $40,000–$120,000 and an advanced app at $100,000–$250,000 or more.",
    "Every app price is hours × rate: a medium app takes 1,000–2,000 hours, so the team's hourly rate — $25–$150 for freelancers, $75–$250 for agencies — decides the total more than any feature list.",
    "Region moves the rate, not the hours: senior contractors run about $64–$76 an hour in Europe and $31–$41 an hour in Asia (Accelerance 2026), and blended rates run from about $24 an hour in South and Southeast Asia to $250 or more in North America.",
    "The build is not the whole cost: budget 15–20% of the build cost every year for maintenance, plus the Apple Developer Program at $99 a year, Google Play at $25 one-time, and store commission of 15% under $1M revenue a year and 30% above it.",
  ],
  content: [
    {
      heading: "How much does mobile app development cost in 2026?",
      definition:
        "Mobile app development typically costs $10,000 to $49,999 for most projects, according to Clutch, with an overall published range of $15,000 to $500,000 or more in GoodFirms' 2026 study. A basic app costs $15,000–$40,000, a mid-level app $40,000–$120,000, an advanced app $100,000–$250,000 or more, and an enterprise app $250,000–$500,000 or more.",
      body: [
        "Every figure in this guide was read on a published page or survey in December 2026. The core datasets are Clutch's Mobile App Pricing Guide (updated July 2026), GoodFirms' 2026 study of 267 app development companies (August 2026), Business of Apps' 2026 figures, Accelerance's 2026 regional rates, and Solar Digital's hour estimates, as reported in the four guides listed in the sources. Where a figure is our arithmetic on published hours and rates, we say so.",
        "The honest answer to \u201chow much does an app cost\u201d is a range, not a number, because an app is not one product. A simple information app and a fintech marketplace are both \u201capps\u201d, but one takes 500 to 900 hours and the other 2,500 to 5,000 hours or more. This guide breaks the price down by complexity, by team type and by region, then shows the hours × rate formula underneath every quote, so you can test any proposal against the published market instead of against a sales pitch. If you are still deciding what the first version should include, our guide on [how to scope a custom web app](/blog/how-to-scope-custom-web-app-first-version) covers the scoping method we recommend before any quote is requested.",
      ],
      table: {
        caption:
          "Mobile app development cost at a glance (published market ranges, read December 2026)",
        headers: ["What you are buying", "Published range", "Source"],
        rows: [
          ["Most app projects", "$10,000–$49,999", "Clutch Mobile App Pricing Guide"],
          ["Average app project", "$90,780, about 11 months", "Clutch Mobile App Pricing Guide"],
          ["Basic app", "$15,000–$40,000", "GoodFirms 2026 study, 267 companies"],
          ["Mid-level app", "$40,000–$120,000", "GoodFirms 2026 study"],
          ["Advanced app", "$100,000–$250,000+", "GoodFirms 2026 study"],
          ["Enterprise app", "$250,000–$500,000+", "GoodFirms 2026 study"],
          ["Funded first version, US/EU", "$80,000–$250,000", "Business of Apps 2026"],
        ],
      },
    },
    {
      heading: "Why app cost estimates disagree with each other",
      body: [
        "Before you trust any single range, understand why the published numbers differ. The sources in this guide measured different things. Clutch's pricing guide reports the projects listed on its platform, where most projects fall between $10,000 and $49,999 but the average project is $90,780 — a gap that tells you a minority of large, expensive builds pulls the average far above the typical project. GoodFirms surveyed 267 app development companies in August 2026 and reports a wider overall range of $15,000 to $500,000 or more, because its sample includes enterprise vendors Clutch's typical listing does not.",
        "Business of Apps measures something different again: funded startups in the US and EU, whose first versions cluster at $80,000 to $250,000. That is not a contradiction of the Clutch range; it is a different buyer. A funded startup building for two platforms, with a backend, payments and an investor deadline, is not buying the same product as a small business commissioning a booking app. The practical rule is to compare your quote with the sample that matches your project: your platform count, your feature set and your market.",
        "Hour estimates disagree for the same reason. Solar Digital's estimates, used in the next section, assume one blended team in Eastern Europe at $40–$60 an hour. An agency in North America quoting the same hours at a blended rate of $250 an hour or more produces a total four to five times higher, with no difference in the app itself. Whenever a guide gives you a total without giving you the hours and the rate behind it, treat the total as marketing, not data — the formula in section seven is the check that separates the two.",
      ],
    },
    {
      heading: "Mobile app cost by complexity: basic, mid-level, advanced and enterprise",
      body: [
        "Complexity is the strongest cost driver, because complexity is hours. GoodFirms' 2026 study prices a basic app at $15,000–$40,000, a mid-level app at $40,000–$120,000, an advanced app at $100,000–$250,000 or more and an enterprise app at $250,000–$500,000 or more. Solar Digital's hour estimates explain the steps: a simple, informational app takes 500 to 900 hours over 2 to 3 months; a medium app with ecommerce, data or loyalty features takes 1,000 to 2,000 hours over 4 to 6 months; a complex app — a marketplace, an on-demand service or a fintech product — takes 2,500 to 5,000 hours or more over 6 to 12 months.",
        "Read the two sources together and they agree more than they appear to. Solar Digital prices its medium app at $40,000–$120,000 at an Eastern European blended rate of $40–$60 an hour, which is exactly the GoodFirms mid-level band. The same app built at North American blended rates would cost several times more, which is why the region section of this guide matters as much as this one. What moves an app up a tier is rarely the screens you can see; it is accounts, payments, real-time data, admin tools and integrations — the parts listed in the next section.",
      ],
      table: {
        caption:
          "App cost by complexity (GoodFirms 2026 prices; Solar Digital hours at a $40–$60/hr Eastern European blended rate)",
        headers: ["App type", "Hours and timeline", "Published cost"],
        rows: [
          [
            "Simple / informational",
            "500–900 hours, 2–3 months",
            "$20,000–$54,000 (Solar Digital); $15,000–$40,000 basic (GoodFirms)",
          ],
          ["Medium: ecommerce, data, loyalty", "1,000–2,000 hours, 4–6 months", "$40,000–$120,000"],
          [
            "Complex: marketplace, on-demand, fintech",
            "2,500–5,000+ hours, 6–12 months",
            "$100,000–$300,000+ (Solar Digital); $100,000–$250,000+ advanced (GoodFirms)",
          ],
          ["Enterprise", "Scoped per programme", "$250,000–$500,000+ (GoodFirms)"],
        ],
      },
    },
    {
      heading: "What pushes the price up: platforms, backend and integrations",
      body: [
        "Three decisions move a quote between the bands above. The first is platforms: an app for iOS and Android is not twice one platform, because design, backend and testing are shared, but it is meaningfully more than one platform — two store releases, two sets of device testing and two review processes. The second is the backend. An app that only displays content needs little behind it; an app with accounts, orders, payments, messaging or live tracking needs a server, a database, an admin panel and security work, and that invisible half is often the larger half of the hours. Our [mobile app design process](/blog/mobile-app-design-process) guide shows where those hours sit in a real project plan.",
        "The third is integrations. Every connection to an outside system — a payment gateway, a map service, a CRM, a delivery partner, an existing company database — adds build hours and testing hours, and adds them again whenever the outside system changes. This is also where first versions go wrong: founders scope the app they want in year three instead of the app that proves the idea in month three. Cutting a feature is the only reliable way to cut cost, because it cuts hours; negotiating the rate down without cutting scope usually cuts quality, testing or honesty instead. The features a customer-facing app genuinely needs on day one are the same ones we list for [customer portals customers actually use](/blog/customer-portal-customers-actually-use): sign-in, the core task, notifications and a way to get help.",
      ],
      bullets: [
        "Two platforms (iOS and Android) cost more than one, though less than double, because design and backend are shared.",
        "Accounts, payments, real-time data and an admin panel are backend work, and backend work is often the larger half of the hours.",
        "Each third-party integration adds build and testing hours now, and maintenance hours every time that system changes.",
        "Cutting scope cuts cost reliably; cutting the rate without cutting scope usually cuts testing or quality.",
      ],
    },
    {
      heading: "App cost by team type: freelancer, agency or in-house",
      body: [
        "Who builds the app sets the rate the hours are multiplied by. GoodFirms' 2026 study puts agency rates at $75–$250 an hour and freelancer rates at $25–$150 an hour, while Clutch finds app companies typically charge $25–$49 an hour on its platform — another sample difference, since Clutch lists many smaller and offshore firms. Adalo's summary of the freelance market breaks freelancers into tiers: junior developers at $20–$40 an hour, mid-level at $40–$80 and senior at $80–$150 or more.",
        "The rate gap buys different things. A freelancer is one person: you get direct communication and a low rate, but one pair of hands, no design or testing colleague, and no cover during holidays or illness — and an app needs design, backend, mobile development and QA, which is rarely one person's full skill set. An agency charges more because the team is the product: designer, developers, tester and project manager under one contract, with a process and a replacement if someone leaves. An in-house team is the third option: salaries instead of a project fee, which only makes sense when you have a multi-year product roadmap and continuous work after launch, because the team costs the same in the months between releases as in the months before them.",
      ],
      table: {
        caption: "App development rates by team type (published ranges, read December 2026)",
        headers: ["Team type", "Published hourly rate", "Best when"],
        rows: [
          [
            "Freelancer, junior",
            "$20–$40 an hour",
            "A small, simple app or a prototype (Adalo summary)",
          ],
          ["Freelancer, mid-level", "$40–$80 an hour", "A defined app with standard features"],
          [
            "Freelancer, senior",
            "$80–$150+ an hour; freelancers overall $25–$150 (GoodFirms)",
            "A specialist problem or a senior pair of hands",
          ],
          [
            "Agency",
            "$75–$250 an hour (GoodFirms); app companies typically $25–$49 an hour on Clutch",
            "You need design, development, backend and QA under one contract",
          ],
          [
            "In-house team",
            "Salaries, not an hourly rate",
            "You have a multi-year roadmap and continuous product work",
          ],
        ],
      },
      subsections: [
        {
          heading: "The cheapest team is not the cheapest app",
          body: [
            "A senior freelancer at $80 an hour who finishes in 800 hours costs less than a junior at $30 an hour who takes 2,500 hours and leaves code another developer must rewrite. Compare teams on the total — hours × rate, for your scope — and on finished apps you can download and use, not on the hourly figure alone.",
          ],
        },
      ],
    },
    {
      heading: "App cost by region: what the same app costs around the world",
      body: [
        "Region changes the rate, not the hours, and the spread is the widest in the industry. Accelerance's 2026 figures put senior contractors at about $64–$76 an hour in Europe and about $31–$41 an hour in Asia. Blended team rates run from about $24 an hour in South and Southeast Asia to $250 an hour or more in North America, according to the GoodFirms and Accelerance figures reported by Euracle. The same 1,500-hour medium app is therefore a $36,000 project at the lowest blended rate and a $375,000 project at the highest — our arithmetic on those published rates — with the app itself identical.",
        "That spread does not mean the expensive quote is a rip-off or the cheap one is a bargain. North American rates carry North American salaries, offices and legal costs; South Asian rates carry lower local costs, which is how a studio like ours in Lahore can staff a full team at rates a US agency cannot match. What the spread does mean is that you should never compare two quotes as totals alone. Ask each provider for the hours and the blended rate separately: if the hours agree and the rates differ, you are seeing regional pricing; if one quote's hours are half the other's for the same scope, one of them has misunderstood the scope or plans to discover the missing half later, as a change request.",
      ],
      table: {
        caption:
          "App development rates by region (Accelerance 2026; GoodFirms via Euracle, read December 2026)",
        headers: ["Region", "Published rate", "Notes"],
        rows: [
          [
            "North America",
            "Blended rates up to $250+ an hour",
            "Highest-cost market; funded first versions cluster at $80,000–$250,000 (Business of Apps)",
          ],
          [
            "Europe",
            "Senior contractors about $64–$76 an hour",
            "Eastern European blended teams at $40–$60 an hour (Solar Digital)",
          ],
          [
            "Asia",
            "Senior contractors about $31–$41 an hour",
            "Lower local cost base, full teams available",
          ],
          [
            "South and Southeast Asia",
            "Blended rates from about $24 an hour",
            "Lowest published blended rates in the sources",
          ],
        ],
      },
    },
    {
      heading: "The formula behind every quote: hours × rate, with a worked example",
      body: [
        "Every figure in this guide reduces to one formula: total cost = hours × blended hourly rate. Hours come from scope — the complexity tiers above — and the rate comes from team type and region. Once you see a quote as those two numbers, you can test it: a quote that will not show its hours cannot be tested, and a quote whose hours sit far outside the published tiers for its complexity is either missing scope or padding it.",
        "Take a medium app: an ecommerce app with accounts, payments and a loyalty programme, scoped at 1,500 hours — the middle of Solar Digital's 1,000 to 2,000 hour medium band. At Solar Digital's Eastern European blended rate of $40–$60 an hour, that is $60,000 to $90,000, inside the published $40,000–$120,000 medium range. At a blended $24 an hour in South or Southeast Asia, the same 1,500 hours cost $36,000. At a North American blended rate of $250 an hour, they cost $375,000. All three totals are our arithmetic on the published hours and rates in this guide, and the spread between them is the single most useful fact in app budgeting: scope decides the hours once, but region and team decide what every one of those hours costs.",
      ],
      table: {
        caption:
          "One medium app (1,500 hours) priced at three published blended rates — our arithmetic, December 2026",
        headers: ["Blended rate", "Calculation", "Total for the same app"],
        rows: [
          ["$24 an hour (South / Southeast Asia)", "1,500 hours × $24", "$36,000"],
          ["$50 an hour (Eastern Europe, mid-band)", "1,500 hours × $50", "$75,000"],
          ["$250 an hour (North America)", "1,500 hours × $250", "$375,000"],
        ],
      },
      callout: {
        title: "The bottom line",
        body: "Do not ask \u201chow much does an app cost?\u201d Ask \u201chow many hours is my scope, and whose rate is multiplying them?\u201d A medium app is 1,000–2,000 hours whoever builds it; at $24 an hour it is a small-business project, at $250 an hour it is a funded-startup project. Fix the scope first, then choose the team and region whose rate fits the budget — never the reverse.",
      },
    },
    {
      heading: "Ongoing costs that are billed separately: maintenance, stores and hosting",
      body: [
        "The build fee is the start of the budget, not the whole of it, and the ongoing lines are the ones first-time founders most often miss. The widely published rule, reported in the Adalo and Euracle guides, is to budget 15–20% of the original build cost every year for maintenance: on a $75,000 app, that is $11,250 to $15,000 a year for fixes, small updates and keeping the app working as phones and operating systems change. That figure is our arithmetic on the published percentage.",
        "The stores take their share too. The Apple Developer Program costs $99 a year and Google Play costs $25 one-time, and both stores take commission on digital sales: 15% on revenue under $1M a year and 30% above it. None of these lines is large next to the build, except commission, which is a percentage of success rather than a fee — but all of them belong in the business plan before launch, not as surprises after it. The same applies to the web side of a product: our [custom web app development cost](/blog/custom-web-app-development-cost) guide prices the equivalent ongoing lines for browser-based platforms.",
      ],
      bullets: [
        "Maintenance: budget 15–20% of the original build cost per year (widely published rule, via Adalo and Euracle guides).",
        "Apple Developer Program: $99 a year. Google Play developer registration: $25 one-time.",
        "Store commission on digital sales: 15% while revenue is under $1M a year, 30% above that threshold.",
        "Backend and hosting: the server, database and services behind the app bill monthly, and grow with your user count.",
        "Operating-system updates: Apple and Google release new versions yearly, and apps need update work to stay compatible and listed.",
        "Support and small features: user support, content changes and the small improvements users request after launch.",
      ],
    },
    {
      heading: "Cheap app quotes: the warning signs that the price is too low",
      body: [
        "App development has a floor, and the published data draws it clearly: if a basic app takes 500 to 900 hours, a quote of $3,000 for a \u201ccomplete app\u201d is pricing those hours at under $6 an hour — below every published rate in this guide, including the lowest blended rate of about $24 an hour in South and Southeast Asia. A quote like that is not a cheaper version of the same app. It is a different product: a template with your logo, a clone of someone else's app, or a first instalment whose real price arrives later as change requests.",
        "The warning signs are consistent. A fixed total with no hours and no rate. A timeline far shorter than the published 2 to 3 months for even a simple app. No mention of testing, store submission or the admin backend. Ownership left vague — who holds the store accounts, the code repository and the signing keys decides whether you own an app or rent one. And a quote that prices iOS and Android as two separate full builds, doubling the shared design and backend work, tells you the padding is in the structure, not the detail.",
      ],
      bullets: [
        "A total price with no hours, no rate and no scope list behind it.",
        "A complete custom app quoted below the published floor — under about $15,000 for a basic app (GoodFirms).",
        "A timeline of a few weeks for an app the published data puts at 2–3 months minimum.",
        "No line for testing, store submission, or the backend and admin panel.",
        "The developer keeps the store accounts, code or signing keys in their name, not yours.",
        "iOS and Android priced as two full separate builds, with shared work charged twice.",
      ],
      subsections: [
        {
          heading: "A cheap build can cost more than a fair build",
          body: [
            "An app built on someone else's template or account can be removed from the stores, locked by the developer, or impossible to update when the operating system changes — and rebuilding it properly costs the full build fee a second time, plus the maintenance rule of 15–20% a year on top. The cheapest quote is the one you pay once, for an app you own.",
          ],
        },
      ],
    },
    {
      heading: "How to read an app development quote before you sign",
      body: [
        "Send every provider the same scope — the same feature list, the same platforms, the same integrations — and then compare the proposals as hours × rate, not as totals. A quote that names its hours, its blended rate, what is included and what bills separately can be tested against every table in this guide. A quote that names only a total cannot, and that is usually the point. The six checks below are the ones that matter most, and any provider that answers them in writing is already ahead of most of the market.",
        "One more check is worth adding: ask what the first version deliberately leaves out. A good provider will name the features they recommend cutting and the order to add them in later, because that is how a $40,000 first version becomes a product instead of a $120,000 gamble. A provider who agrees to every feature in version one, at a low total, with a short timeline, is telling you the scope, the price or the timeline is not real. Our [custom platforms and apps service](/services/custom-platforms-and-apps) page sets out how we scope first versions on exactly that basis.",
      ],
      bullets: [
        "Hours and rate: how many hours is the scope, and what blended hourly rate is applied to them?",
        "Scope: exactly which features, platforms and integrations are included, and what bills separately?",
        "Backend: are the server, database and admin panel included, and who pays the monthly hosting?",
        "Ownership: will the store accounts, code repository and signing keys be in your name?",
        "Ongoing costs: what are the maintenance terms, and do they match the published 15–20% a year rule?",
        "Timeline: does the schedule match the published ranges — 2–3 months simple, 4–6 medium, 6–12 complex?",
      ],
      subsections: [
        {
          heading: "Our approach at Pixel2Tech",
          body: [
            "We build custom platforms and apps for businesses in the USA, Europe and the Gulf from our studio in Lahore, and we do not publish a rate card, so there is no Pixel2Tech row in the tables above. What we can say is how we quote: a fixed price after a scoping conversation, with the hours, the scope and the exclusions named in the proposal, store accounts and code in your name, and maintenance quoted separately and openly. Test any quote — ours included — against the six checks above and the published ranges in this guide.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How much does it cost to develop a mobile app in 2026?",
      a: "Most app projects fall between $10,000 and $49,999, according to Clutch's Mobile App Pricing Guide (updated July 2026), and the average project is $90,780 over about 11 months. GoodFirms' 2026 study of 267 companies gives an overall range of $15,000 to $500,000 or more: a basic app costs $15,000–$40,000, a mid-level app $40,000–$120,000, an advanced app $100,000–$250,000 or more and an enterprise app $250,000–$500,000 or more.",
    },
    {
      q: "How much does a basic app cost?",
      a: "A basic app costs $15,000–$40,000 in GoodFirms' 2026 study. Solar Digital estimates a simple, informational app at 500 to 900 hours over 2 to 3 months, priced at $20,000–$54,000 at an Eastern European blended rate of $40–$60 an hour. At lower regional rates the same hours cost less; at North American rates, several times more.",
    },
    {
      q: "What is the hourly rate for app development?",
      a: "GoodFirms puts agency rates at $75–$250 an hour and freelancer rates at $25–$150 an hour, while Clutch finds app companies typically charge $25–$49 an hour. Freelance tiers run from $20–$40 an hour for junior developers to $80–$150 or more for senior developers. Regional blended rates run from about $24 an hour in South and Southeast Asia to $250 or more in North America.",
    },
    {
      q: "Why do app development quotes vary so much?",
      a: "Because every quote is hours × rate, and both numbers vary. Hours vary with scope: a simple app takes 500–900 hours and a complex marketplace or fintech app 2,500–5,000 or more. Rates vary with team and region: senior contractors run about $64–$76 an hour in Europe and $31–$41 in Asia (Accelerance 2026). Published guides also measure different samples — Clutch's listed projects, GoodFirms' 267 surveyed companies, and Business of Apps' funded US and EU startups, whose first versions cluster at $80,000–$250,000.",
    },
    {
      q: "How much does app maintenance cost per year?",
      a: "Budget 15–20% of the original build cost per year — the widely published rule reported in the Adalo and Euracle guides. On a $75,000 build that is $11,250–$15,000 a year. On top of maintenance, the Apple Developer Program costs $99 a year, Google Play registration is $25 one-time, backend hosting bills monthly, and the stores take 15% commission on digital sales under $1M revenue a year and 30% above it.",
    },
    {
      q: "Is it cheaper to hire a freelancer or an agency for an app?",
      a: "Per hour, usually a freelancer: GoodFirms puts freelancer rates at $25–$150 an hour against agency rates of $75–$250 an hour. But an app needs design, mobile development, backend and testing, which is rarely one person's full skill set, and a slower or rewritten build can erase the rate saving. Compare the total for your scope — hours × rate — and the finished apps each provider can show you, not the hourly figure alone.",
    },
    {
      q: "How long does it take to build an app?",
      a: "Solar Digital's estimates put a simple app at 2 to 3 months (500–900 hours), a medium app at 4 to 6 months (1,000–2,000 hours) and a complex app at 6 to 12 months (2,500–5,000+ hours). Clutch's average project runs about 11 months, pulled up by large builds. A quote promising a complete custom app in a few weeks sits outside every published range in this guide.",
    },
  ],
  sources: [
    {
      label:
        "Solar Digital: How Much Does It Cost to Build an App (Clutch pricing guide data; read 7 December 2026)",
      href: "https://solar-digital.com/blog/app-development-cost",
    },
    {
      label:
        "Petadev: Mobile App Development Cost in 2026 (Clutch + GoodFirms benchmarks; read 7 December 2026)",
      href: "https://petadev.com/en/blog/mobile-app-development-cost",
    },
    {
      label:
        "Euracle: App Development Cost in 2026: The Formula, Not a Range (GoodFirms, Business of Apps, Accelerance; read 7 December 2026)",
      href: "https://www.euracle.com/blog/app-development-cost",
    },
    {
      label: "Appinventiv: How Much Does It Cost to Make an App in 2026? (read 7 December 2026)",
      href: "https://appinventiv.com/guide/mobile-app-development-cost/",
    },
  ],
  internalLinks: [
    { label: "Custom platforms and apps services", to: "/services/custom-platforms-and-apps" },
    { label: "The mobile app design process", to: "/blog/mobile-app-design-process" },
    {
      label: "How to scope a custom web app",
      to: "/blog/how-to-scope-custom-web-app-first-version",
    },
    { label: "Custom web app development cost", to: "/blog/custom-web-app-development-cost" },
    { label: "Customer portals customers use", to: "/blog/customer-portal-customers-actually-use" },
  ],
  cta: {
    title: "Want a second opinion on an app quote?",
    body: "Send us the quote and your feature list. We will show you how its hours and rate compare with the published market ranges in this guide and what the same scope should cost, whether or not you build with us. For a new app, our team gives a fixed quote after a short scoping call, with the hours and exclusions named in writing.",
  },
};

export default post;
