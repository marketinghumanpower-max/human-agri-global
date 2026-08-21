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

    // Floating Green & Gold Particles
    const count = 100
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
      size: 3.5,
      transparent: true,
      opacity: 0.45,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      points.rotation.y += 0.0006
      points.rotation.x += 0.0003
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
    <section className="relative pt-[80px] w-full h-[450px] md:h-[520px] flex items-center justify-center overflow-hidden bg-[#0a1b0e]">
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
      <div className="absolute inset-0 bg-gradient-to-t from-[#102A17] via-[#102A17]/70 to-black/50 z-10" />

      <div className="relative z-20 text-center max-w-[1280px] mx-auto px-6 md:px-[48px] text-white w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-[13px] md:text-[14px] font-black text-[#a3f69c] uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-emerald-950/70 border border-[#a3f69c]/30 backdrop-blur-md shadow-lg">
            {t('aboutPage.badge', 'VỀ CHÚNG TÔI')}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[40px] sm:text-[52px] md:text-[64px] leading-[1.08] font-black mb-6 tracking-tight drop-shadow-md"
        >
          {t('aboutPage.title', 'Về Human Agri Global')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-[17px] md:text-[22px] text-white/90 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-sm"
        >
          {t('aboutPage.heroSubtitle', 'Kết nối giá trị nông nghiệp Việt với thị trường toàn cầu.')}
        </motion.p>
      </div>
    </section>
  )
}
