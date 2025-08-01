"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Filter, Plus, MapPin, Navigation } from "lucide-react"
import { LocationComponent } from "@/components/location-component"
import { HeatmapLegend } from "@/components/heatmap-legend"
import dynamic from 'next/dynamic'

// Dynamically import the map component to avoid SSR issues
const DynamicMap = dynamic(() => import('@/components/leaflet-map'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
        <p className="text-sm text-gray-600">Loading Map...</p>
      </div>
    </div>
  )
})

interface MapScreenProps {
  reports: any[]
  onReportClick: () => void
}

export function MapScreen({ reports, onReportClick }: MapScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)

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
          <DynamicMap 
            reports={filteredReports}
            userLocation={userLocation}
            heatmapData={heatmapData}
          />
          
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
