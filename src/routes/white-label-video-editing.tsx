import { createFileRoute } from "@tanstack/react-router";
import { BusinessLanding } from "@/components/business-landing";
import { ContentGrid, ProjectNextStep } from "@/components/content-blocks";
import { faqJsonLd, type FaqItem } from "@/components/faq";
import { LandingFaq, LandingLinks } from "@/components/landing-extras";
import { businessHead } from "@/lib/page-seo";

const PATH = "/white-label-video-editing";

const FAQS: FaqItem[] = [
  {
    q: "What is white label video editing?",
    a: "White label video editing means an outside studio edits videos that your agency delivers to its clients under your own name. You keep the client relationship, the brief and the billing; the editing partner does the agreed edit work behind the scenes, with no credit and no contact with your client unless you ask for it.",
  },
  {
    q: "Will you contact our clients?",
    a: "Only if you want us to. By default your team runs client calls and approvals and we work through your project manager. Before the first project starts we agree who talks to whom, so nobody is surprised.",
  },
  {
    q: "Which types of video do you edit under white label?",
    a: "The formats in our published portfolio: wedding films and reels, UGC video ads, performance marketing creatives, long-form YouTube and cash-cow channel videos, podcast production, talking-head videos, short-form social video and animated explainers — 134 published videos across 11 collections.",
  },
  {
    q: "How do you price white label video editing?",
    a: "Each project or monthly volume gets a fixed quote in writing after we review the footage volume, the formats and the turnaround you need. Changes outside the agreed scope are quoted before we start them. We do not publish a price list, because a wedding film and a month of short-form content are too different for one to be accurate.",
  },
  {
    q: "Can we see work you have done for other agencies?",
    a: "Our video portfolio is public and shows the formats and quality level we deliver. White label work itself is never credited to us — that is the point of the arrangement — and if your agreement with your client limits where work can be shown, tell us before we start.",
  },
  {
    q: "Which editing tools do you work in?",
    a: "Adobe Premiere Pro and After Effects for most editing and motion work, DaVinci Resolve where a project is built in it, and CapCut for platform-native short-form. If your agency needs the project files handed over in a specific tool, agree it in the scope before the first edit.",
  },
  {
    q: "How do revisions and turnaround work?",
    a: "The scope names the turnaround per format and the review rounds included. Your reviewer collects feedback at the agreed checkpoints — timecoded comments work best — and we make the scoped changes and hand over the finished files, plus project files if they are in the scope.",
  },
  {
    q: "Do you sign NDAs and keep client footage confidential?",
    a: "Yes. If you need an NDA or other terms before sharing footage, send them with the brief so they can be agreed before work starts. Client footage is used only for the agreed project, and access is removed at handover.",
  },
];

export const Route = createFileRoute("/white-label-video-editing")({
  head: () => {
    const head = businessHead(
      PATH,
      "White Label Video Editing for Agencies",
      "White label video editing for agencies: wedding films, UGC ads, explainers, podcasts and social video under your name. 134 published portfolio videos across 11 collections.",
    );
    return { ...head, scripts: [...head.scripts, faqJsonLd(FAQS)] };
  },
  component: WhiteLabelVideoEditing,
});

function WhiteLabelVideoEditing() {
  return (
    <BusinessLanding
      eyebrow="White label video editing"
      title="White label video editing for agencies"
      intro="Pixel2Tech is a Lahore-based video studio and a white-label partner for agencies: we edit wedding films, UGC ads, explainers, podcasts and social video that your agency delivers under its own name. Our published video portfolio spans 11 collections and 134 videos, produced for brands and agency clients in the US, UK, Canada, Australia, Europe and the Gulf."
      capabilities={[
        {
          title: "White label wedding video editing",
          body: "Full wedding films, highlight reels and social cuts from your raw footage, edited to your studio's style and delivered under your name.",
        },
        {
          title: "White label UGC and ad editing",
          body: "UGC video ads and performance marketing creatives: hooks, captions, variants for testing and platform-ready exports for Meta, TikTok and YouTube.",
        },
        {
          title: "White label long-form and podcast editing",
          body: "YouTube long-form, cash-cow channel videos, talking-head content and full podcast production — cleanup, multicam, chapters and audiograms.",
        },
        {
          title: "White label short-form and animation",
          body: "Reels, Shorts and TikTok edits at volume, plus animated explainer videos scripted and produced to your client's brief.",
        },
      ]}
      projects={[
        "wedding-video-and-reel-editing",
        "ugc-video-ads",
        "performance-marketing-video-ads",
        "cash-cow-youtube-videos",
        "animated-explainer-videos",
        "short-form-social-media-videos",
      ]}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <ContentGrid
          heading="Editing only, or editing plus creative: what do you need?"
          intro="Keep one clear owner for the client relationship and a written production scope. The right handover depends on whether your agency needs pure editing capacity, creative support, or a standing video team."
          items={[
            {
              title: "Editing from your footage and brief",
              body: "Send the raw footage, the brief and the references. We edit to your style guide, caption and export to the agreed specs, and hand back finished files your team can deliver as its own.",
            },
            {
              title: "Editing plus creative support",
              body: "Add hooks, concepts and variants: ad angles, opening hooks and cutdowns designed for testing, agreed with your creative lead before production starts.",
            },
            {
              title: "A standing volume arrangement",
              body: "For channels and calendars that never stop: a monthly volume of edits with agreed turnaround per format, review checkpoints and cover when volume spikes, such as wedding season.",
            },
          ]}
        />
        <ContentGrid
          heading="Your agency stays in front"
          intro="White label only works when your client never has to think about who edited the video. This is how we keep it that way."
          items={[
            {
              title: "Your name on the work",
              body: "Deliverables, review links and handover notes are prepared for your agency to present to your client as its own work. Nothing carries our name or credit.",
            },
            {
              title: "One point of contact",
              body: "We work through the person you choose, usually your project manager, and send updates on the schedule you set.",
            },
            {
              title: "Confidentiality agreed first",
              body: "If you need an NDA or other terms before sharing footage, send them with the brief so they can be agreed before work starts.",
            },
          ]}
        />
        <ContentGrid
          heading="How a white label video project runs"
          numbered
          items={[
            {
              title: "Send the brief and footage",
              body: "Share the format, footage, references, style guide, delivery specs and deadline, and how client approvals work on your side.",
            },
            {
              title: "Scope and fixed quote",
              body: "We list deliverables, formats, review rounds and a written quote. Work starts once the scope is agreed and the footage is with us.",
            },
            {
              title: "Edit, review, hand over",
              body: "Your reviewer collects feedback at the agreed checkpoints. We make the scoped changes, run final checks and hand over the finished files, plus project files if they are in the scope.",
            },
          ]}
        />
        <LandingFaq heading="White label video editing questions" items={FAQS} />
        <LandingLinks
          heading="More for agencies"
          links={[
            {
              href: "/blog/white-label-creative-for-agencies",
              title: "White label design and video",
              desc: "Adding design, social and video capacity under your agency name.",
            },
            {
              href: "/blog/hire-video-editor",
              title: "How to hire a video editor",
              desc: "Costs, routes and the test edit — for agencies and brands alike.",
            },
            {
              href: "/blog/video-editing-cost",
              title: "Video editing cost",
              desc: "Per-video, per-minute and monthly market prices for editing.",
            },
            {
              href: "/white-label-web-development",
              title: "White label web development",
              desc: "Shopify, WordPress and custom builds under your agency name.",
            },
            {
              href: "/white-label-agency",
              title: "Everything we do for agencies",
              desc: "Website, store, design and video production for agency teams.",
            },
            {
              href: "/services/video-editing-and-ads",
              title: "Video editing and ads services",
              desc: "Editing, UGC and performance creative as a direct service.",
            },
            {
              href: "/portfolio/ugc-video-ads",
              title: "UGC video ads we have edited",
              desc: "Published UGC ad work from our video portfolio.",
            },
          ]}
        />
        <ProjectNextStep
          title="Have footage that needs an editing partner?"
          body="Send the format, the footage volume and the deadline. We will review the requirements, flag missing inputs and come back with a fixed quote your agency can plan around."
          source="white-label-video-next-step"
          label="Discuss an agency brief"
        />
      </div>
    </BusinessLanding>
  );
}
