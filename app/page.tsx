import dynamic from "next/dynamic"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import FeaturesSection from "@/components/features-section"
import CrimeReportForm from "@/components/crime-report-form"
import StatisticsSection from "@/components/statistics-section"
import TestimonialsSection from "@/components/testimonials-section"
import ModelShowcase from "@/components/model-showcase"
import CTASection from "@/components/cta-section"
import Footer from "@/components/footer"

// Dynamically import the CustomCursor component with no SSR
const CustomCursor = dynamic(() => import("@/components/custom-cursor"), { ssr: false })

export default function Home() {
  return (
    <main className="min-h-screen">
      <CustomCursor />
      <Header />
      <HeroSection />
      <FeaturesSection />
      <CrimeReportForm />
      <StatisticsSection />
      <TestimonialsSection />
      <ModelShowcase />
      <CTASection />
      <Footer />
    </main>
  )
}

