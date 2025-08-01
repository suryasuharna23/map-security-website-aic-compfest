"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Filter, Plus, MapPin, Navigation } from "lucide-react"
import { LocationComponent } from "@/components/location-component"
import { HeatmapLegend } from "@/components/heatmap-legend"
import { RecentIncidentsOverlay } from "@/components/recent-incidents-overlay"

interface MapScreenProps {
  reports: any[]
  onReportClick: () => void
}

export function MapScreen({ reports, onReportClick }: MapScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedMarker, setSelectedMarker] = useState<any>(null)
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)
  const [showIncidentCard, setShowIncidentCard] = useState(true)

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
            <Button variant="outline" size="sm" onClick={() => setShowIncidentCard(!showIncidentCard)}>
              <MapPin className="w-4 h-4 mr-2" />
              {showIncidentCard ? 'Sembunyikan' : 'Tampilkan'} Insiden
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
          {/* OpenStreetMap iframe - Alternative to Leaflet */}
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
                className="absolute rounded-full border-2 pointer-events-auto cursor-pointer"
                style={{
                  left: `${20 + (index * 12)}%`,
                  top: `${30 + (index * 8)}%`,
                  width: `${60 + (heatPoint.intensity * 80)}px`,
                  height: `${60 + (heatPoint.intensity * 80)}px`,
                  backgroundColor: heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6',
                  opacity: 0.1 + (heatPoint.intensity * 0.3),
                  borderColor: heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6',
                  borderOpacity: 0.6,
                  transform: 'translate(-50%, -50%)',
                }}
                onClick={() => setSelectedMarker({
                  type: 'Area Rawan',
                  description: `${heatPoint.incidents} insiden dalam 30 hari terakhir`,
                  location: `Tingkat bahaya: ${heatPoint.intensity > 0.7 ? 'Tinggi' : heatPoint.intensity > 0.5 ? 'Sedang' : 'Rendah'}`,
                  time: 'Area Rawan',
                  id: `heat-${index}`
                })}
              />
            ))}

            {/* User Location Marker */}
            {userLocation && (
              <div
                className="absolute w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg animate-pulse pointer-events-auto"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            )}

            {/* Incident Markers */}
            {filteredReports.map((report, index) => (
              <div
                key={report.id}
                className="absolute w-3 h-3 rounded-full border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform pointer-events-auto"
                style={{
                  left: `${Math.random() * 80 + 10}%`,
                  top: `${Math.random() * 60 + 20}%`,
                  backgroundColor: report.severity === 'high' ? '#ef4444' : report.severity === 'medium' ? '#f59e0b' : '#3b82f6',
                }}
                onClick={() => setSelectedMarker(report)}
              />
            ))}
          </div>

          {/* Selected Marker Popup */}
          {selectedMarker && (
            <Card className="absolute z-50 max-w-xs pointer-events-auto" style={{ left: '50%', top: '30%', transform: 'translateX(-50%)' }}>
              <CardContent className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm">{selectedMarker.type}</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedMarker(null)}
                    className="p-1 h-6 w-6"
                  >
                    ×
                  </Button>
                </div>
                <p className="text-xs text-gray-700 mb-1">{selectedMarker.description}</p>
                <p className="text-xs text-gray-500">
                  {selectedMarker.location} - {selectedMarker.time}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Location Component */}
          <LocationComponent onLocationUpdate={handleLocationUpdate} userLocation={userLocation} />
          
          {/* Insiden Terdekat Card - Overlaid on top of map */}
          {showIncidentCard && (
            <Card className="absolute top-16 left-4 w-96 max-w-[calc(100%-2rem)] max-h-[400px] incident-card-overlay bg-white/95 backdrop-blur-md shadow-2xl border-2 border-gray-300 z-50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-3xl">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg">🚨 Insiden Terdekat</h3>
                    <p className="text-blue-100 text-sm">Area sekitar Anda</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full font-medium">
                      {filteredReports.length} insiden
                    </span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setShowIncidentCard(false)}
                      className="h-8 w-8 p-0 text-white hover:bg-white/20 rounded-full"
                    >
                      ×
                    </Button>
                  </div>
                </div>
              </div>
              <CardContent className="p-0 bg-white">
                <div className="space-y-0 max-h-80 overflow-y-auto incident-scroll">
                  {filteredReports.slice(0, 6).map((report, index) => (
                    <div key={report.id} className="border-b border-gray-100 p-4 last:border-b-0 hover:bg-gray-50 transition-colors cursor-pointer group">
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <div className={`w-4 h-4 rounded-full mt-1 flex-shrink-0 shadow-lg ${
                            report.severity === 'high' ? 'bg-red-500 animate-pulse' : 
                            report.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                          }`} />
                          {report.severity === 'high' && (
                            <div className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-red-200 rounded-full animate-ping" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-gray-900 group-hover:text-blue-600 transition-colors">
                                {report.type}
                              </h4>
                              <p className="text-xs text-gray-600 mt-1 leading-relaxed line-clamp-2">
                                {report.description}
                              </p>
                            </div>
                            <div className="flex flex-col items-end ml-3">
                              <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
                                {report.time}
                              </span>
                              <span className={`text-xs px-2 py-0.5 rounded-full mt-1 font-medium ${
                                report.severity === 'high' ? 'bg-red-100 text-red-700' :
                                report.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                              }`}>
                                {report.severity === 'high' ? 'Tinggi' : report.severity === 'medium' ? 'Sedang' : 'Rendah'}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center mt-2 text-xs text-gray-500">
                            <MapPin className="w-3 h-3 mr-1 text-gray-400" />
                            <span className="truncate font-medium">{report.location}</span>
                            <span className="mx-2">•</span>
                            <span className="text-green-600 font-medium">
                              ~{Math.floor(Math.random() * 2 + 0.5)}km
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {filteredReports.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                        <MapPin className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-sm font-medium">Tidak ada insiden terdekat</p>
                      <p className="text-xs mt-1 text-gray-400">Area Anda saat ini aman</p>
                    </div>
                  )}
                  
                  {filteredReports.length > 6 && (
                    <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
                      <Button variant="outline" size="sm" className="text-xs text-blue-600 hover:text-blue-700 font-medium border-blue-200 hover:bg-blue-50">
                        Lihat {filteredReports.length - 6} insiden lainnya →
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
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
