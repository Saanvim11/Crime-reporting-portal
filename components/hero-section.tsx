"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronRight, Shield, AlertTriangle, Lock } from "lucide-react"
import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 hero-gradient overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center">
          <motion.div
            className="lg:w-1/2 mb-10 lg:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                <span className="gradient-text">Unified Crime Reporting</span> Platform for India
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <p className="text-lg text-charcoal-700 mb-8">
                A single platform for reporting all types of crimes across India. Empowering citizens with technology to
                create safer communities.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Button className="bg-crimson-600 hover:bg-crimson-700 text-white text-lg px-8 py-6 rounded-lg">
                Report a Crime
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                className="border-crimson-300 text-crimson-600 hover:bg-crimson-50 text-lg px-8 py-6 rounded-lg"
              >
                View Crime Map
              </Button>
            </motion.div>

            <motion.div
              className="flex items-center mt-10 space-x-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-crimson-600 mr-2" />
                <span className="text-charcoal-700">Secure & Private</span>
              </div>
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-crimson-600 mr-2" />
                <span className="text-charcoal-700">Real-time Alerts</span>
              </div>
              <div className="flex items-center">
                <Lock className="h-5 w-5 text-crimson-600 mr-2" />
                <span className="text-charcoal-700">Anonymous Reporting</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative z-10"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                duration: 2,
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1589578527966-fdac0f44566c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80"
                alt="Crime Reporting Platform"
                width={600}
                height={400}
                className="rounded-xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              className="absolute -bottom-10 -left-10 bg-white p-4 rounded-lg shadow-lg z-20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <div className="flex items-center">
                <div className="bg-green-500 h-3 w-3 rounded-full mr-2"></div>
                <span className="text-sm font-medium">Live Crime Reporting</span>
              </div>
              <div className="text-xs text-charcoal-500 mt-1">24/7 Support Available</div>
            </motion.div>

            <motion.div
              className="absolute -top-5 -right-5 bg-white p-4 rounded-lg shadow-lg z-20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <div className="text-sm font-medium">AI-Powered Analysis</div>
              <div className="text-xs text-charcoal-500 mt-1">Predicting Crime Hotspots</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

