"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

import { company } from "@/data/company";
import { services } from "@/data/services";

export default function WhatsAppFloat() {
  const pathname = usePathname();

  return <WhatsAppFloatContent key={pathname} pathname={pathname} />;
}

interface WhatsAppFloatContentProps {
  pathname: string;
}

function WhatsAppFloatContent({ pathname }: WhatsAppFloatContentProps) {
  const [visible, setVisible] = useState(false);

  // IDENTIFICAR O SERVIÇO DA PÁGINA

  const service = services.find(
    service => pathname === `/servicos/${service.slug}`
  );

  // PERSONALIZAR A MENSAGEM

  const message = service
    ? `Olá! Vim pelo site da JP Vidraçaria e gostaria de solicitar um orçamento para ${service.title}.`
    : company.defaultMessage;

  const whatsappLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

  // CONTROLAR A VISIBILIDADE

  useEffect(() => {
    const hero = document.getElementById("page-hero");

    const handleScroll = () => {
      if (hero) {
        const heroBottom = hero.getBoundingClientRect().bottom;

        setVisible(heroBottom <= 0);
      } else {
        setVisible(window.scrollY >= 300);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Solicitar orçamento pelo WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`
        whatsapp-track
        group fixed bottom-5 right-5 z-50
        flex size-14 items-center justify-center
        rounded-full bg-[#25D366]
        text-white shadow-xl
        transition-all duration-300
        hover:scale-110 hover:bg-[#1EBE5D]
        md:bottom-8 md:right-8 md:size-16
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }
      `}
    >
      <FaWhatsapp className="size-8 md:size-9" aria-hidden="true" />

      {/* TOOLTIP */}

      <span
        className="
          pointer-events-none absolute right-full
          mr-3 hidden whitespace-nowrap
          rounded-lg bg-secondary
          px-4 py-2 text-sm font-semibold
          text-white opacity-0 shadow-lg
          transition-opacity duration-300
          group-hover:opacity-100
          md:block
        "
      >
        Solicite seu orçamento
      </span>
    </a>
  );
}
