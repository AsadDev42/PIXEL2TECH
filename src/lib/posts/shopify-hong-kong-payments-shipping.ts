import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Shopify Hong Kong Guide: Payments, Shipping and Selling Abroad",
  metaTitle: "Shopify Payment Gateways in Hong Kong: Setup & Shipping",
  metaDescription:
    "Compare Shopify Payments and third-party gateways in Hong Kong. Check HKD bank requirements, online and in-person checkout, local shipping and selling abroad.",
  keywords: [
    "shopify hong kong",
    "shopify payments hong kong",
    "shopify payment gateway hong kong",
    "shopify store hong kong",
    "hong kong ecommerce shipping",
    "alipay wechat pay shopify",
    "sell abroad from hong kong",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU. We build and run Shopify stores, so we are not a neutral party. Shopify features below were checked on Shopify's own help pages in November 2026.",
  keyTakeaways: [
    "Shopify Payments is available to businesses in Hong Kong SAR for online sales, with payouts in HKD to a Hong Kong bank account.",
    "Hong Kong stores on Shopify Payments can accept Visa, Mastercard, American Express, UnionPay, Apple Pay, Google Pay, Shop Pay, Alipay and WeChat Pay.",
    "Shopify Payments in Hong Kong does not work for in-person sales, so Shopify POS needs an external card terminal with another processor.",
    "Shopify's App Store lists shipping apps for Hong Kong that connect SF Express, lockers, pickup points and on-demand delivery.",
    "To charge duties at checkout for overseas buyers, every product needs an HS code and a country of origin, and Managed Markets is not offered to Hong Kong based businesses.",
  ],
  content: [
    {
      heading: "How does Shopify Hong Kong setup work for a local brand?",
      definition:
        "Shopify Payments is Shopify's own payment processor. A Hong Kong business can use it to take card, wallet and some local payments at checkout and get paid in HKD.",
      body: [
        "For a Shopify Hong Kong store, the usual setup is Shopify Payments for checkout, an HKD bank account for payouts and a shipping app for local carriers. Shopify Payments in Hong Kong accepts the main card brands including UnionPay, plus Apple Pay, Google Pay, Shop Pay, Alipay and WeChat Pay. Selling abroad then comes down to Markets, currencies and how you handle duties for each country.",
        "Start with three checks before you pick a Shopify payment gateway: can your business pass Hong Kong verification, does the gateway offer the methods your buyers use, and do you need to take payments in person? Those answers tell you whether Shopify Payments is enough or whether you need another provider.",
      ],
    },
    {
      heading: "Can your business use Shopify Payments in Hong Kong?",
      body: [
        "Shopify lists Hong Kong SAR among its supported countries for Shopify Payments. You choose a business type during setup, and that choice decides which details Shopify asks for.",
        "If you do not have a Business Registration Number, you sign up as an Individual, and Shopify says individuals must live in Hong Kong. A sole proprietorship, partnership, corporation or non-profit does not need its owner to live in Hong Kong, but the business must be registered there and have a Hong Kong business address. Shopify checks your details against the Hong Kong business registry, so enter your registered name exactly as it appears, including letter case and punctuation.",
      ],
      bullets: [
        "A checking account with a bank in Hong Kong, in HKD, in the same name as the business or the individual.",
        "No savings accounts, multi-currency accounts or money transfer services, which Shopify does not support for payouts.",
        "Bank code, branch code and account number entered as separate fields, not as one combined string.",
        "A personal ID number for the account representative, such as an HKID, even when you sign up with a BRN.",
        "Your business name in English or Chinese, entered the way it appears on your documents.",
      ],
      callout: {
        title: "Online only",
        body: "Shopify says Shopify Payments in Hong Kong is only for online selling. If you also sell at a pop-up or a shop with Shopify POS, plan for an external card terminal and a third-party processor for those in-person sales.",
      },
    },
    {
      heading: "Which payment methods can Hong Kong and overseas buyers use?",
      body: [
        "Card payments switch on when you activate Shopify Payments. Local payment methods have to be turned on in the Payments section of your admin, and Shopify shows them based on where the customer is, not where your store is.",
        "That last rule matters for a brand that sells abroad. Alipay and WeChat Pay are listed for customers in any country, so a buyer outside Hong Kong can still see them.",
      ],
      table: {
        caption:
          "Payment methods with Shopify Payments in Hong Kong SAR, as listed by Shopify in November 2026",
        headers: ["Method", "Who can use it", "Notes"],
        rows: [
          [
            "Visa, Mastercard, American Express, UnionPay",
            "All customers",
            "Turned on when Shopify Payments is active",
          ],
          ["Apple Pay, Google Pay, Shop Pay", "All customers", "Accelerated checkout buttons"],
          ["Alipay", "Customers in any country", "Activate it in Settings, then Payments"],
          ["WeChat Pay", "Customers in any country", "Activate it in Settings, then Payments"],
          [
            "iDEAL | Wero",
            "Customers in the Netherlands",
            "Needs at least 100 orders processed with Shopify Payments first",
          ],
          ["USD Coin (USDC)", "Customers who pay in crypto", "Offered as a separate option"],
        ],
      },
      bullets: [
        "FPS, PayMe and Octopus are not on Shopify's list of Shopify Payments methods for Hong Kong. If your buyers ask for them, check the third-party providers shown in your admin.",
        "Shopify filters third-party providers by the store address in Settings, then General, so set your address before you search for a provider.",
        "Show only the payment logos for methods you have switched on. Our guide to [Shopify payment gateways](/blog/shopify-payment-gateways-us-uk-eu) explains how gateways and fees fit together.",
      ],
    },
    {
      heading: "How do payouts work for a Hong Kong store?",
      body: [
        "Shopify pays Hong Kong stores in HKD on every plan, and HKD payouts carry no Multi-Currency Payout fee. Stores on the Advanced plan or Shopify Plus can also add payout accounts in other currencies, including USD, EUR, GBP, JPY, AUD, CAD, NZD and SGD, held at a Hong Kong bank.",
        "Those extra currencies carry a Multi-Currency Payout fee. If your costs are in HKD, keeping HKD as your default payout currency is the simplest choice. If you pay suppliers in USD, compare the payout fee with what your bank charges to convert.",
      ],
    },
    {
      heading: "Should you use Shopify Payments or a third-party provider?",
      body: [
        "For most Hong Kong stores, Shopify Payments is the simpler choice. Orders, payouts, refunds and chargebacks sit in one admin, and wallets such as Alipay and WeChat Pay are switched on from the same screen.",
        "A third-party provider makes sense when your buyers expect a method that Shopify Payments does not list, or when your business is not eligible. Shopify points Hong Kong merchants to a list of prohibited business types in its Shopify Payments Terms of Service, so check your category before you build the checkout around it.",
        "Some providers are not set up through the provider selector at all. Shopify says some providers, including regional payment methods, are added in the Additional payment methods section instead. Before you move card payments to another provider, ask Shopify and the provider for the full fee picture, because the provider's rate is only part of the cost.",
      ],
      bullets: [
        "Hong Kong online store: check Shopify’s [Hong Kong verification and HKD bank requirements](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/hong-kong/requirements) before you commit to a provider.",
        "A payment method you cannot find: check the providers shown for your Hong Kong store address under Settings → Payments. Confirm the method with that provider before promising it to buyers.",
        "Pop-up or retail till: Shopify Payments in Hong Kong is online-only. If you also sell in person with Shopify POS, plan for an external card terminal and a third-party processor.",
      ],
    },
    {
      heading: "How do you ship orders from Hong Kong?",
      body: [
        "Shopify keeps a collection of apps for Hong Kong SAR in its App Store, and several of them handle delivery. You set your shipping zones and rates in the admin, then use an app to create labels, offer pickup points and send tracking to customers.",
      ],
      bullets: [
        "ShipAny lists SF Express, JDL, Yamato, KEX, J&T, DHL and FedEx among its carriers, with labels, tracking and pickup.",
        "HK Pickup adds SF Express pickup points, EF lockers and store pickup at checkout.",
        "Lalamove offers on-demand local delivery, which suits same-day orders inside Hong Kong.",
        "Shopify's own local pickup and local delivery settings work for orders you hand over yourself.",
      ],
      subsections: [
        {
          heading: "Keep the checkout honest about delivery",
          body: [
            "Name the carrier and the delivery option at checkout, and keep your shipping policy in step with what the app actually offers. If you ship abroad, say who pays import duties before the customer pays, not after the parcel is stuck at customs.",
          ],
        },
      ],
    },
    {
      heading: "What changes when you sell to buyers abroad?",
      body: [
        "Most Hong Kong brands sell to buyers outside Hong Kong as well. Shopify Markets lets you group countries, set prices and currencies for each one, and decide how duties are handled.",
        "If you want to show duties and import taxes at checkout, Shopify says every international order needs Harmonized System (HS) codes, and each product needs a country or region of origin. If you print shipping labels, your carrier must also support delivered duty paid (DDP) labels, and the store cannot use Shopify Fulfillment Network. Shopify charges an extra transaction fee on orders where it calculates duties, so check the current rate in your admin.",
        "Shopify's Managed Markets service is open only to businesses based in the United States, Canada and the United Kingdom. A Hong Kong business sets up duties itself or uses an app.",
        "Each destination has its own import rules. For EU VAT, the UK import rules and US de minimis changes, read our guide on [how to sell internationally on Shopify](/blog/sell-internationally-on-shopify).",
      ],
      subsections: [
        {
          heading: "Plan returns from overseas buyers",
          body: [
            "Decide before launch whether overseas buyers can return items, who pays the return postage and whether you refund any duties they paid. Write the rule in your refund policy and link it from product pages and the checkout. A buyer in London or Tokyo then knows what to expect before ordering from Hong Kong, and you have a clear answer if a dispute starts.",
          ],
        },
      ],
    },
    {
      heading: "Do any of your products need extra care in Hong Kong?",
      body: [
        "Hong Kong's Customs and Excise Department collects duty on four types of dutiable commodities. These are liquor, tobacco, certain hydrocarbon oil and methyl alcohol. If your catalogue includes any of these, read the department's rules before you list them, because they carry duty and rules that ordinary products do not.",
        "Cross-border sales also raise the risk of disputes. Our guide to [reducing Shopify chargebacks and fraud](/blog/reduce-shopify-chargebacks-and-fraud) covers order checks that help when you ship far from home.",
      ],
    },
    {
      heading: "A launch checklist for a Shopify Hong Kong store",
      body: [
        "Work through this list before you take the password off your store. Each item comes from the steps above.",
      ],
      bullets: [
        "Pick the right business type and check your details match the business registry.",
        "Connect an HKD checking account at a Hong Kong bank, with bank, branch and account numbers in separate fields.",
        "Activate Shopify Payments, then switch on Alipay and WeChat Pay if your buyers use them.",
        "Plan a separate card terminal and processor if you sell in person with Shopify POS.",
        "Install a shipping app, set rates for each zone and test a label with your carrier.",
        "Add HS codes and country of origin to every product before you sell abroad.",
        "Set up Markets for each country group and decide who pays duties.",
        "Place a test order, then a refund, for each payment method you switched on.",
        "Publish your refund, shipping and privacy policies, and link them in the store footer.",
        "Write the returns rule for overseas buyers, including who pays return postage and duties.",
        "Check your products against the four dutiable commodity types before you list them.",
      ],
      subsections: [
        {
          heading: "Where Pixel2Tech fits",
          body: [
            "We set up and build Shopify stores for brands selling across borders, including payments, shipping apps and Markets. See our [Shopify development agency](/shopify-development-agency) page, our [WordPress and Shopify service](/services/wordpress-and-shopify), or [contact us](/contact) with your store URL.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Shopify Payments available for a Shopify Hong Kong store?",
      a: "Yes. Shopify lists Hong Kong SAR as a supported country for Shopify Payments. You need an HKD checking account at a Hong Kong bank, and you must enter your business details as they appear in the business registry. If you sign up as an individual without a Business Registration Number, Shopify requires you to live in Hong Kong.",
    },
    {
      q: "Can a Hong Kong Shopify store accept Alipay and WeChat Pay?",
      a: "Yes, through Shopify Payments. Both are listed as local payment methods for Hong Kong stores, and Shopify shows them to customers in any country. You switch them on in the Payments section of your admin. Test each one with a real order and a refund before launch, so you know how the payment and the refund look to the customer.",
    },
    {
      q: "Can I use Shopify Payments for in-person sales in Hong Kong?",
      a: "No. Shopify says Shopify Payments in Hong Kong is only available for online selling. If you sell in person with Shopify POS, you need an external card terminal with a third-party payment processor. Plan for this before a pop-up or a shop opening, because the terminal and processor need their own setup and testing time.",
    },
    {
      q: "Does Shopify support SF Express for Hong Kong stores?",
      a: "Through apps. Shopify's App Store collection for Hong Kong includes apps such as ShipAny, which lists SF Express among its carriers, and HK Pickup, which adds SF Express pickup points and EF lockers at checkout. Check each app's listing for current features and pricing, and test a label with a real order before you launch.",
    },
    {
      q: "Can Hong Kong brands use Shopify Managed Markets?",
      a: "Not at the moment. Shopify's requirements page says a business must be based in the United States, Canada or the United Kingdom to use Managed Markets. A Hong Kong brand can still sell abroad with Markets and collect duties at checkout, but it has to set up HS codes, country of origin and a DDP-capable carrier itself.",
    },
  ],
  sources: [
    {
      label: "Shopify Help Center: Supported countries for Shopify Payments",
      href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries",
    },
    {
      label: "Shopify Help Center: Customer payment methods with Shopify Payments in Hong Kong SAR",
      href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/hong-kong/payment-methods",
    },
    {
      label: "Shopify Help Center: Requirements for Shopify Payments in Hong Kong SAR",
      href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/hong-kong/requirements",
    },
    {
      label: "Shopify Help Center: Payouts with Shopify Payments in Hong Kong SAR",
      href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/hong-kong/payouts",
    },
    {
      label: "Shopify Help Center: Configuring third-party payment providers",
      href: "https://help.shopify.com/en/manual/payments/third-party-providers/configuring-providers",
    },
    {
      label: "Shopify App Store: Useful apps for Hong Kong SAR",
      href: "https://apps.shopify.com/collections/apps-for-hong-kong",
    },
    {
      label: "Shopify Help Center: Charging duties and import taxes",
      href: "https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties",
    },
    {
      label: "Shopify Help Center: Managed Markets requirements",
      href: "https://help.shopify.com/en/manual/international/managed-markets/requirements-and-considerations",
    },
    {
      label: "Hong Kong Customs and Excise Department: Dutiable commodities",
      href: "https://www.customs.gov.hk/en/service-enforcement-information/trade-facilitation/dutiable-commodities/index.html",
    },
  ],
  internalLinks: [
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    { label: "WordPress and Shopify service", to: "/services/wordpress-and-shopify" },
    {
      label: "How to sell internationally on Shopify",
      to: "/blog/sell-internationally-on-shopify",
    },
    { label: "Shopify payment gateways", to: "/blog/shopify-payment-gateways-us-uk-eu" },
    {
      label: "Reduce Shopify chargebacks and fraud",
      to: "/blog/reduce-shopify-chargebacks-and-fraud",
    },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Get your Hong Kong store ready to sell abroad",
    body: "Send us your store URL and the countries you want to sell to. We will check your payment methods, shipping setup and Markets settings, and tell you what to fix before launch.",
  },
};

export default post;
