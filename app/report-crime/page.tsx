import dynamic from "next/dynamic"
import Header from "@/components/header"
import CrimeReportForm from "@/components/crime-report-form"
import Footer from "@/components/footer"

// Dynamically import the CustomCursor component with no SSR
const CustomCursor = dynamic(() => import("@/components/custom-cursor"), { ssr: false })

export default function ReportCrimePage() {
  return (
    <main className="min-h-screen">
      <CustomCursor />
      <Header />
      <div className="pt-32 pb-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Report a Crime</span>
          </h1>
          <p className="text-lg text-charcoal-700 max-w-3xl mx-auto">
            Use our secure platform to report incidents. You can choose to remain anonymous.
          </p>
        </div>
      </div>
      <CrimeReportForm />
      <Footer />
    </main>
  )
}

