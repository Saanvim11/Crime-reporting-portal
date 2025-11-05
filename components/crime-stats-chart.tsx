"use client"

import { useEffect, useRef, useState } from "react"
import { Chart, registerables, type ChartConfiguration } from "chart.js"

Chart.register(...registerables)

export default function CrimeStatsChart() {
  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstance = useRef<Chart | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!chartRef.current) return

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy()
    }

    // Create new chart
    const ctx = chartRef.current.getContext("2d")
    if (!ctx) return

    try {
      const config: ChartConfiguration = {
        type: "bar",
        data: {
          labels: ["Theft", "Cybercrime", "Harassment", "Domestic Violence", "Fraud", "Assault"],
          datasets: [
            {
              label: "Reported Cases (Last Month)",
              data: [1245, 876, 543, 432, 765, 321],
              backgroundColor: "rgba(244, 63, 94, 0.7)",
              borderColor: "rgba(190, 18, 60, 1)",
              borderWidth: 1,
            },
            {
              label: "Resolved Cases (Last Month)",
              data: [987, 654, 432, 321, 543, 210],
              backgroundColor: "rgba(69, 69, 69, 0.7)",
              borderColor: "rgba(38, 38, 38, 1)",
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "top",
              labels: {
                color: "#4f4f4f",
              },
            },
            tooltip: {
              backgroundColor: "rgba(38, 38, 38, 0.9)",
              titleColor: "#fff",
              bodyColor: "#fff",
              borderColor: "rgba(244, 63, 94, 0.5)",
              borderWidth: 1,
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: "rgba(244, 63, 94, 0.1)",
              },
              ticks: {
                color: "#4f4f4f",
              },
            },
            x: {
              grid: {
                display: false,
              },
              ticks: {
                color: "#4f4f4f",
              },
            },
          },
          animation: {
            duration: 2000,
            easing: "easeOutQuart",
          },
        },
      }

      chartInstance.current = new Chart(ctx, config)
      setIsLoading(false)
    } catch (error) {
      console.error("Error creating chart:", error)
      setIsLoading(false)
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [])

  return (
    <div className="w-full h-[400px] relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-50">
          <p>Loading chart...</p>
        </div>
      )}
      <canvas ref={chartRef} />
    </div>
  )
}

