import React, { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, ShieldCheck, Globe2, Award } from 'lucide-react'
import * as THREE from 'three'

export const HeroSection: React.FC = () => {
  const { t } = useTranslation(['home', 'common'])
  const bgCanvasRef = useRef<HTMLDivElement>(null)

  // Subtle ambient 3D floating particles in background
  useEffect(() => {
    const container = bgCanvasRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || 600

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.z = 200

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Floating Green & Gold Particles
    const count = 120
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 400
      positions[i * 3 + 1] = (Math.random() - 0.5) * 400
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200
      scales[i] = Math.random() * 3 + 1
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: 0x2e7d32,
      size: 3,
      transparent: true,
      opacity: 0.35,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      points.rotation.y += 0.0008
      points.rotation.x += 0.0004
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
    <section className="relative pt-[80px] w-full bg-gradient-to-b from-surface-container-lowest via-surface-container-low/40 to-surface-container-lowest overflow-hidden">
      {/* 3D Ambient Canvas Background */}
      <div ref={bgCanvasRef} className="absolute inset-0 pointer-events-none opacity-60 z-0" />

      {/* Decorative Gradient Flares */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-[64px] px-6 md:px-[48px] max-w-[1280px] mx-auto w-full py-[80px] md:py-[96px] items-center relative z-10">
        {/* Left Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="col-span-1 lg:col-span-5 flex flex-col justify-center order-1"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00b14f]/10 border border-[#00b14f]/30 text-[#00b14f] text-xs font-black uppercase tracking-widest mb-6 w-max shadow-xs"
          >
            <Sparkles className="w-4 h-4 text-[#00b14f] animate-pulse" />
            {t('home:badge')}
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] font-black text-[#07101d] mb-4 tracking-tight">
            {t('home:heroTitle')}
          </h1>

          <div className="h-1.5 w-36 bg-gradient-to-r from-[#00b14f] via-[#00d660] to-[#0068ff] rounded-full mb-6 shadow-[0_0_15px_rgba(0,177,79,0.35)]" />

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-md font-medium">
            {t('home:heroDesc')}
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-[#00b14f] to-[#008a3e] hover:brightness-110 text-white font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-xl shadow-[#00b14f]/30 transition-all duration-300 flex items-center justify-center gap-3 group"
              href="#contact"
            >
              <span>{t('common:requestConsult')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white border-2 border-[#07101d] text-[#07101d] font-extrabold text-sm sm:text-base px-8 py-4 rounded-full hover:bg-[#07101d] hover:text-white transition-all duration-300 shadow-md flex items-center justify-center gap-2"
              href="#markets"
            >
              <Globe2 className="w-4 h-4" />
              <span>Khám phá 3D Network</span>
            </motion.a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-3 gap-4">
            <div>
              <span className="text-2xl sm:text-3xl font-black text-[#07101d] block">100%</span>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 block">Xuất khẩu chính ngạch</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-black text-[#00b14f] block">12+</span>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 block">Thị trường quốc tế</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-black text-[#0068ff] block">GlobalGAP</span>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 block">Tiêu chuẩn quốc tế</span>
            </div>
          </div>
        </motion.div>

        {/* Right Immersive Photography with 3D Float Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="col-span-1 lg:col-span-7 w-full order-2 relative"
        >
          <div className="relative rounded-[24px] overflow-hidden shadow-2xl border border-emerald-900/10 group">
            <img
              alt="Global Agricultural Infrastructure"
              className="w-full h-[360px] sm:h-[480px] lg:h-[580px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1920&q=85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/50 via-transparent to-transparent" />
          </div>

          {/* Floating Glassmorphism Badge 1 - Top Right */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 -right-4 md:right-4 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/60 flex items-center gap-3 z-20"
          >
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-700">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase">Truy xuất 100%</h4>
              <p className="text-[11px] text-slate-600">Nguồn gốc nông sản chính ngạch</p>
            </div>
          </motion.div>

          {/* Floating Glassmorphism Badge 2 - Bottom Left */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -bottom-6 -left-4 md:left-4 bg-[#102A17]/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-emerald-500/30 flex items-center gap-3 text-white z-20"
          >
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase">Chuỗi lạnh Cold Chain</h4>
              <p className="text-[11px] text-emerald-200/80">Bảo toàn tươi ngon 100%</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
