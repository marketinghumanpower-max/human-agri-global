import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const MarketPositioning3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 500
    const height = container.clientHeight || 500

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 0, 220)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    // Organic Quality Core Group
    const coreGroup = new THREE.Group()

    // Outer Quality Hologram Sphere
    const outerGeo = new THREE.IcosahedronGeometry(58, 2)
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    })
    const outerMesh = new THREE.Mesh(outerGeo, outerMat)
    coreGroup.add(outerMesh)

    // Inner Shiny Grain Core
    const innerGeo = new THREE.DodecahedronGeometry(38, 1)
    const innerMat = new THREE.MeshPhongMaterial({
      color: 0x1f5429,
      emissive: 0x0c2912,
      specular: 0xb8860b,
      shininess: 40,
      transparent: true,
      opacity: 0.9,
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    coreGroup.add(innerMesh)

    // Orbiting Golden Grain Particles
    const particleCount = 180
    const particlesGeo = new THREE.BufferGeometry()
    const particlePos = new Float32Array(particleCount * 3)
    const particleScales = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = 70 + Math.random() * 30

      particlePos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      particlePos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      particlePos[i * 3 + 2] = r * Math.cos(phi)
      particleScales[i] = Math.random() * 2.5 + 1.0
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3))
    const particlesMat = new THREE.PointsMaterial({
      color: 0xeab308,
      size: 2.2,
      transparent: true,
      opacity: 0.7,
    })
    const particlesMesh = new THREE.Points(particlesGeo, particlesMat)
    coreGroup.add(particlesMesh)

    scene.add(coreGroup)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const light1 = new THREE.PointLight(0x4ade80, 2.5, 300)
    light1.position.set(100, 100, 100)
    scene.add(light1)

    const light2 = new THREE.PointLight(0xeab308, 2.0, 300)
    light2.position.set(-100, -100, -100)
    scene.add(light2)

    // Mouse Interaction
    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseX = (e.clientX - rect.left - rect.width / 2) * 0.001
      mouseY = (e.clientY - rect.top - rect.height / 2) * 0.001
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Animation Loop
    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)

      coreGroup.rotation.y += 0.005 + mouseX * 0.05
      coreGroup.rotation.x += 0.003 + mouseY * 0.05
      outerMesh.rotation.z -= 0.004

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
      window.removeEventListener('mousemove', handleMouseMove)

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return (
    <div className="relative w-full h-[380px] md:h-[450px] flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a1e11] via-[#122e1a] to-[#08170d] border border-emerald-800/40 shadow-xl">
      <div ref={mountRef} className="w-full h-full" />

      {/* Floating 3D Spec Badge */}
      <div className="absolute top-4 left-4 bg-emerald-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-emerald-500/30 text-white text-xs font-bold shadow-lg pointer-events-none">
        <span className="text-emerald-400 font-extrabold">100%</span> Traceability Verified
      </div>

      <div className="absolute bottom-4 right-4 bg-emerald-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-emerald-500/30 text-emerald-200 text-[11px] font-semibold shadow-lg pointer-events-none">
        Hệ thống kiểm định 3D & AI Optical Sorting
      </div>
    </div>
  )
}
