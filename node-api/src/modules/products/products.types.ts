export type Product = {
   id: number;
   name: string;
   sku: string;
   category: string;
   description: string;
   price: string;
   stock: number;
   createdAt: Date;
   updatedAt: Date;
}

export type CreateProductInput = {
   name: string;
   sku: string;
   category: string;
   description: string;
   price: number;
   stock: number;
}

export type UpdateProductInput = Partial<CreateProductInput>;

export type ListProductsFilters = {
   page: number;
   limit: number;
}