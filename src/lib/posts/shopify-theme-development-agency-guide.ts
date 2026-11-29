import type { PostBody } from "@/lib/blog-types";

const post: PostBody = {
  h1: "Hiring a Shopify Theme Development Agency: What to Ask and What You Get",
  metaTitle: "Shopify Theme Development Agency: What to Ask, What You Get",
  metaDescription:
    "Hiring a Shopify theme development agency? See the deliverables to expect, the questions to ask, how to compare proposals and what the contract should cover.",
  keywords: [
    "shopify theme development agency",
    "hire shopify theme developer",
    "shopify theme development services",
    "custom shopify theme agency",
    "shopify theme handover",
    "shopify theme proposal",
  ],
  disclosure:
    "Pixel2Tech is a studio in Lahore, Pakistan that works with clients worldwide, including the US, UK, Canada and the EU. We build Shopify themes, so we are one of the agencies a reader might hire. Shopify tool details below were checked on Shopify's own documentation in November 2026.",
  keyTakeaways: [
    "A Shopify theme development agency should hand over a theme your team can edit in the theme editor, with code in a GitHub repository your company owns.",
    "Ask who will build the theme, whether any work is subcontracted and who your day-to-day contact is.",
    "Give agencies access through Shopify collaborator accounts with a request code. Collaborators do not count toward your store's user limit.",
    "Compare proposals on the same brief, and read the assumptions and exclusions as closely as the price.",
    "In the UK a contractor usually keeps copyright unless the contract says otherwise, so put code ownership and the theme license in writing.",
  ],
  content: [
    {
      heading: "What does a Shopify theme development agency do?",
      definition:
        "A Shopify theme is the set of Liquid, JSON, CSS and JavaScript files that controls how your online store looks and what your team can edit in the theme editor.",
      body: [
        "A Shopify theme development agency designs, builds or extends your store's theme, then hands it over in a form your team can run. A good one gives you sections you can edit without a developer, code stored in a repository you own, and a written record of what was built and tested. You pay for a team, a process and a handover, not only for the code.",
        "This guide is about hiring. If you have not yet decided whether to customize a theme or build a custom one, read our guide on [Shopify theme customization vs a custom theme](/blog/shopify-theme-customization-vs-custom-theme) first. For hourly rates and pricing models, see our post on [Shopify developer rates](/blog/shopify-developer-rates).",
      ],
    },
    {
      heading: "Should you hire an agency or a solo developer?",
      body: [
        "A solo developer can be a good fit for a small, clear change, such as a new section or a fix on one template. An agency suits work that needs design, development, testing and project management together, or a launch date you cannot move.",
        "The bigger the theme project, the more the extra roles matter. A designer who knows how Shopify sections work saves rework later. A tester who checks every template on a phone finds problems before your customers do. A project manager keeps feedback in one place, so the build does not stall while people wait for answers.",
      ],
    },
    {
      heading: "What should you get at the end of a theme project?",
      body: [
        "Agree the deliverables before the project starts and write them into the contract. The table lists what to ask for and how to check each item yourself.",
      ],
      table: {
        caption: "Deliverables to expect from a Shopify theme project",
        headers: ["Deliverable", "What it is", "How to check it"],
        rows: [
          [
            "Theme code in GitHub",
            "The full theme in a repository under your company's account",
            "Shopify's GitHub integration can connect a branch to a theme in your admin",
          ],
          [
            "Editable sections and blocks",
            "Content modules your team can add, remove and reorder",
            "Open the theme editor and rebuild one page yourself",
          ],
          [
            "Theme settings",
            "Colors, fonts and other global choices stored in the config files",
            "Change a brand color in the editor and check it updates everywhere",
          ],
          [
            "Translation files",
            "Theme text kept in the locales folder, not typed into templates",
            "Ask where a button label lives and how to change it",
          ],
          [
            "Theme Check results",
            "Output from Shopify's linter for Liquid and JSON",
            "Ask for the report and what was done about each warning",
          ],
          [
            "Test notes",
            "The devices, browsers and templates tested before launch",
            "Compare the list with the pages your customers use most",
          ],
          [
            "Editor guide",
            "Short instructions or videos for your team",
            "Have a team member follow it without help",
          ],
        ],
      },
    },
    {
      heading: "Which Shopify tools should the agency use?",
      body: [
        "You do not need to be a developer to ask about tools, and the answers tell you a lot about how the agency works.",
        "Shopify's GitHub integration keeps a theme in your admin in sync with a branch in GitHub. When the branch changes, the theme updates, and edits made in the theme editor or code editor are committed back to the branch. Only branches that follow Shopify's default theme folder structure can be connected. A team that works this way gives you a full history of every change.",
        "Theme Check is Shopify's open source linter for themes. It finds syntax errors, missing templates, unused variables and snippets, unknown or deprecated tags and some performance issues. It can run in a code editor, through Shopify CLI or in an automated check on each change.",
      ],
      bullets: [
        "Work should happen on an unpublished theme connected to GitHub, never on the live theme.",
        "Theme Check should run on every change, with a note on how each warning was handled.",
        "Sections, blocks and settings should let your team edit pages without code.",
        "Theme text should sit in translation files, which matters if you sell in more than one language.",
      ],
    },
    {
      heading: "How does a theme project usually run?",
      body: [
        "Agencies name their stages differently, but most theme projects pass through the same steps. Knowing them helps you plan your own team's time, because each stage needs something from you.",
      ],
      subsections: [
        {
          heading: "Discovery and scope",
          body: [
            "The agency reviews your current store, apps, analytics and goals, then writes down the templates, sections and integrations in scope. Your job is to bring examples of stores you like, a list of what annoys your team in the current theme and the person who will sign off decisions.",
          ],
        },
        {
          heading: "Design",
          body: [
            "Designers draw the key templates, usually the home page, a collection page, a product page and the cart, for desktop and mobile. Good designs show which parts are sections your team can move and which settings they can change. Review them on a phone as well as a laptop, at the size your customers use.",
          ],
        },
        {
          heading: "Build, test and launch",
          body: [
            "Developers build on an unpublished theme with your real products, so you can review pages as they take shape. Testing covers templates, devices, apps and checkout flows. At launch the agency publishes the new theme, checks redirects and tracking, and keeps the old theme as a backup in your theme library.",
          ],
        },
      ],
    },
    {
      heading: "Questions to ask a Shopify theme development agency",
      body: [
        "Ask every agency the same questions, in writing, and keep the answers next to the proposal. These questions focus on how the agency itself works, so they add to the technical questions in our other guides.",
      ],
      subsections: [
        {
          heading: "About the team",
          body: [
            "You want to know who does the work and who you talk to when something goes wrong.",
          ],
          bullets: [
            "Who will design and build our theme, and are they employees or subcontractors?",
            "Who is our day-to-day contact, and what hours do they work in our time zone?",
            "How many projects will this team run at the same time as ours?",
            "Can we see two live stores this team built, and talk to one of those clients?",
          ],
        },
        {
          heading: "About the process",
          body: ["You want a process that keeps feedback in one place and shows progress early."],
          bullets: [
            "How many design rounds are included, and what counts as a new request?",
            "When will we first see the theme running on our own products?",
            "How do you collect feedback, and who on our side signs off each stage?",
            "What happens if launch slips because we are late with content?",
          ],
        },
        {
          heading: "About after launch",
          body: [
            "Most problems show up in the weeks after launch, so agree support before you start.",
          ],
          bullets: [
            "How long do you fix bugs for free after launch, and what counts as a bug?",
            "What does ongoing support cost, and how fast do you respond?",
            "How will you hand over if we later move the work to another team?",
          ],
        },
      ],
    },
    {
      heading: "What should your team prepare before the project starts?",
      body: [
        "Agencies move faster when the client side is ready. A theme project often slows down while someone waits for content, a decision or access, so sort these out before the first call.",
      ],
      bullets: [
        "One person who gives feedback and signs off each stage for your company.",
        "Final product data, photos and copy for the pages in scope, or a date when they will be ready.",
        "A list of the apps you use, with a note on which ones show anything on the storefront.",
        "Your brand guidelines, fonts and any paid theme license you already own.",
        "Access to analytics, so the agency can see which pages and devices your customers use.",
        "A GitHub account for your company, ready for the theme repository.",
      ],
    },
    {
      heading: "How should you give the agency access to your store?",
      body: [
        "Never share your own login. Shopify collaborator accounts are built for this. Collaborators are Shopify Partners you allow into your store, and Shopify says they do not count toward your store's user limit.",
        "You give the agency a request code, and only a Partner with that code can send a request. You choose the permissions, and you can remove the collaborator at any time. Generating a new code stops old codes from working. Give the agency only the permissions the project needs, and review them when the project ends.",
      ],
    },
    {
      heading: "How do you compare agency proposals?",
      body: [
        "Send every agency the same brief, with your theme name or design files, the templates in scope, the apps you use and your launch date. Proposals built on the same brief can be compared line by line.",
        "The price is only one line. Two proposals at a similar price can describe very different projects, so read the assumptions and exclusions closely. That is where you find out what is not included.",
      ],
      bullets: [
        "A list of templates and sections in scope, with anything left out named plainly.",
        "The number of design and revision rounds, and how extra rounds are billed.",
        "Who provides content, product photos and translations.",
        "Which apps they will set up, and which they assume are already working.",
        "Payment milestones tied to clear deliverables, not to dates alone.",
        "The support period after launch and what it covers.",
      ],
      callout: {
        title: "Watch for vague scope",
        body: 'A line such as "custom theme development" with no list of templates gives you nothing to hold the project to. Ask for the list. A good agency will be glad to write it, because it protects them too.',
      },
    },
    {
      heading: "What should the contract cover?",
      body: [
        "In the UK, the Intellectual Property Office says a contractor will usually keep copyright in the work they produce unless a contract says otherwise. Put an assignment of the theme code to your company in the contract, and make sure the agency has rights from any subcontractor it uses.",
        "If the project starts from a paid theme, buy the license on your own store. The repository should live in your company's GitHub account, with the agency added as a collaborator, so the code stays with you when the project ends. Our [website ownership checklist](/blog/website-ownership-checklist) lists the other accounts to keep in your name.",
      ],
      subsections: [
        {
          heading: "Where Pixel2Tech fits",
          body: [
            "We design and build Shopify themes and hand them over in a GitHub repository you own, with an editor guide for your team. See our [Shopify development agency](/shopify-development-agency) page and our [WordPress and Shopify service](/services/wordpress-and-shopify). Agencies that resell theme work can read about our [white-label web development](/white-label-web-development), or [contact us](/contact) with your brief.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What does a Shopify theme development agency deliver?",
      a: "Ask for the theme code in a GitHub repository your company owns, sections and blocks your team can edit in the theme editor, global settings for colors and fonts, theme text in translation files, Theme Check results, test notes and a short editor guide. Write these into the contract, so the handover is part of the project and not an extra.",
    },
    {
      q: "Is it safe to give an agency access to my Shopify store?",
      a: "Yes, if you use a collaborator account rather than your own login. You give the agency a request code, choose the permissions it needs and remove access when the work ends. Shopify says collaborators do not count toward your store's user limit. Generate a new request code after the project, so old codes stop working.",
    },
    {
      q: "Who owns the theme code an agency builds?",
      a: "Only you, if the contract says so. In the UK, the Intellectual Property Office says a contractor usually keeps copyright unless there is an agreement to the contrary. Include a written assignment of the theme code, check that subcontractors assign their rights to the agency, and keep the repository and any paid theme license in your company's name.",
    },
    {
      q: "Why should an agency use the Shopify GitHub integration?",
      a: "It keeps the theme in your admin in sync with a branch in GitHub. Changes pushed to the branch update the theme, and edits made in the theme editor are committed back to the branch. You get a full history of every change, and another developer can pick up the work later without guessing what was done.",
    },
    {
      q: "How do I compare quotes from Shopify theme agencies?",
      a: "Send every agency the same brief, then compare the scope line by line. Check the templates and sections included, the number of design rounds, who supplies content and translations, the payment milestones and the support period after launch. Read the assumptions and exclusions closely, because that is where two similar prices often turn out to describe different projects.",
    },
  ],
  sources: [
    {
      label: "Shopify developer docs: Theme architecture",
      href: "https://shopify.dev/docs/storefronts/themes/architecture",
    },
    {
      label: "Shopify developer docs: Shopify GitHub integration for themes",
      href: "https://shopify.dev/docs/storefronts/themes/tools/github",
    },
    {
      label: "Shopify developer docs: Theme Check",
      href: "https://shopify.dev/docs/storefronts/themes/tools/theme-check",
    },
    {
      label: "Shopify Help Center: Collaborator accounts",
      href: "https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts",
    },
    {
      label: "UK Intellectual Property Office: Ownership of copyright works",
      href: "https://www.gov.uk/guidance/ownership-of-copyright-works",
    },
  ],
  internalLinks: [
    { label: "Shopify development agency", to: "/shopify-development-agency" },
    { label: "WordPress and Shopify service", to: "/services/wordpress-and-shopify" },
    {
      label: "Shopify theme customization vs custom theme",
      to: "/blog/shopify-theme-customization-vs-custom-theme",
    },
    { label: "Shopify developer rates", to: "/blog/shopify-developer-rates" },
    { label: "Website ownership checklist", to: "/blog/website-ownership-checklist" },
    { label: "White-label web development", to: "/white-label-web-development" },
  ],
  cta: {
    title: "Send us your theme brief",
    body: "Share your design files or current theme, the templates you need and your launch date. We will reply with a scoped proposal that lists deliverables, assumptions and the support period.",
  },
};

export default post;
