export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisine: string[];
  deliveryTime: { min: number; max: number };
  rating: number;
  reviewCount: number;
  priceRange: 1 | 2 | 3 | 4;
  dietaryOptions: string[];
  isOpen: boolean;
  isFeatured?: boolean;
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  dietaryTags: string[];
  isAvailable: boolean;
  preparationTime?: number;
}

export interface RestaurantWithMenu extends Restaurant {
  menu: MenuItem[];
  deliveryFee: number;
  minimumOrder: number;
  promotions: string[];
}

export interface RestaurantFilter {
  cuisine: string[];
  maxDeliveryTime: number | null;
  minRating: number | null;
  priceRange: (1 | 2 | 3 | 4)[];
  dietaryOptions: string[];
  isOpenNow: boolean;
  sortBy: 'rating' | 'deliveryTime' | 'priceAsc' | 'priceDesc';
}

export const CUISINE_OPTIONS = [
  'Nigerian',
  'Yoruba',
  'Igbo',
  'Hausa',
  'Continental',
  'Chinese',
  'Indian',
  'Italian',
  'Fast Food',
  'Seafood',
  'Grills',
  'Desserts',
] as const;

export const DIETARY_OPTIONS = [
  'Vegetarian',
  'Vegan',
  'Halal',
  'Gluten-Free',
  'Spicy Options',
  'Nut-Free',
] as const;

export const PRICE_RANGE_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: '₦500 - ₦1,500',
  2: '₦1,500 - ₦4,000',
  3: '₦4,000 - ₦8,000',
  4: '₦8,000+',
};

export const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'deliveryTime', label: 'Fastest Delivery' },
  { value: 'priceAsc', label: 'Price: Low to High' },
  { value: 'priceDesc', label: 'Price: High to Low' },
] as const;

export const DEFAULT_FILTER: RestaurantFilter = {
  cuisine: [],
  maxDeliveryTime: null,
  minRating: null,
  priceRange: [],
  dietaryOptions: [],
  isOpenNow: false,
  sortBy: 'rating',
};
