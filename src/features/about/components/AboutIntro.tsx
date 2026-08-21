import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export const AboutIntro: React.FC = () => {
  const { t } = useTranslation('vi')

  return (
    <section className="max-w-[1280px] mx-auto px-6 md:px-[48px] py-[80px] md:py-[120px] bg-white overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-[48px] md:gap-[64px] items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="md:col-span-6"
        >
          <span className="text-[13px] font-black text-[#00b14f] uppercase tracking-widest mb-3 block">
            HUMAN AGRI STORY
          </span>
          <h2 className="text-[36px] sm:text-[42px] md:text-[48px] font-black leading-[1.15] text-[#102A17] mb-8 tracking-tight">
            {t('aboutPage.intro.title', 'Khởi nguồn từ lòng tôn kính đất mẹ')}
          </h2>
          <p className="text-[16px] md:text-[18px] text-slate-600 mb-6 leading-relaxed font-normal">
            {t(
              'aboutPage.intro.p1',
              'Chúng tôi bắt đầu hành trình của mình với một niềm tin đơn giản nhưng mãnh liệt: nông nghiệp không chỉ là khai thác, mà là sự đồng hành và nuôi dưỡng. Từ những mảnh đất cằn cỗi, chúng tôi tìm thấy sự sống.'
            )}
          </p>
          <p className="text-[16px] md:text-[18px] text-slate-600 leading-relaxed font-normal">
            {t(
              'aboutPage.intro.p2',
              'Sự trân trọng những giá trị cốt lõi của tự nhiên đã dẫn dắt Human Agri Global từng bước trở thành cầu nối mang tinh hoa nông nghiệp vươn ra thế giới, đồng thời mang lại giá trị bền vững cho những người nông dân thầm lặng.'
            )}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="md:col-span-6 relative group"
        >
          <div className="absolute -inset-2 bg-gradient-to-tr from-[#00b14f]/20 to-emerald-200/40 rounded-[28px] blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />
          <div className="relative overflow-hidden rounded-[24px] shadow-2xl border border-slate-100">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?q=80&w=1200&auto=format&fit=crop"
              alt="Farmer in agricultural field"
              className="w-full h-auto aspect-[4/3] sm:aspect-[4/3] md:aspect-[4/5] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
