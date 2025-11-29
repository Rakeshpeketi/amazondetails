export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  rating: number;
  reviewCount: number;
  isPrime?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type ViewState = 'HOME' | 'PRODUCT_DETAILS' | 'CHECKOUT';

export interface UserReview {
  user: string;
  comment: string;
  rating: number;
}