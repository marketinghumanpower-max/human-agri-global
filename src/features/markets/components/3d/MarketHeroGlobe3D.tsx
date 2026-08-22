import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import type { SupplyHub } from '../../types'

const MARKET_HUBS: SupplyHub[] = [
  { id: 'vn', name: 'Việt Nam (Tổng vùng trồng)', lat: 14.0583, lng: 108.2772, color: '#4ade80', status: 'Nguồn cung gốc', volume: '100% Thu hoạch & Chế biến', products: 'Gia vị, Thảo mộc, Trái cây, Cà phê' },
  { id: 'asia', name: 'Châu Á (Nhật Bản, Hàn Quốc, SG)', lat: 35.6762, lng: 139.6503, color: '#60a5fa', status: 'Thị trường cốt lõi', volume: '12,500 Tấn / năm', products: 'Nông sản tươi, Gia vị chế biến sâu' },
  { id: 'europe', name: 'Châu Âu (Đức, Hà Lan, Pháp)', lat: 51.9244, lng: 4.4777, color: '#a78bfa', status: 'GlobalGAP & Eurofins', volume: '8,200 Tấn / năm', products: 'Hạt ngũ cốc, Trái cây sấy dẻo, Trà cao cấp' },
  { id: 'na', name: 'Bắc Mỹ (Mỹ, Canada)', lat: 36.7783, lng: -119.4179, color: '#fbbf24', status: 'Mã số FDA US', volume: '15,400 Tấn / năm', products: 'Cà phê đặc sản, Hạt điều, Tiêu đen' },
  { id: 'me', name: 'Trung Đông (UAE, Qatar)', lat: 25.2048, lng: 55.2708, color: '#f472b6', status: 'Chứng nhận Halal', volume: '6,800 Tấn / năm', products: 'Gia vị thô, Thảo mộc sấy khô' }
]

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)

  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)

  return new THREE.Vector3(x, y, z)
}

export const MarketHeroGlobe3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)
  const [selectedHub, setSelectedHub] = useState<SupplyHub>(MARKET_HUBS[0])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 600
    const height = container.clientHeight || 500

    // Scene, Camera, Renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 0, 310)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    // Globe Core
    const globeRadius = 88
    const globeGeometry = new THREE.SphereGeometry(globeRadius, 64, 64)
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0x14381d,
      emissive: 0x092110,
      specular: 0x2e7d32,
      shininess: 30,
      transparent: true,
      opacity: 0.95,
    })
    const globeMesh = new THREE.Mesh(globeGeometry, globeMaterial)
    scene.add(globeMesh)

    // Wireframe Grid Overlay
    const gridGeometry = new THREE.SphereGeometry(globeRadius + 0.4, 36, 18)
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    })
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial)
    scene.add(gridMesh)

    // Outer Atmosphere Glow
    const atmosGeometry = new THREE.SphereGeometry(globeRadius + 7, 64, 64)
    const atmosMaterial = new THREE.MeshBasicMaterial({
      color: 0x2e7d32,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    })
    const atmosMesh = new THREE.Mesh(atmosGeometry, atmosMaterial)
    scene.add(atmosMesh)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4)
    scene.add(ambientLight)

    const dirLight1 = new THREE.DirectionalLight(0x86efac, 2.8)
    dirLight1.position.set(220, 200, 200)
    scene.add(dirLight1)

    const dirLight2 = new THREE.DirectionalLight(0x15803d, 1.8)
    dirLight2.position.set(-200, -100, -200)
    scene.add(dirLight2)

    // Floating Particles Starfield
    const starsCount = 450
    const starsGeo = new THREE.BufferGeometry()
    const starPos = new Float32Array(starsCount * 3)
    for (let i = 0; i < starsCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 800
      starPos[i + 1] = (Math.random() - 0.5) * 800
      starPos[i + 2] = (Math.random() - 0.5) * 800
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starsMat = new THREE.PointsMaterial({
      color: 0x86efac,
      size: 1.5,
      transparent: true,
      opacity: 0.35,
    })
    const starField = new THREE.Points(starsGeo, starsMat)
    scene.add(starField)

    // Hub Markers Group
    const hubsGroup = new THREE.Group()
    const vnVector = latLngToVector3(MARKET_HUBS[0].lat, MARKET_HUBS[0].lng, globeRadius)

    MARKET_HUBS.forEach((hub) => {
      const vec = latLngToVector3(hub.lat, hub.lng, globeRadius)

      // Core Marker Sphere
      const markerGeo = new THREE.SphereGeometry(hub.id === 'vn' ? 2.6 : 2.0, 16, 16)
      const markerMat = new THREE.MeshBasicMaterial({ color: hub.color })
      const markerMesh = new THREE.Mesh(markerGeo, markerMat)
      markerMesh.position.copy(vec)
      hubsGroup.add(markerMesh)

      // Pulse Ring
      const ringGeo = new THREE.RingGeometry(hub.id === 'vn' ? 3.2 : 2.2, hub.id === 'vn' ? 4.8 : 3.4, 32)
      const ringMat = new THREE.MeshBasicMaterial({
        color: hub.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      })
      const ringMesh = new THREE.Mesh(ringGeo, ringMat)
      ringMesh.position.copy(vec)
      ringMesh.lookAt(vec.clone().multiplyScalar(2))
      hubsGroup.add(ringMesh)
    })
    scene.add(hubsGroup)

    // Trade Bezier Arcs & Pulses
    const pulses: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; speed: number; progress: number }[] = []

    MARKET_HUBS.slice(1).forEach((dest) => {
      const destVec = latLngToVector3(dest.lat, dest.lng, globeRadius)
      const midVec = new THREE.Vector3().addVectors(vnVector, destVec).multiplyScalar(0.5)
      const distance = vnVector.distanceTo(destVec)
      const midLength = midVec.length()
      midVec.normalize().multiplyScalar(midLength + distance * 0.38)

      const curve = new THREE.QuadraticBezierCurve3(vnVector, midVec, destVec)
      const points = curve.getPoints(50)
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points)
      const arcMat = new THREE.LineBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0.5,
      })
      const arcLine = new THREE.Line(arcGeo, arcMat)
      scene.add(arcLine)

      // Light Pulse traveling along arc
      const pulseGeo = new THREE.SphereGeometry(1.8, 10, 10)
      const pulseMat = new THREE.MeshBasicMaterial({ color: 0xdcfce7 })
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat)
      scene.add(pulseMesh)

      pulses.push({
        mesh: pulseMesh,
        curve,
        speed: 0.0035 + Math.random() * 0.003,
        progress: Math.random(),
      })
    })

    // Drag Interaction
    let isMouseDown = false
    let prevMousePos = { x: 0, y: 0 }

    const onMouseDown = (e: MouseEvent) => {
      isMouseDown = true
      prevMousePos = { x: e.clientX, y: e.clientY }
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!isMouseDown) return
      const deltaX = e.clientX - prevMousePos.x
      const deltaY = e.clientY - prevMousePos.y

      globeMesh.rotation.y += deltaX * 0.005
      gridMesh.rotation.y += deltaX * 0.005
      hubsGroup.rotation.y += deltaX * 0.005

      globeMesh.rotation.x += deltaY * 0.005
      gridMesh.rotation.x += deltaY * 0.005
      hubsGroup.rotation.x += deltaY * 0.005

      prevMousePos = { x: e.clientX, y: e.clientY }
    }

    const onMouseUp = () => {
      isMouseDown = false
    }

    const domElement = renderer.domElement
    domElement.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)

    // Touch events for mobile
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isMouseDown = true
        prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }
    }
    const onTouchMove = (e: TouchEvent) => {
      if (!isMouseDown || e.touches.length !== 1) return
      const deltaX = e.touches[0].clientX - prevMousePos.x
      const deltaY = e.touches[0].clientY - prevMousePos.y

      globeMesh.rotation.y += deltaX * 0.005
      gridMesh.rotation.y += deltaX * 0.005
      hubsGroup.rotation.y += deltaX * 0.005

      globeMesh.rotation.x += deltaY * 0.005
      gridMesh.rotation.x += deltaY * 0.005
      hubsGroup.rotation.x += deltaY * 0.005

      prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    }

    domElement.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onMouseUp)

    // Animation Loop
    let animationFrameId: number

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      if (!isMouseDown) {
        globeMesh.rotation.y += 0.0025
        gridMesh.rotation.y += 0.0025
        hubsGroup.rotation.y += 0.0025
        starField.rotation.y += 0.0004
      }

      pulses.forEach((p) => {
        p.progress += p.speed
        if (p.progress > 1) p.progress = 0
        const pos = p.curve.getPoint(p.progress)
        const rotatedPos = pos.clone().applyEuler(globeMesh.rotation)
        p.mesh.position.copy(rotatedPos)
      })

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
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      domElement.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      domElement.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onMouseUp)

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return (
    <div className="relative w-full h-[460px] lg:h-[520px] flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#091a0e] via-[#102b17] to-[#0a1e11] shadow-2xl border border-emerald-800/40">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Left Live Indicator */}
      <div className="absolute top-5 left-5 bg-[#102e18]/85 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-emerald-500/30 text-white shadow-lg pointer-events-none z-10">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            3D Interactive Supply Routes
          </span>
        </div>
        <p className="text-[11px] text-emerald-100/70 mt-1">Xoay và tương tác với các trạm xuất khẩu</p>
      </div>

      {/* Bottom Region Hub Selector */}
      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2 justify-center pointer-events-auto z-10">
        {MARKET_HUBS.map((hub) => (
          <button
            key={hub.id}
            onClick={() => setSelectedHub(hub)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 backdrop-blur-md flex items-center gap-2 border ${
              selectedHub.id === hub.id
                ? 'bg-emerald-500 text-slate-950 border-emerald-300 font-bold shadow-lg shadow-emerald-500/25 scale-105'
                : 'bg-emerald-950/70 text-emerald-200 border-emerald-800/60 hover:bg-emerald-900/80 hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: hub.color }} />
            {hub.name}
          </button>
        ))}
      </div>

      {/* Selected Market Info Drawer Overlay */}
      {selectedHub && (
        <div className="absolute top-5 right-5 bg-[#0a2312]/90 backdrop-blur-xl p-5 rounded-2xl border border-emerald-500/40 text-white max-w-xs shadow-2xl transition-all duration-300 z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">Thị trường xuất khẩu</span>
            <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              {selectedHub.status}
            </span>
          </div>
          <h4 className="text-base font-bold text-white mb-1.5">{selectedHub.name}</h4>
          <p className="text-xs text-emerald-100/85 mb-2">
            Sản lượng: <span className="font-bold text-emerald-300">{selectedHub.volume}</span>
          </p>
          {selectedHub.products && (
            <p className="text-[11px] text-emerald-200/80 mb-3 leading-snug">
              Mặt hàng chủ lực: <span className="text-white font-medium">{selectedHub.products}</span>
            </p>
          )}
          <div className="text-[10px] text-emerald-300/70 pt-2 border-t border-emerald-800/60 flex items-center justify-between">
            <span>Tọa độ: {selectedHub.lat.toFixed(1)}°N, {selectedHub.lng.toFixed(1)}°E</span>
            <span className="text-emerald-400 font-semibold">Chính Ngạch</span>
          </div>
        </div>
      )}
    </div>
  )
}
