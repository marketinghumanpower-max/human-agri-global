import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Globe, Sprout } from 'lucide-react'

export const VisionMission: React.FC = () => {
  const { t } = useTranslation('vi')

  return (
    <section className="w-full bg-[#F4F8F5] py-[56px] md:py-[72px] lg:py-[88px] border-y border-[#0FA958]/10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="relative bg-white border border-[rgba(15,75,45,0.08)] rounded-[24px] p-8 md:p-10 lg:p-[40px_44px] min-h-[330px] shadow-[0_12px_30px_rgba(18,42,30,0.06)] hover:shadow-[0_18px_38px_rgba(18,45,30,0.08)] transition-all duration-300 before:absolute before:left-0 before:top-7 before:bottom-7 before:w-[3px] before:rounded-full before:bg-[#0FA958]"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-[26px] font-[750] text-[#0FA958] leading-none">
                  {t('aboutPage.visionMission.visionNum', '01')}
                </span>
                <span className="text-[12px] font-bold text-[#102D1C] uppercase tracking-[0.08em] bg-[#EAF8F0] px-3 py-1 rounded-md border border-[#0FA958]/15">
                  {t('aboutPage.visionMission.visionBadge', 'TẦM NHÌN')}
                </span>
              </div>
              <div className="w-[48px] h-[48px] rounded-[14px] bg-[#EAF8F0] text-[#0FA958] flex items-center justify-center shrink-0">
                <Globe className="w-6 h-6" />
              </div>
            </div>

            <h3 className="text-[24px] sm:text-[28px] md:text-[32px] font-[750] leading-[1.12] text-[#102D1C] mb-4 tracking-[-0.025em]">
              {t(
                'aboutPage.visionMission.visionTitle',
                'Trở thành biểu tượng của nông nghiệp bền vững'
              )}
            </h3>
            <p className="text-[16px] md:text-[17px] text-[#53627A] leading-[1.7] font-normal">
              {t(
                'aboutPage.visionMission.visionDesc',
                'Định hình một hệ sinh thái nông nghiệp toàn cầu nơi sự phát triển kinh tế song hành cùng việc bảo vệ môi trường tự nhiên, mang lại sự thịnh vượng lâu dài cho cộng đồng.'
              )}
            </p>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            whileHover={{ y: -4 }}
            className="relative bg-white border border-[rgba(15,75,45,0.08)] rounded-[24px] p-8 md:p-10 lg:p-[40px_44px] min-h-[330px] shadow-[0_12px_30px_rgba(18,42,30,0.06)] hover:shadow-[0_18px_38px_rgba(18,45,30,0.08)] transition-all duration-300 before:absolute before:left-0 before:top-7 before:bottom-7 before:w-[3px] before:rounded-full before:bg-[#0FA958]"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-[26px] font-[750] text-[#0FA958] leading-none">
                  {t('aboutPage.visionMission.missionNum', '02')}
                </span>
                <span className="text-[12px] font-bold text-[#102D1C] uppercase tracking-[0.08em] bg-[#EAF8F0] px-3 py-1 rounded-md border border-[#0FA958]/15">
                  {t('aboutPage.visionMission.missionBadge', 'SỨ MỆNH')}
                </span>
              </div>
              <div className="w-[48px] h-[48px] rounded-[14px] bg-[#EAF8F0] text-[#0FA958] flex items-center justify-center shrink-0">
                <Sprout className="w-6 h-6" />
              </div>
            </div>

            <h3 className="text-[24px] sm:text-[28px] md:text-[32px] font-[750] leading-[1.12] text-[#102D1C] mb-4 tracking-[-0.025em]">
              {t(
                'aboutPage.visionMission.missionTitle',
                'Nâng tầm giá trị nông sản bản địa'
              )}
            </h3>
            <p className="text-[16px] md:text-[17px] text-[#53627A] leading-[1.7] font-normal">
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
