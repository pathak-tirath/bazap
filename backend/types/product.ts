import { Request } from "express";
import {z} from "zod"
import { patchProductSchema } from "../schemas/productSchema.ts";

export interface Product {
  product_id: string;
  title: string;
  description?: string | null;
  image_uri?: string | null;
  price: number;
}

type CreateProductBody = Omit<Product, "product_id">

type UpdateProductBody = z.infer<typeof patchProductSchema>
export type ProductRow = Omit<Product, "price"> & { price: string };

export interface ProductRequest extends Request {
  body: CreateProductBody;
}


export type UpdateProductRequest  = Request<{id:string}, unknown, UpdateProductBody>

