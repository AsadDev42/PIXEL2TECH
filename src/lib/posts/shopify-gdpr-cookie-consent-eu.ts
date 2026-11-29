import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Shopify GDPR Checklist for EU Stores: Cookies, Consent and Customer Data",
  metaTitle: "Shopify GDPR Checklist: Cookies, Consent and Customer Data",
  metaDescription:
    "A Shopify GDPR checklist for EU and UK stores. Set up the cookie banner, sync consent from apps, handle data requests in one month and check your DPA terms.",
  keywords: [
    "shopify gdpr",
    "shopify cookie banner",
    "shopify cookie consent",
    "shopify customer privacy settings",
    "shopify customer data request",
    "gdpr ecommerce checklist",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU. We build and maintain Shopify stores. This checklist is general information, not legal advice, so have a privacy lawyer review your setup.",
  keyTakeaways: [
    "Under Shopify's Data Processing Addendum you are the data controller and Shopify is the data processor for your customers' personal data.",
    "Shopify's cookie banner switches on automatically for UK and EEA visitors when those are active markets, but only after you publish a privacy policy.",
    "If a cookie banner app manages consent, it must use the same regions as Shopify and sync choices through the Customer Privacy API, or data can be processed before consent.",
    "The EDPB says pre-ticked boxes, scrolling and cookie walls do not give valid consent, and withdrawing consent must be as easy as giving it.",
    "Answer access and erasure requests within one month. Shopify has tools for both, but you must tell any other company you shared the data with.",
  ],
  content: [
    {
      heading: "What does Shopify GDPR compliance involve?",
      definition:
        "GDPR is the EU's data protection law. It decides how you collect, use and delete personal data about people in the EU, including your store's visitors and customers.",
      body: [
        "Shopify GDPR compliance means you, as the data controller, set up a lawful way to collect and use customer data, and Shopify, as your processor, gives you tools to do it. In practice you publish a privacy policy, run a cookie banner that holds back non-essential cookies until visitors agree, make sure every app respects that choice, and answer access and erasure requests on time. Shopify's automated settings cover part of this, but not all of it.",
        "This checklist walks through each step in the Shopify admin. It is written for stores that sell to the EU and the UK, and it marks where UK rules now differ.",
      ],
    },
    {
      heading: "Who is responsible, you or Shopify?",
      body: [
        "Shopify's Data Processing Addendum says you act as the data controller and Shopify acts as the data processor for your customers' personal data. Shopify becomes a controller for some extra services it calls Enhanced Services, so read that part of the terms for the features you use.",
        "The addendum has an appendix for the GDPR, the UK GDPR and Swiss law. It lets Shopify use sub-processors under similar contract terms, and it covers transfers out of Europe with the 2021 Standard Contractual Clauses and other safeguards.",
        "Apps are separate. Each app you install has its own terms and may process customer data in its own way. Check each app's data processing terms and privacy policy, and list the apps that touch personal data in your own privacy policy.",
      ],
    },
    {
      heading: "Which customer data does your store collect?",
      body: [
        "Before you touch the banner, write a short list of every place your store collects or sends personal data. You cannot ask for the right consent, or answer an erasure request fully, if you do not know where the data goes.",
        "Keep the list in a shared document and update it whenever you add an app, a pixel or a new market. It becomes the base for your privacy policy and for the companies you contact when a customer asks to be erased.",
      ],
      bullets: [
        "Checkout and customer accounts, which hold names, addresses, emails and order history.",
        "Email and SMS marketing apps, and how each one collects consent to market.",
        "Analytics and advertising pixels, such as those for search, social and affiliate networks.",
        "Reviews, loyalty, subscription and support apps that store customer details.",
        "Shipping, fulfillment and accounting tools that receive order data.",
      ],
    },
    {
      heading: "How does the Shopify cookie banner work?",
      body: [
        "Shopify's privacy settings live in Settings, then Customer privacy. New stores start with automated privacy settings switched on. Automated settings also update your privacy policy when some store settings change, and Shopify logs those changes in the store activity log.",
        "Shopify configures its cookie banner automatically for visitors from the UK and the EEA when those are active markets. These are opt-in regions, where you wait for consent before collecting non-essential data. Outside them the banner is off by default, but you can turn it on anywhere.",
      ],
      bullets: [
        "Publish a privacy policy first. Shopify will not let you use the cookie banner without one.",
        "Turn off automated settings only if you want to edit the banner by hand.",
        "Visitors can change their choice later through a Cookie preferences link in the footer or your policies.",
        "Shopify's banner covers Shopify's own tools. Cookies or pixels you installed by hand may need their own blocking logic.",
        "Shopify says automated privacy settings are not a substitute for legal advice, so review the result.",
      ],
    },
    {
      heading: "What counts as valid cookie consent?",
      body: [
        "In the EU, cookie consent rules come from the ePrivacy Directive, and the European Data Protection Board says consent under that directive follows the GDPR standard. The EDPB's Guidelines 05/2020 on consent set out what that standard means for a cookie banner.",
        "Shopify's Customer Privacy API sorts consent into preferences, analytics and marketing. A visitor should be able to accept or refuse each purpose, not only all of them at once. The sale of data is handled separately as an opt-out, which Shopify says the customer should start rather than see straight away in a banner.",
      ],
      table: {
        caption: "Consent rules from the EDPB guidelines and how they apply to a store banner",
        headers: ["EDPB position", "What it means for your banner"],
        rows: [
          [
            "Pre-ticked opt-in boxes are invalid",
            "Leave every optional category unticked by default",
          ],
          [
            "Scrolling or swiping is not a clear affirmative action",
            "Do not treat browsing the store as agreement",
          ],
          [
            "Access must not depend on accepting cookies, the so-called cookie wall",
            "Let visitors shop if they refuse optional cookies",
          ],
          [
            "People should choose purposes separately, not as a bundle",
            "Offer separate choices for analytics and marketing",
          ],
          [
            "Withdrawing consent must be as easy as giving it",
            "Keep a visible Cookie preferences link on every page",
          ],
        ],
      },
    },
    {
      heading: "What if you use a cookie banner app?",
      body: [
        "Many stores use a consent app instead of Shopify's own banner. That works, but only if the app and Shopify agree on who has consented. Shopify gives two rules for this setup.",
      ],
      bullets: [
        "Use the same consent regions in Customer privacy settings and in the app. Shopify warns that if the regions do not match, non-essential data can be processed before a visitor gives consent.",
        "Make sure the app syncs consent to Shopify through the Customer Privacy API. If it does not, your pixels might not fire even after a customer agrees.",
        "Ask the app's developer where the banner is rendered and how it blocks scripts before consent.",
        "Do not read or change Shopify's cookies in your own code. Shopify says that breaks when new versions are released, and the API is the supported route.",
      ],
      callout: {
        title: "Test it like a visitor",
        body: "Open the store in a private window with a European location, refuse all optional cookies, and check in your browser's developer tools which cookies and network requests appear. Then accept analytics only and check again. Do this after every new app install, because apps are the usual source of tags that fire too early.",
      },
    },
    {
      heading: "What changed for UK stores in 2026?",
      body: [
        "The UK changed its cookie rules on 5 February 2026, when the Data (Use and Access) Act 2025 brought a new Schedule A1 into the Privacy and Electronic Communications Regulations. Schedule A1 adds exceptions to the consent rule.",
        "Two of them matter for stores. Cookies used only to collect statistics to improve your site, and cookies used only to adapt how the site looks or works to a visitor's preferences, no longer need consent in the UK. In both cases the visitor must get clear and full information about the purpose and a simple, free way to object, and must not have objected.",
        "These exceptions are UK law only. EU visitors are still covered by the ePrivacy Directive, so most EU stores keep asking for analytics consent. If you sell to both, the simplest safe setup is to keep one consent banner that meets the EU standard, and get advice before you relax it for UK visitors.",
      ],
    },
    {
      heading: "How do you handle access and erasure requests in Shopify?",
      body: [
        "Customers can ask for a copy of their data or ask you to erase it. The European Commission says you must reply without undue delay and in principle within one month, and the EDPB says complex requests can be extended by two more months if you tell the person within the first month. Requests must be handled free of charge unless they are clearly unfounded or excessive.",
      ],
      subsections: [
        {
          heading: "Data access requests",
          body: [
            "Open the customer in Customers, then choose More actions and Request customer data. Shopify prepares a copy of the data it processes about that customer's visits to your store and emails it to the store owner. You may need to confirm the person's identity first, and you decide what to send based on the law and your policies.",
          ],
        },
        {
          heading: "Erasure requests",
          body: [
            "Choose More actions and Erase personal data on the customer's profile. Shopify removes personal details such as name and address, while order facts such as what was sold and when stay in your admin. The request can reach installed apps and channels too, and you have 5 days to cancel it.",
          ],
          bullets: [
            "Contact any other company you shared the customer's data with, because Shopify says that is your job.",
            "Erasure stops remaining payments on pre-orders and cancels subscriptions for that customer.",
            "Data from Shop and Shop Pay is not covered. Those customers use the Shop app or Shopify's privacy portal.",
          ],
        },
      ],
    },
    {
      heading: "Your Shopify GDPR checklist for EU stores",
      body: [
        "Work through this list once at launch and again after any change to apps, tracking or markets. Our guide to [fixing tracking after Shopify removed additional scripts](/blog/shopify-additional-scripts-removed-tracking-fix) covers pixel setup, and our guide to [removing leftover app code](/blog/remove-leftover-shopify-app-code) helps clear scripts that old apps left behind.",
      ],
      bullets: [
        "Read Shopify's Data Processing Addendum and note which Enhanced Services you use.",
        "Publish a privacy policy, then check what the automated version leaves out, such as each app that handles personal data.",
        "Check the cookie banner shows for UK and EEA visitors and that optional categories start unticked.",
        "Make sure visitors can shop after refusing cookies and can change their choice from the footer.",
        "Match consent regions between Shopify and any banner app, and confirm the app syncs through the Customer Privacy API.",
        "Test as a European visitor after every new app install.",
        "Write down who handles access and erasure requests and how you meet the one-month deadline.",
        "List the companies you share customer data with, so erasure requests reach all of them.",
        "Review UK visitors separately if you plan to rely on the new 2026 exceptions.",
      ],
      subsections: [
        {
          heading: "Where Pixel2Tech fits",
          body: [
            "We set up consent banners, pixels and app integrations on Shopify stores and test them as a European visitor would. See our [Shopify development agency](/shopify-development-agency) page, our [WordPress and Shopify service](/services/wordpress-and-shopify), or [contact us](/contact) for a consent and tracking review.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Shopify GDPR compliant out of the box?",
      a: "Shopify gives you tools, but compliance depends on how you set up your store. Under its Data Processing Addendum you are the controller and Shopify is the processor. You still need a published privacy policy, a working cookie banner, apps that respect consent and a process for data requests. Shopify itself says automated privacy settings are not a substitute for legal advice.",
    },
    {
      q: "Does Shopify have a built-in cookie banner?",
      a: "Yes. It lives in Settings, then Customer privacy, and Shopify switches it on automatically for UK and EEA visitors when those are active markets. You must publish a privacy policy before you can use it. The banner covers Shopify's own tools, so cookies or pixels you added by hand may need separate blocking until the visitor gives consent.",
    },
    {
      q: "Can I use a third-party cookie consent app on Shopify?",
      a: "Yes, but set it up carefully. Use the same consent regions in the app and in Shopify's Customer privacy settings, and make sure the app syncs choices to Shopify through the Customer Privacy API. Shopify warns that mismatched regions can lead to data being processed before consent, and that unsynced consent can stop your pixels firing after visitors agree.",
    },
    {
      q: "How fast must I answer a customer's data request?",
      a: "The European Commission says you must reply without undue delay and in principle within one month of receiving the request. The EDPB says you can extend this by two more months for complex requests, as long as you tell the person within the first month. Requests are free unless they are clearly unfounded or excessive. Keep a record of each request and reply.",
    },
    {
      q: "Do UK visitors still need to accept analytics cookies?",
      a: "Not always, since 5 February 2026. The UK added exceptions for cookies used only for statistics to improve a site and for adapting how a site looks or works, as long as visitors get clear information and a simple, free way to object. EU visitors are not covered by these exceptions, so most stores keep one banner that meets the EU standard.",
    },
  ],
  sources: [
    {
      label: "Shopify Help Center: Privacy settings",
      href: "https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings",
    },
    {
      label: "Shopify Help Center: Processing customer data requests",
      href: "https://help.shopify.com/en/manual/privacy-and-security/privacy/processing-customer-data-requests",
    },
    {
      label: "Shopify developer docs: Customer Privacy API",
      href: "https://shopify.dev/docs/api/customer-privacy",
    },
    { label: "Shopify Data Processing Addendum", href: "https://www.shopify.com/legal/dpa" },
    {
      label: "EDPB: Guidelines 05/2020 on consent under Regulation 2016/679",
      href: "https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en",
    },
    {
      label: "EDPB SME guide: Respect individuals' rights",
      href: "https://www.edpb.europa.eu/sme/be-compliant/respect-individuals-rights_en",
    },
    {
      label: "European Commission: Dealing with requests from individuals",
      href: "https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/dealing-requests-individuals_en",
    },
    {
      label: "legislation.gov.uk: PECR regulation 6",
      href: "https://www.legislation.gov.uk/uksi/2003/2426/regulation/6",
    },
    {
      label: "legislation.gov.uk: PECR Schedule A1",
      href: "https://www.legislation.gov.uk/uksi/2003/2426/schedule/A1",
    },
  ],
  internalLinks: [
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    { label: "WordPress and Shopify service", to: "/services/wordpress-and-shopify" },
    {
      label: "Fix tracking after Shopify removed additional scripts",
      to: "/blog/shopify-additional-scripts-removed-tracking-fix",
    },
    { label: "Remove leftover Shopify app code", to: "/blog/remove-leftover-shopify-app-code" },
    { label: "Sell internationally on Shopify", to: "/blog/sell-internationally-on-shopify" },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Test your consent setup as an EU visitor would",
    body: "Send us your store URL. We will test your cookie banner and pixels as an EU and a UK visitor, list the tags that fire before consent and show you how to fix them.",
  },
};

export default post;
