import affinityVideo1 from "@/assets/affinity-video-1.mp4.asset.json";
import affinityVideo2 from "@/assets/affinity-video-2.mp4.asset.json";
import affinityVideo3 from "@/assets/affinity-video-3.mp4.asset.json";
import affinityVideo4 from "@/assets/affinity-video-4.mp4.asset.json";
import madluvvVideo1 from "@/assets/madluvv-video-1.mp4.asset.json";
import madluvvVideo2 from "@/assets/madluvv-video-2.mp4.asset.json";
import madluvvVideo3 from "@/assets/madluvv-video-3.mp4.asset.json";
import madluvvVideo4 from "@/assets/madluvv-video-4.mp4.asset.json";
import madluvvVideo5 from "@/assets/madluvv-video-5.mp4.asset.json";
import madluvvVideo6 from "@/assets/madluvv-video-6.mp4.asset.json";
import madluvvVideo8 from "@/assets/madluvv-video-8.mp4.asset.json";
import madluvvVideo9 from "@/assets/madluvv-video-9.mp4.asset.json";
import madluvvVideo10 from "@/assets/madluvv-video-10.mp4.asset.json";
import madluvvVideo11 from "@/assets/madluvv-video-11.mp4.asset.json";
import madluvvVideo12 from "@/assets/madluvv-video-12.mp4.asset.json";
import madluvvVideo13 from "@/assets/madluvv-video-13.mp4.asset.json";
import madluvvVideo14 from "@/assets/madluvv-video-14.mp4.asset.json";
import videoHost from "@/lib/portfolio-video-host.json";
import { videoId } from "@/lib/video-sharing";

/**
 * These files live in public/media of the pinned repo commit, so they are
 * served by jsDelivr and left out of the deployment (see
 * scripts/prepare-deploy-media.mjs).
 */
const CDN_ROOT = videoHost.cdn.baseUrl.replace(/\/portfolio$/, "");
const cdn = (url: string) => `${CDN_ROOT}${url}`;
// Watch-page IDs hash the original /media URL, so links made before the move
// keep working.
const idOf = (url: string) => videoId({ src: url });

type ProjectVideo = {
  src: string;
  id: string;
  title: string;
  uploadDate: string;
};

export const PROJECT_VIDEOS: Record<string, ProjectVideo[]> = {
  "affinity-law-social-media-ad-creatives": [
    {
      src: cdn(affinityVideo1.url),
      id: idOf(affinityVideo1.url),
      title: "He accepted the first offer and couldn't go back",
      uploadDate: affinityVideo1.created_at,
    },
    {
      src: cdn(affinityVideo2.url),
      id: idOf(affinityVideo2.url),
      title: "Partly at fault? You may still have a claim",
      uploadDate: affinityVideo2.created_at,
    },
    {
      src: cdn(affinityVideo3.url),
      id: idOf(affinityVideo3.url),
      title: "Insurance companies check your social media",
      uploadDate: affinityVideo3.created_at,
    },
    {
      src: cdn(affinityVideo4.url),
      id: idOf(affinityVideo4.url),
      title: "What to expect after hiring a lawyer",
      uploadDate: affinityVideo4.created_at,
    },
  ],
  "madluvv-social-media-meta-ads": [
    {
      src: cdn(madluvvVideo1.url),
      id: idOf(madluvvVideo1.url),
      title: "Creator review: new favourite eyebrow product",
      uploadDate: madluvvVideo1.created_at,
    },
    {
      src: cdn(madluvvVideo2.url),
      id: idOf(madluvvVideo2.url),
      title: "Mother's Day PSA",
      uploadDate: madluvvVideo2.created_at,
    },
    {
      src: cdn(madluvvVideo3.url),
      id: idOf(madluvvVideo3.url),
      title: "Beach day approved: waterproof brows",
      uploadDate: madluvvVideo3.created_at,
    },
    {
      src: cdn(madluvvVideo4.url),
      id: idOf(madluvvVideo4.url),
      title: "Brow Stamp Kit: easier than you expect",
      uploadDate: madluvvVideo4.created_at,
    },
    {
      src: cdn(madluvvVideo5.url),
      id: idOf(madluvvVideo5.url),
      title: "Simple brow routine with Laminate Me gel",
      uploadDate: madluvvVideo5.created_at,
    },
    {
      src: cdn(madluvvVideo6.url),
      id: idOf(madluvvVideo6.url),
      title: "Set Me Setting Spray for melting makeup",
      uploadDate: madluvvVideo6.created_at,
    },
    {
      src: cdn(madluvvVideo8.url),
      id: idOf(madluvvVideo8.url),
      title: "The science behind perfectly shaped brows",
      uploadDate: madluvvVideo8.created_at,
    },
    {
      src: cdn(madluvvVideo9.url),
      id: idOf(madluvvVideo9.url),
      title: "Clean stencil, clean brows",
      uploadDate: madluvvVideo9.created_at,
    },
    {
      src: cdn(madluvvVideo10.url),
      id: idOf(madluvvVideo10.url),
      title: "Brow Stamp ASMR moment",
      uploadDate: madluvvVideo10.created_at,
    },
    {
      src: cdn(madluvvVideo11.url),
      id: idOf(madluvvVideo11.url),
      title: "Celebrating Social Media Day with the community",
      uploadDate: madluvvVideo11.created_at,
    },
    {
      src: cdn(madluvvVideo12.url),
      id: idOf(madluvvVideo12.url),
      title: "The life-changing eyeliner hack",
      uploadDate: madluvvVideo12.created_at,
    },
    {
      src: cdn(madluvvVideo13.url),
      id: idOf(madluvvVideo13.url),
      title: "How to actually romanticise your life",
      uploadDate: madluvvVideo13.created_at,
    },
    {
      src: cdn(madluvvVideo14.url),
      id: idOf(madluvvVideo14.url),
      title: "Which brow shape is your favourite?",
      uploadDate: madluvvVideo14.created_at,
    },
  ],
};
