import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative w-full py-20 md:py-32 bg-gradient-to-br from-locus-background to-blue-50 overflow-hidden">
      <div className="container mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left max-w-2xl z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-locus-text-primary mb-6">
            Jaga Kota Anda, Bersama <span className="text-locus-blue">Locus</span>
          </h1>
          <p className="text-lg md:text-xl text-locus-text-secondary mb-8">
            Pantau keamanan real-time, laporkan insiden, dan temukan rute teraman di kota Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link href="/auth?tab=register">
              <Button className="bg-locus-blue hover:bg-locus-blue/90 text-white px-8 py-3 text-lg rounded-lg shadow-lg transition-transform transform hover:-translate-y-1">
                Daftar Sekarang
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-locus-blue text-locus-blue hover:bg-locus-blue/10 px-8 py-3 text-lg rounded-lg shadow-md transition-transform transform hover:-translate-y-1 bg-transparent"
            >
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>

        {/* Dynamic Map Visual */}
        <div className="flex-1 relative w-full max-w-xl md:max-w-none aspect-video rounded-xl shadow-2xl overflow-hidden bg-gray-100 border border-gray-200 z-0">
          <img
            src="/placeholder.svg?height=400&width=600"
            alt="Peta Keamanan Dinamis"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-6">
            <div className="text-white text-sm md:text-base">
              <p className="font-semibold">Situasi Terkini:</p>
              <p>3 Insiden Kriminalitas (Merah)</p>
              <p>5 Kecelakaan (Kuning)</p>
              <p>2 Gangguan Ketertiban (Biru)</p>
            </div>
          </div>
          {/* Animated pins */}
          <div className="absolute top-[20%] left-[30%] w-4 h-4 bg-locus-red-danger rounded-full animate-pulse" />
          <div
            className="absolute top-[50%] left-[70%] w-4 h-4 bg-locus-yellow-warning rounded-full animate-pulse"
            style={{ animationDelay: "0.5s" }}
          />
          <div
            className="absolute top-[70%] left-[40%] w-4 h-4 bg-locus-blue rounded-full animate-pulse"
            style={{ animationDelay: "1s" }}
          />
        </div>
      </div>
    </section>
  )
}
