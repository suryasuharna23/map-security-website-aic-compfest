"use client"

import { useState } from "react"
import { SimpleMapScreen } from "@/components/simple-map-screen"
import { FeedScreen } from "@/components/feed-screen"
import { NotificationScreen } from "@/components/notification-screen"
import { ProfileScreen } from "@/components/profile-screen"
import { SettingsScreen } from "@/components/settings-screen"
import { ReportModal } from "@/components/report-modal"
import { PanicButton } from "@/components/panic-button"
import { BottomNavigation } from "@/components/bottom-navigation"

interface MainAppProps {
  user: any
  onLogout: () => void
}

export function MainApp({ user, onLogout }: MainAppProps) {
  const [currentScreen, setCurrentScreen] = useState<"map" | "feed" | "notifications" | "profile" | "settings">("map")
  const [showReportModal, setShowReportModal] = useState(false)
  const [reports, setReports] = useState([
    {
      id: "1",
      type: "Jambret",
      location: "Jl. Sudirman No. 123",
      time: "5 menit yang lalu",
      description: "Penjambretan motor di depan ATM",
      severity: "high",
      coordinates: { lat: -6.2088, lng: 106.8456 },
    },
    {
      id: "2",
      type: "Kecelakaan",
      location: "Jl. Thamrin No. 45",
      time: "15 menit yang lalu",
      description: "Kecelakaan motor vs mobil",
      severity: "medium",
      coordinates: { lat: -6.1944, lng: 106.8229 },
    },
  ])

  const handleNewReport = (report: any) => {
    const newReport = {
      ...report,
      id: Date.now().toString(),
      time: "Baru saja",
    }
    setReports([newReport, ...reports])
    setShowReportModal(false)
  }

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case "map":
        return <SimpleMapScreen reports={reports} onReportClick={() => setShowReportModal(true)} />
      case "feed":
        return <FeedScreen reports={reports} />
      case "notifications":
        return <NotificationScreen />
      case "profile":
        return <ProfileScreen user={user} reports={reports} />
      case "settings":
        return <SettingsScreen onLogout={onLogout} />
      default:
        return <SimpleMapScreen reports={reports} onReportClick={() => setShowReportModal(true)} />
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <div className="flex-1 overflow-hidden">{renderCurrentScreen()}</div>

      <BottomNavigation
        currentScreen={currentScreen}
        onScreenChange={setCurrentScreen}
        onReportClick={() => setShowReportModal(true)}
      />

      <PanicButton user={user} />

      {showReportModal && <ReportModal onClose={() => setShowReportModal(false)} onSubmit={handleNewReport} />}
    </div>
  )
}
