import express from "express";
import { z } from "zod";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  updateProduct,
} from "../controllers/productController.ts";
import { validateData } from "../middlewares/validation.ts";
import { patchProductSchema, productSchema } from "../schemas/productSchema.ts";
import { productParamsSchema } from "../schemas/productParamsSchema.ts";

const router = express.Router();

router.get("/", getAllProducts);
router.get(
  "/:id",
  validateData(z.object({ params: productParamsSchema })),
  getProduct,
);
router.post(
  "/",
  validateData(z.object({ body: productSchema })), //matches the zod  schema in validation.ts as the schema is passed like {body:req.body}.
  // Without this, zod tries to find it on top level and finds dosen't find title or price as those fields are wrapped under body key and hence returns undefined
  createProduct,
);
router.patch(
  "/:id",
  validateData(
    z.object({ params: productParamsSchema, body: patchProductSchema }),
  ),
  updateProduct,
);
router.delete("/:id", deleteProduct);

export default router;
