import { z } from "zod";
import { productParamsSchema } from "./productParamsSchema.ts";

export const productSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z
    .string()
    .min(5, "Description must be at least 5 characters")
    .optional(),
  image_uri: z.string().min(5, "Must be at least 5 characters").optional(),
  price: z.number(),
});

export const patchProductSchema = productSchema
  .partial()
  .refine((body) => Object.keys(body).length > 0, {
    message: "Provide at least one product field to update",
  });

export const getProductRequestSchema = z.object({
  params: productParamsSchema,
});

export const createProductRequestSchema = z.object({
  body: productSchema,
});

export const updateProductRequestSchema = z.object({
  params: productParamsSchema,
  body: patchProductSchema,
});

export const deleteProductRequestSchema = z.object({
  params: productParamsSchema,
});