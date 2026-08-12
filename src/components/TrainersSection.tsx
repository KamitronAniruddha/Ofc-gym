import React from 'react';
import { motion } from 'motion/react';
import { Trainer } from '../types';
import { UserCheck, Edit2, Shield, Award } from 'lucide-react';

interface TrainersSectionProps {
  trainers: Trainer[];
  showTrainersSection: boolean;
  onOpenAdmin: () => void;
  onEnquireTrainer: (trainerName: string) => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({
  trainers,
  showTrainersSection,
  onOpenAdmin,
  onEnquireTrainer,
}) => {
  if (!showTrainersSection) return null;

  return (
    <section id="trainers" className="py-24 bg-[#050505] text-[#F5F5F5] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-px bg-[#FF4E00]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF4E00] font-display">
                Floor Guidance & Coaching
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white font-display">
              EXPERT FITNESS GUIDANCE
            </h2>
          </motion.div>

          <button
            onClick={onOpenAdmin}
            className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 self-start md:self-auto"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Manage Trainer Profiles</span>
          </button>
        </div>

        {/* Trainer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-[#0A0A0A] border border-white/10 hover:border-[#FF4E00]/40 transition-all duration-300 flex flex-col sm:flex-row overflow-hidden"
            >
              {/* Photo */}
              <div className="sm:w-2/5 relative h-64 sm:h-auto bg-black shrink-0 overflow-hidden group">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent sm:hidden" />
              </div>

              {/* Bio Details */}
              <div className="p-6 sm:w-3/5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#FF4E00]/10 border border-[#FF4E00]/20 text-[#FF4E00] text-[10px] font-bold uppercase tracking-widest">
                    <Award className="w-3 h-3" />
                    {trainer.experience}
                  </div>
                  <h3 className="text-xl font-black italic tracking-tighter text-white uppercase">{trainer.name}</h3>
                  <div className="text-xs font-bold text-white/80 uppercase">{trainer.role}</div>
                  <p className="text-xs text-[#FF4E00] font-semibold uppercase tracking-wider">{trainer.specialization}</p>
                  <p className="text-white/60 text-xs leading-relaxed pt-2 font-light">
                    {trainer.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] text-white/40 uppercase font-semibold tracking-wider">
                    OFC Gym Certified
                  </span>
                  <button
                    onClick={() => onEnquireTrainer(trainer.name)}
                    className="px-3 py-1.5 bg-[#FF4E00] hover:bg-[#e04500] text-white font-bold text-[10px] uppercase tracking-widest transition-colors"
                  >
                    Request Coaching
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

