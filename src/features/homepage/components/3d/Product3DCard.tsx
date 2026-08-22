import React, { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, ShieldCheck, Award, Leaf, FlaskConical } from 'lucide-react'

export interface ProductBadgeProps {
  type: 'certification' | 'grade' | 'specification'
  children: React.ReactNode
}

export const ProductBadge: React.FC<ProductBadgeProps> = ({ type, children }) => {
  const getIcon = () => {
    switch (type) {
      case 'certification':
        return <ShieldCheck className="w-3.5 h-3.5 text-[#0fa958]" />
      case 'grade':
        return <Award className="w-3.5 h-3.5 text-amber-500" />
      case 'specification':
        return <FlaskConical className="w-3.5 h-3.5 text-emerald-600" />
      default:
        return <Leaf className="w-3.5 h-3.5 text-[#0fa958]" />
    }
  }

  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#143424]/10 text-slate-800 text-xs font-semibold shadow-xs">
      {getIcon()}
      <span>{children}</span>
    </div>
  )
}

interface Product3DCardProps {
  id?: string
  img: string
  tag: string
  title: string
  desc: string
  badgeText?: string
  badgeType?: 'certification' | 'grade' | 'specification'
  onContactClick?: (e: React.MouseEvent) => void
}

export const Product3DCard: React.FC<Product3DCardProps> = ({
  id = 'soft-dried-mango',
  img,
  tag,
  title,
  desc,
  badgeText = 'ISO 22000 · HACCP',
  badgeType = 'certification',
  onContactClick,
}) => {
  const navigate = useNavigate()
  const cardRef = useRef<HTMLDivElement>(null)

  const handleCardClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    navigate(`/products/${id}`)
  }

  // Subtle 3D mouse tilt effect for premium feel
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['6deg', '-6deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-6deg', '6deg'])
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%'])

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

  const handleCTAAction = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onContactClick) {
      onContactClick(e)
    } else {
      handleCardClick()
    }
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative flex flex-col h-full bg-white rounded-[24px] p-[18px] border border-[rgba(20,52,36,0.07)] shadow-[0_12px_34px_rgba(21,39,31,0.07)] hover:shadow-[0_20px_44px_rgba(21,39,31,0.11)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer overflow-hidden"
    >
      {/* Glare Overlay */}
      <motion.div
        style={{
          background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 70%)`,
        }}
        className="absolute inset-0 pointer-events-none rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
      />

      {/* Product Photography Container - Fixed 16:10 Aspect Ratio */}
      <div className="relative w-full aspect-[16/10] rounded-[18px] overflow-hidden mb-4 bg-slate-100 shadow-inner">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

        {/* Semantic Quality Badge */}
        <div className="absolute top-3 left-3 z-10">
          <ProductBadge type={badgeType}>{badgeText}</ProductBadge>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1">
        {/* Category Tag */}
        <span className="text-[13px] font-bold tracking-[.06em] uppercase text-[#08794A] mb-1.5 block">
          {tag}
        </span>

        {/* Product Title */}
        <h3 className="text-[26px] leading-[1.18] font-bold text-[#07101d] tracking-[-0.025em] mb-2.5 group-hover:text-[#08794A] transition-colors flex items-center justify-between">
          <span>{title}</span>
          <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#08794A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
        </h3>

        {/* Product Description - Clamped to 2 lines max */}
        <p className="text-[15px] leading-[1.65] text-[#627087] mb-6 flex-1 line-clamp-2 overflow-hidden">
          {desc}
        </p>

        {/* Card Footer - Equal alignment */}
        <div className="pt-[18px] border-t border-[#ECF0ED] flex items-center justify-between gap-4 mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium truncate">
            <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <span className="truncate">Đạt chuẩn GlobalGAP</span>
          </div>
          <button
            type="button"
            onClick={handleCTAAction}
            className="text-xs font-extrabold text-[#08794A] hover:text-[#055734] transition-colors flex items-center gap-1 hover:underline cursor-pointer flex-shrink-0"
          >
            Yêu cầu báo giá →
          </button>
        </div>
      </div>
    </motion.div>
  )
}
