"use client"

import { Button } from "@/components/ui/button"
import { Search, Bell, User, LogOut } from "lucide-react"
import { Input } from "@/components/ui/input"
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select" // Import Select components

interface HeadbarDashboardProps {
  onLogout: () => void
  onNavigate: (section: string) => void
  activeSection: string
  selectedCity: string // New prop
  onCityChange: (city: string) => void // New prop
}

export function HeadbarDashboard({
  onLogout,
  onNavigate,
  activeSection,
  selectedCity,
  onCityChange,
}: HeadbarDashboardProps) {
  const { state } = useSidebar()
  const cities = ["Jakarta", "Surabaya", "Bandung", "Medan", "Semarang"] // Example cities

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm",
        "flex-none flex items-center justify-between py-4 px-6 md:px-10",
        "transition-all duration-200 ease-in-out",
      )}
    >
      {/* Left: Sidebar Trigger and City Select */}
      <div className="flex items-center space-x-4">
        <SidebarTrigger className="-ml-1" />
        {activeSection === "map" && ( // Only show city select on map page
          <Select value={selectedCity} onValueChange={onCityChange}>
            <SelectTrigger className="w-[150px] border-gray-300 focus:border-locus-blue focus:ring-locus-blue">
              <SelectValue placeholder="Pilih Kota" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-md mx-auto relative">
        <Input
          type="text"
          placeholder="Cari di dashboard..."
          className="w-full pl-10 pr-4 py-2 rounded-md shadow-sm bg-gray-100 border border-gray-200 focus:border-locus-blue focus:ring-locus-blue"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-locus-text-secondary" />
      </div>

      {/* Right: Notifications, Profile, Logout Button */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "text-locus-text-primary hover:bg-gray-100",
            activeSection === "notifications" && "text-locus-blue bg-gray-100",
          )}
          onClick={() => onNavigate("notifications")}
        >
          <Bell className="w-5 h-5" />
          <span className="sr-only">Notifikasi</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "text-locus-text-primary hover:bg-gray-100",
            activeSection === "profile" && "text-locus-blue bg-gray-100",
          )}
          onClick={() => onNavigate("profile")}
        >
          <User className="w-5 h-5" />
          <span className="sr-only">Profil</span>
        </Button>
        <Button
          onClick={onLogout}
          variant="outline"
          className="border-locus-red-danger text-locus-red-danger hover:bg-locus-red-danger/10 bg-transparent"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Keluar
        </Button>
      </div>
    </header>
  )
}
