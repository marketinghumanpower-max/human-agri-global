import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export const VisionMission: React.FC = () => {
  const { t } = useTranslation('vi')

  return (
    <section className="w-full bg-[#F4F8F3] py-[80px] md:py-[120px] border-y border-emerald-900/5 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[48px] md:gap-[64px]">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -6 }}
            className="border-t-2 border-[#00b14f] pt-8 bg-white p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-[28px] font-black text-[#00b14f]">
                {t('aboutPage.visionMission.visionNum', '01')}
              </span>
              <span className="text-[13px] font-black text-[#102A17] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-md border border-emerald-100">
                {t('aboutPage.visionMission.visionBadge', 'Tầm nhìn')}
              </span>
            </div>
            <h3 className="text-[28px] md:text-[36px] font-black leading-[1.2] text-[#102A17] mb-6 tracking-tight">
              {t(
                'aboutPage.visionMission.visionTitle',
                'Trở thành biểu tượng của nông nghiệp bền vững'
              )}
            </h3>
            <p className="text-[16px] md:text-[18px] text-slate-600 leading-relaxed font-normal">
              {t(
                'aboutPage.visionMission.visionDesc',
                'Định hình một hệ sinh thái nông nghiệp toàn cầu nơi sự phát triển kinh tế song hành cùng việc bảo vệ môi trường tự nhiên, mang lại sự thịnh vượng lâu dài cho cộng đồng.'
              )}
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="border-t-2 border-[#00b14f] pt-8 bg-white p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-[28px] font-black text-[#00b14f]">
                {t('aboutPage.visionMission.missionNum', '02')}
              </span>
              <span className="text-[13px] font-black text-[#102A17] uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-md border border-emerald-100">
                {t('aboutPage.visionMission.missionBadge', 'Sứ mệnh')}
              </span>
            </div>
            <h3 className="text-[28px] md:text-[36px] font-black leading-[1.2] text-[#102A17] mb-6 tracking-tight">
              {t(
                'aboutPage.visionMission.missionTitle',
                'Nâng tầm giá trị nông sản bản địa'
              )}
            </h3>
            <p className="text-[16px] md:text-[18px] text-slate-600 leading-relaxed font-normal">
              {t(
                'aboutPage.visionMission.missionDesc',
                'Ứng dụng tri thức hiện đại vào canh tác truyền thống, kết nối trực tiếp nguồn nguyên liệu tinh khiết với thị trường toàn cầu, đảm bảo tính minh bạch và công bằng.'
              )}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
