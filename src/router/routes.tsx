import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { HomePage } from '@/features/homepage/components/HomePage'
import { AboutPage } from '@/features/about/components/AboutPage'
import { ProductsPage } from '@/features/products/components/ProductsPage'
import { ProductDetailPage } from '@/features/products/components/ProductDetailPage'
import { MarketPage } from '@/features/markets/components/MarketPage'
import { NewsPage } from '@/features/news/components/NewsPage'
import { ContactPage } from '@/features/contact/components/ContactPage'
import { TermsPage } from '@/features/terms/components/TermsPage'
import { PrivacyPage } from '@/features/privacy/components/PrivacyPage'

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
      { path: 'contact', element: <ContactPage /> },
      { path: 'lien-he', element: <ContactPage /> },
      { path: 'terms', element: <TermsPage /> },
      { path: 'dieu-khoan', element: <TermsPage /> },
      { path: 'dieu-khoan-su-dung', element: <TermsPage /> },
      { path: 'terms-of-service', element: <TermsPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'chinh-sach-bao-mat', element: <PrivacyPage /> },
      { path: 'privacy-policy', element: <PrivacyPage /> },
    ],
  },
])



