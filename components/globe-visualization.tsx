"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"

export default function GlobeVisualization() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!containerRef.current) return

    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let renderer: THREE.WebGLRenderer
    let controls: OrbitControls
    let earth: THREE.Mesh
    let atmosphere: THREE.Mesh
    let hotspots: Array<{ hotspot: THREE.Mesh; glow: THREE.Mesh }> = []
    let animationFrameId: number

    const init = async () => {
      try {
        // Scene setup
        scene = new THREE.Scene()
        camera = new THREE.PerspectiveCamera(
          75,
          containerRef.current.clientWidth / containerRef.current.clientHeight,
          0.1,
          1000,
        )
        camera.position.z = 200

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
        renderer.setPixelRatio(window.devicePixelRatio)
        containerRef.current.appendChild(renderer.domElement)

        // Controls
        controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.dampingFactor = 0.05
        controls.rotateSpeed = 0.5
        controls.enableZoom = false

        // Earth
        const earthGeometry = new THREE.SphereGeometry(100, 64, 64)

        // Load Earth texture
        const textureLoader = new THREE.TextureLoader()

        // Set crossOrigin to anonymous to avoid CORS issues
        textureLoader.crossOrigin = "anonymous"

        const earthTexture = await new Promise<THREE.Texture>((resolve) => {
          textureLoader.load(
            "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg",
            (texture) => resolve(texture),
            undefined,
            (error) => {
              console.error("Error loading texture:", error)
              // Fallback to a simple material if texture fails to load
              resolve(new THREE.Texture())
            },
          )
        })

        const earthMaterial = new THREE.MeshPhongMaterial({
          map: earthTexture,
          shininess: 5,
        })

        earth = new THREE.Mesh(earthGeometry, earthMaterial)
        scene.add(earth)

        // Add atmosphere glow
        const atmosphereGeometry = new THREE.SphereGeometry(102, 64, 64)
        const atmosphereMaterial = new THREE.MeshPhongMaterial({
          color: 0xf43f5e,
          transparent: true,
          opacity: 0.2,
          side: THREE.BackSide,
        })
        atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial)
        scene.add(atmosphere)

        // Add lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.2)
        scene.add(ambientLight)

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
        directionalLight.position.set(5, 3, 5)
        scene.add(directionalLight)

        // Add hotspots for crime data
        const addHotspot = (lat: number, lng: number, size: number, color: number) => {
          const phi = (90 - lat) * (Math.PI / 180)
          const theta = (lng + 180) * (Math.PI / 180)

          const x = -100 * Math.sin(phi) * Math.cos(theta)
          const y = 100 * Math.cos(phi)
          const z = 100 * Math.sin(phi) * Math.sin(theta)

          const hotspotGeometry = new THREE.SphereGeometry(size, 16, 16)
          const hotspotMaterial = new THREE.MeshBasicMaterial({ color })
          const hotspot = new THREE.Mesh(hotspotGeometry, hotspotMaterial)

          hotspot.position.set(x, y, z)
          scene.add(hotspot)

          // Add glow
          const glowGeometry = new THREE.SphereGeometry(size * 1.5, 16, 16)
          const glowMaterial = new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0.3,
          })
          const glow = new THREE.Mesh(glowGeometry, glowMaterial)
          glow.position.set(x, y, z)
          scene.add(glow)

          return { hotspot, glow }
        }

        // Add crime hotspots (example data)
        hotspots = [
          addHotspot(28.6139, 77.209, 1.5, 0xf43f5e), // Delhi
          addHotspot(19.076, 72.8777, 1.8, 0xf43f5e), // Mumbai
          addHotspot(12.9716, 77.5946, 1.2, 0xf43f5e), // Bangalore
          addHotspot(22.5726, 88.3639, 1.3, 0xf43f5e), // Kolkata
          addHotspot(13.0827, 80.2707, 1.4, 0xf43f5e), // Chennai
          addHotspot(17.385, 78.4867, 1.1, 0xf43f5e), // Hyderabad
          addHotspot(23.0225, 72.5714, 1.0, 0xf43f5e), // Ahmedabad
          addHotspot(26.8467, 80.9462, 1.2, 0xf43f5e), // Lucknow
        ]

        setIsLoading(false)

        // Animation
        const animate = () => {
          animationFrameId = requestAnimationFrame(animate)

          earth.rotation.y += 0.001
          atmosphere.rotation.y += 0.001

          // Pulse the hotspots
          hotspots.forEach((spot, i) => {
            const scale = 1 + 0.2 * Math.sin(Date.now() * 0.001 + i)
            spot.glow.scale.set(scale, scale, scale)
          })

          controls.update()
          renderer.render(scene, camera)
        }

        animate()
      } catch (error) {
        console.error("Error initializing globe:", error)
        setIsLoading(false)
      }
    }

    init()

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return

      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
      if (containerRef.current && renderer) {
        containerRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50">
          <p>Loading globe visualization...</p>
        </div>
      )}
    </div>
  )
}

