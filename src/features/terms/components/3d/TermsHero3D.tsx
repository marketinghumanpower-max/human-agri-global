import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const TermsHero3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || 400

    // Scene & Camera setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 0, 8)

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Group to hold all 3D elements for global animation
    const mainGroup = new THREE.Group()
    scene.add(mainGroup)

    // 1. Central Metallic Security Emblem (Octahedron / Shield Shape)
    const coreGeometry = new THREE.OctahedronGeometry(1.6, 1)
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x1b3d1e,
      roughness: 0.15,
      metalness: 0.85,
      wireframe: false,
    })
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial)
    mainGroup.add(coreMesh)

    // Wireframe Outer Cage
    const cageGeometry = new THREE.IcosahedronGeometry(2.1, 1)
    const cageMaterial = new THREE.MeshBasicMaterial({
      color: 0xb8860b,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
    const cageMesh = new THREE.Mesh(cageGeometry, cageMaterial)
    mainGroup.add(cageMesh)

    // 2. Orbiting Accent Ring
    const ringGeometry = new THREE.TorusGeometry(2.8, 0.04, 16, 100)
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0x88d982,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x1b6d24,
      emissiveIntensity: 0.3,
    })
    const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial)
    ringMesh.rotation.x = Math.PI / 3
    mainGroup.add(ringMesh)

    // 3. Floating Particles Field
    const particleCount = 70
    const particleGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 12
      positions[i + 1] = (Math.random() - 0.5) * 10
      positions[i + 2] = (Math.random() - 0.5) * 8
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xa3f69c,
      size: 0.06,
      transparent: true,
      opacity: 0.7,
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0xb8860b, 3, 20)
    pointLight1.position.set(5, 5, 5)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x88d982, 3.5, 20)
    pointLight2.position.set(-5, -3, 4)
    scene.add(pointLight2)

    // Mouse tilt tracking
    let mouseX = 0
    let mouseY = 0
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseX = ((e.clientX - rect.left) / width - 0.5) * 0.5
      mouseY = ((e.clientY - rect.top) / height - 0.5) * 0.5
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Resize listener
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    // Animation Loop
    let animId: number
    let clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const elapsedTime = clock.getElapsedTime()

      // Core rotation & float
      coreMesh.rotation.y = elapsedTime * 0.4
      coreMesh.rotation.x = elapsedTime * 0.25
      coreMesh.position.y = Math.sin(elapsedTime * 1.5) * 0.15

      // Wireframe cage counter rotation
      cageMesh.rotation.y = -elapsedTime * 0.2
      cageMesh.rotation.z = elapsedTime * 0.15

      // Ring rotation
      ringMesh.rotation.z = elapsedTime * 0.5

      // Particles float
      particles.rotation.y = elapsedTime * 0.05

      // Parallax smooth interpolation based on mouse
      mainGroup.rotation.y += (mouseX - mainGroup.rotation.y) * 0.05
      mainGroup.rotation.x += (mouseY - mainGroup.rotation.x) * 0.05

      renderer.render(scene, camera)
    }

    animate()

    // Clean up resources on unmount
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }

      coreGeometry.dispose()
      coreMaterial.dispose()
      cageGeometry.dispose()
      cageMaterial.dispose()
      ringGeometry.dispose()
      ringMaterial.dispose()
      particleGeometry.dispose()
      particleMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[320px] pointer-events-auto"
      title="3D Terms Emblem - Interactive WebGL Canvas"
    />
  )
}
