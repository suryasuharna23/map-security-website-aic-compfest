"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  Info,
  ArrowDown,
  BarChartIcon,
  PenLineIcon,
} from "lucide-react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, BarChart, XAxis, YAxis, CartesianGrid, Legend, Line, Bar, ResponsiveContainer } from "recharts"

export function AnalyticsInsights() {
  const [selectedCity, setSelectedCity] = useState("Jakarta")
  const [timeFilter, setTimeFilter] = useState("30d")
  const [incidentTypeFilter, setIncidentTypeFilter] = useState("all")
  const [compareCity, setCompareCity] = useState("")

  const cities = ["Jakarta", "Surabaya", "Bandung", "Medan", "Semarang"]
  const incidentTypes = ["all", "Jambret", "Kecelakaan", "Tawuran", "Pelecehan", "Pencurian"]

  // Dummy data for charts - using stable values to avoid hydration errors
  const getLineChartData = (city: string, time: string, type: string) => {
    // Create stable values based on city name hash
    const cityHash = city.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    const baseValue = Math.abs(cityHash) % 30 + 20;
    
    return [
      { name: "Minggu 1", incidents: baseValue },
      { name: "Minggu 2", incidents: baseValue + 5 },
      { name: "Minggu 3", incidents: baseValue - 3 },
      { name: "Minggu 4", incidents: baseValue + 2 },
    ]
  }

  const getBarChartData = (city1: string, city2: string | null) => {
    // Create stable values based on city names
    const getStableValue = (city: string) => {
      const hash = city.split('').reduce((a, b) => {
        a = ((a << 5) - a) + b.charCodeAt(0);
        return a & a;
      }, 0);
      return Math.abs(hash) % 50 + 50;
    };
    
    const data = [{ name: city1, incidents: getStableValue(city1) }]
    if (city2) {
      data.push({ name: city2, incidents: getStableValue(city2) })
    }
    return data
  }

  const topCities = [
    { name: "Yogyakarta", score: 9.2 },
    { name: "Bandung", score: 8.9 },
    { name: "Malang", score: 8.7 },
    { name: "Surabaya", score: 8.5 },
    { name: "Denpasar", score: 8.4 },
    { name: "Semarang", score: 8.3 },
    { name: "Solo", score: 8.2 },
    { name: "Makassar", score: 8.0 },
    { name: "Palembang", score: 7.8 },
    { name: "Medan", score: 7.7 },
    { name: "Jakarta", score: 7.5 },
    { name: "Bogor", score: 7.4 },
    { name: "Depok", score: 7.3 },
    { name: "Tangerang", score: 7.2 },
    { name: "Bekasi", score: 7.1 },
    { name: "Cirebon", score: 7.0 },
    { name: "Pekanbaru", score: 6.9 },
    { name: "Batam", score: 6.8 },
    { name: "Balikpapan", score: 6.7 },
    { name: "Samarinda", score: 6.6 },
  ]

  const mostImprovedCity = {
    name: "Surabaya",
    reduction: "25%",
    trend: "down", // Changed to 'down' for improvement
    reason: "Peningkatan patroli dan partisipasi warga.",
  }

  const topNationalIssues = [
    { type: "Pencurian", count: 1200 },
    { type: "Jambret", count: 950 },
    { type: "Kecelakaan", count: 800 },
    { type: "Pelecehan", count: 600 },
  ]

  const currentLineChartData = getLineChartData(selectedCity, timeFilter, incidentTypeFilter)
  const compareBarChartData = getBarChartData(selectedCity, compareCity)

  return (
    <div className="h-full overflow-y-auto">
      <h1 className="text-3xl font-bold text-locus-text-primary mb-6">Analitik & Wawasan Keamanan</h1>

      {/* Filters */}
      <Card className="mb-6 bg-white shadow-md border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg">Filter Analisis</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="city-select" className="text-sm font-medium text-locus-text-primary">
              Pilih Kota
            </label>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full border-gray-300 focus:border-locus-blue focus:ring-locus-blue">
                <SelectValue placeholder="Pilih Kota" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="time-filter" className="text-sm font-medium text-locus-text-primary">
              Rentang Waktu
            </label>
            <Select value={timeFilter} onValueChange={setTimeFilter}>
              <SelectTrigger className="w-full border-gray-300 focus:border-locus-blue focus:ring-locus-blue">
                <SelectValue placeholder="Pilih Rentang" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">7 Hari Terakhir</SelectItem>
                <SelectItem value="30d">30 Hari Terakhir</SelectItem>
                <SelectItem value="year">Tahun Ini</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="incident-type-filter" className="text-sm font-medium text-locus-text-primary">
              Jenis Insiden
            </label>
            <Select value={incidentTypeFilter} onValueChange={setIncidentTypeFilter}>
              <SelectTrigger className="w-full border-gray-300 focus:border-locus-blue focus:ring-locus-blue">
                <SelectValue placeholder="Pilih Jenis Insiden" />
              </SelectTrigger>
              <SelectContent>
                {incidentTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type === "all" ? "Semua Jenis" : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Chart */}
      <Card className="mb-6 bg-white shadow-md border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <PenLineIcon className="w-5 h-5 mr-2 text-locus-blue" />
            Tren Insiden di {selectedCity}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              incidents: {
                label: "Jumlah Insiden",
                color: "hsl(var(--primary))",
              },
            }}
            className="h-64 w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentLineChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line type="monotone" dataKey="incidents" stroke="var(--color-incidents)" />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
          <div className="mt-4 text-sm text-locus-text-secondary">
            <p>
              Data menunjukkan {currentLineChartData.reduce((a, b) => a + b.incidents, 0)} insiden dalam periode ini.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Comparison Chart */}
      <Card className="mb-6 bg-white shadow-md border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <BarChartIcon className="w-5 h-5 mr-2 text-locus-blue" />
            Bandingkan Kota
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="compare-city-select" className="text-sm font-medium text-locus-text-primary">
              Pilih Kota untuk Dibandingkan
            </label>
            <Select value={compareCity} onValueChange={setCompareCity}>
              <SelectTrigger className="w-full border-gray-300 focus:border-locus-blue focus:ring-locus-blue">
                <SelectValue placeholder="Pilih Kota" />
              </SelectTrigger>
              <SelectContent>
                {cities
                  .filter((c) => c !== selectedCity)
                  .map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
          {compareCity && (
            <ChartContainer
              config={{
                [selectedCity.toLowerCase()]: { label: selectedCity, color: "hsl(var(--primary))" },
                [compareCity.toLowerCase()]: { label: compareCity, color: "hsl(var(--secondary))" },
              }}
              className="h-64 w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={compareBarChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="incidents" fill="var(--color-incidents)" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          )}
          {!compareCity && (
            <div className="text-center text-locus-text-secondary py-4">
              <Info className="w-8 h-8 mx-auto mb-2" />
              <p>Pilih kota lain untuk melihat perbandingan tren insiden.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Other Insights - Improved UI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-white shadow-md border border-gray-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-locus-green-safe/5 to-transparent opacity-50" />
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center relative z-10">
              <ShieldCheck className="w-5 h-5 mr-2 text-locus-green-safe" />
              Peringkat Kota Teraman
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ul className="space-y-2">
              {topCities.slice(0, 5).map((city, index) => (
                <li key={city.name} className="flex justify-between items-center text-locus-text-primary">
                  <span className="font-medium">
                    {index + 1}. {city.name}
                  </span>
                  <Badge variant="secondary" className="bg-locus-green-safe/20 text-locus-green-safe font-semibold">
                    {city.score.toFixed(1)}
                  </Badge>
                </li>
              ))}
              <li className="text-sm text-locus-text-secondary mt-2">Lihat 20 kota teraman...</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-md border border-gray-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-locus-blue/5 to-transparent opacity-50" />
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center relative z-10">
              <TrendingUp className="w-5 h-5 mr-2 text-locus-green-safe" />
              Kota Paling Membaik
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <h3 className="text-3xl font-extrabold text-locus-text-primary mb-1">{mostImprovedCity.name}</h3>
            <div className="flex items-center space-x-2 mb-2">
              {mostImprovedCity.trend === "down" ? (
                <ArrowDown className="w-5 h-5 text-locus-green-safe" />
              ) : (
                <TrendingUp className="w-5 h-5 text-locus-red-danger" />
              )}
              <p className="text-locus-text-secondary text-sm">
                Penurunan insiden negatif:{" "}
                <span className="font-semibold text-locus-green-safe">{mostImprovedCity.reduction}</span>
              </p>
            </div>
            <p className="text-xs text-locus-text-secondary">{mostImprovedCity.reason}</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-md border border-gray-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-locus-red-danger/5 to-transparent opacity-50" />
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center relative z-10">
              <AlertTriangle className="w-5 h-5 mr-2 text-locus-red-danger" />
              Isu Nasional Teratas
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <ul className="space-y-2">
              {topNationalIssues.map((issue, index) => (
                <li key={issue.type} className="flex justify-between items-center text-locus-text-primary">
                  <span className="font-medium">
                    {index + 1}. {issue.type}
                  </span>
                  <Badge variant="destructive" className="bg-locus-red-danger/20 text-locus-red-danger font-semibold">
                    {issue.count}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
