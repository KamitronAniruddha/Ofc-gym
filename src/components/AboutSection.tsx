import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Flame, Users, CheckCircle2 } from 'lucide-react';

interface AboutSectionProps {
  businessName: string;
  address: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ businessName, address }) => {
  const pillars = [
    {
      title: 'TRAIN',
      tagline: 'Structured fitness environment',
      description:
        'Equipped with essential strength machines, free weight racks, and cardio units designed to support every workout routine efficiently.',
      icon: Dumbbell,
    },
    {
      title: 'PERFORM',
      tagline: 'Build strength & consistency',
      description:
        'Focus on progressive overload, proper form execution, and daily discipline without unnecessary distractions or gimmicks.',
      icon: Flame,
    },
    {
      title: 'BELONG',
      tagline: 'Train in a motivating community',
      description:
        'Join a welcoming, respectful community of Mumbai fitness enthusiasts committed to showing up and putting in the work.',
      icon: Users,
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#050505] text-[#F5F5F5] relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Header Tag */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-8"
        >
          <div className="w-8 h-px bg-[#FF4E00]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF4E00]">
            About {businessName}
          </span>
        </motion.div>

        {/* Editorial Layout: Statement Left, Description Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-4"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white leading-tight font-display">
              A DEDICATED MUMBAI FITNESS DESTINATION AT CHOWPATTY.
            </h2>
            <p className="text-[#FF4E00] text-xs font-semibold tracking-[0.2em] uppercase font-display">
              Affordable • Premium • Disciplined • Accessible
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-5 text-white/60 text-sm sm:text-base leading-relaxed font-light"
          >
            <p>
              Located at <span className="text-white font-medium">{address}</span>, {businessName} provides an energetic and structured fitness space designed for individuals who value real training, consistent progress, and quality equipment.
            </p>
            <p>
              Whether your objective is heavy strength training, cardiovascular endurance, functional movement, or overall metabolic fitness, our gym floor provides the equipment and environment you need to stay on track.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-[11px] font-bold uppercase tracking-wider text-white/70">
              <span className="inline-flex items-center gap-1.5 bg-white/5 px-3 py-1.5 border border-white/10 text-white">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4E00]" /> Ground Floor Access
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/5 px-3 py-1.5 border border-white/10 text-white">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4E00]" /> Opposite Chowpatty Landmark
              </span>
            </div>
          </motion.div>
        </div>

        {/* Three Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -6 }}
                className="group bg-[#0A0A0A] hover:bg-black border border-white/10 hover:border-[#FF4E00]/50 p-8 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-[#FF4E00]/10 border border-[#FF4E00]/20 text-[#FF4E00] flex items-center justify-center transition-colors group-hover:bg-[#FF4E00] group-hover:text-white">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-black italic tracking-tighter text-white uppercase group-hover:text-[#FF4E00] transition-colors">
                      {pillar.title}
                    </div>
                    <div className="text-[10px] font-bold text-[#FF4E00] uppercase tracking-[0.15em] mt-0.5">
                      {pillar.tagline}
                    </div>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center text-[10px] font-bold uppercase tracking-widest text-white/30 group-hover:text-white/60 transition-colors">
                  <span>OFC GYM MUMBAI</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

