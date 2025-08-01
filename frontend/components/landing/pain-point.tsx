import { Frown, MapPin, Clock } from "lucide-react"

export function PainPoint() {
  return (
    <section className="w-full py-20 bg-locus-background" id="masalah">
      <div className="container mx-auto px-6 md:px-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-locus-text-primary mb-4">
          Apakah Anda Merasakan Kecemasan Ini?
        </h2>
        <p className="text-lg text-locus-text-secondary max-w-3xl mx-auto mb-12">
          Keamanan adalah hak setiap warga. Namun, seringkali kita dihadapkan pada situasi yang menimbulkan
          kekhawatiran.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <Frown className="w-12 h-12 text-locus-red-danger mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-locus-text-primary mb-3">Cemas Saat Pulang Malam</h3>
            <p className="text-locus-text-secondary">
              Khawatir dengan keamanan jalanan saat harus pulang larut malam? Locus memberikan informasi real-time.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <MapPin className="w-12 h-12 text-locus-yellow-warning mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-locus-text-primary mb-3">Ragu Memilih Rute</h3>
            <p className="text-locus-text-secondary">
              Tidak yakin rute mana yang paling aman untuk dilalui? Locus membantu Anda merencanakan perjalanan.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <Clock className="w-12 h-12 text-locus-blue mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-locus-text-primary mb-3">Kurangnya Informasi Cepat</h3>
            <p className="text-locus-text-secondary">
              Sulit mendapatkan informasi insiden terkini di sekitar Anda? Locus menyediakan linimasa laporan.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
