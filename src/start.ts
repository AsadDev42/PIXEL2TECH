import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";
import {
  classifyLegacyPath,
  exactLegacyRedirectTarget,
  legacyAssetTarget,
  removedTranslationTarget,
  renderGonePage,
} from "./lib/legacy-urls";
import { getLocale, hasLocalizedPage, localizedPath, splitLocalePath } from "./lib/i18n";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Canonical host + HTTPS + retired-WordPress-URL policy + hardened headers.
const securityMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);
  const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  // TLS ends at the hosting edge, so the Node server itself always sees plain
  // http and url.protocol says nothing about what the visitor used. Only an
  // explicit "http" from the edge (first x-forwarded-proto value) means the
  // visitor really came over http. A missing header is treated as https:
  // redirecting on it would loop forever if the edge does not send one.
  const xfProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  const isHttp = xfProto === "http";

  // Canonicalise scheme and host in a single 301: http -> https and
  // www.pixel2tech.com -> pixel2tech.com. Doing both at once avoids the
  // redirect chain a crawler would otherwise walk.
  const isWww = url.hostname.startsWith("www.");
  if (!isLocal && (isHttp || isWww)) {
    url.protocol = "https:";
    if (isWww) url.hostname = url.hostname.slice(4);
    // Resolve the page at the same time as the host. Otherwise a www legacy
    // slug or trailing slash redirects twice before reaching its final page.
    const asset = legacyAssetTarget(url.pathname);
    const legacy = classifyLegacyPath(url.pathname);
    const removed = removedTranslationTarget(url.pathname);
    if (asset) {
      url.pathname = asset;
      url.search = "";
    } else if (removed) {
      url.pathname = removed;
    } else if (legacy?.type === "redirect") {
      url.pathname = legacy.target;
    } else if (!legacy && url.pathname !== "/" && url.pathname.endsWith("/")) {
      url.pathname = `/${url.pathname.replace(/^\/+|\/+$/g, "")}`;
    }
    return new Response(null, {
      status: 301,
      headers: { location: url.toString(), "cache-control": "public, max-age=86400" },
    });
  }

  // The old WordPress site is fully retired. Redirect only what still has a
  // live equivalent; answer everything else with 410 Gone so Google removes
  // it instead of re-crawling soft 404s.
  const assetTarget = legacyAssetTarget(url.pathname);
  if (assetTarget) {
    return new Response(null, {
      status: 301,
      headers: { location: assetTarget, "cache-control": "public, max-age=31536000" },
    });
  }
  // Removed translations 301 straight to their English page.
  const removed = removedTranslationTarget(url.pathname);
  if (removed) {
    return new Response(null, {
      status: 301,
      headers: { location: removed + url.search, "cache-control": "public, max-age=86400" },
    });
  }
  // English retains its established unprefixed URLs. Language choices never
  // depend on browser settings, cookies, IP addresses or Accept-Language.
  const firstSegment = url.pathname.split("/")[1] ?? "";
  const locale = getLocale(firstSegment.toLowerCase());
  if (locale && (firstSegment !== locale.segment || locale.code === "en")) {
    // Keep exactly one leading slash in redirect targets, including /en//host.
    const rest = url.pathname.split("/").slice(2).join("/").replace(/^\/+/, "");
    const target =
      locale.code === "en" ? `/${rest}` : `/${locale.segment}${rest ? `/${rest}` : ""}`;
    return new Response(null, { status: 301, headers: { location: target + url.search } });
  }
  // A language prefix only exists for translated pages; anything else goes to English.
  if (locale && locale.code !== "en") {
    const rest = `/${url.pathname.split("/").slice(2).join("/")}`.replace(/\/$/, "") || "/";
    if (!hasLocalizedPage(locale, rest)) {
      // Keep the requested language when a known legacy alias has a translated
      // equivalent. Don't apply broad legacy guesses to translated URLs.
      const equivalent = exactLegacyRedirectTarget(rest);
      // One hop: straight to the alias target. Removed posts and projects always
      // go to English; other aliases keep the language when it is translated.
      const target = !equivalent
        ? rest
        : !/^\/(blog|portfolio)\//i.test(rest) && hasLocalizedPage(locale, equivalent)
          ? localizedPath(locale, equivalent)
          : equivalent;
      return new Response(null, {
        status: 301,
        headers: { location: target + url.search, "cache-control": "public, max-age=3600" },
      });
    }
  }
  const verdict = locale ? null : classifyLegacyPath(url.pathname);
  if (verdict?.type === "redirect") {
    return new Response(null, {
      status: 301,
      headers: {
        location: verdict.target + url.search,
        "cache-control": "public, max-age=86400",
      },
    });
  }
  // Trailing slashes: the router would answer with a 307, which Search Console
  // reports as "Page with redirect". Emit a single permanent redirect instead.
  // The target is rebuilt with exactly one leading slash: a path like
  // "//evil.com/" must never become the protocol-relative "//evil.com".
  if (!verdict && url.pathname !== "/" && url.pathname.endsWith("/")) {
    return new Response(null, {
      status: 301,
      headers: {
        location: `/${url.pathname.replace(/^\/+|\/+$/g, "")}${url.search}`,
        "cache-control": "public, max-age=86400",
      },
    });
  }
  if (verdict?.type === "gone") {
    return new Response(renderGonePage(url.pathname.replace(/^\/+/, "")), {
      status: 410,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex, nofollow",
        "cache-control": "no-store",
      },
    });
  }

  const result = await next();
  const response =
    result instanceof Response ? result : (result as { response: Response }).response;
  const h = response.headers;
  const localized = splitLocalePath(url.pathname);
  if (localized.prefixed && localized.locale.code !== "en") {
    h.set("Content-Language", localized.locale.code);
  }
  // Content Security Policy — tuned for the current app (Google Fonts, Unsplash,
  // GA4 + Clarity analytics, native booking modal, YouTube/Vimeo videos).
  h.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.clarity.ms https://*.clarity.ms https://www.googletagmanager.com",
      "connect-src 'self' https: wss:",
      "media-src 'self' https: blob:",
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://drive.google.com https://www.google.com https://maps.google.com https://embed.figma.com",
      "worker-src 'self' blob:",
      "manifest-src 'self'",
      "upgrade-insecure-requests",
    ].join("; "),
  );
  h.set("X-Frame-Options", "DENY");
  h.set("X-Content-Type-Options", "nosniff");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set(
    "Permissions-Policy",
    'accelerometer=(), autoplay=(self "https://drive.google.com" "https://www.youtube.com" "https://www.youtube-nocookie.com" "https://player.vimeo.com"), camera=(), display-capture=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=(), fullscreen=(self "https://drive.google.com" "https://www.youtube.com" "https://www.youtube-nocookie.com" "https://player.vimeo.com")',
  );
  h.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  h.set("Cross-Origin-Opener-Policy", "same-origin");
  return response;
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [securityMiddleware, errorMiddleware, csrfMiddleware],
}));
