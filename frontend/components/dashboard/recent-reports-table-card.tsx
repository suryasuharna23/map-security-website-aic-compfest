"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useMemo } from "react"
import Image from "next/image"

interface RecentReportsTableCardProps {
  reports: any[]
}

export function RecentReportsTableCard({ reports }: RecentReportsTableCardProps) {
  const recentReports = useMemo(() => {
    // Sort by timestamp (most recent first) and take top 5-10
    const baseReports = reports.sort((a, b) => b.timestamp - a.timestamp).slice(0, 10)
    
    // Add documentation photos to each report
    return baseReports.map((report, index) => ({
      ...report,
      photo: `/placeholder.jpg`, // Using placeholder image for documentation
    }))
  }, [reports])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Aktif":
        return <Badge className="bg-locus-red-danger text-white">Aktif</Badge>
      case "Selesai":
        return <Badge className="bg-locus-green-safe text-white">Selesai</Badge>
      case "Menunggu Verifikasi":
        return <Badge className="bg-locus-yellow-warning text-white">Menunggu Verifikasi</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Card className="bg-white shadow-md border border-gray-200 h-96">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center">
          <FileText className="w-5 h-5 mr-2 text-locus-blue" />
          Insiden Terkini
        </CardTitle>
      </CardHeader>
      <CardContent className="h-80 overflow-y-auto">
        {recentReports.length > 0 ? (
          <div className="space-y-3">
            {recentReports.map((report, index) => (
              <div key={report.id} className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex-shrink-0">
                  <Image
                    src={report.photo}
                    alt={`Dokumentasi ${report.type}`}
                    width={60}
                    height={60}
                    className="rounded-lg object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {report.type}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {report.location}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {report.time}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2 ml-2">
                      {getStatusBadge(report.status)}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-6 w-6 p-0">
                            <span className="sr-only">Buka menu</span>
                            <MoreHorizontal className="h-3 w-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Lihat Detail</DropdownMenuItem>
                          <DropdownMenuItem>Verifikasi</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-locus-text-secondary text-sm py-4">Tidak ada insiden terkini.</div>
        )}
      </CardContent>
    </Card>
  )
}
