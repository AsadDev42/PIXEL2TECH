import { createIsomorphicFn } from "@tanstack/react-start";
import type { LocalizedPage } from "./index";

/** One compressed public asset per article, shared by SSR and navigation. */
export const readArticlePayload = createIsomorphicFn()
  .server(async (code: string, key: string, version: string): Promise<LocalizedPage> => {
    const { readArticleFile } = await import("./article-payload.server");
    return readArticleFile(code, key, version);
  })
  .client(async (code: string, key: string, version: string): Promise<LocalizedPage> => {
    const response = await fetch(`/i18n/articles/${code}/${key}.${version}.bin`);
    if (!response.ok || !response.body) throw new Error("Translated article could not be loaded");
    const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
    return (await new Response(stream).json()) as LocalizedPage;
  });
