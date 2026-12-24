import { createFileRoute } from "@tanstack/react-router";
import { BusinessLanding } from "@/components/business-landing";
import { ComparisonTable } from "@/components/comparison-table";
import { ContentGrid, ProjectNextStep } from "@/components/content-blocks";
import { faqJsonLd, type FaqItem } from "@/components/faq";
import { LandingFaq, LandingLinks } from "@/components/landing-extras";
import { businessHead } from "@/lib/page-seo";
import { WORK } from "@/lib/portfolio-data";

const PATH = "/outsource-video-editing";
const VIDEO_COLLECTIONS = Object.values(WORK["Video Editing"]).flat();
const videoCount = VIDEO_COLLECTIONS.reduce((sum, item) => sum + (item.videos?.length ?? 0), 0);

const FAQS: FaqItem[] = [
  {
    q: "What does it mean to outsource video editing?",
    a: "You send your footage to an outside editing team instead of editing in-house or hiring a full-time editor. You keep control of the brief, the style and the approvals; the team edits, applies your notes and delivers finished files.",
  },
  {
    q: "Do you offer white label video editing for agencies?",
    a: "Yes. Agencies send footage and a brief, and we deliver finished edits that the agency presents to its client as its own work. By default we work only with your team and never contact your client unless you ask us to.",
  },
  {
    q: "What kinds of videos can we outsource?",
    a: "Short-form reels, TikToks and Shorts, YouTube videos, podcasts, talking-head content, wedding films, explainer animations and paid ad creative. Our portfolio shows examples of each in their own collections.",
  },
  {
    q: "How do we send footage and feedback?",
    a: "Footage comes through a shared drive or transfer link, with a short brief and a style reference. Feedback is timestamped notes on each cut. We agree the review rounds and delivery formats in the quote, so there is no guesswork at handover.",
  },
  {
    q: "Can we outsource a regular monthly volume?",
    a: "Yes. For ongoing content we agree a monthly volume, the formats, and how footage and notes arrive. One-off projects such as a launch video, a wedding film or an ad set are quoted separately with their own scope.",
  },
  {
    q: "How is outsourced video editing priced?",
    a: "Every project or monthly volume gets a fixed quote in writing. Price depends on the number and length of videos, short-form or long-form, versions per video, and captions, motion graphics or sound work.",
  },
  {
    q: "Is this a video editing subscription service?",
    a: "Not an unlimited-requests subscription. Regular editing runs as a monthly retainer with an agreed volume of videos, formats and review rounds, quoted in writing. Retainers run for any minimum term stated in the proposal and then month to month until either side cancels with 30 days' written notice.",
  },
  {
    q: "Is outsourcing video editing better than hiring an editor?",
    a: "It depends on your volume. A full-time editor makes sense when there is enough work every week to keep one person busy. Outsourcing suits teams whose volume goes up and down, or who need several formats, such as long-form, short clips and ads, without hiring for each skill.",
  },
  {
    q: "How long does it take to get an edited video back?",
    a: "It depends on the length of the video, how many there are and how complex the edit is. We agree the turnaround and the deadline in the written quote, in your time zone, before editing starts. Footage sent at the end of a US workday can come back as a cut before your team logs on, because we work several hours ahead.",
  },
  {
    q: "Who owns the footage and the finished edits?",
    a: "You do. Your footage stays yours, and the finished edits are delivered for you to publish or hand to your client. Ownership, revision rounds and music licensing are agreed in writing in the quote, before editing starts, so there is no dispute at handover.",
  },
];

export const Route = createFileRoute("/outsource-video-editing")({
  head: () => {
    const head = businessHead(
      PATH,
      "Outsource Video Editing Services for Agencies",
      "Outsource video editing for YouTube, podcasts, reels and wedding films. Send your footage, agree the brief and get a fixed quote from Pixel2Tech.",
    );
    return { ...head, scripts: [...head.scripts, faqJsonLd(FAQS)] };
  },
  component: OutsourceVideoEditing,
});

function OutsourceVideoEditing() {
  return (
    <BusinessLanding
      eyebrow="Outsource video editing"
      title="Outsource video editing for your agency, channel or studio"
      intro={`Quick answer: Outsourcing video editing typically costs $31–$327 per finished video on productised services, or $500–$1,500 per YouTube video from a freelancer — and $1,500–$10,000 a month on retainer. Pixel2Tech quotes every project at a fixed price in writing after a free scoping call, so you know the full cost before editing starts. Pixel2Tech is a video editing studio in Lahore, Pakistan that businesses worldwide, including the US, UK, Canada and the EU, outsource editing to. Send your footage and get finished edits back: reels, YouTube videos, podcasts, wedding films and ad creative, cut for the platform each one runs on. Our portfolio has ${videoCount} edited videos across ${VIDEO_COLLECTIONS.length} collections, and we also edit white label for agencies.`}
      capabilities={[
        {
          title: "Short-form and social",
          body: "Reels, TikToks and Shorts with hooks, captions and pacing made for vertical feeds.",
        },
        {
          title: "YouTube and podcasts",
          body: "Long-form edits with color, sound cleanup and chapters, plus short clips cut from each episode.",
        },
        {
          title: "Wedding and event films",
          body: "Highlight films, ceremony edits and vertical reels for videographers and couples.",
        },
        {
          title: "Ad creative",
          body: "Video ads in several hooks and aspect ratios, ready to test on Meta, TikTok and YouTube.",
        },
      ]}
      projects={[
        "short-form-social-media-videos",
        "long-form-video-and-podcast-production",
        "wedding-video-and-reel-editing",
        "vip-talking-head-videos",
        "performance-marketing-video-ads",
        "animated-explainer-videos",
      ]}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <ComparisonTable
          heading="What does outsourced video editing cost?"
          intro="Market ranges from published 2026 fee guides — what other editors charge, not our price list. Pixel2Tech quotes every project at a fixed price in writing."
          columns={["Typical market range", "What drives it"]}
          rows={[
            {
              label: "Short-form video (Reels, Shorts, TikTok)",
              values: [
                "$31–$94 per finished video on productised services; $25–$175 from a freelancer",
                "Length, captions, hooks and how many versions you need",
              ],
            },
            {
              label: "Long-form video (YouTube, podcast)",
              values: [
                "$81–$327 per video on productised services; $500–$1,500 from a freelancer",
                "Running time, effects, chapters and revision rounds",
              ],
            },
            {
              label: "Monthly retainer (regular volume)",
              values: [
                "$1,500–$10,000 a month for 4–20 videos",
                "Volume, formats, turnaround and how many editors are on the account",
              ],
            },
          ]}
          footnote="Ranges from Increditors' published 2026 fee guides; fees read 24 October 2026. Pixel2Tech publishes no price list — every project gets a fixed written quote after a free scoping call."
        />
        <ContentGrid
          heading="What should an outsourced video editing brief include?"
          intro="A useful handover defines the edit before production starts. Send these details with your footage so we can quote the work and check what is missing."
          items={[
            {
              title: "Footage and references",
              body: "Share organised camera and audio files, a sample edit and any brand assets. Flag missing shots, shaky footage or sound problems so their effect on the edit can be discussed first.",
            },
            {
              title: "Deliverables and versions",
              body: "List the long-form videos, short clips, captions and aspect ratios you need. Agree whether editable project files, music licensing or thumbnails are included in the quote.",
            },
            {
              title: "Review and approval",
              body: "Name the person approving the edit, the deadline and the revision rounds. Use one set of timestamped notes and confirm who may access footage or contact the end client.",
            },
          ]}
        />
        <ContentGrid
          heading="Who uses our video editing outsourcing"
          items={[
            {
              title: "Marketing and creative agencies",
              body: "White label editing for client campaigns and social content, delivered for your team to present under your agency's name.",
            },
            {
              title: "Creators and personal brands",
              body: "A steady flow of YouTube videos and short clips, edited to your style, so you can spend your time recording.",
            },
            {
              title: "Videographers and brands",
              body: "Extra editing capacity for busy seasons, launches and ad testing, without hiring a full-time editor.",
            },
          ]}
        />
        <ContentGrid
          heading="How outsourced video editing works"
          numbered
          items={[
            {
              title: "Send footage and a brief",
              body: "Share the footage, the formats you need, a style reference and the deadline. Agencies tell us how they want us to appear to their client.",
            },
            {
              title: "Fixed quote",
              body: "We list the videos, versions, review rounds and delivery formats with a written quote. Work starts once it is agreed.",
            },
            {
              title: "Edit, review, deliver",
              body: "You send timestamped notes on each cut. We make the agreed changes and deliver final files ready to publish or hand to your client.",
            },
          ]}
        />
        <LandingFaq heading="Outsourced video editing questions" items={FAQS} />
        <LandingLinks
          heading="Plan your editing"
          links={[
            {
              href: "/wedding-video-editing-services",
              title: "Wedding video editing",
              desc: "Wedding films and reels for videographers and couples.",
            },
            {
              href: "/blog/how-to-outsource-video-editing",
              title: "Outsourcing to an offshore team",
              desc: "Footage, approvals, time zones and handover with an offshore editor.",
            },
            {
              href: "/blog/video-editing-handover-checklist",
              title: "Video handover checklist",
              desc: "The files and formats to ask for at delivery.",
            },
            {
              href: "/blog/white-label-creative-for-agencies",
              title: "White label design and video",
              desc: "Adding creative capacity under your agency's name.",
            },
            {
              href: "/white-label-agency",
              title: "Everything we do for agencies",
              desc: "Website, store, design and video production for agency teams.",
            },
            {
              href: "/services/video-editing-and-ads",
              title: "Video editing services",
              desc: "Reels, YouTube, brand videos and ad creative for US brands.",
            },
          ]}
        />
        <ProjectNextStep
          title="Ready to hand off your editing?"
          body="Tell us what you film, how many videos you need and the formats. We will review a sample of the footage and send a fixed quote."
          source="outsource-video-next-step"
          label="Get an editing quote"
        />
      </div>
    </BusinessLanding>
  );
}
