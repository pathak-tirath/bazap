import { Request } from "express";

interface Product {
    product_id: number;
    title: string;
    description?: string;
    image_uri?: string;
    price: number;
}

type CreateProductBody = Omit<Product, "product_id">


export interface ProductRequest extends Request {
  body: CreateProductBody;
}
