"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Navigation, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function UserLocationCard() {
  const [location, setLocation] = useState<{
    address: string
    city: string
    coordinates: { lat: number; lng: number } | null
  } | null>(null)
  const [loading, setLoading] = useState(false)

  const handleViewLocation = () => {
    if (location && location.coordinates) {
      // Open Google Maps with the coordinates
      const { lat, lng } = location.coordinates
      const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`
      window.open(mapsUrl, '_blank')
    }
  }

  // Simulate getting user location
  const getCurrentLocation = () => {
    setLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      // Mock location data
      const mockLocations = [
        { address: "Jl. Sudirman No. 123", city: "Jakarta Pusat" },
        { address: "Jl. Malioboro No. 45", city: "Yogyakarta" },
        { address: "Jl. Braga No. 67", city: "Bandung" },
        { address: "Jl. Tunjungan No. 89", city: "Surabaya" },
        { address: "Jl. Pahlawan No. 12", city: "Medan" },
      ]
      
      const randomLocation = mockLocations[Math.floor(Math.random() * mockLocations.length)]
      
      setLocation({
        address: randomLocation.address,
        city: randomLocation.city,
        coordinates: { lat: -6.2088, lng: 106.8456 }
      })
      setLoading(false)
    }, 1500)
  }

  // Auto-detect location on component mount
  useEffect(() => {
    getCurrentLocation()
  }, [])

  return (
    <Card className="w-full bg-blue-500 border-blue-600">
      <CardHeader className="pb-0">
        <CardTitle className="flex items-center gap-2 text-sm">
          <div className="bg-white/20 p-1 rounded-full">
            <MapPin className="h-3 w-3 text-white" />
          </div>
          <span className="text-white">Lokasi Saya</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3 pt-1">
        {loading ? (
          <div className="flex items-center justify-center py-1">
            <Loader2 className="h-4 w-4 animate-spin text-white" />
            <span className="ml-2 text-xs text-white/90">Mendeteksi lokasi...</span>
          </div>
        ) : location ? (
          <div className="space-y-1">
            <div className="flex items-start gap-2">
              <Navigation className="h-3 w-3 text-white/90 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-medium text-white">{location.address}</p>
                <p className="text-xs text-white/80">{location.city}</p>
              </div>
              <Button
                onClick={handleViewLocation}
                variant="secondary"
                size="sm"
                className="bg-white text-blue-600 hover:bg-gray-100 text-xs h-6 px-2 font-medium border-0"
              >
                Lihat Lokasi
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-1">
            <p className="text-xs text-white/90 mb-1">Lokasi tidak terdeteksi</p>
            <Button 
              onClick={getCurrentLocation}
              variant="secondary"
              size="sm"
              className="bg-white text-blue-600 hover:bg-gray-100 text-xs h-6 px-2 font-medium border-0"
            >
              <Navigation className="h-3 w-3 mr-1" />
              Deteksi Lokasi
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
