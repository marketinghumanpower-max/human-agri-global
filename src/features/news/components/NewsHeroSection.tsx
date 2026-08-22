import React from 'react'
import { motion } from 'framer-motion'
import type { ArticleCategory, CategoryOption } from '../types/news'
import { NEWS_CATEGORIES } from '../data/newsData'
import { Search, TrendingUp, ArrowUpRight, FileText, BarChart2 } from 'lucide-react'

interface NewsHeroSectionProps {
  selectedCategory: ArticleCategory
  onSelectCategory: (cat: ArticleCategory) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  totalArticles: number
}

/* ─────────────────────────────────────────────
   Subtle 2D background: dot grid + trade lines
   Max opacity: 0.05 — barely perceptible
───────────────────────────────────────────── */
const BackgroundDecoration: React.FC = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
    preserveAspectRatio="xMidYMid slice"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="news-dot-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" fill="#2E7D32" opacity="0.22" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#news-dot-grid)" opacity="0.25" />

    {/* Thin world trade route arcs */}
    <g opacity="0.045" stroke="#2E7D32" strokeWidth="1" fill="none">
      <path d="M-60 280 Q 300 60 700 180 T 1400 100" />
      <path d="M-60 380 Q 250 160 650 260 T 1400 200" />
      <path d="M-60 460 Q 350 240 750 320 T 1400 290" />
    </g>

    {/* Agricultural contour ellipses — right side only */}
    <g opacity="0.03" stroke="#17251C" strokeWidth="1" fill="none">
      <ellipse cx="75%" cy="50%" rx="320" ry="90" />
      <ellipse cx="75%" cy="50%" rx="260" ry="72" />
      <ellipse cx="75%" cy="50%" rx="200" ry="54" />
    </g>
  </svg>
)

/* ─────────────────────────────────────────────
   Mini SVG sparkline — Giá cà phê
───────────────────────────────────────────── */
const MiniLineChart: React.FC = () => {
  const points = [28, 24, 26, 22, 25, 20, 22, 18, 21, 16, 18, 14]
  const w = 96
  const h = 40
  const step = w / (points.length - 1)
  const min = Math.min(...points)
  const max = Math.max(...points)
  const normalize = (v: number) => h - ((v - min) / (max - min)) * (h - 6) - 3
  const polyline = points.map((v, i) => `${i * step},${normalize(v)}`).join(' ')

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Giá cà phê</p>
          <p className="text-lg font-black text-[#17251C] leading-none mt-0.5">
            $4,820<span className="text-xs font-semibold text-slate-400 ml-1">/tấn</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-0.5 bg-emerald-50 text-[#2E7D32] text-xs font-black px-2 py-1 rounded-full border border-emerald-100">
          <ArrowUpRight className="w-3 h-3" />
          +2.4%
        </span>
      </div>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="chart-fill-news" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E7D32" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#2E7D32" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          points={`0,${h} ${polyline} ${(points.length - 1) * step},${h}`}
          fill="url(#chart-fill-news)"
        />
        <polyline
          points={polyline}
          fill="none"
          stroke="#2E7D32"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx={(points.length - 1) * step}
          cy={normalize(points[points.length - 1])}
          r="3"
          fill="#2E7D32"
        />
      </svg>
    </div>
  )
}

/* ─────────────────────────────────────────────
   Dark report card
───────────────────────────────────────────── */
const ReportCard: React.FC = () => (
  <div className="bg-[#17251C] rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 flex items-start gap-3">
    <div className="w-9 h-9 rounded-xl bg-[#2E7D32]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
      <FileText className="w-4 h-4 text-emerald-400" />
    </div>
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-500/70 mb-0.5">Báo cáo mới</p>
      <p className="text-sm font-bold text-white leading-snug">Báo cáo thị trường Q3 / 2025</p>
      <p className="text-[11px] text-slate-400 mt-1">Xuất bản 15 tháng 8, 2025</p>
    </div>
  </div>
)

/* ─────────────────────────────────────────────
   Trend chips
───────────────────────────────────────────── */
const TrendChips: React.FC = () => (
  <div className="flex flex-wrap gap-2">
    {[
      { label: 'Xuất khẩu', value: '↑ 8.2%', color: 'emerald' },
      { label: 'EUDR', value: 'Hiệu lực 2025', color: 'amber' },
    ].map(({ label, value, color }) => (
      <div
        key={label}
        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold bg-white shadow-xs ${
          color === 'emerald' ? 'border-emerald-100' : 'border-amber-100'
        } text-[#17251C]`}
      >
        <BarChart2
          className={`w-3.5 h-3.5 ${color === 'emerald' ? 'text-[#2E7D32]' : 'text-amber-600'}`}
        />
        <span className="text-slate-500">{label}</span>
        <span className={`font-black ${color === 'emerald' ? 'text-[#2E7D32]' : 'text-amber-600'}`}>
          {value}
        </span>
      </div>
    ))}
  </div>
)

/* ─────────────────────────────────────────────
   Market Intelligence Board — right column
   Small, secondary, decorative only
───────────────────────────────────────────── */
const MarketIntelligenceBoard: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: 0.22, ease: 'easeOut' }}
    className="flex flex-col gap-3"
  >
    <MiniLineChart />
    <ReportCard />
    <TrendChips />
  </motion.div>
)

/* ─────────────────────────────────────────────
   NewsHeroSection — main export
───────────────────────────────────────────── */
export const NewsHeroSection: React.FC<NewsHeroSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalArticles,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#FAFBF9] text-[#17251C] pt-[88px] pb-[56px] border-b border-slate-200/80">
      {/* Subtle 2D-only background decoration */}
      <BackgroundDecoration />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16">

        {/* Desktop two-column layout */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 mb-10">

          {/* LEFT — Badge, heading, description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex-1 max-w-[640px]"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#2E7D32] text-[11px] font-black uppercase tracking-widest mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32] animate-pulse" />
              TIN TỨC &amp; GÓC NHÌN B2B
            </div>

            {/* Heading */}
            <h1 className="text-[36px] md:text-[48px] font-black leading-[1.08] text-[#17251C] tracking-tight mb-5">
              Tin tức &amp; Góc nhìn{' '}
              <span className="text-[#2E7D32]">Nông nghiệp</span>
            </h1>

            {/* Description — width-controlled */}
            <p className="text-[17px] text-slate-500 leading-[1.7] max-w-[560px]">
              Cập nhật thông tin thị trường xuất nhập khẩu nông sản toàn cầu, xu hướng agritech
              và các báo cáo chiến lược phát triển bền vững từ Human Agri Global.
            </p>
          </motion.div>

          {/* RIGHT — Search + Market Intelligence Board */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
            className="w-full lg:w-[340px] xl:w-[360px] flex-shrink-0 flex flex-col gap-5"
          >
            {/* Search box per spec */}
            <div className="flex flex-col gap-2.5">
              <div className="relative w-full" style={{ maxWidth: '520px' }}>
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Tìm bài viết, hạt cà phê, EUDR..."
                  className="w-full h-[56px] pl-12 pr-4 bg-white border border-[#E1E8E4] rounded-2xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/20 transition-all"
                  style={{ boxShadow: '0 10px 28px rgba(18,42,30,.06)' }}
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded-lg font-bold transition-colors"
                  >
                    Xóa
                  </button>
                )}
              </div>

              {/* Weekly update + total articles */}
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
                <span className="flex items-center gap-1.5 text-[#2E7D32]">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Cập nhật hàng tuần
                </span>
                <span>
                  Tổng số: <strong className="text-slate-800">{totalArticles}</strong> bài
                </span>
              </div>
            </div>

            {/* Market board: visible only on lg+ */}
            <div className="hidden lg:block">
              <MarketIntelligenceBoard />
            </div>
          </motion.div>
        </div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
          className="flex items-center gap-[18px] overflow-x-auto pb-3 pt-2 scrollbar-none border-t border-slate-200/60"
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
                    : 'text-slate-500 hover:text-[#2E7D32] hover:bg-emerald-50/80'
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
