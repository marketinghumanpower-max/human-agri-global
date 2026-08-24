import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Workflow, CheckCircle2, ShieldCheck, Factory, Microscope, Truck, Sprout } from 'lucide-react'

export const SupplyChainSection: React.FC = () => {
  const { t } = useTranslation(['home', 'common'])
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      num: '01',
      title: 'Nguồn hàng (Strategic Sourcing)',
      desc: 'Thu mua linh hoạt tại các vùng nông nghiệp trọng điểm Đắk Lắk, Đà Lạt và Đồng bằng sông Cửu Long.',
      icon: Sprout,
      img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1600&q=85',
      spec: 'Nguồn cung chuẩn hóa & đa dạng vùng trồng',
    },
    {
      num: '02',
      title: 'Chọn lọc (Buyer Selection)',
      desc: 'Chọn đúng sản phẩm theo mùa vụ và yêu cầu, quy cách riêng của từng khách hàng B2B.',
      icon: Microscope,
      img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=85',
      spec: 'Chuẩn hóa quy cách xuất khẩu riêng',
    },
    {
      num: '03',
      title: 'Chế biến OEM (OEM Processing)',
      desc: 'Kết nối mạng lưới nhà máy đối tác OEM đạt các chứng nhận an toàn thực phẩm quốc tế.',
      icon: Factory,
      img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=85',
      spec: 'Công nghệ sấy dẻo & sấy thăng hoa tiên tiến',
    },
    {
      num: '04',
      title: 'Kiểm soát chất lượng (QA & Compliance)',
      desc: 'Kiểm soát vi sinh, độ ẩm và quản lý đầy đủ hồ sơ FSSC 22000, FDA, HALAL, HACCP.',
      icon: ShieldCheck,
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85',
      spec: '100% Đạt tiêu chuẩn an toàn thực phẩm',
    },
    {
      num: '05',
      title: 'Đóng gói (B2B Packaging)',
      desc: 'Đa dạng mô hình đóng gói: OEM, Private Label, Bulk, Retail pack.',
      icon: Workflow,
      img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85',
      spec: 'Bao bì chuẩn hóa quy cách xuất khẩu',
    },
    {
      num: '06',
      title: 'Xuất khẩu & Logistics (Global Export)',
      desc: 'Chuẩn bị giao hàng quốc tế, vận chuyển B2B đường biển Reefer Container và đường hàng không.',
      icon: Truck,
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85',
      spec: 'Giao hàng chính ngạch minh bạch',
    },
  ]

  return (
    <section className="py-[88px] bg-gradient-to-b from-[#f4f7f3] via-[#eef3ee] to-[#f8faf8] relative" id="capabilities">
      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Interactive Image & Dynamic Spec Overlay */}
          <div className="lg:col-span-6 relative w-full h-[400px] md:h-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200 relative"
              >
                <img
                  alt={steps[activeStep].title}
                  className="w-full h-full object-cover"
                  src={steps[activeStep].img}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07101d]/80 via-transparent to-transparent" />

                {/* Step Highlight Badge */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-white/60 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D32] animate-pulse" />
                  <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                    Bước {steps[activeStep].num}: {steps[activeStep].title}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Floating Quality Verified Badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-[#07101d]/90 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-[#2E7D32]/30 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#2E7D32]/20 text-[#2E7D32]">
                  <ShieldCheck className="w-6 h-6" />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5">
                    {t('common:qualityVerified')}
                  </h4>
                  <p className="text-xs text-emerald-200/90 font-medium">
                    {steps[activeStep].spec}
                  </p>
                </div>
              </div>
              <CheckCircle2 className="w-6 h-6 text-[#2E7D32]" />
            </div>
          </div>

          {/* Right Structured Process List with Glowing Progress */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-widest text-[#2E7D32] bg-[#2E7D32]/10 border border-[#2E7D32]/30 uppercase shadow-xs">
                <Workflow className="w-3.5 h-3.5" />
                {t('home:supplyChain.badge')}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-[1.1] text-[#07101d] mb-10 tracking-tight">
              {t('home:supplyChain.title')}
            </h2>

            <div className="flex flex-col gap-3.5">
              {steps.map((step, idx) => {
                const StepIcon = step.icon
                const isActive = activeStep === idx
                return (
                  <motion.div
                    key={step.num}
                    onClick={() => setActiveStep(idx)}
                    whileHover={{ x: 4 }}
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                      isActive
                        ? 'bg-[#07101d] text-white border-[#2E7D32]/50 shadow-2xl scale-[1.02]'
                        : 'bg-white/80 hover:bg-white text-slate-800 border-slate-200/90 shadow-xs'
                    }`}
                  >
                    <div
                      className={`p-3 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${
                        isActive
                          ? 'bg-[#2E7D32] text-white'
                          : 'bg-slate-100 text-[#07101d]'
                      }`}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`text-lg font-black ${isActive ? 'text-white' : 'text-[#07101d]'}`}>
                          {step.title}
                        </h3>
                        <span className={`text-xs font-extrabold px-3 py-0.5 rounded-full ${
                          isActive ? 'bg-[#2E7D32]/20 text-[#2E7D32] border border-[#2E7D32]/30' : 'text-slate-500 bg-slate-100'
                        }`}>
                          BƯỚC {step.num}
                        </span>
                      </div>
                      <p className={`text-sm leading-relaxed ${isActive ? 'text-emerald-100/90 font-medium' : 'text-slate-600 font-medium'}`}>
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
