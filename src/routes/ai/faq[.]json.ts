import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { buildAiFaq, jsonResponse } from "@/lib/ai-discovery";

/**
 * /ai/faq.json — the homepage FAQ set as structured data for AI answer
 * engines, verbatim from src/lib/home-faqs.ts (src/lib/ai-discovery.ts).
 */
export const Route = createFileRoute("/ai/faq.json")({
  server: {
    handlers: {
      GET: () => jsonResponse(buildAiFaq()),
    },
  },
});
