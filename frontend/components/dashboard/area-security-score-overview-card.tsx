"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, ArrowUp, ArrowDown } from "lucide-react"
import { useMemo } from "react"

interface AreaSecurityScoreOverviewCardProps {
  selectedCity: string
}

export function AreaSecurityScoreOverviewCard({ selectedCity }: AreaSecurityScoreOverviewCardProps) {
  const scoreData = useMemo(() => {
    const baseScore =
      {
        Jakarta: 7.5,
        Surabaya: 8.5,
        Bandung: 8.9,
        Medan: 7.7,
        Semarang: 8.3,
      }[selectedCity] || 7.0

    const trend = Math.random() > 0.5 ? "up" : "down"
    const change = (Math.random() * 0.5 + 0.1).toFixed(1)

    return {
      score: Number.parseFloat(
        (baseScore + (trend === "up" ? Number.parseFloat(change) : -Number.parseFloat(change))).toFixed(1),
      ),
      trend: trend,
      change: change,
    }
  }, [selectedCity])

  return (
    <Card className="bg-white shadow-md border border-gray-200 p-4 flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="absolute inset-0 bg-gradient-to-br from-locus-green-safe/5 to-transparent opacity-50" />
      <CardHeader className="pb-2 flex flex-row items-center justify-between relative z-10">
        <div className="flex items-center space-x-2">
          <div className="bg-locus-green-safe/20 p-2 rounded-full">
            <Shield className="w-6 h-6 text-locus-green-safe" />
          </div>
          <CardTitle className="text-xl font-bold text-locus-text-primary">Skor Keamanan Wilayah</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between relative z-10 pt-2">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <p className="text-locus-text-primary text-5xl font-extrabold">{scoreData.score.toFixed(1)}</p>
          <div className="flex flex-col items-start">
            {scoreData.trend === "up" ? (
              <ArrowUp className="w-5 h-5 text-locus-green-safe" />
            ) : (
              <ArrowDown className="w-5 h-5 text-locus-red-danger" />
            )}
            <span
              className={`text-sm font-semibold ${scoreData.trend === "up" ? "text-locus-green-safe" : "text-locus-red-danger"}`}
            >
              {scoreData.trend === "up" ? "Meningkat" : "Menurun"}
            </span>
          </div>
        </div>
        <p className="text-locus-text-secondary text-sm text-center">Rata-rata skor keamanan kota Anda.</p>
      </CardContent>
    </Card>
  )
}
