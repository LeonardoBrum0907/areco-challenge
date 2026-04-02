import { useQuery } from '@tanstack/react-query'
import { getProductById } from '../../services/products.service'

export function useProduct(productId: number | null) {
  return useQuery({
    queryKey: ['products', 'detail', productId],
    queryFn: () => getProductById(productId as number),
    enabled: productId !== null,
  })
}
