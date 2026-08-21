import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export const CoreValues: React.FC = () => {
  const { t } = useTranslation('vi')

  const values = [
    {
      key: 'v1',
      num: '01',
      title: t('aboutPage.coreValues.v1.title', 'Con người'),
      desc: t(
        'aboutPage.coreValues.v1.desc',
        'Đặt con người làm trung tâm của mọi hoạt động. Tôn trọng người nông dân, nâng niu sức khỏe người tiêu dùng và trân trọng đối tác.'
      ),
      icon: 'groups',
    },
    {
      key: 'v2',
      num: '02',
      title: t('aboutPage.coreValues.v2.title', 'Nông nghiệp'),
      desc: t(
        'aboutPage.coreValues.v2.desc',
        'Canh tác hài hòa với thiên nhiên. Từ chối đánh đổi môi trường lấy lợi ích ngắn hạn. Mỗi vụ mùa là một lời tri ân gửi đến đất mẹ.'
      ),
      icon: 'eco',
    },
    {
      key: 'v3',
      num: '03',
      title: t('aboutPage.coreValues.v3.title', 'Toàn cầu'),
      desc: t(
        'aboutPage.coreValues.v3.desc',
        'Tư duy vươn xa, tiêu chuẩn quốc tế. Mang những tinh hoa bản địa chinh phục những thị trường khắt khe nhất thế giới bằng chất lượng tuyệt đối.'
      ),
      icon: 'public',
    },
    {
      key: 'v4',
      num: '04',
      title: t('aboutPage.coreValues.v4.title', 'Minh bạch'),
      desc: t(
        'aboutPage.coreValues.v4.desc',
        'Rõ ràng trong từng quy trình, cam kết chất lượng tuyệt đối từ nông trại đến bàn ăn, xây dựng niềm tin vững chắc với mọi đối tác.'
      ),
      icon: 'verified',
    },
  ]

  return (
    <section className="py-[80px] md:py-[120px] bg-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[13px] font-black text-[#00b14f] uppercase tracking-widest mb-3 block">
            {t('aboutPage.coreValues.badge', 'CỐT LÕI')}
          </span>
          <h2 className="text-[36px] sm:text-[42px] md:text-[48px] font-black leading-[1.15] text-[#102A17] tracking-tight">
            {t('aboutPage.coreValues.title', 'Giá trị cốt lõi')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {values.map((val, idx) => (
            <motion.div
              key={val.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/40 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[32px] md:text-[40px] font-black text-[#00b14f] group-hover:scale-110 transition-transform">
                    {val.num}
                  </span>
                  <span className="material-symbols-outlined text-[32px] text-emerald-600/70 group-hover:text-[#00b14f] transition-colors">
                    {val.icon}
                  </span>
                </div>
                <h3 className="text-[22px] font-black text-[#102A17] mb-4 group-hover:text-[#00b14f] transition-colors">
                  {val.title}
                </h3>
                <p className="text-[15px] md:text-[16px] text-slate-600 leading-relaxed font-normal">
                  {val.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
