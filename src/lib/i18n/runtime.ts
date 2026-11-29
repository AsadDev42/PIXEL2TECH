import { createContext, use } from "react";

/**
 * Text translation at render time. A build plugin wraps every JSX text and
 * string expression in __t/__tx, so a localized URL renders the same English
 * components with the strings looked up in that locale's table. English (and
 * any string without a translation) passes through unchanged.
 */
export type I18nValue = { code: string; dict: Record<string, string> | null };
export const I18nContext = createContext<I18nValue>({ code: "en", dict: null });

const EDGES = /^(\s*)([\s\S]*?)(\s*)$/;

function lookup(text: string): string {
  let value: I18nValue;
  try {
    // Only ever called while a component renders (the build plugin places it
    // inside JSX), and `use` may run conditionally, so this is safe.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    value = use(I18nContext);
  } catch {
    return text; // outside render (event handlers, class components)
  }
  if (!value.dict) return text;
  const [, lead, core, trail] = EDGES.exec(text)!;
  const hit = core ? value.dict[core] : undefined;
  return hit ? `${lead}${hit}${trail}` : text;
}

export function __t(text: string): string {
  return lookup(text);
}

export function __tx<T>(value: T): T {
  return typeof value === "string" ? (lookup(value) as T) : value;
}

const TABLES = import.meta.glob<Record<string, string>>("./strings/*.json", { import: "default" });
const cache = new Map<string, Promise<Record<string, string>>>();

/** String table for a locale, loaded once and cached (a stable promise for React `use`). */
export function loadStrings(code: string): Promise<Record<string, string>> {
  let hit = cache.get(code);
  if (!hit) {
    const load = TABLES[`./strings/${code}.json`];
    hit = load ? load() : Promise.resolve({});
    cache.set(code, hit);
  }
  return hit;
}

/** Synchronous access once loaded (for head tags). */
export async function stringsFor(code: string) {
  return code === "en" ? {} : loadStrings(code);
}
