import React from 'react'
import { motion } from 'framer-motion'
import type { NewsArticle } from '../types/news'
import { ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react'

interface NewsFeaturedSectionProps {
  article: NewsArticle
  onSelectArticle: (article: NewsArticle) => void
}

export const NewsFeaturedSection: React.FC<NewsFeaturedSectionProps> = ({
  article,
  onSelectArticle,
}) => {
  return (
    <section className="mb-14">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#2E7D32]" />
          <h2 className="text-xl font-bold uppercase tracking-wider text-[#17251C]">
            Bài Viết Tiêu Điểm
          </h2>
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D32] bg-emerald-100/70 px-3 py-1 rounded-full">
          HOT STORY
        </span>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        onClick={() => onSelectArticle(article)}
        className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-[#F4F8F3] hover:bg-emerald-100/50 border border-emerald-200/60 p-6 md:p-8 rounded-3xl transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-emerald-900/5"
      >
        {/* Image 7 columns */}
        <div className="lg:col-span-7 overflow-hidden rounded-2xl aspect-[16/10] bg-slate-200 relative group-hover:shadow-md transition-all duration-500">
          <img
            src={article.imageUrl}
            alt={article.imageAlt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-[#2E7D32] text-white text-xs font-black uppercase px-3 py-1.5 rounded-lg shadow-md tracking-wider">
            {article.categoryLabelVi}
          </div>
        </div>

        {/* Text 5 columns */}
        <div className="lg:col-span-5 flex flex-col justify-center h-full">
          <div className="flex items-center gap-4 mb-4 text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1.5 text-[#2E7D32] font-bold">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-extrabold leading-tight text-[#17251C] mb-4 group-hover:text-[#2E7D32] transition-colors duration-300">
            {article.title}
          </h3>

          <p className="text-base text-[#17251C]/80 leading-relaxed mb-6 line-clamp-4">
            {article.excerpt}
          </p>

          <div className="mt-auto pt-2 flex items-center gap-2 text-[#2E7D32] font-black text-sm group-hover:translate-x-1 transition-transform">
            <span>Đọc tiếp bài viết</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </motion.article>
    </section>
  )
}
