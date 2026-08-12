import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ChevronDown, Dumbbell, Compass, ArrowRight, ShieldCheck } from 'lucide-react';
import heroBgAsset from '../assets/images/ofc_hero_bg_1786506666614.jpg';
import { logoBase64 } from '../assets/logoBase64';

interface HeroProps {
  headline: string;
  subheading: string;
  googleMapsQuery: string;
  address: string;
  onOpenEnquiryModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  headline,
  subheading,
  googleMapsQuery,
  address,
  onOpenEnquiryModal,
}) => {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    googleMapsQuery
  )}`;

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 bg-[#050505]">
      {/* Background Image with Zoom Motion & Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          src={heroBgAsset}
          alt="OFC Gym Strength Floor"
          className="w-full h-full object-cover object-center grayscale contrast-125 opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-left pt-6 sm:pt-10">
        <div className="max-w-4xl space-y-6">
          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="w-2 h-2 bg-[#FF4E00] rounded-full animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/80 font-display">
              MUMBAI • OPPOSITE CHOWPATTY BEACH
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[52px] sm:text-[80px] lg:text-[104px] leading-[0.9] font-bold tracking-tight uppercase text-white font-display"
          >
            <span className="flex items-center gap-4 flex-wrap mb-2 sm:mb-0">
              <span>TRAIN HARD.</span>
              <img 
                src={logoBase64} 
                alt="OFC Gym Logo" 
                className="w-14 h-14 sm:w-20 sm:h-20 lg:w-28 lg:h-28 rounded-full border-2 sm:border-4 border-white/20 shadow-xl object-cover shrink-0" 
              />
            </span>
            <span className="text-transparent text-stroke-white block mt-2 lg:mt-4">
              LIVE STRONG.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="max-w-xl text-base sm:text-lg text-white/70 font-normal leading-relaxed font-sans"
          >
            {subheading}
          </motion.p>

          {/* Primary CTA Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="pt-4 flex flex-wrap items-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenEnquiryModal}
              className="bg-[#FF4E00] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-4 group hover:bg-[#e04500] transition-colors focus:outline-none shadow-lg shadow-[#FF4E00]/20 font-display"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('#membership')}
              className="border border-white/20 hover:bg-white hover:text-black text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all focus:outline-none font-display"
            >
              View Memberships
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 bg-white/5 hover:bg-white hover:text-black text-white/80 hover:text-black px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center gap-2 font-display"
            >
              <Compass className="w-4 h-4 text-[#FF4E00]" />
              Directions
            </motion.a>
          </motion.div>

          {/* Location Verification Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="pt-4 flex items-center gap-3 text-[11px] text-white/40 uppercase tracking-wider font-medium"
          >
            <ShieldCheck className="w-4 h-4 text-[#FF4E00] shrink-0" />
            <span>Verified Address: {address}</span>
          </motion.div>
        </div>
      </div>

      {/* Floating Info Cards */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="hidden lg:flex absolute bottom-12 right-12 z-20 gap-4"
      >
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-[#0A0A0A] border border-white/10 p-5 max-w-xs space-y-1 transition-colors hover:border-[#FF4E00]/50"
        >
          <p className="text-[10px] text-[#FF4E00] uppercase font-bold tracking-[0.2em]">LOCATION</p>
          <p className="text-sm font-black italic text-white uppercase tracking-tight">Opposite Chowpatty</p>
          <p className="text-xs text-white/50 font-light">21, Girgaon, Mumbai 400007</p>
        </motion.div>
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-[#0A0A0A] border border-white/10 p-5 max-w-xs space-y-1 transition-colors hover:border-[#FF4E00]/50"
        >
          <p className="text-[10px] text-[#FF4E00] uppercase font-bold tracking-[0.2em]">FACILITY</p>
          <p className="text-sm font-black italic text-white uppercase tracking-tight">Strength & Weights</p>
          <p className="text-xs text-white/50 font-light">Cardio, Free Weights & Racks</p>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white/40 hover:text-[#FF4E00] transition-colors flex flex-col items-center gap-1 focus:outline-none"
        aria-label="Scroll to About section"
      >
        <span className="text-[9px] tracking-[0.25em] uppercase font-bold">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#FF4E00]" />
      </motion.button>
    </section>
  );
};

