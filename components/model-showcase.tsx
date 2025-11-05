"use client"

import { motion } from "framer-motion"
import dynamic from "next/dynamic"

// Dynamically import the 3D model component
const PoliceBadgeModel = dynamic(() => import("./police-badge-model"), {
  ssr: false,
  loading: () => (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden h-[400px] flex items-center justify-center">
      <p>Loading 3D model...</p>
    </div>
  ),
})

export default function ModelShowcase() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Advanced <span className="gradient-text">Technology</span> for Safety
          </h2>
          <p className="text-lg text-charcoal-600 max-w-3xl mx-auto">
            Explore our cutting-edge tools and technologies designed to keep communities safe.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4 text-charcoal-800">State-of-the-Art Equipment</h3>
            <p className="text-lg text-charcoal-600 mb-6">
              Our platform integrates with the latest law enforcement technologies, including body cameras, drones, and
              facial recognition systems to enhance public safety.
            </p>
            <ul className="space-y-4">
              {[
                "AI-powered facial recognition for missing persons",
                "Drone surveillance for high-risk areas",
                "Blockchain technology for evidence integrity",
                "Voice-based crime reporting in regional languages",
                "VR training modules for police officers",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-crimson-100 flex items-center justify-center mt-0.5">
                    <svg className="h-4 w-4 text-crimson-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="ml-3 text-charcoal-700">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-xl overflow-hidden"
          >
            <PoliceBadgeModel />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

