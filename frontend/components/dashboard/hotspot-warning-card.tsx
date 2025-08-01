"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface HotspotWarningCardProps {
  selectedCity: string
}

export function HotspotWarningCard({ selectedCity }: HotspotWarningCardProps) {
  const hotspotsData = useMemo(() => {
    switch (selectedCity) {
      case "Jakarta":
        return [
          { area: "Bekasi Timur", riskLevel: "Sangat Tinggi" },
          { area: "Jakarta Pusat", riskLevel: "Tinggi" },
          { area: "Depok Selatan", riskLevel: "Tinggi" },
        ]
      case "Surabaya":
        return [
          { area: "Taman Bungkul", riskLevel: "Sedang" },
          { area: "Jalan Tunjungan", riskLevel: "Tinggi" },
          { area: "Area Kenjeran", riskLevel: "Sedang" },
        ]
      case "Bandung":
        return [
          { area: "Dago", riskLevel: "Tinggi" },
          { area: "Cihampelas", riskLevel: "Sedang" },
          { area: "Gedung Sate Area", riskLevel: "Rendah" },
        ]
      case "Medan":
        return [
          { area: "Merdeka Walk", riskLevel: "Sedang" },
          { area: "Kesawan", riskLevel: "Tinggi" },
          { area: "Pusat Kota", riskLevel: "Sedang" },
        ]
      case "Semarang":
        return [
          { area: "Kota Lama", riskLevel: "Tinggi" },
          { area: "Simpang Lima", riskLevel: "Sedang" },
          { area: "Pandanaran", riskLevel: "Rendah" },
        ]
      default:
        return [
          { area: "Area Utama", riskLevel: "Sedang" },
        ]
    }
  }, [selectedCity])

  const getRiskLevelVariant = (level: string) => {
    switch(level) {
      case "Sangat Tinggi": return "destructive"
      case "Tinggi": return "secondary"
      case "Sedang": return "outline"
      case "Rendah": return "default"
      default: return "outline"
    }
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          Peringatan Dini Hotspot
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-2">
          <Table>
            <TableHeader>
              <TableRow className="border-b-2 border-gray-200">
                <TableHead className="font-semibold text-xs py-3">Area</TableHead>
                <TableHead className="font-semibold text-xs py-3">Tingkat Risiko</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hotspotsData.map((hotspot, index) => (
                <TableRow key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <TableCell className="py-2 text-xs font-medium">{hotspot.area}</TableCell>
                  <TableCell className="py-2">
                    <Badge variant={getRiskLevelVariant(hotspot.riskLevel)} className="text-xs px-2 py-1">
                      {hotspot.riskLevel}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}