export interface Product {
  id: string;
  name: string;
  hindiName: string;
  category: 'Fresh Cut' | 'Special Cut' | 'Organs' | 'Bulk';
  pricePerKg: number;
  unit: string;
  isAvailable: boolean;
  image: string;
  description: string;
  bestFor: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  isWholesale?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  location?: string;
  verified?: boolean;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: 'Shop' | 'Fresh Cut' | 'Packaging' | 'Hygiene';
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface ShopStatus {
  isOpen: boolean;
  manualOverride: boolean; // if true, manual status takes precedence
  openingTime: string;
  closingTime: string;
  noticeText: string;
  todayFreshArrivalKg: number;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  owner: string;
  established: number;
  phone: string;
  whatsapp: string;
  email: string;
  address: {
    street: string;
    landmark: string;
    area: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
  };
  googleMapsEmbedUrl: string;
  workingDays: string;
}

export interface BannerAnnouncement {
  active: boolean;
  text: string;
  type: 'info' | 'offer' | 'alert';
}

export interface ShopData {
  business: BusinessDetails;
  status: ShopStatus;
  banner: BannerAnnouncement;
  products: Product[];
  reviews: Review[];
  gallery: GalleryImage[];
  stats: {
    establishedYear: number;
    dailyFreshKg: number;
    happyCustomers: string;
    daysOpen: string;
  };
}

export interface ContactSubmission {
  id: string;
  name: string;
  phone: string;
  type: 'Retail' | 'Restaurant / Hotel' | 'Bulk Party Order' | 'General Query';
  message: string;
  timestamp: string;
}
