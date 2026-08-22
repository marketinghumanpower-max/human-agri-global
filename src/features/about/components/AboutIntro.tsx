import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export const AboutIntro: React.FC = () => {
  const { t } = useTranslation('vi')

  return (
    <section className="w-full bg-white py-[56px] md:py-[72px] lg:py-[96px] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[72px] items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <span className="text-[14px] font-bold text-[#0FA958] uppercase tracking-[0.08em] mb-3 block">
              HUMAN AGRI STORY
            </span>
            <h2 className="text-[clamp(36px,4vw,56px)] font-[750] leading-[1.05] text-[#102D1C] mb-7 tracking-[-0.035em] max-w-[620px]">
              {t('aboutPage.intro.title', 'Khởi nguồn từ lòng tôn kính đất mẹ')}
            </h2>
            <div className="space-y-6 text-[17px] md:text-[18px] text-[#53627A] leading-[1.75] max-w-[600px]">
              <p>
                {t(
                  'aboutPage.intro.p1',
                  'Chúng tôi bắt đầu hành trình của mình với một niềm tin đơn giản nhưng mãnh liệt: nông nghiệp không chỉ là khai thác, mà là sự đồng hành và nuôi dưỡng. Từ những mảnh đất cằn cỗi, chúng tôi tìm thấy sự sống.'
                )}
              </p>
              <p>
                {t(
                  'aboutPage.intro.p2',
                  'Sự trân trọng những giá trị cốt lõi của tự nhiên đã dẫn dắt Human Agri Global từng bước trở thành cầu nối mang tinh hoa nông nghiệp vươn ra thế giới, đồng thời mang lại giá trị bền vững cho những người nông dân thầm lặng.'
                )}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 relative group"
          >
            <div className="relative overflow-hidden rounded-[28px] shadow-[0_22px_52px_rgba(18,42,30,0.10)] border border-slate-100 max-h-[560px] aspect-[4/4.4] w-full">
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?q=80&w=1200&auto=format&fit=crop"
                alt="Farmer in agricultural field"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082314]/30 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
