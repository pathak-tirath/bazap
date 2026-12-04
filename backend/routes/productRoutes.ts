import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  updateProduct,
} from "../controllers/productController.ts";
import { validateData } from "../middlewares/validation.ts";
import {
  createProductRequestSchema,
  getProductRequestSchema,
  updateProductRequestSchema,
} from "../schemas/productSchema.ts";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", validateData(getProductRequestSchema), getProduct);
router.post("/", validateData(createProductRequestSchema), createProduct);
router.patch("/:id", validateData(updateProductRequestSchema), updateProduct);
router.delete("/:id", deleteProduct);

export default router;
