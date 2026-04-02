import type { FormEvent } from 'react'

export type NewProductFormValues = {
  name: string
  sku: string
  category: string
  description: string
  price: string
  stock: string
}

export type NewProductFormFieldErrors = Partial<Record<keyof NewProductFormValues, string>>

type NewProductFormProps = {
  values: NewProductFormValues
  categoryOptions: string[]
  fieldErrors: NewProductFormFieldErrors
  globalError: string | null
  isSubmitting: boolean
  submitLabel?: string
  submittingLabel?: string
  stockLabel?: string
  onChange: (field: keyof NewProductFormValues, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onCancel: () => void
}

function inputClassName(hasError: boolean) {
  return [
    'mt-1 w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-[#191c1e] outline-none transition',
    hasError
      ? 'border-red-300 focus:border-red-400'
      : 'border-[#c3c6d7]/30 focus:border-[#004ac6]',
  ].join(' ')
}

export function NewProductForm({
  values,
  categoryOptions,
  fieldErrors,
  globalError,
  isSubmitting,
  submitLabel = 'Criar produto',
  submittingLabel = 'Salvando...',
  stockLabel = 'Estoque inicial',
  onChange,
  onSubmit,
  onCancel,
}: NewProductFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-[#c3c6d7]/10 bg-white p-6 shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]"
      noValidate
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-[#191c1e]">
          Nome
          <input
            value={values.name}
            onChange={(event) => onChange('name', event.target.value)}
            placeholder="Ex.: Notebook Pro 14"
            className={inputClassName(Boolean(fieldErrors.name))}
          />
          {fieldErrors.name && <span className="mt-1 block text-xs text-red-700">{fieldErrors.name}</span>}
        </label>

        <label className="text-sm font-medium text-[#191c1e]">
          SKU
          <input
            value={values.sku}
            onChange={(event) => onChange('sku', event.target.value)}
            placeholder="Ex.: NBK-PRO-14"
            className={inputClassName(Boolean(fieldErrors.sku))}
          />
          {fieldErrors.sku && <span className="mt-1 block text-xs text-red-700">{fieldErrors.sku}</span>}
        </label>

        <label className="text-sm font-medium text-[#191c1e]">
          Categoria
          <select
            value={values.category}
            onChange={(event) => onChange('category', event.target.value)}
            className={inputClassName(Boolean(fieldErrors.category))}
          >
            <option value="">Selecione uma categoria</option>
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {fieldErrors.category && (
            <span className="mt-1 block text-xs text-red-700">{fieldErrors.category}</span>
          )}
        </label>

        <label className="text-sm font-medium text-[#191c1e]">
          Preço (R$)
          <input
            type="number"
            min="0"
            step="0.01"
            value={values.price}
            onChange={(event) => onChange('price', event.target.value)}
            placeholder="0,00"
            className={inputClassName(Boolean(fieldErrors.price))}
          />
          {fieldErrors.price && (
            <span className="mt-1 block text-xs text-red-700">{fieldErrors.price}</span>
          )}
        </label>

        <label className="text-sm font-medium text-[#191c1e] md:col-span-2">
          Descrição
          <textarea
            value={values.description}
            onChange={(event) => onChange('description', event.target.value)}
            placeholder="Descreva o produto"
            rows={4}
            className={inputClassName(Boolean(fieldErrors.description))}
          />
          {fieldErrors.description && (
            <span className="mt-1 block text-xs text-red-700">{fieldErrors.description}</span>
          )}
        </label>

        <label className="text-sm font-medium text-[#191c1e]">
          {stockLabel}
          <input
            type="number"
            min="0"
            step="1"
            value={values.stock}
            onChange={(event) => onChange('stock', event.target.value)}
            placeholder="0"
            className={inputClassName(Boolean(fieldErrors.stock))}
          />
          {fieldErrors.stock && (
            <span className="mt-1 block text-xs text-red-700">{fieldErrors.stock}</span>
          )}
        </label>
      </div>

      {globalError && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {globalError}
        </p>
      )}

      <div className="mt-6 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-lg border border-[#c3c6d7]/20 px-4 py-2 text-sm font-medium text-[#434655] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-linear-to-br from-[#2563eb] to-[#004ac6] px-5 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSubmitting ? submittingLabel : submitLabel}
        </button>
      </div>
    </form>
  )
}
