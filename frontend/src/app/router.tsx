import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../layouts/app-layout'
import { ProductsPage } from '../pages/products/products-page'
import { ProductDetailsPage } from '../pages/products/product-details-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [{ index: true, element: <ProductsPage /> }],
  },
  {
    path: '/products/:id',
    element: <AppLayout />,
    children: [{ index: true, element: <ProductDetailsPage /> }],
  },
])
