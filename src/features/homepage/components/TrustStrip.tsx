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
                className="flex flex-col p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#00b14f]/60 shadow-lg transition-all duration-300 group text-center md:text-left"
              >
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-white/10 text-[#00b14f] group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00b14f] via-[#00d660] to-[#0068ff] group-hover:scale-105 transition-transform duration-300">
                    {metric.count}
                  </span>
                </div>
                <span className="text-sm font-extrabold text-slate-100 uppercase tracking-wider mb-1">
                  {metric.label}
                </span>
                <span className="text-xs text-slate-400 font-medium">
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
