"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Delhi Resident",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    quote:
      "The anonymous reporting feature gave me the confidence to report a case of harassment without fear of retaliation. The authorities responded quickly, and I felt safe throughout the process.",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Mumbai Police Officer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    quote:
      "This platform has revolutionized how we collect and analyze crime data. The AI predictions help us allocate resources more efficiently, and the digital evidence submission makes investigations smoother.",
  },
  {
    id: 3,
    name: "Ananya Patel",
    role: "Cybersecurity Expert",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    quote:
      "The blockchain technology used for evidence integrity is state-of-the-art. It ensures that digital evidence cannot be tampered with, which is crucial for cybercrime cases where evidence is often digital.",
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "Community Leader",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    quote:
      "The community policing features have brought our neighborhood together. We've formed a local safety group, and the direct communication with police has built trust and reduced crime in our area.",
  },
]

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const next = () => setCurrent((current + 1) % testimonials.length)
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)

  if (!isMounted) {
    return (
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What People Are <span className="gradient-text">Saying</span>
          </h2>
          <p className="text-lg text-charcoal-600 max-w-3xl mx-auto">Loading testimonials...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What People Are <span className="gradient-text">Saying</span>
          </h2>
          <p className="text-lg text-charcoal-600 max-w-3xl mx-auto">
            Real stories from citizens, law enforcement, and community leaders.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -top-12 -left-12 text-crimson-200 opacity-50">
            <Quote className="h-24 w-24" />
          </div>

          <div className="relative z-10">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: current === index ? 1 : 0,
                  scale: current === index ? 1 : 0.9,
                  display: current === index ? "block" : "none",
                }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-xl p-8 shadow-lg"
              >
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-crimson-100">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-lg text-charcoal-700 italic mb-6">"{testimonial.quote}"</p>
                    <div>
                      <h4 className="text-xl font-semibold text-charcoal-800">{testimonial.name}</h4>
                      <p className="text-crimson-600">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  current === index ? "bg-crimson-600" : "bg-gray-300"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <div className="absolute top-1/2 -left-12 transform -translate-y-1/2">
            <button
              onClick={prev}
              className="bg-white rounded-full p-2 shadow-lg hover:bg-crimson-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6 text-crimson-600" />
            </button>
          </div>

          <div className="absolute top-1/2 -right-12 transform -translate-y-1/2">
            <button
              onClick={next}
              className="bg-white rounded-full p-2 shadow-lg hover:bg-crimson-50 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6 text-crimson-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

