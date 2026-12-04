import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";

import "./globals.css";

import { company } from "@/data/company";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";
import WhatsAppFloat from "@/components/shared/WhatsAppFloat";
import LocalBusinessSchema from "@/components/seo/LocalSchemaBusiness";
import { GoogleTagManager } from "@next/third-parties/google";
import Script from "next/script";
import TrackingButtons from "@/components/shared/TrackingButtons";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.website || "https://jpvidros.com.br"),

  title: {
    default:
      "Vidraçaria em Belo Horizonte e Região Metropolitana | Chame agora e solicite seu orçamento",
    template: "%s | JP Vidros",
  },

  description:
    "Vidraçaria em Belo Horizonte e região metropolitana, especializada em box para banheiro, espelhos sob medida, portas e janelas de vidro, esquadrias de alumínio e pergolados. Visite nosso site e solicite seu orçamento.",

  applicationName: company.name,

  authors: [{ name: company.name }],

  creator: company.name,

  publisher: company.name,

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  openGraph: {
    type: "website",

    locale: "pt_BR",

    siteName: company.name,

    title:
      "Vidraçaria em Belo Horizonte e Região Metropolitana | Chame agora e solicite seu orçamento",

    description:
      "Vidraçaria em Belo Horizonte e região metropolitana, especializada em box para banheiro, espelhos sob medida, portas e janelas de vidro, esquadrias de alumínio e pergolados. Visite nosso site e solicite seu orçamento.",

    images: [
      {
        url: "/images/opengraph-image.webp",
        width: 1200,
        height: 630,
        alt: "JP Vidros - Vidros e esquadrias sob medida em Belo Horizonte",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Vidraçaria em Belo Horizonte e Região Metropolitana | Chame agora e solicite seu orçamento",

    description:
      "Vidraçaria em Belo Horizonte e região metropolitana, especializada em box para banheiro, espelhos sob medida, portas e janelas de vidro, esquadrias de alumínio e pergolados. Visite nosso site e solicite seu orçamento.",

    images: ["/images/opengraph-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <GoogleTagManager gtmId="GTM-WM5QPSQH" />
      <body
        className={`
          ${inter.variable}
          ${montserrat.variable}
          antialiased
        `}
      >
        {/* GOOGLE ADS */}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18609967500"
          strategy="afterInteractive"
        />

        <Script id="google-ads" strategy="afterInteractive">
          {`
    window.dataLayer = window.dataLayer || [];

    function gtag(){
      dataLayer.push(arguments);
    }

    gtag('js', new Date());

    gtag('config', 'AW-18609967500');
  `}
        </Script>

        {/* RASTREAMENTO DE CONVERSÕES */}

        <TrackingButtons />
        <LocalBusinessSchema />

        <Suspense fallback={<div className="h-20 w-full bg-primary" />}>
          <Header />
        </Suspense>

        <main id="main-content">{children}</main>

        <Footer />
        <Suspense fallback={null}>
          <WhatsAppFloat />
        </Suspense>
      </body>
    </html>
  );
}
