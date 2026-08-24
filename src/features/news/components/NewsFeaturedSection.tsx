import React from 'react'
import { motion } from 'framer-motion'
import type { NewsArticle } from '../types/news'
import { ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop'

interface NewsFeaturedSectionProps {
  article: NewsArticle
  onSelectArticle: (article: NewsArticle) => void
}

export const NewsFeaturedSection: React.FC<NewsFeaturedSectionProps> = ({
  article,
  onSelectArticle,
}) => {
  return (
    <section className="mb-10">
      {/* Section heading */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#2D873A]" />
          <h2 className="text-base font-bold uppercase tracking-wider text-[#17251C]">
            Bài Viết Tiêu Điểm
          </h2>
        </div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#2D873A] bg-emerald-100/70 px-3 py-1 rounded-full">
          HOT STORY
        </span>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        onClick={() => onSelectArticle(article)}
        aria-label={`Bài viết tiêu điểm: ${article.title}`}
        className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#F8FAF8] hover:bg-emerald-50/60 border border-[rgba(20,60,40,.08)] p-[20px] lg:p-[24px] rounded-[22px] transition-all duration-300 shadow-[0_12px_30px_rgba(18,42,30,.05)] hover:shadow-[0_20px_40px_rgba(18,42,30,.08)]"
      >
        {/* Image — 7 columns */}
        <div className="lg:col-span-7 overflow-hidden rounded-[20px] bg-[linear-gradient(90deg,#F2F5F2_25%,#F7F9F7_50%,#F2F5F2_75%)] relative flex-shrink-0 aspect-[16/10]">
          <img
            src={article.imageUrl}
            alt={article.imageAlt || article.title}
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = FALLBACK_IMAGE
            }}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
          />
          <div
            className="absolute top-[14px] left-[14px] bg-[#2D873A] text-white text-[12px] font-bold uppercase px-[12px] py-[7px] rounded-[8px] tracking-[.04em] leading-none shadow-sm"
            aria-hidden="true"
          >
            {article.categoryLabelVi}
          </div>
        </div>

        {/* Text — 5 columns */}
        <div className="lg:col-span-5 flex flex-col justify-start h-full">
          {/* Meta */}
          <div className="flex items-center gap-[10px] text-[14px] text-[#8795A8]">
            <span className="flex items-center gap-1.5 text-[#2D873A] font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              {article.date}
            </span>
            <span className="flex items-center gap-1 text-[#8795A8]">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h3
            className="mt-4 font-[750] leading-[1.08] tracking-[-0.035em] text-[#132A1B] transition-colors duration-300 group-hover:text-[#2D873A]"
            style={{
              fontSize: 'clamp(30px, 2.8vw, 44px)',
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: 4,
              overflow: 'hidden',
            }}
          >
            {article.title}
          </h3>

          {/* Excerpt */}
          <p
            className="mt-4 text-[15px] leading-[1.65] text-[#17251C]/75"
            style={{
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: 3,
              overflow: 'hidden',
            }}
          >
            {article.excerpt}
          </p>

          {/* CTA */}
          <div className="mt-auto pt-5 flex items-center gap-[6px] text-[#2D873A] font-bold text-[14px] group-hover:gap-[9px] transition-all duration-200">
            <span>Đọc tiếp bài viết</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </motion.article>
    </section>
  )
}
