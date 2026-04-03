import { integer, numeric, pgTable, serial, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
   id: serial("id").primaryKey(),
   name: varchar("name", { length: 150 }).notNull(),
   sku: varchar("sku", { length: 80 }).notNull(),
   category: varchar("category", { length: 80 }).notNull().default("Geral"),
   description: text("description").notNull(),
   price: numeric("price", { precision: 10, scale: 2 }).notNull(),
   stock: integer("stock").notNull().default(0),
   createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
   updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [
   uniqueIndex("products_sku_unique").on(table.sku),
]);