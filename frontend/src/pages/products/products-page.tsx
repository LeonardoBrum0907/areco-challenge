import { useEffect, useState } from 'react'
import { ProductCard } from '../../components/products/product-card'
import { listProducts } from '../../services/products.service'
import type { Product } from '../../types/product'

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await listProducts()
        setProducts(data.items)
      } catch {
        setErrorMessage(
          'Nao foi possivel carregar os produtos. Verifique se a API esta online.'
        )
      } finally {
        setIsLoading(false)
      }
    }

    void loadProducts()
  }, [])

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Produtos</h2>
        <p className="text-sm text-slate-600">
          Lista carregada da API Node do desafio.
        </p>
      </header>

      {isLoading && (
        <p className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700">
          Carregando produtos...
        </p>
      )}

      {errorMessage && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {errorMessage}
        </p>
      )}

      {!isLoading && !errorMessage && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {products.length === 0 && (
            <p className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700 sm:col-span-2 lg:col-span-3">
              Nenhum produto encontrado.
            </p>
          )}
        </div>
      )}
    </section>
  )
}
