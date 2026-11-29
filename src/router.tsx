import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { getLocale, hasLocalizedPage, localizedPath, LOCALES, type Locale } from "./lib/i18n";
import { localizeHead } from "./lib/i18n/head";

type AnyHead = (ctx: unknown) => unknown;
type RouteNode = {
  options: { head?: AnyHead; __i18n?: boolean };
  children?: Record<string, RouteNode> | RouteNode[];
};

// Every route's head tags pass through the localizer (titles, canonical, hreflang).
(function wrapHeads(route: RouteNode) {
  const head = route.options.head;
  if (head && !route.options.__i18n) {
    route.options.head = async (ctx) => localizeHead(await head(ctx), ctx);
    route.options.__i18n = true;
  }
  for (const child of Object.values(route.children ?? {})) wrapHeads(child as RouteNode);
})(routeTree as unknown as RouteNode);

export const getRouter = () => {
  const queryClient = new QueryClient();
  // One router per request on the server, one per tab in the browser, so the
  // current locale can live in this closure.
  let locale: Locale = LOCALES[0];

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    rewrite: {
      // /de/services/x is served by the English /services/x route.
      input: ({ url }) => {
        const segment = url.pathname.split("/")[1] ?? "";
        const found = getLocale(segment);
        if (!found || found.code === "en") {
          locale = LOCALES[0];
          return undefined;
        }
        locale = found;
        url.pathname = `/${url.pathname.split("/").slice(2).join("/")}`.replace(/\/$/, "") || "/";
        return url;
      },
      // Links keep the visitor's language wherever that page is translated.
      output: ({ url }) => {
        if (locale.code === "en" || !hasLocalizedPage(locale, url.pathname)) return undefined;
        url.pathname = localizedPath(locale, url.pathname);
        return url;
      },
    },
  });

  return router;
};
