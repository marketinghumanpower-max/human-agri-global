import React, { useState, useEffect, useRef } from 'react'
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
  const [offsetY, setOffsetY] = useState(0)
  const activeItemRef = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100))
        setScrollProgress(progress)
      }

      // Smooth subtle floating offset when user scrolls
      const currentScroll = window.scrollY
      const translateY = Math.sin(currentScroll * 0.003) * 6
      setOffsetY(translateY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-scroll active sidebar item into view inside the navigation menu container
  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest',
      })
    }
  }, [activeSectionId])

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
    <aside className="p-5 rounded-2xl bg-white dark:bg-[#151c16] border border-[rgba(20,52,36,0.07)] dark:border-slate-800 shadow-[0_8px_24px_rgba(18,42,30,0.05)] space-y-4">
      {/* 1. Header: Search & Reading Progress */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#B8860B]">
            <ShieldCheck className="w-4 h-4 text-[#087750]" />
            <span>MỤC LỤC CHÍNH SÁCH</span>
          </div>
          <span className="text-xs font-bold text-slate-400 font-mono">
            {Math.round(scrollProgress)}%
          </span>
        </div>

        {/* Scroll Progress Bar */}
        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-3.5">
          <div
            className="h-full bg-[#0FA958] transition-all duration-150 rounded-full"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Instant Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm kiếm điều khoản..."
            className="w-full h-[44px] pl-10 pr-3 text-xs rounded-xl bg-slate-50/70 dark:bg-slate-900 border border-[#DCE5DF] dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-[#9AA6B5] focus:outline-none focus:bg-white focus:border-[#0FA958] focus:ring-2 focus:ring-[#0FA958]/07 transition-all"
          />
        </div>
      </div>

      <div className="h-px bg-slate-100 dark:bg-slate-800/80 -mx-1" />

      {/* 2. Navigation List — Full natural list without cramped inner scroll */}
      <nav>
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
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs flex items-center gap-2.5 transition-all duration-180 ${
                    isActive
                      ? 'bg-[#F0F8F3] text-[#087750] border-l-[3px] border-[#0FA958] font-bold'
                      : 'text-[#617083] hover:bg-[#F7F9F7] hover:text-[#274B35] font-medium'
                  }`}
                >
                  <span
                    className={`text-[11px] font-mono shrink-0 ${
                      isActive ? 'text-[#087750] font-bold' : 'text-slate-400'
                    }`}
                  >
                    {section.num}
                  </span>
                  <span className="line-clamp-1 flex-1 text-left">{section.title}</span>
                </a>
              )
            })
          )}
        </div>
      </nav>

      <div className="h-px bg-slate-100 dark:bg-slate-800/80 -mx-1" />

      {/* 3. Secondary Share Button */}
      <button
        onClick={handleCopyLink}
        className="w-full min-h-[42px] px-4 rounded-xl border border-[#DCE5DF] bg-slate-50/50 hover:bg-white hover:border-[#0FA958]/30 text-[#405268] hover:text-[#087750] text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-[#0FA958]" />
            <span className="text-[#0FA958]">Đã sao chép liên kết</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 text-slate-400" />
            <span>Sao chép trang chính sách</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 ml-auto" />
          </>
        )}
      </button>
    </aside>
  )
}

