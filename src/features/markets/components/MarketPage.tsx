import React, { useEffect } from 'react'
import { MarketHero } from './MarketHero'
import { MarketGrid } from './MarketGrid'
import { MarketPositioningSection } from './MarketPositioningSection'
import { MarketContactCTA } from './MarketContactCTA'

export const MarketPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Thị trường toàn cầu - Human Agri Global'
  }, [])

  return (
    <div className="w-full bg-white text-gray-900 font-sans antialiased overflow-x-hidden">
      {/* 1. Page Hero Intro + Interactive 3D WebGL Globe */}
      <MarketHero />

      {/* 2. Key Regions Market Grid with 3D Tilt Cards */}
      <MarketGrid />

      {/* 3. Quality Positioning & Inspection 3D Section */}
      <MarketPositioningSection />

      {/* 4. Partnership Contact CTA & B2B Quote Modal */}
      <MarketContactCTA />
    </div>
  )
}
