import React, { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { ChevronRight, ArrowRight, Send, CheckCircle, ShieldCheck, Sparkles, X, Box, Award, Leaf } from 'lucide-react'
import { initialProducts } from '../data/productsData'
import { Product3DViewer } from './Product3DViewer'
import type { Product } from '../types/product'

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)

  // Find product by id or fallback to soft-dried-mango
  const product: Product = useMemo(() => {
    const found = initialProducts.find((p) => p.id === id)
    if (found) return found
    return initialProducts[0] // fallback to soft-dried-mango
  }, [id])

  // 3D Motion tilt values for product image container
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 25 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 25 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg'])
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    x.set(mouseX / rect.width - 0.5)
    y.set(mouseY / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault()
    setIsFormSubmitted(true)
    setTimeout(() => {
      setIsFormSubmitted(false)
      setIsModalOpen(false)
    }, 2500)
  }

  return (
    <div className="min-h-screen bg-white text-[#2c332d] selection:bg-[#2E7D32] selection:text-white pt-20">
      {/* Breadcrumb & Hero Section */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-6 pb-16 md:py-16">
        {/* Breadcrumb Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-[#5f6c61] text-sm font-medium mb-8 md:mb-12"
        >
          <Link to="/" className="hover:text-[#2E7D32] transition-colors">
            {t('productsPage.detail.breadcrumbHome', 'Trang chủ')}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <Link to="/products" className="hover:text-[#2E7D32] transition-colors">
            {t('productsPage.detail.breadcrumbProducts', 'Sản phẩm')}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400" />
          <span className="text-[#2E7D32] font-semibold">{product.title}</span>
        </motion.nav>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 lg:gap-20 items-start">
          {/* Left Column (7 cols) - Interactive 3D Tilt Image */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7"
          >
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative rounded-[24px] overflow-hidden bg-[#F4F8F3] p-2 md:p-3 shadow-xl border border-[#e0e7df] group cursor-pointer"
            >
              {/* Dynamic 3D Glare */}
              <motion.div
                style={{
                  background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 70%)`,
                }}
                className="absolute inset-0 pointer-events-none rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
              />

              <div className="relative w-full rounded-[20px] overflow-hidden aspect-[4/5] md:aspect-[3/4]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-60" />

                {/* ISO Badge */}
                <div className="absolute top-4 left-4 bg-[#17251C]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-400/40 text-emerald-300 text-xs font-bold flex items-center gap-1.5 shadow-md z-10">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>ISO 22000 & HACCP</span>
                </div>

                {/* Interactive 3D Viewer Canvas Overlay Badge */}
                <div className="absolute bottom-4 right-4 w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 p-2 shadow-2xl z-10 group-hover:scale-110 transition-transform duration-500">
                  <Product3DViewer categoryId={product.categoryId} className="w-full h-full" />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column (5 cols) - Product Info */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 flex flex-col justify-start"
          >
            <div className="mb-6">
              <span className="text-xs font-bold text-[#B8860B] tracking-[0.18em] uppercase block mb-3">
                {product.tag}
              </span>
              <h1 className="font-serif text-[38px] md:text-[46px] lg:text-[50px] leading-[1.1] font-extrabold text-[#17251C] mb-2">
                {product.title}
              </h1>
              {product.subtitle && (
                <p className="text-xl text-[#5f6c61] font-medium tracking-wide">{product.subtitle}</p>
              )}
            </div>

            <p className="text-[16px] md:text-[17px] leading-relaxed text-[#5f6c61] mb-8 font-normal">
              {product.fullDesc || product.desc}
            </p>

            {/* Component Key Attributes */}
            <div className="flex flex-col gap-5 mb-8">
              {product.ingredients && (
                <div className="pb-4 border-b border-[#e0e7df]">
                  <h3 className="text-xs font-bold text-[#5f6c61] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Leaf className="w-3.5 h-3.5 text-[#2E7D32]" />
                    {t('productsPage.detail.ingredients', 'Thành phần')}
                  </h3>
                  <p className="text-[16px] text-[#17251C] font-semibold">{product.ingredients}</p>
                </div>
              )}

              {product.technology && (
                <div className="pb-4 border-b border-[#e0e7df]">
                  <h3 className="text-xs font-bold text-[#5f6c61] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
                    {t('productsPage.detail.technology', 'Công nghệ chế biến')}
                  </h3>
                  <p className="text-[16px] text-[#17251C] font-semibold">{product.technology}</p>
                </div>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-[#2E7D32] hover:bg-[#17251C] text-white text-sm font-bold uppercase tracking-wider py-4 px-8 rounded-xl shadow-lg transition-colors duration-300 flex items-center justify-center gap-3 w-full cursor-pointer"
            >
              <span>{t('productsPage.detail.contactProduct', 'Liên hệ về sản phẩm')}</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Raw Materials Source Section */}
      <section className="bg-[#F4F8F3] py-16 md:py-24 border-y border-[#e0e7df]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-6"
            >
              <div className="rounded-[20px] overflow-hidden shadow-lg border border-[#e0e7df]">
                <img
                  src={
                    product.originImage ||
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuAublD76IFMfRrv9i2XU1OmndH5WvstZHjZq_dv5HyyrvU5umoF9_GsVyLUIs7KIjWISQzQyKRmGyj9ie35bLyjY7-mrpWn4oP8gN5nQnyMUyoPSVKQv0PoKW9I46tH1Hs4mgr75UyJHJ9WJUD5WZG65_QGp7S8vXRtbrteDgOnBJd72Gd3VAxFgkEGgVEhKxM4RPIHFRpuZxvhuOVY_hdvZqgGIrbMZBAXbHvt6cQQhJDz07xGRjfA'
                  }
                  alt={product.originTitle || 'Nguồn nguyên liệu tươi'}
                  className="w-full h-auto object-cover aspect-[4/3] hover:scale-104 transition-transform duration-700"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="md:col-span-6 flex flex-col justify-center"
            >
              <span className="text-xs font-bold text-[#B8860B] tracking-[0.18em] uppercase block mb-3">
                {t('productsPage.detail.originBadge', 'Nguồn gốc nguyên liệu')}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-[#17251C] mb-6 leading-tight">
                {product.originTitle || 'Tuyển chọn từ những vùng trồng tốt nhất'}
              </h2>
              <p className="text-[16px] md:text-[18px] leading-relaxed text-[#5f6c61]">
                {product.originDesc ||
                  'Chất lượng sản phẩm bắt đầu từ nguồn nguyên liệu. Chúng tôi chỉ hợp tác với những nông trại đạt chuẩn, nơi các loại trái cây được chăm sóc cẩn thận và thu hoạch đúng thời điểm chín mọng nhất, đảm bảo hàm lượng dinh dưỡng và hương vị trọn vẹn.'}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview Visual Section */}
      <section className="w-full relative h-[55vh] md:h-[75vh] overflow-hidden group">
        <div className="absolute inset-0 bg-[#17251C]/45 z-10" />
        <img
          src={
            product.overviewImage ||
            product.image
          }
          alt={product.title}
          className="w-full h-full object-cover absolute inset-0 transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center p-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl md:text-5xl lg:text-6xl font-extrabold text-white text-center leading-tight tracking-tight drop-shadow-xl"
          >
            {t('productsPage.detail.overviewTitle', 'Tổng quan sản phẩm')}
          </motion.h2>
        </div>
      </section>

      {/* Specifications & Nutrition Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-xs font-bold text-[#B8860B] tracking-[0.18em] uppercase block mb-3">
              {t('productsPage.detail.specsBadge', 'Chi tiết')}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-[#17251C]">
              {t('productsPage.detail.specsTitle', 'Thông tin kỹ thuật')}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {/* Col 1: Product Specs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#F4F8F3] rounded-3xl p-8 border border-[#e0e7df] shadow-xs"
            >
              <h3 className="font-serif text-xl font-bold text-[#2E7D32] mb-6 pb-3 border-b-2 border-[#2E7D32]/20 flex items-center gap-2">
                <Box className="w-5 h-5" />
                {t('productsPage.detail.productSpec', 'Quy cách sản phẩm')}
              </h3>
              <ul className="flex flex-col divide-y divide-[#e0e7df]">
                <li className="flex justify-between items-center py-4">
                  <span className="text-[15px] text-[#5f6c61] font-medium">
                    {t('productsPage.detail.color', 'Màu sắc')}
                  </span>
                  <span className="text-[15px] text-[#17251C] font-bold text-right">
                    {product.specs?.color || 'Vàng cam tự nhiên'}
                  </span>
                </li>
                <li className="flex justify-between items-center py-4">
                  <span className="text-[15px] text-[#5f6c61] font-medium">
                    {t('productsPage.detail.flavor', 'Hương vị')}
                  </span>
                  <span className="text-[15px] text-[#17251C] font-bold text-right">
                    {product.specs?.flavor || 'Chua ngọt đặc trưng'}
                  </span>
                </li>
                <li className="flex justify-between items-center py-4">
                  <span className="text-[15px] text-[#5f6c61] font-medium">
                    {t('productsPage.detail.moisture', 'Độ ẩm')}
                  </span>
                  <span className="text-[15px] text-[#17251C] font-bold text-right">
                    {product.specs?.moisture || '15% - 20%'}
                  </span>
                </li>
                <li className="flex justify-between items-center py-4">
                  <span className="text-[15px] text-[#5f6c61] font-medium">
                    {t('productsPage.detail.packaging', 'Đóng gói')}
                  </span>
                  <span className="text-[15px] text-[#17251C] font-bold text-right">
                    {product.specs?.packaging || 'Zip 250g-500g, Thùng 10kg-20kg'}
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Col 2: Nutrition */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-[#F4F8F3] rounded-3xl p-8 border border-[#e0e7df] shadow-xs"
            >
              <h3 className="font-serif text-xl font-bold text-[#2E7D32] mb-6 pb-3 border-b-2 border-[#2E7D32]/20 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#B8860B]" />
                {t('productsPage.detail.nutritionSpec', 'Giá trị dinh dưỡng (100g)')}
              </h3>
              <ul className="flex flex-col divide-y divide-[#e0e7df]">
                <li className="flex justify-between items-center py-4">
                  <span className="text-[15px] text-[#5f6c61] font-medium">
                    {t('productsPage.detail.calories', 'Năng lượng')}
                  </span>
                  <span className="text-[15px] text-[#17251C] font-bold text-right">
                    {product.nutrition?.calories || '320 kcal'}
                  </span>
                </li>
                <li className="flex justify-between items-center py-4">
                  <span className="text-[15px] text-[#5f6c61] font-medium">
                    {t('productsPage.detail.carbs', 'Carbohydrate')}
                  </span>
                  <span className="text-[15px] text-[#17251C] font-bold text-right">
                    {product.nutrition?.carbs || '80g'}
                  </span>
                </li>
                <li className="flex justify-between items-center py-4">
                  <span className="text-[15px] text-[#5f6c61] font-medium">
                    {t('productsPage.detail.vitaminC', 'Vitamin C')}
                  </span>
                  <span className="text-[15px] text-[#17251C] font-bold text-right">
                    {product.nutrition?.vitaminC || '45mg'}
                  </span>
                </li>
                <li className="flex justify-between items-center py-4">
                  <span className="text-[15px] text-[#5f6c61] font-medium">
                    {t('productsPage.detail.fiber', 'Chất xơ')}
                  </span>
                  <span className="text-[15px] text-[#17251C] font-bold text-right">
                    {product.nutrition?.fiber || '5g'}
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B2B CTA Section */}
      <section className="bg-[#F4F8F3] py-20 border-t border-[#e0e7df]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-[800px] mx-auto px-6 text-center"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-[#17251C] mb-5">
            {t('productsPage.detail.b2bTitle', 'Quan tâm đến sản phẩm của chúng tôi?')}
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#5f6c61] mb-10 leading-relaxed">
            {t(
              'productsPage.detail.b2bDesc',
              'Liên hệ ngay với đội ngũ tư vấn để nhận báo giá chi tiết, chính sách phân phối và mẫu thử nghiệm cho đối tác doanh nghiệp.'
            )}
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="bg-[#2E7D32] hover:bg-[#17251C] text-white text-sm font-bold uppercase tracking-wider py-4 px-10 rounded-xl transition-colors duration-300 inline-flex items-center justify-center gap-3 shadow-lg cursor-pointer"
          >
            <span>{t('productsPage.detail.b2bButton', 'Yêu cầu báo giá B2B')}</span>
            <Send className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </section>

      {/* Interactive B2B Quote Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17251C]/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="bg-white w-full max-w-xl rounded-3xl p-6 md:p-8 shadow-2xl relative border border-[#e0e7df] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {!isFormSubmitted ? (
                <>
                  <div className="flex items-center gap-2 text-[#2E7D32] text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-4 h-4 text-[#B8860B]" /> Hồ Sơ Báo Giá & Chi Tiết B2B
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#17251C] mb-3">
                    {product.title}
                  </h3>

                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-emerald-50 text-[#2E7D32] border border-emerald-200 rounded-full text-xs font-bold uppercase tracking-wider">
                      {product.tag}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-[#5f6c61] font-medium">
                      <ShieldCheck className="w-4 h-4 text-[#2E7D32]" /> ISO 22000 & HACCP
                    </span>
                  </div>

                  <p className="text-[#5f6c61] text-sm mb-6 leading-relaxed">{product.desc}</p>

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
                      className="w-full bg-[#17251C] hover:bg-[#2E7D32] text-white font-bold py-4 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 text-sm mt-6 cursor-pointer"
                    >
                      <Send className="w-4 h-4" /> Gửi Yêu Cầu Báo Giá (FOB / CIF)
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-10 text-center flex flex-col items-center justify-center">
                  <CheckCircle className="w-16 h-16 text-[#2E7D32] mb-4 animate-bounce" />
                  <h3 className="font-serif text-2xl font-bold text-[#17251C] mb-2">
                    Gửi Yêu Cầu Thành Công!
                  </h3>
                  <p className="text-[#5f6c61] text-sm max-w-sm">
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
