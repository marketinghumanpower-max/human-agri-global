import React, { useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import * as THREE from 'three'
import { ArrowRight, ShieldCheck, Sparkles, Award } from 'lucide-react'
import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
  index: number
  onViewDetails?: (product: Product) => void
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index, onViewDetails }) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const cardRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)

  const handleCardClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (onViewDetails) {
      onViewDetails(product)
    } else {
      navigate(`/products/${product.id}`)
    }
  }

  // 3D Motion values for mouse tilt physics
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 280, damping: 22 })
  const mouseYSpring = useSpring(y, { stiffness: 280, damping: 22 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg'])
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    x.set(mouseX / width - 0.5)
    y.set(mouseY / height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  // 3D Mini Mesh in Canvas Badge Overlay
  useEffect(() => {
    const container = canvasRef.current
    if (!container) return

    const width = container.clientWidth || 90
    const height = container.clientHeight || 90

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.z = 4.2

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    let geometry: THREE.BufferGeometry
    if (product.categoryId === 'freeze-dried') {
      geometry = new THREE.IcosahedronGeometry(1.1, 1)
    } else if (product.categoryId === 'soft-dried') {
      geometry = new THREE.TorusKnotGeometry(0.75, 0.25, 64, 16)
    } else {
      geometry = new THREE.DodecahedronGeometry(1.0, 0)
    }

    const material = new THREE.MeshStandardMaterial({
      color: product.categoryId === 'freeze-dried' ? 0x88d982 : product.categoryId === 'soft-dried' ? 0xb8860b : 0x2e7d32,
      roughness: 0.2,
      metalness: 0.75,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xa3f69c, 3, 10)
    pointLight.position.set(2, 3, 4)
    scene.add(pointLight)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      mesh.rotation.x += 0.012
      mesh.rotation.y += 0.018
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [product.categoryId])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative flex flex-col h-full bg-white rounded-3xl p-6 border border-slate-200/90 shadow-md hover:shadow-2xl transition-shadow duration-300 group cursor-pointer overflow-hidden"
    >
      {/* Dynamic 3D Glare Overlay */}
      <motion.div
        style={{
          background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 75%)`,
        }}
        className="absolute inset-0 pointer-events-none rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
      />

      {/* 3D Floating Image Container */}
      <div
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-slate-100 shadow-inner"
        style={{ transform: 'translateZ(28px)' }}
      >
        <img
          src={product.image}
          alt={product.title}
          data-alt={product.dataAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

        {/* Quality Standard Pill */}
        <div className="absolute top-3.5 left-3.5 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-400/40 text-emerald-300 text-[11px] font-semibold flex items-center gap-1.5 shadow-sm">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>ISO 22000 & HACCP</span>
        </div>

        {/* 3D Mini Model Badge Canvas Overlay */}
        <div className="absolute bottom-2 right-2 w-14 h-14 pointer-events-none opacity-85 group-hover:scale-125 transition-transform duration-500 z-10">
          <div ref={canvasRef} className="w-full h-full" />
        </div>
      </div>

      {/* Content Section with 3D Depth */}
      <div className="flex flex-col flex-1" style={{ transform: 'translateZ(18px)' }}>
        <div className="flex items-center gap-1.5 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#2E7D32]" />
          <span className="text-[11px] text-[#2E7D32] uppercase tracking-widest font-bold">
            {product.tag}
          </span>
        </div>

        <h3 className="font-serif text-[20px] md:text-[22px] font-bold text-[#1B3D1E] mb-3 group-hover:text-[#2E7D32] transition-colors flex items-center justify-between">
          <span>{product.title}</span>
        </h3>

        <p className="text-[14px] text-slate-600 leading-relaxed line-clamp-2 mb-6 flex-1">
          {product.desc}
        </p>

        {/* Specs Footer & Action */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1 text-[12px] text-slate-500 font-medium">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>Chuẩn xuất khẩu</span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleCardClick()
            }}
            className="inline-flex items-center text-[#2E7D32] text-[13px] font-bold uppercase tracking-wider hover:opacity-80 transition-opacity group/link cursor-pointer"
          >
            <span>{t('productsPage.viewDetails', 'Xem chi tiết')}</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

