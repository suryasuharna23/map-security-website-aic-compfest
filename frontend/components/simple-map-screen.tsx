"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Filter, Plus, MapPin, Navigation, X } from "lucide-react"
import { LocationComponent } from "@/components/location-component"
import { HeatmapLegend } from "@/components/heatmap-legend"

interface MapScreenProps {
  reports: any[]
  onReportClick: () => void
}

export function SimpleMapScreen({ reports, onReportClick }: MapScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)
  const [selectedMarker, setSelectedMarker] = useState<any>(null)

  // Heatmap data - area dengan tingkat kejadian tinggi
  const heatmapData = [
    { lat: -6.2088, lng: 106.8456, intensity: 0.8, incidents: 15 }, // Jakarta Pusat
    { lat: -6.1944, lng: 106.8229, intensity: 0.6, incidents: 8 },  // Menteng
    { lat: -6.2297, lng: 106.8177, intensity: 0.9, incidents: 20 }, // Tanah Abang
    { lat: -6.1764, lng: 106.8273, intensity: 0.4, incidents: 5 },  // Kelapa Gading
    { lat: -6.2383, lng: 106.8756, intensity: 0.7, incidents: 12 }, // Cikini
    { lat: -6.1618, lng: 106.7830, intensity: 0.5, incidents: 7 },  // Grogol
    { lat: -6.2615, lng: 106.7810, intensity: 0.6, incidents: 9 },  // Kebayoran
  ]

  const filteredReports = reports.filter((report) => {
    if (selectedFilter === "all") return true
    return report.type.toLowerCase().includes(selectedFilter.toLowerCase())
  })

  const handleLocationUpdate = (location: { lat: number; lng: number }) => {
    setUserLocation(location)
  }

  return (
    <div className="relative h-full">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-white/90 backdrop-blur-sm border-b p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Peta Keamanan</h1>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {showFilters && (
          <div className="mt-3 flex space-x-2 overflow-x-auto">
            {["all", "jambret", "kecelakaan", "tawuran"].map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(filter)}
                className="whitespace-nowrap"
              >
                {filter === "all" ? "Semua" : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Map Area */}
      <div className="h-full pt-20 pb-4">
        <div className="relative h-full mx-4 bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Stylized Map Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50">
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full bg-gray-200 bg-opacity-30"></div>
            </div>
            {/* Grid pattern for map-like appearance */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px'
              }}
            />
            
            {/* Simulated roads/streets */}
            <div className="absolute inset-0">
              <div className="absolute top-1/3 left-0 right-0 h-1 bg-gray-300 opacity-50"></div>
              <div className="absolute top-2/3 left-0 right-0 h-1 bg-gray-300 opacity-50"></div>
              <div className="absolute left-1/4 top-0 bottom-0 w-1 bg-gray-300 opacity-50"></div>
              <div className="absolute left-3/4 top-0 bottom-0 w-1 bg-gray-300 opacity-50"></div>
            </div>
          </div>

          {/* Heatmap Circles */}
          {heatmapData.map((heatPoint, index) => (
            <div
              key={index}
              className="absolute rounded-full pointer-events-auto cursor-pointer hover:opacity-80 transition-opacity"
              style={{
                left: `${20 + (index * 12)}%`,
                top: `${30 + (index * 8)}%`,
                width: `${60 + (heatPoint.intensity * 80)}px`,
                height: `${60 + (heatPoint.intensity * 80)}px`,
                backgroundColor: heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6',
                opacity: 0.1 + (heatPoint.intensity * 0.3),
                border: `2px solid ${heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6'}`,
                borderOpacity: 0.6,
              }}
              onClick={() => setSelectedMarker({
                type: 'heatmap',
                data: heatPoint,
                position: { x: `${20 + (index * 12)}%`, y: `${30 + (index * 8)}%` }
              })}
            />
          ))}

          {/* User Location Marker */}
          {userLocation && (
            <div
              className="absolute w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse cursor-pointer"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => setSelectedMarker({
                type: 'user',
                data: { title: 'Lokasi Anda', description: 'Posisi terkini' },
                position: { x: '50%', y: '50%' }
              })}
            />
          )}

          {/* Incident Markers */}
          {filteredReports.map((report, index) => (
            <div
              key={report.id}
              className="absolute w-3 h-3 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform"
              style={{
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 60 + 20}%`,
                backgroundColor: report.severity === 'high' ? '#ef4444' : report.severity === 'medium' ? '#f59e0b' : '#3b82f6',
              }}
              onClick={() => setSelectedMarker({
                type: 'incident',
                data: report,
                position: { x: `${Math.random() * 80 + 10}%`, y: `${Math.random() * 60 + 20}%` }
              })}
            />
          ))}

          {/* Selected Marker Popup */}
          {selectedMarker && (
            <Card 
              className="absolute z-50 max-w-xs"
              style={{ 
                left: selectedMarker.position.x, 
                top: selectedMarker.position.y,
                transform: 'translate(-50%, -100%)'
              }}
            >
              <CardContent className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm">
                    {selectedMarker.type === 'heatmap' ? 'Area Rawan' : 
                     selectedMarker.type === 'user' ? '📍 Lokasi Anda' : 
                     selectedMarker.data.type}
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedMarker(null)}
                    className="p-1 h-6 w-6"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
                {selectedMarker.type === 'heatmap' && (
                  <div>
                    <p className="text-xs text-gray-600 mb-1">
                      {selectedMarker.data.incidents} insiden dalam 30 hari terakhir
                    </p>
                    <p className="text-xs text-gray-500">
                      Tingkat bahaya: {selectedMarker.data.intensity > 0.7 ? 'Tinggi' : selectedMarker.data.intensity > 0.5 ? 'Sedang' : 'Rendah'}
                    </p>
                  </div>
                )}
                {selectedMarker.type === 'user' && (
                  <p className="text-xs text-gray-600">{selectedMarker.data.description}</p>
                )}
                {selectedMarker.type === 'incident' && (
                  <div>
                    <p className="text-xs text-gray-700 mb-1">{selectedMarker.data.description}</p>
                    <p className="text-xs text-gray-500">
                      {selectedMarker.data.location} - {selectedMarker.data.time}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Location Component */}
          <LocationComponent onLocationUpdate={handleLocationUpdate} userLocation={userLocation} />
        </div>
      </div>

      {/* Heatmap Legend */}
      <HeatmapLegend heatmapData={heatmapData} incidentCount={filteredReports.length} />

      {/* Floating Action Button */}
      <Button onClick={onReportClick} className="absolute bottom-24 right-4 w-14 h-14 rounded-full shadow-lg" size="lg">
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  )
}
