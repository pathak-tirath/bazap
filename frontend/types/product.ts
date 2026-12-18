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

export interface CreateProductInput {
  title: string;
  price: number;
  description?: string;
  image_uri?: string;
}

export type UpdateProductInput = Partial<CreateProductInput>;

export interface ApiProduct {
  product_id: string;
  title: string;
  price: number;
  description?: string | null;
  image_uri?: string | null;
}

export interface ProductListResponse {
  message: ApiProduct[];
}

export interface ProductResponse {
  message: string;
  product: ApiProduct;
}

export interface ProductDetailResponse {
  message: string;
  product: Omit<ApiProduct, "product_id">;
}
