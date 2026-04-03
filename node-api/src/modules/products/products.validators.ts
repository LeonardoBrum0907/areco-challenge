import { z } from "zod";

export const productIdParamSchema = z.object({
   id: z.coerce.number().int().positive()
})

export const createProductSchema = z.object({
   name: z.string().trim().min(1).max(150),
   sku: z.string().trim().min(1).max(80),
   category: z.string().trim().min(1).max(80),
   description: z.string().trim().max(1000),
   price: z.number().positive(),
   stock: z.number().int().min(0)
})

export const updateProductSchema = createProductSchema.partial();

export const listProductsQuerySchema = z.object({
   page: z.coerce.number().int().positive().default(1),
   limit: z.coerce.number().int().min(1).max(100).default(10)
})