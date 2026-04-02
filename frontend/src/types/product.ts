export type Product = {
  id: number
  name: string
  sku: string
  price: number
  description: string
  stock: number
  category?: string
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
