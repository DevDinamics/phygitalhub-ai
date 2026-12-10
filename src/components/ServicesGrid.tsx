import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageStyle?: 'default' | 'labs' | 'office' | 'qopa' | 'totem';
}

const services: ServiceItem[] = [
  {
    id: 'capacitacion',
    title: 'Centro de capacitación en IA',
    description:
      'Espacio dedicado al aprendizaje práctico mediante talleres, sesiones técnicas y programas especializados para desarrollar talento y capacidades en inteligencia artificial.',
    image: '/images/img-2.jpg',
    alt: 'Sesión de capacitación en inteligencia artificial',
  },
  {
    id: 'doma',
    title: 'Recepción inteligente con DOMA',
    description:
      'Experiencia interactiva impulsada por avatares e inteligencia artificial conversacional que da la bienvenida, orienta a los visitantes y muestra aplicaciones reales en atención al cliente.',
    image: '/images/img-3.webp',
    alt: 'Tótem interactivo de recepción inteligente con DOMA',
    imageStyle: 'totem',
  },
  {
    id: 'aceleradora',
    title: 'Aceleradora de negocios',
    description:
      'Acompañamiento estratégico y técnico para convertir retos empresariales en pruebas de concepto, prototipos funcionales y soluciones escalables de inteligencia artificial.',
    image: '/images/img-4.jpg',
    alt: 'Equipo trabajando en la aceleradora de negocios',
    imageStyle: 'office',
  },
  {
    id: 'industrias',
    title: 'IA aplicada a diferentes industrias',
    description:
      'Descubre aplicaciones de inteligencia artificial en sectores como salud, retail, finanzas y hospitalidad.',
    image: '/images/img-5.jpg',
    alt: 'Especialista presentando aplicaciones de IA en distintas industrias',
    imageStyle: 'labs',
  },
  {
    id: 'labs',
    title: 'Google & Oracle Labs',
    description:
      'Entornos de experimentación y arquitectura con tecnologías de nube, datos e inteligencia artificial empresarial para validar casos de uso de alto impacto.',
    image: '/images/img-6.jpg',
    alt: 'Sesión técnica en Google & Oracle Labs',
  },
  {
    id: 'desarrollo-ia',
    title: 'Desarrollo de software con IA',
    description:
      'Ingeniería de productos digitales, agentes y soluciones de software impulsadas por inteligencia artificial junto a QOPA para llevar iniciativas a producción.',
    image: '/images/img-7.png',
    alt: 'QOPA · Desarrollo de software con IA',
    imageStyle: 'qopa',
  },
];

export default function ServicesGrid() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="servicios"
      className="bg-white text-[#10100f] py-[clamp(80px,8vw,128px)] border-t border-[#e6e6e3]"
    >
      <div className="w-[min(88%,1232px)] mx-auto">
        <div className="max-w-[780px] mb-12 sm:mb-14">
          <h2 className="text-[clamp(30px,3.65vw,52px)] font-semibold leading-[1.08] tracking-[-0.045em] text-[#10100f] mb-4 text-balance">
            Tecnología para experimentar de la mano de expertos en la industria
          </h2>
          <p className="text-[#535352] text-[17px] sm:text-[18px] leading-[1.55] text-pretty">
            Conoce las soluciones, espacios y servicios que forman parte del Phygital Hub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 xl:gap-x-12 border-b border-[#e6e6e3]">
          {services.map((service) => {
            const isExpanded = !!expandedIds[service.id];
            const isQopa = service.imageStyle === 'qopa';
            const isTotem = service.imageStyle === 'totem';

            return (
              <article
                key={service.id}
                onClick={() => toggleCard(service.id)}
                className={`group relative grid grid-cols-1 min-[481px]:grid-cols-[128px_1fr] sm:grid-cols-[152px_1fr] gap-4 sm:gap-6 py-6 sm:py-7 border-t border-[#e6e6e3] cursor-pointer transition-colors duration-200 ${
                  isExpanded ? 'items-start bg-[#fafaf8]/70' : 'items-center hover:bg-[#fafaf8]/45'
                }`}
              >
                {/* Contenedor de imagen minimalista */}
                <div
                  className={`relative w-full aspect-[16/10] min-[481px]:aspect-[6/5] rounded-[12px] overflow-hidden transition-all duration-300 ${
                    isQopa
                      ? 'bg-[#faf8fb] border border-[#eee9f0] p-4 flex items-center justify-center'
                      : isTotem
                      ? 'bg-[#f7f7f5] border border-[#ecece8] p-2 flex items-center justify-center'
                      : 'bg-[#f4f4f1]'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                      isQopa || isTotem
                        ? 'object-contain object-top'
                        : service.imageStyle === 'labs'
                        ? 'object-cover object-[72%_50%]'
                        : service.imageStyle === 'office'
                        ? 'object-cover object-[50%_1%]'
                        : 'object-cover object-center'
                    }`}
                  />
                </div>

                {/* Título y descripción desplegable */}
                <div className="min-w-0 flex flex-col justify-center">
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`w-full font-semibold tracking-[-0.03em] transition-colors duration-200 ${
                        isExpanded
                          ? 'text-left text-[19px] sm:text-[21px] leading-[1.22] text-[#b63505]'
                          : 'text-center text-[21px] sm:text-[24px] leading-[1.2] text-[#10100f] group-hover:text-[#b63505]'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCard(service.id);
                        }}
                        className="w-full text-inherit font-inherit tracking-inherit leading-inherit text-inherit focus-visible:outline-2 focus-visible:outline-[#bd380a] focus-visible:outline-offset-4 rounded-md"
                      >
                        {service.title}
                      </button>
                    </h3>

                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                        isExpanded
                          ? 'rotate-180 text-[#b63505] opacity-100'
                          : 'text-[#535352] opacity-35 group-hover:opacity-80 group-hover:text-[#b63505]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isExpanded
                        ? 'grid-rows-[1fr] opacity-100 mt-2'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[#535352] text-[15px] sm:text-[16px] leading-[1.55] text-pretty">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}