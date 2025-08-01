"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Route } from "lucide-react"
import Link from "next/link"

export function CheckRouteOverviewCard() {
  return (
    <Card className="bg-blue-600 shadow-md border border-blue-700 p-2 flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-700/10 opacity-50" />
      <CardHeader className="pb-1 pt-1 flex flex-row items-center justify-between relative z-10">
        <div className="flex items-center space-x-2">
          <div className="bg-white/20 p-1 rounded-full">
            <Route className="w-3 h-3 text-white" />
          </div>
          <CardTitle className="text-sm font-bold text-white">Cek Rute Aman</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col items-center justify-center relative z-10 pt-0 pb-1 space-y-1">
        <p className="text-white/90 text-xs text-center leading-tight">
          Temukan rute teraman menuju tujuan Anda
        </p>
        <Link href="/dashboard?section=route" className="relative z-10 flex justify-center">
          <Button className="px-6 h-6 text-xs bg-white text-blue-600 hover:bg-gray-100 border-0 font-medium">Cek Rute</Button>
        </Link>
      </CardContent>
    </Card>
  )
}
