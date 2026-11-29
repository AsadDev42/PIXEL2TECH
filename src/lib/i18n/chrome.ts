import { useRouterState } from "@tanstack/react-router";

import chrome from "./chrome.json";
import { splitLocalePath } from "./index";

const TABLE = chrome as Record<string, Record<string, string>>;

/** Header/footer label in a locale; falls back to the English text. */
export function chromeText(code: string, text: string): string {
  return code === "en" ? text : (TABLE[text]?.[code] ?? text);
}

/** Translator for the shared site chrome, keyed by the current URL's locale. */
export function useChromeText() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { locale } = splitLocalePath(pathname);
  return (text: string) => chromeText(locale.code, text);
}
