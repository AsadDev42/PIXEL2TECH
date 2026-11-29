import { type Locale, hasLocalizedPage, localizedPath } from "@/lib/i18n";

/**
 * Inline markdown links in article text: [label](/path) or [label](https://...).
 * Internal paths go to this language's version when one exists.
 */
export function inline(text: string, locale: Locale) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    const internal = href.startsWith("/");
    const path = href.split("#")[0];
    const target =
      internal && hasLocalizedPage(locale, path)
        ? `${localizedPath(locale, path)}${href.slice(path.length)}`
        : href;
    parts.push(
      <a
        key={`${href}-${m.index}`}
        href={target}
        {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer nofollow" })}
        className="font-medium text-primary underline underline-offset-4 hover:opacity-80"
      >
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length ? parts : text;
}
