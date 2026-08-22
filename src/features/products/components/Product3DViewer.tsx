import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface Product3DViewerProps {
  categoryId?: string
  className?: string
}

export const Product3DViewer: React.FC<Product3DViewerProps> = ({
  categoryId = 'soft-dried',
  className = 'w-full h-full',
}) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || 300
    const height = container.clientHeight || 300

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0, 5.5)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Select geometry based on category
    let geometry: THREE.BufferGeometry
    if (categoryId === 'freeze-dried') {
      geometry = new THREE.IcosahedronGeometry(1.4, 2)
    } else if (categoryId === 'soft-dried') {
      geometry = new THREE.TorusKnotGeometry(1.0, 0.32, 128, 32)
    } else {
      geometry = new THREE.DodecahedronGeometry(1.3, 1)
    }

    // Material with high metallic sheen and rich color
    const material = new THREE.MeshStandardMaterial({
      color: categoryId === 'soft-dried' ? 0xd4af37 : categoryId === 'freeze-dried' ? 0x88d982 : 0x2e7d32,
      roughness: 0.15,
      metalness: 0.85,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    // Outer Wireframe Ring / Cage
    const ringGeo = new THREE.TorusGeometry(2.1, 0.02, 16, 100)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xb8860b,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
    const ringMesh = new THREE.Mesh(ringGeo, ringMat)
    scene.add(ringMesh)

    // Floating particle dust
    const particleCount = 45
    const particleGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0x88d982,
      size: 0.08,
      transparent: true,
      opacity: 0.7,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xfffaed, 3.0)
    keyLight.position.set(5, 5, 5)
    scene.add(keyLight)

    const fillLight = new THREE.PointLight(0x2e7d32, 2.5, 10)
    fillLight.position.set(-5, -3, 2)
    scene.add(fillLight)

    // Mouse Interaction
    let mouseX = 0
    let mouseY = 0
    let targetRotationX = 0
    let targetRotationY = 0

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseX = (e.clientX - rect.left) / rect.width - 0.5
      mouseY = (e.clientY - rect.top) / rect.height - 0.5
      targetRotationY = mouseX * Math.PI * 0.8
      targetRotationX = mouseY * Math.PI * 0.8
    }

    container.addEventListener('mousemove', handleMouseMove)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)

      mesh.rotation.y += 0.008
      mesh.rotation.x += 0.005

      ringMesh.rotation.z -= 0.004
      ringMesh.rotation.x += 0.002

      particles.rotation.y += 0.001

      // Smooth dampening towards mouse cursor tilt
      mesh.rotation.y += (targetRotationY - mesh.rotation.y) * 0.05
      mesh.rotation.x += (targetRotationX - mesh.rotation.x) * 0.05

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
      container.removeEventListener('mousemove', handleMouseMove)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [categoryId])

  return <div ref={containerRef} className={className} />
}
