import type { Request, Response } from "express";
import { pool } from "../database/db.ts";
import type { ProductRequest, ProductRow, UpdateProductRequest } from "../types/product.ts";
import { toProduct } from "../utils/price.ts";

export const getAllProducts = async (req: Request, res: Response) => {
  const result = await pool.query(
    `SELECT * FROM products ORDER BY created_at DESC`,
  );
  res.json({ message: result.rows.map((row) => toProduct(row)) });
};
export const getProduct = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const productId = req.params.id;
  const result = await pool.query<ProductRow>(
    `SELECT *  FROM products WHERE product_id = $1 `,
    [productId],
  );

  const row = result.rows[0];

  if (!row) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { product_id: _productId, ...product } = toProduct(row);

  return res.status(200).json({
    message: "Fetched product successfully",
    product,
  });
};
export const createProduct = async (req: ProductRequest, res: Response) => {
  const { title, description, image_uri, price } = req.body;
  const result = await pool.query<ProductRow>(
    "INSERT INTO products (title, description, image_uri, price) VALUES ($1, $2, $3, $4) RETURNING *",
    [title, description, image_uri, price],
  );

  return res.status(201).json({
    message: "Product has been created successfully",
    product: toProduct(result?.rows[0]),
  });
};
export const updateProduct = async (req: UpdateProductRequest, res: Response) => {
  const productId = req.params.id;
  const { title, description, image_uri, price } = req.body;

  const result = await pool.query<ProductRow>(
    `UPDATE products
   SET title = COALESCE($1,title), description = COALESCE($2,description), image_uri = COALESCE($3,image_uri), price = COALESCE($4, price)
   WHERE product_id = $5
   RETURNING *`,
    [title, description, image_uri, price, productId],
  );

  return res.status(200).json({
    message: "Product has been updated successfully",
    product: toProduct(result.rows[0]),
  });
};
export const deleteProduct = async (
  req: Request<{ id: string }>,
  res: Response,
) => {};
