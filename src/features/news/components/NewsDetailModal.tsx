import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { NewsArticle } from '../types/news'
import { X, Calendar, Clock, Share2, Check, User } from 'lucide-react'

interface NewsDetailModalProps {
  article: NewsArticle | null
  onClose: () => void
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ article, onClose }) => {
  const [copied, setCopied] = React.useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (article) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [article, onClose])

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <AnimatePresence>
      {article && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md transition-colors"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Scrollable Container */}
            <div className="overflow-y-auto p-6 md:p-10 space-y-6">
              {/* Cover Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-slate-100 mb-6">
                <img
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-black uppercase px-3.5 py-1.5 rounded-lg shadow-md">
                  {article.categoryLabelVi}
                </span>
              </div>

              {/* Meta information */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 border-b border-slate-100 pb-4">
                <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1 text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {article.readTime}
                </span>
                {article.author && (
                  <span className="flex items-center gap-1.5 text-slate-700 ml-auto">
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    {article.author.name}
                  </span>
                )}
              </div>

              {/* Title & Excerpt */}
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight mb-4">
                  {article.title}
                </h2>
                <p className="text-base md:text-lg font-medium text-emerald-900 bg-emerald-50/60 p-4 rounded-xl border-l-4 border-emerald-600 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              {/* Content Paragraphs */}
              <div className="space-y-4 text-slate-700 text-base leading-relaxed">
                {article.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 uppercase mr-1">Thẻ:</span>
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions Footer */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2.5 rounded-xl transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Đã sao chép liên kết</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Chia sẻ bài viết</span>
                    </>
                  )}
                </button>
                <button
                  onClick={onClose}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition-colors"
                >
                  Đóng lại
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
