import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Star, FileText, Phone, Settings, Shield } from "lucide-react"

interface ProfileScreenProps {
  user: any
  reports: any[]
}

export function ProfileScreen({ user, reports }: ProfileScreenProps) {
  const userReports = reports.filter((report) => report.userId === user.id)

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-sm border-b p-4 z-10">
        <h1 className="text-xl font-bold">Profil</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* User Info */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback>
                  <User className="w-8 h-8" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-gray-600">{user.phone || user.email}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium">Reputasi: {user.reputation}</span>
                  <Badge variant="secondary">Pelapor Terpercaya</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <FileText className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{reports.length}</div>
              <div className="text-sm text-gray-600">Total Laporan</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">95%</div>
              <div className="text-sm text-gray-600">Akurasi</div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Riwayat Laporan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {reports.slice(0, 3).map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-sm">{report.type}</div>
                  <div className="text-xs text-gray-600">{report.location}</div>
                </div>
                <div className="text-xs text-gray-500">{report.time}</div>
              </div>
            ))}
            {reports.length === 0 && <p className="text-center text-gray-500 py-4">Belum ada laporan</p>}
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              Kontak Darurat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-sm">Keluarga</div>
                  <div className="text-xs text-gray-600">+62 812-3456-7890</div>
                </div>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                + Tambah Kontak Darurat
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Settings Button */}
        <Button variant="outline" className="w-full flex items-center justify-center space-x-2 bg-transparent">
          <Settings className="w-4 h-4" />
          <span>Pengaturan</span>
        </Button>
      </div>
    </div>
  )
}
