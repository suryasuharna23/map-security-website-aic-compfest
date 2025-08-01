"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  MapPin,
  Clock,
  AlertTriangle,
  MessageSquare,
  User,
  Star,
  Send,
  Info,
  ImageIcon,
  CheckCircle,
  Filter,
} from "lucide-react"

interface ReportTimelineProps {
  reports: any[]
}

export function ReportTimeline({ reports: initialReports }: ReportTimelineProps) {
  const [filters, setFilters] = useState({
    types: [] as string[],
    distance: "all",
    time: "all",
    source: "all",
  })
  const [commentText, setCommentText] = useState("")
  const [activeComments, setActiveComments] = useState<string | null>(null)
  const [reports, setReports] = useState(initialReports)

  const incidentTypes = [
    "Jambret",
    "Kecelakaan", 
    "Tawuran",
    "Pelecehan",
    "Pencurian",
    "Vandalisme",
    "Gangguan Umum",
    "Lainnya",
  ]
  const distances = ["all", "1km", "5km", "10km"]
  const times = ["all", "1h", "6h", "24h", "7d"]
  const sources = ["all", "berita", "warga"]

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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Aktif":
        return <Badge className="bg-red-500 text-white">Aktif</Badge>
      case "Selesai":
        return <Badge className="bg-green-500 text-white">Selesai</Badge>
      case "Menunggu Verifikasi":
        return <Badge className="bg-yellow-500 text-white">Menunggu Verifikasi</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getCredibilityColor = (score: number) => {
    if (score >= 4.0) return "text-green-600"
    if (score >= 2.5) return "text-yellow-600"
    return "text-red-600"
  }

  const handleFilterChange = (filterType: string, value: string | string[]) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }))
  }

  const filteredReports = reports.filter((report) => {
    // Filter by incident types
    if (filters.types.length > 0 && !filters.types.includes(report.type)) {
      return false
    }
    
    // Filter by source
    if (filters.source !== "all" && report.source !== filters.source) {
      return false
    }
    
    // Filter by distance (simulated - in real app you'd calculate actual distance)
    if (filters.distance !== "all") {
      // For demo purposes, we'll use a simple mock distance check
      const distanceValue = parseInt(filters.distance.replace('km', ''))
      const reportDistance = Math.random() * 15 // Mock distance in km
      if (reportDistance > distanceValue) {
        return false
      }
    }
    
    // Filter by time (simulated - in real app you'd check actual timestamps)
    if (filters.time !== "all") {
      const now = new Date()
      const reportTime = new Date(report.timestamp || now) // Use timestamp if available
      const timeDiff = now.getTime() - reportTime.getTime()
      
      switch (filters.time) {
        case "1h":
          if (timeDiff > 60 * 60 * 1000) return false
          break
        case "6h":
          if (timeDiff > 6 * 60 * 60 * 1000) return false
          break
        case "24h":
          if (timeDiff > 24 * 60 * 60 * 1000) return false
          break
        case "7d":
          if (timeDiff > 7 * 24 * 60 * 60 * 1000) return false
          break
      }
    }
    
    return true
  })

  const handleAddComment = (reportId: string) => {
    if (!commentText.trim()) return
    setReports((prevReports) =>
      prevReports.map((report) =>
        report.id === reportId
          ? {
              ...report,
              comments: [
                ...(report.comments || []),
                { id: Date.now().toString(), user: "Anda", text: commentText, time: "Baru saja" },
              ],
            }
          : report,
      ),
    )
    setCommentText("")
    setActiveComments(null)
  }

  const handleVerifyReport = (reportId: string) => {
    alert(`Laporan ${reportId} telah diverifikasi!`)
    setReports((prevReports) =>
      prevReports.map((report) =>
        report.id === reportId
          ? {
              ...report,
              status: "Selesai",
              credibility: Math.min(5.0, report.credibility + 0.5),
            }
          : report,
      ),
    )
  }

  return (
    <div className="h-full flex bg-gray-50">
      {/* Left Sidebar - Compact Filter Panel */}
      <div className="w-64 bg-white shadow-lg border-r border-gray-200 p-4 overflow-y-auto">
        {/* Filter Card */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          {/* Filter Header */}
          <div className="p-3 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-lg">
            <h2 className="text-sm font-bold text-white flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filter Laporan
            </h2>
          </div>

          {/* Filter Content */}
          <div className="p-3 space-y-3">
            {/* Jenis Insiden */}
            <div>
              <h4 className="font-medium text-gray-800 mb-2 flex items-center text-xs">
                <AlertTriangle className="w-3 h-3 mr-1 text-blue-600" />
                Jenis Insiden
              </h4>
              <div className="grid grid-cols-2 gap-1 text-xs">
                {incidentTypes.map((type) => (
                  <div key={type} className="flex items-center space-x-1">
                    <Checkbox
                      id={`type-${type}`}
                      checked={filters.types.includes(type)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          handleFilterChange("types", [...filters.types, type])
                        } else {
                          handleFilterChange("types", filters.types.filter((t) => t !== type))
                        }
                      }}
                      className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 h-3 w-3"
                    />
                    <label htmlFor={`type-${type}`} className="text-gray-700 leading-none cursor-pointer text-xs">
                      {type}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Jarak */}
            <div>
              <h4 className="font-medium text-gray-800 mb-2 flex items-center text-xs">
                <MapPin className="w-3 h-3 mr-1 text-blue-600" />
                Jarak
              </h4>
              <div className="grid grid-cols-2 gap-1 text-xs">
                {distances.map((distance) => (
                  <div key={distance} className="flex items-center space-x-1">
                    <Checkbox
                      id={`distance-${distance}`}
                      checked={filters.distance === distance}
                      onCheckedChange={() => handleFilterChange("distance", distance)}
                      className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 h-3 w-3"
                    />
                    <label htmlFor={`distance-${distance}`} className="text-gray-700 leading-none cursor-pointer text-xs">
                      {distance === "all" ? "Semua" : distance}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Waktu */}
            <div>
              <h4 className="font-medium text-gray-800 mb-2 flex items-center text-xs">
                <Clock className="w-3 h-3 mr-1 text-blue-600" />
                Waktu
              </h4>
              <div className="space-y-1">
                {times.map((time) => (
                  <div key={time} className="flex items-center space-x-1">
                    <Checkbox
                      id={`time-${time}`}
                      checked={filters.time === time}
                      onCheckedChange={() => handleFilterChange("time", time)}
                      className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 h-3 w-3"
                    />
                    <label htmlFor={`time-${time}`} className="text-xs text-gray-700 leading-none cursor-pointer">
                      {time === "all" ? "Semua Waktu" : 
                       time === "1h" ? "1 Jam" : 
                       time === "6h" ? "6 Jam" : 
                       time === "24h" ? "24 Jam" : "7 Hari"}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Sumber */}
            <div>
              <h4 className="font-medium text-gray-800 mb-2 flex items-center text-xs">
                <User className="w-3 h-3 mr-1 text-blue-600" />
                Sumber
              </h4>
              <div className="space-y-1">
                {sources.map((source) => (
                  <div key={source} className="flex items-center space-x-1">
                    <Checkbox
                      id={`source-${source}`}
                      checked={filters.source === source}
                      onCheckedChange={() => handleFilterChange("source", source)}
                      className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 h-3 w-3"
                    />
                    <label htmlFor={`source-${source}`} className="text-xs text-gray-700 leading-none cursor-pointer">
                      {source === "all" ? "Semua" : source === "berita" ? "Berita" : "Warga"}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Filter Stats */}
          <div className="p-3 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <div className="text-center">
              <p className="text-xs text-gray-600 mb-1">Total Laporan</p>
              <p className="text-lg font-bold text-blue-600">{filteredReports.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Content - Scrollable Incident List */}
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200 p-4">
          <h1 className="text-xl font-bold text-gray-800">Linimasa Laporan</h1>
          <p className="text-sm text-gray-600 mt-1">Pantau dan kelola laporan keamanan secara real-time</p>
        </div>

        {/* Incident List */}
        <div className="p-4 space-y-4">
          {filteredReports.length === 0 ? (
            <Card className="p-6 text-center">
              <div className="text-gray-400 mb-4">
                <AlertTriangle className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-600 mb-2">Tidak Ada Laporan</h3>
              <p className="text-gray-500">Tidak ada laporan yang sesuai dengan filter yang dipilih.</p>
            </Card>
          ) : (
            filteredReports.map((report) => (
              <Card key={report.id} className="bg-white border border-gray-200 hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    {/* Severity Indicator */}
                    <div className={`w-1 h-16 rounded-full flex-shrink-0 ${
                      report.severity === 'high' ? 'bg-red-500' : 
                      report.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    
                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg">{report.type}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {report.time}
                            </span>
                            <span className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {report.location}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge
                            variant={report.severity === "high" ? "destructive" : report.severity === "medium" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {report.severity === "high" ? "Tinggi" : report.severity === "medium" ? "Sedang" : "Rendah"}
                          </Badge>
                          {getStatusBadge(report.status)}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 text-sm mb-3 leading-relaxed">{report.description}</p>

                      {/* Photo Documentation */}
                      {(report.imageUrl || (report.images && report.images.length > 0)) && (
                        <div className="mb-3">
                          <div className="flex items-center mb-2">
                            <ImageIcon className="w-4 h-4 mr-1 text-blue-600" />
                            <span className="text-sm font-medium text-gray-700">Dokumentasi Foto</span>
                          </div>
                          {report.images && report.images.length > 0 ? (
                            <div className="flex space-x-2 overflow-x-auto">
                              {report.images.map((image: string, index: number) => (
                                <img
                                  key={index}
                                  src={image || "/placeholder.svg"}
                                  alt={`Dokumentasi ${index + 1}`}
                                  className="w-20 h-20 object-cover rounded-lg border border-gray-200 hover:scale-110 transition-transform duration-200 cursor-pointer flex-shrink-0"
                                  onClick={() => window.open(image, '_blank')}
                                />
                              ))}
                            </div>
                          ) : (
                            <img
                              src={report.imageUrl || "/placeholder.svg"}
                              alt="Dokumentasi insiden"
                              className="w-24 h-24 object-cover rounded-lg border border-gray-200 hover:scale-110 transition-transform duration-200 cursor-pointer"
                              onClick={() => window.open(report.imageUrl, '_blank')}
                            />
                          )}
                        </div>
                      )}

                      {/* Metadata */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <User className="w-3 h-3 text-gray-400" />
                            <span className="text-gray-600">
                              {report.source === "berita" ? "Berita" : "Laporan Warga"}
                            </span>
                          </div>
                          {report.source === "warga" && (
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 text-yellow-500" />
                              <span className={`font-medium ${getCredibilityColor(report.credibility)}`}>
                                {report.credibility.toFixed(1)}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500 flex items-center">
                            <MessageSquare className="w-3 h-3 mr-1" />
                            {report.comments?.length || 0} komentar
                          </span>
                          {report.status === "Menunggu Verifikasi" && (
                            <Button
                              onClick={() => handleVerifyReport(report.id)}
                              size="sm"
                              className="bg-green-600 hover:bg-green-700 text-white h-7 px-3 text-xs"
                            >
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verifikasi
                            </Button>
                          )}
                        </div>
                      </div>

                      {/* Comments Section */}
                      <div className="mt-4 pt-3 border-t border-gray-100">
                        <div className="space-y-2 max-h-32 overflow-y-auto mb-3">
                          {(report.comments?.length || 0) === 0 ? (
                            <p className="text-xs text-gray-500 text-center py-2">
                              Belum ada komentar
                            </p>
                          ) : (
                            report.comments?.map((comment: any) => (
                              <div key={comment.id} className="bg-gray-50 rounded-lg p-2">
                                <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                                  <span className="font-medium">{comment.user}</span>
                                  <span>{comment.time}</span>
                                </div>
                                <p className="text-sm text-gray-800">{comment.text}</p>
                              </div>
                            ))
                          )}
                        </div>
                        
                        <div className="flex space-x-2">
                          <Input
                            placeholder="Tambahkan komentar..."
                            value={activeComments === report.id ? commentText : ""}
                            onChange={(e) => {
                              setActiveComments(report.id)
                              setCommentText(e.target.value)
                            }}
                            onFocus={() => setActiveComments(report.id)}
                            className="flex-1 h-8 text-sm border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                          />
                          <Button
                            onClick={() => handleAddComment(report.id)}
                            disabled={!commentText.trim() || activeComments !== report.id}
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700 text-white h-8 px-3"
                          >
                            <Send className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}


