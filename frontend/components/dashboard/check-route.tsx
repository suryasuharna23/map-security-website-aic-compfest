"use client"
import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Car,
  Bike,
  FootprintsIcon as Walk,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  LocateFixed,
  BarChartIcon,
  MapPin,
  Shield,
} from "lucide-react"
import { MapContainer, TileLayer, Marker } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { ResponsiveContainer, AreaChart, XAxis, YAxis, Tooltip, Area } from "recharts"
import { Badge } from "@/components/ui/badge"

// Fix for default marker icon issue with Webpack/Leaflet
delete (L.Icon.Default as any).prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
})

type CheckRouteProps = {}

const mapContainerStyle = {
  width: "100%",
  height: "100%",
}

const defaultCenter = {
  lat: -6.2088,
  lng: 106.8456,
}

export function CheckRoute({}: CheckRouteProps) {
  const [startLocation, setStartLocation] = useState("")
  const [destination, setDestination] = useState("")
  const [transportMode, setTransportMode] = useState("DRIVING")
  const [departureTime, setDepartureTime] = useState("")
  const [routeResult, setRouteResult] = useState<any>(null)
  const [showAlternatives, setShowAlternatives] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleRouteCheck = useCallback(async () => {
    if (!startLocation || !destination) return

    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock route result with stable values
    const mockResult = {
      safe: true, // Use stable value instead of Math.random()
      securityScore: 7,
      routeDetails: `Rute dari ${startLocation} ke ${destination}`,
      distance: "5.2 km",
      eta: "15 menit",
      reason: "Tingkat kriminalitas tinggi di beberapa area",
      alternativeRoutes: [
        { name: "Rute Alternatif 1", distance: "6.1 km", eta: "18 menit", securityScore: 8 },
        { name: "Rute Alternatif 2", distance: "7.3 km", eta: "22 menit", securityScore: 9 }
      ]
    }

    setRouteResult(mockResult)
    setIsLoading(false)
  }, [startLocation, destination])

  const getTransportIcon = (mode: string) => {
    switch (mode) {
      case "DRIVING":
        return <Car className="w-4 h-4" />
      case "BICYCLING":
        return <Bike className="w-4 h-4" />
      case "WALKING":
        return <Walk className="w-4 h-4" />
      default:
        return <Car className="w-4 h-4" />
    }
  }

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Plan Your Journey Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-gray-800 flex items-center space-x-2">
            <div className="p-2 bg-blue-100 rounded-full">
              <LocateFixed className="w-5 h-5 text-blue-600" />
            </div>
            <span>Rencanakan Perjalanan Anda</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Form Section - More compact */}
            <div className="md:col-span-2 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Lokasi Asal</label>
                <Input
                  placeholder="Masukkan lokasi asal"
                  value={startLocation}
                  onChange={(e) => setStartLocation(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Tujuan</label>
                <Input
                  placeholder="Masukkan tujuan"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Moda Transportasi</label>
                  <Select value={transportMode} onValueChange={setTransportMode}>
                    <SelectTrigger>
                      <SelectValue>
                        <div className="flex items-center space-x-2">
                          {getTransportIcon(transportMode)}
                          <span>
                            {transportMode === "DRIVING" && "Kendaraan"}
                            {transportMode === "BICYCLING" && "Sepeda"}
                            {transportMode === "WALKING" && "Jalan Kaki"}
                          </span>
                        </div>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DRIVING">
                        <div className="flex items-center space-x-2">
                          <Car className="w-4 h-4" />
                          <span>Kendaraan</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="BICYCLING">
                        <div className="flex items-center space-x-2">
                          <Bike className="w-4 h-4" />
                          <span>Sepeda</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="WALKING">
                        <div className="flex items-center space-x-2">
                          <Walk className="w-4 h-4" />
                          <span>Jalan Kaki</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Waktu Keberangkatan</label>
                  <Input
                    type="datetime-local"
                    value={departureTime}
                    onChange={(e) => setDepartureTime(e.target.value)}
                  />
                </div>
              </div>
              
              <Button 
                onClick={handleRouteCheck} 
                disabled={!startLocation || !destination || isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isLoading ? "Menganalisis..." : "Cek Keamanan Rute"}
              </Button>
            </div>

            {/* Map Section - More compact */}
            <div className="md:col-span-3 h-64 bg-gray-100 rounded-lg overflow-hidden">
              <MapContainer
                center={[defaultCenter.lat, defaultCenter.lng]}
                zoom={13}
                style={mapContainerStyle}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                <Marker position={[defaultCenter.lat, defaultCenter.lng]} />
              </MapContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Route Analysis Results - Single Card */}
      <Card className="bg-white border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-gray-800 flex items-center space-x-2">
            <div className="p-2 bg-blue-100 rounded-full">
              {routeResult ? (
                routeResult.safe ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                )
              ) : (
                <BarChartIcon className="w-5 h-5 text-blue-600" />
              )}
            </div>
            <span>Hasil Analisis Rute</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {!routeResult ? (
            // Placeholder when no route analysis yet
            <div className="text-center py-12">
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <BarChartIcon className="w-10 h-10 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Belum Ada Pengecekan Rute</h3>
              <p className="text-gray-600 mb-4">Masukkan lokasi asal dan tujuan untuk memulai analisis keamanan rute</p>
              <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                <p className="text-sm text-blue-700">
                  Sistem akan menganalisis tingkat keamanan rute dan memberikan rekomendasi terbaik
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Risk Analysis as Right Sidebar */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  {/* Main Route Result */}
                  {routeResult.safe ? (
                    <div className="space-y-4">
                      {/* Safe Route Header */}
                      <div className="relative bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-white/20 rounded-full">
                              <CheckCircle className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-bold">Rute Aman</h3>
                              <p className="text-sm text-green-100">{routeResult.routeDetails}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold">{routeResult.securityScore}/10</div>
                            <div className="text-xs text-green-100">Skor Keamanan</div>
                          </div>
                        </div>
                        
                        {/* Route Stats */}
                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                            <div className="text-lg font-bold text-white">{routeResult.distance}</div>
                            <div className="text-xs text-green-100">Estimasi Jarak</div>
                          </div>
                          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
                            <div className="text-lg font-bold text-white">{routeResult.eta}</div>
                            <div className="text-xs text-green-100">Estimasi Waktu</div>
                          </div>
                        </div>
                      </div>

                      {/* Button for Route Suggestions */}
                      <div className="flex justify-center">
                        <Button 
                          variant="outline" 
                          className="border-green-300 text-green-600 hover:bg-green-50 hover:border-green-400"
                          onClick={() => setShowAlternatives(true)}
                        >
                          <MapPin className="w-4 h-4 mr-2" />
                          Lihat Rute Alternatif Lainnya
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Unsafe Route Header */}
                      <div className="relative bg-gradient-to-r from-red-500 to-orange-600 rounded-lg p-4 text-white">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-white/20 rounded-full">
                              <AlertTriangle className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-bold">Rute Kurang Aman</h3>
                              <p className="text-sm text-red-100">{routeResult.reason}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold">{routeResult.securityScore}/10</div>
                            <div className="text-xs text-red-100">Skor Keamanan</div>
                          </div>
                        </div>
                      </div>

                      {/* Alternative Routes */}
                      <div className="space-y-3">
                        <h4 className="text-base font-semibold text-gray-800 flex items-center space-x-2">
                          <TrendingUp className="w-4 h-4 text-blue-600" />
                          <span>Rute Alternatif Direkomendasikan</span>
                        </h4>
                        
                        <div className="grid grid-cols-1 gap-3">
                          {routeResult.alternativeRoutes.map((route: any, index: number) => (
                            <div
                              key={index}
                              className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg p-4 text-white hover:shadow-md transition-shadow"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="font-semibold text-white">{route.name}</h5>
                                <Badge 
                                  variant="secondary"
                                  className={route.securityScore >= 7 ? "bg-green-500 text-white" : "bg-yellow-500 text-white"}
                                >
                                  {route.securityScore}/10
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                                <div className="flex items-center space-x-2">
                                  <div className="w-2 h-2 bg-blue-200 rounded-full"></div>
                                  <span className="text-blue-100">Jarak: {route.distance}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-2 h-2 bg-green-200 rounded-full"></div>
                                  <span className="text-blue-100">Waktu: {route.eta}</span>
                                </div>
                              </div>
                              
                              <Button 
                                variant="secondary" 
                                size="sm" 
                                className="w-full bg-white/20 border-white/30 text-white hover:bg-white/30"
                              >
                                Pilih Rute Ini
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Monthly Safety Trend with Gradient */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="text-base font-semibold text-gray-800 mb-3">Tren Keamanan Bulanan</h4>
                    <div className="h-40 relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                          { month: 'Jan', incidents: routeResult.safe ? 12 : 35 },
                          { month: 'Feb', incidents: routeResult.safe ? 15 : 42 },
                          { month: 'Mar', incidents: routeResult.safe ? 8 : 28 },
                          { month: 'Apr', incidents: routeResult.safe ? 10 : 38 },
                          { month: 'May', incidents: routeResult.safe ? 6 : 31 },
                          { month: 'Jun', incidents: routeResult.safe ? 9 : 45 }
                        ]}>
                          <defs>
                            <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Area 
                            type="monotone" 
                            dataKey="incidents" 
                            stroke="#3b82f6"
                            fill="url(#colorIncidents)"
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Risk Analysis Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                      <Shield className="w-5 h-5 text-blue-600" />
                      <span>Analisis Faktor Risiko</span>
                    </h3>
                    <Badge variant="outline" className="text-blue-600 border-blue-200">
                      Real-time
                    </Badge>
                  </div>
                  
                  {/* Crime Rate Analysis */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-3">Tingkat Kejahatan</h4>
                    <div className="space-y-2">
                      {[
                        { type: 'Pencurian', level: routeResult.safe ? 'Rendah' : 'Tinggi', percentage: routeResult.safe ? 25 : 75 },
                        { type: 'Perampokan', level: routeResult.safe ? 'Rendah' : 'Sedang', percentage: routeResult.safe ? 15 : 45 },
                        { type: 'Kekerasan', level: routeResult.safe ? 'Rendah' : 'Sedang', percentage: routeResult.safe ? 10 : 35 },
                        { type: 'Vandalisme', level: routeResult.safe ? 'Rendah' : 'Tinggi', percentage: routeResult.safe ? 20 : 60 }
                      ].map((factor, index) => (
                        <div key={index} className="flex flex-col space-y-1 p-2 bg-white rounded-lg border border-gray-100">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-600">{factor.type}</span>
                            <span className={`text-xs font-bold ${
                              factor.level === 'Tinggi' ? 'text-red-600' : 
                              factor.level === 'Sedang' ? 'text-yellow-600' : 'text-green-600'
                            }`}>
                              {factor.level}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${
                                factor.level === 'Tinggi' ? 'bg-red-500' : 
                                factor.level === 'Sedang' ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${factor.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Security Infrastructure */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-3">Infrastruktur Keamanan</h4>
                    <div className="space-y-2">
                      {[
                        { type: 'CCTV', coverage: routeResult.safe ? 85 : 45 },
                        { type: 'Pos Keamanan', coverage: routeResult.safe ? 70 : 30 },
                        { type: 'Penerangan', coverage: routeResult.safe ? 90 : 60 },
                        { type: 'Patroli', coverage: routeResult.safe ? 75 : 40 }
                      ].map((infra, index) => (
                        <div key={index} className="flex flex-col space-y-1 p-2 bg-white rounded-lg border border-gray-100">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-600">{infra.type}</span>
                            <span className="text-xs font-bold text-blue-600">{infra.coverage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className="h-1.5 rounded-full bg-blue-500"
                              style={{ width: `${infra.coverage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
