"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Shield, AlertTriangle, Users } from "lucide-react"

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-crimson-700 to-crimson-900 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join the Movement for a Safer India</h2>
            <p className="text-lg mb-8 text-white/80">
              Be part of the nationwide effort to reduce crime and build safer communities. Your participation can make
              a significant difference.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold mb-2">Report Crimes Safely</h3>
                  <p className="text-white/80">
                    Use our secure platform to report crimes anonymously or with your identity protected.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <AlertTriangle className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold mb-2">Stay Informed</h3>
                  <p className="text-white/80">
                    Receive real-time alerts about safety concerns in your area and crime prevention tips.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold mb-2">Build Community</h3>
                  <p className="text-white/80">
                    Connect with neighbors and local authorities to create a safer environment for everyone.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Download Our Mobile App</h3>
            <div className="flex justify-center mb-8">
              <div className="relative w-40 h-80 bg-charcoal-900 rounded-3xl overflow-hidden border-4 border-white/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Shield className="h-16 w-16 text-crimson-500 mx-auto mb-4" />
                    <p className="text-sm font-medium">CrimeWatch</p>
                    <p className="text-xs text-white/60">Mobile App</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <Button className="bg-black hover:bg-charcoal-800 text-white">
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5,2H8.5C6.6,2,5,3.6,5,5.5v13C5,20.4,6.6,22,8.5,22h9c1.9,0,3.5-1.6,3.5-3.5v-13C21,3.6,19.4,2,17.5,2z M13,20.5h-2v-1h2V20.5z M18,17.5H8v-13h10V17.5z" />
                </svg>
                <span className="ml-1">App Store</span>
              </Button>
              <Button className="bg-black hover:bg-charcoal-800 text-white">
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.1,4.1,1,5.5,1h13C19.9,1,21,2.1,21,3.5v17c0,1.4-1.1,2.5-2.5,2.5h-13C4.1,23,3,21.9,3,20.5z M12,21c0.8,0,1.5-0.7,1.5-1.5S12.8,18,12,18s-1.5,0.7-1.5,1.5S11.2,21,12,21z M6,17h12V5H6V17z" />
                </svg>
                <span className="ml-1">Google Play</span>
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-white/80 mb-4">Join thousands of citizens making India safer</p>
              <div className="flex justify-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-medium mt-2">4.8/5 from 10,000+ reviews</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

