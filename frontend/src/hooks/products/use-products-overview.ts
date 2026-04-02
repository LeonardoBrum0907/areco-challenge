import { useQuery } from '@tanstack/react-query'
import type { EditorialStatsOverview } from '../../components/products/stats-overview-editorial-cards'
import { LOW_STOCK_THRESHOLD } from '../../constants/inventory'
import { listProducts } from '../../services/products.service'

export function useProductsOverview(total: number) {
  return useQuery<EditorialStatsOverview>({
    queryKey: ['products', 'overview', { total }],
    queryFn: async () => {
      const OVERVIEW_BATCH_SIZE = 100
      const totalPages = Math.ceil(total / OVERVIEW_BATCH_SIZE)

      let lowStockCount = 0
      let inventoryValue = 0

      for (let page = 1; page <= totalPages; page++) {
        const { items } = await listProducts(page, OVERVIEW_BATCH_SIZE)
        lowStockCount += items.filter((p) => p.stock < LOW_STOCK_THRESHOLD).length
        inventoryValue += items.reduce((sum, p) => sum + p.price * p.stock, 0)
      }

      return { totalSkus: total, lowStockCount, inventoryValue }
    },
    enabled: total > 0,
  })
}
