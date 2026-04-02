import type { CreateProductRequest, Product, ProductResponse } from '../types/product'
import { http } from './http'

export async function listProducts(page = 1, limit = 25) {
  const { data } = await http.get<ProductResponse>('/products', {
    params: { page, limit },
  })
  return data
}

export async function deleteProduct(productId: number) {
  await http.delete(`/products/${productId}`)
}

export async function createProduct(payload: CreateProductRequest) {
  const { data } = await http.post<Product>('/products', payload)
  return data
}
