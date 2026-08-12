import React from 'react';
import { AnnouncementConfig } from '../types';
import { Sparkles, X, ChevronRight } from 'lucide-react';

interface AnnouncementBannerProps {
  config: AnnouncementConfig;
  onDismiss?: () => void;
}

export const AnnouncementBanner: React.FC<AnnouncementBannerProps> = ({ config, onDismiss }) => {
  if (!config.enabled || !config.message) return null;

  return (
    <div className="bg-[#FF4E00]/15 border-b border-[#FF4E00]/30 text-zinc-100 text-xs sm:text-sm py-2 px-4 transition-all duration-300 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 mx-auto sm:mx-0 overflow-hidden">
          <span className="inline-flex items-center gap-1 bg-[#FF4E00] text-white font-black italic px-2 py-0.5 text-[10px] tracking-widest uppercase shrink-0">
            <Sparkles className="w-3 h-3" />
            {config.badge}
          </span>
          <p className="truncate font-medium text-zinc-200">
            {config.message}
          </p>
          {config.linkUrl && (
            <a
              href={config.linkUrl}
              className="hidden md:inline-flex items-center gap-0.5 text-[#FF4E00] hover:text-white font-bold text-xs ml-1 transition-colors uppercase tracking-wider shrink-0"
            >
              {config.linkText || 'Learn More'}
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-zinc-400 hover:text-white p-1 transition-colors shrink-0"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
