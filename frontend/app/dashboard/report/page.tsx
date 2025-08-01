"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ReportFormContent } from "@/components/report-form-content"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar" // Import Sidebar components
import { AppSidebar } from "@/components/app-sidebar" // Import AppSidebar
import { HeadbarDashboard } from "@/components/dashboard/headbar-dashboard" // Import HeadbarDashboard
import { Footer } from "@/components/landing/footer" // Import Footer

export default function ReportPage() {
  const router = useRouter()
  const [selectedCity, setSelectedCity] = useState("Jakarta") // Add state for selected city

  const handleNewReportSubmit = (report: any) => {
    // In a real application, you would send this report to your backend API
    console.log("Laporan baru dikirim:", report)
    alert("Laporan Anda berhasil dikirim!")
    router.push("/dashboard?section=timeline") // Redirect to timeline after submission
  }

  // Dummy user and navigation handlers for this standalone page
  const currentUser = {
    name: "Pengguna Locus",
    email: "user@example.com",
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    window.location.href = "/"
  }

  const handleNavigate = (section: string) => {
    router.push(`/dashboard?section=${section}`)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <SidebarProvider>
        <AppSidebar
          activeSection="report" // Set active section for this page
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          user={currentUser}
        />
        <SidebarInset className="flex-1 flex flex-col overflow-x-hidden">
          <HeadbarDashboard
            onLogout={handleLogout}
            onNavigate={handleNavigate}
            activeSection="report" // Set active section for headbar
            selectedCity={selectedCity} // Pass selectedCity
            onCityChange={setSelectedCity} // Pass city change handler
          />
          <main className="flex-1 px-6 lg:px-8 py-6 lg:py-8">
            <div className="max-w-4xl mx-auto">
              {/* Header Section */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <Button variant="ghost" size="icon" onClick={() => router.back()} className="mr-3 hover:bg-blue-50">
                    <ArrowLeft className="w-5 h-5 text-blue-600" />
                    <span className="sr-only">Kembali</span>
                  </Button>
                  <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                      Buat Laporan Baru
                    </h1>
                    <p className="text-gray-600 mt-1">Laporkan insiden untuk membantu komunitas tetap aman</p>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <Card className="bg-white shadow-lg border-gray-200">
                <CardContent className="p-8">
                  <ReportFormContent onSubmit={handleNewReportSubmit} />
                </CardContent>
              </Card>
            </div>
          </main>
          <Footer />
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
