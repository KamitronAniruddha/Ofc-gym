import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem } from '../types';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

interface GallerySectionProps {
  items: GalleryItem[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ items }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Equipment', 'Gym', 'Interior', 'Training'];

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <section id="gallery" className="py-24 bg-[#050505] text-[#F5F5F5] border-t border-white/10 relative">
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
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF4E00] font-display">
                Visual Tour
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white font-display">
              GYM GALLERY
            </h2>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition-all whitespace-nowrap focus:outline-none ${
                  activeCategory === cat
                    ? 'bg-[#FF4E00] text-white border border-[#FF4E00]'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                onClick={() => openLightbox(index)}
                className="group relative h-72 bg-[#0A0A0A] border border-white/10 hover:border-[#FF4E00]/50 cursor-pointer transition-all duration-300 overflow-hidden"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale contrast-125 group-hover:grayscale-0"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="self-end">
                    <span className="p-2.5 bg-black/80 text-[#FF4E00] border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 block">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-[#FF4E00] uppercase tracking-[0.2em]">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-black italic tracking-tighter text-white uppercase group-hover:text-[#FF4E00] transition-colors">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="text-xs text-white/60 font-light line-clamp-1">{item.caption}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && filteredItems[lightboxIndex] && (
            <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
              {/* Top Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 z-50 p-3 bg-white/10 text-white hover:text-[#FF4E00] border border-white/20 transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Left Nav Button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-8 z-50 p-3 bg-white/10 text-white hover:text-[#FF4E00] border border-white/20 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Right Nav Button */}
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-8 z-50 p-3 bg-white/10 text-white hover:text-[#FF4E00] border border-white/20 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Lightbox Image & Info */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-4 px-4"
              >
                <div className="relative border border-white/20 shadow-2xl max-h-[70vh] bg-black overflow-hidden">
                  <img
                    src={filteredItems[lightboxIndex].imageUrl}
                    alt={filteredItems[lightboxIndex].title}
                    className="max-h-[70vh] w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="text-center space-y-1">
                  <span className="text-xs font-bold text-[#FF4E00] uppercase tracking-[0.2em]">
                    {filteredItems[lightboxIndex].category} • Image {lightboxIndex + 1} of{' '}
                    {filteredItems.length}
                  </span>
                  <h4 className="text-xl font-black italic tracking-tighter text-white uppercase">
                    {filteredItems[lightboxIndex].title}
                  </h4>
                  {filteredItems[lightboxIndex].caption && (
                    <p className="text-xs text-white/60 max-w-xl mx-auto font-light">
                      {filteredItems[lightboxIndex].caption}
                    </p>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

