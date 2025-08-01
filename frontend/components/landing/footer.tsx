import Link from "next/link"
import { Shield, Facebook, Twitter, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full bg-blue-800 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-blue-300 rounded-full blur-2xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-blue-200 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
      
      {/* Main Footer Content */}
      <div className="relative z-10 py-6 px-4 md:px-6">
        <div className="mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 max-w-7xl">
          {/* Brand Info */}
          <div className="flex flex-col items-start space-y-2">
            <Link href="/" className="flex items-center space-x-2 text-white group">
              <div className="p-1.5 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors">
                <Shield className="w-5 h-5 text-blue-200" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Locus</span>
            </Link>
            <p className="text-xs text-white">Platform keamanan komunitas terdepan untuk kota yang lebih aman.</p>
            <div className="flex space-x-2">
              <Link href="#" aria-label="Facebook" className="p-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="w-3 h-3 text-white hover:text-blue-200 transition-colors" />
              </Link>
              <Link href="#" aria-label="Twitter" className="p-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter className="w-3 h-3 text-white hover:text-blue-200 transition-colors" />
              </Link>
              <Link href="#" aria-label="Instagram" className="p-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram className="w-3 h-3 text-white hover:text-blue-200 transition-colors" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
              <div className="w-0.5 h-4 bg-blue-300 rounded-full mr-1.5"></div>
              Tautan Cepat
            </h3>
            <ul className="space-y-1">
              <li>
                <Link href="#fitur" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  Fitur
                </Link>
              </li>
              <li>
                <Link href="#analitik" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  Analitik
                </Link>
              </li>
              <li>
                <Link href="#komunitas" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  Komunitas
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
              <div className="w-0.5 h-4 bg-blue-300 rounded-full mr-1.5"></div>
              Dukungan
            </h3>
            <ul className="space-y-1">
              <li>
                <Link href="/faq" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/bantuan" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  Pusat Bantuan
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  Kontak Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
              <div className="w-0.5 h-4 bg-blue-300 rounded-full mr-1.5"></div>
              Legal
            </h3>
            <ul className="space-y-1">
              <li>
                <Link href="/kebijakan-privasi" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="/syarat-ketentuan" className="text-white hover:text-blue-200 transition-colors flex items-center group text-xs">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mr-2 group-hover:bg-white transition-colors"></div>
                  Syarat & Ketentuan
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 border-t border-blue-500/30 py-3 px-4 md:px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left text-xs text-white mb-2 md:mb-0">
            &copy; {new Date().getFullYear()} Locus. Semua Hak Dilindungi.
          </div>
          <div className="flex items-center space-x-3 text-xs text-white">
            <div className="flex items-center space-x-1">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
              <span>Sistem Aktif</span>
            </div>
            <div className="hidden md:block">•</div>
            <div>Made with ❤️ for safer communities</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
