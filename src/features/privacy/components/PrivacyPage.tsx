import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PRIVACY_SECTIONS } from '../data/privacyData'
import { PrivacySidebar } from './PrivacySidebar'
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
  Shield,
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
      rootMargin: '-15% 0px -50% 0px',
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
      const offset = 112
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
    <div className="min-h-screen bg-[#FAFBF9] text-[#17251C] transition-colors duration-300 font-sans antialiased">
      {/* HERO SECTION — Clean B2B Legal Corporate Header (No 3D / No Debug labels) */}
      <section
        className="relative py-16 md:py-20 px-6 overflow-hidden text-white"
        style={{
          background: 'linear-gradient(120deg, #173D24 0%, #0C301C 62%, #283E18 100%)',
        }}
      >
        {/* Subtle 2D background pattern overlay (opacity ~0.04) */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #FFFFFF 1px, transparent 1px), radial-gradient(circle at 75% 75%, #FFFFFF 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#C49A35] text-[11px] font-bold uppercase tracking-[0.12em] mb-4"
          >
            <Shield className="w-3.5 h-3.5 text-[#C49A35]" />
            <span>CHÍNH SÁCH BẢO MẬT &amp; DỮ LIỆU B2B</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5 leading-[1.06] font-serif max-w-[900px] mx-auto"
          >
            Cam kết bảo vệ thông tin của bạn
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="text-base md:text-[18px] text-white/75 max-w-[760px] mx-auto leading-[1.7] font-normal"
          >
            Human Agri Global tôn trọng quyền riêng tư và cam kết bảo vệ thông tin đối tác &amp; doanh nghiệp một cách an toàn, minh bạch và phù hợp với quy định hiện hành.
          </motion.p>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-white/80"
          >
            <div className="h-9 px-3.5 rounded-full bg-white/[0.06] border border-white/10 flex items-center gap-2 text-xs">
              <Lock className="w-3.5 h-3.5 text-[#79D993]" />
              <span>Bảo mật kết nối</span>
            </div>
            <div className="h-9 px-3.5 rounded-full bg-white/[0.06] border border-white/10 flex items-center gap-2 text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C49A35]" />
              <span>Quản lý dữ liệu an toàn</span>
            </div>
            <div className="h-9 px-3.5 rounded-full bg-white/[0.06] border border-white/10 flex items-center gap-2 text-xs">
              <FileCheck className="w-3.5 h-3.5 text-[#79D993]" />
              <span>Minh bạch quyền riêng tư</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <main className="w-full max-w-[1320px] mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* SIDEBAR NAVIGATION (3 COLS) — Sticky container moving along scroll */}
          <div className="lg:col-span-3 lg:sticky lg:top-[96px] self-start">
            <PrivacySidebar
              sections={PRIVACY_SECTIONS}
              activeSectionId={activeSectionId}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectSection={handleSelectSection}
            />
          </div>

          {/* ARTICLE CONTENT (9 COLS) */}
          <article className="lg:col-span-9 space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredSections.map((section, index) => {
                const isActive = activeSectionId === section.id
                return (
                  <motion.div
                    key={section.id}
                    id={section.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: index * 0.04 }}
                    className={`scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-white border transition-all duration-200 ${
                      isActive
                        ? 'border-[#0FA958]/35 ring-1 ring-[#0FA958]/10'
                        : 'border-[rgba(20,52,36,0.07)]'
                    }`}
                  >
                    {/* Section Title Header */}
                    <div className="grid grid-cols-[48px_1fr] gap-4.5 items-start pb-5 mb-6 border-b border-[rgba(20,52,36,0.07)]">
                      <span className="w-12 h-12 rounded-xl bg-[#EAF2EB] text-[#087750] text-lg font-bold flex items-center justify-center font-mono shrink-0">
                        {section.num}
                      </span>
                      <div>
                        <h2 className="text-2xl md:text-[28px] font-bold text-[#111D30] tracking-[-0.025em] leading-[1.18] mb-1 font-serif">
                          {section.title}
                        </h2>
                        <p className="text-xs md:text-sm text-[#738097] font-medium leading-normal">
                          {section.description}
                        </p>
                      </div>
                    </div>

                    {/* Section Subsections - Controlled line width max-w-[78ch] */}
                    <div className="space-y-4 text-sm md:text-base leading-[1.75] text-[#53627A] max-w-[78ch]">
                      {section.subsections.map((sub, idx) => {
                        if (sub.type === 'paragraph') {
                          return <p key={idx}>{sub.content as string}</p>
                        }

                        if (sub.type === 'list') {
                          return (
                            <ul key={idx} className="space-y-2.5 my-4 pl-1">
                              {(sub.content as string[]).map((item, itemIdx) => (
                                <li key={itemIdx} className="flex items-start gap-3">
                                  <span className="w-2 h-2 rounded-full bg-[#0FA958] mt-2 shrink-0" />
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
                              className="p-4 rounded-xl bg-[#F2FAF5] border border-[#0FA958]/18 text-[#297048] flex items-start gap-3 text-xs md:text-sm my-4 leading-relaxed"
                            >
                              <Info className="w-4 h-4 shrink-0 mt-0.5" />
                              <p>{sub.content as string}</p>
                            </div>
                          )
                        }

                        if (sub.type === 'warning') {
                          return (
                            <div
                              key={idx}
                              className="p-4 rounded-xl bg-[#FFF8ED] border border-[rgba(205,143,30,0.20)] text-[#9A5A12] flex items-start gap-3 text-xs md:text-sm my-4 leading-relaxed"
                            >
                              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#9A5A12]" />
                              <p>{sub.content as string}</p>
                            </div>
                          )
                        }

                        if (sub.type === 'success') {
                          return (
                            <div
                              key={idx}
                              className="p-4 rounded-xl bg-[#F2FAF5] border border-[#0FA958]/18 text-[#297048] flex items-start gap-3 text-xs md:text-sm my-4 leading-relaxed"
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#0FA958]" />
                              <p>{sub.content as string}</p>
                            </div>
                          )
                        }

                        return null
                      })}
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>

            {/* DATA PROTECTION OFFICER (DPO) BANNER */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-12 p-8 sm:p-10 rounded-2xl text-white relative overflow-hidden"
              style={{
                background: 'linear-gradient(115deg, #1B5728 0%, #0C402A 70%, #0A2530 100%)',
              }}
            >
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#C49A35] text-[11px] font-bold uppercase tracking-wider">
                    <Eye className="w-3.5 h-3.5" />
                    <span>BỘ PHẬN BẢO VỆ DỮ LIỆU (DPO)</span>
                  </div>
                  <h3
                    className="font-serif font-bold text-white leading-[1.18] tracking-[-0.025em]"
                    style={{ fontSize: 'clamp(24px, 2.6vw, 34px)' }}
                  >
                    Bạn cần tư vấn hoặc giải đáp về bảo mật?
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed font-normal">
                    Đội ngũ chuyên gia an ninh thông tin của Human Agri Global luôn sẵn sàng hỗ trợ giải đáp mọi thắc mắc của quý doanh nghiệp.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-white/85">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#79D993]" />
                      <span>dpo@agriglobal.vn</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#C49A35]" />
                      <span>+84 1900 6868</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-[#79D993]" />
                      <span>TP. Hồ Chí Minh, Việt Nam</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 flex justify-start md:justify-end">
                  <a
                    href="mailto:dpo@agriglobal.vn"
                    className="inline-flex items-center gap-2 h-[48px] px-6 rounded-xl bg-[#B98A14] hover:bg-[#A67A10] text-white font-bold text-xs transition-all hover:-translate-y-0.5 shadow-md active:translate-y-0 cursor-pointer"
                  >
                    <span>Gửi yêu cầu bảo mật</span>
                    <ChevronRight className="w-4 h-4" />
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

