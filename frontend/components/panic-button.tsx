"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, Phone, X } from "lucide-react"

interface PanicButtonProps {
  user: any
}

export function PanicButton({ user }: PanicButtonProps) {
  const [isPressed, setIsPressed] = useState(false)
  const [countdown, setCountdown] = useState(5)
  const [isActive, setIsActive] = useState(false)

  const handlePanicPress = () => {
    setIsPressed(true)
    setIsActive(true)

    // Start countdown
    let count = 5
    const timer = setInterval(() => {
      count--
      setCountdown(count)

      if (count === 0) {
        clearInterval(timer)
        // Activate emergency features
        activateEmergency()
      }
    }, 1000)

    // Auto-cancel after 5 seconds if not confirmed
    setTimeout(() => {
      if (isPressed) {
        clearInterval(timer)
        setIsPressed(false)
        setIsActive(false)
        setCountdown(5)
      }
    }, 5000)
  }

  const activateEmergency = () => {
    // Simulate emergency activation
    alert("Fitur darurat diaktifkan! Lokasi dikirim ke kontak darurat.")
    setIsPressed(false)
    setIsActive(false)
    setCountdown(5)
  }

  const cancelPanic = () => {
    setIsPressed(false)
    setIsActive(false)
    setCountdown(5)
  }

  return (
    <>
      {/* Panic Button */}
      <Button
        onMouseDown={handlePanicPress}
        onTouchStart={handlePanicPress}
        className="fixed bottom-32 left-4 w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 shadow-lg z-40"
        size="sm"
      >
        <AlertTriangle className="w-6 h-6 text-white" />
      </Button>

      {/* Panic Modal */}
      {isPressed && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <Card className="w-80 mx-4">
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-xl font-bold text-red-600 mb-2">Tombol Panik Aktif</h2>
                <p className="text-gray-600 mb-4">Fitur darurat akan diaktifkan dalam {countdown} detik</p>
              </div>

              <div className="space-y-3">
                <div className="text-sm text-gray-600">
                  Yang akan dilakukan:
                  <ul className="mt-2 text-left space-y-1">
                    <li>• Mengirim lokasi ke kontak darurat</li>
                    <li>• Merekam audio otomatis</li>
                    <li>• Mengirim notifikasi ke komunitas</li>
                  </ul>
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={cancelPanic}
                    className="flex-1 flex items-center justify-center space-x-2 bg-transparent"
                  >
                    <X className="w-4 h-4" />
                    <span>Batal</span>
                  </Button>
                  <Button
                    onClick={activateEmergency}
                    className="flex-1 bg-red-600 hover:bg-red-700 flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Aktifkan Sekarang</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
