import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Website Design Germany: Impressum, Privacy and Trust for the German Market",
  metaTitle: "Website Design Germany: Impressum, Privacy and Trust",
  metaDescription:
    "Website design Germany guide. Learn what the Impressum must list under § 5 DDG, plus privacy, cookie and shop button rules, and where each goes in the design.",
  keywords: [
    "website design germany",
    "impressum",
    "german website requirements",
    "impressum requirements",
    "website for german customers",
    "datenschutzerklärung",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU. We build websites, not legal texts. This article is general information, not legal advice, so have a German lawyer review your Impressum and privacy notice.",
  keyTakeaways: [
    "Website design for Germany starts with the Impressum. Section 5 of the Digital Services Act Germany (DDG) says business sites must keep provider details easy to recognise, directly reachable and always available.",
    "The DDG took effect on 14 May 2024 and replaced the older Telemedia Act rules. Failing to keep the § 5 details available can lead to a fine of up to 50,000 euros.",
    "Cookies need consent under § 25 TDDDG unless they are strictly necessary, and the Planet49 ruling says a pre-ticked box is not consent.",
    "Online shops must show accepted payment methods and delivery limits at the start of ordering, and label the order button with zahlungspflichtig bestellen or equally clear words.",
    "Put Impressum and Datenschutz links in the footer of every page, keep them readable on mobile and make sure the cookie banner never covers them.",
  ],
  content: [
    {
      heading: "What does website design for the German market need?",
      definition:
        "An Impressum is the provider identification page that German law requires on business websites. It names who runs the site, where they are based and how to contact them.",
      body: [
        "Website design Germany projects need four legal elements built into the layout. Add an Impressum with your provider details, a privacy notice, cookie consent that waits for a yes, and, for online shops, clear payment information and an order button with legally required wording. Then write the site in natural German and test the layout with real German copy.",
        "None of this is hard to build, but it is easy to forget when a site is designed for the UK or US first and translated later. The footer, the cookie banner and the checkout all change. This guide explains what each rule says, which law it sits in and how to place it in the design.",
        "If you sell across several EU countries, our [website redesign services](/website-redesign-services) page explains how we plan these elements into a redesign rather than adding them after launch.",
      ],
    },
    {
      heading: "What must the Impressum include?",
      body: [
        "The rule sits in [section 5 of the Digital Services Act Germany](https://www.gesetze-im-internet.de/ddg/__5.html) (Digitale-Dienste-Gesetz, DDG). It applies to providers of business digital services that are usually offered for payment. According to the [official text of the DDG](https://www.gesetze-im-internet.de/ddg/BJNR0950B0024.html), the law came into force on 14 May 2024. Older guides refer to section 5 of the Telemedia Act (TMG), which the DDG replaced.",
        "Section 5 lists the details below. Not every line applies to every business. A sole trader with no register entry has less to list than a limited company in a regulated profession.",
      ],
      bullets: [
        "The name and the address where the business is established. Legal entities also give the legal form and the person authorised to represent them.",
        "Details that allow fast electronic contact and direct communication, including an email address.",
        "The supervisory authority, if the business needs an official licence for its activity.",
        "The commercial register or similar register and the registration number.",
        "For certain regulated professions, the professional chamber, the legal job title with the country that granted it, and the professional rules that apply.",
        "The VAT identification number or business identification number, if the business has one.",
        "A note if a company limited by shares or a GmbH is in liquidation.",
      ],
      callout: {
        title: "Why it matters",
        body: "Under [section 33 of the DDG](https://www.gesetze-im-internet.de/ddg/__33.html), failing to keep the section 5 information available, correct and complete is an administrative offence. The fine for this can reach 50,000 euros. Write and review the Impressum with the same care as your terms.",
      },
    },
    {
      heading: "Where should the Impressum go in the design?",
      body: [
        "Section 5 says the information must be easy to recognise, directly reachable and always available. Designers turn that into a few plain rules. The usual approach is a footer link labelled Impressum on every page, next to the link to the privacy notice.",
      ],
      bullets: [
        "Use the label Impressum, even on an English version of the site, so the link is easy to recognise.",
        "Show the footer links on mobile too. Do not hide them inside a collapsed menu.",
        "Write the details as text on a normal web page, not as an image or a PDF download.",
        "Check that the cookie banner does not cover the footer links. Visitors should be able to read the Impressum and privacy notice before they choose.",
        "Keep the page in the main template, so it updates when you change your address or register details.",
      ],
    },
    {
      heading: "Privacy notice and cookie consent",
      body: [
        "A German site also needs a privacy notice, usually called Datenschutzerklärung or Datenschutz in the footer. The content comes from [GDPR Article 13](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679). It covers who you are and how to contact you, why you process data and on what legal basis, who receives it and whether it leaves the EU.",
        "Cookie consent in Germany falls under [section 25 of the TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), the law formerly known as the TTDSG. Storing or reading information on a visitor's device is allowed only with consent, based on clear and complete information given in line with the GDPR. The exception covers what is strictly necessary to provide a service the visitor explicitly asked for.",
        "A key EU court case on this started in Germany. In Planet49, a German consumer federation challenged a pre-ticked cookie checkbox, and the [Court of Justice of the EU](https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf) ruled that such a box is not valid consent. The court also said visitors must be told how long cookies operate and whether third parties can access them.",
      ],
      bullets: [
        "Give accept and reject the same visual weight on the first layer of the banner.",
        "Leave optional cookie categories unticked.",
        "Load analytics, ad pixels and embedded videos or maps only after consent.",
        "List cookie lifetimes and any third-party access in the consent details.",
      ],
    },
    {
      heading: "Payment details and the order button in online shops",
      body: [
        "If you sell to consumers online, [section 312j of the German Civil Code](https://www.gesetze-im-internet.de/bgb/__312j.html) (BGB) adds checkout rules. At the latest when the ordering process begins, the shop must state clearly whether there are delivery restrictions and which payment methods it accepts.",
        "Right before the customer places the order, the shop must show the key contract details in a clear and prominent way. The order situation must make the customer confirm that they are agreeing to pay. If the order is placed with a button, that button must be easy to read and labelled only with zahlungspflichtig bestellen or an equally clear phrase. Section 312j(4) says the contract only comes about when the shop meets this duty.",
        "For design, that means a few fixed points. Show payment logos and delivery countries early, on product or cart pages, not only at the last step. Keep the final summary readable. Do not replace the order button label with a softer phrase such as Continue or Complete.",
      ],
    },
    {
      heading: "Consumer dispute resolution notice",
      body: [
        "One more notice catches many foreign businesses. Under [section 36 of the Consumer Dispute Resolution Act](https://www.gesetze-im-internet.de/vsbg/__36.html) (VSBG), a business with a website or standard terms must tell consumers whether it is willing or obliged to take part in dispute resolution before a consumer arbitration body. The notice goes on the website or with the terms.",
        "The first part of that duty does not apply to a business that employed ten or fewer people on 31 December of the previous year. If you commit to or must use an arbitration body, you must name it, with its address and website. Ask your lawyer whether this applies to you and where the wording should sit, usually in the terms or near the Impressum.",
      ],
    },
    {
      heading: "Accessibility for German shoppers",
      body: [
        "Online shops in Germany also fall under the European Accessibility Act, which covers e-commerce services across the EU. Under [Article 31 of Directive 2019/882](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882), EU countries apply its rules from 28 June 2025. Microenterprises that provide services, meaning those with fewer than 10 staff and no more than 2 million euros in annual turnover or balance sheet, are exempt.",
        "Germany writes these rules into its own national law, so ask your lawyer which parts apply to your shop. Whatever the answer, build the basics into the design from the start. Check colour contrast, make every step of the checkout work with a keyboard, label every form field and keep a clear heading order. These fixes cost little during a build and a lot after launch.",
      ],
    },
    {
      heading: "Write for German readers, not for a translation tool",
      body: [
        "Legal pages build the base. The rest of the trust comes from the copy and the layout. A site that reads like a machine translation undercuts the care you put into the Impressum.",
      ],
      bullets: [
        "Have a native German writer write or edit every page, including buttons, error messages and emails.",
        "Decide whether you address visitors with the formal Sie or the informal du, and keep it the same everywhere.",
        "Test layouts with real German copy. German often uses long compound words, so check buttons, menus and headings for overflow on small screens.",
        "Set the page language to German in the code, so browsers and screen readers handle the text correctly.",
        "Use German formats for prices, dates and phone numbers, with the euro sign and a German contact option.",
        "If you run both German and English versions, link them with hreflang tags so search engines show the right one.",
      ],
    },
    {
      heading: "The website design Germany checklist in one table",
      body: [
        "Use this table when you brief your designer and again before launch. The legal wording belongs to your lawyer. The placement and the build belong to your web team.",
      ],
      table: {
        caption: "Website design Germany checklist",
        headers: ["Element", "Where the rule comes from", "Design and build note"],
        rows: [
          ["Impressum", "§ 5 DDG", "Footer link on every page, plain text page, visible on mobile"],
          [
            "Privacy notice (Datenschutz)",
            "GDPR Article 13",
            "Footer link next to the Impressum, updated for every tool the site uses",
          ],
          [
            "Cookie consent",
            "§ 25 TDDDG and the Planet49 ruling",
            "Equal accept and reject, no pre-ticked boxes, nothing optional before consent",
          ],
          [
            "Payment methods and delivery limits",
            "§ 312j(1) BGB",
            "Shown no later than the start of the ordering process",
          ],
          [
            "Order button",
            "§ 312j(3) BGB",
            "Labelled zahlungspflichtig bestellen or an equally clear phrase",
          ],
          [
            "Dispute resolution notice",
            "§ 36 VSBG",
            "On the website or in the terms, unless the small business exemption applies",
          ],
          [
            "German copy",
            "Not a legal rule",
            "Native writer, consistent Sie or du, layouts tested with long words",
          ],
        ],
      },
    },
    {
      heading: "Where Pixel2Tech fits",
      body: [
        "Our [website development service](/services/website-development) covers design and build, and we plan the footer, consent setup and checkout layout around the countries you sell in. If your brand needs work before the site, our [branding and design service](/services/branding-and-design) covers the logo and visual system. For more on selling into other European markets, see our guide to [selling to customers in Spain and Italy](/blog/selling-spain-italy-website) and our [website project brief](/blog/website-project-brief-for-service-business) template.",
        "We do not write legal texts. Your Impressum, privacy notice and terms should come from a German lawyer or a trusted legal text service. [Contact us](/contact) when you have them, and we will build them into the design.",
      ],
    },
  ],
  faqs: [
    {
      q: "What should a website design Germany checklist include?",
      a: "It should include an Impressum under section 5 of the DDG, a privacy notice under GDPR Article 13 and cookie consent under section 25 of the TDDDG. Online shops also need payment and delivery information at the start of checkout and an order button labelled zahlungspflichtig bestellen or with equally clear words. Add native German copy on top.",
    },
    {
      q: "Is the Impressum still required after the TMG was replaced?",
      a: "Yes. The rule now sits in section 5 of the Digital Services Act Germany (DDG), which came into force on 14 May 2024. It used to be section 5 of the Telemedia Act. The list of required details is similar. Update any template or footer text that still cites the TMG, and check that every detail is current.",
    },
    {
      q: "Does a foreign business selling to Germany need an Impressum?",
      a: "Section 5 DDG applies to providers of business digital services usually offered for payment. Whether a business established outside Germany falls under it depends on where it is established and how it targets German customers. That is a legal question, so ask a German lawyer before launch. If in doubt, adding a complete Impressum costs little.",
    },
    {
      q: "Can the Impressum be on the contact page?",
      a: "It can sit on any page, as long as it is easy to recognise, directly reachable and always available, which is what section 5 DDG requires. A separate footer link labelled Impressum on every page is the common way to meet that. If you combine it with the contact page, make the label clear and test it on mobile.",
    },
    {
      q: "What wording must the order button use in a German online shop?",
      a: "Section 312j of the German Civil Code says an order button must be easy to read and labelled only with zahlungspflichtig bestellen or an equally clear phrase that shows the customer is agreeing to pay. If the shop fails this duty, the contract does not come about. Avoid soft labels such as Continue or Complete order.",
    },
  ],
  sources: [
    {
      label: "Gesetze im Internet: § 5 DDG, general information duties",
      href: "https://www.gesetze-im-internet.de/ddg/__5.html",
    },
    {
      label: "Gesetze im Internet: Digitale-Dienste-Gesetz, full text",
      href: "https://www.gesetze-im-internet.de/ddg/BJNR0950B0024.html",
    },
    {
      label: "Gesetze im Internet: § 33 DDG, fines",
      href: "https://www.gesetze-im-internet.de/ddg/__33.html",
    },
    {
      label: "Gesetze im Internet: § 25 TDDDG",
      href: "https://www.gesetze-im-internet.de/ttdsg/__25.html",
    },
    {
      label: "Gesetze im Internet: § 312j BGB",
      href: "https://www.gesetze-im-internet.de/bgb/__312j.html",
    },
    {
      label: "Gesetze im Internet: § 36 VSBG",
      href: "https://www.gesetze-im-internet.de/vsbg/__36.html",
    },
    {
      label: "EUR-Lex: Directive (EU) 2019/882 (European Accessibility Act)",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882",
    },
    {
      label: "EUR-Lex: Regulation (EU) 2016/679 (GDPR)",
      href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679",
    },
    {
      label: "Court of Justice of the EU: Press release 125/19, Planet49",
      href: "https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf",
    },
  ],
  internalLinks: [
    { label: "Website development service", to: "/services/website-development" },
    { label: "Website redesign services", to: "/website-redesign-services" },
    { label: "Branding and design service", to: "/services/branding-and-design" },
    { label: "Selling to Spain and Italy", to: "/blog/selling-spain-italy-website" },
    {
      label: "Website project brief",
      to: "/blog/website-project-brief-for-service-business",
    },
    { label: "Contact", to: "/contact" },
  ],
  cta: {
    title: "Build a site that is ready for German customers",
    body: "Send us your current site and your legal texts. We will plan the footer, consent setup and checkout for the German market and quote the build.",
  },
};

export default post;
