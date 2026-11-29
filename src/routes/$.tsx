import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { classifyLegacyPath } from "@/lib/legacy-urls";
import { getWatchVideo, watchPageHead } from "@/lib/watch-videos";
import { VideoWatchPage } from "@/components/video-watch-page";
import { LocalizedPage } from "@/components/localized-page";
import { hasLocalizedPage, loadLocalizedPage, splitLocalePath } from "@/lib/i18n";
import { localizedHead } from "@/lib/i18n/seo";

/**
 * Dedicated watch pages share the existing catch-all route. Every valid video
 * renders its primary player and metadata on the server; other unknown URLs
 * retain the site's legacy redirects, gone responses and genuine 404 behavior.
 */
export const Route = createFileRoute("/$")({
  beforeLoad: ({ params, location }) => {
    const path = (params as { _splat?: string })._splat ?? "";
    const localized = splitLocalePath(`/${path}`);
    if (localized.prefixed && localized.locale.code !== "en") {
      if (!hasLocalizedPage(localized.locale, localized.sourcePath)) throw notFound();
      return;
    }
    if (path.startsWith("watch/")) {
      if (!getWatchVideo(path)) throw notFound();
      return;
    }
    const verdict = classifyLegacyPath(path);
    if (verdict?.type === "redirect") {
      throw redirect({ to: verdict.target, statusCode: 301, reloadDocument: false });
    }
    if (verdict?.type === "gone" && typeof window !== "undefined") {
      window.location.assign(location.href);
      return;
    }
    throw notFound();
  },
  loader: async ({ params }) => {
    const path = (params as { _splat?: string })._splat ?? "";
    const localized = splitLocalePath(`/${path}`);
    if (localized.prefixed) {
      const page = await loadLocalizedPage(localized.locale, localized.sourcePath);
      if (!page) throw notFound();
      return { kind: "translation" as const, ...localized, page };
    }
    const video = getWatchVideo(path);
    if (!video) throw notFound();
    return { kind: "watch" as const, video };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ name: "robots", content: "noindex" }] };
    return loaderData.kind === "translation"
      ? localizedHead(loaderData.locale, loaderData.sourcePath, loaderData.page)
      : watchPageHead(loaderData.video);
  },
  component: WatchRoute,
});

function WatchRoute() {
  const data = Route.useLoaderData();
  return data.kind === "translation" ? (
    <LocalizedPage locale={data.locale} sourcePath={data.sourcePath} page={data.page} />
  ) : (
    <VideoWatchPage video={data.video} />
  );
}
