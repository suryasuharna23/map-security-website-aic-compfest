import { Star } from "lucide-react"

export function SocialProof() {
  return (
    <section className="w-full py-12 bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 md:px-10 text-center">
        <h2 className="text-locus-text-secondary text-lg font-semibold mb-8">
          Dipercaya oleh Komunitas dan Media Terkemuka
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {/* Placeholder Logos */}
          <img
            src="/placeholder.svg?height=40&width=120"
            alt="Tech Media Logo"
            className="h-10 opacity-70 hover:opacity-100 transition-opacity"
          />
          <img
            src="/placeholder.svg?height=40&width=120"
            alt="City Partner Logo"
            className="h-10 opacity-70 hover:opacity-100 transition-opacity"
          />
          <img
            src="/placeholder.svg?height=40&width=120"
            alt="Security Award Logo"
            className="h-10 opacity-70 hover:opacity-100 transition-opacity"
          />
          <img
            src="/placeholder.svg?height=40&width=120"
            alt="Community Group Logo"
            className="h-10 opacity-70 hover:opacity-100 transition-opacity"
          />
        </div>
        <div className="flex items-center justify-center mt-8 text-locus-text-secondary">
          <Star className="w-5 h-5 text-yellow-500 mr-1" />
          <span className="font-medium">4.9/5 Bintang</span> dari 10.000+ ulasan positif
        </div>
      </div>
    </section>
  )
}
