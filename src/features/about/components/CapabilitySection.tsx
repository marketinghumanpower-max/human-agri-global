import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export const CapabilitySection: React.FC = () => {
  const { t } = useTranslation('vi')

  const capabilities = [
    {
      title: t('aboutPage.capabilities.c1.title', 'Nguồn nguyên liệu'),
      desc: t(
        'aboutPage.capabilities.c1.desc',
        'Vùng trồng chuẩn hóa, đảm bảo sản lượng ổn định và chất lượng đồng đều.'
      ),
      icon: 'grass',
    },
    {
      title: t('aboutPage.capabilities.c2.title', 'Kiểm soát chất lượng'),
      desc: t(
        'aboutPage.capabilities.c2.desc',
        'Hệ thống quản lý chất lượng nghiêm ngặt đạt các tiêu chuẩn quốc tế khắt khe nhất.'
      ),
      icon: 'high_quality',
    },
    {
      title: t('aboutPage.capabilities.c3.title', 'Chuỗi cung ứng'),
      desc: t(
        'aboutPage.capabilities.c3.desc',
        'Logistics tối ưu, kho bãi hiện đại, đảm bảo hàng hóa lưu thông nhanh chóng và an toàn.'
      ),
      icon: 'local_shipping',
    },
    {
      title: t('aboutPage.capabilities.c4.title', 'Kết nối thị trường'),
      desc: t(
        'aboutPage.capabilities.c4.desc',
        'Mạng lưới đối tác rộng lớn, am hiểu sâu sắc nhu cầu đa dạng của từng thị trường quốc tế.'
      ),
      icon: 'hub',
    },
  ]

  return (
    <section className="py-[80px] md:py-[120px] bg-[#F4F8F3] border-t border-emerald-900/5 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px] lg:gap-[64px] items-center">
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-6 w-full"
          >
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl border border-slate-200/80 group">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1200&auto=format&fit=crop"
                alt="Agricultural Operations"
                className="w-full h-[380px] sm:h-[480px] lg:h-[580px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A17]/80 via-[#102A17]/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#a3f69c] mb-2 block">
                  HUMAN AGRI GLOBAL
                </span>
                <p className="text-lg md:text-xl font-bold text-white/90">
                  {t('common.qualityStandard', 'Quy trình đạt chuẩn ISO 22000 & HACCP.')}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <span className="text-[13px] font-black text-[#00b14f] uppercase tracking-widest mb-3 block">
              {t('aboutPage.capabilities.badge', 'NĂNG LỰC')}
            </span>
            <h2 className="text-[36px] sm:text-[42px] md:text-[48px] font-black leading-[1.15] text-[#102A17] mb-10 tracking-tight">
              {t('aboutPage.capabilities.title', 'Nền tảng vững chắc cho sự phát triển.')}
            </h2>

            <div className="flex flex-col gap-6">
              {capabilities.map((cap, idx) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  className={`pb-6 flex items-start gap-5 group ${
                    idx !== capabilities.length - 1 ? 'border-b border-slate-200/80' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-100/80 text-[#00b14f] flex items-center justify-center shrink-0 mt-1 shadow-xs group-hover:bg-[#00b14f] group-hover:text-white transition-colors duration-300">
                    <span className="material-symbols-outlined text-[24px]">
                      {cap.icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-[20px] md:text-[22px] font-black text-[#102A17] mb-2 group-hover:text-[#00b14f] transition-colors">
                      {cap.title}
                    </h4>
                    <p className="text-[15px] md:text-[16px] text-slate-600 leading-relaxed font-normal">
                      {cap.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
