"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"

export default function PoliceBadgeModel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let renderer: THREE.WebGLRenderer
    let controls: OrbitControls
    let animationFrameId: number

    const init = async () => {
      try {
        // Scene setup
        scene = new THREE.Scene()
        scene.background = new THREE.Color(0xf8f8f8)

        camera = new THREE.PerspectiveCamera(
          75,
          containerRef.current.clientWidth / containerRef.current.clientHeight,
          0.1,
          1000,
        )
        camera.position.z = 5

        renderer = new THREE.WebGLRenderer({ antialias: true })
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
        renderer.setPixelRatio(window.devicePixelRatio)
        renderer.shadowMap.enabled = true
        containerRef.current.appendChild(renderer.domElement)

        // Controls
        controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.dampingFactor = 0.05
        controls.enableZoom = true
        controls.autoRotate = true
        controls.autoRotateSpeed = 1

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
        scene.add(ambientLight)

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
        directionalLight.position.set(5, 5, 5)
        directionalLight.castShadow = true
        scene.add(directionalLight)

        // Create a fallback object in case the model fails to load
        const createFallbackObject = () => {
          const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16)
          const material = new THREE.MeshStandardMaterial({
            color: 0xf43f5e,
            metalness: 0.7,
            roughness: 0.3,
          })
          const torusKnot = new THREE.Mesh(geometry, material)
          torusKnot.castShadow = true
          torusKnot.receiveShadow = true
          scene.add(torusKnot)

          // Add a badge-like plane
          const badgeGeometry = new THREE.CircleGeometry(2, 32)
          const badgeMaterial = new THREE.MeshStandardMaterial({
            color: 0xbe123c,
            metalness: 0.8,
            roughness: 0.2,
            side: THREE.DoubleSide,
          })
          const badge = new THREE.Mesh(badgeGeometry, badgeMaterial)
          badge.position.z = -1
          badge.castShadow = true
          badge.receiveShadow = true
          scene.add(badge)
        }

        // Load 3D model with error handling
        const loader = new GLTFLoader()
        loader.crossOrigin = "anonymous"

        try {
          const gltf = await new Promise<THREE.GLTF>((resolve, reject) => {
            loader.load(
              "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/FlightHelmet/glTF/FlightHelmet.gltf",
              resolve,
              undefined,
              reject,
            )
          })

          const model = gltf.scene
          model.scale.set(2, 2, 2)
          model.position.set(0, -1, 0)
          model.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              ;(child as THREE.Mesh).castShadow = true(child as THREE.Mesh).receiveShadow = true
            }
          })
          scene.add(model)
        } catch (error) {
          console.error("Error loading 3D model:", error)
          createFallbackObject()
          setLoadError(true)
        }

        setIsLoading(false)

        // Animation
        const animate = () => {
          animationFrameId = requestAnimationFrame(animate)
          controls.update()
          renderer.render(scene, camera)
        }

        animate()
      } catch (error) {
        console.error("Error initializing 3D scene:", error)
        setIsLoading(false)
        setLoadError(true)
      }
    }

    init()

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return

      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(
        containerRef.current.clientWidth / containerRef.current.clientHeight,
        containerRef.current.clientHeight,
      )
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
    <div ref={containerRef} className="w-full h-[400px] rounded-lg shadow-lg relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <p>Loading 3D model...</p>
        </div>
      )}
      {loadError && !isLoading && (
        <div className="absolute bottom-4 left-4 bg-amber-50 p-2 rounded text-sm text-amber-800">
          Using fallback 3D object
        </div>
      )}
    </div>
  )
}

