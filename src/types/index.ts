export interface Facility {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  isVerified: boolean;
  features?: string[];
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  priceDisplay: string; // e.g., "[Editable Price]" or "₹2,500 / mo"
  isPopular?: boolean;
  badgeText?: string;
  features: string[];
  ctaText: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  bio: string;
  image: string;
  socials?: {
    instagram?: string;
    phone?: string;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Gym' | 'Equipment' | 'Training' | 'Interior';
  imageUrl: string;
  caption?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  rating: number;
  review: string;
  date: string;
  avatar?: string;
}

export interface AnnouncementConfig {
  enabled: boolean;
  badge: string;
  message: string;
  linkText?: string;
  linkUrl?: string;
}

export interface GymBusinessConfig {
  businessName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheading: string;
  address: string;
  landmark: string;
  area: string;
  city: string;
  pincode: string;
  state: string;
  googleMapsQuery: string;
  googleMapsEmbedUrl: string;
  phone: string;
  email: string;
  whatsappNumber: string;
  operatingHours: {
    weekdays: string;
    sunday: string;
  };
  announcement: AnnouncementConfig;
  facilities: Facility[];
  membershipPlans: MembershipPlan[];
  trainers: Trainer[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  showTestimonialsSection: boolean;
  showTrainersSection: boolean;
}

export interface EnquiryFormData {
  name: string;
  phone: string;
  email: string;
  fitnessGoal: string;
  preferredMembership: string;
  message: string;
}
