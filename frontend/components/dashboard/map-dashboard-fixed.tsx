"use client"

import { useState, useEffect } from "react"
import { MapPin, Filter, Navigation, X, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

// Simple map component without external dependencies
function SimpleMapComponent({ reports, userLocation, onIncidentClick }: {
  reports: any[]
  userLocation: {lat: number, lng: number} | null
  onIncidentClick: (incident: any) => void
}) {
  const heatmapData = [
    { lat: -6.2088, lng: 106.8456, intensity: 0.8, incidents: 15 },
    { lat: -6.1944, lng: 106.8229, intensity: 0.6, incidents: 8 },
    { lat: -6.2297, lng: 106.8177, intensity: 0.9, incidents: 20 },
    { lat: -6.1764, lng: 106.8273, intensity: 0.4, incidents: 5 },
    { lat: -6.2383, lng: 106.8756, intensity: 0.7, incidents: 12 },
  ]

  return (
    <div className="relative h-full w-full bg-gradient-to-br from-green-50 to-blue-50">
      {/* Heatmap Circles */}
      {heatmapData.map((heatPoint, index) => (
        <div
          key={index}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${20 + (index * 12)}%`,
            top: `${30 + (index * 8)}%`,
            width: `${60 + (heatPoint.intensity * 80)}px`,
            height: `${60 + (heatPoint.intensity * 80)}px`,
            backgroundColor: heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6',
            opacity: 0.1 + (heatPoint.intensity * 0.3),
            border: `2px solid ${heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6'}`,
          }}
        />
      ))}

      {/* User Location */}
      {userLocation && (
        <div
          className="absolute w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      )}

      {/* Incident Markers */}
      {reports.map((report, index) => (
        <div
          key={report.id}
          className="absolute w-3 h-3 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform"
          style={{
            left: `${Math.random() * 80 + 10}%`,
            top: `${Math.random() * 60 + 20}%`,
            backgroundColor: report.severity === 'high' ? '#ef4444' : report.severity === 'medium' ? '#f59e0b' : '#3b82f6',
          }}
          onClick={() => onIncidentClick(report)}
        />
      ))}
    </div>
  )
}

interface MapDashboardProps {
  reports: any[]
}

export function MapDashboard({ reports }: MapDashboardProps) {
  const [selectedIncident, setSelectedIncident] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.error("Error getting location:", error)
          setUserLocation({ lat: -6.2088, lng: 106.8456 })
        }
      )
    } else {
      setUserLocation({ lat: -6.2088, lng: 106.8456 })
    }
  }, [])

  const handlePinClick = (report: any) => {
    setSelectedIncident(report)
  }

  const handleCloseIncidentDetails = () => {
    setSelectedIncident(null)
  }

  const handleSearch = () => {
    alert(`Mencari lokasi: ${searchQuery}`)
  }

  const handleMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          alert("Tidak dapat mengakses lokasi Anda")
        }
      )
    } else {
      alert("Geolocation tidak didukung oleh browser Anda")
    }
  }

  return (
    <div className="flex h-full bg-gray-50">
      {/* Left Sidebar - Incident List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Insiden Terkini</h2>
          <div className="flex space-x-2">
            <Input
              placeholder="Cari lokasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button variant="outline" size="sm" onClick={handleSearch}>
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-3">
            {reports.map((report) => (
              <Card 
                key={report.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handlePinClick(report)}
              >
                <CardContent className="p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: report.severity === 'high' ? '#ef4444' : report.severity === 'medium' ? '#f59e0b' : '#3b82f6'
                          }}
                        />
                        <h3 className="font-medium text-sm">{report.type}</h3>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">{report.location}</p>
                      <p className="text-xs text-gray-500">{report.time}</p>
                    </div>
                    <Badge 
                      variant={report.severity === 'high' ? 'destructive' : report.severity === 'medium' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {report.severity === 'high' ? 'Tinggi' : report.severity === 'medium' ? 'Sedang' : 'Rendah'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Map */}
      <div className="flex-1 relative">
        <SimpleMapComponent 
          reports={reports}
          userLocation={userLocation}
          onIncidentClick={handlePinClick}
        />

        {/* Map Controls */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="bg-white shadow-md" onClick={handleMyLocation}>
              <Navigation className="w-4 h-4 mr-2" />
              Lokasi Saya
            </Button>
          </div>
          <div className="text-sm text-gray-600 bg-white px-3 py-1 rounded-lg shadow-md">
            {reports.length} insiden aktif
          </div>
        </div>

        {/* Map Legend */}
        <Card className="absolute bottom-4 left-4 right-4 bg-white shadow-md">
          <CardContent className="p-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span>Tinggi</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <span>Sedang</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                  <span>Rendah</span>
                </div>
              </div>
              {userLocation && (
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span>Lokasi Anda</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Incident Details Modal */}
      {selectedIncident && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white shadow-lg relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 z-10 text-gray-500 hover:bg-gray-100"
              onClick={handleCloseIncidentDetails}
            >
              <X className="w-5 h-5" />
            </Button>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-500" />
                {selectedIncident.type}
              </CardTitle>
              <p className="text-sm text-gray-500 flex items-center">
                <Clock className="w-4 h-4 mr-1" /> {selectedIncident.time}
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-gray-900 text-base">
                <strong>Lokasi:</strong> {selectedIncident.location}
              </p>
              <p className="text-gray-900 text-sm">
                <strong>Deskripsi:</strong> {selectedIncident.description}
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-500">Tingkat Keparahan:</span>
                <Badge
                  variant={
                    selectedIncident.severity === "high"
                      ? "destructive"
                      : selectedIncident.severity === "medium"
                        ? "default"
                        : "secondary"
                  }
                >
                  {selectedIncident.severity === "high"
                    ? "Tinggi"
                    : selectedIncident.severity === "medium"
                      ? "Sedang"
                      : "Rendah"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
