import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Facility } from '../types';
import { Dumbbell, ShieldCheck, Info, ChevronRight, X, Sparkles } from 'lucide-react';

interface FacilitiesSectionProps {
  facilities: Facility[];
  onEnquireFacility: (facilityName: string) => void;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({
  facilities,
  onEnquireFacility,
}) => {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(facilities.map((f) => f.category)))];

  const filteredFacilities =
    filterCategory === 'All'
      ? facilities
      : facilities.filter((f) => f.category === filterCategory);

  return (
    <section id="facilities" className="py-24 bg-[#050505] text-[#F5F5F5] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-px bg-[#FF4E00]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF4E00] font-display">
                Gym Facilities & Equipment
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white font-display">
              BUILT FOR REAL WORKOUTS
            </h2>
          </motion.div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition-all whitespace-nowrap focus:outline-none ${
                  filterCategory === cat
                    ? 'bg-[#FF4E00] text-white border border-[#FF4E00]'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Desktop Grid / Mobile Card Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredFacilities.map((facility, index) => {
              const isFeatured = index === 0 && filterCategory === 'All';
              return (
                <motion.div
                  key={facility.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -6 }}
                  className={`group bg-[#0A0A0A] border border-white/10 hover:border-[#FF4E00]/50 overflow-hidden transition-all duration-300 flex flex-col justify-between ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {/* Image Container */}
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-black">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 grayscale contrast-125 group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/20 to-transparent" />

                    {/* Category Pill */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 bg-[#050505] border border-white/10 text-[#FF4E00] text-[10px] font-bold uppercase tracking-widest">
                        {facility.category}
                      </span>
                    </div>

                    {facility.isVerified && (
                      <div className="absolute top-4 right-4 z-10 bg-white/10 border border-white/20 text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 backdrop-blur-md">
                        <ShieldCheck className="w-3 h-3 text-[#FF4E00]" />
                        Verified
                      </div>
                    )}
                  </div>

                  {/* Card Info Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-black italic tracking-tighter text-white uppercase group-hover:text-[#FF4E00] transition-colors">
                        {facility.title}
                      </h3>
                      <p className="text-white/60 text-xs sm:text-sm line-clamp-2 leading-relaxed font-light">
                        {facility.description}
                      </p>
                    </div>

                    {facility.features && facility.features.length > 0 && (
                      <ul className="space-y-1.5 pt-2 border-t border-white/10">
                        {facility.features.slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="text-xs text-white/80 flex items-center gap-2 font-medium">
                            <span className="w-1.5 h-1.5 bg-[#FF4E00] shrink-0" />
                            <span className="truncate">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="pt-4 flex items-center justify-between border-t border-white/10">
                      <button
                        onClick={() => setSelectedFacility(facility)}
                        className="text-[11px] font-bold text-[#FF4E00] hover:text-white flex items-center gap-1 transition-colors uppercase tracking-widest"
                      >
                        <span>Explore Details</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => onEnquireFacility(facility.title)}
                        className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-[#FF4E00] hover:border-[#FF4E00] text-white text-[10px] font-bold uppercase tracking-widest transition-colors"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Facility Detail Modal */}
        <AnimatePresence>
          {selectedFacility && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0A0A0A] border border-white/20 max-w-lg w-full overflow-hidden shadow-2xl relative"
              >
                <button
                  onClick={() => setSelectedFacility(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-black/80 text-white/80 hover:text-white border border-white/20 transition-colors"
                  aria-label="Close detail modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative h-56">
                  <img
                    src={selectedFacility.image}
                    alt={selectedFacility.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-[#FF4E00]/20 border border-[#FF4E00]/40 text-[#FF4E00] text-[10px] font-bold uppercase tracking-widest">
                      {selectedFacility.category}
                    </span>
                    {selectedFacility.isVerified && (
                      <span className="text-xs text-white/80 font-medium flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#FF4E00]" /> Verified Equipment
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-black italic tracking-tighter text-white uppercase">
                    {selectedFacility.title}
                  </h3>

                  <p className="text-white/70 text-sm leading-relaxed font-light">
                    {selectedFacility.description}
                  </p>

                  {selectedFacility.features && selectedFacility.features.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <h4 className="text-[10px] font-bold text-[#FF4E00] uppercase tracking-[0.2em]">
                        Key Specifications & Features:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedFacility.features.map((feat, i) => (
                          <div key={i} className="text-xs text-white bg-black/50 p-2.5 border border-white/10 flex items-center gap-2">
                            <Dumbbell className="w-3.5 h-3.5 text-[#FF4E00] shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 flex gap-3">
                    <button
                      onClick={() => {
                        const name = selectedFacility.title;
                        setSelectedFacility(null);
                        onEnquireFacility(name);
                      }}
                      className="flex-1 py-3.5 bg-[#FF4E00] hover:bg-[#e04500] text-white font-bold text-xs uppercase tracking-[0.2em] text-center transition-colors"
                    >
                      Enquire About {selectedFacility.title}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

