import { useQuery } from '@tanstack/react-query'
import type { EditorialStatsOverview } from '../../components/products/stats-overview-editorial-cards'
import { LOW_STOCK_THRESHOLD } from '../../constants/inventory'
import { listProducts } from '../../services/products.service'

export function useProductsOverview(total: number) {
  return useQuery<EditorialStatsOverview>({
    queryKey: ['products', 'overview', { total }],
    queryFn: async () => {
      const { items } = await listProducts(1, total)
      const lowStockCount = items.filter((p) => p.stock < LOW_STOCK_THRESHOLD).length
      const inventoryValue = items.reduce((sum, p) => sum + p.price * p.stock, 0)
      return { totalSkus: total, lowStockCount, inventoryValue }
    },
    enabled: total > 0,
  })
}
