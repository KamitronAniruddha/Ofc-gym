import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { GymBusinessConfig } from './types';
import { getStoredGymConfig, saveGymConfig, resetGymConfigToDefaults } from './utils/storage';
import { LoadingScreen } from './components/LoadingScreen';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { VideoSection } from './components/VideoSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { MembershipSection } from './components/MembershipSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TrainersSection } from './components/TrainersSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { FloatingMobileBar } from './components/FloatingMobileBar';
import { AdminConfigModal } from './components/AdminConfigModal';

export default function App() {
  const [config, setConfig] = useState<GymBusinessConfig>(() => getStoredGymConfig());
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  const handleSaveConfig = (updatedConfig: GymBusinessConfig) => {
    setConfig(updatedConfig);
    saveGymConfig(updatedConfig);
  };

  const handleResetConfig = () => {
    const defaultConfig = resetGymConfigToDefaults();
    setConfig(defaultConfig);
  };

  const handleOpenEnquiryForTopic = (topicName: string) => {
    setEnquiryTopic(topicName);
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDismissBanner = () => {
    setConfig((prev) => ({
      ...prev,
      announcement: { ...prev.announcement, enabled: false },
    }));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] font-sans selection:bg-[#FF4E00] selection:text-white">
      {/* Entrance Loading Animation Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen
            key="loading-screen"
            businessName={config.businessName}
            onComplete={() => setIsLoading(false)}
          />
        )}
      </AnimatePresence>

      {/* Top Announcement Banner */}
      <AnnouncementBanner
        config={config.announcement}
        onDismiss={handleDismissBanner}
      />

      {/* Navbar */}
      <Navbar
        businessName={config.businessName}
        phone={config.phone}
        googleMapsQuery={config.googleMapsQuery}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenEnquiryModal={() => handleOpenEnquiryForTopic('General Membership')}
      />

      {/* Hero Section */}
      <Hero
        headline={config.heroHeadline}
        subheading={config.heroSubheading}
        googleMapsQuery={config.googleMapsQuery}
        address={`${config.address}, ${config.landmark}`}
        onOpenEnquiryModal={() => handleOpenEnquiryForTopic('General Membership')}
      />

      {/* About Section */}
      <AboutSection
        businessName={config.businessName}
        address={`${config.address}, ${config.city}`}
      />

      {/* Video Section */}
      <VideoSection />

      {/* Facilities Section */}
      <FacilitiesSection
        facilities={config.facilities}
        onEnquireFacility={(facilityName) => handleOpenEnquiryForTopic(`Facility: ${facilityName}`)}
      />

      {/* Membership / Pricing Section */}
      <MembershipSection
        plans={config.membershipPlans}
        whatsappNumber={config.whatsappNumber}
        onSelectPlan={(planName) => handleOpenEnquiryForTopic(`Membership: ${planName}`)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Why Choose Us */}
      <WhyChooseUs businessName={config.businessName} />

      {/* Trainers Section */}
      <TrainersSection
        trainers={config.trainers}
        showTrainersSection={config.showTrainersSection}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onEnquireTrainer={(trainerName) => handleOpenEnquiryForTopic(`Coaching: ${trainerName}`)}
      />

      {/* Gallery Section */}
      <GallerySection items={config.gallery} />

      {/* Location Experience Section */}
      <LocationSection
        businessName={config.businessName}
        address={config.address}
        landmark={config.landmark}
        city={config.city}
        pincode={config.pincode}
        phone={config.phone}
        email={config.email}
        operatingHours={config.operatingHours}
        googleMapsQuery={config.googleMapsQuery}
        googleMapsEmbedUrl={config.googleMapsEmbedUrl}
      />

      {/* Enquiry Form Section */}
      <EnquirySection
        phone={config.phone}
        email={config.email}
        whatsappNumber={config.whatsappNumber}
        initialTopic={enquiryTopic}
      />

      {/* Footer */}
      <Footer
        businessName={config.businessName}
        address={config.address}
        landmark={config.landmark}
        city={config.city}
        pincode={config.pincode}
        phone={config.phone}
        email={config.email}
        operatingHours={config.operatingHours}
        googleMapsQuery={config.googleMapsQuery}
        onOpenEnquiryModal={() => handleOpenEnquiryForTopic('General Membership')}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Floating Mobile Bar */}
      <FloatingMobileBar
        phone={config.phone}
        whatsappNumber={config.whatsappNumber}
        googleMapsQuery={config.googleMapsQuery}
      />

      {/* Gym Owner Admin CMS Modal */}
      <AdminConfigModal
        config={config}
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />
    </div>
  );
}

