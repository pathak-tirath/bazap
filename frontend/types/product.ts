export interface Product {
  product_id: string;
  title: string;
  category: string;
  description: string;
  image_uri: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  color: string;
}
