import React, { useState } from 'react';
import { GymBusinessConfig } from '../types';
import { X, Save, RotateCcw, Edit3, Settings, DollarSign, Clock, Phone, AlertCircle, Check } from 'lucide-react';

interface AdminConfigModalProps {
  config: GymBusinessConfig;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedConfig: GymBusinessConfig) => void;
  onReset: () => void;
}

export const AdminConfigModal: React.FC<AdminConfigModalProps> = ({
  config,
  isOpen,
  onClose,
  onSave,
  onReset,
}) => {
  const [formData, setFormData] = useState<GymBusinessConfig>(config);
  const [activeTab, setActiveTab] = useState<'general' | 'pricing' | 'announcement' | 'toggles'>('general');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleTextChange = (field: keyof GymBusinessConfig, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleHoursChange = (type: 'weekdays' | 'sunday', value: string) => {
    setFormData((prev) => ({
      ...prev,
      operatingHours: { ...prev.operatingHours, [type]: value },
    }));
  };

  const handleAnnouncementChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      announcement: { ...prev.announcement, [field]: value },
    }));
  };

  const handlePlanPriceChange = (index: number, newPriceDisplay: string) => {
    const updatedPlans = [...formData.membershipPlans];
    updatedPlans[index] = { ...updatedPlans[index], priceDisplay: newPriceDisplay };
    setFormData((prev) => ({ ...prev, membershipPlans: updatedPlans }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="bg-[#0A0A0A] border border-white/10 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative animate-in fade-in duration-200 text-[#F5F5F5]">
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FF4E00]/10 border border-[#FF4E00]/20 text-[#FF4E00] flex items-center justify-center">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black italic uppercase text-white tracking-tighter">
                Gym Owner Content Manager
              </h3>
              <p className="text-xs text-white/50 font-light">
                Live edit rates, contact details, hours & banners without changing code.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors"
            aria-label="Close Admin Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 bg-black/80 px-6 pt-2 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('general')}
            className={`px-4 py-3 text-[11px] font-bold uppercase tracking-widest border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'general'
                ? 'border-[#FF4E00] text-[#FF4E00]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Business & Contact
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('pricing')}
            className={`px-4 py-3 text-[11px] font-bold uppercase tracking-widest border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'pricing'
                ? 'border-[#FF4E00] text-[#FF4E00]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Membership Rates
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('announcement')}
            className={`px-4 py-3 text-[11px] font-bold uppercase tracking-widest border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'announcement'
                ? 'border-[#FF4E00] text-[#FF4E00]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Promo Banner
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('toggles')}
            className={`px-4 py-3 text-[11px] font-bold uppercase tracking-widest border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'toggles'
                ? 'border-[#FF4E00] text-[#FF4E00]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            Section Visibility
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => handleTextChange('phone', e.target.value)}
                    className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={formData.whatsappNumber}
                    onChange={(e) => handleTextChange('whatsappNumber', e.target.value)}
                    className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleTextChange('email', e.target.value)}
                  className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block mb-1">
                  Address
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleTextChange('address', e.target.value)}
                  className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-[10px] font-bold text-[#FF4E00] uppercase tracking-[0.2em] block">
                  Operating Hours
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-white/50 uppercase tracking-wider block mb-1">Monday – Saturday</span>
                    <input
                      type="text"
                      value={formData.operatingHours.weekdays}
                      onChange={(e) => handleHoursChange('weekdays', e.target.value)}
                      className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/50 uppercase tracking-wider block mb-1">Sunday</span>
                    <input
                      type="text"
                      value={formData.operatingHours.sunday}
                      onChange={(e) => handleHoursChange('sunday', e.target.value)}
                      className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-4">
              <div className="p-3 bg-black border border-white/10 text-xs text-white/60 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-[#FF4E00] shrink-0" />
                <span>
                  Update price display strings (e.g. "₹2,500 / month" or "[Contact Gym]").
                </span>
              </div>

              {formData.membershipPlans.map((plan, index) => (
                <div key={plan.id} className="p-4 bg-black border border-white/10 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-black italic text-white uppercase tracking-tighter">{plan.name}</span>
                    <span className="text-[10px] text-[#FF4E00] font-bold uppercase tracking-wider">{plan.duration}</span>
                  </div>
                  <input
                    type="text"
                    value={plan.priceDisplay}
                    onChange={(e) => handlePlanPriceChange(index, e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 focus:border-[#FF4E00] px-3 py-2 text-sm text-white focus:outline-none"
                    placeholder="e.g. ₹3,000 / month"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'announcement' && (
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer p-3 bg-black border border-white/10">
                <input
                  type="checkbox"
                  checked={formData.announcement.enabled}
                  onChange={(e) => handleAnnouncementChange('enabled', e.target.checked)}
                  className="w-4 h-4 text-[#FF4E00] focus:ring-[#FF4E00] bg-black border-white/20"
                />
                <span className="text-xs font-bold text-white uppercase tracking-wider">Enable Top Announcement Banner</span>
              </label>

              <div>
                <label className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block mb-1">
                  Badge Text
                </label>
                <input
                  type="text"
                  value={formData.announcement.badge}
                  onChange={(e) => handleAnnouncementChange('badge', e.target.value)}
                  className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-white/70 uppercase tracking-[0.2em] block mb-1">
                  Message
                </label>
                <input
                  type="text"
                  value={formData.announcement.message}
                  onChange={(e) => handleAnnouncementChange('message', e.target.value)}
                  className="w-full bg-black border border-white/10 focus:border-[#FF4E00] px-4 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'toggles' && (
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 bg-black border border-white/10 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider">Trainers Section</div>
                  <div className="text-[11px] text-white/50 font-light">Display trainer guidance cards</div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.showTrainersSection}
                  onChange={(e) => handleTextChange('showTrainersSection', e.target.checked)}
                  className="w-5 h-5 text-[#FF4E00] focus:ring-[#FF4E00] bg-black border-white/20"
                />
              </label>

              <label className="flex items-center justify-between p-4 bg-black border border-white/10 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider">Customer Reviews Section</div>
                  <div className="text-[11px] text-white/50 font-light">Show user testimonials once added</div>
                </div>
                <input
                  type="checkbox"
                  checked={formData.showTestimonialsSection}
                  onChange={(e) => handleTextChange('showTestimonialsSection', e.target.checked)}
                  className="w-5 h-5 text-[#FF4E00] focus:ring-[#FF4E00] bg-black border-white/20"
                />
              </label>
            </div>
          )}

          {/* Save / Reset Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onReset();
                setFormData(config);
                onClose();
              }}
              className="w-full sm:w-auto px-4 py-2.5 bg-white/5 hover:bg-white/10 text-rose-400 text-xs font-bold uppercase tracking-widest border border-white/10 flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to Defaults
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-[#FF4E00] hover:bg-[#e04500] text-white font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors shadow-lg"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Saved!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Configuration</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
