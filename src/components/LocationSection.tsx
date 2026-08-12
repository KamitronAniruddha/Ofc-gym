import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Copy, Check, Clock, Phone, Mail, Compass, ShieldCheck } from 'lucide-react';

interface LocationSectionProps {
  businessName: string;
  address: string;
  landmark: string;
  city: string;
  pincode: string;
  phone: string;
  email: string;
  operatingHours: {
    weekdays: string;
    sunday: string;
  };
  googleMapsQuery: string;
  googleMapsEmbedUrl: string;
}

export const LocationSection: React.FC<LocationSectionProps> = ({
  businessName,
  address,
  landmark,
  city,
  pincode,
  phone,
  email,
  operatingHours,
  googleMapsQuery,
  googleMapsEmbedUrl,
}) => {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${businessName}, ${address}, ${landmark}, ${city}, Maharashtra ${pincode}`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    googleMapsQuery
  )}`;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="location" className="py-24 bg-[#050505] text-[#F5F5F5] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-px bg-[#FF4E00]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF4E00] font-display">
              Visit Us in Mumbai
            </span>
            <div className="w-8 h-px bg-[#FF4E00]" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white font-display">
            PRIME CHOWPATTY LOCATION
          </h2>
          <p className="text-white/60 text-sm sm:text-base font-light">
            Easily accessible right opposite Chowpatty Beach. Visit us for a floor walkthrough or membership inquiry.
          </p>
        </motion.div>

        {/* Grid: Left Map, Right Address & Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map Embed Container */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-[#0A0A0A] border border-white/10 overflow-hidden relative shadow-2xl min-h-[380px] flex flex-col"
          >
            <iframe
              title={`${businessName} Location Map`}
              src={googleMapsEmbedUrl}
              className="w-full h-full min-h-[380px] border-0 filter grayscale contrast-125 invert opacity-80 hover:opacity-100 transition-opacity"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay Bar */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#050505]/95 border border-white/10 p-4 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3 z-10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#FF4E00]/20 text-[#FF4E00] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black italic text-white uppercase">{businessName} • Chowpatty</div>
                  <div className="text-[10px] text-white/50 uppercase tracking-wider">Verified Google Maps Destination</div>
                </div>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-2 bg-[#FF4E00] hover:bg-[#e04500] text-white font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5 transition-colors shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                Open in Maps
              </a>
            </div>
          </motion.div>

          {/* Right Info Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6 flex flex-col justify-between"
          >
            {/* Address Card */}
            <div className="bg-[#0A0A0A] border border-white/10 p-8 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF4E00]">
                    Official Address
                  </span>
                  <button
                    onClick={handleCopyAddress}
                    className="text-[10px] text-white/70 hover:text-white flex items-center gap-1 bg-white/5 px-2.5 py-1 border border-white/10 transition-colors uppercase tracking-wider"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="text-xl font-black italic tracking-tighter text-white uppercase">
                  {businessName}
                </div>
                <p className="text-white/70 text-sm leading-relaxed font-light">
                  {address}<br />
                  {landmark}<br />
                  {city}, Maharashtra {pincode}
                </p>
              </div>

              {/* Landmark Callout */}
              <div className="p-3 bg-black/60 border border-white/10 text-xs text-white/70 flex items-start gap-2.5 font-light">
                <ShieldCheck className="w-4 h-4 text-[#FF4E00] shrink-0 mt-0.5" />
                <span>Landmark: Directly opposite Girgaon Chowpatty beach promenade. Highly accessible via Marine Drive and Charni Road Station.</span>
              </div>

              {/* Operating Hours */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF4E00]">
                  <Clock className="w-4 h-4" />
                  <span>Operating Hours</span>
                </div>
                <div className="space-y-2 text-xs sm:text-sm text-white/80">
                  <div className="flex justify-between py-1 border-b border-white/10 font-medium">
                    <span className="text-white/50 uppercase tracking-wider text-[11px]">Monday – Saturday</span>
                    <span className="font-bold text-white">{operatingHours.weekdays.replace('Monday – Saturday: ', '')}</span>
                  </div>
                  <div className="flex justify-between py-1 font-medium">
                    <span className="text-white/50 uppercase tracking-wider text-[11px]">Sunday</span>
                    <span className="font-bold text-white">{operatingHours.sunday.replace('Sunday: ', '')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Button Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 bg-[#FF4E00] hover:bg-[#e04500] text-white font-bold text-xs uppercase tracking-[0.2em] text-center shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4" />
                GET DIRECTIONS
              </a>

              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="py-3.5 px-4 bg-white/5 border border-white/10 hover:bg-white hover:text-black text-white font-bold text-xs uppercase tracking-[0.2em] text-center transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#FF4E00]" />
                Call Desk
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

