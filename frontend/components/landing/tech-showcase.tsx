import { LineChart, TrendingUp } from "lucide-react"

export function TechShowcase() {
  return (
    <section className="w-full py-20 bg-locus-background" id="analitik">
      <div className="container mx-auto px-6 md:px-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-locus-text-primary mb-4">
          Didukung Teknologi Canggih & Data Akurat
        </h2>
        <p className="text-lg text-locus-text-secondary max-w-3xl mx-auto mb-12">
          Locus menggunakan kecerdasan buatan dan analisis data mendalam untuk memberikan wawasan keamanan yang presisi.
        </p>

        <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-xl shadow-2xl overflow-hidden bg-white border border-gray-200">
          {/* Simulated Dashboard Visual */}
          <img
            src="/placeholder.svg?height=500&width=800"
            alt="Dashboard Analitik Locus"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex flex-col justify-end p-6">
            <div className="flex items-center justify-between text-white mb-4">
              <div className="flex items-center space-x-2">
                <LineChart className="w-6 h-6" />
                <span className="text-lg font-semibold">Tren Insiden Nasional</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-6 h-6 text-locus-green-safe" />
                <span className="text-lg font-semibold">Skor Keamanan Rata-rata: 8.5</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-white text-left">
              <div>
                <h3 className="font-bold text-xl mb-1">Analisis Hotspot</h3>
                <p className="text-sm">Identifikasi area rawan dengan akurasi tinggi.</p>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-1">Prediksi Keamanan</h3>
                <p className="text-sm">Perkiraan potensi insiden 3 jam ke depan.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
