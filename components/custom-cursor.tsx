"use client"

import { useEffect, useState } from "react"

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hidden, setHidden] = useState(true)
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [trails, setTrails] = useState<{ x: number; y: number; id: number }[]>([])
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)

    const addTrail = (x: number, y: number) => {
      const id = Date.now()
      setTrails((prevTrails) => [...prevTrails, { x, y, id }])

      setTimeout(() => {
        setTrails((prevTrails) => prevTrails.filter((trail) => trail.id !== id))
      }, 500)
    }

    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setHidden(false)

      if (Math.random() > 0.8) {
        addTrail(e.clientX, e.clientY)
      }
    }

    const handleMouseDown = () => setClicked(true)
    const handleMouseUp = () => setClicked(false)

    const handleMouseEnter = () => setHidden(false)
    const handleMouseLeave = () => setHidden(true)

    const handleLinkHover = (e: MouseEvent) => {
      if (
        (e.target as HTMLElement).tagName.toLowerCase() === "a" ||
        (e.target as HTMLElement).tagName.toLowerCase() === "button" ||
        (e.target as HTMLElement).closest("button") ||
        (e.target as HTMLElement).closest("a")
      ) {
        setHovered(true)
      } else {
        setHovered(false)
      }
    }

    document.addEventListener("mousemove", updatePosition)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseenter", handleMouseEnter)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseover", handleLinkHover)

    return () => {
      document.removeEventListener("mousemove", updatePosition)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseover", handleLinkHover)
    }
  }, [])

  if (!isMounted) return null

  return (
    <>
      <div
        className={`custom-cursor ${clicked ? "scale-75" : ""} ${hovered ? "hover" : ""}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          opacity: hidden ? 0 : 1,
        }}
      />
      {trails.map((trail) => (
        <div
          key={trail.id}
          className="custom-cursor-trail"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
          }}
        />
      ))}
    </>
  )
}

