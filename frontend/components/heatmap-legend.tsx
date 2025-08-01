"use client"

import { Card, CardContent } from "@/components/ui/card"

interface HeatmapPoint {
  lat: number
  lng: number
  intensity: number
  incidents: number
}

interface HeatmapLegendProps {
  heatmapData: HeatmapPoint[]
  incidentCount: number
}

export function HeatmapLegend({ heatmapData, incidentCount }: HeatmapLegendProps) {
  const highRisk = heatmapData.filter(point => point.intensity > 0.7).length
  const mediumRisk = heatmapData.filter(point => point.intensity > 0.4 && point.intensity <= 0.7).length
  const lowRisk = heatmapData.filter(point => point.intensity <= 0.4).length

  return (
    <Card className="absolute bottom-4 left-4 right-4 z-50">
      <CardContent className="p-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span>Kriminal</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span>Kecelakaan</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span>Gangguan</span>
              </div>
            </div>
            <span className="text-xs text-gray-500">{incidentCount} insiden</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-red-500 rounded-full opacity-40" />
                <span>Tinggi ({highRisk})</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-yellow-500 rounded-full opacity-40" />
                <span>Sedang ({mediumRisk})</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-500 rounded-full opacity-40" />
                <span>Rendah ({lowRisk})</span>
              </div>
            </div>
            <span className="text-gray-500">Area Risiko</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
