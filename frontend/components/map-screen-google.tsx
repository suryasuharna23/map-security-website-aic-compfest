"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Filter, Plus, MapPin, Navigation } from "lucide-react"
import { LocationComponent } from "@/components/location-component"
import { HeatmapLegend } from "@/components/heatmap-legend"
import { RecentIncidentsOverlay } from "@/components/recent-incidents-overlay"

// Declare global types for Google Maps
declare global {
  interface Window {
    google: any
  }
}

interface GoogleMapProps {
  reports: any[]
  userLocation: {lat: number, lng: number} | null
  heatmapData: {lat: number, lng: number, intensity: number, incidents: number}[]
}

// Google Maps component
function GoogleMapComponent({ reports, userLocation, heatmapData }: GoogleMapProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const [selectedMarker, setSelectedMarker] = useState<any>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Check if Google Maps script is already loaded
    if (window.google && window.google.maps) {
      setIsLoaded(true)
      return
    }

    // Load Google Maps script only if not already loaded
    const existingScript = document.querySelector('script[src*="maps.googleapis.com"]')
    if (existingScript) {
      // Script already exists, wait for it to load
      const checkGoogleMaps = setInterval(() => {
        if (window.google && window.google.maps) {
          setIsLoaded(true)
          clearInterval(checkGoogleMaps)
        }
      }, 100)
      return
    }

    // Create and load new script
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places`
    script.async = true
    script.defer = true
    script.onload = () => setIsLoaded(true)
    script.onerror = () => {
      console.error('Failed to load Google Maps script')
    }
    document.head.appendChild(script)

    // Cleanup function
    return () => {
      // Note: We don't remove the script as it might be used by other components
    }
  }, [])

  useEffect(() => {
    if (isLoaded && window.google && window.google.maps) {
      const mapElement = document.getElementById('google-map')
      if (!mapElement) return

      const defaultCenter = { lat: -6.2088, lng: 106.8456 }
      const center = userLocation || defaultCenter

      try {
        const mapInstance = new window.google.maps.Map(mapElement, {
          zoom: 12,
          center: center,
          mapTypeId: 'roadmap',
        })

        setMap(mapInstance)

        // Add heatmap circles
        heatmapData.forEach((heatPoint) => {
          const color = heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6'
          
          const circle = new window.google.maps.Circle({
            strokeColor: color,
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: color,
            fillOpacity: 0.1 + (heatPoint.intensity * 0.3),
            map: mapInstance,
            center: { lat: heatPoint.lat, lng: heatPoint.lng },
            radius: 500 + (heatPoint.intensity * 1000),
          })

          const infoWindow = new window.google.maps.InfoWindow({
            content: `
              <div style="padding: 8px;">
                <h3 style="font-weight: bold; font-size: 14px; margin-bottom: 4px;">Area Rawan</h3>
                <p style="font-size: 12px; color: #666; margin-bottom: 4px;">
                  ${heatPoint.incidents} insiden dalam 30 hari terakhir
                </p>
                <p style="font-size: 12px; color: #999;">
                  Tingkat bahaya: ${heatPoint.intensity > 0.7 ? 'Tinggi' : heatPoint.intensity > 0.5 ? 'Sedang' : 'Rendah'}
                </p>
              </div>
            `,
          })

          circle.addListener('click', () => {
            infoWindow.setPosition({ lat: heatPoint.lat, lng: heatPoint.lng })
            infoWindow.open(mapInstance)
          })
        })

        // Add user location marker
        if (userLocation) {
          const userMarker = new window.google.maps.Marker({
            position: userLocation,
            map: mapInstance,
            title: 'Lokasi Anda',
            icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: '#10b981',
              fillOpacity: 1,
              strokeColor: '#ffffff',
              strokeWeight: 2,
            },
          })

          const userInfoWindow = new window.google.maps.InfoWindow({
            content: `
              <div style="padding: 8px;">
                <h3 style="font-weight: bold; font-size: 14px;">📍 Lokasi Anda</h3>
                <p style="font-size: 12px; color: #666;">Posisi terkini</p>
              </div>
            `,
          })

          userMarker.addListener('click', () => {
            userInfoWindow.open(mapInstance, userMarker)
          })
        }

        // Add incident markers
        reports.forEach((report) => {
          const color = report.severity === 'high' ? '#ef4444' : report.severity === 'medium' ? '#f59e0b' : '#3b82f6'
          
          const marker = new window.google.maps.Marker({
            position: { lat: report.coordinates.lat, lng: report.coordinates.lng },
            map: mapInstance,
            title: report.type,
            icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 6,
              fillColor: color,
              fillOpacity: 1,
              strokeColor: '#ffffff',
              strokeWeight: 2,
            },
          })

          const infoWindow = new window.google.maps.InfoWindow({
            content: `
              <div style="padding: 8px;">
                <h3 style="font-weight: bold; font-size: 16px; margin-bottom: 4px;">${report.type}</h3>
                <p style="font-size: 14px; color: #374151; margin-bottom: 4px;">${report.description}</p>
                <p style="font-size: 12px; color: #6b7280;">
                  ${report.location} - ${report.time}
                </p>
              </div>
            `,
          })

          marker.addListener('click', () => {
            infoWindow.open(mapInstance, marker)
          })
        })
      } catch (error) {
        console.error('Error initializing Google Maps:', error)
      }
    }
  }, [isLoaded, userLocation, reports, heatmapData])

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Loading Google Maps...</p>
        </div>
      </div>
    )
  }

  return <div id="google-map" className="w-full h-full" />
}

interface MapScreenProps {
  reports: any[]
  onReportClick: () => void
}

export function MapScreen({ reports, onReportClick }: MapScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)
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
          <GoogleMapComponent 
            reports={filteredReports}
            userLocation={userLocation}
            heatmapData={heatmapData}
          />
          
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
