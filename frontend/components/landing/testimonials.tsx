import { Quote } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Testimonials() {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Pekerja Kantoran",
      quote:
        "Locus mengubah cara saya bepergian. Sekarang saya selalu merasa aman, bahkan saat pulang larut malam. Fitur rute amannya sangat membantu!",
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Siti Aminah",
      role: "Mahasiswi",
      quote:
        "Sebagai mahasiswi, keamanan adalah prioritas. Locus memberikan informasi yang saya butuhkan untuk menghindari area rawan dan merasa lebih tenang.",
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Pak Herman",
      role: "Orang Tua",
      quote:
        "Saya bisa memantau keamanan anak-anak saya saat mereka beraktivitas di luar. Laporan komunitasnya juga sangat cepat dan akurat. Locus memang solusi terbaik!",
      avatar: "/placeholder.svg?height=60&width=60",
    },
  ]

  return (
    <section className="w-full py-20 bg-white" id="komunitas">
      <div className="container mx-auto px-6 md:px-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-locus-text-primary mb-4">Apa Kata Pengguna Kami?</h2>
        <p className="text-lg text-locus-text-secondary max-w-3xl mx-auto mb-12">
          Dengarkan pengalaman nyata dari mereka yang telah merasakan manfaat Locus.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-locus-background p-6 rounded-lg shadow-md border border-gray-200 flex flex-col items-center text-center"
            >
              <Quote className="w-8 h-8 text-locus-blue mb-4" />
              <p className="text-locus-text-primary text-lg italic mb-6">"{testimonial.quote}"</p>
              <Avatar className="w-16 h-16 mb-3">
                <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                <AvatarFallback>
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <h4 className="font-semibold text-locus-text-primary">{testimonial.name}</h4>
              <p className="text-sm text-locus-text-secondary">{testimonial.role}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
