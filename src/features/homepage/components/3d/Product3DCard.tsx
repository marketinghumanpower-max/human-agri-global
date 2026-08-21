import React, { useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import * as THREE from 'three'
import { ArrowUpRight, ShieldCheck, Sparkles, Award } from 'lucide-react'

interface Product3DCardProps {
  id?: string
  img: string
  tag: string
  title: string
  desc: string
  badgeText?: string
  modelType?: 'coffee' | 'cashew' | 'spices'
  onContactClick?: () => void
}

export const Product3DCard: React.FC<Product3DCardProps> = ({
  id = 'soft-dried-mango',
  img,
  tag,
  title,
  desc,
  badgeText = 'EU Standard Grade A',
  modelType = 'coffee',
  onContactClick,
}) => {
  const navigate = useNavigate()
  const cardRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)

  const handleCardClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    navigate(`/products/${id}`)
  }


  // Framer motion values for 3D mouse tilt
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['12deg', '-12deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-12deg', '12deg'])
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

  // Mini 3D Mesh in canvas overlay
  useEffect(() => {
    const container = canvasRef.current
    if (!container) return

    const width = container.clientWidth || 120
    const height = container.clientHeight || 120

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.z = 4

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    let geometry: THREE.BufferGeometry
    if (modelType === 'coffee') {
      geometry = new THREE.TorusKnotGeometry(0.8, 0.28, 64, 16)
    } else if (modelType === 'cashew') {
      geometry = new THREE.IcosahedronGeometry(1.1, 1)
    } else {
      geometry = new THREE.DodecahedronGeometry(1.0, 0)
    }

    const material = new THREE.MeshStandardMaterial({
      color: modelType === 'coffee' ? 0xb8860b : modelType === 'cashew' ? 0x88d982 : 0x2e7d32,
      roughness: 0.2,
      metalness: 0.8,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const ambientLight = new THREE.AmbientLight(0xffffff, 1)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xa3f69c, 3, 10)
    pointLight.position.set(2, 3, 4)
    scene.add(pointLight)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      mesh.rotation.x += 0.015
      mesh.rotation.y += 0.02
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
  }, [modelType])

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
      className="relative flex flex-col h-full bg-white rounded-3xl p-6 border border-emerald-900/10 shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer overflow-hidden"
    >
      {/* 3D Dynamic Glare Overlay */}
      <motion.div
        style={{
          background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 70%)`,
        }}
        className="absolute inset-0 pointer-events-none rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
      />

      {/* Image Container with 3D Float Effect */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-slate-100 shadow-inner" style={{ transform: 'translateZ(30px)' }}>
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Quality Badge Pill */}
        <div className="absolute top-4 left-4 bg-emerald-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-emerald-400/40 text-emerald-200 text-xs font-semibold flex items-center gap-1.5 shadow-md">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          {badgeText}
        </div>

        {/* Floating Mini 3D Model Badge */}
        <div className="absolute bottom-3 right-3 w-16 h-16 pointer-events-none opacity-90 group-hover:scale-125 transition-transform duration-500">
          <div ref={canvasRef} className="w-full h-full" />
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1" style={{ transform: 'translateZ(20px)' }}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">{tag}</span>
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors flex items-center justify-between">
          {title}
          <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">{desc}</p>

        {/* Bottom Specs & Action */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Đạt chuẩn GlobalGAP</span>
          </div>
          <button
            onClick={onContactClick}
            className="text-xs font-bold text-emerald-700 group-hover:text-emerald-900 uppercase tracking-wider flex items-center gap-1 hover:underline"
          >
            Yêu cầu báo giá B2B →
          </button>
        </div>
      </div>
    </motion.div>
  )
}
