import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { buildRssFeed } from "@/lib/ai-discovery";

/**
 * /feed.xml — RSS 2.0 for the blog, generated from the post index
 * (src/lib/ai-discovery.ts). Advertised in every page's <head> from
 * src/routes/__root.tsx.
 */
export const Route = createFileRoute("/feed.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildRssFeed(), {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
