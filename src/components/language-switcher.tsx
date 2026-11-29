import { useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Globe, X } from "lucide-react";
import {
  ENGLISH_UI,
  LOCALES,
  hasLocalizedPage,
  localizedPath,
  localizedUI,
  splitLocalePath,
} from "@/lib/i18n";

/**
 * Lists only the languages this page really exists in, so there is never a
 * dead or "pending" option. Pages with no translation show no switcher.
 */
export function LanguageSwitcher() {
  const location = useRouterState({ select: (state) => state.location });
  // The router serves translated URLs from the English routes, so read the
  // language from the public URL and the page from the internal one.
  const { locale } = splitLocalePath(
    new URL(location.publicHref, "https://pixel2tech.com").pathname,
  );
  const sourcePath = location.pathname.replace(/\/$/, "") || "/";
  const ui = localizedUI(locale) ?? ENGLISH_UI;
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hash = location.hash ? `#${location.hash}` : "";

  const available = LOCALES.filter(
    (target) => target.code === "en" || hasLocalizedPage(target, sourcePath),
  );
  if (available.length < 2) return null;

  return (
    <>
      <button
        ref={button}
        type="button"
        className="language-trigger"
        aria-label={`${ui.language}: ${locale.native}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Globe size={20} aria-hidden="true" />
        <span lang={locale.code} dir={locale.dir}>
          {locale.native}
        </span>
      </button>
      <dialog
        ref={dialog}
        className="language-dialog"
        aria-labelledby="language-title"
        onClose={() => button.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            const rect = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < rect.left ||
              event.clientX > rect.right ||
              event.clientY < rect.top ||
              event.clientY > rect.bottom
            )
              dialog.current?.close();
          }
        }}
      >
        <div className="language-dialog-heading">
          <h2 id="language-title">{ui.language}</h2>
          <button type="button" aria-label={ui.close} onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <ul className="language-options">
          {available.map((target) => (
            <li key={target.code}>
              <a
                href={`${localizedPath(target, sourcePath)}${hash}`}
                hrefLang={target.code}
                aria-current={target.code === locale.code ? "page" : undefined}
                onClick={() => dialog.current?.close()}
              >
                <span lang={target.code} dir={target.dir}>
                  {target.native}
                </span>
                <span className="language-status">{target.code}</span>
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
