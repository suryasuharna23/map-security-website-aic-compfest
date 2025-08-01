"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ListFilter, TrendingUp, TrendingDown } from "lucide-react"
import { useMemo } from "react"

interface TopIncidentTypesCardProps {
  reports: any[]
}

export function TopIncidentTypesCard({ reports }: TopIncidentTypesCardProps) {
  const topTypes = useMemo(() => {
    const typeCounts: { [key: string]: number } = {}
    reports.forEach((report) => {
      typeCounts[report.type] = (typeCounts[report.type] || 0) + 1
    })

    const sortedTypes = Object.entries(typeCounts)
      .sort(([, countA], [, countB]) => countB - countA)
      .slice(0, 5) // Get top 5

    return sortedTypes.map(([type, count]) => ({
      type,
      count,
      // Dummy trend for now
      trend: Math.random() > 0.5 ? "up" : "down",
    }))
  }, [reports])

  return (
    <Card className="bg-white shadow-md border border-gray-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center">
          <ListFilter className="w-5 h-5 mr-2 text-locus-blue" />
          Jenis Insiden Teratas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topTypes.length > 0 ? (
          topTypes.map((item, index) => (
            <div key={item.type} className="flex items-center justify-between pb-2 border-b last:border-b-0">
              <div className="flex items-center space-x-2">
                <span className="text-locus-text-primary font-medium">
                  {index + 1}. {item.type}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-locus-text-secondary text-sm">{item.count} Laporan</span>
                {item.trend === "up" ? (
                  <TrendingUp className="w-4 h-4 text-locus-red-danger" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-locus-green-safe" />
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-locus-text-secondary text-sm py-4">
            Tidak ada jenis insiden untuk ditampilkan.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
