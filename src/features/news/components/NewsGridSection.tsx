import React from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { NewsArticle } from '../types/news'
import { Calendar, Tag } from 'lucide-react'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop'

interface NewsGridSectionProps {
  articles: NewsArticle[]
  onSelectArticle: (article: NewsArticle) => void
  hasMore: boolean
  onLoadMore: () => void
}

export const NewsGridSection: React.FC<NewsGridSectionProps> = ({
  articles,
  onSelectArticle,
  hasMore,
  onLoadMore,
}) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.38 } },
  }

  if (articles.length === 0) {
    return (
      <div className="text-center py-14 bg-[#F4F8F3] rounded-[22px] border border-dashed border-emerald-200">
        <Tag className="w-9 h-9 text-emerald-600/40 mx-auto mb-3" />
        <h3 className="text-sm font-extrabold text-[#17251C] mb-1">
          Không tìm thấy bài viết phù hợp
        </h3>
        <p className="text-xs text-slate-500">
          Hãy chọn danh mục khác hoặc thử từ khóa tìm kiếm mới.
        </p>
      </div>
    )
  }

  return (
    <section className="mb-10">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-[28px]"
      >
        {articles.map((art) => (
          <motion.article
            key={art.id}
            variants={cardVariants}
            onClick={() => onSelectArticle(art)}
            aria-label={`Đọc bài viết: ${art.title}`}
            className="group cursor-pointer flex flex-col h-full bg-white rounded-[22px] border border-[rgba(20,52,36,.08)] p-[18px] shadow-[0_8px_24px_rgba(18,42,30,.05)] hover:shadow-[0_16px_36px_rgba(18,42,30,.08)] hover:-translate-y-1 transition-all duration-300"
          >
            {/* Image Box */}
            <div className="overflow-hidden rounded-[16px] bg-[linear-gradient(90deg,#F2F5F2_25%,#F7F9F7_50%,#F2F5F2_75%)] mb-4 aspect-[16/9] relative flex-shrink-0">
              <img
                src={art.imageUrl}
                alt={art.imageAlt || art.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = FALLBACK_IMAGE
                }}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
              />
              <span
                className="absolute top-[14px] left-[14px] bg-[#2D873A] text-white text-[12px] font-bold uppercase px-[12px] py-[7px] rounded-[8px] tracking-[.04em] leading-none"
                aria-hidden="true"
              >
                {art.categoryLabelVi}
              </span>
            </div>

            {/* Card Body */}
            <div className="flex flex-col flex-1">
              {/* Meta */}
              <div className="flex items-center gap-[10px] mt-[18px] text-[14px] text-[#8795A8]">
                <Calendar className="w-3.5 h-3.5 text-[#2D873A] shrink-0" />
                <span className="text-[#2D873A] font-semibold">{art.date}</span>
                <span className="text-[#8795A8]/60">•</span>
                <span>{art.readTime}</span>
              </div>

              {/* Title */}
              <h3
                className="mt-[14px] text-[25px] font-bold leading-[1.25] tracking-[-0.025em] text-[#172A1D] transition-colors duration-[220ms] group-hover:text-[#2D873A]"
                style={{
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 2,
                  overflow: 'hidden',
                }}
              >
                {art.title}
              </h3>

              {/* Description */}
              <p
                className="mt-[12px] text-[15px] leading-[1.65] text-[#657286]"
                style={{
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: 2,
                  overflow: 'hidden',
                }}
              >
                {art.excerpt}
              </p>

              {/* Footer */}
              <div className="mt-auto pt-[18px] border-t border-[rgba(20,52,36,.08)] flex items-center justify-between">
                <span className="inline-flex items-center gap-[6px] text-[#2D873A] text-[14px] font-bold group-hover:gap-[9px] transition-all duration-200">
                  Đọc thêm →
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Load More */}
      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={onLoadMore}
            className="group h-[50px] px-[28px] rounded-full border border-slate-300 text-[#17251C] font-bold text-sm hover:border-[#2D873A] hover:text-[#2D873A] hover:bg-emerald-50 transition-all duration-300 flex items-center gap-2"
          >
            Xem thêm bài viết →
          </button>
        </div>
      )}
    </section>
  )
}
