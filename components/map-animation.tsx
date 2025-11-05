"use client"

import { useEffect } from "react"
import { useMap } from "react-leaflet"

export default function MapAnimation() {
  const map = useMap()

  useEffect(() => {
    // Fly to India
    map.flyTo([20.5937, 78.9629], 5, {
      duration: 2,
    })
  }, [map])

  return null
}

