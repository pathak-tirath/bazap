import { Request, Response } from "express";
import { pool } from "../database/db.ts";
import logger from "../utils/logger.ts";

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT * FROM products ORDER BY created_at DESC`,
    );
    logger.info("result:- ", result.fields);
    res.json({ message: "success" });
  } catch (error) {}
};
export const getProduct = async (req: Request, res: Response) => {};
export const createProduct = async (req: Request, res: Response) => {
  const { title, description, image_uri, price } = req.body;
  if(!title || !price){
    res.status(400).json({error:"Please fill all the required fields"})
  }
};
export const updateProduct = async (req: Request, res: Response) => {};
export const deleteProduct = async (req: Request, res: Response) => {};
