import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'El Phygital Hub', href: '#hub' },
  { label: 'Experiencias', href: '#experiencias' },
  { label: 'Tecnología y servicios', href: '#servicios' },
  { label: 'Ecosistema', href: '#ecosistema' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Detectar si se hizo scroll para compactar/cambiar estilo del navbar
      setScrolled(window.scrollY > 24);

      // 2. Calcular progreso de lectura de la página
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // 3. Detectar sección activa (ScrollSpy)
      const sections = navLinks.map((link) => link.href.replace('#', ''));
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(`#${id}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquear scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#141312]/90 backdrop-blur-xl shadow-lg shadow-black/25 border-b border-white/10'
          : 'bg-[#1d1b1a] border-b border-white/10'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        {/* Logo Blanco con micro-interacción */}
        <a
          href="#inicio"
          onClick={() => setIsOpen(false)}
          className="flex items-center shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe490e] rounded-lg"
        >
          <img
            src="/images/Ai%20Phygital%20HUB_Blanco.png"
            alt="AI Phygital Hub @ MIND"
            className={`w-auto object-contain transition-all duration-300 group-hover:scale-[1.03] ${
              scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
            }`}
          />
        </a>

        {/* Navegación Desktop con indicador activo y línea animada */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-white/5'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-[#fe490e] rounded-full transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Botón Contacto + Hamburguesa Móvil */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="mailto:partnertech@qualtop.com"
            className="group inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-white/5 border border-white/20 hover:border-[#fe490e] hover:bg-[#fe490e] text-white transition-all duration-300"
          >
            <span>Contacto</span>
            <ArrowUpRight className="w-4 h-4 text-[#fe490e] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden p-2 rounded-lg text-neutral-200 hover:text-white hover:bg-white/10 active:scale-95 transition-all"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Barra de progreso de scroll minimalista */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#fe490e] to-[#ff8b5e] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Menú Móvil Full-Screen Overlay */}
      <div
        className={`md:hidden fixed inset-x-0 top-[66px] bottom-0 bg-[#141312]/98 backdrop-blur-2xl border-t border-white/10 transition-all duration-300 flex flex-col justify-between p-6 ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-2 mt-4">
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between py-4 px-4 rounded-xl text-lg font-semibold border transition-all ${
                  isActive
                    ? 'bg-[#fe490e]/10 border-[#fe490e]/40 text-white'
                    : 'border-transparent text-neutral-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#fe490e]">0{idx + 1}</span>
                  {link.label}
                </span>
                <ArrowUpRight className="w-5 h-5 text-neutral-500" />
              </a>
            );
          })}
        </nav>

        <div className="border-t border-white/10 pt-6 pb-4">
          <p className="text-xs text-neutral-400 mb-3">MIND · Guadalajara, Jalisco</p>
          <a
            href="mailto:partnertech@qualtop.com"
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#fe490e] text-white font-semibold text-base"
          >
            <span>Agendar visita o contactar</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </header>
  );
}