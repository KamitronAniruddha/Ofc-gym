import React from 'react';
import { MapPin, Phone, Mail, Compass, MessageSquare, Heart, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  businessName: string;
  address: string;
  landmark: string;
  city: string;
  pincode: string;
  phone: string;
  email: string;
  operatingHours: {
    weekdays: string;
    sunday: string;
  };
  googleMapsQuery: string;
  onOpenEnquiryModal: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  businessName,
  address,
  landmark,
  city,
  pincode,
  phone,
  email,
  operatingHours,
  googleMapsQuery,
  onOpenEnquiryModal,
  onOpenAdmin,
}) => {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    googleMapsQuery
  )}`;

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

  // Schema.org Local Business Structured Data for SEO
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    name: businessName,
    description: 'Premium fitness studio in Chowpatty, Mumbai.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${address}, ${landmark}`,
      addressLocality: city,
      addressRegion: 'Maharashtra',
      postalCode: pincode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.9554,
      longitude: 72.8126,
    },
    telephone: phone,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '06:00',
        closes: '22:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '07:00',
        closes: '13:00',
      },
    ],
  };

  return (
    <footer className="bg-[#050505] text-[#F5F5F5] border-t border-white/10 pt-16 pb-24 sm:pb-12 relative overflow-hidden">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <Logo size="lg" showSubtitle={true} subtitleText="CHOWPATTY • MUMBAI" />

            <p className="text-white/60 text-xs sm:text-sm leading-relaxed max-w-md font-light">
              OFC Gym offers an affordable yet premium strength and fitness experience in Mumbai. Located opposite Chowpatty Beach with high-grade strength equipment and a results-driven atmosphere.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onOpenEnquiryModal}
                className="px-5 py-2.5 bg-[#FF4E00] hover:bg-[#e04500] text-white font-bold text-xs uppercase tracking-[0.2em] transition-all"
              >
                JOIN / ENQUIRE
              </button>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-white/5 hover:bg-white hover:text-black border border-white/10 text-white font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-1.5"
              >
                <Compass className="w-3.5 h-3.5 text-[#FF4E00]" />
                Directions
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF4E00]">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs text-white/60 hover:text-white transition-colors py-0.5 inline-block uppercase tracking-wider"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF4E00]">
              Location & Hours
            </h4>

            <div className="space-y-2 text-xs text-white/70 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FF4E00] shrink-0 mt-0.5" />
                <span>
                  {address}, {landmark}, {city}, Maharashtra {pincode}
                </span>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1">
                <div className="font-bold text-white uppercase text-[10px] tracking-wider">Hours:</div>
                <div className="text-white/60">{operatingHours.weekdays}</div>
                <div className="text-white/60">{operatingHours.sunday}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40">
          <div>
            © {new Date().getFullYear()} {businessName}. All rights reserved. Registered in Mumbai, Maharashtra.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenAdmin}
              className="text-white/40 hover:text-[#FF4E00] transition-colors uppercase tracking-wider text-[10px] font-bold"
            >
              Content Manager (CMS)
            </button>
            <span>•</span>
            <span className="text-white/30 uppercase tracking-widest text-[10px]">Opposite Chowpatty • 400007</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
