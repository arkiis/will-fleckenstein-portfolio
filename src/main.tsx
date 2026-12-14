import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import type { BeforeSendEvent } from "@vercel/analytics";
import App from "./app/App.tsx";
import { loadClarity } from "./app/lib/clarity";
import { applyOptOutFromUrl, isOptedOut } from "./app/lib/analyticsOptOut";
import "./styles/index.css";

/** Skip events from browsers that opted out with ?analytics=off */
function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  return isOptedOut() ? null : event;
}

applyOptOutFromUrl();
loadClarity();

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <Analytics beforeSend={beforeSend} />
  </>,
);
  