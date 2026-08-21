import React from 'react'
import { motion } from 'framer-motion'
import type { ArticleCategory, CategoryOption } from '../types/news'
import { NEWS_CATEGORIES } from '../data/newsData'
import { NewsMagazine3D } from './3d/NewsMagazine3D'
import { Search, Sparkles, TrendingUp } from 'lucide-react'

interface NewsHeroSectionProps {
  selectedCategory: ArticleCategory
  onSelectCategory: (cat: ArticleCategory) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  totalArticles: number
}

export const NewsHeroSection: React.FC<NewsHeroSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalArticles,
}) => {
  return (
    <section className="relative overflow-hidden bg-white text-[#17251C] pt-24 pb-12 md:pt-32 md:pb-16 border-b border-slate-200/80">
      {/* 3D WebGL Background Canvas overlayed subtly */}
      <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-60 pointer-events-none z-0">
        <NewsMagazine3D />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Top Header Badge & Titles */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-200 text-[#2E7D32] text-xs font-black uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              TIN TỨC & GÓC NHÌN B2B
            </div>
            <h1 className="text-[36px] md:text-[50px] font-black leading-[1.08] text-[#17251C] tracking-tight mb-4">
              Tin tức & Góc nhìn <span className="text-[#2E7D32]">Nông nghiệp</span>
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Cập nhật thông tin thị trường xuất nhập khẩu nông sản toàn cầu, xu hướng agritech và các báo cáo chiến lược phát triển bền vững từ Human Agri Global.
            </p>
          </motion.div>

          {/* Search Box & Article Counter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
            className="w-full lg:w-80 flex flex-col gap-3"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm bài viết, hạt cà phê, EUDR..."
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#2E7D32] focus:bg-white focus:ring-2 focus:ring-[#2E7D32]/20 transition-all shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-2 py-0.5 rounded-md font-bold"
                >
                  Xóa
                </button>
              )}
            </div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
              <span className="flex items-center gap-1.5 text-[#2E7D32]">
                <TrendingUp className="w-3.5 h-3.5" />
                Cập nhật hàng tuần
              </span>
              <span>Tổng số: <strong className="text-slate-900">{totalArticles}</strong> bài</span>
            </div>
          </motion.div>
        </div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
          className="flex items-center gap-2 overflow-x-auto pb-3 pt-2 scrollbar-none border-b border-slate-200"
        >
          {NEWS_CATEGORIES.map((cat: CategoryOption) => {
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-extrabold whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'text-white bg-[#2E7D32] shadow-md shadow-[#2E7D32]/20'
                    : 'text-slate-600 hover:text-[#2E7D32] hover:bg-emerald-50/80'
                }`}
              >
                {cat.labelVi}
              </button>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
