import React from 'react';
import { motion } from 'motion/react';

export const VideoSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0A0A0A] border-y border-white/5 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#FF4E00]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-3">
            <div className="w-8 h-px bg-[#FF4E00]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF4E00] font-display">
              See The Energy
            </span>
            <div className="w-8 h-px bg-[#FF4E00]" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white font-display">
            STEP INSIDE OFC GYM
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-5xl mx-auto w-full aspect-video rounded-xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-black group"
        >
          {/* YouTube Video iframe */}
          <iframe
            className="w-full h-full object-cover"
            src="https://www.youtube.com/embed/keRbtxHvfE0?si=22ZaUSE2bui0MaZe&autoplay=0&controls=1&rel=0&modestbranding=1"
            title="OFC GYM Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};
