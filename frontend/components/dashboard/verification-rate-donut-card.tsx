"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, TrendingUp, Clock, XCircle } from "lucide-react"
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { useMemo } from "react"

interface VerificationRateDonutCardProps {
  reports: any[]
}

const DONUT_COLORS = {
  verified: "#3b82f6", // Blue
  pending: "#60a5fa", // Light Blue
  rejected: "#93c5fd", // Lighter Blue
}

const VERIFICATION_ICONS = {
  verified: CheckCircle,
  pending: Clock,
  rejected: XCircle,
}

export function VerificationRateDonutCard({ reports }: VerificationRateDonutCardProps) {
  const data = useMemo(() => {
    const verifiedCount = reports.filter((r) => r.status === "Selesai").length
    const pendingCount = reports.filter((r) => r.status === "Menunggu Verifikasi").length
    const totalReports = reports.length

    const verifiedPercent = totalReports > 0 ? (verifiedCount / totalReports) * 100 : 0
    const pendingPercent = totalReports > 0 ? (pendingCount / totalReports) * 100 : 0
    const rejectedPercent = totalReports > 0 ? ((totalReports - verifiedCount - pendingCount) / totalReports) * 100 : 0 // Placeholder for rejected

    return [
      { name: "Diverifikasi", value: verifiedPercent, count: verifiedCount, color: DONUT_COLORS.verified },
      { name: "Menunggu", value: pendingPercent, count: pendingCount, color: DONUT_COLORS.pending },
      {
        name: "Ditolak",
        value: rejectedPercent,
        count: totalReports - verifiedCount - pendingCount,
        color: DONUT_COLORS.rejected,
      },
    ].filter((item) => item.value > 0) // Only show categories with values
  }, [reports])

  return (
    <Card className="bg-white shadow-xl border border-gray-200 transition-all duration-300 hover:shadow-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-2 rounded-xl shadow-lg mr-3">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <span className="text-gray-800 font-bold">Tingkat Verifikasi</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="h-32 flex items-center justify-center px-1">
        {data.length > 0 ? (
          <div className="flex items-center justify-between w-full gap-2">
            {data.map((item, index) => {
              const IconComponent = VERIFICATION_ICONS[item.name.toLowerCase() === 'diverifikasi' ? 'verified' : 
                                                       item.name.toLowerCase() === 'menunggu' ? 'pending' : 'rejected']
              return (
                <div key={item.name} className="flex flex-col items-center space-y-1 flex-1">
                  <div className="relative">
                    <ChartContainer
                      config={{
                        value: { label: item.name, color: item.color },
                      }}
                      className="h-12 w-12"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[{ value: item.value }, { value: 100 - item.value }]}
                            dataKey="value"
                            innerRadius={16}
                            outerRadius={22}
                            startAngle={90}
                            endAngle={-270}
                            paddingAngle={0}
                            cornerRadius={3}
                            stroke="#ffffff"
                            strokeWidth={1}
                          >
                            <Cell fill={item.color} />
                            <Cell fill="#e5e7eb" />
                          </Pie>
                          <Tooltip 
                            content={<ChartTooltipContent />} 
                            contentStyle={{ 
                              background: 'rgba(255, 255, 255, 0.95)', 
                              border: `1px solid ${item.color}`, 
                              borderRadius: '8px',
                              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                            }} 
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <IconComponent className="w-3 h-3" style={{ color: item.color }} />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-bold text-gray-700">{item.name}</p>
                    <p className="text-xs text-gray-600">{item.value.toFixed(0)}%</p>
                    <p className="text-xs text-gray-500 font-medium">{item.count} item</p>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center text-gray-500 text-sm">Tidak ada data verifikasi.</div>
        )}
      </CardContent>
    </Card>
  )
}
