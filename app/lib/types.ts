// /app/lib/types.ts
export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  ratingValue: number;
  ratingCount: number;
  isHot: boolean;
  colors: { name: string; hex: string; imageUrl: string }[];
  category: 'Nike' | 'Adidas' | 'Puma' | 'Redtape'; 
  imageUrl: string;
  // Extended fields (optional for backward compat)
  sizes?: number[];
  description?: string;
  stock?: 'in_stock' | 'low_stock' | 'out_of_stock';
  highlights?: string[];
  reviews?: { author: string; rating: number; comment: string; date: string }[];
};

export interface Filters {
  brands: string[];
  colors: string[];
  priceRange: { min: number; max: number };
  sizes?: number[];
  rating?: number;
  availability?: boolean;
}