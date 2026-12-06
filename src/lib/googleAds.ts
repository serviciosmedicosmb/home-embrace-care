const GOOGLE_ADS_WHATSAPP_CONVERSION =
  "AW-18197430103/6KNdCIfpi60dENf-muVD";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackWhatsAppClick() {
  if (typeof window === "undefined") return;

  if (typeof window.gtag !== "function") return;

  window.gtag("event", "conversion", {
    send_to: GOOGLE_ADS_WHATSAPP_CONVERSION,
  });
}

/** GA4 event: only generic, non-identifying parameters. */
export function trackWhatsAppEvent(linkLocation: string) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", "whatsapp_click", {
    link_location: linkLocation,
    page_path: window.location.pathname,
  });
}
