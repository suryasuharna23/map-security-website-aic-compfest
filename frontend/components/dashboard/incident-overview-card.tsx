"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useMemo } from "react"

interface IncidentOverviewCardProps {
  reports: any[]
  selectedCity: string // Add selectedCity prop
}

export function IncidentOverviewCard({ reports, selectedCity }: IncidentOverviewCardProps) {
  const totalActive = useMemo(() => reports.filter((r) => r.status === "Aktif").length, [reports])
  const pendingVerification = useMemo(() => reports.filter((r) => r.status === "Menunggu Verifikasi").length, [reports])
  const resolved = useMemo(() => reports.filter((r) => r.status === "Selesai").length, [reports])
  const totalReports = reports.length

  const successRate = totalReports > 0 ? ((resolved / totalReports) * 100).toFixed(1) : "0.0"

  return (
    <Card className="bg-white/95 backdrop-blur-sm shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Ringkasan Insiden di {selectedCity}</CardTitle>
        <p className="text-sm text-locus-text-secondary">
          <span className="text-2xl font-bold text-locus-blue">{totalActive}</span> Insiden Aktif
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div>
            <p className="font-semibold">{pendingVerification}</p>
            <p className="text-locus-text-secondary">Menunggu</p>
          </div>
          <div>
            <p className="font-semibold">{resolved}</p>
            <p className="text-locus-text-secondary">Selesai</p>
          </div>
          <div>
            <p className="font-semibold text-locus-green-safe">{successRate}%</p>
            <p className="text-locus-text-secondary">Tingkat Penyelesaian</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
