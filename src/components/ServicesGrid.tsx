import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageStyle?: 'default' | 'labs' | 'office';
}

const services: ServiceItem[] = [
  {
    id: 'capacitacion',
    title: 'Centro de capacitación en IA',
    description:
      'Espacio dedicado al aprendizaje práctico mediante talleres, sesiones técnicas y programas especializados para desarrollar talento y capacidades en inteligencia artificial.',
    image: '/images/service-capacitacion.jpg',
    alt: 'Sesión de capacitación en inteligencia artificial',
  },
  {
    id: 'doma',
    title: 'Recepción inteligente con DOMA',
    description:
      'Experiencia interactiva impulsada por avatares e inteligencia artificial conversacional que da la bienvenida, orienta a los visitantes y muestra aplicaciones reales en atención al cliente.',
    image: '/images/service-doma.jpg',
    alt: 'Tótem interactivo de recepción inteligente con DOMA',
  },
  {
    id: 'aceleradora',
    title: 'Aceleradora de negocios',
    description:
      'Acompañamiento estratégico y técnico para convertir retos empresariales en pruebas de concepto, prototipos funcionales y soluciones escalables de inteligencia artificial.',
    image: '/images/service-aceleradora.jpg',
    alt: 'Equipo trabajando en la aceleradora de negocios',
    imageStyle: 'office',
  },
  {
    id: 'industrias',
    title: 'IA aplicada a diferentes industrias',
    description:
      'Casos de uso y demostraciones adaptadas a sectores como manufactura, retail, logística, salud y servicios financieros para acelerar la adopción tecnológica.',
    image: '/images/service-industrias.jpg',
    alt: 'Especialista presentando aplicaciones de IA en distintas industrias',
    imageStyle: 'labs',
  },
];

export default function ServicesGrid() {
  // Inicia todos cerrados igual que en la captura, y permite abrir uno o varios al hacer clic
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
      className="bg-white text-[#10100f] py-[clamp(75px,7.5vw,120px)] border-t border-[#dcdcd9]"
    >
      <div className="w-[min(88%,1232px)] mx-auto">
        {/* Encabezado idéntico al HTML */}
        <h2 className="text-[clamp(30px,3.65vw,54px)] font-semibold leading-[1.1] tracking-[-0.045em] max-w-[920px] mb-6 text-balance">
          Tecnología para experimentar de la mano de expertos en la industria
        </h2>
        <p className="text-[#535352] text-[17px] sm:text-[18px] leading-[1.54] max-w-[740px] text-pretty">
          Conoce las soluciones, espacios y servicios que forman parte del Phygital Hub.
        </p>

        {/* Grid de 2 columnas con tarjetas expandibles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-[4%] mt-[42px]">
          {services.map((service) => {
            const isExpanded = !!expandedIds[service.id];

            return (
              <article
                key={service.id}
                onClick={() => toggleCard(service.id)}
                className={`group relative grid grid-cols-1 min-[481px]:grid-cols-[30%_1fr] md:grid-cols-[180px_1fr] lg:grid-cols-[31%_1fr] gap-4 sm:gap-[22px] py-6 sm:py-7 border-t border-[#dcdcd9] cursor-pointer transition-colors ${
                  isExpanded ? 'items-start' : 'items-center'
                }`}
              >
                {/* Contenedor de Imagen */}
                <div className="relative w-full aspect-[2.14] min-[481px]:aspect-[1/1.08] md:aspect-[1.55] lg:aspect-[1.15] rounded-[12px] overflow-hidden bg-[#f5f5f2]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      service.imageStyle === 'labs'
                        ? 'object-[72%_50%]'
                        : service.imageStyle === 'office'
                        ? 'object-[50%_1%]'
                        : 'object-center'
                    }`}
                  />
                </div>

                {/* Contenedor de Título y Descripción Desplegable */}
                <div
                  className={`min-w-0 flex flex-col justify-center ${
                    isExpanded ? 'self-start' : 'self-center'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`w-full font-semibold tracking-[-0.03em] text-balance transition-all duration-200 ${
                        isExpanded
                          ? 'text-left text-[20px] sm:text-[clamp(20px,1.6vw,24px)] leading-[1.2] mb-[9px] text-[#b63505]'
                          : 'text-center text-[23px] sm:text-[clamp(25px,2vw,31px)] leading-[1.16] text-[#10100f] group-hover:text-[#b63505]'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCard(service.id);
                        }}
                        className="w-full text-inherit font-inherit tracking-inherit leading-inherit text-inherit focus-visible:outline-2 focus-visible:outline-[#bd380a] focus-visible:outline-offset-4 rounded-lg"
                      >
                        {service.title}
                      </button>
                    </h3>

                    {/* Indicador sutil de despliegue */}
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#fe490e] transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 opacity-100' : 'opacity-40 group-hover:opacity-100'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Descripción animada al expandir */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isExpanded
                        ? 'grid-rows-[1fr] opacity-100 mt-1'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[#535352] text-[16px] leading-[1.5] text-pretty">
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