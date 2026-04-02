import { useQuery } from '@tanstack/react-query'
import { LOW_STOCK_THRESHOLD } from '../../constants/inventory'
import { listProducts } from '../../services/products.service'
import type { Product } from '../../types/product'

export type DashboardCategoryRow = {
  category: string
  units: number
}

export type DashboardActivityItem = {
  id: number
  title: string
  detail: string
  timeLabel: string
  tone: 'info' | 'warn' | 'danger' | 'neutral'
}

export type DashboardMetrics = {
  totalProducts: number
  lowStockAlerts: number
  totalCategories: number
  inventoryValue: number
  categoryRows: DashboardCategoryRow[]
  recentActivity: DashboardActivityItem[]
}

const DASHBOARD_PAGE_SIZE = 100

function formatRelativeDate(input?: string) {
  if (!input) return 'Data indisponível'

  const date = new Date(input)
  if (Number.isNaN(date.getTime())) return 'Data indisponível'

  const diffMs = Date.now() - date.getTime()
  const minutes = Math.floor(diffMs / 60000)
  const hours = Math.floor(diffMs / 3600000)
  const days = Math.floor(diffMs / 86400000)

  if (minutes < 1) return 'Agora'
  if (minutes < 60) return `Há ${minutes} min`
  if (hours < 24) return `Há ${hours} h`
  return `Há ${days} dia${days > 1 ? 's' : ''}`
}

function buildRecentActivity(products: Product[]): DashboardActivityItem[] {
  return [...products]
    .sort((a, b) => {
      const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0
      const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0
      return dateB - dateA
    })
    .slice(0, 4)
    .map((product) => {
      const lowStock = product.stock < LOW_STOCK_THRESHOLD
      return {
        id: product.id,
        title: product.name,
        detail: lowStock
          ? `Estoque baixo atualizado para ${product.stock} un.`
          : `Estoque atualizado para ${product.stock} un.`,
        timeLabel: formatRelativeDate(product.updatedAt),
        tone: lowStock ? 'danger' : 'info',
      }
    })
}

export function useDashboardMetrics() {
  return useQuery({
    queryKey: ['products', 'dashboard-metrics'],
    queryFn: async (): Promise<DashboardMetrics> => {
      const firstPage = await listProducts(1, DASHBOARD_PAGE_SIZE)
      const pages: Promise<typeof firstPage>[] = []

      for (let page = 2; page <= firstPage.metadata.totalPages; page++) {
        pages.push(listProducts(page, DASHBOARD_PAGE_SIZE))
      }

      const nextPages = await Promise.all(pages)
      const allProducts = [firstPage, ...nextPages].flatMap((result) => result.items)

      const categoryMap = allProducts.reduce<Map<string, number>>((acc, product) => {
        const category = product.category?.trim() || 'Sem categoria'
        acc.set(category, (acc.get(category) ?? 0) + product.stock)
        return acc
      }, new Map())

      const categoryRows = [...categoryMap.entries()]
        .map(([category, units]) => ({ category, units }))
        .sort((a, b) => b.units - a.units)
        .slice(0, 5)

      const inventoryValue = allProducts.reduce((sum, product) => sum + product.price * product.stock, 0)
      const lowStockAlerts = allProducts.filter((product) => product.stock < LOW_STOCK_THRESHOLD).length

      return {
        totalProducts: allProducts.length,
        lowStockAlerts,
        totalCategories: categoryMap.size,
        inventoryValue,
        categoryRows,
        recentActivity: buildRecentActivity(allProducts),
      }
    },
  })
}
