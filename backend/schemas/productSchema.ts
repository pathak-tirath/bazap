import {z} from 'zod'

export const productSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  image_uri: z.string().optional(),
  price: z.number(),
});