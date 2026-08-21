import React from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { NewsArticle } from '../types/news'
import { ArrowRight, Calendar, Tag } from 'lucide-react'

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
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  if (articles.length === 0) {
    return (
      <div className="text-center py-16 bg-[#F4F8F3] rounded-3xl border border-dashed border-emerald-200">
        <Tag className="w-10 h-10 text-emerald-600/40 mx-auto mb-3" />
        <h3 className="text-base font-extrabold text-[#17251C] mb-1">Không tìm thấy bài viết phù hợp</h3>
        <p className="text-xs text-slate-500">
          Hãy chọn danh mục khác hoặc thử từ khóa tìm kiếm mới.
        </p>
      </div>
    )
  }

  return (
    <section className="mb-14">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-7"
      >
        {articles.map((art) => (
          <motion.article
            key={art.id}
            variants={cardVariants}
            onClick={() => onSelectArticle(art)}
            className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-xl hover:shadow-emerald-900/5 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Image Box */}
            <div className="overflow-hidden rounded-xl bg-[#F4F8F3] mb-4 aspect-[16/10] relative">
              <img
                src={art.imageUrl}
                alt={art.imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 bg-[#2E7D32] text-white text-[11px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider shadow-xs">
                {art.categoryLabelVi}
              </span>
            </div>

            {/* Meta & Title */}
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span className="text-[#2E7D32]">{art.date}</span>
              <span className="mx-1">•</span>
              <span>{art.readTime}</span>
            </div>

            <h3 className="text-lg font-bold leading-snug text-[#17251C] mb-2 group-hover:text-[#2E7D32] transition-colors line-clamp-2">
              {art.title}
            </h3>

            <p className="text-xs leading-relaxed text-[#17251C]/80 mb-4 line-clamp-3 flex-grow">
              {art.excerpt}
            </p>

            {/* Bottom Arrow CTA */}
            <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-[#2E7D32] text-xs font-extrabold">
              <span>Đọc thêm</span>
              <div className="w-6 h-6 rounded-full bg-emerald-50 text-[#2E7D32] flex items-center justify-center group-hover:bg-[#2E7D32] group-hover:text-white transition-colors">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Load More Button */}
      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={onLoadMore}
            className="group px-8 py-3 rounded-full border border-slate-300 text-[#17251C] font-extrabold text-sm hover:border-[#2E7D32] hover:text-[#2E7D32] hover:bg-emerald-50 transition-all duration-300 flex items-center gap-2"
          >
            <span>Xem thêm bài viết bài viết</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}
    </section>
  )
}
