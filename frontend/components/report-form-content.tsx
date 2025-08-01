"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Camera, Send, ArrowLeft, ArrowRight, CheckCircle, AlertTriangle, FileText } from "lucide-react"

interface ReportFormContentProps {
  onSubmit: (report: any) => void
  initialReport?: any // Optional prop for pre-filling form (e.g., for editing)
}

const incidentTypes = [
  { id: "jambret", name: "Jambret", icon: "🏃‍♂️", severity: "high", description: "Perampokan dengan kekerasan" },
  { id: "kecelakaan", name: "Kecelakaan", icon: "🚗", severity: "medium", description: "Kecelakaan lalu lintas" },
  { id: "tawuran", name: "Tawuran", icon: "👊", severity: "high", description: "Perkelahian massal" },
  { id: "pelecehan", name: "Pelecehan", icon: "⚠️", severity: "high", description: "Pelecehan seksual" },
  { id: "pencurian", name: "Pencurian", icon: "🔓", severity: "medium", description: "Pencurian tanpa kekerasan" },
  { id: "vandalisme", name: "Vandalisme", icon: "🔨", severity: "low", description: "Perusakan properti" },
  { id: "gangguan", name: "Gangguan Umum", icon: "📢", severity: "low", description: "Gangguan ketertiban umum" },
  { id: "lainnya", name: "Lainnya", icon: "❓", severity: "medium", description: "Insiden lainnya" },
]

export function ReportFormContent({ onSubmit, initialReport }: ReportFormContentProps) {
  const [step, setStep] = useState<"type" | "details" | "confirm">("type")
  const [selectedType, setSelectedType] = useState<any>(initialReport?.type || null)
  const [location, setLocation] = useState(initialReport?.location || "Lokasi saat ini")
  const [description, setDescription] = useState(initialReport?.description || "")
  const [dateOccurred, setDateOccurred] = useState(initialReport?.dateOccurred || new Date().toISOString().split('T')[0])
  const [timeOccurred, setTimeOccurred] = useState(initialReport?.timeOccurred || new Date().toLocaleTimeString('id-ID', { hour12: false, hour: '2-digit', minute: '2-digit' }))

  const handleTypeSelect = (type: any) => {
    setSelectedType(type)
    setStep("details")
  }

  const handleLocationClick = async (e: MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Convert pixel coordinates to lat/lng for Jakarta area
    const lat = -6.0900 + (y / rect.height) * (-6.3600 - (-6.0900));
    const lng = 106.6900 + (x / rect.width) * (106.9000 - 106.6900);
    
    // Use Nominatim API for reverse geocoding
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await response.json();
      
      if (data.display_name) {
        // Extract meaningful address components
        const address = data.address;
        let formattedAddress = data.display_name;
        
        if (address) {
          const road = address.road || address.pedestrian || address.path;
          const district = address.suburb || address.neighbourhood || address.city_district;
          const city = address.city || address.town || address.village;
          
          if (road && city) {
            formattedAddress = `${road}, ${city}`;
          } else if (road && district) {
            formattedAddress = `${road}, ${district}`;
          }
        }
        
        setLocation(formattedAddress);
      } else {
        setLocation(`${lat.toFixed(6)}, ${lng.toFixed(6)}`);
      }
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      setLocation(`${lat.toFixed(6)}, ${lng.toFixed(6)}`);
    }
  }

  const handleSubmit = () => {
    const report = {
      type: selectedType.name,
      location,
      description,
      dateOccurred,
      timeOccurred,
      severity: selectedType.severity,
      coordinates: { lat: -6.2088, lng: 106.8456 }, // Mock coordinates
    }
    onSubmit(report)
  }

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            step === "type" ? "bg-blue-800 text-white" : "bg-blue-100 text-blue-800"
          }`}>
            <span className="text-sm font-bold">1</span>
          </div>
          <div className={`w-16 h-1 rounded-full ${
            step === "details" || step === "confirm" ? "bg-blue-800" : "bg-gray-200"
          }`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            step === "details" ? "bg-blue-800 text-white" : step === "confirm" ? "bg-blue-100 text-blue-800" : "bg-gray-200 text-gray-400"
          }`}>
            <span className="text-sm font-bold">2</span>
          </div>
          <div className={`w-16 h-1 rounded-full ${
            step === "confirm" ? "bg-blue-800" : "bg-gray-200"
          }`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            step === "confirm" ? "bg-blue-800 text-white" : "bg-gray-200 text-gray-400"
          }`}>
            <span className="text-sm font-bold">3</span>
          </div>
        </div>
      </div>

      {/* Step Description */}
      <div className="text-center mb-8">
        <p className="text-xs text-gray-500">
          Langkah {step === "type" ? "1" : step === "details" ? "2" : "3"} dari 3
        </p>
      </div>

      {/* Step 1: Type Selection */}
      {step === "type" && (
        <div className="space-y-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <AlertTriangle className="w-8 h-8 text-blue-800" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Pilih Jenis Insiden</h2>
            <p className="text-gray-600 max-w-md mx-auto">Pilih kategori yang paling sesuai dengan insiden yang Anda alami atau saksikan</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {incidentTypes.map((type) => (
              <div
                key={type.id}
                className="group relative bg-white border-2 border-gray-200 rounded-lg p-3 cursor-pointer hover:border-blue-800 hover:bg-blue-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                onClick={() => handleTypeSelect(type)}
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-100 group-hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-300">
                      <span className="text-lg">{type.icon}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-800 group-hover:text-white transition-colors">
                      {type.name}
                    </h3>
                    <p className="text-xs text-gray-600 group-hover:text-blue-100 transition-colors">
                      {type.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-2">Tidak menemukan kategori yang sesuai?</p>
            <Button 
              variant="outline" 
              className="text-blue-800 border-blue-200 hover:bg-blue-50"
              onClick={() => handleTypeSelect(incidentTypes.find(t => t.id === "lainnya")!)}
            >
              Pilih "Lainnya" untuk melanjutkan
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Details */}
      {step === "details" && selectedType && (
        <div className="space-y-6">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <FileText className="w-8 h-8 text-blue-800" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Isi Detail Laporan</h2>
            <p className="text-gray-600 max-w-md mx-auto">Berikan informasi lengkap tentang insiden yang terjadi</p>
          </div>

          {/* Selected Type Display */}
          <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center">
                  <span className="text-2xl">{selectedType.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-blue-800">{selectedType.name}</h3>
                  <p className="text-sm text-blue-600">{selectedType.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Fields */}
          <div className="space-y-6">
            {/* Location Section with Map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center text-gray-700">
                    <MapPin className="w-4 h-4 mr-2 text-blue-800" />
                    Lokasi Kejadian *
                  </label>
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Masukkan lokasi kejadian atau klik pada peta"
                    className="border-gray-300 focus:border-blue-800 focus:ring-blue-800 text-sm"
                  />
                  <p className="text-xs text-gray-500">
                    Anda dapat mengetik alamat atau klik pada peta untuk menunjuk lokasi
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center text-gray-700">
                      <Clock className="w-4 h-4 mr-2 text-blue-800" />
                      Tanggal Kejadian *
                    </label>
                    <Input
                      type="date"
                      value={dateOccurred}
                      onChange={(e) => setDateOccurred(e.target.value)}
                      className="border-gray-300 focus:border-blue-800 focus:ring-blue-800 text-sm"
                      max={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center text-gray-700">
                      <Clock className="w-4 h-4 mr-2 text-blue-800" />
                      Jam Kejadian *
                    </label>
                    <Input
                      type="time"
                      value={timeOccurred}
                      onChange={(e) => setTimeOccurred(e.target.value)}
                      className="border-gray-300 focus:border-blue-800 focus:ring-blue-800 text-sm"
                    />
                  </div>
                </div>

                {/* Description Field - Moved below date and time */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Deskripsi Detail</label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Jelaskan secara detail apa yang terjadi, siapa yang terlibat, bagaimana kronologinya..."
                    rows={4}
                    className="border-gray-300 focus:border-blue-800 focus:ring-blue-800 text-sm"
                  />
                </div>
              </div>

              {/* Interactive Map */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Pilih Lokasi di Peta</label>
                <div className="relative h-64 bg-gray-100 rounded-lg border border-gray-300 overflow-hidden">
                  <iframe
                    src="https://www.openstreetmap.org/export/embed.html?bbox=106.6900%2C-6.3600%2C106.9000%2C-6.0900&layer=mapnik&marker=-6.2088%2C106.8456"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    title="Map untuk memilih lokasi kejadian"
                    allow="geolocation"
                  />
                  <div 
                    className="absolute inset-0 bg-transparent"
                    style={{ 
                      cursor: 'crosshair',
                      pointerEvents: 'none'
                    }}
                  />
                  
                  {/* Custom click overlay for location selection */}
                  <div 
                    className="absolute inset-0 bg-transparent cursor-crosshair"
                    style={{ 
                      zIndex: 1000,
                      pointerEvents: 'auto'
                    }}
                    onMouseDown={(e) => {
                      // Allow map dragging by temporarily disabling click handler
                      const startTime = Date.now();
                      const startX = e.clientX;
                      const startY = e.clientY;
                      
                      const handleMouseUp = (upEvent: MouseEvent) => {
                        const endTime = Date.now();
                        const endX = upEvent.clientX;
                        const endY = upEvent.clientY;
                        
                        // Only trigger location selection if it's a quick click (not a drag)
                        const timeDiff = endTime - startTime;
                        const distance = Math.sqrt(
                          Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)
                        );
                        
                        if (timeDiff < 300 && distance < 10) {
                          // It's a click, not a drag - select location
                          handleLocationClick(upEvent);
                        }
                        
                        document.removeEventListener('mouseup', handleMouseUp);
                      };
                      
                      document.addEventListener('mouseup', handleMouseUp);
                    }}
                  />
                  
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs text-gray-600 z-10">
                    Geser peta atau klik untuk pilih lokasi
                  </div>
                  
                  {/* Map controls */}
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded p-1 z-10">
                    <div className="flex flex-col space-y-1">
                      <button 
                        className="w-6 h-6 bg-white hover:bg-gray-100 border border-gray-300 rounded text-xs font-bold flex items-center justify-center"
                        onClick={() => {
                          const iframe = document.querySelector('iframe');
                          if (iframe) {
                            // Zoom in by reloading with smaller bbox
                            const currentSrc = iframe.src;
                            // This is a simplified zoom - in real implementation you'd calculate new bbox
                            console.log('Zoom in');
                          }
                        }}
                      >
                        +
                      </button>
                      <button 
                        className="w-6 h-6 bg-white hover:bg-gray-100 border border-gray-300 rounded text-xs font-bold flex items-center justify-center"
                        onClick={() => {
                          const iframe = document.querySelector('iframe');
                          if (iframe) {
                            // Zoom out by reloading with larger bbox
                            console.log('Zoom out');
                          }
                        }}
                      >
                        -
                      </button>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  Geser peta untuk navigasi, klik untuk memilih lokasi kejadian
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">Foto Bukti *</label>
            <Button
              variant="outline"
              className="w-full h-32 flex flex-col items-center justify-center space-y-2 border-dashed border-gray-300 hover:border-blue-800 hover:bg-blue-50"
            >
              <Camera className="w-10 h-10 text-gray-500" />
              <span className="text-sm text-gray-600">Upload Foto Bukti</span>
              <span className="text-xs text-gray-500">Wajib melampirkan foto sebagai bukti</span>
            </Button>
          </div>

          <div className="flex space-x-4 pt-4">
            <Button
              variant="outline"
              onClick={() => setStep("type")}
              className="flex-1 flex items-center justify-center space-x-2 border-gray-300 hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </Button>
            <Button
              onClick={() => setStep("confirm")}
              className="flex-1 flex items-center justify-center space-x-2 bg-blue-800 hover:bg-blue-900 text-white"
            >
              <span>Lanjutkan</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {step === "confirm" && selectedType && (
        <div className="space-y-6">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-blue-800" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Konfirmasi & Kirim</h2>
            <p className="text-gray-600 max-w-md mx-auto">Periksa kembali informasi sebelum mengirim laporan</p>
          </div>

          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 pb-4 border-b border-gray-100">
                  <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center">
                    <span className="text-2xl">{selectedType.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{selectedType.name}</h3>
                    <p className="text-sm text-gray-600">{selectedType.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-blue-800 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Lokasi</p>
                      <p className="text-sm text-gray-600">{location}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-blue-800 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Tanggal & Jam</p>
                      <p className="text-sm text-gray-600">{dateOccurred} - {timeOccurred}</p>
                    </div>
                  </div>
                </div>

                {description && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Deskripsi</p>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md">{description}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-blue-800 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-blue-800">Penting!</p>
                <p className="text-sm text-blue-700">
                  Laporan Anda akan membantu komunitas untuk lebih waspada. Pastikan informasi yang diberikan akurat dan sesuai dengan kenyataan.
                </p>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <Button
              variant="outline"
              onClick={() => setStep("details")}
              className="flex-1 flex items-center justify-center space-x-2 border-gray-300 hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 flex items-center justify-center space-x-2 bg-blue-800 hover:bg-blue-900 text-white"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Laporan</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
