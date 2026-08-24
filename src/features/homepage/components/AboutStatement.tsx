import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Leaf, Cpu, QrCode, Sprout } from 'lucide-react'

export const AboutStatement: React.FC = () => {
  const { t } = useTranslation(['home', 'common'])

  const pillars = [
    {
      icon: Sprout,
      title: t('home:pillars.sourcing.title', 'Thu mua nguồn hàng | Sourcing'),
      desc: t('home:pillars.sourcing.desc', 'Mạng lưới thu mua linh hoạt từ các vùng nông nghiệp trọng điểm Đắk Lắk, Đà Lạt, ĐBSCL.'),
    },
    {
      icon: Cpu,
      title: t('home:pillars.processing.title', 'Chế biến | OEM Processing'),
      desc: t('home:pillars.processing.desc', 'Kết nối mạng lưới nhà máy OEM đạt chuẩn xuất khẩu cho các dòng sấy & nông sản.'),
    },
    {
      icon: QrCode,
      title: t('home:pillars.qa.title', 'Đảm bảo chất lượng | QA'),
      desc: t('home:pillars.qa.desc', 'Quản lý an toàn thực phẩm & chứng nhận FSSC 22000, FDA, HALAL, HACCP.'),
    },
    {
      icon: Leaf,
      title: t('home:pillars.trade.title', 'Kết nối thương mại | Global Trade'),
      desc: t('home:pillars.trade.desc', 'Phát triển giải pháp cung ứng linh hoạt cho buyer và đối tác quốc tế.'),
    },
  ]

  return (
    <section className="py-[88px] bg-gradient-to-b from-[#f8faf8] via-[#f2f7f3] to-[#f8faf8] relative overflow-hidden border-b border-slate-200/60" id="about">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="inline-block text-[#08794A] text-xs font-bold uppercase tracking-wider mb-3 bg-[#0fa958]/10 px-4 py-1.5 rounded-full border border-[#0fa958]/25 shadow-xs">
              4 TRỤ CỘT HUMAN AGRI GLOBAL
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[#07101d] tracking-tight leading-tight">
              Nâng tầm nông sản Việt, <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-[#0fa958] to-[#078f4b] bg-clip-text text-transparent">
                xuất khẩu bền vững toàn cầu
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 flex flex-col justify-between h-full"
          >
            <p className="text-slate-600 text-base leading-relaxed mb-6 font-normal">
              {t('home:about.desc')}
            </p>
            <div>
              <motion.a
                whileHover={{ x: 4 }}
                className="inline-flex items-center gap-2 bg-[#0fa958] hover:bg-[#078f4b] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 shadow-md shadow-[#0fa958]/20 cursor-pointer"
                href="#capabilities"
              >
                <span>{t('common:exploreCapabilities')}</span>
                <span>→</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* 4 Pillars Cards Grid with 52px top margin */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-[52px]">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-[0_8px_24px_rgba(21,39,31,0.04)] hover:shadow-[0_16px_36px_rgba(21,39,31,0.08)] hover:border-[#0fa958]/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100/60 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <IconComponent className="w-6 h-6 text-[#0fa958]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#07101d] mb-2 group-hover:text-[#08794A] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#08794A] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Tiêu chuẩn xuất khẩu</span>
                  <span>→</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
