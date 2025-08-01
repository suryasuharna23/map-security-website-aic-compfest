"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChartIcon } from "lucide-react"
import { Pie, PieChart, ResponsiveContainer, Cell, Legend, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { useMemo } from "react"

interface IncidentStatusPieCardProps {
  reports: any[]
}

const PIE_COLORS = ["#3b82f6", "#60a5fa", "#93c5fd"] // Blue theme colors

export function IncidentStatusPieCard({ reports }: IncidentStatusPieCardProps) {
  const data = useMemo(() => {
    const activeCount = reports.filter((r) => r.status === "Aktif").length
    const pendingCount = reports.filter((r) => r.status === "Menunggu Verifikasi").length
    const resolvedCount = reports.filter((r) => r.status === "Selesai").length

    return [
      { name: "Aktif", value: activeCount, color: PIE_COLORS[0] },
      { name: "Menunggu", value: pendingCount, color: PIE_COLORS[1] },
      { name: "Selesai", value: resolvedCount, color: PIE_COLORS[2] },
    ].filter((item) => item.value > 0) // Only show categories with values
  }, [reports])

  return (
    <Card className="bg-white shadow-xl border border-gray-200 transition-all duration-300 hover:shadow-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-xl shadow-lg mr-3">
            <PieChartIcon className="w-4 h-4 text-white" />
          </div>
          <span className="text-gray-800 font-bold">Status Laporan</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="h-28 flex items-center justify-center">
        {data.length > 0 ? (
          <div className="flex items-center justify-center w-full space-x-3">
            {/* Pie Chart */}
            <div className="flex-shrink-0">
              <ChartContainer
                config={{
                  Aktif: { label: "Aktif", color: PIE_COLORS[0] },
                  Menunggu: { label: "Menunggu", color: PIE_COLORS[1] },
                  Selesai: { label: "Selesai", color: PIE_COLORS[2] },
                }}
                className="h-16 w-16"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={28}
                      innerRadius={12}
                      fill="#8884d8"
                      labelLine={false}
                      stroke="#ffffff"
                      strokeWidth={2}
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      content={<ChartTooltipContent />} 
                      contentStyle={{ 
                        background: 'rgba(255, 255, 255, 0.95)', 
                        border: '1px solid #3b82f6', 
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.2)'
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>

            {/* Legend */}
            <div className="flex-1 space-y-1.5">
              {data.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-2.5 h-2.5 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs text-gray-700 font-medium">{item.name}</span>
                  </div>
                  <span className="text-xs text-gray-600 font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500 text-sm">Tidak ada data laporan.</div>
        )}
      </CardContent>
    </Card>
  )
}
