import { Map, Route, MessageSquare, ShieldCheck } from "lucide-react"

export function SolutionDemo() {
  return (
    <section className="w-full py-20 bg-white" id="fitur">
      <div className="container mx-auto px-6 md:px-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-locus-text-primary mb-4">
          Solusi Keamanan Terintegrasi dari Locus
        </h2>
        <p className="text-lg text-locus-text-secondary max-w-3xl mx-auto mb-12">
          Locus hadir sebagai platform terdepan untuk menjaga keamanan dan kenyamanan Anda di perkotaan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center p-6 bg-locus-background rounded-lg shadow-sm border border-gray-200">
            <Map className="w-12 h-12 text-locus-blue mb-4" />
            <h3 className="text-xl font-semibold text-locus-text-primary mb-2">Peta Real-time Interaktif</h3>
            <p className="text-locus-text-secondary text-center">
              Lihat insiden terkini dengan pin berwarna di peta, pantau area rawan di sekitar Anda.
            </p>
          </div>
          <div className="flex flex-col items-center p-6 bg-locus-background rounded-lg shadow-sm border border-gray-200">
            <Route className="w-12 h-12 text-locus-green-safe mb-4" />
            <h3 className="text-xl font-semibold text-locus-text-primary mb-2">Cek Rute Aman AI</h3>
            <p className="text-locus-text-secondary text-center">
              Dapatkan rekomendasi rute teraman berdasarkan data insiden dan analisis AI.
            </p>
          </div>
          <div className="flex flex-col items-center p-6 bg-locus-background rounded-lg shadow-sm border border-gray-200">
            <MessageSquare className="w-12 h-12 text-locus-yellow-warning mb-4" />
            <h3 className="text-xl font-semibold text-locus-text-primary mb-2">Laporan Komunitas Cepat</h3>
            <p className="text-locus-text-secondary text-center">
              Laporkan insiden dengan mudah dan bantu komunitas Anda tetap waspada.
            </p>
          </div>
          <div className="flex flex-col items-center p-6 bg-locus-background rounded-lg shadow-sm border border-gray-200">
            <ShieldCheck className="w-12 h-12 text-locus-red-danger mb-4" />
            <h3 className="text-xl font-semibold text-locus-text-primary mb-2">Peringatan Dini Hotspot</h3>
            <p className="text-locus-text-secondary text-center">
              Terima notifikasi proaktif tentang potensi area rawan di sekitar Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
