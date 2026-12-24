import { createFileRoute } from "@tanstack/react-router";
import { WhiteLabelPage } from "@/components/white-label-page";
import { WHITE_LABEL, whiteLabelHead } from "@/lib/white-label-pages";

export const Route = createFileRoute("/white-label-agency")({
  head: () => whiteLabelHead(WHITE_LABEL.agency),
  component: () => <WhiteLabelPage page={WHITE_LABEL.agency} />,
});
