import { ShopData } from '../types';

export const defaultShopData: ShopData = {
  business: {
    name: 'GOOD LUCK CHICKEN SHOP',
    tagline: 'Fresh & Hygienic Chicken Since 2015',
    owner: 'Rahmat Ali',
    established: 2015,
    phone: '+918604230358',
    whatsapp: '918604230358',
    email: 'afsarsdr4@gmail.com',
    address: {
      street: 'Lumbani Road',
      landmark: 'Near Vridha Ashram',
      area: 'Purani Naugarh',
      city: 'Siddharth Nagar',
      state: 'Uttar Pradesh',
      country: 'India',
      pincode: '272207'
    },
    googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3546.8523412354!2d83.1345!3d27.2885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjd2MTcnMTguNiJOIDgzwrAwOCcwNC4yIkU!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin',
    workingDays: 'Every Day (Monday to Sunday)'
  },
  status: {
    isOpen: true,
    manualOverride: false,
    openingTime: '06:00 AM',
    closingTime: '10:00 PM',
    noticeText: 'Fresh batch of 100kg chicken arrived this morning at 6:00 AM!',
    todayFreshArrivalKg: 100
  },
  banner: {
    active: true,
    text: '🔥 Today\'s Special: Pure Fresh Daily Cut Chicken available now! Call or WhatsApp for express local home delivery in Siddharth Nagar.',
    type: 'offer'
  },
  stats: {
    establishedYear: 2015,
    dailyFreshKg: 100,
    happyCustomers: '10,000+',
    daysOpen: '365 Days'
  },
  products: [
    {
      id: 'prod-1',
      name: 'Whole Chicken',
      hindiName: 'सगड़ा चिकन (Whole Dressed)',
      category: 'Fresh Cut',
      pricePerKg: 220,
      unit: 'kg',
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=800&auto=format&fit=crop',
      description: 'Freshly dressed complete chicken. Cleaned, washed, and prepared under strict hygiene standards.',
      bestFor: ['Roast Chicken', 'Whole Tandoori', 'Party Orders', 'Family Feasts']
    },
    {
      id: 'prod-2',
      name: 'Chicken Curry Cut',
      hindiName: 'चिकन करी कट (Standard Cut)',
      category: 'Fresh Cut',
      pricePerKg: 240,
      unit: 'kg',
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=800&auto=format&fit=crop',
      description: 'Expertly carved bone-in medium sized juicy chicken pieces, ideal for rich Indian curries.',
      bestFor: ['Desi Chicken Gravy', 'Korma', 'Handi Chicken', 'Butter Chicken']
    },
    {
      id: 'prod-3',
      name: 'Chicken Boneless',
      hindiName: 'बोनलेस चिकन (Boneless Cubes)',
      category: 'Special Cut',
      pricePerKg: 320,
      unit: 'kg',
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800&auto=format&fit=crop',
      description: 'Succulent 100% boneless muscle cuts carefully trimmed of all fat and cartilage.',
      bestFor: ['Chicken Tikka', 'Chilli Chicken', 'Kebab', 'Rolls & Wraps']
    },
    {
      id: 'prod-4',
      name: 'Chicken Breast',
      hindiName: 'चिकन ब्रेस्ट (Breast Fillet)',
      category: 'Special Cut',
      pricePerKg: 300,
      unit: 'kg',
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=800&auto=format&fit=crop',
      description: 'Lean, high-protein tender chicken breasts. Perfect for fitness enthusiasts and diet recipes.',
      bestFor: ['Grilled Chicken', 'Diet Meal Prep', 'Pan Seared Fillet', 'Salads']
    },
    {
      id: 'prod-5',
      name: 'Chicken Wings',
      hindiName: 'चिकन विंग्स (Fresh Wings)',
      category: 'Special Cut',
      pricePerKg: 210,
      unit: 'kg',
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=800&auto=format&fit=crop',
      description: 'Juicy chicken wings with skin or skinless as per requirement. Perfect for snacks.',
      bestFor: ['Crispy Wings', 'Barbecue Wings', 'Fry Snack', 'Tandoori Wings']
    },
    {
      id: 'prod-6',
      name: 'Chicken Leg Piece',
      hindiName: 'चिकन लेग / ड्रमस्टिक (Legs)',
      category: 'Special Cut',
      pricePerKg: 280,
      unit: 'kg',
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=800&auto=format&fit=crop',
      description: 'Meaty leg drumsticks and thighs with soft joints, loved by kids and adults alike.',
      bestFor: ['Leg Roast', 'Chicken Biryani', 'Fry Drumsticks', 'Tandoori Leg']
    },
    {
      id: 'prod-7',
      name: 'Chicken Liver & Pota',
      hindiName: 'चिकन कलेजी पोता (Liver / Gizzard)',
      category: 'Organs',
      pricePerKg: 180,
      unit: 'kg',
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
      description: 'Nutrient-rich, fresh chicken liver and gizzard, cleaned thoroughly in cold mineral water.',
      bestFor: ['Kaleji Fry', 'Spicy Liver Masala', 'Dry Fry']
    },
    {
      id: 'prod-8',
      name: 'Chicken Keema',
      hindiName: 'चिकन कीमा (Fresh Minced Chicken)',
      category: 'Special Cut',
      pricePerKg: 340,
      unit: 'kg',
      isAvailable: true,
      image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop',
      description: 'Freshly minced chicken meat carved on demand, soft and smooth texture.',
      bestFor: ['Keema Paratha', 'Chicken Momos', 'Seekh Kebab', 'Keema Curry']
    }
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Vikram Pratap Singh',
      rating: 5,
      date: '2 Days Ago',
      comment: 'Best chicken shop in Naugarh, Siddharth Nagar! Rahmat Ali bhai gives the freshest cut every morning. Very clean and hygienic.',
      location: 'Purani Naugarh',
      verified: true
    },
    {
      id: 'rev-2',
      author: 'Hotel Royal Palace Chef',
      rating: 5,
      date: '1 Week Ago',
      comment: 'We source 25kg+ fresh chicken daily for our hotel restaurant from Good Luck Chicken Shop. Unmatched quality, timely delivery, and precise custom cutting.',
      location: 'Lumbani Road',
      verified: true
    },
    {
      id: 'rev-3',
      author: 'Mohd Arshad',
      rating: 5,
      date: '2 Weeks Ago',
      comment: 'I ordered boneless and breast cuts for my home party. Meat was tender, well cleaned, and packed in clean food-grade bags. Highly recommended!',
      location: 'Siddharth Nagar City',
      verified: true
    },
    {
      id: 'rev-4',
      author: 'Sunil Kumar Gupta',
      rating: 5,
      date: '1 Month Ago',
      comment: 'Trusted shop since 2015. Fair daily market rates and completely honest weight measurements. The owner Rahmat Ali is very polite.',
      location: 'Near Vridha Ashram',
      verified: true
    }
  ],
  gallery: [
    {
      id: 'gal-1',
      url: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=800&auto=format&fit=crop',
      title: 'Fresh Daily Arrival',
      category: 'Shop'
    },
    {
      id: 'gal-2',
      url: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=800&auto=format&fit=crop',
      title: 'Expert Precision Cutting',
      category: 'Fresh Cut'
    },
    {
      id: 'gal-3',
      url: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800&auto=format&fit=crop',
      title: '100% Hygienic Food Packaging',
      category: 'Packaging'
    },
    {
      id: 'gal-4',
      url: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=800&auto=format&fit=crop',
      title: 'Fresh Leg & Drumstick Cuts',
      category: 'Fresh Cut'
    },
    {
      id: 'gal-5',
      url: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=800&auto=format&fit=crop',
      title: 'Clean Sanitized Counter',
      category: 'Hygiene'
    },
    {
      id: 'gal-6',
      url: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
      title: 'Bulk Restaurant Delivery Service',
      category: 'Shop'
    }
  ]
};
