import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Leaf, Cpu, QrCode, Sprout } from 'lucide-react'

export const AboutStatement: React.FC = () => {
  const { t } = useTranslation(['home', 'common'])

  const pillars = [
    {
      icon: Sprout,
      title: 'Hợp tác xã nông dân',
      desc: 'Liên kết trực tiếp 5,000+ hộ nông dân chuẩn hóa canh tác hữu cơ từ nguồn.',
    },
    {
      icon: Cpu,
      title: 'Công nghệ chế biến',
      desc: 'Hệ thống sấy lạnh & phân loại quang học hạt tự động hóa chuẩn EU/US.',
    },
    {
      icon: QrCode,
      title: 'Truy xuất nguồn gốc 100%',
      desc: 'Mỗi lô hàng xuất khẩu đều gắn mã QR định danh vùng trồng & nhật ký vật tư.',
    },
    {
      icon: Leaf,
      title: 'Phát triển bền vững',
      desc: 'Giảm phát thải Carbon trong chuỗi vận tải nông nghiệp toàn cầu.',
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-[#f6f9fc] via-[#f1f5f9] to-[#f8fafc] relative overflow-hidden border-b border-slate-200/80" id="about">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <span className="inline-block text-[#00b14f] text-xs font-black uppercase tracking-wider mb-3 bg-[#00b14f]/10 px-4 py-1.5 rounded-full border border-[#00b14f]/25 shadow-xs">
              ✨ 4 TRỤ CỘT NĂNG LỰC HUMAN AGRI GLOBAL
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-[#07101d] tracking-tight leading-tight">
              Nâng tầm nông sản Việt, <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-[#00b14f] via-[#009040] to-[#0068ff] bg-clip-text text-transparent">
                xuất khẩu bền vững toàn cầu
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col justify-between h-full"
          >
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-medium">
              {t('home:about.desc')}
            </p>
            <div>
              <motion.a
                whileHover={{ x: 6 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00b14f] to-[#008a3e] hover:from-[#008a3e] hover:to-[#00b14f] text-white font-extrabold text-sm px-7 py-3 rounded-full transition-all duration-300 shadow-lg shadow-[#00b14f]/30 hover:scale-105"
                href="#capabilities"
              >
                <span>{t('common:exploreCapabilities')}</span>
                <span>→</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* 4 Pillars Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -6 }}
                className="bg-white/95 backdrop-blur-md rounded-3xl p-6 border border-slate-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:shadow-2xl hover:border-[#00b14f]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-50 to-slate-100 border border-slate-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6 text-[#00b14f]" />
                  </div>
                  <h3 className="text-lg font-black text-[#07101d] mb-2 group-hover:text-[#00b14f] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#00b14f] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity">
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
