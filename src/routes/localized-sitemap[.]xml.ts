import { createFileRoute } from "@tanstack/react-router";
import { buildUrlset, localizedEntries, xmlResponse } from "@/lib/sitemap-data";

export const Route = createFileRoute("/localized-sitemap.xml")({
  server: {
    handlers: {
      GET: () => xmlResponse(buildUrlset(localizedEntries())),
    },
  },
});
