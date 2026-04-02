import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeaderWithActions } from '../../components/layout/page-header-with-actions'
import { ProductDeleteConfirmationModal } from '../../components/products/product-delete-confirmation-modal'
import { ProductsLoadingSkeleton } from '../../components/products/products-loading-skeleton'
import { ProductsTable } from '../../components/products/products-table'
import { StatsOverviewEditorialCards } from '../../components/products/stats-overview-editorial-cards'
import { useProducts } from '../../hooks/products/use-products'
import { useProductsOverview } from '../../hooks/products/use-products-overview'
import { deleteProduct } from '../../services/products.service'
import type { Metadata, Product } from '../../types/product'

const PRODUCTS_PER_PAGE = 10
const DEFAULT_METADATA: Metadata = { total: 0, page: 1, limit: PRODUCTS_PER_PAGE, totalPages: 1 }
const EMPTY_OVERVIEW = { totalSkus: 0, lowStockCount: 0, inventoryValue: 0 }

export function ProductsPage() {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const queryClient = useQueryClient()

  const { data, isLoading, isError } = useProducts(page, PRODUCTS_PER_PAGE)
  const products = data?.items ?? []
  const metadata = data?.metadata ?? DEFAULT_METADATA

  const { data: overviewStats, isLoading: overviewLoading } = useProductsOverview(metadata.total)

  const deleteProductMutation = useMutation({
    mutationFn: (productId: number) => deleteProduct(productId),
    onSuccess: async () => {
      const shouldGoBackPage = products.length === 1 && page > 1
      if (shouldGoBackPage) {
        setPage((currentPage) => currentPage - 1)
      }

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['products', 'list'] }),
        queryClient.invalidateQueries({ queryKey: ['products', 'overview'] }),
      ])

      setProductToDelete(null)
      setDeleteError(null)
    },
    onError: () => {
      setDeleteError('Não foi possível remover o produto. Tente novamente.')
    },
  })

  function handlePageChange(newPage: number) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setPage(newPage)
  }

  function handleDeleteClick(product: Product) {
    setDeleteError(null)
    setProductToDelete(product)
  }

  function handleCloseDeleteModal() {
    if (deleteProductMutation.isPending) return
    setProductToDelete(null)
    setDeleteError(null)
  }

  function handleConfirmDelete() {
    if (!productToDelete) return
    deleteProductMutation.mutate(productToDelete.id)
  }

  return (
    <section className="space-y-6">
      <PageHeaderWithActions
        breadcrumbParent="Catálogo"
        breadcrumbCurrent="Inventário"
        title="Listagem de produtos"
        description="Gerencie seus ativos físicos e inventário digital em todos os canais."
        onPrimaryAction={() => navigate('/products/new')}
      />

      {!isError && (
        <StatsOverviewEditorialCards
          stats={overviewStats ?? EMPTY_OVERVIEW}
          isLoading={isLoading || overviewLoading || overviewStats === undefined}
        />
      )}

      {isLoading && <ProductsLoadingSkeleton />}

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
          onEdit={(product) => navigate(`/products/${product.id}/edit`)}
          onDelete={handleDeleteClick}
        />
      )}

      <ProductDeleteConfirmationModal
        product={productToDelete}
        isDeleting={deleteProductMutation.isPending}
        errorMessage={deleteError}
        onCancel={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
      />
    </section>
  )
}
