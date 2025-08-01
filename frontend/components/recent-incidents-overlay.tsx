"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, ChevronDown, ChevronUp, MapPin, Clock } from "lucide-react"

interface RecentIncidentsOverlayProps {
  reports: any[]
}

export function RecentIncidentsOverlay({ reports }: RecentIncidentsOverlayProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  const recentReports = reports.slice(0, 5) // Tampilkan 5 insiden terbaru

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-red-500 text-white"
      case "medium": return "bg-yellow-500 text-white"
      case "low": return "bg-blue-500 text-white"
      default: return "bg-gray-500 text-white"
    }
  }

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case "high": return "Tinggi"
      case "medium": return "Sedang"
      case "low": return "Rendah"
      default: return "Tidak Diketahui"
    }
  }

  return (
    <Card className="w-80 bg-white/95 backdrop-blur-sm shadow-lg border z-50 max-h-96 overflow-hidden hover:shadow-xl transition-shadow duration-200">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Insiden Terkini</CardTitle>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsVisible(false)}
              className="p-1"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {isExpanded && (
        <CardContent className="p-3 max-h-80 overflow-y-auto">
          <div className="space-y-3">
            {recentReports.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">
                Tidak ada insiden terkini
              </p>
            ) : (
              recentReports.map((report) => (
                <div
                  key={report.id}
                  className="border rounded-lg p-3 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm">{report.type}</h4>
                    <Badge className={`text-xs ${getSeverityColor(report.severity)}`}>
                      {getSeverityText(report.severity)}
                    </Badge>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center text-xs text-gray-600">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span>{report.location}</span>
                    </div>
                    
                    <div className="flex items-center text-xs text-gray-600">
                      <Clock className="w-3 h-3 mr-1" />
                      <span>{report.time}</span>
                    </div>
                    
                    {report.description && (
                      <p className="text-xs text-gray-700 mt-1 line-clamp-2">
                        {report.description}
                      </p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
          
          {recentReports.length > 0 && (
            <div className="mt-3 pt-2 border-t">
              <p className="text-xs text-gray-500 text-center">
                {reports.length} total insiden • {recentReports.length} ditampilkan
              </p>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  )
}
