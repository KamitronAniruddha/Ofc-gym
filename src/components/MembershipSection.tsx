import React from 'react';
import { motion } from 'motion/react';
import { MembershipPlan } from '../types';
import { Check, MessageSquare, Sparkles, HelpCircle, Edit3 } from 'lucide-react';

interface MembershipSectionProps {
  plans: MembershipPlan[];
  whatsappNumber: string;
  onSelectPlan: (planName: string) => void;
  onOpenAdmin: () => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({
  plans,
  whatsappNumber,
  onSelectPlan,
  onOpenAdmin,
}) => {
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(
    /\+/g,
    ''
  )}?text=${encodeURIComponent('Hi OFC Gym! I would like to inquire about membership plans and pricing.')}`;

  return (
    <section id="membership" className="py-24 bg-[#050505] text-[#F5F5F5] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF4E00]/10 border border-[#FF4E00]/20 text-[#FF4E00] text-[11px] font-semibold uppercase tracking-[0.2em] font-display">
            <Sparkles className="w-3.5 h-3.5" />
            Flexible Gym Membership
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white font-display">
            TRANSPARENT & AFFORDABLE FITNESS
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light font-sans">
            Choose a plan tailored to your fitness objectives. Contact our team directly opposite Chowpatty for exact rates, student offers, or personalized membership packages.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
          {plans.map((plan, idx) => {
            const isPopular = plan.isPopular;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -8 }}
                className={`relative bg-[#0A0A0A] p-8 border transition-all duration-300 flex flex-col justify-between ${
                  isPopular
                    ? 'border-[#FF4E00] bg-black shadow-2xl'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF4E00] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1">
                    {plan.badgeText || 'RECOMMENDED'}
                  </div>
                )}

                <div className="space-y-6">
                  {/* Plan Header */}
                  <div>
                    <h3 className="text-xl font-black italic text-white uppercase tracking-tighter">
                      {plan.name}
                    </h3>
                    <p className="text-[10px] font-bold text-[#FF4E00] uppercase tracking-[0.2em] mt-1">
                      {plan.duration}
                    </p>
                  </div>

                  {/* Price Tag */}
                  <div className="py-3 border-y border-white/10">
                    <div className="text-2xl sm:text-3xl font-black italic text-white">
                      {plan.priceDisplay}
                    </div>
                    <p className="text-[10px] text-white/40 uppercase tracking-wider mt-1">
                      Rates configurable by Gym Owner in Admin CMS
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-white/80 font-medium">
                        <div className="w-4 h-4 bg-[#FF4E00]/20 text-[#FF4E00] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plan CTAs */}
                <div className="pt-8 space-y-3 mt-6 border-t border-white/10">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full py-3.5 font-bold text-xs uppercase tracking-[0.2em] transition-all ${
                      isPopular
                        ? 'bg-[#FF4E00] hover:bg-[#e04500] text-white shadow-lg'
                        : 'bg-white/5 hover:bg-white hover:text-black text-white border border-white/10'
                    }`}
                  >
                    {plan.ctaText || 'Enquire Now'}
                  </motion.button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/30 text-emerald-400 font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Talk To Us / Need Help Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0A0A0A] border border-white/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FF4E00]/10 border border-[#FF4E00]/20 text-[#FF4E00] flex items-center justify-center shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-black italic text-white uppercase tracking-tight">
                Need help choosing a plan? Talk to us.
              </h4>
              <p className="text-white/60 text-xs sm:text-sm mt-0.5 font-light">
                Our team at Chowpatty is ready to answer questions regarding membership rates, timings, or trial visits.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => onSelectPlan('Custom Plan Guidance')}
              className="w-full md:w-auto px-6 py-3 bg-[#FF4E00] hover:bg-[#e04500] text-white font-bold text-xs uppercase tracking-[0.2em] transition-all whitespace-nowrap"
            >
              Get Custom Guidance
            </button>
            <button
              onClick={onOpenAdmin}
              className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap"
              title="Edit prices in CMS"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Pricing</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

