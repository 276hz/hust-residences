export interface NavLink {
  label: string;
  href: string;
}

export interface FloorPlan {
  id: string;
  type: string;
  area: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  description: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  type: string;
  priceFrom: string;
  highlight: boolean;
  features: readonly string[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: string;
  alt: string;
  category: string;
}

export interface NearbyPlace {
  name: string;
  time: string;
  category: string;
}

export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message?: string;
}
