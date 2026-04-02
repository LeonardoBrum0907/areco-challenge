import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../layouts/app-layout'
import { DashboardPage } from '../pages/dashboard/dashboard-page'
import { ProductsPage } from '../pages/products/products-page'
import { ProductDetailsPage } from '../pages/products/product-details-page'
import { NewProductPage } from '../pages/products/new-product-page'
import { EditProductPage } from '../pages/products/edit-product-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'products/new', element: <NewProductPage /> },
      { path: 'products/:id/edit', element: <EditProductPage /> },
      { path: 'products/:id', element: <ProductDetailsPage /> },
      { path: 'products', element: <ProductsPage /> },
    ],
  },
])
