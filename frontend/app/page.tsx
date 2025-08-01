import { Headbar } from "@/components/landing/headbar"
import { HeroSection } from "@/components/landing/hero-section"
import { SocialProof } from "@/components/landing/social-proof"
import { PainPoint } from "@/components/landing/pain-point"
import { SolutionDemo } from "@/components/landing/solution-demo"
import { TechShowcase } from "@/components/landing/tech-showcase"
import { Testimonials } from "@/components/landing/testimonials"
import { FinalCTA } from "@/components/landing/final-cta"
import { Footer } from "@/components/landing/footer" // Add this import

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Headbar />
      <main className="flex-1">
        <HeroSection />
        <SocialProof />
        <PainPoint />
        <SolutionDemo />
        <TechShowcase />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer /> {/* Re-add the Footer here */}
    </div>
  )
}
