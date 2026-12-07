import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { buildAiService, jsonResponse } from "@/lib/ai-discovery";

/**
 * /ai/service.json — the studio's services as structured data for AI answer
 * engines, generated from the service pages' own copy
 * (src/lib/ai-discovery.ts).
 */
export const Route = createFileRoute("/ai/service.json")({
  server: {
    handlers: {
      GET: () => jsonResponse(buildAiService()),
    },
  },
});
