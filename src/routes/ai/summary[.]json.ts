import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { buildAiSummary, jsonResponse } from "@/lib/ai-discovery";

/**
 * /ai/summary.json — a small machine-readable summary of the business for
 * AI answer engines, generated from site-config (src/lib/ai-discovery.ts).
 */
export const Route = createFileRoute("/ai/summary.json")({
  server: {
    handlers: {
      GET: () => jsonResponse(buildAiSummary()),
    },
  },
});
