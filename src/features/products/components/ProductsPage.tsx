import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Sparkles, Send, CheckCircle, ShieldCheck } from 'lucide-react'
import { ProductsHero } from './ProductsHero'
import { ProductsFilter } from './ProductsFilter'
import { ProductCard } from './ProductCard'
import { B2BProductCTA } from './B2BProductCTA'
import { initialProducts, categoryFilterItems } from '../data/productsData'
import type { ProductCategory, Product } from '../types/product'

export const ProductsPage: React.FC = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(6)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.categoryId === selectedCategory
      const query = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.desc.toLowerCase().includes(query) ||
        product.tag.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  const displayedProducts = filteredProducts.slice(0, visibleCount)

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3)
  }

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault()
    setIsFormSubmitted(true)
    setTimeout(() => {
      setIsFormSubmitted(false)
      setSelectedProduct(null)
    }, 2500)
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 pt-20">
      {/* 3D Animated Hero Section */}
      <ProductsHero />

      {/* Interactive Filter & Search Bar */}
      <ProductsFilter
        categories={categoryFilterItems}
        selectedCategory={selectedCategory}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId)
          setVisibleCount(6)
        }}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q)
          setVisibleCount(6)
        }}
      />

      {/* Dynamic Animated Product Grid */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-[48px] pb-20">
        {displayedProducts.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            <AnimatePresence mode="popLayout">
              {displayedProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35 }}
                  className="h-full"
                >
                  <ProductCard
                    product={product}
                    index={idx}
                    onViewDetails={(p) => {
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                      navigate(`/products/${p.id}`)
                    }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200/80 shadow-xs"
          >
            <p className="text-slate-500 font-medium">
              {t('productsPage.noProductsFound', 'Không tìm thấy sản phẩm phù hợp.')}
            </p>
          </motion.div>
        )}

        {/* Load More Button */}
        {visibleCount < filteredProducts.length && (
          <div className="mt-16 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={handleLoadMore}
              className="px-8 py-3.5 rounded-full border border-[#2E7D32] text-[#2E7D32] text-sm font-bold hover:bg-[#2E7D32]/10 transition-all cursor-pointer shadow-md shadow-[#2E7D32]/10"
            >
              {t('productsPage.loadMore', 'Tải thêm sản phẩm')}
            </motion.button>
          </div>
        )}
      </section>

      {/* B2B CTA Banner */}
      <B2BProductCTA />

      {/* Interactive 3D Modal View / Quote Request */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="bg-white w-full max-w-xl rounded-3xl p-6 md:p-8 shadow-2xl relative border border-emerald-900/10 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {!isFormSubmitted ? (
                <>
                  <div className="flex items-center gap-2 text-[#2E7D32] text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-4 h-4 text-amber-500" /> Hồ Sơ Báo Giá & Chi Tiết B2B
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#1B3D1E] mb-3">
                    {selectedProduct.title}
                  </h3>

                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-emerald-50 text-[#2E7D32] border border-emerald-200 rounded-full text-xs font-bold uppercase tracking-wider">
                      {selectedProduct.tag}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" /> ISO 22000 & HACCP
                    </span>
                  </div>

                  <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                    {selectedProduct.desc}
                  </p>

                  <form onSubmit={handleSubmitQuote} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Tên công ty / Doanh nghiệp
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="VD: Global Trade Inc."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Email doanh nghiệp
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="buyer@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Sản lượng dự kiến
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="VD: 10 Tấn / Tháng"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] text-sm"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#1B3D1E] hover:bg-[#2E7D32] text-white font-bold py-4 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 text-sm mt-6 cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> Gửi Yêu Cầu Báo Giá (FOB / CIF)
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-10 text-center flex flex-col items-center justify-center">
                  <CheckCircle className="w-16 h-16 text-[#2E7D32] mb-4 animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-[#1B3D1E] mb-2">
                    Gửi Yêu Cầu Thành Công!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-sm">
                    Đội ngũ xuất khẩu Human Agri Global sẽ phản hồi hồ sơ báo giá FOB/CIF chi tiết trong vòng 24 giờ.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
