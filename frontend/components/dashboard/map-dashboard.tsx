"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Navigation, X } from "lucide-react"

interface MapDashboardProps {
  reports: any[]
}

export function MapDashboard({ reports }: MapDashboardProps) {
  const [selectedIncident, setSelectedIncident] = useState<any | null>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  // Heatmap data (simulated)
  const heatmapData = [
    { x: 45, y: 30, intensity: 0.8, color: { r: 255, g: 0, b: 0 } },
    { x: 60, y: 45, intensity: 0.6, color: { r: 255, g: 165, b: 0 } },
    { x: 30, y: 60, intensity: 0.4, color: { r: 255, g: 255, b: 0 } },
    { x: 75, y: 25, intensity: 0.7, color: { r: 255, g: 0, b: 0 } },
    { x: 20, y: 80, intensity: 0.5, color: { r: 255, g: 165, b: 0 } },
  ]

  const handleCloseIncidentDetails = () => {
    setSelectedIncident(null)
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
          console.error("Error getting location:", error)
          alert("Tidak dapat mengakses lokasi Anda")
        }
      )
    } else {
      alert("Geolocation tidak didukung oleh browser Anda")
    }
  }

  return (
    <div className="h-full bg-gray-50 relative">
      {/* Map Container */}
      <div className="h-full relative">
        {/* OpenStreetMap iframe */}
        <div className="absolute inset-0">
          <iframe
            width="100%"
            height="100%"
            src="https://www.openstreetmap.org/export/embed.html?bbox=106.7830%2C-6.2615%2C106.8756%2C-6.1618&layer=mapnik&marker=-6.2088%2C106.8456"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Overlay with heatmap visualization */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Heatmap Circles */}
          {heatmapData.map((heatPoint, index) => (
            <div
              key={index}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: `${heatPoint.x}%`,
                top: `${heatPoint.y}%`,
                width: `${heatPoint.intensity * 80}px`,
                height: `${heatPoint.intensity * 80}px`,
                backgroundColor: `rgba(${heatPoint.color.r}, ${heatPoint.color.g}, ${heatPoint.color.b}, 0.3)`,
                border: `2px solid rgba(${heatPoint.color.r}, ${heatPoint.color.g}, ${heatPoint.color.b}, 0.6)`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}

          {/* User Location Marker */}
          {userLocation && (
            <div
              className="absolute w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform pointer-events-auto"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => setSelectedIncident({
                type: 'Lokasi Anda',
                description: 'Posisi terkini',
                location: `Lat: ${userLocation.lat.toFixed(6)}, Lng: ${userLocation.lng.toFixed(6)}`,
                time: 'Sekarang',
                id: 'user-location',
                severity: 'low'
              })}
            />
          )}

          {/* Incident Markers */}
          {reports.map((report, index) => {
            // Create stable positions based on report ID hash
            const hash = report.id.toString().split('').reduce((a, b) => {
              a = ((a << 5) - a) + b.charCodeAt(0);
              return a & a;
            }, 0);
            const left = (Math.abs(hash) % 80) + 10;
            const top = (Math.abs(hash * 2) % 60) + 20;
            
            return (
              <div
                key={report.id}
                className="absolute w-3 h-3 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform pointer-events-auto"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  backgroundColor: report.severity === 'high' ? '#ef4444' : report.severity === 'medium' ? '#f59e0b' : '#3b82f6',
                  transform: 'translate(-50%, -50%)',
                }}
                onClick={() => setSelectedIncident(report)}
              />
            );
          })}
        </div>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2 pointer-events-auto">
          <Button
            variant="outline"
            size="sm"
            className="bg-white shadow-md"
            onClick={handleMyLocation}
          >
            <Navigation className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Incident Details Modal */}
      {selectedIncident && (
        <Card className="absolute bottom-4 left-4 right-4 max-w-md mx-auto bg-white shadow-lg z-50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{selectedIncident.type}</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCloseIncidentDetails}
                className="h-8 w-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Badge
                  variant={selectedIncident.severity === "high" ? "destructive" : selectedIncident.severity === "medium" ? "outline" : "secondary"}
                >
                  {selectedIncident.severity === "high" ? "Tinggi" : selectedIncident.severity === "medium" ? "Sedang" : "Rendah"}
                </Badge>
                <span className="text-sm text-gray-500 flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  {selectedIncident.time}
                </span>
              </div>
              <p className="text-sm text-gray-700">{selectedIncident.description}</p>
              <div className="flex items-center text-sm text-gray-500">
                <MapPin className="w-4 h-4 mr-1" />
                {selectedIncident.location}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}