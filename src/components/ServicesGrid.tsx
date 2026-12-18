import React, { useState } from 'react';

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
    image: '/images/01-Capacitacion.webp',
    alt: 'Sesión de capacitación en inteligencia artificial',
  },
  {
    id: 'doma',
    title: 'Recepción inteligente con DOMA',
    description:
      'Experiencia interactiva impulsada por avatares e inteligencia artificial conversacional que da la bienvenida, orienta a los visitantes y muestra aplicaciones reales en atención al cliente.',
    image: '/images/02-Recepcion-DOMA.webp',
    alt: 'Tótem interactivo de recepción inteligente con DOMA',
    imageStyle: 'totem',
  },
  {
    id: 'aceleradora',
    title: 'Aceleradora de negocios',
    description:
      'Acompañamiento estratégico y técnico para convertir retos empresariales en pruebas de concepto, prototipos funcionales y soluciones escalables de inteligencia artificial.',
    image: '/images/03-Aceleradora.webp',
    alt: 'Equipo trabajando en la aceleradora de negocios',
    imageStyle: 'office',
  },
  {
    id: 'industrias',
    title: 'IA aplicada a diferentes industrias',
    description:
      'Descubre aplicaciones de inteligencia artificial en sectores como salud, retail, finanzas y hospitalidad.',
    image: '/images/04-IA-industrias.webp',
    alt: 'Especialista presentando aplicaciones de IA en distintas industrias',
    imageStyle: 'labs',
  },
{
    id: 'labs',
    title: 'Google & Oracle Labs',
    description:
      'Entornos de experimentación y arquitectura con tecnologías de nube, datos e inteligencia artificial empresarial para validar casos de uso de alto impacto.',
    image: '/images/05-Google-Oracle-Labs.webp',
    alt: 'Sesión técnica en Google & Oracle Labs',
    imageStyle: 'labs',
  },
  {
    id: 'desarrollo-ia',
    title: 'Desarrollo de software con IA',
    description:
      'Ingeniería de productos digitales, agentes y soluciones de software impulsadas por inteligencia artificial junto a QOPA para llevar iniciativas a producción.',
    image: '/images/06-QOPA.webp',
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
      className="bg-white text-[#10100f] py-[clamp(75px,7.5vw,120px)] border-t border-[#dcdcd9]"
    >
      <div className="w-[min(88%,1232px)] mx-auto">
        <h2 className="text-[clamp(30px,3.65vw,54px)] font-semibold leading-[1.1] tracking-[-0.045em] max-w-[920px] mb-6 text-balance">
          Tecnología para experimentar de la mano de expertos en la industria
        </h2>
        <p className="text-[#535352] text-[17px] sm:text-[18px] leading-[1.54] max-w-[740px] text-pretty">
          Conoce las soluciones, espacios y servicios que forman parte del Phygital Hub.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-[4%] mt-[42px]">
          {services.map((service) => {
            const isExpanded = !!expandedIds[service.id];
            const isQopa = service.imageStyle === 'qopa';
            const isTotem = service.imageStyle === 'totem';

            return (
              <article
                key={service.id}
                onClick={() => toggleCard(service.id)}
                className="group relative grid grid-cols-1 min-[481px]:grid-cols-[30%_1fr] md:grid-cols-[180px_1fr] lg:grid-cols-[31%_1fr] items-start gap-4 sm:gap-[22px] py-6 sm:py-7 border-t border-[#dcdcd9] cursor-pointer"
              >
                {/* Contenedor de imagen */}
                <div
                  className={`relative w-full aspect-[2.14] min-[481px]:aspect-[1/1.08] md:aspect-[1.55] lg:aspect-[1.15] rounded-[12px] overflow-hidden ${
                    isQopa
                      ? 'bg-[#faf8fb] border border-[#eee9f0] p-[9%] flex items-center justify-center'
                      : 'bg-[#f4f4f1]'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-500  ease-out group-hover:scale-[1.03] ${
                      isQopa
                        ? 'object-contain object-center'
                        : isTotem
                        ? 'object-cover object-[50%_20%]'
                        : service.imageStyle === 'labs'
                        ? 'object-cover object-[62%_50%]'
                        : service.imageStyle === 'office'
                        ? 'object-cover object-[50%_1%]'
                        : 'object-cover object-center'
                    }`}
                  />
                </div>

                {/* Título y descripción desplegable */}
                <div
                  className={`min-w-0 ${
                    isExpanded ? 'self-start' : 'self-center'
                  }`}
                >
                  <h3
                    className={`w-full font-semibold tracking-[-0.03em] text-balance transition-colors duration-200 ${
                      isExpanded
                        ? 'text-left text-[19px] sm:text-[clamp(20px,1.6vw,24px)] leading-[1.2] mb-[9px] text-[#10100f]'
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

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isExpanded
                        ? 'grid-rows-[1fr] opacity-100'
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