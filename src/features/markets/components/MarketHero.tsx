import React from 'react'
import { motion } from 'framer-motion'
import { Globe, ShieldCheck, Award } from 'lucide-react'
import { MarketHeroGlobe3D } from './3d/MarketHeroGlobe3D'

export const MarketHero: React.FC = () => {
  return (
    <section className="pt-28 pb-16 bg-gradient-to-b from-slate-50 via-white to-[#f4f8f3] overflow-hidden relative">
      {/* Background Decorative Lighting Circles */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-12 relative z-10">
        {/* Intro Header Content */}
        <div className="max-w-[780px] mb-12">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/70 border border-emerald-300 text-emerald-800 text-xs font-black uppercase tracking-widest mb-4 shadow-sm"
          >
            <Globe className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span>Thị Trường Toàn Cầu</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-700 font-bold">12+ Quốc Gia</span>
          </motion.div>

          {/* Page Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black leading-[1.1] text-gray-900 tracking-tight mb-6"
          >
            Nông sản Việt kết nối{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] via-[#4CAF50] to-[#004B87]">
              thị trường toàn cầu
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl leading-relaxed text-gray-600 font-medium mb-8"
          >
            Với triết lý canh tác bền vững và quy trình kiểm định nghiêm ngặt, chúng tôi tự hào mang tinh hoa nông nghiệp Việt Nam vươn xa, đáp ứng những tiêu chuẩn khắt khe nhất của các đối tác quốc tế.
          </motion.p>

          {/* Quick Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4"
          >
            <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-gray-900 block leading-none">12+</span>
                <span className="text-xs text-gray-500 font-medium">Thị trường xuất khẩu</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-gray-900 block leading-none">99.8%</span>
                <span className="text-xs text-gray-500 font-medium">Tỷ lệ thông quan</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm flex items-center gap-3 col-span-2 sm:col-span-1">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-gray-900 block leading-none">GlobalGAP</span>
                <span className="text-xs text-gray-500 font-medium">Chuẩn xuất khẩu EU/US</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3D WebGL Interactive Globe Hero Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full"
        >
          <MarketHeroGlobe3D />
        </motion.div>
      </div>
    </section>
  )
}
