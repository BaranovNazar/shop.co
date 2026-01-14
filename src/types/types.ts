// User types
export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface User {
  user_id: number;
  email: string;
  name: string;
}

// Cart types
export interface AddToCartData {
  good_id: number;
  user_id: number;
  quantity: number;
  total_price: number;
}

export interface DeleteFromCartData {
  user_id: number;
  good_id: number;
}

export interface CartItem {
  position_id: number;
  good_id: number;
  user_id: number;
  quantity: number;
  total_price: number;
  good?: {
    good_id: number;
    good_name: string;
    price: number;
    size: string;
    color: string;
    photos?: { photo: string }[];
  };
}

// Good types
export interface Good {
  goodId: number;
  goodName: string;
  price: number;
  photo: string | null;
  rating: number;
}

export interface GoodDetails {
  good_id: number;
  photos: string[] | null;
  description: string | null;
  rating: number;
  reviews: Review[];
}

export interface GoodInformation {
  materials: string;
  seasons: string;
}

export interface Review {
  rating: number;
  review: string;
  posted_at: string;
  username: string;
}

export interface FilterParams {
  category?: string;
  startPrice?: number;
  endPrice?: number;
  color?: string;
  size?: string;
  dressStyle?: string;
  sex?: string;
}

// Response type
export interface ApiResponse<T = any> {
  success: boolean;
  data: T | null;
  error: { message: string } | null;
}

export interface Review {
  review_id: number;
  good_id: number;
  user_id: number;
  rating: number;
  review: string;
  posted_at: string;
  username: string;
}

export interface AddReviewData {
  good_id: number;
  user_id: number;
  rating: number;
  review: string;
  username: string;
}

export interface WebsiteReview {
  review_id: number;
  user_id: number;
  rating: number;
  review: string;
  reviewer_name: string;
  created_at: string;
}

export interface OrderSummaryProps {
  subtotal: number;
  onCheckout?: () => void;
}

export interface FilterState {
  categories: string[];
  priceRange: { min: number; max: number };
  colors: string[];
  sizes: string[];
  dressStyles: string[];
  sex?: string;
}

export interface AvailableFilters {
  categories: string[];
  colors: string[];
  sizes: string[];
  dressStyles: string[];
  sex: string[];
  priceRange: {
    min: number;
    max: number;
  };
}

export interface FiltersProps {
  onFiltersChange?: (filters: FilterState) => void;
  loading?: boolean;
}