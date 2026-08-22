import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Layers } from 'lucide-react'

// Subtle agricultural CSS particles — far fewer, non-random positions
const PARTICLES = [
  { top: '12%', left: '8%' },
  { top: '28%', left: '72%' },
  { top: '55%', left: '18%' },
  { top: '70%', left: '85%' },
  { top: '80%', left: '42%' },
  { top: '18%', left: '55%' },
  { top: '65%', left: '62%' },
  { top: '40%', left: '90%' },
  { top: '90%', left: '15%' },
  { top: '35%', left: '30%' },
]

// Minimal SVG botanical illustration — rice stalk outline
const BotanicalRiceStalk = () => (
  <svg
    viewBox="0 0 120 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{
      position: 'absolute',
      right: '5%',
      top: '24%',
      width: 'clamp(80px, 10vw, 130px)',
      opacity: 0.06,
      pointerEvents: 'none',
      zIndex: 0,
    }}
  >
    {/* Main stalk */}
    <path
      d="M60 250 Q58 180 60 120 Q62 60 60 10"
      stroke="#2E7D32"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Grain clusters — left side */}
    <ellipse cx="44" cy="50" rx="6" ry="12" stroke="#2E7D32" strokeWidth="1.5" transform="rotate(-20 44 50)" />
    <path d="M60 50 Q52 46 44 50" stroke="#2E7D32" strokeWidth="1.5" strokeLinecap="round" />

    <ellipse cx="38" cy="75" rx="6" ry="12" stroke="#2E7D32" strokeWidth="1.5" transform="rotate(-25 38 75)" />
    <path d="M60 72 Q48 68 38 75" stroke="#2E7D32" strokeWidth="1.5" strokeLinecap="round" />

    <ellipse cx="35" cy="100" rx="6" ry="12" stroke="#2E7D32" strokeWidth="1.5" transform="rotate(-28 35 100)" />
    <path d="M60 98 Q46 94 35 100" stroke="#2E7D32" strokeWidth="1.5" strokeLinecap="round" />

    {/* Grain clusters — right side */}
    <ellipse cx="76" cy="60" rx="6" ry="12" stroke="#2E7D32" strokeWidth="1.5" transform="rotate(20 76 60)" />
    <path d="M60 58 Q68 54 76 60" stroke="#2E7D32" strokeWidth="1.5" strokeLinecap="round" />

    <ellipse cx="82" cy="85" rx="6" ry="12" stroke="#2E7D32" strokeWidth="1.5" transform="rotate(25 82 85)" />
    <path d="M60 82 Q72 78 82 85" stroke="#2E7D32" strokeWidth="1.5" strokeLinecap="round" />

    <ellipse cx="85" cy="110" rx="6" ry="12" stroke="#2E7D32" strokeWidth="1.5" transform="rotate(28 85 110)" />
    <path d="M60 108 Q74 104 85 110" stroke="#2E7D32" strokeWidth="1.5" strokeLinecap="round" />

    {/* Leaf sweeps */}
    <path d="M60 145 Q45 135 30 145 Q45 148 60 145" stroke="#2E7D32" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M60 165 Q78 155 92 163 Q78 168 60 165" stroke="#2E7D32" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M60 195 Q44 185 28 192 Q44 198 60 195" stroke="#2E7D32" strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </svg>
)

export const ProductsHero: React.FC = () => {
  const { t } = useTranslation()

  return (
    <section className="relative max-w-[1280px] mx-auto px-6 md:px-[48px] pt-16 pb-10 md:pt-24 md:pb-14 overflow-hidden">
      {/* Subtle green dot particles — reduced by ~65%, contained positions */}
      {PARTICLES.map((pos, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: pos.top,
            left: pos.left,
            width: 4,
            height: 4,
            borderRadius: '50%',
            backgroundColor: '#2E7D32',
            opacity: 0.07,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      ))}

      {/* Optional: single subtle botanical illustration — far right, background only */}
      <BotanicalRiceStalk />

      <div className="relative z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#2E7D32] bg-[#2E7D32]/10 border border-[#2E7D32]/25 shadow-xs backdrop-blur-xs"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Danh mục nông sản B2B</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[40px] md:text-[54px] font-bold text-[#1B3D1E] tracking-tight leading-none mb-6"
        >
          {t('productsPage.title', 'Sản phẩm')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-[16px] md:text-[18px] text-[#40493d] leading-relaxed font-normal"
        >
          {t(
            'productsPage.lead',
            'Danh mục nông sản Việt Nam dành cho thị trường trong nước và quốc tế. Khám phá sự kết hợp hoàn hảo giữa kỹ thuật chế biến hiện đại và nguồn nguyên liệu tự nhiên cao cấp.'
          )}
        </motion.p>
      </div>
    </section>
  )
}
