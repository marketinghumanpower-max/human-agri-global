import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { HomePage } from '@/features/homepage/components/HomePage'
import { AboutPage } from '@/features/about/components/AboutPage'
import { ProductsPage } from '@/features/products/components/ProductsPage'
import { ProductDetailPage } from '@/features/products/components/ProductDetailPage'
import { MarketPage } from '@/features/markets/components/MarketPage'
import { NewsPage } from '@/features/news/components/NewsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 've-chung-toi', element: <AboutPage /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'san-pham', element: <ProductsPage /> },
      { path: 'products/:id', element: <ProductDetailPage /> },
      { path: 'san-pham/:id', element: <ProductDetailPage /> },
      { path: 'markets', element: <MarketPage /> },
      { path: 'thi-truong', element: <MarketPage /> },
      { path: 'news', element: <NewsPage /> },
      { path: 'tin-tuc', element: <NewsPage /> },
    ],
  },
])



