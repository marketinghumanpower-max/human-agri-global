import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, CheckCircle, TrendingUp } from 'lucide-react'
import type { MarketItem } from '../../types'

interface MarketCard3DTiltProps {
  item: MarketItem
  onExplore?: (item: MarketItem) => void
  delay?: number
}

export const MarketCard3DTilt: React.FC<MarketCard3DTiltProps> = ({ item, onExplore, delay = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null)

  // Motion values for 3D tilt effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg'])
  const brightness = useTransform(mouseYSpring, [-0.5, 0.5], [1.1, 0.95])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()

    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5

    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      className="perspective-1000 w-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          filter: `brightness(${brightness})`,
        }}
        className="group cursor-pointer rounded-[24px] bg-white border border-gray-100/80 p-5 shadow-lg hover:shadow-2xl transition-shadow duration-500 relative overflow-hidden"
      >
        {/* Ambient Top Glow on Hover */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors duration-500 pointer-events-none" />

        {/* Image Container with 3D Depth */}
        <div
          style={{ transform: 'translateZ(20px)' }}
          className="relative overflow-hidden rounded-[18px] mb-5 aspect-[4/3] w-full"
        >
          <img
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />

          {/* Region Badge */}
          <div className="absolute top-3 left-3 bg-[#102e18]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-400/40 text-emerald-300 text-xs font-black uppercase tracking-wider shadow-md">
            {item.regionName}
          </div>

          {/* Growth Rate Tag */}
          <div className="absolute bottom-3 right-3 bg-emerald-950/85 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-500/30 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-md">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            Tăng trưởng {item.growthRate}
          </div>
        </div>

        {/* Card Content with 3D Depth */}
        <div style={{ transform: 'translateZ(30px)' }} className="flex flex-col">
          {/* Subtitle & Title */}
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
            {item.tagline}
          </p>
          <h3 className="text-xl font-bold text-gray-900 mb-2.5 group-hover:text-emerald-700 transition-colors">
            {item.title}
          </h3>

          <p className="text-sm leading-relaxed text-gray-600 mb-4 line-clamp-3">
            {item.description}
          </p>

          {/* Standards & Certification Pills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {item.standards.map((std) => (
              <span
                key={std}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-semibold border border-emerald-200/60"
              >
                <CheckCircle className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                {std}
              </span>
            ))}
          </div>

          {/* Bottom Action Footer */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
            <div>
              <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider block">Sản lượng cung ứng</span>
              <span className="text-sm font-extrabold text-emerald-800">{item.annualVolume}</span>
            </div>

            <button
              onClick={() => onExplore?.(item)}
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 group-hover:text-emerald-900 transition-colors"
            >
              Khám phá thị trường
              <span className="p-2 rounded-xl bg-emerald-100/70 group-hover:bg-emerald-700 group-hover:text-white transition-all duration-300">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
