import {z} from 'zod'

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