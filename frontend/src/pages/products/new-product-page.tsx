import { useMutation, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeaderWithActions } from '../../components/layout/page-header-with-actions'
import {
  NewProductForm,
  type NewProductFormFieldErrors,
  type NewProductFormValues,
} from '../../components/products/new-product-form'
import { createProduct } from '../../services/products.service'
import type { CreateProductRequest } from '../../types/product'

type ApiProblemDetails = {
  errors?: Record<string, string[]>
}

type ApiBusinessError = {
  message?: string
  details?: Record<string, unknown>
}

const INITIAL_VALUES: NewProductFormValues = {
  name: '',
  sku: '',
  category: '',
  description: '',
  price: '',
  stock: '',
}

const PRODUCT_CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Toys', 'Other'] as const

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

export function NewProductPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [values, setValues] = useState<NewProductFormValues>(INITIAL_VALUES)
  const [fieldErrors, setFieldErrors] = useState<NewProductFormFieldErrors>({})
  const [globalError, setGlobalError] = useState<string | null>(null)

  const payload = useMemo<CreateProductRequest>(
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

  const createProductMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['products', 'list'] }),
        queryClient.invalidateQueries({ queryKey: ['products', 'overview'] }),
      ])
      navigate('/products')
    },
    onError: (error) => {
      if (!isAxiosError(error) || !error.response) {
        setGlobalError('Não foi possível criar o produto. Tente novamente.')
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
        const details = data.details ?? {}
        const minimumPrice = details.minimumPrice
        const category = details.category
        setFieldErrors((current) => ({
          ...current,
          price: 'Preço abaixo do mínimo permitido para a categoria informada.',
        }))
        setGlobalError(
          typeof minimumPrice === 'number' && typeof category === 'string'
            ? `Preço mínimo para "${category}" é ${minimumPrice}.`
            : (data.message ?? 'Regras de negócio impedem a criação do produto.'),
        )
        return
      }

      const data = error.response.data as ApiBusinessError
      setGlobalError(data.message ?? 'Não foi possível criar o produto. Tente novamente.')
    },
  })

  function handleFieldChange(field: keyof NewProductFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))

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
    if (Object.keys(nextErrors).length > 0) return

    createProductMutation.mutate(payload)
  }

  return (
    <section className="space-y-6">
      <PageHeaderWithActions
        breadcrumbParent="Catálogo"
        breadcrumbCurrent="Novo produto"
        title="Criar novo produto"
        description="Preencha os dados abaixo para cadastrar um novo produto no inventário."
        primaryLabel="Voltar para listagem"
        onPrimaryAction={handleCancel}
      />

      <NewProductForm
        values={values}
        categoryOptions={[...PRODUCT_CATEGORIES]}
        fieldErrors={fieldErrors}
        globalError={globalError}
        isSubmitting={createProductMutation.isPending}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </section>
  )
}
