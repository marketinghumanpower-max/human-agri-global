import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface Hub {
  id: string
  name: string
  lat: number
  lng: number
  color: string
  status: string
  volume: string
}

const HUBS: Hub[] = [
  { id: 'vn', name: 'Việt Nam (Nguồn cung gốc)', lat: 14.0583, lng: 108.2772, color: '#4ade80', status: 'Xuất phát chính', volume: '100% Đắk Lắk, Đà Lạt & ĐBSCL' },
  { id: 'us', name: 'Mỹ (USA)', lat: 36.7783, lng: -119.4179, color: '#fbbf24', status: 'Thị trường trọng tâm', volume: 'Cà phê (nhân/rang/xay) & Xoài (tươi/sấy)' },
  { id: 'cn', name: 'Trung Quốc (China)', lat: 35.8617, lng: 104.1954, color: '#ef4444', status: 'Thị trường trọng tâm', volume: 'Sầu riêng (tươi/đông lạnh/freeze-dried) & Bưởi' },
  { id: 'jp', name: 'Nhật Bản (Japan)', lat: 35.6762, lng: 139.6503, color: '#60a5fa', status: 'Hồ sơ chất lượng cao', volume: 'Cà phê (nhân/rang/xay) & Tính ổn định' },
  { id: 'eu', name: 'Châu Âu (EU Ports)', lat: 51.9244, lng: 4.4777, color: '#a78bfa', status: 'Mở rộng tiếp theo', volume: 'Cà phê & Trái cây sấy dẻo/Freeze-dried' },
  { id: 'me', name: 'Trung Đông (UAE)', lat: 25.2048, lng: 55.2708, color: '#f472b6', status: 'Mở rộng tiếp theo', volume: 'Hạt điều, Cà phê & Trái cây sấy' },
]

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)

  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)

  return new THREE.Vector3(x, y, z)
}

export const GlobalTradeGlobe3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)
  const [selectedHub, setSelectedHub] = useState<Hub>(HUBS[0])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 600
    const height = container.clientHeight || 500

    // Scene, Camera, Renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 0, 320)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    // Globe Core
    const globeRadius = 90
    const globeGeometry = new THREE.SphereGeometry(globeRadius, 64, 64)
    
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0x0f2b17,
      emissive: 0x07190d,
      specular: 0x2e7d32,
      shininess: 25,
      transparent: true,
      opacity: 0.95,
    })
    const globeMesh = new THREE.Mesh(globeGeometry, globeMaterial)
    scene.add(globeMesh)

    // Latitude & Longitude Wireframe Grid Overlay
    const gridGeometry = new THREE.SphereGeometry(globeRadius + 0.3, 32, 16)
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x2e7d32,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    })
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial)
    scene.add(gridMesh)

    // Atmosphere Glow
    const atmosGeometry = new THREE.SphereGeometry(globeRadius + 6, 64, 64)
    const atmosMaterial = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    })
    const atmosMesh = new THREE.Mesh(atmosGeometry, atmosMaterial)
    scene.add(atmosMesh)

    // Ambient & Directional Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const dirLight1 = new THREE.DirectionalLight(0xa3f69c, 2.5)
    dirLight1.position.set(200, 200, 200)
    scene.add(dirLight1)

    const dirLight2 = new THREE.DirectionalLight(0x1b6d24, 1.5)
    dirLight2.position.set(-200, -100, -200)
    scene.add(dirLight2)

    // Starfield Background Particles
    const starsCount = 400
    const starsGeo = new THREE.BufferGeometry()
    const starPos = new Float32Array(starsCount * 3)
    for (let i = 0; i < starsCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 800
      starPos[i + 1] = (Math.random() - 0.5) * 800
      starPos[i + 2] = (Math.random() - 0.5) * 800
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starsMat = new THREE.PointsMaterial({
      color: 0x88d982,
      size: 1.5,
      transparent: true,
      opacity: 0.4,
    })
    const starField = new THREE.Points(starsGeo, starsMat)
    scene.add(starField)

    // Add Hub Markers & Waves
    const hubsGroup = new THREE.Group()
    const vnVector = latLngToVector3(HUBS[0].lat, HUBS[0].lng, globeRadius)

    HUBS.forEach((hub) => {
      const vec = latLngToVector3(hub.lat, hub.lng, globeRadius)
      
      const markerGeo = new THREE.SphereGeometry(hub.id === 'vn' ? 2.5 : 1.8, 16, 16)
      const markerMat = new THREE.MeshBasicMaterial({ color: hub.color })
      const markerMesh = new THREE.Mesh(markerGeo, markerMat)
      markerMesh.position.copy(vec)
      hubsGroup.add(markerMesh)

      const ringGeo = new THREE.RingGeometry(hub.id === 'vn' ? 3 : 2, hub.id === 'vn' ? 4.5 : 3, 32)
      const ringMat = new THREE.MeshBasicMaterial({
        color: hub.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      })
      const ringMesh = new THREE.Mesh(ringGeo, ringMat)
      ringMesh.position.copy(vec)
      ringMesh.lookAt(vec.clone().multiplyScalar(2))
      hubsGroup.add(ringMesh)
    })
    scene.add(hubsGroup)

    // Animated Trade Arcs
    const pulses: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; speed: number; progress: number }[] = []
    
    HUBS.slice(1).forEach((dest) => {
      const destVec = latLngToVector3(dest.lat, dest.lng, globeRadius)
      
      const midVec = new THREE.Vector3().addVectors(vnVector, destVec).multiplyScalar(0.5)
      const distance = vnVector.distanceTo(destVec)
      const midLength = midVec.length()
      midVec.normalize().multiplyScalar(midLength + distance * 0.35)

      const curve = new THREE.QuadraticBezierCurve3(vnVector, midVec, destVec)
      const points = curve.getPoints(50)
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points)
      const arcMat = new THREE.LineBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0.45,
      })
      const arcLine = new THREE.Line(arcGeo, arcMat)
      scene.add(arcLine)

      const pulseGeo = new THREE.SphereGeometry(1.6, 8, 8)
      const pulseMat = new THREE.MeshBasicMaterial({ color: 0xcbffc2 })
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat)
      scene.add(pulseMesh)

      pulses.push({
        mesh: pulseMesh,
        curve,
        speed: 0.004 + Math.random() * 0.003,
        progress: Math.random(),
      })
    })

    // Drag Interaction Setup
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
        globeMesh.rotation.y += 0.002
        gridMesh.rotation.y += 0.002
        hubsGroup.rotation.y += 0.002
        starField.rotation.y += 0.0003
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
    <div className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#07190d] via-[#0f2b17] to-[#0a1f11] shadow-2xl border border-emerald-900/40">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      <div className="absolute top-6 left-6 bg-[#102A17]/85 backdrop-blur-md px-5 py-3 rounded-2xl border border-emerald-500/30 text-white shadow-xl pointer-events-none">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
            3D Interactive Supply Network
          </span>
        </div>
        <p className="text-xs text-emerald-100/70 mt-1">Xoay quả địa cầu để khám phá tuyến xuất khẩu</p>
      </div>

      <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2 justify-center pointer-events-auto z-10">
        {HUBS.map((hub) => (
          <button
            key={hub.id}
            onClick={() => setSelectedHub(hub)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 backdrop-blur-md flex items-center gap-2 border ${
              selectedHub.id === hub.id
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-lg shadow-emerald-500/20 scale-105'
                : 'bg-emerald-950/60 text-emerald-200 border-emerald-800/50 hover:bg-emerald-900/80 hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: hub.color }} />
            {hub.name}
          </button>
        ))}
      </div>

      {selectedHub && (
        <div className="absolute top-6 right-6 bg-[#091d10]/90 backdrop-blur-xl p-5 rounded-2xl border border-emerald-500/30 text-white max-w-xs shadow-2xl transition-all duration-300 z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Thị trường xuất khẩu</span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
              {selectedHub.status}
            </span>
          </div>
          <h4 className="text-lg font-bold text-white mb-1">{selectedHub.name}</h4>
          <p className="text-xs text-emerald-100/80 mb-3">Sản lượng: <span className="font-semibold text-emerald-300">{selectedHub.volume}</span></p>
          <div className="text-[11px] text-emerald-200/60 pt-2 border-t border-emerald-800/60 flex items-center justify-between">
            <span>Tọa độ: {selectedHub.lat.toFixed(1)}°N, {selectedHub.lng.toFixed(1)}°E</span>
            <span className="text-emerald-400 font-semibold">ISO 22000</span>
          </div>
        </div>
      )}
    </div>
  )
}
