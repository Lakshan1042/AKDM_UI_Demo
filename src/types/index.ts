export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  unit: string;
  sellingPrice: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating?: number;
  ratingCount?: number;
  image: string;
  isDeal?: boolean;
  isPopular?: boolean;
  inStock: boolean;
  badge?: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  image: string;
  itemCount: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
