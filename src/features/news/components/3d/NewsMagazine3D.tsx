import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const NewsMagazine3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Scene, Camera, Renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    camera.position.set(0, 0, 18)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const dirLight1 = new THREE.DirectionalLight(0x2e7d32, 2.5)
    dirLight1.position.set(10, 15, 10)
    scene.add(dirLight1)

    const dirLight2 = new THREE.DirectionalLight(0xb8860b, 1.8)
    dirLight2.position.set(-10, -10, -5)
    scene.add(dirLight2)

    // Group for objects
    const mainGroup = new THREE.Group()
    scene.add(mainGroup)

    // 1. Floating 3D Magazine Cards Group
    const cardsGroup = new THREE.Group()
    mainGroup.add(cardsGroup)

    const cardCount = 5
    const cardGeom = new THREE.BoxGeometry(4.2, 5.6, 0.15)

    const materials = [
      new THREE.MeshStandardMaterial({
        color: 0x17251c,
        roughness: 0.2,
        metalness: 0.8,
        wireframe: false,
      }),
      new THREE.MeshStandardMaterial({
        color: 0x2e7d32,
        roughness: 0.3,
        metalness: 0.6,
        wireframe: true,
      }),
      new THREE.MeshStandardMaterial({
        color: 0xb8860b,
        roughness: 0.4,
        metalness: 0.5,
      }),
    ]

    const cardMeshes: THREE.Mesh[] = []

    for (let i = 0; i < cardCount; i++) {
      const mat = materials[i % materials.length].clone()
      const mesh = new THREE.Mesh(cardGeom, mat)

      const angle = (i / cardCount) * Math.PI * 2
      const radius = 6.5
      mesh.position.x = Math.cos(angle) * radius
      mesh.position.y = Math.sin(angle * 1.5) * 1.5
      mesh.position.z = Math.sin(angle) * radius - 2

      mesh.rotation.x = Math.PI * 0.05 * (i % 2 === 0 ? 1 : -1)
      mesh.rotation.y = -angle + Math.PI / 2
      mesh.rotation.z = Math.PI * 0.02 * i

      cardsGroup.add(mesh)
      cardMeshes.push(mesh)
    }

    // 2. Central Glowing Globe/Grid (Knowledge Hub)
    const sphereGeom = new THREE.IcosahedronGeometry(3.2, 2)
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x2e7d32,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })
    const sphereMesh = new THREE.Mesh(sphereGeom, sphereMat)
    mainGroup.add(sphereMesh)

    // Inner Glowing Core
    const coreGeom = new THREE.SphereGeometry(2.0, 32, 32)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x88d982,
      transparent: true,
      opacity: 0.2,
    })
    const coreMesh = new THREE.Mesh(coreGeom, coreMat)
    mainGroup.add(coreMesh)

    // 3. Swirling Particle Field
    const particleCount = 180
    const particleGeom = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const scales = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      scales[i] = Math.random() * 0.15 + 0.05
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeom.setAttribute('scale', new THREE.BufferAttribute(scales, 1))

    const particleMat = new THREE.PointsMaterial({
      color: 0x88d982,
      size: 0.12,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    })

    const particleSystem = new THREE.Points(particleGeom, particleMat)
    mainGroup.add(particleSystem)

    // Interaction handling
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (event: MouseEvent) => {
      const windowHalfX = window.innerWidth / 2
      const windowHalfY = window.innerHeight / 2
      mouseX = (event.clientX - windowHalfX) * 0.0008
      mouseY = (event.clientY - windowHalfY) * 0.0008
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Resize handling
    const handleResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    // Animation Loop
    let animationFrameId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)
      const elapsedTime = clock.getElapsedTime()

      // Smooth mouse interpolation
      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      mainGroup.rotation.y = elapsedTime * 0.1 + targetX * 1.2
      mainGroup.rotation.x = Math.sin(elapsedTime * 0.15) * 0.05 + targetY * 1.2

      cardsGroup.rotation.y = elapsedTime * 0.15

      // Floating wave animation for cards
      cardMeshes.forEach((mesh, index) => {
        mesh.position.y += Math.sin(elapsedTime * 1.5 + index) * 0.003
        mesh.rotation.z += Math.cos(elapsedTime * 0.8 + index) * 0.001
      })

      // Inner sphere rotation
      sphereMesh.rotation.x = elapsedTime * 0.2
      sphereMesh.rotation.z = elapsedTime * 0.1

      // Particles rotation
      particleSystem.rotation.y = -elapsedTime * 0.05

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)

      // Dispose geometries & materials
      cardGeom.dispose()
      sphereGeom.dispose()
      coreGeom.dispose()
      particleGeom.dispose()
      materials.forEach((m) => m.dispose())
      sphereMat.dispose()
      coreMat.dispose()
      particleMat.dispose()
      renderer.dispose()

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-85 z-0"
      aria-hidden="true"
    />
  )
}
