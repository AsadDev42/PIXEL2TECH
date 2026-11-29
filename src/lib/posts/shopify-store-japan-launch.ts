import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Shopify Japan Launch Guide: Payments, Language and Trust Signals",
  metaTitle: "Shopify Japan Launch: Payments, Language and Trust Signals",
  metaDescription:
    "A Shopify Japan launch guide. See which payments Shopify Payments takes, what the legal notice must say, how to show prices and which details build trust.",
  keywords: [
    "shopify japan",
    "shopify payments japan",
    "launch shopify store japan",
    "tokushoho legal notice shopify",
    "specified commercial transactions act",
    "jcb shopify",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU. We build Shopify stores, so we are not a neutral party. This guide is general information, not legal advice, and the Shopify features below were checked on Shopify's help pages in November 2026.",
  keyTakeaways: [
    "Shopify Payments in Japan takes Visa, Mastercard, American Express and JCB, plus Apple Pay, Google Pay and Shop Pay. JCB only processes payments in JPY.",
    "Shopify's current Japan payment methods page does not list konbini or bank transfer, so check third-party providers in your admin if your customers expect them.",
    "Shopify requires every merchant on Shopify Payments in Japan to publish a legal notice for the Specified Commercial Transactions Act, in the Legal notice section of Settings, then Policies.",
    "Shopify's policy templates are in English only, so Japanese policies have to be written by you or a translator.",
    "The legal notice already answers the questions buyers ask most, such as price, shipping cost, payment timing, delivery timing and returns, so make it easy to find.",
  ],
  content: [
    {
      heading: "What do you need for a Shopify Japan launch?",
      definition:
        "The Specified Commercial Transactions Act is the Japanese law that sets what mail order sellers, including online stores, must show in their advertising.",
      body: [
        "A Shopify Japan launch needs three things in place. You need payment methods your buyers recognize, with JCB switched on in Shopify Payments, a published legal notice under the Specified Commercial Transactions Act, and store text, policies and prices written for Japanese customers. Get those right and the rest of the store follows the usual Shopify setup.",
        "This guide covers what Shopify documents for Japan today and what the law asks you to show. It does not cover a full multilingual store build. It focuses on the parts that decide whether a Japanese buyer trusts your checkout.",
      ],
    },
    {
      heading: "Which payment methods does Shopify Payments offer in Japan?",
      body: [
        "Card payments switch on as soon as you activate Shopify Payments. Shopify lists four card brands for Japan, three accelerated checkouts and a short list of local payment methods for buyers in Europe.",
      ],
      table: {
        caption:
          "Payment methods with Shopify Payments in Japan, as listed by Shopify in November 2026",
        headers: ["Method", "What Shopify says", "What to check"],
        rows: [
          [
            "Visa, Mastercard, American Express",
            "Turned on with Shopify Payments",
            "Test a payment and a refund before launch",
          ],
          [
            "JCB",
            "Also lets you accept Discover and Diners Club, and processes only JPY",
            "JCB reviews each application, and activation can take up to 3 weeks",
          ],
          [
            "Apple Pay, Google Pay, Shop Pay",
            "Available as accelerated checkouts",
            "Check the buttons show on mobile",
          ],
          [
            "Bancontact, iDEAL | Wero, MB WAY",
            "Shown only to buyers in Belgium, the Netherlands and Portugal",
            "iDEAL | Wero needs 100 Shopify Payments orders first",
          ],
        ],
      },
      bullets: [
        "Apply for JCB early. If it shows Under review for more than 3 weeks, Shopify asks you to contact Shopify Support.",
        "Shopify Payments in Japan is for online selling only. In-person sales with Shopify POS need an external card terminal and another processor.",
        "Shopify does not want you to contact JCB directly about JCB issues. Shopify Support handles them.",
      ],
      subsections: [
        {
          heading: "Paying Shopify in yen",
          body: [
            "Shopify's Summer 2024 Editions said merchants in Japan can pay for the Basic, Shopify or Advanced plan in Japanese yen. That keeps your subscription in the same currency as your sales and payouts, so monthly costs are easier to plan.",
          ],
        },
      ],
    },
    {
      heading: "Who can use Shopify Payments in Japan?",
      body: [
        "Shopify Payments in Japan is for businesses based in Japan. Individuals must live in Japan. Corporations and non-profits must be registered in Japan, have a Japanese business address and name an account representative with a photo ID issued by the Japanese government.",
        "Payouts go to a Futsu account at a bank in Japan, in JPY. Shopify does not support savings accounts, multi-currency accounts or money transfer services for payouts. Legal names have to be entered in both Kanji and Kana, and bank and branch names in full-width Kanji, so have those details ready before you start.",
        "A brand based outside Japan that sells to Japanese buyers uses Shopify Payments in its own country, if it is supported there, and adds Japan as a market. The legal and trust points in this guide still help, but get local advice on which Japanese rules apply to you.",
      ],
    },
    {
      heading: "What about konbini and bank transfer payments?",
      body: [
        "Shopify announced easier konbini and QR code payments for Japan in its Summer 2024 Editions. The current Shopify Payments page for Japan, checked in November 2026, does not list konbini, bank transfer or QR code payments among its methods. Check the Payments section of your own admin, because what you see there is what your store can switch on.",
        "If your buyers expect a method that Shopify Payments does not show, look at third-party providers. Shopify filters the provider list by the store address in Settings, then General, so a provider can be missing simply because the address does not match the country where it operates. Some providers, including regional payment methods, are added in the Additional payment methods section rather than the provider selector.",
        "Ask any provider which methods it supports for Japanese buyers, how unpaid orders expire and how refunds work for cash-based payments. Test each one before launch.",
      ],
    },
    {
      heading: "What must your legal notice under the Specified Commercial Transactions Act show?",
      body: [
        "Shopify says every merchant using Shopify Payments in Japan must have a legal notice for the Specified Commercial Transactions Act, even if they do not ship within Japan. Add it in the Legal notice section of Settings, then Policies, not as a normal page. Shopify provides a Japan template there, and the notice should appear on the online store and at checkout. Saved policies are linked in the checkout footer automatically.",
        "Article 11 of the Act lists what a mail order advertisement must show. In plain words, the list covers these points.",
      ],
      bullets: [
        "The price of the goods, and the shipping charges if they are not included in the price.",
        "When and how the buyer pays.",
        "When the goods will be delivered.",
        "Any time limit on the offer, and its details.",
        "The rules for withdrawing an order or cancelling a sale, including your own returns terms.",
        "Any other details that the competent ministry's order sets out.",
      ],
      callout: {
        title: "Write your returns terms clearly",
        body: "Article 15-3 lets a buyer withdraw an order or cancel the sale until eight days have passed since delivery, unless your advertisement states your own special terms for returns. The buyer pays the cost of sending goods back in that case. If you want different terms, state them clearly and get local advice on how to show them.",
      },
    },
    {
      heading: "How should you handle language and prices?",
      body: [
        "Shopify's store policy templates are in English only, so you need to write Japanese policies yourself or with a translator. Shopify recommends its Translate and Adapt app for Japanese versions of policies and checkout text if your default language is not Japanese.",
        "Prices are a trust point too. Shopify says the checkout order summary includes tax by default, and asks merchants in Japan to set up tax collection under Taxes and duties and confirm that prices and shipping rates include sales tax. Check that the price on the product page matches the price at checkout, with no surprises.",
        "Shopify's Japan checklist recommends its free Rise theme for Japan, and Shopify's Summer 2024 Editions said merchants in Japan can use the new default theme with 17 Japanese fonts to choose from. Whatever theme you pick, check how it displays Japanese text on mobile, including line breaks in product titles and buttons.",
      ],
      bullets: [
        "Write the legal notice, refund policy, shipping policy and privacy policy in Japanese.",
        "Translate checkout text, order emails and shipping notifications, not only product pages.",
        "Show tax-inclusive prices everywhere a price appears.",
        "Have a native speaker read the store before launch. Machine translation alone misses tone.",
      ],
    },
    {
      heading: "Which trust signals help a new Japanese store?",
      body: [
        "Many trust signals are the same answers the law already asks for. A buyer who can see the seller's details, the full price, the delivery date and the returns rule in a few seconds has fewer reasons to leave. The checkout questions guide in our [Shopify checkout questions post](/blog/shopify-checkout-questions-before-buy) shows where to answer each one on the page.",
      ],
      bullets: [
        "A legal notice that is easy to find in the footer and at checkout, with business details kept up to date.",
        "Delivery timing on product pages and in the cart, not only in the policy.",
        "Payment logos only for the methods you have switched on, with JCB shown if you accept it.",
        "Named local carriers. Shopify says apps can connect stores with Japan Post, Sagawa Express and Yamato Transport.",
        "A clear returns and cancellation rule that matches what the legal notice says.",
        "Real contact details and a reply time you can keep.",
      ],
      subsections: [
        {
          heading: "Shipping inside Japan",
          body: [
            "Shopify's Japan shipping guide names Plus Shipping as one app that connects with local carriers. Depending on the app, you can create domestic and international labels, send tracking numbers to customers and track order status. Set up your shipping zones and rates in the admin first, then add the app.",
          ],
        },
      ],
    },
    {
      heading: "Which launch mistakes should you avoid?",
      body: [
        "These are small setup slips, not strategy errors, and each one follows from the steps above. Each one is easy to fix before launch and awkward to fix after the first orders arrive.",
      ],
      bullets: [
        "Adding the legal notice as a normal page instead of in the Legal notice section, so it does not show at checkout.",
        "Showing payment logos for methods that are not switched on.",
        "Translating product pages but leaving order emails and shipping notifications in English.",
        "Showing prices without tax on product pages and with tax at checkout.",
        "Leaving the JCB application until launch week.",
        "Writing a returns rule in the refund policy that does not match the legal notice.",
      ],
    },
    {
      heading: "A launch checklist for your Shopify Japan store",
      body: [
        "Shopify's own Japan checklist ends with a set of tests before you remove the store password. Run all of them with each payment method you switched on.",
      ],
      bullets: [
        "Activate Shopify Payments and apply for JCB early.",
        "Decide whether you need konbini or bank transfer, and test any third-party provider you add.",
        "Publish the legal notice in Settings, then Policies, and check it shows at checkout.",
        "Write Japanese policies and translate checkout text and notifications.",
        "Confirm tax-inclusive pricing for products and shipping.",
        "Install a carrier app and test a label.",
        "Test successful and failed payments, refunds, cancellations and full and partial fulfillment.",
        "Review your fraud analysis settings, then preview the store and remove the password.",
      ],
      subsections: [
        {
          heading: "Where Pixel2Tech fits",
          body: [
            "We build and set up Shopify stores for brands selling across borders, including payments, policies and carrier apps. See our [Shopify development agency](/shopify-development-agency) page, our [WordPress and Shopify service](/services/wordpress-and-shopify), or [contact us](/contact). For selling into Japan from abroad, our guide on [selling internationally on Shopify](/blog/sell-internationally-on-shopify) covers Markets and duties.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Which cards can a Shopify Japan store accept with Shopify Payments?",
      a: "Shopify lists Visa, Mastercard, American Express and JCB for Shopify Payments in Japan. Accepting JCB also lets you accept Discover and Diners Club. JCB reviews each application, so activation can take up to three weeks, and JCB only processes payments in JPY. Buyers paying in other currencies need to use one of the other card brands.",
    },
    {
      q: "Does Shopify Payments in Japan support konbini payments?",
      a: "Shopify announced easier konbini payments for Japan in 2024, but its current Shopify Payments page for Japan, checked in November 2026, does not list konbini. Look in the Payments section of your admin to see what your store can switch on. If konbini is not there, ask third-party payment providers whether they support it and how unpaid orders expire.",
    },
    {
      q: "Where do I add the tokushoho legal notice in Shopify?",
      a: "Add it in the Legal notice section of Settings, then Policies, not as a regular page. Shopify offers a Japan template there. The notice should show on your online store and at checkout, and saved policies are linked in the checkout footer automatically. Shopify says every merchant on Shopify Payments in Japan must display it, even without shipping inside Japan.",
    },
    {
      q: "Do I need to write my store policies in Japanese?",
      a: "If you sell to Japanese buyers, yes. Shopify's policy templates are only available in English, so you need to draft Japanese policies yourself. Shopify recommends the Translate and Adapt app for Japanese versions of policies and checkout text. Have a native speaker check the result, because legal and returns wording needs to be clear and accurate.",
    },
    {
      q: "What happens to returns if my legal notice says nothing about them?",
      a: "Under Article 15-3 of the Specified Commercial Transactions Act, a buyer can withdraw an order or cancel the sale until eight days have passed since delivery, unless your advertisement states special terms for returns. The buyer pays the cost of returning the goods. Write your returns terms clearly in the legal notice and refund policy, and get local advice.",
    },
  ],
  sources: [
    {
      label: "Shopify Help Center: Customer payment methods with Shopify Payments in Japan",
      href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/japan/payment-methods",
    },
    {
      label: "Shopify Help Center: Requirements for Shopify Payments in Japan",
      href: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/japan/requirements",
    },
    {
      label: "Shopify Help Center: Displaying store policies at checkout in Japan",
      href: "https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/sell-in-japan/japan-checkout-page",
    },
    {
      label: "Shopify Help Center: General checklist for selling in Japan",
      href: "https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/sell-in-japan/japan-getting-started-to-do",
    },
    {
      label: "Shopify Help Center: Shipping in Japan",
      href: "https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/sell-in-japan/japan-shipping",
    },
    {
      label: "Shopify Help Center: Configuring third-party payment providers",
      href: "https://help.shopify.com/en/manual/payments/third-party-providers/configuring-providers",
    },
    {
      label: "Shopify Editions Summer 2024",
      href: "https://www.shopify.com/editions/summer2024",
    },
    {
      label: "Japanese Law Translation: Act on Specified Commercial Transactions",
      href: "https://www.japaneselawtranslation.go.jp/en/laws/view/4646/en",
    },
  ],
  internalLinks: [
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    { label: "WordPress and Shopify service", to: "/services/wordpress-and-shopify" },
    {
      label: "How to sell internationally on Shopify",
      to: "/blog/sell-internationally-on-shopify",
    },
    {
      label: "Shopify checkout questions customers ask",
      to: "/blog/shopify-checkout-questions-before-buy",
    },
    { label: "Shopify payment gateways", to: "/blog/shopify-payment-gateways-us-uk-eu" },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Get your Japanese store checked before launch",
    body: "Send us your store URL. We will review your payment methods, legal notice placement, Japanese policies and checkout text, and list what to fix before you open to buyers in Japan.",
  },
};

export default post;
