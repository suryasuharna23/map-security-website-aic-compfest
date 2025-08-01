import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ShieldCheck } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="w-full py-20 bg-locus-blue text-white">
      <div className="container mx-auto px-6 md:px-10 text-center">
        <ShieldCheck className="w-16 h-16 mx-auto mb-6 text-white" />
        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">Siap Merasa Lebih Aman di Kota Anda?</h2>
        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90">
          Bergabunglah dengan ribuan pengguna Locus lainnya dan jadikan keamanan prioritas utama Anda.
        </p>
        <Link href="/auth?tab=register">
          <Button className="bg-white text-locus-blue hover:bg-gray-100 px-10 py-4 text-xl rounded-lg font-bold shadow-xl transition-transform transform hover:-translate-y-2">
            Daftar Gratis Sekarang
          </Button>
        </Link>
      </div>
    </section>
  )
}
