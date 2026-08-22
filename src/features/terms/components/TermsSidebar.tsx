import React from 'react'
import { motion } from 'framer-motion'
import type { TermsSection } from '../types/terms'
import { ChevronRight, ArrowUp, Compass } from 'lucide-react'

interface TermsSidebarProps {
  sections: TermsSection[]
  activeSectionId: string
  readingProgress: number
}

export const TermsSidebar: React.FC<TermsSidebarProps> = ({
  sections,
  activeSectionId,
  readingProgress,
}) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const yOffset = -110
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="sticky top-[100px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-emerald-950/5">
      {/* Reading Progress Indicator */}
      <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
          <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
            <Compass className="w-4 h-4" />
            Tiến trình đọc
          </span>
          <span className="text-emerald-700 dark:text-emerald-400 font-extrabold">{readingProgress}%</span>
        </div>
        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${readingProgress}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
      </div>

      <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4">
        MỤC LỤC ĐIỀU KHOẢN
      </h3>

      <ul className="space-y-1 font-medium text-sm">
        {sections.map((sec) => {
          const isActive = activeSectionId === sec.id

          return (
            <li key={sec.id}>
              <button
                onClick={() => scrollToSection(sec.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-300 text-left group ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-[#0d631b] dark:text-emerald-400 font-bold shadow-xs border border-emerald-200/60 dark:border-emerald-800/40'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <span
                    className={`w-2 h-2 rounded-full transition-transform duration-300 ${
                      isActive
                        ? 'bg-[#0d631b] dark:bg-emerald-400 scale-125 shadow-xs shadow-emerald-500'
                        : 'bg-slate-300 dark:bg-slate-700 group-hover:bg-emerald-500'
                    }`}
                  />
                  <span className="truncate text-xs md:text-sm font-semibold">
                    <span className="opacity-50 mr-1.5">{sec.num}.</span>
                    {sec.shortTitle}
                  </span>
                </div>

                <ChevronRight
                  className={`w-4 h-4 transition-transform duration-300 shrink-0 ${
                    isActive
                      ? 'translate-x-0.5 text-[#0d631b] dark:text-emerald-400 opacity-100'
                      : 'opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-slate-400'
                  }`}
                />
              </button>
            </li>
          )
        })}
      </ul>

      {/* Back to Top Quick Link */}
      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
        <button
          onClick={scrollToTop}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50/80 dark:hover:bg-emerald-950/40 transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Về đầu trang
        </button>
      </div>
    </div>
  )
}
