import { useMutation, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PageHeaderWithActions } from '../../components/layout/page-header-with-actions'
import {
  NewProductForm,
  type NewProductFormFieldErrors,
  type NewProductFormValues,
} from '../../components/products/new-product-form'
import { useProduct } from '../../hooks/products/use-product'
import { updateProduct } from '../../services/products.service'
import type { UpdateProductRequest } from '../../types/product'

type ApiProblemDetails = {
  errors?: Record<string, string[]>
}

type ApiBusinessError = {
  message?: string
  details?: Record<string, unknown> | string
}

const PRODUCT_CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Toys', 'Other'] as const
const INITIAL_VALUES: NewProductFormValues = {
  name: '',
  sku: '',
  category: '',
  description: '',
  price: '',
  stock: '',
}

function normalizeFieldName(field: string): keyof NewProductFormValues | null {
  const normalized = field.charAt(0).toLowerCase() + field.slice(1)
  const supportedFields: (keyof NewProductFormValues)[] = [
    'name',
    'sku',
    'category',
    'description',
    'price',
    'stock',
  ]
  return supportedFields.includes(normalized as keyof NewProductFormValues)
    ? (normalized as keyof NewProductFormValues)
    : null
}

function validateForm(values: NewProductFormValues): NewProductFormFieldErrors {
  const errors: NewProductFormFieldErrors = {}

  if (!values.name.trim()) errors.name = 'Nome é obrigatório.'
  else if (values.name.trim().length > 150) errors.name = 'Nome deve ter no máximo 150 caracteres.'

  if (!values.sku.trim()) errors.sku = 'SKU é obrigatório.'
  else if (values.sku.trim().length > 80) errors.sku = 'SKU deve ter no máximo 80 caracteres.'

  if (!values.category.trim()) errors.category = 'Categoria é obrigatória.'
  else if (values.category.trim().length > 80)
    errors.category = 'Categoria deve ter no máximo 80 caracteres.'
  else if (!PRODUCT_CATEGORIES.includes(values.category.trim() as (typeof PRODUCT_CATEGORIES)[number])) {
    errors.category = 'Selecione uma categoria válida.'
  }

  if (values.description.length > 1000)
    errors.description = 'Descrição deve ter no máximo 1000 caracteres.'

  const price = Number(values.price)
  if (!values.price.trim()) errors.price = 'Preço é obrigatório.'
  else if (Number.isNaN(price) || price <= 0) errors.price = 'Preço deve ser maior que 0.'

  const stock = Number(values.stock)
  if (!values.stock.trim()) errors.stock = 'Estoque é obrigatório.'
  else if (!Number.isInteger(stock) || stock < 0) errors.stock = 'Estoque deve ser um inteiro maior ou igual a 0.'

  return errors
}

export function EditProductPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { id } = useParams()
  const productId = id ? Number(id) : Number.NaN
  const isValidId = Number.isInteger(productId) && productId > 0

  const { data: product, isLoading, isError } = useProduct(isValidId ? productId : null)

  const [draftValues, setDraftValues] = useState<Partial<NewProductFormValues>>({})
  const [fieldErrors, setFieldErrors] = useState<NewProductFormFieldErrors>({})
  const [globalError, setGlobalError] = useState<string | null>(null)

  const values = useMemo<NewProductFormValues>(() => {
    if (!product) return INITIAL_VALUES

    return {
      name: draftValues.name ?? product.name ?? '',
      sku: draftValues.sku ?? product.sku ?? '',
      category: draftValues.category ?? product.category ?? '',
      description: draftValues.description ?? product.description ?? '',
      price: draftValues.price ?? String(product.price ?? ''),
      stock: draftValues.stock ?? String(product.stock ?? ''),
    }
  }, [draftValues, product])

  const normalizedPayload = useMemo(
    () => ({
      name: values.name.trim(),
      sku: values.sku.trim(),
      category: values.category.trim(),
      description: values.description.trim(),
      price: Number(values.price),
      stock: Number(values.stock),
    }),
    [values],
  )

  const updateProductMutation = useMutation({
    mutationFn: (payload: UpdateProductRequest) => updateProduct(productId, payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['products', 'list'] }),
        queryClient.invalidateQueries({ queryKey: ['products', 'overview'] }),
        queryClient.invalidateQueries({ queryKey: ['products', 'detail', productId] }),
      ])
      navigate('/products')
    },
    onError: (error) => {
      if (!isAxiosError(error) || !error.response) {
        setGlobalError('Não foi possível atualizar o produto. Tente novamente.')
        return
      }

      if (error.response.status === 400) {
        const data = error.response.data as ApiProblemDetails
        const nextFieldErrors: NewProductFormFieldErrors = {}

        for (const [field, messages] of Object.entries(data.errors ?? {})) {
          const normalizedField = normalizeFieldName(field)
          if (normalizedField && messages.length > 0) {
            nextFieldErrors[normalizedField] = messages[0]
          }
        }
        setFieldErrors(nextFieldErrors)
        setGlobalError('Confira os campos destacados e tente novamente.')
        return
      }

      if (error.response.status === 404) {
        setGlobalError('Produto não encontrado.')
        return
      }

      if (error.response.status === 409) {
        const data = error.response.data as ApiBusinessError
        setFieldErrors((current) => ({
          ...current,
          sku: 'Este SKU já existe. Informe um SKU diferente.',
        }))
        setGlobalError(data.message ?? 'SKU já cadastrado.')
        return
      }

      if (error.response.status === 422) {
        const data = error.response.data as ApiBusinessError
        const details = typeof data.details === 'object' && data.details ? data.details : {}
        const minimumPrice = (details as Record<string, unknown>).minimumPrice
        const category = (details as Record<string, unknown>).category
        setFieldErrors((current) => ({
          ...current,
          price: 'Preço abaixo do mínimo permitido para a categoria informada.',
        }))
        setGlobalError(
          typeof minimumPrice === 'number' && typeof category === 'string'
            ? `Preço mínimo para "${category}" é ${minimumPrice}.`
            : (data.message ?? 'Regras de negócio impedem a atualização do produto.'),
        )
        return
      }

      const data = error.response.data as ApiBusinessError
      setGlobalError(data.message ?? 'Não foi possível atualizar o produto. Tente novamente.')
    },
  })

  function handleFieldChange(field: keyof NewProductFormValues, value: string) {
    setDraftValues((current) => ({ ...current, [field]: value }))
    if (fieldErrors[field]) {
      setFieldErrors((current) => ({ ...current, [field]: undefined }))
    }
    if (globalError) setGlobalError(null)
  }

  function handleCancel() {
    navigate('/products')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setGlobalError(null)

    const nextErrors = validateForm(values)
    setFieldErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0 || !product) return

    const updatePayload: UpdateProductRequest = {}
    if ((product.name ?? '').trim() !== normalizedPayload.name) updatePayload.name = normalizedPayload.name
    if ((product.sku ?? '').trim() !== normalizedPayload.sku) updatePayload.sku = normalizedPayload.sku
    if ((product.category ?? '').trim() !== normalizedPayload.category)
      updatePayload.category = normalizedPayload.category
    if ((product.description ?? '').trim() !== normalizedPayload.description)
      updatePayload.description = normalizedPayload.description
    if (Number(product.price) !== normalizedPayload.price) updatePayload.price = normalizedPayload.price
    if (Number(product.stock) !== normalizedPayload.stock) updatePayload.stock = normalizedPayload.stock

    if (Object.keys(updatePayload).length === 0) {
      setGlobalError('Nenhuma alteração foi detectada para salvar.')
      return
    }

    updateProductMutation.mutate(updatePayload)
  }

  if (!isValidId) {
    return (
      <section className="space-y-6">
        <PageHeaderWithActions
          breadcrumbParent="Catálogo"
          breadcrumbCurrent="Editar produto"
          title="Editar produto"
          description="ID inválido informado para edição."
          primaryLabel="Voltar para listagem"
          onPrimaryAction={handleCancel}
        />
      </section>
    )
  }

  if (isLoading || !product) {
    return (
      <section className="space-y-6">
        <PageHeaderWithActions
          breadcrumbParent="Catálogo"
          breadcrumbCurrent="Editar produto"
          title="Editar produto"
          description="Carregando dados do produto..."
          primaryLabel="Voltar para listagem"
          onPrimaryAction={handleCancel}
        />
      </section>
    )
  }

  if (isError && !product) {
    return (
      <section className="space-y-6">
        <PageHeaderWithActions
          breadcrumbParent="Catálogo"
          breadcrumbCurrent="Editar produto"
          title="Editar produto"
          description="Não foi possível carregar este produto."
          primaryLabel="Voltar para listagem"
          onPrimaryAction={handleCancel}
        />
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <PageHeaderWithActions
        breadcrumbParent="Catálogo"
        breadcrumbCurrent="Editar produto"
        title="Editar produto"
        description="Atualize os dados abaixo para salvar as alterações do produto."
        primaryLabel="Voltar para listagem"
        onPrimaryAction={handleCancel}
      />

      <NewProductForm
        values={values}
        categoryOptions={[...PRODUCT_CATEGORIES]}
        fieldErrors={fieldErrors}
        globalError={globalError}
        isSubmitting={updateProductMutation.isPending}
        submitLabel="Salvar alterações"
        stockLabel="Estoque"
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </section>
  )
}
