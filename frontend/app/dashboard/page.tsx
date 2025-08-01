"use client"

import { useState } from "react"
import { HeadbarDashboard } from "@/components/dashboard/headbar-dashboard"
import { MapDashboard } from "@/components/dashboard/map-dashboard"
import { ReportTimeline } from "@/components/dashboard/report-timeline"
import { CheckRoute } from "@/components/dashboard/check-route"
import { AnalyticsInsights } from "@/components/dashboard/analytics-insights"
import { Chatbot } from "@/components/dashboard/chatbot"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, AlertTriangle } from "lucide-react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { SettingsScreen } from "@/components/settings-screen"
import { ProfileScreen } from "@/components/profile-screen"
import { Footer } from "@/components/landing/footer"
import Link from "next/link"

// Import dashboard cards
import { IncidentOverviewCard } from "@/components/dashboard/incident-overview-card"
import { IncidentStatusPieCard } from "@/components/dashboard/incident-status-pie-card"
import { VerificationRateDonutCard } from "@/components/dashboard/verification-rate-donut-card"

// Import new cards
import { HotspotWarningCard } from "@/components/dashboard/hotspot-warning-card"
import { AreaSecurityScoreOverviewCard } from "@/components/dashboard/area-security-score-overview-card" // Updated import
import { AreaSecurityScoreChartCard } from "@/components/dashboard/area-security-score-chart-card" // New import
import { CheckRouteOverviewCard } from "@/components/dashboard/check-route-overview-card"
import { UserLocationCard } from "@/components/dashboard/user-location-card"

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState("map")
  const [selectedCity, setSelectedCity] = useState("Jakarta") // New state for selected city
  const [searchTerm, setSearchTerm] = useState("")

  const [reports, setReports] = useState([
    {
      id: "1",
      type: "Jambret",
      location: "Jl. Sudirman No. 123",
      time: "5 menit yang lalu",
      description: "Penjambretan motor di depan ATM",
      severity: "high",
      coordinates: { lat: -6.2088, lng: 106.8456 }, // Jakarta Pusat
      source: "warga",
      credibility: 4.5,
      status: "Aktif",
      comments: [],
      imageUrl: "/placeholder.svg?height=150&width=280",
      images: [
        "/placeholder.svg?height=150&width=280",
        "/placeholder.svg?height=150&width=280&text=Foto2",
        "/placeholder.svg?height=150&width=280&text=Foto3"
      ],
      timestamp: Date.now() - 5 * 60 * 1000,
    },
    {
      id: "2",
      type: "Kecelakaan",
      location: "Jl. Thamrin No. 45",
      time: "15 menit yang lalu",
      description: "Kecelakaan motor vs mobil",
      severity: "medium",
      coordinates: { lat: -6.1944, lng: 106.8229 }, // Dekat Bundaran HI
      source: "berita",
      credibility: 5.0,
      status: "Selesai",
      comments: [],
      imageUrl: "/placeholder.svg?height=150&width=280",
      images: [
        "/placeholder.svg?height=150&width=280&text=Kecelakaan1",
        "/placeholder.svg?height=150&width=280&text=Kecelakaan2"
      ],
      timestamp: Date.now() - 15 * 60 * 1000,
    },
    {
      id: "3",
      type: "Tawuran",
      location: "Dekat Stasiun Kota",
      time: "30 menit yang lalu",
      description: "Tawuran antar kelompok remaja",
      severity: "high",
      coordinates: { lat: -6.1375, lng: 106.8133 }, // Jakarta Barat
      source: "warga",
      credibility: 3.8,
      status: "Aktif",
      comments: [], // Added comments array
      imageUrl: "/placeholder.svg?height=150&width=280", // Added image URL
      timestamp: Date.now() - 30 * 60 * 1000,
    },
    {
      id: "4",
      type: "Pencurian",
      location: "Area Pasar Baru",
      time: "1 jam yang lalu",
      description: "Pencurian di toko kelontong",
      severity: "medium",
      coordinates: { lat: -6.1692, lng: 106.831 }, // Jakarta Pusat
      source: "warga",
      credibility: 4.0,
      status: "Aktif",
      comments: [],
      imageUrl: "/placeholder.svg?height=150&width=280",
      images: [
        "/placeholder.svg?height=150&width=280&text=Pencurian1",
        "/placeholder.svg?height=150&width=280&text=Pencurian2",
        "/placeholder.svg?height=150&width=280&text=Pencurian3",
        "/placeholder.svg?height=150&width=280&text=Pencurian4"
      ],
      timestamp: Date.now() - 60 * 60 * 1000,
    },
    {
      id: "5",
      type: "Pelecehan",
      location: "Halte Bus TransJakarta",
      time: "2 jam yang lalu",
      description: "Pelecehan verbal di tempat umum",
      severity: "high",
      coordinates: { lat: -6.21, lng: 106.82 }, // Jakarta Selatan
      source: "warga",
      credibility: 3.5,
      status: "Menunggu Verifikasi",
      comments: [],
      imageUrl: "/placeholder.svg?height=150&width=280",
      timestamp: Date.now() - 2 * 60 * 60 * 1000,
    },
    {
      id: "6",
      type: "Vandalisme",
      location: "Taman Menteng",
      time: "3 jam yang lalu",
      description: "Coretan di dinding taman",
      severity: "low",
      coordinates: { lat: -6.197, lng: 106.828 }, // Jakarta Pusat
      source: "warga",
      credibility: 4.2,
      status: "Selesai",
      comments: [],
      imageUrl: "/placeholder.svg?height=150&width=280",
      timestamp: Date.now() - 3 * 60 * 60 * 1000,
    },
    {
      id: "7",
      type: "Gangguan Umum",
      location: "Dekat Monas",
      time: "4 jam yang lalu",
      description: "Kerumunan mencurigakan",
      severity: "low",
      coordinates: { lat: -6.1754, lng: 106.8272 }, // Jakarta Pusat
      source: "berita",
      credibility: 4.8,
      status: "Aktif",
      comments: [],
      imageUrl: "/placeholder.svg?height=150&width=280",
      timestamp: Date.now() - 4 * 60 * 60 * 1000,
    },
  ])

  // Filter reports based on search term
  const filteredReports = reports.filter(report => 
    report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleLogout = () => {
    localStorage.removeItem("user")
    window.location.href = "/"
  }

  const currentUser = {
    name: "Pengguna Locus",
    email: "user@example.com",
  }

  return (
    <div className="flex flex-col min-h-screen">
      <SidebarProvider>
        <AppSidebar
          activeSection={activeSection}
          onNavigate={setActiveSection}
          onLogout={handleLogout}
          user={currentUser}
        />
        <SidebarInset className="flex-1 flex flex-col overflow-hidden">
          <HeadbarDashboard
            onLogout={handleLogout}
            onNavigate={setActiveSection}
            activeSection={activeSection}
            selectedCity={selectedCity} // Pass selectedCity
            onCityChange={setSelectedCity} // Pass city change handler
          />
          <main className="flex-1 overflow-y-auto px-6 lg:px-8 py-6 lg:py-8">
            {activeSection === "map" && (
              // Changed grid to 3 columns for wider map
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Column 1: Overview Cards (lg:col-span-1) */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                  {/* Welcome Message */}
                  <div className="text-center lg:text-left">
                    <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
                      Halo, Selamat Datang Kembali Surya!
                    </h1>
                    <p className="text-gray-600 text-xs lg:text-sm">
                      Pantau keamanan di sekitar Anda dengan mudah
                    </p>
                  </div>
                  
                  <UserLocationCard />
                  <HotspotWarningCard selectedCity={selectedCity} />
                  <CheckRouteOverviewCard />
                  
                  {/* Insiden Terkini Card - Now moved here */}
                  <Card className="w-full">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <AlertTriangle className="h-5 w-5 text-blue-500" />
                          Insiden Terkini
                        </CardTitle>
                        <span className="text-sm text-gray-500">{reports.filter(r => r.status === "Aktif").length} Aktif</span>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="p-4">
                      <div className="flex space-x-2 mb-3">
                        <Input
                          type="text"
                          placeholder="Cari lokasi..."
                          className="flex-1"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Button size="sm">
                          Cari
                        </Button>
                      </div>
                      
                      {/* Incident List */}
                      <div className="h-80 overflow-y-auto space-y-2">
                        {filteredReports.slice(0, 10).map((report) => (
                          <div
                            key={report.id}
                            className="p-3 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <Badge
                                    variant={report.severity === "high" ? "destructive" : report.severity === "medium" ? "outline" : "secondary"}
                                    className="text-xs"
                                  >
                                    {report.severity === "high" ? "Tinggi" : report.severity === "medium" ? "Sedang" : "Rendah"}
                                  </Badge>
                                  <span className="text-xs text-gray-500">{report.time}</span>
                                </div>
                                <h4 className="font-medium text-sm text-gray-900 mb-1">{report.type}</h4>
                                <p className="text-xs text-gray-600 mb-1">{report.description}</p>
                                <div className="flex items-center text-xs text-gray-500">
                                  <Search className="w-3 h-3 mr-1" />
                                  {report.location}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Column 2-3: Map with Floating Incident Card (lg:col-span-2) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                  <Card className="h-[650px] bg-white shadow-md border border-gray-200 overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-xl">Peta Keamanan Interaktif</CardTitle>
                      <Link href="/dashboard/report">
                        <Button className="bg-locus-blue hover:bg-locus-blue/90">
                          <Plus className="w-4 h-4 mr-2" /> Buat Laporan
                        </Button>
                      </Link>
                    </CardHeader>
                    
                    <CardContent className="h-[calc(100%-80px)] p-0 relative">
                      <MapDashboard reports={reports} />
                      
                      {/* Floating Cards: Ringkasan Insiden & Skor Keamanan Wilayah */}
                      <div className="absolute top-4 left-4 space-y-3 z-10">
                        {/* Ringkasan Insiden Card */}
                        <Card className="w-64 bg-white/95 backdrop-blur-sm shadow-lg border border-gray-200">
                          <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-base text-gray-800">
                              <AlertTriangle className="h-4 w-4 text-red-500" />
                              Ringkasan Insiden
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 pt-0">
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">Total Insiden</span>
                                <span className="text-sm font-bold text-gray-800">{reports.length}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">Aktif</span>
                                <span className="text-sm font-bold text-red-600">{reports.filter(r => r.status === "Aktif").length}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">Tingkat Tinggi</span>
                                <span className="text-sm font-bold text-orange-600">{reports.filter(r => r.severity === "high").length}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">Selesai</span>
                                <span className="text-sm font-bold text-green-600">{reports.filter(r => r.status === "Selesai").length}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Skor Keamanan Wilayah Card */}
                        <Card className="w-64 bg-white/95 backdrop-blur-sm shadow-lg border border-gray-200">
                          <CardHeader className="pb-2">
                            <CardTitle className="flex items-center gap-2 text-base text-gray-800">
                              <AlertTriangle className="h-4 w-4 text-blue-500" />
                              Skor Keamanan Wilayah
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="p-4 pt-0">
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">Skor Saat Ini</span>
                                <span className="text-lg font-bold text-blue-600">7.2</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '72%' }}></div>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">Status</span>
                                <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                                  Cukup Aman
                                </Badge>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">Perubahan</span>
                                <span className="text-xs font-medium text-green-600">+0.3 minggu ini</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        {/* Legenda Warna Jenis Insiden */}
                        <Card className="w-64 bg-white/95 backdrop-blur-sm shadow-lg border border-gray-200">
                          <CardContent className="p-4">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                  <span className="text-xs text-gray-600">Kriminalitas</span>
                                </div>
                                <span className="text-xs text-gray-500">{reports.filter(r => r.type === "Jambret" || r.type === "Pencurian").length}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                                  <span className="text-xs text-gray-600">Kekerasan</span>
                                </div>
                                <span className="text-xs text-gray-500">{reports.filter(r => r.type === "Kekerasan" || r.type === "Pelecehan").length}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                  <span className="text-xs text-gray-600">Vandalisme</span>
                                </div>
                                <span className="text-xs text-gray-500">{reports.filter(r => r.type === "Vandalisme").length}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                  <span className="text-xs text-gray-600">Gangguan Umum</span>
                                </div>
                                <span className="text-xs text-gray-500">{reports.filter(r => r.type === "Gangguan Umum").length}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CardContent>
                  </Card>
                  {/* Grouping the three chart cards below the map */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <AreaSecurityScoreChartCard selectedCity={selectedCity} />
                    </div>
                    <div className="space-y-4">
                      <IncidentStatusPieCard reports={reports} />
                      <VerificationRateDonutCard reports={reports} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeSection === "timeline" && <ReportTimeline reports={reports} />}
            {activeSection === "route" && <CheckRoute />}
            {activeSection === "analytics" && <AnalyticsInsights />}
            {activeSection === "chatbot" && <Chatbot />}
            {activeSection === "settings" && <SettingsScreen onLogout={handleLogout} />}
            {activeSection === "profile" && <ProfileScreen user={currentUser} reports={reports} />}
          </main>
          <Footer />
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
