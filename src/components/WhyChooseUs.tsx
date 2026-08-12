import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Dumbbell, ShieldCheck, HeartHandshake, Zap, Clock } from 'lucide-react';

interface WhyChooseUsProps {
  businessName: string;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ businessName }) => {
  const valueProps = [
    {
      icon: MapPin,
      title: 'Chowpatty Prime Location',
      description:
        'Situated right at 21, opposite Chowpatty Beach in Girgaon, making daily workouts convenient for South Mumbai residents and professionals.',
    },
    {
      icon: Dumbbell,
      title: 'Dedicated Strength Racks',
      description:
        'Equipped with heavy barbells, power racks, dumbbell ranges, and isolator machines for serious strength progression.',
    },
    {
      icon: ShieldCheck,
      title: 'Affordable Premium Access',
      description:
        'High-standard gym equipment and well-maintained floor space offered at accessible, value-packed membership rates.',
    },
    {
      icon: HeartHandshake,
      title: 'Supportive & Disciplined Environment',
      description:
        'A clean, motivating workout atmosphere where members respect gym etiquette and focus on personal consistency.',
    },
    {
      icon: Zap,
      title: 'Versatile Training Zones',
      description:
        'Structured zones for cardio stamina, heavy free weight lifting, dynamic core drills, and bodyweight conditioning.',
    },
    {
      icon: Clock,
      title: 'Flexible Operating Hours',
      description:
        'Early morning and late evening opening hours from Monday through Saturday, plus weekend Sunday shifts.',
    },
  ];

  return (
    <section className="py-24 bg-[#050505] text-[#F5F5F5] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-px bg-[#FF4E00]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF4E00] font-display">
              Why Choose {businessName}
            </span>
            <div className="w-8 h-px bg-[#FF4E00]" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white font-display">
            THE CHOWPATTY FITNESS ADVANTAGE
          </h2>
          <p className="text-white/60 text-sm sm:text-base font-light">
            Everything you need for a consistent, results-oriented workout habit in Mumbai.
          </p>
        </motion.div>

        {/* 6 Grid Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {valueProps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group bg-[#0A0A0A] hover:bg-black border border-white/10 hover:border-[#FF4E00]/50 p-8 transition-all duration-300 relative overflow-hidden space-y-4"
              >
                <div className="w-12 h-12 bg-[#FF4E00]/10 border border-[#FF4E00]/20 text-[#FF4E00] flex items-center justify-center group-hover:bg-[#FF4E00] group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black italic tracking-tighter text-white uppercase group-hover:text-[#FF4E00] transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

