import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const PrivacyHero3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || 440

    // 1. Scene & Camera
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 0, 7.5)

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // 3. Main Group for global rotation/tilt
    const mainGroup = new THREE.Group()
    scene.add(mainGroup)

    // A. Central 3D Metallic Cyber Shield Core (Icosahedron + Octahedron mesh)
    const coreGeometry = new THREE.IcosahedronGeometry(1.5, 0)
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x1b3d1e, // Deep Forest Green
      metalness: 0.9,
      roughness: 0.15,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial)
    mainGroup.add(coreMesh)

    // B. Inner Glowing Emerald Core Mesh
    const innerGeometry = new THREE.OctahedronGeometry(1.0, 1)
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x2e7d32,
      emissive: 0x1b6d24,
      emissiveIntensity: 0.5,
      metalness: 0.7,
      roughness: 0.2,
    })
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial)
    mainGroup.add(innerMesh)

    // C. Outer Wireframe Security Shell (Gold Metallic Wireframe)
    const wireframeGeometry = new THREE.IcosahedronGeometry(2.0, 1)
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0xb8860b, // Earth Gold
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
    const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial)
    mainGroup.add(wireframeMesh)

    // D. Dual Concentric Orbiting Rings (Security Vault Orbiters)
    // Ring 1 - Emerald Green Ring
    const ring1Geometry = new THREE.TorusGeometry(2.7, 0.035, 16, 100)
    const ring1Material = new THREE.MeshStandardMaterial({
      color: 0x88d982,
      metalness: 0.95,
      roughness: 0.1,
      emissive: 0x2e7d32,
      emissiveIntensity: 0.4,
    })
    const ring1Mesh = new THREE.Mesh(ring1Geometry, ring1Material)
    ring1Mesh.rotation.x = Math.PI / 2.8
    mainGroup.add(ring1Mesh)

    // Ring 2 - Gold Accent Ring
    const ring2Geometry = new THREE.TorusGeometry(3.3, 0.025, 16, 100)
    const ring2Material = new THREE.MeshStandardMaterial({
      color: 0xf7bd48,
      metalness: 0.9,
      roughness: 0.15,
      emissive: 0xb8860b,
      emissiveIntensity: 0.3,
    })
    const ring2Mesh = new THREE.Mesh(ring2Geometry, ring2Material)
    ring2Mesh.rotation.x = -Math.PI / 4
    ring2Mesh.rotation.y = Math.PI / 6
    mainGroup.add(ring2Mesh)

    // E. Floating Data Nodes Particles Field
    const particleCount = 80
    const particleGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 14
      positions[i + 1] = (Math.random() - 0.5) * 10
      positions[i + 2] = (Math.random() - 0.5) * 8
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xa3f69c,
      size: 0.05,
      transparent: true,
      opacity: 0.65,
    })

    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // 4. Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4)
    scene.add(ambientLight)

    const pointLightGold = new THREE.PointLight(0xb8860b, 3.5, 25)
    pointLightGold.position.set(6, 6, 6)
    scene.add(pointLightGold)

    const pointLightEmerald = new THREE.PointLight(0x88d982, 4.0, 25)
    pointLightEmerald.position.set(-6, -4, 5)
    scene.add(pointLightEmerald)

    // 5. Mouse Parallax Motion
    let mouseX = 0
    let mouseY = 0
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseX = ((e.clientX - rect.left) / width - 0.5) * 0.4
      mouseY = ((e.clientY - rect.top) / height - 0.5) * 0.4
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Resize Handler
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    // 6. Animation Loop (60 FPS)
    let animId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const elapsedTime = clock.getElapsedTime()

      // Core rotation & vertical float pulse
      coreMesh.rotation.y = elapsedTime * 0.35
      coreMesh.rotation.x = elapsedTime * 0.2
      coreMesh.position.y = Math.sin(elapsedTime * 1.4) * 0.12

      innerMesh.rotation.y = -elapsedTime * 0.5
      innerMesh.rotation.z = elapsedTime * 0.3
      innerMesh.position.y = Math.sin(elapsedTime * 1.4) * 0.12

      // Outer wireframe shell rotation
      wireframeMesh.rotation.y = -elapsedTime * 0.25
      wireframeMesh.rotation.z = elapsedTime * 0.15

      // Orbiting rings
      ring1Mesh.rotation.z = elapsedTime * 0.45
      ring2Mesh.rotation.z = -elapsedTime * 0.35

      // Particles gentle drift
      particles.rotation.y = elapsedTime * 0.04

      // Parallax smooth interpolation
      mainGroup.rotation.y += (mouseX - mainGroup.rotation.y) * 0.05
      mainGroup.rotation.x += (mouseY - mainGroup.rotation.x) * 0.05

      renderer.render(scene, camera)
    }

    animate()

    // 7. Cleanup
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }

      coreGeometry.dispose()
      coreMaterial.dispose()
      innerGeometry.dispose()
      innerMaterial.dispose()
      wireframeGeometry.dispose()
      wireframeMaterial.dispose()
      ring1Geometry.dispose()
      ring1Material.dispose()
      ring2Geometry.dispose()
      ring2Material.dispose()
      particleGeometry.dispose()
      particleMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[360px] pointer-events-auto"
      title="Interactive 3D Privacy Shield Canvas"
    />
  )
}
