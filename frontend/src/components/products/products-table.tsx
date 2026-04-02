import { ChevronLeft, ChevronRight, Pencil, Trash2 } from 'lucide-react'
import { LOW_STOCK_THRESHOLD } from '../../constants/inventory'
import type { Metadata, Product } from '../../types/product'

const CATEGORY_BADGE: Record<string, { bg: string; text: string }> = {
  Electronics: { bg: 'bg-[#dbe1ff]', text: 'text-[#003ea8]' },
  Accessories: { bg: 'bg-[#e6e8ea]', text: 'text-[#434655]' },
  Clothing: { bg: 'bg-[#d1fae5]', text: 'text-[#065f46]' },
  'Home & Garden': { bg: 'bg-[#fef3c7]', text: 'text-[#92400e]' },
  Sports: { bg: 'bg-[#ffe4e6]', text: 'text-[#9f1239]' },
}

function categoryBadge(category: string) {
  return CATEGORY_BADGE[category] ?? { bg: 'bg-[#e6e8ea]', text: 'text-[#434655]' }
}

function buildPageNumbers(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const pages: (number | '…')[] = [1]
  if (current > 3) pages.push('…')

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  for (let i = start; i <= end; i++) pages.push(i)

  if (current < total - 2) pages.push('…')
  pages.push(total)

  return pages
}

function ProductThumbnail() {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f2f4f6]">
      <svg
        className="h-5 w-5 text-[#c3c6d7]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 20.25h18A.75.75 0 0021.75 19.5V4.5A.75.75 0 0021 3.75H3A.75.75 0 002.25 4.5v15a.75.75 0 00.75.75z"
        />
      </svg>
    </div>
  )
}

function StockBadge({ stock }: { stock: number }) {
  const isLow = stock < LOW_STOCK_THRESHOLD
  return (
    <div className="flex items-center gap-2">
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: isLow ? '#943700' : '#22c55e' }}
        aria-hidden="true"
      />
      <span
        className={`text-xs leading-4 ${
          isLow ? 'font-black text-[#943700]' : 'font-semibold text-[#191c1e]'
        }`}
      >
        {stock} Unidades
      </span>
    </div>
  )
}

type PageButtonProps = {
  page: number
  isActive: boolean
  onClick: () => void
}

function PageButton({ page, isActive, onClick }: PageButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={[
        'flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition-colors',
        isActive
          ? 'bg-[#004ac6] text-white shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]'
          : 'border border-[#c3c6d7]/10 text-[#434655] hover:bg-[#f2f4f6]',
      ].join(' ')}
    >
      {page}
    </button>
  )
}

type ProductsTableProps = {
  products: Product[]
  metadata: Metadata
  page: number
  onPageChange: (page: number) => void
  onEdit?: (product: Product) => void
  onDelete?: (product: Product) => void
}

const TABLE_HEADERS = ['SKU', 'Produto', 'Categoria', 'Preço', 'Estoque', 'Ações'] as const

export function ProductsTable({
  products,
  metadata,
  page,
  onPageChange,
  onEdit,
  onDelete,
}: ProductsTableProps) {
  const { total, totalPages, limit } = metadata
  const pageNumbers = buildPageNumbers(page, totalPages)
  const firstItem = (page - 1) * limit + 1
  const lastItem = Math.min(page * limit, total)

  return (
    <section
      className="overflow-hidden rounded-xl border border-[#c3c6d7]/5 bg-white shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]"
      aria-label="Listagem de produtos"
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#f2f4f6]">
              {TABLE_HEADERS.map((label) => (
                <th
                  key={label}
                  scope="col"
                  className={[
                    'px-6 py-4 text-left text-[10.4px] font-black uppercase tracking-[1.04px] text-[#434655]',
                    label === 'Ações' ? 'text-right' : '',
                  ].join(' ')}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr
                key={product.id}
                className={[
                  'align-middle transition-colors hover:bg-[#f7f9fb]',
                  index > 0 ? 'border-t border-[#c3c6d7]/10' : '',
                ].join(' ')}
              >
                <td className="px-6 py-[30px] text-sm font-medium text-[#434655]">
                  {product.sku}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <ProductThumbnail />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#191c1e]">
                        {product.name}
                      </p>
                      {product.description && (
                        <p className="mt-0.5 truncate text-xs text-[#434655]/60">
                          {product.description}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                <td className="px-6 py-[28px]">
                  {product.category ? (
                    <span
                      className={`inline-block rounded-full px-3 py-[3.5px] text-xs font-medium ${
                        categoryBadge(product.category).bg
                      } ${categoryBadge(product.category).text}`}
                    >
                      {product.category}
                    </span>
                  ) : (
                    <span className="text-xs text-[#434655]/40">—</span>
                  )}
                </td>

                <td className="px-6 py-[30px] text-sm font-bold text-[#191c1e]">
                  {product.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </td>

                <td className="px-6 py-[30px]">
                  <StockBadge stock={product.stock} />
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit?.(product)}
                      title="Editar produto"
                      aria-label={`Editar ${product.name}`}
                      className="rounded-lg border border-[#c3c6d7]/30 p-2 text-[#434655] transition-colors hover:bg-[#f2f4f6]"
                    >
                      <Pencil size={13.5} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                    <button
                      onClick={() => onDelete?.(product)}
                      title="Remover produto"
                      aria-label={`Remover ${product.name}`}
                      className="rounded-lg border border-[#f7c2c2]/60 p-2 text-[#ba1a1a] transition-colors hover:bg-[#fff2f2]"
                    >
                      <Trash2 size={13.5} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-12 text-center text-sm text-[#434655]/60"
                >
                  Nenhum produto encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-[#c3c6d7]/10 bg-white px-6 py-6">
        <span className="text-xs font-medium text-[#434655]">
          Exibindo {firstItem}–{lastItem} de {total} produtos
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            aria-label="Página anterior"
            className={[
              'flex h-8 w-8 items-center justify-center rounded-lg border border-[#c3c6d7]/10 text-[#434655] transition-colors',
              page === 1
                ? 'cursor-not-allowed opacity-30'
                : 'hover:bg-[#f2f4f6]',
            ].join(' ')}
          >
            <ChevronLeft size={14} strokeWidth={2} aria-hidden="true" />
          </button>

          {pageNumbers.map((p, i) =>
            p === '…' ? (
              <span
                key={`ellipsis-${i}`}
                className="flex h-8 w-8 items-center justify-center text-xs text-[#434655]/40"
              >
                …
              </span>
            ) : (
              <PageButton
                key={p}
                page={p}
                isActive={p === page}
                onClick={() => onPageChange(p)}
              />
            ),
          )}

          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages}
            aria-label="Próxima página"
            className={[
              'flex h-8 w-8 items-center justify-center rounded-lg border border-[#c3c6d7]/10 text-[#434655] transition-colors',
              page === totalPages
                ? 'cursor-not-allowed opacity-30'
                : 'hover:bg-[#f2f4f6]',
            ].join(' ')}
          >
            <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
