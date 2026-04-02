export type Product = {
  id: number
  name: string
  sku: string
  price: number
  description: string
  stock: number
  category?: string
  createdAt?: string
  updatedAt?: string
}

export type Metadata = {
  total: number
  page: number
  limit: number
  totalPages: number
}

export type ProductResponse = {
  items: Product[]
  metadata: Metadata
}

export type CreateProductRequest = {
  name: string
  sku: string
  category: string
  description: string
  price: number
  stock: number
}

export type UpdateProductRequest = Partial<CreateProductRequest>
