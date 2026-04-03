ALTER TABLE "products" ADD COLUMN "sku" varchar(80);--> statement-breakpoint
UPDATE "products" SET "sku" = CONCAT('LEGACY-', "id") WHERE "sku" IS NULL;--> statement-breakpoint
ALTER TABLE "products" ALTER COLUMN "sku" SET NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "products_sku_unique" ON "products" USING btree ("sku");