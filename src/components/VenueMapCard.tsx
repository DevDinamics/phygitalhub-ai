import React, { useState } from 'react';
import { Layers, RotateCcw, Copy, Check, ExternalLink, MapPin } from 'lucide-react';

const ADDRESS = 'Av. Faro 2350, Verde Valle, 44550 Guadalajara, Jal., México';
const MAPS_URL = 'https://maps.google.com/?q=MIND+Mexico+Innovacion+y+Diseno+Guadalajara';
const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=MIND%20M%C3%A9xico%20Innovaci%C3%B3n%20y%20Dise%C3%B1o%2C%20Av.%20Faro%202350%2C%20Verde%20Valle%2C%2044550%20Guadalajara%2C%20Jal.&t=&z=16&ie=UTF8&iwloc=&output=embed';
const SATELLITE_EMBED_URL =
  'https://maps.google.com/maps?q=MIND%20M%C3%A9xico%20Innovaci%C3%B3n%20y%20Dise%C3%B1o%2C%20Av.%20Faro%202350%2C%20Verde%20Valle%2C%2044550%20Guadalajara%2C%20Jal.&t=k&z=17&ie=UTF8&iwloc=&output=embed';

export default function VenueMapCard() {
  const [mapType, setMapType] = useState<'m' | 'k'>('m');
  const [reloadKey, setReloadKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleResetMap = () => {
    setMapType('m');
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className="relative w-full h-[300px] sm:h-[360px] lg:h-[380px] rounded-[16px] overflow-hidden border border-[#e3e3df] bg-[#e9e8e4] shadow-xs group">
      {/* Iframe del mapa */}
      <iframe
        key={`${mapType}-${reloadKey}`}
        title="Mapa de ubicación MIND México Innovación y Diseño Guadalajara"
        src={mapType === 'm' ? MAP_EMBED_URL : SATELLITE_EMBED_URL}
        className="w-full h-full border-0 block"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Card flotante superior izquierda (similar a la captura) */}
      <div className="hidden sm:block absolute top-3.5 left-3.5 z-10 max-w-[290px] bg-white/95 backdrop-blur-md text-[#10100f] rounded-xl p-3.5 shadow-md border border-black/10">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[13px] font-bold leading-snug text-[#10100f]">
              MIND México Innovación y Diseño
            </p>
            <p className="text-[11px] text-[#535352] leading-tight mt-0.5">
              Av. Faro 2350, Verde Valle, 44550 Guadalajara, Jal.
            </p>
          </div>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir en Google Maps"
            className="p-1.5 rounded-lg text-[#fe490e] hover:bg-[#fff8f3] transition-colors shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-black/5">
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#f5f5f2] hover:bg-[#ecece8] text-[#10100f] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span>Copiada</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#535352]" />
                <span>Copiar dirección</span>
              </>
            )}
          </button>

          <span className="inline-flex items-center gap-1 text-[11px] text-[#535352] ml-auto">
            <MapPin className="w-3 h-3 text-[#fe490e]" />
            <span>Guadalajara</span>
          </span>
        </div>
      </div>

      {/* Controles rápidos flotantes en esquina inferior izquierda */}
      <div className="absolute bottom-3.5 left-3.5 z-10 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setMapType((prev) => (prev === 'm' ? 'k' : 'm'))}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white text-[#10100f] text-xs font-semibold shadow-sm border border-black/10 transition-colors cursor-pointer"
          title="Cambiar entre mapa y satélite"
        >
          <Layers className="w-3.5 h-3.5 text-[#fe490e]" />
          <span>{mapType === 'm' ? 'Satélite' : 'Mapa'}</span>
        </button>

        <button
          type="button"
          onClick={handleResetMap}
          aria-label="Recentrar mapa"
          title="Recentrar mapa"
          className="inline-flex items-center justify-center p-1.5 rounded-lg bg-white/95 hover:bg-white text-[#10100f] shadow-sm border border-black/10 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#535352]" />
        </button>
      </div>
    </div>
  );
}