"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChartIcon } from "lucide-react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { useMemo } from "react"

interface MonthlyIncidentTrendsCardProps {
  reports: any[]
}

export function MonthlyIncidentTrendsCard({ reports }: MonthlyIncidentTrendsCardProps) {
  const data = useMemo(() => {
    const monthlyCounts: { [key: string]: number } = {}
    reports.forEach((report) => {
      // Assuming report.timestamp is available and is a Unix timestamp or Date object
      const date = new Date(report.timestamp)
      const month = date.toLocaleString("id-ID", { month: "short", year: "numeric" })
      monthlyCounts[month] = (monthlyCounts[month] || 0) + 1
    })

    // Sort by month (simple alphabetical for now, or by actual date if timestamps are consistent)
    const sortedMonths = Object.keys(monthlyCounts).sort((a, b) => {
      // Simple sorting for dummy data, for real data use actual date comparison
      const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      const yearA = Number.parseInt(a.slice(-4))
      const yearB = Number.parseInt(b.slice(-4))
      const monthA = monthOrder.indexOf(a.slice(0, 3))
      const monthB = monthOrder.indexOf(b.slice(0, 3))

      if (yearA !== yearB) return yearA - yearB
      return monthA - monthB
    })

    return sortedMonths.map((month) => ({
      name: month,
      insiden: monthlyCounts[month],
    }))
  }, [reports])

  return (
    <Card className="bg-white shadow-md border border-gray-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center">
          <BarChartIcon className="w-5 h-5 mr-2 text-locus-blue" />
          Tren Insiden Bulanan
        </CardTitle>
      </CardHeader>
      <CardContent className="h-64">
        {data.length > 0 ? (
          <ChartContainer
            config={{
              insiden: {
                label: "Jumlah Insiden",
                color: "hsl(var(--primary))",
              },
            }}
            className="h-full w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="insiden" fill="var(--color-insiden)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        ) : (
          <div className="text-center text-locus-text-secondary text-sm py-4">Tidak ada data tren bulanan.</div>
        )}
      </CardContent>
    </Card>
  )
}
