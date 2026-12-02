import type { Request, Response } from "express";
import { pool } from "../database/db.ts";
import logger from "../utils/logger.ts";

export const getAllProducts = async (req: Request, res: Response) => {
  const result = await pool.query(
    `SELECT * FROM products ORDER BY created_at DESC`,
  );
  res.json({ message: result.rows });
};
export const getProduct = async (req: Request, res: Response) => {
  const productId = req.params.id;
  const result = await pool.query(
    `SELECT *  FROM products WHERE product_id = $1 `,
    [productId],
  );

const row = result.rows[0];

  if (!row) {
  return res.status(404).json({ message: "Product not found" });
}

const { product_id: _productId, ...product } = row;

  return res.status(200).json({
    message: "Fetched product successfully",
    product,
  });
};
export const createProduct = async (req: Request, res: Response) => {
  const { title, description, image_uri, price } = req.body;
  const result = await pool.query(
    "INSERT INTO products (title, description, image_uri, price) VALUES ($1, $2, $3, $4) RETURNING *",
    [title, description, image_uri, price],
  );

  return res.status(201).json({
    message: "Product has been created successfully",
    product: result?.rows[0],
  });
};
export const updateProduct = async (req: Request, res: Response) => {};
export const deleteProduct = async (req: Request, res: Response) => {};
