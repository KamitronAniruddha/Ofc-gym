import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Settings, ChevronRight } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  businessName: string;
  phone: string;
  googleMapsQuery: string;
  onOpenAdmin: () => void;
  onOpenEnquiryModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  businessName,
  phone,
  googleMapsQuery,
  onOpenAdmin,
  onOpenEnquiryModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Membership', href: '#membership' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    googleMapsQuery
  )}`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/10 h-[80px] flex items-center shadow-2xl'
            : 'bg-black/40 backdrop-blur-md border-b border-white/10 h-[80px] flex items-center'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          {/* Logo Brand */}
          <a
            href="#home"
            className="group flex items-center focus:outline-none"
            aria-label="OFC Gym Home"
          >
            <Logo size="md" showSubtitle={true} subtitleText="CHOWPATTY • MUMBAI" />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-8 text-[12px] uppercase tracking-[0.2em] font-semibold font-display">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-white/80 hover:text-[#FF4E00] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#FF4E00] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Owner CMS Trigger */}
            <button
              onClick={onOpenAdmin}
              className="px-3.5 py-2.5 bg-white/5 border border-white/10 hover:border-white/30 text-white/70 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 focus:outline-none font-display"
              title="Open Owner Content Manager"
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden md:inline">CMS</span>
            </button>

            {/* Primary Enquire CTA */}
            <button
              onClick={onOpenEnquiryModal}
              className="bg-white text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-[#FF4E00] hover:text-white transition-colors focus:outline-none shadow-md font-display"
            >
              ENQUIRE NOW
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={onOpenAdmin}
              className="p-2 bg-white/5 border border-white/10 text-white/70 hover:text-white text-xs transition-all focus:outline-none"
              title="Open Owner Content Manager"
            >
              <Settings className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 bg-white/5 border border-white/10 text-white hover:text-[#FF4E00] focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Screen Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#050505]/98 backdrop-blur-2xl flex flex-col justify-between p-6 overflow-y-auto animate-in fade-in duration-200">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <Logo size="md" showSubtitle={true} subtitleText="CHOWPATTY • MUMBAI" />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 bg-white/5 border border-white/10 text-white/80 hover:text-[#FF4E00] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="py-8 my-auto flex flex-col gap-3">
            {navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="group flex items-center justify-between py-2.5 text-2xl font-black italic tracking-tighter uppercase text-white hover:text-[#FF4E00] transition-colors border-b border-white/10"
                style={{ animationDelay: `${idx * 40}ms` }}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-6 h-6 text-white/30 group-hover:text-[#FF4E00] transition-colors transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiryModal();
              }}
              className="w-full py-3.5 bg-[#FF4E00] text-white font-bold text-xs uppercase tracking-[0.2em] text-center shadow-lg hover:bg-[#e04500] transition-colors"
            >
              START YOUR JOURNEY NOW
            </button>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="py-3 px-3 bg-white/5 border border-white/10 text-white hover:text-[#FF4E00] text-[11px] uppercase font-bold tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF4E00]" />
                Call Gym
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-3 bg-white/5 border border-white/10 text-white hover:text-[#FF4E00] text-[11px] uppercase font-bold tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF4E00]" />
                Directions
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
