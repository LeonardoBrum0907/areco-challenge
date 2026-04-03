import { count, desc, eq } from "drizzle-orm";
import { db } from "../../db/client";
import { products } from "../../db/schema";
import { CreateProductInput, ListProductsFilters, Product, UpdateProductInput } from "./products.types";

export interface IProductsRepository {
   findMany(filters: ListProductsFilters): Promise<{ items: Product[]; total: number }>;
   findById(id: number): Promise<Product | null>;
   findBySku(sku: string): Promise<Product | null>;
   create(input: CreateProductInput): Promise<Product>;
   update(id: number, input: UpdateProductInput): Promise<Product | null>;
   remove(id: number): Promise<boolean>;
}

export class ProductRepository implements IProductsRepository {
   async findMany(filters: ListProductsFilters): Promise<{ items: Product[], total: number }> {
      const { page, limit } = filters;
      const offset = (page - 1) * limit;

      const [rows, totalRows] = await Promise.all([
         db
            .select().from(products)
            .orderBy(desc(products.createdAt))
            .limit(limit)
            .offset(offset),

         db.select({ value: count() }).from(products)
      ]);

      const total = Number(totalRows[0]?.value ?? 0);

      return {
         items: rows.map((row) => this.toDomain(row)),
         total,
       };
   }

   async findById(id: number): Promise<Product | null> {
      const rows = await db
      .select().from(products)
      .where(eq(products.id, id))
      .limit(1)

      const row = rows[0];
      return row ? this.toDomain(row) : null;
   }

   async findBySku(sku: string): Promise<Product | null> {
      const rows = await db
      .select().from(products)
      .where(eq(products.sku, sku))
      .limit(1);

      const row = rows[0];
      return row ? this.toDomain(row) : null;
   }

   async create(input: CreateProductInput): Promise<Product> {
      const rows = await db
      .insert(products).values({
         name: input.name,
         sku: input.sku,
         category: input.category,
         description: input.description,
         price: input.price.toString(),
         stock: input.stock,
      })
      .returning();

      return this.toDomain(rows[0]);
   }

   async update(id: number, input: UpdateProductInput): Promise<Product | null> {
      const rows = await db
      .update(products)
      .set({
        ...(input.name !== undefined ? { name: input.name } : {}),
        ...(input.sku !== undefined ? { sku: input.sku } : {}),
        ...(input.category !== undefined ? { category: input.category } : {}),
        ...(input.description !== undefined ? { description: input.description } : {}),
        ...(input.price !== undefined ? { price: input.price.toString() } : {}),
        ...(input.stock !== undefined ? { stock: input.stock } : {}),
        updatedAt: new Date(),
      })
      .where(eq(products.id, id))
      .returning();
      
      const row = rows[0];
      return row ? this.toDomain(row) : null;
   }

   async remove(id: number): Promise<boolean> {
      const rows = await db
      .delete(products)
      .where(eq(products.id, id))
      .returning();

      return rows.length > 0;
   }

   private toDomain(row: typeof products.$inferSelect): Product {
      return {
         id: row.id,
         name: row.name,
         sku: row.sku,
         category: row.category,
         description: row.description,
         price: row.price,
         stock: row.stock,
         createdAt: row.createdAt,
         updatedAt: row.updatedAt,
      };
   }
}