/**
 * Keep your own visits out of Vercel Analytics and Clarity.
 * Open williamfleckenstein.com/?analytics=off once in each browser you use.
 * Open williamfleckenstein.com/?analytics=on to start counting that browser again.
 */
export const OPT_OUT_KEY = "portfolio_analytics_opt_out";

export function isOptedOut(): boolean {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    return false;
  }
}

function showBadge(text: string) {
  const el = document.createElement("div");
  el.textContent = text;
  el.setAttribute("role", "status");
  el.style.cssText =
    "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;" +
    "padding:10px 16px;border-radius:999px;background:rgba(20,20,20,.92);color:#fff;" +
    "font:500 13px/1.2 system-ui,sans-serif;letter-spacing:.02em;box-shadow:0 6px 24px rgba(0,0,0,.3);" +
    "transition:opacity .4s";
  const mount = () => document.body.appendChild(el);
  if (document.body) mount();
  else window.addEventListener("DOMContentLoaded", mount, { once: true });
  setTimeout(() => (el.style.opacity = "0"), 3500);
  setTimeout(() => el.remove(), 4000);
}

/** Reads ?analytics=off|on, saves the choice, and removes it from the address bar. */
export function applyOptOutFromUrl() {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  const value = url.searchParams.get("analytics");
  if (value !== "off" && value !== "on") return;

  try {
    if (value === "off") localStorage.setItem(OPT_OUT_KEY, "1");
    else localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    return;
  }

  url.searchParams.delete("analytics");
  history.replaceState(null, "", url.pathname + url.search + url.hash);
  showBadge(
    value === "off"
      ? "Analytics off for this browser. Your visits won't be counted."
      : "Analytics on for this browser.",
  );
}
