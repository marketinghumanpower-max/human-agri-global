import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Users, Sprout, Globe, ShieldCheck } from 'lucide-react'

export const CoreValues: React.FC = () => {
  const { t } = useTranslation('vi')

  const values = [
    {
      key: 'v1',
      num: '01',
      title: t('aboutPage.coreValues.v1.title', 'Con người'),
      desc: t(
        'aboutPage.coreValues.v1.desc',
        'Đặt con người làm trung tâm của mọi hoạt động. Tôn trọng người nông dân, bảo vệ sức khỏe người tiêu dùng và trân trọng đối tác.'
      ),
      icon: Users,
    },
    {
      key: 'v2',
      num: '02',
      title: t('aboutPage.coreValues.v2.title', 'Nông nghiệp'),
      desc: t(
        'aboutPage.coreValues.v2.desc',
        'Canh tác hài hòa với thiên nhiên. Từ chối đánh đổi môi trường lấy lợi ích ngắn hạn. Mỗi vụ mùa là lời tri ân gửi đến đất mẹ.'
      ),
      icon: Sprout,
    },
    {
      key: 'v3',
      num: '03',
      title: t('aboutPage.coreValues.v3.title', 'Toàn cầu'),
      desc: t(
        'aboutPage.coreValues.v3.desc',
        'Tư duy vươn xa, tiêu chuẩn quốc tế. Mang tinh hoa nông sản Việt chinh phục thị trường toàn cầu bằng chất lượng tuyệt đối.'
      ),
      icon: Globe,
    },
    {
      key: 'v4',
      num: '04',
      title: t('aboutPage.coreValues.v4.title', 'Minh bạch'),
      desc: t(
        'aboutPage.coreValues.v4.desc',
        'Rõ ràng trong từng quy trình, cam kết chất lượng từ nông trại đến bàn ăn, xây dựng niềm tin bền vững với mọi đối tác.'
      ),
      icon: ShieldCheck,
    },
  ]

  return (
    <section className="w-full bg-white py-[56px] md:py-[72px] lg:py-[96px] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-14"
        >
          <span className="text-[14px] font-bold text-[#0FA958] uppercase tracking-[0.08em] mb-3 block">
            {t('aboutPage.coreValues.badge', 'CỐT LÕI')}
          </span>
          <h2 className="text-[clamp(36px,4vw,56px)] font-[750] leading-[1.05] text-[#102D1C] tracking-[-0.035em]">
            {t('aboutPage.coreValues.title', 'Giá trị cốt lõi')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map((val, idx) => {
            const IconComponent = val.icon
            return (
              <motion.div
                key={val.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-[#F8FAF8] border border-[rgba(15,75,45,0.06)] rounded-[22px] p-7 md:p-8 min-h-[340px] hover:border-[#0FA958]/20 hover:shadow-[0_18px_38px_rgba(18,45,30,0.08)] transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[40px] leading-none font-[750] text-[#0FA958]">
                      {val.num}
                    </span>
                    <div className="w-[44px] h-[44px] rounded-[12px] bg-[#EAF8F0] text-[#0FA958] flex items-center justify-center shrink-0 group-hover:bg-[#0FA958] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-[22px] md:text-[24px] font-bold leading-[1.25] text-[#102D1C] mb-3 tracking-[-0.02em]">
                    {val.title}
                  </h3>
                  <p className="text-[15px] md:text-[16px] text-[#5C6A7D] leading-[1.7] font-normal">
                    {val.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
