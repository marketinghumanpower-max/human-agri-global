import React from 'react'
import { motion } from 'framer-motion'
import { GlobalTradeGlobe3D } from './3d/GlobalTradeGlobe3D'
import { Globe, Plane, Ship, ShieldCheck, CheckCircle2, TrendingUp } from 'lucide-react'

export const GlobalNetworkSection: React.FC = () => {
  const certifications = [
    { name: 'GlobalGAP Certified', code: 'GAP-VN-2026', desc: 'Canh tác nông nghiệp bền vững từ nguồn gốc' },
    { name: 'ISO 22000 : 2018', code: 'ISO-FOOD-SEC', desc: 'Hệ thống quản lý an toàn thực phẩm tiêu chuẩn quốc tế' },
    { name: 'HACCP Standard', code: 'HA-2026-EX', desc: 'Phân tích mối nguy & kiểm soát điểm tới hạn' },
    { name: 'FDA Registered', code: 'FDA-US-REG', desc: 'Mã số xuất khẩu chính ngạch sang thị trường Mỹ' }
  ]

  return (
    <section className="py-[88px] bg-[#07190d] text-white relative overflow-hidden" id="markets">
      {/* Background Ambient Flares */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#0fa958]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-[48px] relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-[#0fa958] bg-[#0fa958]/10 border border-[#0fa958]/25 uppercase">
                <Globe className="w-3.5 h-3.5" />
                Mạng lưới Thương mại Quốc tế
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-black leading-tight tracking-tight text-white">
              Kết nối nguồn nông sản Việt với{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0fa958] to-[#4ade80]">
                12+ thị trường toàn cầu
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <p className="text-emerald-100/75 text-base leading-relaxed font-normal">
              Tối ưu hóa hành trình logistic chuỗi cung ứng lạnh (Cold Chain) trực tiếp từ các vùng trồng đạt chuẩn xuất khẩu chính ngạch sang Nhật Bản, Mỹ, EU và Trung Đông.
            </p>
          </motion.div>
        </div>

        {/* Main Interactive 3D Globe + Trade Hub Canvas Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 3D Interactive WebGL Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8 w-full"
          >
            <GlobalTradeGlobe3D />
          </motion.div>

          {/* Right Highlights & Logistics Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-4 flex flex-col gap-5"
          >
            {/* Box 1: Logistics Transport Methods */}
            <div className="bg-white/[0.055] backdrop-blur-xl p-5 rounded-[20px] border border-white/10 shadow-xl">
              <div className="flex items-center gap-3 mb-3.5">
                <span className="p-2 rounded-xl bg-[#0fa958]/20 text-[#4ade80]">
                  <Ship className="w-5 h-5" />
                </span>
                <h4 className="font-bold text-white text-base">Phương thức vận chuyển B2B</h4>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-3 rounded-xl bg-black/20 border border-white/5 text-xs">
                  <span className="flex items-center gap-2 text-emerald-200">
                    <Ship className="w-4 h-4 text-[#4ade80]" /> Đường biển (Reefer Container)
                  </span>
                  <span className="font-semibold text-[#4ade80]">Kiểm soát 100%</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-black/20 border border-white/5 text-xs">
                  <span className="flex items-center gap-2 text-emerald-200">
                    <Plane className="w-4 h-4 text-[#4ade80]" /> Đường hàng không (Express Fresh)
                  </span>
                  <span className="font-semibold text-[#4ade80]">Giao hàng 48h</span>
                </div>
              </div>
            </div>

            {/* Box 2: Quality Certifications */}
            <div className="bg-white/[0.055] backdrop-blur-xl p-5 rounded-[20px] border border-white/10 shadow-xl">
              <div className="flex items-center gap-2 mb-3 text-[#4ade80] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Cam kết xuất khẩu chính ngạch
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {certifications.map((cert) => (
                  <div key={cert.name} className="p-2.5 rounded-xl bg-black/20 border border-white/5">
                    <div className="flex items-center gap-1.5 text-white font-semibold text-xs mb-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4ade80] flex-shrink-0" />
                      <span className="truncate">{cert.name}</span>
                    </div>
                    <span className="text-[10px] text-emerald-300/70 block">{cert.code}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Box 3: Verified KPI Metric */}
            <div className="bg-gradient-to-r from-[#0fa958] to-[#078f4b] p-5 rounded-[20px] text-white shadow-xl flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase font-bold tracking-wider text-emerald-100/90">
                  Tỷ lệ thông quan thành công
                </span>
                <h3 className="text-3xl font-extrabold mt-0.5">99.8%</h3>
                <p className="text-xs text-emerald-100/80 mt-1">Truy xuất nguồn gốc 100% qua mã QR</p>
              </div>
              <span className="p-3 rounded-2xl bg-white/15 backdrop-blur-md">
                <TrendingUp className="w-6 h-6 text-white" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
