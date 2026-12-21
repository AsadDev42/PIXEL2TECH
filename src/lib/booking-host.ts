/**
 * Which team calendar a website booking lands on. Sales is the normal one. The team sends a
 * client a link with `?with=usama` (on any page) to book on Usama's calendar instead.
 */
export const BOOKING_HOSTS = ["sales", "usama"] as const;
export type BookingHost = (typeof BOOKING_HOSTS)[number];

const STORAGE_KEY = "booking-host";

/** Reads `?with=` and remembers it for this tab, so it survives moving between pages. */
export function bookingHostFromLink(): BookingHost | undefined {
  if (typeof window === "undefined") return undefined;
  let value = new URLSearchParams(window.location.search).get("with");
  try {
    if (value) sessionStorage.setItem(STORAGE_KEY, value);
    else value = sessionStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked; the link still works on the page it opened.
  }
  return BOOKING_HOSTS.find((host) => host === value);
}
