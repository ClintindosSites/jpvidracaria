type Gtag = (...args: unknown[]) => void;

export function trackWhatsAppConversion(url?: string) {
  if (typeof window === "undefined") return;

  const gtag = (window as Window & { gtag?: Gtag }).gtag;

  let redirected = false;

  const redirect = () => {
    if (url && !redirected) {
      redirected = true;
      window.location.href = url;
    }
  };

  // Caso a tag não esteja disponível,
  // o visitante ainda consegue acessar o WhatsApp.

  if (typeof gtag !== "function") {
    redirect();
    return;
  }

  gtag("event", "conversion", {
    send_to: "AW-18609967500/eLZrCKPmgMQdEIyj9qlF",
    value: 1.0,
    currency: "BRL",

    ...(url
      ? {
          event_callback: redirect,
          event_timeout: 1500,
        }
      : {}),
  });

  // Redirecionamento de segurança caso
  // o callback do Google não seja executado.

  if (url) {
    window.setTimeout(redirect, 1500);
  }
}
