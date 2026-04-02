import { useEffect, useRef, useState } from 'react'
import { PageHeaderWithActions } from '../../components/layout/page-header-with-actions'
import { ProductsTable } from '../../components/products/products-table'
import {
  StatsOverviewEditorialCards,
  type EditorialStatsOverview,
} from '../../components/products/stats-overview-editorial-cards'
import { LOW_STOCK_THRESHOLD } from '../../constants/inventory'
import { listProducts } from '../../services/products.service'
import type { Metadata, Product } from '../../types/product'

const DEFAULT_METADATA: Metadata = { total: 0, page: 1, limit: 25, totalPages: 1 }

const EMPTY_OVERVIEW: EditorialStatsOverview = {
  totalSkus: 0,
  lowStockCount: 0,
  inventoryValue: 0,
}

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [metadata, setMetadata] = useState<Metadata>(DEFAULT_METADATA)
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [overviewStats, setOverviewStats] = useState<EditorialStatsOverview | null>(null)
  const [overviewLoading, setOverviewLoading] = useState(false)
  const lastOverviewForTotalRef = useRef<number | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadProducts() {
      setIsLoading(true)
      setErrorMessage(null)

      try {
        const data = await listProducts(page)
        if (!cancelled) {
          setProducts(data.items)
          setMetadata(data.metadata)
        }
      } catch {
        if (!cancelled) {
          setErrorMessage(
            'Não foi possível carregar os produtos. Verifique se a API está online.',
          )
        }
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void loadProducts()

    return () => {
      cancelled = true
    }
  }, [page])

  useEffect(() => {
    if (errorMessage || isLoading) return
    if (lastOverviewForTotalRef.current === metadata.total) return

    let cancelled = false

    async function loadOverview() {
      if (metadata.total === 0) {
        if (!cancelled) {
          setOverviewStats(EMPTY_OVERVIEW)
          lastOverviewForTotalRef.current = metadata.total
        }
        return
      }

      setOverviewLoading(true)
      try {
        const { items } = await listProducts(1, metadata.total)
        if (cancelled) return
        const lowStockCount = items.filter((p) => p.stock < LOW_STOCK_THRESHOLD).length
        const inventoryValue = items.reduce(
          (sum, p) => sum + p.price * p.stock,
          0,
        )
        setOverviewStats({
          totalSkus: metadata.total,
          lowStockCount,
          inventoryValue,
        })
      } catch {
        if (!cancelled) {
          setOverviewStats(EMPTY_OVERVIEW)
        }
      } finally {
        if (!cancelled) {
          setOverviewLoading(false)
          lastOverviewForTotalRef.current = metadata.total
        }
      }
    }

    void loadOverview()

    return () => {
      cancelled = true
    }
  }, [metadata.total, isLoading, errorMessage])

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

      {!errorMessage && (
        <StatsOverviewEditorialCards
          stats={overviewStats ?? EMPTY_OVERVIEW}
          isLoading={isLoading || overviewLoading || overviewStats === null}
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

      {!isLoading && errorMessage && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-700">
          {errorMessage}
        </p>
      )}

      {!isLoading && !errorMessage && (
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
