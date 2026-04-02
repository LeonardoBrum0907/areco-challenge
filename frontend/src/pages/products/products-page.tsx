import { useMemo, useState } from 'react'
import { PageHeaderWithActions } from '../../components/layout/page-header-with-actions'
import { ProductsTable } from '../../components/products/products-table'
import { StatsOverviewEditorialCards } from '../../components/products/stats-overview-editorial-cards'
import { useProducts } from '../../hooks/products/use-products'
import { LOW_STOCK_THRESHOLD } from '../../constants/inventory'
import type { Metadata } from '../../types/product'

const PRODUCTS_PER_PAGE = 10
const DEFAULT_METADATA: Metadata = { total: 0, page: 1, limit: PRODUCTS_PER_PAGE, totalPages: 1 }
const EMPTY_OVERVIEW = { totalSkus: 0, lowStockCount: 0, inventoryValue: 0 }

export function ProductsPage() {
  const [page, setPage] = useState(1)

  const { data, isLoading, isError } = useProducts(page, PRODUCTS_PER_PAGE)
  const products = data?.items ?? []
  const metadata = data?.metadata ?? DEFAULT_METADATA

  const overviewStats = useMemo(() => {
    if (isError) return EMPTY_OVERVIEW

    const lowStockCount = products.filter((p) => p.stock < LOW_STOCK_THRESHOLD).length
    const inventoryValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)

    return {
      totalSkus: metadata.total,
      lowStockCount,
      inventoryValue,
    }
  }, [isError, products, metadata.total])

  function handlePageChange(newPage: number) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setPage(newPage)
  }

  return (
    <section className="space-y-6">
      <PageHeaderWithActions
        breadcrumbParent="Catálogo"
        breadcrumbCurrent="Inventário"
        title="Listagem de produtos"
        description="Gerencie seus ativos físicos e inventário digital em todos os canais."
      />

      {!isError && (
        <StatsOverviewEditorialCards
          stats={overviewStats}
          isLoading={isLoading}
        />
      )}

      {isLoading && (
        <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/5 bg-white shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col gap-3 px-6 py-12">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-12 w-12 shrink-0 animate-pulse rounded-lg bg-[#f2f4f6]" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-2/5 animate-pulse rounded bg-[#f2f4f6]" />
                  <div className="h-3 w-1/4 animate-pulse rounded bg-[#f2f4f6]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isLoading && isError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-700">
          Não foi possível carregar os produtos. Verifique se a API está online.
        </p>
      )}

      {!isLoading && !isError && (
        <ProductsTable
          products={products}
          metadata={metadata}
          page={page}
          onPageChange={handlePageChange}
        />
      )}
    </section>
  )
}
