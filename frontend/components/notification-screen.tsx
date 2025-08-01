import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, Shield, CheckCircle, AlertTriangle } from "lucide-react"

const notifications = [
  {
    id: "1",
    type: "warning",
    title: "Insiden Baru di Sekitar Anda",
    message: "Jambret dilaporkan di Jl. Sudirman, 500m dari lokasi Anda",
    time: "5 menit yang lalu",
    read: false,
  },
  {
    id: "2",
    type: "success",
    title: "Laporan Anda Diverifikasi",
    message: "Laporan kecelakaan di Jl. Thamrin telah diverifikasi oleh 3 pengguna",
    time: "1 jam yang lalu",
    read: false,
  },
  {
    id: "3",
    type: "info",
    title: "Zona Aman",
    message: "Anda memasuki zona dengan tingkat keamanan tinggi",
    time: "2 jam yang lalu",
    read: true,
  },
]

export function NotificationScreen() {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "info":
        return <Shield className="w-5 h-5 text-blue-600" />
      default:
        return <Bell className="w-5 h-5 text-gray-600" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "warning":
        return "bg-yellow-50 border-yellow-200"
      case "success":
        return "bg-green-50 border-green-200"
      case "info":
        return "bg-blue-50 border-blue-200"
      default:
        return "bg-gray-50 border-gray-200"
    }
  }

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-sm border-b p-4 z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Notifikasi</h1>
          <Badge variant="secondary">{notifications.filter((n) => !n.read).length} baru</Badge>
        </div>
      </div>

      {/* Notifications */}
      <div className="p-4 space-y-3">
        {notifications.map((notification) => (
          <Card
            key={notification.id}
            className={`cursor-pointer transition-all ${
              !notification.read ? "ring-2 ring-blue-100" : ""
            } ${getNotificationColor(notification.type)}`}
          >
            <CardHeader className="pb-2">
              <div className="flex items-start space-x-3">
                {getNotificationIcon(notification.type)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-sm">{notification.title}</h3>
                    {!notification.read && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-gray-700">{notification.message}</p>
            </CardContent>
          </Card>
        ))}

        {notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Belum Ada Notifikasi</h3>
            <p className="text-gray-600">Notifikasi akan muncul di sini</p>
          </div>
        )}
      </div>
    </div>
  )
}
