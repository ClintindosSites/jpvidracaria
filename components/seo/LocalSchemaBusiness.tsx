import { company } from "@/data/company";
import { services } from "@/data/services";

export default function LocalBusinessSchema() {
  const baseUrl = (company.website || "https://jpvidracaria.com.br").replace(
    /\/+$/,
    ""
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",

    "@id": `${baseUrl}/#empresa`,

    name: company.name,

    description:
      "Vidraçaria especializada em box para banheiro, espelhos, portas e janelas de vidro, esquadrias de alumínio, pergolados, armários de vidro, guarda-corpos e corrimãos sob medida em Belo Horizonte e região metropolitana.",

    url: baseUrl,

    logo: `${baseUrl}/images/logo.webp`,

    image: `${baseUrl}/images/opengraph-image.webp`,

    telephone: `+${company.whatsapp}`,

    currenciesAccepted: "BRL",

    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressRegion: company.state,
      addressCountry: "BR",
    },

    // REGIÕES ATENDIDAS

    areaServed: company.serviceAreas.map(city => ({
      "@type": "City",
      name: city,

      containedInPlace: {
        "@type": "State",
        name: "Minas Gerais",

        containedInPlace: {
          "@type": "Country",
          name: "Brasil",
        },
      },
    })),

    // SERVIÇOS OFERECIDOS

    hasOfferCatalog: {
      "@type": "OfferCatalog",

      name: "Serviços da JP Vidraçaria",

      itemListElement: services.map(service => ({
        "@type": "Offer",

        itemOffered: {
          "@type": "Service",

          name: service.title,

          description: service.description,

          url: `${baseUrl}/servicos/${service.slug}`,

          provider: {
            "@id": `${baseUrl}/#empresa`,
          },

          areaServed: company.serviceAreas.map(city => ({
            "@type": "City",
            name: city,
          })),
        },
      })),
    },

    // REDES SOCIAIS

    ...(company.instagram
      ? {
          sameAs: [company.instagram],
        }
      : {}),

    // CONTATO

    contactPoint: {
      "@type": "ContactPoint",

      telephone: `+${company.whatsapp}`,

      contactType: "customer service",

      availableLanguage: "Portuguese",

      areaServed: "BR",

      url: `https://wa.me/${company.whatsapp}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
