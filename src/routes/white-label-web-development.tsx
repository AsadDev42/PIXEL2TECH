import { createFileRoute } from "@tanstack/react-router";
import { WhiteLabelPage } from "@/components/white-label-page";
import {
  PreviousWebDevelopmentPage,
  previousWebDevelopmentHead,
} from "@/components/white-label-web-development-previous";
import { WHITE_LABEL, whiteLabelHead } from "@/lib/white-label-pages";

export const Route = createFileRoute("/white-label-web-development")({
  // Translated addresses keep the earlier copy, which has translations.
  loader: ({ context }) => ({ english: context.locale === "en" }),
  head: ({ loaderData }) =>
    loaderData?.english === false
      ? previousWebDevelopmentHead()
      : whiteLabelHead(WHITE_LABEL.webDevelopment),
  component: WhiteLabelWebDevelopment,
});

function WhiteLabelWebDevelopment() {
  const { english } = Route.useLoaderData();
  return english ? (
    <WhiteLabelPage page={WHITE_LABEL.webDevelopment} />
  ) : (
    <PreviousWebDevelopmentPage />
  );
}
