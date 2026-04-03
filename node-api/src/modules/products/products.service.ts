import { AppError } from "../../errors/app-error";
import { PaginatedResponse } from "../../types/common.types";
import { buildPaginationMeta } from "../../utils/pagination";
import { IProductsRepository } from "./products.repository";
import { CreateProductInput, ListProductsFilters, Product, UpdateProductInput } from "./products.types";

const CATEGORY_MINIMUM_PRICE: Record<string, number> = {
   eletronicos: 50,
   alimentos: 10,
   bebidas: 10,
   limpeza: 10,
   roupas: 10,
   moveis: 10,
   eletrodomesticos: 10,
   informatica: 10,
};

function normalizeCategory(category: string): string {
   return category
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .trim();
}

function normalizeSku(sku: string): string {
   return sku.trim().toUpperCase();
}

export interface IProductsService {
   list(filters: ListProductsFilters): Promise<PaginatedResponse<Product>>;
   getById(id: number): Promise<Product>;
   create(input: CreateProductInput): Promise<Product>;
   update(id: number, input: UpdateProductInput): Promise<Product>;
   delete(id: number): Promise<void>;
}

export class ProductsService implements IProductsService {
   constructor(private readonly repository: IProductsRepository) {}

   private validateMinimumPriceByCategory(category: string, price: number): void {
      const normalizedCategory = normalizeCategory(category);
      const minimumPrice = CATEGORY_MINIMUM_PRICE[normalizedCategory];

      if (minimumPrice !== undefined && price < minimumPrice) {
         throw new AppError(
            422,
            "Price is below minimum allowed for category",
            {
               category,
               minimumPrice,
               currentPrice: price,
            }
         );
      }
   }

   async list(filters: ListProductsFilters): Promise<PaginatedResponse<Product>> {
      const { items, total } = await this.repository.findMany(filters);
      return {
         data: items,
         meta: buildPaginationMeta({
            total,
            page: filters.page,
            limit: filters.limit
         })
      }
   }

   async getById(id: number): Promise<Product> {
      const product = await this.repository.findById(id);
      if (!product) throw new AppError(404, "Product not found");
      return product;
   }

   async create(input: CreateProductInput): Promise<Product> {
      const normalizedSku = normalizeSku(input.sku);
      const existingBySku = await this.repository.findBySku(normalizedSku);
      if (existingBySku) {
         throw new AppError(409, "SKU already exists", { sku: normalizedSku });
      }

      this.validateMinimumPriceByCategory(input.category, input.price);
      return this.repository.create({
         ...input,
         sku: normalizedSku,
      });
   }

   async update(id: number, input: UpdateProductInput): Promise<Product> {
      const existingProduct = await this.repository.findById(id);
      if (!existingProduct) throw new AppError(404, "Product not found");

      if (input.sku !== undefined) {
         const normalizedSku = normalizeSku(input.sku);
         const productWithSameSku = await this.repository.findBySku(normalizedSku);
         if (productWithSameSku && productWithSameSku.id !== id) {
            throw new AppError(409, "SKU already exists", { sku: normalizedSku });
         }

         input.sku = normalizedSku;
      }

      const category = input.category ?? existingProduct.category;
      const price = input.price ?? Number(existingProduct.price);
      this.validateMinimumPriceByCategory(category, price);

      const updated = await this.repository.update(id, input);
      if (!updated) throw new AppError(404, "Product not found");
      return updated
   }

   async delete(id: number): Promise<void> {
      const deleted = await this.repository.remove(id);
      if (!deleted) throw new AppError(404, "Product not found");
   }
}