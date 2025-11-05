"use client"

import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import dynamic from "next/dynamic"

// Dynamically import components that use browser APIs
const CrimeStatsChart = dynamic(() => import("./crime-stats-chart"), {
  ssr: false,
  loading: () => <div className="h-[400px] flex items-center justify-center">Loading chart...</div>,
})

const GlobeVisualization = dynamic(() => import("./globe-visualization"), {
  ssr: false,
  loading: () => <div className="h-[500px] flex items-center justify-center">Loading globe...</div>,
})

const CrimeHeatmap = dynamic(() => import("./crime-heatmap"), {
  ssr: false,
  loading: () => <div className="h-[500px] flex items-center justify-center">Loading map...</div>,
})

export default function StatisticsSection() {
  return (
    <section className="py-20 stats-gradient text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Crime <span className="text-crimson-400">Statistics</span> & Analysis
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Visualize crime data across India to understand patterns and trends.
          </p>
        </motion.div>

        <Tabs defaultValue="charts" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12 bg-charcoal-800/50">
            <TabsTrigger value="charts" className="data-[state=active]:bg-crimson-600">
              Charts
            </TabsTrigger>
            <TabsTrigger value="globe" className="data-[state=active]:bg-crimson-600">
              3D Globe
            </TabsTrigger>
            <TabsTrigger value="heatmap" className="data-[state=active]:bg-crimson-600">
              Heatmap
            </TabsTrigger>
          </TabsList>

          <TabsContent value="charts">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-6 shadow-xl"
            >
              <h3 className="text-xl font-semibold mb-4 text-charcoal-800">Crime Reports by Category</h3>
              <CrimeStatsChart />
            </motion.div>
          </TabsContent>

          <TabsContent value="globe">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-charcoal-900 rounded-xl p-6 shadow-xl"
            >
              <h3 className="text-xl font-semibold mb-4 text-white">Global Crime Hotspots</h3>
              <div className="h-[500px]">
                <GlobeVisualization />
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="heatmap">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-6 shadow-xl"
            >
              <h3 className="text-xl font-semibold mb-4 text-charcoal-800">Crime Heatmap of India</h3>
              <CrimeHeatmap />
            </motion.div>
          </TabsContent>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {[
            { number: "24M+", label: "Crimes Reported", color: "bg-crimson-600" },
            { number: "18M+", label: "Cases Resolved", color: "bg-green-600" },
            { number: "32K+", label: "Police Stations", color: "bg-blue-600" },
            { number: "5M+", label: "Active Users", color: "bg-amber-600" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-charcoal-800 rounded-xl p-6 shadow-lg border-t-4 border-l-4"
              style={{ borderColor: stat.color }}
            >
              <h3 className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</h3>
              <p className="text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

