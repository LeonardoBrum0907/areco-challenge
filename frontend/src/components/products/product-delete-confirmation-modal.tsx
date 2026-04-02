import type { Product } from '../../types/product'

type ProductDeleteConfirmationModalProps = {
  product: Product | null
  isDeleting: boolean
  errorMessage: string | null
  onCancel: () => void
  onConfirm: () => void
}

export function ProductDeleteConfirmationModal({
  product,
  isDeleting,
  errorMessage,
  onCancel,
  onConfirm,
}: ProductDeleteConfirmationModalProps) {
  if (!product) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-base font-bold text-[#191c1e]">Confirmar exclusão</h2>
        <p className="mt-2 text-sm text-[#434655]">
          Deseja remover o produto <strong>{product.name}</strong>?
        </p>
        {errorMessage && <p className="mt-3 text-sm text-red-700">{errorMessage}</p>}
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="rounded-lg border border-[#c3c6d7]/20 px-4 py-2 text-sm font-medium text-[#434655] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="rounded-lg border border-[#f7c2c2]/60 bg-[#ba1a1a] px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isDeleting ? 'Removendo...' : 'Remover'}
          </button>
        </div>
      </div>
    </div>
  )
}
