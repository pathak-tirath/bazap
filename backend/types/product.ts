export interface Product {
  product_id: string;
  title: string;
  description?: string | null;
  image_uri?: string | null;
  price: number;
}

export type ProductRow = Omit<Product, "price"> & { price: string };
