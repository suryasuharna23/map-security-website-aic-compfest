"use client"

import { useState, useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

// Fix for default marker icon issue with Webpack/Leaflet
if (typeof window !== 'undefined') {
  delete (L.Icon.Default as any).prototype._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  })
}

interface LeafletMapProps {
  reports: any[]
  userLocation: {lat: number, lng: number} | null
  heatmapData: {lat: number, lng: number, intensity: number, incidents: number}[]
}

const mapContainerStyle = {
  width: "100%",
  height: "100%",
}

const defaultCenter = {
  lat: -6.2088,
  lng: 106.8456,
}

export default function LeafletMap({ reports, userLocation, heatmapData }: LeafletMapProps) {
  const [selectedMarker, setSelectedMarker] = useState<any>(null)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">Loading Map...</p>
        </div>
      </div>
    )
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "red"
      case "medium":
        return "orange"
      case "low":
        return "blue"
      default:
        return "grey"
    }
  }

  const createCustomIcon = (color: string) => {
    return new L.Icon({
      iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    })
  }

  return (
    <MapContainer 
      center={userLocation ? [userLocation.lat, userLocation.lng] : [defaultCenter.lat, defaultCenter.lng]} 
      zoom={12} 
      scrollWheelZoom={true} 
      style={mapContainerStyle}
      className="w-full h-full"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {/* Heatmap Circles */}
      {heatmapData.map((heatPoint, index) => (
        <Circle
          key={index}
          center={[heatPoint.lat, heatPoint.lng]}
          pathOptions={{
            color: heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6',
            fillColor: heatPoint.intensity > 0.7 ? '#ef4444' : heatPoint.intensity > 0.5 ? '#f59e0b' : '#3b82f6',
            fillOpacity: 0.1 + (heatPoint.intensity * 0.3),
            weight: 2,
            opacity: 0.6,
          }}
          radius={500 + (heatPoint.intensity * 1000)}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-bold text-sm">Area Rawan</h3>
              <p className="text-xs text-gray-600">
                {heatPoint.incidents} insiden dalam 30 hari terakhir
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Tingkat bahaya: {heatPoint.intensity > 0.7 ? 'Tinggi' : heatPoint.intensity > 0.5 ? 'Sedang' : 'Rendah'}
              </p>
            </div>
          </Popup>
        </Circle>
      ))}

      {/* User Location Marker */}
      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]}>
          <Popup>
            <div className="p-2">
              <h3 className="font-bold text-sm">📍 Lokasi Anda</h3>
              <p className="text-xs text-gray-600">Posisi terkini</p>
            </div>
          </Popup>
        </Marker>
      )}

      {/* Incident Pins */}
      {reports.map((report) => (
        <Marker
          key={report.id}
          position={[report.coordinates.lat, report.coordinates.lng]}
          icon={createCustomIcon(getSeverityColor(report.severity))}
          eventHandlers={{
            click: () => setSelectedMarker(report),
          }}
        >
          {selectedMarker && selectedMarker.id === report.id && (
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-base mb-1">{selectedMarker.type}</h3>
                <p className="text-sm text-gray-700">{selectedMarker.description}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {selectedMarker.location} - {selectedMarker.time}
                </p>
              </div>
            </Popup>
          )}
        </Marker>
      ))}
    </MapContainer>
  )
}
