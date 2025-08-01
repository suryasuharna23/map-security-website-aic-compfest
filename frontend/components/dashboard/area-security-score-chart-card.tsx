"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp } from "lucide-react"
import { useMemo } from "react"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Area, AreaChart } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

interface AreaSecurityScoreChartCardProps {
  selectedCity: string
}

export function AreaSecurityScoreChartCard({ selectedCity }: AreaSecurityScoreChartCardProps) {
  const historicalData = useMemo(() => {
    const baseScore =
      {
        Jakarta: 7.5,
        Surabaya: 8.5,
        Bandung: 8.9,
        Medan: 7.7,
        Semarang: 8.3,
      }[selectedCity] || 7.0

    return [
      { name: "Jan", score: Number.parseFloat((baseScore - (Math.random() * 1.0 + 0.5)).toFixed(1)) },
      { name: "Feb", score: Number.parseFloat((baseScore - (Math.random() * 0.8 + 0.3)).toFixed(1)) },
      { name: "Mar", score: Number.parseFloat((baseScore - (Math.random() * 0.5 + 0.1)).toFixed(1)) },
      { name: "Apr", score: Number.parseFloat((baseScore + Math.random() * 0.2).toFixed(1)) },
      { name: "Mei", score: Number.parseFloat((baseScore + Math.random() * 0.4).toFixed(1)) },
      { name: "Jun", score: Number.parseFloat((baseScore + Math.random() * 0.6).toFixed(1)) },
    ]
  }, [selectedCity])

  return (
    <Card className="bg-white shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-500/20 p-2.5 rounded-full shadow-sm">
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <CardTitle className="text-lg font-bold text-gray-800">Tren Skor Keamanan</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between pt-0">
        <div className="h-64 w-full">
          <ChartContainer
            config={{
              score: {
                label: "Skor Keamanan",
                color: "hsl(220, 100%, 50%)",
              },
            }}
            className="h-full w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalData} margin={{ top: 15, right: 15, left: 5, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e7ff" opacity={0.6} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  style={{ fontSize: 12, fill: '#6b7280' }} 
                />
                <YAxis 
                  domain={[6, 10]} 
                  axisLine={false} 
                  tickLine={false} 
                  style={{ fontSize: 12, fill: '#6b7280' }} 
                />
                <Tooltip 
                  content={<ChartTooltipContent />} 
                  contentStyle={{ 
                    background: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e0e7ff', 
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#colorScore)"
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#1d4ed8' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <p className="text-sm text-gray-600 text-center mt-3 font-medium">Evaluasi Keamanan Wilayah per Bulan</p>
      </CardContent>
    </Card>
  )
}
