"use client"

import { motion } from "framer-motion"
import {
  Shield,
  UserCheck,
  Globe,
  Map,
  Languages,
  Siren,
  Users,
  BarChart3,
  Upload,
  AlertTriangle,
  Bot,
  BookOpen,
  Trophy,
  Building2,
  HeartHandshake,
  LayoutDashboard,
  MessageSquare,
  Smartphone,
  Lock,
  School,
} from "lucide-react"

const features = [
  {
    icon: <Shield className="h-8 w-8 text-crimson-600" />,
    title: "Unified Reporting",
    description: "A single platform for reporting all types of crimes across India.",
  },
  {
    icon: <UserCheck className="h-8 w-8 text-crimson-600" />,
    title: "Anonymous Reporting",
    description: "Report crimes anonymously with blockchain technology for security.",
  },
  {
    icon: <Bot className="h-8 w-8 text-crimson-600" />,
    title: "AI-Powered Prediction",
    description: "Machine learning algorithms to analyze crime patterns and predict hotspots.",
  },
  {
    icon: <Globe className="h-8 w-8 text-crimson-600" />,
    title: "Real-Time Tracking",
    description: "GPS-enabled crime reporting with real-time status updates.",
  },
  {
    icon: <Languages className="h-8 w-8 text-crimson-600" />,
    title: "Multilingual Support",
    description: "Support for all major Indian languages and voice-based reporting.",
  },
  {
    icon: <Siren className="h-8 w-8 text-crimson-600" />,
    title: "Emergency Response",
    description: "Direct integration with emergency services for immediate response.",
  },
  {
    icon: <Users className="h-8 w-8 text-crimson-600" />,
    title: "Community Policing",
    description: "Form community groups to report and discuss local safety issues.",
  },
  {
    icon: <Map className="h-8 w-8 text-crimson-600" />,
    title: "Crime Heatmaps",
    description: "Interactive heatmaps showing crime trends in different areas.",
  },
  {
    icon: <Upload className="h-8 w-8 text-crimson-600" />,
    title: "Digital Evidence",
    description: "Upload photos, videos, and documents as evidence while reporting.",
  },
  {
    icon: <AlertTriangle className="h-8 w-8 text-crimson-600" />,
    title: "Whistleblower Protection",
    description: "Special features for whistleblowers with end-to-end encryption.",
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-crimson-600" />,
    title: "Fraud Detection",
    description: "AI-based detection to flag fake or duplicate crime reports.",
  },
  {
    icon: <BookOpen className="h-8 w-8 text-crimson-600" />,
    title: "Public Awareness",
    description: "Educational content about legal rights, safety tips, and crime prevention.",
  },
  {
    icon: <Trophy className="h-8 w-8 text-crimson-600" />,
    title: "Gamification",
    description: "Reward citizens for reporting crimes or participating in safety initiatives.",
  },
  {
    icon: <Building2 className="h-8 w-8 text-crimson-600" />,
    title: "Smart City Integration",
    description: "Integration with CCTV footage, IoT devices, and other data sources.",
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-crimson-600" />,
    title: "Victim Support",
    description: "Access to legal aid, counseling, and rehabilitation services for victims.",
  },
  {
    icon: <LayoutDashboard className="h-8 w-8 text-crimson-600" />,
    title: "Data Transparency",
    description: "Public dashboard showing crime statistics and police performance.",
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-crimson-600" />,
    title: "AI Chatbot",
    description: "AI-powered chatbot to guide users through the crime reporting process.",
  },
  {
    icon: <Smartphone className="h-8 w-8 text-crimson-600" />,
    title: "Mobile & Web Access",
    description: "User-friendly mobile app and web portal for comprehensive access.",
  },
  {
    icon: <Lock className="h-8 w-8 text-crimson-600" />,
    title: "Blockchain Security",
    description: "Secure storage of evidence and reports with blockchain technology.",
  },
  {
    icon: <School className="h-8 w-8 text-crimson-600" />,
    title: "Prevention Workshops",
    description: "Virtual and physical workshops to educate citizens on crime prevention.",
  },
]

export default function FeaturesSection() {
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
            <span className="gradient-text">Comprehensive</span> Crime Reporting Features
          </h2>
          <p className="text-lg text-charcoal-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge technology with community engagement to create a safer India.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="feature-card bg-white rounded-xl p-6 shadow-lg"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-charcoal-800">{feature.title}</h3>
              <p className="text-charcoal-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

