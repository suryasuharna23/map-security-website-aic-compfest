"use client"

import { useState, useEffect } from "react"
import { MapPin, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface LocationComponentProps {
  onLocationUpdate: (location: { lat: number; lng: number }) => void
  userLocation: { lat: number; lng: number } | null
}

export function LocationComponent({ onLocationUpdate, userLocation }: LocationComponentProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getCurrentLocation = () => {
    setIsLoading(true)
    setError(null)

    if (!navigator.geolocation) {
      setError("Geolocation tidak didukung oleh browser Anda")
      setIsLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }
        onLocationUpdate(newLocation)
        setIsLoading(false)
      },
      (error) => {
        console.error("Error getting location:", error)
        setError("Tidak dapat mengakses lokasi Anda")
        setIsLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    )
  }

  return (
    <Card className="absolute top-4 right-4 z-50">
      <CardContent className="p-3">
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={getCurrentLocation}
            disabled={isLoading}
          >
            <Navigation className="w-4 h-4 mr-2" />
            {isLoading ? "Mencari..." : "Lokasi Saya"}
          </Button>
          {userLocation && (
            <div className="flex items-center space-x-1 text-xs text-green-600">
              <MapPin className="w-3 h-3" />
              <span>Lokasi Ditemukan</span>
            </div>
          )}
        </div>
        {error && (
          <p className="text-xs text-red-500 mt-1">{error}</p>
        )}
      </CardContent>
    </Card>
  )
}
