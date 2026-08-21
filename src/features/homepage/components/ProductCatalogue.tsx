import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Product3DCard } from './3d/Product3DCard'
import { Layers, Sparkles, X, Send, CheckCircle } from 'lucide-react'

export const ProductCatalogue: React.FC = () => {
  const { t } = useTranslation(['home', 'common'])
  const [activeTab, setActiveTab] = useState<string>('all')
  const [selectedProductTitle, setSelectedProductTitle] = useState<string | null>(null)
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)

  const categories = [
    { id: 'all', label: 'Tất cả nông sản' },
    { id: 'raw', label: 'Nông sản thô' },
    { id: 'nuts', label: 'Hạt dinh dưỡng' },
    { id: 'spices', label: 'Gia vị & Thảo mộc' },
  ]

  const products = [
    {
      id: 'soft-dried-mango',
      catId: 'raw',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSDasWdmKldg297MUpTTRbN6V5UFlhAukhFdpVonZnRjga7Ava-hnEdfRbRS6SYgnl3t8KUCG-O7K34CMQvVJrTe2qi0glsZwk_vHKxHuBB4OMQ2BKkBXLg0pv0OAZmO0OAqhKHYMPC3z8DgJygE8wDe1_X8mF0DNTdNb9LvLoxWQiG-aVWr1-0sqhce48Q1Kna9hWAm5Ri439KpPHLoFnTuQ1ECSgTrDsgwe7HSIrY9eBSk_H3xRL',
      tag: 'Trái cây sấy dẻo',
      title: 'Xoài sấy dẻo',
      desc: 'Tuyển chọn từ những trái xoài tươi ngon nhất, sấy dẻo giữ được màu vàng ươm và hương thơm ngọt ngào tự nhiên.',
      badgeText: 'ISO 22000 & HACCP',
      modelType: 'coffee' as const,
    },
    {
      id: 'durian-cashew',
      catId: 'nuts',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkTzBloQ-5I3xMWfTDVpBI8rzunQynBDJb4icYDx7jFM1jNFcxhUwXWrlnJfyCE7o61S40fKr2nD6oTPW7StDL_0nlX6itBORfI_38ZYNzPukY0zky59RDBc8i5X-PMEZotsULt2tFw8JgdFcLaQ22cLSd7t0NpY5gYxga6OkuBypyIKc4TQq1qfy2OFWhKYrZALyo3aUVW1naNo3KlVY8z0YYmbX02knR4A1pQvqNPjYlfWU63io4',
      tag: t('home:catalogue.p2.tag'),
      title: t('home:catalogue.p2.title'),
      desc: t('home:catalogue.p2.desc'),
      badgeText: 'W240 / W320 Premium',
      modelType: 'cashew' as const,
    },
    {
      id: 'soft-dried-passion-fruit',
      catId: 'spices',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxGJOlO5R5YC6Rtm_nkFuZI-2ivveUHCS3XRl_fvrQ_cvB9G93uAVurR7jGe99yB_Abqr2dcJOjhZSiQc42CJUuDrLEYyyRWaBdtU8nIvGv00Y8ekRR6Q1WdgcO489MrUxShRnJCHpOF-hEXU58rRYZnEwJ9mpMrJPmjrU8GrkIxODo4694UeXwUPPi58fvcfZixcW0HtZoe4jnpWaGlFcxFnml6oeF0Lc3gOw6Tp2JVLpXtt8blnt',
      tag: t('home:catalogue.p3.tag'),
      title: t('home:catalogue.p3.title'),
      desc: t('home:catalogue.p3.desc'),
      badgeText: 'High Essential Oil 500g/l',
      modelType: 'spices' as const,
    },
  ]

  const filteredProducts = activeTab === 'all' ? products : products.filter((p) => p.catId === activeTab)

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault()
    setIsFormSubmitted(true)
    setTimeout(() => {
      setIsFormSubmitted(false)
      setSelectedProductTitle(null)
    }, 2500)
  }

  return (
    <section className="py-24 bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0] relative border-b border-slate-200/80" id="products">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-widest text-[#00b14f] bg-[#00b14f]/10 border border-[#00b14f]/30 uppercase shadow-xs">
                <Layers className="w-3.5 h-3.5" />
                {t('home:catalogue.badge')}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#07101d] tracking-tight">
              {t('home:catalogue.title')}
            </h2>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap gap-2 bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-extrabold transition-all duration-300 cursor-pointer ${
                  activeTab === cat.id
                    ? 'bg-[#00b14f] text-white shadow-md shadow-[#00b14f]/30'
                    : 'text-slate-700 hover:text-[#00b14f] hover:bg-emerald-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Product Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <Product3DCard
                  id={p.id}
                  img={p.img}
                  tag={p.tag}
                  title={p.title}
                  desc={p.desc}
                  badgeText={p.badgeText}
                  modelType={p.modelType}
                  onContactClick={() => setSelectedProductTitle(p.title)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Interactive Quick B2B Quote Modal */}
      <AnimatePresence>
        {selectedProductTitle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl relative border border-emerald-900/10"
            >
              <button
                onClick={() => setSelectedProductTitle(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!isFormSubmitted ? (
                <>
                  <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-4 h-4" /> Báo Giá B2B Nhanh
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {selectedProductTitle}
                  </h3>
                  <p className="text-slate-600 text-sm mb-6">
                    Điền thông tin để nhận hồ sơ năng lực & bảng giá xuất khẩu Container (FOB/CIF).
                  </p>

                  <form onSubmit={handleSubmitQuote} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tên công ty / Doanh nghiệp</label>
                      <input
                        required
                        type="text"
                        placeholder="VD: Global Trade Inc."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email doanh nghiệp</label>
                        <input
                          required
                          type="email"
                          placeholder="buyer@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Sản lượng dự kiến</label>
                        <input
                          required
                          type="text"
                          placeholder="VD: 20 Tấn / Tháng"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-4 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 text-sm mt-6"
                    >
                      <Send className="w-4 h-4" /> Gửi Yêu Cầu Báo Giá 3D Specification
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center flex flex-col items-center justify-center">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Gửi Yêu Cầu Thành Công!</h3>
                  <p className="text-slate-600 text-sm">
                    Đội ngũ xuất khẩu Human Agri Global sẽ phản hồi bảng giá CIF/FOB chi tiết trong vòng 24 giờ.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
