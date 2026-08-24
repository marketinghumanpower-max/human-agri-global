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
      id: 'soft-dried',
      catId: 'raw',
      img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
      tag: t('home:catalogue.p1.tag', 'Trái cây sấy dẻo • Soft-Dried'),
      title: t('home:catalogue.p1.title', '1. Trái cây sấy dẻo (Chuối, Xoài, Xoài muối ớt)'),
      desc: t(
        'home:catalogue.p1.desc',
        'Kết cấu dẻo mềm, vị trái cây rõ, dễ tiếp cận người tiêu dùng. Phù hợp snack tiện lợi, retail pack, quà tặng, OEM và Private Label.'
      ),
      badgeText: 'ISO 22000 · HACCP',
      badgeType: 'certification' as const,
    },
    {
      id: 'freeze-dried',
      catId: 'raw',
      img: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=800&auto=format&fit=crop',
      tag: t('home:catalogue.p2.tag', 'Trái cây sấy thăng hoa • Freeze-Dried'),
      title: t('home:catalogue.p2.title', '2. Trái cây sấy thăng hoa (Mít, Sầu riêng, Thanh long, Xoài)'),
      desc: t(
        'home:catalogue.p2.desc',
        'Giòn nhẹ, giữ màu sắc tự nhiên, tạo cảm giác premium trên kệ xuất khẩu và quà tặng cao cấp.'
      ),
      badgeText: 'Freeze-Dried Premium',
      badgeType: 'grade' as const,
    },
    {
      id: 'yogurt-bites',
      catId: 'nuts',
      img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop',
      tag: t('home:catalogue.p3.tag', 'Sữa chua sấy 4 vị • Yogurt Bites'),
      title: t('home:catalogue.p3.title', '3. Sữa chua sấy theo vị (Thanh long, Việt quất, Xoài, Đào)'),
      desc: t(
        'home:catalogue.p3.desc',
        'Snack giá trị gia tăng với 4 vị đa dạng, giúp mở rộng danh mục OEM / Private Label xuất khẩu.'
      ),
      badgeText: '4 Flavors Pack',
      badgeType: 'specification' as const,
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
    <section className="py-[88px] bg-[#F4F7F3] relative border-b border-slate-200/60" id="products">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-[#08794A] bg-[#0fa958]/10 border border-[#0fa958]/25 uppercase">
                <Layers className="w-3.5 h-3.5" />
                {t('home:catalogue.badge')}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-black text-[#07101d] tracking-tight leading-tight">
              {t('home:catalogue.title')}
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200/80 shadow-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === cat.id
                    ? 'bg-[#0fa958] text-white shadow-sm'
                    : 'text-slate-700 hover:text-[#08794A] hover:bg-emerald-50/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="h-full flex"
              >
                <Product3DCard
                  id={p.id}
                  img={p.img}
                  tag={p.tag}
                  title={p.title}
                  desc={p.desc}
                  badgeText={p.badgeText}
                  badgeType={p.badgeType}
                  onContactClick={() => setSelectedProductTitle(p.title)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Quick B2B Quote Modal */}
      <AnimatePresence>
        {selectedProductTitle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl relative border border-slate-200"
            >
              <button
                onClick={() => setSelectedProductTitle(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {!isFormSubmitted ? (
                <>
                  <div className="flex items-center gap-2 text-[#08794A] text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-4 h-4" /> Báo Giá B2B Xuất Khẩu
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {selectedProductTitle}
                  </h3>
                  <p className="text-slate-600 text-sm mb-6">
                    Điền thông tin doanh nghiệp để nhận hồ sơ năng lực & bảng giá xuất khẩu Container (FOB/CIF).
                  </p>

                  <form onSubmit={handleSubmitQuote} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Tên công ty / Doanh nghiệp</label>
                      <input
                        required
                        type="text"
                        placeholder="VD: Global Trade Inc."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0fa958] text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email doanh nghiệp</label>
                        <input
                          required
                          type="email"
                          placeholder="buyer@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0fa958] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Sản lượng dự kiến</label>
                        <input
                          required
                          type="text"
                          placeholder="VD: 20 Tấn / Tháng"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0fa958] text-sm"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#0fa958] hover:bg-[#078f4b] text-white font-bold py-3.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 text-sm mt-6 cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> Gửi Yêu Cầu Báo Giá
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center flex flex-col items-center justify-center">
                  <CheckCircle className="w-14 h-14 text-[#0fa958] mb-4" />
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
