"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

// Dynamically import Leaflet components with no SSR
const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false })

const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false })

const Circle = dynamic(() => import("react-leaflet").then((mod) => mod.Circle), { ssr: false })

const Tooltip = dynamic(() => import("react-leaflet").then((mod) => mod.Tooltip), { ssr: false })

// Sample crime data
const crimeData = [
  { id: 1, lat: 28.6139, lng: 77.209, intensity: 80, type: "Theft", location: "Delhi" },
  { id: 2, lat: 19.076, lng: 72.8777, intensity: 90, type: "Cybercrime", location: "Mumbai" },
  { id: 3, lat: 12.9716, lng: 77.5946, intensity: 60, type: "Harassment", location: "Bangalore" },
  { id: 4, lat: 22.5726, lng: 88.3639, intensity: 70, type: "Domestic Violence", location: "Kolkata" },
  { id: 5, lat: 13.0827, lng: 80.2707, intensity: 75, type: "Fraud", location: "Chennai" },
  { id: 6, lat: 17.385, lng: 78.4867, intensity: 55, type: "Assault", location: "Hyderabad" },
  { id: 7, lat: 23.0225, lng: 72.5714, intensity: 50, type: "Theft", location: "Ahmedabad" },
  { id: 8, lat: 26.8467, lng: 80.9462, intensity: 65, type: "Cybercrime", location: "Lucknow" },
]

// Animation component for map - dynamically imported
const MapAnimation = dynamic(() => import("./map-animation").then((mod) => mod.default), { ssr: false })

export default function CrimeHeatmap() {
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    // Fix Leaflet icon issues
    if (typeof window !== "undefined") {
      setMapReady(true)
    }
  }, [])

  if (!mapReady) {
    return (
      <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-lg flex items-center justify-center bg-gray-100">
        <p>Loading map...</p>
      </div>
    )
  }

  return (
    <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-lg">
      <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: "100%", width: "100%" }} zoomControl={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapAnimation />

        {crimeData.map((crime) => (
          <Circle
            key={crime.id}
            center={[crime.lat, crime.lng]}
            radius={crime.intensity * 1000}
            pathOptions={{
              fillColor: "#f43f5e",
              fillOpacity: 0.5,
              color: "#be123c",
              weight: 1,
            }}
          >
            <Tooltip permanent>
              <div className="font-semibold">{crime.location}</div>
              <div>{crime.type}</div>
              <div>Intensity: {crime.intensity}%</div>
            </Tooltip>
          </Circle>
        ))}
      </MapContainer>
    </div>
  )
}

