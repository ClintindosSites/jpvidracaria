"use client";

import { useEffect } from "react";
import { trackWhatsAppConversion } from "@/lib/tracking";

export default function TrackingButtons() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest("a");

      if (!link) return;

      const href = link.getAttribute("href");

      if (!href) return;

      const isWhatsApp =
        href.startsWith("https://wa.me/") ||
        href.startsWith("https://api.whatsapp.com/") ||
        href.startsWith("https://web.whatsapp.com/") ||
        href.startsWith("whatsapp://");

      if (isWhatsApp) {
        trackWhatsAppConversion();
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  return null;
}
