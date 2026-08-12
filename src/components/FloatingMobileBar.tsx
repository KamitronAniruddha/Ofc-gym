import React from 'react';
import { Phone, MessageSquare, Compass } from 'lucide-react';

interface FloatingMobileBarProps {
  phone: string;
  whatsappNumber: string;
  googleMapsQuery: string;
}

export const FloatingMobileBar: React.FC<FloatingMobileBarProps> = ({
  phone,
  whatsappNumber,
  googleMapsQuery,
}) => {
  const cleanPhone = phone.replace(/\s+/g, '');
  const cleanWhatsapp = whatsappNumber.replace(/\+/g, '').replace(/\s+/g, '');
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    googleMapsQuery
  )}`;
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    'Hi OFC Gym! I would like to inquire about gym timings and membership.'
  )}`;

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#050505]/95 border-t border-white/10 backdrop-blur-xl p-2.5 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={`tel:${cleanPhone}`}
          className="py-2.5 px-2 bg-white/5 border border-white/10 text-white hover:text-[#FF4E00] font-bold text-[10px] uppercase tracking-[0.15em] flex items-center justify-center gap-1.5 active:scale-95 transition-all text-center"
        >
          <Phone className="w-3.5 h-3.5 text-[#FF4E00] shrink-0" />
          <span>CALL</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-2 bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-bold text-[10px] uppercase tracking-[0.15em] flex items-center justify-center gap-1.5 active:scale-95 transition-all text-center"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>WHATSAPP</span>
        </a>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-2 bg-[#FF4E00] text-white font-black text-[10px] uppercase tracking-[0.15em] flex items-center justify-center gap-1.5 active:scale-95 transition-all text-center shadow-md"
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          <span>MAP</span>
        </a>
      </div>
    </div>
  );
};
