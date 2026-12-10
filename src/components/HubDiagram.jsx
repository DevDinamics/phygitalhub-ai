import React, { useState } from 'react';

const nodes = [
  {
    id: 'tecnologia',
    title: 'Tecnología',
    description: 'herramientas y soluciones.',
    accent: '#245d86',
    bgTint: 'bg-[#eff6fb]',
    borderTint: 'border-[#245d86]/25',
    path: 'M23 17L50 50',
    svgPath:
      'M5 5H19V19H5Z M9 9H15V15H9Z M9 2V5 M15 2V5 M9 19V22 M15 19V22 M2 9H5 M2 15H5 M19 9H22 M19 15H22',
  },
  {
    id: 'conocimiento',
    title: 'Conocimiento',
    description: 'formación y experiencia.',
    accent: '#885811',
    bgTint: 'bg-[#fcf6eb]',
    borderTint: 'border-[#885811]/25',
    path: 'M77 17L50 50',
    svgPath: 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  },
  {
    id: 'talento',
    title: 'Talento',
    description: 'personas y especialistas.',
    accent: '#694998',
    bgTint: 'bg-[#f6f2fb]',
    borderTint: 'border-[#694998]/25',
    path: 'M23 83L50 50',
    svgPath:
      'M16 20V18Q16 14 9 14T2 18V20M13 7A4 4 0 1 1 5 7A4 4 0 1 1 13 7M17 4Q23 7 17 10M18 14Q22 15 22 20',
  },
  {
    id: 'desarrollo',
    title: 'Capacidad de desarrollo',
    description: 'consultoría e ingeniería.',
    accent: '#2c6b4d',
    bgTint: 'bg-[#eef8f2]',
    borderTint: 'border-[#2c6b4d]/25',
    path: 'M77 83L50 50',
    svgPath: 'M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21',
  },
];

export default function HubDiagram() {
  const [activeNode, setActiveNode] = useState(null);

  const isAllActive = activeNode === 'core';

  return (
    <section id="hub" className="bg-white text-[#10100f] py-[clamp(75px,7.5vw,120px)]">
      <div className="w-[min(88%,1232px)] mx-auto grid grid-cols-1 lg:grid-cols-[40fr_54fr] gap-[44px] lg:gap-[6%] items-center">
        {/* Columna izquierda: Copy idéntico al original */}
        <div>
          <h2 className="text-[clamp(30px,7.7vw,40px)] sm:text-[clamp(36px,3.65vw,54px)] font-semibold tracking-[-0.045em] leading-[1.1] mb-6 text-balance">
            Un espacio que conecta tecnología, conocimiento y talento
          </h2>
          <p className="text-[#535352] text-[17px] sm:text-[18px] leading-[1.54] max-w-[740px] text-pretty">
            El Phygital Hub reúne a empresas tecnológicas, especialistas, instituciones académicas y emprendedores para acercar la inteligencia artificial al sector empresarial.
          </p>
          <p className="text-[#535352] text-[17px] sm:text-[18px] leading-[1.54] max-w-[740px] mt-[18px] text-pretty">
            Aquí puedes conocer nuevas tecnologías, explorar sus aplicaciones y trabajar con especialistas para dar forma a soluciones que respondan a los retos de tu organización.
          </p>
        </div>

        {/* Columna derecha: Mapa / Diagrama exacto + Interactividad */}
        <div
          className="relative grid grid-cols-2 grid-rows-2 gap-x-[4%] sm:gap-x-[9%] gap-y-[134px] sm:gap-y-[155px] text-center isolate w-full max-w-[650px] lg:max-w-none mx-auto"
          onMouseLeave={() => setActiveNode(null)}
        >
          {/* Líneas diagonales SVG con pulso interactivo */}
          <svg
            className="absolute inset-0 w-full h-full -z-10 fill-none stroke-linecap-round pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {nodes.map((node) => {
              const isHighlighted = isAllActive || activeNode === node.id;
              const isDimmed = activeNode !== null && !isHighlighted;
              return (
                <g key={node.id}>
                  {/* Línea base */}
                  <path
                    stroke={node.accent}
                    d={node.path}
                    vectorEffect="non-scaling-stroke"
                    className="transition-all duration-300"
                    style={{
                      strokeWidth: isHighlighted ? 3.4 : 2.3,
                      opacity: isDimmed ? 0.22 : 1,
                    }}
                  />
                  {/* Trazo animado de energía al interactuar */}
                  {isHighlighted && (
                    <path
                      stroke="#fe490e"
                      d={node.path}
                      vectorEffect="non-scaling-stroke"
                      strokeDasharray="6 6"
                      className="animate-[pulse_1.2s_ease-in-out_infinite]"
                      style={{ strokeWidth: 2.6 }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Núcleo central PHYGITAL HUB interactivo */}
          <button
            type="button"
            onMouseEnter={() => setActiveNode('core')}
            onFocus={() => setActiveNode('core')}
            onBlur={() => setActiveNode(null)}
            onClick={() => setActiveNode(activeNode === 'core' ? null : 'core')}
            aria-label="Conectar todos los pilares del Phygital Hub"
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#111] text-white w-[98px] sm:w-[118px] aspect-square rounded-full grid content-center text-[12px] sm:text-[14px] font-semibold tracking-[0.055em] leading-[1.1] z-10 shadow-[0_0_0_7px_white] outline-dashed outline-1 outline-[#fe490e] outline-offset-8 transition-transform duration-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#fe490e] ${
              isAllActive ? 'scale-110 outline-2' : 'hover:scale-105'
            }`}
          >
            <span>PHYGITAL</span>
            <strong className="text-[27px] sm:text-[32px] tracking-[-0.035em] font-bold">HUB</strong>
          </button>

          {/* 4 Nodos */}
          {nodes.map((node) => {
            const isHighlighted = isAllActive || activeNode === node.id;
            const isDimmed = activeNode !== null && !isHighlighted;

            return (
              <div
                key={node.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveNode(node.id)}
                onFocus={() => setActiveNode(node.id)}
                onBlur={() => setActiveNode(null)}
                onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
                style={{
                  borderColor: isHighlighted ? node.accent : undefined,
                }}
                className={`${node.bgTint} border ${node.borderTint} rounded-[16px] flex flex-col items-center justify-center py-[14px] px-[7px] sm:py-[20px] sm:px-[10px] min-h-[146px] sm:min-h-[148px] text-[14px] sm:text-[16px] text-[#535352] leading-[1.35] text-balance min-w-0 cursor-pointer select-none transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe490e] ${
                  isHighlighted
                    ? '-translate-y-1.5 shadow-lg shadow-black/5'
                    : isDimmed
                    ? 'opacity-45 scale-[0.98]'
                    : 'hover:-translate-y-1'
                }`}
              >
                <svg
                  style={{ color: node.accent }}
                  className={`w-[25px] h-[25px] sm:w-[30px] sm:h-[30px] fill-none stroke-current stroke-[1.65] stroke-linecap-round stroke-linejoin-round shrink-0 transition-transform duration-300 ${
                    isHighlighted ? 'scale-110' : ''
                  }`}
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                >
                  <path d={node.svgPath} />
                </svg>
                <b className="text-[16px] sm:text-[clamp(18px,1.43vw,22px)] tracking-[-0.03em] text-[#10100f] mt-[8px] mb-[4px] font-semibold">
                  {node.title}
                </b>
                <span>{node.description}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}