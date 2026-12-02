import { MapPin, MapPinned, CheckCircle2 } from "lucide-react";

import { company } from "@/data/company";

import SectionHeading from "@/components/shared/SectionHeading";
import WhatsAppButton from "@/components/shared/WhatsAppButton";

interface ServiceAreasProps {
  serviceName?: string;
}

export default function ServiceAreas({ serviceName }: ServiceAreasProps) {
  const title = serviceName
    ? `${serviceName} em Belo Horizonte e Região Metropolitana`
    : "Vidraçaria em Belo Horizonte e Região Metropolitana";

  const description = serviceName
    ? `A JP Vidraçaria oferece soluções em ${serviceName.toLowerCase()} sob medida em Belo Horizonte e nas cidades da região metropolitana, com atendimento personalizado e instalação profissional.`
    : "Levamos nossas soluções em vidros, espelhos e esquadrias de alumínio até você. Atendemos projetos residenciais e comerciais em Belo Horizonte e região metropolitana.";

  const whatsappMessage = serviceName
    ? `Olá! Vim pelo site da JP Vidraçaria e gostaria de consultar a disponibilidade de atendimento na minha região para ${serviceName.toLowerCase()}.`
    : "Olá! Vim pelo site da JP Vidraçaria e gostaria de consultar a disponibilidade de atendimento na minha região.";

  return (
    <section
      id="regioes-atendidas"
      className="section-spacing bg-primary-light"
    >
      <div
        className="
          container-site flex flex-col
          gap-8 md:gap-12
        "
      >
        {/* TÍTULO DA SEÇÃO */}

        <SectionHeading
          badge="Nossa área de atendimento"
          title={title}
          description={description}
        />

        {/* CIDADES ATENDIDAS */}

        <ul
          className="
            grid grid-cols-1 gap-3
            sm:grid-cols-2
            lg:grid-cols-4 lg:gap-4
          "
        >
          {company.serviceAreas.map(city => (
            <li
              key={city}
              className="
                group flex items-center gap-4
                rounded-xl border border-secondary/10
                bg-white p-4 shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:border-primary hover:shadow-md
              "
            >
              {/* ÍCONE */}

              <div
                className="
                  flex size-12 shrink-0
                  items-center justify-center
                  rounded-xl bg-primary
                  text-secondary
                  transition-colors duration-300
                  group-hover:bg-secondary
                  group-hover:text-primary
                "
              >
                <MapPin size={24} strokeWidth={1.8} aria-hidden="true" />
              </div>

              {/* CIDADE */}

              <div className="flex flex-1 flex-col gap-1">
                <h3
                  className="
                    font-title text-sm
                    font-extrabold text-secondary
                    md:text-base
                  "
                >
                  {city}
                </h3>

                <span className="text-xs text-slate-500">Minas Gerais</span>
              </div>

              <CheckCircle2
                size={18}
                className="shrink-0 text-green-600"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>

        {/* CTA COMERCIAL */}

        <div
          className="
            relative isolate overflow-hidden
            rounded-2xl bg-secondary
            p-6 md:p-10
          "
        >
          {/* ELEMENTOS DECORATIVOS */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-24 -top-24 size-64
              rotate-45 bg-primary/10
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -bottom-24 -left-24 size-64
              rotate-45 bg-primary/5
            "
          />

          {/* CONTEÚDO */}

          <div
            className="
              relative z-10 flex flex-col
              items-center gap-6
              text-center lg:flex-row
              lg:justify-between lg:text-left
            "
          >
            <div
              className="
                flex flex-col items-center
                gap-5 sm:flex-row
              "
            >
              <div
                className="
                  flex size-16 shrink-0
                  items-center justify-center
                  rounded-2xl bg-primary
                  text-secondary md:size-20
                "
              >
                <MapPinned size={36} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-3">
                <h3
                  className="
                    font-title text-2xl
                    font-extrabold text-white
                    md:text-3xl
                  "
                >
                  Não Encontrou{" "}
                  <span className="text-primary">Sua Cidade?</span>
                </h3>

                <p
                  className="
                    max-w-xl text-sm
                    leading-relaxed text-white/80
                    md:text-base
                  "
                >
                  Entre em contato com nossa equipe e consulte a disponibilidade
                  de atendimento para sua localização. Estamos prontos para
                  conhecer seu projeto e apresentar a melhor solução.
                </p>
              </div>
            </div>

            <WhatsAppButton
              text="Consultar Minha Região"
              message={whatsappMessage}
              variant="primary"
              className="w-full shrink-0 sm:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
