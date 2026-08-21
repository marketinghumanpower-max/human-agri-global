import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TERMS_SECTIONS } from '../data/termsData'
import { TermsHero3D } from './3d/TermsHero3D'
import { TermsSidebar } from './TermsSidebar'
import {
  Search,
  ShieldCheck,
  FileCheck,
  Scale,
  Sparkles,
  HelpCircle,
  Mail,
  Share2,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react'

export const TermsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSectionId, setActiveSectionId] = useState(TERMS_SECTIONS[0].id)
  const [readingProgress, setReadingProgress] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Scrollspy and progress calculation
  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculate reading progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, Math.round((window.scrollY / totalHeight) * 100)))
        setReadingProgress(progress)
      }

      // 2. Active section detection
      const scrollPosition = window.scrollY + 180

      for (let i = TERMS_SECTIONS.length - 1; i >= 0; i--) {
        const section = document.getElementById(TERMS_SECTIONS[i].id)
        if (section) {
          const top = section.offsetTop
          if (scrollPosition >= top) {
            setActiveSectionId(TERMS_SECTIONS[i].id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Filter sections by search query
  const filteredSections = TERMS_SECTIONS.filter((sec) => {
    if (!searchQuery.trim()) return true
    const query = searchQuery.toLowerCase()
    return (
      sec.title.toLowerCase().includes(query) ||
      sec.description.toLowerCase().includes(query) ||
      sec.subsections.some((sub) => {
        if (typeof sub.content === 'string') return sub.content.toLowerCase().includes(query)
        if (Array.isArray(sub.content)) return sub.content.some((item) => item.toLowerCase().includes(query))
        return false
      })
    )
  })

  // Copy section link handler
  const handleCopyLink = (id: string) => {
    const url = `${window.location.origin}/dieu-khoan#${id}`
    navigator.clipboard.writeText(url)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="bg-[#f9fafb] dark:bg-[#090d14] text-slate-900 dark:text-slate-100 min-h-screen font-sans transition-colors duration-300">
      {/* 1. HERO SECTION WITH 3D WEBGL CANVAS */}
      <section className="relative w-full min-h-[460px] md:min-h-[520px] flex items-center overflow-hidden bg-gradient-to-b from-[#07101d] via-[#102418] to-[#17251C] text-white pt-24 pb-16">
        {/* 3D Canvas Background Element */}
        <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-60 pointer-events-none z-0">
          <TermsHero3D />
        </div>

        {/* Ambient Glows */}
        <div className="absolute -left-20 top-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 bottom-0 w-80 h-80 bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 w-full">
          <div className="max-w-3xl">
            {/* Top Eyebrow Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-black uppercase tracking-widest mb-6 backdrop-blur-md shadow-inner"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              QUY ĐỊNH PHÁP LÝ & KHUNG HỢP ĐỒNG B2B
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-6 text-white"
            >
              Điều khoản <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-200">Sử dụng Website</span>
            </motion.h1>

            {/* Lead Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl font-normal opacity-90"
            >
              Khi truy cập và sử dụng dịch vụ của Agri Global, đối tác đồng ý tuân thủ các quy chuẩn giao dịch, bảo hộ sở hữu trí tuệ và cơ chế hòa giải thương mại quốc tế.
            </motion.p>

            {/* Badges & Meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300"
            >
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Tiêu chuẩn EUDR & ISO 22000</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                <Scale className="w-4 h-4 text-amber-400" />
                <span>Tài phán VIAC & CISG</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                <span>Cập nhật: Tháng 08/2026 (v2.4)</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SEARCH & FILTER TOOLBAR */}
      <section className="sticky top-0 z-40 bg-white/80 dark:bg-[#0c121d]/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 shadow-xs py-4 transition-colors">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tra cứu từ khóa (ví dụ: bản quyền, trách nhiệm, luật...)..."
              className="w-full pl-10 pr-10 py-2.5 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#0d631b] dark:focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 px-2 py-0.5 rounded-md font-bold transition-colors"
              >
                Xóa
              </button>
            )}
          </div>

          {/* Search Status & Fast Navigation */}
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400 w-full sm:w-auto justify-between sm:justify-end">
            <span>
              Hiển thị: <strong className="text-slate-900 dark:text-white">{filteredSections.length}</strong> / {TERMS_SECTIONS.length} mục
            </span>
            {searchQuery && (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-800">
                Đang lọc kết quả
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 3. MAIN CONTENT GRID */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Sticky Table of Contents Sidebar */}
          <aside className="md:col-span-4 lg:col-span-3 hidden md:block">
            <TermsSidebar
              sections={filteredSections}
              activeSectionId={activeSectionId}
              readingProgress={readingProgress}
            />
          </aside>

          {/* Right Column: Terms Sections List */}
          <main className="md:col-span-8 lg:col-span-9">
            {filteredSections.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800 shadow-lg"
              >
                <div className="w-16 h-16 bg-amber-50 dark:bg-amber-950/60 rounded-full flex items-center justify-center text-amber-600 dark:text-amber-400 mx-auto mb-4">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Không tìm thấy nội dung phù hợp</h3>
                <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                  Không tìm thấy mục điều khoản nào khớp với từ khóa &quot;<strong className="text-slate-800 dark:text-slate-200">{searchQuery}</strong>&quot;.
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-6 py-2.5 bg-[#0d631b] hover:bg-emerald-800 text-white font-bold rounded-xl text-sm transition-colors shadow-md"
                >
                  Xem toàn bộ điều khoản
                </button>
              </motion.div>
            ) : (
              <div className="space-y-10 md:space-y-12">
                {filteredSections.map((section, idx) => (
                  <motion.div
                    key={section.id}
                    id={section.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="scroll-mt-28 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/80 dark:border-slate-800/80 shadow-md hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
                  >
                    {/* Glowing Accent Border Bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0d631b] via-emerald-500 to-amber-500 opacity-80 group-hover:opacity-100 transition-opacity" />

                    {/* Header */}
                    <div className="flex items-start justify-between gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl md:text-4xl font-black text-[#0d631b] dark:text-emerald-400 opacity-40 font-mono tracking-tighter">
                          {section.num}
                        </span>
                        <div>
                          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {section.title}
                          </h2>
                          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
                            {section.description}
                          </p>
                        </div>
                      </div>

                      {/* Quick Share / Copy Link Button */}
                      <button
                        onClick={() => handleCopyLink(section.id)}
                        className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-all shrink-0"
                        title="Sao chép liên kết mục này"
                      >
                        {copiedId === section.id ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Share2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Subsections Content */}
                    <div className="space-y-5 text-slate-600 dark:text-slate-300 text-base leading-relaxed font-normal">
                      {section.subsections.map((sub, subIdx) => {
                        if (sub.type === 'paragraph') {
                          return (
                            <p key={subIdx} className="text-slate-700 dark:text-slate-300 leading-relaxed">
                              {sub.content as string}
                            </p>
                          )
                        }

                        if (sub.type === 'list' && Array.isArray(sub.content)) {
                          return (
                            <ul key={subIdx} className="space-y-3 my-4 pl-1">
                              {sub.content.map((item, itemIdx) => (
                                <li key={itemIdx} className="flex items-start gap-3">
                                  <span className="w-2 h-2 rounded-full bg-[#0d631b] dark:bg-emerald-400 mt-2 shrink-0 shadow-xs" />
                                  <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )
                        }

                        if (sub.type === 'warning') {
                          return (
                            <div
                              key={subIdx}
                              className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 my-4 shadow-xs"
                            >
                              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                              <div className="text-sm font-medium leading-relaxed">
                                {sub.content as string}
                              </div>
                            </div>
                          )
                        }

                        if (sub.type === 'info') {
                          return (
                            <div
                              key={subIdx}
                              className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-950 dark:text-emerald-200 my-4 shadow-xs"
                            >
                              <Info className="w-5 h-5 text-[#0d631b] dark:text-emerald-400 shrink-0 mt-0.5" />
                              <div className="text-sm font-medium leading-relaxed">
                                {sub.content as string}
                              </div>
                            </div>
                          )
                        }

                        return null
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </main>
        </div>
      </section>

      {/* 4. PRE-FOOTER LEGAL ASSISTANCE CTA SECTION */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#07101d] via-[#102418] to-[#17251C] text-white p-8 md:p-12 lg:p-14 overflow-hidden border border-emerald-500/20 shadow-2xl"
        >
          {/* Background Ambient Effects */}
          <div className="absolute right-0 bottom-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-1/4 top-0 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-400/30">
                <HelpCircle className="w-3.5 h-3.5" />
                HỖ TRỢ THẮC MẮC HỢP ĐỒNG B2B
              </div>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight mb-4 text-white">
                Bạn cần tư vấn chi tiết về hợp đồng cung ứng nông sản?
              </h3>
              <p className="text-slate-300 text-base leading-relaxed opacity-90">
                Đội ngũ pháp lý & tư vấn thương mại B2B của Agri Global sẵn sàng hỗ trợ làm rõ các điều khoản mua bán, bảo hiểm logistics và chứng nhận chất lượng cho đối tác.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
              <a
                href="/lien-he"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-[#0d631b] hover:from-emerald-400 hover:to-emerald-700 text-white font-black text-sm tracking-wide shadow-lg shadow-emerald-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all text-center flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Gửi yêu cầu hỗ trợ B2B
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Copy notification toast */}
      <AnimatePresence>
        {copiedId && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Đã sao chép liên kết mục điều khoản!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
