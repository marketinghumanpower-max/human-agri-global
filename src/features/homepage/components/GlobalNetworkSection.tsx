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
    <section className="py-24 bg-[#0a1a0f] text-white relative overflow-hidden" id="markets">
      {/* Background Decorative Ambient Gradient */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-widest text-[#00b14f] bg-[#00b14f]/10 border border-[#00b14f]/30 uppercase shadow-xs">
                <Globe className="w-3.5 h-3.5" />
                Mạng lưới Thương mại Quốc tế
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tight text-white">
              Kết nối nguồn nông sản Việt với <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00b14f] via-[#00d660] to-[#0068ff]">12+ thị trường toàn cầu</span>.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <p className="text-emerald-100/75 text-base md:text-lg leading-relaxed">
              Tối ưu hóa hành trình logistic chuỗi cung ứng lạnh (Cold Chain) trực tiếp từ các vùng trồng đạt chuẩn xuất khẩu chính ngạch sang Nhật Bản, Mỹ, EU và Trung Đông.
            </p>
          </motion.div>
        </div>

        {/* Main Interactive 3D Globe + Trade Hub Canvas Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          {/* Left 3D Interactive WebGL Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 w-full"
          >
            <GlobalTradeGlobe3D />
          </motion.div>

          {/* Right Highlights & Logistics Mode Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            {/* Box 1: Sea & Air Freight Logistics */}
            <div className="bg-[#122e1b]/80 backdrop-blur-xl p-6 rounded-3xl border border-emerald-500/20 shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300">
                  <Ship className="w-5 h-5" />
                </span>
                <h4 className="font-bold text-white text-lg">Phương thức vận chuyển B2B</h4>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-950/60 border border-emerald-800/40 text-xs">
                  <span className="flex items-center gap-2 text-emerald-200">
                    <Ship className="w-4 h-4 text-emerald-400" /> Đường biển (Reefer Container)
                  </span>
                  <span className="font-semibold text-emerald-400">100% kiểm soát nhiệt độ</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-950/60 border border-emerald-800/40 text-xs">
                  <span className="flex items-center gap-2 text-emerald-200">
                    <Plane className="w-4 h-4 text-emerald-400" /> Đường hàng không (Express Fresh)
                  </span>
                  <span className="font-semibold text-emerald-400">Giao nhận trong 48h</span>
                </div>
              </div>
            </div>

            {/* Box 2: Quality & Compliance Grid */}
            <div className="bg-[#122e1b]/80 backdrop-blur-xl p-6 rounded-3xl border border-emerald-500/20 shadow-xl">
              <div className="flex items-center gap-2 mb-3 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Cam kết xuất khẩu chính ngạch
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {certifications.map((cert) => (
                  <div key={cert.name} className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-900/60">
                    <div className="flex items-center gap-1.5 text-white font-semibold text-xs mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span className="truncate">{cert.name}</span>
                    </div>
                    <span className="text-[10px] text-emerald-300/70 block">{cert.code}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Box 3: Realtime Growth Metric */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-6 rounded-3xl text-white shadow-xl flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-emerald-200">Tỷ lệ thông quan thành công</span>
                <h3 className="text-3xl font-extrabold mt-1">99.8%</h3>
                <p className="text-xs text-emerald-100/80 mt-1">Truy xuất nguồn gốc 100% qua mã QR</p>
              </div>
              <span className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
                <TrendingUp className="w-7 h-7 text-white" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
