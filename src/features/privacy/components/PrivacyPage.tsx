import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PRIVACY_SECTIONS } from '../data/privacyData'
import { PrivacySidebar } from './PrivacySidebar'
import { PrivacyHero3D } from './3d/PrivacyHero3D'
import {
  ShieldCheck,
  Lock,
  FileCheck,
  Eye,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Info,
  Mail,
  Phone,
  Building,
  Sparkles,
} from 'lucide-react'

export const PrivacyPage: React.FC = () => {
  const [activeSectionId, setActiveSectionId] = useState<string>(PRIVACY_SECTIONS[0].id)
  const [searchQuery, setSearchQuery] = useState<string>('')

  // IntersectionObserver to sync active section during scroll
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSectionId(entry.target.id)
        }
      })
    }

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    PRIVACY_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const handleSelectSection = (id: string) => {
    setActiveSectionId(id)
    const el = document.getElementById(id)
    if (el) {
      const offset = 100
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = el.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  const filteredSections = PRIVACY_SECTIONS.filter(
    (sec) =>
      sec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sec.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#f9f9f9] dark:bg-[#0b100c] text-[#1a1c1c] dark:text-slate-100 transition-colors duration-300 font-sans">
      {/* HERO SECTION WITH 3D CANVAS */}
      <section className="relative min-h-[460px] md:min-h-[500px] flex items-center justify-center overflow-hidden bg-[#1B3D1E] text-white">
        {/* Background 3D Canvas Overlay */}
        <div className="absolute inset-0 z-0 opacity-80 pointer-events-auto">
          <PrivacyHero3D />
        </div>

        {/* Ambient Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B3D1E] via-transparent to-black/40 z-0 pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-96 h-96 bg-[#88d982]/15 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#B8860B]/20 blur-3xl rounded-full pointer-events-none" />

        {/* Hero Text & Badges */}
        <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#ffdea6] text-xs font-bold uppercase tracking-widest mb-6 shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-[#ffdea6]" />
            CHÍNH SÁCH BẢO MẬT & DỮ LIỆU B2B
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight font-display"
          >
            Cam kết bảo vệ thông tin của bạn
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            Human Agri Global tôn trọng quyền riêng tư và cam kết bảo vệ thông tin đối tác &amp; doanh nghiệp một cách an toàn, minh bạch theo tiêu chuẩn quốc tế.
          </motion.p>

          {/* Quick Metrics Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/30 backdrop-blur-sm border border-white/10">
              <Lock className="w-3.5 h-3.5 text-[#88d982]" />
              <span>Mã hóa SSL 256-bit</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/30 backdrop-blur-sm border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-[#ffdea6]" />
              <span>Chuẩn ISO/IEC 27001</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/30 backdrop-blur-sm border border-white/10">
              <FileCheck className="w-3.5 h-3.5 text-[#88d982]" />
              <span>Tuân thủ GDPR & CISG</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-[1440px] mx-auto px-4 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* SIDEBAR NAVIGATION (3 COLS) */}
          <div className="lg:col-span-3">
            <PrivacySidebar
              sections={PRIVACY_SECTIONS}
              activeSectionId={activeSectionId}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectSection={handleSelectSection}
            />
          </div>

          {/* ARTICLE CONTENT (9 COLS) */}
          <article className="lg:col-span-9 space-y-12">
            <AnimatePresence mode="popLayout">
              {filteredSections.map((section, index) => (
                <motion.div
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`scroll-mt-32 p-6 md:p-8 rounded-3xl bg-white dark:bg-[#131914] border transition-all duration-300 shadow-sm ${
                    activeSectionId === section.id
                      ? 'border-[#0d631b] dark:border-[#2e7d32] ring-2 ring-[#0d631b]/10 dark:ring-[#2e7d32]/20 shadow-md'
                      : 'border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {/* Section Title Header */}
                  <div className="flex items-start gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                    <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0d631b]/10 dark:bg-[#2e7d32]/20 text-[#0d631b] dark:text-[#88d982] text-xl font-bold font-mono shrink-0 shadow-inner">
                      {section.num}
                    </span>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight font-display mb-1">
                        {section.title}
                      </h2>
                      <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  {/* Section Subsections */}
                  <div className="space-y-5 text-sm md:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {section.subsections.map((sub, idx) => {
                      if (sub.type === 'paragraph') {
                        return <p key={idx}>{sub.content as string}</p>
                      }

                      if (sub.type === 'list') {
                        return (
                          <ul key={idx} className="space-y-3 my-4 pl-2">
                            {(sub.content as string[]).map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-3">
                                <span className="w-2 h-2 rounded-full bg-[#0d631b] dark:bg-[#88d982] mt-2 shrink-0 shadow-sm" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )
                      }

                      if (sub.type === 'info') {
                        return (
                          <div
                            key={idx}
                            className="p-4 md:p-5 rounded-2xl bg-[#0d631b]/5 dark:bg-[#0d631b]/20 border border-[#0d631b]/20 text-[#0d631b] dark:text-[#88d982] flex items-start gap-3 text-xs md:text-sm my-4"
                          >
                            <Info className="w-5 h-5 shrink-0 mt-0.5" />
                            <p>{sub.content as string}</p>
                          </div>
                        )
                      }

                      if (sub.type === 'warning') {
                        return (
                          <div
                            key={idx}
                            className="p-4 md:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 flex items-start gap-3 text-xs md:text-sm my-4"
                          >
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                            <p>{sub.content as string}</p>
                          </div>
                        )
                      }

                      if (sub.type === 'success') {
                        return (
                          <div
                            key={idx}
                            className="p-4 md:p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 flex items-start gap-3 text-xs md:text-sm my-4"
                          >
                            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                            <p>{sub.content as string}</p>
                          </div>
                        )
                      }

                      return null
                    })}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* DATA PROTECTION OFFICER (DPO) BANNER */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-16 p-8 md:p-10 rounded-3xl bg-gradient-to-br from-[#1B3D1E] via-[#0d631b] to-[#07101d] text-white shadow-xl relative overflow-hidden"
            >
              <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#B8860B]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#ffdea6] text-xs font-bold uppercase tracking-wider">
                    <Eye className="w-3.5 h-3.5" />
                    BỘ PHẬN BẢO VỆ DỮ LIỆU (DPO)
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold font-display">
                    Bạn cần tư vấn hoặc giải đáp về bảo mật?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Đội ngũ chuyên gia an ninh thông tin của Human Agri Global luôn sẵn sàng hỗ trợ giải đáp mọi thắc mắc của quý doanh nghiệp.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-slate-200">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#88d982]" />
                      <span>dpo@humanagri.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#ffdea6]" />
                      <span>+84 123 456 789</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-[#88d982]" />
                      <span>TP. Hồ Chí Minh, Việt Nam</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 flex justify-start md:justify-end">
                  <a
                    href="mailto:dpo@humanagri.com"
                    className="inline-flex items-center gap-2 py-3.5 px-6 rounded-2xl bg-[#B8860B] hover:bg-[#a07409] text-white font-semibold text-xs transition-all shadow-lg active:scale-95 group"
                  >
                    <span>Gửi yêu cầu bảo mật</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </article>
        </div>
      </main>
    </div>
  )
}
