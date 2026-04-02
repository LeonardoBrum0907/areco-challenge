import type { ProductResponse } from '../types/product'
import { http } from './http'

export async function listProducts() {
  const { data } = await http.get<ProductResponse>('/products')
  return data
}
