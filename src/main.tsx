import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

function initOptionalAnalytics() {
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;

  if (gaId) {
    const gtagScript = document.createElement("script");
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(gtagScript);

    const inline = document.createElement("script");
    inline.text = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`;
    document.head.appendChild(inline);
  }

  if (plausibleDomain) {
    const plausible = document.createElement("script");
    plausible.defer = true;
    plausible.dataset.domain = plausibleDomain;
    plausible.src = "https://plausible.io/js/script.js";
    document.head.appendChild(plausible);
  }
}

initOptionalAnalytics();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
