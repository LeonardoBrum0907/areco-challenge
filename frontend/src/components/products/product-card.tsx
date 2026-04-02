import type { Product } from '../../types/product'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <header className="mb-2 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-800">{product.name}</h3>
        <span className="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
          {product.sku}
        </span>
      </header>

      <p className="text-sm text-slate-500">ID: {product.id}</p>
      <p className="mt-2 text-xl font-bold text-emerald-700">
        {product.price.toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        })}
      </p>
    </article>
  )
}
