/**
 * Microsoft Clarity (heatmaps, scroll depth, session recordings).
 * Loads only on the live domain, so preview deploys and localhost stay out of the data,
 * and respects the same opt-out as Vercel Analytics:
 *   localStorage.setItem("portfolio_analytics_opt_out", "1")
 */
const CLARITY_PROJECT_ID = "zt5lnnaybc";
const LIVE_HOSTS = ["williamfleckenstein.com", "www.williamfleckenstein.com"];

type ClarityFn = ((...args: unknown[]) => void) & { q?: IArguments[] };

export function loadClarity() {
  if (typeof window === "undefined") return;
  if (!LIVE_HOSTS.includes(window.location.hostname)) return;
  try {
    if (localStorage.getItem("portfolio_analytics_opt_out") === "1") return;
  } catch {
    /* storage unavailable: load anyway */
  }

  const w = window as unknown as { clarity?: ClarityFn };
  if (w.clarity) return;
  const queue = function (this: unknown) {
    // eslint-disable-next-line prefer-rest-params
    (queue.q = queue.q || []).push(arguments);
  } as ClarityFn;
  w.clarity = queue;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
  document.head.appendChild(script);
}
