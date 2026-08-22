import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Sprout, ShieldCheck, Truck, Network } from 'lucide-react'

export const CapabilitySection: React.FC = () => {
  const { t } = useTranslation('vi')

  const capabilities = [
    {
      title: t('aboutPage.capabilities.c1.title', 'Nguồn nguyên liệu'),
      desc: t(
        'aboutPage.capabilities.c1.desc',
        'Vùng trồng chuẩn hóa, đảm bảo sản lượng ổn định và chất lượng đồng đều.'
      ),
      icon: Sprout,
    },
    {
      title: t('aboutPage.capabilities.c2.title', 'Kiểm soát chất lượng'),
      desc: t(
        'aboutPage.capabilities.c2.desc',
        'Hệ thống quản lý chất lượng nghiêm ngặt đạt các tiêu chuẩn quốc tế khắt khe nhất.'
      ),
      icon: ShieldCheck,
    },
    {
      title: t('aboutPage.capabilities.c3.title', 'Chuỗi cung ứng'),
      desc: t(
        'aboutPage.capabilities.c3.desc',
        'Logistics tối ưu, kho bãi hiện đại, đảm bảo hàng hóa lưu thông nhanh chóng và an toàn.'
      ),
      icon: Truck,
    },
    {
      title: t('aboutPage.capabilities.c4.title', 'Kết nối thị trường'),
      desc: t(
        'aboutPage.capabilities.c4.desc',
        'Mạng lưới đối tác rộng lớn, am hiểu sâu sắc nhu cầu đa dạng của từng thị trường quốc tế.'
      ),
      icon: Network,
    },
  ]

  return (
    <section className="w-full bg-[#F5F8F5] py-[56px] md:py-[72px] lg:py-[96px] border-t border-[rgba(20,60,40,0.08)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[64px] items-center">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 w-full"
          >
            <div className="relative rounded-[28px] overflow-hidden shadow-[0_22px_52px_rgba(18,42,30,0.10)] border border-slate-200/80 group">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1200&auto=format&fit=crop"
                alt="Agricultural Operations"
                className="w-full h-[360px] sm:h-[460px] lg:h-[540px] object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(5, 30, 17, 0.72), rgba(5, 30, 17, 0.18) 45%, rgba(5, 30, 17, 0) 70%)',
                }}
              />
              <div className="absolute bottom-7 left-7 right-7 text-white">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#a3f69c] mb-1.5 block">
                  HUMAN AGRI GLOBAL
                </span>
                <p className="text-base md:text-lg font-bold text-white/95 leading-snug">
                  {t('common.qualityStandard', 'Quy trình đạt chuẩn ISO 22000 & HACCP.')}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <span className="text-[14px] font-bold text-[#0FA958] uppercase tracking-[0.08em] mb-3 block">
              {t('aboutPage.capabilities.badge', 'NĂNG LỰC')}
            </span>
            <h2 className="text-[clamp(36px,4vw,56px)] font-[750] leading-[1.05] text-[#102D1C] mb-8 md:mb-10 tracking-[-0.035em]">
              {t('aboutPage.capabilities.title', 'Nền tảng vững chắc cho sự phát triển.')}
            </h2>

            <div className="flex flex-col">
              {capabilities.map((cap, idx) => {
                const IconComponent = cap.icon
                return (
                  <motion.div
                    key={cap.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + idx * 0.08 }}
                    className={`py-6 flex items-start gap-5 group ${
                      idx !== capabilities.length - 1 ? 'border-b border-[rgba(20,60,40,0.08)]' : ''
                    }`}
                  >
                    <div className="w-12 h-12 rounded-[14px] bg-[#EAF8F0] text-[#0FA958] flex items-center justify-center shrink-0 mt-0.5 shadow-xs group-hover:bg-[#0FA958] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[20px] md:text-[22px] font-bold text-[#12301E] mb-1.5 group-hover:text-[#0FA958] transition-colors">
                        {cap.title}
                      </h4>
                      <p className="text-[15px] md:text-[16px] text-[#53627A] leading-[1.7] font-normal">
                        {cap.desc}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
