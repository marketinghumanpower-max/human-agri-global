import React, { useState, useEffect } from 'react'
import type { PrivacySection } from '../types/privacy'
import { Search, Copy, Check, ShieldCheck, ArrowUpRight } from 'lucide-react'

interface PrivacySidebarProps {
  sections: PrivacySection[]
  activeSectionId: string
  searchQuery: string
  onSearchChange: (query: string) => void
  onSelectSection: (id: string) => void
}

export const PrivacySidebar: React.FC<PrivacySidebarProps> = ({
  sections,
  activeSectionId,
  searchQuery,
  onSearchChange,
  onSelectSection,
}) => {
  const [copied, setCopied] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100))
        setScrollProgress(progress)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const filteredSections = sections.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <aside className="sticky top-28 space-y-6">
      {/* Search & Reading Progress Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#151c16] border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B]">
            <ShieldCheck className="w-4 h-4 text-[#0d631b]" />
            MỤC LỤC CHÍNH SÁCH
          </div>
          <span className="text-xs font-semibold text-slate-400 font-mono">
            {Math.round(scrollProgress)}%
          </span>
        </div>

        {/* Scroll Progress Bar */}
        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-gradient-to-r from-[#0d631b] via-[#2e7d32] to-[#B8860B] transition-all duration-150 rounded-full"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Instant Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm kiếm điều khoản..."
            className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0d631b] transition-all"
          />
        </div>
      </div>

      {/* Navigation List */}
      <nav className="p-4 rounded-2xl bg-white dark:bg-[#151c16] border border-slate-200/80 dark:border-slate-800 shadow-sm max-h-[calc(100vh-280px)] overflow-y-auto custom-scrollbar">
        <div className="space-y-1">
          {filteredSections.length === 0 ? (
            <p className="text-xs text-slate-400 px-3 py-4 text-center">
              Không tìm thấy điều khoản phù hợp.
            </p>
          ) : (
            filteredSections.map((section) => {
              const isActive = activeSectionId === section.id
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onSelectSection(section.id)
                  }}
                  className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0d631b] text-white font-semibold shadow-md shadow-[#0d631b]/20 scale-[1.02]'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-[#0d631b] dark:hover:text-[#88d982]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate pr-2">
                    <span
                      className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-[#0d631b]/10 group-hover:text-[#0d631b]'
                      }`}
                    >
                      {section.num}
                    </span>
                    <span className="truncate">{section.shortTitle}</span>
                  </div>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${
                      isActive ? 'opacity-100 text-white' : 'text-slate-400'
                    }`}
                  />
                </a>
              )
            })
          )}
        </div>
      </nav>

      {/* Quick Action Button */}
      <button
        onClick={handleCopyLink}
        className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-[#88d982]" />
            <span>Đã sao chép liên kết!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 text-[#B8860B]" />
            <span>Chia sẻ trang bảo mật</span>
          </>
        )}
      </button>
    </aside>
  )
}
