"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, AlertTriangle, Phone, ChevronLeft, ChevronRight } from "lucide-react"

interface OnboardingFlowProps {
  onComplete: () => void
}

const onboardingSteps = [
  {
    icon: MapPin,
    title: "Lihat Peta Keamanan di Sekitarmu",
    description: "Pantau situasi keamanan real-time di lingkungan sekitar dengan peta interaktif yang mudah dipahami.",
  },
  {
    icon: AlertTriangle,
    title: "Laporkan Insiden & Bantu Komunitas",
    description: "Laporkan kejadian yang kamu lihat untuk membantu menjaga keamanan bersama di komunitas.",
  },
  {
    icon: Phone,
    title: "Aktifkan Fitur Darurat Saat Dibutuhkan",
    description: "Gunakan tombol panik untuk situasi darurat yang akan mengirim lokasi ke kontak terpercaya.",
  },
]

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const step = onboardingSteps[currentStep]
  const IconComponent = step.icon

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="flex-1 flex flex-col justify-center items-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <IconComponent className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h2>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </div>

            <div className="flex justify-center space-x-2 mb-8">
              {onboardingSteps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentStep ? "bg-blue-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center">
        <Button variant="ghost" onClick={prevStep} disabled={currentStep === 0} className="flex items-center space-x-2">
          <ChevronLeft className="w-4 h-4" />
          <span>Kembali</span>
        </Button>

        <Button onClick={nextStep} className="flex items-center space-x-2">
          <span>{currentStep === onboardingSteps.length - 1 ? "Mulai" : "Lanjut"}</span>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
