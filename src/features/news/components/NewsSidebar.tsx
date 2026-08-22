import React from 'react'
import { motion } from 'framer-motion'
import { MARKET_TICKER_DATA, TRENDING_ARTICLES, DOWNLOADABLE_REPORTS } from '../data/newsData'
import { TrendingUp, FileText, Download, BarChart2, ShieldCheck } from 'lucide-react'

interface NewsSidebarProps {
  onSelectArticleById: (id: string) => void
}

export const NewsSidebar: React.FC<NewsSidebarProps> = ({ onSelectArticleById }) => {
  return (
    <aside className="w-full space-y-7">
      {/* 1. Market Commodity Ticker */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-[#075D45] text-white p-[28px] rounded-[22px] shadow-[0_8px_24px_rgba(18,42,30,.05)]"
      >
        <div className="flex items-center justify-between border-b border-white/[.08] pb-4 mb-2">
          <h3 className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 text-emerald-300">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            Giá Nông Sản Xuất Khẩu
          </h3>
          <span className="text-[10px] font-bold bg-white/[.08] text-emerald-200 px-2 py-0.5 rounded-full">
            LIVE B2B
          </span>
        </div>

        <div>
          {MARKET_TICKER_DATA.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs py-[18px] border-b border-white/[.08] last:border-0"
            >
              <div>
                <p className="font-bold text-white text-[13px]">{item.commodity}</p>
                <span className="text-[11px] text-emerald-300/70 mt-0.5 block">
                  {item.price} / {item.unit}
                </span>
              </div>
              <span
                className={`text-[12px] font-bold px-2.5 py-1 rounded-[6px] ${
                  item.isPositive
                    ? 'bg-[rgba(17,196,133,.16)] text-[#6BE0AE]'
                    : 'bg-[rgba(235,105,118,.15)] text-[#F29AA6]'
                }`}
              >
                {item.change}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 pt-3 border-t border-white/[.08] text-[11px] text-emerald-200/70 flex items-center justify-between">
          <span>Nguồn: Cổng Nông Sản Quốc Tế</span>
          <span className="font-bold text-amber-400">Q3/2024</span>
        </div>
      </motion.div>

      {/* 2. Popular / Trending Articles */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-slate-50 p-[28px] rounded-[22px] border border-[rgba(20,52,36,.08)] shadow-[0_8px_24px_rgba(18,42,30,.05)]"
      >
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#17251C] mb-4 flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-[#2D873A]" />
          Bài Viết Đọc Nhiều Nhất
        </h3>

        <div>
          {TRENDING_ARTICLES.map((art, index) => (
            <button
              key={art.id}
              onClick={() => onSelectArticleById(art.id)}
              className="group w-full text-left grid grid-cols-[48px_1fr] gap-[16px] py-[18px] border-b border-[rgba(20,52,36,.06)] last:border-0 rounded-[14px] hover:bg-[#F7FAF8] px-2 transition-all duration-200"
            >
              <span
                className="text-[32px] leading-none font-bold pt-0.5 select-none"
                style={{ color: 'rgba(15,169,88,.24)' }}
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <h4
                  className="text-[15px] leading-[1.35] text-[#172A1D] group-hover:text-[#2D873A] transition-colors duration-200"
                  style={{
                    fontWeight: 650,
                    display: '-webkit-box',
                    WebkitBoxOrient: 'vertical',
                    WebkitLineClamp: 2,
                    overflow: 'hidden',
                  }}
                >
                  {art.title}
                </h4>
                <span className="text-[12px] text-slate-400 mt-1.5 block font-medium">
                  {art.views}
                </span>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* 3. B2B Reports & Whitepapers */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-[#F5FAF7] p-[28px] rounded-[22px] border border-[rgba(15,169,88,.14)] shadow-[0_8px_24px_rgba(18,42,30,.05)]"
      >
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#17251C] mb-1 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#2D873A]" />
          Báo Cáo &amp; Cẩm Nang B2B
        </h3>
        <p className="text-[13px] text-slate-600 mb-5 leading-relaxed">
          Tài liệu phân tích thị trường dành riêng cho nhà nhập khẩu nông sản quốc tế.
        </p>

        <div className="space-y-3">
          {DOWNLOADABLE_REPORTS.map((rep) => (
            <div
              key={rep.id}
              className="bg-white border border-[rgba(20,52,36,.08)] rounded-[16px] p-[20px] hover:border-[rgba(15,169,88,.25)] transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h4 className="text-[13px] font-bold text-slate-900 leading-snug flex-1">
                  {rep.title}
                </h4>
                <Download
                  className="w-4 h-4 text-[#2D873A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              </div>
              <p className="text-[12px] text-slate-500 mb-3 leading-tight">{rep.desc}</p>
              <div className="flex items-center justify-between text-[11px] font-bold text-[#2D873A]">
                <span className="bg-emerald-100/80 px-2 py-0.5 rounded-md">{rep.format}</span>
                <button
                  aria-label={`Tải xuống ${rep.title}`}
                  className="flex items-center gap-1 hover:underline cursor-pointer text-[#2D873A]"
                >
                  Tải ngay →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-[rgba(15,169,88,.12)] flex items-center gap-2 text-[11px] text-emerald-800 font-bold">
          <ShieldCheck className="w-4 h-4 text-[#2D873A]" />
          Xác thực bởi Ban Phân Tích Human Agri Global
        </div>
      </motion.div>
    </aside>
  )
}
