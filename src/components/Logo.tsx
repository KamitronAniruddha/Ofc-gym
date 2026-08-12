import React from 'react';
import { Dumbbell } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  subtitleText?: string;
  className?: string;
  animated?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showSubtitle = true,
  subtitleText = 'CHOWPATTY • MUMBAI',
  className = '',
  animated = false,
}) => {
  // Size configurations
  const config = {
    sm: {
      badge: 'w-8 h-8 text-sm',
      icon: 'w-4 h-4',
      title: 'text-lg',
      subtitle: 'text-[8px]',
      gap: 'gap-2',
      badgeBorder: 'border',
      dumbbellPlate: 'w-1 h-2.5',
    },
    md: {
      badge: 'w-10 h-10 text-xl',
      icon: 'w-5 h-5',
      title: 'text-2xl',
      subtitle: 'text-[9px]',
      gap: 'gap-2.5',
      badgeBorder: 'border-2',
      dumbbellPlate: 'w-1.5 h-3',
    },
    lg: {
      badge: 'w-12 h-12 text-2xl',
      icon: 'w-6 h-6',
      title: 'text-3xl',
      subtitle: 'text-[10px]',
      gap: 'gap-3',
      badgeBorder: 'border-2',
      dumbbellPlate: 'w-2 h-4',
    },
    xl: {
      badge: 'w-16 h-16 text-3xl',
      icon: 'w-8 h-8',
      title: 'text-5xl sm:text-6xl',
      subtitle: 'text-xs',
      gap: 'gap-4',
      badgeBorder: 'border-2',
      dumbbellPlate: 'w-2.5 h-5',
    },
  }[size];

  return (
    <div className={`flex items-center ${config.gap} select-none ${className}`}>
      {/* Emblem Badge with Dumbbell */}
      <div className="relative group shrink-0">
        {/* Glow backdrop on hover or animation */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#FF4E00] to-[#FF8700] rounded-none opacity-40 blur-sm group-hover:opacity-80 transition duration-300" />
        
        {/* Outer Hexagon / Shield Container */}
        <div
          className={`relative ${config.badge} bg-[#0A0A0A] ${config.badgeBorder} border-[#FF4E00] flex items-center justify-center shadow-2xl overflow-hidden transition-transform duration-300 group-hover:scale-105`}
          style={{ clipPath: 'polygon(12% 0, 100% 0, 100% 88%, 88% 100%, 0 100%, 0 12%)' }}
        >
          {/* Subtle diagonal stripe texture */}
          <div className="absolute inset-0 bg-[radial-gradient(#FF4E00_1px,transparent_1px)] [background-size:8px_8px] opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF4E00]/20 via-transparent to-black/80" />

          {/* Integrated Dumbbell & OFC Monogram */}
          <div className="relative z-10 flex items-center justify-center text-white">
            <Dumbbell className={`${config.icon} text-[#FF4E00] ${animated ? 'animate-pulse' : ''} drop-shadow-[0_0_8px_rgba(255,78,0,0.8)] transform -rotate-12 group-hover:rotate-0 transition-transform duration-300`} />
          </div>

          {/* High-voltage corner tag */}
          <div className="absolute top-0 right-0 w-2 h-2 bg-[#FF4E00]" />
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`${config.title} font-bold tracking-tight uppercase text-white font-display flex items-center`}>
            <span className="text-white">OFC</span>
            <span className="text-[#FF4E00] ml-1.5 font-bold drop-shadow-[0_0_12px_rgba(255,78,0,0.4)]">
              GYM
            </span>
          </span>
          {/* Tiny stylized dumbbell bar accent */}
          <div className="hidden sm:flex items-center gap-0.5 opacity-50">
            <div className="w-1 h-2.5 bg-[#FF4E00] rounded-xs" />
            <div className="w-2.5 h-0.5 bg-white" />
            <div className="w-1 h-2.5 bg-[#FF4E00] rounded-xs" />
          </div>
        </div>

        {showSubtitle && subtitleText && (
          <span className={`${config.subtitle} font-medium tracking-[0.2em] text-white/60 uppercase font-display mt-0.5 flex items-center gap-1.5`}>
            <span className="w-1.5 h-1.5 bg-[#FF4E00] inline-block rounded-full animate-ping shrink-0" />
            <span>{subtitleText}</span>
          </span>
        )}
      </div>
    </div>
  );
};
