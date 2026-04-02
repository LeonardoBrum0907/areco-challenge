import { useQuery } from '@tanstack/react-query'
import { listProducts } from '../../services/products.service'

export function useProducts(page: number, limit = 25) {
  return useQuery({
    queryKey: ['products', 'list', { page, limit }],
    queryFn: () => listProducts(page, limit),
  })
}
