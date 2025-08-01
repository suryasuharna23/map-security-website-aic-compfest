"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, ArrowUp, ArrowDown } from "lucide-react"
import { useMemo } from "react"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts" // Ensure Line is imported
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

interface AreaSecurityScoreCardProps {
  selectedCity: string
}

export function AreaSecurityScoreCard({ selectedCity }: AreaSecurityScoreCardProps) {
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

    const historicalData = [
      { name: "Jan", score: Number.parseFloat((baseScore - (Math.random() * 1.0 + 0.5)).toFixed(1)) },
      { name: "Feb", score: Number.parseFloat((baseScore - (Math.random() * 0.8 + 0.3)).toFixed(1)) },
      { name: "Mar", score: Number.parseFloat((baseScore - (Math.random() * 0.5 + 0.1)).toFixed(1)) },
      { name: "Apr", score: Number.parseFloat((baseScore + Math.random() * 0.2).toFixed(1)) },
      { name: "Mei", score: Number.parseFloat((baseScore + Math.random() * 0.4).toFixed(1)) },
      { name: "Jun", score: Number.parseFloat((baseScore + Math.random() * 0.6).toFixed(1)) },
    ]

    return {
      score: Number.parseFloat(
        (baseScore + (trend === "up" ? Number.parseFloat(change) : -Number.parseFloat(change))).toFixed(1),
      ),
      trend: trend,
      change: change,
      historicalData: historicalData,
    }
  }, [selectedCity])

  return (
    <Card className="flex-1 bg-white shadow-md border border-gray-200 p-4 flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-lg">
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
        <p className="text-locus-text-secondary text-sm text-center mb-4">Rata-rata skor keamanan kota Anda.</p>

        <div className="h-32 w-full">
          <ChartContainer
            config={{
              score: {
                label: "Skor Keamanan",
                color: "hsl(var(--primary))",
              },
            }}
            className="h-full w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreData.historicalData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: 10 }} />
                <YAxis domain={[6, 10]} axisLine={false} tickLine={false} style={{ fontSize: 10 }} />
                <Tooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="score" stroke="var(--color-score)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <p className="text-xs text-locus-text-secondary text-center mt-1">Tren Skor Keamanan Bulanan</p>
      </CardContent>
    </Card>
  )
}
