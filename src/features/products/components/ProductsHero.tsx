import React, { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import { Sparkles, Layers } from 'lucide-react'

export const ProductsHero: React.FC = () => {
  const { t } = useTranslation()
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = canvasRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || 320

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000)
    camera.position.z = 120

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Floating 3D Geometric Meshes
    const group = new THREE.Group()

    const icoGeo = new THREE.IcosahedronGeometry(12, 1)
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x2e7d32,
      roughness: 0.3,
      metalness: 0.7,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    })
    const icoMesh = new THREE.Mesh(icoGeo, icoMat)
    icoMesh.position.set(160, 20, -30)
    group.add(icoMesh)

    const torusGeo = new THREE.TorusKnotGeometry(10, 3, 64, 16)
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0xb8860b,
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.4,
    })
    const torusMesh = new THREE.Mesh(torusGeo, torusMat)
    torusMesh.position.set(-160, -10, -20)
    group.add(torusMesh)

    // Floating Emerald & Gold Particles
    const count = 70
    const particleGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 400
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200
      positions[i * 3 + 2] = (Math.random() - 0.5) * 150
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0x88d982,
      size: 3,
      transparent: true,
      opacity: 0.5,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    group.add(particles)

    scene.add(group)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xa3f69c, 2.5, 300)
    pointLight.position.set(50, 50, 100)
    scene.add(pointLight)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      group.rotation.y += 0.0015
      group.rotation.x += 0.0008
      icoMesh.rotation.x += 0.01
      torusMesh.rotation.y += 0.012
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
    <section className="relative max-w-[1280px] mx-auto px-6 md:px-[48px] pt-16 pb-10 md:pt-24 md:pb-14 overflow-hidden">
      {/* 3D Ambient Canvas Background */}
      <div ref={canvasRef} className="absolute inset-0 pointer-events-none z-0 opacity-70" />

      <div className="relative z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#2E7D32] bg-[#2E7D32]/10 border border-[#2E7D32]/25 shadow-xs backdrop-blur-xs"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>B2B Catalogue 3D Interactive</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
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
