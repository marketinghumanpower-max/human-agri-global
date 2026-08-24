import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Globe, PackageCheck, Handshake, ShieldCheck } from 'lucide-react'

export const TrustStrip: React.FC = () => {
  const { t } = useTranslation('home')

  const metrics = [
    {
      icon: Globe,
      count: t('trust.marketsCount'),
      label: t('trust.marketsLabel'),
      subtext: 'Châu Á, Mỹ, EU, Trung Đông',
    },
    {
      icon: PackageCheck,
      count: t('trust.productsCount'),
      label: t('trust.productsLabel'),
      subtext: 'Nông sản, hạt, gia vị thô & tinh',
    },
    {
      icon: Handshake,
      count: t('trust.partnersCount'),
      label: t('trust.partnersLabel'),
      subtext: 'Doanh nghiệp xuất nhập khẩu',
    },
    {
      icon: ShieldCheck,
      count: t('trust.qualityCount'),
      label: t('trust.qualityLabel'),
      subtext: 'ISO 22000, HACCP, GlobalGAP',
    },
  ]

  return (
    <section className="bg-gradient-to-b from-[#07101d] to-[#0d1b2e] text-white py-14 border-b border-slate-800 relative z-10">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px] w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {metrics.map((metric, idx) => {
            const IconComponent = metric.icon
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex flex-col p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#2E7D32]/60 shadow-lg transition-all duration-300 group text-center md:text-left"
              >
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-white/10 text-[#C59B27] shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] via-[#C59B27] to-[#004B87] group-hover:scale-105 transition-transform duration-300 break-words leading-none">
                    {metric.count}
                  </span>
                </div>
                <span className="text-sm font-bold text-slate-100 uppercase tracking-wide leading-snug mb-1.5 min-h-[40px] flex items-center justify-center md:justify-start">
                  {metric.label}
                </span>
                <span className="text-xs text-slate-400 font-medium leading-relaxed">
                  {metric.subtext}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
