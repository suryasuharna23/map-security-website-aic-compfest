import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield } from "lucide-react"

export function Headbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-sm border-b border-gray-200 py-4 px-6 md:px-10 flex items-center justify-between shadow-sm">
      {/* Left: Logo and Name */}
      <Link
        href="/"
        className="flex items-center space-x-2 text-locus-text-primary hover:text-locus-blue transition-colors"
      >
        <Shield className="w-7 h-7 text-locus-blue" />
        <span className="text-2xl font-bold">Locus</span>
      </Link>

      {/* Center: Navigation Links */}
      <nav className="hidden md:flex space-x-8">
        <Link href="#fitur" className="text-locus-text-primary hover:text-locus-blue font-medium transition-colors">
          Fitur
        </Link>
        <Link href="#analitik" className="text-locus-text-primary hover:text-locus-blue font-medium transition-colors">
          Analitik
        </Link>
        <Link href="#komunitas" className="text-locus-text-primary hover:text-locus-blue font-medium transition-colors">
          Komunitas
        </Link>
        <Link
          href="/tentang-kami"
          className="text-locus-text-primary hover:text-locus-blue font-medium transition-colors"
        >
          Tentang Kami
        </Link>
      </nav>

      {/* Right: Action Buttons */}
      <div className="flex items-center space-x-4">
        <Link href="/auth">
          <Button variant="ghost" className="text-locus-text-primary hover:text-locus-blue">
            Login
          </Button>
        </Link>
        <Link href="/auth?tab=register">
          <Button className="bg-locus-blue hover:bg-locus-blue/90 text-white px-6 py-2 rounded-md font-semibold shadow-md">
            Daftar
          </Button>
        </Link>
      </div>
    </header>
  )
}
