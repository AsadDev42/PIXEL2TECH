import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { buildAiTxt } from "@/lib/ai-discovery";

/**
 * /.well-known/ai.txt — the AI-crawler policy in plain text, generated from
 * the same facts as robots.txt (src/lib/ai-discovery.ts). AI search and
 * answer engines are welcome on this site; see also /ai/summary.json.
 */
export const Route = createFileRoute("/.well-known/ai.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildAiTxt(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
