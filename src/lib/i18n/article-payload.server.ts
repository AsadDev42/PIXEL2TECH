import { readFile } from "node:fs/promises";
import path from "node:path";
import { gunzipSync } from "node:zlib";
import locales from "./locales.json";
import type { LocalizedPage } from "./index";

export async function readArticleFile(
  code: string,
  key: string,
  version: string,
): Promise<LocalizedPage> {
  if (
    !locales.some((locale) => locale.code === code && code !== "en") ||
    !/^blog--[a-z0-9-]+$/.test(key) ||
    !/^[a-f0-9]{16}$/.test(version)
  )
    throw new Error("Invalid translated article identifier");
  const relative = path.join("i18n", "articles", code, `${key}.${version}.bin`);
  // Compute runs from .output; development and local previews run from the repo.
  for (const publicDir of [
    path.join(process.cwd(), "public"),
    path.join(process.cwd(), ".output/public"),
  ]) {
    let compressed: Buffer;
    try {
      compressed = await readFile(path.join(publicDir, relative));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") continue;
      throw error;
    }
    return JSON.parse(gunzipSync(compressed).toString("utf8")) as LocalizedPage;
  }
  throw new Error(`Missing translated article payload: ${code}/${key}`);
}
