// Shared by the backend (server.ts) and the frontend (app.tsx): the ExcaliDash
// address check, the choice of address for the iframe and the board id shape.
// The URL ends up in an iframe `src`, so anything but http(s) is refused on both sides.
export const DEFAULT_URL = "http://127.0.0.1:6767";
export const BOARD_ID = /^[A-Za-z0-9-]{1,64}$/;

/** http(s) base URL without a trailing slash; the default for an empty value; null when unusable. */
export function excalidashBase(raw: unknown): string | null {
  const trimmed = typeof raw === "string" ? raw.trim().replace(/\/+$/, "") : "";
  if (trimmed === "") return DEFAULT_URL;
  try {
    const { protocol } = new URL(trimmed);
    return protocol === "https:" || protocol === "http:" ? trimmed : null;
  } catch {
    return null;
  }
}

/** Addresses from a comma- or space-separated setting, each checked like `url`; bad entries are dropped. */
export function frameBases(raw: unknown): string[] {
  if (typeof raw !== "string") return [];
  return raw
    .split(/[\s,]+/)
    .filter((entry) => entry !== "")
    .map((entry) => excalidashBase(entry))
    .filter((base): base is string => base !== null);
}

/** Last two labels of a host name: a close enough stand-in for the cookie "site" of ordinary domains. */
function siteOf(hostname: string): string {
  return hostname.split(".").slice(-2).join(".");
}

/**
 * The ExcaliDash address to embed on a bb page opened at `pageHostname`.
 * ExcaliDash's sign-in cookies are SameSite=Lax, so the iframe stays signed in only
 * when it is the same site as bb: prefer the same host name, then the same parent
 * domain, then `primary`.
 */
export function pickFrameBase(primary: string, extra: string[], pageHostname: string): string {
  const candidates = [primary, ...extra];
  const host = (base: string) => new URL(base).hostname;
  return (
    candidates.find((base) => host(base) === pageHostname) ??
    candidates.find((base) => siteOf(host(base)) === siteOf(pageHostname)) ??
    primary
  );
}
