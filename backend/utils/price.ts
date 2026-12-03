import { Product, ProductRow } from "../types/product.ts";

export const toProduct = (row: ProductRow): Product => ({
  ...row,
  price: Number(row.price),
});