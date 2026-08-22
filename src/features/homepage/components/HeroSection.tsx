import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, ShieldCheck, Globe2, Snowflake, Sprout } from 'lucide-react'

export const HeroSection: React.FC = () => {
  const { t } = useTranslation(['home', 'common'])

  return (
    <section className="relative pt-[78px] w-full bg-gradient-to-b from-[#f8faf8] via-[#f2f7f3] to-[#f8faf8] overflow-hidden">
      {/* Background Subtle Supply Network Grid & Nodes */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Network Nodes */}
        <div className="absolute top-24 left-[15%] w-[6px] h-[6px] rounded-[2px] bg-[#0fa958]/20" />
        <div className="absolute top-48 left-[40%] w-[6px] h-[6px] rounded-[2px] bg-[#0fa958]/15" />
        <div className="absolute top-36 right-[20%] w-[6px] h-[6px] rounded-[2px] bg-[#0fa958]/25" />
        <div className="absolute bottom-32 left-[25%] w-[6px] h-[6px] rounded-[2px] bg-[#0fa958]/15" />
        <div className="absolute bottom-20 right-[35%] w-[6px] h-[6px] rounded-[2px] bg-[#0fa958]/20" />

        {/* Subtle SVG Connection Paths */}
        <svg className="w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 150 120 Q 400 180 700 100 T 1200 150"
            fill="none"
            stroke="rgba(15,169,88,0.08)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <path
            d="M 250 350 Q 600 280 950 400"
            fill="none"
            stroke="rgba(15,169,88,0.06)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Soft Ambient Flares */}
        <div className="absolute top-10 left-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-lime-500/5 rounded-full blur-3xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[64px] px-6 md:px-[48px] max-w-[1280px] mx-auto w-full py-[64px] md:py-[88px] items-center relative z-10">
        {/* Left Column: Brand Text & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="col-span-1 lg:col-span-5 flex flex-col justify-center order-1"
        >
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0fa958]/10 border border-[#0fa958]/25 text-[#08794a] text-xs font-bold uppercase tracking-wider mb-5 w-max"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#0fa958]" />
            {t('home:badge')}
          </motion.div>

          <h1 className="text-3xl sm:text-4xl lg:text-[50px] leading-[1.12] font-black text-[#07101d] mb-4 tracking-[ -0.02em]">
            Nông sản Việt,{' '}
            <span className="bg-gradient-to-r from-[#0fa958] to-[#078f4b] bg-clip-text text-transparent block sm:inline">
              kết nối thị trường toàn cầu
            </span>
          </h1>

          <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-md font-normal">
            {t('home:heroDesc')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 items-center">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="h-[52px] px-[28px] rounded-full bg-[#0fa958] hover:bg-[#078f4b] text-white font-semibold text-sm sm:text-base shadow-[0_10px_25px_rgba(15,169,88,0.20)] hover:shadow-[0_14px_30px_rgba(15,169,88,0.24)] transition-all duration-300 flex items-center justify-center gap-2.5 group cursor-pointer"
              href="#contact"
            >
              <span>{t('common:requestConsult')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="h-[52px] px-[28px] rounded-full bg-white border border-slate-300/80 text-[#07101d] font-semibold text-sm sm:text-base hover:bg-slate-50 hover:border-slate-400 transition-all duration-300 shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              href="#markets"
            >
              <Globe2 className="w-4 h-4 text-[#0fa958]" />
              <span>Khám phá mạng lưới toàn cầu</span>
            </motion.a>
          </div>

          {/* Supply Chain Process Mini Flow Indicator */}
          <div className="mt-10 pt-6 border-t border-slate-200/70">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-3">
              Mạng lưới cung ứng chính ngạch
            </span>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 flex-wrap">
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-md border border-emerald-200/60">
                <Sprout className="w-3.5 h-3.5 text-[#0fa958]" /> Nông trại
              </span>
              <span className="text-slate-300">→</span>
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-md border border-emerald-200/60">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0fa958]" /> Kiểm định
              </span>
              <span className="text-slate-300">→</span>
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-md border border-emerald-200/60">
                <Snowflake className="w-3.5 h-3.5 text-[#0fa958]" /> Chuỗi lạnh
              </span>
              <span className="text-slate-300">→</span>
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-md border border-emerald-200/60">
                <Globe2 className="w-3.5 h-3.5 text-[#0fa958]" /> Xuất khẩu
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hero Visual Photography & Glassmorphic Information Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="col-span-1 lg:col-span-7 w-full order-2 relative"
        >
          {/* Main Hero Agricultural Photography Container */}
          <div className="relative rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(8,28,18,0.12)] border border-[#143424]/10 group">
            <img
              alt="Vietnamese Agriculture Sourcing & Global Export"
              className="w-full h-[340px] sm:h-[460px] lg:h-[540px] object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
              style={{ objectPosition: 'center 60%' }}
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1920&q=85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07101d]/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Desktop Floating Glassmorphism Information Cards */}
          {/* Top Right Floating Card */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:flex absolute -top-5 right-4 z-20 items-center gap-3 p-3.5 pr-5 rounded-[18px] backdrop-blur-[14px] bg-white/94 border border-[#0fa958]/10 shadow-[0_16px_36px_rgba(8,28,18,0.10)]"
          >
            <div className="p-2.5 rounded-xl bg-emerald-50 text-[#0fa958]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">TRUY XUẤT 100%</h4>
              <p className="text-[12px] text-slate-600 font-medium">Nguồn gốc nông sản chính ngạch</p>
            </div>
          </motion.div>

          {/* Bottom Left Floating Card */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="hidden md:flex absolute -bottom-5 left-4 z-20 items-center gap-3 p-3.5 pr-5 rounded-[18px] backdrop-blur-[14px] bg-white/94 border border-[#0fa958]/10 shadow-[0_16px_36px_rgba(8,28,18,0.10)]"
          >
            <div className="p-2.5 rounded-xl bg-emerald-50 text-[#0fa958]">
              <Snowflake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">COLD CHAIN</h4>
              <p className="text-[12px] text-slate-600 font-medium">Bảo toàn tươi ngon 100%</p>
            </div>
          </motion.div>

          {/* Mobile Chips Layout (Shown on screens <= 768px below the hero image) */}
          <div className="flex md:hidden flex-col sm:flex-row gap-3 mt-4">
            <div className="flex items-center gap-3 p-3 rounded-[16px] bg-white border border-[#0fa958]/15 shadow-xs flex-1">
              <ShieldCheck className="w-5 h-5 text-[#0fa958] flex-shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">TRUY XUẤT 100%</h4>
                <p className="text-[11px] text-slate-600">Nguồn gốc nông sản chính ngạch</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-[16px] bg-white border border-[#0fa958]/15 shadow-xs flex-1">
              <Snowflake className="w-5 h-5 text-[#0fa958] flex-shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">COLD CHAIN</h4>
                <p className="text-[11px] text-slate-600">Bảo toàn tươi ngon 100%</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
