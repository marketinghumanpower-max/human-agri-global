import React, { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import * as THREE from 'three'

export const AboutHero: React.FC = () => {
  const { t } = useTranslation('vi')
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = canvasRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || 500

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.z = 180

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Floating Green & Gold Particles (Subtle)
    const count = 50
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 350
      positions[i * 3 + 1] = (Math.random() - 0.5) * 350
      positions[i * 3 + 2] = (Math.random() - 0.5) * 150
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: 0x88d982,
      size: 3,
      transparent: true,
      opacity: 0.12,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      points.rotation.y += 0.0003
      points.rotation.x += 0.00015
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return (
    <section className="relative pt-[80px] w-full min-h-[480px] h-[clamp(420px,34vw,520px)] flex items-center justify-center overflow-hidden bg-[#082314]">
      {/* 3D Ambient Particles Canvas */}
      <div ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* Hero Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 w-full h-full transform scale-105 transition-transform duration-1000"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2000&auto=format&fit=crop')",
        }}
      />
      {/* Layered Gradient Overlay (reduced dark intensity) */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(8, 35, 20, 0.48) 0%, rgba(8, 35, 20, 0.66) 100%)',
        }}
      />

      <div className="relative z-20 text-center max-w-[1280px] mx-auto px-6 md:px-[48px] text-white w-full">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-[13px] md:text-[14px] font-extrabold text-[#a3f69c] uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-emerald-950/60 border border-[#a3f69c]/30 backdrop-blur-md shadow-lg">
            {t('aboutPage.badge', 'VỀ CHÚNG TÔI')}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[clamp(44px,5vw,72px)] leading-[1.02] tracking-[-0.04em] font-[750] mb-5 drop-shadow-md text-white"
        >
          {t('aboutPage.title', 'Về Human Agri Global')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[18px] md:text-[20px] text-white/90 max-w-2xl mx-auto font-medium leading-[1.6] drop-shadow-sm"
        >
          {t('aboutPage.heroSubtitle', 'Kết nối giá trị nông nghiệp Việt với thị trường toàn cầu.')}
        </motion.p>
      </div>
    </section>
  )
}
