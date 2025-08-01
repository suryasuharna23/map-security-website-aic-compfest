"use client"

import { Button } from "@/components/ui/button"
import { MapPin, List, Plus, Bell, User } from "lucide-react"
import Link from "next/link" // Import Link

interface BottomNavigationProps {
  currentScreen: string
  onScreenChange: (screen: "map" | "feed" | "notifications" | "profile") => void
  onReportClick: () => void // This prop will now be unused for the special button
}

export function BottomNavigation({ currentScreen, onScreenChange, onReportClick }: BottomNavigationProps) {
  const navItems = [
    { id: "map", icon: MapPin, label: "Peta" },
    { id: "feed", icon: List, label: "Feed" },
    { id: "report", icon: Plus, label: "Lapor", isSpecial: true, href: "/dashboard/report" }, // Added href
    { id: "notifications", icon: Bell, label: "Notifikasi" },
    { id: "profile", icon: User, label: "Profil" },
  ]

  return (
    <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const IconComponent = item.icon
          const isActive = currentScreen === item.id

          if (item.isSpecial) {
            return (
              <Link key={item.id} href={item.href || "#"} passHref>
                <Button className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg" size="sm">
                  <IconComponent className="w-5 h-5 text-white" />
                </Button>
              </Link>
            )
          }

          return (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => onScreenChange(item.id as any)}
              className={`flex flex-col items-center space-y-1 h-auto py-2 px-3 ${
                isActive ? "text-blue-600" : "text-gray-600"
              }`}
            >
              <IconComponent className={`w-5 h-5 ${isActive ? "text-blue-600" : "text-gray-600"}`} />
              <span className="text-xs">{item.label}</span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
