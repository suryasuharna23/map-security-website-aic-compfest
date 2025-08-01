import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, AlertTriangle } from "lucide-react"

interface FeedScreenProps {
  reports: any[]
}

export function FeedScreen({ reports }: FeedScreenProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getSeverityIcon = (severity: string) => {
    return <AlertTriangle className="w-4 h-4" />
  }

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-sm border-b p-4 z-10">
        <h1 className="text-xl font-bold">Linimasa Laporan</h1>
        <p className="text-sm text-gray-600">Laporan terbaru di sekitar Anda</p>
      </div>

      {/* Feed Content */}
      <div className="p-4 space-y-4">
        {reports.map((report) => (
          <Card key={report.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  {getSeverityIcon(report.severity)}
                  <h3 className="font-semibold">{report.type}</h3>
                  <Badge variant={getSeverityColor(report.severity) as any}>
                    {report.severity === "high" ? "Tinggi" : report.severity === "medium" ? "Sedang" : "Rendah"}
                  </Badge>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  {report.time}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  {report.location}
                </div>
                <p className="text-sm">{report.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}

        {reports.length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Belum Ada Laporan</h3>
            <p className="text-gray-600">Laporan insiden akan muncul di sini</p>
          </div>
        )}
      </div>
    </div>
  )
}
