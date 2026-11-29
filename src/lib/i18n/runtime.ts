import { createContext, createElement, use, type ReactNode } from "react";

/**
 * Text translation at render time. A build plugin wraps every JSX text and
 * string expression in __t/__tx, so a localized URL renders the same English
 * components with the strings looked up in that locale's table. English (and
 * any string without a translation) passes through unchanged.
 */
export type I18nValue = { code: string; dict: Record<string, string> | null };
export const I18nContext = createContext<I18nValue>({ code: "en", dict: null });

const EDGES = /^(\s*)([\s\S]*?)(\s*)$/;
const OUTSIDE = Symbol("outside render");

function lookup(text: string): string | typeof OUTSIDE {
  let value: I18nValue;
  try {
    // Only ever called while a component renders (the build plugin places it
    // inside JSX), and `use` may run conditionally, so this is safe.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    value = use(I18nContext);
  } catch {
    // JSX built outside render (a module-level constant such as an FAQ
    // answer): there is no locale yet.
    return OUTSIDE;
  }
  if (!value.dict) return text;
  const [, lead, core, trail] = EDGES.exec(text)!;
  const hit = core ? value.dict[core] : undefined;
  return hit ? `${lead}${hit}${trail}` : text;
}

/** Looks the text up when it renders, for JSX created outside render. */
function Deferred({ text }: { text: string }) {
  const hit = lookup(text);
  return hit === OUTSIDE ? text : hit;
}

function child(text: string, key?: number): ReactNode {
  const hit = lookup(text);
  return hit === OUTSIDE ? createElement(Deferred, { text, key }) : hit;
}

/** JSX text. */
export function __t(text: string): ReactNode {
  return child(text);
}

/** A {expression} child: strings, also inside (nested) arrays, are translated. */
export function __tx<T>(value: T): T {
  return translateChild(value) as T;
}

function translateChild(value: unknown, key?: number): unknown {
  if (typeof value === "string") return child(value, key);
  if (Array.isArray(value)) return value.map((item, i) => translateChild(item, i));
  return value;
}

/** alt, title, aria-label and placeholder: always a plain string. */
export function __ta<T>(value: T): T {
  if (typeof value !== "string") return value;
  const hit = lookup(value);
  return (hit === OUTSIDE ? value : hit) as T;
}

const TABLES = import.meta.glob<Record<string, string>>("./strings/*.json", { import: "default" });
// Strings used by one page only (team, legal, portfolio and video pages).
const PAGE_TABLES = import.meta.glob<Record<string, string>>("./strings/pages/*/*.json", {
  import: "default",
});
const cache = new Map<string, Promise<Record<string, string>>>();

const keyOf = (path: string) =>
  path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replaceAll("/", "--");

/**
 * String table for a locale and page: the shared table plus that page's own
 * table, loaded once and cached (a stable promise for React `use`).
 */
export function loadStrings(code: string, path = "/"): Promise<Record<string, string>> {
  const pageLoad = PAGE_TABLES[`./strings/pages/${code}/${keyOf(path)}.json`] as
    | (() => Promise<Record<string, string>>)
    | undefined;
  const id = pageLoad ? `${code}|${keyOf(path)}` : code;
  let hit = cache.get(id);
  if (!hit) {
    const load = TABLES[`./strings/${code}.json`] as
      | (() => Promise<Record<string, string>>)
      | undefined;
    hit = Promise.all([load ? load() : {}, pageLoad ? pageLoad() : {}]).then(([shared, page]) =>
      pageLoad ? { ...shared, ...page } : shared,
    );
    cache.set(id, hit);
  }
  return hit;
}

/** Synchronous access once loaded (for head tags). */
export async function stringsFor(code: string, path = "/") {
  return code === "en" ? {} : loadStrings(code, path);
}
