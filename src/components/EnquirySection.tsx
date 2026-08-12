import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, CheckCircle2, AlertCircle, Loader2, Dumbbell, ShieldAlert } from 'lucide-react';
import { EnquiryFormData } from '../types';

interface EnquirySectionProps {
  phone: string;
  email: string;
  whatsappNumber: string;
  initialTopic?: string;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  phone,
  email,
  whatsappNumber,
  initialTopic = '',
}) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    email: '',
    fitnessGoal: 'General Fitness & Muscle Gain',
    preferredMembership: initialTopic || 'Quarterly Plan Inquiry',
    message: initialTopic ? `Hello, I would like to inquire about ${initialTopic}.` : '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fitnessGoals = [
    'General Fitness & Muscle Gain',
    'Heavy Strength & Powerlifting',
    'Fat Loss & Conditioning',
    'Personal Coaching & Guidance',
    'Cardio Stamina & Endurance',
  ];

  const membershipOptions = [
    'Starter Plan (1 Month)',
    'Quarterly Power (3 Months)',
    'Annual Elite (1 Year)',
    'Day / Trial Visit Inquiry',
    'General Inquiry',
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    // Simulate reliable enquiry delivery
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const cleanWhatsappNumber = whatsappNumber.replace(/\+/g, '').replace(/\s+/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsappNumber}?text=${encodeURIComponent(
    `Hello OFC Gym! My name is ${formData.name || 'Member'}. I am inquiring about ${
      formData.preferredMembership
    }. Goal: ${formData.fitnessGoal}. ${formData.message}`
  )}`;

  return (
    <section id="contact" className="py-24 bg-[#050505] text-[#F5F5F5] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-px bg-[#FF4E00]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF4E00] font-display">
                Start Your Journey
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tight text-white leading-none font-display">
              GET IN TOUCH WITH OFC GYM
            </h2>

            <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light">
              Have questions about membership packages, gym equipment, or timing? Send us an inquiry form or reach out directly on WhatsApp.
            </p>

            {/* Quick Contact Badges */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="p-4 bg-[#0A0A0A] border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#FF4E00]/10 border border-[#FF4E00]/20 text-[#FF4E00] flex items-center justify-center shrink-0">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-[#FF4E00] uppercase tracking-[0.2em]">GYM LOCATION</div>
                  <div className="text-sm font-bold text-white">21, opposite Chowpatty, Mumbai 400007</div>
                </div>
              </div>

              <div className="p-4 bg-[#0A0A0A] border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.2em]">DIRECT WHATSAPP</div>
                  <div className="text-sm font-bold text-white">{phone}</div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-[10px] uppercase tracking-widest transition-colors shrink-0"
                >
                  Chat Now
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-[#0A0A0A] border border-white/10 p-8 sm:p-10 shadow-2xl relative"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black italic tracking-tighter text-white uppercase">
                    ENQUIRY RECEIVED!
                  </h3>
                  <p className="text-white/70 text-sm max-w-md mx-auto font-light">
                    Thank you, <span className="text-[#FF4E00] font-bold">{formData.name}</span>. Our team at OFC Gym Chowpatty will reach out to you shortly via phone or WhatsApp.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          fitnessGoal: 'General Fitness & Muscle Gain',
                          preferredMembership: 'Quarterly Plan Inquiry',
                          message: '',
                        });
                      }}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-widest border border-white/10 transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Chat Instant on WhatsApp
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="space-y-1">
                    <h3 className="text-xl font-black italic tracking-tighter text-white uppercase">
                      SEND MEMBERSHIP ENQUIRY
                    </h3>
                    <p className="text-xs text-white/50 font-light">
                      Fill in your details to receive membership plans and schedule a gym visit.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3 bg-rose-950/60 border border-rose-500/50 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Rahul Sharma"
                        required
                        className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 98200 12345"
                        required
                        className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block">
                        Email Address (Optional)
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. rahul@example.com"
                        className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Preferred Plan */}
                    <div className="space-y-1.5">
                      <label htmlFor="preferredMembership" className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block">
                        Preferred Membership
                      </label>
                      <select
                        id="preferredMembership"
                        name="preferredMembership"
                        value={formData.preferredMembership}
                        onChange={handleInputChange}
                        className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                      >
                        {membershipOptions.map((opt, i) => (
                          <option key={i} value={opt} className="bg-black text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Fitness Goal */}
                  <div className="space-y-1.5">
                    <label htmlFor="fitnessGoal" className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block">
                      Primary Fitness Goal
                    </label>
                    <select
                      id="fitnessGoal"
                      name="fitnessGoal"
                      value={formData.fitnessGoal}
                      onChange={handleInputChange}
                      className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    >
                      {fitnessGoals.map((goal, i) => (
                        <option key={i} value={goal} className="bg-black text-white">
                          {goal}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block">
                      Your Message / Specific Question
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your fitness schedule or any specific questions..."
                      className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-3.5 bg-[#FF4E00] hover:bg-[#e04500] text-white font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 focus:outline-none disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>SENDING...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>SEND ENQUIRY</span>
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 px-6 bg-emerald-950/60 border border-emerald-500/40 hover:bg-emerald-900/60 text-emerald-400 font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      CHAT ON WHATSAPP
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

