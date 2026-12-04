type Gtag = (...args: unknown[]) => void;

export function trackWhatsAppConversion() {
  if (typeof window === "undefined") return;

  const gtag = (window as Window & { gtag?: Gtag }).gtag;

  if (typeof gtag !== "function") return;

  gtag("event", "conversion", {
    send_to: "AW-18609967500/eLZrCKPmgMQdEIyj9qlF",
    value: 1.0,
    currency: "BRL",
  });
}
