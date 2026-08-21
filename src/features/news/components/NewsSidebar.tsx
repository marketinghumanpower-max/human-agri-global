import React from 'react'
import { motion } from 'framer-motion'
import { MARKET_TICKER_DATA, TRENDING_ARTICLES, DOWNLOADABLE_REPORTS } from '../data/newsData'
import { TrendingUp, FileText, Download, Box, ExternalLink, ShieldCheck } from 'lucide-react'

interface NewsSidebarProps {
  onSelectArticleById: (id: string) => void
}

export const NewsSidebar: React.FC<NewsSidebarProps> = ({ onSelectArticleById }) => {
  return (
    <aside className="w-full space-y-8">
      {/* 1. Live Market Commodity Ticker */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-emerald-900 text-white p-6 rounded-2xl shadow-sm border border-emerald-800"
      >
        <div className="flex items-center justify-between border-b border-emerald-800/80 pb-4 mb-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 text-emerald-300">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            Giá Nông Sản Xuất Khẩu
          </h3>
          <span className="text-[10px] font-bold bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full">
            LIVE B2B
          </span>
        </div>

        <div className="space-y-3">
          {MARKET_TICKER_DATA.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs py-1.5 border-b border-emerald-800/50 last:border-0"
            >
              <div>
                <p className="font-bold text-white">{item.commodity}</p>
                <span className="text-[11px] text-emerald-300/70">
                  {item.price} / {item.unit}
                </span>
              </div>
              <span
                className={`font-black px-2 py-0.5 rounded-md ${
                  item.isPositive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {item.change}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-emerald-800/80 text-[11px] text-emerald-200/70 flex items-center justify-between">
          <span>Nguồn: Cổng Nông Sản Quốc Tế</span>
          <span className="font-bold text-amber-400">Q3/2024</span>
        </div>
      </motion.div>

      {/* 2. Trending Articles List */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 shadow-xs"
      >
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 mb-5 flex items-center gap-2">
          <Box className="w-4 h-4 text-[#2E7D32]" />
          Bài Viết Đọc Nhiều Nhất
        </h3>

        <div className="space-y-4">
          {TRENDING_ARTICLES.map((art, index) => (
            <div
              key={art.id}
              onClick={() => onSelectArticleById(art.id)}
              className="group cursor-pointer flex items-start gap-4 p-2 rounded-xl hover:bg-white transition-all duration-200"
            >
              <span className="text-2xl font-black text-emerald-600/40 group-hover:text-[#2E7D32] transition-colors leading-none pt-1">
                0{index + 1}
              </span>
              <div>
                <span className="inline-block text-[10px] font-bold text-[#2E7D32] bg-emerald-100/80 px-2 py-0.5 rounded-md mb-1 uppercase">
                  {art.category}
                </span>
                <h4 className="text-xs font-bold text-slate-800 leading-snug group-hover:text-[#2E7D32] transition-colors line-clamp-2">
                  {art.title}
                </h4>
                <span className="text-[11px] text-slate-400 mt-1 block font-medium">
                  {art.views}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 3. Downloadable Reports & Whitepapers */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-200 shadow-xs"
      >
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#2E7D32]" />
          Báo Cáo & Cẩm Nang B2B
        </h3>
        <p className="text-xs text-slate-600 mb-5 leading-relaxed">
          Tài liệu phân tích thị trường dành riêng cho các nhà nhập khẩu nông sản quốc tế.
        </p>

        <div className="space-y-3">
          {DOWNLOADABLE_REPORTS.map((rep) => (
            <div
              key={rep.id}
              className="p-3.5 bg-white rounded-xl border border-emerald-100 hover:border-emerald-300 transition-all shadow-xs"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="text-xs font-bold text-slate-900 leading-snug">
                  {rep.title}
                </h4>
                <Download className="w-4 h-4 text-[#2E7D32] shrink-0" />
              </div>
              <p className="text-[11px] text-slate-500 mb-2 leading-tight">
                {rep.desc}
              </p>
              <div className="flex items-center justify-between text-[10px] font-bold text-[#2E7D32]">
                <span>{rep.format}</span>
                <span className="flex items-center gap-0.5 hover:underline cursor-pointer">
                  Tải ngay <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-emerald-200/80 flex items-center gap-2 text-[11px] text-emerald-800 font-bold">
          <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
          Xác thực bởi Ban Phân Tích Human Agri Global
        </div>
      </motion.div>
    </aside>
  )
}
